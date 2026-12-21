'use strict';
// News sources and folders: the window that manages them and the reader of RSS and Atom.
document.body.insertAdjacentHTML('beforeend',`<dialog id="manager"><nav><h2>Configurar notícias</h2><span></span><button id="done" class="close" aria-label="Fechar"><svg class="ic"><use href="#i-close"/></svg></button></nav>
<div class="tabs"><button id="sources">Fontes</button><button id="folders">Pastas</button></div>
<div id="content"></div><small id="warn"></small></dialog>`);
window.fontes=(()=>{
const manager=$('#manager'),content=$('#content'),{node,button,folderName,fresh,colors,update,store}=noticias,id=()=>crypto.randomUUID();let mode='sources';dialogo(manager);
const permission=url=>'https://'+new URL(url).hostname+'/*';
function https(url){
 const u=new URL(url);
 if(u.protocol!=='https:'||u.username||u.password)throw Error('Endereço inválido');
 return u.href
}
window.validateNews=n=>{
 const folders=n.folders.map(f=>({name:String(f.name).slice(0,40),key:String(f.key)}));
 const sources=n.sources.map(s=>({key:String(s.key),name:String(s.name).slice(0,40),url:https(s.url),on:!!s.on,folder:String(s.folder)}));
 const bookmarks=n.bookmarks.map(a=>({key:normalize(a.url),url:normalize(a.url),title:String(a.title),desc:String(a.desc),source:String(a.source),folder:String(a.folder),date:Number(a.date)||0}));
 return {folders,sources,bookmarks,rev:id(),visible:n.visible!==false,auto:n.auto!==false,city:n.city!==false}
};
function switchTab(next){
 mode=next;
 for(const k of ['folders','sources'])$('#'+k).classList.toggle('selected',k===mode);
 const isSource=mode==='sources';
 content.replaceChildren();
 const top=node('div','','line');
 top.append(node('b',isSource?'Minhas fontes':'Minhas pastas','fill'),button(isSource?'Nova fonte':'Nova pasta',()=>edit(), 'primary'));
 content.append(top,node('p',isSource?'Ative ou desative as fontes. Ao atualizar, permita a leitura dos sites selecionados.':'As pastas aparecem como filtros. Destaques reúne todas as fontes ativas. Salvas guarda sua lista de leitura.'));
 if(isSource){
  const auto=node('input');auto.type='checkbox';auto.checked=noticias.model.auto;
  auto.onchange=()=>{noticias.model.auto=auto.checked;store()};
  const label=node('label');label.append(auto,' Atualizar a cada 30 min com a nova aba visível');
  content.append(label,button('Atualizar fontes',()=>update(noticias.model.sources.filter(s=>s.on))));
 }
 for(const item of noticias.model[mode]){
  const line=node('div','','line entry'),text=node('div',item.name,'fill');
  if(isSource){
   const check=node('input');check.type='checkbox';check.checked=item.on;check.setAttribute('aria-label',trad('Ativar {0}',item.name));
   check.onchange=()=>{item.on=check.checked;store();if(item.on)update([item])};line.append(check);
   text.append(node('small',folderName(item.folder)+' · '+(fresh(item).status||'RSS / Atom')));
   if(item.url)text.title=item.url
  }else{
   const dot=node('span','','dot');dot.style.background=colors[item.key]||'#67e7cd';line.append(dot);
   const count=noticias.model.sources.filter(s=>item.key==='all'||s.folder===item.key).length;
   text.append(node('small',count+(count===1?' fonte':' fontes')))
  }
  line.append(text,button('Editar',()=>edit(item)),button('Remover',()=>remove(item),'danger'));
  content.append(line)
 }
 if(!isSource){
  const line=node('div','','line entry'),check=node('input'),text=node('div','Alagoinhas','fill');check.type='checkbox';check.checked=noticias.model.city!==false;check.setAttribute('aria-label','Mostrar a aba Alagoinhas');
  check.onchange=()=>{noticias.model.city=check.checked;store()};text.append(node('small','Aba própria, com tudo o que sai sobre a cidade. Ocultar não apaga o que foi guardado.'));line.append(check,text);content.append(line)
 }
 if(!isSource&&!noticias.model.folders.some(f=>f.key==='all'))content.append(button('Restaurar Destaques',()=>{if(noticias.model.folders.some(f=>f.name.toLowerCase()==='destaques'))return wrong('Renomeie a pasta Destaques existente primeiro.');noticias.model.folders.unshift({name:'Destaques',key:'all'});store();switchTab(mode)}));
}
async function remove(item){
 if(!await ask(trad(mode==='sources'?'Remover a fonte “{0}”?':'Remover a pasta “{0}”?',item.name)+(mode==='folders'&&item.key!=='all'?' '+trad('As fontes dela vão para Geral.'):''),{ok:'Remover'}))return;
 noticias.model[mode]=noticias.model[mode].filter(x=>x.key!==item.key);
 if(mode==='folders')for(const s of noticias.model.sources)if(s.folder===item.key)s.folder='general';
 store();switchTab(mode)
}
function edit(item){
 const isSource=mode==='sources';
 content.innerHTML='<form><label>Nome<input id="label" required maxlength="40"></label><div id="fields"></div><div class="line end"><button type="button" id="cancel">Cancelar</button><button class="primary">Salvar</button></div></form>';
 const name=$('#label');name.value=item?.name||'';name.placeholder=isSource?'Ex. Jornal da Bahia':'Ex. Bahia';
 if(isSource){
  if(isSource)$('#fields').innerHTML='<label>Endereço do feed RSS ou Atom<input id="feed" required type="url" placeholder="https://exemplo.com/feed.xml"></label>';
  if($('#feed'))$('#feed').value=item?.url||'';
  const label=node('label','Pasta'),select=node('select');select.id='destination';
  select.add(new Option('Geral','general'));
  for(const f of noticias.model.folders)if(f.key!=='all')select.add(new Option(f.name,f.key));
  select.value=item?.folder||noticias.model.folders.find(f=>f.key===noticias.filter&&f.key!=='all')?.key||'general';
  label.append(select);$('#fields').append(label);
  if(isSource)$('#fields').append(node('p','Use o endereço HTTPS do feed RSS ou Atom. Ao salvar, o Firefox pode solicitar acesso ao domínio.'))
 }
 $('#cancel').onclick=()=>switchTab(mode);
 name.focus();
 content.querySelector('form').onsubmit=e=>{
  e.preventDefault();const title=name.value.trim();
  if(!title||noticias.model[mode].some(x=>x!==item&&x.name.toLowerCase()===title.toLowerCase())||(!isSource&&['geral','salvas','radar','alagoinhas'].includes(title.toLowerCase())))return wrong('Escolha outro nome.');
  const record=item||{key:id(),on:true};
  if(isSource){
   {
    const url=new URL($('#feed').value.trim());
    if(url.protocol!=='https:'||url.username||url.password)return wrong('Use um feed HTTPS sem credenciais.');
    if(noticias.model.sources.some(x=>x!==item&&x.url===url.href))return wrong('Esta fonte já está cadastrada.');
    if(record.url!==url.href){record.url=url.href}
   }
   record.folder=$('#destination').value;noticias.filter=record.folder
  }else noticias.filter=record.key;
  record.name=title;if(!item)noticias.model[mode].push(record);
  store();switchTab(mode);if(isSource&&record.on)update([record])
 }
}
$('#sources').onclick=()=>switchTab('sources');
$('#folders').onclick=()=>switchTab('folders');
function parseFeed(xml,source){
 if(/<!DOCTYPE/i.test(xml))throw Error('XML incompatível');
 const doc=new DOMParser().parseFromString(xml,'application/xml');
 const result=[];
 for(const entry of doc.querySelectorAll('item,entry')){
  const title=plain(entry.querySelector('title')?.textContent).slice(0,240);
  const link=entry.querySelector('link[rel="alternate"],link:not([rel])');
  const raw=link?.getAttribute('href')||link?.textContent.trim();
  if(!raw||!title)continue;
  try{
   const url=normalize(new URL(raw,source.url).href);
   const desc=plain(entry.querySelector('description,summary')?.textContent).slice(0,540);
   const date=Date.parse(entry.querySelector('pubDate,published,updated')?.textContent)||0;
   result.push({key:url,title,url,desc,date});
   if(result.length===20)break
  }catch{}
 }
 if(!result.length)throw Error('Feed sem matérias válidas');
 return result.sort((a,b)=>b.date-a.date)
}
function plain(text=''){
 const entities={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
 return text.replace(/<[^>]*>/g,' ').replace(/&(amp|lt|gt|quot|apos|nbsp|#\d+);/g,(_,v)=>v[0]==='#'?String.fromCodePoint(Math.min(1114111,+v.slice(1))):entities[v]).replace(/\s+/g,' ').trim()
}
async function readSource(source){
 const key=source.key,url=source.url;
 try{
  if(!await browser.permissions.contains({origins:[permission(url)]}))return {key,url,status:'Autorize em Atualizar fontes'};
  const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000),cache:'no-cache'});
  if(!response.ok||!response.url.startsWith('https:'))throw Error();
  const stream=response.body.getReader(),decoder=new TextDecoder();
  let size=0,xml='';
  while(true){
   const {done,value}=await stream.read();if(done)break;
   size+=value.byteLength;if(size>4194304){await stream.cancel();throw Error()}
   xml+=decoder.decode(value,{stream:true})
  }
  const items=parseFeed(xml+decoder.decode(),source);
  return {key,url,items,status:trad('{0} matérias',items.length),success:Date.now()}
 }catch{return {key,url,status:'Erro ao ler o feed. Confira o endereço.'}}
}
async function busca(list,automatic){
  await navigator.locks.request('news-fetch',async()=>{
   const latest=(await db.get('feed')).feed;
   if(automatic&&latest?.checked>Date.now()-1800000){noticias.feed=latest;return}
   const updates=await Promise.all(list.map(readSource)),data={...latest?.data};
   for(const {key,...record} of updates){
    if(noticias.model.sources.some(s=>s.key===key&&s.url===record.url))data[key]=record.items||data[key]?.url!==record.url?record:{...data[key],...record}
   }
   for(const key in data)if(!noticias.model.sources.some(s=>s.key===key))delete data[key];
   noticias.feed={checked:Date.now(),data};await db.set({feed:noticias.feed})
  })
}
$('#done').onclick=()=>manager.close();
return {busca,abre(){switchTab('sources');if(!manager.open)manager.showModal()},atualiza(){if(manager.open&&!content.querySelector('form'))switchTab(mode)}};
})();
