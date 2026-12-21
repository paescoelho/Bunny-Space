'use strict';
// Notas: folders of free drafts, three sheets in each. Read only when the corner is turned to Notas.
(()=>{
// The first folders are named in the language of the page; after that the names are the person's own.
const panel=$('#news'),first=()=>({folders:[['rascunhos','Rascunhos'],['trabalho','Trabalho'],['estudos','Estudos'],['ideias','Ideias']].map(([id,name])=>({id,name:trad(name)}))});
const keys=f=>[0,1,2].map(i=>'nota:'+f+':'+i),folderOf=key=>key.slice(5,-2),turn=fn=>navigator.locks.request('bunny-notas',fn);
$('.sprite').insertAdjacentHTML('beforeend','<symbol id="i-copy" viewBox="0 0 24 24"><path d="M9 8.5h9a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9.500a1 1 0 0 1 1-1ZM5 15.500V5a1 1 0 0 1 1-1h9.500"/></symbol><symbol id="i-grow" viewBox="0 0 24 24"><path d="M14 5h5v5M19 5l-6 6M10 19H5v-5M5 19l6-6"/></symbol><symbol id="i-clear" viewBox="0 0 24 24"><path d="M5 7h14M10 7V5h4v2M7 7l.8 12h8.400L17 7M10.500 11v4.500M13.500 11v4.500"/></symbol><symbol id="i-pen" viewBox="0 0 24 24"><path d="m5 19 .9-3.900L15.500 5.500l3 3L8.900 18.100ZM13.500 7.500l3 3"/></symbol>');

let all,folder,open=false,sheets=[],later=0,failed=false,big;
// What this tab knows of each sheet: title n, text t, time at. `base` is the version last seen in the profile.
const papers=new Map(),same=(a,b)=>(a?.n||'')===(b?.n||'')&&(a?.t||'')===(b?.t||'');
const plain=p=>({n:p.n,t:p.t,at:p.at}),filled=p=>!!(p&&(p.n||p.t).trim());
function paper(key,stored){
 let p=papers.get(key);if(p?.dirty)return p;
 if(!p)papers.set(key,p={key});
 p.base=stored;p.n=stored?.n||'';p.t=stored?.t||'';p.at=stored?.at||0;return p
}

// ---- Nothing written is lost
// A sheet goes to the profile half a second after the first key, and again while the typing lasts.
function touch(p){p.dirty=true;if(!later)later=setTimeout(save,500)}
// Two tabs wrote on the same sheet: one text holds both, unless one already contains the other.
function join(mine,theirs,base,gap){
 if(mine===theirs||theirs===base||mine.includes(theirs))return mine;
 if(mine===base||theirs.includes(mine))return theirs;
 return mine+gap+theirs
}
function save(){
 clearTimeout(later);later=0;
 if(![...papers.values()].some(p=>p.dirty))return Promise.resolve();
 return turn(async()=>{
  const list=[...papers.values()].filter(p=>p.dirty);if(!list.length)return;
  const now=await db.get(['notas',...list.map(p=>p.key)]),out={},before=new Map();let both=false;
  const folders=(now.notas||all).folders;
  for(const p of list){
   const theirs=now[p.key],old=p.base;before.set(p,old);
   if(theirs&&theirs.at!==old?.at&&!same(theirs,p)){
    const t=join(p.t,theirs.t,old?.t,'\n\n[Escrito em outra aba]\n'),n=join(p.n,theirs.n,old?.n,' / ');
    if(t!==p.t||n!==p.n){both||=t!==theirs.t;p.t=t;p.n=n;paint(p)}
   }
   p.at=Math.max(Date.now(),(theirs?.at||0)+1);p.dirty=false;p.base=out[p.key]=plain(p);
   // The folder went away in another tab while this one was writing: it comes back with the text.
   const f=folderOf(p.key);if(filled(p)&&!folders.some(x=>x.id===f)){folders.push({id:f,name:all.folders.find(x=>x.id===f)?.name||p.f||trad('Recuperadas')});out.notas={folders}}
  }
  try{await db.set(out)}
  catch(e){for(const p of list){p.dirty=true;p.base=before.get(p)}throw e}
  if(out.notas){all=out.notas;tabs()}
  failed=false;release(list);foot();if(both)toast('Esta nota mudou em duas abas. Os dois textos foram mantidos.')
 }).catch(()=>{
  if(!failed)oops('A nota ainda não foi salva. Uma cópia fica guardada e o Bunny tenta de novo.');
  failed=true;keep();foot();later=setTimeout(save,4000)
 })
}
// The tab may close before the profile answers. This copy is written at once and checked on the next visit.
const drafts=()=>{try{return JSON.parse(localStorage.getItem('rascunho'))||{}}catch{return {}}};
const putDrafts=d=>{try{Object.keys(d).length?localStorage.setItem('rascunho',JSON.stringify(d)):localStorage.removeItem('rascunho')}catch{}};
function keep(){
 const list=[...papers.values()].filter(p=>p.dirty);if(!list.length)return;
 const d=drafts();for(const p of list)d[p.key]={n:p.n,t:p.t,base:p.base?.at||0,f:all.folders.find(x=>x.id===folderOf(p.key))?.name};
 putDrafts(d)
}
function release(list){const d=drafts();if(!list.some(p=>p.key in d))return;for(const p of list)if(!p.dirty)delete d[p.key];putDrafts(d)}
async function recover(){
 const d=drafts(),names=Object.keys(d).filter(k=>/^nota:[\w-]+:[012]$/.test(k));if(!names.length)return;
 const now=await db.get(names),back=[];
 for(const key of names){
  const stored=now[key],p=paper(key,stored);if(p.dirty||same(stored,d[key])){back.push(p);continue}
  p.base=stored?.at===d[key].base?stored:{at:d[key].base};p.n=d[key].n||'';p.t=d[key].t||'';p.f=d[key].f;p.dirty=true
 }
 release(back);await save()
}
const leave=()=>{keep();save()};
addEventListener('pagehide',leave);document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()});
db.onChanged.addListener(changes=>{
 if(!all)return;
 for(const [key,{newValue:v}] of Object.entries(changes)){
  const p=papers.get(key);if(!p||p.dirty||v&&v.at===p.base?.at)continue;
  paper(key,v);paint(p)
 }
 if(changes.notas){
  all=changes.notas.newValue||first();
  if(open&&!all.folders.some(f=>f.id===folder)&&!keys(folder).some(k=>papers.get(k)?.dirty))show(all.folders[0].id);else tabs()
 }
});
const ready=(()=>{let once;return()=>once??=(async()=>{all=(await db.get('notas')).notas||first();await recover()})().catch(e=>{once=0;throw e})})();
// Every change in the folders starts from what is in the profile at that moment.
const arrange=action=>turn(async()=>{
 const now=(await db.get('notas')).notas||first();if(action(now.folders)===false)return false;
 await db.set({notas:now});all=now;return true
}).catch(()=>{oops('Falha ao salvar as pastas.');return false});

