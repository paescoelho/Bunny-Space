'use strict';
// Choreography: a list of key poses becomes one movement for the whole body.
// Every limb comes from the same clock. The feet are solved from the ground up: whatever the trunk does,
// a foot that carries weight stays where it landed.
{
const P=bunny.palco,{t,layer,tileAt,here}=P,{anim,ended,me,sombra,clamp}=t,NS='http://www.w3.org/2000/svg';
// Units are those of the drawing: he is 640 tall. Positive x goes to the right of the screen.
// x,y trunk; lean degrees; sq knees bent; f1,f2 feet [x, height, turn]; a1,a2 arms [direction, x, y], 0 hangs, 90 points right;
// hd head tilt; hy head height; lk,ly face; el,er ears; w1,w2 eyes closed; m mouth; tail; p,q,o free, for props.
const zero={x:0,y:0,lean:0,sq:0,f1x:0,f1y:0,f1r:0,f2x:0,f2y:0,f2r:0,a1:-24,a1x:0,a1y:0,a2:24,a2x:0,a2y:0,hd:0,hy:0,lk:0,ly:0,el:0,er:0,es:1,w1:0,w2:0,m:0,tail:0,p:0,q:0,o:0,mb:0};
const smooth=u=>u*u*(3-2*u),part=(u,a,b)=>clamp((u-a)/(b-a),0,1);
// The foot lands first, the weight comes after it, the hands overshoot a little and the head arrives last.
const warp={f:u=>smooth(part(u,0,.62)),x:u=>smooth(part(u,.16,.92)),a:u=>{const v=part(u,.04,.9),s=1.25;return 1+(s+1)*(v-1)**3+s*(v-1)**2},h:u=>smooth(part(u,.14,1)),n:smooth};
const kind=k=>k[0]==='f'?'f':k==='x'||k==='y'||k==='lean'||k==='sq'?'x':k[0]==='a'?'a':k[0]==='h'||k[0]==='l'?'h':'n';
const DEG=Math.PI/180,mul=(m,n)=>[m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]];
const T=(x,y)=>[1,0,0,1,x,y],R=a=>{const c=Math.cos(a*DEG),s=Math.sin(a*DEG);return [c,s,-s,c,0,0]},S=(x,y)=>[x,0,0,y,0,0],M=(...l)=>l.reduce(mul),css=m=>'matrix('+m.map(n=>+n.toFixed(4)).join()+')';
// keys: [milliseconds since the last key, pose]. What a key does not name stays as it was.
// slide: feet that go along the ground instead of stepping. Props: [[node, pose => transform or {opacity…}]].
// de: the pose to start from. preso: keeps the last pose until the next movement; they are cancelled by whoever asked.
function danca(keys,{props=[],orelhas=1,escala=1,passo=1,de,preso}={}){
 const list=[{at:0,...zero,...de}];let at=0;
 for(const [ms,pose] of keys)list.push({...list.at(-1),slide:'',...pose,at:at+=ms});
 const total=at,n=Math.max(8,Math.round(total/25)),frames=[];let i=1;
 const alturas=list.map((k,j)=>j?['f1','f2'].map(f=>{const d=Math.abs(k[f+'x']-list[j-1][f+'x']);return d>6&&!String(k.slide).includes(f)?clamp(d*.34,16,44)*passo:0}):[0,0]);
 for(let s=0;s<=n;s++){
  const now=total*s/n;while(i<list.length-1&&now>list[i].at)i++;
  const a=list[i-1],b=list[i],u=clamp((now-a.at)/Math.max(1,b.at-a.at),0,1),o={};
  for(const k in zero)o[k]=a[k]+(b[k]-a[k])*warp[kind(k)](u);
  const v=part(u,0,.62);o.f1y+=alturas[i][0]*Math.sin(v*Math.PI);o.f2y+=alturas[i][1]*Math.sin(v*Math.PI);
  // A paw that passes in front of him goes under the mouth, never over it.
  const baixo=(y,v)=>y+Math.max(0,14-y)*smooth(part(v,26,60))*(1-o.mb);o.a1y=baixo(o.a1y,o.a1);o.a2y=baixo(o.a2y,-o.a2);
  for(const k of ['x','f1x','f2x'])o[k]*=escala;frames.push(o)
 }
 // The tips of the ears feel the body 80 ms later.
 const late=Math.max(1,Math.round(80/(total/n)));
 frames.forEach((o,j)=>{const b=frames[Math.max(0,j-late)],c=frames[Math.max(0,j-late*2)];o.lag=clamp(((b.x-o.x)*.34+(c.x-b.x)*.2+(b.lean-o.lean)*1.1+(b.hd-o.hd)*.7)*orelhas,-30,30);o.sag=clamp((b.y-o.y)*.16+(o.sq-b.sq)*22,-14,14)});
 const opt=preso?{duration:total,fill:'forwards'}:{duration:total},toca=(node,fr)=>{const a=anim(node,fr,opt);preso?.push(a)},run=(name,f)=>{for(const node of bunny.partes(name))toca(node,frames.map(o=>({transform:f(o)})))};
 const corpo=o=>M(T(o.x,-o.y),R(o.lean),S(1+.1*o.sq,1-.17*o.sq));
 // Where each hand is, measured from the ground under him, for whatever he is holding.
 for(const o of frames){const c=corpo(o);for(const [f,side] of [['1',-1],['2',1]]){const a=o['a'+f]*DEG,m=mul(c,T(side*110+o[`a${f}x`]+96*Math.sin(a),-154+o[`a${f}y`]+96*Math.cos(a)));o['m'+f]=[m[4],m[5]]}}
 run('all',o=>css(corpo(o)));
 for(const [f,side] of [['1',-1],['2',1]]){
  const ax=side*72,k=`f${f}`;
  run('p'+f,o=>css(M(T(-ax,92),S(1/(1+.1*o.sq),1/(1-.17*o.sq)),R(-o.lean),T(-o.x,o.y),T(ax+o[k+'x'],-92-o[k+'y']),R(o[k+'r']))));
  // The arm is given by where it points on the screen, and it can leave the shoulder a little.
  run('a'+f,o=>`rotate(${side*24}deg) translate(${o['a'+f+'x'].toFixed(1)}px,${o['a'+f+'y'].toFixed(1)}px) rotate(${(-o['a'+f]).toFixed(1)}deg)`)
 }
 run('top',o=>`translate(${(o.lean*-.6).toFixed(1)}px,${o.hy.toFixed(1)}px) rotate(${(o.hd-o.lean*.35).toFixed(2)}deg)`);
 run('face',o=>`translate(${o.lk.toFixed(1)}px,${o.ly.toFixed(1)}px)`);
 run('l',o=>`rotate(${(o.el+o.lag+o.sag).toFixed(1)}deg) scaleY(${o.es.toFixed(3)})`);run('r',o=>`rotate(${(o.er+o.lag-o.sag).toFixed(1)}deg) scaleY(${o.es.toFixed(3)})`);
 run('e1',o=>`scaleY(${(1-.92*o.w1).toFixed(3)})`);run('e2',o=>`scaleY(${(1-.92*o.w2).toFixed(3)})`);
 run('x',o=>`scale(${(1+.35*o.m).toFixed(3)},${(1+.5*o.m).toFixed(3)})`);run('tail',o=>`translate(${(o.lag*.5).toFixed(1)}px,${o.tail.toFixed(1)}px)`);
 // The shadow stays under the feet that are on the ground.
 const px=t.S/640;toca(sombra,frames.map(o=>{const l=1/(1+o.f1y/14),r=1/(1+o.f2y/14),mid=(o.f1x*l+o.f2x*r)/(l+r);return {transform:`translateX(${(mid*px).toFixed(2)}px) scaleX(${(1+Math.abs(o.f2x-o.f1x)/420-o.y/500).toFixed(3)})`,opacity:clamp(1-o.y/260,.2,1)}}),opt);
 for(const [node,f] of props)if(node)toca(node,frames.map(o=>{const r=f(o);return typeof r==='string'?{transform:r}:r}));
 const fim=ended(anim(me,[{outlineOffset:0},{outlineOffset:0}],{duration:total}));return preso?{fim,frames,total}:fim;
}
// Same poses, seen in a mirror.
const espelho=pose=>{const o={},neg=/^(x|lean|f[12]x|f[12]r|a[12]|a[12]x|hd|lk|e[lr])$/;for(const [k,v] of Object.entries(pose)){const m=k.replace(/^([fa])([12])/,(_,c,d)=>c+(3-d)).replace(/^el$/,'er_').replace(/^er$/,'el_').replace('_','').replace(/^w([12])$/,(_,d)=>'w'+(3-d));o[m]=neg.test(k)&&typeof v==='number'?-v:k==='slide'?v.replace(/[12]/g,d=>3-d):v}return o};
// How far he can go to each side without leaving the card.
const folga=(precisa=150)=>{const a=tileAt(here(),t.X),r=Math.min(t.X-a.l,a.r-t.X)-t.S*.2;return clamp(r/(precisa*t.S/640),.35,1)};
// Drawings of the stories. They live in a file of their own.
const usa=name=>{const u=document.createElementNS(NS,'use');u.setAttribute('href','historias.svg#'+name);return u};
const figura=(name,w,h,x,y,{parent=layer,atras=false,origem='50% 100%',css=''}={})=>{const s=document.createElementNS(NS,'svg');s.append(usa(name));s.setAttribute('class','obj historia');s.setAttribute('aria-hidden','true');s.style.cssText=`width:${w}px;height:${h}px;left:${x-w/2}px;top:${y-h}px;transform-origin:${origem};${css}`;atras?parent.prepend(s):parent.append(s);return s};
// Worn by him: the same units of the body. Where: 'maos' in front of everything, 'cabeca' on the head, or a limb.
const veste=(onde,name,x,y,w,h,turn='')=>{
 const g=document.createElementNS(NS,'g'),u=usa(name),pai=onde==='maos'?me.querySelector('.y-hands'):onde==='cabeca'?me.querySelector('.y-top'):onde==='rosto'?me.querySelector('.m-face'):bunny.partes(onde)[0];
 for(const [k,v] of Object.entries({x,y,width:w,height:h}))u.setAttribute(k,v);g.setAttribute('class','na-mao');if(turn)g.setAttribute('transform',turn);const i=document.createElementNS(NS,'g');i.append(u);g.append(i);pai.append(g);return i
};
// One raised eyebrow. He has none of his own, so it is a stroke that comes and goes.
const sobrancelha=(ms=700)=>{const g=document.createElementNS(NS,'g'),p=document.createElementNS(NS,'path');g.setAttribute('class','na-mao');p.setAttribute('d','M252 284q34-30 72-8');p.setAttribute('class','m-ink');p.setAttribute('stroke-width','14');p.setAttribute('fill','none');g.append(p);me.querySelector('.m-face').append(g);anim(p,[{transform:'translateY(24px)',opacity:0},{transform:'translateY(-6px)',opacity:1,offset:.18},{transform:'none',opacity:1,offset:.8},{transform:'translateY(10px)',opacity:0}],{duration:ms}).finished.then(()=>g.remove(),()=>g.remove())};
P.coreografia={danca,espelho,folga,figura,veste,usa,sobrancelha,zero};
}
