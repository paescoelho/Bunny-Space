'use strict';
// The stroll: twelve ways to leave home, scenes on the cards and the way back. Fifty more scenes live in travessuras.js.
(()=>{
const casa=$('#casa'),layer=el('div'),corda=el('div',null,'corda');layer.id='palco';layer.append(corda);
const t=estudio(layer),{me,px,py,sombra,halt,clamp,cubic,rise,drop,rand,pick,wave,sin,cos,act,anim,part,ended,wait,say,gait,place,vira,frente,objeto}=t;
const porta=bunny.porta,lugar=porta.lugar;let vez=0,firme=0,medida=48,rows=[],line=null,out=false,reading=null,check;

// --- The ground: one platform per row of cards, plus the line above the news ---
function survey(){
 rows=[];line=null;
 // With logos only, he walks on the logos themselves and keeps to the middle of the round ones.
 const mini=options().mini;
 for(const node of grid.children){
  const all=lugar(node),r=mini?lugar(node.querySelector('i')):all,edge=mini?r.width*.14:0;let row=rows.find(o=>Math.abs(o.y-r.top)<4);
  if(!row)rows.push(row={y:r.top,tiles:[],h:all.height});
  row.tiles.push({node,l:r.left+edge,r:r.right-edge});
 }
 const n=$('#news');if(!n.hidden){const r=n.getBoundingClientRect();line={y:r.top,tiles:[{l:r.left,r:r.right}]}}
}
const grounds=()=>line?[...rows,line]:rows;
const here=()=>grounds().reduce((a,b)=>Math.abs(b.y-t.Y)<Math.abs(a.y-t.Y)?b:a);
const tileAt=(row,x)=>row.tiles.reduce((a,b)=>Math.max(b.l-x,x-b.r,0)<Math.max(a.l-x,x-a.r,0)?b:a);
const inside=(tile,x)=>tile.r-tile.l<32?(tile.l+tile.r)/2:clamp(x,tile.l+15,tile.r-15);
const air=y=>({y,tiles:[{l:0,r:innerWidth}]});
function land(row,force=1){
 const node=tileAt(row,t.X).node;t.amassa(force);
 if(node)anim(node,[{transform:'none'},{transform:`translateY(${3.5*force}px)`,easing:'ease-out'},{transform:'translateY(-1px)'},{transform:'none'}],{duration:340});
}
async function leap(x,row,h=26,o={}){
 const down=await t.salto(x,row.y,h,o);land(row,o.light?.3:clamp(down/330,.5,1.2));if(!o.light)await wait(130);
}
// Walks, runs or hops along a platform and clears each gap.
async function along(x,mode='anda'){
 const row=here();let i=row.tiles.indexOf(tileAt(row,t.X));const j=row.tiles.indexOf(tileAt(row,x)),d=Math.sign(j-i);
 while(i!==j){
  const a=row.tiles[i],b=row.tiles[i+d];
  await t.stride(d>0?a.r-9:a.l+9,mode,false);await leap(d>0?b.l+11:b.r-11,row,mode==='anda'?12:22,{light:true});i+=d;
 }
 await t.stride(inside(row.tiles[j],x),mode);
 const s=t.dir;gait();
 if(mode==='corre'){act('all',[`rotate(${-13*s}deg)`,`rotate(${5*s}deg)`,''],460);act('l',[`rotate(${34*s}deg)`,`rotate(${-10*s}deg)`,''],560);act('r',[`rotate(${38*s}deg)`,`rotate(${-12*s}deg)`,''],600);act('p2',[`translateX(${30*s}px) rotate(${-22*s}deg)`,`translateX(${30*s}px) rotate(${-22*s}deg)`,''],420);await wait(400)}
}
// Goes to any platform, one level at a time.
async function go(row,x,mode='anda'){
 const all=grounds();let i=all.indexOf(here());const j=all.indexOf(row);if(i<0||j<0)return;
 while(i!==j){const next=all[i+=Math.sign(j-i)],spot=inside(tileAt(next,t.X),t.X+clamp(x-t.X,-70,70));await leap(spot,next,next.y<t.Y?30:22)}
 await along(x,mode);
}
const pace=x=>Math.abs(x-t.X)>260?pick(['corre','saltita']):'anda';
const nudge=(node,frames,ms=520)=>node&&anim(node,t.poses(frames),{duration:ms});
const logo=()=>tileAt(here(),t.X).node?.querySelector('i');
const pitch=y=>{bunny.partes('face')[0].style.translate='0 '+y+'px'};
const watch=p=>{const x=p.x-t.X,y=p.y-t.Y+t.S*.5,d=Math.hypot(x,y)||1;t.dir=Math.sign(x)||1;bunny.yaw(x/d*70,220);pitch(clamp(y/d*22,-16,18))};
const look0=()=>{pitch(0);return frente()};
const spot=(min=0)=>{const row=here(),tile=pick(row.tiles);return {row,x:rand(tile.l+24,tile.r-24)}};
const puff=(x,y,n=7,color='#dfe7f2')=>{for(let i=0;i<n;i++){const d=el('div',null,'solto po');d.style.cssText=`left:${x}px;top:${y}px;background:${color}`;layer.append(d);const a=i/n*2*Math.PI+rand(-.3,.3),r=rand(14,30);part(d,[{transform:'scale(.4)',opacity:.9},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r*.7-6}px) scale(1)`,opacity:.7,offset:.4},{transform:`translate(${Math.cos(a)*r*1.5}px,${Math.sin(a)*r-14}px) scale(.2)`,opacity:0}],rand(420,680),{easing:'ease-out'}).finished.then(()=>d.remove(),()=>d.remove())}};
const clipAt=y=>{px.style.clipPath=`polygon(-120px -3000px,120px -3000px,120px ${y}px,-120px ${y}px)`};
// Sinks to or rises from below the line he stands on. 0 is up, 1.1 is fully hidden.
async function sink(f,ms,ease='ease-in-out',size=t.S){
 const from=getComputedStyle(py).transform,to=`translateY(${t.Y+size*f}px)`;py.style.transform=to;await ended(anim(py,[{transform:from},{transform:to}],{duration:ms,easing:ease}));
}
async function popOut(h=34){
 const y=t.Y;py.style.transform=`translateY(${y}px)`;
 act('l',['rotate(-24deg)','','rotate(16deg)',''],640);act('r',['rotate(24deg)','','rotate(-16deg)',''],640);act('a1',['rotate(120deg)','rotate(70deg)',''],600);act('a2',['rotate(-120deg)','rotate(-70deg)',''],600);
 await ended(anim(py,[{transform:`translateY(${y+t.S}px)`,easing:rise},{transform:`translateY(${y-h}px)`,easing:drop,offset:.56},{transform:`translateY(${y}px)`}],{duration:560}));px.style.clipPath='';
}

// --- Twelve ways to start. All of them end on a card, at walking size ---
const entradas={
 async pulo(h,row,big){await leap(inside(tileAt(row,h.x+34),h.x+34),row,24,{grow:[big,1]})},
 async cambalhota(h,row,big){await leap(inside(tileAt(row,h.x+120),h.x+120),row,58,{grow:[big,1],spin:1});act('a1',['rotate(110deg)','rotate(110deg)',''],700);act('a2',['rotate(-110deg)','rotate(-110deg)',''],700);frente(160);await wait(700)},
 async corda(h,row,big){
  const deck=rows[1]||row,x=inside(tileAt(deck,h.x+40),h.x+40);await leap(x,air(h.y),12,{grow:[big,1],light:true});frente(160);
  await rope(x,h.y-t.S,deck.y);await slide(deck.y,x,h.y-t.S);await ropeUp();land(deck,.6);
 },
 // A balloon carries him in a lazy wave.
 async balao(h,row,big){
  const deck=pick(rows.length?rows:[row]),tile=tileAt(deck,h.x+rand(260,620)),x=rand(tile.l+30,tile.r-30),w=t.S*1.05,b=objeto('balao',w,w*1.83,py,`left:${t.S*.31-w/2}px;bottom:${t.S*.6}px;transform-origin:50% 100%`);
  bunny.maos('a2');const up=act('a2',['','translateX(30px) rotate(-150deg)'],420,{fill:'forwards'});
  await ended(part(b,[{transform:'scale(0)'},{transform:'scale(1.12)',offset:.7},{transform:'scale(1)'}],560,{easing:'ease-out'}));
  me.style.scale=1;anim(me,[{scale:big},{scale:1}],{duration:900});sombra.style.opacity=0;vira(1);
  act('p1',wave(8,u=>`rotate(${14*sin(u)}deg)`),1300,{iterations:3});act('p2',wave(8,u=>`rotate(${12*sin(u-.2)}deg)`),1300,{iterations:3});
  await t.voa(wave(28,u=>[h.x+(x-h.x)*u,h.y+(deck.y-h.y)*u**2-34*Math.sin(u*Math.PI)+9*Math.sin(u*15),7*Math.sin(u*13)]),3800,cubic(.35,.1,.6,1));
  up.cancel();bunny.maos();layer.append(b);b.style.cssText+=`left:${x-w/2+t.S*.31}px;bottom:auto;top:${deck.y-t.S*.6-w*1.83}px`;sombra.style.opacity='';land(deck,.7);
  part(b,[{transform:'none',opacity:1},{transform:'translate(40px,-220px) rotate(14deg)',opacity:0}],1700,{easing:'ease-in'});watch({x:x+60,y:deck.y-200});await wait(900);b.remove();look0();
 },
 // Jumps high and comes down under an umbrella.
 async paraquedas(h,row,big){
  const deck=rows.at(-1)||row,tile=tileAt(deck,h.x+rand(180,460)),x=rand(tile.l+30,tile.r-30),w=t.S*1.5;bunny.maos('a1','a2');
  vira(1);await ended(act('all',['','scale(1.14,.78)'],260));me.style.scale=1;anim(me,[{scale:big},{scale:1}],{duration:520});
  await t.voa([[h.x,h.y],[h.x+40,h.y-70],[h.x+70,h.y-84]],420,'ease-out');
  const g=objeto('guarda',w,w*1.25,py,`left:${-w/2}px;bottom:${t.S*.52}px;transform-origin:50% 88%`);part(g,[{transform:'scale(.1,.5)'},{transform:'scale(1.15,.95)',offset:.7},{transform:'none'}],320);
  const a=[act('a1',['','translateX(62px) rotate(168deg)'],240,{fill:'forwards'}),act('a2',['','translateX(-62px) rotate(-168deg)'],240,{fill:'forwards'})];frente(400);sombra.style.opacity=0;
  act('p1',wave(8,u=>`rotate(${10*sin(u)}deg)`),1200,{iterations:3});act('p2',wave(8,u=>`rotate(${-10*sin(u)}deg)`),1200,{iterations:3});
  const x0=t.X,y0=t.Y;await t.voa(wave(30,u=>[x0+(x-x0)*u+26*Math.sin(u*9)*(1-u),y0+(deck.y-y0)*u,9*Math.sin(u*9+.6)*(1-u)]),3300,'linear');
  sombra.style.opacity='';land(deck,.7);await ended(part(g,[{transform:'none',opacity:1},{transform:'scale(.1,.9)',opacity:0}],260));g.remove();for(const i of a)i.cancel();bunny.maos();
 },
 // Digs a hole at home and pops out of another one, on any card.
 async toca(h,row,big){
  const hole=(x,y,w)=>{const d=el('div',null,'solto buraco');d.style.cssText=`left:${x-w/2}px;top:${y-w*.13}px;width:${w}px;height:${w*.26}px`;layer.insertBefore(d,px);part(d,[{transform:'scale(0)'},{transform:'scale(1)'}],260,{easing:'ease-out'});return d};
  const a=hole(h.x,h.y,t.S*big*.8);await wait(200);look0();await say('surpresa',420);clipAt(h.y);
  act('a1',['','rotate(130deg)'],300);act('a2',['','rotate(-130deg)'],300);await sink(1.15,300,'ease-in',t.S*big);part(a,[{transform:'none'},{transform:'scale(0)'}],220);await wait(420);
  const deck=pick(rows.length?rows:[row]),tile=pick(deck.tiles),x=rand(tile.l+34,tile.r-34);me.style.scale=1;place(x,deck.y);py.style.transform=`translateY(${deck.y+t.S*1.15}px)`;clipAt(deck.y);
  const b=hole(x,deck.y,t.S*.95);await wait(260);await sink(.36,320,cubic(.3,1.4,.5,1));await bunny.yaw(-58,260);await wait(380);await bunny.yaw(58,420);await wait(380);frente(200);await sink(1.1,170);
  await popOut(36);land(deck);part(b,[{transform:'none'},{transform:'scale(0)'}],240);await wait(300);
 },
 // One door here, another one there.
 async porta(h,row,big){
  const door=async(x,y,s)=>{const w=s*.8,H=s*1.2,d=objeto('porta',w,H,layer,`left:${x-w/2}px;top:${y-H}px;transform-origin:50% 100%`),f=objeto('folha',w*.7,H*.87,layer,`left:${x-w*.35}px;top:${y-H*.87}px;transform-origin:0 50%`);layer.insertBefore(d,px);
   f.style.opacity=0;await ended(part(d,[{transform:'scale(1,0)'},{transform:'scale(.96,1.08)',offset:.7},{transform:'none'}],340,{easing:'ease-out'}));f.style.opacity=1;return {d,f}};
  const open=f=>ended(part(f,[{transform:'none'},{transform:'scaleX(.14) skewY(-9deg)'}],340,{easing:'ease-in-out'})),shut=f=>ended(part(f,[{transform:'scaleX(.14) skewY(-9deg)'},{transform:'none'}],240,{easing:'ease-in'}));
  const gone=({d,f})=>{f.remove();return ended(part(d,[{transform:'none'},{transform:'scale(1,0)'}],220)).then(()=>d.remove())};
  const fade=(a,b)=>anim(me,[{opacity:a,scale:a?big:.8},{opacity:b,scale:b?1:big*.8}],{duration:320,fill:'forwards'});
  const s=t.S*big,one=await door(h.x+s*.62,h.y,s);await open(one.f);await t.stride(h.x+s*.62,'anda');gait();bunny.yaw(180,300);await wait(200);const f1=fade(1,0);await ended(f1);sombra.style.opacity=0;await shut(one.f);await gone(one);
  const deck=pick(rows.length?rows:[row]),tile=pick(deck.tiles),x=rand(tile.l+40,tile.r-40);place(x,deck.y);bunny.pose(0);me.style.scale=1;
  const two=await door(x,deck.y,t.S);await wait(160);await open(two.f);const f2=fade(0,1);await ended(f2);f1.cancel();f2.cancel();sombra.style.opacity='';act('a2',['','rotate(-110deg)','rotate(-80deg)','rotate(-110deg)',''],900);await wait(500);
  await t.stride(inside(tile,x+(x<(tile.l+tile.r)/2?1:-1)*t.S*1.1),'anda');gait();await shut(two.f);await gone(two);
 },
 // Draws a slide and goes down sitting.
 async escorrega(h,row,big){
  const deck=rows.at(-1)||row,tile=tileAt(deck,h.x+rand(260,480)),x=rand(tile.l+50,tile.r-30),s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(s.namespaceURI,'path'),x1=h.x+t.S*.5;
  const at=u=>{const v=1-u,q=(a,b,c,d)=>v*v*v*a+3*v*v*u*b+3*v*u*u*c+u*u*u*d;return [q(x1,x1+70,x-170,x),q(h.y,h.y+10,deck.y+4,deck.y-3)]};
  const pts=wave(36,at);s.setAttribute('class','solto');s.style.cssText='position:absolute;inset:0;width:100%;height:100%';p.setAttribute('d','M'+pts.join('L'));for(const [k,v] of Object.entries({fill:'none',stroke:'#64e4c9','stroke-width':4,'stroke-linecap':'round',pathLength:100,'stroke-dasharray':'100 100'}))p.setAttribute(k,v);s.append(p);layer.insertBefore(s,px);
  await ended(anim(p,[{strokeDashoffset:100},{strokeDashoffset:0}],{duration:520,easing:'ease-out'}));
  await leap(x1,air(h.y),16,{grow:[big,1],light:true});sombra.style.opacity=0;vira(1);
  const pose=[act('p1',['','translate(40px,-34px) rotate(-74deg)'],200,{fill:'forwards'}),act('p2',['','translate(40px,-30px) rotate(-68deg)'],200,{fill:'forwards'}),act('a1',['','rotate(-150deg)'],200,{fill:'forwards'}),act('a2',['','rotate(-165deg)'],200,{fill:'forwards'}),act('l',['','rotate(-30deg)'],300,{fill:'forwards'}),act('r',['','rotate(-34deg)'],300,{fill:'forwards'})];bunny.maos('a1');
  await t.voa(pts.map((q,i)=>{const n=pts[Math.min(35,i+1)],m=pts[Math.max(0,i-1)];return [q[0],q[1]+t.S*.07,Math.atan2(n[1]-m[1],n[0]-m[0])*57.3*.8]}),1150,cubic(.5,.05,.7,.8));
  for(const a of pose)a.cancel();bunny.maos();sombra.style.opacity='';await leap(inside(tile,x+34),deck,16,{light:true});land(deck,.8);await ended(anim(p,[{strokeDashoffset:0},{strokeDashoffset:-100}],{duration:380}));s.remove();frente();await say('brilho',500);
 },
 // Rocket: leaves by the top of the window and lands on another card.
 async foguete(h,row,big){
  const w=t.S*.62*big,f=objeto('foguete',w,w*1.75,py,`left:${-w/2}px;bottom:${t.S*big*.16}px`),c=objeto('chama',w*.5,w*.7,py,`left:${-w*.25}px;bottom:${t.S*big*.16-w*.6}px;transform-origin:50% 0`);py.prepend(f,c);frente(120);
  anim(c,[{transform:'scale(1,.7)'},{transform:'scale(.85,1.25)'},{transform:'scale(1,.7)'}],{duration:110,iterations:Infinity});gait('treme');await wait(760);gait();puff(h.x,h.y,9);sombra.style.opacity=0;
  act('a1',['','rotate(20deg)'],200);await t.voa([[h.x,h.y,0],[h.x+6,h.y-30,0],[h.x+30,-120,6]],620,cubic(.6,0,.9,.6));
  const deck=pick(rows.length?rows:[row]),tile=pick(deck.tiles),x=rand(tile.l+40,tile.r-40);me.style.scale=1;for(const o of [f,c])o.style.scale=1/big;f.style.bottom=t.S*.12+'px';c.style.bottom=t.S*.12-w*.45+'px';await wait(420);
  await t.voa(wave(20,u=>[x+30*Math.sin(u*7)*(1-u),-110+(deck.y+110)*(1-(1-u)**2.2),8*Math.sin(u*7+1)*(1-u)]),1500);
  sombra.style.opacity='';c.remove();puff(x,deck.y-2,9);land(deck,.8);await wait(260);await ended(part(f,[{transform:'none',opacity:1},{transform:'translate(-30px,14px) rotate(-70deg)',opacity:0}],420,{easing:'ease-in'}));f.remove();
 },
 async skate(h,row,big){
  const b=board();await leap(inside(tileAt(row,h.x+60),h.x+60),row,34,{grow:[big,1],light:true});await ride(row,b);
 },
 // Vanishes under a hat and comes out of another.
 async magica(h,row,big){
  const s=t.S*big,w=s*.95,c=objeto('cartola',w,w*.75,layer,`left:${h.x-w/2}px;top:${h.y-w*.72}px;transform-origin:50% 100%`);frente(120);
  anim(me,[{scale:big},{scale:`${big} ${big*.2}`}],{duration:360,fill:'forwards',easing:'ease-in'}).id='x';
  await ended(part(c,[{transform:'translateY(-90px) rotate(-16deg)',opacity:0},{transform:`translateY(${-s*.5}px) rotate(5deg)`,opacity:1,offset:.5},{transform:'none',opacity:1}],520,{easing:'ease-in'}));
  me.style.visibility='hidden';sombra.style.opacity=0;await ended(anim(c,t.poses(['','rotate(-7deg)','rotate(7deg)','']),{duration:360}));puff(h.x,h.y-s*.4,10,'#ffe58a');c.remove();for(const a of me.getAnimations())if(a.id==='x')a.cancel();me.style.scale=1;await wait(360);
  const deck=pick(rows.length?rows:[row]),tile=pick(deck.tiles),x=rand(tile.l+40,tile.r-40),W=t.S*1.15,H=W*.75,y=deck.y-H*.8,k=objeto('cartola',W,H,layer,`left:${x-W/2}px;top:${deck.y-H}px;transform-origin:50% 50%`);
  await ended(part(k,[{transform:'translateY(-30px) rotate(180deg) scale(.3)',opacity:0},{transform:'rotate(180deg) scale(1.08)',opacity:1,offset:.7},{transform:'rotate(180deg)',opacity:1}],360));
  place(x,y);clipAt(y);py.style.transform=`translateY(${y+t.S*1.1}px)`;me.style.visibility='';puff(x,y,8,'#ffe58a');await sink(.36,300,cubic(.3,1.4,.5,1));await bunny.yaw(44,220);await wait(260);await bunny.yaw(-44,360);await wait(240);await sink(1.05,150);
  await popOut(30);sombra.style.opacity='';await leap(inside(tile,x+t.S*1.25),deck,22);await ended(part(k,[{transform:'rotate(180deg)',opacity:1},{transform:'rotate(180deg) scale(.2)',opacity:0}],240));k.remove();
 },
 // Three bounces, each one lower.
 async mola(h,row,big){
  let x=h.x;for(const [i,H] of [78,50,28].entries()){x+=rand(70,110);await leap(inside(tileAt(row,x),x),row,H,{light:i>0,grow:i?undefined:[big,1]});if(i)act('all',['scale(1.16,.74)','scale(.94,1.08)',''],260)}
  await wait(260);frente();
 }
};

// --- Scenes ---
const board=()=>{const w=t.S*.95;const b=objeto('skate',w,w*.3,py,`left:${-w/2}px;bottom:${-w*.04}px`);py.prepend(b);me.style.translate=`0 ${-w*.17}px`;return b};
async function ride(row,b){
 gait('skate');const tiles=row.tiles,far=t.X-tiles[0].l>tiles.at(-1).r-t.X?tiles[0]:tiles.at(-1),d=Math.sign((far.l+far.r)/2-t.X)||1;let i=tiles.indexOf(tileAt(row,t.X));const end=clamp(i+d*pick([1,2,3]),0,tiles.length-1);
 while(i!==end){
  await t.stride(d>0?tiles[i].r-12:tiles[i].l+12,'skate',false);i+=d;
  const x0=t.X;anim(b,[{transform:'none'},{transform:`rotate(${-24*d}deg)`},{transform:`rotate(${8*d}deg)`},{transform:'none'}],{duration:420});await leap(d>0?tiles[i].l+14:tiles[i].r-14,row,26,{light:true});gait('skate');
 }
 await t.stride((tiles[i].l+tiles[i].r)/2,'skate');gait();await wait(200);
 layer.append(b);const w=t.S*.95;b.style.cssText+=`left:${t.X-w/2}px;bottom:auto;top:${t.Y-w*.26}px`;me.style.translate='';
 const tile=tiles[i],gone=part(b,[{transform:'none',opacity:1},{transform:`translateX(${d*90}px)`,opacity:1,offset:.7},{transform:`translateX(${d*120}px)`,opacity:0}],900,{easing:'ease-out'});await leap(inside(tile,t.X-d*18),row,26);await ended(gone);b.remove();frente();await say('brilho',600);
}
const scenes={
 // Walks slowly and stops anywhere.
 async anda(){const {x}=spot();await along(clamp(x,t.X-300,t.X+300));await wait(rand(200,700));look0();await say(pick(bunny.sozinho),1700)},
 // Hops like a rabbit, stops to sniff and goes on.
 async saltita(){const {x}=spot();await along(clamp(x,t.X-520,t.X+520),'saltita');await say('fareja',1000);look0();await wait(300)},
 // Sees something far away, runs to it, skids and looks.
 async corre(){
  const row=pick(rows.length?rows:grounds()),goal=[...row.tiles].sort((a,b)=>Math.abs(b.l-t.X)-Math.abs(a.l-t.X))[Math.floor(rand(0,Math.ceil(row.tiles.length/2)))];
  const x=goal.node?(goal.l+goal.r)/2:rand(goal.l+60,goal.r-60);
  vira(Math.sign(x-t.X));act('l',['','rotate(4deg) scaleY(1.1)','rotate(4deg) scaleY(1.1)',''],700);act('r',['','rotate(4deg) scaleY(1.1)','rotate(4deg) scaleY(1.1)',''],700);act('all',['','translateY(-20px)','',''],700);await wait(720);
  await go(row,x,'corre');await sees();
 },
 // Hops from card to card.
 async pula(){
  for(let n=Math.floor(rand(2,5));n--;){
   const all=grounds(),i=all.indexOf(here()),row=Math.random()<.35?all[clamp(i+pick([-1,1]),0,all.length-1)]:all[i],now=tileAt(row,t.X),k=row.tiles.indexOf(now);
   const to=row.tiles.length>1?row.tiles[row===all[i]?(k+t.dir in row.tiles?k+t.dir:k-t.dir):k]:now,x=to.node?rand(to.l+24,to.r-24):inside(to,t.X+t.dir*90);
   await leap(clamp(x,t.X-240,t.X+240),row,rand(30,48),{spin:Math.random()<.25?t.dir:0});await wait(rand(60,320));
  }
  look0();await wait(500);
 },
 // Taps the card until the logo answers.
 async cutuca(){
  const row=pick(rows);if(!row)return scenes.anda();
  const tile=tileAt(row,t.X+pick([-1,1])*rand(60,260)),x=(tile.l+tile.r)/2+22;await go(row,x,pace(x));vira(-1);pitch(16);await wait(200);
  for(let n=3;n--;){act('a1',['','translateY(6px) rotate(70deg)',''],260);act('a2',['','rotate(50deg)',''],260);act('all',['','rotate(-9deg)','rotate(-9deg)',''],260);await wait(150);nudge(logo(),['',`translateY(${n?3:-12}px) scale(${n?.96:1.1})`,n?'':'translateY(2px) scale(.98)',''],n?220:460);await wait(170)}
  look0();await say('surpresa',1100);
 },
 // Sits on the edge and swings his legs.
 async senta(){
  const row=pick(rows);if(!row)return scenes.anda();
  const tile=tileAt(row,t.X+rand(-260,260)),x=rand(tile.l+30,tile.r-30);await go(row,x,pace(x));look0();const low=await sits();
  for(let n=4;n--;){if(porta.pointer)watch(porta.pointer);await wait(1100)}
  await rises(low);
 },
 // Hides behind a card, peeks and comes out of the next one.
 async esconde(){
  const row=here();if(!row.tiles[0].node)return scenes.pula();
  look0();gait();await ended(act('all',['','scale(1.1,.84)'],160));clipAt(t.Y);await sink(1.1,260,'ease-in');await wait(500);
  const i=row.tiles.indexOf(tileAt(row,t.X)),to=row.tiles[i+1]||row.tiles[i-1]||row.tiles[i];if(Math.random()<.7){place(rand(to.l+30,to.r-30),t.Y);py.style.transform=`translateY(${t.Y+t.S*1.1}px)`}
  await sink(.36,380,cubic(.3,1.4,.5,1));await bunny.yaw(-60,300);await wait(420);await bunny.yaw(60,480);await wait(420);frente(220);await sink(1.1,200);await wait(380);await popOut();land(row);await wait(400);
 },
 // Stalks the mouse, pounces and, with luck, hangs from it for a moment.
 async mouse(){
  const p=porta.pointer;if(!p||Date.now()-p.t>9000)return scenes.corre();
  const row=grounds().find(o=>o.y>p.y+34);if(!row||row.y-p.y>260)return scenes.anda();
  await go(row,clamp(p.x+(t.X<p.x?-64:64),40,innerWidth-40),'corre');if(!porta.pointer)return;
  watch(porta.pointer);act('all',['','scale(1.08,.86)','scale(1.08,.86) rotate(-3deg)','scale(1.08,.86) rotate(3deg)','scale(1.08,.86) rotate(-3deg)','scale(1.08,.86) rotate(3deg)','scale(1.12,.8)'],900);act('tail',['','translateX(8px)','translateX(-8px)','translateX(8px)','translateX(-8px)',''],900);await wait(880);
  const q=porta.pointer;if(!q||Math.abs(q.x-t.X)>280||q.y>t.Y-16||t.Y-q.y>280){look0();return say('curioso',1800)}
  const x0=t.X,y0=t.Y,reach=t.S*.98,y=Math.min(t.Y-12,q.y+reach),ms=clamp(Math.sqrt(2*(t.Y-y+10)/1900)*1000,240,620);bunny.maos('a1','a2');bunny.yaw(Math.sign(q.x-x0)*24,ms);place(q.x,y);
  const up=[act('a1',['rotate(20deg)','translateX(46px) rotate(164deg)'],ms,{fill:'forwards'}),act('a2',['rotate(-20deg)','translateX(-46px) rotate(-164deg)'],ms,{fill:'forwards'})];
  act('all',['scale(.9,1.14)','scale(.96,1.06)'],ms);act('p1',['rotate(26deg)','rotate(-6deg)'],ms);act('p2',['rotate(-26deg)','rotate(6deg)'],ms);sombra.style.opacity=0;
  anim(px,[{transform:`translateX(${x0}px)`},{transform:`translateX(${q.x}px)`}],{duration:ms});await ended(anim(py,[{transform:`translateY(${y0}px)`,easing:rise},{transform:`translateY(${y}px)`}],{duration:ms}));
  const caught=porta.pointer&&Math.hypot(porta.pointer.x-t.X,porta.pointer.y+reach-t.Y)<36;if(caught)await hang(reach);
  for(const a of up)a.cancel();bunny.maos();const floor=grounds().find(o=>o.y>t.Y-4)||grounds().at(-1);sombra.style.opacity='';
  await leap(inside(tileAt(floor,t.X),t.X),floor,2,{light:true});land(floor,1);look0();await say(caught?'festa':pick(['nao','curioso']),1400);
 },
 // Ties a rope to the card, goes down to the headlines and reads.
 async le(){
  const list=[...$('#stories').querySelectorAll('article')],deck=rows.at(-1);if(!list.length||!deck)return scenes.senta();
  const free=list.filter(a=>!a.querySelector('.save.on')),goal=pick((free.length?free:list).slice(0,6)),r=goal.getBoundingClientRect(),x=inside(tileAt(deck,r.right-22),r.right-22);
  await go(deck,x,pace(x));const top=deck.y;vira(-1);pitch(18);act('all',['','scale(1.06,.88)','scale(1.06,.88)',''],700);act('a1',['','rotate(50deg)','rotate(16deg)','rotate(50deg)',''],700);act('a2',['','rotate(20deg)','rotate(54deg)','rotate(20deg)',''],700);await wait(520);
  await rope(x,top,r.top+t.S+3);look0();await slide(r.top+t.S+3,x,top);if(Math.abs(t.X-(r.right-22))>6)await leap(r.right-22,air(t.Y),10);ropeUp();
  let a=goal;
  for(let n=pick([1,2]);n--&&a?.isConnected;){
   await read(a);
   const b=a.getBoundingClientRect(),below=n&&[...$('#stories').querySelectorAll('article')].find(o=>{const c=o.getBoundingClientRect();return Math.abs(c.right-b.right)<4&&c.top>b.top+20&&c.top<b.top+120});
   if(!below)break;await leap(t.X,air(below.getBoundingClientRect().top+t.S+3),14);a=below;
  }
  survey();const up=rows.at(-1);if(!up)throw halt;look0();pitch(-16);await wait(350);const at=inside(tileAt(up,t.X),t.X);
  await rope(at,up.y,t.Y);if(Math.abs(at-t.X)>4)await leap(at,air(t.Y),8);pitch(0);await climb(up.y);ropeUp();land(up,.7);await wait(500);
 },
 async para(){look0();await say(pick(bunny.sozinho),2300)},
 // Full turns with open arms, on tiptoe.
 async pirueta(){
  look0();await ended(act('all',['','scale(1.1,.84)'],220));const a=[act('a1',['','rotate(66deg)'],200,{fill:'forwards'}),act('a2',['','rotate(-66deg)'],200,{fill:'forwards'})];
  act('all',['scale(1.1,.84)','translateY(-30px) scale(.96,1.05)','translateY(-30px) scale(.96,1.05)','scale(1.07,.9)',''],1500);await bunny.yaw(720,1400);for(const i of a)i.cancel();act('a1',['rotate(66deg)','rotate(120deg)','rotate(120deg)',''],900);act('a2',['rotate(-66deg)','rotate(-120deg)','rotate(-120deg)',''],900);await say('brilho',1000);
 },
 async cenoura(){
  look0();bunny.maos('a2');const c=t.segura('a2','cenoura',0,0,88,205,'translate(0 96) rotate(88) translate(-44 -40)').firstChild,up=act('a2',['','translateX(6px) rotate(106deg)'],320,{fill:'forwards'});c.style.transformOrigin='44px 40px';await wait(420);
  for(let n=3;n--;){act('top',['','rotate(5deg) translateY(8px)',''],300);await wait(170);puff(t.X+t.S*.06,t.Y-t.S*.36,3,'#ff8a3d');const z=[.3,.52,.76,1];part(c,[{transform:`scale(${z[n+1]})`},{transform:`scale(${z[n]})`}],120);act('x',['','scale(1.3,.7)','scale(.8,1.2)','scale(1.3,.7)','scale(.8,1.2)',''],760);act('l',['','rotate(-5deg)','','rotate(-5deg)',''],760);await wait(820)}
  up.cancel();t.solta();await say('brilho',900);
 },
 // A butterfly: he follows it, jumps and it rests on his ear.
 async borboleta(){
  const row=here(),b=el('div',null,'solto voa'),w=t.S*.4;layer.append(b);for(const s of [1,-1]){const a=objeto('asa',w*.8,w,b,`left:${s>0?0:-w*.8}px;top:${-w/2}px;transform-origin:${s>0?0:100}% 50%`);anim(a,[{transform:`scaleX(${s>0?1:-1})`},{transform:`scaleX(${s>0?.2:-.2})`},{transform:`scaleX(${s>0?1:-1})`}],{duration:190,iterations:Infinity})}
  const fly=(from,to,ms)=>{b.style.transform=`translate(${to[0]}px,${to[1]}px)`;return anim(b,wave(16,u=>({transform:`translate(${from[0]+(to[0]-from[0])*u+12*Math.sin(u*11)}px,${from[1]+(to[1]-from[1])*u+14*Math.sin(u*9)-20*Math.sin(u*Math.PI)}px)`})),{duration:ms})};
  const d=t.X<innerWidth/2?1:-1,y=t.Y-t.S*1.5;let at=[t.X-d*200,y-70],to=[t.X+d*40,y];fly(at,to,1500);watch({x:at[0],y:at[1]});await wait(700);watch({x:to[0],y:to[1]});await wait(800);await say('surpresa',300);
  for(let n=2;n--;){const tile=tileAt(row,t.X+d*rand(120,260)),x=inside(tile,t.X+d*rand(120,260));at=to;to=[x+d*26,y-rand(0,20)];fly(at,to,1500);await wait(200);await along(x,'corre');pitch(-14);const up=act('a1',['','rotate(150deg)',''],520);await leap(t.X,row,30,{light:true})}
  look0();at=to;to=[t.X-t.S*.16,t.Y-t.S*.98];await ended(fly(at,to,1200));act('l',['','rotate(-8deg)',''],300);await say('fareja',1500);at=to;fly(at,[t.X+d*260,y-160],1500);watch({x:t.X+d*200,y:y-100});part(b,[{opacity:1},{opacity:1,offset:.7},{opacity:0}],1500);await wait(1300);b.remove();look0();
 },
 async skate(){const row=rows.find(r=>r===here())||rows[0];if(!row||row.tiles.length<2)return scenes.saltita();if(here()!==row)await go(row,t.X);await ride(row,board())},
 // Soap bubbles: blows some and pops one.
 async bolhas(){
  vira(1);bunny.maos('a1');const up=act('a1',['','rotate(-118deg)'],300,{fill:'forwards'});await wait(360);
  for(let n=7;n--;){const b=el('div',null,'solto bolha'),s=rand(.14,.34)*t.S;b.style.cssText=`width:${s}px;height:${s}px;left:${t.X+t.S*.34}px;top:${t.Y-t.S*.42}px`;layer.append(b);const x=rand(20,130),y=-rand(60,170);
   part(b,[{transform:'scale(.1)',opacity:.9},{transform:`translate(${x*.4}px,-8px) scale(1)`,opacity:.9,offset:.2},{transform:`translate(${x}px,${y}px) scale(1.06)`,opacity:.8,offset:.92},{transform:`translate(${x}px,${y}px) scale(1.5)`,opacity:0}],rand(2400,3600),{easing:'ease-out'}).finished.then(()=>b.remove(),()=>b.remove());act('x',['','scale(.7)',''],240);await wait(230)}
  up.cancel();bunny.maos();await wait(300);await leap(inside(tileAt(here(),t.X+30),t.X+30),here(),40);puff(t.X+8,t.Y-t.S*1.3,5,'#bfe9ff');look0();await wait(1300);
 },
 // Sits, nods off and wakes up with a start.
 async soneca(){
  const row=rows.includes(here())?here():rows[0];if(!row)return scenes.para();look0();const low=await sits();gait();await say('boceja',1800);me.classList.add('dorme');
  const n=act('top',['rotate(0)','rotate(7deg) translateY(8px)','rotate(0)'],2400,{iterations:3});for(let i=0;i<4;i++){const z=el('div','z','solto ze');z.style.cssText=`left:${t.X+t.S*.3}px;top:${t.Y-t.S*.8}px`;layer.append(z);part(z,[{transform:'scale(.5)',opacity:0},{transform:'translate(8px,-14px) scale(.9)',opacity:.9,offset:.3},{transform:'translate(22px,-44px) scale(1.3)',opacity:0}],2100).finished.then(()=>z.remove(),()=>z.remove());await wait(1150)}
  n.cancel();me.classList.remove('dorme');act('all',['','translateY(-26px)',''],260);await say('acorda',800);await rises(low);
 },
 // Skipping rope.
 // The ends of the rope stay in his hands: same jump, same squash, and it goes behind him on the way up.
 async pulaCorda(){
  await look0();const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(s.namespaceURI,'path'),S=t.S,hx=29.3,hy=.1525,n=8,ms=520;s.setAttribute('viewBox','-100 0 200 100');s.setAttribute('class','solto');s.style.cssText=`position:absolute;left:${-S}px;top:${-S*hy}px;width:${2*S}px;height:${S}px;overflow:visible;transform-origin:50% 0`;
  p.setAttribute('d',`M${-hx} 0C-64 48-46 100 0 100S64 48 ${hx} 0`);for(const [k,v] of Object.entries({fill:'none',stroke:'#e9dcc0','stroke-width':2.6,'stroke-linecap':'round','vector-effect':'non-scaling-stroke'}))p.setAttribute(k,v);s.append(p);
  const up=[act('a1',['','rotate(30deg)'],200,{fill:'forwards'}),act('a2',['','rotate(-30deg)'],200,{fill:'forwards'})],body=u=>{const h=Math.max(0,cos(u));return {y:-70*h,x:1+.05*(1-h),k:1-.07*(1-h)}};bunny.maos('a1','a2');await wait(220);py.append(s);
  anim(s,wave(32,u=>{const b=body(u),c=cos(u);return {transform:`translateY(${((b.y/640-hy*(b.k-1))*S).toFixed(2)}px) scale(${b.x.toFixed(3)},${(c>0?c*.29:c*.96).toFixed(3)})`,zIndex:u<.5?-1:1,easing:'linear'}}),{duration:ms,iterations:n});
  act('p1',['','rotate(16deg)',''],ms,{iterations:n,delay:-ms/2});act('p2',['','rotate(-16deg)',''],ms,{iterations:n,delay:-ms/2});act('l',['rotate(-10deg)','rotate(6deg)','rotate(-10deg)'],ms,{iterations:n});act('r',['rotate(10deg)','rotate(-6deg)','rotate(10deg)'],ms,{iterations:n});
  await ended(anim(bunny.partes('all')[0],wave(32,u=>{const b=body(u);return {transform:`translateY(${b.y.toFixed(1)}px) scale(${b.x.toFixed(3)},${b.k.toFixed(3)})`,easing:'linear'}}),{duration:ms,iterations:n}));for(const i of up)i.cancel();bunny.maos();s.remove();await say('brilho',900);
 }
};
async function sits(){const low=act('all',['','translateY(52px)'],320,{fill:'forwards'});await ended(low);sombra.style.opacity=0;gait('senta');return low}
async function rises(low){sombra.style.opacity='';gait();low.cancel();act('all',['translateY(52px)','translateY(-30px)',''],380);await wait(400);look0()}
// Looks at what is in front of him: the clock, if it is right above, or the logo below.
async function sees(){
 const c=$('time').getBoundingClientRect();
 if(here()===rows[0]&&c.width&&Math.abs(t.X-c.x-c.width/2)<c.width){frente();pitch(-14);await say('horas',1900);look0();return}
 frente();pitch(20);act('top',['','translateY(12px)','translateY(12px)','translateY(12px)',''],1500);await wait(420);nudge(logo(),['','rotate(-9deg)','rotate(8deg)','rotate(-5deg)','']);await wait(1000);look0();
}
async function hang(reach){
 const until=performance.now()+rand(900,1500);let tilt=0,was=t.X;bunny('brilho',true);
 while(performance.now()<until&&porta.pointer){
  await new Promise(requestAnimationFrame);if(t.parado)throw halt;
  place(t.X+(porta.pointer.x-t.X)*.38,t.Y+(porta.pointer.y+reach-t.Y)*.38);tilt+=(clamp((was-t.X)*3,-28,28)-tilt)*.18;was=t.X;me.style.rotate=tilt+'deg';
 }
 me.style.rotate='';
}
async function rope(x,top,bottom){
 corda.style.cssText=`left:${x}px;top:${top}px;height:${Math.max(0,bottom-top)}px`;
 await ended(anim(corda,[{transform:'scaleY(0)',easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'scaleY(1)',offset:.62},{transform:'scaleY(.95)'},{transform:'scaleY(1)'}],{duration:560}));
}
const ropeUp=()=>{const a=anim(corda,[{transform:'none'},{transform:'scaleY(0)'}],{duration:280,easing:'ease-in'});corda.style.transform='scaleY(0)';return ended(a)};
// Rope and bunny swing from the same knot.
function swing(x,top,ms,size){
 px.style.transformOrigin=`${x}px ${top}px`;const frames=[0,size,-size*.8,size*.6,-size*.35,size*.15,0].map(r=>({rotate:r+'deg',easing:'ease-in-out'}));for(const n of [px,corda])anim(n,frames,{duration:ms});
}
async function slide(y,x,top){
 bunny.maos('a1','a2');gait('corda');sombra.style.opacity=0;const y0=t.Y,step=y-y0,ms=clamp(step*9,1100,3200);place(x,y);swing(x,top,ms,3.2);bunny.yaw(-30,400).then(()=>!t.parado&&bunny.yaw(26,900)).then(()=>!t.parado&&bunny.yaw(0,500));
 await ended(anim(py,[0,.06,.34,.4,.7,.75,1].map((f,i)=>({transform:`translateY(${y0+step*f}px)`,offset:[0,.12,.36,.47,.7,.8,1][i],easing:'ease-in-out'})),{duration:ms}));
 gait();bunny.maos();sombra.style.opacity='';act('all',['scale(1.08,.88)','scale(.98,1.03)',''],260);await wait(260);
}
async function climb(y){
 const y0=t.Y,n=6;bunny.maos('a1','a2');gait('corda');sombra.style.opacity=0;swing(t.X,y,n*300,1.6);place(t.X,y);
 await ended(anim(py,wave(n,u=>({transform:`translateY(${y0+(y-y0)*u}px)`,easing:cubic(.5,0,.2,1)})),{duration:n*300}));gait();bunny.maos();sombra.style.opacity='';
}
async function read(article){
 reading=article;article.classList.add('lendo');bunny.yaw(-38,300);t.dir=-1;pitch(4);me.classList.add('le');
 try{
  await wait(450);
  for(let n=pick([2,3]);n--;){act('eyes',['translateX(-9px)','translateX(9px)','translate(-9px,5px)','translate(9px,5px)'],2500);act('top',['rotate(-3deg)','rotate(2deg) translateY(3px)','rotate(-3deg) translateY(5px)','rotate(1deg) translateY(5px)'],2500);await wait(2500);if(!article.isConnected)throw halt}
  await say(pick(['sim','surpresa','curioso','sim']),900);
 }finally{article.classList.remove('lendo');reading=null;me.classList.remove('le')}
 look0();await wait(350);
}

bunny.palco={t,layer,corda,go,along,leap,land,look0,watch,puff,nudge,tileAt,inside,air,pitch,pace,sits,rises,popOut,clipAt,rope,ropeUp,here,grounds,linhas:()=>rows,linha:()=>line,mouse:()=>porta.pointer,entra:(more,file)=>entra(more,file),traz:file=>traz(file),guardado:name=>guardadas[name],tipo:tile=>tile.node?tipoDoSite.repertorio(by(tile.node.dataset.id),state.items):'',tira:(...o)=>tira(...o)};

// --- Leaving and coming home ---
const able=()=>!document.hidden&&options().anim&&options().passeio!=='0'&&!calmly.matches&&$('#rest').hidden&&!drag&&!document.querySelector('dialog[open],#previsao:popover-open')&&innerWidth>=640&&!body.classList.contains('quiet')&&!grid.classList.contains('dense')&&grounds().length;
// Dialogs, drags and the forecast keep him from leaving home, but do not call him back.
const pode=()=>!document.hidden&&options().anim&&options().passeio!=='0'&&!calmly.matches&&$('#rest').hidden&&innerWidth>=640&&!body.classList.contains('quiet')&&!grid.classList.contains('dense')&&grounds().length;
const home=()=>{const r=casa.getBoundingClientRect();return {x:r.left+r.width/2,y:r.bottom,h:r.height}};
function indoors(){if(reading)reading.classList.remove('lendo');t.zera();corda.style.cssText='height:0';casa.append(me);layer.remove();vez++;porta.convite=null;out=bunny.fora=bunny.passeando=false}
// The page changed while he was out. If the ground under him is the same he does not even notice.
function confere(){
 if(!out)return;if(!options().anim||options().passeio==='0')return stop();
 const old=grounds(),was=old.length?here():null,tile=was&&tileAt(was,t.X),oldRows=rows,oldLine=line;survey();
 const like=(a,b)=>a&&b&&Math.abs(a.y-b.y)<3,now=was&&grounds().find(o=>like(o,was)),spot=now?.tiles.find(o=>Math.abs(o.l-tile.l)<3&&Math.abs(o.r-tile.r)<3);
 if(!spot){
  // Frozen where he is seen until the scene lets go, which can take a frame or two.
  flagra=retrata();const {r,from}=flagra;t.para();place(r.x+r.width/2,r.bottom);for(const k in from)me.style[k]=from[k];return
 }
 // Scenes keep the platforms they started with, so those objects receive the new cards.
 for(const [i,r] of rows.entries()){const o=oldRows.find(o=>like(o,r));if(o){for(const [j,n] of r.tiles.entries()){const same=o.tiles.find(x=>Math.abs(x.l-n.l)<3&&Math.abs(x.r-n.r)<3);if(same)r.tiles[j]=Object.assign(same,n)}o.tiles.splice(0,o.tiles.length,...r.tiles);rows[i]=o}}
 if(like(line,oldLine))line=Object.assign(oldLine,{y:line.y});
}
// What the eye sees right now. Cancelling a movement would show its end for one frame.
let flagra=null;
function retrata(){
 const r=me.getBoundingClientRect(),css=getComputedStyle(me),parts=['all','top','l','r','a1','a2','p1','p2','tail'].map(k=>bunny.partes(k)[0]);
 return {r,from:{scale:css.scale,rotate:css.rotate,translate:css.translate},turn:bunny.angulo(),parts,held:parts.map(n=>getComputedStyle(n).transform),
  props:[...layer.querySelectorAll('.obj,.solto')].filter(n=>!n.parentElement.closest('.solto')).map(n=>{const q=n.getBoundingClientRect(),c=n.cloneNode(true);c.style.cssText+=`;left:${q.x}px;top:${q.y}px;right:auto;bottom:auto;margin:0;transform:none;translate:none;rotate:none;scale:none;width:${q.width}px;height:${q.height}px`;return c})}
}
// Lost his footing: lets go of everything, softly, and lands on the nearest platform.
async function recupera(){
 const {r,from,turn,parts,held,props}=flagra||retrata();flagra=null;
 if(reading){reading.classList.remove('lendo');reading=null}
 t.zera();corda.style.cssText='height:0';t.ritmo=1;t.S=medida;layer.style.setProperty('--alto',medida+'px');t.novo();survey();
 for(const c of props){layer.append(c);c.animate([{opacity:1},{opacity:0,transform:'translateY(12px)'}],{duration:260,fill:'forwards'}).finished.then(()=>c.remove(),()=>c.remove())}
 bunny.pose(Math.abs(turn)>90?0:turn);place(clamp(r.x+r.width/2,8,innerWidth-8),r.bottom);
 anim(me,[from,{scale:'1',rotate:from.rotate==='none'?'0deg':Math.abs(parseFloat(from.rotate))>180?'360deg':'0deg',translate:'0 0'}],{duration:320,easing:'ease-out'});
 parts.forEach((n,i)=>held[i]!=='none'&&anim(n,[{transform:held[i]},{transform:'none'}],{duration:240,easing:'ease-out'}));
 const all=grounds();if(!all.length)throw halt;const g=all.reduce((a,b)=>Math.abs(b.y-t.Y)<Math.abs(a.y-t.Y)?b:a),x=inside(tileAt(g,t.X),t.X);
 if(t.Y-g.y>90){await rope(x,g.y,t.Y);if(Math.abs(x-t.X)>4)await leap(x,air(t.Y),8);await climb(g.y);ropeUp();land(g,.7)}
 else if(Math.abs(t.Y-g.y)>2||Math.abs(x-t.X)>2)await leap(x,g,clamp(Math.abs(x-t.X)*.12,10,40));
 look0();await wait(200);
}
// Runs one part of the stroll. Whatever happens on the page, he recovers and goes on.
async function segue(eu,part){
 for(let todo=part;;todo=recupera){
  try{await todo();if(todo===part)return true;return false}
  catch(e){if(eu!==vez||document.hidden)throw halt;if(e!==halt&&e?.name!=='AbortError'){console.error(e);if(++firme>4)throw halt}else if(todo===recupera&&!grounds().length)throw halt}
 }
}
// Every scene is a card of one shuffled deck, kept between tabs: nothing is repeated until all the
// others had their turn, and two in a row never come from the same group.
const sempre=()=>true,cartas={le:['noticias',()=>rows.length&&!!line],mouse:['mouse',()=>!!porta.pointer],skate:['brinquedo',()=>rows.some(r=>r.tiles.length>1)],saltita:['anda',sempre],corre:['anda',sempre],pula:['anda',sempre],cutuca:['logo',()=>rows.length>0],senta:['pausa',()=>rows.length>0],esconde:['logo',()=>rows.length>0],pirueta:['danca',sempre],cenoura:['pausa',sempre],borboleta:['janela',sempre],bolhas:['brinquedo',sempre],soneca:['pausa',()=>rows.length>0],pulaCorda:['brinquedo',sempre]};
// Scenes of the other files: the deck knows all of them, and each package is read the first time one of its scenes is drawn.
const guardadas={};
const entra=(more,file)=>{for(const [name,[group,ok,run]] of Object.entries(more)){cartas[name]=[group,ok];scenes[name]=run||(async()=>{await traz(file);return guardadas[name]()})}};
const traz=async file=>{const s=t.sinal;await need(file);if(s.aborted)throw halt};
bunny.guarda=more=>Object.assign(guardadas,more);
const read0=key=>(localStorage.getItem(key)||'').split(' ').filter(Boolean);
let grupo='',tematica=false;
function tira(key,names,ok=sempre){
 let deck=read0(key).filter(n=>names.includes(n)),i=deck.findIndex(ok);
 if(i<0){
  // The scenes of the end of the last round go to the end of the new one.
  const late=read0(key+'-fim');deck.push(...names.filter(n=>!deck.includes(n)).map(n=>[late.includes(n)?1+Math.random():Math.random(),n]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]));i=Math.max(0,deck.findIndex(ok));
 }
 const [name]=deck.splice(i,1);
 try{localStorage.setItem(key,deck.join(' '));localStorage.setItem(key+'-fim',[...read0(key+'-fim'),name].slice(-Math.floor(names.length/3)).join(' '))}catch{}
 return name;
}
function sorteia(){
 const can=n=>cartas[n][1]()&&!(tematica&&cartas[n][0]==='tema'),names=Object.keys(cartas).filter(can);let name=tira('cenas',Object.keys(cartas),n=>can(n)&&cartas[n][0]!==grupo);
 if(!can(name))name=pick(names);grupo=cartas[name][0];if(grupo==='tema')tematica=true;return name;
}
function plan(){
 const list=Array(options().passeio==='2'?7:4).fill('?');list.splice(1,0,'anda');return list;
}
async function outing({cenas,entrada,motivo,x,y,tema}={}){
 let done=false;if(out)return;survey();if(!able())return false;
 const eu=++vez;firme=0;tematica=!!tema;porta.convite=null;porta.para();t.novo();out=bunny.fora=bunny.passeando=true;bunny('');bunny.zera();
 const first=rows[0]||line,h=home(),called=!!(cenas||entrada||motivo||tema);t.S=medida=Math.round(clamp(rows[0]?16+rows[0].h*.215:48,38,64));
 try{
  document.body.append(layer);py.append(me);layer.style.setProperty('--alto',t.S+'px');corda.style.cssText='height:0';place(h.x,h.y);const big=h.h/t.S;me.style.scale=big;
  let how=entradas[entrada]?entrada:'';if(!how)how=motivo==='pressa'?pick(['pulo','cambalhota','mola']):tema?'pulo':rows.length?tira('entradas',Object.keys(entradas)):'pulo';
  await segue(eu,async()=>{await entradas[how](h,first,big);await wait(250)});survey();
  let list=cenas||(motivo?[]:plan());
  const vai=async(x,y,tema)=>{if(tema&&await bunny.palco.visita?.(tema))return;const row=grounds().reduce((a,b)=>Math.abs(b.y-y)<Math.abs(a.y-y)?b:a);await go(row,x,pace(x));await sees()};
  if(x!==undefined){await segue(eu,()=>vai(x,y,tema));list=['?']}
  else if(motivo&&!cenas)list=plan().slice(0,3);
  list=entrada&&!cenas?[]:[...list];
  while(list.length||porta.convite){
   survey();if(!pode()||!called&&!porta.convite&&bunny.sossego())break;
   // A click on the clock or on an empty spot changes his way, without starting over.
   if(porta.convite){const c=porta.convite;porta.convite=null;await segue(eu,()=>vai(c.x,c.y,c.tema));if(!list.length)list.push('?');continue}
   // At most one themed scene of his own in each stroll, and it takes the place of a random stop.
   if(!tematica&&list[0]==='?'){let foi=false;await segue(eu,async()=>{if(foi=await vizinho()){gait();await wait(rand(300,1200))}});if(foi||tematica){list.shift();continue}}
   const name=list.shift();if(cartas[name]&&!cartas[name][1]())continue;
   await segue(eu,async()=>{await scenes[name==='?'?sorteia():name]();gait();await wait(rand(300,1200))});
  }
  for(let n=4;n--;)if(await segue(eu,async()=>{survey();const back=home();await go(rows[0]||line,back.x+30,pace(back.x+30));await t.salto(back.x,back.y,22,{grow:[1,back.h/t.S]});t.amassa(.6);frente(200);await wait(260)}))break;
  indoors();done=true;
 }catch(e){if(e!==halt&&e?.name!=='AbortError')console.error(e);if(out&&eu===vez){indoors();done=true;me.animate([{opacity:0},{opacity:1}],{duration:200})}}
 if(done)porta.descansa(options().passeio==='2'?rand(6000,14000):rand(40000,80000));
}
// Between two scenes, with both feet on the ground: is there a TikTok or a news site right beside him?
// He has to be near it, stay near for a moment, and the closest one wins. The mouse has no part in this.
async function vizinho(){
 const calmo=()=>pode()&&!drag&&!porta.convite&&!document.querySelector('dialog[open],#previsao:popover-open'),{historia}=bunny.palco;if(!historia||!calmo())return;
 const longe=o=>Math.max(o.l-t.X,t.X-o.r,0)/t.S,row=rows.find(r=>Math.abs(r.y-t.Y)<4);if(!row)return;
 const perto=row.tiles.filter(o=>bunny.palco.tem(o)&&longe(o)<=.6).sort((a,b)=>longe(a)-longe(b)||Math.abs((a.l+a.r)/2-t.X)-Math.abs((b.l+b.r)/2-t.X))[0];if(!perto)return;
 await wait(180);if(!calmo()||longe(perto)>.95||!perto.node.isConnected)return;
 tematica=true;await historia(perto,false);return true
}
const stop=()=>{if(out)indoors()};
// Cards may still be gliding to their places, so the check waits for them.
const layout=()=>{if(!options().anim||options().passeio==='0')stop();else{clearTimeout(check);check=setTimeout(confere,120)}};
bunny.rua={outing,stop,layout,cena:name=>outing(entradas[name]?{entrada:name}:{entrada:'pulo',cenas:[name]})};


})();
