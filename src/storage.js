const key = 'ln-ia-livre-v1';
const empty = () => ({ schema: 1, bookmarks: [], notes: {}, progress: {}, last: null, theme: 'light', font: 18 });
export let state;
try { state = { ...empty(), ...JSON.parse(localStorage.getItem(key) || '{}') }; } catch { state = empty(); }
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
  if (data.schema !== 1 || !Array.isArray(data.bookmarks) || !data.notes || typeof data.notes !== 'object' || Array.isArray(data.notes)) throw Error('Format de carnet non reconnu.');
  for (const [id, note] of Object.entries(data.notes)) {
    if (ids.includes(id) && typeof note === 'string' && note.length <= 100000) state.notes[id] = note;
  }
  state.bookmarks = [...new Set([...state.bookmarks, ...data.bookmarks.filter(id => ids.includes(id))])];
  for (const [id, value] of Object.entries(data.progress || {})) {
    if (ids.includes(id) && typeof value === 'number' && Number.isFinite(value)) state.progress[id] = Math.min(1,Math.max(0,value));
  }
  save();
}
