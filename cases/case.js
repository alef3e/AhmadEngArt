const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const html=document.documentElement;
const T=(fa,en)=>html.lang==='fa'?fa:en;
const num=(v,d=0)=>Number(v).toLocaleString(html.lang==='fa'?'fa-IR':'en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=(v,d=1)=>num(v*100,d)+T('٪','%');
let draw=()=>{};
function setLang(l){
  html.lang=l==='fa'?'fa':'en';html.dir=l==='fa'?'rtl':'ltr';
  try{localStorage.setItem('lang',html.lang)}catch(_){}
  draw();
}
function boot(fn){
  draw=fn;let l='en';try{l=localStorage.getItem('lang')||'en'}catch(_){}
  $('#lang').onclick=()=>setLang(html.lang==='fa'?'en':'fa');
  setLang(l);
}
// one tooltip for every element that carries data-tip
const tip=document.createElement('div');tip.className='tip';tip.hidden=true;document.body.append(tip);
const showTip=(el,x,y)=>{tip.textContent=el.dataset.tip;tip.hidden=false;const r=tip.getBoundingClientRect();tip.style.left=Math.max(8,Math.min(innerWidth-r.width-8,x-r.width/2))+'px';tip.style.top=Math.max(8,y-r.height-14)+'px'};
document.addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest('[data-tip]');el?showTip(el,e.clientX,e.clientY):tip.hidden=true});
document.addEventListener('focusin',e=>{const el=e.target.closest('[data-tip]');if(!el)return;const r=el.getBoundingClientRect();showTip(el,r.left+r.width/2,r.top)});
document.addEventListener('focusout',()=>tip.hidden=true);