// ---- Folders
const bar=el('div',null,'nt'),plus=el('button',null,'nt'),menu=el('div');
bar.id='pastas';plus.id='novaPasta';plus.title='Nova pasta';plus.setAttribute('aria-label','Nova pasta');plus.append(icon('plus'));
menu.id='pastaMenu';menu.popover='auto';menu.setAttribute('role','menu');
let moving='';
function tabs(){
 if(!open)return;
 bar.replaceChildren(...all.folders.map(f=>{
  const on=f.id===folder,b=el('button',f.name,on?'active':'');b.draggable=true;b.dataset.id=f.id;
  b.setAttribute('aria-pressed',on);
  if(on){b.append(icon('dots'));b.title='Opções da pasta';b.setAttribute('aria-haspopup','menu')}
  b.onclick=()=>on?folderMenu(b):show(f.id);
  b.oncontextmenu=e=>{e.preventDefault();if(!on)show(f.id);folderMenu(bar.querySelector('.active'))};
  b.ondragstart=e=>{moving=f.id;e.dataTransfer.setData('application/x-bunny-pasta',f.id);e.dataTransfer.effectAllowed='move'};
  return b
 }));
 reveal()
}
function reveal(){const b=bar.querySelector('.active');if(b&&b!==bar.firstChild)bar.scrollLeft=b.offsetLeft-bar.offsetLeft-30;else bar.scrollLeft=0}
const drop=e=>{const b=e.target.closest('button');if(!moving||!b||b.dataset.id===moving)return;const r=b.getBoundingClientRect();return {b,after:e.clientX>r.left+r.width/2}};
const unmark=()=>{for(const b of bar.querySelectorAll('.antes,.depois'))b.classList.remove('antes','depois')};
bar.ondragover=e=>{const d=drop(e);if(!moving)return;e.preventDefault();unmark();d?.b.classList.add(d.after?'depois':'antes')};
bar.ondragend=()=>{moving='';unmark()};
bar.ondrop=async e=>{
 const d=drop(e),id=moving;e.preventDefault();unmark();moving='';if(!d)return;const to=d.b.dataset.id;
 if(await arrange(l=>{const f=l.find(x=>x.id===id);if(!f||!l.some(x=>x.id===to))return false;l.splice(l.indexOf(f),1);l.splice(l.findIndex(x=>x.id===to)+d.after,0,f)}))tabs()
};
async function create(){
 const name=(await ask('Nome da pasta',{value:'',ok:'Criar pasta'}))?.slice(0,40);if(!name)return;
 const id=uid();if(!await arrange(l=>{l.push({id,name})}))return;
 await show(id);sheets[0]?.text.focus();bunny('sim')
}
plus.onclick=create;
function folderMenu(b){
 const id=folder,f=all.folders.find(x=>x.id===id),at=all.folders.indexOf(f);
 const shift=step=>async()=>{if(await arrange(l=>{const i=l.findIndex(x=>x.id===id),to=i+step;if(i<0||to<0||to>=l.length)return false;l.splice(to,0,...l.splice(i,1))}))tabs()};
 const item=(mark,text,fn,off)=>{const i=el('button',null);i.append(icon(mark),text);i.setAttribute('role','menuitem');i.disabled=!!off;i.onclick=()=>{menu.hidePopover();fn()};return i};
 menu.replaceChildren(
  item('pen','Renomear',async()=>{const name=(await ask('Novo nome da pasta',{value:f.name,ok:'Renomear'}))?.slice(0,40);if(name&&await arrange(l=>{const x=l.find(x=>x.id===id);if(!x)return false;x.name=name}))tabs()}),
  item('left','Mover para a esquerda',shift(-1),!at),item('right','Mover para a direita',shift(1),at===all.folders.length-1),
  item('clear','Excluir pasta',()=>erase(f,at),all.folders.length<2));
 if(!menu.isConnected)body.append(menu);
 const r=b.getBoundingClientRect();menu.showPopover();
 menu.style.left=Math.max(8,Math.min(r.left,innerWidth-menu.offsetWidth-8))+'px';menu.style.top=Math.max(8,r.top-menu.offsetHeight-8)+'px';menu.querySelector('button').focus()
}
menu.onkeydown=e=>{
 const list=[...menu.querySelectorAll('button:enabled')],i=list.indexOf(document.activeElement),to={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:-1}[e.key];
 if(to!==undefined){e.preventDefault();list.at(to%list.length).focus()}else if(e.key==='Tab')menu.hidePopover()
};
async function erase(f,at){
 await save();const saved=await db.get(keys(f.id)),n=Object.values(saved).filter(filled).length;
 if(n&&!await ask(trad(n===1?'Excluir a pasta {0} e a nota escrita nela?':'Excluir a pasta {0} e as {1} notas escritas nela?',f.name,n),{ok:'Excluir'}))return;
 if(!await arrange(l=>{const i=l.findIndex(x=>x.id===f.id);if(i<0||l.length<2)return false;l.splice(i,1)}))return;
 await db.remove(keys(f.id));for(const k of keys(f.id))papers.delete(k);
 await show(all.folders[Math.min(at,all.folders.length-1)].id);
 toast(trad('Pasta {0} excluída.',f.name),async()=>{
  await db.set(saved);if(await arrange(l=>{if(l.some(x=>x.id===f.id))return false;l.splice(at,0,f)}))await show(f.id)
 })
}

