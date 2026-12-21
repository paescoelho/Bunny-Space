'use strict';
// Weather: asks once an hour. The panel (previsao.js) is read when it is about to open.
// The first paint uses what the last visit left in boot.js.
const clima=(()=>{
const hour=3600000,panel=$('#previsao'),city=()=>state?.opt.city,parts=['passeio.css','previsao.css','previsao.js'];
let timer,busy=false;
async function ask4(url){
 const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error();return r.json();
}
async function refresh(force){
 clearTimeout(timer);const c=city();
 if(!c){if(weather)keepWeather(null);return}
 const age=weather&&weather.id===c.la+','+c.lo?Date.now()-weather.at:Infinity;
 if(document.hidden||busy||!force&&age<hour){timer=setTimeout(refresh,Math.max(60000,hour-age));return}
 busy=true;
 try{
  const d=await ask4('https://api.open-meteo.com/v1/forecast?latitude='+c.la+'&longitude='+c.lo+'&hourly=temperature_2m,precipitation_probability,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timeformat=unixtime&timezone=auto&forecast_days=7');
  const h=d.hourly,y=d.daily,from=Date.now()/1000-hour/1000;
  keepWeather({id:c.la+','+c.lo,at:Date.now(),off:d.utc_offset_seconds||0,
   h:h.time.map((t,i)=>[t,h.temperature_2m[i],h.weather_code[i],h.precipitation_probability[i]||0,h.is_day[i]]).filter(x=>x[0]>from&&x[1]!=null).slice(0,30),
   d:y.time.map((t,i)=>[t,y.weather_code[i],y.temperature_2m_max[i],y.temperature_2m_min[i],y.precipitation_probability_max[i]||0])});
  if(panel.matches(':popover-open'))window.painelTempo?.draw();
 }catch{}finally{busy=false;timer=setTimeout(refresh,hour/4)}
}
$('#clima').addEventListener('pointerenter',()=>need(...parts).catch(()=>{}),{once:true});
panel.addEventListener('beforetoggle',e=>{
 if(e.newState!=='open')return;const r=$('#clima').getBoundingClientRect();panel.style.top=r.bottom+10+'px';panel.style.right=Math.max(8,document.documentElement.clientWidth-r.right)+'px';
 if(window.painelTempo)painelTempo.draw();else need(...parts).then(()=>{if(panel.matches(':popover-open')){painelTempo.draw();painelTempo.cena(true)}},lost);
});
panel.addEventListener('toggle',e=>window.painelTempo?.cena(e.newState==='open'));
addEventListener('storage',e=>{if(e.key==='clima')reloadWeather()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
refresh();
return {refresh,ask4,city};
})();
