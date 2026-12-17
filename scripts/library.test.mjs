import test from 'node:test';
import assert from 'node:assert/strict';
import { selectProductions } from '../src/library.js';

const items=[{id:'a',title:'Le dépôt Git',description:'Création et vérification',search:'',axis:'pratique',date:'2026-12-17'}, {id:'b',title:'À lire',description:'Une méthode',search:'Mémoire',axis:'oria',date:'2026-12-16'}];
test('la recherche trouve un texte accentué depuis une saisie sans accents',()=>{
 assert.deepEqual(selectProductions(items,{query:'depot verification'}).map(i=>i.id),['a']);
 assert.deepEqual(selectProductions(items,{query:'memoire'}).map(i=>i.id),['b']);
});
test('les signets vides ne dévoilent pas le reste du catalogue',()=>{
 assert.deepEqual(selectProductions(items,{bookmarks:[]}),[]);
 assert.deepEqual(selectProductions(items,{bookmarks:['b']}).map(i=>i.id),['b']);
});
test('le tri ne modifie pas la sélection éditoriale originale',()=>{
 const before=items.map(i=>i.id);
 assert.deepEqual(selectProductions(items,{sort:'title'}).map(i=>i.id),['b','a']);
 assert.deepEqual(items.map(i=>i.id),before);
 assert.deepEqual(selectProductions(items,{axis:'pratique'}).map(i=>i.id),['a']);
});
