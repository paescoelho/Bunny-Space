'use strict';
// News sites: ten short jokes about checking a headline. 211 to 220.
// The headline is always his own, printed in the little gazette with a carrot. The real site is never read, touched or mentioned.
{
const P=bunny.palco,{t,layer,tileAt,here,puff,pitch}=P,{wait,say,anim,ended,part,clamp,wave,sin,vira,frente,act,rand,px}=t,{surge,some,dom,faisca,fora,fica,trilha}=P.kit,{danca,espelho,figura,veste,usa,sobrancelha}=P.coreografia;
const maos=()=>bunny.maos('a1','a2'),encara=()=>{pitch(0);return frente(220)};
// The side of the card with more room. Props stand there, by him, on the same ground and never on the logo.
let d=1,s=48;
const prepara=()=>{const a=tileAt(here(),t.X);d=innerWidth-t.X<t.S*3.4?-1:t.X<t.S*3.4?1:a.r-t.X>=t.X-a.l?1:-1;s=t.S;maos()};
const lado=k=>clamp(t.X+d*s*k,s*.5,innerWidth-s*.5);
const olha=()=>bunny.yaw(d*38,220);
const svgEm=(pai,name,css)=>{const n=document.createElementNS('http://www.w3.org/2000/svg','svg');n.append(usa(name));n.style.cssText='fill:none;'+css;pai.append(n);return n};
// The gazette: paper, headline and picture.
function gazeta(texto='',{k=1.1,w=1.02,nome='papel',chao=0}={}){
 const W=s*w,H=W*1.24,x=lado(k),n=dom('gazeta historia',`left:${x-W/2}px;top:${t.Y-H-chao}px;width:${W}px;height:${H}px`);svgEm(n,nome,'');
 const c=el('div',texto,'chamada'),f=el('div',null,'foto');c.style.fontSize=Math.min(W*.9/Math.max(5,texto.length)/.68,W*.16)+'px';n.append(c,f);n.foto=f;n.chamada=c;n.x=x;n.W=W;n.H=H;n.topo=t.Y-H-chao;return n
}
const texto=(cls,txt,x,y,w,h,css='')=>{const n=dom(cls+' historia',`left:${x-w/2}px;top:${y-h}px;width:${w}px;height:${h}px;${css}`);n.textContent=txt;return n};
// Mirrors the drawing inside its box, so the box can still grow, turn and leave.
const vira_=n=>{const u=n.firstChild;u.style.cssText='transform:scaleX(-1);transform-origin:50% 50%'};
const estende=(ms=260)=>fica({[d>0?'a2':'a1']:`rotate(${d*-74}deg)`},ms);
const mexe=(n,de,para,ms,o)=>part(n,[{transform:de},{transform:para}],ms,{easing:'ease-in-out',...o});

bunny.guarda({
// 211: the giant carrot was only close to the lens
async h211(c,longo){
 prepara();const g=gazeta('GIGANTE!');olha();if(longo)await surge(g);else surge(g).catch(()=>{});
 svgEm(g.foto,'cenaceu','inset:0;width:100%;height:100%');const casa=svgEm(g.foto,'casabrinquedo','left:56%;bottom:4%;width:26%;height:44%'),cen=svgEm(g.foto,'cenouradeitada','left:-2%;bottom:0;width:92%;height:112%;transform-origin:20% 90%');
 if(longo){await say('surpresa',650);await wait(250)}
 const up=estende();await wait(260);await ended(mexe(cen,'none','translate(-34%,26%) scale(.24)',longo?620:420));up();
 casa.style.transformOrigin='50% 100%';part(casa,[{transform:'none'},{transform:'scale(1.5) translateX(-30%)'}],260);await wait(longo?480:260);
 const w=g.W*.92,f=texto('fakenews','FAKE NEWS',g.x,g.topo+g.H*.96,w,g.W*.24,`font-size:${w*.15}px;rotate:-9deg`);act(d>0?'a2':'a1',['',`rotate(${-d*128}deg)`,`rotate(${-d*40}deg)`,''],420);await ended(part(f,[{transform:'translateY(-40px) scale(1.7)',opacity:0},{transform:'none',opacity:1,offset:.6},{transform:'scale(1.06)',opacity:1},{transform:'none',opacity:1}],380,{easing:'ease-in'}));
 anim(g,[{transform:'none'},{transform:'scale(1.04,.94)'},{transform:'none'}],{duration:200});await encara();sobrancelha(longo?900:600);await wait(longo?1000:640);some(f).catch(()=>{});await some(g)},
// 212: follows the headline to its source
async h212(c,longo){
 prepara();const ocu=veste('rosto','oculos',50,302,300,100),fx=lado(1.35),f=figura('chafariz',s*.8,s*.8,fx,t.Y);surge(f).catch(()=>{});
 anim(ocu,[{transform:'translateY(-120px)',opacity:0},{transform:'none',opacity:1}],{duration:240});let g;
 if(longo){g=gazeta('SEGUNDO A FONTE',{k:-.95,w:.8});surge(g).catch(()=>{});bunny.yaw(-d*38,200);await wait(650);const l=dom('pontinhos historia',`left:${t.X}px;top:${t.Y-s*.12}px;width:${s*.95}px;rotate:${d>0?0:180}deg;transform-origin:0 0`);anim(l,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:500});olha();pitch(14);await wait(700);some(l).catch(()=>{});pitch(0)}
 else{olha();await wait(260)}
 const x=t.X+d*s*.16,y=t.Y-s*.34;await ended(act('top',['',`rotate(${d*7}deg) translateY(10px)`,`rotate(${d*7}deg) translateY(10px)`],380));
 for(let i=0;i<(longo?16:11);i++){const n=dom('gota historia',`left:${fx}px;top:${t.Y-s*.66}px`),u=i%3*s*.05;part(n,[{transform:'none',easing:'ease-out'},{transform:`translate(${(x-fx)*.5}px,${-s*.22-u}px) scale(1.3)`,offset:.45,easing:'ease-in'},{transform:`translate(${x-fx}px,${y-t.Y+s*.66+u}px)`,offset:.8},{transform:`translate(${x-fx-d*rand(-14,14)}px,${s*.5}px)`,opacity:0}],520).finished.then(fora(n),fora(n));await wait(45)}
 bunny('pisca',true);act('all',['',`rotate(${-d*9}deg)`,''],320);act('l',['','rotate(-34deg)',''],520);act('r',['','rotate(34deg)',''],520);await encara();
 if(!g){g=gazeta('',{k:-.95,w:.8});surge(g,160).catch(()=>{});await wait(160)}
 // The newspaper makes a fine towel.
 const k=(t.X-g.x),de='none',rosto=`translate(${k}px,${-s*.22}px) scale(.62,.4)`;await ended(mexe(g,de,rosto,260));const b=[act('a1',['','translateX(30px) rotate(-120deg)'],160,{fill:'forwards'}),act('a2',['','translateX(-30px) rotate(120deg)'],160,{fill:'forwards'})];
 await ended(anim(g,[-1,1,-1,1,0].map(v=>({transform:`translate(${k+v*s*.1}px,${-s*.22}px) scale(.62,.4) rotate(${v*8}deg)`})),{duration:longo?700:460}));for(const a of b)a.cancel();await some(g,140);
 const q=texto('legenda','A fonte?',t.X,t.Y-s*1.12,s*.95,22,`width:auto;left:${t.X-32}px`);await surge(q,180);sobrancelha(700);await wait(longo?900:520);some(q).catch(()=>{});await some(f)},
// 213: the monster of the picture wears his slipper
async h213(c,longo){
 prepara();const pe=d>0?'p1':'p2',pant=veste(pe,'pantufa',-82,-28,164,128);const W=s*.92,x=lado(1.12),m=dom('historia',`left:${x-W/2}px;top:${t.Y-W*1.06}px;width:${W}px;height:${W}px;transform-origin:50% 100%`),dentro=el('div');dentro.style.cssText='position:absolute;inset:9%;overflow:hidden;background:#2a3550';m.append(dentro);
 const foto=svgEm(dentro,'pantufa','position:absolute;left:-6%;bottom:-8%;width:150%;height:120%;filter:brightness(.55)'),q=svgEm(m,'moldura','position:absolute;inset:0;width:100%;height:100%');olha();await surge(m,longo?260:180);
 if(longo){await say('surpresa',500);t.gait('treme');await wait(560);t.gait()}
 // Opens the frame: there is more picture than it showed.
 const up=estende(200);await wait(160);anim(q,[{transform:'none'},{transform:`translateX(${d*34}%) rotate(${d*14}deg)`,opacity:0}],{duration:420,fill:'forwards'});await ended(part(foto,[{transform:'none',filter:'brightness(.55)'},{transform:'translate(-4%,-14%) scale(.56)',filter:'brightness(1)'}],longo?560:400,{easing:'ease-in-out'}));up();
 const sobe={[pe==='p1'?'f1y':'f2y']:56,[pe==='p1'?'f1x':'f2x']:-d*26,[pe==='p1'?'f1r':'f2r']:-d*10,lean:d*6,x:d*16,sq:.16,a1:-80,a2:80};await danca([[200,{sq:.2}],[220,sobe],[longo?420:240,{lk:-d*12,ly:18}],[longo?360:200,{lk:d*22,ly:0}],[180,{f1y:0,f2y:0,f1x:0,f2x:0,f1r:0,f2r:0,lean:0,x:0,sq:.2}],[120,{lk:0,sq:0,a1:-24,a2:24}]]);
 // Hides the evidence behind his back.
 pant.parentNode.remove();await encara();const tras=figura('pantufa',s*.3,s*.23,t.X-d*s*.3,t.Y-s*.12,{parent:layer});layer.insertBefore(tras,px);bunny.maos();const b=fica({[d>0?'a1':'a2']:`rotate(${d*38}deg)`},140);act('eyes',['','translateX(9px)','translateX(-9px)','translateX(9px)',''],900);await wait(longo?950:560);b();some(tras).catch(()=>{});await some(m)},
// 214: the international expert
async h214(c,longo){
 prepara();const x=lado(1.2),b=figura('biombo',s*.95,s*1.05,x,t.Y),e=figura('entrevistado',s*.56,s*.65,x,t.Y-s*.8);layer.insertBefore(e,b);olha();await surge(b,longo?240:160);
 part(e,[{transform:`translateY(${s*.64}px)`},{transform:'none'}],260,{easing:'ease-out'});const mic=veste(d>0?'a2':'a1','microfone',-22,60,44,130,'translate(0 92) rotate(180) translate(0 -92)');const up=estende(200);
 const fala=async n=>{const q=dom('fala historia',`left:${x-17}px;top:${t.Y-s*1.5}px`);q.append(...Array.from({length:3},()=>el('i')));await surge(q,140);anim(e,wave(8,u=>({translate:`0 ${(-4*Math.abs(sin(u*2))).toFixed(1)}px`})),{duration:n});await wait(n);some(q,120).catch(()=>{})};
 if(longo){await wait(220);await fala(900);act('top',['','translateY(12px)','',`translateY(12px)`,''],520);await wait(300)}else await wait(540);
 up();mic.parentNode.remove();some(e,120).catch(()=>{});
 // His own paw was inside the sock all along.
 const qual=d>0?'a2':'a1',braco=fica({[qual]:`translateX(${d*34}px) rotate(${-d*104}deg)`},160),me_=veste(qual,'meia',-76,20,152,198,`rotate(180 0 92)`),boca=veste(qual,'bocameia',-30,102,64,30,'rotate(180 0 92)');
 part(b,[{transform:'none',opacity:1},{transform:`translateX(${d*s*.7}px) scaleX(.2)`,opacity:0}],longo?420:300,{easing:'ease-in'});await wait(longo?380:260);await encara();for(let i=longo?5:3;i--;){anim(boca,[{transform:'none'},{transform:'scale(1,1.9) translateY(-3px)'},{transform:'none'}],{duration:190});act(qual,[`translateX(${d*34}px) rotate(${-d*104}deg)`,`translateX(${d*34}px) rotate(${-d*116}deg)`,`translateX(${d*34}px) rotate(${-d*104}deg)`],190);await wait(220)}
 act('eyes',['',`translateX(${d*10}px)`,`translateX(${d*10}px)`,''],700);await wait(420);
 // One more word from the sock, and down it goes.
 const q=dom('fala historia',`left:${t.X+d*s*.5-17}px;top:${t.Y-s*.95}px`);q.append(...Array.from({length:3},()=>el('i')));surge(q,140).catch(()=>{});anim(boca,[{transform:'none'},{transform:'scale(1,1.9)'},{transform:'none'}],{duration:200});await wait(longo?480:260);some(q,120).catch(()=>{});braco();await wait(200);b.remove();me_.parentNode.remove();boca.parentNode.remove();sobrancelha(600);await wait(longo?620:380)},
// 215: breaking news, from a long time ago
async h215(c,longo){
 prepara();olha();const px0=lado(1.15);let g;
 if(longo){const m=figura('prensa',s*.95,s*.63,px0,t.Y);await surge(m,200);anim(m,wave(10,u=>({transform:`translate(${(1.6*sin(u*5)).toFixed(1)}px,0)`})),{duration:620});g=gazeta('URGENTE',{k:1.15,w:.82});layer.insertBefore(g,m);await ended(part(g,[{transform:`translateY(${g.H*.2}px) scaleY(.1)`},{transform:`translateY(${-s*.5}px)`}],620,{easing:'ease-out'}));some(m).catch(()=>{});await ended(mexe(g,`translateY(${-s*.5}px)`,'none',180))}
 else{g=gazeta('URGENTE',{k:1.15,w:.9});await surge(g,180)}
 act('x',['','scale(.6)','scale(.6)',''],420);act('top',['',`rotate(${-d*6}deg)`,`rotate(${d*8}deg)`,''],420);await wait(200);puff(g.x-d*g.W*.2,g.topo+g.H*.4,longo?10:6,'#cbbf9f');await wait(260);
 const cal=svgEm(g.foto,'calendario','left:22%;top:2%;width:56%;height:96%');for(let i=longo?4:2;i--;){const f=svgEm(g.foto,'calendario','left:22%;top:2%;width:56%;height:96%;transform-origin:50% 0');part(f,[{transform:'none',opacity:1},{transform:`translate(${rand(-30,30)}%,70%) rotate(${rand(-60,60)}deg)`,opacity:0}],340,{easing:'ease-in'}).finished.then(fora(f),fora(f));await wait(longo?170:120)}
 const dx=clamp(g.x+d*s*.95,s*.5,innerWidth-s*.5),din=figura('dino',s*.85,s*.85,dx,t.Y),lido=figura('papel',s*.32,s*.4,dx-d*s*.12,t.Y-s*.22);if(d>0)vira_(din);part(din,[{transform:`translateY(${s*.9}px)`,opacity:0},{transform:'none',opacity:1}],320,{easing:'ease-out'});part(lido,[{transform:'scale(0)'},{transform:'scale(0)',offset:.6},{transform:'none'}],420);
 await say('surpresa',longo?700:460);const pl=texto('placa','URGENTE',t.X-d*s*.78,t.Y-s*.3,s*.82,s*.32,`font-size:${s*.15}px`),cabo=dom('historia',`left:${t.X-d*s*.78-1.5}px;top:${t.Y-s*.3}px;width:3px;height:${s*.3}px;background:#7a4a2b`);await encara();surge(cabo,140).catch(()=>{});await surge(pl,180);
 await ended(part(pl,[{transform:'none'},{transform:'scaleX(0)'}],150,{easing:'ease-in'}));pl.textContent='DE NOVO?';await ended(part(pl,[{transform:'scaleX(0)'},{transform:'none'}],150,{easing:'ease-out'}));sobrancelha(700);await wait(longo?900:560);for(const n of [pl,cabo,din,lido])some(n).catch(()=>{});await some(g)},
// 216: the miraculous chart
async h216(c,longo){
 prepara();const W=s*.95,H=s*1.2,x=lado(1.12),q=dom('quadrograf historia',`left:${x-W/2}px;top:${t.Y-H}px;width:${W}px;height:${H}px;transform-origin:50% 100%`),a=el('i'),b=el('i');a.style.cssText='left:16%;height:84%;background:#98bcff';b.style.cssText='right:16%;height:90%;background:#ff8a3d';q.append(a,b);
 // The cover shows only the top of the two bars.
 const tampa=dom('historia',`left:${x-W/2-4}px;top:${t.Y-H*.82}px;width:${W+8}px;height:${H*.83}px;border-radius:5px;background:#b98a55;border:3px solid #e2b877;transform-origin:50% 100%`);olha();surge(tampa,180).catch(()=>{});await surge(q,180);
 if(longo){part(b,[{transform:'scaleY(.93)'},{transform:'none'}],500);b.style.transformOrigin='50% 100%';await wait(520);await say('surpresa',620)}
 const up=estende(160);act('all',['','scale(1.06,.9)','scale(1.06,.9)',''],560);await wait(160);await ended(part(tampa,[{transform:'none',opacity:1},{transform:`translateY(${H*.1}px) scaleY(.05)`,opacity:1,offset:.85},{transform:`translateY(${H*.1}px) scaleY(0)`,opacity:0}],longo?620:420,{easing:'ease-in-out'}));tampa.remove();up();
 const pi=figura('pinca',s*.16,s*.46,x,t.Y-H*.9+2),mede=fica({[d>0?'a2':'a1']:`translateX(${d*20}px) rotate(${-d*142}deg)`},160);part(pi,[{transform:'translateY(-30px)',opacity:0},{transform:'none',opacity:1}],240);await wait(260);anim(pi,[{transform:'none'},{transform:'scaleX(.5)'},{transform:'none'},{transform:'scaleX(.5)'},{transform:'scaleX(.5)'}],{duration:longo?800:480});await wait(longo?820:500);mede();await encara();sobrancelha(longo?900:620);act('top',['','rotate(7deg)','rotate(7deg)',''],longo?900:620);await wait(longo?950:640);some(pi).catch(()=>{});await some(q)},
// 217: a pea goes through three mouths and comes out a planet
async h217(c,longo){
 prepara();olha();const w=s*.5,ms=longo?330:170,L=['limao','melancia','planeta'],dx=i=>lado(.72+i*.56),q=[],h=s*.43,er=veste(d>0?'a2':'a1','ervilha',-40,76,80,80),up=estende(160);await wait(longo?420:160);
 for(const [i,n] of L.entries()){const k=[.5,.72,.95][i],y=t.Y-s*(.5+i*.2),b=dom('historia',`left:${dx(i)-w/2}px;top:${y-h}px;width:${w}px;height:${h}px;transform-origin:${d>0?20:80}% 100%`);svgEm(b,'balaofala',`position:absolute;inset:0;width:100%;height:100%;${d<0?'transform:scaleX(-1)':''}`);const m=h*.78*k;svgEm(b,n,`position:absolute;left:${(w-m)/2}px;top:${h*.4-m/2}px;width:${m}px;height:${m}px`);q.push(b);await surge(b,160);await wait(ms)}
 act('eyes',['','scale(1.2)','scale(1.2)',''],500);await wait(longo?420:240);
 // Looks from the planet to the pea in his paw.
 act('top',['',`rotate(${-d*5}deg) translateY(-8px)`,`rotate(${d*7}deg) translateY(12px)`,`rotate(${d*7}deg) translateY(12px)`,''],longo?1300:700);await wait(longo?1200:620);
 // Closes it all like an accordion.
 await Promise.all(q.map((b,i)=>ended(part(b,[{transform:'none'},{transform:`translateX(${dx(0)-dx(i)}px) scaleX(.16)`,offset:.75},{transform:`translate(${dx(0)-dx(i)}px,${i*s*.2}px) scale(.1)`,opacity:0}],longo?460:320,{easing:'ease-in'}))));for(const b of q)b.remove();await encara();sobrancelha(700);await wait(longo?620:420);up();er.parentNode.remove()},
// 218: three dramatic curtains, one crumb
async h218(c,longo){
 prepara();olha();const W=s*1.05,H=s*.9,x=lado(1.15),topo=t.Y-H,f=dom('historia',`left:${x-W/2}px;top:${topo}px;width:${W}px;height:${H}px;background:#141c2b;border-radius:6px 6px 0 0;border:3px solid #c98f52;border-bottom:0`),mi=figura('migalha',s*.16,s*.11,x,t.Y-2),p=texto('placa','VOCÊ NÃO ACREDITA',x,topo-3,W*1.22,s*.26,`font-size:${W*.098}px`);
 const cor=[['#b3263c','#d63c50'],['#2f5fc4','#4d80ec'],['#2f8f66','#45b886']],panos=cor.map(([a,b],i)=>dom('pano3 historia',`left:${x-W/2+3}px;top:${topo+3}px;width:${W-6}px;height:${H-3}px;z-index:${3-i};background:repeating-linear-gradient(90deg,${a} 0 9px,${b} 9px 18px)`));
 for(const n of [f,p,...panos])part(n,[{opacity:0},{opacity:1}],160);await wait(longo?700:260);
 for(const [i,n] of panos.entries()){act(d>0?'a2':'a1',['',`rotate(${-d*110}deg)`,''],longo?420:260);await ended(part(n,[{transform:'none'},{transform:i%2?'scaleY(.06)':'scaleX(.05)',opacity:1,offset:.9},{transform:i%2?'scaleY(0)':'scaleX(0)',opacity:0}],longo?420:230,{easing:'ease-in'}));n.remove();if(longo)await wait(160)}
 pitch(16);faisca(x,t.Y-s*.2,3);await wait(longo?700:360);
 const pr=veste('maos','pires',130,470,140,47),re=fica({a1:'translateX(34px) rotate(-64deg)',a2:'translateX(-34px) rotate(64deg)'},160);pitch(0);encara();await ended(trilha(mi,wave(10,u=>[(t.X-x)*u,-s*.23*u-s*.5*u*(1-u)*2,200*u]),longo?460:320));await wait(longo?360:200);re();mi.remove();pr.parentNode.remove();
 // Slow, ironic applause
 const bate=n=>Array.from({length:n},()=>[[170,{a1:-40,a2:40,a1y:14,a2y:14}],[90,{a1:60,a1x:34,a2:-60,a2x:-34}]]).flat();await danca([[90,{w1:.6,w2:.6,sq:.1}],...bate(longo?4:2),[180,{a1:-24,a1x:0,a1y:0,a2:24,a2x:0,a2y:0,w1:0,w2:0,sq:0}]]);some(p).catch(()=>{});await some(f)},
// 219: three independent sources, one printer
async h219(c,longo){
 prepara();olha();const ix=lado(longo?1.75:1.5),N=['papel','impresso','folheto'],W=s*.42,H=W*1.24,q=N.map((n,i)=>{const x=lado(.72+i*.46),g=figura(n,W,H,x,t.Y-s*.52-(i===1?s*.1:0));g.meio=x;return g});
 for(const g of q){surge(g,160).catch(()=>{});if(longo){act('eyes',['','translateY(-9px)',''],360);await wait(320)}}await wait(longo?260:220);
 const im=figura('impressora',s*.7,s*.56,ix,t.Y),fios=q.map(g=>{const y0=t.Y-s*.52,x1=ix,y2=t.Y-s*.48,L=Math.hypot(x1-g.meio,y2-y0)||1,f=dom('fio historia',`left:${g.meio}px;top:${y0}px;width:${L}px;rotate:${Math.atan2(y2-y0,x1-g.meio)}rad`);layer.insertBefore(f,im);return f});im.style.opacity=0;
 const up=estende(140);act('all',['',`translateX(${-d*18}px) rotate(${-d*7}deg)`,''],420);for(const f of fios)anim(f,[{transform:'scaleX(0)'},{transform:'none'}],{duration:longo?420:260});await wait(longo?380:240);part(im,[{opacity:0,transform:`translateX(${d*s*.5}px)`},{opacity:1,transform:'none'}],260,{easing:'ease-out'});up();await say('surpresa',longo?760:480);await encara();
 // Three, then one.
 const qual=d>0?'a1':'a2',mao=fica({[qual]:`translateX(${-d*8}px) rotate(${d*146}deg)`},180),cx=t.X-d*s*.36,dedos=[-1,0,1].map(i=>dom('historia',`left:${cx+i*s*.1-2}px;top:${t.Y-s*.62}px;width:${s*.055}px;height:${s*.16}px;border-radius:4px;background:#f4f6f9;box-shadow:0 0 0 1px #0c0e1244;rotate:${i*16}deg;transform-origin:50% 100%`));
 for(const n of dedos)surge(n,130).catch(()=>{});await wait(longo?560:300);for(const i of [2,0]){part(dedos[i],[{transform:'none'},{transform:'scaleY(0)'}],150);await wait(longo?280:170)}sobrancelha(800);await wait(longo?800:500);mao();for(const n of [...dedos,...fios,...q])some(n,160).catch(()=>{});await some(im)},
// 220: the correction in small print
async h220(c,longo){
 prepara();olha();const g=gazeta('LUA DE QUEIJO',{w:1.08});svgEm(g.foto,'luaqueijo','left:28%;top:4%;width:44%;height:92%');const queijo=g.foto.lastChild;g.chamada.style.transformOrigin='50% 0';await surge(g,longo?260:160);
 if(longo){await encara();await say('brilho',620);olha()}
 const tele=P.t.objeto('luneta',s*.5,s*.18,layer,`left:${t.X+(d>0?s*.12:-s*.62)}px;top:${t.Y-s*.52}px;transform-origin:${d>0?0:100}% 50%;`);tele.classList.add('historia');if(d<0)vira_(tele);const up=estende(140);await ended(part(tele,[{transform:'scale(0)'},{transform:`rotate(${-d*16}deg)`}],200));await wait(longo?360:180);
 const pedra=svgEm(g.foto,'luapedra','left:28%;top:4%;width:44%;height:92%');part(pedra,[{clipPath:'circle(0 at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)'}],320);await wait(longo?620:340);queijo.remove();up();some(tele).catch(()=>{});
 // The correction arrives, but nobody could read it.
 const e=el('div','ERRATA','chamada');e.style.cssText=`top:77%;height:18%;font-size:${g.W*.21}px;color:#c8202c;background:#f6efdc;transform-origin:50% 50%`;g.append(e);const mini='scale(.16)';e.style.transform=mini;part(e,[{transform:'scale(0)'},{transform:mini}],160);await encara();act('eyes',['',`translateX(${d*10}px) scaleY(.5)`,`translateX(${d*10}px) scaleY(.5)`,''],longo?800:460);await wait(longo?800:460);
 // So he swaps the sizes.
 act(d>0?'a2':'a1',['',`rotate(${-d*120}deg)`,''],380);part(g.chamada,[{transform:'none'},{transform:'scale(.3)'}],320,{easing:'ease-in-out'});await ended(part(e,[{transform:mini},{transform:'scale(1.16)',offset:.75},{transform:'none'}],380,{easing:'ease-in-out'}));await wait(longo?260:120);
 await danca([[220,{hd:0,hy:34,ly:26,sq:.45,el:-40,er:40,w1:1,w2:1,a1:-8,a2:8}],[longo?700:400,{}],[240,{hy:0,ly:0,sq:0,el:0,er:0,w1:0,w2:0,a1:-24,a2:24}]]);await some(g)}
});
}
