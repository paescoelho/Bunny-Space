'use strict';
// The forecast panel, drawn when it opens.
window.painelTempo=(()=>{
const panel=$('#previsao'),city=clima.city;
const svg=(tag,set,...kids)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(set))n.setAttribute(k,v);n.append(...kids);return n};
const sign=name=>svg('svg',{class:'ceu',viewBox:'0 0 32 32','aria-hidden':'true'},svg('use',{href:'tempo.svg#'+name}));
const at=t=>new Date((t+weather.off)*1000);
// The stage for the mascot. Left out when there is no room or no motion.
const cena=el('div',null,'cena');cena.id='cena';cena.setAttribute('aria-hidden','true');
// When he is already strolling, the forecast opens without him and the stroll goes on.
const stage=()=>options().anim&&!bunny.passeando&&!calmly.matches&&innerHeight>=640;
function draw(){
 if(!weather)return;
 const i=Math.max(0,weather.h.findLastIndex(x=>x[0]*1000<=Date.now())),hours=weather.h.slice(i,i+13),now=hours[0],c=city();
 const today=at(now[0]).getUTCDate(),k=Math.max(0,weather.d.findIndex(x=>at(x[0]).getUTCDate()===today)),day=weather.d[k];
 const head=el('div',null,'agora'),text=el('div');
 text.append(el('b',c.name),el('span',saying(now[2])));
 const range=el('span',null,'faixa');range.append(el('b',deg(day[2])),' ',deg(day[3]));
 head.append(sign(sky(now[2],now[4])),el('strong',deg(now[1])),text,range);
 // Next 12 hours: warm line for temperature, blue bars for the chance of rain.
 const W=400,H=74,x=n=>8+n*(W-16)/(hours.length-1),low=Math.min(...hours.map(h=>h[1])),high=Math.max(...hours.map(h=>h[1])),y=t=>12+(high-t)/Math.max(3,high-low)*30;
 // Catmull-Rom, so the line flows through every hour.
 const p=hours.map((h,n)=>[x(n),y(h[1])]);let path='M'+p[0];
 for(let n=0;n<p.length-1;n++){const a=p[n-1]||p[n],b=p[n],c=p[n+1],d=p[n+2]||c;path+=`C${[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,...c].map(v=>v.toFixed(1))}`}
 const chart=svg('svg',{class:'horas',viewBox:`0 0 ${W} 96`,role:'img'},svg('title',{},'Próximas horas: temperatura e chance de chuva'));
 hours.forEach((h,n)=>{
  if(h[3]>=10){const t=h[3]/100*46,b=svg('rect',{x:x(n)-6,y:H-t,width:12,height:t,rx:4,fill:'#4db2ff',opacity:.18+h[3]/190});b.append(svg('title',{},at(h[0]).getUTCHours()+'h: '+h[3]+'% de chance de chuva'));chart.append(b)}
  if(n%3===0){const t=svg('text',{x:x(n),y:91,'text-anchor':n?n===hours.length-1?'end':'middle':'start'},n?at(h[0]).getUTCHours()+'h':trad('Agora'));chart.append(t)}
 });
 chart.append(svg('path',{d:path,fill:'none',stroke:'#ffc83d','stroke-width':2,'stroke-linecap':'round'}),svg('circle',{cx:x(0),cy:y(now[1]),r:4,fill:'#ffc83d'}));
 const days=el('div',null,'dias');
 for(const d of weather.d.slice(k+1,k+6)){
  const b=el('div');b.append(el('span',idioma.diaSemana(at(d[0]).getUTCDay()).slice(0,3)),sign(sky(d[1],1)));
  const t=el('p');t.append(el('b',deg(d[2])),' ',deg(d[3]));b.append(t,el('small',d[4]>=30?d[4]+'%':''));b.title=trad(words[d[1]]||'')+(d[4]>=30?', '+trad('{0}% de chance de chuva',d[4]):'');days.append(b);
 }
 const foot=el('footer'),link=el('a','Open-Meteo');link.href='https://open-meteo.com/';
 foot.append(trad('Atualizado às {0}. Dados: ',hora(new Date(weather.at))),link);
 panel.replaceChildren(...stage()?[cena]:[],head,chart,days,foot);
}
async function comCena(open){
 if(!open){if(bunny.carregou)cenaDoTempo.fecha();return}
 if(!stage()||!weather)return;
 await need('estudio.js','cenas.js');bunny.carregou=true;if(!panel.matches(':popover-open'))return;
 const h=weather.h[Math.max(0,weather.h.findLastIndex(x=>x[0]*1000<=Date.now()))];cenaDoTempo.abre(h[1],h[2],h[4]);
}
return {draw,cena:comCena};
})();