// ---- The three sheets
const desk=el('div',null,'nt'),info=el('small',null,'nt');desk.id='folhas';info.id='notaPe';
const tool=(mark,title,fn)=>{const b=el('button');b.type='button';b.title=title;b.setAttribute('aria-label',title);b.append(icon(mark));b.onclick=fn;return b};
function fields(p,n){
 const title=el('input'),text=el('textarea');
 title.placeholder='Título';title.maxLength=120;title.autocomplete='off';title.setAttribute('aria-label',trad('Título da nota {0}',n));
 text.placeholder='Escreva aqui';text.setAttribute('aria-label',trad('Texto da nota {0}',n));
 title.value=p.n;text.value=p.t;
 title.oninput=()=>{p.n=title.value;touch(p);foot()};text.oninput=()=>{p.t=text.value;touch(p);foot()};
 title.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();text.focus()}else hot(e)};
 text.onkeydown=e=>{bullets(e);hot(e)};
 return {title,text}
}
// Ctrl+S is a habit, so it saves the note instead of the page.
function hot(e){if((e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==='s'){e.preventDefault();save().then(()=>{if(!failed)bunny('sim')})}}
// Enter goes on with a list that was started with -, *, • or a number. An empty item ends it.
function bullets(e){
 const a=e.target,at=a.selectionStart;
 if(e.key!=='Enter'||e.shiftKey||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||at!==a.selectionEnd)return;
 const line=at?a.value.slice(a.value.lastIndexOf('\n',at-1)+1,at):'',m=/^(\s*)(?:([-*•])|(\d{1,4})([.)])) +(\[[ xX]\] +)?(.*)$/.exec(line);if(!m)return;
 const go=(cmd,text)=>{if(document.execCommand(cmd,false,text))e.preventDefault()};
 if(m[6].trim())return go('insertText','\n'+m[1]+(m[2]||+m[3]+1+m[4])+' '+(m[5]?'[ ] ':''));
 a.setSelectionRange(at-line.length,at);go('delete')
}
function paint(p){
 for(const s of [...sheets,big])if(s?.p===p){
  if(s.title.value!==p.n)s.title.value=p.n;
  if(s.text.value!==p.t){const {selectionStart:a,selectionEnd:b,scrollTop:y}=s.text;s.text.value=p.t;s.text.setSelectionRange(a,b);s.text.scrollTop=y}
  s.box.classList.toggle('vazia',!filled(p))
 }
 foot()
}
async function copy(p){
 if(!filled(p))return wrong('Esta nota está vazia.');
 try{await navigator.clipboard.writeText([p.n,p.t].filter(Boolean).join('\n\n'));toast('Nota copiada.')}catch{oops('Não foi possível copiar.')}
}
function clear(p){
 if(!filled(p))return;const old=plain(p);p.n=p.t='';touch(p);paint(p);save();
 toast('Nota apagada.',()=>{const q=papers.get(p.key)||p;papers.set(p.key,q);q.n=q.n||old.n;q.t=q.t?old.t+'\n\n'+q.t:old.t;touch(q);paint(q);save()})
}
function sheet(key,i){
 const p=papers.get(key),box=el('article',null,filled(p)?'':'vazia'),{title,text}=fields(p,i+1),acts=el('div'),s={p,box,title,text};
 acts.append(tool('copy','Copiar nota',()=>copy(p)),tool('clear','Apagar nota',()=>clear(p)),tool('grow','Abrir em tamanho grande',()=>enlarge(s)));
 box.oninput=()=>box.classList.toggle('vazia',!filled(p));box.onfocusin=foot;box.onclick=e=>{if(e.target===box)text.focus()};box.onfocusout=()=>{save();setTimeout(foot)};
 box.append(title,acts,text);return s
}
let asked=0;
async function show(id,still){
 const turnOf=++asked,back=folder&&all.folders.findIndex(f=>f.id===id)<all.folders.findIndex(f=>f.id===folder);
 save();folder=id;try{localStorage.setItem('pasta',id)}catch{}
 tabs();const now=await db.get(keys(id));if(turnOf!==asked)return;
 // A sheet still on its way to the profile is newer here than there.
 for(const k of keys(id)){let p=papers.get(k);if(!p||(now[k]?.at||0)>p.at)p=paper(k,now[k]);p.f=all.folders.find(f=>f.id===id)?.name}
 sheets=keys(id).map(sheet);desk.replaceChildren(...sheets.map(s=>s.box));foot();
 if(!still&&!calmly.matches)sheets.forEach((s,i)=>s.box.animate([{opacity:0,transform:`translateX(${back?-12:12}px)`},{}],{duration:220,delay:i*30,fill:'backwards',easing:'cubic-bezier(.2,.8,.25,1)'}))
}
const when=at=>{const d=new Date(at),today=new Date().toDateString()===d.toDateString();return today?trad('às {0}',hora(d)):trad('em {0} às {1}',diaCurto(d).replace(/\.$/,''),hora(d))};
const count=t=>{const n=t.match(/[\p{L}\p{N}]\S*/gu)?.length||0;return n?trad(n===1?'{0} palavra':'{0} palavras',n):''};
function foot(){
 const here=document.activeElement,s=sheets.find(s=>s.box.contains(here)),last=Math.max(0,...sheets.map(s=>s.p.at));
 const wait='Ainda não salvo. O Bunny tenta de novo em instantes.',line=p=>failed?wait:[count(p.t),p.at?trad('salvo {0}',when(p.at)):''].filter(Boolean).join(', ');
 info.textContent=s&&(failed||filled(s.p)||s.p.at)?line(s.p):failed?wait:last?trad('Última anotação {0}',when(last)):'O que você escrever aqui é salvo sozinho, só neste Firefox.';
 if(big?.box.open)big.info.textContent=line(big.p)
}

