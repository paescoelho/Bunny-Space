'use strict';
// Programming: 011 to 020.
{
const {R,pc,tx,letra,roupa,em,eu,anda,vira,voa,brilho,po,gotas,sobrancelha,sin,cos}=bunny.palco.roteiro;
const tela='p r-34,-62,68,50,4|#101a26 r-31,-59,62,44,2|n M-8 -12h16l3 10h-22Z|n r-18,-3,36,3,1',trem=(a,b)=>`${a} r-13,-14,26,11,3|${b} r-13,-20,11,8,2|${a} r5,-20,4,7,1|p o-7,-2,3|p o7,-2,3`;
const mono=(s,x,y,sz,cor)=>{const p=tx(s,x,y,sz,cor);p.t.setAttribute('font-family','ui-monospace,monospace');return p};
bunny.guarda({
// Two trains of code become one
async h011(){
 const v=pc('-c2 M-60 0H40M-60 -22H-30C-12 -22 -8 0 8 0|-m1.2 M-54 -3v6M-44 -3v6M-34 -3v6M-24 -3v6M14 -3v6M24 -3v6M34 -3v6',{x:110,y:-3}),a=pc(trem('z','w'),{x:160,y:-4}),b2=pc(trem('l','a'),{x:62,y:-26,s:.9}),al=pc('-r2.5 M0 0V-16|r o0,-17,3.500',{x:98,y:-6,r:-26}),A=letra(a,'{',0,-5,9,'b'),B=letra(b2,'}',0,-5,9,'b');
 await R([[260,'L olha'],[320,'L D espia',()=>{a.vai({x:142},320)}],[200,'leva puxa',()=>al.vai({r:26},140)],[380,'firme b0 olha',()=>{b2.vai({x:92,y:-8,r:16},200,'linear').fim.then(()=>b2.vai({x:112,y:-4,r:0},160,'linear'))}],[180,{},()=>{a.vai({x:139},120);em(110,()=>{a.treme(3,200);b2.treme(3,200);brilho(126,-12,4)})}],[320,'DA feliz',()=>{a.vai({x:168},640,'ease-in');b2.vai({x:141,s:1},640,'ease-in')}],[320,{a2:150}],[240,{a2:172}],[200,'b0 abreO encara']])},
// The closing bracket runs away; caught, the page opens
async h012(){
 const l=pc('#101a26 r-30,-11,60,16,4|-v1 r-30,-11,60,16,4',{x:84,y:-18}),c=mono('{ oi',-8,1,11,'v');l.n.append(c.n);const ch=mono('}',102,-18,13,'a'),pag=pc('y r-24,-52,48,52,3|-z1.6 M-17 -42h22M-12 -35h26M-12 -28h18M-17 -21h30M-17 -14h14',{x:84,y:-6,sy:0});
 await R([[220,'olha'],[230,'L desconfia',{hd:9}],[260,'susto D',()=>ch.vai({x:70,y:-92,r:160},480,'ease-out',20)],[300,'cimaD DA'],[220,'agacha EF',{a1:-130}],[260,'salta EA DA cima',()=>ch.vai({x:0,y:-112,r:360},250,'ease-in',6)],[190,'chao peito encara',{a1y:-6,a2y:-6},()=>ch.vai({x:0,y:-22,r:360},180,'ease-in')],[240,'firme feliz'],[260,'abreO D olha',()=>ch.vai({x:105,y:-17,r:360},240,'ease-in-out',6)],[160,{a2x:22},()=>{l.treme(3,160);brilho(104,-22,4)}],[380,'b0 recua',()=>pag.vai({sy:1},360,'ease-out')],[420,'L queixo firme'],[260,'feliz firme']])},
// A Bunny inside a Bunny inside a Bunny
async h013(){
 const j=(p,s,x,y)=>{const w=p.mais(`p r-30,-46,60,46,4|${s} r-27,-37,54,34,2|r o-25,-41.500,1.800|a o-19,-41.500,1.800|g o-13,-41.500,1.800`,{x,y,s:0}),c=w.mais('b M-7 -14C-9 -26 -7 -31 -5 -31S-2 -24 -2 -14ZM2 -14C2 -24 3 -31 5 -31S9 -26 7 -14Z|b r-11,-18,22,14,4|k e-5,-11,1.500,2.500|k e5,-11,1.500,2.500',{x:-12,y:-2});return {w,c}};
 const raiz=pc('',{x:86,y:-4}),a=j(raiz,'#1d3350',0,0),b2=j(a.w,'#234a4a',12,-6),c=j(b2.w,'#4a2f4a',12,-6);
 await R([[220,'olha D',()=>a.w.vai({s:1.15},220,'ease-out')],[300,'L b0',()=>b2.w.vai({s:.52},220,'ease-out')],[300,'L espia',()=>c.w.vai({s:.52},220,'ease-out')],[420,'espia',()=>{const h=letra(c.w,'!',14,-18,20,'a');h.treme(14,500);c.c.onda(u=>({y:-3*Math.abs(sin(u*2))}),420)}],[300,'susto firme'],[200,'D olha',()=>c.w.vai({s:0},150)],[200,{a2:70},()=>b2.w.vai({s:0},150)],[220,{a2:92},()=>a.w.vai({s:0},180)],[420,'encara b0 cansa']])},
// Stops a drop in the air and lets it fall in three steps
async h014(){
 const f=pc('n r-9,-12,18,12,3|p r-5,-16,10,5,1|z r-7,-9,14,7,2',{x:84}),gt=pc('z M0 -7C5 0 5 5 0 5S-5 0 0 -7Z',{x:84,y:-96}),b2=pc('r o0,0,5|b r-2,-2.500,1.400,5|b r.6,-2.500,1.400,5',{x:52,y:-74,s:0}),li=pc('-r1@.6 M0 0H50',{x:56,y:-74,o:0});
 await R([[200,'cimaD',()=>gt.vai({y:-74},190,'ease-in')],[200,'D',()=>{b2.vai({s:1},120);li.risca(160)}],[420,'recua'],...[-56,-38,-20].map((y,i)=>[260,{a2:i%2?84:110,ly:-6+i*9},()=>{b2.treme(0,10);b2.onda(u=>({s:1-.3*sin(u/2)}),160);gt.vai({y},90,'linear').onda(u=>({sx:1+.25*sin(u*2)*(1-u),sy:1-.2*sin(u*2)*(1-u)}),200)}]),[120,'baixoD',()=>gt.vai({y:-8,s:.6,o:0},110,'ease-in')],[320,'susto',()=>{voa('z o0,0,1.800',5,84,-16,{dx:14,dy:16,h:8,ms:380});f.treme(5,200)}],[420,'feliz encara firme b0']])},
// Straightens the lines; the last one is an accordion
async h015(){
 const L=[[-10,9],[8,-7],[-4,12]].map(([x,r],i)=>pc(`${['v','a','#98bcff'][i]} r0,-3,${[44,34,40][i]},6,3`,{x:62+x,y:-58+i*15,r})),s=pc('s M0 -4l5 8 5 -8 5 8 5 -8 5 8 5 -8v5l-5 8 -5 -8 -5 8 -5 -8 -5 8 -5 -8Z',{x:62,y:-12}),e=pc('-m3 M0 0V-58M0 0H12',{x:56,y:-6});
 await R([[240,'L olha'],[180,'D',()=>e.surge(160)],...[0,1,2].map(i=>[230,{a2:[128,96,70][i],x:8+i*4},()=>L[i].vai({x:62,r:0},200,'ease-out')]),[300,'DB baixoD puxa',()=>s.vai({sx:1.5},280)],[180,'firme',()=>s.vai({sx:.5},140,'ease-in')],[260,'susto recua b0',()=>s.vai({sx:1.9,r:-3},200,'ease-out').onda(u=>({sx:1+.3*sin(3*u)*(1-u)}),480)],[300,{}],[420,'encara firme',{},()=>sobrancelha(640)]])},
// Dark mode: only two eyes are left
async h016(){
 const m=pc(tela,{x:88,s:1.15,atras:true}),sol=pc('#eef4fb r-35,-67,70,50,2',{x:88,atras:true}),c=pc('-c1.5 M0 0V14|a o0,16,2.500',{x:108,y:-66}),breu=pc('#05070b e0,-48,44,60',{o:0}),ol=pc('b e-13.750,-44,5,8|b e13.750,-44,5,8|k o-13.750,-43,3|k o13.750,-43,3',{o:0});
 await R([[260,'L olha'],[320,'DC espia'],[160,'puxa',{a2:100},()=>{c.vai({y:-58},110).fim.then(()=>c.vai({y:-66},140))}],[170,'firme b0 encara',()=>{sol.vai({o:0},120);breu.vai({o:.94},150);ol.vai({o:1},100)}],[360,{},()=>ol.onda(u=>({x:5*sin(u)}),640)],[280,{}],[170,{},()=>ol.vai({sy:.1,y:-40},80)],[170,{},()=>ol.vai({sy:1,y:0},80)],[260,'DC',{},()=>em(180,()=>{breu.vai({o:0},200);ol.vai({o:0},120);sol.vai({o:1},160)})],[380,'susto b0'],[240,'firme feliz']])},
// The comma sneezes and becomes a semicolon
async h017(){
 const l=pc('#101a26 r-40,-13,80,20,4|-n1 r-40,-13,80,20,4',{x:88,y:-30}),s=mono('let a=1',80,-28,12,'#98bcff'),v=pc('a o0,0,2.600|a M2.400 0C2.400 5 0 8 -2.500 9 -1 6 -1.500 3 -2 1Z',{x:113,y:-30}),pt=pc('a o0,0,2.600',{x:113,y:-38,s:0}),mn=roupa('rosto','-a2 o13.750,-44,10|-a1 M22 -38C26 -30 24 -22 20 -16',{});
 await R([[300,'olha testa'],[420,'espia queixo',{lk:26}],[200,'L',{hd:12}],[280,'D',()=>v.vai({s:1.4},260)],[220,{},()=>v.vai({r:-30,s:1.6},200)],[160,'recua susto',()=>{v.vai({r:20,s:1},90).treme(20,300);pt.poe({s:1,x:113,y:-33});pt.vai({y:-39},260,'ease-out',6);voa('d o0,0,1.400',7,108,-30,{dx:24,dy:10,abre:60,ms:420})}],[320,'b0'],[360,'olha firme abreO',()=>pt.onda(u=>({y:-3*Math.abs(sin(u))}),300)],[360,'encara pisca DC'],[180,'b0 abreO']])},
// A pulse goes round the broken piece of the board
async h018(){
 const p=pc('#1f5a4a r-44,-60,88,56,5|-#6fe0b8/1.6 M-34 -34H-16M-2 -34H8M-16 -34V-48H8V-34H22|k r-40,-40,8,12,1|k r22,-40,12,12,1|-r1.6 M-12 -37l8 6m0 -6l-8 6|c o-36,-12,3|c o36,-12,3',{x:88}),luz=pc('n r-7,-18,14,14,7|p r-6,-5,12,5,1',{x:130,y:-34}),ac=luz.mais('a r-7,-18,14,14,7|b@.7 o-2,-13,2.500',{o:0}),f=pc('#eafff7 o0,0,3.500|v@.35 o0,0,8',{x:54,y:-34,s:0});
 const vai=[[72,-34,170],[80,-34,90],[72,-34,120],[72,-48,130],[96,-48,170],[96,-34,120],[122,-40,180]];let at=0;
 await R([[260,'L olha',()=>p.surge()],[200,'D',()=>f.vai({s:1},120)],[260,{a2x:14},()=>{let a=0;for(const [x,y,ms] of vai){em(a,()=>f.vai({x,y},ms,'linear'));a+=ms+20}}],[260,'susto DC',{a2x:6}],[260,'cimaD firme abreO'],[300,'D espia'],[200,{},()=>{f.some(120);ac.vai({o:1},120);brilho(130,-46,5)}],[460,'encara feliz DA firme'],[180,'b0 abreO']])},
// Pulls the cursor out of the screen and sits on it
async h019(){
 const m=pc(tela,{x:90,atras:true}),s=mono('$',66,-30,13,'v'),c=pc('v r-9,-24,18,24,2',{x:82,y:-26,s:.5});c.onda(u=>({o:u%.5<.25?1:.15}),900);
 await R([[260,'L olha'],[300,'espia leva'],[260,'puxa',()=>c.vai({x:52,y:-30,s:.8,r:-10},240)],[260,'firme agacha DB baixoD',()=>c.vai({x:0,y:0,s:1,r:0},250,'ease-in',10)],[170,'b0 encara',{y:-10},()=>{c.frente();eu({y:-21},160,'ease-out',10)}],[260,{f1x:0,f1y:30,f2y:30,f1r:20,f2r:-20},()=>c.treme(0,10)],[300,{f1r:-16,f2r:16}],[300,'feliz',{f1r:18,f2r:-18}],[300,{f1r:-16,f2r:16}],[220,'neutro',()=>{eu({y:0},200,'ease-in',8);c.vai({x:30},180)}]])},
// Weights on a bridge of code. The last one is a feather
async h020(){
 const p=pc('-v3 M-44 0C-20 -10 20 -10 44 0|-#98bcff/1.6 M-30 -3V10M-10 -7V10M10 -7V10M30 -3V10',{x:92,y:-22}),pe=pc('t r-4,0,8,22,1',{x:50,y:-22}),pe2=pc('t r-4,0,8,22,1',{x:134,y:-22}),w=i=>pc(`${['r','a','z'][i]} M-7 0L-5 -12H5L7 0Z|-p1.5 M-3 -12v-3h6v3`,{x:40,y:-70,o:0}),W=[0,1,2].map(w),pen=pc('b M0 0C-5 -8 -4 -18 4 -24 8 -16 6 -6 0 0Z|-c1 M0 2C1 -8 2 -14 4 -22',{x:92,y:-104,o:0});
 await R([[200,'L olha'],...[0,1,2].map(i=>[270,i%2?'DC cimaD':'D olha',()=>{W[i].poe({o:1});W[i].vai({x:74+i*17,y:-29+i%2*-2},240,'ease-in',10).fim.then(()=>p.vai({sy:1-.35*(i+1)},120))}]),[260,'encara queixo firme'],[620,'cimaD b0',()=>{pen.poe({o:1});pen.vai({y:-32,r:40},600,'ease-in');pen.onda(u=>({x:12*sin(u*1.5)}),600)}],[180,'susto olha',()=>{p.vai({sy:-.4},90);W.forEach((q,i)=>q.vai({x:70+i*22,y:0,r:140*(i-1)},420,'ease-in',24));pen.vai({x:26,y:-6,r:80},420)}],[280,'recua'],[560,'encara feliz firme',{f1r:8,f2r:-8},()=>pen.onda(u=>({x:5*sin(3*u)}),560)],[160,{f1r:-8,f2r:8}],[160,{f1r:8,f2r:-8}]])}
});
}
