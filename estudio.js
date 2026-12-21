'use strict';
// Movement toolkit shared by the stroll and by the weather panel.
const estudio=layer=>{
const me=$('#mascote'),halt=Symbol('halt'),active=new Set(),G=1900,SIDE=64;
const px=el('div',null,'px'),py=el('div',null,'py'),sombra=el('div',null,'sombra');
px.append(py);py.append(sombra);layer.append(px);layer.setAttribute('aria-hidden','true');
let ctl=new AbortController(),loops=[],gaitName='';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),cubic=(...p)=>'cubic-bezier('+p+')',rise=cubic(.33,.67,.67,1),drop=cubic(.33,0,.67,.33);
const poses=(list,ease='ease-in-out')=>list.map(p=>({transform:p||'none',easing:ease}));
const wave=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n)),sin=t=>Math.sin(t*2*Math.PI),cos=t=>Math.cos(t*2*Math.PI);
const t={me,px,py,sombra,halt,clamp,cubic,rise,drop,poses,wave,sin,cos,X:0,Y:0,S:48,dir:1,ritmo:1,preso:new Set(),
 rand:(a,b)=>a+Math.random()*(b-a),pick:list=>list[Math.floor(Math.random()*list.length)],
 get parado(){return ctl.signal.aborted},get sinal(){return ctl.signal},
 novo(){ctl=new AbortController()},
 para(){ctl.abort(halt);for(const a of [...active])a.cancel();loops=[];gaitName=''},
 anim(node,frames,options){
  if(ctl.signal.aborted)throw halt;
  const a=node.animate(frames,options),end=()=>active.delete(a);
  // A held pose stays on the list, so an interruption also undoes it.
  active.add(a);a.oncancel=end;if(options.fill!=='forwards')a.finished.then(end,end);else a.finished.catch(end);return a;
 },
 ended:a=>a.finished.catch(()=>{throw halt}),
 wait:ms=>new Promise((ok,no)=>{
  const s=ctl.signal;if(s.aborted)return no(halt);
  const cut=()=>{clearTimeout(id);no(halt)},id=setTimeout(()=>{s.removeEventListener('abort',cut);ok()},ms);
  s.addEventListener('abort',cut,{once:true});
 }),
 // Like act, but leaves alone an arm that is holding something.
 mexe(name,...o){return t.preso.has(name)?undefined:t.act(name,...o)},
 act(name,list,duration,options){let a;for(const n of bunny.partes(name))a=t.anim(n,poses(list),{duration,...options});return a},
 place(x,y){t.X=x;t.Y=y;px.style.transform=`translateX(${x}px)`;py.style.transform=`translateY(${y}px)`},
 vira(d,ms=280){t.dir=d||t.dir;return bunny.yaw(t.dir*SIDE,ms)},
 frente:(ms=300)=>bunny.yaw(0,ms),
 say:async(name,ms)=>{bunny(name,true);await t.wait(ms)},
 // Objects come from one small file of drawings.
 objeto(name,w,h,parent=layer,css=''){
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS(s.namespaceURI,'use');
  u.setAttribute('href','objetos.svg#'+name);s.append(u);s.setAttribute('class','obj');s.style.cssText=`width:${w}px;height:${h}px;`+css;parent.append(s);return s;
 },
 // Same drawings, held by a part of the body. Units are those of the mascot.
 segura(part,name,x,y,w,h,turn=''){
  const ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g'),u=document.createElementNS(ns,'use');u.setAttribute('href','objetos.svg#'+name);
  for(const [k,v] of Object.entries({x,y,width:w,height:h}))u.setAttribute(k,v);
  g.setAttribute('class','na-mao');if(turn)g.setAttribute('transform',turn);g.append(u);(part.nodeType?part:bunny.partes(part)[0]).append(g);return g;
 },
 solta(){for(const n of me.querySelectorAll('.na-mao'))n.remove();t.preso.clear();bunny.maos()},
 zera(){t.para();t.solta();bunny.zera();me.classList.remove('le','dorme');me.style.cssText='';px.style.cssText='';sombra.style.cssText='';
  for(const n of [...layer.querySelectorAll('.obj,.solto')])n.remove();for(const n of bunny.partes('eyes'))n.style.translate='';bunny.partes('face')[0].style.translate=''}
};
// A foot stays on the ground while it pushes, then swings ahead. Sampled, so no pose is guessed.
const foot=(d,A,L,duty,tilt)=>wave(16,u=>{
 if(u<duty){const v=u/duty,r=v<.18?-.5*(1-v/.18):v>.62?(v-.62)/.38:0;return `translateX(${(d*A*(1-2*v)).toFixed(1)}px) rotate(${(d*tilt*r).toFixed(1)}deg)`}
 const v=(u-duty)/(1-duty),e=(1-Math.cos(v*Math.PI))/2;return `translate(${(d*A*(2*e-1)).toFixed(1)}px,${(-L*Math.sin(v*Math.PI)).toFixed(1)}px) rotate(${(d*tilt*(1-1.5*e)).toFixed(1)}deg)`;
});
const deg=(n,f)=>wave(n,u=>`rotate(${f(u).toFixed(1)}deg)`);
const gaits={
 anda:d=>({p1:[foot(d,56,30,.58,24),0],p2:[foot(d,56,30,.58,24),.5],
  all:[wave(16,u=>`translateY(${(-5+5*cos(2*u+.08)).toFixed(1)}px) rotate(${(d*2.2+sin(u)).toFixed(1)}deg)`),0],
  top:[wave(16,u=>`translateY(${(3*cos(2*u-.14)).toFixed(1)}px) rotate(${(d*1.6*sin(2*u-.16)).toFixed(1)}deg)`),0],
  l:[deg(16,u=>-d*5+5*sin(2*u-.3)),0],r:[deg(16,u=>-d*5+5*sin(2*u-.36)),0],a1:[deg(16,u=>d*27*cos(u)),0],a2:[deg(16,u=>-d*27*cos(u)),0],tail:[wave(16,u=>`translateX(${(5*sin(2*u)).toFixed(1)}px)`),0]}),
 corre:d=>({p1:[foot(d,88,62,.34,50),0],p2:[foot(d,88,62,.34,50),.5],
  all:[wave(16,u=>`translateY(${(-13-13*cos(2*u+.34)).toFixed(1)}px) rotate(${(d*10+1.5*sin(2*u)).toFixed(1)}deg)`),0],top:[deg(16,u=>-d*5+2*sin(2*u-.2)),0],
  l:[deg(16,u=>-d*34+8*sin(2*u-.25)),0],r:[deg(16,u=>-d*37+8*sin(2*u-.34)),0],a1:[deg(16,u=>d*(62*cos(u)-14)),0],a2:[deg(16,u=>d*(-62*cos(u)-14)),0],tail:[wave(16,u=>`translateY(${(7*sin(2*u)).toFixed(1)}px)`),0]}),
 // Bunny hops: both feet together, 24% of the time on the ground.
 saltita:d=>{const g=.24,air=u=>(u-g)/(1-g);return {
  all:[wave(20,u=>{if(u<g){const q=Math.sin(u/g*Math.PI);return `scale(${(1+.09*q).toFixed(3)},${(1-.15*q).toFixed(3)})`}const v=air(u);return `translateY(${(-300*v*(1-v)).toFixed(1)}px) rotate(${(d*9*Math.cos(v*Math.PI)*-1).toFixed(1)}deg) scale(${(1-.04*Math.sin(v*Math.PI)).toFixed(3)},${(1+.06*Math.sin(v*Math.PI)).toFixed(3)})`}),0],
  p1:[deg(20,u=>u<g?0:d*46*Math.sin(air(u)*2*Math.PI)*(air(u)<.5?1:.7)),0],p2:[deg(20,u=>u<g?0:d*40*Math.sin(air(u)*2*Math.PI-.35)*(air(u)<.5?1:.7)),0],
  a1:[deg(20,u=>u<g?d*20:-d*62*Math.sin(air(u)*Math.PI)),0],a2:[deg(20,u=>u<g?d*20:-d*70*Math.sin(air(u)*Math.PI)),0],
  l:[deg(20,u=>u<g?-d*6:-d*(30*Math.cos(air(u)*Math.PI)+4)),0],r:[deg(20,u=>u<g?-d*6:-d*(34*Math.cos(air(u)*Math.PI-.3)+4)),0]}},
 skate:d=>({all:[wave(8,u=>`translateY(${(6+4*cos(u)).toFixed(1)}px) rotate(${(d*5+2*sin(u)).toFixed(1)}deg)`),0],p1:[[`translateX(${-d*44}px) rotate(${d*8}deg)`,`translateX(${-d*44}px) rotate(${d*8}deg)`],0],p2:[[`translateX(${d*44}px) rotate(${-d*8}deg)`,`translateX(${d*44}px) rotate(${-d*8}deg)`],0],
  a1:[deg(8,u=>64+8*sin(u)),0],a2:[deg(8,u=>-64+8*sin(u-.2)),0],l:[deg(8,u=>-d*24+5*sin(u)),0],r:[deg(8,u=>-d*27+5*sin(u-.15)),0]}),
 corda:()=>({a1:[['translateX(-44px) rotate(122deg)','translateX(-44px) translateY(-14px) rotate(130deg)','translateX(-44px) rotate(122deg)'],0],a2:[['translateX(44px) translateY(-14px) rotate(-130deg)','translateX(44px) rotate(-122deg)','translateX(44px) translateY(-14px) rotate(-130deg)'],0],p1:[['rotate(11deg)','rotate(-7deg)','rotate(11deg)'],0],p2:[['rotate(7deg)','rotate(-11deg)','rotate(7deg)'],0],l:[['rotate(-14deg)','rotate(-8deg)','rotate(-14deg)'],0],r:[['rotate(14deg)','rotate(8deg)','rotate(14deg)'],0]}),
 senta:()=>({p1:[deg(12,u=>11*cos(u)),0],p2:[deg(12,u=>-11*cos(u)),0],top:[deg(12,u=>2.4*sin(u)),0],l:[deg(12,u=>3*sin(u-.2)),0],r:[deg(12,u=>3*sin(u-.25)),0]}),
 treme:()=>({all:[wave(6,u=>`translateX(${(4.5*sin(u)).toFixed(1)}px)`),0],l:[deg(6,u=>-16+4*sin(u-.2)),0],r:[deg(6,u=>16+4*sin(u-.2)),0]})
};
const beat={anda:520,corre:340,saltita:520,skate:900,corda:900,senta:1500,treme:130};
// Changing pace never jumps: each part travels from where it is to where the new cycle will be.
t.gait=(name='',d=t.dir,ms=beat[name])=>{
 const id=name&&name+d+Math.round(ms);if(id===gaitName)return;gaitName=id;
 const from=new Map(loops.map(a=>[a.effect.target,getComputedStyle(a.effect.target).transform]));
 for(const a of loops)a.cancel();loops=[];
 const next=new Map();
 if(name)for(const [part,[frames,phase]] of Object.entries(gaits[name](d)))if(!t.preso.has(part))for(const n of bunny.partes(part)){
  loops.push(t.anim(n,poses(frames,frames.length>4?'linear':'ease-in-out'),{duration:ms,iterations:Infinity,delay:-ms*phase}));
  next.set(n,frames[Math.round(((130/ms+phase)%1)*(frames.length-1))]);
 }
 for(const n of new Set([...from.keys(),...next.keys()]))t.anim(n,[{transform:from.get(n)||'none'},{transform:next.get(n)||'none'}],{duration:name?130:180,easing:'ease-out'});
};
// Straight move on the ground. The pace comes from the length of the step, so feet do not slide.
t.stride=async(x,mode='anda',last=true)=>{
 const gap=Math.abs(x-t.X);if(gap<2)return;
 const d=Math.sign(x-t.X),k=t.S/640,x0=t.X;t.vira(d);
 if(mode==='saltita'){
  const n=Math.max(1,Math.round(gap/(t.S*1.15))),ms=beat.saltita;t.gait(mode,d);
  const frames=[];for(let i=0;i<n;i++)frames.push({transform:`translateX(${x0+(x-x0)*i/n}px)`,offset:i/n},{transform:`translateX(${x0+(x-x0)*i/n}px)`,offset:(i+.2)/n});
  frames.push({transform:`translateX(${x}px)`,offset:1});t.place(x,t.Y);t.anim(sombra,[{opacity:1},{opacity:1,offset:.2},{opacity:.35,offset:.6},{opacity:1}],{duration:ms,iterations:n});
  return t.ended(t.anim(px,frames,{duration:n*ms}));
 }
 const speed={anda:34*t.ritmo,corre:205,skate:190}[mode]*t.S/48;
 t.gait(mode,d,mode==='anda'?2*56*k/(.58*speed)*1000:undefined);
 t.place(x,t.Y);
 await t.ended(t.anim(px,[{transform:`translateX(${x0}px)`},{transform:`translateX(${x}px)`}],{duration:gap/speed*1000*(last?1.12:1),easing:last?cubic(.3,.3,.65,1):'linear'}));
};
// A real parabola: the time in the air comes from the height.
t.salto=async(x,y,h=26,{light=false,grow,spin,keep=false}={})=>{
 const {X:x0,Y:y0}=t,peak=Math.min(y0,y)-h,up=Math.sqrt(2*(y0-peak)/G)*1000,down=Math.sqrt(2*(y-peak)/G)*1000,ms=up+down,d=Math.sign(x-x0)||t.dir;
 if(!keep)t.vira(d,200);
 if(!light){t.gait();t.mexe('a1',['',`rotate(${d*46}deg)`],170);t.mexe('a2',['',`rotate(${d*46}deg)`],170);await t.ended(t.act('all',['','scale(1.11,.82)'],170))}
 t.place(x,y);
 t.anim(px,[{transform:`translateX(${x0}px)`},{transform:`translateX(${x}px)`}],{duration:ms});
 if(grow){me.style.scale=grow[1];t.anim(me,[{scale:grow[0]},{scale:grow[1]}],{duration:ms,easing:'ease-in-out'})}
 if(spin)t.anim(me,[{rotate:'0deg'},{rotate:spin*360+'deg'}],{duration:ms,easing:cubic(.3,.1,.5,1)});
 t.anim(sombra,[{opacity:.2},{opacity:0},{opacity:0},{opacity:.8}],{duration:ms});
 if(!light){
  t.act('all',[`scale(.94,1.09) rotate(${6*d}deg)`,`rotate(${2*d}deg)`,`scale(.97,1.05) rotate(${-4*d}deg)`],ms);
  t.act('p1',[`rotate(${34*d}deg)`,`translateY(-16px) rotate(${20*d}deg)`,`rotate(${-16*d}deg)`],ms);t.act('p2',[`rotate(${22*d}deg)`,`translateY(-18px) rotate(${-18*d}deg)`,`rotate(${-24*d}deg)`],ms);
  t.mexe('a1',[`rotate(${-40*d}deg)`,`rotate(${-104*d}deg)`,`rotate(${-60*d}deg)`],ms);t.mexe('a2',[`rotate(${-50*d}deg)`,`rotate(${-118*d}deg)`,`rotate(${-70*d}deg)`],ms);
  t.act('l',[`rotate(${-30*d}deg)`,`rotate(${-6*d}deg)`,`rotate(${16*d}deg)`],ms);t.act('r',[`rotate(${-34*d}deg)`,`rotate(${-8*d}deg)`,`rotate(${20*d}deg)`],ms);
 }
 await t.ended(t.anim(py,[{transform:`translateY(${y0}px)`,easing:rise},{transform:`translateY(${peak}px)`,offset:up/ms,easing:drop},{transform:`translateY(${y}px)`}],{duration:ms}));
 return down;
};
t.amassa=(force=1)=>{
 const d=t.dir;t.act('all',[`scale(${1+.11*force},${1-.16*force})`,`scale(${1-.035*force},${1+.045*force})`,''],300);
 t.act('l',[`rotate(${18*force*d}deg)`,`rotate(${-9*force*d}deg)`,''],430);t.act('r',[`rotate(${22*force*d}deg)`,`rotate(${-11*force*d}deg)`,''],470);
};
// Follows a list of points. Each one is [x, y, tilt].
t.voa=(points,ms,ease='linear')=>{
 const [x,y]=points.at(-1);t.place(x,y);
 t.anim(px,points.map(p=>({transform:`translateX(${p[0]}px)`})),{duration:ms,easing:ease});
 if(points[0].length>2)t.anim(me,points.map(p=>({rotate:(p[2]||0)+'deg'})),{duration:ms,easing:ease});
 return t.ended(t.anim(py,points.map(p=>({transform:`translateY(${p[1]}px)`})),{duration:ms,easing:ease}));
};
t.part=(node,frames,ms,options)=>t.anim(node,frames,{duration:ms,fill:'forwards',...options});
return t;
};
