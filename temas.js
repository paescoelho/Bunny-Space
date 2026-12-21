'use strict';
// Ten long scenes, one for each kind of site. On a stroll he plays a short version; when he is
// called to a shortcut, or when you come back from that site, he plays every act.
// Here: the tools they share. Each kind has its own file in cenas/, read the first time it is needed.
{
const P=bunny.palco,{t,layer,go,along,leap,land,look0,watch,puff,nudge,tileAt,inside,air,pitch,pace,sits,rises,here,linhas,mouse,entra,tipo}=P,{ate,icone,peca,dom,poe,leva,surge,some,trilha,arco,bola,nota,faisca,anel,copia,fica,junto,depois,pulso,pulinho,cabeca,tons}=P.kit;
const {me,px,py,sombra,halt,clamp,cubic,rise,drop,rand,pick,wave,sin,cos,act,anim,part,ended,wait,say,gait,vira,frente,objeto,segura}=t;
const fora=n=>()=>n.remove(),frenteDele=()=>me.querySelector('.y-hands');
// Where a hand is, in pixels from his feet. d: -1 for the left arm, 1 for the right; a: the angle given to the arm.
const mao=(d,a,tx=0)=>{const f=(a-d*24)*Math.PI/180;return [(d*110+tx-96*Math.sin(f))/640*t.S,(154-96*Math.cos(f))/640*t.S]};
// Something held by a hand. (gx,gy) is the point of the drawing that the hand holds, from 0 to 1.
const naMao=(name,w,h,d,a,{tx=0,gx=.5,gy=1}={})=>{const [x,up]=mao(d,a,tx);return leva(name,w,h,x+(0.5-gx)*w,up-(1-gy)*h,`transform-origin:${gx*100}% ${gy*100}%`)};
const braco=(d,a,tx=0,ms)=>fica({[d<0?'a1':'a2']:`translateX(${tx}px) rotate(${a}deg)`},ms);
// He grows a little for the long version, so the details can be seen.
async function tamanho(k){const b=t.S,n=Math.round(b*k);if(n===b)return;t.S=n;layer.style.setProperty('--alto',n+'px');await ended(anim(me,[{scale:b/n},{scale:k>1?1.05:.97,offset:.75},{scale:1}],{duration:380,easing:'ease-out'}))}
const confete=(x,y,n=26)=>{for(let i=0;i<n;i++){const d=dom('papel',`left:${x}px;top:${y}px;background:${pick(tons)}`),dx=rand(-95,95),h=rand(50,130),r=rand(-500,500);part(d,[{transform:'none',easing:rise},{transform:`translate(${dx*.55}px,${-h}px) rotate(${r*.5}deg)`,opacity:1,offset:.4,easing:drop},{transform:`translate(${dx}px,${rand(20,70)}px) rotate(${r}deg)`,opacity:0}],rand(1300,2100)).finished.then(fora(d),fora(d))}};
const sobe=(name,w,h,x,y,dx=0,ms=1500)=>{const n=objeto(name,w,h,layer,`left:${x-w/2}px;top:${y-h/2}px`);part(n,[{transform:'scale(.2)',opacity:0},{transform:`translate(${dx*.4}px,-18px) scale(1.1)`,opacity:1,offset:.25},{transform:`translate(${dx}px,${-rand(60,100)}px) rotate(${rand(-20,20)}deg) scale(.9)`,opacity:0}],ms,{easing:'ease-out'}).finished.then(fora(n),fora(n));return n};
const pisca=()=>act('eyes',['','scaleY(.1)',''],170);
// Comes near the glass, does something and goes back to his place.
async function deperto(k,f){
 const y0=t.Y,x0=t.X,K=clamp(innerHeight*.3/t.S,2,k),y=clamp(y0+t.S*K*.35,t.S*K+16,innerHeight-16),x=clamp(x0,t.S*K*.5,innerWidth-t.S*K*.5);sombra.style.opacity=0;me.style.scale=K;anim(me,[{scale:1},{scale:K*1.05,offset:.8},{scale:K}],{duration:620,easing:'ease-in-out'});await t.voa([[x0,y0],[(x0+x)/2,y0-24],[x,y]],620,'ease-in-out');
 await f(K,x,y);anim(me,[{scale:K},{scale:1}],{duration:480,easing:'ease-in-out'});me.style.scale=1;await t.voa([[x,y],[(x0+x)/2,y0-28],[x0,y0]],480,'ease-in-out');sombra.style.opacity='';land(here());
}
const embaralha=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);

