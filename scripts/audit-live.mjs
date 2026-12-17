import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const base = new URL(process.argv[2] || 'https://elhisse-clprepas.github.io/atelier-guide-git-github-ln-ia/');
assert(base.protocol === 'https:' || (base.protocol === 'http:' && base.hostname === '127.0.0.1'), 'HTTPS ou aperçu local requis');
assert(base.pathname.endsWith('/'), 'Une URL de base terminée par / est requise');
let requests = 0;
async function get(path) {
  const url = new URL(path,base);
  assert.equal(url.origin,base.origin,'Ressource du même site');
  assert(url.pathname.startsWith(base.pathname),`Chemin hors PWA : ${url}`);
  const r = await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(20000)});
  assert.equal(r.status,200,`HTTP ${r.status} : ${url}`);requests++;
  return r;
}
try {
 const html = await (await get('')).text();
 const catalogue = await (await get('catalogue.json')).json();
 if(process.argv[3])assert.equal(catalogue.version,process.argv[3],'Édition publiée attendue');
 assert.equal(catalogue.axes.length,5);assert(catalogue.items.length>=19);
 const manifest = await (await get('manifest.webmanifest')).json();
 assert.equal(manifest.display,'standalone');
 for(const field of ['start_url','scope','id'])assert.equal(new URL(manifest[field],base).pathname,base.pathname,`Manifeste : ${field}`);
 const worker=await (await get('sw.js')).text();assert(worker.includes('precacheAndRoute'));
 for(const icon of manifest.icons)await get(icon.src);
 for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g))if(match[1].includes('/assets/'))await get(match[1]);
 await get('logo-ln-ia.png');
 const pending=[...catalogue.items];
 await Promise.all(Array.from({length:4},async()=>{
   while(pending.length){const item=pending.shift();const bytes=Buffer.from(await (await get(item.path)).arrayBuffer());assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256,`Chapitre altéré : ${item.id}`);assert(worker.includes(item.path),`Chapitre absent du précache : ${item.id}`);}
 }));
 const guide=await (await get('guide/')).text();assert(guide.includes('archive-banner'));
 for(const path of ['guide/assets/css/styles.css','guide/assets/js/app.js','guide/data/quiz.json','guide/documents/fiche-preuves-imprimable.html'])await get(path);
 console.log(JSON.stringify({url:base.href,edition:catalogue.version,productions:catalogue.items.length,axes:catalogue.axes.length,requests,integrity:'OK',manifest:'OK',precache:'OK',guide:'OK'},null,2));
}catch(error){console.error(`Audit échoué : ${error.message}`);process.exitCode=1;}
