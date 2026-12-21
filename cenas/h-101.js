'use strict';
// Ears and manners: 101 to 110.
{
const {R,pc,tx,letra,roupa,em,eu,orelha,vira,voa,brilho,po,gotas,sobrancelha,sin,cos,ESTRELA}=bunny.palco.roteiro;
bunny.guarda({
// The ears are an aerial: the stars come into focus when the tips cross
async h101(){
 const q=pc('p r-29,-52,58,44,5|#0b1226 r-25,-48,50,36,3|n r-14,-8,28,4,1|-n2 M-12 -4l-5 4M12 -4l5 4|a o22,-9,1.500',{x:88}),ru=[...Array(28)].map((_,i)=>q.mais(`${'bcnd'[i%4]} r0,0,6,2.500`,{x:-24+(i*13)%43,y:-46+(i*7)%31,o:.8})),es=[[-14,-38,1],[2,-30,1.400],[14,-40,.9],[-6,-20,.8],[16,-22,1.100]].map(([x,y,s])=>q.mais(ESTRELA,{x,y,s:.15*s,o:.25})),se=[[-14,-38],[2,-30],[14,-40],[-6,-20],[16,-22]];void se;
 const chia=(o,ms)=>ru.forEach((p,i)=>{p.vai({o},ms);p.onda(u=>({x:4*sin(u*3+i/7)}),ms+200)}),foco=(s,o)=>es.forEach((p,i)=>p.vai({s:[1,1.400,.9,.8,1.100][i]*s,o},240));chia(.8,600);
 await R([[260,'L olha'],[300,'olha EA DA',{el:-26,er:30},()=>chia(.9,300)],[280,{el:-6,er:44},()=>{chia(.6,280);foco(.4,.5)}],[260,'desconfia',{el:-34,er:10},()=>{chia(.95,260);foco(.2,.2)}],[320,'abreO',{el:10,er:-4},()=>{chia(.4,300);foco(.6,.7)}],[300,{el:27,er:-27},()=>{chia(0,280);foco(1,1)}],[460,'susto firme b0',{el:27,er:-27},()=>es.forEach((p,i)=>p.onda(u=>({s:1+.25*sin(u+i/5)}),460,2))],[360,'encara feliz',{el:27,er:-27}],[260,'abreO',{el:0,er:0},()=>chia(.8,260)]])},
// Three breaths, gives up, and only then sneezes
async h102(){
 const sopra=(y,h)=>[[210,'cima',{m:.5,sq:-.06-y*.04,y:y*5,el:-4-y*4,er:4+y*4,lean:-y*2.500,w1:h,w2:h}],[130,{sq:.02}]];
 await R([[200,'encara'],...sopra(1,.2),...sopra(2,.4),...sopra(3,.7),[420,'firme abreO mudo encara',{el:-4,er:4}],[260,'olha'],[260,'olhaE'],[180,'encara feliz']]);
 await R([[90,'abreO cima',{m:1,lean:-8,w1:.9,w2:.9}],[110,'agacha',{lean:14,hd:10,hy:18,m:1.500,w1:1,w2:1,a1:60,a2:-60},()=>{orelha(1,{sy:.32,sx:1.250,r:-60},100);orelha(2,{sy:.32,sx:1.250,r:60},100);voa('d o0,0,1.800',12,18,-30,{dx:46,dy:16,abre:60,ms:520});po(0,-2,6)}],[260,'firme b0 mudo',{w1:.3,w2:.3}],[340,'encara abreO'],[420,'cima olha',{},()=>orelha(1,{sy:1,sx:1,r:0},700,'cubic-bezier(.5,0,.3,1.4)')],[420,'cima olhaE',{},()=>orelha(2,{sy:1,sx:1,r:0},700,'cubic-bezier(.5,0,.3,1.4)')],[300,'encara cansa'],[160,'firme abreO']])},
// Measures himself; the ear grows whenever the tape comes near
async h103(){
 const fi=pc('a r-2.500,-34,5,36,1|-p.8 M-2.500 -4h3M-2.500 -10h2M-2.500 -16h3M-2.500 -22h2M-2.500 -28h3|n o0,3,3',{s:1.100}).mao(2,{x:2,y:-6,fixo:true}),ba=roupa('corpo','a r-17,-17,34,5,1|-p.8 M-14 -17v3M-9 -17v2M-4 -17v3M1 -17v2M6 -17v3M11 -17v2',{o:0});
 await R([[260,'L olha D'],[260,'peito baixo firme',{},()=>{fi.n.style.visibility='hidden';ba.vai({o:1},100)}],[260,'feliz'],[220,'abreO DA cima',{},()=>{ba.vai({o:0},80);fi.n.style.visibility=''}],[200,{},()=>orelha(2,{sy:1.300},170)],[280,'b0 cimaD susto'],[220,'DA cima abreO',{}],[180,{},()=>orelha(2,{sy:1.620},170)],[280,'recua b0 susto cimaD'],[200,'desconfia firme encara'],[150,'DA olha',{},()=>orelha(2,{sy:1.950},140)],[400,'DB encara susto',{y:0}],[260,'cansa',{},()=>{fi.larga().vai({y:0,r:80},240,'ease-in')}],[300,'abreO firme b0',{},()=>orelha(2,{sy:1},300,'cubic-bezier(.4,0,.3,1.5)')]])},
// He yawns, the sun yawns back
async h104(){
 const so=pc('',{x:90,y:-66}),ra=so.mais('a M0 -27l5 9h-10ZM0 27l5 -9h-10ZM27 0l-9 5v-10ZM-27 0l9 5v-10ZM19 -19l-3 10 -7 -7ZM-19 -19l10 3 -7 7ZM19 19l-10 -3 7 -7ZM-19 19l3 -10 7 7Z'),ro=so.mais('i o0,0,17|a@.4 o0,0,17|l@.5 o-10,4,3|l@.5 o10,4,3'),ol=so.mais('t e-6,-3,2,3|t e6,-3,2,3'),of=so.mais('-t1.800 M-9 -3q3 3 6 0M3 -3q3 3 6 0',{o:0}),bo=so.mais('q e0,6,5,6|s e0,9,3,2',{sy:.18});void ro;
 ra.onda(u=>({r:45*u}),4200);
 await R([[240,'olha'],[300,'encara cima',{m:.6,a1:-120,a2:120,w1:.3,w2:.3,sq:-.08}],[520,{m:1.500,w1:1,w2:1,a1:-160,a2:160,a1y:-30,a2y:-30,lean:-5,el:-22,er:22}],[240,'firme mudo b0 abreO',{el:0,er:0}],[260,'olha'],[520,'olha',{},()=>{bo.vai({sy:1.250},260).fim.then(()=>em(200,()=>bo.vai({sy:.18},200)));ol.vai({o:0},120);of.vai({o:1},120);so.onda(u=>({s:1+.12*sin(u/2)}),520)}],[240,'susto',{},()=>em(80,()=>{ol.vai({o:1},120);of.vai({o:0},120)})],[460,'boca encara firme',{w1:.2,w2:.2}],[360,'olhaE',{el:-20,er:20}],[220,'b0 feliz encara']])},
// A crumpled ear, a little bellows, and it pops back
async h105(){
 const fo=pc('m r-13,-5,26,5,2|y M-11 -5l2 -3 -2 -3 2 -3 -2 -3H11l-2 3 2 3 -2 3 2 3Z',{x:54}),tp=pc('m r-13,-22,26,5,2|a o0,-24,3',{x:54}),ca=pc('-n3 M42 -4C30 0 36 -60 24 -66',{}),b=i=>[[130,'DB baixoD',{a2:46-8,a2y:12,sq:.25},()=>{fo.vai({sy:.45},110);tp.vai({y:9},110);orelha(2,{sy:[.5,.62,.75][i],r:[40,26,12][i],sx:1.150},120)}],[150,{a2:70,a2y:0,sq:0},()=>{fo.vai({sy:1},130);tp.vai({y:0},130)}]];
 await R([[240,'encara'],[160,'susto',{hd:6},()=>orelha(2,{sy:.36,sx:1.300,r:58},150)],[320,'cimaD firme abreO'],[240,'DA'],[260,'b0 olha desconfia',()=>ca.risca(220)],...b(0),...b(1),...b(2),[120,'DB agacha',{},()=>{fo.vai({sy:.3},100);tp.vai({y:13},100)}],[260,'firme susto salta',{y:60,f1y:60,f2y:60},()=>{orelha(2,{sy:1,sx:1,r:0},260,'cubic-bezier(.3,0,.2,2.6)');ca.vai({o:0},120);brilho(22,-92,5)}],[150,'chao b0'],[420,'feliz firme DA'],[160,'abreO b0']])},
// Glasses, nose and moustache; the moustache walks away
async h106(){
 const oc=roupa('rosto','-k2.500 o-13.750,-44,9|-k2.500 o13.750,-44,9|-k2.500 M-5 -45q5 -4 10 0M-23 -45l-6 -3M23 -45l6 -3|#f2b59a e0,-36,5,6.500',{y:-60,o:0}),bi=roupa('rosto','#2b1c12 M0 -2C-5 -7 -13 -5 -17 2 -11 1 -5 5 0 1 5 5 11 1 17 2 13 -5 5 -7 0 -2Z',{y:-90,o:0});
 await R([[220,'cima DA EA'],[260,'olhos encara',{},()=>{oc.vai({y:0,o:1},230,'ease-in');bi.vai({y:-27,o:1},230,'ease-in')}],[360,'b0 firme',{},()=>sobrancelha(500)],[280,'desconfia olha'],[220,'abreO encara'],[620,'baixo olha',{mb:1},()=>{bi.onda(u=>({sx:1-.35*Math.abs(sin(u*2)),sy:1+.5*Math.abs(sin(u*2))}),620);bi.vai({x:16,y:-24,r:14},620)}],[560,'baixoD',{mb:1},()=>{bi.onda(u=>({sx:1-.35*Math.abs(sin(u*2)),sy:1+.5*Math.abs(sin(u*2))}),560);bi.vai({x:24,y:-52,r:-80},560)}],[260,'susto cimaD',{},()=>bi.vai({x:14,y:-64,r:-6},240)],[200,'DA encara'],[280,'leva encara',{a2:-124,a2x:-30,a2y:-20},()=>bi.vai({x:0,y:-27,r:0},260)],[360,'b0 feliz',{},()=>bi.treme(8,300)]])},
// Asleep: one ear holds him up, the other is the blanket
async h107(){
 const z=[0,1,2].map(i=>tx('z',-6+i*8,-88-i*8,9+i*3,'w',{o:0}));
 await R([[300,'encara cansa'],[360,'baixo',{hy:20,w1:1,w2:1}],[120,'cima abreO susto'],[260,'cara cansa firme'],[420,'baixo',{hy:22,w1:1,w2:1,hd:8,lean:6}]]);
 orelha(2,{r:92,sy:1.550},360,'ease-in-out');
 await R([[360,{lean:17,hd:16,hy:16,w1:1,w2:1,sq:.1,x:10}],[120,{lean:15,sq:.16}]]);orelha(1,{r:74,sy:1.250,sx:1.200},380,'ease-in-out');z.forEach((p,i)=>em(200+i*200,()=>{p.poe({o:1});p.vai({y:p.y-18,x:p.x+6,o:0},760,'ease-out')}));
 await R([[460,{sq:.06}],[420,{sq:.16}],[420,{sq:.06}]]);orelha(1,{r:0,sy:1,sx:1},180);orelha(2,{r:0,sy:1},200);
 await R([[200,'firme susto abreO mudo'],[260,'olha'],[240,'encara b0 feliz']])},
// The ears are stuck together
async h108(){
 const J={el:17,er:-17},ve=pc('k@.75 M-3 -2h6v4h-6Z',{x:0,y:-88,s:1,o:0});
 await R([[220,'encara',J],[260,'cima',J],[220,'EA DA',{...J,a1x:4,a2x:-4,a1:-176,a2:176,a1y:-56,a2y:-56}],[260,{el:12,er:-12,w1:.6,w2:.6,lean:-4}],[160,{...J,lean:0}],[260,{el:10,er:-10,w1:.8,w2:.8,lean:4,sq:.25}],[160,{...J,lean:0}],[220,{el:8,er:-8,w1:1,w2:1,sq:.45}]]);ve.poe({o:1});voa('k r-1,-1,2,2',8,0,-88,{dx:22,dy:14,ms:420});ve.some(60);
 await R([[130,'susto abre',{el:-52,er:52,a1y:-30,a2y:-30}]]);eu({x:-34},300,'ease-out');await R([[150,'abreO',{el:-30,er:34,f1x:-30,f1y:26,f2x:0,lean:-6}],[150,{el:14,er:-10,f1x:0,f1y:0,f2x:0,f2y:26,lean:-3}],[180,'pe firme b0',{el:-8,er:8}],[300,'olhaE cima',{el:0,er:0,m:.35}],[260,'olha cima',{m:.5},()=>{const n=tx('♪',14,-40,12,'v');n.vai({x:30,y:-66,o:0},600,'ease-out')}],[240,'encara mudo'],[200,'feliz']]);eu({x:0},240);await R([[240,'abreO']])},
// The wind combs his fringe the other way, every time
async h109(){
 const fr=roupa('cabeca','#e9eef6 M-18 -61C-18 -72 -4 -78 8 -73 18 -69 22 -60 17 -54 16 -62 8 -63 2 -60 -4 -57 -12 -57 -18 -61Z|-#c4d0e2/1.200 M-12 -63C-6 -70 4 -72 12 -66M-8 -60C-2 -65 4 -66 10 -63',{o:0}),pe=pc('r r-10,-3,20,3,1|r M-9 0h1.500v6h-1.500ZM-5.500 0h1.500v6h-1.500ZM-2 0h1.500v6h-1.500ZM1.500 0h1.500v6h-1.500ZM5 0h1.500v6h-1.500ZM8 0h1.500v6h-1.500Z',{}).mao(2,{y:-5,fixo:true});
 const v=s=>()=>{for(let i=0;i<4;i++){const l=pc('-w1.800@.8 M0 0q10 -5 20 0t20 0',{x:s>0?-80:80,y:-84+i*11,sx:s,s:.7});l.vai({x:s>0?60:-60,o:0},330+i*30,'ease-in').fim.then(()=>l.n.remove())}em(110,()=>fr.vai({sx:s,y:-1},140).fim.then(()=>fr.vai({y:0},90)))};
 fr.vai({o:1},140);
 await R([[240,'L cima'],[220,'DA'],[180,{a2x:0},()=>fr.treme(5,180)],[180,'feliz b0 encara'],[240,'abreO susto',{lean:-6,el:-24,er:-14},v(-1)],[220,'firme desconfia cima',{el:0,er:0}],[200,'DA',{a2x:4},()=>em(90,()=>fr.vai({sx:1},140))],[200,'b0 encara feliz'],[240,'abreO susto',{lean:-6,el:-26,er:-16},v(-1)],[200,'firme encara desconfia',{el:0,er:0}],[200,'DA cima',{},()=>em(90,()=>fr.vai({sx:1},120))],[180,'b0 encara abreO'],[300,{lk:-12}],[240,'susto',{lean:6,el:16,er:26},()=>{v(1)();em(130,()=>fr.vai({sx:.7,sy:1.500,r:-4},140))}],[360,'firme encara cansa',{el:0,er:0}]])},
// Looks for a handkerchief and finds a ladder
async h110(){
 const bo=roupa('corpo','-c1.500 M2 -16h13v7C15 -5 2 -5 2 -9Z',{}),le=roupa('maos','v M-20 -25Q0 -17 20 -25L14 -20 3 -9 -14 -19Z|b o-3,-18,1.200|b o4,-18,1.200|b o9,-21,1.200|b o-9,-21,1.200',{o:0}),E=[0,1,2].map(i=>{const p=pc(`-${['a','#ffd98a','#ffe9bd'][i]}3 M-7 0V-34M7 0V-34M-7 -6H7M-7 -15H7M-7 -24H7`,{x:8,y:-8,s:.3,o:0});return p});void bo;
 await R([[240,'baixo'],[260,{a2:-30,a2x:-18,a2y:8}],[180,{a2:-14,a2x:-10}],[180,{a2:-30,a2x:-18}],[260,'DC susto olha',{},()=>{E[0].poe({o:1});E[0].vai({x:52,y:0,s:1},250,'ease-out')}],[180,'D',{},()=>{E[1].poe({x:52,y:-28,o:1,s:1});E[1].vai({y:-30},170,'ease-out')}],[200,'DA cimaD',{},()=>{E[2].poe({x:52,y:-40,o:1,s:1});E[2].vai({y:-60},190,'ease-out')}],[360,'firme encara desconfia b0'],[260,'empurra D olha abreO',{},()=>E.forEach((p,i)=>p.vai({r:84,x:52+[0,28,58][i],y:[0,-3,-6][i]},300,'ease-in'))],[240,'firme baixo peito',{a2x:-24,a2y:-4}],[280,'susto encara',{a2y:-8,a1y:-8},()=>le.vai({o:1},140)],[420,'feliz',{a2:-70,a2y:-10},()=>le.treme(6,300)],[200,'b0 abreO']])}
});
}
