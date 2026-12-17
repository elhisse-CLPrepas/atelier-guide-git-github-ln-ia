import { readFile, access, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
const dist = resolve(import.meta.dirname, '../dist');
const catalogue = JSON.parse(await readFile(resolve(dist, 'catalogue.json'), 'utf8'));
assert(catalogue.items.length >= 15, 'Le catalogue initial doit être complet');
assert.equal(new Set(catalogue.items.map(i=>i.id)).size, catalogue.items.length, 'Identifiants uniques');
assert.equal(catalogue.axes.length,5);
for(const item of catalogue.items){
  const text=await readFile(resolve(dist,item.path),'utf8');
  assert.equal(createHash('sha256').update(text).digest('hex'),item.sha256,`Intégrité : ${item.id}`);
  assert(catalogue.axes.some(a=>a.id===item.axis),`Axe : ${item.id}`);
}
const manifest=JSON.parse(await readFile(resolve(dist,'manifest.webmanifest'),'utf8'));
assert.equal(manifest.display,'standalone');
for(const icon of manifest.icons)await access(resolve(dist,icon.src));
const sw=await readFile(resolve(dist,'sw.js'),'utf8');
for(const item of catalogue.items)assert(sw.includes(item.path),`Précache du chapitre : ${item.id}`);
for(const path of ['catalogue.json','guide/index.html','guide/data/quiz.json','logo-ln-ia.png'])assert(sw.includes(path),`Précache : ${path}`);
const html=await readFile(resolve(dist,'index.html'),'utf8');
assert(html.includes('manifest.webmanifest'));
if (process.env.LN_IA_BASE && process.env.LN_IA_BASE !== './') {
  const base = process.env.LN_IA_BASE;
  assert(base.startsWith('/') && base.endsWith('/'), 'Préfixe de publication absolu');
  assert(html.includes(`${base}assets/`), 'Scripts et styles sous le préfixe de publication');
  assert(html.includes(`${base}manifest.webmanifest`), 'Manifeste sous le préfixe de publication');
  assert.equal(new URL(manifest.start_url, `https://example.org${base}`).pathname, base, 'Démarrage de la PWA dans le dépôt');
  assert.equal(new URL(manifest.scope, `https://example.org${base}`).pathname, base, 'Périmètre de la PWA limité au dépôt');
}
for(const file of await readdir(resolve(dist,'assets')))assert(!file.endsWith('.map'),'Pas de sourcemap publique');
console.log(`Vérification réussie : ${catalogue.items.length} chapitres intègres, manifeste, icônes, guide et précache hors connexion.`);
