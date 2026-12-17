import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem:()=>null, setItem:()=>{} };
const { state, importNotebook, normalizeState, markCompleted, setReadingProgress } = await import('../src/storage.js');
test('un import fusionne les signets et ignore les chapitres inconnus',()=>{
 state.bookmarks=['a'];state.notes={a:'ancienne'};state.progress={};state.completed=[];
 importNotebook(JSON.stringify({schema:1,bookmarks:['a','b','inconnu'],notes:{a:'nouvelle',inconnu:'ignorée'},progress:{a:4,b:-2,inconnu:1}}),['a','b']);
 assert.deepEqual(state.bookmarks,['a','b']);assert.deepEqual(state.notes,{a:'nouvelle'});assert.deepEqual(state.progress,{a:1,b:0});
});
test('un chapitre marqué comme lu reste terminé après défilement et réimport',()=>{
 state.progress={};state.completed=[];
 markCompleted('a');setReadingProgress('a',.15);
 assert.equal(state.progress.a,1);
 importNotebook(JSON.stringify({schema:1,bookmarks:[],notes:{},progress:{a:.2},completed:[]}),['a']);
 assert.equal(state.progress.a,1);assert.deepEqual(state.completed,['a']);
});
test('les anciens carnets conservent les notes, signets et lectures terminées',()=>{
 const restored=normalizeState({schema:1,bookmarks:['a','a'],notes:{a:'ma note'},progress:{a:1,b:.4},theme:'dark',font:21});
 assert.deepEqual(restored.completed,['a']);assert.deepEqual(restored.bookmarks,['a']);
 assert.equal(restored.notes.a,'ma note');assert.equal(restored.progress.b,.4);assert.equal(restored.font,21);assert.equal(restored.theme,'dark');
});
test('les champs corrompus du stockage ne bloquent pas la bibliothèque',()=>{
 const restored=normalizeState({bookmarks:null,notes:{a:12,b:'texte'},progress:{a:'incorrect',b:Infinity},font:'incorrect',theme:'incorrect',completed:'incorrect'});
 assert.deepEqual(restored.bookmarks,[]);assert.deepEqual(restored.notes,{b:'texte'});assert.deepEqual(restored.progress,{});assert.equal(restored.font,18);assert.equal(restored.theme,'light');
 assert.deepEqual(normalizeState(null),normalizeState({}));
});
test('un carnet invalide est refusé sans modifier les notes',()=>{
 const before=JSON.stringify(state);
 assert.throws(()=>importNotebook('{"schema":2}', ['a']));
 assert.equal(JSON.stringify(state),before);
});
