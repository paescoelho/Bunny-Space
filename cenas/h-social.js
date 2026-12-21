'use strict';
// Social networks: 031 to 040.
{
const {R,pc,tx,letra,roupa,em,eu,anda,vira,voa,brilho,po,gotas,sobrancelha,sin,cos,CORACAO}=bunny.palco.roteiro;
const coelhinho=(c='b')=>`${c} M-7 -12C-9 -24 -7 -29 -5 -29S-2 -22 -2 -12ZM2 -12C2 -22 3 -29 5 -29S9 -24 7 -12Z|${c} r-10,-16,20,15,4|k e-4,-9,1.300,2.400|k e4,-9,1.300,2.400`,chapeu='r M-14 0C-14 -4 14 -4 14 0 14 3 -14 3 -14 0Z|r M-8 -2V-12C-8 -15 8 -15 8 -12V-2Z|b r-8,-6,16,3';
bunny.guarda({
// The panorama is so long that it goes all the way round him
async h031(){
 const foto=w=>`y r0,-30,${w},30,2|#8fd3ff r2,-28,${w-4},26|g M2 -2V-9C${w*.2} -20 ${w*.35} -6 ${w*.5} -12S${w*.8} -4 ${w-2} -12V-2Z|a o${w*.75},-21,4`,f=pc(foto(60),{x:44,y:-8,sx:.15}),tr=pc(foto(150),{x:-70,y:-30,sx:0,atras:true}),fr=roupa('maos',foto(84),{x:-42,y:4,sx:0});
 await R([[240,'olha leva'],[260,'puxa',()=>f.vai({sx:.6},240)],[240,'firme',{a2x:20}],[260,'puxa',()=>f.vai({sx:1.35},250)],[260,'susto firme b0',()=>tr.vai({sx:1},300,'linear')],[260,'olhaE',()=>fr.vai({sx:1},260,'linear')],[200,{lean:6}],[200,{lean:-6}],[420,'firme encara desconfia'],[300,'D abreO olha',()=>{fr.vai({sx:0},200);tr.vai({sx:0,x:70},240)}],[320,'feliz encara b0']])},
// A frame that makes him old, and then young with freckles
async h032(){
 const m=pc('-v3 r-36,-44,72,56,6|v r-14,-52,28,9,4',{x:104,y:-42}),so=roupa('rosto','b M-24 -56q10 -7 18 0v3q-9 -5 -18 0ZM6 -56q9 -7 18 0v3q-9 -5 -18 0Z|-c1 M-24 -56q10 -7 18 0M6 -56q9 -7 18 0|b M-9 -27q9 -6 18 0 2 10 -9 13 -11 -3 -9 -13Z|-c1 M-9 -27q9 -6 18 0 2 10 -9 13 -11 -3 -9 -13Z',{o:0}),sa=roupa('rosto','l@.8 o-21,-33,1.300|l@.8 o-17,-31,1.300|l@.8 o-20,-29,1.300|l@.8 o21,-33,1.300|l@.8 o17,-31,1.300|l@.8 o20,-29,1.300',{o:0}),be=pc('-t3 M0 0V-30C0 -38 -9 -38 -9 -31',{x:38,y:0,o:0}),bo=roupa('cabeca','z M-24 -60C-22 -78 22 -78 24 -60Z|z M-40 -62h30v4h-30Z',{o:0});
 await R([[260,'L olha D',()=>m.surge()],[340,'leva encara',()=>m.vai({x:0},330)],[240,'b0 cansa',()=>{so.vai({o:1},160);be.poe({o:1})}],[180,{lean:9,hy:12,a2:70,a2y:8}],[200,{lean:6}],[320,{lean:9}],[300,'olha firme abreO cara D',()=>{m.vai({x:104},300);em(110,()=>{so.some(110);be.some(110)})}],[260,'leva encara',()=>m.vai({x:0},250)],[240,'feliz b0',()=>{sa.vai({o:1},140);bo.vai({o:1},140)}],[130,{y:22,f1y:22,f2y:22}],[130,{y:0,f1y:0,f2y:0}],[130,{y:22,f1y:22,f2y:22}],[200,'chao firme'],[220,'abreO',()=>m.some(160)]])},
// Goes through one photo and comes out dressed for the next
async h033(){
 const F=(c,d)=>`y r-19,-46,38,46,3|${c} r-16,-43,32,32|${d}`,fs=[F('#8fd3ff','l M-16 -16C-6 -22 6 -22 16 -16V-11H-16Z'),F('#bfe0c2','g M-16 -11L-4 -32 5 -18 9 -24 16 -11Z'),F('#2a3357','i o7,-34,5|b o-8,-30,1|b o-3,-37,1')].map((s,i)=>pc(s,{x:88+(i-1)*24,y:-12,r:(i-1)*20})),cap=roupa('cabeca','#dfe7f2 M-34 -24V-44C-34 -84 34 -84 34 -44V-24Z|#16233f r-27,-58,54,32,10',{o:0}),vis=roupa('cabeca','-#98bcff/1.6@.9 M-20 -54q8 -4 14 -2',{o:0});cap.n.style.opacity=0;
 await R([[260,'L olha',()=>fs.forEach(p=>p.surge())],[280,'D',()=>fs.forEach((p,i)=>p.vai({r:0,x:88,s:1.15},260))],[160,'agacha',()=>{fs[0].some(100);fs[1].some(100)}]]);
 const arc=pc('-#dfe7f2/5 M-31 -52C-31 -84 31 -84 31 -52|#dfe7f2 r-38,-56,10,20,4|#dfe7f2 r28,-56,10,20,4',{o:0});cap.n.remove();vis.n.remove();
 eu({x:88,y:-14,s:.35},360,'ease-in',26);await R([[360,'salta']]);eu({o:0},90);fs[2].treme(8,260);await R([[260,'neutro']]);const ma=roupa('corpo','#dfe7f2 M-18 -25h36l2 14h-40Z|z r-6,-21,12,6,1|r o-3,-18,1|g o3,-18,1'),ca=roupa('cabeca','-#dfe7f2/5 M-31 -52C-31 -84 31 -84 31 -52|#dfe7f2 r-38,-58,10,22,4|#dfe7f2 r28,-58,10,22,4|-d1.5 M33 -58v-12|r o33,-71,2');
 eu({o:1},60);eu({x:0,y:0,s:1},380,'ease-out',30);await R([[380,'salta'],[160,'chao encara'],[420,'firme DA',{a2:150}],[200,{a2:130}],[240,'feliz',{a2:155}],[160,'b0']])},
// Four threads make a hashtag and then a scarf
async h034(){
 const c=['v','v','s','s'],L=['M-9 -24L-13 24','M9 -24L5 24','M-24 -9L24 -9','M-24 9L24 9'].map((p,i)=>pc(`-${c[i]}5 ${p}`,{x:86,y:-40,o:0})),ag=pc('-c2 M0 0L22 -26|a o22,-26,2.500',{}).mao(2,{y:-2,fixo:true}),ag2=pc('-c2 M0 0L-22 -26|a o-22,-26,2.500',{}).mao(1,{y:-2,fixo:true,r:50}),ca=roupa('maos','v M-25 -28Q0 -18 25 -28V-19Q0 -9 -25 -19Z|s M-17 -24l4 2 -1 8 -4 -2ZM-4 -22h5v9h-5ZM13 -24l4 -1 1 8 -4 2Z|v M10 -18l11 -2 3 17 -11 2Z|s M11 -11l12 -2 .5 4 -12 2Z',{o:0});
 await R([[200,'olha leva'],...L.map((p,i)=>[230,{a2:i%2?112:84,a1:i%2?92:66,x:i%2?8:-2},()=>p.risca(220)]),[380,'firme encara feliz b0'],[200,'abreO olha leva'],[240,'puxa',()=>{L.forEach((p,i)=>p.vai({r:80*(i%2?1:-1),s:.6,x:60},230));ag.larga().some(150);ag2.larga().some(150)}],[260,'firme encara EB DB',{y:0},()=>{L.forEach(p=>p.vai({x:0,y:-22,s:.3,o:0},230));em(170,()=>ca.poe({o:1,s:1}).surge(200))}],[300,'queixo'],[420,'feliz b0',{lean:4}]])},
// Measures a chart that does not stop growing
async h035(){
 const g=pc('-n2 M0 0H52M0 0V-100',{x:74}),l=pc('-v3.5 M2 -3L14 -12 22 -9 34 -26',{x:74,o:0}),l2=pc('-v3.5 M34 -26L40 -48',{x:74,o:0}),l3=pc('-v3.5 M40 -48L46 -84|v M46 -91l5 9h-10Z',{x:74,o:0}),re=pc('a r0,-32,8,32,1|-p1 M0 -6h4M0 -12h3M0 -18h4M0 -24h3',{x:58}),r2=pc('#ffe08a r0,-26,6,26,1|-p1 M0 -6h3M0 -12h3M0 -18h3',{x:59,y:-30,sy:0}),r3=pc('#fff0c0 r0,-30,5,30,1|-p1 M0 -6h3M0 -12h3M0 -18h3M0 -24h3',{x:59.5,y:-54,sy:0});
 await R([[260,'L olha',()=>l.risca(240)],[260,'D',{a2x:10}],[260,'susto cimaD',()=>l2.risca(220)],[260,'DC abreO',{a2x:8},()=>r2.vai({sy:1},230,'ease-out')],[260,'encara feliz'],[260,'susto cimaD olha',()=>l3.risca(220)],[280,'DA estica abreO',{y:26,f1r:-20,f2r:20},()=>r3.vai({sy:1},260,'ease-out')],[200,{lean:4}],[200,{lean:-4}],[420,'neutro encara cansa',()=>{r3.vai({r:60,x:78},300,'ease-in');g.treme(2,200)}]])},
// Split screen: one hat goes over, two come back
async h036(){
 const t2=pc('#1b2a44 r42,-92,78,92,6|-v2 r42,-92,78,92,6',{atras:true}),si=pc('#4d6288 M-9 -50C-12 -84 -9 -92 -7 -92S-3 -70 -3 -50ZM9 -50C12 -84 9 -92 7 -92S3 -70 3 -50Z|#4d6288 r-20,-56,40,32,9|#4d6288 M-13 -26H13L15 0H-15Z',{x:84,s:.9}),ms=pc('-#4d6288/8 M0 0L-14 4',{x:68,y:-18}),h=pc(chapeu,{y:0}).mao(2,{y:-3,fixo:true}),h2=pc(chapeu.replaceAll('r M','z M'),{x:60,y:-24,o:0});
 const vs=pc('-v2 M42 -92V0');
 await R([[260,'olha D'],[300,'leva empurra',()=>em(160,()=>h.larga().vai({x:84,y:-52},220,'ease-in-out',12))],[340,'b0 firme',()=>si.onda(u=>({r:6*sin(u)}),340)],[260,'D olha',()=>{ms.vai({x:62,y:-30},220);h.vai({x:56,y:-32},240,'ease-in-out',6);h2.vai({x:56,y:-46,o:1},240)}],[300,'leva puxa',()=>{h.vai({x:0,y:-64},280,'ease-in-out',14);h2.vai({x:2,y:-76},320,'ease-in-out',16)}],[260,'firme susto b0 encara'],[180,'cima'],[460,'feliz encara',{lean:4},()=>{h.onda(u=>({x:2*sin(u)}),460);h2.onda(u=>({x:4*sin(u)}),460);si.onda(u=>({y:-6*Math.abs(sin(u))}),460)}]])},
// Nine made-up faces, sorted by colour, are a paw
async h037(){
 const A=[[58,-80],[74,-92],[94,-92],[110,-80],[72,-52],[96,-52],[84,-62],[78,-40],[90,-40]],o=[7,2,5,8,0,4,1,6,3],C=['s','s','s','s','u','u','u','u','u'],F=A.map((p,i)=>{const [x,y]=A[o[i]],f=pc(`${C[i]} o0,0,9.500|b o0,-2,3.600|b M-6 6C-5 0 5 0 6 6 3 9 -3 9 -6 6Z`,{x:x+(i%3-1)*6,y:y+8});return f});
 await R([[300,'L olha queixo',()=>F.forEach((p,i)=>em(i*20,()=>p.surge(160)))],...[0,1,2].map(k=>[290,k%2?'DA cimaD':'D olha',{a2:[110,150,84][k],a2x:14},()=>[0,1,2].forEach(j=>{const i=k*3+j;em(j*50,()=>F[i].vai({x:A[i][0],y:A[i][1]},230,'ease-in-out',4))})]),[260,'b0 recua'],[300,'susto',()=>F.forEach(p=>p.onda(u=>({s:1+.12*sin(u/2)}),300))],[460,'D firme abreO encara',{a2:150,a2x:6}],[320,'feliz',{a2:130}],[160,'b0 abreO']])},
// The beach falls and shows how it was done
async h038(){
 const c=pc('#8fd3ff r-70,-104,140,104,3|#ffe2a8 M-70 -26C-30 -34 20 -18 70 -28V0H-70Z|z M-70 -46H70V-26C20 -18 -30 -34 -70 -26Z|b@.7 M-60 -40q8 -4 16 0M-10 -37q8 -4 16 0M30 -41q8 -4 16 0|t M44 -20C46 -50 50 -60 56 -70l3 1C54 -56 52 -40 51 -20Z|g M57 -70C46 -80 34 -74 32 -66 42 -70 50 -68 57 -70ZM57 -70C66 -82 78 -76 78 -66 70 -70 62 -68 57 -70Z',{x:10,atras:true}),vara=pc('-m2.5 M0 0L16 -56',{}).mao(2,{y:-2,fixo:true}),sol=pc('a o0,0,12|l M0 -18l3 5h-6ZM0 18l3 -5h-6ZM-18 0l5 -3v6ZM18 0l-5 -3v6ZM-13 -13l6 2 -4 4ZM13 -13l-6 2 4 4Z',{}).mao(2,{x:16,y:-60,fixo:true}),oc=roupa('rosto','p r-23,-49,18,11,4|p r5,-49,18,11,4|-p2 M-5 -46H5');
 await R([[360,'L D encara feliz',{a2y:-20},()=>sol.onda(()=>({}),10)],[300,{a2:100,lean:3}],[300,{a2:86,lean:-3}],[240,{},()=>c.treme(1.500,220)],[360,'susto firme abreO',()=>c.vai({sy:.04},340,'ease-in').fim.then(()=>po(10,-2,12))],[300,'olhaE'],[300,'olha'],[380,'encara triste',{a2:70}],[420,'cara firme',{a2:118,a2y:-26},()=>sobrancelha(600)],[200,'feliz']])},
// Shares a frame that shares itself
async h039(){
 const Q=['v','a','s','z','l'],w=34,q=pc('',{x:86,y:-42}),F=Q.map((c,i)=>q.mais(`-${c}/4 r${-w},${-w*.75},${w*2},${w*1.5},4`,{s:i?0:1}));
 const ab=pc('p r-14,-9,28,18,4|d o0,0,6|k o0,0,4',{x:86,y:-42,s:0});
 await R([[220,'olha D',()=>q.surge()],...[1,2,3,4].map(i=>[150,{a2:i%2?70:98},()=>F[i].vai({s:.72**i},150,'ease-out')]),[520,'susto b0',()=>F.forEach((p,i)=>p.onda(u=>({s:1+.1*sin(u*2-i*.15),r:6*sin(u-i*.1)}),520))],[200,'espia',()=>ab.vai({s:1},160)],[180,'leva empurra',{a2x:34,a1x:80},()=>F.slice().reverse().forEach((p,i)=>em(i*45,()=>p.vai({s:0},110)))],[300,'encara firme'],[240,{lk:-12},()=>sobrancelha(600)],[300,'b0 cara cansa',()=>ab.vai({s:0},160)]])},
// The shy comment opens up with a flower
async h040(){
 const b2=pc('b M-18 -34H18C23 -34 26 -31 26 -26V-12C26 -7 23 -4 18 -4H-6L-14 6V-4H-18C-23 -4 -26 -7 -26 -12V-26C-26 -31 -23 -34 -18 -34Z',{x:92,y:0,sy:.3,o:0}),ol=b2.mais('k o-8,-22,2|k o8,-22,2'),bo=b2.mais('-k2 M-3 -13h6'),so=b2.mais('-k2 M-9 -15Q0 -5 9 -15|s@.8 o-15,-16,3.500|s@.8 o15,-16,3.500',{o:0}),f=pc('-g2 M0 0C2 -8 -1 -14 0 -20|g M0 -6C6 -12 10 -8 8 -5 5 -3 2 -4 0 -6Z|s o-5,-22,4.500|s o5,-22,4.500|s o0,-27,4.500|s o0,-17,4.500|a o0,-22,3.500',{o:0});
 await R([[260,'L olha baixoD',()=>b2.vai({o:1,sy:.35},200)],[240,'L recua',()=>b2.vai({sy:.12},160)],[240,'queixo encara firme'],[220,'E',{hd:-3},()=>f.poe({o:1}).mao(1,{y:-2,fixo:true})],[320,'olha leva agacha',()=>{f.larga();f.vai({x:56,y:-14},300,'ease-in-out',4)}],[300,'firme',{a2x:20},()=>b2.vai({sy:.7},260)],[260,'b0',()=>{f.vai({x:76,y:-6},240);b2.vai({sy:1.1},200).fim.then(()=>b2.vai({sy:1},120));bo.vai({o:0},100);so.vai({o:1},180)}],[460,'feliz peito',()=>{b2.onda(u=>({r:4*sin(u)}),460,2);voa('#ff6f9c M0 5C-8 -1 -6 -7 -2.500 -7 -1 -7 0 -6 0 -4.500 0 -6 1 -7 2.500 -7 6 -7 8 -1 0 5Z',4,92,-40,{dx:26,dy:34,abre:180,ms:800,r:20})}],[220,'b0']])}
});
}
