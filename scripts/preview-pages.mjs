import { spawn } from 'node:child_process';
import { access } from 'node:fs/promises';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const root = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const portIndex = args.indexOf('--port');
const port = portIndex < 0 ? 4173 : Number(args[portIndex + 1]);
const verifyOnly = args.includes('--verify-only');
const noOpen = args.includes('--no-open') || verifyOnly;
const base = '/atelier-guide-git-github-ln-ia/';
const env = { ...process.env, LN_IA_BASE: base };
let server;
let stopped = false;

function stop() {
  stopped = true;
  if (server && server.exitCode === null) server.kill();
}
process.on('SIGINT', stop);
process.on('SIGTERM', stop);

function run(script, extra = []) {
  return new Promise((done, reject) => {
    const child = spawn(process.execPath, [script, ...extra], { cwd: root, env, stdio: 'inherit', windowsHide: true });
    const cancel = () => child.kill();
    process.on('SIGINT', cancel);
    process.on('SIGTERM', cancel);
    child.once('error', reject);
    child.once('exit', (code, signal) => {
      process.off('SIGINT', cancel);process.off('SIGTERM', cancel);
      code === 0 && !signal ? done() : reject(Error(`Etape interrompue ou en echec : ${script} (code ${code ?? signal}).`));
    });
  });
}

async function freePort() {
  await new Promise((done, reject) => {
    const probe = createServer();
    probe.once('error', () => reject(Error(`Le port ${port} est occupe. Fermez l'ancien apercu ou utilisez -Port 4174.`)));
    probe.listen({ port, host: '127.0.0.1', exclusive: true }, () => probe.close(done));
  });
}

async function check(url, kind) {
  const response = await fetch(url, { signal: AbortSignal.timeout(3000), cache: 'no-store' });
  if (!response.ok) throw Error(`HTTP ${response.status} : ${url}`);
  const text = await response.text();
  if (kind === 'catalogue') {
    const data = JSON.parse(text);
    if (!data.items?.length || data.axes?.length !== 5) throw Error('Catalogue incomplet.');
    return data;
  }
  if (kind === 'manifest' && JSON.parse(text).display !== 'standalone') throw Error('Manifeste PWA invalide.');
  if (kind === 'worker' && !/precacheAndRoute/.test(text)) throw Error('Service worker introuvable.');
  if (kind === 'chapter' && !text.startsWith('#')) throw Error('Chapitre Markdown introuvable.');
  if (kind === 'guide' && !text.includes('archive-banner')) throw Error('Guide de reference introuvable.');
  return text;
}

try {
  if (!Number.isInteger(port) || port < 1024 || port > 65535) throw Error('Port invalide.');
  const [major, minor] = process.versions.node.split('.').map(Number);
  if (major < 22 || (major === 22 && minor < 12)) throw Error('Node.js 22.12 ou ulterieur est requis.');
  try { await access(resolve(root, 'node_modules/vite/bin/vite.js')); }
  catch { throw Error(`Dependances absentes. Depuis "${root}", executez npm.cmd ci, puis relancez le lanceur.`); }
  await freePort();
  console.log('\nLN-IA | APERCU LOCAL GITHUB PAGES\nCompilation de la PWA avec le prefixe du depot...\n');
  await run(resolve(root, 'scripts/catalogue.mjs'));
  if (stopped) throw Error('Lancement annule.');
  await run(resolve(root, 'node_modules/vite/bin/vite.js'), ['build']);
  await run(resolve(root, 'scripts/verify.mjs'));
  if (stopped) throw Error('Lancement annule.');
  const url = `http://127.0.0.1:${port}${base}`;
  server = spawn(process.execPath, [resolve(root, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, env, stdio: ['ignore','pipe','pipe'], windowsHide: true });
  let failure;
  server.once('error', e => failure = e);
  server.stderr.on('data', data => process.stderr.write(data));
  server.stdout.on('data', data => process.stdout.write(data));
  let ready = false;
  for (let i = 0; i < 80 && !stopped; i++) {
    if (failure) throw failure;
    if (server.exitCode !== null) throw Error('Le serveur de previsualisation s est arrete.');
    try { await check(url); ready = true; break; } catch { await delay(250); }
  }
  if (!ready) throw Error('Le serveur local ne repond pas.');
  const catalogue = await check(url + 'catalogue.json', 'catalogue');
  await check(url + 'manifest.webmanifest', 'manifest');
  await check(url + 'sw.js', 'worker');
  await check(url + catalogue.items[0].path, 'chapter');
  await check(url + 'guide/', 'guide');
  console.log(`\nApercu pret : ${url}\n${catalogue.items.length} chapitres | manifeste, service worker et guide accessibles sous le prefixe GitHub Pages.\n`);
  console.log('Ceci est un apercu local. Aucune publication GitHub Pages n est effectuee.');
  if (verifyOnly) {
    stop();
    console.log('Verification terminee. Serveur arrete.');
  } else {
    if (!noOpen) {
      if (process.platform !== 'win32') throw Error('Ouverture automatique reservee a Windows. Utilisez --no-open.');
      const opener = spawn('powershell.exe', ['-NoProfile', '-Command', `Start-Process -FilePath '${url}'`], { stdio: 'ignore', windowsHide: true });
      opener.on('error', () => console.log(`Ouvrez manuellement : ${url}`));
      opener.on('exit', code => { if (code) console.log(`Ouvrez manuellement : ${url}`); });
    }
    console.log('Laissez cette fenetre ouverte. Pour arreter le serveur : Ctrl+C.\n');
    await new Promise(done => server.once('exit', done));
    if (!stopped) throw Error('Le serveur s est arrete de facon inattendue.');
  }
} catch (error) {
  stop();console.error(`\nLN-IA : ${error.message}`);process.exitCode = 1;
}
