'use strict';
// What he does when you open the forecast: one act for each kind of weather.
const cenaDoTempo=(()=>{
const casa=$('#casa'),cena=$('#cena'),t=estudio(cena),{me,px,py,sombra,halt,rand,pick,wave,sin,cos,act,anim,part,ended,wait,say,gait,vira,frente,objeto,segura,cubic,clamp}=t;
let W=400,H=118,on=false;
const Y=()=>H-9,ev=(cls,css)=>{const d=el('div',null,'solto '+cls);d.style.cssText=css;cena.insertBefore(d,px);return d};
const ceu=(name,size,x,y,front)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS(s.namespaceURI,'use');u.setAttribute('href','tempo.svg#'+name);s.setAttribute('viewBox','0 0 32 32');s.append(u);s.setAttribute('class','obj');s.style.cssText=`width:${size}px;height:${size}px;left:${x-size/2}px;top:${y-size/2}px`;front?cena.append(s):cena.insertBefore(s,px);return s};
const pitch=y=>{bunny.partes('face')[0].style.translate='0 '+y+'px'};
const keep=(name,list,ms)=>act(name,list,ms,{iterations:Infinity}),fix=(name,pose,ms=260)=>act(name,['',pose],ms,{fill:'forwards'});
const enter=async(x,mode='anda')=>{t.place(-34,Y());await t.stride(x,mode);gait()};
const jump=async(x,h=26,o)=>{await t.salto(x,Y(),h,o);t.amassa(o?.light?.4:.9);await wait(120)};
const splash=(x,n=9,color='#7cc8ff')=>{for(let i=0;i<n;i++){const d=ev('po',`left:${x}px;top:${Y()-2}px;background:${color};width:5px;height:5px`),dx=rand(-34,34),h=rand(14,40);cena.append(d);part(d,[{transform:'none',easing:t.rise},{transform:`translate(${dx*.6}px,${-h}px)`,offset:.45,easing:t.drop},{transform:`translate(${dx}px,4px) scale(.4)`}],rand(360,560)).finished.then(()=>d.remove(),()=>d.remove())}};
// Rain is a handful of short lines that fall forever. Speed and slant give the mood.
function rain(n,ms,slant=10,thick=1.6){
 const all=[];for(let i=0;i<n;i++){const x=(i+rand(.1,.9))/n*(W+40)-10,d=ev('pingo',`left:${x}px;top:-18px;width:${thick}px;height:${rand(9,15)}px;rotate:${slant*.9}deg`),a=anim(d,[{transform:'translateY(0)'},{transform:`translateY(${H+24}px)`}],{duration:ms*rand(.85,1.2),iterations:Infinity,delay:-rand(0,ms)});all.push(d)}
 return ()=>{for(const d of all)part(d,[{opacity:1},{opacity:0}],400).finished.then(()=>d.remove(),()=>d.remove())};
}
async function umbrella(){
 bunny.maos('a2');t.preso.add('a2');const arm=fix('a2','translateX(16px) rotate(-146deg)',240),g=segura('a2','guarda',0,0,600,750,'translate(0 92) rotate(159) translate(-300 -650)'),u=g.firstChild;u.style.transformOrigin='300px 650px';
 await ended(part(u,[{transform:'scale(.12,.7)'},{transform:'scale(1.14,.92)',offset:.6},{transform:'scale(.97,1.03)',offset:.8},{transform:'none'}],420,{easing:'ease-out'}));
 return {u,async close(){await ended(part(u,[{transform:'none'},{transform:'scale(.1,.9)',opacity:1},{transform:'scale(.05,.6)',opacity:0}],320));arm.cancel();t.solta()}};
}
const drip=(dx=0)=>{const d=ev('gota',`left:${t.X+dx}px;top:${t.Y-t.S*.62}px`);cena.append(d);part(d,[{transform:'scale(.3)',opacity:0},{transform:'none',opacity:1,offset:.2},{transform:`translate(${dx*.4}px,${t.S*.56}px)`,opacity:0}],820,{easing:'ease-in'}).finished.then(()=>d.remove(),()=>d.remove())};
const breeze=d=>{for(let i=0;i<3;i++){const b=ev('brisa',`left:${t.X+d*t.S*.62}px;top:${t.Y-t.S*(.62-i*.13)}px`);cena.append(b);anim(b,[{transform:'scaleX(.3)',opacity:0},{transform:`translateX(${-d*18}px) scaleX(1)`,opacity:.7,offset:.4},{transform:`translateX(${-d*46}px) scaleX(.5)`,opacity:0}],{duration:620,iterations:Infinity,delay:i*170})}};

const atos={
 // Too hot: drags his feet, wipes his forehead, fans himself and drinks from a coconut.
 async calor(){
  const s=ceu('sol',84,W*.84,30);anim(s,[{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:26000,iterations:Infinity});anim(s,[{scale:1},{scale:1.1},{scale:1}],{duration:2400,iterations:Infinity,easing:'ease-in-out'});
  for(let i=0;i<4;i++){const o=ev('onda',`left:${W*(.14+i*.22)}px;top:${H-26}px`);anim(o,[{transform:'translateY(8px) scaleX(.8)',opacity:0},{transform:'translateY(-14px) scaleX(1.1)',opacity:.5},{transform:'translateY(-40px) scaleX(.8)',opacity:0}],{duration:2600,iterations:Infinity,delay:-i*700})}
  fix('l','rotate(-26deg)',10);fix('r','rotate(26deg)',10);await enter(W*.3);frente();const tired=keep('top',['rotate(-3deg) translateY(4px)','rotate(3deg) translateY(10px)','rotate(-3deg) translateY(4px)'],1500);drip(-18);await wait(350);drip(20);
  bunny.maos('a1');act('a1',['','translateX(6px) rotate(156deg)','translateX(34px) rotate(172deg)','translateX(-4px) rotate(150deg)',''],1200);act('all',['','scale(1.04,.95)','scale(.98,1.02)',''],1200);await wait(500);drip(26);drip(-26);await wait(800);
  await t.stride(W*.47);gait();frente();tired.cancel();await wait(180);
  // The fan: the wrist does the work and the air moves the ears.
  bunny.maos('a2');const f=segura('a2','abano',0,0,200,274,'translate(0 96) rotate(104) translate(-100 -262)'),u=f.firstChild;u.style.transformOrigin='100px 262px';part(u,[{transform:'scale(.1)'},{transform:'scale(1.15)',offset:.7},{transform:'none'}],320);
  const up=fix('a2','translateX(66px) rotate(-86deg)',300);await wait(320);
  const fan=ms=>[keep('a2',['translateX(66px) rotate(-80deg)','translateX(60px) rotate(-102deg)','translateX(66px) rotate(-80deg)'],ms),anim(u,[{transform:'rotate(16deg)',easing:'ease-in-out'},{transform:'rotate(-26deg)',easing:'ease-in-out'},{transform:'rotate(16deg)'}],{duration:ms,iterations:Infinity,delay:-ms*.12}),keep('l',['rotate(-26deg)','rotate(-38deg)','rotate(-26deg)'],ms),keep('r',['rotate(2deg)','rotate(-12deg)','rotate(2deg)'],ms)];
  let a=fan(300);breeze(1);act('eyes',['','scaleY(.12)','scaleY(.12)','scaleY(.12)',''],2300);act('top',['','rotate(5deg) translateY(-4px)','rotate(5deg) translateY(-4px)',''],2300);await wait(2400);for(const i of a)i.cancel();a=fan(620);
  const k=t.S*.46,c=objeto('coco',k,k*1.07,py,`left:${-t.S*.62}px;bottom:0;transform-origin:50% 100%`);await ended(part(c,[{transform:`translateY(${-H}px)`},{transform:'none',offset:.6},{transform:'scale(1.12,.86)',offset:.75},{transform:'none'}],520,{easing:'ease-in'}));
  await bunny.yaw(-30,240);for(let n=2;n--;){act('top',['','rotate(-13deg) translate(-12px,20px)','rotate(-13deg) translate(-12px,20px)',''],1100);act('eyes',['','scaleY(1)','scaleY(.14)',''],1100);anim(c,[{transform:'none'},{transform:'scale(1.03,.97)'},{transform:'none'}],{duration:260,iterations:3,delay:300});await wait(1200)}
  frente();bunny('brilho',true);for(;;){await wait(rand(2600,3800));drip(pick([-22,24]));await wait(900);act('eyes',['','scaleY(.1)','scaleY(.1)',''],1300)}
 },
 // Nice weather: sunglasses and a slow dance.
 async sol(){
  const s=ceu('sol',72,W*.84,32);anim(s,[{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:30000,iterations:Infinity});await enter(W*.46,'saltita');frente();await wait(150);pitch(-14);await say('surpresa',500);pitch(0);
  const g=segura(me.querySelector('[data-y=x]'),'escuros',-150,-122,300,90),u=g.firstChild;await ended(part(u,[{transform:'translateY(-420px) rotate(-24deg)',easing:'ease-in'},{transform:'none',offset:.62},{transform:'translateY(-26px) rotate(3deg)',offset:.8},{transform:'none'}],720));act('top',['','translateY(8px)',''],200);await wait(240);
  const b=objeto('estrela',14,14,py,`left:${t.S*.16}px;bottom:${t.S*.5}px`);part(b,[{transform:'scale(0)'},{transform:'scale(1.3) rotate(60deg)'},{transform:'scale(0) rotate(120deg)'}],700).finished.then(()=>b.remove(),()=>0);await say('sim',700);
  for(;;){
   const n=5;act('all',wave(16,u=>`translateY(${(-9*Math.abs(sin(u))).toFixed(1)}px) rotate(${(5*sin(u)).toFixed(1)}deg)`),1100,{iterations:n});act('a1',wave(8,u=>`rotate(${(30+26*sin(u)).toFixed(1)}deg)`),1100,{iterations:n});act('a2',wave(8,u=>`rotate(${(-30+26*sin(u)).toFixed(1)}deg)`),1100,{iterations:n});act('l',wave(8,u=>`rotate(${(7*sin(u-.15)).toFixed(1)}deg)`),1100,{iterations:n});act('r',wave(8,u=>`rotate(${(7*sin(u-.2)).toFixed(1)}deg)`),1100,{iterations:n});await wait(1100*n);
   act('a1',['','rotate(50deg)','rotate(50deg)',''],1000);act('a2',['','rotate(-50deg)','rotate(-50deg)',''],1000);await bunny.yaw(360,950);await jump(t.X,30);
  }
 },
 // First drops, the umbrella, and then he sings in the rain.
 async chuva({fim}={}){
  ceu('chuva',70,W*.85,28);await enter(W*.36);frente();let dry=rain(7,900,8);await wait(350);pitch(-16);bunny.maos('a1');const palm=fix('a1','translateX(-40px) rotate(88deg)',300);await wait(500);drip(0);act('top',['','translateY(10px)',''],180);await wait(520);drip(8);act('eyes',['','scaleY(.1)',''],200);await wait(300);palm.cancel();bunny.maos();pitch(0);
  await say('acorda',760);const heavy=rain(20,640,10);const g=await umbrella();act('all',['scale(1.05,.94)',''],260);await wait(400);
  const p=ev('poca',`left:${W*.6}px;top:${Y()-5}px`);part(p,[{transform:'scale(0)'},{transform:'none'}],600,{easing:'ease-out'});
  const step=async x=>{await t.stride(x);gait()};await step(W*.47);await wait(200);await jump(W*.6+23,20);splash(t.X,12);part(p,[{transform:'none'},{transform:'scale(1.3,.7)'},{transform:'none'}],420);await wait(250);await jump(t.X,15);splash(t.X,9);frente(160);await wait(200);act('a1',['','rotate(84deg)','rotate(84deg)',''],1000);act('all',['','translateY(-16px)','translateY(-16px)',''],1000);await bunny.yaw(360,980);await wait(200);
  if(fim){dry();heavy();return g}
  for(;;){await step(W*.4);frente();await say('pisca',700);await jump(W*.6+23,20);splash(t.X,12);await wait(500);frente();act('a1',['','rotate(80deg)','rotate(80deg)',''],1000);await bunny.yaw(360,980);await wait(900);act('top',['','rotate(6deg)','rotate(-6deg)',''],1600);await wait(1700)}
 },
 // Same rain, but the sun wins.
 async pancada(){
  const g=await atos.chuva({fim:true});for(const n of [...cena.querySelectorAll('.obj')])if(n.parentNode===cena)part(n,[{opacity:1},{opacity:0}],500);await wait(500);pitch(-12);await g.close();
  const s=ceu('sol',70,W*.86,30);part(s,[{transform:'translateY(40px) scale(.3) rotate(-90deg)',opacity:0},{transform:'none',opacity:1}],900,{easing:'ease-out'});
  const w=W*.62,a=objeto('arco',w,w*.5,cena,`left:${W*.1}px;bottom:8px;transform-origin:50% 100%`);cena.insertBefore(a,px);part(a,[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:.95,clipPath:'inset(0 0 0 0)'}],1500,{easing:'ease-in-out'});bunny.yaw(-40,400);await wait(900);await say('surpresa',900);pitch(0);frente();
  for(;;){await say('danca',2100);await wait(700);await jump(t.X-40,24);await jump(t.X+40,24);frente();await say('brilho',1600);await wait(900)}
 },
 // Thunder: one soft flash, a big fright and a lot of trembling.
 async trovoada(){
  ceu('trovoada',74,W*.85,28);rain(24,520,16,1.8);t.place(-34,Y());await t.stride(W*.44,'corre');gait();frente(200);const g=await umbrella(),sky=ev('clarao','inset:0');
  const flash=()=>{const b=objeto('raio',26,64,cena,`left:${W*rand(.1,.28)}px;top:0`);cena.insertBefore(b,px);part(b,[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.4},{opacity:0}],520).finished.then(()=>b.remove(),()=>0);anim(sky,[{opacity:0},{opacity:.34,offset:.12},{opacity:0}],{duration:900,easing:'ease-out'})};
  await wait(500);flash();await wait(110);act('eyes',['','scale(1.3)','scale(1.3)',''],700);act('l',['','rotate(6deg) scaleY(1.16)','rotate(6deg) scaleY(1.16)',''],700);act('r',['','rotate(-6deg) scaleY(1.16)','rotate(-6deg) scaleY(1.16)',''],700);await jump(t.X-16,24,{keep:true});
  for(;;){
   const low=act('all',['','translateY(0) scale(1.08,.72)'],260,{fill:'forwards'});const tr=act('body',wave(6,u=>`translateX(${(4*sin(u)).toFixed(1)}px)`),140,{iterations:Infinity}),tq=act('top',wave(6,u=>`translateX(${(5*sin(u-.2)).toFixed(1)}px)`),140,{iterations:Infinity});fix('l','rotate(-54deg)',300);fix('r','rotate(54deg)',300);bunny.partes('eyes').forEach(n=>anim(n,[{transform:'scaleY(.1)'},{transform:'scaleY(.1)'}],{duration:1500}));await wait(1900);
   await bunny.yaw(-34,400);await wait(600);await bunny.yaw(34,600);await wait(500);frente();tr.cancel();tq.cancel();low.cancel();act('l',['rotate(-54deg)','rotate(0)'],300,{fill:'forwards'});act('r',['rotate(54deg)','rotate(0)'],300,{fill:'forwards'});act('all',['scale(1.08,.72)','scale(.97,1.04)',''],360);await say('sim',1500);await wait(rand(1800,3000));flash();await wait(120);act('eyes',['','scale(1.25)',''],500);await jump(t.X,16,{keep:true});
  }
 },
 // Clouds: one passes low enough to be a seat.
 async nublado(){
  for(const [y,s,ms,o] of [[16,70,26000,.5],[34,46,19000,.35]]){const n=objeto('nuvem',s,s*.62,cena,`left:0;top:${y}px;opacity:${o}`);cena.insertBefore(n,px);anim(n,[{transform:`translateX(${-s}px)`},{transform:`translateX(${W+s}px)`}],{duration:ms,iterations:Infinity,delay:-ms*rand(.2,.7)})}
  await enter(W*.36);vira(1);pitch(-12);const w=t.S*1.35,y=Y()-40,n=objeto('nuvem',w,w*.62,cena,`left:${W*.58-w/2}px;top:${y}px`);part(n,[{transform:`translateX(${W*.6}px)`},{transform:'none'}],1700,{easing:'ease-out'});await wait(500);await say('surpresa',1000);pitch(0);
  t.act('all',['','scale(1.1,.84)'],170);await t.salto(W*.58,y+24,12);t.amassa(.7);anim(n,[{transform:'none'},{transform:'translateY(9px) scale(1.06,.9)'},{transform:'translateY(-3px)'},{transform:'none'}],{duration:520});frente();await wait(300);act('all',['','translateY(40px)'],300,{fill:'forwards'});sombra.style.opacity=0;gait('senta');
  const x=t.X;for(const m of [px,n])anim(m,wave(24,u=>({translate:`${(W*.16*sin(u)).toFixed(1)}px ${(5*sin(u*3)).toFixed(1)}px`})),{duration:9000,iterations:Infinity});
  for(;;){await wait(1500);await bunny.yaw(48,500);await wait(1200);await bunny.yaw(-48,800);await wait(1200);await frente(400);act('a2',['','translateX(34px) rotate(-104deg)','translateX(34px) rotate(-76deg)','translateX(34px) rotate(-104deg)',''],1400);await wait(1800)}
 },
 // Fog: a lantern and careful steps.
 async nevoa(){
  for(let i=0;i<3;i++){const f=ev('nevoa',`top:${14+i*30}px`);if(i>0)cena.append(f);anim(f,[{transform:'translateX(-22%)'},{transform:'translateX(8%)'},{transform:'translateX(-22%)'}],{duration:13000+i*4000,iterations:Infinity,easing:'ease-in-out',delay:-i*3000})}
  const glow=el('div',null,'solto luz');glow.style.cssText=`left:${-t.S*.2}px;bottom:${-t.S*.3}px;width:${t.S*1.5}px;height:${t.S*1.5}px`;py.prepend(glow);anim(glow,[{opacity:.75},{opacity:1},{opacity:.7},{opacity:.95},{opacity:.75}],{duration:1900,iterations:Infinity});
  bunny.maos('a1');t.preso.add('a1');segura('a1','lanterna',0,0,92,138,'translate(0 92) rotate(116) translate(-46 -8)');fix('a1','translateX(96px) rotate(-116deg)',10);const walk=async x=>{t.gait('anda',Math.sign(x-t.X),820);const ms=Math.abs(x-t.X)*34,x0=t.X;vira(Math.sign(x-x0));fix('a1',`translateX(${96*Math.sign(x-x0)}px) rotate(${-116*Math.sign(x-x0)}deg)`,200);glow.style.left=(Math.sign(x-x0)>0?-t.S*.2:-t.S*1.3)+'px';t.place(x,Y());await ended(anim(px,[{transform:`translateX(${x0}px)`},{transform:`translateX(${x}px)`}],{duration:ms}));gait();fix('a1',`translateX(${96*t.dir}px) rotate(${-116*t.dir}deg)`,120)};
  t.place(-34,Y());await walk(W*.32);
  for(;;){act('top',['','rotate(5deg)','rotate(5deg)',''],1300);await wait(1300);await walk(W*.56);await bunny.yaw(150,500);await wait(700);await bunny.yaw(64,500);await wait(500);await say('pisca',300);await walk(W*.32)}
 },
 // Cold: scarf, breath and hops to warm up. With snow, he tries to catch a flake.
 async frio({neve}){
  if(neve)for(let i=0;i<16;i++){const d=ev('floco',`left:${(i+rand(0,1))/16*W}px;top:-8px;width:${rand(3,6)}px`),dx=rand(-24,24);anim(d,[{transform:'none'},{transform:`translate(${dx}px,${H*.5}px)`},{transform:`translate(${-dx*.4}px,${H+12}px)`}],{duration:rand(4200,6800),iterations:Infinity,delay:-rand(0,6000)})}
  const scarf=segura('body','cachecol',-126,-160,252,108);await enter(W*.44);frente();await wait(200);const breath=()=>{const b=ev('bafo',`left:${t.X-5}px;top:${t.Y-t.S*.36}px`);cena.append(b);part(b,[{transform:'scale(.3)',opacity:.8},{transform:'translate(10px,-18px) scale(1.7)',opacity:0}],1300,{easing:'ease-out'}).finished.then(()=>b.remove(),()=>b.remove())};
  for(;;){
   bunny.maos('a1','a2');gait('treme');const r=[act('a1',['translateX(46px) rotate(-42deg)','translateX(46px) translateY(-10px) rotate(-50deg)','translateX(46px) rotate(-42deg)'],190,{iterations:Infinity}),act('a2',['translateX(-46px) translateY(-10px) rotate(50deg)','translateX(-46px) rotate(42deg)','translateX(-46px) translateY(-10px) rotate(50deg)'],190,{iterations:Infinity})];breath();await wait(1100);breath();await wait(1200);for(const a of r)a.cancel();bunny.maos();gait();
   if(neve){pitch(-18);await say('surpresa',700);await jump(t.X+20,34,{keep:true});pitch(0);await say('brilho',900)}
   for(const d of [1,-1,1,-1])await jump(t.X+d*14,16,{light:true,keep:true});breath();await wait(400);act('a1',['','rotate(70deg)','rotate(-20deg)','rotate(70deg)',''],900);act('a2',['','rotate(-70deg)','rotate(20deg)','rotate(-70deg)',''],900);await wait(1200);
  }
 },
 // Clear night: a star falls into his hands.
 async noite(){
  ceu('lua',62,W*.86,32);for(let i=0;i<11;i++){const s=rand(5,10),e=objeto('estrela',s,s,cena,`left:${W*(.04+i*.068)+rand(-8,8)}px;top:${rand(6,52)}px`);cena.insertBefore(e,px);anim(e,[{opacity:.3,transform:'scale(.8)'},{opacity:1,transform:'scale(1.1)'},{opacity:.3,transform:'scale(.8)'}],{duration:rand(1600,3600),iterations:Infinity,delay:-rand(0,3000)})}
  await enter(W*.34);await bunny.yaw(34,300);pitch(-18);await wait(800);
  const s=t.S*.34,star=objeto('estrela',s,s,cena,'left:0;top:0'),x1=W*.52,y1=Y()-t.S*1.28;star.style.transform=`translate(${x1-s/2}px,${y1}px)`;const fall=anim(star,wave(20,u=>({transform:`translate(${W*.02+(x1-s/2-W*.02)*u}px,${-30+(y1+30)*u*u}px) rotate(${u*400}deg)`})),{duration:1500,easing:'ease-in'});
  await wait(950);bunny.maos('a1','a2');const up=[fix('a1','translateX(36px) rotate(160deg)',220),fix('a2','translateX(-36px) rotate(-160deg)',220)];await jump(x1,22);await ended(fall);frente();star.remove();
  const mine=objeto('estrela',s,s,py,`left:${-s/2}px;bottom:${t.S*.96}px`);anim(mine,[{transform:'rotate(-12deg) scale(1)'},{transform:'rotate(12deg) scale(1.16)'},{transform:'rotate(-12deg) scale(1)'}],{duration:1500,iterations:Infinity,easing:'ease-in-out'});const halo=el('div',null,'solto luz');halo.style.cssText=`left:${-t.S*.6}px;bottom:${t.S*.5}px;width:${t.S*1.2}px;height:${t.S*1.2}px`;py.prepend(halo);pitch(-14);await say('brilho',1500);await bunny.yaw(360,1000);await wait(900);
  for(const a of up)a.cancel();bunny.maos();pitch(0);halo.remove();part(mine,[{transform:'none',opacity:1},{transform:`translate(-50px,${-H}px) rotate(200deg)`,opacity:0}],1600,{easing:'ease-in'});act('a2',['','translateX(34px) rotate(-104deg)','translateX(34px) rotate(-76deg)','translateX(34px) rotate(-104deg)',''],1500);await wait(1600);mine.remove();
  act('all',['','translateY(50px)'],320,{fill:'forwards'});sombra.style.opacity=0;gait('senta');await wait(1600);gait();await say('boceja',1900);me.classList.add('dorme');keep('top',['rotate(0)','rotate(6deg) translateY(7px)','rotate(0)'],3000);
  for(;;){const z=el('div','z','solto ze');z.style.cssText=`left:${t.X+t.S*.28}px;top:${t.Y-t.S*.72}px`;cena.append(z);part(z,[{transform:'scale(.5)',opacity:0},{transform:'translate(8px,-14px)',opacity:.9,offset:.3},{transform:'translate(24px,-40px) scale(1.3)',opacity:0}],2200).finished.then(()=>z.remove(),()=>z.remove());await wait(1600)}
 }
};
const tipo=(temp,c,day)=>c>94?'trovoada':c>70&&c<80||c===85||c===86?'neve':c>50?c>79&&day?'pancada':'chuva':temp<=17?'frio':temp>=29?'calor':c>44?'nevoa':c===3?'nublado':day?'sol':'noite';
function fecha(){if(!on)return;on=false;t.zera();for(const n of [...cena.children])if(n!==px)n.remove();casa.append(me);bunny.fora=false;dispatchEvent(new Event('bunny-livre'))}
async function abre(temp,code,day){
 fecha();dispatchEvent(new Event('bunny-tempo'));const kind=tipo(temp,code,day);cena.className='cena c-'+(kind==='neve'?'frio':kind);
 on=bunny.fora=true;bunny('');bunny.zera();t.novo();t.ritmo=1.6;W=cena.clientWidth;H=cena.clientHeight;t.S=Math.round(H*.66);cena.style.setProperty('--alto',t.S+'px');t.place(-60,Y());py.append(me);
 try{await (kind==='neve'?atos.frio({neve:true}):atos[kind]({}))}catch(e){if(e!==halt&&e?.name!=='AbortError')console.error(e)}
}
return {abre,fecha,tipo};
})();
