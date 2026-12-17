const key = 'ln-ia-livre-v1';
const empty = () => ({ schema: 1, bookmarks: [], completed: [], notes: {}, progress: {}, last: null, theme: 'light', font: 18 });
const record = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
const identifiers = value => Array.isArray(value) ? [...new Set(value.filter(id => typeof id === 'string' && /^[a-z0-9-]+$/.test(id)))] : [];
export function normalizeState(value) {
  const data = record(value);
  const notes = Object.fromEntries(Object.entries(record(data.notes)).filter(([id,note]) => /^[a-z0-9-]+$/.test(id) && typeof note === 'string' && note.length <= 100000));
  const progress = Object.fromEntries(Object.entries(record(data.progress)).filter(([id,p])=>/^[a-z0-9-]+$/.test(id) && typeof p === 'number' && Number.isFinite(p)).map(([id,p])=>[id,Math.min(1,Math.max(0,p))]));
  const completed = identifiers(data.completed ?? Object.keys(progress).filter(id=>progress[id] === 1));
  for (const id of completed) progress[id] = 1;
  return { ...empty(), bookmarks: identifiers(data.bookmarks), completed, notes, progress,
    last: typeof data.last === 'string' ? data.last : null, theme: data.theme === 'dark' ? 'dark' : 'light',
    font: typeof data.font === 'number' && Number.isFinite(data.font) ? Math.min(24,Math.max(16,data.font)) : 18 };
}
export let state;
try { state = normalizeState(JSON.parse(localStorage.getItem(key) || '{}')); } catch { state = empty(); }
export function setReadingProgress(id, value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return;
  state.progress[id] = state.completed.includes(id) ? 1 : Math.min(1,Math.max(0,value));
}
export function markCompleted(id) {
  if (!state.completed.includes(id)) state.completed.push(id);
  state.progress[id] = 1;
}
export function save() { try { localStorage.setItem(key, JSON.stringify(state)); return true; } catch { return false; } }
export function download(name, content, type = 'text/plain;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  a.click(); setTimeout(()=>URL.revokeObjectURL(url), 1000);
}
export function exportNotebook() {
  download('carnet-ln-ia.json', JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2), 'application/json');
}
export function importNotebook(raw, ids) {
  const data = JSON.parse(raw);
  if (!data || data.schema !== 1 || !Array.isArray(data.bookmarks) || !data.notes || typeof data.notes !== 'object' || Array.isArray(data.notes)) throw Error('Format de carnet non reconnu.');
  const incoming = normalizeState(data);
  for (const [id, note] of Object.entries(incoming.notes)) {
    if (ids.includes(id)) state.notes[id] = note;
  }
  state.bookmarks = [...new Set([...state.bookmarks, ...incoming.bookmarks.filter(id => ids.includes(id))])];
  for (const id of incoming.completed) if (ids.includes(id)) markCompleted(id);
  for (const [id, value] of Object.entries(incoming.progress)) {
    if (ids.includes(id)) setReadingProgress(id, value);
  }
  save();
}