P.oficina={braco,naMao,mao,deperto,frenteDele,confete,fora,pisca,sobe};
const temas=['curso','codigo','ia','social','mensagem','video','musica','compras','jogos','arquivos'];

// Plays a theme on the card where he is. Long: every act in a new order. Short: one of them.
async function toca(nome,c,longo){
 await P.traz(`cenas/${nome}.js`);const a=P.guardado('tema-'+nome),normal=t.S;bunny.tema=nome;
 try{if(longo)await tamanho(1.3);await a.abre(c);for(const ato of embaralha(a.atos).slice(0,longo?9:1)){await ato(c);gait();await wait(longo?260:120)}look0();await wait(160);await a.fecha(c);t.solta();gait();for(const n of layer.querySelectorAll('.obj,.solto'))n.remove();if(longo)await tamanho(normal/t.S)}
 finally{bunny.tema=''}
}
const doTipo=k=>linhas().flatMap(row=>row.tiles.map(tile=>({row,tile}))).filter(o=>tipo(o.tile)===k);
entra(Object.fromEntries(temas.map(k=>['tema-'+k,['tema',()=>doTipo(k).length>0,async()=>toca(k,await ate(o=>tipo(o.tile)===k),false)]])));
// Stories: TikTok and news sites play one of them in each visit, never several in a row.
const historias={tiktok:['cenas/danca.css','cenas/coreografia.js','cenas/tiktok.js'],noticias:['cenas/danca.css','cenas/coreografia.js','cenas/noticias.js']},faixa=(a,b)=>Array.from({length:b-a+1},(_,i)=>String(a+i));
// 201 opens the first round and then comes back in about a third of the visits, with at least two other dances in between.
// The other dances, and the ten stories of the news, are shuffled decks shared by all the tabs: only the numbers are kept.
function escolhe(rep){
 if(P.ensaio){const n=P.ensaio;P.ensaio='';return n}
 if(rep==='noticias')return P.tira('cenas-noticias',faixa(211,220));
 const key='cenas-tiktok-201',since=localStorage.getItem(key),keep=n=>{try{localStorage.setItem(key,n)}catch{}};
 if(since===null||+since>=2&&Math.random()<.35){keep(0);return '201'}
 keep(Math.min(9,+since+1));return P.tira('cenas-tiktok',faixa(202,210))
}
async function conta(rep,c,longo){
 for(const f of historias[rep])await P.traz(f);const id=escolhe(rep),cena=P.guardado('h'+id),normal=t.S;bunny.tema=rep;bunny.cena=id;
 try{if(longo)await tamanho(1.4);look0();await wait(120);await cena(c,longo);t.solta();gait();for(const n of layer.querySelectorAll('.obj,.solto'))n.remove();if(longo)await tamanho(normal/t.S)}
 finally{bunny.tema=bunny.cena='';if(t.parado)for(const n of layer.querySelectorAll('.historia'))n.remove()}
}
const noCartao=async tile=>ate(o=>o.tile===tile||!!tile.node&&o.tile.node===tile.node);

