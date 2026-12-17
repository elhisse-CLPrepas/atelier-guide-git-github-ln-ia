import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem:()=>null, setItem:()=>{} };
const { state, importNotebook } = await import('../src/storage.js');
test('un import fusionne les signets et ignore les chapitres inconnus',()=>{
 state.bookmarks=['a'];state.notes={a:'ancienne'};state.progress={};
 importNotebook(JSON.stringify({schema:1,bookmarks:['a','b','inconnu'],notes:{a:'nouvelle',inconnu:'ignorée'},progress:{a:4,b:-2,inconnu:1}}),['a','b']);
 assert.deepEqual(state.bookmarks,['a','b']);assert.deepEqual(state.notes,{a:'nouvelle'});assert.deepEqual(state.progress,{a:1,b:0});
});
test('un carnet invalide est refusé sans modifier les notes',()=>{
 const before=JSON.stringify(state);
 assert.throws(()=>importNotebook('{"schema":2}', ['a']));
 assert.equal(JSON.stringify(state),before);
});
