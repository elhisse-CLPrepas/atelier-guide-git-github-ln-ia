import { readdir, readFile, writeFile, mkdir, cp, access, unlink } from 'node:fs/promises';
import { resolve, basename, extname } from 'node:path';
import { createHash } from 'node:crypto';

const root = resolve(import.meta.dirname, '..');
const parent = resolve(root, '..');
const exists = async p => { try { await access(p); return true; } catch { return false; } };
const snapshots = resolve(root, 'content/heritage');
await mkdir(snapshots, { recursive: true });
await mkdir(resolve(root, 'public/library'), { recursive: true });
// Only these public workshop documents are imported. Never crawl neighbouring projects.
const sourceFiles = [
  'PROMPT-MAITRE-GitHub-VSCode-Codex-LN-IA.md', 'README.md',
  'RAPPORT-CONTROLE-MINI-SITE-V1-2026-08-12.md',
  'RAPPORT-DEPLOIEMENT-GITHUB-PAGES-2026-08-12.md',
  'RAPPORT-DIAGNOSTIC-ET-PREPARATION-GITHUB-PAGES-2026-08-12.md',
  'RAPPORT-INTEGRATION-LOGO-LN-IA-2026-08-14.md',
  'RAPPORT-VALIDATION-PEDAGOGIQUE-2026-08-15.md'
];
for (const name of sourceFiles) {
  if (await exists(resolve(parent, name))) await cp(resolve(parent, name), resolve(snapshots, name));
}
if (await exists(resolve(parent, 'index.html'))) {
  const guide = resolve(root, 'public/guide');
  await mkdir(guide, { recursive: true });
  for (const name of ['index.html', 'assets', 'data', 'documents']) {
    if (await exists(resolve(parent, name))) await cp(resolve(parent, name), resolve(guide, name), { recursive: true });
  }
  await cp(resolve(parent, 'assets/images/logo-ln-ia.png'), resolve(root, 'public/logo-ln-ia.png'));
  const css = resolve(guide, 'assets/css/styles.css');
  await writeFile(css, (await readFile(css, 'utf8')) + '\n.archive-banner{padding:1rem;background:#f8e4b7;color:#152d33;text-align:center}.archive-banner a{color:inherit;font-weight:bold}\n');
  const html = resolve(guide, 'index.html');
  await writeFile(html, (await readFile(html, 'utf8')).replace('<body>', '<body><div class="archive-banner">Support pédagogique hérité · <a href="../">Revenir au livre vivant LN-IA</a></div>'));
}

