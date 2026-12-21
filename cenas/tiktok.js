'use strict';
// TikTok: ten dances of his own, each one inspired by the language of a known dance. 201 to 210.
// He is the only dancer and everything is silent.
{
const P=bunny.palco,{t,here,puff,land,layer,tileAt}=P,{wait,say,anim,ended,part,clamp,wave,vira,frente,px,me,sin,cos}=t,{surge,some,dom,poe,faisca,fora}=P.kit,{danca,espelho,folga,figura,veste,sobrancelha}=P.coreografia;
const maos=()=>bunny.maos('a1','a2'),rosa='#ff4f7b',ciano='#4fe8e4';
// Arms in front of the body, ready.
const pronto={a1:30,a1x:26,a1y:-6,a2:-30,a2x:-26,a2y:-6};
const solto={a1:-24,a1x:0,a1y:0,a2:24,a2x:0,a2y:0,x:0,y:0,lean:0,sq:0,f1x:0,f1y:0,f1r:0,f2x:0,f2y:0,f2r:0,hd:0,hy:0,lk:0,ly:0,el:0,er:0,w1:0,w2:0,m:0,tail:0,p:0,q:0,o:0};
// Short strokes of light at a point of the ground.
const traco=(x,y,cor,d=1)=>{const n=dom('traco historia',`left:${x}px;top:${y}px;width:${t.S*.34}px;background:${cor}`);part(n,[{transform:'scaleX(0)',opacity:1},{transform:`translateX(${d*t.S*.12}px) scaleX(${d})`,opacity:1,offset:.45},{transform:`translateX(${d*t.S*.34}px) scaleX(0)`,opacity:0}],420,{easing:'ease-out'}).finished.then(fora(n),fora(n))};
const depois=(ms,f)=>{wait(ms).then(f).catch(()=>{})},u=()=>t.S/640;

bunny.guarda({
// 201, little step from side to side. Hands, feet and shoulders go the same way, on eight counts of 500 ms.
async h201(c,longo){
 maos();const R=70,mao={a1:74,a1x:54,a1y:-20,a2:98,a2x:8,a2y:-22},esq=espelho(mao);
 // k: how much the weight gives in to the leg that receives it.
 const pesa=(x,lean,o)=>({x,lean,sq:.42,y:0,hd:-lean*.9,lk:Math.sign(lean)*9,...o}),sobe=o=>({sq:.06,...o});
 const tempo=(ms,x,lean,o)=>[[ms*.56,pesa(x,lean,o)],[ms*.44,sobe({lean:lean*.55,a1y:(o.a1y??0)+16,a2y:(o.a2y??0)+16})]];
 const ida=[
  ...tempo(500,52,7,{f2x:R,...mao}),                                             // 1: right foot opens, hands and shoulder go with it
  ...tempo(500,-44,-7,{f1x:-R,f2x:R-34,...esq}),                                 // 2: the base changes to the left
  [250,pesa(46,6,{f2x:R+34,...mao,a1:60,a2:84})],[250,pesa(58,3,{f1x:-6,a1:92,a1y:-34,a2:112,a2y:-36,sq:.2})],   // 3 and
  ...tempo(500,112,8,{f2x:R+84,...mao})];                                        // 4: right, left, right
 const volta=[
  ...tempo(500,44,-7,{f1x:-32,...esq}),                                          // 5
  ...tempo(500,118,7,{f1x:6,f2x:R+92,...mao}),                                   // 6
  [250,pesa(24,-6,{f1x:-70,...esq,a1:-84,a2:-60})],[250,pesa(8,-3,{f2x:22,a1:-112,a1y:-36,a2:-92,a2y:-34,sq:.2})],  // 7 and
  ...tempo(500,-38,-7,{f1x:-92,...esq}).map(([ms,o],i)=>i?[ms,{...o,x:-6,f1x:-92}]:[ms,o])]; // 8
 const e=folga(155);
 if(longo){
  depois(4130,()=>{const y=t.Y-2;traco(t.X-92*u()*e-t.S*.12,y-3,ciano,-1);traco(t.X-92*u()*e-t.S*.12,y+3,rosa,-1)});depois(4260,()=>sobrancelha(760));
  await danca([[130,{ly:16}],[120,{ly:0,sq:.5,...pronto}],...ida,...volta,[300,{sq:.12,x:-10,lean:-4,a1:-96,a1x:-6,a1y:-18,a2:-62,a2x:-46,a2y:-14,f1x:-92,f2x:22}],[300,{sq:.12,hd:5}],[340,solto]],{escala:e})
 }else await danca([[130,{ly:12,sq:.45,...pronto}],...ida,[170,{f1x:0,x:40,sq:.2}],[210,solto]],{escala:e});
},
// 202, quick paws: claps, crossed wrists, open elbows, a wave that ends in the chest and a diagonal lock. The ear finishes it.
async h202(c,longo){
 maos();const junta={a1:62,a1x:34,a1y:-30,a2:-62,a2x:-34,a2y:-30},abre={a1:-58,a1x:6,a1y:-26,a2:58,a2x:-6,a2y:-26},cruza={a1:84,a1x:62,a1y:-16,a2:-84,a2x:-62,a2y:-34},cotovelo={a1:-112,a1x:-8,a1y:-10,a2:112,a2x:8,a2y:-10};
 const bate=(d=0)=>[[95,{...junta,sq:.3,x:d}],[95,{...abre,sq:.05}]];
 const onda=[[120,{a1:-112,a2:78,a2y:14,x:-16,lean:-3}],[110,{a1:-70,a1y:16,a2:120,a2y:-20,x:14,lean:3}],[110,{a1:-128,a1y:-26,a2:64,a2y:16,x:-12,lean:-3}],[140,{a1:70,a1x:40,a1y:-28,a2:-70,a2x:-40,a2y:-28,x:0,lean:0,sq:.3}]];
 const trava=[[130,{a1:-138,a1x:-10,a1y:-24,a2:44,a2x:14,a2y:6,lean:-9,x:-30,f2x:54,f2r:-12,sq:.34,hd:8,lk:-12}],[260,{}],[150,{er:34}],[130,{er:-6}],[90,{er:0}]];
 if(longo)await danca([[160,{...pronto,sq:.35}],...bate(-10),...bate(10),[130,{...cruza,sq:.34}],[80,{...cruza,a1y:-34,a2y:-16}],[80,cruza],[150,{...cotovelo,sq:0,y:10}],[90,{y:0,sq:.2}],...onda,...bate(),[130,{...cruza,sq:.34}],[150,{...cotovelo,sq:0}],...onda,...trava,[420,{}],[260,solto]]);
 else await danca([[110,{...pronto,sq:.35}],[130,{...cruza,sq:.34}],[90,{...cruza,a1y:-34,a2y:-16}],[140,{...cotovelo,sq:0}],...onda,...trava,[220,solto]]);
},
// 203, catwalk: a foot slides to the side, the wrists draw two half circles and he frames his face.
async h203(c,longo){
 maos();const lado={f2x:74,f2r:-10,slide:'f2',x:-18,lean:-5,sq:.2},meia=[[190,{a1:-70,a1y:6,a2:70,a2y:6}],[190,{a1:-128,a1x:-10,a1y:-20,a2:128,a2x:10,a2y:-20}]];
 const ombros=[[190,{lean:6,x:14,hd:-8,sq:.1}],[190,{lean:-6,x:-14,hd:8,sq:.22}]];
 const moldura={a1:-160,a1x:-30,a1y:-34,a2:112,a2x:20,a2y:30,hd:-7,lean:4,sq:.1,x:10},olha={lk:18,ly:20,hd:7,hy:6};
 if(longo)await danca([[220,{...pronto}],[320,lado],...meia,...ombros,[260,{f2x:0,f2r:0,slide:'f2',a1:24,a1x:26,a2:-24,a2x:-26,x:0,lean:0}],[300,espelho(lado)],...meia,...ombros.map(([m,o])=>[m,espelho(o)]),[260,{f1x:0,f1r:0,slide:'f1',...moldura}],[220,{w2:1}],[200,{w2:0}],[300,olha],[420,{}],[280,solto]]);
 else await danca([[110,pronto],[260,lado],[180,meia[1][1]],[260,{...moldura}],[180,{w2:1}],[160,{w2:0}],[240,olha],[240,{}],[240,solto]]);
},
// 204, retro run: high knees, running arms, two low kicks and a brake with open arms.
async h204(c,longo){
 const joelho=d=>{const o={f1y:66,f1x:14,f1r:16,f2y:0,f2x:0,f2r:0,sq:-.12,y:16,a1:58,a1x:10,a1y:-22,a2:8,a2y:-4,lean:4,x:8,hd:-3};return d>0?espelho(o):o},troca={f1y:0,f1x:0,f1r:0,f2y:0,f2x:0,f2r:0,y:0,sq:.28,x:0,lean:0};
 const corre=n=>Array.from({length:n},(_,i)=>[[165,joelho(i%2?1:-1)],[95,troca]]).flat(),chute=d=>{const o={f2x:70,f2y:34,f2r:-38,x:-26,lean:-8,sq:.2,a1:-84,a2:40,hd:5};return [[190,d>0?o:espelho(o)],[130,{...troca}]]};
 const freia={f1x:-64,f2x:78,f1r:-8,f2r:-14,x:-4,lean:-9,sq:.5,a1:-104,a1y:-10,a2:104,a2y:-10,hd:9,el:-14,er:-8};
 const rastro=(ms,d)=>depois(ms,()=>{for(const [i,k] of [rosa,ciano].entries())traco(t.X-d*t.S*.1,t.Y-t.S*(.1+i*.06),k,-d)});
 maos();
 if(longo){rastro(330,-1);rastro(590,1);rastro(850,-1);rastro(1110,1);depois(2100,()=>puff(t.X+t.S*.12,t.Y,5));await danca([[200,{sq:.42,a1:20,a2:-20}],...corre(4),...chute(1),...chute(-1),...corre(2),[180,freia],[120,{sq:.2,lean:-5}],[520,{}],[280,solto]])}
 else{rastro(220,-1);rastro(480,1);depois(760,()=>puff(t.X+t.S*.12,t.Y,4));await danca([[110,{sq:.4}],...corre(2),[190,freia],[120,{sq:.2,lean:-5}],[420,{}],[260,solto]])}
},
// 205, the untouched plate: marks the ground with a toe while a carrot rolls on a saucer that he must keep level.
async h205(c,longo){
 bunny.maos('a1','a2');const prato=veste('maos','pires',300,392,180,60),cen=veste('maos','cenouradeitada',332,352,116,52),pega={a2:128,a2x:2,a2y:4};
 // p: tilt of the saucer. q: how far the carrot rolled.
 const gira=(o,dx=0)=>({opacity:1-o.o,transform:`translate(390px,424px) rotate(${o.p.toFixed(1)}deg) translate(${(dx-390).toFixed(1)}px,-424px)`}),props=[[prato,o=>gira(o)],[cen,o=>gira(o,o.q)]];
 const toca=(f,x)=>f===2?{f2x:x,f2y:8,f2r:24,x:-22,sq:.16,lean:-2}:{f1x:-x,f1y:8,f1r:-24,x:22,sq:.16,lean:2},junta={f1x:0,f1y:0,f1r:0,f2x:0,f2y:0,f2r:0,x:0,sq:.3,lean:0};
 const salva=[[170,{p:9,q:22,w1:0}],[180,{p:17,q:56,es:1.06,sq:.1,hd:8,lk:20}],[110,{p:-12,q:52,sq:.5,a2y:-14,x:16}],[170,{p:-9,q:12,a2y:6}],[150,{p:3,q:-6}],[140,{p:0,q:0,es:1,sq:.1}]];
 const base={a1:-64,a1y:-4,...pega};
 if(longo){await danca([[220,{...base,lk:16}],[200,toca(2,64)],[160,junta],[200,toca(2,64)],[160,junta],[200,toca(1,64)],[160,junta],[200,toca(1,44)],[160,{...junta,lk:0}]],{props});
  danca([[160,{...base,f1x:-10,sq:.2}],[260,{...base,f1x:0,sq:0}]],{props}).catch(()=>{});await bunny.yaw(82,420);await danca([[200,{...base}],[180,{...base,sq:.25}]],{props});danca([[320,base]],{props}).catch(()=>{});await bunny.yaw(0,320);
  await danca([[30,base],...salva,[200,{w1:1,w2:1,hy:6}],[260,{w1:0,w2:0,hy:0,hd:0,lk:0,x:0}],[160,{o:1}],[180,{...solto,o:1}]],{props})}
 else await danca([[130,{...base,lk:16}],[190,toca(2,64)],[150,junta],[190,toca(1,64)],[150,{...junta}],...salva,[200,{lk:0,hd:0,x:0}],[120,{o:1}],[150,{...solto,o:1}]],{props});
},
// 206, ice floor: one foot points out and the other slides back on purpose. He stops with his tail.
async h206(c,longo){
 const s=t.S,gelo=dom('gelo historia',`left:${t.X-s*1.1}px;top:${t.Y-s*.05}px;width:${s*2.2}px;height:${s*.14}px`);layer.insertBefore(gelo,px);maos();await surge(gelo,200);
 const desliza={f2x:56,f2r:-20,f1x:-96,f1r:10,x:-14,lean:8,sq:.45,a1:-70,a2:64,a2y:-8,hd:-6,slide:'f1'},risco=(d,ms)=>depois(ms,()=>traco(t.X-d*s*.1,t.Y-1,'#dff4ff',-d)),e=folga(120);
 const freia=async()=>{bunny.yaw(64,220);await danca([[200,{lean:-12,sq:.55,f1x:40,f2x:52,f1r:-12,f2r:-12,slide:'f1f2',a1:-60,a2:-96,tail:34}],[110,{tail:44,sq:.62}],[240,{tail:40}],[170,{lean:0,sq:.1,tail:0,f1x:0,f2x:0,f1r:0,f2r:0,slide:'f1f2',a1:-24,a2:24}]],{escala:e});puff(t.X-s*.22,t.Y-2,5,'#dff4ff');await frente(240)};
 if(longo){risco(1,330);risco(-1,960);risco(1,1620);await danca([[170,{f2x:56,f2r:-20,sq:.15,a1:-50,a2:50}],[330,desliza],[170,{f1x:0,f1r:0,f2x:0,f2r:0,x:0,lean:0,sq:.1}],[150,{f1x:-56,f1r:20,sq:.15}],[330,espelho(desliza)],[190,{f1x:0,f1r:0,f2x:0,f2r:0,x:0,lean:0,sq:.1}],[380,{...desliza,sq:.95,f1x:-110}],[260,{sq:.9}],[200,solto]],{escala:e});await freia();await say('piscadela',480)}
 else{risco(1,260);await danca([[120,{f2x:56,f2r:-20,sq:.15}],[320,desliza],[180,solto]],{escala:e});await freia()}
 await some(gelo,160);
},
// 207, a heart out of time: the paws draw only the lower half, and the ears bend to complete it.
async h207(c,longo){
 maos();const meio={a1:52,a1x:42,a1y:2,a2:-52,a2x:-42,a2y:2},cor=veste('maos','coracaoaberto',-30,52,460,492);cor.style.opacity=0;
 const props=[[cor,o=>({opacity:clamp(o.p,0,1),transform:`translate(200px,250px) scale(${(1+.05*o.q).toFixed(3)}) translate(-200px,-250px)`})]];
 const balanco=[[260,{lean:8,x:24,sq:.24,hd:-8,a1:10,a2:52}],[260,{lean:-8,x:-24,hd:8,a1:-52,a2:-10}]],cruza={a1:78,a1x:60,a1y:-26,a2:-78,a2x:-60,a2y:-40,x:0,lean:0,hd:0,sq:.2};
 const coracao=[[260,{...meio,sq:.1,x:0,lean:0,hd:0}],[260,{ly:14,hd:5}],[170,{hd:-5,el:0,er:0}],[260,{ly:0,hd:0,el:-5,er:5,es:.66,p:1}],[130,{q:1,w1:1,w2:1}],[130,{q:0}],[130,{q:1}],[220,{q:0}],[180,{p:0,w1:0,w2:0}],[200,{...solto,es:1}]];
 if(longo)await danca([[180,pronto],...balanco,...balanco,[220,cruza],[160,{...cruza,a1y:-40,a2y:-26}],[240,{a1:-92,a1x:0,a1y:-8,a2:92,a2x:0,a2y:-8,y:12}],[180,{y:0,sq:.2}],...coracao],{props});
 else await danca([[120,pronto],...balanco.slice(0,1),...coracao],{props});
},
// 208, change of style: relaxed shoulders, and each time a paw goes by the chest there is something new around his neck.
async h208(c,longo){
 maos();const lenco=veste('maos','lenco',112,452,176,84),laco=veste('maos','gravata',134,458,132,62);for(const n of [lenco,laco])n.style.opacity=0;me.querySelector('.y-hands').prepend(lenco.parentNode,laco.parentNode);
 const props=[[lenco,o=>({opacity:o.p>.5&&o.p<1.5?1:0,transform:`translateY(${(Math.abs(o.p-1)<.5?-o.q*8:0).toFixed(1)}px)`})],[laco,o=>({opacity:o.p>=1.5?1:0,transform:`translateY(${(-o.q*8).toFixed(1)}px)`})]];
 const ombro=d=>({x:d*20,lean:d*5,hd:-d*7,sq:.3,a1:-24+d*16,a2:24+d*16,a1y:d>0?-10:8,a2y:d>0?8:-10,f1y:0,f2y:0,w1:.45,w2:.45}),abre={a1:-74,a1y:-14,a2:74,a2y:-14,sq:.02,x:0,lean:0,hd:0,w1:0,w2:0};
 const passa=p=>[[150,{a1:96,a1x:-10,a1y:-10,a2:40,sq:.25}],[170,{a1:100,a1x:104,a1y:-8,p}],[170,{a1:-40,a1x:0,a1y:0,q:1}],[110,{q:0}]];
 const groove=[[230,ombro(1)],[230,ombro(-1)],[230,ombro(1)],[200,abre]];
 if(longo)await danca([[160,{sq:.2}],...groove,...passa(1),...groove,...passa(2),[200,{lk:12,hd:6}],[140,{w2:1}],[320,{w2:0}],[200,{p:2}],[40,{...solto,p:2}]],{props});
 else await danca([[110,{sq:.2}],[220,ombro(1)],[220,ombro(-1)],[160,abre],...passa(2),[140,{hd:6,w2:1}],[320,{w2:0}],[200,{...solto,p:2}]],{props});
 const sai=me.querySelectorAll('.y-hands .na-mao');for(const n of sai)n.remove();
},
// 209, clumsy: pretends to be sad, crosses his feet, trips and sells the fall as a spin.
async h209(c,longo){
 maos();const triste={el:-52,er:52,es:.92,ly:16,hy:10,sq:.3,hd:5},cotovelo=d=>({a1:-88+d*18,a1y:-8+d*10,a2:88+d*18,a2y:-8-d*10,x:d*12,lean:d*3}),cruza={f1x:104,f2x:-92,x:6,sq:.3,el:-10,er:10,es:1,ly:0,hy:0,hd:0};
 const tropeca=[[130,{lean:17,x:46,f1y:30,f1r:24,a1:-130,a2:150,hd:12,el:24,er:34,sq:0}],[130,{lean:-12,x:-26,f1y:0,f1r:0,f2y:34,a1:-150,a2:120,hd:-10}],[120,{lean:9,x:20,f2y:0}]];
 if(longo)await danca([[260,triste],[300,{...triste,hd:-6}],[200,{...triste,...cotovelo(1)}],[200,cotovelo(-1)],[200,cotovelo(1)],[200,cotovelo(-1)],[300,cruza],[160,{sq:.4}],...tropeca]);
 else await danca([[120,{sq:.2,...cotovelo(1)}],[230,cruza],...tropeca]);
 const abre={a1:-96,a1y:-10,a2:96,a2y:-10};danca([[120,{...abre,y:22,sq:-.1}],[420,{...abre,y:22}],[90,{...abre,y:0,sq:.4}]]).catch(()=>{});await bunny.yaw(360,600);
 const olha=longo?260:170;await danca([[60,{...abre,sq:.1}],[olha,{...solto,lk:-34,ly:4}],[olha*.8,{}],[olha,{lk:34}],[olha*.8,{}],[160,{lk:0,w1:.7,w2:.7}],[longo?380:160,{hy:-4}],[160,solto]]);
},
// 210, cowboy: hat with holes for the ears, heel and toe, riding steps and a lasso. The hat falls over his eyes and one ear puts it back.
async h210(c,longo){
 maos();const ch=veste('cabeca','chapeu',40,118,320,150),laco=veste('maos','lacocorda',315,255,180,115);laco.style.opacity=0;
 const props=[[ch,o=>`translate(${(o.p*.06).toFixed(1)}px,${o.p.toFixed(1)}px) rotate(${(o.p*.05).toFixed(2)}deg)`],[laco,o=>({opacity:clamp(o.q*4,0,1),transform:`translate(405px,370px) rotate(${(8*Math.sin(o.q*18)).toFixed(1)}deg) scaleX(${(.72+.28*Math.cos(o.q*18)).toFixed(3)}) translate(-405px,-370px)`})]];
 const redea={a1:40,a1x:30,a1y:-10,a2:-40,a2x:-30,a2y:-10},monta=d=>{const o={f2x:30,f2y:34,f2r:-18,y:22,x:14,lean:5,sq:0,hd:-4,...redea,a1y:-26,a2y:-26};return [[165,d>0?o:{...espelho(o),...redea,a1y:-26,a2y:-26}],[125,{f1x:0,f1y:0,f1r:0,f2x:0,f2y:0,f2r:0,y:0,sq:.36,a1y:-4,a2y:-4}]]};
 const calcanhar=[[170,{f2x:62,f2y:10,f2r:-34,x:-16,sq:.14}],[170,{f2x:62,f2y:14,f2r:30}],[150,{f2x:0,f2y:0,f2r:0,x:0}],[170,{f1x:-62,f1y:10,f1r:34,x:16}],[170,{f1x:-62,f1y:14,f1r:-30}],[150,{f1x:0,f1y:0,f1r:0,x:0}]];
 const laca=[[180,{a2:140,a2x:26,a2y:-30,a1:-60,a1x:0,a1y:0,q:.3,sq:.1}],[420,{q:1,x:8}],[420,{q:1.9,x:-8}],[160,{a2:96,a2y:-6,q:2,lean:6}],[120,{q:0,lean:0}]];
 const cai=[[130,{p:0,hy:8}],[140,{p:104,hy:0,a1:-24,a2:24,a1x:0,a1y:0,a2x:0,a2y:0,el:-14,er:14}],[longo?380:220,{hd:5}],[120,{er:-22,es:.96}],[190,{p:0,er:20,es:1.06}],[130,{er:0,es:1,hd:0}]];
 anim(ch,[{opacity:0},{opacity:1}],{duration:180});
 if(longo)await danca([[40,{p:-70}],[220,{p:0,hy:6}],[120,{hy:0,sq:.2}],...calcanhar,...monta(1),...monta(-1),...laca,...cai,[300,solto]],{props});
 else await danca([[40,{p:-50}],[160,{p:0}],...monta(1),...monta(-1),...monta(1),...cai,[200,solto]],{props});
}});
}
