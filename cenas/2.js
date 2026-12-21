'use strict';
// Scenes of the stroll, package 2 of 5. Read the first time one of them is drawn.
{
const {t,layer,watch,pitch,look0,nudge,leap,puff}=bunny.palco,{ended,act,rand,vira,say,gait,anim,me,wait,pick,cubic,wave,cos,sin,segura}=bunny.palco.t,{box,mid,ate,esconde,trilha,arco,cabeca,pulso,fica,ABRE,zonzo,depois,CIMA,junto,nota,leva,dom,faisca,anel,peca,todos,icone}=bunny.palco.kit;
bunny.guarda({
// Keeps the sign of the weather in the air with his head and gives it back.
solBola:async()=>{
 const real=$('#clima .ceu'),r=box(real),[wx,wy]=mid(r),s=t.S*.7;await ate();const b=real.cloneNode(true);b.setAttribute('class','solto');b.style.cssText=`width:${s}px;height:${s}px;margin:${-s/2}px`;layer.append(b);const gone=esconde(real);watch({x:wx,y:wy});pitch(-14);
 await ended(trilha(b,arco([wx,wy],[t.X,cabeca()-s*.3],90,360),1100,{easing:'ease-in'}));look0();
 for(let n=4;n--;){const top=[t.X,cabeca()-s*.3];act('all',['scale(1.05,.92)','translateY(-30px) scale(.97,1.05)',''],300);const h=rand(50,90);await ended(trilha(b,arco(top,top,h,n%2?200:-200),Math.sqrt(8*h/1500)*1000))}
 const d=Math.sign(wx-t.X)||1;vira(d);act('p2',['',`rotate(${40*d}deg)`,`rotate(${-70*d}deg)`,''],520);await ended(trilha(b,arco([t.X,cabeca()],[t.X+d*t.S*.4,t.Y-t.S*.25],4),240));await ended(trilha(b,arco([t.X+d*t.S*.4,t.Y-t.S*.25],[wx,wy],80,540*d),950));
 b.remove();gone.cancel();pulso(real,520);nudge($('#clima'),['','translateX(5px)','translateX(-2px)',''],400);await say('festa',1200)},
// ---------- Cards
// The card becomes a seesaw.
gangorra:async()=>{
 const {tile,n,x}=await ate(),w=(tile.r-tile.l)*.36;let was='none';const held=[];
 for(const s of [-1,1,-1,1]){await t.stride(x+s*w,'anda');gait();const to=`rotate(${s*5.5}deg)`,off=Math.tan(5.5*Math.PI/180)*w;held.push(anim(n,[{transform:was},{transform:`rotate(${s*8}deg)`,offset:.6},{transform:to}],{duration:420,fill:'forwards',easing:'ease-out'}));was=to;me.style.translate=`0 ${off}px`;me.style.rotate=s*5.5+'deg';anim(me,[{translate:'0 0',rotate:'0deg'},{translate:`0 ${off}px`,rotate:s*5.5+'deg'}],{duration:420});act('a1',['','rotate(80deg)','rotate(50deg)',''],700);act('a2',['','rotate(-80deg)','rotate(-50deg)',''],700);await wait(640);me.style.translate='';me.style.rotate=''}
 look0();anim(n,[{transform:was},{transform:'rotate(-4deg)'},{transform:'rotate(2deg)'},{transform:'none'}],{duration:620});for(const a of held)a.cancel();await say('brilho',800)},
// Higher each time, and the last one with a full turn.
trampolim:async()=>{
 const {row,n}=await ate();for(const [i,h] of [18,34,56,84].entries()){nudge(n,['','scale(1.07,.84)','scale(.95,1.07)',''],360);await ended(act('all',['','translateY(22px) scale(1.1,.86)'],150));await leap(t.X,row,h,{light:i<3,spin:i===3?t.dir:0})}
 nudge(n,['scale(1.1,.8)','scale(.95,1.08)','scale(1.02,.98)',''],560);look0();await say('festa',1200)},
// Runs without leaving the place: the card slides under his feet until it has had enough.
esteira:async()=>{
 const {n}=await ate(),d=pick([-1,1]);vira(d);gait('anda',d);const k=anim(n,[{transform:'none'},{transform:`translateX(${-d*10}px)`},{transform:'none'},{transform:`translateX(${-d*18}px)`},{transform:'none'}],{duration:2200});await wait(1100);gait('corre',d);await ended(k);gait();
 nudge(n,[`translateX(${d*26}px)`,`translateX(${-d*9}px)`,`translateX(${d*3}px)`,''],620);act('all',[`rotate(${18*d}deg)`,`rotate(${-14*d}deg)`,`rotate(${6*d}deg)`,''],640);puff(t.X,t.Y,6);await wait(660);look0();await say('boceja',1500)},
// The logo spins under him like a barrel.
barril:async()=>{
 const {i}=await ate(),d=pick([-1,1]);vira(d);gait('anda',d);anim(i,[{transform:'none'},{transform:`rotate(${-180*d}deg)`}],{duration:1200,easing:'ease-in'});await wait(1150);gait('corre',d);anim(i,[{transform:`rotate(${-180*d}deg)`},{transform:`rotate(${-1440*d}deg)`}],{duration:2000,easing:cubic(.2,.2,.5,1)});const p=fica(ABRE);await wait(1900);p();gait();
 act('all',[`rotate(${26*d}deg)`,`rotate(${-18*d}deg)`,`rotate(${8*d}deg)`,''],560);await wait(400);look0();zonzo(1800);await wait(1800)},
// He leads, the logo follows.
dupla:async()=>{
 const {i}=await ate(),passo=(a,b,ms)=>{act('all',a,ms);depois(90,()=>nudge(i,b,ms))};
 for(let n=2;n--;){passo(['','translateX(-22px) rotate(-9deg)','','translateX(22px) rotate(9deg)',''],['','translateX(-9px) rotate(-12deg)','','translateX(9px) rotate(12deg)',''],1000);act('a1',['','rotate(80deg)','','rotate(30deg)',''],1000);act('a2',['','rotate(-30deg)','','rotate(-80deg)',''],1000);await wait(1020)}
 passo(['','translateY(-34px)','','translateY(-34px)',''],['','translateY(-12px) scale(1.05)','scale(1.06,.92)','translateY(-12px) scale(1.05)',''],900);await wait(900);const p=fica(CIMA);junto(bunny.yaw(360,800));depois(80,()=>nudge(i,['','rotate(180deg)','rotate(360deg)'],760));nota(t.X-20,cabeca());nota(t.X+20,cabeca());await wait(860);p();await say('brilho',800)},
// Wipes the logo until it shines.
lustra:async()=>{
 const {i}=await ate(),r=box(i);vira(-1);pitch(18);const cloth=leva('pano',t.S*.34,t.S*.26,-t.S*.26,t.S*.02),lean=fica({all:'rotate(-7deg)'});anim(cloth,wave(16,u=>({transform:`translate(${9*cos(u)}px,${5*sin(u)}px)`})),{duration:360,iterations:6});act('a1',['rotate(30deg)','rotate(66deg)','rotate(30deg)'],360,{iterations:6});anim(i,[{filter:'none'},{filter:'brightness(1.18)'}],{duration:1800});await wait(2160);
 cloth.remove();lean();const shine=dom('lustro',`left:${r.x}px;top:${r.y}px;width:${r.width}px;height:${r.height}px`),k=dom('',`inset:0 auto 0 0;width:34%;background:linear-gradient(90deg,#fff0,#ffffffb0,#fff0)`,shine);await ended(anim(k,[{transform:'translateX(-120%) skewX(-18deg)'},{transform:'translateX(420%) skewX(-18deg)'}],{duration:620}));shine.remove();faisca(r.right-6,r.y+8,4);look0();await say('brilho',900)},
// Drum solo.
bateria:async()=>{
 const {i}=await ate();look0();pitch(12);bunny.maos('a1','a2');for(const [n,a] of [['a1',-24],['a2',24]])segura(n,'baqueta',0,0,26,130,`translate(0 92) rotate(${a}) translate(-13 -10)`);
 let left=true;for(const gap of [260,260,130,130,260,130,130,130,130,260,110,110,110,110,110,110]){const a=left?'a1':'a2',s=left?1:-1;left=!left;act(a,[`rotate(${70*s}deg)`,`rotate(${18*s}deg)`,`rotate(${70*s}deg)`],Math.min(220,gap*1.6));act('top',['','translateY(7px)',''],gap);depois(50,()=>nudge(i,['','scale(1.05,.93)',''],Math.min(200,gap*1.5)));if(gap>200)nota(t.X+s*rand(14,34),cabeca());await wait(gap)}
 act('a1',['rotate(150deg)','rotate(20deg)',''],420);act('a2',['rotate(-150deg)','rotate(-20deg)',''],420);await wait(140);nudge(i,['scale(1.16,.82)','scale(.94,1.08)','scale(1.03,.97)',''],640);anel(t.X,t.Y,70);await wait(420);t.solta();pitch(0);await say('festa',1200)},
// One heavy landing and the whole row jumps, card after card.
domino:async()=>{
 const {row}=await ate(o=>o.row.tiles.length>2);await ended(act('all',['','scale(1.14,.78)','scale(1.14,.78)'],420));await leap(t.X,row,70,{light:true});t.amassa(1.5);puff(t.X,t.Y,10);
 for(const o of row.tiles)depois(Math.abs((o.l+o.r)/2-t.X)*.75,()=>nudge(peca(o),['','translateY(-16px) rotate(2deg)','translateY(3px)',''],460));await wait(Math.min(1300,innerWidth*.6));await say('surpresa',900)},
// The wave of a stadium, with every logo on the page.
ola:async()=>{
 await ate();const all=todos().map(o=>({i:icone(o.tile),x:(o.tile.l+o.tile.r)/2}));
 for(const back of [0,1]){for(const o of all)depois((back?innerWidth-o.x:o.x)*.9,()=>nudge(o.i,['','translateY(-15px) scale(1.07)','translateY(2px)',''],520));depois((back?innerWidth-t.X:t.X)*.9,()=>{act('a1',['','rotate(160deg)','rotate(160deg)',''],760);act('a2',['','rotate(-160deg)','rotate(-160deg)',''],760);act('all',['','scale(.95,1.1) translateY(-22px)',''],640)});await wait(innerWidth*.9+420)}
 await say('brilho',800)}
});
}
