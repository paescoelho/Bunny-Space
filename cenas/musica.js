'use strict';
// ---------- Music
{
const {segura,ended,part,act,wait,px,anim,rand,say}=bunny.palco.t,{t,layer,nudge}=bunny.palco,{dom,surge,junto,nota,cabeca,some,fica,anel,tons}=bunny.palco.kit,{frenteDele}=bunny.palco.oficina;
bunny.guarda({'tema-musica':{
 async abre(){const g=segura('top','fone',-236,-330,472,330);await ended(part(g.firstChild,[{translate:'0 -260px',opacity:0},{translate:'0 0',opacity:1}],360));act('eyes',['','scaleY(.12)','scaleY(.12)',''],900);await wait(700)},
 atos:[
 // Rides a vinyl record
 async()=>{const s=t.S,w=s*1.7,v=dom('vinil',`left:${t.X-w/2}px;top:${t.Y-w*.16}px;width:${w}px;height:${w*.32}px`);layer.insertBefore(v,px);await surge(v);const giro=anim(v,[{'--g':'0deg'},{'--g':'360deg'}],{duration:1700,iterations:Infinity});for(let k=2;k--;){junto(bunny.yaw(360,1600));act('a1',['','rotate(84deg)','rotate(84deg)',''],1600);act('a2',['','rotate(-84deg)','rotate(-84deg)',''],1600);for(let j=4;j--;){nota(t.X+rand(-s*.7,s*.7),cabeca()+10);await wait(410)}bunny.pose(0)}giro.cancel();await say('brilho',500);await some(v)},
 // Guitar solo, on his knees
 async c=>{const s=t.S,g=segura(frenteDele(),'violao',36,430,330,170).firstChild,up=fica({a1:'translateX(10px) rotate(-12deg)',a2:'translateX(-8px) rotate(62deg)'});await ended(part(g,[{opacity:0},{opacity:1}],220));for(let k=9;k--;){act('a1',['translateX(10px) rotate(-12deg)','translateX(10px) rotate(-40deg)','translateX(10px) rotate(-12deg)'],230);act('top',['','rotate(-7deg)',''],230);if(k%2)nota(t.X+rand(-s*.6,s*.6),cabeca()+6);nudge(c.i,['','scale(1.04,.96)',''],220);await wait(250)}act('all',['','rotate(-16deg) translateY(24px)','rotate(-16deg) translateY(24px)',''],1500);for(let k=6;k--;){act('a1',['translateX(10px) rotate(-12deg)','translateX(10px) rotate(-44deg)','translateX(10px) rotate(-12deg)'],150);anel(t.X,t.Y-s*.3,s*.6);await wait(230)}up();await say('festa',600);g.remove()},
 // The logo beats like a loudspeaker and the bars rise around him
 async c=>{const s=t.S,n=9,w=s*.2,all=[];for(let k=0;k<n;k++){const x=(k-(n-1)/2)*w*1.25,b=dom('barraeq',`left:${t.X+x-w/2}px;top:${t.Y-s*1.1}px;width:${w}px;height:${s*1.1}px;background:${tons[k%5]}`);layer.insertBefore(b,px);all.push(b);const f=Array.from({length:17},(_,i)=>({transform:`scaleY(${i===0||i===16?0:(.15+.85*Math.random()*(1-Math.abs(k-4)/9)).toFixed(2)})`}));anim(b,f,{duration:4400,fill:'forwards'})}for(let k=8;k--;){const d=k%2?1:-1;act('all',['',`translateY(-20px) rotate(${5*d}deg)`,''],500);act(d>0?'a2':'a1',['',`rotate(${-150*d}deg)`,''],500);nudge(c.i,['','scale(1.09)',''],300);await wait(540)}for(const b of all)b.remove()}],
 async fecha(){await ended(act('all',['','scale(1.08,.86)'],160));const p=fica({a1:'translateX(46px) rotate(164deg)',a2:'translateX(-46px) rotate(-164deg)'});for(let k=8;k--;)nota(t.X+rand(-50,50),cabeca()+rand(-10,30));await say('festa',1300);p();t.solta()}}});
}
