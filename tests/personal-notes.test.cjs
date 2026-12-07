const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../personal-notes.js'), 'utf8');
function boot(store = new Map()) {
  const nodes = new Map();
  const rows = new Map();
  let fail = false, hold = null;
  const element = id => {
    if (!nodes.has(id)) nodes.set(id, {dataset: {}, value: '', innerHTML: '', textContent: '', classList: {toggle(){}}});
    return nodes.get(id);
  };
  const client = {
    auth: {onAuthStateChange(){}, getSession: async () => ({data: {session: null}}), signOut: async () => ({error: null})},
    from(table) {
      assert.equal(table, 'page_notes');
      let action = 'read', row, filters = {};
      const q = {
        select(){return q;}, eq(key, value){filters[key] = value; return q;}, maybeSingle(){return q;},
        update(value){action = 'update'; row = value; return q;},
        insert(value){action = 'insert'; row = value; return q;},
        then(resolve, reject) {
          const run = () => {
            if (fail) return {error: {message: 'offline'}};
            const key = `${row?.user_id || filters.user_id}:${row?.page_id || filters.page_id}`;
            const existing = rows.get(key);
            if (action === 'read') return {data: existing ? {...existing} : null};
            if (action === 'insert' && existing) return {error: {code: '23505'}};
            if (action === 'update' && (!existing || existing.updated_at !== filters.updated_at)) return {data: []};
            rows.set(key, {...row});
            return {data: [{updated_at: row.updated_at}]};
          };
          const result = run();
          return (hold ? new Promise(r => {hold.release = () => r(result);}) : Promise.resolve(result)).then(resolve, reject);
        }
      };
      return q;
    }
  };
  const context = vm.createContext({
    console, Map, Date, URL, FormData,
    document: {getElementById: element},
    localStorage: {getItem: key => store.get(key) ?? null, setItem: (key, value) => store.set(key, value)},
    setTimeout: () => 1, clearTimeout(){},
    window: {addEventListener(){}, location: {href: 'http://localhost:8000/'}},
    supabase: {createClient: () => client},
    esc: value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]))
  });
  vm.runInContext("let mode='Dashboard', cid=1; function render(){}", context);
  vm.runInContext(source, context);
  const run = code => vm.runInContext(code, context);
  const choose = (user, chapter = 1) => {
    run(`notesUser = ${user ? JSON.stringify({id: user, email: user + '@example.com'}) : 'null'}; cid=${chapter}; notesAuthReady=true;`);
    element('chapter-note').dataset.noteKey = run(`chapterNoteKey(${chapter})`);
  };
  return {run, choose, rows, nodes, store, setFail(value){fail=value;}, pause(){hold={};return hold;}, resume(){hold=null;}};
}
(async () => {
  let app = boot();
  await app.run('initPersonalNotes()');
  app.choose(null);
  app.run("saveChapterNote(1, 'Guest </textarea><script>x</script>')");
  assert(app.run("renderPersonalNotes({id:1,title:'Chapter'})").includes('&lt;/textarea&gt;'));
  app.choose(null, 2);
  assert.equal(app.run('readChapterNote(2)'), '');
  app.choose('alice');
  assert.equal(app.run('readChapterNote(1)'), '');
  await app.run('loadChapterNote(noteState(1))');
  app.run("saveChapterNote(1, 'Alice note')");
  await app.run('syncChapterNote(noteState(1))');
  assert.equal(app.rows.get('alice:1').content, 'Alice note');
  assert.equal(app.run('noteState(1).dirty'), false);
  app.choose('bob');
  await app.run('loadChapterNote(noteState(1))');
  assert.equal(app.run('readChapterNote(1)'), '');
  app.choose('alice');
  app.setFail(true);
  app.run("saveChapterNote(1, 'Offline Alice')");
  await app.run('syncChapterNote(noteState(1))');
  assert(app.run('noteState(1).dirty && noteState(1).error'));
  const store = app.store;
  app = boot(store);
  await app.run('initPersonalNotes()');
  app.choose('alice');
  app.rows.set('alice:1', {content:'Other device', updated_at:'2026-12-01T00:00:00.000Z'});
  await app.run('loadChapterNote(noteState(1))');
  assert(app.run('Boolean(noteState(1).conflict)'));
  assert.equal(app.run('readChapterNote(1)'), 'Offline Alice');
  await app.run('syncChapterNote(noteState(1))');
  assert.equal(app.rows.get('alice:1').content, 'Other device');
  app.run("resolveNoteConflict(1, 'cloud')");
  assert.equal(app.run('readChapterNote(1)'), 'Other device');
  app.run('importBrowserNote(1)');
  assert(app.run('Boolean(noteState(1).conflict)'));
  const restored = boot(store);
  await restored.run('initPersonalNotes()');
  restored.choose('alice');
  restored.rows.set('alice:1', {content:'Other device',updated_at:'2026-12-01T00:00:00.000Z'});
  await restored.run('loadChapterNote(noteState(1))');
  assert(restored.run('Boolean(noteState(1).conflict)'));
  restored.run("resolveNoteConflict(1, 'local')");
  await new Promise(r => setImmediate(r));
  assert.equal(restored.rows.get('alice:1').content, 'Guest </textarea><script>x</script>');
  restored.run("saveChapterNote(1, '')");
  await restored.run('syncChapterNote(noteState(1))');
  assert.equal(restored.rows.get('alice:1').content, '');
  // A cloud row changed after loading: conditional update must not overwrite it.
  restored.rows.set('alice:1', {content:'Racing edit',updated_at:'2099-12-01T00:00:00.000Z'});
  restored.run("saveChapterNote(1, 'My racing edit')");
  await restored.run('syncChapterNote(noteState(1))');
  assert.equal(restored.rows.get('alice:1').content, 'Racing edit');
  assert(restored.run('Boolean(noteState(1).conflict)'));
  // A read response captured before typing cannot replace the newer text.
  restored.run("resolveNoteConflict(1, 'cloud')");
  const paused = restored.pause();
  const loading = restored.run('loadChapterNote(noteState(1))');
  await new Promise(r => setImmediate(r));
  restored.run("saveChapterNote(1, 'New typing')");
  restored.resume(); paused.release(); await loading;
  assert.equal(restored.run('readChapterNote(1)'), 'New typing');
  await restored.run('signOutNotes()');
  assert(restored.run('Boolean(notesUser)'));
  assert(restored.nodes.get('note-auth-message').textContent.includes('not synced'));
  console.log('Passed: guest persistence, safe HTML, chapter/account isolation, insert/update, offline reload, conflict choices, import confirmation after reload, clearing, racing writes, stale reads, and unsynced sign-out protection.');
})().catch(error => {console.error(error); process.exitCode=1;});
