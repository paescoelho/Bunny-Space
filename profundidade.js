'use strict';
// Depth on the phone: the light behind the page, the shortcuts and their logos sit at three
// distances and drift apart a little when the phone tilts, like the iPhone's own wallpaper.
// Each opening starts with one short settle. Only transforms move, on a few layers.
(()=>{
 const toque=matchMedia('(pointer:coarse)'),calmo=matchMedia('(prefers-reduced-motion:reduce)');
 if(!toque.matches)return;
 const raiz=document.documentElement,body=document.body;
 // On by default; only an explicit "off" in Preferences turns it off.
 const ligado=()=>{try{return localStorage.getItem('profundidade')!=='0'}catch{return true}};
 const estado=e=>{raiz.classList.remove('px-ativo','px-espera','px-negado');raiz.classList.add('px-'+e)};
 const pode=()=>!calmo.matches&&!body.classList.contains('classic')&&!body.classList.contains('calmo');
 const fundo=document.createElement('div');fundo.id='px-fundo';fundo.setAttribute('aria-hidden','true');
 body.prepend(fundo);raiz.classList.add('px');
 const grade=document.getElementById('grid'),topo=document.querySelector('header');
 const pedir=typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function';
 let alvo={x:0,y:0},agora={x:0,y:-.85},base=null,laco=0,ouvindo=false,chegou=false;

 const aplica=()=>{
  const {x,y}=agora;
  fundo.style.translate=`${(-x*15).toFixed(2)}px ${(-y*15).toFixed(2)}px`;
  grade.style.translate=`${(x*4).toFixed(2)}px ${(y*4).toFixed(2)}px`;
  topo.style.translate=`${(x*2).toFixed(2)}px ${(y*2).toFixed(2)}px`;
  grade.style.setProperty('--px-x',x.toFixed(3));grade.style.setProperty('--px-y',y.toFixed(3));
 };
 const passo=()=>{
  laco=0;
  if(!pode()){agora={x:0,y:0};alvo={x:0,y:0};aplica();return}
  // Eases toward the target; stops by itself when there is nothing left to move.
  const k=chegou?.14:.07;
  agora.x+=(alvo.x-agora.x)*k;agora.y+=(alvo.y-agora.y)*k;
  if(Math.abs(alvo.x-agora.x)<.002&&Math.abs(alvo.y-agora.y)<.002)agora={...alvo};
  aplica();
  if(agora.x!==alvo.x||agora.y!==alvo.y)laco=requestAnimationFrame(passo);
 };
 const anda=()=>{if(!laco)laco=requestAnimationFrame(passo)};

 const limite=v=>Math.max(-1,Math.min(1,v));
 const gira=e=>{
  if(e.beta==null||e.gamma==null)return;
  const a=(screen.orientation?.angle??window.orientation??0)%360;
  let x=e.gamma,y=e.beta;
  if(a===90||a===-270)[x,y]=[e.beta,-e.gamma];
  else if(a===270||a===-90)[x,y]=[-e.beta,e.gamma];
  else if(a===180||a===-180)[x,y]=[-e.gamma,-e.beta];
  // The resting position follows the hand slowly, so the page re-centers after a few seconds.
  if(!base)base={x,y};
  base.x+=(x-base.x)*.012;base.y+=(y-base.y)*.012;
  if(!chegou)estado('ativo');
  chegou=true;
  alvo={x:limite((x-base.x)/16),y:limite((y-base.y)/16)};
  anda();
 };
 const ouve=()=>{if(!ouvindo&&ligado()){addEventListener('deviceorientation',gira);ouvindo=true}};
 const para=()=>{if(ouvindo){removeEventListener('deviceorientation',gira);ouvindo=false}base=null;chegou=false;alvo={x:0,y:0};anda()};
 // Safari asks for the motion sensors only after a tap. A tap on a free area of the page is used,
 // never one on a shortcut or a button, so the question never gets in the way of opening a site.
 const libera=()=>pedir?DeviceOrientationEvent.requestPermission().then(r=>r==='granted').catch(()=>false):Promise.resolve(true);
 const toqueLivre=e=>{
  if(!ligado()||chegou)return;
  // The tour's last button is a good moment: the person has just finished reading.
  if(e.target.closest('#tour')){setTimeout(()=>{if(!document.getElementById('tour')||!document.querySelector('#tour .tr-card'))pede()},30);return}
  if(e.target.closest('a,button,input,select,textarea,label,dialog,.tile,#menuNome'))return;
  pede();
 };
 const pede=()=>{
  if(chegou)return;
  removeEventListener('click',toqueLivre,true);removeEventListener('touchend',toqueLivre,true);
  libera().then(ok=>{estado(ok?'espera':'negado');ok&&ouve()});
 };

 document.addEventListener('change',e=>{
  if(e.target.id!=='profundidade')return;
  if(e.target.checked&&chegou)return;
  const caixa=e.target;
  try{localStorage.setItem('profundidade',caixa.checked?'1':'0')}catch{}
  if(!caixa.checked){para();return}
  libera().then(ok=>{
   if(ok){ouve();return}
   estado('negado');
   caixa.checked=false;try{localStorage.setItem('profundidade','0')}catch{}
   typeof toast==='function'&&toast(trad('O Safari não liberou o movimento do aparelho.'));
  });
 });
 document.addEventListener('click',e=>{
  if(!e.target.closest('#pxAtivar'))return;
  try{localStorage.setItem('profundidade','1')}catch{}
  const c=document.getElementById('profundidade');if(c)c.checked=true;
  libera().then(ok=>{estado(ok?'espera':'negado');ok&&ouve()});
 });
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){if(ouvindo){removeEventListener('deviceorientation',gira);ouvindo=false}}
  else{base=null;ouve()}
 });
 calmo.addEventListener('change',anda);

 // Where the permission is already granted (or not needed), the events simply start to arrive.
 estado(pedir?'espera':'ativo');
 ouve();
 if(pedir){addEventListener('click',toqueLivre,true);addEventListener('touchend',toqueLivre,true)}
 if(pode())anda();else{agora={x:0,y:0};aplica()}
})();
