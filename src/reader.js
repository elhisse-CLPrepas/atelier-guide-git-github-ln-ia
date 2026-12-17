import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { icon } from './icons.js';
import { state, save, download, markCompleted, setReadingProgress } from './storage.js';

const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export async function mountReader({item,catalogue,main,isCurrent,onClose,onRead,toast}){
 const response=await fetch(`./${item.path}`);if(!response.ok)throw Error('Chapitre indisponible');
 const markdown=await response.text();if(!isCurrent())return ()=>{};
 const html=DOMPurify.sanitize(marked.parse(markdown),{FORBID_TAGS:['iframe','form','input','style'],FORBID_ATTR:['style']});
 const axis=catalogue.axes.find(a=>a.id===item.axis);
 main.innerHTML=`<div class="reader-toolbar"><button class="button outline" id="back-library">${icon('grid')} Bibliothèque</button><span class="reader-axis">${axis.title}</span><div class="reader-tools"><button class="icon-button" id="font-less" aria-label="Réduire la taille du texte">A−</button><button class="icon-button" id="font-more" aria-label="Agrandir la taille du texte">A+</button><button class="icon-button" id="reader-bookmark" aria-label="Ajouter ou retirer le signet">${icon('bookmark')}</button><button class="icon-button" id="focus" aria-label="Activer ou quitter le mode concentration" aria-pressed="false">${icon('focus')}</button><button class="icon-button" id="download-chapter" aria-label="Télécharger ce chapitre en Markdown">${icon('download')}</button><button class="button outline" id="print-chapter">Imprimer</button></div></div><div class="reader-progress-track"><span id="reader-progress"></span></div><div class="reader-layout"><aside class="reader-toc"><p class="eyebrow">DANS CE CHAPITRE</p><nav aria-label="Sommaire du chapitre" id="toc"></nav><div class="reader-info"><span>${icon('clock')} ${item.minutes} min de lecture</span><span>${esc(item.status)}</span><small>${esc(item.provenance)}</small></div></aside><div class="reader-paper"><div class="chapter-meta"><span class="axis-tag ${axis.color}">${axis.short}</span><span>Source : ${esc(item.source)}</span></div>${item.provenance.startsWith('Ancien')?'<div class="archive-notice">Archive de référence : les validations, liens et déploiements décrits concernent le projet d’origine.</div>':''}<article class="prose" id="chapter" style="font-size:${Math.min(24,Math.max(16,state.font))}px">${html}</article><section class="reader-note"><label for="chapter-note">${icon('pen')} Ma note de lecture</label><p>Enregistrée sur cet appareil. Exportez votre carnet pour la sauvegarder.</p><textarea id="chapter-note" rows="5" maxlength="100000" placeholder="Une idée, une question, un prochain geste…"></textarea><span id="note-status" role="status"></span></section><div class="chapter-end"><button class="button outline" id="mark-read">${icon('check')} Marquer comme lu</button><button class="button primary" id="next-chapter">Chapitre suivant</button></div></div></div>`;
 const $=s=>main.querySelector(s);
 $('.reader-toolbar').append($('.reader-progress-track'));
 state.last=item.id;save();document.title=`${item.title} · LN-IA`;
 const article=$('#chapter');
 const headings=[...article.querySelectorAll('h1,h2,h3')];
 headings.forEach((h,i)=>h.id=`section-${i}`);
 $('#toc').innerHTML=headings.map(h=>`<a class="toc-${h.tagName.toLowerCase()}" href="#${h.id}">${esc(h.textContent)}</a>`).join('');
 $('#toc').querySelectorAll('a').forEach((a,i)=>a.onclick=e=>{e.preventDefault();headings[i].scrollIntoView({behavior:'smooth'});});
 article.querySelectorAll('a').forEach(a=>{
  const href=a.getAttribute('href')||'';
  if(/^https?:/i.test(href)){a.target='_blank';a.rel='noopener noreferrer';}
  else if(href.startsWith('#')){a.onclick=e=>{e.preventDefault();const target=headings.find(h=>h.textContent.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')===href.slice(1));if(target)target.scrollIntoView({behavior:'smooth'});else toast('Cette ancre appartient au document source.');};}
  else if(!/^mailto:/i.test(href)){
   const target=catalogue.items.find(i=>i.source===href.replace(/^\.\//,''));
   a.onclick=e=>{e.preventDefault();if(target)onRead(target.id);else toast('Ce lien appartient au contexte du document source.');};
  }
 });
 $('#back-library').onclick=onClose;
 const bookmark=$('#reader-bookmark');
 function bookmarkUI(){bookmark.classList.toggle('saved',state.bookmarks.includes(item.id));bookmark.setAttribute('aria-pressed',state.bookmarks.includes(item.id));}
 bookmarkUI();bookmark.onclick=()=>{const index=state.bookmarks.indexOf(item.id);if(index<0)state.bookmarks.push(item.id);else state.bookmarks.splice(index,1);save();bookmarkUI();};
 $('#focus').setAttribute('aria-pressed',String(document.body.classList.contains('focus-mode')));
 $('#focus').onclick=()=>{document.body.classList.toggle('focus-mode');$('#focus').setAttribute('aria-pressed',document.body.classList.contains('focus-mode'));};
 function resize(delta){state.font=Math.min(24,Math.max(16,state.font+delta));article.style.fontSize=state.font+'px';save();}
 $('#font-less').onclick=()=>resize(-1);$('#font-more').onclick=()=>resize(1);
 $('#download-chapter').onclick=()=>download(item.id+'.md',markdown,'text/markdown;charset=utf-8');
 $('#print-chapter').onclick=()=>window.print();
 const note=$('#chapter-note');note.value=state.notes[item.id]||'';
 note.oninput=()=>{state.notes[item.id]=note.value;$('#note-status').textContent=save()?'Note enregistrée sur cet appareil.':'Stockage indisponible : exportez le carnet.';};
 if(state.completed.includes(item.id))$('#mark-read').textContent='Chapitre marqué comme lu';
 $('#mark-read').onclick=()=>{markCompleted(item.id);save();$('#mark-read').textContent='Chapitre marqué comme lu';$('#reader-progress').style.width='100%';toast('Lecture terminée.');};
 const axisItems=catalogue.items.filter(i=>i.axis===item.axis);const index=axisItems.findIndex(i=>i.id===item.id);const next=axisItems[index+1];
 $('#next-chapter').textContent=next?'Chapitre suivant':'Retour à la bibliothèque';$('#next-chapter').onclick=()=>next?onRead(next.id):onClose();
 let frame=0, saveTimer=0, disposed=false;
 function updateProgress(){
  frame=0;if(disposed||!isCurrent())return;
  const top=article.getBoundingClientRect().top+window.scrollY;
  const distance=Math.max(1,article.offsetHeight-window.innerHeight/2);
  const p=Math.min(1,Math.max(0,(window.scrollY-top+180)/distance));
  setReadingProgress(item.id,p);$('#reader-progress').style.width=`${state.progress[item.id]*100}%`;
  if(!saveTimer)saveTimer=setTimeout(()=>{saveTimer=0;save();},250);
 }
 const onScroll=()=>{if(!frame)frame=requestAnimationFrame(updateProgress);};
 const restored=Math.min(1,Math.max(0,state.progress[item.id]||0));
 $('#reader-progress').style.width=`${restored*100}%`;
 article.tabIndex=-1;article.focus({preventScroll:true});
 window.scrollTo(0,0);
 const restoreFrame=requestAnimationFrame(()=>{
  if(disposed||!isCurrent())return;
  if(restored>0&&restored<1){const top=article.getBoundingClientRect().top+scrollY;window.scrollTo(0,top+restored*Math.max(1,article.offsetHeight-innerHeight/2)-180);}
  window.addEventListener('scroll',onScroll,{passive:true});
 });
 const flush=()=>{if(saveTimer){clearTimeout(saveTimer);saveTimer=0;}save();};
 window.addEventListener('pagehide',flush);
 return ()=>{disposed=true;window.removeEventListener('scroll',onScroll);window.removeEventListener('pagehide',flush);cancelAnimationFrame(frame);cancelAnimationFrame(restoreFrame);flush();document.title='Le livre vivant · LN-IA';};
}
