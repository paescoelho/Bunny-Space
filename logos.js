'use strict';
// Logos: finding, trimming and storing. Read when a shortcut or the preferences need it.
// Keeps the site's own artwork. Full squares get rounded corners, loose marks are centred
// and only dark marks receive a light plate, because they would vanish on a dark card.
// `plate` asks for a background: a colour, '' for none or 'white' to paint a one-colour mark white.
// Without it, the drawing decides.
function trim(img,size=192,plate){
 const sheet=()=>{const c=el('canvas');c.width=c.height=size;return c};
 const canvas=sheet(),ctx=canvas.getContext('2d',{willReadFrequently:true}),W=img.naturalWidth||size,H=img.naturalHeight||size;
 ctx.imageSmoothingQuality='high';
 const place=(src,x,y,w,h,room)=>{const k=room/Math.max(w,h);ctx.drawImage(src,x,y,w,h,(size-w*k)/2,(size-h*k)/2,w*k,h*k)};
 const round=()=>{ctx.beginPath();ctx.roundRect(0,0,size,size,size*.23);ctx.fill()};
 place(img,0,0,W,H,size);
 const d=ctx.getImageData(0,0,size,size).data,k=size/Math.max(W,H),x0=(size-W*k)/2+2|0,y0=(size-H*k)/2+2|0,x1=size-1-x0,y1=size-1-y0;
 const ends=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([x,y])=>d.slice((y*size+x)*4,(y*size+x)*4+4)),full=ends.every(c=>c[3]>200);
 let l=size,t=size,r=-1,b=-1,all=0,dark=0;
 for(let p=0;p<size*size;p++){
  const i=p*4;if(d[i+3]<24)continue;
  const x=p%size,y=p/size|0;if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y;
  all++;if(d[i]*.21+d[i+1]*.72+d[i+2]*.07<62)dark++;
 }
 if(r<l)return null;
 const copy=sheet();copy.getContext('2d').drawImage(canvas,0,0);
 const made={canvas,loose:!full,shape:Math.min(r-l+1,b-t+1)/Math.max(r-l+1,b-t+1),sign:signature(copy,l,t,r-l+1,b-t+1)};
 if(full&&made.shape>.9){ctx.globalCompositeOperation='destination-in';round();return made}
 ctx.clearRect(0,0,size,size);
 // A wide picture with a background of its own grows that background into a card.
 if(full&&ends.every(c=>Math.abs(c[0]-ends[0][0])+Math.abs(c[1]-ends[0][1])+Math.abs(c[2]-ends[0][2])<24)){
  ctx.fillStyle=`rgb(${ends[0].slice(0,3)})`;round();place(copy,l,t,r-l+1,b-t+1,size*.86);return made
 }
 const tiny=Math.max(W,H)<56&&img.dataset.vector!=='1';made.single=dark/all>.97;made.plate=plate==='white'?'':plate??(dark/all>.8?'#eef0f4':'');
 if(plate==='white'){const g=copy.getContext('2d');g.globalCompositeOperation='source-in';g.fillStyle='#f3f5f8';g.fillRect(0,0,size,size)}
 if(made.plate||tiny){ctx.fillStyle=made.plate||'#ffffff14';round()}
 place(copy,l,t,r-l+1,b-t+1,size*(tiny?.56:made.plate?made.shape<.5?.82:.66:1));
 return made
}
const ink=canvas=>canvas.toDataURL('image/webp',.92),polish=img=>{const made=trim(img);return made?ink(made.canvas):''};
// A tiny fingerprint of the drawing, over grey. Tells the same logo in two sizes from two logos.
function signature(src,x,y,w,h){
 const c=el('canvas'),n=c.width=c.height=12,g=c.getContext('2d',{willReadFrequently:true}),k=n/Math.max(w,h);
 g.imageSmoothingQuality='high';g.fillStyle='#808080';g.fillRect(0,0,n,n);g.drawImage(src,x,y,w,h,(n-w*k)/2,(n-h*k)/2,w*k,h*k);
 return g.getImageData(0,0,n,n).data
}
const alike=(a,b)=>{let sum=0;for(let i=0;i<a.length;i+=4)sum+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);return sum/(a.length*.75*255)<.085};
// Older logos were trimmed again in every tab. Store the result once.
async function keepClean(){
 if(!cleaned.size)return;
 const blobs={},next=new Map();
 for(const [old,src] of cleaned){const key='logo-ready-'+uid();blobs[key]=src;next.set(old,key);readyIcons.set(key,readyIcons.get(old))}
 cleaned.clear();
 if(await change(m=>{for(const t of m.items)if(next.has(t.logo))t.logo=next.get(t.logo)},blobs))cleanup([...next.keys()]);
}
function cleanup(ids){
 if(!ids.length)return;
 locked(async()=>{const m=await load();const used=new Set(m.items.map(t=>t.logo));await db.remove(ids.filter(k=>k&&!used.has(k)))});
}
const sizeText=(q,w=q,h=q)=>q>=1000?trad('vetor'):w+' × '+h+' px';
// Firefox only draws a vector that says its own size.
function sized(svg){
 const box=(svg.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number),w=box[2]||parseFloat(svg.getAttribute('width'))||512,h=box[3]||parseFloat(svg.getAttribute('height'))||512,k=512/Math.max(w,h);
 if(box.length!==4)svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
 svg.setAttribute('width',w*k);svg.setAttribute('height',h*k);svg.removeAttribute('style');
 return new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'})
}
async function raster(blob){
 if(!blob.size||blob.size>4194304)throw Error();
 const vector=blob.type==='image/svg+xml',img=new Image();
 if(vector){const root=new DOMParser().parseFromString(await blob.text(),'image/svg+xml').documentElement;if(root.localName==='svg')blob=sized(root);img.dataset.vector='1'}
 const src=URL.createObjectURL(blob);
 try{
  img.src=src;await img.decode();
  const w=img.naturalWidth,h=img.naturalHeight;if(w*h>20000000||!(w&&h))throw Error();
  const made=trim(img);if(!made)throw Error();
  return {...made,img,w,h,q:vector?1024:made.shape<.6?Math.max(w,h):Math.min(w,h),data:ink(made.canvas)};
 }finally{URL.revokeObjectURL(src)}
}

