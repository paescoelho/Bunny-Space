'use strict';
// Scenes of the stroll, package 4 of 5. Read the first time one of them is drawn.
{
const {t,look0,linha,go,pace,inside,leap,nudge,puff,layer,sits,rises,mouse,grounds,watch,pitch,linhas}=bunny.palco,{anim,ended,wave,cos,sin,act,wait,say,vira,px,place,gait,part,me,clamp,objeto,py,sombra,rand,halt}=bunny.palco.t,{L,ate,dom,trilha,arco,zonzo,seen,box,fica,nota,cabeca,junto,naLinha,leva,depois,poe,surge,some,N,fora,tons,bola}=bunny.palco.kit;
bunny.guarda({
// Follows a firefly in circles until he gets dizzy.
vagalume:async()=>{
 if(L())await ate();const f=dom('vaga','left:-5px;top:-5px'),s=t.S,c=[t.X,t.Y-s*.6];anim(f,[{opacity:1},{opacity:.45},{opacity:1}],{duration:420,iterations:Infinity});await ended(trilha(f,arco([t.X+s*4,t.Y-s*2],[c[0]+s*.9,c[1]],20),1300));
 let ms=1300;for(let n=5;n--;){trilha(f,wave(24,u=>[c[0]+s*.9*cos(u),c[1]+s*.34*sin(u)]),ms);await bunny.yaw(70,ms*.2);await bunny.yaw(-70,ms*.45);await bunny.yaw(40,ms*.3);ms*=.74}
 trilha(f,arco([c[0]+s*.9,c[1]],[c[0]+s*5,-40],30),1500);look0();zonzo(2000);act('all',['','rotate(8deg)','rotate(-8deg)','rotate(5deg)',''],2000);await wait(2000);f.remove()},
// ---------- News
// Tap dance. The tabs of the news keep the beat.
sapateado:async()=>{
 const g=linha(),tabs=[...document.querySelectorAll('#filters button,#pastas button')].filter(seen).slice(0,7),spots=tabs.map(box),r0=spots[0];await go(g,r0.x+r0.width/2,pace(r0.x));look0();const p=fica({a1:'rotate(38deg)',a2:'rotate(-38deg)'});
 for(const [k,n] of tabs.entries()){const r=spots[k],x=inside(g.tiles[0],r.x+r.width/2);if(k)await leap(x,g,9,{light:true});for(const leg of ['p1','p2','p1']){const s=leg==='p1'?1:-1;act(leg,['',`translateY(-22px) rotate(${s*20}deg)`,''],170);act('all',['',`rotate(${s*3}deg)`,''],170);nudge(n,['','translateY(-5px)',''],180);await wait(150)}if(k%2)nota(x,cabeca())}
 p();const q=fica({a1:'rotate(110deg)',a2:'rotate(-110deg)'});junto(bunny.yaw(360,620));for(const n of tabs)nudge(n,['','translateY(-9px)','translateY(2px)',''],420);await wait(900);q();await say('brilho',700)},
// Sweeps the line above the news.
varre:async()=>{
 const s=t.S,g=await naLinha(60,260),b=leva('vassoura',s*.36,s*1.02,s*.36,0,'transform-origin:50% 12%');bunny.maos('a1','a2');const p=fica({a1:'rotate(-64deg)',a2:'rotate(-40deg)'});
 for(let n=6;n--;){vira(1);anim(b,[{transform:'rotate(16deg)'},{transform:'rotate(-24deg)'},{transform:'rotate(16deg)'}],{duration:620});act('all',['rotate(3deg)','rotate(-5deg)','rotate(3deg)'],620);depois(240,()=>puff(t.X+s*.62,t.Y-2,3,'#b9c7dc'));await wait(330);const x=t.X+34;anim(px,[{transform:`translateX(${t.X}px)`},{transform:`translateX(${x}px)`}],{duration:290});place(x,t.Y);await wait(300)}
 const z=poe('monte',s*.5,s*.24,t.X+s*.75,t.Y);await surge(z);look0();await wait(300);vira(1);act('x',['','scale(1.6)','scale(1.6)',''],900);await wait(300);puff(t.X+s*.9,t.Y-4,12,'#b9c7dc');await some(z,300);p();bunny.maos();await some(b);look0();await say('sim',600)},
// Paints the line with all the colours of the news.
rolo:async()=>{
 const s=t.S,g=await naLinha(60,300),r=leva('rolo',s*.5,s*.6,s*.42,-2),p=fica({a1:'rotate(-60deg)',a2:'rotate(-60deg)'}),x0=t.X+s*.3,w=260,ink=dom('tinta',`left:${x0}px;top:${g.y-2}px;width:${w}px`);layer.insertBefore(ink,px);await surge(r);
 const ms=3000;vira(1);gait('anda',1);anim(ink,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:ms});await ended(anim(px,[{transform:`translateX(${t.X}px)`},{transform:`translateX(${t.X+w}px)`}],{duration:ms}));place(t.X+w,t.Y);gait();p();await some(r);look0();vira(-1);await wait(700);look0();await say('brilho',1100);await ended(part(ink,[{opacity:1},{opacity:0}],700));ink.remove()},
// Sits down with a newspaper bigger than him.
jornal:async()=>{
 if(N()&&Math.random()<.6)await naLinha();else if(L())await ate();look0();const low=await sits(),s=t.S,j=leva('jornal',s*1.02,s*.66,0,-s*.1),p=fica({a1:'rotate(-30deg)',a2:'rotate(30deg)'});gait();bunny.maos('a1','a2');await surge(j);me.classList.add('le');
 for(let n=3;n--;){act('eyes',['translateX(-8px)','translateX(8px)','translateX(-8px)','translateX(8px)'],1300);await wait(1400);if(n){nudge(j,['','scaleX(.2)',''],380);await wait(300)}}
 await ended(part(j,[{transform:'none'},{transform:`translateY(${s*.3}px)`}],260));await say('surpresa',900);me.classList.remove('le');p();bunny.maos();await some(j);await rises(low)},
// Surfs a wave along the line.
surfe:async()=>{
 const g=linha(),s=t.S,d=t.X<innerWidth/2?1:-1,x1=clamp(t.X+d*innerWidth*.45,80,innerWidth-80);await go(g,t.X);const w=s*3.2,o=objeto('onda',w,w*.34,px,`left:${-w/2}px;top:${t.Y-w*.27}px;${d<0?'scale:-1 1':''}`),b=leva('prancha',s*1.1,s*.2,0,-s*.02);layer.contains(o)&&px.prepend(o);py.prepend(b);
 await ended(part(o,[{transform:'translateY(40px)',opacity:0},{transform:'none',opacity:1}],420));const p=fica({a1:'rotate(74deg)',a2:'rotate(-74deg)'});vira(d);sombra.style.opacity=0;let on=true;junto((async()=>{while(on){puff(t.X,0,0);const q=box(me);const k=dom('po',`left:${q.x+q.width/2-d*s}px;top:${g.y-s*.4}px;width:5px;height:5px;background:#bfe9ff`);part(k,[{transform:'none',opacity:.9},{transform:`translate(${-d*rand(8,40)}px,${rand(-30,-6)}px)`,opacity:.8,offset:.5},{transform:`translate(${-d*rand(20,60)}px,20px)`,opacity:0}],700).finished.then(fora(k),fora(k));await wait(90)}})());
 const x0=t.X,y=t.Y-s*.34;await t.voa(wave(30,u=>[x0+(x1-x0)*u,y+6*Math.sin(u*16)-(t.Y-y)*0,7*d*Math.sin(u*16+1)]),3000,'ease-in-out');on=false;p();place(x1,y);b.remove();await ended(part(o,[{transform:'none',opacity:1},{transform:'translateY(50px) scaleX(1.2)',opacity:0}],360));o.remove();sombra.style.opacity='';me.style.rotate='';await leap(x1,g,30,{spin:d});look0();puff(t.X,t.Y,8,'#bfe9ff');await say('festa',1100)},
// Hopscotch drawn on the line.
amarelinha:async()=>{
 const g=await naLinha(60,320),s=t.S,w=s*.74,x0=t.X+s*.8,all=[];vira(1);for(let i=0;i<7;i++){const d=dom('casinha',`left:${x0+i*w}px;top:${g.y+3}px;width:${w-5}px;border-color:${tons[i%5]};color:${tons[i%5]}`);d.textContent=i+1;all.push(d);surge(d,200).catch(()=>{});await wait(90)}
 for(let i=0;i<7;i++){const two=i===2||i===5,lift=two?null:fica({[i%2?'p1':'p2']:'translateY(-22px) rotate(30deg)',a1:'rotate(50deg)',a2:'rotate(-50deg)'},90);await leap(x0+(i+.5)*w-2,g,15,{light:true});nudge(all[i],['','scale(1.15)',''],240);lift?.(90);await wait(60)}
 await leap(x0+7.8*w,g,24,{spin:1});look0();await say('festa',1000);for(const d of all)some(d).catch(()=>{});await wait(260)},
// ---------- The mouse
// Throws a lasso around the pointer and pulls.
laco:async()=>{
 const p0=mouse(),row=grounds().find(o=>o.y>p0.y+20)||grounds().at(-1);await go(row,clamp(p0.x+(t.X<p0.x?-130:130),30,innerWidth-30),'corre');if(!mouse())return;const s=t.S,lin=dom('fio','left:0;top:0'),hoop=dom('argola','left:-13px;top:-7px');const hand=()=>[t.X,t.Y-s*.5];
 look0();const up=fica({a2:'translateX(20px) rotate(-150deg)'});trilha(hoop,wave(36,u=>[t.X+s*.3+s*.2*cos(3*u),t.Y-s*1.2+4*sin(3*u)]),1000);await wait(960);let q=mouse();if(!q){up();return}watch(q);await ended(trilha(hoop,arco(hand(),[q.x,q.y],30),420));up();const pull=fica({a1:'rotate(-60deg)',a2:'rotate(-60deg)'});
 const end=performance.now()+2600;let torn=false;while(performance.now()<end){await new Promise(requestAnimationFrame);if(t.parado)throw halt;q=mouse();if(!q){torn=true;break}const [hx,hy]=hand(),dx=q.x-hx,dy=q.y-hy,len=Math.hypot(dx,dy),d=Math.sign(dx)||1;if(len>460){torn=true;break}
  lin.style.cssText+=`;width:${len}px;transform:translate(${hx}px,${hy}px) rotate(${Math.atan2(dy,dx)}rad)`;hoop.style.transform=`translate(${q.x}px,${q.y}px)`;me.style.rotate=-d*(9+5*Math.sin(performance.now()/130))+'deg';if(d!==t.dir)vira(d)}
 me.style.rotate='';lin.remove();pull();hoop.remove();if(torn){act('all',['rotate(-20deg)','rotate(14deg)','rotate(-6deg)',''],620);puff(t.X,t.Y,6)}look0();await say(torn?'nao':'festa',1200)},
// ---------- Toys
malabares:async()=>{
 if(L())await ate();look0();pitch(-10);const s=t.S,n=3,ms=1050,list=[];for(let i=0;i<n;i++){const b=bola(s*.22,tons[i],py);list.push(b);const L0=-s*.42,y=-s*.42,H=s*1.15;part(b,wave(24,u=>{const a=u<.6?u/.6:(u-.6)/.4,x=u<.6?L0*(1-2*a):-L0*(1-2*a),up=u<.6?4*H*a*(1-a):4*s*.1*a*(1-a);return {transform:`translate(${x.toFixed(1)}px,${(y-up).toFixed(1)}px)`}}),ms,{iterations:5,delay:-ms*i/n})}
 const a=[['a1',1],['a2',-1]].map(([k,d])=>act(k,[`rotate(${56*d}deg)`,`rotate(${92*d}deg)`,`rotate(${56*d}deg)`],ms/3,{iterations:Infinity,delay:d*80}));act('eyes',wave(12,u=>`translateX(${(6*sin(3*u)).toFixed(1)}px)`),ms*3);await wait(ms*4.6);for(const b of list)b.remove();for(const x of a)x.cancel();
 const b=bola(s*.22,tons[0]);trilha(b,[[t.X,t.Y-s*1.7],[t.X,cabeca()]],300,{easing:'ease-in'});await wait(300);act('top',['translateY(14px)','translateY(-4px)',''],300);await ended(trilha(b,arco([t.X,cabeca()],[t.X+s*.8,t.Y],16),420));b.remove();pitch(0);await say('surpresa',800)},
// Flies a kite over the page.
pipa:async()=>{
 if(L())await ate(o=>o.row===linhas()[0]||linhas().length<2);const s=t.S,d=t.X<innerWidth/2?1:-1,w=dom('',`left:${t.X+d*s*.3}px;top:${t.Y-s*.5}px`),len=clamp(t.Y*.5,90,230),f=dom('fio claro',`left:0;top:0;width:${len}px;transform:rotate(${d>0?-52:-128}deg)`,w),k=objeto('pipa',s*.8,s*1.2,w,`left:${d*len*.616-s*.4}px;top:${-len*.788-s*.6}px`);vira(d);pitch(-14);bunny.maos('a1','a2');const p=fica({a1:`rotate(${-96*d}deg)`,a2:`rotate(${-110*d}deg)`});
 await ended(anim(w,[{transform:'scale(0)'},{transform:'scale(1)'}],{duration:1100,easing:'ease-out'}));const sway=anim(w,wave(20,u=>({transform:`rotate(${(6*sin(u)+2*sin(3*u)).toFixed(2)}deg)`})),{duration:2300,iterations:3});anim(k,wave(16,u=>({transform:`rotate(${(12*sin(2*u)).toFixed(1)}deg)`})),{duration:2300,iterations:3});act('all',wave(8,u=>`rotate(${(-4*d+3*sin(u)).toFixed(1)}deg)`),2300,{iterations:3});await ended(sway);
 f.remove();await ended(part(k,[{transform:'none',opacity:1},{transform:`translate(${d*160}px,-160px) rotate(${d*40}deg)`,opacity:0}],1300,{easing:'ease-in'}));w.remove();p();bunny.maos();pitch(0);look0();await say('aceno',1400)}
});
}
