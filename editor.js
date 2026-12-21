'use strict';
// The window that creates and edits shortcuts and folders.
document.body.insertAdjacentHTML('beforeend',`<dialog id="edit"><form><h2>Novo atalho</h2>
<label class="site">Endereço<input id="url" maxlength="8192" placeholder="exemplo.com"></label>
<label>Nome<input id="name" maxlength="100" placeholder="Usar nome do domínio"></label>
<label class="site">Tipo de site, para o mascote<select id="tipo"><option value="">Automático</option></select></label>
<label id="dest">Salvar em<select id="target"></select></label>
<div class="site logo"><div id="thumb"></div><div><div class="row"><button type="button" id="seek"><svg class="ic"><use href="#i-seek"/></svg>Procurar logos</button><button type="button" id="choose">Escolher arquivo</button><button type="button" id="resetLogo">Padrão</button></div><small id="logoInfo" role="status"></small></div><input hidden id="image" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml,image/x-icon"></div>
<div class="site" id="opcoes" role="radiogroup" aria-label="Opções de logo"></div>
<label class="site"><input type="checkbox" id="auto" checked> Procurar o logo sozinho</label><small class="site" id="avisoAcesso">Na primeira vez, o Firefox pergunta se o Bunny pode acessar os sites. Vale para todos, sem perguntar de novo.</small>
<footer><button type="button" id="del">Excluir</button><span></span><button type="button" class="close">Cancelar</button><button id="save">Salvar</button></footer></form></dialog>`);
const edit=$('#edit');let selected='',draft,draftQ=0,hunt;dialogo(edit);
// `hunt` is the search of the moment: one per site, shared by the choices and by Save, dropped with the window.
// The row of choices has its place from the start: a button that moved under the mouse would lose the click.
let roomy=false;const slots=calm=>Array.from({length:5},()=>el('span',null,calm?'vago quieto':'vago')),clearRow=()=>$('#opcoes').replaceChildren(...roomy?slots(true):[]);
const drop=()=>{if(hunt&&!hunt.over){if(!hunt.kept)hunt.stop.abort();bunny()}hunt=undefined;clearRow();$('#seek').disabled=false};
edit.addEventListener('close',drop);
function seek(u,asked){
 if(document.documentElement.classList.contains('web'))return;
 drop();const mine=hunt={origin:u.origin,stop:new AbortController()},box=$('#opcoes'),now=draft||draft===null?'':$('#thumb>img')?.src;
 $('#seek').disabled=true;$('#logoInfo').textContent=trad('Procurando logos em {0}…',u.hostname.replace(/^www\./,''));bunny('busca');
 box.replaceChildren(...slots());
 mine.done=asked.then(async ok=>{
  if(!ok)return mine.denied=true,[];
  return findLogos(u,{signal:mine.stop.signal})
 }).catch(()=>[]).then(list=>{
  mine.over=true;
  if(hunt===mine){
   $('#seek').disabled=false;bunny();
   if(list.length){showChoices(list,now);bunny('festa')}
   else{clearRow();$('#logoInfo').textContent=mine.denied?'Sem acesso aos sites. Clique em Procurar logos para liberar ou escolha um arquivo.':'Nenhum logo encontrado neste site. Escolha um arquivo.';bunny('nao')}
   notes()
  }
  return list
 });
 return mine.done
}
// Up to six logos side by side. The best one comes marked; arrows or a click change it.
function showChoices(list,now){
 const box=$('#opcoes'),all=now?[...list.slice(0,5),{data:now,info:'Logo atual',old:true}]:list;
 const pick=i=>{
  const o=all[i];[...box.children].forEach((b,n)=>{b.setAttribute('aria-checked',n===i);b.tabIndex=n===i?0:-1});
  if(o.old){draft=undefined;draftQ=0}else{draft=o.data;draftQ=i?0:o.q}  // a logo chosen by hand is never replaced by the automatic search
  showLogo(o.data,o.info)
 };
 box.replaceChildren(...all.map((o,i)=>{
  const b=el('button'),img=new Image();b.type='button';b.title=o.info;b.setAttribute('role','radio');b.setAttribute('aria-label',o.info);img.src=o.data;img.alt='';b.append(img);b.onclick=()=>pick(i);
  if(!calmly.matches)b.animate([{opacity:0,transform:'scale(.86)'},{}],{duration:200,delay:i*28,fill:'backwards',easing:'cubic-bezier(.2,.8,.25,1)'});
  return b
 }));
 box.onkeydown=e=>{const i=[...box.children].indexOf(document.activeElement),to={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:-1}[e.key];if(i<0||to===undefined)return;e.preventDefault();const b=[...box.children].at(to%all.length);b.focus();b.click()};
 pick(0)
}
const notes=()=>{$('#avisoAcesso').hidden=allowed||refused()||edit.dataset.kind==='folder'||!$('#auto').checked};
// With the access given, a new address brings its logos at once, with no click.
function suggest(){
 let u;try{u=new URL(normalize($('#url').value))}catch{return}
 if(!allowed||!$('#auto').checked||hunt?.origin===u.origin||u.protocol!=='https:'||!/\.[a-z][a-z-]+$/i.test(u.hostname)||brand(u.href))return;
 const twin=sameSite(u);if(twin)return db.get(twin.logo).then(r=>{if(!draft&&!hunt&&edit.open&&r[twin.logo])showLogo(r[twin.logo],'O mesmo logo do atalho que você já tem deste site.')});
 seek(u,Promise.resolve(true))
}
const sameSite=u=>!selected&&state.items.find(t=>t.autoLogo&&t.logo&&t.url&&new URL(t.url).origin===u.origin);
// Shows the exact picture the card will use.
function showLogo(src,info=''){
 const box=$('#thumb');box.replaceChildren();
 if(src){const img=new Image();img.src=src;img.alt='Logo';box.append(img)}
 else{try{const url=normalize($('#url').value);box.append(symbol({url,name:$('#name').value||new URL(url).hostname}))}catch{box.append(icon('seek'))}}
 $('#logoInfo').textContent=info;
}
// The kinds come from the same file the mascot uses, read only when this window opens.
async function kinds(item){
 const box=$('#tipo');await need('tipos.js').catch(()=>{});if(typeof tipoDoSite==='undefined')return;
 if(box.length<2)for(const [k,v] of [...Object.entries(tipoDoSite.nomes),['geral','Nenhum']])box.add(new Option(v,k));
 const guess=()=>{const k=tipoDoSite.doEndereco(/^https?:/i.test($('#url').value)?$('#url').value:'https://'+$('#url').value,$('#name').value);box.options[0].text=trad('Automático')+(k?' ('+trad(tipoDoSite.nomes[k])+')':'')};
 box.value=item?.tipo||'';guess();$('#url').oninput=$('#name').oninput=guess;
}
async function editar(id='',isFolder=false,preset={}){
 const item=by(id);if(item)isFolder=!item.url;
 if(!isFolder)await knowAccess();
 roomy=!isFolder&&allowed&&!item?.logo;drop();selected=id;draft=undefined;draftQ=0;
 $('#edit form').reset();edit.dataset.kind=isFolder?'folder':'site';
 document.querySelectorAll('.site').forEach(d=>d.hidden=isFolder);
 if(!isFolder)kinds(item);
 $('#url').required=!isFolder;$('#name').required=isFolder;
 $('#edit h2').textContent=(id?'Editar ':'Nov'+(isFolder?'a ':'o '))+(isFolder?'pasta':'atalho');
 $('#del').hidden=!id;$('#url').value=item?.url||preset.url||'';$('#name').value=(item?.name||preset.name||'').slice(0,100);
 const dest=$('#target');dest.replaceChildren();
 for(const s of spaces()){
  dest.add(new Option(s.name,s.id));
  if(!isFolder)for(const f of state.items.filter(t=>!t.url&&t.parent===s.id))dest.add(new Option(s.name+'  /  '+f.name,f.id));
 }
 dest.value=item?.parent||opened||space;$('#dest').hidden=dest.length<2;
 showLogo();$('#auto').checked=!item?.logo;notes();edit.showModal();$(isFolder?'#name':'#url').focus();
 if(item?.logo){const r=await db.get(item.logo);if(selected===id&&draft===undefined&&edit.open)showLogo(r[item.logo],item.q?trad('Logo atual, {0}',sizeText(item.q)):'')}
 if(!id&&!isFolder)suggest()
}
$('#choose').onclick=()=>$('#image').click();
$('#resetLogo').onclick=()=>{drop();draft=null;draftQ=0;showLogo('','Vai usar o logo padrão.');$('#auto').checked=false};
$('#url').onchange=()=>{
 let o='';try{o=new URL(normalize($('#url').value)).origin}catch{}
 // Logos of the previous address do not follow to another site.
 if(hunt&&hunt.origin!==o){drop();if(draft){draft=undefined;draftQ=0}}
 if(!draft&&!hunt)showLogo();suggest()
};
$('#url').onpaste=()=>setTimeout(()=>$('#url').onchange());
$('#auto').onchange=()=>{notes();suggest()};
$('#seek').onclick=async()=>{
 let u;try{u=new URL(normalize($('#url').value))}catch{return wrong('Preencha o endereço do site primeiro.')}
 if(u.protocol!=='https:')return wrong('A busca funciona em sites HTTPS.');
 seek(u,reach())
};
$('#image').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';$('#save').disabled=true;
 try{const made=await raster(f);drop();draft=made.data;draftQ=0;showLogo(draft,trad('Seu arquivo, {0}',sizeText(made.q,made.w,made.h)));$('#auto').checked=false}
 catch{oops('Imagem inválida. Use um logo de até 4 MB.')}
 finally{$('#save').disabled=false}
};
$('#edit form').onsubmit=async e=>{
 e.preventDefault();const id=selected||uid(),prev=by(id),isFolder=edit.dataset.kind==='folder';
 const item={id,parent:$('#target').value,name:$('#name').value.trim()},blobs={};let pending;
 if(isFolder){if(!item.name)return wrong('Dê um nome à pasta.')}
 else{
  try{item.url=normalize($('#url').value)}catch{return wrong('Use um endereço HTTP ou HTTPS válido, sem credenciais.')}
  const u=new URL(item.url);if($('#tipo').value)item.tipo=$('#tipo').value;
  if(state.items.some(t=>t.id!==id&&t.url===item.url&&t.parent===item.parent))return wrong('Este endereço já está aqui.');
  item.name||=trad(brand(item.url)?.name||'')||u.hostname.replace(/^www\./,'');
  if(draft){item.logo='logo-ready-'+uid();blobs[item.logo]=draft;if(draftQ){item.autoLogo=true;item.q=draftQ}}
  else if(draft===undefined&&prev?.logo&&new URL(prev.url).origin===u.origin){item.logo=prev.logo;item.autoLogo=!!prev.autoLogo;if(prev.q)item.q=prev.q}
  const searching=hunt?.origin===u.origin;
  if(!draft&&searching&&!hunt.over){hunt.kept=true;pending=hunt.done.then(list=>list[0]||null)}
  else if(!draft&&!searching&&$('#auto').checked&&!document.documentElement.classList.contains('web')&&!brand(item.url)&&u.protocol==='https:'){
   const reusable=!prev&&draft===undefined&&sameSite(u);
   if(reusable){
    item.logo=reusable.logo;item.autoLogo=true;if(reusable.q)item.q=reusable.q;
   }else{
   const had=refused();
   pending=reach(true).then(ok=>ok?findLogo(u):had?'':false).catch(()=>null);
   }
  }
 }
 edit.close();
 const ok=await change(m=>{
  const idx=m.items.findIndex(t=>t.id===id);
  if(!m.spaces.some(s=>s.id===item.parent)&&!m.items.some(t=>!t.url&&t.id===item.parent))return false;
  if(idx===-1)m.items.push(item);else m.items[idx]=item;
 },blobs);
 if(!ok)return;
 if(!bunny.fora)bunny(isFolder&&!prev?'surpresa':'pula');if(!prev)dispatchEvent(new Event('bunny-novo'));
 if(prev?.logo&&prev.logo!==item.logo)cleanup([prev.logo]);
 if(pending){
  const made=await pending;
  // '' means that the access was refused before: said once, never repeated.
  if(!made){if(made!==''&&!folder.open)toast(made===false?'Sem acesso aos sites, o atalho fica com a inicial. Dá para liberar em Preferências, Logos.':'Logo não encontrado. Edite o atalho e use Procurar logos.');return}
  const key='logo-ready-'+uid();
  await change(m=>{const t=m.items.find(t=>t.id===id);if(t?.url!==item.url||t.logo!==item.logo)return false;t.logo=key;t.autoLogo=true;t.q=made.q},{[key]:made.data});
  if(item.logo)cleanup([item.logo]);
 }
};
$('#del').onclick=async()=>{
 const id=selected,item=by(id);if(!item)return;
 if(!item.url&&!await ask('Excluir a pasta? Os atalhos dela continuam neste espaço.',{ok:'Excluir pasta'}))return;
 const children=state.items.filter(t=>t.parent===id).map(t=>t.id),pos=state.items.indexOf(item);
 edit.close();if(folder.open)folder.close();
 if(!await change(m=>{m.items=m.items.filter(t=>t.id!==id);for(const t of m.items)if(t.parent===id)t.parent=item.parent}))return;
 let expired=false;
 const timer=setTimeout(()=>{expired=true;if(item.logo)cleanup([item.logo])},10500);
 bunny('triste');
 toast(item.url?'Atalho excluído':'Pasta desfeita',()=>{
  if(expired)return;clearTimeout(timer);
  change(m=>{
   if(m.items.some(t=>t.id===id))return false;
   const parent=m.spaces.concat(m.items).some(t=>t.id===item.parent)?item.parent:home;
   m.items.splice(pos,0,{...item,parent});for(const t of m.items)if(children.includes(t.id)&&t.parent===parent)t.parent=id;
  })
 });
};
