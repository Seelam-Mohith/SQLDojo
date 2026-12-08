(() => {
  'use strict';
  const root = document.getElementById('sprint'), key = 'sqlmastery-sprint-v1';
  const escape = value => String(value ?? 'NULL').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ids = SPRINT.topics.flatMap(t => t.problems.map(p => p.id));
  let state = {solved:[], drafts:{}, last:1}, storageError = '', engine;
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (stored && typeof stored === 'object') {
      state.solved = Array.isArray(stored.solved) ? [...new Set(stored.solved.filter(id => ids.includes(id)))] : [];
      state.drafts = stored.drafts && typeof stored.drafts === 'object' && !Array.isArray(stored.drafts)
        ? Object.fromEntries(Object.entries(stored.drafts).filter(([id, sql]) => ids.includes(id) && typeof sql === 'string')) : {};
      state.last = Number.isInteger(stored.last) && stored.last >= 1 && stored.last <= 20 ? stored.last : 1;
    }
  } catch { storageError = 'Browser storage is unavailable or contains invalid data. Keep a copy of your queries.'; }
  let selected = state.last;
  const initial = Number(new URLSearchParams(location.hash.slice(1)).get('topic'));
  if (Number.isInteger(initial) && initial >= 1 && initial <= 20) selected = initial;
  const getProblem = id => SPRINT.topics.flatMap(t => t.problems).find(p => p.id === id);
  const count = topic => topic.problems.filter(p => state.solved.includes(p.id)).length;
  function save() {
    try { localStorage.setItem(key, JSON.stringify(state)); storageError = ''; }
    catch { storageError = 'Browser storage could not save. Keep this page open and copy your queries before leaving.'; }
    const message = document.getElementById('sprint-storage');
    if (message) message.textContent = storageError;
  }
  // Tokenize once before inserting markup; never highlight inside HTML tags.
  function highlight(sql) {
    return (sql.match(/--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:""|[^"])*"|\b[A-Za-z_][A-Za-z_0-9]*\b|\b\d+(?:\.\d+)?\b|[^A-Za-z_\d'"-]+|./g) || []).map(token => {
      const style = /^(--|\/\*)/.test(token) ? 'comment' : /^['"]/.test(token) ? 'string' : /^(SELECT|DISTINCT|AS|FROM|WHERE|AND|OR|NOT|IN|BETWEEN|LIKE|ORDER|BY|LIMIT|OFFSET|GROUP|HAVING|CASE|WHEN|THEN|ELSE|END|JOIN|INNER|LEFT|RIGHT|FULL|OUTER|CROSS|ON|UNION|ALL|INTERSECT|EXCEPT|WITH|RECURSIVE|OVER|PARTITION|ROWS|RANGE|UNBOUNDED|PRECEDING|FOLLOWING|CURRENT|ROW|ASC|DESC|IS|NULL|EXISTS)\b$/i.test(token) ? 'keyword' : /^\d/.test(token) ? 'number' : /^(COUNT|SUM|AVG|MIN|MAX|COALESCE|NULLIF|IFNULL|ROUND|CAST|DATE|STRFTIME|JULIANDAY|SUBSTR|INSTR|LENGTH|TRIM|UPPER|LOWER|REPLACE|ROW_NUMBER|DENSE_RANK|RANK|NTILE|LAG|LEAD)$/i.test(token) ? 'function' : '';
      return style ? `<span class="sql-${style}">${escape(token)}</span>` : escape(token);
    }).join('');
  }
  function code(sql, label = 'SQL example') {
    return `<div class="sprint-code"><pre aria-label="${escape(label)}"><code>${highlight(sql)}</code></pre><button type="button" data-action="copy" aria-label="Copy ${escape(label)}">Copy SQL</button></div>`;
  }
  function table(result) {
    return `<div class="scroll" tabindex="0" role="region" aria-label="Query table"><table><thead><tr>${result.columns.map(c => `<th scope="col">${escape(c)}</th>`).join('')}</tr></thead><tbody>${result.values.slice(0,100).map(row => `<tr>${row.map(v => `<td${v === null ? ' class="sprint-null"' : ''}>${escape(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="muted">${result.values.length} row(s)${result.values.length > 100 ? ' · first 100 displayed' : ''}</p>`;
  }
  function progress() {
    const solved = state.solved.length, done = SPRINT.topics.filter(t => count(t) === 4).length, pct = Math.round(solved / 80 * 100);
    document.getElementById('sprint-progress').innerHTML = `<div class="sprint-metrics"><strong>${pct}% complete</strong><span>${done}/20 topics completed</span><span>${solved}/80 problems solved</span></div><div class="bar" role="progressbar" aria-label="SQL Sprint completion" aria-valuemin="0" aria-valuemax="80" aria-valuenow="${solved}"><i style="width:${solved / 80 * 100}%"></i></div>`;
    document.getElementById('sprint-topics').innerHTML = SPRINT.topics.map(t => `<button type="button" class="item ${t.id === selected ? 'active' : ''}" ${t.id === selected ? 'aria-current="page"' : ''} data-action="topic" data-topic="${t.id}"><span>${t.id}. ${escape(t.title)}</span><small>${t.level} · ${count(t)}/4${count(t) === 4 ? ' · Completed' : ''}</small></button>`).join('');
    root.querySelectorAll('[data-completed]').forEach(box => { box.checked = state.solved.includes(box.dataset.completed); });
    const list = document.getElementById('sprint-topics'), active = list.querySelector('[aria-current]');
    if (active) list.scrollTop = Math.max(0, active.offsetTop - list.offsetTop - list.clientHeight / 2 + active.offsetHeight / 2);
  }
  function problemCard(p, index) {
    const sql = state.drafts[p.id] ?? p.starter;
    return `<article class="panel sprint-problem" id="problem-${p.id}"><div class="tag">PROBLEM ${index+1}/4 · ${p.difficulty}</div><h3>${escape(p.title)}</h3><p>${escape(p.statement)}</p><p class="muted">Tables: ${p.tables.map(escape).join(', ')}. ${p.ordered ? 'Row order is required.' : 'Any row order is accepted.'} Use the requested column names and positions.</p><details><summary>Table schemas and sample data</summary><div data-fixture="${p.id}">Loading database…</div></details><h4>Expected output</h4><div data-expected="${p.id}">Loading database…</div><label class="sprint-editor-label" for="sql-${p.id}">Your SQL</label><div class="sprint-editor"><pre aria-hidden="true"><code id="highlight-${p.id}">${highlight(sql)}\n</code></pre><textarea id="sql-${p.id}" data-query="${p.id}" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="SQL editor: ${escape(p.title)}">${escape(sql)}</textarea></div><div class="actions"><button type="button" class="primary" data-action="run" data-id="${p.id}">Run Query</button><button type="button" data-action="check" data-id="${p.id}">Check Answer</button><button type="button" data-action="reset-query" data-id="${p.id}">Reset Query</button></div><div id="result-${p.id}" role="status" aria-live="polite" class="sprint-result muted">Run your query to see actual results.</div><details><summary>Hint</summary><p>${escape(p.hint)}</p></details><details><summary>Show / Hide Solution</summary>${code(p.sql, 'solution')}<p>${escape(p.logic)}</p><h4>Solution output</h4><div data-expected="${p.id}">Loading database…</div></details><label class="sprint-completed"><input type="checkbox" data-completed="${p.id}"> Mark as Completed</label></article>`;
  }
  function render() {
    const topic = SPRINT.topics[selected-1];
    root.innerHTML = `<div class="sprint-heading"><div><h1>SQL Sprint</h1><p class="muted">20 topics. 80 interview problems. One step at a time.</p></div><div class="actions"><button type="button" data-action="continue">Continue Learning</button><button type="button" data-action="reset-progress">Reset progress</button></div></div><section class="panel" aria-label="Learning progress"><div id="sprint-progress"></div><p class="muted sprint-storage" id="sprint-storage" role="status">${escape(storageError)}</p></section><p class="muted">Runs locally with the existing SQLite engine. All executable examples use SQLite. MySQL differences are called out below. Progress and queries stay in this browser.</p><div class="layout sprint-layout"><aside><details class="panel sprint-topic-menu" open><summary>Learning topics</summary><nav id="sprint-topics" aria-label="SQL Sprint topics"></nav></details></aside><section class="sprint-main" aria-label="Selected topic"><article class="panel"><div class="tag">TOPIC ${topic.id}/20 · ${topic.level}</div><h2 tabindex="-1" id="sprint-topic-heading">${escape(topic.title)}</h2><h3>Interview definition</h3><p>${escape(topic.definition)}</p><h3>How it works</h3><p>${escape(topic.explanation)}</p><h3>Syntax and examples</h3>${code(topic.syntax)}${topic.dialect ? `<p class="sprint-note">${escape(topic.dialect)}</p>` : ''}<details><summary>Sample database tables</summary><div id="sprint-lesson-tables">Loading database…</div></details><h3>Worked example: ${escape(topic.example.title)}</h3><p>${escape(topic.example.statement)}</p>${code(topic.example.sql,'worked example')}<div data-expected="${topic.example.id}">Loading database…</div><p>${escape(topic.example.logic)}</p><h3>Important differences</h3><p>${escape(topic.differences)}</p><h3>Common mistakes</h3><p>${escape(topic.mistakes)}</p><h3>Interview questions</h3>${topic.qa.map(([q,a]) => `<details><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`).join('')}</article><h2>Practice this topic</h2><p class="muted">Run explores the sample data. Check validates columns, values, duplicates and required ordering on three datasets. Equivalent queries are accepted. Each run starts from a fresh database.</p>${topic.problems.map(problemCard).join('')}<div class="actions sprint-topic-paging"><button type="button" data-action="topic" data-topic="${selected-1}" ${selected === 1 ? 'disabled' : ''}>Previous Topic</button><span>Topic ${selected} of 20</span><button type="button" class="primary" data-action="topic" data-topic="${selected+1}" ${selected === 20 ? 'disabled' : ''}>Next Topic</button></div></section></div>`;
    if (window.matchMedia('(max-width:760px)').matches) root.querySelector('.sprint-topic-menu').open = false;
    progress();
    fillFixtures(topic);
  }
  const engineReady = SQLRuntime.load().then(value => { engine = value; return value; });
  // Attach a handler immediately to avoid an unhandled rejection when the CDN fails.
  engineReady.catch(() => {});
  async function fillFixtures(topic) {
    try {
      await engineReady;
      if (selected !== topic.id) return;
      const d = SQLRuntime.database(engine, SPRINT.seed), fixtures = {};
      try {
        for (const name of topic.tables) {
          const schema = d.exec(`PRAGMA table_info("${name}")`)[0].values.map(row => `${row[1]} ${row[2]}${row[5] ? ' PRIMARY KEY' : ''}`).join(', ');
          fixtures[name] = `<h4>${escape(name)}</h4><p class="sprint-schema">${escape(schema)}</p>${table(d.exec(`SELECT * FROM "${name}"`)[0])}`;
        }
      } finally { d.close(); }
      document.getElementById('sprint-lesson-tables').innerHTML = topic.tables.map(name => fixtures[name]).join('');
      for (const p of topic.problems) {
        const expected = SprintCore.execute(engine, SPRINT.seed, p.sql);
        root.querySelectorAll(`[data-expected="${p.id}"]`).forEach(el => { el.innerHTML = table(expected); });
        root.querySelector(`[data-fixture="${p.id}"]`).innerHTML = p.tables.map(name => fixtures[name]).join('');
      }
    } catch (error) {
      if (selected !== topic.id) return;
      root.querySelectorAll('[data-expected], [data-fixture], #sprint-lesson-tables').forEach(el => { el.textContent = 'Database unavailable: ' + error.message + ' Check your connection and reload.'; });
    }
  }
  function choose(id, updateHistory = true) {
    if (!Number.isInteger(id) || id < 1 || id > 20) return;
    selected = id; state.last = id; save();
    if (updateHistory) history.pushState(null, '', location.pathname + location.search + '#topic=' + id);
    render();
    document.getElementById('sprint-topic-heading').focus({preventScroll:true});
    window.scrollTo({top:0, behavior:'instant'});
  }
  function updateEditor(textarea) {
    const overlay = textarea.previousElementSibling;
    overlay.firstElementChild.innerHTML = highlight(textarea.value) + '\n';
    overlay.scrollTop = textarea.scrollTop;
    overlay.scrollLeft = textarea.scrollLeft;
    state.drafts[textarea.dataset.query] = textarea.value;
    save();
  }
  root.addEventListener('input', event => { if (event.target.matches('[data-query]')) updateEditor(event.target); });
  root.addEventListener('scroll', event => {
    if (event.target.matches('[data-query]')) {
      event.target.previousElementSibling.scrollTop = event.target.scrollTop;
      event.target.previousElementSibling.scrollLeft = event.target.scrollLeft;
    }
  }, true);
  root.addEventListener('keydown', event => {
    if (event.target.matches('[data-query]') && event.key === 'Tab') {
      event.preventDefault();
      const editor = event.target;
      editor.setRangeText('  ', editor.selectionStart, editor.selectionEnd, 'end');
      updateEditor(editor);
    }
  });
  root.addEventListener('change', event => {
    if (!event.target.matches('[data-completed]')) return;
    const id = event.target.dataset.completed;
    state.solved = event.target.checked ? [...new Set([...state.solved,id])] : state.solved.filter(value => value !== id);
    save(); progress();
  });
  root.addEventListener('click', async event => {
    const button = event.target.closest('button[data-action]');
    if (!button || button.disabled) return;
    const {action, id} = button.dataset;
    if (action === 'topic') { choose(Number(button.dataset.topic)); return; }
    if (action === 'continue') { choose(state.last); return; }
    if (action === 'reset-progress') {
      if (confirm('Reset all SQL Sprint completion, saved queries and last topic? This cannot be undone.')) {
        state = {solved:[], drafts:{}, last:1}; save(); choose(1);
      }
      return;
    }
    if (action === 'copy') {
      try {
        await navigator.clipboard.writeText(button.parentElement.querySelector('code').textContent);
        button.textContent = 'Copied';
      } catch { button.textContent = 'Select the SQL to copy'; }
      return;
    }
    const problem = getProblem(id), textarea = document.getElementById('sql-' + id);
    if (!problem || !textarea) return;
    if (action === 'reset-query') {
      textarea.value = problem.starter; updateEditor(textarea);
      document.getElementById('result-' + id).textContent = 'Query reset. Completion status is unchanged.';
      return;
    }
    if (action !== 'run' && action !== 'check') return;
    const result = document.getElementById('result-' + id), sql = textarea.value;
    result.textContent = 'Executing…'; button.disabled = true;
    try {
      await engineReady;
      if (!result.isConnected) return;
      if (action === 'run') {
        result.innerHTML = table(SprintCore.execute(engine, SPRINT.seed, sql));
      } else {
        const checked = SprintCore.check(engine, SPRINT, problem, sql);
        result.innerHTML = `<p class="${checked.correct ? 'good' : 'bad'}"><strong>${checked.correct ? 'Correct Answer' : 'Incorrect Answer'}</strong> ${escape(checked.correct ? 'All three datasets passed.' : checked.feedback)}</p>${table(checked.actual)}`;
        if (checked.correct) { state.solved = [...new Set([...state.solved,id])]; save(); progress(); }
      }
    } catch (error) { result.innerHTML = `<p class="bad">${action === 'check' ? 'Incorrect Answer — ' : ''}${escape(error.message)}</p>`; }
    finally { button.disabled = false; }
  });
  window.addEventListener('hashchange', () => {
    const id = Number(new URLSearchParams(location.hash.slice(1)).get('topic'));
    choose(Number.isInteger(id) && id >= 1 && id <= 20 ? id : 1, false);
  });
  state.last = selected; save(); render();
})();