// ---- Access to the sites: Firefox asks once and the answer stays
const anySite={origins:['https://*/*']};
let allowed=false;
const knowAccess=()=>browser.permissions.contains(anySite).then(v=>allowed=v,()=>false);
browser.permissions.onAdded?.addListener(knowAccess);browser.permissions.onRemoved?.addListener(knowAccess);
// Called right after a click. Someone who said no is only asked again by a button made for it.
const refused=()=>localStorage.getItem('acesso')==='nao';
function reach(byItself=false){
 if(allowed)return Promise.resolve(true);
 if(byItself&&refused())return Promise.resolve(false);
 return browser.permissions.request(anySite).catch(()=>false).then(v=>{allowed=v;v?localStorage.removeItem('acesso'):localStorage.setItem('acesso','nao');return v})
}
async function readResource(url,signal,limit,partial=false){
 const response=await fetch(url,{signal,credentials:'omit',referrerPolicy:'no-referrer'});
 if(!response.ok||!response.body||!response.url.startsWith('https:'))throw Error();
 const reader=response.body.getReader(),chunks=[];
 let bytes=0;
 while(true){
  const {done,value}=await reader.read();
  if(done)break;
  if(bytes+value.length>limit){
   reader.cancel().catch(()=>{});
   if(!partial)throw Error();
   chunks.push(value.slice(0,limit-bytes));break;
  }
  chunks.push(value);bytes+=value.length;
 }
 return {url:response.url,blob:new Blob(chunks,{type:response.headers.get('content-type')?.split(';')[0]||''})};
}

