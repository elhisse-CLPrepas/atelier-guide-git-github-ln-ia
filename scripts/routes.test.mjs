import test from 'node:test';
import assert from 'node:assert/strict';
import { readRoute, viewRoutes } from '../src/routes.js';
test('chaque vue possède une adresse restaurable',()=>{
 for(const [view,route] of Object.entries(viewRoutes))assert.deepEqual(readRoute('#'+route),{view,id:null});
});
test('les liens de chapitre et les routes inconnues sont distingués',()=>{
 assert.deepEqual(readRoute('#lire/bienvenue'),{view:'reader',id:'bienvenue'});
 for(const hash of ['#inconnu','#lire/','#lire/a/b','#lire/<script>'])assert.deepEqual(readRoute(hash),{view:'library',id:null});
});
