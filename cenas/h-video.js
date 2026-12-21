'use strict';
// Films and video: 051 to 060.
{
const {R,pc,tx,letra,roupa,em,eu,anda,vira,voa,brilho,po,gotas,sobrancelha,sin,cos,wait}=bunny.palco.roteiro;
const tela=(w,h,c='#e8eef7')=>`p r${-w/2-3},${-h-3},${w+6},${h+6},3|${c} r${-w/2},${-h},${w},${h},1`,perna='-p2 M0 0v-60M0 -6l-10 6M0 -6l10 6',coroa='a M-13 0L-15 -13 -7 -6 0 -16 7 -6 15 -13 13 0Z|r o0,-4,2|z o-7,-3,1.500|z o7,-3,1.500',cartola='p r-18,-3,36,4,2|p r-11,-20,22,18,2|r r-11,-7,22,4',tira=(n)=>{let s=`k r0,-9,${n*14+2},18,1`;for(let i=0;i<n;i++)s+=`|#8fb4e8 r${2+i*14},-5,12,10|b r${3+i*14},-8,2,2|b r${9+i*14},-8,2,2|b r${3+i*14},6,2,2|b r${9+i*14},6,2,2`;return s};
bunny.guarda({
// Foley: two coconut shells make the horse
async h051(){
 const t2=pc(tela(58,38),{x:92,y:-34}),cv=t2.mais('p M-11 -8C-11 -14 4 -13 7 -14L12 -21 15 -18 17 -14 14 -12 11 -13 9 -6C6 -3 -8 -3 -11 -6ZM-11 -10l-6 5 1 -8Z',{x:-18,y:-4,s:.9}),pe=['M-8 -5l-4 7','M-5 -5l3 7','M5 -5l-3 7','M8 -5l4 7'].map(s=>cv.mais(`-p2 ${s}`)),cc='t M-9 0A9 9 0 0 1 9 0Z|y r-7.500,0,15,2.500,1',a=pc(cc,{}).mao(1,{r:90,x:3,fixo:true}),b2=pc(cc,{}).mao(2,{r:-90,x:-3,fixo:true});
 cv.poe({x:-20});
 const bate=(x,y)=>[[95,{a1:40,a1x:20,a1y:-8,a2:-40,a2x:-20,a2y:-8,lk:16},()=>{voa('a o0,0,1.200',3,0,-26,{dx:13,dy:10,ms:200})}],[95,{a1:10,a1x:4,a2:-10,a2x:-4}]];
 await R([[260,'L olha'],[240,{a1:10,a1x:4,a1y:-8,a2:-10,a2x:-4,a2y:-8,lk:16}]]);
 cv.vai({x:18},1500,'linear').onda(u=>({y:-3*Math.abs(sin(u*4))}),1500);pe.forEach((p,i)=>p.onda(u=>({r:(i%2?24:-24)*sin(u*4)}),1500));
 await R([...bate(),...bate(),...bate(),...bate(),[200,'encara feliz'],...bate(),[220,'olha susto'],[200,'abreO',()=>cv.vai({r:-24},180)]]);
 await R([[190,{a1:30,a1x:12,a2:-30,a2x:-12}],[120,{a1:44,a1x:22,a2:-44,a2x:-22},()=>cv.vai({r:0},140)],[320,'encara feliz',{a1:10,a1x:4,a2:-10,a2x:-4}]])},
// Chroma key: a green cloth, a forest, and a peek backstage
async h052(){
 const tr='-n2.5 M-38 0V-92H38V0',b2=pc(tr,{x:92,atras:true}),pa=pc('#35d07f r-35,0,70,78,1',{x:92,y:-90,sy:.06}),fl=pc('#9ad0ea r-35,-90,70,78|#2f7d55 M-35 -40L-22 -70 -10 -40ZM-14 -38L2 -78 18 -38ZM12 -40L24 -66 35 -40V-12H-35V-42Z|#235f41 r-35,-26,70,14|t r0,-38,4,14',{x:92,o:0}),bi=fl.mais('l o-18,-22,4|l M-21 -25l-1 -5 4 3ZM-15 -25l1 -5 -4 3Z|k o-19.500,-22,.8|k o-16.500,-22,.8'),ba=pc('m r-9,-16,18,16,1|-t1.5 M-9 -8h18|r r-6,-24,12,8,2|-b1.2 M6 -21c5 0 5 4 0 4',{x:92,y:-2,o:0});
 await R([[260,'DA olha'],[280,'D puxa',()=>pa.vai({sy:1},300,'ease-in')],[220,'firme encara b0',()=>pa.treme(1.5,220)],[200,'DC',()=>{fl.vai({o:1},120);pa.vai({o:0},120)}],[360,'feliz encara',()=>bi.onda(u=>({y:-4*Math.abs(sin(u))}),360,2)],[220,'abreO olha DB agacha'],[260,'D espia agacha baixoD',()=>{ba.poe({o:1});fl.vai({sy:.72,y:-25},240)}],[460,'susto',{sq:.4,x:30,lean:11}],[300,'firme b0 encara',()=>fl.vai({sy:1,y:0},240,'ease-in').fim.then(()=>ba.n.remove())],[360,'abre feliz']])},
// The splice swaps his hat for a crown
async h053(){
 const a=pc(tira(3),{x:56,y:-34}),c=pc(tira(2),{x:98,y:-34}),h=roupa('cabeca',cartola,{y:-63}),k=roupa('cabeca',coroa,{y:-62,s:0}),ts=pc('-d2.5 M-8 8L4 -6M8 8L-4 -6|-r2.5 o-9,10,3.500|-r2.5 o9,10,3.500',{}).mao(2,{y:-12,fixo:true,r:90}),co=pc('a@.9 r-5,-11,10,22,1',{x:98,y:-34,s:0});
 await R([[240,'L olha D'],[110,'D espia',()=>ts.treme(16,220)],[120,{a2:80}],[220,{a2:98},()=>{a.vai({x:50,r:-6},180);c.vai({x:108,r:8},180)}],[260,'firme b0',()=>ts.larga().some(140)],[280,'leva empurra',()=>{a.vai({x:56,r:0},260);c.vai({x:100,r:0},260)}],[200,'D',()=>co.vai({s:1},130)],[180,'firme susto b0 cima',()=>{h.vai({s:0},80);k.vai({s:1.1},120,'ease-out');brilho(0,-78,5)}],[340,'encara'],[300,'DA',{a2:176,a2x:30}],[420,'peito feliz',{hd:-5,ly:-4}],[160,'b0']])},
// Dolly zoom: he stays the same and the corridor stretches behind him
async h054(){
 const co=pc('#1a2438 r-52,-100,104,102,3',{atras:true}),pt=[1,.74,.54,.4].map((s,i)=>pc(`-${['#4d6ea8','#5f86c6','#78a2e0','#98bcff'][i]}/2 r-50,-49,100,98,1`,{y:-49,s,atras:true})),li=pc('-#4d6ea8/1.5 M-50 -49L-20 -20M50 -49L20 -20M-50 49L-20 20M50 49L20 20',{y:-49,atras:true}),fu=pc('a r-9,-12,18,24,1|t r-7,-10,14,22|a o4,2,1.200',{y:-49,s:1,atras:true});
 await R([[300,'encara firme'],[240,'L olhaE'],[240,'olha'],[900,'encara susto',{es:1.1,sq:-.1},()=>{pt.forEach((p,i)=>p.vai({s:[1.5,.96,.5,.24][i]},880));li.vai({s:1.02},880);fu.vai({s:.3},880)}],[200,{hd:5,a1:-40,a2:40}],[420,'olhos firme',{}],[200,{hd:0}],[260,'b0 abreO',()=>{pt.forEach((p,i)=>p.vai({s:[1,.74,.54,.4][i]},240));fu.vai({s:1},240)}],[260,'L cansa'],[160,'firme cara']])},
// Dubbing: the line is late, he pulls it into place
async h055(){
 const b2=pc('b M-24 -15H24C29 -15 32 -12 32 -7V7C32 12 29 15 24 15H-18L-32 22 -27 13C-30 12 -32 10 -32 7V-7C-32 -12 -29 -15 -24 -15Z',{x:92,y:-48,s:.0}),l=letra(b2,'bom dia!',0,4,12,'p'),on=b2.mais('-v2.5 M-20 9h40',{y:1,sx:0}),fio=pc('-a1.5 M0 0H24',{x:40,y:-44,o:0});void l;
 const fala=n=>[...Array(n)].flatMap(()=>[[85,'ohh'],[85,'mudo']]);
 await R([[200,'encara b0'],...fala(3),[320,'olha mudo',()=>b2.vai({s:1,x:112},200,'ease-out')],[260,'desconfia'],[200,'D abreO',{a2x:24},()=>fio.risca(140)],[340,'puxa D',()=>{b2.vai({x:74},320,'ease-in-out');fio.vai({sx:.3},300)}],[200,'firme encara b0',()=>fio.some(100)],...fala(1).map((x,i)=>i?x:[...x,()=>on.vai({sx:1},520,'linear')]),...fala(2),[400,'feliz'],[140,'abreO']])},
// The film winds round an ear; backwards, it lets go
async h056(){
 const pr=pc('n r-15,-30,30,20,3|p o-22,-20,5|-n2.5 M-10 -10L-16 0M10 -10L16 0',{x:96}),b1=pc('p o0,0,11|d o0,0,9|p o-4,-3,2.200|p o4,-3,2.200|p o0,5,2.200|k o0,0,1.500',{x:88,y:-42}),b2=pc('p o0,0,8|d o0,0,6.500|p o-3,-2,1.600|p o3,-2,1.600|p o0,3.500,1.600',{x:106,y:-38}),fi=pc('-k4 M84 -50C64 -92 40 -100 22 -92|-#8fb4e8/1.6 M84 -50C64 -92 40 -100 22 -92',{o:0}),la=roupa('r','-k4 M-8 -8C0 -3 9 -8 8 -12M-8 -18C0 -13 9 -18 8 -22M-7 -28C0 -23 8 -28 7 -32|-#8fb4e8/1.4 M-8 -8C0 -3 9 -8 8 -12M-8 -18C0 -13 9 -18 8 -22M-7 -28C0 -23 8 -28 7 -32',{o:0}),lz=pc('i@.22 M72 -22L42 -44V4Z',{o:0}),im=pc('b r-14,-18,28,20,1|a o6,-11,3|g M-14 2C-6 -8 4 -6 14 2Z',{x:58,y:-6,o:0});void lz;
 await R([[220,'L olha'],[420,'D',()=>{b1.gira(1,420,'linear');b2.gira(1,420,'linear');pr.treme(2,420)}],[260,'susto b0 cima',{er:26},()=>{fi.risca(240);em(160,()=>la.vai({o:1},90))}],[160,{er:40,hd:10}],[160,{er:24,hd:4}],[300,'encara desconfia',{er:34}],[240,'DC olha abreO',{er:30}],[600,'D',{er:0},()=>{b1.gira(-2,600);b2.gira(-2,600);em(200,()=>la.vai({o:0},260));fi.vai({o:0},420)}],[220,'susto',()=>{im.vai({o:1},160)}],[420,'feliz b0']])},
// The rain only falls on him
async h057(){
 const ru=pc('#1c2740 r-56,-100,112,100,3|#2b3a5c r-50,-78,24,78|#324469 r-22,-62,20,62|#2b3a5c r26,-84,26,84|i r-46,-70,5,6|i r-36,-58,5,6|i r-17,-50,4,5|i r32,-74,5,6|i r42,-60,5,6',{x:24,atras:true}),po2=pc('-n3 M0 0V-82C0 -92 -10 -94 -14 -88|i o-15,-84,4',{x:74}),ch=pc('d M-11 0C-11 -8 11 -8 11 0Z|-d3 M0 -6V-16H44',{x:0,y:-112,s:.0}),vl=pc('r M-5 -1.500h10v3h-10ZM-1.500 -5h3v10h-3Z|r o0,0,3',{x:44,y:-104});
 await R([[240,'L encara'],[260,'DA cimaD',()=>ch.vai({s:1},200,'ease-out')],[260,{a2x:30},()=>vl.gira(1,260)]]);
 for(let i=0;i<20;i++)em(i*70,()=>{const g=pc('-w1.8 M0 0V6',{x:-10+(i*7)%21,y:-108});g.vai({y:i%2?-68:-30,o:.5},230,'linear').fim.then(()=>{g.n.remove();if(i%3===0)voa('w o0,0,1.200',2,g.x,-66,{dx:12,dy:8,ms:240})})});
 const mo=roupa('cabeca','w@.5 M-24 -60C-10 -67 10 -67 24 -60L20 -55 12 -59 4 -54 -6 -59 -14 -54Z',{o:0});
 await R([[260,'b0 susto',{el:-30,er:30}],[280,'olha',{el:-44,er:44},()=>mo.vai({o:1},240)],[260,{a2:110,a2y:-10,el:-50,er:50}],[260,'olhaE',{a1:-110,a1y:-10}],[360,'cima encara b0 cansa',{el:-58,er:58}],[260,'encara desconfia',{el:-58,er:58}]]);
 await R([[110,'firme pisca',{lean:7,el:-20,er:40},()=>{ch.vai({s:0},200);mo.some(120);voa('w o0,0,1.600',9,0,-60,{dx:50,dy:26,ms:420})}],[110,{lean:-7,el:-40,er:20}],[110,{lean:7,el:-20,er:40}],[220,'firme abreO cara']])},
// His name in the credits is a footprint
async h058(){
 const t2=pc(tela(60,66,'#0b0e15'),{x:92,y:-18}),cl=bunny.palco.roteiro.pc('',{x:92,y:-18});const g=cl.mais('',{y:-2});['-c1.8 M-16 0h32','-c1.8 M-11 9h22','-c1.8 M-18 22h36','-c1.8 M-12 31h24','-c1.8 M-15 44h30'].forEach(s=>g.mais(s));const pg=g.mais('v e0,60,6,5|v o-7,53,2.300|v o-2.500,50,2.300|v o2.500,50,2.300|v o7,53,2.300',{s:1});
 const id='corte'+Math.random().toString(36).slice(2,7),NS='http://www.w3.org/2000/svg',cp=document.createElementNS(NS,'clipPath'),rc=document.createElementNS(NS,'rect');cp.id=id;for(const [k,v] of [['x',-30],['y',-66],['width',60],['height',66]])rc.setAttribute(k,v);cp.append(rc);cl.n.append(cp);cl.n.setAttribute('clip-path',`url(#${id})`);void t2;
 const lu=pc('-a3 o0,-12,8|w@.35 o0,-12,7|-m3 M0 -4V8',{}).mao(2,{y:-6,fixo:true});
 await R([[260,'olha D',()=>g.vai({y:-84},1500,'linear')],[300,'espia',{a2:100}],[300,{a2:84,ly:-6}],[300,{a2:104,ly:6}],[400,{a2:92,ly:2}],[300,'susto firme',()=>{const p=cl.mais('v e0,60,6,5|v o-7,53,2.300|v o-2.500,50,2.300|v o2.500,50,2.300|v o7,53,2.300',{y:-84});p.vai({s:1.8,y:-134},260,'ease-out');pg.poe({o:0});brilho(92,-40,5)}],[300,'feliz',()=>lu.larga().some(160)],[300,'L peito encara abreO'],[420,'abreO curva',{a1:56,a1x:34,a1y:4,a2:70,a2x:4}],[260,'firme b0 cara feliz']])},
// Stop motion: the clay figure moves when he looks away
async h059(){
 const ms=pc('m r-22,-8,44,8,2|t r-19,0,4,0|-t3 M-17 0V0',{x:88}),bo=pc('l e0,-9,7,9|l o0,-22,6|k o-2,-23,1|k o2,-23,1',{x:88,y:-8}),b1=bo.mais('-l4 M0 0L-8 4',{x:-5,y:-13}),b2=bo.mais('-l4 M0 0L8 4',{x:5,y:-13}),cl=pc('p r-13,-9,26,18,2|b r-13,-13,26,5,1|p M-9 -13l3 5h4l-3 -5ZM1 -13l3 5h4l-3 -5Z',{x:60,y:-76,s:0});void ms;
 const click=()=>cl.onda(u=>({r:8*sin(u)}),150);
 await R([[240,'L olha',()=>cl.surge(160)],[220,'D baixoD'],[150,{a2:84},()=>b2.vai({r:-70},90)],[200,'b0 recua encara',()=>click()],[220,'D firme olha'],[150,{a2:84},()=>b1.vai({r:70},90)],[200,'b0 recua encara',()=>click()]]);
 await R([[260,'firme olhaE',{hd:-8}],[200,{lk:-24},()=>{bo.vai({x:96,y:-8,sx:-1},110,'steps(2)',5);b1.vai({r:-40},110,'steps(2)')}],[160,{},()=>{b2.vai({r:60},110,'steps(2)');bo.vai({y:-18},90,'steps(2)')}],[240,'olha susto',()=>bo.vai({y:-8},80)],[300,'L desconfia',{lk:20}],[260,'olhaE abreO',{hd:-8}],[220,{lk:-24},()=>{bo.vai({x:80,y:-8,sx:1},140,'steps(3)',8);b1.vai({r:120},140,'steps(3)')}],[220,'olha susto'],[420,'encara ohh',()=>b2.onda(u=>({r:-30+30*sin(u*2)}),420)],[200,'L mudo feliz']])},
// Continuity: the mug changes hands at every cut
async h060(){
 const can='r r-7,-9,14,15,2|-r2.5 M7 -6c6 0 6 8 0 8|b r-4,-6,5,4,1|-b1.2@.7 M-2 -13q2 -3 0 -6M3 -13q2 -3 0 -6',c1=pc(can,{}).mao(1,{y:-4,fixo:true}),c2=pc(can,{o:0}).mao(2,{y:-4,fixo:true}),cl=pc('p r-15,-10,30,20,2|b r-11,-5,22,2|b r-11,0,14,2',{x:72,y:-56}),hs=cl.mais('b r0,-5,30,5,1|p M4 -5l4 5h5l-4 -5ZM15 -5l4 5h5l-4 -5Z',{x:-15,y:-11,r:-24});
 const corte=f=>()=>{hs.vai({r:0},60,'ease-in').fim.then(()=>{f();cl.treme(3,160);hs.vai({r:-24},160)})},m=(a,b)=>{c1.n.style.visibility=a?'':'hidden';c2.n.style.visibility=b?'':'hidden';c2.e.o=1;c2.n.style.opacity=1};m(1,0);c2.poe({o:1});c2.prende();
 await R([[300,'EB DB encara'],[160,'olha',corte(()=>m(0,1))],[280,'olhaE'],[260,'susto olha'],[160,'encara abreO firme',corte(()=>m(1,0))],[280,'olhaE desconfia'],[160,'olha',corte(()=>m(0,1))],[260,'encara',{w1:.5,w2:.5}],[240,'abreO',{a1:40,a1x:60,a1y:0,a2:30,a2x:-18,a2y:0}],[160,{},corte(()=>{})],[460,'feliz'],[240,'abreO',{a2x:-24},()=>cl.vai({y:-20,r:70,o:0},300,'ease-in')]])}
});
}