// ---- Where a logo can be
// The addresses above this one: ls.cursos.fgv.br, then cursos.fgv.br, then fgv.br.
// Stops before endings shared by many owners, such as com.br, ba.gov.br or github.io.
const endings=/^(?:com?|net|org|gov|gob|edu|ac|jus|leg|mil|mp|tv|blog|app|eco|ind|inf|art|adv|eng|med|emp|nom|or|ne|go)\.[a-z]{2}$|^[a-z]{2}\.(?:gov|leg|jus|mp)\.br$|^(?:github|gitlab|codeberg|itch)\.(?:io|page)$|^(?:blogspot|wordpress|wixsite|herokuapp|myshopify|tumblr|weebly|substack|notion|carrd|webflow|sharepoint|hotmart|azurewebsites|cloudfront|amazonaws)\.(?:com|io|site|co|net)(?:\.br)?$|^(?:vercel|netlify|web|firebaseapp|pages|workers|onrender|fly|streamlit|lovable|replit)\.(?:app|dev|com)$/;
function above(host){
 if(/^[\d.]+$|:/.test(host))return [];
 const list=[];let part=host.replace(/^www\./,'').split('.');
 while(part.length>2&&!endings.test(part.join('.'))){part=part.slice(1);const h=part.join('.');if(endings.test(h))break;list.push(h)}
 return list.slice(-2)
}
const largest=text=>/any/i.test(text)?1024:Math.max(0,...Array.from(text.matchAll(/(\d+)x(\d+)/gi),m=>Math.min(+m[1],+m[2])));
const address=(path,base)=>{try{const u=new URL(path,base);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}};
// The icons a page declares, in its tags and in the app manifest, best first.
async function declared(doc,base,read){
 const choices=new Map(),offer=(path,score,from=base)=>{const u=address(path,from);if(u)choices.set(u,Math.max(choices.get(u)||0,score))};let manifest;
 for(const n of doc?.querySelectorAll('link[rel][href]')||[]){
  const rel=n.getAttribute('rel').toLowerCase().split(/\s+/),path=n.getAttribute('href'),apple=rel.some(x=>x.startsWith('apple-touch-icon'));
  if(rel.includes('manifest'))manifest??=path;
  if(!apple&&!rel.includes('icon'))continue;
  offer(path,/\.svg(?:\?|$)/i.test(path)||n.getAttribute('type')==='image/svg+xml'?1024:largest(n.getAttribute('sizes')||'')||(apple?180:48));
 }
 const tile=doc?.querySelector('meta[name="msapplication-TileImage" i]')?.getAttribute('content');if(tile)offer(tile,144);
 if(manifest)try{
  const file=await read(new URL(manifest,base).href,262144);
  for(const i of JSON.parse(await file.blob.text()).icons||[]){
   const use=i.purpose||'any';if(!i.src||/^\s*monochrome\s*$/.test(use))continue;
   const size=/svg/.test(i.type||i.src)?1024:largest(i.sizes||'')||96;
   offer(i.src,use.includes('any')?size:size*.6,file.url);
  }
 }catch{}
 for(const [path,score] of [['/apple-touch-icon.png',179],['/favicon.svg',178],['/favicon.ico',16]])offer(path,score);
 return [...choices].sort((a,b)=>b[1]-a[1]).map(([url])=>({url}));
}
// The logo at the top of the page: named as a logo, in the header, linking to the home page.
const others=/partner|parceir|client|sponsor|patroc|payment|pagamento|social|facebook|instagram|twitter|youtube|whatsapp|linkedin|tiktok|google-?play|app-?store|flag|bandeira|avatar|loading|search|busca|menu|close|arrow|cart|carrinho|user/i;
function drawn(doc,base){
 const list=[],site=new URL(base),name=site.hostname.replace(/^www\./,'').split('.')[0].toLowerCase(),seen=new Set();
 const add=(score,what)=>{const key=what.url||what.svg.textContent+what.svg.innerHTML.slice(0,400);if((what.url||what.svg)&&!seen.has(key)){seen.add(key);list.push({score,mark:true,...what})}};
 for(const n of doc.querySelectorAll('script[type="application/ld+json"]')){
  const m=/"logo"\s*:\s*(?:\{[^{}]*?"(?:url|contentUrl)"\s*:\s*)?"([^"]{4,2000})"/.exec(n.textContent);
  if(m)try{add(6,{url:address(JSON.parse('"'+m[1]+'"'),base)})}catch{}
 }
 for(const n of doc.querySelectorAll('[itemprop=logo],meta[property="og:logo"]')){const p=n.getAttribute('content')||n.getAttribute('src')||n.getAttribute('href');if(p)add(6,{url:address(p,base)})}
 const words=n=>['id','class','alt','title','aria-label','src','data-src'].map(a=>n.getAttribute(a)||'').join(' ').slice(0,600);
 for(const n of [...doc.querySelectorAll('img,svg')].slice(0,160)){
  const own=words(n)+' '+(n.querySelector?.('title')?.textContent||''),named=name.length>2&&own.toLowerCase().includes(name),link=n.closest('a[href]');
  let near='',at=n.parentElement;for(let i=0;i<3&&at;i++,at=at.parentElement)near+=' '+words(at);
  if(others.test(own)&&!named||n.parentElement?.closest('svg'))continue;
  let score=/logo|brand|marca/i.test(own)?4:/logo|brand|marca/i.test(near)?3:0;
  if(n.closest('header,nav,[role=banner]')||/header|topo|navbar/i.test(near))score+=2;
  if(link)try{const u=new URL(link.getAttribute('href'),base);if(u.hostname===site.hostname&&/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/?|index\.\w+|home\/?)?$/i.test(u.pathname))score+=3}catch{}
  if(named)score+=2;if(n.closest('footer')||/footer|rodape/i.test(near))score-=4;
  if(score<5)continue;
  if(n.localName==='img'){
   const set=(n.getAttribute('srcset')||n.getAttribute('data-srcset')||'').split(/,\s+/).map(x=>x.trim().split(/\s+/)).sort((a,b)=>parseFloat(b[1]||1)-parseFloat(a[1]||1))[0]?.[0];
   const path=[set,n.getAttribute('data-src'),n.getAttribute('data-lazy-src'),n.getAttribute('src')].find(p=>p&&!p.startsWith('data:'));if(path)add(score,{url:address(path,base)})
  }else{
   const svg=n.cloneNode(true);let whole=true;
   for(const use of svg.querySelectorAll('use')){
    const ref=use.getAttribute('href')||use.getAttribute('xlink:href')||'',to=ref[0]==='#'&&doc.getElementById(ref.slice(1));if(!to){whole=false;break}
    if(to.hasAttribute('viewBox')&&!svg.hasAttribute('viewBox'))svg.setAttribute('viewBox',to.getAttribute('viewBox'));
    if(!svg.querySelector('#'+CSS.escape(to.id)))svg.prepend(to.cloneNode(true))
   }
   if(whole&&svg.querySelector('path,rect,circle,ellipse,polygon,use,image,text')&&svg.outerHTML.length<200000)add(score,{svg})
  }
 }
 return list.sort((a,b)=>b.score-a.score).slice(0,3)
}
// How much each finding is worth when nobody chooses. The site's own icon wins while it is sharp enough.
const worth=f=>{const size=Math.min(f.q,1024)/10;return !f.mark&&f.own?f.q>=96?1000+size:f.q>=40?600+size:100+size:f.mark?(f.own?300:200)+(f.shape>.6?400:0)*(f.q>=64)+size/10:(f.q>=96?500:80)+size};
// Every logo found for a site, best first. With `all`, up to six to choose from; without it, stops at the first good one.
async function findLogos(u,{all=true,signal}={}){
 const end=AbortSignal.any([AbortSignal.timeout(all?9000:12000),...signal?[signal]:[]]),read=(url,limit,partial)=>readResource(url,AbortSignal.any([end,AbortSignal.timeout(4000)]),limit,partial);
 const found=[],ok=()=>!all&&found.some(f=>f.own&&!f.mark&&f.q>=192);
 async function take({url,svg,mark},own,host){
  if(end.aborted||ok())return;
  try{
   const f={...await raster(svg?sized(svg):(await read(url,4194304)).blob),own,host,mark:!!mark};
   const twin=found.find(x=>alike(x.sign,f.sign));if(!twin)return found.push(f);
   // The same drawing twice: keeps the sharper one, with the best origin of the two.
   const keep=f.q>twin.q?f:twin;Object.assign(twin,keep,{own:own||twin.own,mark:f.mark&&twin.mark,host:own?host:twin.host});
  }catch{}
 }
 async function visit(hosts,own){
  let doc,base='https://'+hosts[0]+'/';
  for(const h of hosts)try{
   const page=await read('https://'+h+'/',393216,true),to=new URL(page.url),site=hosts[0].split('.').slice(-2).join('.');base='https://'+h+'/';
   // Sent to the sign-in of someone else: that page has the wrong logo.
   if(!to.hostname.endsWith(site)&&/log-?in|sign-?in|auth|sso|account|saml/i.test(page.url))break;
   base=page.url;if(page.blob.type.includes('html')){doc=new DOMParser().parseFromString(await page.blob.text(),'text/html');const b=doc.querySelector('base[href]')?.getAttribute('href');if(b)base=address(b,base)||base}break
  }catch{}
  const host=hosts[0].replace(/^www\./,''),icons=await declared(doc,base,read),marks=doc?drawn(doc,base):[];
  if(new URL(base).hostname!==hosts[0]&&own)icons.push({url:'https://'+hosts[0]+'/favicon.ico'});
  const jobs=[...icons.slice(0,all?own?6:4:8),...all?marks:[]],work=async()=>{while(jobs.length)await take(jobs.shift(),own,host)};
  await Promise.all(Array.from({length:all?4:1},work));
  if(!all&&!found.some(f=>f.own&&!f.mark&&f.q>=40))for(const m of marks)await take(m,own,host)
 }
 const up=async()=>{for(const h of above(u.hostname).reverse()){await visit([h,'www.'+h],false);if(found.some(f=>!f.own))break}};
 if(all)await Promise.all([visit([u.host],true),up()]);
 else{await visit([u.host],true);if(!found.some(f=>f.own&&f.q>=40))await up()}
 if(signal?.aborted)return [];
 const list=found.sort((a,b)=>worth(b)-worth(a)).slice(0,all?6:1),tell=f=>(f.own?trad(f.mark?'Logo da página':'Ícone do site'):trad(f.mark?'Logo de {0}':'Ícone de {0}',f.host))+', '+sizeText(f.q,f.w,f.h);
 const out=list.map(f=>({q:f.q,data:f.data,info:tell(f)}));
 // Few findings: the best one also comes on other backgrounds.
 const top=list[0];if(all&&top?.loose)for(const [plate,word] of top.single?[['white','em branco']]:[['#eef0f4','fundo claro'],['#0b1017','fundo escuro'],['','sem fundo']]){
  if(out.length>3||plate===top.plate)continue;const made=trim(top.img,192,plate);out.push({q:top.q,data:ink(made.canvas),info:tell(top)+', '+trad(word)})
 }
 return out
}
const findLogo=async(u,o)=>(await findLogos(u,{...o,all:false}))[0]||null;
