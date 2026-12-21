'use strict';
// Fifty more scenes. Each one plays with something that is on the screen and leaves it as it was.
// Here: what they share and when each one is possible. The scenes are in cenas/, ten in each file.
{
const {t,layer,corda,go,along,leap,land,look0,watch,puff,nudge,tileAt,inside,air,pitch,pace,sits,rises,popOut,clipAt,rope,ropeUp,here,grounds,linhas,linha,mouse,entra}=bunny.palco;
const {me,px,py,sombra,halt,clamp,cubic,rise,drop,rand,pick,wave,sin,cos,act,anim,part,ended,wait,say,gait,place,vira,frente,objeto,segura}=t;

// --- What is on the screen ---
const seen=s=>{const n=typeof s==='string'?$(s):s;return n?.checkVisibility?.()&&n.getClientRects().length?n:null},box=n=>n.getBoundingClientRect(),mid=r=>[r.x+r.width/2,r.y+r.height/2];
const todos=()=>linhas().flatMap(row=>row.tiles.map(tile=>({row,tile})));
const icone=tile=>tile.node?.querySelector('i'),peca=tile=>options().mini?icone(tile):tile.node;
// Walks to the middle of one of the nearest cards.
async function ate(ok=()=>true){
 const list=todos().filter(ok).sort((a,b)=>Math.abs((a.tile.l+a.tile.r)/2-t.X)+2*Math.abs(a.row.y-t.Y)-Math.abs((b.tile.l+b.tile.r)/2-t.X)-2*Math.abs(b.row.y-t.Y));if(!list.length)throw halt;const {row,tile}=pick(list.slice(0,9)),x=(tile.l+tile.r)/2;
 await go(row,x,pace(x));look0();await wait(140);return {row,tile,x:t.X,i:icone(tile),n:peca(tile)};
}
// The buttons under the header are a small platform of their own.
const barra=()=>{const list=[...document.querySelectorAll('#barra button')].filter(seen),tiles=list.map(node=>{const r=box(node);return {node,l:r.left,r:r.right,y:r.top}});return {y:Math.max(...tiles.map(o=>o.y)),tiles}};
async function sobe(node){
 const b=barra(),tile=b.tiles.find(o=>o.node===node)||pick(b.tiles.slice(0,4)),x=(tile.l+tile.r)/2;await go(linhas()[0],x,pace(x));await leap(x,b,20);return {b,tile};
}
async function desce(){const g=grounds().find(o=>o.y>=t.Y-4)||grounds().at(-1);await leap(inside(tileAt(g,t.X),t.X),g,16);look0()}
// Walks on the line above the news, not far from here.
async function naLinha(min=60,room=0){const g=linha();if(!g)throw halt;const [a]=g.tiles,x=clamp(t.X+pick([-1,1])*rand(0,200),a.l+min,a.r-min-room);await go(g,x,pace(x));look0();return g}

// --- Props ---
const fora=n=>()=>n.remove();
const dom=(cls,css,parent=layer)=>{const d=el('div',null,'solto '+cls);d.style.cssText=css;parent.append(d);return d};
// Standing on a point of the window, or going along with him.
const poe=(name,w,h,x,y,css='')=>objeto(name,w,h,layer,`left:${x-w/2}px;top:${y-h}px;transform-origin:50% 100%;`+css);
const leva=(name,w,h,x,up,css='')=>objeto(name,w,h,py,`left:${x-w/2}px;bottom:${up}px;`+css);
const surge=(n,ms=260)=>ended(part(n,[{scale:0},{scale:1.15,offset:.7},{scale:1}],ms));
const some=async(n,ms=220)=>{await ended(part(n,[{opacity:1,scale:1},{opacity:0,scale:.3}],ms));n.remove()};
const trilha=(n,pts,ms,o)=>{const f=pts.map(p=>({transform:`translate(${p[0]}px,${p[1]}px) rotate(${p[2]||0}deg)`}));n.style.transform=f.at(-1).transform;return anim(n,f,{duration:ms,...o})};
const arco=(a,b,h,turn=0,n=18)=>wave(n,u=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-4*h*u*(1-u),turn*u]);
const bola=(s=t.S*.3,color='',parent=layer)=>dom('bola',`width:${s}px;height:${s}px;margin:${-s/2}px;${color&&'background-color:'+color}`,parent);
const tons=['#64e4c9','#ffc577','#98bcff','#f9a9dc','#ffe58a'];
const nota=(x,y)=>{const s=t.S*.4,n=objeto('nota',s,s,layer,`left:${x-s/2}px;top:${y-s}px;color:${pick(tons)}`),d=rand(-18,18);part(n,[{transform:'scale(.3)',opacity:0},{transform:`translate(${d*.4}px,-12px) rotate(${d}deg)`,opacity:1,offset:.25},{transform:`translate(${d}px,-52px) rotate(${-d}deg)`,opacity:0}],1200,{easing:'ease-out'}).finished.then(fora(n),fora(n))};
const faisca=(x,y,n=5)=>{for(let i=0;i<n;i++){const s=rand(.16,.3)*t.S,k=objeto('estrela',s,s,layer,`left:${x-s/2}px;top:${y-s/2}px`),a=i/n*6.28+rand(-.3,.3),r=rand(16,40);part(k,[{transform:'scale(0)'},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(1) rotate(60deg)`,offset:.5},{transform:`translate(${Math.cos(a)*r*1.3}px,${Math.sin(a)*r*1.3}px) scale(0) rotate(120deg)`}],rand(600,900)).finished.then(fora(k),fora(k))}};
const anel=(x,y,r=60)=>{const d=dom('anel',`left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px`);part(d,[{transform:'scale(.3)',opacity:.8},{transform:'scale(1.5)',opacity:0}],900,{easing:'ease-out'}).finished.then(fora(d),fora(d))};
const gota=(x,y,fall=t.S,parent=layer)=>{const d=dom('gota',`left:${x}px;top:${y}px`,parent);part(d,[{transform:'none'},{transform:`translateY(${fall}px)`}],420,{easing:'ease-in'}).finished.then(fora(d),fora(d))};
// Three stars around a dizzy head.
const zonzo=ms=>{const s=t.S*.22;for(let i=0;i<3;i++){const k=leva('estrela',s,s,0,t.S*.9);part(k,wave(24,u=>({transform:`translate(${t.S*.42*cos(2*u+i/3)}px,${t.S*.1*sin(2*u+i/3)}px)`,opacity:sin(2*u+i/3)>-.2?1:.35})),ms).finished.then(fora(k),fora(k))}act('top',wave(12,u=>`rotate(${(7*sin(2*u)).toFixed(1)}deg)`),ms)};
// A picture of a logo that can leave its card.
const copia=(i,w)=>{const c=i.cloneNode(true);c.classList.add('copia');c.style.width=c.style.height=w+'px';c.style.fontSize=w*.42+'px';return c};
const esconde=n=>anim(n,[{opacity:0},{opacity:0}],{duration:6e4});

// --- Body ---
// Holds a pose and gives back a function that lets it go softly.
const fica=(o,ms=240)=>{const list=Object.entries(o).map(([k,v])=>[bunny.partes(k)[0],act(k,['',v],ms,{fill:'forwards'})]);return (ms=200)=>{for(const [n,a] of list){const from=getComputedStyle(n).transform;a.cancel();anim(n,[{transform:from},{transform:'none'}],{duration:ms,easing:'ease-out'})}}};
const CIMA={a1:'translateX(46px) rotate(164deg)',a2:'translateX(-46px) rotate(-164deg)'},ABRE={a1:'rotate(66deg)',a2:'rotate(-66deg)'},FRENTE={a1:'rotate(-58deg)',a2:'rotate(58deg)'};
// Starts something without waiting. An interruption of the scene is not an error here.
const junto=p=>{p.catch(()=>{});return p};
const depois=(ms,f)=>{wait(ms).then(f).catch(()=>{})};
const pulso=(n,ms=300)=>nudge(n,['','scale(.9)','scale(1.07)',''],ms);
const pulinho=async(h=16)=>{await leap(t.X,here().y===t.Y?here():air(t.Y),h,{light:true})};
const lado=(x,g=here())=>{const a=tileAt(g,t.X);return x>(a.l+a.r)/2?-1:1};
const cabeca=()=>t.Y-t.S*.95;

// --- What each scene needs before it can be chosen ---
const L=()=>linhas().length>0,N=()=>!!linha(),R=()=>L()&&!!seen('time'),B=()=>L()&&!!seen('#barra')&&barra().y<linhas()[0].y-10,C=()=>L()&&!!seen('#clima');

bunny.palco.kit={box,junto,faisca,fica,CIMA,depois,anel,mid,bola,trilha,surge,arco,some,seen,barra,sobe,desce,nota,dom,todos,icone,FRENTE,ate,pulso,gota,lado,esconde,cabeca,ABRE,zonzo,leva,peca,copia,poe,L,fora,naLinha,N,tons,pulinho};
entra({cabecada:['relogio',R],
 sino:['relogio',R],
 cesta:['relogio',R],
 estica:['nome',()=>B()&&!!seen('.marca')],
 piano:['barra',B],
 bronze:['barra',()=>B()&&!!seen('#theme')],
 mais:['barra',()=>B()&&!!seen('#add')],
 pasta:['barra',()=>B()&&!!seen('#folderAdd')],
 empurraAba:['barra',()=>B()&&!!seen('#spaces .active')],
 nuvenzinha:['tempo',C]},'cenas/1.js');
entra({solBola:['tempo',C],
 gangorra:['logo',L],
 trampolim:['logo',L],
 esteira:['logo',L],
 barril:['logo',L],
 dupla:['logo',L],
 lustra:['logo',L],
 bateria:['logo',L],
 domino:['logo',()=>linhas().some(r=>r.tiles.length>2)],
 ola:['logo',()=>todos().length>3]},'cenas/2.js');
entra({foto:['logo',L],
 lupa:['logo',()=>todos().some(o=>icone(o.tile))],
 regador:['logo',L],
 teto:['logo',()=>L()&&grounds().length>1],
 cipo:['logo',()=>linhas().some(r=>r.tiles.length>3)],
 vidro:['janela',N],
 zoom:['janela',()=>true],
 voltaMundo:['janela',N],
 estrela:['janela',L],
 aviao:['janela',()=>true]},'cenas/3.js');
entra({vagalume:['janela',()=>true],
 sapateado:['noticias',()=>N()&&!!seen('.notas #pastas button,#news:not(.notas) #filters button')],
 varre:['noticias',N],
 rolo:['noticias',N],
 jornal:['noticias',()=>true],
 surfe:['noticias',N],
 amarelinha:['noticias',N],
 laco:['mouse',()=>!!mouse()&&Date.now()-mouse().t<9000],
 malabares:['brinquedo',()=>true],
 pipa:['brinquedo',()=>true]},'cenas/4.js');
entra({bambole:['brinquedo',()=>true],
 futebol:['brinquedo',()=>linhas().some(r=>r.tiles.length>2)],
 pesca:['brinquedo',()=>L()||N()],
 caixa:['brinquedo',()=>true],
 moonwalk:['danca',()=>true],
 robo:['danca',()=>true],
 rodas:['danca',N],
 orelhas:['danca',()=>true],
 cafe:['pausa',()=>true],
 fantasma:['pausa',()=>linhas().some(r=>r.tiles.length>1)]},'cenas/5.js');
}
