'use strict';
// Courses and study: 001 to 010.
{
const {R,pc,tx,letra,roupa,em,eu,anda,vira,voa,brilho,po,sobrancelha,sin,cos}=bunny.palco.roteiro;
const oculos='-p2 o-13.750,-44,8.500|-p2 o13.750,-44,8.500|-p2 M-5 -45q5 -3 10 0';
const livro='t M-26 -3h52v5h-52Z|y M0 -4C-8 -9 -18 -9 -25 -6V-30C-18 -33 -8 -33 0 -28Z|y M0 -4C8 -9 18 -9 25 -6V-30C18 -33 8 -33 0 -28Z|-c1.2 M-20 -24c5 -1 10 -1 15 1M-20 -18c5 -1 10 -1 15 1M-20 -12c5 -1 10 -1 15 1M20 -24c-5 -1 -10 -1 -15 1M20 -18c-5 -1 -10 -1 -15 1';
bunny.guarda({
// Mind map: the branches he draws are his own ears
async h001(){
 const raiz=pc('-m5 M0 1C1 -8 -2 -14 0 -22',{x:84,o:0}),no=pc('-v3 M-13 0Q-14 -20 -11 -21H11Q14 -20 13 0Q0 3 -13 0',{x:84,y:-22,o:0}),l=pc('-v3 M76 -43C64 -60 66 -86 73 -86S82 -62 81 -43',{o:0}),r=pc('-v3 M87 -43C86 -62 88 -86 95 -86S104 -60 92 -43',{o:0}),lado=pc('-a3 M98 -32C106 -32 106 -42 114 -42|a o118,-42,4',{o:0}),olhos=pc('p e-5,-12,1.600,3|p e5,-12,1.600,3|-p1.2 M-1.500 -7l3 3m0 -3l-3 3',{x:84,y:-22,o:0}),giz=pc('b r-1.500,-10,3,12,1').mao(2,{y:-3});
 await R([[260,'L baixoD DB',()=>raiz.risca(250)],[260,'L D olha',()=>no.risca(250)],[320,'DC cimaD',()=>l.risca(300)],[320,'DA',{x:14},()=>r.risca(300)],[280,'D olha',()=>lado.risca(240)],[260,'b0 recua',()=>olhos.vai({o:1},120)],[420,'encara',{a1:-165,a1x:-30,a1y:-110,a2:165,a2x:30,a2y:-110,mb:1,el:12,er:-12}],[160,{el:-8,er:8}],[380,'feliz b0 firme']])},
// The ribbon of the book runs away and ends as a bow
async h002(){
 const l=pc(livro,{x:80}),f=pc('r M-2 0C-4 -10 4 -16 0 -26H6C9 -16 2 -10 4 0Z',{x:78,y:-28}),laco=pc('r M0 0C-12 -10 -14 8 0 0C12 -10 14 8 0 0|r M0 0l-6 12 5 -2 2 4ZM0 0l6 12-5 -2-2 4Z|q o0,0,3',{x:80,y:-32,s:0});
 await R([[300,'L olha',()=>l.surge()],[260,'L baixoD DB'],[420,'cimaD D',()=>f.vai({y:-62,r:24},200,'ease-out').onda(u=>({r:22*sin(2*u),x:6*sin(u)}),420)],[300,'DA salta',()=>f.vai({x:66,y:-84,r:-30},260)],[200,'DB chao baixoD',()=>f.vai({x:80,y:-34,r:0,sy:.5},180,'ease-in')],[180,{},()=>{f.some(90);laco.vai({s:1.25},160).treme(8,300);l.treme(2,240)}],[460,'firme D olha'],[420,'encara feliz b0']])},
// A microbe with glasses waves back
async h003(){
 const m=pc('p M-16 0h32v-5h-32Z|n M8 -5C22 -14 20 -34 6 -38l3 -5C28 -38 28 -10 12 -5Z|d M-8 -12h18v4h-18Z|n r-4,-52,9,26,2|c r-5,-58,11,7,2|c r-2,-27,5,6,1|-v2 M-2 -10h6',{x:60}),b=pc('n M0 0L-9 -12H9Z|#eafaf6 o0,-34,26|-v3 o0,-34,26',{x:104,y:-30,s:0}),z=pc('g M0 -11C9 -13 13 -4 11 3 9 12 -4 13 -10 8 -15 2 -10 -10 0 -11Z|-g2.5 M-10 -6l-5 -4M11 -4l5 -3M-9 8l-5 4M8 9l3 5|-p1.4 o-4,-2,3.500|-p1.4 o5,-2,3.500|-p1.4 M-.5 -2h2|k o-4,-2,1.200|k o5,-2,1.200|-p1.4 M-3 5q3 3 6 0',{x:104,y:-64,s:0}),braco=z.mais('-g2.5 M0 0C5 -3 7 -7 6 -11',{x:10,y:0});
 await R([[260,'L olha',()=>m.surge()],[420,'espia DB baixoD',{lk:24}],[300,{a2x:18}],[260,'D olha',()=>b.vai({s:1},220)],[280,{},()=>z.vai({s:1},260)],[460,'susto',()=>braco.onda(u=>({r:34*sin(3*u)}),760)],[200,'firme abreO encara'],[620,'DC olha',()=>braco.onda(u=>({r:34*sin(2*u)}),600)],[140,{a2:118}],[140,{a2:150}],[260,'feliz']])},
// Six squares make a cube, and somebody looks through the open side
async h004(){
 const q=[[0,0],[0,-16],[0,-32],[0,-48],[-16,-32],[16,-32]],f=q.map(([x,y],i)=>pc(`${i%2?'#7fe3cf':'v'} r-8,-16,16,16|-p1 r-8,-16,16,16`,{x:84+x,y})),cubo=pc('#3fb9a0 M0 0l22 -8v-24l-22 8Z|v M0 0l-22 -8v-24l22 8Z|#0b2a2a M0 -24l22 -8 -22 -8 -22 8Z|#7fe3cf M0 -24l-22 -8 -4 -11 21 9Z|#a4f0e0 M0 -24l22 -8 5 -10 -22 8Z',{x:84,s:0}),eu2=pc('b M-6 0C-8 -8 -7 -14 -4 -14S-1 -8 -1 0ZM1 0C1 -8 1 -14 4 -14S8 -8 6 0Z|b r-9,-2,18,12,4|k e-4,3,1.400,2.400|k e4,3,1.400,2.400',{x:84,y:-14,s:.9,o:0});
 const t2=pc('c M0 0l10 -5 2 2ZM0 0l10 5 2 -2Z|-r1.6 o14,-5,3|-r1.6 o14,5,3',{r:180}).mao(2,{y:-2});
 await R([[260,'L D olha',()=>f.forEach((p,i)=>p.surge(160+i*30))],[220,'L DC',{a2x:20}],[220,'L DB'],[160,'leva empurra',()=>t2.some(80)],...[4,5,3].map(i=>[110,{},()=>f[i].vai({sx:i>3?.1:1,sy:i>3?1:.1},110)]),[170,'agacha',()=>{f.forEach(p=>p.some(60));cubo.vai({s:1.15},150)}],[160,'b0 firme',()=>{cubo.vai({s:1},120);po(84,-4,6)}],[380,'espia',()=>eu2.vai({y:-34,o:1},260,'ease-out')],[420,'encara susto',()=>eu2.onda(u=>({x:3*sin(u)}),420)],[280,'feliz firme',()=>eu2.vai({y:-14,o:0},200)]])},
// The answer was on his back
async h005(){
 const c=pc('y r-15,-40,30,40,3|-z1.5 r-12,-37,24,34,2',{x:74,y:-12}),q=letra(c,'?',0,-13,22,'z'),cola=roupa('maos','a r-11,-34,22,28,3|-m1.4 M-6 -24l4 5 8 -10',{o:0,y:0});
 c.mao(2,{y:-4,fixo:true});
 await R([[260,'D olha'],[300,'L desconfia'],[200,{a2:128,a2y:-20},()=>c.vai({sx:.05},140)],[160,{},()=>{q.n.remove();c.vai({sx:1},140)}],[260,'recua susto'],[120,'firme b0 encara',()=>{c.larga().vai({y:0,r:80,x:80},260,'ease-in')}]]);
 em(170,()=>cola.poe({o:1}));await vira(180,380);await R([[200,{hd:-8}],[220,{hd:8}],[160,{hd:0}]]);cola.poe({o:0});const n=pc('a r-11,-14,22,28,3|-m2 M-6 -2l4 5 8 -10',{x:40,y:-34,o:0});await vira(0,340);n.poe({o:1});n.mao(2,{y:-6,fixo:true});await R([[260,'D olha'],[380,'feliz encara'],[160,'b0',()=>n.larga().some(140)]])},
// The last bead of the abacus comes back and taps his nose
async h006(){
 const q=pc('-t3 M-26 0V-48H26V0M-26 -2H26|-c1.4 M-26 -14H26M-26 -27H26M-26 -40H26',{x:78}),c=[[-14,-14,'r'],[-14,-27,'a'],[-14,-40,'v'],[-20,-14,'r'],[-20,-27,'a']].map(([x,y,k])=>q.mais(`${k} o0,0,5`,{x,y}));
 await R([[240,'L olha',()=>q.surge()],[220,'DB',()=>c[0].vai({x:18},200,'ease-out')],[220,'D',()=>c[1].vai({x:18},200,'ease-out')],[240,'DC',()=>c[2].vai({x:18},200,'ease-out')],[300,'b0 encara feliz'],[200,'olha abreO',()=>{c[2].some(1);const s=pc('v o0,0,5',{x:96,y:-40});s.vai({x:30,y:-34},260,'ease-in',4).fim.then(()=>s.vai({x:46,y:-3,r:200},380,'ease-in',10))}],[100,{}],[120,{lean:-9,x:-16,w1:1,w2:1,hd:-9}],[260,'susto encara',{lean:0,x:0}],[420,'queixo desconfia']])},
// The sun and its planets. A small comet is in a hurry
async h007(){
 const sol=pc('a o0,0,14|i o-4,-4,5|-a2 M0 -19v-5M0 19v5M-19 0h-5M19 0h5M-13 -13l-4 -4M13 13l4 4M-13 13l-4 4M13 -13l4 -4',{x:86,y:-56}),orb=(r,w)=>pc(`-c/.8@.5 e0,0,${r},${r*.38}`,{x:86,y:-56,atras:w}),pl=['z','l','g'].map((k,i)=>pc(`${k} o0,0,${4+i}|b@.5 o-1.500,-1.500,1.400`,{x:86,y:-56}));
 orb(28,1);orb(40,1);sol.surge();const gira=ms=>pl.forEach((p,i)=>p.onda(u=>{const a=u*[2,1.5,1][i]+i*.33,r=[28,40,48][i];return {x:r*cos(a),y:r*.38*sin(a)-i*2,s:1+.25*sin(a)}},ms));
 const co=pc('b o0,0,4|w M3 -3C14 -6 22 -8 32 -8 24 -4 16 2 4 4Z',{x:150,y:-92,o:0});
 await R([[280,'L olha DC',()=>gira(2600)],[420,'DA cimaD'],[420,'EF D',{lean:5}],[420,'DC',{lean:-3}],[240,'olha susto',()=>{co.poe({o:1});co.vai({x:-60,y:-58},620,'linear')}],[200,'b0 encara',{sq:1.2,hy:34,ly:10,el:-50,er:50,w1:1,w2:1}],[320,{}],[260,'firme cara olhaE'],[300,'encara boca']])},
// A book opens a door: the shelf turns and he comes back with glasses
async h008(){
 const e=pc('t r-24,-84,48,84,2|#5c3520 r-20,-80,40,23|#5c3520 r-20,-53,40,23|#5c3520 r-20,-26,40,23|r r-18,-76,5,19|z r-12,-74,6,17|a r-5,-77,5,20|v r1,-72,6,15|u r8,-76,5,19|g r-18,-49,6,19|l r-11,-47,5,17|s r-5,-50,6,20|z r-16,-22,7,19|r r-8,-20,5,17|a r8,-22,6,19',{x:70,atras:true}),l=e.mais('v r3,-50,7,20,1|b r3,-46,7,2',{}),oc=roupa('rosto',oculos,{o:0});
 await R([[300,'L olha',()=>e.surge()],[320,'D espia',{a2y:-16}],[200,'puxa',()=>l.vai({r:-24,x:-8,y:-4},180)],[160,'firme susto b0']]);
 e.vai({sx:-.05},260,'ease-in');eu({x:66,sx:.1},300,'ease-in');await R([[300,'olha']]);eu({o:0},1);e.frente().vai({sx:1},200);await R([[180,'neutro']]);e.vai({sx:-.05},180);oc.poe({o:1});eu({x:66,o:1,sx:.1},1);await R([[170,'neutro']]);e.vai({sx:1},200,'ease-out');eu({x:0,sx:1},320,'ease-out');await R([[320,'encara D'],[420,'testa pisca'],[260,'abreO queixo'],[200,'b0']])},
// Draws a circle, and the circle is a window
async h009(){
 const r=26,c=pc('-c2.5 M0 0L-7 34M0 0L7 34|d o0,0,4|n M-8 34h2l-1 6ZM6 34h2l-1 6Z',{x:88,y:-76}),o=pc(`-v3 o0,0,${r}`,{x:88,y:-42,o:0}),jan=pc(`#1d3350 o0,0,${r}`,{x:88,y:-42,s:0,atras:true}),ch=pc('#2f7f74 r-18,-12,36,20,2|-m2 r-18,-12,36,20,2|-b1.3 M-12 -5h10M-12 0h16M4 -6l6 6m0 -6l-6 6',{x:88,y:-44,o:0}),pr=pc('b r-6,-2,12,9,4|b M-4 -2C-6 -9 -4 -13 -3 -13S0 -8 -1 -2ZM1 -2C0 -8 2 -13 3 -13S6 -9 4 -2Z|k o-2.500,2,1|k o2.500,2,1',{x:74,y:-24,o:0});
 await R([[260,'L olha D',()=>c.surge()],[160,'DC',()=>c.vai({r:12},150)],[560,'D',{lean:4},()=>{o.risca(540,'linear');c.onda(u=>({x:10*sin(u),sx:Math.max(.3,Math.abs(cos(u)))}),540)}],[220,'b0 encara',()=>{c.some(160);jan.vai({s:1},240,'ease-out')}],[300,'espia',()=>{ch.vai({o:1},220);pr.vai({o:1,y:-28},260)}],[460,'queixo',()=>pr.onda(u=>({y:-3*Math.abs(sin(u*1.5))}),600)],[320,'DA firme olha'],[240,'feliz']])},
// Three fossils make a tiny skeleton with a wagging tail
async h010(){
 const O='#efe6cf',a=pc(`${O} M0 0C10 -2 14 -8 12 -12 8 -18 -4 -16 -6 -8L-12 -5 -10 0Z|p o4,-10,1.800`,{x:48,y:-2}),b2=pc(`-${O}/2.5 M-18 0C-8 -5 8 -5 18 0M-10 -3v10M-4 -4v12M2 -4v12M8 -3v10`,{x:78,y:-12}),c=pc(`-${O}/2.5 M0 0C8 0 14 -4 18 -12`,{x:108,y:-4}),p=pc(`-${O}/2.5 M0 0l-3 8 4 4M0 0l5 7 -2 6`,{x:116,y:-30,o:0});
 await R([[260,'L olha baixoD DB'],[300,'D',{x:10},()=>a.vai({x:56,y:-30,r:0},280,'ease-in-out',8)],[280,{x:20},()=>b2.vai({x:82,y:-26},260,'ease-in-out',6)],[280,{x:30,a2x:20},()=>{c.vai({x:100,y:-26},260,'ease-in-out',6);p.vai({x:72,y:-24,o:1},200)}],[220,'b0 firme recua',()=>{const q=p.n.cloneNode(true);brilho(84,-40,5)}],[300,'encara'],[760,'olha ohh',()=>{c.onda(u=>({r:26*sin(u)}),250,3);a.onda(u=>({r:8*sin(u)}),380,2)}],[260,'feliz mudo',{tail:0}],[300,{lean:4},()=>c.onda(u=>({r:26*sin(u)}),250,2)]])}
});
}