const axes = [
  { id: 'fondations', title: 'Comprendre & apprendre', short: 'Fondations', color: 'sage', description: 'Les repères, les commandes et les gestes qui donnent confiance.' },
  { id: 'pratique', title: 'Construire & expérimenter', short: 'Pratique', color: 'blue', description: 'Des parcours concrets, de la première modification à la preuve.' },
  { id: 'oria', title: 'Collaborer avec ORIA', short: 'ORIA CODE', color: 'purple', description: 'Le cadre de travail de votre Digital Twin et les prompts utiles.' },
  { id: 'preuves', title: 'Documenter & vérifier', short: 'Preuves', color: 'gold', description: 'Des traces lisibles, des contrôles et des validations situées.' },
  { id: 'publication', title: 'Publier & transmettre', short: 'Publication', color: 'teal', description: 'Faire vivre la bibliothèque, installer la PWA et partager les productions.' }
];
const items = [];
const titleOf = text => text.match(/^#\s+(.+)$/m)?.[1] || 'Production sans titre';
function register(text, filename, meta) {
  const id = filename.replace(/\.md$/i, '').toLowerCase().replace(/[^a-z0-9-]/g, '-');
  if (items.some(x => x.id === id)) throw new Error(`Identifiant en double : ${id}`);
  const words = text.split(/\s+/).length;
  items.push({ id, title: titleOf(text), description: meta.description || text.split('\n').find(l => l.length > 65 && !l.startsWith('#'))?.replace(/[*`]/g, '').slice(0, 180) || 'Une production à explorer dans le lecteur.',
    axis: meta.axis || 'pratique', status: meta.status || 'En cours', provenance: meta.provenance || 'Atelier autonome',
    date: meta.date || '2026-12-17', minutes: Math.max(1, Math.ceil(words / 200)),
    source: meta.source || `productions/${filename}`, path: `library/${id}.md`, sha256: createHash('sha256').update(text).digest('hex'), text });
}
for (const name of await readdir(snapshots)) {
  if (extname(name) !== '.md') continue;
  const prompt = name.startsWith('PROMPT-');
  register(await readFile(resolve(snapshots, name), 'utf8'), name, {
    axis: prompt ? 'oria' : name.includes('DEPLOIEMENT') || name.includes('DIAGNOSTIC') ? 'publication' : name === 'README.md' ? 'fondations' : 'preuves',
    status: prompt ? 'Cadre actif' : 'Archive héritée', provenance: prompt ? 'Atelier autonome' : 'Ancien guide · copie de référence',
    source: name, description: prompt ? 'Le cadre de collaboration avec ORIA CODE, adapté à cet atelier indépendant.' : 'Document hérité du guide initial. Ses validations et liens concernent le projet d’origine.'
  });
}
const datasets = [ ['commandes','fondations','Les commandes Git essentielles'], ['etapes','pratique','Le parcours pratique en quatorze étapes'], ['prompts','oria','Les prompts de collaboration'], ['erreurs','preuves','Diagnostiquer les erreurs fréquentes'], ['quiz','fondations','Quiz : vérifier ses connaissances'] ];
for (const [name, axis, title] of datasets) {
  const path = resolve(root, `public/guide/data/${name}.json`);
  if (!(await exists(path))) continue;
  const data = JSON.parse(await readFile(path, 'utf8'));
  const entries = Array.isArray(data) ? data : Object.values(data).flat();
  const text = `# ${title}\n\nSupport hérité du mini-site pédagogique. Le guide interactif conserve ses exercices et corrections.\n\n` + entries.map((entry,i) => `## ${entry.titre || entry.title || entry.question || `Repère ${i+1}`}\n\n` + Object.entries(entry).filter(([k])=>!['titre','title','id'].includes(k)).map(([k,v])=>`**${k}**\n\n${typeof v === 'string' ? v : JSON.stringify(v,null,2)}\n`).join('\n')).join('\n');
  register(text, `${name}.md`, { axis, status: 'Support pédagogique', provenance: 'Ancien guide · données locales', source: `data/${name}.json`, description: `${entries.length} repères issus du guide pédagogique, réunis dans un chapitre consultable hors connexion.` });
}
for (const name of (await readdir(resolve(root, 'productions'))).sort()) {
  if (!name.endsWith('.md')) continue;
  const raw = await readFile(resolve(root, 'productions', name), 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const meta = Object.fromEntries((match?.[1] || '').split('\n').filter(l=>l.includes(':')).map(l=>{ const i=l.indexOf(':'); return [l.slice(0,i).trim(),l.slice(i+1).trim()]; }));
  if (meta.visibility !== 'public') continue;
  if (!axes.some(a=>a.id === meta.axis)) throw new Error(`Axe invalide dans ${name}`);
  register(raw.slice(match?.[0].length || 0), name, meta);
}
items.sort((a,b) => (a.provenance.startsWith('Ancien') - b.provenance.startsWith('Ancien')) || a.title.localeCompare(b.title,'fr'));
// Delete only generated Markdown files inside the fixed public/library directory.
const library = resolve(root, 'public/library');
const current = new Set(items.map(item => basename(item.path)));
for (const name of await readdir(library)) {
  if (/^[a-z0-9-]+\.md$/.test(name) && !current.has(name)) await unlink(resolve(library,name));
}
for (const item of items) await writeFile(resolve(root, 'public', item.path), item.text);
const { version } = JSON.parse(await readFile(resolve(root,'package.json'),'utf8'));
const catalogue = { version, axes, items: items.map(({text,...item})=>({...item,search: text.toLowerCase()})) };
await writeFile(resolve(root, 'public/catalogue.json'), JSON.stringify(catalogue));
console.log(`Catalogue LN-IA : ${items.length} productions, ${axes.length} axes.`);
