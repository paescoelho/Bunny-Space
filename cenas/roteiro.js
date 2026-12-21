'use strict';
// The little theatre where the stories are told. Every story is written once, for his right side, and mirrored
// when there is more room on the left. Units: he is 100 tall, the ground is 0 and up is negative.
{
const P=bunny.palco,{t,layer,here,tileAt}=P,{ended,me,px,sombra,clamp,wave,rand,pick}=t,{danca,espelho,zero}=P.coreografia,NS='http://www.w3.org/2000/svg';
const cores={b:'#f4f7fb',p:'#26324a',v:'#64e4c9',r:'#e5484d',a:'#ffc94d',l:'#ff8a3d',z:'#5b8def',c:'#9fb0c6',m:'#c08a52',t:'#7a4a2b',g:'#57b368',s:'#f9a9dc',u:'#8b6fe8',y:'#f6efdc',k:'#12151b',w:'#7cd0ff',d:'#c3cedc',n:'#4a5a74',i:'#ffe58a',q:'#b23a48'};
const E=(name,attrs,parent)=>{const n=document.createElementNS(NS,name);for(const k in attrs)n.setAttribute(k,attrs[k]);parent?.append(n);return n};
let d=1,k=.6,longo=true,ja=false,fundo,frente,pose={},presas=[],seguras=new Set(),ator=null,atual=null,eu0={},X0=0,Y0=0;
// v: how long things last. In passing, the same story is told a little faster, and everything keeps in step.
let v=1;const anim=(n,f,o)=>t.anim(n,f,{...o,duration:o.duration*v}),wait=ms=>t.wait(ms*v);
// 'r M0 0h10Z' fills with red, '-p2 M0 0h10' draws a line of 2. After the colour: a path, or o circle, e ellipse, r box. '|' separates.
function desenha(pai,txt){
 for(const one of txt.split('|')){
  const at=one.indexOf(' '),[,line,cor,w,op]=/^(-?)(#[0-9a-f]{3,6}|[a-z])\/?([\d.]*)@?([\d.]*)$/.exec(one.slice(0,at))||[],form=one.slice(at+1),c=cores[cor]||cor,a=line?{stroke:c,'stroke-width':w||2,'stroke-linecap':'round','stroke-linejoin':'round',fill:'none'}:{fill:c};if(op)a.opacity=op;
  const n=form.slice(1).split(',').map(Number);
  if(form[0]==='o')E('circle',{cx:n[0],cy:n[1],r:n[2],...a},pai);else if(form[0]==='e')E('ellipse',{cx:n[0],cy:n[1],rx:n[2],ry:n[3],...a},pai);else if(form[0]==='r')E('rect',{x:n[0],y:n[1],width:n[2],height:n[3],rx:n[4]||0,...a},pai);else E('path',{d:form,...a},pai)
 }
}
const juntos=p=>{p.catch(()=>{});return p},fimDe=a=>new Promise(ok=>ended(a).then(ok,()=>{})); // a stopped story never gets there
class Peca{
 constructor(pai,txt,o={}){this.n=E('g',{class:'peca'},pai);if(txt)desenha(this.n,txt);this.e={x:0,y:0,r:0,s:1,sx:1,sy:1,o:1,...o};this.poe()}
 css(e=this.e){return {transform:`translate(${e.x.toFixed(2)}px,${e.y.toFixed(2)}px) rotate(${e.r.toFixed(2)}deg) scale(${(e.s*e.sx).toFixed(3)},${(e.s*e.sy).toFixed(3)})`,opacity:e.o}}
 poe(o){Object.assign(this.e,o);const c=this.css();this.n.style.transform=c.transform;this.n.style.opacity=c.opacity;return this}
 // Goes to another place, size or turn. h: height of the arc.
 vai(para,ms=300,ease='ease-in-out',h=0){
  const de={...this.e};this.poe(para);if(ja||ms<2)return this;
  const ate=this.e,fr=h?wave(14,u=>{const e={};for(const c in de)e[c]=de[c]+(ate[c]-de[c])*u;e.y-=4*h*u*(1-u);return this.css(e)}):[this.css(de),this.css(ate)];
  this.a?.cancel();const a=this.a=anim(this.n,fr,{duration:ms,easing:ease});this.fim=fimDe(a);return this}
 surge(ms=240){const e={...this.e};if(ja)return this;this.poe({s:0});const a=anim(this.n,[this.css({...e,s:.01}),{...this.css({...e,s:e.s*1.14}),offset:.7},this.css(e)],{duration:ms,easing:'ease-out'});this.a=a;Object.assign(this.e,e);this.poe();this.fim=fimDe(a);return this}
 some(ms=200){if(ja){this.n.remove();return this}const c=this.css();this.fim=fimDe(anim(this.n,[c,{...c,opacity:0}],{duration:ms,fill:'forwards'})).then(()=>this.n.remove());return this}
 // Moves around where it is, even while it goes somewhere: f(u) gives what to add at each moment.
 // The turn and the size go on a group inside, so that they never fight with 'vai'.
 dentro(){if(!this.g?.isConnected){const g=E('g',{class:'peca'});g.append(...this.n.childNodes);this.n.append(g);this.g=g}return this.g}
 onda(f,ms,n=1){if(ja)return this;const q=wave(24,f),tem=(...c)=>q.some(m=>c.some(k=>m[k]!==undefined)),o={duration:ms,iterations:n},A=[];
  if(tem('x','y'))A.push(anim(this.n,q.map(m=>({translate:`${(m.x||0).toFixed(2)}px ${(m.y||0).toFixed(2)}px`})),o));
  if(tem('r','s','sx','sy','o')){const t2=m=>({transform:`rotate(${(m.r||0).toFixed(2)}deg) scale(${((m.s??1)*(m.sx??1)).toFixed(3)},${((m.s??1)*(m.sy??1)).toFixed(3)})`,opacity:m.o??1});A.push(anim(this.dentro(),q.map(t2),o))}
  for(const a of A)juntos(ended(a));this.b={cancel:()=>A.forEach(a=>a.cancel())};return this}
 // Draws its own lines, from the first point to the last.
 risca(ms=300,ease='ease-in-out'){this.poe({o:this.e.o||1});if(ja)return this;for(const l of this.n.querySelectorAll('[stroke]')){l.setAttribute('pathLength',100);const a=anim(l,[{strokeDasharray:'100 100',strokeDashoffset:100},{strokeDasharray:'100 100',strokeDashoffset:0}],{duration:ms,easing:ease});this.fim=fimDe(a)}return this}
 treme(g=3,ms=360){return this.onda(u=>({r:g*Math.sin(u*25)*(1-u)}),ms)}
 gira(v=1,ms=600,ease='ease-in-out'){return this.vai({r:this.e.r+360*v},ms,ease)}
 // Stays in a hand, and goes wherever the hand goes. fixo: does not turn with the arm.
 mao(lado=2,{x=0,y=0,r=0,fixo=false}={}){this.m={lado,x,y,r,fixo};seguras.add(this);this.prende();return this}
 naMao(o){const L=d>0?this.m.lado:3-this.m.lado,[mx,my]=o['m'+L],a=d*o['a'+L],g=this.m.fixo?this.m.r:this.m.r-a,c=Math.cos(g*Math.PI/180),s=Math.sin(g*Math.PI/180);return {...this.e,x:d*mx/6.4+c*this.m.x-s*this.m.y+(ator?ator.bx:0),y:my/6.4+s*this.m.x+c*this.m.y+(ator?ator.by:0),r:g}}
 prende(){const q=atual;if(!q)return;const i=clamp(Math.round(q.agora/q.total*(q.frames.length-1)),0,q.frames.length-1),resto=q.frames.slice(i);this.poe(this.naMao(q.frames.at(-1)));this.h?.cancel();if(resto.length>1&&!ja)this.h=t.anim(this.n,resto.map(o=>this.css(this.naMao(o))),{duration:q.total-q.agora});}
 larga(){const q=atual;seguras.delete(this);if(q&&this.m){const i=clamp(Math.round(q.agora/q.total*(q.frames.length-1)),0,q.frames.length-1);this.poe(this.naMao(q.frames[i]))}this.h?.cancel();this.m=null;return this}
 mais(txt,o){return new Peca(this.g?.isConnected?this.g:this.n,txt,o)}
 get x(){return this.e.x}get y(){return this.e.y}
 frente(){this.n.parentNode.append(this.n);return this}
}
const pc=(txt,o={})=>{const {atras,...e}=o;return new Peca(atras?fundo:frente,txt,e)};
const tx=(s,x,y,size=9,cor='p',o={})=>{const {atras,...e}=o,p=new Peca(atras?fundo:frente,'',{x,y,...e}),n=E('text',{fill:cores[cor]||cor,'font-size':size,'font-weight':800,'text-anchor':'middle','font-family':'system-ui',transform:`scale(${d} 1)`},p.n);n.textContent=s;p.t=n;return p};
// The same, inside another piece.
const letra=(p,s,x,y,size=9,cor='p')=>{const q=p.mais('',{x,y}),n=E('text',{fill:cores[cor]||cor,'font-size':size,'font-weight':800,'text-anchor':'middle','font-family':'system-ui',transform:`scale(${d} 1)`},q.n);n.textContent=s;q.t=n;return q};
// Clothes and things that go with a part of him. Same units; on a limb, the origin is its end.
function roupa(onde,txt,o={}){
 if(d<0)onde={a1:'a2',a2:'a1',p1:'p2',p2:'p1',l:'r',r:'l'}[onde]||onde;
 const membro=/^[ap][12]$/.test(onde),solto=membro||onde==='l'||onde==='r'||onde==='tail',pai=onde==='cabeca'?me.querySelector('.y-top'):onde==='rosto'?me.querySelector('.m-face'):onde==='maos'?me.querySelector('.y-hands'):onde==='corpo'?me.querySelector('.y-body'):bunny.partes(onde)[0];
 const g=E('g',{class:'na-mao',transform:(solto?membro?'translate(0 92) ':'':'translate(200 632) ')+`scale(${6.4*d} 6.4)`},pai);if(onde==='maos')pai.prepend(g);return new Peca(g,txt,o)
}

// ---- Poses. Several can be joined in one text: 'olha agacha'
const NEUTRO={...zero};
const poses={
 neutro:NEUTRO,b0:{a1:-24,a1x:0,a1y:0,a2:24,a2x:0,a2y:0},pe:{f1x:0,f1y:0,f1r:0,f2x:0,f2y:0,f2r:0,x:0,y:0,lean:0,sq:0},cara:{lk:0,ly:0,hd:0,hy:0,w1:0,w2:0,m:0,el:0,er:0,es:1},
 olha:{lk:20,hd:4,ly:0},olhaE:{lk:-20,hd:-4,ly:0},cima:{ly:-16,hy:-5,hd:-2},baixo:{ly:16,hy:6},baixoD:{ly:15,lk:17,hd:8,hy:5},cimaD:{ly:-15,lk:17,hd:-7},encara:{lk:0,ly:0,hd:0,hy:0},
 agacha:{sq:.55},estica:{sq:-.16,y:8},salta:{y:120,f1y:120,f2y:120,sq:-.12,f1r:-10,f2r:10},chao:{y:0,f1y:0,f2y:0,f1r:0,f2r:0,sq:.4},firme:{sq:0,y:0,x:0,lean:0},
 D:{a2:92,a2y:-12,a2x:8},DC:{a2:138,a2y:-26,a2x:14},DA:{a2:172,a2y:-40,a2x:26},DF:{a2:-40,a2x:-22,a2y:0},DB:{a2:52,a2y:6,a2x:8},
 E:{a1:-92,a1y:-12,a1x:-8},EC:{a1:-138,a1y:-26,a1x:-14},EA:{a1:-172,a1y:-40,a1x:-26},EF:{a1:40,a1x:22,a1y:0},EB:{a1:-52,a1y:6,a1x:-8},
 abre:{a1:-96,a1y:-10,a1x:-4,a2:96,a2y:-10,a2x:4},peito:{a1:56,a1x:34,a1y:4,a2:-56,a2x:-34,a2y:4},leva:{a1:78,a1x:72,a1y:14,a2:96,a2x:12,a2y:-6},junta:{a1:24,a1x:40,a1y:4,a2:-24,a2x:-40,a2y:4},
 puxa:{lean:-9,x:-26,sq:.3},empurra:{lean:9,x:26,sq:.3},espia:{lean:11,x:30,lk:16,hd:6,f2x:34},recua:{lean:-8,x:-30,f1x:-40,sq:.2},
 boca:{mb:1,a1:118,a1x:44,a1y:-20,a2:-118,a2x:-44,a2y:-20},queixo:{mb:1,a2:-128,a2x:-30,a2y:-8,hd:7,ly:-5},testa:{a2:-158,a2x:26,a2y:-120,mb:1},olhos:{mb:1,a1:150,a1x:34,a1y:-62,a2:-150,a2x:-34,a2y:-62},
 feliz:{w1:1,w2:1,el:-9,er:9,es:1.03},abreO:{w1:0,w2:0,el:0,er:0,es:1},pisca:{w2:1},susto:{w1:-.22,w2:-.22,el:-14,er:14,es:1.07,sq:-.14,y:6},triste:{el:-46,er:46,es:.93,ly:12,hy:8},desconfia:{w1:.5,w2:.5,hd:5},cansa:{w1:.7,w2:.7,hy:9,sq:.3,el:-20,er:20},curva:{hd:0,hy:34,ly:24,sq:.4,el:-34,er:34},ohh:{m:1,w1:-.15,w2:-.15},mudo:{m:0},
 pontaE:{f1x:-50,x:-14},pontaD:{f2x:50,x:14},pesD:{f2x:46,f2r:-8},junto:{f1x:0,f2x:0,f1y:0,f2y:0,f1r:0,f2r:0}
};
const resolve=list=>{let ms=300,p={},f=null,L=false;for(const a of list){if(typeof a==='number')ms=a;else if(typeof a==='function')f=a;else if(typeof a==='string')for(const w of a.split(' ')){if(!w)continue;if(w==='L')L=true;else if(poses[w])Object.assign(p,poses[w]);else throw Error('pose '+w)}else Object.assign(p,a)}return {ms,p,f,L}};
const roda=f=>{try{const r=f();r?.catch?.(()=>{})}catch(e){if(e!==t.halt&&!t.parado)console.error(e)}};
// Tells one stretch of the story. Each line: [milliseconds, 'poses', {details}, what happens when it starts].
// Lines with 'L' belong to the long version; in the short one, what they prepare is already there.
async function R(linhas){
 const keys=[],ev=[];let at=0;
 for(const l of linhas){const {ms,p,f,L}=resolve(l);if(L&&!longo){if(f){ja=true;roda(f);ja=false}continue}if(f)ev.push([at,f]);keys.push([ms*v,d>0?p:espelho(p)]);at+=ms}
 if(!keys.length)return;
 const velhas=presas;presas=[];const q=danca(keys,{de:pose,preso:presas,passo:1});for(const a of velhas)a.cancel();
 const ult=keys.reduce((o,[,p])=>Object.assign(o,p),{...pose});pose=ult;
 const cena=atual={...q,agora:0};for(const s of seguras)s.prende();
 for(const [a,f] of ev)a?juntos(wait(a).then(()=>{if(atual===cena)cena.agora=a*v;roda(f)})):roda(f);
 await q.fim;cena.agora=cena.total
}
const em=(ms,f)=>{if(ja)return roda(f);juntos(wait(ms).then(()=>roda(f)))};
// One ear alone: sx, sy size, r turn. Its drawing sits in a group while it lasts, and goes back to its place when the story ends.
let orelhas={};
function orelha(lado,para,ms=240,ease='ease-out'){
 const L=(lado===2)===(d>0)?'r':'l',o=orelhas[L]??=(n=>{const g=E('g',{class:'peca'});g.append(...n.querySelectorAll(':scope>path'));n.prepend(g);return {n,g,sx:1,sy:1,r:0}})(bunny.partes(L)[0]);
 const css=()=>({transform:`rotate(${o.r*d}deg) scale(${o.sx},${o.sy})`}),de=css();Object.assign(o,para);const velha=o.a;o.a=anim(o.g,[de,css()],{duration:ja?1:ms,easing:ease,fill:'forwards'});velha?.cancel();return fimDe(o.a)
}
const desfaz=()=>{for(const {n,g,a} of Object.values(orelhas)){a?.cancel();g.replaceWith(...g.childNodes)}orelhas={}};
// Lets go of the pose before he walks or turns by other means.
const solta=()=>{for(const a of presas)a.cancel();presas=[];pose={}};
// The whole of him: x,y place, r turn, s sx sy size, o opacity.
function eu(para,ms=300,ease='ease-in-out',h=0){
 const de={x:0,y:0,r:0,s:1,sx:1,sy:1,o:1,...eu0};eu0={...de,...para};const css=e=>({transform:`translate(${(e.x*k*d).toFixed(1)}px,${(e.y*k).toFixed(1)}px) rotate(${(e.r*d).toFixed(1)}deg) scale(${(e.s*e.sx).toFixed(3)},${(e.s*e.sy).toFixed(3)})`,opacity:e.o});
 const fr=h?wave(14,u=>{const e={};for(const c in de)e[c]=de[c]+(eu0[c]-de[c])*u;e.y-=4*h*u*(1-u);return css(e)}):[css(de),css(eu0)],a=anim(me,fr,{duration:ja?1:ms,easing:ease,fill:'forwards'}),old=eu.a;eu.a=a;old?.cancel();
 anim(sombra,[{translate:`${de.x*k*d}px 0`,scale:de.o*Math.max(.3,1+de.y/160)},{translate:`${eu0.x*k*d}px 0`,scale:eu0.o*Math.max(.3,1+eu0.y/160)}],{duration:ja?1:ms,fill:'forwards'});return juntos(ended(a))
}
// Walks inside the scene; the props stay where they are.
async function anda(x,modo='anda'){solta();const alvo=clamp(X0+d*x*k,14,innerWidth-14);await t.stride(alvo,modo);t.gait();ator={bx:(t.X-X0)/k*d,by:0};await P.look0()}
const vira=(a,ms=260)=>bunny.yaw(a*d,ms*v);
const tela=(x,y)=>[X0+x*k*d,Y0+y*k],unid=(x,y)=>[(x-X0)/k*d,(y-Y0)/k];
// Small things that fly and vanish. cor may be several letters.
const voa=(txt,n,x,y,{dx=40,dy=40,h=0,ms=700,s=1,abre=360,r=200}={})=>{if(ja)return;for(let i=0;i<n;i++){const p=pc(txt,{x,y,s}),a=(i+.5)/n*abre*Math.PI/180+rand(-.25,.25),z=rand(.6,1.1);p.vai({x:x+Math.cos(a)*dx*z,y:y-Math.sin(a)*dy*z,r:rand(-r,r),o:0,s:s*.6},ms*rand(.8,1.2),'ease-out',h);p.fim.then(()=>p.n.remove())}};
const ESTRELA='a M0 -5 1.500 -1.600 5 -1.500 2.300 .9 3.200 4.500 0 2.400 -3.200 4.500 -2.300 .9 -5 -1.500 -1.500 -1.600Z',CORACAO='#ff6f9c M0 5C-8 -1 -6 -7 -2.500 -7 -1 -7 0 -6 0 -4.500 0 -6 1 -7 2.500 -7 6 -7 8 -1 0 5Z';
const brilho=(x,y,n=5)=>voa(ESTRELA,n,x,y,{dx:20,dy:20,ms:650,s:.8}),po=(x,y,n=6,cor='d')=>voa(cor+' o0,0,3',n,x,y,{dx:18,dy:14,ms:560}),gotas=(x,y,n=6)=>voa('w e0,0,1.800,2.600',n,x,y,{dx:22,dy:22,ms:600,h:8});
// One eyebrow, for doubt.
const sobrancelha=(ms=700)=>{if(!ja)P.coreografia.sobrancelha(ms*v)};
// Runs one story from the bare stage to the bare stage.
P.encena=async(f,c,completa,ritmo=1)=>{
 longo=completa;v=ritmo;k=t.S/100;X0=t.X;Y0=t.Y;const a=tileAt(here(),t.X);d=innerWidth-t.X<150*k?-1:t.X<150*k?1:a.r-t.X>=t.X-a.l?1:-1;
 pose={};presas=[];seguras=new Set();ator=null;atual=null;eu0={};eu.a=null;ja=false;bunny.maos('a1','a2');
 const palco=()=>{const s=E('svg',{class:'solto historia teatro','aria-hidden':'true'},null);s.style.cssText=`left:${X0}px;top:${Y0}px`;return s};
 const A=palco(),B=palco();layer.insertBefore(A,px);layer.append(B);fundo=E('g',{transform:`scale(${k*d} ${k})`},A);frente=E('g',{transform:`scale(${k*d} ${k})`},B);
 try{
  await f(c,longo);
  // Whatever is still on stage leaves with a short fade, and he goes back to himself.
  const resta=[];for(const n of me.querySelectorAll('.na-mao'))resta.push(n);anim(A,[{opacity:1},{opacity:0}],{duration:160,fill:'forwards'});anim(B,[{opacity:1},{opacity:0}],{duration:160,fill:'forwards'});for(const n of resta)anim(n,[{opacity:1},{opacity:0}],{duration:160,fill:'forwards'});
  for(const l in orelhas)orelha((l==='r')===(d>0)?2:1,{sx:1,sy:1,r:0},170);
  await R([[180,'neutro']]);if(eu0.x){t.place(t.X+eu0.x*k*d,t.Y)}
 }finally{for(const n of [A,B])n.remove();solta();eu.a?.cancel();desfaz();for(const a of sombra.getAnimations())a.cancel();seguras.clear()}
};
P.roteiro={R,pc,tx,letra,roupa,em,eu,orelha,anda,vira,solta,tela,unid,voa,brilho,po,gotas,sobrancelha,rand,pick,wave,clamp,wait,t,P,ESTRELA,CORACAO,cores,get d(){return d},get k(){return k},get longo(){return longo},sin:a=>Math.sin(a*2*Math.PI),cos:a=>Math.cos(a*2*Math.PI)};
}
