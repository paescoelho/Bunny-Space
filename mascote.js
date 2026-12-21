'use strict';
// The body is a light turntable: every part sits on its own pivot and a single angle
// decides where it goes, how wide it looks and what is in front. No 3D library, no frames stored.
const bunny=(()=>{
 const me=document.getElementById('mascote'),still=matchMedia('(prefers-reduced-motion:reduce)');
 const at={},all=s=>[...me.querySelectorAll(s)],[lower]=all('.y-body'),[upper]=all('.y-top'),[hands]=all('.y-hands');
 for(const n of all('[data-y]'))at[n.dataset.y]=n;
 const parts={eyes:all('.m-eye'),lids:all('.m-lids'),specs:all('.m-specs')};
 const partes=name=>parts[name]??=all('.m-'+name);
 const quiet=()=>document.hidden||still.matches||document.body.classList.contains('calmo');
 const R=Math.PI/180,f=n=>+n.toFixed(2);
 let turn=0,spin=0,order='',held=new Set();
 // body and head angles in degrees: 0 faces you, 90 faces right, 180 shows the back.
 function pose(body,head=body,lag=0){
  turn=body;
  const c=Math.cos(body*R),s=Math.sin(body*R),C=Math.cos(head*R),S=Math.sin(head*R);
  const kb=Math.hypot(c,.8*s),kh=Math.hypot(C,.8*S),hw=190*kh,set=(n,t)=>at[n].setAttribute('transform',t);
  set('torso',`translate(200 0) scale(${f(kb)} 1)`);set('tail',`translate(${f(200-118*s)} 560)`);
  for(const [n,side] of [['1',-1],['2',1]]){
   set('p'+n,`translate(${f(200+side*72*c+8*s)} 540) scale(${f(1+.1*Math.abs(s))} 1)`);
   set('a'+n,`translate(${f(200+side*110*c-6*s)} 478) rotate(${f(-side*24*c-s*7)})`);
  }
  // Something printed on a round surface: slides, gets narrow and goes behind.
  const wrap=(n,phi,y,r,k)=>{const a=k+phi,w=Math.cos(a*R);at[n].style.display=w<.06?'none':'';set(n,`translate(${f(200+r*Math.sin(a*R))} ${y}) scale(${f(Math.max(w,0)/Math.cos(phi*R))} 1)`)};
  for(const [n,side] of [['l',-1],['r',1]])set(n,`translate(${f(200+side*87*C-14*S-side*S*16)} 258) rotate(${f(side*9*C-11*S+lag)}) scale(${f(Math.hypot(C,.66*S))} 1)`);
  set('head',`translate(200 0) scale(${f(kh)} 1)`);set('shade',`translate(200 0) scale(${f(S<0?-kh:kh)} 1)`);at.shade.setAttribute('opacity',f(Math.abs(S)*.62));
  set('nose',`translate(${f(200+(hw-17)*S)} 424)`);
  wrap('e1',-27.6,352,hw,head);wrap('e2',27.6,352,hw,head);wrap('x',0,429,hw+6*Math.abs(S),head);if(at.c1){wrap('c1',-55,430,hw,head);wrap('c2',55,430,hw,head)}
  const side=Math.abs(s)>.24?Math.sign(s):0,key=[side,c<-.1,S<0,...held].join();
  if(key===order)return;order=key;
  const limbs=side>0?['a2','p2','tail','torso','p1','a1']:side<0?['a1','p1','tail','torso','p2','a2']:c<0?['a1','a2','p1','p2','torso','tail']:['tail','a1','a2','p1','p2','torso'];
  for(const n of limbs)(held.has(n)?hands:lower).append(at[n]);
  upper.prepend(...S<0?[at.l,at.r]:[at.r,at.l]);
 }
 const ease=t=>t<.5?4*t*t*t:1-(2-2*t)**3/2;
 // The head leads, the body follows and the ears arrive last.
 function yaw(to,ms=300){
  const id=++spin,from=turn,t0=performance.now();let last=from;
  if(quiet()||Math.abs(to-from)<1){pose(to);return Promise.resolve()}
  return new Promise(done=>{
   const step=now=>{
    if(id!==spin)return done();
    const t=Math.min(1,Math.max(0,(now-t0)/ms)),h=from+(to-from)*ease(Math.min(1,t/.86)),b=from+(to-from)*ease(Math.max(0,(t-.14)/.86));
    const lag=Math.max(-24,Math.min(24,(last-h)*1.3));last=h;pose(b,h,lag);
    if(t<1)requestAnimationFrame(step);else{pose(((to+180)%360+360)%360-180);done()}
   };requestAnimationFrame(step);
  });
 }
 const hold=(p,n=3)=>['',...Array(n).fill(p),''],shut='scaleY(.08)';
 // Duration, poses of each part and, when there is one, the turns: [angle, time, pause].
 const gestures={
  pisca:[170,{eyes:['',shut,'']}],
  pula:[620,{all:['','scale(1.07,.9)','translateY(-80px) scale(.96,1.05)','scale(1.05,.94)',''],l:['','rotate(4deg)','rotate(-13deg)','rotate(9deg)',''],r:['','rotate(-4deg)','rotate(13deg)','rotate(-9deg)','']}],
  triste:[1900,{l:hold('rotate(-60deg) scaleY(.92)'),r:hold('rotate(60deg) scaleY(.92)'),eyes:hold('translateY(9px)')}],
  // Looking for something: the ears take turns and the eyes look around.
  busca:[1500,{l:['','rotate(-13deg)','rotate(3deg)',''],r:['','rotate(-3deg)','rotate(13deg)',''],eyes:['','translateX(-8px)','translateX(8px)','']}],
  // On his own, now and then
  piscadela:[480,{e1:hold(shut,2),top:hold('rotate(-4deg)',2)},[[14,200,180],[0,200,0]]],
  duplo:[460,{eyes:['',shut,'',shut,'']}],
  curioso:[1800,{top:hold('rotate(9deg)'),l:hold('rotate(-7deg)'),r:hold('rotate(5deg)')},[[24,320,1100],[0,320,0]]],
  fareja:[950,{x:['','translateY(-8px) rotate(7deg)','','translateY(-8px) rotate(-7deg)','','translateY(-5px)','']}],
  orelhinha:[560,{r:['','rotate(17deg)','rotate(-4deg)','rotate(9deg)','']}],
  escuta:[1900,{l:hold('rotate(15deg)'),r:hold('rotate(21deg)')},[[38,300,1200],[0,320,0]]],
  espia:[2300,{top:hold('translateY(4px)')},[[-62,360,480],[62,560,520],[0,340,0]]],
  respira:[2600,{body:['','scale(1.04,1.03)',''],top:['','translateY(-9px)','']}],
  danca:[2000,{all:['','rotate(-5deg)','rotate(5deg)','rotate(-5deg)','rotate(5deg)',''],a1:['','rotate(34deg)','','rotate(34deg)',''],a2:['','','rotate(-34deg)','','']},[[-26,400,0],[26,480,0],[-26,480,0],[0,400,0]]],
  alonga:[1600,{all:['','scale(1.04,.94)','scale(.95,1.08)','scale(.95,1.08)',''],l:['','','rotate(-12deg)','rotate(-12deg)',''],r:['','','rotate(12deg)','rotate(12deg)',''],eyes:['','',shut,shut,'']}],
  giro:[950,{all:['','scale(1.06,.9)','translateY(-46px)','translateY(-46px)','scale(1.05,.93)',''],a1:hold('rotate(58deg)'),a2:hold('rotate(-58deg)')},[[360,880,0]]],
  // In answer to something
  aceno:[1700,{a2:['','translateX(34px) rotate(-104deg)','translateX(34px) rotate(-76deg)','translateX(34px) rotate(-104deg)','translateX(34px) rotate(-76deg)',''],top:hold('rotate(-4deg)',4)}],
  horas:[1800,{eyes:hold('translate(8px,-13px)'),top:hold('rotate(3deg)')},[[34,300,1100],[0,300,0]]],
  boceja:[1900,{x:hold('scale(1.7,2)',2),eyes:hold(shut,2),top:hold('translateY(-6px) rotate(-5deg)',2),l:hold('rotate(-14deg)',2),r:hold('rotate(14deg)',2)}],
  acorda:[760,{top:['','rotate(-6deg)','rotate(6deg)','rotate(-4deg)','rotate(2deg)',''],l:['','rotate(12deg)','rotate(-14deg)','rotate(8deg)',''],r:['','rotate(14deg)','rotate(-12deg)','rotate(8deg)','']},[[-18,130,0],[18,180,0],[-10,160,0],[0,160,0]]],
  sim:[560,{top:['','translateY(13px)','translateY(-3px)','translateY(9px)','']}],
  nao:[700,{l:['','rotate(6deg)','rotate(-6deg)','rotate(3deg)',''],r:['','rotate(6deg)','rotate(-6deg)','rotate(3deg)','']},[[-26,140,0],[26,200,0],[-18,180,0],[0,160,0]]],
  surpresa:[950,{eyes:hold('scale(1.22)',2),l:hold('rotate(5deg) scaleY(1.09)',2),r:hold('rotate(-5deg) scaleY(1.09)',2),all:['','translateY(-18px)','','']}],
  brilho:[1000,{l:hold('rotate(-7deg) scaleY(1.08)',2),r:hold('rotate(7deg) scaleY(1.08)',2),eyes:['','scaleY(.16)','scaleY(.16)',''],top:['','translateY(-7px)','translateY(-7px)','']}],
  festa:[1300,{l:['','rotate(-16deg)','rotate(8deg)','rotate(-10deg)',''],r:['','rotate(16deg)','rotate(-8deg)','rotate(10deg)',''],eyes:['','scaleY(.16)','scaleY(.16)','scaleY(.16)',''],all:['','translateY(-22px)','','translateY(-10px)','']}]
 };
 const alone=Object.keys(gestures).slice(4,15),home=()=>me.parentElement.id==='casa';
 let timer,calm=0,moved=true,ticks=0,bag=[],playing=[],loop=[],dance=0;
 const run=(name,options)=>Object.entries(gestures[name][1]).flatMap(([part,list])=>partes(part).map(n=>n.animate(list.map(p=>({transform:p||'none',easing:'ease-in-out'})),{duration:gestures[name][0],...options})));
 async function play(name){
  for(const a of playing)a.cancel();playing=quiet()?[]:run(name);
  const turns=gestures[name][2],id=++dance;if(!turns||quiet())return;
  for(const [deg,ms,pause] of turns){await yaw(deg,ms);if(pause)await new Promise(r=>setTimeout(r,pause));if(id!==dance)return}
 }
 function wake(){
  moved=true;calm=0;
  if(me.classList.contains('dorme')&&home()){me.classList.remove('dorme');play('acorda')}
 }
 // Blinks every 6 to 14 s, does something of his own on each fourth turn
 // and yawns and naps after about 2 min without the mouse.
 function next(){
  clearTimeout(timer);if(document.hidden)return;
  timer=setTimeout(()=>{
   calm=moved?0:calm+1;
   if(quiet());
   else if(react.fora)for(const a of run('pisca'))void a;
   else if(calm>11)me.classList.add('dorme');
   else if(calm===11)play('boceja');
   else if(++ticks%4)play('pisca');
   else{if(!bag.length)bag=alone.toSorted(()=>Math.random()-.5);play(bag.pop())}
   if(moved){moved=false;addEventListener('pointermove',wake,{once:true,passive:true})}
   next();
  },6000+Math.random()*8000);
 }
 document.addEventListener('visibilitychange',()=>{wake();next()});
 next();
 // Out of home only the stroll itself asks for gestures, so a click on the page never cuts a movement.
 function react(name,own){
  for(const a of loop)a.cancel();loop=[];if(react.fora&&!own)return;
  if(name==='busca'){if(!quiet())loop=run(name,{iterations:Infinity})}
  else if(name==='dorme')me.classList.add(name);
  else if(gestures[name]){me.classList.remove('dorme');play(name)}
 }
 // Stops any gesture and faces front again.
 react.zera=()=>{spin++;dance++;for(const a of playing)a.cancel();playing=[];held.clear();pose(0)};
 // Arms that must pass in front of the head while they hold something.
 react.maos=(...names)=>{held=new Set(names);pose(turn)};
 Object.assign(react,{fora:false,partes,pose,yaw,quiet,sozinho:alone,sossego:()=>calm>5,angulo:()=>turn});
 react.carrega=need;
 // Eyes follow a card while it is dragged.
 react.olha=target=>{
  const eyes=partes('eyes');
  if(!target||quiet()){for(const n of eyes)n.style.translate='';if(!react.fora)yaw(0,260);return}
  const a=me.getBoundingClientRect(),b=target.getBoundingClientRect(),x=b.x+b.width/2-a.x-a.width/2,y=b.y+b.height/2-a.y-a.height/2,d=Math.hypot(x,y)||1;
  for(const n of eyes)n.style.translate=x/d*9+'px '+y/d*15+'px';if(!react.fora)yaw(x/d*46,240);
 };
 return react;
})();
// A wave on the first tab of the day.
addEventListener('bunny-ready',()=>{
 const today=new Date().toDateString();
 if(look.dia!==today){remember({dia:today});setTimeout(()=>bunny('aceno'),700)}
},{once:true});
// Who decides when he leaves is small and comes after the page is ready. The stroll itself is read only when he goes.
{
 const able=()=>!document.hidden&&state&&options().anim&&options().passeio!=='0'&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
 const call=()=>able()&&need('porteiro.js').catch(()=>{});
 document.getElementById('mascote').addEventListener('pointerdown',async()=>{
  if(bunny.fora)return;
  if(!able())return bunny('pula');
  await call();dispatchEvent(new CustomEvent('bunny-sai',{detail:{motivo:'clique'}}));
 });
 addEventListener('bunny-ready',()=>requestIdleCallback(()=>{call();addEventListener('bunny-layout',call);document.addEventListener('visibilitychange',call)},{timeout:2000}),{once:true});
}
