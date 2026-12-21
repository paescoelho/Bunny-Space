'use strict';
// Reading a copy made by this or by older versions. Used on the first run and when restoring.
function legacy(v){
 return {spaces:[{id:home,name:trad('Pessoal')}],opt:{...base,oled:!!v.oled,blank:!!v.blank,clock:v.show===false?'off':'m'},items:v.items.map(t=>({id:uid(),name:t.name,url:normalize(t.url),parent:home,png:t.png}))};
}
async function prepare(v,images={}){
 if(!v.spaces)v=legacy(v);
 if(!v.spaces.length||v.spaces[0].id!==home)throw Error();
 const keys=new Set(),parents=new Set(),blobs={},opt={...base};
 for(const k in base)if(typeof base[k]==='boolean'&&typeof v.opt[k]==='boolean')opt[k]=v.opt[k];
 for(const [k,vals] of Object.entries({size:['s','m','l'],clock:['off','s','m','l'],sleep:['0','1','5','15'],passeio:['0','1','2']}))if(vals.includes(v.opt[k]))opt[k]=v.opt[k];
 if(Number.isInteger(v.opt.alpha)&&v.opt.alpha>=0&&v.opt.alpha<=100)opt.alpha=v.opt.alpha;
 const c=v.opt.city;
 if(c&&typeof c.name==='string'&&Math.abs(c.la)<=90&&Math.abs(c.lo)<=180)opt.city={name:c.name.slice(0,80),area:String(c.area||'').slice(0,80),la:+c.la,lo:+c.lo};
 function common(t){
  if(typeof t.id!=='string'||!/^[a-z0-9-]{1,64}$/i.test(t.id)||keys.has(t.id)||!t.name.trim())throw Error();
  keys.add(t.id);return {id:t.id,name:t.name.trim().slice(0,100)};
 }
 const spaces=v.spaces.map(s=>{parents.add(s.id);return common(s)});
 const items=v.items.map(t=>{
  const a={...common(t),parent:t.parent};
  if(!t.url){if(!spaces.some(s=>s.id===a.parent))throw Error();parents.add(a.id)}
  else{
   a.url=normalize(t.url);
   const img=t.png||images[t.logo];
   if(typeof img==='string'&&img.length<150000&&/^data:image\/(png|webp);base64,[a-zA-Z0-9+/=]+$/.test(img)){
    a.logo=(String(t.logo).startsWith('logo-ready-')?'logo-ready-':'logo-')+uid();blobs[a.logo]=img;a.autoLogo=!!t.autoLogo;if(t.q>0)a.q=+t.q;
   }
   if(/^[a-z]{2,10}$/.test(t.tipo))a.tipo=t.tipo;
  }
  return a;
 });
 if(items.some(i=>!parents.has(i.parent)))throw Error();
 if(spaces.length>1)opt.multi=true;
 return {model:{items,spaces,opt,rev:uid()},...blobs};
}
