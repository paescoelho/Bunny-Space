'use strict';
// Shopping: 071 to 080.
{
const {R,pc,tx,letra,roupa,em,eu,anda,vira,voa,brilho,po,gotas,sobrancelha,sin,cos}=bunny.palco.roteiro;
const etq='y M-22 -9H12L22 0 12 9H-22C-24 9 -25 8 -25 6V-6C-25 -8 -24 -9 -22 -9Z|p o14,0,2|-r2.5 M-19 -3h8M-19 3h22',fruta={l:'l o0,-7,7|g M0 -14q5 -4 7 0 -4 3 -7 0Z',m:'r M0 -13C-9 -17 -10 0 -3 0H3C10 0 9 -17 0 -13Z|-t1.500 M0 -13q0 -4 3 -5',b:'a M-9 -11C-7 -1 4 1 10 -5 10 -2 4 3 -3 1 -9 0 -12 -6 -11 -11Z'};
bunny.guarda({
// Behind the screen and out again, with a tie that is too long
async h071(){
 const bi=pc('u r-34,-74,23,74,2|#a08cf0 r-11.500,-74,23,74,2|u r11,-74,23,74,2|b@.35 o-22,-38,7|b@.35 o0,-38,7|b@.35 o22,-38,7',{x:82}),gr=roupa('maos','r M-4 -25H4L6 -20 0 -17 -6 -20Z|r M-2 -18H2L8 9 0 16 -8 9Z|-a2 M-4 -6L4 -11M-6 2L7 -5M-7 10L8 2',{o:0});
 await R([[220,'L olha'],[170,{f2x:40,f2y:20,x:14,lean:4}]]);eu({x:82},460,'ease-in-out');for(let i=0;i<4;i++)await R([[115,i%2?{f1y:22,f2y:0,lean:3,x:0,f2x:0}:{f1y:0,f2y:22,lean:-3,x:0,f2x:0}]]);
 await R([[300,'pe',{},()=>{em(260,()=>gr.poe({o:1}));bi.treme(3,360);voa('y r-3,-3,6,6,1',3,82,-70,{dx:20,dy:24,abre:180,ms:420,h:10})}]]);
 eu({x:8},440,'ease-in-out');for(let i=0;i<4;i++)await R([[110,i%2?{f1y:22,f2y:0,lean:3}:{f1y:0,f2y:22,lean:-3}]]);
 await R([[300,'pe abre feliz encara'],[200,'abreO olha',{f2x:-20,f2y:26}],[160,{f2y:0},()=>gr.vai({sy:1.12},100)],[180,'susto',{lean:16,x:34,hy:16,hd:10,a1:-120,a2:120},()=>gr.vai({r:-6},120)],[170,{lean:-8,x:-6,hy:4}],[380,'L firme baixo b0',{},()=>gr.vai({r:0,sy:1},140)],[340,'firme encara cansa',{a1:50,a1x:30,a2:-50,a2x:-30}]])},
// The tag stretches, snaps back and sticks to his forehead
async h072(){
 const pr=pc('n r-5,-64,10,64,2|p r-18,-70,36,8,3',{x:98}),fio=pc('-y2 M0 0H-20',{x:94,y:-48}),e=pc(etq,{x:56,y:-46}),e2=roupa('cabeca',etq,{y:-57,r:-8,o:0});void pr;e.poe({x:68});fio.poe({sx:.05});
 await R([[260,'olha'],[200,'leva'],[460,'puxa leva',{},()=>{e.vai({x:38,y:-40},440,'ease-out');fio.vai({sx:1.7},440,'ease-out')}],[260,{x:-46,lean:-14,w1:.5,w2:.5},()=>{e.vai({x:28},240);fio.vai({sx:2.200},240)}],[150,'firme b0 susto',()=>{e.vai({x:84,y:-48},110,'ease-in').fim.then(()=>e.vai({x:0,y:-57,r:-8},90,'linear').fim.then(()=>{e.n.remove();e2.poe({o:1});e2.treme(10,260)}));fio.vai({sx:.1},110)}],[110,{lean:0}],[130,'pisca',{lean:-12,hd:-8,w1:1}],[280,'firme encara abreO'],[420,'cima',{},()=>e2.onda(u=>({r:3*sin(u)}),420)],[160,'ohh',{},()=>e2.vai({y:-60,r:-2},80).fim.then(()=>e2.vai({y:-57,r:-8},100))],[220,'mudo'],[420,'encara desconfia',{},()=>sobrancelha(600)]])},
// The stripes of the bar code come loose and make a zebra
async h073(){
 const bw=[3,1.500,2,4,1.500,3,1.500,2.500,4,2,1.500,3];let x0=0;const X=bw.map(w=>{const x=x0;x0+=w+2;return x-24}),cd=pc('b r-30,-25,60,44,2',{x:90,y:-40}),L=bw.map((w,i)=>pc(`k r0,-20,${w},34`,{x:90+X[i],y:-40})),lt=pc('n r-4,-3,16,9,3|n r-4,4,6,12,2|r r12,-1,3,5',{}).mao(2,{x:2,y:-4,fixo:true}),lz=pc('-r2 M0 -22V16|r@.25 M-34 2L0 -22V16Z',{x:64,y:-40,o:0});
 const ze=pc('b M-20 -24H12L18 -40C20 -46 30 -44 34 -36L35 -31 27 -30 20 -20C20 -14 16 -12 12 -12H-16C-22 -12 -24 -18 -20 -24Z|b r-18,-14,5,14,1|b r-9,-14,5,14,1|b r6,-14,5,14,1|b r13,-14,5,14,1|k o28,-38,1.300|b M20 -42l-1 -7 5 4Z|-k2.5 M-21 -22q-5 4 -3 12',{x:84,o:0});
 const Z=[[-15,-24,0],[-10,-24,0],[-5,-24,0],[0,-24,0],[5,-24,0],[10,-24,10],[15,-28,20],[18,-34,20],[-17,-9,0],[-8,-9,0],[7,-9,0],[14,-9,0]];
 await R([[240,'L olha'],[240,'D'],[440,{a2:84},()=>{lz.poe({o:1});lz.vai({x:118},430,'linear')}],[220,'firme desconfia',()=>lz.some(100)],[440,'susto abreO',()=>{cd.vai({o:0},260);L.forEach((p,i)=>em(i*18,()=>p.vai({x:84+Z[i][0],y:Z[i][1]+(i<8?9:4),r:Z[i][2],sy:i<8?.34:.16,s:1},300,'ease-in-out',12)))}],[160,'b0',()=>ze.vai({o:1},140)],[0.1]].slice(0,6).concat([[440,'feliz olha',{},()=>{L.forEach(p=>p.frente());const g=[ze,...L];g.forEach(p=>p.onda(u=>({y:-6*Math.abs(sin(u))}),440,2))}],[420,'abreO DA encara'],[160,'b0']]))},
// A tiny sample cup, and a spoon bigger than him
async h074(){
 const mao=pc('n M30 -5H8C0 -5 -2 5 8 5H30Z',{x:120,y:-42}),cp=pc('b M-6 -10H6L4 0H-4Z|s r-5.700,-10,11.400,3',{x:108,y:-42}),co=pc('-d5 M0 0V74|d e0,-13,10,15|#a9b7c9 e1,-13,6.500,11',{x:0,y:0,o:0});void mao;
 await R([[260,'L olha'],[260,'leva D'],[240,'peito encara',{},()=>{cp.vai({x:0,y:-18},240,'ease-in-out',6);mao.vai({x:160,o:0},300)}],[240,'baixo feliz'],[200,'abreO',{a2:-128,a2x:-20,a2y:-20}],[320,'DA estica cimaD',{a1:40,a1x:24},()=>{co.poe({x:6,y:-30,sy:.1,o:1});co.vai({x:30,y:-92,sy:1},310,'ease-out')}],[260,'firme susto',{lean:-8},()=>co.vai({x:26,r:-10},240)],[200,{lean:9},()=>co.vai({x:34,r:12},190)],[200,{lean:-5},()=>co.vai({x:30,r:-4},190)],[420,'firme encara desconfia',{},()=>co.vai({r:0},160)],[420,'ohh olha',{a2:120,a2y:-20,hy:4},()=>co.vai({x:26,y:-38,r:-62},400)],[200,'mudo feliz encara']])},
// Measures the parcel, measures himself, and fits inside
async h075(){
 const cx=pc('m r-30,-58,60,58,1|-t1.500 M-30 -40H30|a r-6,-58,12,18|b r8,-18,16,10,1',{x:90}),ab1=pc('m M0 0H-30V7H0Z',{x:60,y:-58,o:0}),ab2=pc('m M0 0H30V7H0Z',{x:120,y:-58,o:0}),fx=pc('a r0,-62,7,62,1|-p1 M0 -10h4M0 -20h3M0 -30h4M0 -40h3M0 -50h4',{x:50,sy:0}),tr=pc('v r-6,-5,12,10,3|p o0,0,2.500',{}).mao(2,{y:-2,fixo:true});
 await R([[240,'L olha'],[300,'D olha',()=>fx.vai({sy:1},280,'ease-out')],[260,'L queixo firme'],[260,'DA firme encara cima',()=>fx.vai({x:28,sy:1.050},250)],[320,'susto',{hd:6}],[260,'L olha'],[260,'encara feliz',()=>{tr.larga().some(120);fx.vai({sy:0},200);ab1.poe({o:1});ab2.poe({o:1})}]]);
 const fr=cx.mais('m r-30,-58,60,58,1|-t1.500 M-30 -40H30|b r8,-18,16,10,1');void fr;eu({x:90,y:-16},380,'ease-in-out',70);await R([[380,'salta abreO b0']]);cx.frente();ab1.frente().vai({r:-26},10);ab2.frente().vai({r:26},10);
 eu({y:4},120);await R([[160,'chao olhaE'],[460,'firme encara feliz',{el:-12,er:12},()=>{cx.treme(2,300);brilho(90,-104,4)}]]);eu({x:0,y:0},300,'ease-in-out',70);await R([[300,'salta abreO'],[160,'chao firme']])},
// The zigzag cut opens into a chain of rabbits
async h076(){
 const m='M-7 0V-12C-8 -14 -8 -18 -6 -19L-7 -29C-6 -32 -3 -32 -2 -29L-1.500 -20H1.500L2 -29C3 -32 6 -32 7 -29L6 -19C8 -18 8 -14 7 -12L10 -9V-5L7 -6V0H2V-4H-2V0H-7V-6L-10 -5V-9Z',cu=pc('a r-18,-18,36,36,2|-p1.500 r-14,-14,28,28,1',{x:70,y:-38}),pe=cu.mais('p M-9 7L7 -9M-9 -9L7 7|p o-9,9,3|p o9,9,3',{s:.0}),co=['s','v','a','#98bcff','s'].map((c,i)=>pc(`${c} ${m}|b o0,-5,1.800`,{x:62,y:-22,sx:0,s:.95})),ts=pc('-d2.500 M-9 8L5 -7M9 8L-5 -7|-r2.500 o-10,10,3.500|-r2.500 o10,10,3.500',{}).mao(2,{y:-14,fixo:true,r:80});void pe;letra(cu,'%',0,5,15,'p');
 await R([[240,'L olha'],...[0,1,2,3].map(i=>[140,i%2?'DB olha':'D olha',{x:6+i*2},()=>{ts.treme(22,130);voa('a M-3 -2l6 1 -3 4Z',1,60+i*5,-30,{dx:8,dy:-16,ms:380})}]),[220,'firme baixoD desconfia',()=>{ts.larga().some(120);cu.vai({sx:.25},200)}],[260,'leva'],[460,'firme abre abreO olha',()=>{cu.some(100);co.forEach((p,i)=>p.vai({x:46+i*18.5,sx:1},440,'ease-out'))}],[300,'susto'],[460,'feliz encara D',{},()=>co.forEach((p,i)=>p.onda(u=>({y:-6*Math.max(0,sin(u*1.500-i*.12))}),460,2))],[160,'abreO b0']])},
// The dummy swaps hats behind his back
async h077(){
 const ch='a M-17 0C-17 -5 17 -5 17 0 17 3 -17 3 -17 0Z|a M-10 -2C-11 -17 11 -17 10 -2Z|r r-10.500,-6,21,3.500',gr='z M-16 0H16V-4C14 -17 -14 -17 -16 -4Z|z M10 -3H28V1H10Z|b o0,-9,3',mq=pc('-n3 M0 0V-22M-12 0H12|#d9c3a5 M-13 -22C-17 -36 -13 -46 0 -46S17 -36 13 -22Z|#d9c3a5 e0,-62,12,14',{x:90}),ha=pc(ch,{x:90,y:-72}),hb=roupa('cabeca',gr,{y:-60}),cs=pc('r M-9 -46L0 -38 9 -46 15 -40 13 -22H-13L-15 -40Z|y M-3 -42L0 -38 3 -42 2 -24H-2Z',{x:90,sy:0});void mq;
 const h1=roupa('cabeca',ch,{y:-61,o:0}),h2=pc(gr,{x:90,y:-70,o:0});
 await R([[260,'D olha',()=>cs.vai({sy:1},1)],[240,'leva',()=>0],[260,'recua queixo firme'],[200,'feliz']]);vira(180,260);
 await R([[260,'b0 abreO'],[200,{},()=>{mq.treme(5,200)}],[260,{},()=>{ha.vai({x:0,y:-64},240,'ease-in-out',22);hb.poe({o:0});h2.poe({x:0,y:-64,o:1});h2.vai({x:90,y:-70},240,'ease-in-out',34)}]]);ha.poe({o:0});h1.poe({o:1});vira(0,280);
 await R([[300,'L encara'],[300,'olha'],[380,'cima susto'],[420,'L olha desconfia',{},()=>mq.treme(2,200)],[240,'encara feliz']])},
// The fruit belt: an orange comes back on skates
async h078(){
 const es=pc('p r-44,-14,88,9,4|n o-36,-4,4|n o-12,-4,4|n o12,-4,4|n o36,-4,4',{x:92}),li=[0,1,2,3].map(i=>pc('n r0,-12,3,5',{x:56+i*22})),F=[['m',124],['b',142],['l',160]].map(([k,x])=>pc(fruta[k],{x,y:-14})),sa=pc('-m2 M-14 -12L-11 0H11L14 -12Z|m@.5 M-14 -12L-11 0H11L14 -12Z',{x:44,y:0}),pt=pc('l o0,-11,7|g M0 -18q5 -4 7 0 -4 3 -7 0Z|k o-2.500,-12,1|k o2.500,-12,1|-k1 M-2 -9q2 2 4 0|r r-8,-4,7,3,1|r r1,-4,7,3,1|b o-6.500,0,1.300|b o-2.500,0,1.300|b o2.500,0,1.300|b o6.500,0,1.300',{x:140,y:-15.500,o:0});void es;
 li.forEach(p=>p.onda(u=>({x:-22*u}),330,7));F.forEach((p,i)=>em(i*340,()=>p.vai({x:64},560,'linear').fim.then(()=>p.vai({x:44,y:-6},160,'ease-in',10))));
 await R([[260,'olha'],[260,'D'],...[0,1,2].map(i=>[330,i%2?'DC':'DB',{hd:i%2?2:8}]),[260,'encara firme b0 feliz'],[300,'olha abreO',()=>{F[2].poe({o:0});pt.poe({o:1});pt.vai({x:60},640,'ease-out')}],[360,'susto',{},()=>sa.treme(4,200)],[200,{},()=>pt.onda(u=>({r:360*u,y:-20*Math.sin(Math.PI*u)}),420)],[420,'L ohh'],[300,'mudo feliz',{a2:130},()=>pt.vai({x:150},520,'ease-in')],[180,'abreO b0']])},
// The list goes down to the floor; at the end, a lettuce
async h079(){
 const ls=pc('y r-15,0,30,80,1',{x:46,y:-78,sy:.1}),rl=pc('y r-17,-4,34,8,4|-c1 r-17,-4,34,8,4',{x:46,y:-72}),LN=[...Array(6)].map((_,i)=>pc(`-c1.8 M-10 0h${[16,20,12,18,14,19][i]}|-v1.600 M-13.500 -1l1 1.500 2 -3`,{x:47,y:-68+i*8.500,o:0})),al=pc('g M0 6C-12 8 -16 -2 -11 -6 -12 -13 -3 -15 0 -11 3 -15 12 -13 11 -6 16 -2 12 8 0 6Z|#8fd37e M0 5C-6 5 -8 -1 -5 -4 -4 -8 4 -8 5 -4 8 -1 6 5 0 5Z',{x:47,y:-12,s:0});
 await R([[200,'DC olha'],[480,'D baixoD',{a2:132,a2y:-20},()=>{ls.vai({sy:1},470);rl.vai({y:0},470);LN.forEach((p,i)=>em(60+i*66,()=>p.vai({o:1},60)))}],[240,'olha cima',{},()=>rl.vai({x:60},200,'ease-out')],[200,'L',{lk:18,ly:-8}],[200,'L',{ly:0}],[200,{ly:8,hd:6}],[260,'baixoD agacha',{a2:120}],[300,'espia baixoD agacha',{},()=>{al.vai({s:1.15},240,'ease-out')}],[360,'susto',{sq:.3}],[420,'L encara firme feliz'],[200,'ohh',{lean:8,x:16,lk:14,ly:14},()=>{al.treme(8,200)}],[200,'mudo',{},()=>voa('g o0,0,1.500',4,47,-14,{dx:10,dy:8,ms:360})],[200,'firme b0 cara']])},
// The receipt is so long that he folds it into a staircase
async h080(){
 const im=pc('p r-20,-18,40,18,3|n r-15,-21,30,5,1|v o13,-6,2.500',{x:108,y:-70}),pr=pc('n r-3,-70,6,70',{x:108,atras:true}),bt=pc('r o0,0,5|b@.5 e-1,-2,2,1',{x:88,y:-100}),tb=pc('-n3 M0 0V-30',{x:88,y:-78,atras:true}),fi=pc('y r-12,0,24,58|-c1.500 M-8 8h14M-8 15h10M-8 22h15M-8 29h9M-8 36h14M-8 43h12M-8 50h15',{x:106,y:-62,sy:.1}),D=[[44,12],[60,24],[76,36]].map(([x,h])=>pc(`y r-9,${-h},18,${h}|-c1.500 M-9 ${-h}h18|-#d9caa0/1.500 M-9 ${-h+6}h18${h>14?`M-9 ${-h+14}h18`:''}${h>26?`M-9 ${-h+22}h18M-9 ${-h+30}h18`:''}`,{x,sy:0}));void pr;void tb;
 im.treme(2,1200);
 await R([[360,'olha cimaD',()=>fi.vai({sy:1},600,'linear')],[260,'L susto',{}],[260,'DA estica',{}],[200,'cansa firme'],...[0,1,2].map(i=>[170,i%2?'leva puxa':'D empurra',{w1:0,w2:0,es:1,el:0,er:0},()=>{D[i].vai({sy:1},160,'ease-out')}])]);
 for(const [x,y] of [[44,-12],[60,-24],[76,-36]]){eu({x:x-4,y},170,'ease-in-out',12);await R([[170,'salta olha b0',{y:0,f1y:20,f2y:20}]])}
 await R([[200,'DA cimaD firme pe',{a2:176}],[130,'DC',{a2:150},()=>{bt.vai({sy:.5},70).fim.then(()=>bt.vai({sy:1},90));fi.vai({sy:.1},160)}],[320,'feliz b0 encara']]);eu({x:0,y:0},300,'ease-in',16);await R([[300,'salta abreO'],[150,'chao']])}
});
}
