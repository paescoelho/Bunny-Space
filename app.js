'use strict';
const $=s=>document.querySelector(s), grid=$('#grid'), db=browser.storage.local;
const brands=new Map([
 ['chatgpt.com','ChatGPT','openai'],['claude.ai','Claude','claude'],['github.com','GitHub','github'],['mail.google.com','Gmail','gmail'],['drive.google.com','Drive','googledrive'],
 ['web.whatsapp.com','WhatsApp','whatsapp'],['www.youtube.com','YouTube','youtube'],['open.spotify.com','Spotify','spotify'],['www.netflix.com','Netflix','netflix'],['lichess.org','Lichess','lichess'],
 ['www.google.com','Google','google'],['ss.cursos.fgv.br','FGV','fgv'],['escm.unimestresuperior.com','ESCM','escm'],['www.globo.com','Globo','globo'],['www.reddit.com','Reddit','reddit'],['www.facebook.com','Facebook','facebook'],['www.instagram.com','Instagram','instagram'],['fedoraproject.org','Fedora','fedora'],['www.wikipedia.org','Wikipedia','wikipedia']
].map(([host,name,icon])=>[host,{name,icon}]));
const uid=()=>crypto.randomUUID(), home='home',base={refined:true,oled:false,blank:false,keys:false,multi:false,immersive:false,mini:false,anim:true,passeio:'1',alpha:100,clock:'m',dateOn:true,sleep:'0',size:'m'};
const el=(tag,text,cls)=>{const a=document.createElement(tag);if(text)a.textContent=text;if(cls)a.className=cls;return a};
const icon=name=>{
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),use=document.createElementNS(svg.namespaceURI,'use');
 svg.setAttribute('class','ic');use.setAttribute('href','#i-'+name);svg.append(use);return svg;
};
const folder=$('#folder'),inside=$('#inside'),body=document.body;
let state,ready=false,space=home,opened='',drag='',clockTimer,hideTimer,sleepTimer,noticeTimer,dirty=false;
// Files beyond the first view are read only when they are about to be used, once per tab.
const files={};
const need=(...list)=>Promise.all(list.map(src=>files[src]??=new Promise((ok,no)=>{
 const css=src.endsWith('.css'),n=el(css?'link':'script');
 if(css){n.rel='stylesheet';n.href=src}else{n.async=false;n.src=src}
 n.onload=ok;n.onerror=()=>{delete files[src];n.remove();no(Error(src))};(css?document.head:body).append(n);
})));
const lost=()=>oops('Não abriu. Recarregue a aba.');
const tourAgain=()=>need('tour.css','tour.js').then(()=>tour.start()).catch(lost);
const editor=(...o)=>need('janelas.css','logos.js','editor.js').then(()=>editar(...o)).catch(lost);
const settings=(...o)=>need('janelas.css','logos.js','ajustes.js').then(()=>ajustes.abre(...o)).catch(lost);
const by=id=>state.items.find(t=>t.id===id),spaces=()=>state.spaces,options=()=>state.opt;
function normalize(raw){
 const str=raw.trim();if(!str||str.length>8192)throw Error();
 const u=new URL(/^[a-z][a-z0-9+.-]*:/i.test(str)&&!/^localhost:\d/i.test(str)?str:'https://'+str);
 if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw Error();
 return u.href;
}
// Rodrigo's chess game has a logo of its own, which moves.
const xadrez={name:'Xadrez',icon:'xadrez',vivo:true,url:'https://paescoelho.github.io/xadrez-rota-do-mestre/docs/'};
function brand(url){const u=new URL(url),h=u.hostname;if(h==='paescoelho.github.io'&&/^\/xadrez-rota-do-mestre(\/|$)/.test(u.pathname))return xadrez;return brands.get(h)||brands.get('www.'+h)}
const notice=$('#notice');
function toast(msg,undo){
 $('#msg').textContent=trad(msg);$('#undo').hidden=!undo;
 notice.hidePopover();notice.showPopover();
 $('#undo').onclick=()=>{notice.hidePopover();undo()};
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>notice.hidePopover(),undo?10000:3600);
}
const oops=msg=>{if(typeof bunny==='function')bunny('triste');toast(msg)},wrong=msg=>{bunny('nao');toast(msg)};
// One dialog for confirmations and short names. Resolves to true, text or null.
function ask(text,{value,ok='Confirmar'}={}){
 const box=$('#ask'),input=$('#askInput'),named=value!==undefined;
 $('#askText').textContent=trad(text);$('#askOk').textContent=trad(ok);
 input.hidden=!named;input.required=named;input.value=value||'';
 box.returnValue='';box.showModal();(named?input:$('#askOk')).focus();if(named)input.select();
 return new Promise(done=>box.addEventListener('close',()=>{const yes=box.returnValue==='ok';bunny(yes?'sim':'nao');done(yes?named?input.value.trim():true:null)},{once:true}));
}
// The web version's starting shortcuts.
const padroesWeb=()=>[['ss.cursos.fgv.br'],['escm.unimestresuperior.com'],[0],['www.google.com'],['www.globo.com']].map(([h])=>h?{name:brands.get(h).name,url:'https://'+h+'/'}:{name:trad(xadrez.name),url:xadrez.url}).map(t=>({...t,id:uid(),parent:home}));
async function load(){
 const r=await db.get('model');
 if(r.model){
  // Once: the shortcuts that came with the first web version give way to the new ones. Shortcuts added by hand stay, after them.
  let feito=true;try{feito=localStorage.getItem('padroes2')==='1'}catch{}
  if(!feito){
   const velhos=new Set([xadrez.url,'https://www.youtube.com/','https://open.spotify.com/','https://www.netflix.com/','https://mail.google.com/']);
   const m=r.model,novos=padroesWeb(),ja=new Set(novos.map(t=>t.url));
   m.items=[...novos,...m.items.filter(t=>!(t.parent===home&&(velhos.has(t.url)||ja.has(t.url))))];m.rev=uid();
   await db.set({model:m});try{localStorage.setItem('padroes2','1')}catch{}
  }
  return r.model;
 }
 try{localStorage.setItem('padroes2','1')}catch{}
 // A new install starts with two spaces: Pessoal, with five shortcuts, and Diversos, empty.
 const saved=(await db.get('state')).state,old=saved||{spaces:[{id:home,name:trad('Pessoal')},{id:uid(),name:trad('Diversos')}],opt:{...base},
  items:padroesWeb()};
 await need('modelo.js');const pack=await prepare(old);await db.set(saved?pack:{...pack,tour:1});await db.remove('state');return pack.model;
}
const locked=fn=>navigator.locks.request('bunny-model',fn);
async function change(action,blobs={}){
 try{return await locked(async()=>{
 const m=await load();if(action(m)===false)return false;
 m.rev=uid();await db.set({...blobs,model:m});apply(m);return true;
 })}catch{oops('Falha ao salvar. Verifique o espaço ou reabra a aba.');return false}
}
function clock(){
 clearTimeout(clockTimer);if(document.hidden||!state||options().clock==='off'||!$('#rest').hidden)return;
 paintClock();if(state&&typeof bunny==='function'&&!new Date().getMinutes()){if(!bunny.fora)bunny('horas');dispatchEvent(new Event('bunny-hora'))}
 clockTimer=setTimeout(clock,60025-Date.now()%60000);
}
let lastActivity=0;
function activity(e){
 if(!state||document.hidden)return;
 if(e&&!options().immersive&&options().sleep==='0'&&$('#rest').hidden)return;
 const o=options(),rest=$('#rest');
 if(!rest.hidden){rest.hidden=true;clock();if(e){e.preventDefault();e.stopImmediatePropagation()}}
 if(e?.type==='pointermove'&&Date.now()-lastActivity<250&&!body.classList.contains('quiet'))return;
 lastActivity=Date.now();clearTimeout(hideTimer);clearTimeout(sleepTimer);body.classList.remove('quiet');
 if(o.immersive)hideTimer=setTimeout(()=>body.classList.toggle('quiet',!document.activeElement?.closest('#folhas')),2300);
 if(+o.sleep&&!document.querySelector('dialog[open]'))sleepTimer=setTimeout(()=>{if(!document.querySelector('dialog[open]')){rest.hidden=false;clearTimeout(clockTimer)}},60000*o.sleep);
}
for(const ev of ['pointermove','pointerdown','keydown','wheel'])addEventListener(ev,activity,true);
document.addEventListener('visibilitychange',async()=>{
 clearTimeout(hideTimer);clearTimeout(sleepTimer);clearTimeout(clockTimer);
 if(!document.hidden){if(dirty){dirty=false;apply(await load())}activity();clock()}
});
function dialogo(d){
 d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
 d.addEventListener('close',()=>activity());
 for(const b of d.querySelectorAll('.close'))b.onclick=()=>d.close();
}
document.querySelectorAll('dialog').forEach(dialogo);
// Decode each saved icon once per tab. Never paint a provisional monogram.
const readyIcons=new Map();
const queuedIcons=new Map(),cleaned=new Map();  // cleaned: logos of old versions, trimmed in this tab
async function decodeIcon(key,src){
 if(!src)return null;
 const img=new Image();
 img.decoding='sync';
 img.alt='';
 img.className='custom';
 img.src=src;
 await img.decode();
 if(!key.startsWith('logo-ready-')){
  await need('logos.js');const clean=polish(img);
  if(clean){img.src=clean;await img.decode()}
  cleaned.set(key,img.src);
 }
 return img;
}
async function primeIcons(keys){
 const missing=[...new Set(keys)].filter(key=>!readyIcons.has(key));
 if(!missing.length)return;
 const data=await db.get(missing);
 await Promise.all(missing.map(async key=>{
  try{
   const icon=await decodeIcon(key,data[key]);
   if(icon)readyIcons.set(key,icon);
  }catch{/* A damaged image uses the site's local fallback. */}
 }));
}
async function flushIcons(){
 const batch=new Map(queuedIcons);
 queuedIcons.clear();
 try{await primeIcons(batch.keys())}catch{ /* Apply local fallbacks below. */ }
 finally{
  for(const [key,callbacks] of batch){
   for(const show of callbacks)show(readyIcons.get(key));
  }
 }
}
function symbol(t,small=false){
 const box=el(small?'u':'i');
 function fallback(){
  const b=brand(t.url);
  if(!b){
   const hue=[...new URL(t.url).hostname].reduce((sum,c)=>sum+c.charCodeAt(),0)%360;
   box.style.cssText='background:hsl('+hue+' 26% 24%);color:hsl('+hue+' 62% 82%)';box.textContent=t.name[0].toUpperCase();
   if(!small){const img=new Image();img.alt='';img.referrerPolicy='no-referrer';img.onload=()=>{if(img.naturalWidth>=48){box.style.cssText='';box.replaceChildren(img)}};img.src=new URL(t.url).origin+'/apple-touch-icon.png'}
   return
  }
  const img=new Image();
  img.alt='';img.decoding='sync';img.src='icons/'+b.icon+'.svg'+(b.vivo&&(small||body.classList.contains('calmo')||matchMedia('(prefers-reduced-motion:reduce)').matches)?'#parado':'');
  box.replaceChildren(img);
 }
 function show(img){if(img)box.replaceChildren(img.cloneNode(false));else fallback()}
 if(!t.logo||brand(t.url)?.vivo)fallback();
 else if(readyIcons.has(t.logo))show(readyIcons.get(t.logo));
 else{
  if(!queuedIcons.size)queueMicrotask(flushIcons);
  if(!queuedIcons.has(t.logo))queuedIcons.set(t.logo,[]);
  queuedIcons.get(t.logo).push(show);
 }
 return box;
}
async function primeFirstView(model){
 const active=model.opt.multi&&model.spaces.some(s=>s.id===space)?space:home;
 const visible=model.items.filter(t=>t.parent===active).slice(0,50);
 const folders=new Map(visible.filter(t=>!t.url).map(t=>[t.id,0]));
 const keys=visible.map(t=>t.logo).filter(Boolean);
 for(const t of model.items){
  const count=folders.get(t.parent);
  if(count===undefined||count>=4)continue;
  folders.set(t.parent,count+1);
  if(t.logo)keys.push(t.logo);
 }
 if(keys.length)await primeIcons(keys);
}
function tile(t,children,n){
 const div=el('div',null,'tile'),a=el('a'),btn=el('button');btn.append(icon('dots'));
 div.dataset.id=t.id;a.title=t.name+(t.url?' • '+t.url:'');a.setAttribute('aria-label',t.name);
 if(t.url){
  a.href=t.url;a.rel='noreferrer';if(options().blank)a.target='_blank';a.append(symbol(t));
 }else{
  const stack=el('i',null,'stack');for(const c of children.slice(0,4))stack.append(symbol(c,true));
  if(!children.length)stack.append(icon('plus'));
  a.href='#';a.onclick=e=>{e.preventDefault();opened=t.id;folder.showModal();render()};a.append(stack);
 }
 a.append(el('em',t.name));btn.title=trad('Editar {0}',t.name);btn.setAttribute('aria-label',btn.title);
 btn.onclick=()=>editor(t.id);div.append(a,btn);
 if(n)div.append(el('small',String(n)));
 return div;
}
function draw(container,list,groups){
 const nodes=new Map([...container.children].map(d=>[d.dataset.id,d]));
 list.forEach((t,index)=>{
 const children=groups.get(t.id)||[],n=options().keys&&index<9?index+1:0;
 const sig=JSON.stringify([t,children.slice(0,4),n,options().blank]);
 let d=nodes.get(t.id);
 if(d?.sig!==sig){
  d=tile(t,children,n);d.sig=sig;
 }
 if(container.children[index]!==d)container.insertBefore(d,container.children[index]||null);
 if(nodes.get(t.id)===d)nodes.delete(t.id);
 });
 for(const d of nodes.values())d.remove();
}
const fitted=new WeakMap(),main=$('main');
// Space left for the cards. News take what remains, so the gaps never change.
// Read before the cards enter the page, so the browser lays them out only once.
function measure(){
 $('#spaces').removeAttribute('style');
 const bar=$('#barra'),css=getComputedStyle(main),pad=parseFloat(css.paddingTop)+parseFloat(css.paddingBottom),tabs=bar.offsetHeight;
 remember({e:$('#spaces').offsetWidth});
 const news=$('#news').hidden?0:Math.min(460,Math.max(190,innerHeight*.33));
 return {width:main.clientWidth,rest:pad+tabs,height:Math.max(60,Math.floor(innerHeight-$('header').offsetHeight-tabs-news-pad))};
}
// The next tab reserves this height before the cards exist.
function settle(height){main.style.minHeight='';dispatchEvent(new Event('bunny-layout'));remember({m:Math.round(height),v:innerWidth+'x'+innerHeight})}
function fit(container,size){
 const count=container.children.length;
 if(container===grid){
  const {width,height,rest}=size||measure();
  const key=[count,width,height,rest,options().size,options().mini,options().refined].join();
  if(!width||fitted.get(grid)===key)return;
  fitted.set(grid,key);
  if(!count){const h=Math.min(height,330);grid.style.height=h+'px';settle(h+rest);return}
  grid.style.height='';
  const scale=Math.min(1.7,Math.max(.85,innerHeight/900)),ideal=(options().mini?{s:112,m:138,l:164}:{s:122,m:162,l:200})[options().size]*scale;
  const least=width>=1000?7:width>=700?6:width>=480?4:3;
  // Up to two rows share the cards evenly. From three on, the columns stay put as cards are added.
  const plan=lines=>{
   const even=Math.ceil(count/lines),cols=lines>2?Math.max(even,least):even,span=lines>1?cols:Math.max(cols,least);
   const gap=Math.max(1,Math.min(16,Math.floor(height/lines*.1),Math.floor(width/cols*.08)));
   return {cols,lines,gap,h:Math.floor(Math.min((height-(lines-1)*gap)/lines,ideal)),w:Math.floor((width-(span-1)*gap)/span)};
  };
  let best=plan(Math.ceil(count/least));
  // Prefer two even rows to a nearly empty third one when cards remain readable.
  if(options().refined&&best.lines===3&&width>=1000){
   const pair=plan(2);
   if(pair.w>=Math.max(125,pair.h*.94))best=pair;
  }
  if(height/best.lines<66)best=plan(Math.ceil(count/Math.max(least,Math.ceil(Math.sqrt(count*width/(height*1.42))))));
  // Wide windows use fewer rows instead of stretched cards.
  while(best.lines>1&&best.w>best.h*1.95){const next=plan(best.lines-1);if(next.w<next.h*.95)break;best=next}
  const {cols,lines,gap,h}=best,w=Math.min(best.w,Math.max(Math.floor(h*2.1),96));
  const cap={s:50,m:72,l:98}[options().size]*scale;
  const values={columns:cols,w:w+'px',h:h+'px',gap:gap+'px',icon:Math.max(3,Math.floor(Math.min(w*.62,h*(options().mini?.68:.48),cap)))+'px',font:Math.min(17,Math.max(10,Math.floor(h*.1)),Math.floor(w*.16))+'px'};
  for(const [key,value] of Object.entries(values))grid.style.setProperty('--fit-'+key,value);
  grid.classList.toggle('dense',h<57||w<62);
  settle(lines*h+(lines-1)*gap+rest);
  return;
 }
 const width=container.clientWidth,height=container.clientHeight;
 const key=[count,width,height,options().size,options().mini].join();
 if(!count||!width||!height||fitted.get(container)===key)return;
 fitted.set(container,key);
 const preferred={s:130,m:162,l:193}[options().size]*(options().mini?.74:1);
 const maxCols=Math.min(count,Math.max(1,Math.floor(width/Math.min(preferred*.74,72))));
 let gap=Math.max(0,Math.min(16,Math.floor(Math.min(width,height)/(Math.ceil(Math.sqrt(count))*7))));
 let best;
 for(let columns=1;columns<=maxCols;columns++){
  const rows=Math.ceil(count/columns);
  const w=(width-gap*(columns-1))/columns;
  const h=(height-gap*(rows-1))/rows;
  if(w<1||h<1)continue;
  const score=Math.min(w/preferred,h/(preferred*.79),1)*100 - (columns*rows-count)*.15 - Math.abs(w/Math.max(h,1)-1.24)*2;
  if(!best||score>best.score)best={columns,w,h,score};
 }
 if(!best){gap=0;const columns=Math.ceil(Math.sqrt(count*width/height));best={columns,w:width/columns,h:height/Math.ceil(count/columns)}}
 const cardW=Math.min(best.w,preferred), cardH=Math.min(best.h,preferred*.79);
 container.style.setProperty('--fit-columns',best.columns);
 container.style.setProperty('--fit-w',Math.floor(cardW*100)/100+'px');
 container.style.setProperty('--fit-h',Math.floor(cardH*100)/100+'px');
 container.style.setProperty('--fit-gap',gap+'px');
 container.style.setProperty('--fit-icon',Math.floor(Math.min(cardW*.42,cardH*.46,{s:48,m:56,l:68}[options().size]))+'px');
 container.style.setProperty('--fit-font',Math.floor(Math.min(14,cardH*.21,cardW*.19))+'px');
 container.classList.toggle('dense',cardH<54||cardW<48);
}
const fitObserver=new ResizeObserver(entries=>{if(state)for(const {target} of entries)fit(target===body?grid:target)});
fitObserver.observe(body);fitObserver.observe(inside);
// Cards glide to their new place. Positions are read only when something changed.
const calmly=matchMedia('(prefers-reduced-motion:reduce)');
function spots(box){
 if(calmly.matches||!box.children.length||box.children.length>90)return;
 return new Map([...box.children].map(d=>[d.dataset.id,[d.offsetLeft,d.offsetTop]]));
}
function glide(box,before){
 if(!before)return;
 for(const d of box.children){
  const old=before.get(d.dataset.id);
  if(!old){if(before.size&&[...box.children].some(c=>before.has(c.dataset.id)))d.animate([{opacity:0,transform:'scale(.94)'},{}],{duration:220,easing:'ease-out'});continue}
  const x=old[0]-d.offsetLeft,y=old[1]-d.offsetTop;
  if(x||y)d.animate([{transform:`translate(${x}px,${y}px)`},{}],{duration:260,easing:'cubic-bezier(.2,.8,.25,1)'});
 }
}
let renderedSpace;
function render(){
 const groups=new Map();
 for(const t of state.items){if(!groups.has(t.parent))groups.set(t.parent,[]);groups.get(t.parent).push(t)}
 const was=spots(grid),wasIn=opened&&spots(inside),bar=$('#spaces');bar.replaceChildren();
 if(options().multi)for(const s of spaces()){
  const b=el('button',s.name,s.id===space?'active':'');b.onclick=()=>{space=s.id;localStorage.setItem('space',space);render()};bar.append(b)
 }
 const size=measure();
 draw(grid,groups.get(space)||[],groups);fit(grid,size);
 if(opened&&by(opened)){
  folder.style.setProperty('--rows',Math.ceil((groups.get(opened)?.length||1)/4));
  $('#folder h2').textContent=by(opened).name;draw(inside,groups.get(opened)||[],groups)
 }else{if(folder.open)folder.close();draw(inside,[],groups)}
 fit(inside);glide(grid,was);glide(inside,wasIn);
 if(renderedSpace&&space!==renderedSpace&&options().refined&&!calmly.matches&&!document.hidden)
  grid.animate([{opacity:.42,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'});
 renderedSpace=space;
 dispatchEvent(new Event('bunny-layout'));
}
folder.addEventListener('close',()=>{opened='';draw(inside,[],new Map())});
function apply(m){
 if(state?.rev===m.rev)return;
 const o=m.opt={...base,...m.opt};state=m;
 if(readyIcons.size){
  const used=new Set(m.items.map(t=>t.logo));
  for(const key of readyIcons.keys())if(!used.has(key))readyIcons.delete(key);
 }
 if(!o.multi||!spaces().some(s=>s.id===space))space=home;
 body.className=o.size;body.classList.toggle('classic',!o.refined);body.classList.toggle('mini',o.mini);body.classList.toggle('oled',o.oled);body.classList.toggle('calmo',!o.anim);
 body.style.setProperty('--alpha',o.alpha+'%');
 $('section').hidden=o.clock==='off';$('section').className=o.clock;$('#date').hidden=!o.dateOn;
 $('#theme').title=o.oled?'Usar tema escuro original':'Usar tema preto OLED';$('#theme').setAttribute('aria-label',$('#theme').title);
 remember({c:body.className,a:o.alpha,k:o.clock,d:o.dateOn});
 $('#semClima').hidden=!!o.city;if(!o.city){if(weather)keepWeather(null)}else if(ready)need('tempo.js');
 window.ajustes?.atualiza();render();clock();activity();
}
db.onChanged.addListener(c=>{if(!c.model?.newValue)return;if(document.hidden)dirty=true;else apply(c.model.newValue)});
$('#add').onclick=$('#inAdd').onclick=()=>editor();
$('#folderAdd').onclick=()=>editor('',true);
function clearDrop(){document.querySelectorAll('.group,.before,.after').forEach(t=>t.classList.remove('group','before','after'))}
function zone(e,d){
 const r=d.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
 if(!opened&&by(drag)?.url&&x>.24&&x<.76)return 'group';
 return x<.5?'before':'after';
}
for(const root of [grid,inside]){
 root.ondragstart=e=>{
  const d=e.target.closest('.tile');if(!d)return;
  drag=d.dataset.id;e.dataTransfer.setData('text/plain',by(drag).url||by(drag).name);e.dataTransfer.effectAllowed='move';bunny.olha(d);
 };
 root.ondragover=e=>{
  const d=e.target.closest('.tile');if(!d||!drag||d.dataset.id===drag)return;
  e.preventDefault();const z=zone(e,d);if(!d.classList.contains(z)){clearDrop();d.classList.add(z);bunny.olha(d)}
 };
 root.ondragleave=e=>{if(!root.contains(e.relatedTarget))clearDrop()};
 root.ondragend=()=>{clearDrop();drag='';bunny.olha()};
 root.ondrop=async e=>{
  e.preventDefault();clearDrop();bunny.olha();const d=e.target.closest('.tile');if(!d||!drag||d.dataset.id===drag)return;
  const id=drag,other=d.dataset.id,z=zone(e,d);drag='';
  const name=z==='group'&&by(other).url?await ask('Nome da pasta',{value:trad('Nova pasta'),ok:'Criar pasta'}):'';
  if(z==='group'&&by(other).url&&!name)return;
  change(m=>{
   const a=m.items.find(t=>t.id===id),b=m.items.find(t=>t.id===other);
   if(!a||!b||a.parent!==b.parent)return false;
   m.items.splice(m.items.indexOf(a),1);
   if(z==='group'){
    if(b.url){const f={name,id:uid(),parent:b.parent};m.items.splice(m.items.indexOf(b),1,f);b.parent=f.id;a.parent=f.id;m.items.push(b)}
    else a.parent=b.id;
    m.items.push(a);
   }else m.items.splice(m.items.indexOf(b)+(z==='after'?1:0),0,a);
  });
 };
}
addEventListener('keydown',e=>{
 if(!state||!options().keys||e.target.closest?.('input,textarea,select')||document.querySelector('dialog[open]:not(#folder)')||e.repeat||e.ctrlKey||e.altKey||e.shiftKey||e.metaKey||!/[1-9]/.test(e.key)||e.key.length!==1)return;
 (folder.open?inside:grid).children[+e.key-1]?.querySelector('a').click()
});
$('#theme').onclick=()=>{bunny('brilho');change(m=>{m.opt.oled=!m.opt.oled})};
// The menu under the name is built on first use and only leads to what already exists.
{
 const name=$('#nome'),open=settings;
 const go={
  espacos:()=>open('use','#multi'),visual:()=>open('look'),dados:()=>open('data'),
  tempo:()=>$('#clima').hidden?open('look','#cidadeNome'):$('#previsao').showPopover(),
  noticias:()=>$('#config').click(),
  tour:()=>tourAgain(),
  sobre:()=>{$('#versao').textContent=trad('Versão {0}',browser.runtime.getManifest().version);$('#sobre').showModal()}
 };
 const build=()=>{
  if($('#menuNome'))return;
  body.append($('#extra').content);const menu=$('#menuNome'),about=$('#sobre');name.popoverTargetElement=menu;
  about.querySelector('.close').onclick=()=>about.close();
  menu.addEventListener('beforetoggle',e=>{const on=e.newState==='open',r=name.getBoundingClientRect();name.setAttribute('aria-expanded',on);if(on){menu.style.left=Math.max(8,r.left-8)+'px';menu.style.top=r.bottom+8+'px'}});
  menu.onclick=e=>{const b=e.target.closest('[data-ir]');if(b){menu.hidePopover();go[b.dataset.ir]()}};
  menu.onkeydown=e=>{
   const list=[...menu.children],i=list.indexOf(document.activeElement),to={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:-1}[e.key];
   if(to!==undefined){e.preventDefault();list.at(to%list.length).focus()}else if(e.key==='Tab')menu.hidePopover()
  }
 };
 $('#settings').onclick=()=>settings();$('#semClima').onclick=()=>settings('look','#cidadeNome');
 name.onpointerenter=name.onpointerdown=name.onfocus=build;
 name.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();$('#menuNome').showPopover()}};
}
(async()=>{
 // English and Spanish wait for their dictionary, read from the extension itself.
 await idioma.pronto;
 space=localStorage.getItem('space')||home;
 const cached=(await db.get('model')).model;
 let migra=false;try{migra=!!cached&&localStorage.getItem('padroes2')!=='1'}catch{}
 const first=cached&&!migra?cached:await locked(load);
 try{await primeFirstView(first)}catch{/* Retry in the rendering batch. */}
 if(!state)apply(first);
 performance.mark('bunny-ready');
 // News wait for the cards to be on screen.
 requestAnimationFrame(()=>setTimeout(()=>{ready=true;dispatchEvent(new Event('bunny-ready'));if(options().city)need('tempo.js')}));
 requestIdleCallback(()=>{if(cleaned.size)keepClean()});
 // The tour runs once, on the first use. Its files are read only then.
 requestIdleCallback(async()=>{if((await db.get('tour')).tour===1)tourAgain()});
 const key=location.hash.slice(1);
 if(key){history.replaceState(null,'',location.pathname);const pending=(await browser.storage.session.get(key))[key];await browser.storage.session.remove(key);if(pending){editor('',false,pending);bunny('surpresa')}}
})().catch(()=>oops('Falha ao abrir o armazenamento. Reabra a aba.'));

// Only the tiles near the pointer receive lighting. Geometry is read once per
// layout, using the untransformed grid, so tilt cannot shift the drop zones.
(()=>{
 const lit=new Set();
 let frame=0,layout,px,py;
 function clearTile(tile){
  tile.classList.remove('glow','tilt');
  for(const k of ['--lx','--ly','--rx','--ry'])tile.style.removeProperty(k);
 }
 function reset(){
  cancelAnimationFrame(frame);frame=0;layout=null;
  lit.forEach(clearTile);lit.clear();
 }
 function measureCards(root){
  const first=root.firstElementChild;
  if(!first||root.classList.contains('dense'))return;
  const css=getComputedStyle(root),r=root.getBoundingClientRect();
  const val=k=>parseFloat(css.getPropertyValue('--fit-'+k));
  const w=val('w'),h=val('h'),gap=val('gap'),cols=val('columns');
  if(!(cols>0&&w>=60&&h>=54))return;
  return {root,w,h,cols,x:r.left+first.offsetLeft,y:r.top+first.offsetTop,dx:w+gap,dy:h+gap};
 }
 function paint(){
  frame=0;
  if(!layout||drag||document.hidden)return reset();
  const {root,w,h,x,y,cols,dx,dy}=layout;
  const col=Math.floor((px-x)/dx),row=Math.floor((py-y)/dy),next=new Set();
  for(let j=Math.max(0,row-1);j<=row+1;j++)for(let i=Math.max(0,col-1);i<=Math.min(cols-1,col+1);i++){
   const tile=root.children[j*cols+i];if(!tile)continue;
   const u=px-x-i*dx,v=py-y-j*dy;
   if(options().mini&&(u<0||u>w||v<0||v>h))continue;
   if(u< -130||u>w+130||v< -130||v>h+130)continue;
   next.add(tile);
   const hot=!options().mini&&u>=0&&u<=w&&v>=0&&v<=h&&!calmly.matches;
   tile.classList.add('glow');tile.classList.toggle('tilt',hot);
   tile.style.setProperty('--lx',Math.round(u)+'px');tile.style.setProperty('--ly',Math.round(v)+'px');
   if(hot){
    tile.style.setProperty('--rx',((.5-v/h)*5).toFixed(2)+'deg');
    tile.style.setProperty('--ry',((u/w-.5)*5).toFixed(2)+'deg');
   }
  }
  for(const t of lit)if(!next.has(t))clearTile(t);
  lit.clear();next.forEach(t=>lit.add(t));
 }
 const observer=new ResizeObserver(reset);
 for(const root of [grid,inside]){
  observer.observe(root);
  root.addEventListener('pointermove',e=>{
   if(!state||!options().refined||(options().mini?calmly.matches:!options().alpha)||drag||e.buttons||e.pointerType==='touch'||document.hidden)return;
   if(layout?.root!==root){reset();layout=measureCards(root)}
   if(!layout)return;
   px=e.clientX;py=e.clientY;
   if(!frame)frame=requestAnimationFrame(paint);
  },{passive:true});
  for(const name of ['pointerleave','pointerdown','pointercancel','dragstart'])root.addEventListener(name,reset);
 }
 for(const name of ['resize','blur','bunny-layout','pagehide'])addEventListener(name,reset);
 document.addEventListener('visibilitychange',reset);
 document.addEventListener('scroll',reset,true);
 folder.addEventListener('close',reset);
 folder.addEventListener('animationend',e=>{if(e.target===folder&&layout?.root===inside){layout=measureCards(inside);paint()}});
 calmly.addEventListener('change',reset);
})();