// Two hundred stories more: ten for each kind of site, 001 to 100, and a hundred that need no site, 101 to 200.
// Each one is complete in itself. Nothing of them is read before one is drawn.
// In passing, each one is told in about two seconds and a third: a digit for each story, from .6 to 1 of the normal time.
const ritmos='8828285574848675586366835453753353666458444334525363542443233565362634425356525345358533444563446435',ritmo=n=>.6+.05*ritmos[n-1];
const n3=n=>String(n).padStart(3,'0'),deTipo=k=>Array.from({length:10},(_,i)=>n3(temas.indexOf(k)*10+i+1));
async function nova(id,file,c,longo){
 for(const f of ['cenas/danca.css','cenas/coreografia.js','cenas/roteiro.js',file])await P.traz(f);const normal=t.S;bunny.cena=id;
 try{await tamanho(longo?1.4:1.25);look0();await wait(90);await P.encena(P.guardado('h'+id),c,longo,longo?1:ritmo(+id));t.solta();gait();for(const n of layer.querySelectorAll('.obj,.solto'))n.remove();await tamanho(normal/t.S)}
 finally{bunny.cena='';if(t.parado)for(const n of layer.querySelectorAll('.historia'))n.remove()}
}
// The old scene of that kind, with its own beginning and end, is one of the eleven cards of the deck.
async function porTipo(k,c,longo){
 if(k in historias)return conta(k,c,longo);const ids=deTipo(k);let id=P.ensaio;if(id)P.ensaio='';else id=P.tira('cenas-tipo-'+k,['antiga',...ids]);
 if(id==='antiga')return toca(k,c,longo);bunny.tema=k;try{await nova(id,`cenas/h-${k}.js`,c,longo)}finally{bunny.tema=''}
}
P.tem=tile=>!!tipo(tile);P.historia=async(tile,longo)=>porTipo(tipo(tile),await noCartao(tile),longo);
entra(Object.fromEntries([...temas,...Object.keys(historias)].map(k=>['tema-'+k,['tema',()=>doTipo(k).length>0,async()=>porTipo(k,await ate(o=>tipo(o.tile)===k),false)]])));

// --- The hundred free ones: group, when it is possible and, for some, where he has to be ---
const {seen,box}=P.kit,tem=()=>linhas().length>0&&innerWidth>=760,relogio=()=>tem()&&!!seen('time'),duas=()=>tem()&&linhas()[0].tiles.length>1,
 abaRadar=()=>[...document.querySelectorAll('#filters button')].find(b=>b.querySelector('svg')&&b.getClientRects().length),radar=()=>tem()&&!!abaRadar(),perto=x=>o=>Math.abs((o.tile.l+o.tile.r)/2-x)<(o.tile.r-o.tile.l)*.6+8,meio=n=>{const r=box(n);return r.x+r.width/2};
const livres={orelhas:[101,110],ceu:[111,120],espacos:[121,130],aventura:[131,140],oficina:[141,150],forcas:[151,155],equilibrio:[156,160],imas:[161,165],estatica:[166,170],ar:[171,175],som:[176,180],bolhas2:[181,185],ilusao:[186,190],invento:[191,200]};
const so={111:[relogio,()=>{const x=meio($('time'));return o=>o.row===linhas()[0]&&perto(x)(o)}],112:[relogio,()=>{const x=meio($('time'));return o=>o.row===linhas()[0]&&perto(x)(o)}],115:[relogio,()=>{const x=meio($('time'));return o=>o.row===linhas()[0]&&perto(x)(o)}],122:[duas],124:[duas],125:[radar,()=>{const r=abaRadar()?.getBoundingClientRect(),x=r?r.x+r.width/2:0;return o=>o.row===linhas().at(-1)&&(!r||perto(x)(o))}]};
P.livres={};
for(const [g,[a,b]] of Object.entries(livres))for(let n=a;n<=b;n++){const [ok=tem,onde]=so[n]||[],file=`cenas/h-${Math.floor((n-1)/10)*10+1}.js`;P.livres['l'+n]=[g,ok,async()=>{const f=onde?.();const c=await ate(f&&linhas().some(row=>row.tiles.some(tile=>f({row,tile})))?f:undefined);await nova(String(n),file,c,true)}]}
entra(P.livres);
// Whoever comes from an older version keeps the deck; the new cards are shuffled into what is left of it.
try{if(localStorage.getItem('cenas-lote')!=='219'){const deck=(localStorage.getItem('cenas')||'').split(' ').filter(Boolean);if(deck.length)for(const n of Object.keys(P.livres))if(!deck.includes(n))deck.splice(Math.floor(Math.random()*(deck.length+1)),0,n);if(deck.length)localStorage.setItem('cenas',deck.join(' '));localStorage.setItem('cenas-lote','219')}}catch{}
// Called to one shortcut.
P.visita=async id=>{
 const o=linhas().flatMap(row=>row.tiles.map(tile=>({row,tile}))).find(o=>o.tile.node.dataset.id===id),k=o&&tipo(o.tile);if(!k)return false;await P.historia(o.tile,true);return true
};
}
