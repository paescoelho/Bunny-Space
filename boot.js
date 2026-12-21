'use strict';
// Runs before the first paint: theme, clock and layout come from the last visit.
const look=(()=>{try{return JSON.parse(localStorage.getItem('look'))||{}}catch{return {}}})();
function remember(part){
 const before=JSON.stringify(look),after=JSON.stringify(Object.assign(look,part));
 if(before!==after)try{localStorage.setItem('look',after)}catch{}
}
// Last forecast: [time, °C, WMO code, chance of rain, daylight] for each hour.
let weather;
const reloadWeather=()=>{try{weather=JSON.parse(localStorage.getItem('clima'))}catch{weather=null}paintWeather()};
function keepWeather(w){weather=w;try{w?localStorage.setItem('clima',JSON.stringify(w)):localStorage.removeItem('clima')}catch{}paintWeather()}
const sky=(c,day)=>c<2?day?'sol':'lua':c<3?day?'parcial':'parcial-noite':c<45?'nublado':c<51?'nevoa':c<60?'garoa':c<70?'chuva':c<80||c>84&&c<90?'neve':c<85?day?'pancada':'chuva':'trovoada';
const words={0:'Céu limpo',1:'Quase sem nuvens',2:'Parcialmente nublado',3:'Nublado',45:'Neblina',48:'Neblina',51:'Garoa fraca',53:'Garoa',55:'Garoa forte',61:'Chuva fraca',63:'Chuva',65:'Chuva forte',80:'Pancadas fracas',81:'Pancadas de chuva',82:'Pancadas fortes',95:'Trovoada',96:'Trovoada com granizo',99:'Trovoada com granizo'};
const saying=c=>trad(words[c]||(c>70&&c<87?'Neve':'')),deg=n=>Math.round(n)+'°';
const wet=h=>h&&h[2]>50&&h[3]>=45;
function paintWeather(){
 const box=document.getElementById('clima'),i=weather?weather.h.findLastIndex(h=>h[0]*1000<=Date.now()):-1;
 // Older than 6 hours is hidden instead of misleading.
 const off=i<0||Date.now()-weather.at>21600000;
 box.hidden=off;document.documentElement.classList.toggle('chove',!off&&wet(weather.h[i]));
 if(off)return;
 const now=weather.h[i],next=weather.h.slice(i+1,i+13),raining=wet(now),turn=next.find(h=>wet(h)!==raining);
 const at=turn&&new Date((turn[0]+weather.off)*1000).getUTCHours()+'h';
 const note=raining?at?trad('chuva até {0}',at):trad('chuva pelas próximas horas'):at?trad(turn[2]>94?'trovoada às {0}':'chuva às {0}',at):'';
 const local=h=>new Date((h[0]+weather.off)*1000),date=local(now).getUTCDate(),day=weather.d.find(d=>local(d).getUTCDate()===date),put=(s,t)=>{box.querySelector(s).textContent=t};
 box.querySelector('use').setAttribute('href','tempo.svg#'+sky(now[2],now[4]));
 put('b',deg(now[1]));put('em',saying(now[2]));put('i',note);put('small',day?trad('máx {0}, mín {1}',deg(day[2]),deg(day[3])):'');
 // Four glimpses of the next hours; the rest opens with a click.
 const ahead=[3,6,9,12].map(n=>weather.h[i+n]).filter(Boolean),key=ahead.join();
 if(box.ahead!==key){
  box.ahead=key;
  box.querySelector('.prox').replaceChildren(...ahead.map(h=>{
   const one=document.createElement('span'),sign=box.querySelector('.ceu').cloneNode(true),t=document.createElement('u');
   sign.firstChild.setAttribute('href','tempo.svg#'+sky(h[2],h[4]));t.textContent=deg(h[1]);one.append(local(h).getUTCHours()+'h',sign,t);return one
  }))
 }
 box.setAttribute('aria-label',trad('Previsão do tempo: {0} graus, {1}',Math.round(now[1]),saying(now[2]))+(note?', '+note:''));
}
// Dates are written by hand. Asking the browser for a language formatter took 15 ms of every new tab.
// The names of days and months come from idioma.js.
const dois=n=>String(n).padStart(2,'0');
const hora=d=>dois(d.getHours())+':'+dois(d.getMinutes()),diaCurto=d=>idioma.curto(d);
function paintClock(){
 const d=new Date();
 const clock=document.querySelector('time'),next=hora(d);
 if(document.body.classList.contains('classic')){
  if(clock.children.length||clock.textContent!==next)clock.textContent=next;
 }else{
  const first=clock.children.length!==5;
  if(first)clock.replaceChildren(...Array.from(next,()=>document.createElement('span')));
  const move=!first&&!document.hidden&&!clock.parentElement.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(let i=0;i<5;i++){
   const digit=clock.children[i];
   if(digit.textContent===next[i])continue;
   digit.textContent=next[i];
   if(move)digit.animate([{opacity:.2,transform:'translateY(.22em)'},{opacity:1,transform:'none'}],{duration:310,easing:'cubic-bezier(.2,.72,.25,1)'});
  }
 }
 document.getElementById('date').textContent=idioma.data(d);
 paintWeather();
}
if(look.c){
 const s=document.querySelector('section');
 document.body.className=look.c;document.body.style.setProperty('--alpha',look.a+'%');
 s.className=look.k;s.hidden=look.k==='off';document.getElementById('date').hidden=!look.d;
}
document.getElementById('news').hidden=true;
if(look.p==='notas')document.getElementById('news').className='notas';
// The buttons stand where the tabs will leave them.
if(look.e)document.getElementById('spaces').style.width=look.e+'px';
if(look.m&&!look.n&&look.v===innerWidth+'x'+innerHeight)document.querySelector('main').style.minHeight=look.m+'px';
reloadWeather();paintClock();