// ---- One sheet at a time, with room to write
function enlarge(s){
 if(!big){
  const box=el('dialog'),head=el('nav'),end=el('footer');box.id='folhaGrande';
  big={box,head,info:el('small')};end.append(big.info,tool('copy','Copiar nota',()=>copy(big.p)));
  box.append(head,end);body.append(box);dialogo(box);
  box.addEventListener('close',()=>{const {p,text,from}=big;save();paint(p);from.text.focus();from.text.setSelectionRange(text.selectionStart,text.selectionEnd)})
 }
 const {title,text}=fields(s.p,sheets.indexOf(s)+1),shut=tool('close','Fechar',()=>big.box.close());
 Object.assign(big,{p:s.p,title,text,from:s});big.head.replaceChildren(title,shut);big.box.querySelector('textarea')?.remove();big.head.after(text);
 const {selectionStart:a,selectionEnd:b}=s.text;big.box.showModal();text.focus();text.setSelectionRange(a,b);foot()
}

panel.querySelector('h2').after(bar,plus);$('#stories').after(desk);$('#newsFoot').prepend(info);
window.notas={
 async abre(still){
  if(open)return;open=true;await ready();if(!open)return;
  const last=folder||localStorage.getItem('pasta');await show(all.folders.some(f=>f.id===last)?last:all.folders[0].id,still)
 },
 fecha(){open=false;save();if(menu.matches(':popover-open'))menu.hidePopover()},
 // For the copy made in Preferences.
 async copia(){
  await ready();await save();const list=all.folders.flatMap(f=>keys(f.id)),now=await db.get(list);
  return {folders:all.folders,sheets:Object.fromEntries(list.filter(k=>filled(now[k])).map(k=>[k,now[k]]))}
 },
 // A copy is added to what exists. A folder that says something else comes back beside the current one.
 async junta(data){
  if(!Array.isArray(data?.folders)||!data.sheets)throw Error();await ready();await save();
  const clean=v=>({n:String(v?.n||'').slice(0,120),t:String(v?.t||''),at:+v?.at||Date.now()});
  await turn(async()=>{
   const now=(await db.get('notas')).notas||first(),out={};
   // With nothing written here yet, the folders are the ones of the copy.
   if(data.folders.length&&!Object.values(await db.get(now.folders.flatMap(f=>keys(f.id)))).some(filled))now.folders=[];
   for(const f of data.folders){
    const name=String(f?.name||'').trim().slice(0,40);if(!name||!/^[\w-]{1,64}$/.test(f.id))continue;
    const come=keys(f.id).map(k=>data.sheets[k]&&clean(data.sheets[k]));let to=now.folders.find(x=>x.id===f.id);
    if(to){
     const have=await db.get(keys(f.id)),clash=keys(f.id).some((k,i)=>filled(come[i])&&filled(have[k])&&!same(come[i],have[k]));
     if(clash){to={id:uid(),name:(name+' '+trad('(cópia)')).slice(0,48)};now.folders.splice(now.folders.findIndex(x=>x.id===f.id)+1,0,to)}
     else{keys(f.id).forEach((k,i)=>{if(filled(come[i])&&!filled(have[k]))out[k]=come[i]});continue}
    }else now.folders.push(to={id:f.id,name});
    keys(to.id).forEach((k,i)=>{if(filled(come[i]))out[k]=come[i]})
   }
   if(now.folders.length)await db.set({...out,notas:now})
  })
 }
};
})();
