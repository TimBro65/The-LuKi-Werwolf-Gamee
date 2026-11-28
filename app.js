// Platzhalter, falls ein Kartenbild fehlt
document.querySelectorAll('img[data-emoji]').forEach(img=>{
  const ersatz=()=>{const p=document.createElement('div');p.className='platzhalter';p.textContent=img.dataset.emoji;img.replaceWith(p)};
  img.addEventListener('error',ersatz);
  if(img.complete&&img.naturalWidth===0)ersatz();
});
// Rolle öffnen
const m=document.createElement('div');m.className='modal';
m.innerHTML='<div class="modal-inhalt" role="dialog" aria-modal="true"><button class="zu" aria-label="Schließen">✕</button><div class="m-bild"></div><div class="m-text"></div></div>';
document.body.append(m);
const inhalt=m.firstElementChild,zu=m.querySelector('.zu');
const schliessen=()=>m.classList.remove('offen');
document.querySelectorAll('.rolle .bild').forEach(b=>b.addEventListener('click',()=>{
  const r=b.closest('.rolle');
  inhalt.style.setProperty('--farbe',r.style.getPropertyValue('--farbe'));
  m.querySelector('.m-bild').replaceChildren(b.firstElementChild.cloneNode(true));
  m.querySelector('.m-text').innerHTML=r.querySelector('.details').innerHTML;
  m.classList.add('offen');zu.focus();
}));
zu.addEventListener('click',schliessen);
m.addEventListener('click',e=>{if(e.target===m)schliessen()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')schliessen()});
