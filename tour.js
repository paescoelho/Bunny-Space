'use strict';
// The first-run tour: a few seconds on each part of the page, with small demonstrations.
// Read only on the first use, or when asked for in the menu under the name. Nothing it shows is saved.
const tour=(()=>{
const q=s=>document.querySelector(s),calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('calmo');
const steps=[
 {t:'Bem-vindo ao Bunny Space',p:'Um giro rápido pela sua nova aba. Leva uns 20 segundos.',ms:2200},
 {el:'#add',perto:'#grid',t:'Adicione seus sites',p:'Clique em Adicionar e cole o endereço. O logo aparece sozinho.',ms:3600,demo:novo},
 {el:'#grid .tile:nth-child(2)',t:'Arraste para organizar',p:'Arraste um atalho para trocar de lugar. Solte sobre outro para criar uma pasta.',ms:3600,demo:arrasta},
 {el:'#spaces',t:'Espaços',p:'Pessoal e Diversos guardam atalhos separados. Clique para trocar.',ms:2400},
 {el:'#filters',t:'Notícias por assunto',p:'Escolha a aba do tema. No Radar, você acompanha os assuntos que quiser.',ms:2800},
 {el:'#modo',t:'Notícias ou Notas',p:'Clique na palavra Notícias e ela vira Notas, um caderno com pastas.',ms:4600,demo:notas},
 {el:'#semClima',t:'Previsão do tempo',p:'Escolha sua cidade para ver o tempo de hoje e dos próximos dias.',ms:2400},
 {el:'#nome',t:'Preferências',p:'Clique no nome para temas, backup e o jeito do coelho. O Tour também fica aqui.',ms:2800},
 {t:'Tudo pronto',p:'O coelho passeia pela tela de vez em quando. Bom uso!',fim:true}
];
let box,luz,card,i=-1,undo=null,keys;
const visivel=s=>{const e=s&&q(s);return !s||!!(e&&e.getClientRects().length&&!e.closest('[hidden]'))};
function start(){
 if(box)return;
 box=document.createElement('div');box.id='tour';box.setAttribute('role','dialog');box.setAttribute('aria-label','Tour do Bunny Space');
 luz=document.createElement('div');luz.className='tr-luz';
 card=document.createElement('div');card.className='tr-card';
 const small=document.createElement('small'),h=document.createElement('h3'),p=document.createElement('p'),bar=document.createElement('div'),fill=document.createElement('i'),row=document.createElement('div'),skip=document.createElement('button'),next=document.createElement('button');
 bar.className='tr-bar';bar.append(fill);row.className='tr-bt';skip.className='tr-skip';next.className='tr-next';skip.textContent='Pular';
 row.append(skip,next);card.append(small,h,p,bar,row);box.append(luz,card);document.body.append(box);
 skip.onclick=()=>end();next.onclick=()=>go(i+1);
 fill.addEventListener('animationend',()=>go(i+1));
 keys=e=>{if(e.key==='Escape'){e.preventDefault();end()}else if(e.key==='ArrowRight'||e.key==='Enter'&&document.activeElement!==skip){e.preventDefault();go(i+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(i-1)}};
 addEventListener('keydown',keys,true);addEventListener('resize',place);
 go(0);next.focus({preventScroll:true});
}
function go(n){
 if(undo){undo();undo=null}
 while(n<steps.length&&n>0&&!visivel(steps[n].el))n+=n>i?1:-1;
 if(n<0)n=0;
 if(n>=steps.length)return end();
 i=n;const s=steps[i],list=steps.filter(x=>visivel(x.el)),pos=list.indexOf(s)+1;
 card.querySelector('small').textContent=s.fim?'':trad('{0} de {1}',pos,list.length);
 card.querySelector('h3').textContent=s.t;card.querySelector('p').textContent=s.p;
 card.querySelector('.tr-next').textContent=s.fim?'Começar':'Próximo';
 card.querySelector('.tr-skip').hidden=!!s.fim;
 const fill=card.querySelector('.tr-bar i');fill.style.animation='none';void fill.offsetWidth;
 // With less motion there is no timer: the person moves on with the button or the arrow keys.
 fill.style.animation=s.ms&&!calm()?`tr-bar ${s.ms}ms linear forwards`:'none';card.querySelector('.tr-bar').hidden=!s.ms||calm();
 box.classList.toggle('centro',!s.el);
 place();
 if(s.demo&&!calm())undo=s.demo()||null;
 if(s.fim&&typeof bunny==='function')bunny('sim');
}
function place(){
 const s=steps[i];if(!s)return;
 const e=s.el&&q(s.el);
 if(!e){luz.style.cssText='left:50%;top:42%;width:0;height:0';card.style.cssText='';return}
 const r=e.getBoundingClientRect(),pad=8;
 luz.style.cssText=`left:${r.left-pad}px;top:${r.top-pad}px;width:${r.width+pad*2}px;height:${r.height+pad*2}px`;
 // The card can sit by another part of the page, to leave the demonstration in view.
 const a=s.perto&&q(s.perto)?q(s.perto).getBoundingClientRect():r;
 const cw=card.offsetWidth,ch=card.offsetHeight,below=a.bottom+pad+14,above=a.top-pad-14-ch;
 const top=below+ch<innerHeight-8?below:above>8?above:Math.max(8,innerHeight-ch-8);
 const left=Math.min(Math.max(8,a.left+a.width/2-cw/2),innerWidth-cw-8);
 card.style.cssText=`left:${left}px;top:${top}px`;
}
function end(){
 if(undo){undo();undo=null}
 removeEventListener('keydown',keys,true);removeEventListener('resize',place);
 box?.remove();box=null;i=-1;
 browser.storage.local.set({tour:2}).catch(()=>{});
}
// A new shortcut appears next to the last one, typed in and with its letter.
function novo(){
 const tiles=[...document.querySelectorAll('#grid .tile')],last=tiles.at(-1);if(!last)return;
 const r=last.getBoundingClientRect(),g=q('#grid').getBoundingClientRect(),gap=parseFloat(getComputedStyle(q('#grid')).columnGap)||10;
 let x=r.right+gap,y=r.top;if(x+r.width>g.right+2){x=tiles[0].getBoundingClientRect().left;y=r.bottom+gap}
 const d=document.createElement('div');d.className='tr-novo';d.style.cssText=`left:${x}px;top:${y}px;width:${r.width}px;height:${r.height}px`;
 const ico=document.createElement('b'),txt=document.createElement('span');ico.textContent='+';d.append(ico,txt);box.append(d);
 const url=trad('seusite.com.br');let k=0;
 const t1=setTimeout(function typing(){txt.textContent=url.slice(0,++k);if(k<url.length)t2=setTimeout(typing,55);else t2=setTimeout(()=>{d.classList.add('pronto');ico.textContent='S';txt.textContent=trad('Seu site')},350)},700);
 let t2;
 return ()=>{clearTimeout(t1);clearTimeout(t2);d.remove()};
}
// A hand picks up the second shortcut and holds it over the first: the folder hint lights up.
function arrasta(){
 const a=q('#grid .tile:nth-child(2)'),b=q('#grid .tile:nth-child(1)');if(!a||!b)return;
 const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
 const ghost=a.cloneNode(true);ghost.classList.add('tr-fantasma');ghost.style.cssText=`left:${ra.left}px;top:${ra.top}px;width:${ra.width}px;height:${ra.height}px`;
 const hand=document.createElement('i');hand.className='tr-mao';hand.style.cssText=`left:${ra.left+ra.width*.55}px;top:${ra.top+ra.height*.55}px`;
 box.append(ghost,hand);
 const dx=rb.left-ra.left+ra.width*.18,dy=rb.top-ra.top+ra.height*.1;
 const opt={duration:2600,easing:'cubic-bezier(.45,0,.25,1)',fill:'forwards',delay:500};
 const frames=[{transform:'none'},{transform:'translate(0,-6px) scale(1.04)',offset:.15},{transform:`translate(${dx}px,${dy}px) scale(.9)`,offset:.65},{transform:`translate(${dx}px,${dy}px) scale(.9)`}];
 ghost.animate(frames,opt);hand.animate(frames,opt);
 const lit=setTimeout(()=>b.classList.add('group'),500+2600*.62);
 return ()=>{clearTimeout(lit);b.classList.remove('group');ghost.remove();hand.remove()};
}
// The word turns into Notas and a note writes itself. It is only a picture: nothing goes into the real notes.
function notas(){
 const modo=q('#modo'),antes=q('#news').classList.contains('notas');
 if(!antes)modo.click();
 const area=q('#news').getBoundingClientRect(),d=document.createElement('div');d.className='tr-nota';
 d.style.cssText=`left:${area.left+area.width*.42}px;top:${area.top+area.height*.28}px;width:${Math.min(400,area.width*.45)}px`;
 const h=document.createElement('b'),p=document.createElement('p');h.textContent=trad('Lembretes');d.append(h,p);box.append(d);
 const text=trad('Ligar para o banco às 10h\nComprar pão e café\nIdeia: viagem em janeiro');let k=0,t;
 t=setTimeout(function typing(){p.textContent=text.slice(0,++k);if(k<text.length)t=setTimeout(typing,text[k-1]==='\n'?180:30)},500);
 // Keep the card on the step while the panel moves.
 requestAnimationFrame(place);
 return ()=>{clearTimeout(t);d.remove();if(!antes&&q('#news').classList.contains('notas'))modo.click()};
}
return {start};
})();
