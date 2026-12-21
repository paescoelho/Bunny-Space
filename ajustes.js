'use strict';
// Preferences: look, use, city of the forecast, backup, Firefox Sync and bookmarks.
document.body.insertAdjacentHTML('beforeend',`<dialog id="prefs"><nav><h2>Preferências</h2><span></span><button class="close" aria-label="Fechar"><svg class="ic"><use href="#i-close"/></svg></button></nav>
<div class="tabs"><button data-tab="look">Visual</button><button data-tab="use">Uso</button><button data-tab="data">Dados</button></div>
<div id="look">
<div class="opt"><span id="l-oled">Tema</span><div class="seg" id="oled" role="radiogroup" aria-labelledby="l-oled"><label><input type="radio" name="oled" value="0">Escuro</label><label><input type="radio" name="oled" value="1">OLED</label></div></div>
<div class="opt"><span id="l-size">Atalhos</span><div class="seg" id="size" role="radiogroup" aria-labelledby="l-size"><label><input type="radio" name="size" value="s">Pequenos</label><label><input type="radio" name="size" value="m">Médios</label><label><input type="radio" name="size" value="l">Grandes</label></div></div>
<label>Opacidade dos cartões <strong id="pct"></strong><input type="range" min="0" max="100" step="5" id="alpha"></label>
<label><input type="checkbox" id="refined"> Visual refinado</label><small>Iluminação dos cartões, perspectiva e transições da interface.</small><div class="so-toque"><label><input type="checkbox" id="profundidade"${(()=>{try{return localStorage.getItem('profundidade')!=='0'?' checked':''}catch{return ' checked'}})()}> Profundidade ao inclinar o celular</label><small>Fundo, atalhos e logos se afastam um pouco quando o celular inclina. O Safari pede acesso ao movimento do aparelho.</small><p class="px-estado"><span class="px-e-ativo">Movimento ativo.</span><span class="px-e-espera">Aguardando permissão do Safari. <button id="pxAtivar">Ativar agora</button></span><span class="px-e-negado">O Safari negou o acesso. Feche e abra a página para tentar de novo.</span></p></div>
<label><input type="checkbox" id="mini"> Somente logos</label>
<div class="opt"><span id="l-clock">Relógio</span><div class="seg" id="clock" role="radiogroup" aria-labelledby="l-clock"><label><input type="radio" name="clock" value="off">Oculto</label><label><input type="radio" name="clock" value="s">P</label><label><input type="radio" name="clock" value="m">M</label><label><input type="radio" name="clock" value="l">G</label></div></div>
<label><input type="checkbox" id="dateOn"> Mostrar data</label>
<label><input type="checkbox" id="anim"> Animar o mascote</label>
<div class="opt"><span id="l-passeio">Passeio do mascote</span><div class="seg" id="passeio" role="radiogroup" aria-labelledby="l-passeio"><label><input type="radio" name="passeio" value="0">Nunca</label><label><input type="radio" name="passeio" value="1">Às vezes</label><label><input type="radio" name="passeio" value="2">Sempre</label></div></div>
<label><input type="checkbox" id="immersive"> Modo imersivo</label><small>O cabeçalho reaparece ao mover o mouse ou usar Tab.</small>
<h3>Tempo</h3><p>Mostra a previsão no canto superior direito. A previsão vem do Open-Meteo, que recebe a cidade escolhida e o seu endereço IP.</p><div class="row" id="cidadeBusca"><input id="cidadeNome" placeholder="Sua cidade" aria-label="Sua cidade" autocomplete="off" maxlength="80"><button id="cidadeVai">Procurar</button></div><div id="cidades"></div>
<div class="so-extensao"><h3>Logos</h3><p>Procura o melhor logo para todos os atalhos. Os que você escolheu não mudam.</p><button id="improve"><svg class="ic"><use href="#i-seek"/></svg><span>Procurar melhores logos</span></button>
<label><input type="checkbox" id="acesso"> Permitir acesso aos sites</label><small>O Firefox pergunta uma vez e a resposta vale para todos. O Bunny usa só para buscar logos e notícias. Ao desligar, notícias e Radar podem pedir acesso de novo.</small></div></div>
<div id="use" hidden>
<div class="opt"><span id="l-lingua">Idioma</span><select id="lingua" aria-labelledby="l-lingua"><option value="">Automático</option><option value="pt">Português</option><option value="en">English</option><option value="es">Español</option></select></div>
<label><input type="checkbox" id="blank"> Abrir em outra aba</label>
<label><input type="checkbox" id="keys"> Teclas de 1 a 9 com o painel em foco</label>
<div class="opt"><span id="l-sleep">Tela preta em repouso</span><div class="seg" id="sleep" role="radiogroup" aria-labelledby="l-sleep"><label><input type="radio" name="sleep" value="0">Nunca</label><label><input type="radio" name="sleep" value="1">1 min</label><label><input type="radio" name="sleep" value="5">5 min</label><label><input type="radio" name="sleep" value="15">15 min</label></div></div>
<label><input type="checkbox" id="multi"> Usar espaços</label><div id="manage"></div><button id="newSpace"><svg class="ic"><use href="#i-plus"/></svg>Novo espaço</button>
<p>Arraste para a borda de um cartão para reordenar ou para o centro para agrupar. Use o botão de três pontos para editar ou mover.</p></div>
<div id="data" hidden>
<h3>Backup local</h3><div class="row"><button id="export">Exportar</button><button id="import">Restaurar</button><input hidden id="file" type="file" accept=".json"></div>
<p>O arquivo inclui seus endereços, preferências, logos, notícias salvas e notas. Mantenha-o privado.</p>
<div class="so-extensao"><button id="marks">Importar favoritos do Firefox</button><div id="picker" hidden><select id="bookmarkFolder"></select><button id="bring">Importar desta pasta</button></div></div>
<div class="so-extensao"><h3>Firefox Sync</h3><p>Cópia manual de atalhos e preferências na sua conta Firefox. Logos personalizados e notas ficam neste dispositivo. Requer sincronização de extensões ativa.</p><div class="row"><button id="push">Enviar cópia</button><button id="pull">Recuperar</button></div></div>
</div></dialog>`);
{
const prefs=$('#prefs');dialogo(prefs);
// Language: Automático follows the browser. The page reloads in the new language; nothing else changes.
{
 const box=$('#lingua'),names={pt:'Português',en:'English',es:'Español'};
 box.options[0].text=trad('Automático')+' ('+names[idioma.lingua]+')';box.value=idioma.escolha&&names[idioma.escolha]?idioma.escolha:'';
 box.onchange=()=>idioma.muda(box.value);
 // Clock sizes: P, M, G in Portuguese and Spanish; S, M, L in English.
 if(idioma.lingua==='en')for(const [v,x] of [['s','S'],['l','L']]){const l=$(`#clock input[value="${v}"]`).parentElement;l.lastChild.data=x}
}
function tab(key){
 for(const b of document.querySelectorAll('[data-tab]')){
  const on=b.dataset.tab===key;b.classList.toggle('active',on);document.getElementById(b.dataset.tab).hidden=!on;
 }
}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
function controls(){
 const o=options();for(const k in base){const a=document.getElementById(k);if(a.type==='checkbox')a.checked=o[k];else if(a.type)a.value=o[k];else a.querySelector(`[value="${k==='oled'?+o[k]:o[k]}"]`).checked=true}
 $('#pct').textContent=o.alpha+'%';$('#manage').replaceChildren();
 $('#newSpace').hidden=$('#manage').hidden=!o.multi;
 if(o.multi)for(const s of spaces()){
  const row=el('div',null,'row'),rename=el('button','Renomear'),remove=el('button','Excluir');
  rename.onclick=()=>spaceName(s);row.append(el('span',s.name),rename);
  if(s.id!==home){
   remove.onclick=async()=>{if(await ask(trad('Excluir o espaço “{0}”? Os atalhos vão para o primeiro espaço.',s.name),{ok:'Excluir espaço'}))change(m=>{
    m.spaces=m.spaces.filter(x=>x.id!==s.id);for(const t of m.items)if(t.parent===s.id)t.parent=home;
   })};row.append(remove)
  }
  $('#manage').append(row)
 }
}
async function spaceName(s){
 const name=(await ask('Nome do espaço',{value:s?.name||'',ok:'Salvar'}))?.slice(0,40);if(!name)return;
 change(m=>{if(s)m.spaces.find(a=>a.id===s.id).name=name;else m.spaces.push({name,id:uid()})})
}
$('#newSpace').onclick=()=>spaceName();
$('#improve').onclick=async()=>{
 const asked=reach(),b=$('#improve'),text=b.querySelector('span'),label=text.textContent;b.disabled=true;
 const sites=new Map();
 for(const t of state.items)if(t.url?.startsWith('https:')&&!brand(t.url)&&(!t.logo||t.autoLogo)){const o=new URL(t.url).origin;sites.set(o,Math.max(sites.get(o)||0,t.logo?t.q||1:0))}
 const queue=[...sites],found=new Map();let done=0;
 try{
  const yes=await asked;showAccess();if(!yes)return wrong('Sem a permissão não dá para ler os sites.');
  if(!queue.length)return toast('Todos os atalhos já usam o melhor logo.');
  bunny('busca');
  const work=async()=>{for(let next;next=queue.shift();){
   text.textContent=trad('Procurando, {0} de {1}',done,sites.size);
   const made=await findLogo(new URL(next[0])).catch(()=>null);done++;
   if(made&&made.q>next[1])found.set(next[0],made);
  }};
  await Promise.all([work(),work(),work(),work()]);
  const blobs={},keys=new Map(),old=[];
  for(const [o,made] of found){const key='logo-ready-'+uid();keys.set(o,key);blobs[key]=made.data}
  if(found.size&&!await change(m=>{for(const t of m.items){
   if(!t.url||t.logo&&!t.autoLogo||brand(t.url))continue;const o=new URL(t.url).origin,key=keys.get(o);if(!key)continue;
   if(t.logo)old.push(t.logo);t.logo=key;t.autoLogo=true;t.q=found.get(o).q;
  }},blobs))return;
  cleanup(old);
  toast(found.size?trad(found.size===1?'{0} logo melhorado.':'{0} logos melhorados.',found.size):trad('Nenhum logo melhor encontrado.'));bunny(found.size?'festa':'nao');
 }finally{text.textContent=label;b.disabled=false;bunny()}
};
const showAccess=()=>knowAccess().then(()=>{$('#acesso').checked=allowed});
$('#acesso').onchange=async e=>{
 const on=e.target.checked,ok=on?await reach():!await browser.permissions.remove(anySite).catch(()=>false);
 if(!on)localStorage.setItem('acesso','nao');await showAccess();bunny(on&&ok?'sim':'nao');
 toast(allowed?'Acesso liberado para todos os sites.':on?'O acesso não foi liberado.':'Acesso retirado.')
};
$('#alpha').oninput=e=>{$('#pct').textContent=e.target.value+'%';body.style.setProperty('--alpha',e.target.value+'%')};
for(const key in base)document.getElementById(key).onchange=e=>{
 const a=e.target,val=a.type==='checkbox'?a.checked:key==='alpha'?+a.value:key==='oled'?a.value==='1':a.value;
 if(key==='multi'&&!val&&spaces().length>1){oops('Para desativar, reúna seus atalhos em um único espaço excluindo os espaços extras.');a.checked=true;return}
 bunny('sim');change(m=>{m.opt[key]=val})
};
$('#export').onclick=async()=>{
 const model=state,images=await db.get(model.items.map(t=>t.logo).filter(Boolean));
 const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({model,images,news:window.exportNews?await window.exportNews():null,notes:await (await need('notas.js'),notas).copia()})],{type:'application/json'}));a.download='Bunny-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
};
async function restore(data,sync=false){
 await need('modelo.js','fontes.js');const pack=await prepare(data.model||data,data.images||{});
 if(data.news&&!sync)pack.news=window.validateNews(data.news);
 if(!await ask(trad('Substituir a configuração atual por {0} atalhos?',pack.model.items.filter(t=>t.url).length)+(data.notes&&!sync?' '+trad('As notas do arquivo serão somadas às suas.'):''),{ok:'Substituir'}))return;
 const previous=state.items.map(t=>t.logo).filter(Boolean);
 if(sync)for(const t of pack.model.items){const old=state.items.find(i=>i.url&&i.url===t.url);if(old?.logo)t.logo=old.logo}
 await locked(()=>db.set(pack));if(data.notes&&!sync){await need('notas.js');await notas.junta(data.notes)}cleanup(previous);space=home;localStorage.removeItem('space');prefs.close();apply(pack.model);render();toast('Cópia restaurada.');bunny('festa');
}
$('#import').onclick=()=>$('#file').click();
$('#file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 try{if(f.size>100000000)throw Error();await restore(JSON.parse(await f.text()))}
 catch{oops('Arquivo incompatível, muito grande ou sem espaço para restaurar.')}
};
const sync=browser.storage.sync;
$('#push').onclick=async()=>{
 if(!await ask('Enviar endereços, nomes e preferências para o Firefox Sync? A cópia anterior será substituída.',{ok:'Enviar cópia'}))return;
 try{
  const s=JSON.stringify(state,(key,value)=>key==='logo'?undefined:value),out={},bytes=new TextEncoder();
  let part='',count=0,len=0;
  for(const c of s){const n=bytes.encode(JSON.stringify(c)).length-2;if(len+n>7800){out['p'+count++]=part;part='';len=0}part+=c;len+=n}
  out['p'+count++]=part;out.count=count;
  out.hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes.encode(s)))).join('.');
  if(bytes.encode(JSON.stringify(out)).length>100000)return oops('Cópia maior que o limite do Sync. Use o backup local.');
  await sync.set(out);
  const stale=Object.keys(await sync.get()).filter(k=>/^p\d+$/.test(k)&&!(k in out));if(stale.length)await sync.remove(stale);
  toast('Cópia gravada no Sync. O Firefox envia aos outros dispositivos.');bunny('pula');
 }catch{oops('Sync indisponível ou sem espaço. Exporte um backup local.')}
};
$('#pull').onclick=async()=>{
 try{
  const r=await sync.get();if(!r.count||r.count>20)throw Error();
  const s=Array.from({length:r.count},(_,i)=>r['p'+i]).join('');
  if(Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))).join('.')!==r.hash)throw Error();
  await restore(JSON.parse(s),true);
 }catch{oops('Nenhuma cópia completa disponível. Confira a conta e a sincronização.')}
};
let folders=[];
$('#marks').onclick=async()=>{
 try{
  if(!await browser.permissions.request({permissions:['bookmarks']}))return;
  const root=(await browser.bookmarks.getTree())[0],picker=$('#bookmarkFolder');folders=[];picker.replaceChildren();
  function visit(f,path){
   const label=[path,f.title].filter(Boolean).join(' / '),links=f.children.filter(t=>/^https?:\/\//i.test(t.url));
   if(links.length){picker.add(new Option(label+' ('+links.length+')',folders.length));folders.push(links)}
   for(const d of f.children)if(d.children)visit(d,label)
  }
  visit(root,'');$('#picker').hidden=!folders.length;if(!folders.length)oops('Nenhum favorito HTTP ou HTTPS encontrado.');
 }catch{oops('Não foi possível ler os favoritos.')}
 finally{await browser.permissions.remove({permissions:['bookmarks']}).catch(()=>{})}
};
prefs.addEventListener('close',()=>{folders=[];$('#picker').hidden=true;$('#bookmarkFolder').replaceChildren()});
$('#bring').onclick=async()=>{
 const links=folders[+$('#bookmarkFolder').value];let count=0;
 if(await change(m=>{
  const known=new Set(m.items.filter(t=>t.parent===space).map(t=>t.url));
  for(const l of links){try{
   const url=normalize(l.url);if(known.has(url))continue;
   m.items.push({url,name:(l.title.trim()||new URL(url).hostname).slice(0,100),id:uid(),parent:space});known.add(url);count++;
  }catch{}}
 })){prefs.close();toast(trad('{0} atalhos importados.',count));bunny('pula')}
};

// --- City, in Preferences ---
const list=$('#cidades'),field=$('#cidadeNome'),access={origins:['https://*.open-meteo.com/*'],data_collection:['locationInfo']};
function showCity(){
 const c=options().city;list.replaceChildren();$('#cidadeBusca').hidden=!!c;if(!c)return;
 const row=el('div',null,'row'),off=el('button','Remover');
 off.onclick=async()=>{await change(m=>{delete m.opt.city});keepWeather(null);browser.permissions.remove({origins:access.origins}).catch(()=>{});showCity();field.focus()};
 row.append(el('span',c.name+(c.area?', '+c.area:'')),off);list.append(row);
}
async function choose(p){
 await need('tempo.js');await change(m=>{m.opt.city={name:p.name,area:p.admin1||p.country||'',la:+p.latitude.toFixed(2),lo:+p.longitude.toFixed(2)}});
 showCity();bunny('sim');await clima.refresh(true);if(!weather)toast('Cidade salva. A previsão aparece quando houver conexão.');
}
async function search(e){
 e?.preventDefault();const name=field.value.trim();if(name.length<2)return wrong('Digite o nome da cidade.');
 const allowed=browser.permissions.request(access).catch(()=>false);
 if(!await allowed)return wrong('Sem a permissão não dá para buscar a previsão.');
 list.replaceChildren(el('small','Procurando…'));
 try{
  const found=(await (await need('tempo.js'),clima).ask4('https://geocoding-api.open-meteo.com/v1/search?count=5&language=pt&format=json&name='+encodeURIComponent(name))).results||[];
  list.replaceChildren();if(!found.length)return list.append(el('small','Nenhuma cidade encontrada. Confira a grafia.'));
  for(const p of found){const b=el('button',p.name+[p.admin1,p.country].filter(Boolean).map(x=>', '+x).join(''),'cidade');b.onclick=()=>choose(p);list.append(b)}
 }catch{list.replaceChildren(el('small','Não foi possível buscar agora. Tente de novo.'))}
}
$('#cidadeVai').onclick=search;field.onkeydown=e=>{if(e.key==='Enter')search(e)};

window.ajustes={
 abre(key='look',focus){tab(key);controls();showCity();showAccess();if(!prefs.open)prefs.showModal();if(focus)$(focus).focus()},
 atualiza(){if(prefs.open)controls()}
};
}
