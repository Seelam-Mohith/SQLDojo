const NOTE_URL = 'https://nmxjfljcizvjqnjqjrlb.supabase.co';
const NOTE_PUBLIC_KEY = 'sb_publishable_H2aqlrXL4gUfJ6FhjIynWQ_46jJrJ9h';
const noteStates = new Map();
let notesClient, notesUser = null, notesAuthReady = false;
let noteAuthMessage = '', noteAuthBusy = false;

function chapterNoteKey(chapterId, userId = notesUser?.id) {
  return userId ? `sqlmastery-notes-v2:${userId}:chapter:${chapterId}` : `sqlmastery-notes-v1:chapter:${chapterId}`;
}
function noteState(chapterId, userId = notesUser?.id) {
  const key = chapterNoteKey(chapterId, userId);
  if (!noteStates.has(key)) {
    let state = {key, chapterId, userId, content: '', dirty: false, base: null, loaded: !userId, message: '', error: false};
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) {
        if (userId) Object.assign(state, JSON.parse(saved));
        else state.content = saved;
      }
    } catch { state.message = 'Browser storage is unavailable. Copy your notes before closing.'; state.error = true; }
    noteStates.set(key, state);
  }
  return noteStates.get(key);
}
function persistNote(state) {
  try {
    localStorage.setItem(state.key, state.userId ? JSON.stringify({content: state.content, dirty: state.dirty, base: state.base, conflict: state.conflict || null}) : state.content);
    state.storageFailed = false;
  } catch { state.storageFailed = true; }
}
function readChapterNote(chapterId) { return noteState(chapterId).content; }
function noteMessage(error) {
  if (error?.code === '42P01' || error?.code === 'PGRST205') return 'Notes table is missing. Run the Supabase table setup.';
  if (error?.code === '42501') return 'Notes access was denied. Check the Supabase table permissions and policies.';
  return 'Cloud sync failed. Check your connection, then retry.';
}
function renderNoteAuth() {
  if (!notesAuthReady) return '<p class="muted">Connecting to notes…</p>';
  if (!notesClient) return '<p class="muted">Cloud connection unavailable. Refresh to retry; browser notes still work.</p>';
  if (notesUser) return `<p class="note-account">Signed in as ${esc(notesUser.email || 'your account')}</p><button type="button" onclick="signOutNotes()">Sign out</button>`;
  return `<form class="note-auth-form" onsubmit="submitNoteAuth(event)">
    <p class="note-storage">Sign in to sync notes across devices.</p>
    <label for="note-email">Email</label><input id="note-email" name="email" type="email" autocomplete="email" required>
    <label for="note-password">Password</label><input id="note-password" name="password" type="password" autocomplete="current-password" minlength="6" required>
    <div class="actions"><button class="primary" type="submit" value="signin" ${noteAuthBusy ? 'disabled' : ''}>Sign in</button><button type="submit" value="signup" ${noteAuthBusy ? 'disabled' : ''}>Create account</button></div>
  </form>`;
}
function renderPersonalNotes(chapter) {
  const state = noteState(chapter.id);
  return `<section class="panel personal-notes" aria-labelledby="personal-notes-heading">
    <h2 id="personal-notes-heading">My notes</h2>
    <p class="personal-notes-chapter">${esc(chapter.title)}</p>
    <div id="note-auth">${renderNoteAuth()}</div>
    <p id="note-auth-message" class="note-storage" role="status">${esc(noteAuthMessage)}</p>
    <label class="note-label" for="chapter-note">Your notes for this chapter</label>
    <textarea id="chapter-note" class="chapter-note" data-note-key="${esc(state.key)}" placeholder="Write key ideas, examples, and questions here…" aria-describedby="note-storage" oninput="saveChapterNote(${chapter.id}, this.value)" ${!notesAuthReady || (state.userId && !state.loaded) ? 'disabled' : ''}>${esc(state.content)}</textarea>
    <p id="note-status" class="note-status" role="status"></p>
    <div id="note-sync-actions" class="note-sync-actions"></div>
    <p id="note-storage" class="note-storage">${notesUser ? 'Auto-saved locally and synced to your account. Sign out on shared devices.' : 'Saved in this browser. Clearing site data removes local notes.'}</p>
  </section>`;
}
function refreshNoteAuth() {
  const host = document.getElementById('note-auth');
  if (host) host.innerHTML = renderNoteAuth();
  const message = document.getElementById('note-auth-message');
  if (message) message.textContent = noteAuthMessage;
}
function displayNote(state, replaceText = false) {
  const editor = document.getElementById('chapter-note');
  if (!editor || editor.dataset.noteKey !== state.key) return;
  editor.disabled = !notesAuthReady || Boolean(state.userId && !state.loaded);
  if (replaceText) editor.value = state.content;
  const status = document.getElementById('note-status');
  status.textContent = state.storageFailed ? 'Browser save failed. Keep this page open until cloud sync succeeds, or copy your notes.' : state.message;
  status.classList.toggle('bad', Boolean(state.error || state.storageFailed));
  const actions = document.getElementById('note-sync-actions');
  actions.innerHTML = state.conflict ? `<p class="note-storage">The cloud copy changed. Choose which version to keep.</p><button onclick="resolveNoteConflict(${state.chapterId}, 'local')">Keep my draft</button><button onclick="resolveNoteConflict(${state.chapterId}, 'cloud')">Use cloud copy</button>` : state.userId ? `<button onclick="retryChapterNote(${state.chapterId})">Sync now</button>${noteState(state.chapterId, null).content ? `<button onclick="importBrowserNote(${state.chapterId})">Copy browser note into account</button>` : ''}` : '';
}
function saveChapterNote(chapterId, content) {
  const state = noteState(chapterId);
  state.content = content;
  state.revision = (state.revision || 0) + 1;
  state.dirty = Boolean(state.userId);
  state.message = state.userId ? 'Saved locally. Waiting to sync…' : 'Saved in this browser';
  state.error = false;
  persistNote(state);
  displayNote(state);
  clearTimeout(state.timer);
  if (state.userId) state.timer = setTimeout(() => syncChapterNote(state), 700);
}
async function loadChapterNote(state) {
  if (!notesClient || notesUser?.id !== state.userId || state.loading) return;
  state.loading = true;
  const revision = state.revision || 0;
  state.message = 'Loading cloud notes…';
  displayNote(state);
  try {
    const {data, error} = await notesClient.from('page_notes').select('content,updated_at').eq('user_id', state.userId).eq('page_id', String(state.chapterId)).maybeSingle();
    if (error) throw error;
    if (notesUser?.id !== state.userId) return;
    if (revision !== (state.revision || 0)) return;
    const remoteBase = data?.updated_at || null;
    if (state.dirty && (state.conflict || state.base !== remoteBase) && state.content !== (data?.content || '')) {
      state.conflict = {content: data?.content || '', base: remoteBase};
      state.message = 'Your local draft and cloud copy differ.';
    } else if (!state.dirty || state.content === (data?.content || '')) {
      state.conflict = null;
      state.content = data?.content || '';
      state.base = remoteBase;
      state.dirty = false;
      state.message = data ? 'Synced to your account' : 'Ready to save to your account';
    }
    state.loaded = true;
    state.error = false;
    persistNote(state);
    displayNote(state, true);
    state.loading = false;
    if (state.dirty && !state.conflict) await syncChapterNote(state);
  } catch (error) {
    state.loaded = true;
    state.message = noteMessage(error);
    state.error = true;
    displayNote(state, true);
  } finally { state.loading = false; }
}
async function syncChapterNote(state) {
  if (!notesClient || notesUser?.id !== state.userId || !state.loaded || state.conflict || !state.dirty) return;
  if (state.saving) { state.resync = true; return; }
  state.saving = true;
  const content = state.content;
  const stamp = new Date(Math.max(Date.now(), state.base ? Date.parse(state.base) + 1 : 0)).toISOString();
  state.message = 'Syncing…';
  displayNote(state);
  try {
    const row = {user_id: state.userId, page_id: String(state.chapterId), content, updated_at: stamp};
    const query = notesClient.from('page_notes');
    const result = state.base ? await query.update(row).eq('user_id', state.userId).eq('page_id', row.page_id).eq('updated_at', state.base).select('updated_at') : await query.insert(row).select('updated_at');
    if (result.error?.code === '23505' || (!result.error && !result.data?.length)) {
      await loadChapterNote(state);
      return;
    }
    if (result.error) throw result.error;
    state.base = result.data[0].updated_at;
    state.revision = (state.revision || 0) + 1;
    state.dirty = state.content !== content;
    state.error = false;
    state.message = state.dirty ? 'Saved locally. Waiting to sync…' : 'Synced to your account';
    persistNote(state);
  } catch (error) { state.message = noteMessage(error); state.error = true; }
  finally {
    state.saving = false;
    displayNote(state);
    if (state.resync) { state.resync = false; syncChapterNote(state); }
  }
}
function resolveNoteConflict(chapterId, choice) {
  const state = noteState(chapterId);
  if (!state.conflict) return;
  if (choice === 'cloud') state.content = state.conflict.content;
  state.base = state.conflict.base;
  state.dirty = choice === 'local';
  state.conflict = null;
  state.message = state.dirty ? 'Syncing your chosen draft…' : 'Synced to your account';
  persistNote(state);
  displayNote(state, true);
  if (state.dirty) syncChapterNote(state);
}
function importBrowserNote(chapterId) {
  const state = noteState(chapterId);
  if (!notesUser || !state.loaded || state.loading || state.saving) return;
  // Keep both versions until the user chooses which to save.
  state.conflict = {content: state.content, base: state.base};
  state.content = noteState(chapterId, null).content;
  state.dirty = true;
  state.message = 'Browser note copied into a draft. Choose which version to keep.';
  persistNote(state);
  displayNote(state, true);
}
function retryChapterNote(chapterId) { loadChapterNote(noteState(chapterId)); }
function mountPersonalNotes() {
  const state = noteState(cid);
  displayNote(state);
  if (notesUser && notesAuthReady) loadChapterNote(state);
}
function applyNoteSession(session) {
  const changed = notesUser?.id !== session?.user?.id || !notesAuthReady;
  notesUser = session?.user || null;
  notesAuthReady = true;
  if (changed && typeof mode !== 'undefined' && mode === 'Study') render();
  else refreshNoteAuth();
}
async function initPersonalNotes() {
  try {
    if (!globalThis.supabase?.createClient) throw Error('Client unavailable');
    notesClient = globalThis.supabase.createClient(NOTE_URL, NOTE_PUBLIC_KEY);
    notesClient.auth.onAuthStateChange((_event, session) => {
      // Run database calls outside the Auth callback to avoid its session lock.
      setTimeout(() => applyNoteSession(session), 0);
    });
    const {data, error} = await notesClient.auth.getSession();
    if (error) throw error;
    applyNoteSession(data.session);
  } catch {
    notesClient = null;
    notesAuthReady = true;
    noteAuthMessage = 'Cloud connection unavailable. Your browser notes are available.';
    if (mode === 'Study') render();
  }
  window.addEventListener('online', () => {
    for (const state of noteStates.values()) if (state.userId === notesUser?.id && state.dirty) loadChapterNote(state);
  });
}
async function submitNoteAuth(event) {
  event.preventDefault();
  if (!notesClient || noteAuthBusy) return;
  const fields = new FormData(event.currentTarget);
  const email = String(fields.get('email')).trim();
  const password = String(fields.get('password'));
  const signup = event.submitter?.value === 'signup';
  noteAuthBusy = true;
  noteAuthMessage = signup ? 'Creating account…' : 'Signing in…';
  refreshNoteAuth();
  try {
    const credentials = {email, password};
    const redirect = new URL(window.location.href);
    redirect.hash = ''; redirect.search = '';
    const {data, error} = signup ? await notesClient.auth.signUp({...credentials, options: {emailRedirectTo: redirect.href}}) : await notesClient.auth.signInWithPassword(credentials);
    if (error) throw error;
    noteAuthMessage = data.session ? '' : 'Check your email to confirm your account, then sign in here.';
    if (data.session) applyNoteSession(data.session);
  } catch (error) { noteAuthMessage = error.message || 'Could not sign in. Please try again.'; }
  finally { noteAuthBusy = false; refreshNoteAuth(); }
}
async function signOutNotes() {
  if (!notesClient) return;
  const pending = [...noteStates.values()].filter(state => state.userId === notesUser?.id && (state.dirty || state.saving));
  if (pending.length) {
    noteAuthMessage = 'Some notes are not synced. Sync them or resolve conflicting copies before signing out.';
    refreshNoteAuth();
    return;
  }
  const {error} = await notesClient.auth.signOut({scope: 'local'});
  if (error) { noteAuthMessage = error.message; refreshNoteAuth(); return; }
  noteAuthMessage = '';
  applyNoteSession(null);
}
