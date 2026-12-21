'use strict';
// Messages and mail: 041 to 050.
{
const {R,pc,tx,letra,roupa,em,eu,anda,vira,voa,brilho,po,gotas,sobrancelha,sin,cos,CORACAO}=bunny.palco.roteiro;
const carta='y r-19,-13,38,26,2|-#c9b98f/1.6 M-18 -12L0 3 18 -12|-#c9b98f/1.2 M-18 12L-6 0M18 12L6 0',folha='y r-20,-27,40,54,3|-c1.6 M-13 -17h26M-13 -10h26M-13 -3h18',patinho='a o0,-6,6|a o4,-14,4.500|l M8 -15l5 1.500 -5 1.500Z|k o5,-15,1|#e0a526 M-5 -7l-5 -3 2 6Z';
bunny.guarda({
// The three dots are ducklings, and they follow him
async h041(){
 const b2=pc('b M-30 -15H30C35 -15 38 -12 38 -7V7C38 12 35 15 30 15H-20L-30 23V15C-35 15 -38 12 -38 7V-7C-38 -12 -35 -15 -30 -15Z',{x:88,y:-38}),dt=[-14,0,14].map(x=>pc('c o0,0,5',{x:88+x,y:-38}));
 dt.forEach((p,i)=>p.onda(u=>({y:-5*Math.max(0,sin(u*2-i*.16))}),760));
 await R([[300,'L olha'],[420,'queixo olha',{hd:8}],[260,'susto firme b0',()=>{b2.some(200);dt.forEach((p,i)=>{p.n.replaceChildren();const q=p.mais(patinho,{});p.q=q;p.vai({x:72+i*22,y:0,s:1.25},260,'ease-in',6);q.onda(u=>({r:6*sin(u*2)}),900,4)})}],[300,'olha baixo']]);
 const segue=ms=>dt.forEach((p,i)=>em(i*60,()=>{p.vai({x:p.x-26},ms);p.q.poe({sx:-1})}));
 for(let i=0;i<2;i++){segue(330);await R([[170,'olhaE',{f1x:-40,f1y:16,lean:-4,x:-16,a1:-40,a2:40}],[170,{f1y:0,f2x:-30,x:-30,lean:3}]]);await eu({x:-(i+1)*24},2)}
 await R([[260,'pe olha baixo b0'],[300,'encara susto'],[440,'feliz firme EB DB',()=>dt.forEach((p,i)=>p.onda(u=>({y:-7*Math.abs(sin(u+i*.15))}),440,2))]])},
// A paperclip bigger than him, and the sheet comes along
async h042(){
 const c=pc('-d6 M-9 30V-18C-9 -30 11 -30 11 -18V22C11 32 -3 32 -3 22V-10',{x:68,y:-34}),f=pc(folha,{x:100,y:-28});
 await R([[260,'L olha'],[260,'leva'],[280,'puxa',{},()=>c.treme(3,280)],[300,'empurra agacha',{w1:.8,w2:.8},()=>c.treme(4,300)],[260,'D estica abreO firme',()=>{c.vai({x:54,y:-74,r:-20},250,'ease-out',6)}],[260,'cima recua',()=>c.vai({x:20,y:-92,r:-160},250,'ease-in')],[240,'susto b0',{er:34,hd:9},()=>{c.vai({x:18,y:-84,r:-172,s:.85},120);f.vai({x:42,y:-64,r:24},260,'ease-out',10)}],[200,{er:44,hd:13},()=>f.onda(u=>({r:14*sin(u)*(1-u)}),700)],[260,{er:26,hd:8}],[460,'encara desconfia',{er:36,hd:9}],[260,'cansa',{er:30}]])},
// Pneumatic post: the capsule comes back with a biscuit
async h043(){
 const tubo='M96 -16V-74C96 -100 62 -100 62 -78V-70',vd=pc(`-w15@.25 ${tubo}|-b1.5@.7 M89 -16V-74M103 -16V-76C104 -110 54 -108 55 -72V-70|n r86,-18,20,18,3|n r53,-74,18,8,2`),cp=pc('v r-5,-9,10,18,5|b@.6 r-3,-6,2.500,11,1',{x:52,y:-30}),bt=cp.mais('y r-3,-5,6,10,1');
 cp.mao(2,{x:0,y:-6,fixo:true});
 const vai=async(ida,ms)=>{const n=12;for(let i=1;i<=n;i++){const u=ida?i/n:1-i/n,q=u<.5?[96,-16-58*u*2]:u<.85?[79+17*cos((u-.5)/.35*.5),-74-22*sin((u-.5)/.35*.5)]:[62,-74+(u-.85)/.15*12];cp.vai({x:q[0],y:q[1],r:0},ms/n,'linear');await bunny.palco.roteiro.wait(ms/n)}};
 await R([[240,'L olha'],[260,'D olha'],[230,'baixoD',{a2:74,a2x:24},()=>em(120,()=>{cp.larga();cp.vai({x:96,y:-16,s:.8},150)})]]);
 em(0,()=>vai(true,360));await R([[180,'firme b0 cimaD'],[180,'olha cima']]);cp.poe({o:0});
 await R([[440,'encara cima',{}, ()=>em(260,()=>{bt.n.remove();cp.mais('#d99b4e o0,0,5.500|t o-2,-1.500,1|t o2,1,1|t o-.5,2.800,.9|t o2,-2.500,.8')})]]);
 cp.poe({x:62,y:-62,o:1,s:1});
 await R([[200,'DC susto olha',()=>cp.vai({y:-50},190,'ease-in')],[240,'peito encara firme',()=>cp.vai({x:0,y:-22,s:1.2},230,'ease-in-out',8)],[200,'feliz'],[160,'ohh feliz',{},()=>cp.vai({y:-31,s:.9},140)],[140,'mudo',{},()=>{cp.some(60);voa('#d99b4e o0,0,1.500',5,0,-30,{dx:12,dy:10,ms:380})}],[150,'ohh'],[150,'mudo'],[200,'b0']])},
// Out of office: the holiday card has two palm trees and a hammock
async h044(){
 const pal='t M-2 0C0 -20 -3 -40 4 -58L8 -57C3 -40 5 -20 4 0Z|g M6 -58C-6 -68 -18 -62 -20 -52 -10 -58 -2 -58 6 -58ZM6 -58C18 -70 30 -62 30 -52 22 -58 14 -58 6 -58ZM6 -58C0 -74 8 -80 14 -80 12 -72 8 -66 6 -58Z',cd=pc('z r-30,-21,30,42,2|w r0,-21,30,42,2|a o15,-6,6|-b1 M0 -21V21',{x:84,y:-24}),ch=pc('#ffe2a8 M-58 0C-40 -8 40 -8 58 0Z',{y:2,s:0}),p1=pc(pal,{x:-50,s:0}),p2=pc(pal,{x:46,s:0,sx:1}),re=pc('-y5 M-44 -42Q0 -6 48 -42|-r5 M-44 -38Q0 -2 48 -38',{o:0});
 await R([[240,'L olha'],[260,'leva',()=>cd.vai({sx:.5},240)],[240,'abre firme',()=>{cd.some(120);ch.vai({s:1},220,'ease-out');p1.vai({s:1},260,'ease-out');p2.vai({s:1},300,'ease-out')}],[260,'abreO encara'],[280,'E D',{},()=>re.risca(260)],[170,'agacha b0']]);
 eu({y:-24,r:-76,x:34},380,'ease-in-out',22);await R([[190,'salta cima'],[190,'pe neutro',{f1y:10,f2y:10}]]);
 const oc=roupa('rosto','p r-23,-50,18,12,4|p r5,-50,18,12,4|-p2 M-5 -47H5',{y:-20,o:0});
 await R([[260,'feliz testa',()=>oc.vai({y:0,o:1},220)],[700,{f2x:26,f2r:-14},()=>{re.onda(u=>({r:2*sin(u)}),700);eu({r:-70},350);em(350,()=>eu({r:-78},345))}]]);
 eu({y:0,r:0,x:0},320,'ease-in-out',12);await R([[320,'neutro',()=>oc.some(120)]])},
// Unsend: the letter comes back on its own path, gets a flower and leaves again
async h045(){
 const c=pc(carta,{x:46,y:-30,s:.8}).mao(2,{x:4,y:-4,fixo:true}),as=c.mais('b M-18 -6C-30 -20 -36 -10 -34 -2 -28 2 -22 2 -18 0ZM18 -6C30 -20 36 -10 34 -2 28 2 22 2 18 0Z'),tr=pc('-v2.2@.8 M50 -30C70 -20 84 -60 100 -62S124 -88 134 -100',{o:0}),fl=pc('s o-4,0,3.500|s o4,0,3.500|s o0,-4,3.500|s o0,4,3.500|a o0,0,3',{x:0,y:0,o:0});
 const P0=[[50,-30],[76,-42],[100,-62],[134,-100]],voo=(v,ms)=>{const q=v?P0.slice(1):P0.slice(0,-1).reverse();q.forEach(([x,y],i)=>em(i*ms/3,()=>c.vai({x,y,r:v?-14:14},ms/3,'linear')))};
 await R([[240,'olha D'],[160,'puxa'],[200,'empurra leva',{a2:120},()=>{c.larga();voo(true,480)}],[300,'L firme DA feliz'],[300,'firme susto testa cima abreO',()=>tr.risca(260)],[240,'DC espia'],[460,'puxa EB',{a2:78},()=>{voo(false,450);tr.vai({o:0},440)}],[200,'firme leva',()=>c.vai({x:40,y:-28,r:0},160)],[260,'b0 olha E',()=>fl.poe({x:-40,y:-34,o:1})],[240,'leva baixoD',()=>fl.vai({x:32,y:-30,s:1.2},230,'ease-in-out',8).fim.then(()=>{fl.n.remove();c.mais('s o-4,0,3.500|s o4,0,3.500|s o0,-4,3.500|s o0,4,3.500|a o0,0,3',{x:-11,y:-6})})],[200,'L feliz'],[420,'abreO DA firme',()=>voo(true,420)],[160,'feliz']])},
// Dictation: the wave folds into letters and ends in a hopping full stop
async h046(){
 const w=pc('-v4 M0 0Q5 -16 10 0T20 0 30 0 40 0 50 0 60 0',{x:46,y:-34,o:0}),L=['o','l','á'].map((s,i)=>{const p=tx(s,66+i*17,-30,26,'v',{s:0});return p}),pt=pc('a o0,0,4',{x:120,y:-34,o:0}),mi=pc('n r-2,0,4,16,1|d o0,-4,6|-n1 M-5 -6h10M-5 -2h10',{}).mao(1,{x:2,y:-6,fixo:true});
 await R([[260,'L olha EC',{a1:132,a1x:30,a1y:-2}],[240,'olha ohh'],[380,{lean:5,m:1},()=>w.risca(360)],[220,'mudo firme',()=>w.onda(u=>({sy:1+.4*sin(u*2)}),300)],[260,'D',()=>{w.vai({sx:.4,sy:1.6,o:0,x:66},220);L.forEach((p,i)=>em(90+i*60,()=>p.vai({s:1},170,'ease-out')))}],[200,{a2:70},()=>pt.vai({o:1,x:118,y:-33},120)],[240,'encara'],[220,'olha susto',()=>pt.vai({x:101,y:-52},200,'ease-out',10)],[200,'cimaD',()=>pt.vai({x:84,y:-56},190,'linear',12)],[200,'cima',()=>pt.vai({x:67,y:-54},190,'linear',12)],[240,'encara cima abreO',()=>pt.vai({x:0,y:-69},230,'ease-in',18)],[360,'feliz b0',{hy:2}]])},
// Invisible ink shows up in the warm light of the logo
async h047(){
 const f=pc('y r-20,-27,40,54,3',{}).mao(2,{x:4,y:-20,fixo:true}),cr=f.mais(CORACAO.replace('#ff6f9c','#d98a3a'),{s:2.6,y:2,o:0}),lz=pc('a@.16 o0,0,30|a@.2 o0,0,20|i@.35 o0,0,11',{x:56,y:-96,s:0,atras:true});
 await R([[300,'L D encara',{hd:6}],[260,'desconfia olha'],[280,'DC abreO cimaD',{a2x:12},()=>lz.vai({s:1},260,'ease-out')],[240,{a2:150},()=>lz.onda(u=>({s:1+.12*sin(u*2)}),900)],[240,{a2:136},()=>cr.vai({o:.5},240)],[260,{a2:150},()=>cr.vai({o:1},260)],[280,'susto D',{hd:5},()=>lz.vai({s:0},260)],[260,'peito encara',{a2:-46,a2x:-30}],[260,'feliz',{lean:4}],[260,{lean:-4}],[180,'firme']])},
// Three trays; in the smallest, the post bird sleeps
async h048(){
 const m=pc('t r-25,-92,50,92,4|#4a2c18 r-21,-88,42,32,2|#4a2c18 r-21,-53,42,27,2|#4a2c18 r-21,-23,42,19,2',{x:88}),gv=[[-88,32],[-53,27],[-23,19]].map(([y,h])=>m.mais(`m r-21,${y},42,${h},2|a r-5,${y+h/2-2},10,4,2`)),cs=m.mais(carta,{y:-71,s:.75,o:0}),tei=m.mais('-d1 M-21 -53l10 10M-21 -45l14 14M-13 -53C-15 -47 -17 -45 -21 -45',{o:0}),ps=m.mais('z M-11 -4C-12 -14 4 -17 9 -11L14 -9 9 -7C8 -2 -8 0 -11 -4Z|-p1.2 M4 -11q2 1.500 4 0|#2f5fc4 M-8 -8C-4 -13 2 -10 3 -6 -2 -5 -6 -5 -8 -8Z|b r-12,-7,7,5,1',{y:-5,o:0,s:1.1}),zz=tx('z',110,-30,11,'b',{o:0});
 const abre=i=>{gv[i].vai({sx:.06,x:-20},200,'ease-in')},fecha=i=>gv[i].vai({sx:1,x:0},200);
 await R([[240,'L olha'],[240,'DA cimaD',()=>{cs.poe({o:1});abre(0)}],[240,'espia'],[220,'firme D olha',()=>{fecha(0);tei.poe({o:1});abre(1)}],[300,'desconfia'],[260,'DB agacha baixoD abreO',()=>{fecha(1);ps.poe({o:1});abre(2)}],[340,'susto',{sq:.5},()=>{ps.onda(u=>({sy:1+.08*sin(u)}),900,2);zz.vai({o:1},100).vai({x:118,y:-50,o:0},800)}],[260,'encara',{a2:-124,a2x:-30,a2y:-12,mb:1}],[420,{a2:-128,w1:1,w2:1}],[300,'DB olha abreO agacha',()=>gv[2].vai({sx:1,x:0},380)],[300,'recua b0 encara firme',{f1x:-30}],[160,'pe feliz']])},
// The chain of replies becomes a fan
async h049(){
 const n=7,c=['v','y','#98bcff','y','s','y','v'],g=pc('',{x:58,y:-70}),T=[...Array(n)].map((_,i)=>g.mais(`${c[i]} r0,-5,32,9,1.500|-p1@.35 M5 -.5h${[20,14,22,10,18,21,12][i]}`,{y:0,x:i%2?4:0}));
 await R([[260,'L olha DC'],[460,'D olha',()=>T.forEach((p,i)=>em(i*40,()=>p.vai({y:i*10},180,'ease-out')))],[300,'susto baixoD firme'],[320,'puxa leva',()=>T.forEach((p,i)=>p.vai({y:30,x:0},300))],[260,'firme D abreO',()=>{g.vai({x:46,y:-52},240);T.forEach((p,i)=>p.vai({y:30,r:-90+(i-3)*21,x:0},250,'ease-out'))}]]);
 const gx=g.x-40,gy=g.y+18;void gx;void gy;
 await R([[200,{a2:72},()=>g.onda(u=>({r:14*sin(u*3)}),1100)],[200,{a2:104}],[200,'feliz',{a2:72,el:-20,er:-6}],[200,{a2:104,el:-12,er:4}],[200,{a2:78,el:-20,er:-6}],[200,'b0 abreO',{el:0,er:0}]])},
// Looks inside a stamp and comes back with snow on his nose
async h050(){
 const den='b M-24 -30'+'q2 2.500 4 0h2'.repeat(8)+'V30'+'h-2q-2 -2.500 -4 0'.repeat(8)+'Z',s=pc(`${den}|#9ccaf5 r-20,-26,40,52,1|b M-20 26V6L-8 -10 2 4 9 -5 20 10V26Z|#c8dcf2 M-8 -10L-2 -2 -8 2 -12 -4Z|g M8 22l5 -12 5 12Z|a o12,-18,3.500`,{x:88,y:-34,s:1.15}),nv=roupa('rosto','b e0,-33,5,3.500|b o-4,-32,2|b o4,-32.500,2',{o:0}),fl=[];
 for(let i=0;i<7;i++)fl.push(s.mais('b o0,0,1.200',{x:-16+i*5.2,y:-22+(i*11)%16}));fl.forEach((p,i)=>p.onda(u=>({y:26*u,x:2*sin(u+i/3)}),900,3));
 await R([[300,'L olha'],[300,'D espia'],[340,{x:46,lean:17,hd:10,a2:104},()=>s.treme(2,200)],[420,{a1:-60,f1y:14,f1r:20}],[130,{hd:4}],[130,{hd:12}],[260,'firme pe b0 encara',()=>{nv.poe({o:1});voa('b o0,0,1.500',6,56,-44,{dx:22,dy:16,h:6,ms:420})}],[420,'ohh',{lk:0,ly:14}],[130,{lean:3,m:0}],[130,{lean:-3}],[130,{lean:3}],[240,'firme feliz cima'],[140,'agacha',{hy:8},()=>{nv.vai({y:8,o:0},140);voa('b o0,0,1.500',7,0,-32,{dx:22,dy:12,h:8,ms:420})}],[200,'firme abreO cara']])}
});
}
