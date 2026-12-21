'use strict';
// Music: 061 to 070.
{
const {R,pc,tx,letra,roupa,em,eu,anda,vira,voa,brilho,po,gotas,sobrancelha,sin,cos}=bunny.palco.roteiro;
const nota=c=>`${c} M-2 0C-2 4 -10 5 -10 0S-2 -5 -2 -1V-24L10 -27V-19L0 -16.500V0Z|k o-8,-.500,1|k o-4.500,-1,1`,passaro=c=>`${c} M-8 -4C-9 -12 4 -15 7 -9L11 -8 7 -5C6 0 -5 1 -8 -4Z|${c} M-7 -5l-7 -3 2 6Z|k o4,-8.500,1.100`;
bunny.guarda({
// The smallest note comes in late, and he waits with the paw in the air
async h061(){
 const bt=pc('y r-1,-26,2,26,1|t r-2,-2,4,7,2',{}).mao(2,{y:-2,r:10,fixo:true}),n=[[66,1.1,'v'],[90,.95,'a'],[112,.65,'s']].map(([x,s,c])=>pc(nota(c),{x,y:-10,s})),pu=i=>()=>n[i].vai({y:-44},190,'ease-out').fim.then(()=>n[i].vai({y:-10},210,'ease-in'));
 await R([[260,'L olha'],[220,'DA EA cimaD'],[200,'D olha',{a1:-70,a1x:0,a1y:0},pu(0)],[200,{a2:140,a2y:-20}],[200,{a2:80},pu(1)],[200,{a2:150,a2y:-24}],[560,{a2:168,a2y:-34,hd:8,lk:20},()=>n[2].treme(10,400)],[220,'encara desconfia'],[200,'olha abreO'],[220,'susto',{a2:120},pu(2)],[260,'D feliz firme'],[280,'EA DA',()=>n.forEach((p,i)=>p.onda(u=>({y:-12*Math.abs(sin(u))}),280,2))],[200,'b0 abreO']])},
// Two waves out of step become one
async h062(){
 const cr=pc('t M-6 0L-8 -60 -14 -84 -8 -92H8L14 -84 8 -60 6 0Z|-d1.2 M-3 0V-76M3 0V-76|k o-4,-78,1.500|k o4,-78,1.500',{x:64,s:.82}),tr=pc('a r0,-2.500,10,5,2|a r9,-5,7,10,3',{x:72,y:-62}),a=pc('-v3 M0 0Q5 -12 10 0T20 0 30 0 40 0',{x:90,y:-34}),b2=pc('-s3 M0 0Q5 -12 10 0T20 0 30 0 40 0',{x:96,y:-26});
 const torce=s=>()=>tr.onda(u=>({sy:1-.8*Math.abs(sin(u))}),200);
 a.onda(u=>({y:2*sin(u)}),300,5);b2.onda(u=>({y:-2*sin(u)}),220,7);
 await R([[260,'L olha'],[260,'DC',{el:-20},()=>0],[200,{a2:120},torce()],[240,{a2:146},()=>b2.vai({x:93,y:-30},220)],[200,{a2:122,hd:8,w2:1},torce()],[240,{a2:148},()=>b2.vai({x:99,y:-32},220)],[260,'desconfia'],[200,{a2:124},torce()],[280,{a2:146},()=>{b2.vai({x:90,y:-34},260)}],[260,'susto b0',()=>{a.vai({o:0},120);b2.vai({o:0},120);const c=pc('-v3.5 M0 0Q5 -12 10 0T20 0 30 0 40 0|-i1.2 M0 0Q5 -12 10 0T20 0 30 0 40 0',{x:90,y:-34});c.onda(u=>({sy:1+.5*sin(u*2)}),900);brilho(110,-36,5)}],[480,'feliz',{lean:4}]])},
// The thick string shakes him down to the tail
async h063(){
 const bx=pc('#a8562a M0 0C-20 0 -22 -20 -13 -27 -21 -33 -16 -52 0 -52S21 -33 13 -27C22 -20 20 0 0 0Z|#5c2f16 r-3.500,-96,7,50,2|#5c2f16 M-4 -96C-8 -104 4 -108 5 -100L4 -96Z|#5c2f16 r-6,-16,12,3,1|-k1.5 M-9 -34c-3 6 0 8 -2 12M9 -34c3 6 0 8 2 12|-y.8 M-2 -94V-14M2 -94V-14',{x:86,s:1.1}),co=pc('-y2 M0 -100V-16',{x:86});
 const on=roupa('corpo','-c1.2@.7 M-15 -20q4 3 8 0t8 0 8 0 8 0M-17 -13q4 3 8 0t8 0 8 0 8 0',{o:0});
 await R([[260,'L olha'],[240,'DB'],[320,'puxa DB',{},()=>co.vai({x:78},300)],[140,'firme susto',{a2:30},()=>{co.vai({x:86},40).fim.then(()=>co.onda(u=>({x:5*sin(u*9)*(1-u)}),900));on.vai({o:1},60);on.onda(u=>({y:8*u,x:1.500*sin(u*4)}),850)}],...[0,1,2,3,4,5].map(i=>[85,{x:i%2?6:-6,el:i%2?16:-16,er:i%2?-4:16,hd:i%2?4:-4,tail:i%2?1.5:.8}]),[120,'firme',{el:0,er:0,hd:0}],[460,'olhaE susto',{tail:1.8},()=>em(60,()=>on.vai({o:0},200))],[160,{tail:.8}],[160,{tail:1.6}],[300,'encara feliz',{tail:1}]])},
// The bellows let out a row of June flags
async h064(){
 const n=5,L=roupa('maos','q r-9,-13,9,26,2|a o-4.500,-7,1.500|a o-4.500,0,1.500|a o-4.500,7,1.500',{x:-12,y:-18}),D=roupa('maos','q r0,-13,9,26,2|b r1.500,-9,2,4|b r1.500,-3,2,4|b r1.500,3,2,4',{x:12,y:-18}),fo=roupa('maos','y M0 -12l2 2 2 -2 2 2 2 -2 2 2 2 -2 2 2 2 -2 2 2 2 -2 2 2 2 -2V12l-2 -2 -2 2 -2 -2 -2 2 -2 -2 -2 2 -2 -2 -2 2 -2 -2 -2 2 -2 -2 -2 2Z|-l1.2 M4 -11V11M8 -11V11M12 -11V11M16 -11V11M20 -11V11',{x:-12,y:-18});
 const fi=pc('-y1.2 M0 0Q50 18 100 -6',{x:22,y:-60,o:0}),B=['v','a','s','z','l','g'].map((c,i)=>pc(`${c} M-6 0H6V15L0 10 -6 15Z`,{x:20,y:-26,s:0}));
 const ab=w=>{L.vai({x:-w},230);D.vai({x:w},230);fo.vai({x:-w,sx:w*2/24},230)};
 const A={a1:34,a1x:-4,a1y:-12,a2:-34,a2x:4,a2y:-12},F={a1:50,a1x:22,a1y:-12,a2:-50,a2x:-22,a2y:-12};
 await R([[220,'encara',F],[230,{...A,lean:4},()=>ab(22)],[230,{...F,lean:-4},()=>ab(12)],[230,{...A,lean:4},()=>ab(22)],[200,{...F,lean:0},()=>ab(12)],[260,'olha abreO',{...A},()=>{ab(26);fi.risca(420);B.forEach((p,i)=>em(i*60,()=>p.vai({x:32+i*16.5,y:-60+[4.500,8,8.500,7,3,-2][i],s:1},240,'ease-out',12)))}],[260,'susto',F,()=>ab(12)],...[0,1,2].map(i=>[230,'feliz',{...(i%2?F:A),lean:i%2?-5:5,f1y:i%2?0:20,f2y:i%2?20:0},()=>ab(i%2?12:22)]),[200,'firme pe abreO']]);
 B.forEach((p,i)=>p.onda(u=>({r:8*sin(u+i/5)}),300))},
// The knotted wire had drawn a treble clef
async h065(){
 const no=pc('-b2.5 M-14 0C-18 -16 10 -18 12 -4S-12 12 -10 -2 8 -14 14 -8M-10 8C0 -14 16 2 4 10S-16 2 -4 -10 14 4 8 12|z r-18,-2,6,9,3|z r14,-12,6,9,3',{x:78,y:-38}),cl=pc('-v3.5 M0 22C-2 30 -12 28 -11 21 -9 15 2 18 1 26L-3 -22C-4 -34 8 -40 8 -28 8 -16 -14 -12 -14 2 -14 14 10 14 10 2 10 -8 -6 -8 -6 2 -6 7 0 8 2 5',{x:84,y:-46,o:0}),f1=roupa('cabeca','-z4 M-25 -40C-32 -84 32 -84 25 -40|z r-30,-50,8,18,4|z r22,-50,8,18,4',{o:0});
 await R([[300,'L olha',{a1:70,a1x:60,a1y:0}],[260,'D leva'],...[0,1,2].map(i=>[170,i%2?'DB puxa':'DC firme',{hd:i%2?6:-4},()=>no.vai({r:no.e.r+(i%2?-30:40),sx:i%2?1.1:.95},160)]),[260,'desconfia firme'],[280,'puxa leva abreO',()=>no.vai({sx:1.5,sy:.5},250)],[260,'susto firme b0',()=>{no.vai({o:0,s:1.3},140);cl.risca(420)}],[420,'olha'],[200,'DA EA',()=>cl.vai({s:.4,x:0,y:-80,o:0},300,'ease-in')],[200,'b0 susto encara',()=>f1.vai({o:1},120)],[260,'feliz',{hd:6}],[260,{hd:-6}]])},
// Three birds on the stave sing when he points
async h066(){
 const pa=pc([0,1,2,3,4].map(i=>`-c1.5 M-34 ${-i*9}H34`).join('|'),{x:88,y:-36}),V=[[66,-36,'l'],[88,-45,'z'],[110,-54,'s']].map(([x,y,c],i)=>pc(passaro(c),{x:x+50,y:y-40})),bi=V.map(p=>p.mais('a M8 -9l5 1 -5 1.500Z',{})),no=i=>()=>{bi[i].onda(u=>({r:-24*Math.abs(sin(u)),s:1+.5*Math.abs(sin(u))}),240,1);V[i].onda(u=>({y:-4*Math.abs(sin(u/2)),sy:1+.12*sin(u/2)}),240);const q=pc(nota(['l','z','s'][i]),{x:V[i].x+6,y:V[i].y-16,s:.45});q.vai({y:q.y-22,o:0},520,'ease-out').fim.then(()=>q.n.remove())};
 V.forEach((p,i)=>em(i*110,()=>p.vai({x:[66,88,110][i],y:[-36,-45,-54][i]},330,'ease-out')));
 await R([[300,'cimaD olha'],[260,'L firme',{a2:60}],[230,'DB olha',{},no(0)],[230,'D',{},no(1)],[230,'DC',{},no(2)],[180,'EB DB feliz'],[190,'DC abreO',{},no(2)],[190,'D',{},no(1)],[190,'DB',{},no(0)],[420,'EA DA ohh',{},()=>[0,1,2].forEach(i=>no(i)())],[260,'b0 mudo feliz']])},
// A loop of three footprints keeps dancing after he stops
async h067(){
 const pd=pc('r r-15,-9,30,9,2|#ff8a8f r-10,-14,20,6,2|g o11,-4.500,1.800',{x:62}),pg=[['v',84,-34],['a',104,-52],['s',88,-74]].map(([c,x,y])=>pc(`${c} e0,3,6.500,5.500|${c} o-7.500,-5,2.500|${c} o-2.700,-8.500,2.500|${c} o2.700,-8.500,2.500|${c} o7.500,-5,2.500`,{x,y,s:0}));
 const pisa=i=>[[130,'olha baixoD',{f2x:70,f2y:40,f2r:-10,lean:-4}],[130,{f2y:16,lean:4},()=>{pd.vai({sy:.8},60).fim.then(()=>pd.vai({sy:1},80));pg[i].vai({s:1.15},180,'ease-out').onda(u=>({r:(i%2?-18:18)*sin(u),y:-6*Math.abs(sin(u))}),420,9)}]];
 await R([[260,'L olha'],...pisa(0),[190,{f2y:40,lean:-3}],...pisa(1),[190,{f2y:40,lean:-3}],...pisa(2),[200,'pe firme'],[240,'feliz',{lean:6,a1:-80,a2:80}],[240,{lean:-6}],[240,{lean:6}],[220,'firme b0 cansa'],[460,'abreO susto olha cimaD'],[300,'encara desconfia']])},
// Tilts the tambourine; the ears follow the jingles
async h068(){
 const pd=pc('m o0,0,17|y o0,0,13.500|a r-18.500,-3,4,6,1|a r14.500,-3,4,6,1|a r-3,-18.500,6,4,1|a r-3,14.500,6,4,1|a r-14,-14,5,4,1|a r9,-14,5,4,1',{}).mao(2,{x:6,y:-10,fixo:true});
 const tl=(a,b2)=>()=>voa('a e0,0,2.400,1.200',4,pd.x,pd.y-6,{dx:17,dy:18,ms:260});
 await R([[260,'L olha DC'],[180,{a2:150,hd:-4}],...[0,1,2,3].flatMap(i=>[[120,{a2:104,er:i%2?22:-14,el:i%2?-6:12,hd:i%2?4:-2},tl()],[120,{a2:138,er:i%2?-10:20,el:i%2?14:-12}]]),[240,'leva encara',{a1:96,a1x:60,a1y:-4,el:0,er:0}],[130,{a1:70},()=>pd.treme(8,180)],[130,{a1:98}],[130,{a1:70,er:24,el:-24},tl()],[130,{a1:98,er:0,el:0}],[300,'DA feliz',{a1:-60,a1x:0},()=>pd.treme(20,300)],[180,'b0 abreO']])},
// Turns the tiny key; the dancer bows and he bows back
async h069(){
 const cx=pc('u r-22,-18,44,18,2|a r-22,-12,44,2|#4a3a8a r-18,-21,36,4,1',{x:88}),tp=pc('u r-22,-5,44,5,2',{x:66,y:-20}),ch=pc('a r0,-1.500,7,3|-a2.5 o10,0,3.500',{x:66,y:-8,r:180}),ba=pc('',{x:88,y:-19,s:0}),sa=ba.mais('-#f3c9a8/1.8 M0 0V-10|s M-9 -10C-6 -15 6 -15 9 -10 4 -8 -4 -8 -9 -10Z'),to=ba.mais('s r-2.500,-10,5,10,1|#f3c9a8 o0,-14,3.800|t M-4 -15C-4 -20 4 -20 4 -15 2 -17 -2 -17 -4 -15Z|t o0,-19.500,1.800|-#f3c9a8/1.600 M-2 -8C-7 -12 -6 -18 -1 -21M2 -8C7 -12 6 -18 1 -21',{y:-12});void cx;void sa;
 await R([[260,'L olha baixoD'],[220,'DB agacha',{a2x:-4}],...[0,1].map(i=>[190,{a2:i%2?58:38},()=>ch.onda(u=>({sy:cos(u)}),190)]),[280,'firme b0 susto olha',()=>{tp.vai({r:-105,x:66,y:-21},260,'ease-out');ba.vai({s:1.35},260,'ease-out')}],[640,'abreO olha',{},()=>ba.onda(u=>({sx:cos(u*2)}),640)],[420,'feliz',{},()=>to.vai({r:-38},200).fim.then(()=>em(160,()=>to.vai({r:0},200)))],[420,'curva',{a1:60,a1x:34,a2:80,w1:1,w2:1}],[260,'firme b0 cara abreO'],[260,'olha',{},()=>ba.onda(u=>({sx:cos(u)}),400)]])},
// The golden ribbon goes round the icon and comes back as a moustache
async h070(){
 const sx=pc('#e0a526 M-3 -2L2 -16C3 -20 -2 -22 -5 -20L-4 -23C2 -26 8 -22 6 -15L3 0C2 8 10 9 12 2L11 -4 20 -7C20 4 16 15 6 15 -4 15 -6 8 -3 -2Z|y o2,-10,1.300|y o0,-4,1.300|y o0,2,1.300',{o:1}).mao(2,{x:-6,y:-12,fixo:true}),f=pc('-a3.5 M30 -30C60 -30 70 -60 66 -96S40 -172 0 -172 -66 -140 -62 -96 -40 -40 -20 -40',{o:0}),bg=roupa('rosto','#e0a526 M0 -35C-6 -41 -16 -39 -18 -32 -22 -32 -23 -36 -21 -38 -26 -36 -25 -27 -18 -27 -10 -27 -4 -29 0 -32 4 -29 10 -27 18 -27 25 -27 26 -36 21 -38 23 -36 22 -32 18 -32 16 -39 6 -41 0 -35Z',{o:0});
 const S={a1:58,a1x:40,a1y:-8,a2:-30,a2x:-10,a2y:-14};
 await R([[240,'encara',S],[220,'ohh',{lean:-6,hy:-4}],[460,{lean:8,w1:1,w2:1,hy:4},()=>f.risca(900,'linear')],[460,{lean:-5}],[260,'mudo firme cima abreO'],[260,'olhaE',{},()=>f.vai({o:0},300)],[240,'susto encara',{},()=>bg.vai({o:1},120)],[200,'L',{hd:6}],[200,'L',{hd:-6}],[420,'desconfia',{hd:4,a1:118,a1x:30,a1y:-20,mb:1},()=>sobrancelha(600)],[200,'feliz']])}
});
}
