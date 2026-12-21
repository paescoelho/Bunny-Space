'use strict';
// The language of the page: the one chosen in Preferências, or else the browser's.
// Portuguese is the language the code is written in, so it reads nothing more. English and Spanish read
// one dictionary file, and the page stays hidden for the few milliseconds that takes.
const idioma=(()=>{
 const pick=l=>/^pt/i.test(l)?'pt':/^es/i.test(l)?'es':/^en/i.test(l)?'en':'';
 let escolha='';try{escolha=localStorage.getItem('idioma')||''}catch{}
 const lingua=pick(escolha)||[...(navigator.languages||[]),navigator.language].map(pick).find(Boolean)||'en';
 const local={pt:'pt-BR',en:'en',es:'es'}[lingua],raiz=document.documentElement;raiz.lang=local;
 let textos={},dados=null,pronto=Promise.resolve();
 // t('Atualizado às {0}', '09:40'): the Portuguese text is the key. Missing keys fall back to Portuguese.
 const t=(s,...v)=>{let r=textos[s]??s;for(let i=0;i<v.length;i++)r=r.replaceAll('{'+i+'}',v[i]);return r};
 // Names and texts that people wrote themselves are never translated.
 const deles='.tile em,#spaces button,#stories article,#reader h2,#reader p,#reader small,#folder h2,#pastas button,[data-deles]',delesAtr='.tile>a,#spaces button,[data-deles]';
 const ATR=['title','aria-label','placeholder','alt'];
 function texto(n){
  const s=n.data,k=s.trim();if(!k||!(k in textos)||textos[k]===k)return;
  const p=n.parentElement;if(p&&p.closest(deles))return;
  n.data=s.replace(k,textos[k]);
 }
 function atributos(e){for(const a of ATR){const v=e.getAttribute?.(a);if(v&&v in textos&&textos[v]!==v&&!e.closest(delesAtr))e.setAttribute(a,textos[v])}}
 function traduz(root){
  if(root.nodeType===3)return texto(root);
  if(root.nodeType===1)atributos(root);
  const w=document.createTreeWalker(root,5);let n;
  while((n=w.nextNode())){if(n.nodeType===3)texto(n);else{atributos(n);if(n.tagName==='TEMPLATE')traduz(n.content)}}
 }
 if(lingua!=='pt'){
  raiz.classList.add('traduz');
  pronto=new Promise(ok=>{
   const s=document.createElement('script');s.src='lang/'+lingua+'.js';
   const solta=()=>{raiz.classList.remove('traduz');ok()};
   s.onload=()=>{
    if(!dados)return solta();
    textos=dados.textos;
    traduz(raiz);
    new MutationObserver(list=>{for(const m of list){
     if(m.type==='childList')for(const n of m.addedNodes)traduz(n);
     else if(m.type==='characterData')texto(m.target);
     else if(m.type==='attributes'){const v=m.target.getAttribute(m.attributeName);if(v&&v in textos&&textos[v]!==v&&!m.target.closest(delesAtr))m.target.setAttribute(m.attributeName,textos[v])}
    }}).observe(raiz,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATR});
    if(typeof paintClock==='function')paintClock();
    solta()
   };
   s.onerror=solta;document.head.append(s);
   setTimeout(solta,1500)
  })
 }
 // Day and month names, written by hand like the Portuguese ones: a formatter costs time on every tab.
 const pt={semana:['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'],meses:'janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split(' ')};
 const cal=()=>dados||pt;
 const data=d=>{const c=cal();return c.data?c.data(d,c):c.semana[d.getDay()]+', '+d.getDate()+' de '+c.meses[d.getMonth()]};
 const curto=d=>{const c=cal();return c.curto?c.curto(d,c):String(d.getDate()).padStart(2,'0')+' de '+c.meses[d.getMonth()].slice(0,3)+'.'};
 return {lingua,local,escolha,t,get pronto(){return pronto},data,curto,diaSemana:i=>cal().semana[i],
  carrega(d){dados=d},
  // Preferências: '' follows the browser.
  muda(l){try{l?localStorage.setItem('idioma',l):localStorage.removeItem('idioma')}catch{}location.reload()}};
})();
const trad=idioma.t;
