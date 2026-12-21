'use strict';
// Scenes of the stroll, package 1 of 5. Read the first time one of them is drawn.
{
const {go,linhas,pace,look0,pitch,t,leap,here,nudge,rope,corda,ropeUp,layer,puff,clipAt,popOut,land,watch,inside,tileAt,along}=bunny.palco,{wait,clamp,ended,act,say,anim,rand,vira,px,segura,me,part,wave,sin,sombra,py,rise,drop,pick,place,gait,objeto}=bunny.palco.t,{box,junto,faisca,fica,CIMA,depois,anel,mid,bola,trilha,surge,arco,some,seen,barra,sobe,desce,nota,dom,todos,icone,FRENTE,ate,pulso,gota,lado}=bunny.palco.kit;
bunny.guarda({
// ---------- Clock and date
// Jumps under the date and heads it, like a brick in a game.
cabecada:async()=>{
 const r=box($('section'));await go(linhas()[0],r.x+r.width/2,pace(r.x+r.width/2));look0();pitch(-14);await wait(420);
 for(let n=3;n--;){const h=clamp(t.Y-t.S*.92-r.bottom,14,90);await ended(act('all',['','scale(1.1,.84)'],150));const j=junto(leap(t.X,here(),h,{light:true}));await wait(Math.sqrt(2*h/1900)*1000);nudge($('#date'),['','translateY(-9px) rotate(1.2deg)','translateY(3px)',''],430);nudge($('time'),['','translateY(-5px)','translateY(2px)',''],500);faisca(t.X,r.bottom,3);await j;await wait(180)}
 pitch(0);await say('festa',1100)},
// Ties a rope to the clock and rings it like a bell.
sino:async()=>{
 const r=box($('section')),x0=r.x+r.width/2;await go(linhas()[0],x0,pace(x0));look0();pitch(-12);const up=fica(CIMA);bunny.maos('a1','a2');await rope(t.X,r.bottom-2,t.Y-t.S*.82);
 for(let n=4;n--;){act('all',['','translateY(30px) scale(1.08,.88)','translateY(-26px) scale(.97,1.05)',''],640);anim(corda,[{transform:'none'},{transform:'scaleY(1.14)'},{transform:'scaleY(.94)'},{transform:'none'}],{duration:640});nudge($('time'),['',`rotate(${n%2?3:-3}deg)`,`rotate(${n%2?-2:2}deg)`,''],640);depois(200,()=>anel(...mid(box($('time')))));await wait(680)}
 up();bunny.maos();await ropeUp();pitch(0);await say('escuta',1500)},
// A basket: the first ball misses, the second goes through the hour.
cesta:async()=>{
 const r=box($('time')),[cx,cy]=mid(r),x=cx+(t.X<cx?-1:1)*rand(170,260);await go(linhas()[0],x,pace(x));const d=Math.sign(cx-t.X);vira(d);pitch(-10);
 for(const good of [false,true]){
  const b=bola(),hand=[t.X+d*t.S*.3,t.Y-t.S*.5];trilha(b,[hand,hand],1);await surge(b);act('a1',['','rotate(40deg)',`rotate(${-150*d}deg)`,''],520);act('a2',['','rotate(40deg)',`rotate(${-150*d}deg)`,''],520);act('all',['','scale(1.08,.86)','scale(.95,1.08) translateY(-12px)',''],520);await wait(200);
  await ended(trilha(b,arco(hand,[good?cx:cx-d*r.width*.48,good?cy:r.y+8],good?70:60,360*d),640));
  if(good){b.style.zIndex=-1;nudge($('time'),['','scale(1.06,.94)','scale(.98,1.03)',''],460);faisca(cx,cy,7);await ended(trilha(b,[[cx,cy],[cx,t.Y+20]],460,{easing:'ease-in'}))}
  else{nudge($('time'),['',`translateX(${d*4}px) rotate(${d}deg)`,''],320);await ended(trilha(b,arco([cx-d*r.width*.48,r.y+8],[t.X+d*t.S,t.Y-6],36,-360*d),620));junto(say('nao',600))}
  some(b).catch(()=>{});await wait(good?100:700)}
 pitch(0);look0();await say('festa',1300)},
// Hangs on the name of the extension and stretches it.
estica:async()=>{
 const r=box(seen('.marca')),b=barra(),tile=b.tiles.find(o=>(o.l+o.r)/2>r.left+10)||b.tiles[0];await sobe(tile.node);const up=fica({...CIMA,all:'scale(.94,1.1)'});bunny.maos('a1','a2');pitch(-12);await wait(320);
 for(const k of [1.12,1.24,1.4]){nudge(seen('.marca'),['',`scaleY(${k})`,`scaleY(${k})`,''],620);act('all',['scale(.94,1.1)','scale(1.04,.92)','scale(1.04,.92)','scale(.94,1.1)'],620);await wait(660)}
 nudge(seen('.marca'),['scaleY(.8)','scaleY(1.12)','scaleY(.95)',''],520);up(120);bunny.maos();pitch(0);act('all',['translateY(-20px)','rotate(-12deg) translateY(20px)','scale(1.1,.84)',''],520);await wait(540);await say('surpresa',700);await desce()},
// ---------- Buttons under the header
// Every button is a key of the piano.
piano:async()=>{
 const {b}=await sobe(barra().tiles[0].node),keys=b.tiles.slice(0,10);
 for(const k of [...keys,...keys.slice(0,-1).reverse().slice(0,3)]){const x=(k.l+k.r)/2;await leap(x,b,15,{light:true});nudge(k.node,['','translateY(5px) scale(.97)',''],260);nota(x,t.Y-t.S);await wait(rand(20,130))}
 look0();await say('brilho',800);await desce()},
// Sunbathes over the button of the theme.
bronze:async()=>{
 const n=$('#theme');await sobe(n);const r=box(n),[x,y]=mid(r),glow=dom('luz',`left:${x-60}px;top:${y-60}px;width:120px;height:120px`);layer.insertBefore(glow,px);anim(glow,[{scale:.6,opacity:0},{scale:1.2,opacity:1},{scale:1,opacity:.7}],{duration:900,fill:'forwards'});const spin=anim(n.querySelector('.ic'),[{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:3400,iterations:Infinity});
 look0();const g=segura(me.querySelector('[data-y=x]'),'escuros',-150,-122,300,90);part(g,[{translate:'0 -160px',opacity:0},{translate:'0 0',opacity:1}],320,{easing:'ease-out'});await wait(500);const p=fica({a1:'rotate(128deg)',a2:'rotate(-128deg)',top:'rotate(-7deg)'},400);act('all',wave(8,u=>`rotate(${(3*sin(u)).toFixed(1)}deg)`),1300,{iterations:2});await wait(2700);
 spin.cancel();p();t.solta();await some(glow);await say('brilho',600);await desce()},
// Three stomps on the plus sign.
mais:async()=>{
 const n=$('#add');const {b}=await sobe(n),x=mid(box(n.querySelector('.ic')))[0];await leap(Math.max(x,box(n).left+10),b,14,{light:true});
 for(const [i,h] of [20,32,48].entries()){await leap(t.X,b,h,{spin:i===2?1:0});nudge(n,['','translateY(6px)','translateY(-2px)',''],360);nudge(n.querySelector('.ic'),['',`rotate(${90*(i+1)}deg) scale(1.3)`,`rotate(${90*(i+1)}deg)`],460);puff(t.X,t.Y,5)}
 look0();await say('sim',600);await desce()},
// Dives into the folder and comes out of a card.
pasta:async()=>{
 const n=$('#folderAdd');await sobe(n);look0();pitch(18);await wait(500);pitch(0);const [x,y]=mid(box(n)),small=anim(me,[{scale:1},{scale:1,offset:.4},{scale:.12}],{duration:560,fill:'forwards'});sombra.style.opacity=0;
 await ended(anim(py,[{transform:`translateY(${t.Y}px)`,easing:rise},{transform:`translateY(${t.Y-44}px)`,easing:drop,offset:.5},{transform:`translateY(${y+6}px)`}],{duration:560}));me.style.visibility='hidden';small.cancel();nudge(n,['','scale(1.25,.8)','scale(.92,1.1)',''],420);puff(x,y,6,'#ffc577');await wait(620);
 const {row,tile}=pick(todos());place((tile.l+tile.r)/2,row.y);clipAt(row.y);py.style.transform=`translateY(${row.y+t.S*1.1}px)`;nudge(icone(tile),['','rotate(-6deg)','rotate(6deg)',''],420);await wait(380);me.style.visibility='';await popOut(40);sombra.style.opacity='';land(row);await say('surpresa',800)},
// Pushes the tab that is open. It pushes back.
empurraAba:async()=>{
 const n=$('#spaces .active'),b=barra(),i=b.tiles.findIndex(o=>o.node===n),side=b.tiles[i+1]?1:-1,nb=b.tiles[i+side];if(!nb)return;await sobe(nb.node);const d=-side,x=side>0?nb.l+14:nb.r-14;await t.stride(x);gait();vira(d);const p=fica(FRENTE);
 for(const k of [4,7,11]){act('all',['',`rotate(${9*d}deg)`,`rotate(${12*d}deg)`,''],700);act('p1',['',`translateX(${-26*d}px) rotate(${14*d}deg)`,''],700);nudge(n,['',`translateX(${k*d}px)`,`translateX(${k*d}px) skewX(${-d*3}deg)`,`translateX(${-k*d*.5}px)`,''],760);await wait(780)}
 p();await leap(clamp(t.X+side*12,nb.l+12,nb.r-12),b,16,{light:true});look0();await say('nao',700);await desce()},
// ---------- Weather
// A small cloud leaves the forecast and rains only on him.
nuvenzinha:async()=>{
 await ate();const s=t.S*1.1,[wx,wy]=mid(box($('#clima .ceu'))),c=objeto('nuvem',s,s*.62,layer,`left:${-s/2}px;top:${-s*.31}px`);pulso($('#clima .ceu'),500);watch({x:wx,y:wy});surge(c).catch(()=>{});
 await ended(trilha(c,arco([wx,wy],[t.X,t.Y-t.S*1.7],20),1900,{easing:'ease-in-out'}));c.style.cssText+=`left:${-s/2}px;top:${t.Y-t.S*1.7-s*.31}px;transform:none`;px.append(c);look0();pitch(-14);let wet=true;
 junto((async()=>{while(wet){gota(rand(-s*.3,s*.3),t.Y-t.S*1.45,t.S*1.35,px);await wait(70)}})());await say('surpresa',700);pitch(0);const row=here(),x=inside(tileAt(row,t.X+lado(t.X)*rand(160,300)),t.X+lado(t.X)*260);await along(x,'corre');await wait(300);look0();
 bunny.maos('a2');const up=fica({a2:'translateX(16px) rotate(-146deg)'}),g=segura('a2','guarda',0,0,600,750,'translate(0 92) rotate(159) translate(-300 -650)').firstChild;g.style.transformOrigin='300px 650px';await ended(part(g,[{transform:'scale(.1,.6)'},{transform:'scale(1.12,.94)',offset:.7},{transform:'none'}],340));await say('brilho',1300);
 wet=false;await wait(300);await ended(part(c,[{transform:'none',opacity:1},{transform:`translate(${(wx-t.X)*.3}px,-90px)`,opacity:0}],1000,{easing:'ease-in'}));c.remove();await ended(part(g,[{transform:'none'},{transform:'scale(.06,.8)',opacity:0}],240));up();t.solta();await say('sim',600)}
});
}
