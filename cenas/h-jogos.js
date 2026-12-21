'use strict';
// Games: 081 to 090.
{
const {R,pc,tx,letra,roupa,em,eu,anda,vira,voa,brilho,po,gotas,sobrancelha,sin,cos,ESTRELA}=bunny.palco.roteiro;
const bone='r M-16 0H16V-4C14 -18 -14 -18 -16 -4Z|r M10 -3H29V1H10Z|b o0,-9,3.500',portal=c=>`${c}@.35 e0,0,9,30|-${c}3.500 e0,0,9,30|-b1@.7 e0,0,5,24`,seta='M0 -9L9 0H4V9H-4V0H-9Z';
bunny.guarda({
// Three squares in an L, and a landing right on the cap
async h081(){
 const C=[[40,-26],[64,-26],[88,-26],[88,-4]].map(([x,y],i)=>pc(`${i%2?'#2b3a5c':'#4d6288'} r-11,-9,22,16,2|-v1.500@.0 r-11,-9,22,16,2`,{x,y:y-6,s:0})),bo=pc(bone,{x:88,y:-11,s:0}),cp=roupa('cabeca',bone,{y:-60,o:0}),pt=C.map(q=>q.mais('v o0,-1,3.500',{o:0}));
 await R([[260,'L olha',()=>C.forEach((p,i)=>em(i*40,()=>p.vai({s:1},160)))],[160,{},()=>em(80,()=>bo.vai({s:1},140))],...[[60,'D'],[84,'DC'],[58,'DB baixoD']].map(([a,p],i)=>[180,p,{},()=>pt[[0,2,3][i]].vai({o:1},90)]),[180,'agacha b0 olha']]);
 eu({x:64,y:-34},240,'ease-out',26);await R([[240,'salta DA EA cima']]);eu({x:88,y:-8},220,'ease-in',4);await R([[220,'baixo']]);bo.poe({o:0});
 await R([[150,'chao b0',{},()=>{C[3].treme(6,200);po(88,-4,6)}],[260,'firme susto cima',{},()=>{cp.poe({o:1,y:-84});cp.vai({y:-60},240,'ease-in',14)}],[420,'encara feliz DA'],[160,'abreO b0']]);eu({x:0,y:0},300,'ease-in-out',26);await R([[300,'salta'],[150,'chao']])},
// The ball comes out behind him
async h082(){
 const pa=pc(portal('z'),{x:92,y:-40,s:0}),pb=pc(portal('l'),{x:-62,y:-52,s:0}),bl=pc('v o0,0,7|-b1.500 M-6 -3Q0 2 6 -3',{}).mao(2,{x:2,y:-6,fixo:true});
 await R([[260,'D olha',()=>pa.vai({s:1},240,'ease-out')],[160,'puxa',{a2:-60,a2x:-8}],[170,'empurra D',{a2x:24},()=>{bl.larga();bl.vai({x:92,y:-40},170,'linear').fim.then(()=>{bl.poe({o:0});pa.treme(6,200)})}],[280,'firme b0 feliz',()=>pb.vai({s:1},200,'ease-out')],[200,'abreO encara'],[220,'olhaE',{er:14}],[130,'susto',{},()=>{bl.poe({x:-62,y:-58,o:1});bl.vai({x:84,y:-62,r:500},420,'linear')}],[130,'agacha',{sq:1,y:0,hy:16,el:-60,er:60,w1:.8,w2:.8}],[260,{sq:1}],[260,'firme abreO olha',{hy:0,el:0,er:0},()=>bl.vai({x:92,y:-44,s:.4,o:0},120,'linear')],[200,'olhaE'],[320,'encara cansa']])},
// Wins a sprint against his own trail, by an ear
async h083(){
 const li=pc('b r0,-3,4,3|k r4,-3,4,3|b r8,-3,4,3|-d2 M6 0V-70|b r6,-70,5,5|k r11,-70,5,5|b r16,-70,5,5|k r6,-65,5,5|b r11,-65,5,5|k r16,-65,5,5',{x:104}),ft=pc('v@.35 M-13 -50C-16 -84 -13 -92 -10 -92S-5 -70 -5 -50ZM13 -50C16 -84 13 -92 10 -92S5 -70 5 -50Z|v@.35 r-21,-60,42,36,11|v@.35 M-14 -26H14L16 0H-16Z|b@.7 e-8,-42,2.500,4|b e8,-42,2.500,4',{x:0,y:-4,o:0});
 await R([[220,'olha',()=>ft.vai({o:1,x:14},200)],[240,'olha pontaD',{lean:8,a1:50,a2:-50}],[240,'encara desconfia'],[160,'olha abreO',{sq:.4}]]);
 ft.vai({x:60},330,'ease-in').fim.then(()=>ft.vai({x:88},300,'linear'));eu({x:46},330,'ease-in');
 const ps=i=>[82,i%2?{f1x:-40,f1y:40,f2x:30,f2y:0,a1:60,a2:-40,lean:14,y:10}:{f1x:40,f1y:0,f2x:-40,f2y:40,a1:-40,a2:60,lean:14,y:10},()=>i%2&&po(10,-2,3)];
 await R([0,1,2,3].map(ps));eu({x:84},280,'ease-out');await R([...[0,1].map(ps),[110,'pe',{lean:26,x:20,hd:12,er:30,f1x:-50},()=>li.treme(4,200)]]);
 await R([[260,'firme pe b0 susto',{er:0},()=>brilho(112,-60,5)],[300,'olha',{},()=>ft.vai({r:20,y:0,sy:.9},200)],[360,'encara feliz',{er:40},()=>0],[160,{er:0,a2:-128,a2x:-20,a2y:-20,mb:1}],[160,'b0 abreO',{er:20}]]);eu({x:0},300,'ease-in-out');await R([[150,{f1y:24,f2y:0}],[150,{f1y:0,f2y:24}]])},
// The sliding puzzle is his face, but the nose stays one square off
async h084(){
 const T=17,q=pc(`p r-30,-30,60,60,4|#0e1626 r-27,-27,54,54,2`,{x:88,y:-42}),ds=['b M4 17V3C4 -2 13 -2 13 3V17Z','b M4 17V3C4 -2 13 -2 13 3V17Z','','b M2 0H17V17H2V4Z|k e11,8,2.500,4','b r0,0,17,17|k e6,8,2.500,4','','b r2,0,15,14,3','b r0,0,17,14|-k2 M5 3l6 6m0 -6l-6 6',''];void ds;
 const D=[['b M5 17V6C5 1 13 1 13 6V17Z'],['#3a4c70 r0,0,17,17|b M4 17V6C4 1 12 1 12 6V17Z'.slice(21)],['b M4 17V6C4 1 12 1 12 6V17Z'],['b M3 17V5C3 1 5 0 8 0H17V17Z|k e12,10,2.500,4.500'],['b r0,0,17,17'],['b M0 0H9C12 0 14 1 14 5V17H0Z|k e5,10,2.500,4.500'],['b M3 0H17V13H8C5 13 3 11 3 8Z'],['b M0 0H17V13H0Z|-k2 M5.500 1l6 6m0 -6l-6 6'],['b M0 0H14V8C14 11 12 13 9 13H0Z']].map(a=>a[0]);
 const pos=i=>[-26+(i%3)*(T+.5),-26+Math.floor(i/3)*(T+.5)],P0=[3,0,2,6,1,5,4,8],alvo=[0,null,2,3,4,5,6,null,8];void alvo;
 const ids=[0,2,3,4,5,6,7,8],pc2=ids.map((id,k)=>{const [x,y]=pos(P0[k]);return q.mais(`#33466b r0,0,17,17,2|${D[id]}`,{x,y})}),ir=(id,c)=>()=>{const [x,y]=pos(c);pc2[ids.indexOf(id)].vai({x,y},120,'ease-out')};
 await R([[240,'L olha D'],...[[6,7],[4,4],[3,3],[0,0],[6,6],[2,2]].map(([id,c],i)=>[135,i%2?'DC olha':'DB baixoD',{a2:[70,96,60,130,56,118][i]},()=>ir(id,c)()]),[135,'D olha',()=>{ir(5,5)();ir(8,8)();ir(7,1)()}],[300,'firme b0 feliz'],[260,'encara abreO'],[260,'olha susto',()=>pc2[6].treme(12,360)],[300,'encara',{a2:-118,a2x:-40,a2y:-12,mb:1}],[300,'b0 desconfia'],[240,'feliz firme']])},
// The shield opens just in time and sends back a star
async h085(){
 const es=pc('z M0 -26C10 -20 18 -20 22 -22C22 4 14 18 0 26 -14 18 -22 4 -22 -22C-18 -20 -10 -20 0 -26Z|w M0 -19C7 -15 12 -15 16 -16 15 2 10 12 0 19Z',{x:40,y:-36,s:0}),mt=pc('a M0 -11 3.300 -3.500 11 -3.300 5 2 7 10 0 5.300 -7 10 -5 2 -11 -3.300 -3.300 -3.500Z',{x:150,y:-128}),ra=mt.mais('l@.8 M4 -4L34 -30 10 4Z|a@.8 M2 -6L24 -30 8 2Z');
 await R([[240,'L cimaD'],[260,'susto cimaD',()=>mt.vai({x:98,y:-82},260,'linear')],[170,'recua leva agacha',{w1:.6,w2:.6},()=>{mt.vai({x:60,y:-50,r:0},200,'linear');em(60,()=>es.vai({s:1.1},110,'ease-out'))}],[120,{lean:-14,x:-40},()=>{em(30,()=>{ra.vai({o:0},60);brilho(60,-46,6);es.treme(8,260);mt.vai({x:140,y:-150,r:720},560,'ease-out')})}],[300,{lean:-10}],[360,'firme abreO cimaD'],[260,'DA feliz encara',()=>es.vai({s:0,y:-20},200)],[260,{a2:150}],[260,{a2:174},()=>{const e=pc(ESTRELA,{x:118,y:-108,s:0});e.vai({s:1.600},140).fim.then(()=>e.vai({s:0},200))}],[180,'b0 abreO']])},
// Three arrows with the paws, the last one with the tail
async h086(){
 const X=[58,78,98,118],C=['s','w','a','v'],A=[-90,180,0,90],al=X.map((x,i)=>pc(`-${C[i]}1.800 ${seta}`,{x,y:-82,r:A[i],o:.75})),S=[0,2,1,3].map((i,k)=>pc(`${C[i]} ${seta}`,{x:X[i],y:30+k*36,r:A[i],s:.9}));
 S.forEach((p,k)=>p.vai({y:-82},620+k*290,'linear').fim.then(()=>{al[[0,2,1,3][k]].onda(u=>({s:1+.5*sin(u/2)}),220);p.vai({s:1.800,o:0},160)}));
 await R([[320,'olha',{lk:20,ly:6}],[220,'agacha'],[110,'firme D',{a2x:22},()=>0],[170,'b0',{lean:-3}],[120,'DA',{lean:3}],[170,'b0'],[120,'E',{lean:-4}],[130,'b0 firme susto olha']]);vira(150,120);
 await R([[130,{tail:2.400,x:26,lean:-8}],[130,{tail:.6}],[110,{tail:1.600,x:0,lean:0}]]);vira(0,220);await R([[240,'encara abreO',{tail:1}],[420,'feliz DA EA',()=>brilho(88,-100,6)],[180,'b0 abreO']])},
// The foam sword folds so that it fits the game bag
async h087(){
 const mo=pc('m M-18 0V-26C-18 -36 18 -36 18 -26V0Z|t r-12,-15,24,12,3|a r-3,-12,6,4,1',{x:88}),ab=mo.mais('t M-19 -24C-19 -40 19 -40 19 -24 10 -18 -10 -18 -19 -24Z|a r-3,-22,6,5,1',{}),es=pc('',{x:40,y:-22}),a=es.mais('t r-2.500,-2,5,13,2|a r-10,-5,20,4,2'),la=es.mais('s r-5,-28,10,24,3|#ffc4e6 r-1.500,-27,3,23',{y:0}),lb=es.mais('s M-5 0V-20L0 -28 5 -20V0Z|#ffc4e6 r-1.500,-20,3,20',{y:-27});void a;void la;
 await R([[240,'D olha',()=>ab.vai({r:-50,x:-14,y:-12},200)],[260,'DA',{},()=>es.vai({x:88,y:-96,r:180},250,'ease-in-out',4)],[220,'D empurra',{},()=>es.vai({y:-78},120).fim.then(()=>{es.treme(6,200)})],[300,'L desconfia firme encara'],[200,'DC firme olha abreO',()=>es.vai({x:60,y:-46,r:20},200)],[260,'leva puxa',()=>lb.vai({r:176,y:-27},250,'ease-in-out')],[260,'feliz firme encara'],[260,'D olha abreO',()=>es.vai({x:88,y:-44,r:180,s:.75},250,'ease-in-out',20)],[200,'DB',()=>{es.vai({y:-12,o:0},160,'ease-in');mo.treme(4,260)}],[220,{},()=>ab.vai({r:0,x:0,y:0},180)],[200,'b0 encara'],[170,'susto olha',()=>{const p=pc('s M-5 0V-20L0 -28 5 -20V0Z',{x:98,y:-26,r:20,sy:0});p.vai({sy:.9},110,'ease-out');ab.vai({r:8,y:-2},110)}],[360,'encara cansa']])},
// The save crystal brings him back in the same pose, with a helmet
async h088(){
 const pe=pc('n r-12,-14,24,14,2|c r-15,-17,30,5,2',{x:74}),cr=pc('u M0 -20L10 -4 0 14 -10 -4Z|#b7a2ff M0 -20L10 -4 0 2Z|s@.600 M0 14L10 -4 0 2Z',{x:74,y:-36}),ca=roupa('cabeca','c M-27 -42V-50C-27 -78 27 -78 27 -50V-42H20V-52H-20V-42Z|d M-3 -71H3V-52H-3Z|r M-3 -70C-8 -86 8 -92 14 -84 8 -84 3 -80 3 -70Z',{o:0}),bu=pc('#0a0f1a e0,0,30,6',{x:0,y:0,sx:0});void pe;
 cr.onda(u=>({y:-3*sin(u)}),900,4);
 await R([[240,'olha'],[240,'D'],[300,{a2:74},()=>{cr.onda(u=>({sx:cos(u*2)}),460);brilho(74,-44,5)}],[260,'encara b0 DA EA feliz'],[200,'abreO b0',()=>bu.vai({sx:1},160)],[200,'susto baixo',{f1r:20,f2r:-20}]]);
 eu({y:40,o:0,sy:.700},200,'ease-in');await R([[200,'DA EA susto']]);bu.vai({sx:0},160);
 await R([[260,'neutro',{},()=>cr.onda(u=>({sx:cos(u*2),s:1+.3*sin(u/2)}),260)]]);ca.poe({o:1});eu({y:0,sy:1.200,o:0},2);await R([[30,'DA EA feliz encara']]);eu({o:1,sy:1},240,'ease-out');
 await R([[260,{},()=>voa('u r-1.500,-1.500,3,3',12,0,-40,{dx:34,dy:44,ms:520})],[260,'abreO cima'],[300,'L b0 queixo encara'],[300,'feliz firme'],[160,'b0 abreO']])},
// Pinball: the ball goes out between the ears
async h089(){
 const ma=pc('#17233b r30,-112,92,112,6|-n2 r30,-112,92,112,6',{atras:true}),bp=[[62,-84,'s'],[98,-88,'a'],[80,-62,'v']].map(([x,y,c])=>pc(`${c} o0,0,8|b@.6 o0,0,4`,{x,y})),f1=pc('r M0 -3H24L26 0 24 3H0C-4 3 -4 -3 0 -3Z',{x:44,y:-14,r:22}),f2=pc('r M0 -3H-24L-26 0 -24 3H0C4 3 4 -3 0 -3Z',{x:108,y:-14,r:-22}),bl=pc('d o0,0,5|b o-1.500,-1.500,1.500',{x:84,y:-104});void ma;
 const bate=f=>()=>{f.vai({r:f===f1?-28:28},60,'ease-out').fim.then(()=>f.vai({r:f===f1?22:-22},120))},hit=i=>bp[i].onda(u=>({s:1+.35*sin(u/2)}),180);
 const ro=[[74,-20,300],[62,-76,150],[92,-82,130],[80,-54,110],[96,-20,160],[98,-80,150],[66,-92,130],[0,-96,200]];let at=240;ro.forEach(([x,y,ms],i)=>{em(at,()=>{bl.vai({x,y,r:bl.e.r+200},ms,i===0||i===4?'ease-in':'linear');if(i===1)bate(f1)();if(i===5)bate(f2)()});at+=ms;em(at,()=>{if(i===1)hit(0);if(i===2||i===5)hit(1);if(i===3)hit(2);if(i===7){brilho(0,-92,6);bl.vai({y:-72,o:0},160,'ease-in')}})});
 await R([[260,'olha cimaD'],[260,'DB EB olha'],[130,{f1x:-30,f1y:30,lean:4}],[110,{f1y:0,f1x:-30,lean:-2}],[220,'olha cimaD'],[200,'baixoD'],[130,{f2x:36,f2y:34,lean:-4}],[110,{f2y:0}],[160,'cimaD'],[140,'cima encara',{el:-18,er:18,ly:-16}],[220,{el:-26,er:26}],[180,'susto',{el:4,er:-4}],[420,'feliz pe DA EA'],[180,'abreO b0']])},
// Turns the page: a cub was working the levers of the paper monster
async h090(){
 const mo=pc('',{x:90}),co=mo.mais('#7a4fb0 M-30 0V-52C-32 -70 -20 -76 -18 -90L-6 -74H8L20 -90C22 -76 32 -70 30 -52V0L22 -6 14 0 6 -6 -2 0 -10 -6 -18 0 -24 -6Z|y o-10,-54,6|y o10,-54,6|k o-9,-53,2.500|k o11,-53,2.500'),bo=mo.mais('q r-16,-2,32,20,5|b M-16 -2l4 6 4 -6 4 6 4 -6 4 6 4 -6 4 6 4 -6Z|b M-12 18l4 -6 4 6 4 -6 4 6 4 -6 4 6Z',{y:-38,sy:.15}),fi=pc('-n2.500 M-14 0L-18 -20M14 0L18 -20|r o-18,-22,3|r o18,-22,3|b M-8 -16C-10 -27 -7 -31 -5 -31S-2 -25 -2 -17ZM8 -16C10 -27 7 -31 5 -31S2 -25 2 -17Z|b r-10,-20,20,15,5|b r-6,-7,12,7,3|k e-4,-13,1.500,2.500|k e4,-13,1.500,2.500',{x:90,s:0});
 const ru=()=>{bo.vai({sy:1},120,'ease-out').fim.then(()=>em(220,()=>bo.vai({sy:.15},120)));mo.onda(u=>({r:4*sin(u*3)}),340)};
 await R([[240,'L olha'],[300,'susto recua',{el:-40,er:40},ru],[260,'L',{w1:.6,w2:.6,el:-30,er:30}],[220,'abreO',()=>0],[260,'desconfia olha firme pe'],[240,'D espia',{a2x:20}],[420,'puxa',{},()=>{mo.vai({sx:.04,x:118},400,'ease-in-out');em(140,()=>fi.vai({s:1.150},220,'ease-out'))}],[300,'firme b0 susto olha',{},()=>fi.treme(5,300)],[320,'L encara'],[300,'olha feliz DA',{a2:150},()=>fi.onda(u=>({y:-5*Math.abs(sin(u))}),320,3)],[240,{a2:128}],[240,{a2:152}],[180,'b0 abreO']])}
});
}
