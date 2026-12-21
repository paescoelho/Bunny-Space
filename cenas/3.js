'use strict';
// Scenes of the stroll, package 3 of 5. Read the first time one of them is drawn.
{
const {t,look0,pitch,nudge,grounds,go,inside,tileAt,land,corda,leap,ropeUp,linha,here,layer,watch}=bunny.palco,{wait,ended,part,say,wave,act,sin,anim,pick,vira,rand,clamp,sombra,me,gait,frente,px,place,objeto}=bunny.palco.t,{ate,box,leva,fica,FRENTE,surge,pulso,dom,some,copia,gota,poe,faisca,peca,CIMA,anel,zonzo,L,depois,junto,fora,trilha,cabeca}=bunny.palco.kit;
bunny.guarda({
// Takes a picture of the logo and shows it.
foto:async()=>{
 const {i}=await ate(),r=box(i),s=t.S;look0();pitch(16);const cam=leva('camera',s*.5,s*.36,0,s*.3),p=fica(FRENTE);await surge(cam);for(let n=2;n--;){pulso(cam,220);await wait(420)}nudge(i,['','rotate(-8deg) scale(1.08)','rotate(-8deg) scale(1.08)',''],900);await wait(320);
 const f=dom('flash',`left:${r.x-20}px;top:${r.y-20}px;width:${r.width+40}px;height:${r.height+40}px`);await ended(part(f,[{opacity:0},{opacity:1,offset:.15},{opacity:0}],420));f.remove();p();await some(cam);pitch(0);
 const w=s*.9,card=dom('retrato',`left:${t.X+s*.5}px;top:${t.Y-s*1.15}px;width:${w}px;height:${w*1.16}px`);card.append(copia(i,w*.66));await ended(part(card,[{transform:`translate(${-s*.5}px,${s}px) scale(.1) rotate(-30deg)`},{transform:'scale(1.08) rotate(10deg)',offset:.7},{transform:'rotate(6deg)'}],520,{easing:'ease-out'}));const up=fica({a2:'translateX(30px) rotate(-104deg)'});await say('brilho',1700);up();await some(card)},
// Looks at the logo through a magnifying glass.
lupa:async()=>{
 const {i}=await ate(),r=box(i),D=Math.max(34,r.width*.62),Z=1.7,lens=dom('lente',`left:${r.x+r.width/2-D/2}px;top:${r.y+r.height/2-D/2}px;width:${D}px;height:${D}px`),pic=copia(i,r.width);pic.style.cssText+='position:absolute;left:0;top:0;transform-origin:0 0';lens.append(pic);
 look0();pitch(20);const p=fica({a1:'rotate(40deg)',a2:'rotate(-40deg)'}),R=r.width*.26,pts=wave(40,u=>[R*Math.sin(u*12.6)*(1-u*.2),R*.7*Math.sin(u*8.2)]),at=([x,y])=>`translate(${(D/2-Z*(r.width/2+x)).toFixed(1)}px,${(D/2-Z*(r.width/2+y)).toFixed(1)}px) scale(${Z})`;
 pic.style.transform=at(pts[0]);await surge(lens,320);act('eyes',wave(12,u=>`translateX(${(7*sin(2*u)).toFixed(1)}px)`),3200);anim(pic,pts.map(q=>({transform:at(q)})),{duration:3200,fill:'forwards'});await ended(anim(lens,pts.map(q=>({transform:`translate(${q[0]}px,${q[1]}px)`})),{duration:3200,fill:'forwards'}));p();pitch(0);await some(lens);await say(pick(['sim','surpresa','curioso']),1100)},
// Waters the logo and a flower grows.
regador:async()=>{
 const {tile}=await ate(),s=t.S,d=1,fx=Math.min(t.X+s*.95,tile.r-4);vira(d);const c=leva('regador',s*.56,s*.46,s*.5,s*.28,'transform-origin:30% 60%'),p=fica({a1:'rotate(-70deg)',a2:'rotate(-70deg)'});await surge(c);await ended(part(c,[{transform:'none'},{transform:'rotate(26deg)'}],320));
 for(let n=16;n--;){gota(fx+rand(-7,7),t.Y-s*.42,s*.4);await wait(80)}const f=poe('flor',s*.5,s*.78,fx,t.Y+2);ended(part(f,[{transform:'scale(0)'},{transform:'scale(.5,1.12)',offset:.55},{transform:'scale(1.08,.95)',offset:.8},{transform:'none'}],1100,{easing:'ease-out'})).catch(()=>{});for(let n=8;n--;){gota(fx+rand(-7,7),t.Y-s*.42,s*.4);await wait(80)}
 await ended(part(c,[{transform:'rotate(26deg)'},{transform:'none'}],240));p();await some(c);await wait(200);act('all',['',`rotate(${9*d}deg)`,`rotate(${9*d}deg)`,''],1300);await say('fareja',1200);anim(f,wave(8,u=>({transform:`rotate(${9*sin(u)}deg)`})),{duration:900});look0();await say('brilho',900);faisca(fx,t.Y-s*.6,4);await some(f,400)},
// Magnetic feet: walks upside down under a card.
teto:async()=>{
 const {row,tile,x}=await ate(o=>o.row!==grounds().at(-1)),floor=grounds()[grounds().indexOf(row)+1],r=box(peca(tile)),y=r.bottom;await go(floor,x);const at=clamp(t.X,r.left+14,r.right-14);pitch(-14);await wait(400);pitch(0);
 sombra.style.opacity=0;anim(me,[{rotate:'0deg',scale:'1 1'},{rotate:'180deg',scale:'-1 1'}],{duration:460,fill:'forwards'});await t.salto(at,y,10,{light:true,keep:true});me.style.rotate='180deg';me.style.scale='-1 1';nudge(peca(tile),['','translateY(-4px)',''],260);
 for(const to of [r.left+16,r.right-16,(r.left+r.right)/2]){await t.stride(to,'anda');gait();await wait(160)}frente();await say('brilho',700);
 anim(me,[{rotate:'180deg',scale:'-1 1'},{rotate:'0deg',scale:'1 1'}],{duration:260,fill:'forwards'});me.style.rotate=me.style.scale='';await t.salto(inside(tileAt(floor,t.X),t.X),floor.y,2,{light:true});for(const a of me.getAnimations())if(!(a instanceof CSSTransition)&&a.effect.getTiming().duration<500)a.cancel();sombra.style.opacity='';land(floor);await wait(300)},
// Swings on a vine from one card to another.
cipo:async()=>{
 const {row,tile}=await ate(o=>o.row.tiles.length>3),i=row.tiles.indexOf(tile),d=i<row.tiles.length/2?1:-1,to=row.tiles[i+d*2],x0=t.X,x1=(to.l+to.r)/2,s=t.S,w=Math.abs(x1-x0)/2,len=Math.max(w*1.25,110),th=Math.asin(w/len),ax=(x0+x1)/2,ay=t.Y-s*.95-len*Math.cos(th);
 look0();pitch(-14);corda.style.cssText=`left:${ax}px;top:${ay}px;height:${len}px;transform:rotate(${th*57.3*d}deg)`;await ended(anim(corda,[{height:'0px'},{height:len+'px'}],{duration:420,easing:'ease-out'}));vira(d);const up=fica(CIMA);bunny.maos('a1','a2');await wait(260);sombra.style.opacity=0;pitch(0);
 const f=wave(40,u=>{const a=th*Math.cos(u*Math.PI*3);return a}),ms=2300;corda.style.transform=`rotate(${-th*57.3*d}deg)`;anim(corda,f.map(a=>({transform:`rotate(${a*57.3*d}deg)`})),{duration:ms});act('p1',wave(12,u=>`rotate(${(30*d*sin(1.5*u)).toFixed(1)}deg)`),ms);act('p2',wave(12,u=>`rotate(${(24*d*sin(1.5*u-.04)).toFixed(1)}deg)`),ms);act('l',wave(12,u=>`rotate(${(-26*d*sin(1.5*u)).toFixed(1)}deg)`),ms);act('r',wave(12,u=>`rotate(${(-26*d*sin(1.5*u)).toFixed(1)}deg)`),ms);
 await t.voa(f.map(a=>[ax-d*len*Math.sin(a),ay+len*Math.cos(a)+s*.95,a*40*d]),ms);up();bunny.maos();sombra.style.opacity='';await leap(inside(to,t.X),row,12,{light:true});nudge(peca(to),['','translateY(5px)',''],300);await ropeUp();look0();await say('festa',1100)},
// ---------- The window
// Runs into the glass.
vidro:async()=>{
 const g=linha(),d=t.X>innerWidth/2?1:-1,edge=d>0?innerWidth-t.S*.2:t.S*.2;await go(g,edge,'corre');await t.stride(edge-d*70);await t.stride(edge,'corre',false);gait();act('all',[`scale(.62,1.12)`,`scale(.7,1.08)`,`scale(.9,1.02)`,''],760);anel(edge+d*t.S*.2,t.Y-t.S*.5,40);act('l',[`rotate(${30*d}deg)`,`rotate(${-12*d}deg)`,''],600);act('r',[`rotate(${34*d}deg)`,`rotate(${-12*d}deg)`,''],640);await wait(520);
 await ended(anim(px,[{transform:`translateX(${edge}px)`},{transform:`translateX(${edge-d*34}px)`}],{duration:320,easing:'ease-out'}));place(edge-d*34,t.Y);look0();zonzo(2200);await wait(2200);await say('acorda',700)},
// Comes close to you and knocks on the screen.
zoom:async()=>{
 const {row}=L()?await ate(o=>Math.abs((o.tile.l+o.tile.r)/2-innerWidth/2)<innerWidth*.36):{row:here()},k=clamp(innerHeight*.3/t.S,2.4,5),y0=t.Y,y=clamp(t.Y+t.S*k*.4,t.S*k+20,innerHeight-20);look0();await wait(250);sombra.style.opacity=0;
 me.style.scale=k;anim(me,[{scale:1},{scale:k*1.06,offset:.8},{scale:k}],{duration:700,easing:'ease-in-out'});await t.voa([[t.X,y0],[t.X,y0-30],[t.X,y]],700,'ease-in-out');await say('curioso',1500);look0();
 for(let n=3;n--;){act('a2',['','translateX(-30px) rotate(-150deg)','translateX(-30px) rotate(-128deg)','translateX(-30px) rotate(-150deg)',''],420);act('all',['','scale(1.03)',''],300);depois(190,()=>anel(t.X+t.S*k*.16,t.Y-t.S*k*.46,34));await wait(460)}
 await say('brilho',1000);anim(me,[{scale:k},{scale:1}],{duration:520,easing:'ease-in-out'});me.style.scale=1;await t.voa([[t.X,y],[t.X,y0-34],[t.X,y0]],520,'ease-in-out');sombra.style.opacity='';land(row)},
// Leaves by one side of the window and comes back by the other.
voltaMundo:async()=>{
 const g=linha(),d=pick([-1,1]),out=d>0?innerWidth+t.S:-t.S;await go(g,d>0?innerWidth-30:30,'corre');look0();await say('aceno',1200);await t.stride(out,'corre',false);await wait(500);place(d>0?-t.S:innerWidth+t.S,g.y);await t.stride(d>0?rand(140,320):innerWidth-rand(140,320),'corre');gait();look0();await say('surpresa',1100)},
// A shooting star. He makes a wish and it comes true on a logo.
estrela:async()=>{
 const {i}=await ate(),s=t.S*.5,k=objeto('estrela',s,s,layer,`left:${-s/2}px;top:${-s/2}px`),r=box(i);look0();pitch(-16);const path=[[innerWidth*.12,-20],[innerWidth*.88,innerHeight*.3]];anim(k,[{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.8},{opacity:0}],{duration:1500});
 junto((async()=>{for(let n=14;n--;){const q=box(k);const p=dom('po',`left:${q.x+s/2}px;top:${q.y+s/2}px;background:#ffe58a;width:5px;height:5px`);part(p,[{opacity:.9},{opacity:0,transform:'translateY(16px)'}],700).finished.then(fora(p),fora(p));await wait(100)}})());await ended(trilha(k,wave(12,u=>[path[0][0]+(path[1][0]-path[0][0])*u,path[0][1]+(path[1][1]-path[0][1])*u*u,540*u]),1500));
 pitch(0);const p=fica({a1:'translateX(30px) rotate(-30deg)',a2:'translateX(-30px) rotate(30deg)'});act('eyes',['','scaleY(.1)','scaleY(.1)','scaleY(.1)',''],1600);await wait(1500);k.style.opacity=1;await ended(trilha(k,[[r.x+r.width/2,-20,0],[r.x+r.width/2,r.y+r.height/2,360]],900,{easing:'ease-in'}));p();k.remove();faisca(r.x+r.width/2,r.y+r.height/2,9);nudge(i,['','scale(1.2) rotate(8deg)','scale(.96)','scale(1.05)',''],760);await say('festa',1300)},
// A paper plane goes around the whole page and lands on his head.
aviao:async()=>{
 if(L())await ate();const s=t.S*.62,d=t.X<innerWidth/2?1:-1,a=objeto('aviao',s,s*.6,layer,`left:${-s/2}px;top:${-s*.3}px`),x0=t.X,y0=t.Y-t.S*.7,W=innerWidth,H=innerHeight;vira(d);act('a2',['','rotate(60deg)','rotate(-120deg)',''],560);act('a1',['','rotate(60deg)','rotate(-120deg)',''],560);await wait(300);
 const pts=[[x0+d*20,y0],[x0+d*W*.3,y0-H*.2],[W*(d>0?.94:.06),H*.2],[W*.5,H*.09],[W*(d>0?.06:.94),H*.3],[W*.4,H*.62],[x0+d*W*.16,y0+30],[x0+d*70,y0-70],[x0,cabeca()]],cr=(p,u)=>{const n=p.length-1,i=Math.min(n-1,Math.floor(u*n)),f=u*n-i,[A,B,C,D]=[p[Math.max(0,i-1)],p[i],p[i+1],p[Math.min(n,i+2)]];return [0,1].map(k=>.5*(2*B[k]+(C[k]-A[k])*f+(2*A[k]-5*B[k]+4*C[k]-D[k])*f*f+(3*B[k]-A[k]-3*C[k]+D[k])*f**3))};
 const line=wave(70,u=>cr(pts,u)),fl=anim(a,line.map((q,i)=>{const m=line[Math.min(69,i)],n=line[Math.min(70,i+1)];const ang=Math.atan2(n[1]-m[1],n[0]-m[0])*57.3;return {transform:`translate(${q[0]}px,${q[1]}px) rotate(${ang.toFixed(1)}deg) scaleY(${Math.abs(ang)>90?-1:1})`}}),{duration:6200,fill:'forwards',easing:'linear'});
 for(let n=12;n--;){const r=box(a);watch({x:r.x,y:r.y});await wait(480)}await ended(fl);look0();pitch(0);act('all',['scale(1.05,.93)',''],220);await say('surpresa',900);await say('brilho',900);await some(a)}
});
}
