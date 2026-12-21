'use strict';
// The doorman of the mascot: notices when he should go out and what called him.
// The stroll (passeio.js and its scenes) is read only when he is about to leave.
{
// The page stays still for its first 3 seconds.
const calma=(performance.getEntriesByName('bunny-ready')[0]?.startTime||0)+3000;
let timer,linger,calledAt=0,gone=0;const vistos=new Map();
// Place in the layout. Ignores the cards that are swinging or gliding at this moment.
const lugar=n=>{const w=n.offsetWidth,h=n.offsetHeight;let x=n.offsetLeft,y=n.offsetTop;for(let o=n.offsetParent;o;o=o.offsetParent){x+=o.offsetLeft+o.clientLeft;y+=o.offsetTop+o.clientTop}return {left:x,top:y,right:x+w,width:w,height:h}};
const porta=bunny.porta={pointer:null,convite:null,lugar,descansa:rest,para:()=>clearTimeout(timer)};
const livre=()=>!document.hidden&&options().anim&&options().passeio!=='0'&&!calmly.matches&&$('#rest').hidden&&innerWidth>=640&&!body.classList.contains('quiet')&&!drag&&!document.querySelector('dialog[open],#previsao:popover-open,#folhas :focus');
const abre=()=>need('passeio.css','estudio.js','tipos.js','passeio.js','travessuras.js','temas.js').then(()=>bunny.rua);
const sai=async o=>livre()?(await abre()).outing(o):false;
function rest(ms){
 clearTimeout(timer);if(options().passeio==='0')return;
 timer=setTimeout(()=>{
  // With nobody around he stays home, and the page has nothing to draw.
  if(bunny.sossego()||document.hidden)addEventListener('pointermove',()=>rest(5000),{once:true,passive:true});
  else if(bunny.fora)rest(6000);
  else sai().then(went=>{if(went===false)rest(6000)},()=>{});
 },ms);
}

// --- Ten ways to call him ---
// Clicks always work. The others need him at home and wait at least 45 s between them.
const call=(o,polite)=>{if(bunny.passeando&&o.x!==undefined&&(!polite||o.motivo==='novo'||o.tema)){porta.convite=o;return}if(polite&&(performance.now()<calma||bunny.fora||Date.now()-calledAt<(o.tema?8000:45000)||bunny.sossego()))return;calledAt=Date.now();bunny.rua?.stop();setTimeout(()=>sai(o).catch(()=>{}),40)};
// The mouse rests on a card: 1.5 s when the kind of the site is known, at most once every two minutes, 4 s on the others.
addEventListener('pointermove',e=>{
 porta.pointer={x:e.clientX,y:e.clientY,t:Date.now()};clearTimeout(linger);const d=e.target.closest?.('#grid .tile');if(!d||performance.now()<calma)return;
 const go=tema=>{const r=lugar(d);call({motivo:'demora',x:r.left+r.width/2,y:r.top,tema},true)};
 linger=setTimeout(async()=>{
  const id=d.dataset.id,at=Date.now(),still=linger;await need('tipos.js');if(still!==linger)return;
  if(tipoDoSite.de(by(id),state.items)&&at-(vistos.get(id)||0)>12e4){vistos.set(id,at);go(id)}
  else if(!bunny.passeando)linger=setTimeout(go,2500)
 },1500)
},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{porta.pointer=null;clearTimeout(linger)});
// Remembers, only in this browser, the last shortcut that was opened, to greet you when you come back from it.
const abriu=e=>{const id=e.target.closest?.('#grid .tile a[href^="http"],#inside .tile a[href^="http"]')?.closest('.tile').dataset.id;if(id&&(e.type==='click'||e.button===1))try{localStorage.setItem('visita',id+' '+Date.now())}catch{}};
document.addEventListener('click',abriu,true);document.addEventListener('auxclick',abriu,true);
async function voltou(){
 const [id,at]=(localStorage.getItem('visita')||'').split(' '),ago=Date.now()-at;if(!id||ago<15e3)return;localStorage.removeItem('visita');
 const t0=by(id),show=t0?.parent===space?t0:by(t0?.parent);if(ago>216e5||!show)return;
 await need('tipos.js');if(!tipoDoSite.de(t0,state.items))return;
 const d=grid.querySelector(`[data-id="${CSS.escape(show.id)}"]`);if(!d)return;const r=lugar(d);vistos.set(show.id,Date.now());return {motivo:'volta',x:r.left+r.width/2,y:0,tema:show.id};
}
const sobre=(n,motivo,polite)=>{const r=n.getBoundingClientRect();call({motivo,x:r.x+r.width/2,y:0},polite)};
addEventListener('bunny-sai',e=>call(e.detail));
$('time').addEventListener('click',()=>sobre($('time'),'pressa'));
addEventListener('dblclick',e=>{if(!e.target.closest('button,a,input,dialog,article,.tile,#previsao,header'))call({motivo:'pressa',x:e.clientX,y:e.clientY})});
addEventListener('bunny-novo',()=>setTimeout(()=>{const d=grid.lastElementChild,r=d?.getBoundingClientRect();if(r)call({motivo:'novo',x:r.left+r.width/2,y:r.top,tema:d.dataset.id},true)},900));
addEventListener('bunny-noticias',()=>call({cenas:['le']},true));
addEventListener('bunny-hora',()=>sobre($('time'),'hora',true));
addEventListener('bunny-cena',e=>{bunny.rua?.stop();setTimeout(async()=>{if(livre())(await abre()).cena(e.detail)},60)});
addEventListener('bunny-tempo',()=>{bunny.rua?.stop();clearTimeout(timer)});addEventListener('bunny-livre',()=>rest(9000));
addEventListener('bunny-layout',()=>{if(bunny.passeando)bunny.rua.layout();else if(options().passeio!=='0')rest(6000)});
document.addEventListener('visibilitychange',()=>{bunny.rua?.stop();if(document.hidden){gone=Date.now();return}setTimeout(async()=>{const v=state&&await voltou();if(v)call(v);else if(Date.now()-gone>60000)call({motivo:'volta'},true)},900);rest(5000)});
document.addEventListener('dragstart',()=>{if(!bunny.passeando)rest(9000)});
// After a visit, he goes straight to that shortcut.
const falta=Math.max(0,calma-performance.now());rest(falta+1500);
setTimeout(async()=>{if(bunny.passeando||!livre())return;const v=await voltou();if(v)call(v)},falta+700);
}
