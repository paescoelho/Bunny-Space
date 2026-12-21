'use strict';
// Safari has no requestIdleCallback: without it the page stopped after drawing the shortcuts
// (no tour, no rabbit, "Falha ao abrir o armazenamento"). A short timer does the same job.
if(!('requestIdleCallback' in globalThis)){
 globalThis.requestIdleCallback=(f,o)=>{const t0=Date.now();return setTimeout(()=>f({didTimeout:!!o?.timeout,timeRemaining:()=>Math.max(0,12-(Date.now()-t0-40))}),40)};
 globalThis.cancelIdleCallback=id=>clearTimeout(id);
}
// Bunny Space on the web (for Safari on the iPhone, and any other browser).
// The page is the same as the extension's; the few extension calls it makes are answered here, with the
// browser's own storage. Nothing leaves the device except the weather, as in the extension.
{
 const ST='kv';let banco;
 const abre=()=>banco??=new Promise((ok,no)=>{const r=indexedDB.open('bunny',1);r.onupgradeneeded=()=>r.result.createObjectStore(ST);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 const lista=k=>k==null?null:typeof k==='string'?[k]:Array.isArray(k)?k:Object.keys(k);
 const ouvintes=new Set(),canal='BroadcastChannel' in self?new BroadcastChannel('bunny'):null;
 const avisa=c=>{for(const f of ouvintes)try{f(c,'local')}catch{}};
 if(canal)canal.onmessage=e=>avisa(e.data);
 const muda=c=>{canal?.postMessage(c);queueMicrotask(()=>avisa(c))};
 const local={
  async get(k){
   const keys=lista(k),out=k&&typeof k==='object'&&!Array.isArray(k)?{...k}:{},d=await abre();
   return new Promise((ok,no)=>{const t=d.transaction(ST),s=t.objectStore(ST);
    if(keys)for(const key of keys){const r=s.get(key);r.onsuccess=()=>{if(r.result!==undefined)out[key]=r.result}}
    else{const c=s.openCursor();c.onsuccess=()=>{const x=c.result;if(x){out[x.key]=x.value;x.continue()}}}
    t.oncomplete=()=>ok(out);t.onerror=t.onabort=()=>no(t.error)})},
  async set(o){
   const antes=await local.get(Object.keys(o)),d=await abre();
   await new Promise((ok,no)=>{const t=d.transaction(ST,'readwrite'),s=t.objectStore(ST);for(const [k,v] of Object.entries(o))s.put(v,k);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)});
   const c={};for(const [k,v] of Object.entries(o))c[k]={oldValue:antes[k],newValue:v};muda(c)},
  async remove(k){
   const keys=lista(k),antes=await local.get(keys),d=await abre();
   await new Promise((ok,no)=>{const t=d.transaction(ST,'readwrite'),s=t.objectStore(ST);for(const key of keys)s.delete(key);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)});
   const c={};for(const key of keys)if(key in antes)c[key]={oldValue:antes[key]};if(Object.keys(c).length)muda(c)},
  async clear(){const d=await abre();await new Promise(ok=>{const t=d.transaction(ST,'readwrite');t.objectStore(ST).clear();t.oncomplete=ok})},
  onChanged:{addListener:f=>ouvintes.add(f),removeListener:f=>ouvintes.delete(f)}
 };
 const sessao={async get(k){const o={};for(const key of lista(k)||[]){const v=sessionStorage.getItem('s:'+key);if(v!=null)o[key]=JSON.parse(v)}return o},
  async set(o){for(const [k,v] of Object.entries(o))sessionStorage.setItem('s:'+k,JSON.stringify(v))},async remove(k){for(const key of lista(k))sessionStorage.removeItem('s:'+key)}};
 // Ask the browser to keep the data, so Safari does not clear it after days without a visit.
 navigator.storage?.persist?.().catch(()=>{});
 const sim=async()=>true,nao=async()=>false,evento={addListener(){},removeListener(){}};
 // A web page cannot read other sites, so there is no logo search; the weather service accepts pages.
 const pede=async p=>!p?.origins||p.origins.every(o=>o.includes('open-meteo.com'));
 globalThis.browser={
  storage:{local,session:sessao,sync:null,onChanged:local.onChanged},
  permissions:{contains:pede,request:pede,remove:sim,getAll:async()=>({origins:[],permissions:[]}),onAdded:evento,onRemoved:evento},
  runtime:{getManifest:()=>({version:'3.0.4'}),sendMessage:nao,getURL:p=>new URL(p,location.href).href,onMessage:evento},
  bookmarks:null
 };
 document.documentElement.classList.add('web');
}
// No zoom. Safari ignores user-scalable=no, so the pinch gesture itself is cancelled.
for(const ev of ['gesturestart','gesturechange','gestureend'])document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
