import './style.css';
import { icon } from './icons.js';
import { state, save, exportNotebook, importNotebook } from './storage.js';
import { registerSW } from 'virtual:pwa-register';
import { selectProductions } from './library.js';
import { viewRoutes, readRoute } from './routes.js';

const $ = (s, p=document) => p.querySelector(s);
export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let catalogue, currentView = 'library', currentAxis = 'all', query = '', installation, readerCleanup, activeReaderId = null, readerRequest = 0;
const app = $('#app');
document.documentElement.dataset.theme = state.theme === 'dark' ? 'dark' : 'light';
export function toast(message) { $('#toast').textContent = message; $('#toast').classList.add('visible'); clearTimeout(toast.timer); toast.timer = setTimeout(()=>$('#toast').classList.remove('visible'),4000); }
let updateApp;
function shell() {
 app.innerHTML = `
  <aside class="sidebar">
    <a class="brand" href="#" aria-label="LN-IA — Bibliothèque"><img src="./logo-ln-ia.png" alt="LN-IA"><span>LE LIVRE VIVANT</span></a>
    <p class="nav-label">VOTRE ESPACE DE SAVOIR</p>
    <nav aria-label="Navigation principale">
      <button class="nav-item active" data-view="library">${icon('grid')} Bibliothèque <span class="nav-count">${catalogue.items.length}</span></button>
      <button class="nav-item" data-view="axes">${icon('layers')} Explorer les axes</button>
      <button class="nav-item" data-view="bookmarks">${icon('bookmark')} Mes signets</button>
      <button class="nav-item" data-view="notebook">${icon('pen')} Mon carnet</button>
    </nav>
    <div class="sidebar-chapters"><p class="nav-label">LES AXES DU LIVRE</p>${catalogue.axes.map(a=>`<button class="axis-link" data-axis="${a.id}"><span class="dot ${a.color}"></span>${a.short}<small>${catalogue.items.filter(i=>i.axis===a.id).length}</small></button>`).join('')}</div>
    <div class="sidebar-bottom"><div class="oria-avatar">O<span></span></div><div><strong>ORIA CODE</strong><small>Votre Digital Twin</small></div></div>
    <p class="sidebar-motto">L’humain décide.<br>Le savoir se construit.</p>
  </aside>
  <div class="workspace">
    <header class="topbar"><div class="breadcrumb">Atelier LN-IA <span>/</span> <strong id="breadcrumb">Bibliothèque</strong></div><div class="top-actions"><span class="connection" id="connection"></span><button class="icon-button" id="theme" aria-label="Changer le thème">${icon('moon')}</button><button class="button install" id="install">${icon('download')} <span>Installer l’application</span></button></div></header>
    <main id="main" tabindex="-1"></main>
    <footer class="footer"><span>LN-IA · Prof. Abderrahman El Hisse</span><span>Atelier indépendant · Édition ${escapeHTML(catalogue.version)} <button id="reload">${icon('refresh')} Recharger</button></span></footer>
  </div>
  <div id="update-banner" class="update-banner" hidden><span>Une nouvelle édition du livre est disponible.</span><button class="button" id="apply-update">Mettre à jour</button><button class="icon-button" id="dismiss-update" aria-label="Fermer">${icon('close')}</button></div>
  <dialog id="install-dialog"><button class="dialog-close icon-button" aria-label="Fermer">${icon('close')}</button><div class="dialog-symbol">${icon('download')}</div><h2>Votre bibliothèque, à portée de main</h2><p>Installez LN-IA pour retrouver le livre comme une application.</p><ul><li><strong>Chrome ou Edge</strong> : ouvrez le menu du navigateur, puis « Installer » ou « Applications ».</li><li><strong>iPhone ou iPad</strong> : dans Safari, utilisez Partager puis « Sur l’écran d’accueil ».</li></ul><p>Une première connexion prépare le cache hors connexion. La disponibilité de l’installation dépend du navigateur et du déploiement HTTPS.</p><button class="button primary dialog-done">Compris</button></dialog>`;
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>navigate(b.dataset.view));
 document.querySelectorAll('[data-axis]').forEach(b=>b.onclick=()=>{currentAxis=b.dataset.axis;query='';navigate('library');$('#catalogue')?.scrollIntoView({behavior:'smooth'});});
 $('.brand').onclick=e=>{e.preventDefault();currentAxis='all';query='';navigate('library');};
 function themeUI(){const dark=state.theme==='dark';$('#theme').innerHTML=icon(dark?'sun':'moon');$('#theme').setAttribute('aria-label',dark?'Activer le mode clair':'Activer le mode nuit');$('#theme').setAttribute('aria-pressed',String(dark));}
 themeUI();
 $('#theme').onclick=()=>{state.theme=state.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=state.theme;save();themeUI();};
 $('#install-dialog h2').id='install-title';$('#install-dialog').setAttribute('aria-labelledby','install-title');
 if(window.matchMedia('(display-mode: standalone)').matches || navigator.standalone){$('#install').disabled=true;$('#install').innerHTML=icon('check')+'<span>Application installée</span>';}
 $('#install').onclick=async()=>{if(installation){await installation.prompt();await installation.userChoice;installation=null;}else $('#install-dialog').showModal();};
 $('.dialog-close').onclick=$('.dialog-done').onclick=()=>$('#install-dialog').close();
 $('#reload').onclick=async()=>{if(!navigator.onLine){toast('Vous êtes hors connexion. Le livre reste accessible dans sa version enregistrée.');return;}try{const reg=await navigator.serviceWorker?.getRegistration();if(reg){await reg.update();if(reg.waiting)$('#update-banner').hidden=false;else toast('Recherche terminée. Si une mise à jour est prête, elle sera proposée ici.');}else location.reload();}catch{toast('La vérification a échoué. Réessayez avec une connexion.');}};
 $('#apply-update').onclick=()=>updateApp?.(true);
 $('#dismiss-update').onclick=()=>$('#update-banner').hidden=true;
 connection();
}
function connection(){const e=$('#connection');if(e)e.innerHTML=`<span class="signal ${navigator.onLine?'online':''}"></span>${navigator.onLine?'En ligne':'Hors connexion'}`;}
window.addEventListener('online',connection);window.addEventListener('offline',connection);
window.addEventListener('beforeinstallprompt', e=>{e.preventDefault();installation=e;});
window.addEventListener('appinstalled',()=>{installation=null;if($('#install')){$('#install').disabled=true;$('#install').innerHTML=icon('check')+'<span>Application installée</span>';}toast('LN-IA est installé sur cet appareil.');});
function navigate(view){
 const changingView = currentView !== view;
 location.hash=viewRoutes[view];currentView=view;activeReaderId=null;readerRequest++;
 readerCleanup?.();readerCleanup=null;document.body.classList.remove('focus-mode');
 if(view==='bookmarks' && changingView){currentAxis='all';query='';}
 render();window.scrollTo(0,0);$('#main').focus({preventScroll:true});
}
function render(){
 document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===currentView));
 $('#breadcrumb').textContent={library:'Bibliothèque',axes:'Les axes du livre',bookmarks:'Mes signets',notebook:'Mon carnet'}[currentView] || 'Lecture';
 if(currentView==='axes')return renderAxes();
 if(currentView==='notebook')return renderNotebook();
 renderLibrary();
}
function renderLibrary(){
 const last=catalogue.items.find(i=>i.id===state.last);
 const saved=currentView==='bookmarks';
 $('#main').innerHTML=`
 ${saved?`<section class="page-heading"><p class="eyebrow">VOTRE SÉLECTION PERSONNELLE</p><h1>À retrouver, à relire.</h1><p>Les chapitres que vous avez mis de côté, conservés sur cet appareil.</p></section>`:`
 <section class="hero">
   <div class="hero-copy"><p class="eyebrow"><span class="edition-dot"></span> L’ATELIER DEVIENT UN LIVRE</p><h1>Le savoir se construit.<br><em>Gardons-en la trace.</em></h1><p>Vos idées, vos expériences et vos productions réunies dans une bibliothèque vivante. À explorer, à enrichir et à transmettre.</p><div class="hero-buttons"><button class="button primary" id="begin">${icon('book')} ${last?'Reprendre ma lecture':'Ouvrir le livre'}</button><button class="text-button" id="explore">Explorer les axes</button></div><div class="hero-meta"><span>${catalogue.axes.length} axes de savoir</span><span>${catalogue.items.length} productions</span><span>Une histoire en construction</span></div></div>
   <div class="book-scene" aria-label="Couverture du livre vivant LN-IA"><div class="book-shadow"></div><div class="book-cover"><div class="cover-top">LABORATOIRE NUMÉRIQUE · IA</div><div class="cover-symbol">${icon('layers')}</div><div class="cover-title">LE LIVRE<br>VIVANT<span>DE L’ATELIER</span></div><div class="cover-rule"></div><p>Apprendre. Produire.<br>Documenter. Transmettre.</p><div class="cover-bottom"><span>LN—IA</span><small>ÉDITION ÉVOLUTIVE</small></div></div><div class="book-sticker">Un livre qui grandit<br><strong>avec vous.</strong></div></div>
 </section>
 <section class="quick-strip" aria-label="Les possibilités du livre"><div>${icon('layers')}<span>Plusieurs axes.<strong>Votre propre parcours.</strong></span></div><div>${icon('bookmark')}<span>Une lecture à votre rythme.<strong>Retrouvez votre fil.</strong></span></div><div>${icon('globe')}<span>Installable et disponible hors ligne.<strong>Après la première connexion.</strong></span></div></section>`}
 <section class="library-section" id="catalogue"><div class="section-title"><div><p class="eyebrow">${saved?'LES CHAPITRES CONSERVÉS':'LA COLLECTION'}</p><h2>${saved?'Mes signets':'Explorez la bibliothèque'}</h2></div><div class="view-switch"><button class="icon-button selected" id="grid-view" aria-label="Vue en grille">${icon('grid')}</button><button class="icon-button" id="list-view" aria-label="Vue en liste">${icon('list')}</button></div></div>
 <div class="library-controls"><div class="filter-list" aria-label="Filtrer par axe"><button data-filter="all" class="filter ${currentAxis==='all'?'selected':''}">Tous les axes</button>${catalogue.axes.map(a=>`<button class="filter ${currentAxis===a.id?'selected':''}" data-filter="${a.id}">${a.short}</button>`).join('')}</div><label class="search-box">${icon('search')}<input type="search" id="search" placeholder="Rechercher dans le livre…" aria-label="Rechercher dans les productions" value="${escapeHTML(query)}"></label></div>
 <div class="results-meta"><span id="result-count" role="status"></span><label>Trier par <select id="sort"><option value="editorial">Sélection éditoriale</option><option value="title">Titre</option><option value="date">Date récente</option></select></label></div><div class="cards" id="cards"></div>
 </section><section class="contribute"><div class="contribute-icon">${icon('pen')}</div><div><p class="eyebrow">LA SUITE S’ÉCRIT ICI</p><h2>Chaque production mérite sa place.</h2><p>Un objectif, une trace, une preuve. Faites grandir votre livre au fil de l’atelier.</p></div><button class="button outline" id="contribute">Documenter une production</button></section>`;
 $('#begin')?.addEventListener('click',()=>openReader(last?.id || 'bienvenue'));
 $('#explore')?.addEventListener('click',()=>navigate('axes'));
 $('#contribute').onclick=()=>openReader('publier-une-production');
 $('#search').oninput=e=>{query=e.target.value;renderCards();};
 $('#sort').onchange=renderCards;
 document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{currentAxis=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('selected',x===b));renderCards();});
 $('#grid-view').onclick=()=>{ $('#cards').classList.remove('list-mode');$('#grid-view').classList.add('selected');$('#list-view').classList.remove('selected');};
 $('#list-view').onclick=()=>{ $('#cards').classList.add('list-mode');$('#list-view').classList.add('selected');$('#grid-view').classList.remove('selected');};
 renderCards();
}
function renderCards(){
 const items=selectProductions(catalogue.items,{axis:currentAxis,query,sort:$('#sort').value,bookmarks:currentView==='bookmarks'?state.bookmarks:null});
 $('#result-count').textContent=`${items.length} production${items.length>1?'s':''}${query?' pour « '+query+' »':''}`;
 $('#cards').innerHTML=items.length?items.map(card).join(''):`<div class="empty-state">${icon('book')}<h3>${currentView==='bookmarks'?'Votre sélection commence ici.':'Aucune production trouvée.'}</h3><p>${currentView==='bookmarks'?'Ajoutez un signet depuis une carte ou le lecteur.':'Essayez un autre mot ou un autre axe.'}</p><button class="button outline" id="clear-filters">Voir toute la bibliothèque</button></div>`;
 document.querySelectorAll('[data-read]').forEach(b=>b.onclick=()=>openReader(b.dataset.read));
 document.querySelectorAll('[data-bookmark]').forEach(b=>b.onclick=()=>{toggleBookmark(b.dataset.bookmark);renderCards();});
 $('#clear-filters')?.addEventListener('click',()=>{currentAxis='all';query='';navigate('library');});
 document.querySelectorAll('[data-filter]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===currentAxis)));
}
function card(item){const axis=catalogue.axes.find(a=>a.id===item.axis);const progress=state.progress[item.id]||0;const bookmarked=state.bookmarks.includes(item.id);return `<article class="production-card ${axis.color}"><div class="card-art"><span class="art-icon">${icon(item.axis==='oria'?'code':item.axis==='preuves'?'file':'book')}</span><span class="art-type">${item.provenance.startsWith('Ancien')?'LES ARCHIVES DU GUIDE':'LES PRODUCTIONS DE L’ATELIER'}</span><strong>${escapeHTML(axis.short)}</strong><span class="art-lines"></span><button class="card-bookmark ${bookmarked?'saved':''}" data-bookmark="${item.id}" aria-label="${bookmarked?'Retirer le signet':'Ajouter un signet'} : ${escapeHTML(item.title)}" aria-pressed="${bookmarked}">${icon('bookmark')}</button></div><div class="card-body"><div class="card-kicker"><span class="axis-tag ${axis.color}">${axis.short}</span><span class="reading-time">${item.minutes} min</span></div><h3><button data-read="${item.id}">${escapeHTML(item.title)}</button></h3><p>${escapeHTML(item.description)}</p><div class="card-bottom"><span>${escapeHTML(item.status)}</span><button class="read-button" data-read="${item.id}">${icon('book')} Lire</button></div>${progress>0?`<div class="reading-progress" aria-label="Lecture ${Math.round(progress*100)} %"><span style="width:${Math.round(progress*100)}%"></span></div>`:''}</div></article>`;}
export function toggleBookmark(id){const n=state.bookmarks.indexOf(id);if(n<0)state.bookmarks.push(id);else state.bookmarks.splice(n,1);if(!save())toast('Le stockage est indisponible. Exportez votre carnet.');else toast(n<0?'Signet ajouté.':'Signet retiré.');}
function renderAxes(){ $('#main').innerHTML=`<section class="page-heading"><p class="eyebrow">UN LIVRE, PLUSIEURS PORTES D’ENTRÉE</p><h1>Suivez votre curiosité.</h1><p>Chaque axe relie des productions autour d’une même intention. Commencez où vous voulez.</p></section><section class="axes-grid">${catalogue.axes.map(a=>`<button class="axis-card ${a.color}" data-open-axis="${a.id}"><span class="art-icon">${icon(a.id==='oria'?'code':a.id==='preuves'?'file':'layers')}</span><h2>${a.title}</h2><p>${a.description}</p><strong>${catalogue.items.filter(i=>i.axis===a.id).length} productions à découvrir</strong></button>`).join('')}<a class="axis-card guide-card" href="./guide/" target="_blank" rel="noopener">${icon('code')}<h2>Le guide interactif</h2><p>Commandes, exercices et quiz du support pédagogique d’origine.</p><strong>Ouvrir l’espace de pratique</strong></a></section>`;document.querySelectorAll('[data-open-axis]').forEach(b=>b.onclick=()=>{currentAxis=b.dataset.openAxis;query='';navigate('library');$('#catalogue').scrollIntoView();});}
function renderNotebook(){
 const notes=Object.entries(state.notes).filter(([id,note])=>note.trim()&&catalogue.items.some(i=>i.id===id));
 $('#main').innerHTML=`<section class="page-heading"><p class="eyebrow">LES TRACES DE VOTRE LECTURE</p><h1>Votre carnet de bord.</h1><p>Des notes personnelles conservées sur cet appareil. Exportez une copie pour les sauvegarder ou les transférer.</p><div class="notebook-actions"><button class="button primary" id="export">${icon('download')} Exporter mon carnet</button><label class="button outline import-label">Importer un carnet<input type="file" accept="application/json,.json" id="import" hidden></label></div></section><section class="notes-list">${notes.length?notes.map(([id,note])=>`<article class="note-card"><p class="eyebrow">NOTE DE LECTURE</p><h2>${escapeHTML(catalogue.items.find(i=>i.id===id).title)}</h2><p class="note-text">${escapeHTML(note)}</p><button class="text-button" data-note-read="${id}">Ouvrir le chapitre</button></article>`).join(''):`<div class="empty-state">${icon('pen')}<h2>Une idée à garder ?</h2><p>Ouvrez un chapitre et écrivez dans l’espace « Ma note de lecture ».</p><button class="button outline" id="browse">Explorer la bibliothèque</button></div>`}</section>`;
 $('#export').onclick=exportNotebook;$('#browse')?.addEventListener('click',()=>navigate('library'));
 $('#import').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>5e6)throw Error('Le carnet dépasse 5 Mo.');importNotebook(await f.text(),catalogue.items.map(i=>i.id));toast('Carnet importé. Les notes des chapitres correspondants ont été reprises.');renderNotebook();}catch(error){toast(error.message);}};
 document.querySelectorAll('[data-note-read]').forEach(b=>b.onclick=()=>openReader(b.dataset.noteRead));
}
async function openReader(id){
 const item=catalogue.items.find(i=>i.id===id);if(!item){history.replaceState(null,'',location.pathname+location.search);navigate('library');toast('Ce chapitre est introuvable. La bibliothèque reste accessible.');return;}
 const request=++readerRequest;
 readerCleanup?.();readerCleanup=null;currentView='reader';activeReaderId=id;$('#breadcrumb').textContent='Lecture';
 document.querySelectorAll('[data-view]').forEach(button=>button.classList.remove('active'));
 location.hash=`lire/${id}`;
 $('#main').innerHTML='<div class="loading" role="status">Ouverture du chapitre…</div>';
 try{const {mountReader}=await import('./reader.js');if(request!==readerRequest)return;const cleanup=await mountReader({item,catalogue,main:$('#main'),isCurrent:()=>request===readerRequest,onClose:()=>navigate('library'),onRead:openReader,toast});if(request===readerRequest)readerCleanup=cleanup;else cleanup();}catch(error){if(request!==readerRequest)return;$('#main').innerHTML='<div class="empty-state"><h1>Le chapitre n’a pas pu être chargé.</h1><p>Reconnectez-vous pour préparer la lecture hors connexion.</p><button class="button outline" id="retry">Réessayer</button></div>';$('#retry').onclick=()=>openReader(id);console.error(error);}
}
function followRoute(){
 const {view,id}=readRoute(location.hash);
 if(id){if(id!==activeReaderId)openReader(id);return;}
 if(currentView!==view)navigate(view);
}
window.addEventListener('hashchange',followRoute);
try{
 const r=await fetch('./catalogue.json');if(!r.ok)throw Error('Catalogue indisponible');catalogue=await r.json();shell();
 const initialRoute=readRoute(location.hash);if(initialRoute.id)openReader(initialRoute.id);else {currentView=initialRoute.view;render();}
 updateApp=registerSW({immediate:true,onNeedRefresh(){ $('#update-banner').hidden=false; },onOfflineReady(){toast('La bibliothèque est prête pour la lecture hors connexion.');},onRegisterError(e){console.error(e);toast('Le mode hors connexion n’a pas pu être préparé.');}});
}catch(error){app.innerHTML='<main class="empty-state"><h1>La bibliothèque attend sa connexion.</h1><p>Le catalogue n’a pas pu être chargé. Vérifiez votre connexion, puis rechargez la page.</p><button class="button primary" onclick="location.reload()">Recharger</button></main>';console.error(error);}
