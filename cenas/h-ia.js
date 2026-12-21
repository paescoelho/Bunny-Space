'use strict';
// Artificial intelligence: 021 to 030.
{
const {R,pc,tx,letra,roupa,em,eu,anda,vira,voa,brilho,po,gotas,sobrancelha,sin,cos,CORACAO}=bunny.palco.roteiro;
const nuvem='b M-16 6C-24 6 -24 -5 -15 -5 -14 -14 0 -16 5 -8 14 -12 21 -2 15 6Z',bolo='#e9b872 M-12 0H12V-10H-12Z|s M-12 -10H12V-16C8 -12 4 -13 0 -16 -4 -12 -8 -13 -12 -16Z|r o0,-18,3|b M-12 -6H12v2H-12Z',pato='a M-16 0C-20 -10 -8 -14 0 -10 2 -14 -2 -20 2 -25 8 -30 17 -25 15 -17 14 -12 18 -8 14 -3 10 1 -8 2 -16 0Z|l M15 -20l9 2 -9 3Z|k o8,-21,1.600|#e0a526 M-8 -6C-4 -9 2 -8 4 -4 0 -2 -6 -2 -8 -6Z';
bunny.guarda({
// Joins the dots, and the drawing has ears
async h021(){
 const P0=[[62,-30],[70,-56],[66,-84],[76,-94],[82,-60],[94,-60],[100,-94],[110,-84],[106,-56],[114,-30],[88,-18]],est=P0.map(([x,y],i)=>pc('i o0,0,2.400|a@.3 o0,0,5',{x,y,s:0})),lin=[];for(let i=0;i<P0.length;i++){const [a,b]=P0[i],[c,e]=P0[(i+1)%P0.length];lin.push(pc(`-#98bcff/1.4 M${a} ${b}L${c} ${e}`,{o:0}))}
 const or=pc('v@.45 M70 -56L66 -84 76 -94 82 -60ZM94 -60L100 -94 110 -84 106 -56Z',{o:0}),ol=pc('i e80,-40,2,3.500|i e96,-40,2,3.500',{o:0});
 await R([[260,'L olha cima',()=>est.forEach((p,i)=>em(i*22,()=>p.vai({s:1},160)))],...P0.map((p,i)=>[105,{a2:60+p[0]*.4-p[1]*.6,a2y:-14+p[1]*.2,a2x:14,lk:18,ly:-4+p[1]*-.1},()=>lin[i].risca(95,'linear')]),[200,'b0 susto',()=>ol.vai({o:1},160)],[360,'encara abreO firme',()=>or.vai({o:1},260).onda(u=>({o:.55+.45*cos(u*2)}),700)],[460,'EA DA',{el:-10,er:10}],[300,'feliz b0']])},
// Cloud and violin make an instrument that rains
async h022(){
 const viol='#a8562a M0 0C-12 0 -14 -12 -7 -16 -13 -21 -9 -32 0 -32S13 -21 7 -16C14 -12 12 0 0 0Z|#5c2f16 r-2,-54,4,30|#5c2f16 r-4,-58,8,6,1|-y.8 M-1 -50V-8M1 -50V-8|k r-5,-9,10,2',c1=pc('y r-14,-40,28,40,3|-v2 r-14,-40,28,40,3',{x:62,y:-30}),c2=pc('y r-14,-40,28,40,3|-a2 r-14,-40,28,40,3',{x:104,y:-30});c1.mais(nuvem,{y:-18,s:.6}).n.querySelector('path').setAttribute('fill','#7fa8d8');c2.mais(viol,{y:-5,s:.52});
 const f=pc(viol,{x:84,y:-16,s:0}),nv=f.mais(nuvem,{y:-16,s:.95});
 await R([[260,'L olha',()=>{c1.surge();c2.surge()}],[260,'D'],[300,'leva empurra',()=>{c1.vai({x:84,r:8},280,'ease-in');c2.vai({x:84,r:-8},280,'ease-in')}],[220,'firme susto b0',()=>{po(84,-44,9,'b');c1.some(80);c2.some(80);f.vai({s:1.15},200,'ease-out')}],[260,'D olha abreO']]);
 for(let i=0;i<9;i++)em(i*110,()=>{const g=pc('w M0 -4C3 0 3 3 0 3S-3 0 0 -4Z',{x:70+(i*7)%30,y:-30});g.vai({y:-3,o:.2},420,'ease-in').fim.then(()=>g.n.remove())});
 const arco=pc('-m2 M-22 0H22|-b1 M-20 2H20',{}).mao(2,{x:0,y:-2,r:20});await R([[190,{a2:108,a2x:22}],[190,{a2:74,a2x:22}],[190,{a2:108}],[190,{a2:74}],[260,'cima',{a1:-165,a1x:-10,a1y:-60}],[300,'feliz encara b0']])},
// Sweeps the noise and corrects a moustache
async h023(){
 const q=pc('m r-27,-62,54,60,2|#e6f0fa r-23,-58,46,52',{x:86}),cara=q.mais('b M-11 -38C-14 -54 -10 -57 -7 -57S-3 -50 -3 -38ZM3 -38C3 -50 4 -57 7 -57S14 -54 11 -38Z|b r-16,-40,32,24,7|-c1 r-16,-40,32,24,7|k e-6,-29,2.200,4|k e6,-29,2.200,4|-p1.6 M-2 -23l4 4m0 -4l-4 4',{o:0}),big=q.mais('t M0 -21C-5 -26 -13 -24 -15 -18 -9 -16 -4 -17 0 -20 4 -17 9 -16 15 -18 13 -24 5 -26 0 -21Z',{o:0}),ru=[];for(let i=0;i<60;i++)ru.push(q.mais(`${'pcdznb'[i%6]} r0,0,4.800,5.400`,{x:-23+(i%10)*4.6,y:-58+Math.floor(i/10)*8.6+(i%3)}));
 const v=pc('m r-1.500,-34,3,34|a M-7 0H7L9 12H-9Z',{y:0}).mao(2,{y:4,fixo:true,r:-16});
 const ord=ru.map((p,i)=>[p,(i%10)*34+Math.random()*60]);
 await R([[240,'L olha D'],[200,{a2x:20,a2:110},()=>ord.forEach(([p,a])=>em(a,()=>p.vai({y:p.y-10,o:0,r:60},150)))],[200,{a2:78,x:16,lean:5}],[200,{a2:112},()=>{cara.poe({o:1});big.poe({o:1})}],[260,'firme'],[360,'desconfia encara',()=>{v.larga().vai({r:-100,x:38,y:0},260,'ease-in');sobrancelha(600)}],[240,'abreO olha leva',{a2x:24,hd:0}],[200,'puxa',()=>big.vai({x:-20,y:10,r:-30},180)],[420,'firme b0 encara feliz',()=>big.vai({x:-40,y:60,o:0,r:-120},360,'ease-in')]])},
// Three words orbit a sentence; he picks the cake
async h024(){
 const f=pc('#101a26 r-36,-9,72,18,9|-v1.4 r-36,-9,72,18,9',{x:88,y:-20}),t2=letra(f,'Quero um …',0,3,9,'b'),W=['pente','bolo','muro'].map((w,i)=>{const p=pc(`${['#33415a','a','#33415a'][i]} r-15,-7,30,14,7`,{x:88,y:-58});letra(p,w,0,3,8.5,i===1?'p':'b');return p}),b2=pc(bolo,{x:88,y:-22,s:0});
 W.forEach((p,i)=>p.onda(u=>({x:40*cos(u+i/3),y:13*sin(u+i/3),s:1+.15*sin(u+i/3)}),1300,1));
 await R([[420,'olha cimaD'],[420,'L DC',{hd:2}],[440,'queixo olha'],[220,'D',()=>{W.forEach(p=>p.b?.cancel());W[0].poe({x:56,y:-62});W[2].poe({x:120,y:-62});W[1].poe({y:-50})}],[220,{a2:60},()=>{W[0].some(160);W[2].some(160);W[1].vai({y:-20,s:.9},200,'ease-in')}],[240,'susto b0',()=>{W[1].some(80);f.some(140);b2.vai({s:1.35,y:-8},200,'ease-out');brilho(88,-26,5)}],[260,'abreO firme leva olha'],[260,'peito encara',{a1y:0,a2y:0},()=>b2.frente().vai({x:0,y:-16,s:.9},240,'ease-in-out',6)],[160,'ohh'],[160,'mudo'],[160,'ohh',{},()=>b2.vai({sx:.6},60)],[280,'mudo feliz']])},
// The frame follows a duck, and then a Bunny with a beak
async h025(){
 const p=pc(pato,{x:74,y:0}),m=pc('-v2.4 M-14 -16v-8h8M6 -24h8v8M14 8v8H6M-6 16h-8V8',{x:74,y:-14,s:1.25}),e=pc('v r-13,-7,26,12,3',{x:74,y:-46}),n=letra(e,'pato',0,2.500,8.5),bico=roupa('rosto','l M-9 -35C-4 -40 4 -40 9 -35 5 -29 -5 -29 -9 -35Z|-q1 M-8 -34.500H8',{o:0});
 p.onda(u=>({y:-2*Math.abs(sin(u*2)),r:4*sin(u*2)}),700,5);
 await R([[260,'L olha'],[360,'D',()=>{p.vai({x:104},340);m.vai({x:104},380);e.vai({x:104},400)}],[300,'queixo',()=>{p.vai({x:88},260);m.vai({x:88},300);e.vai({x:88},320)}],[260,'b0 boca encara',()=>bico.vai({o:1},120)],[260,'b0 ohh',()=>{m.vai({x:0,y:-46,s:2.6},260);e.vai({x:0,y:-104},260)}],[300,'encara mudo',()=>n.t.textContent='pato?'],[300,'olha',()=>{m.vai({x:88,y:-14,s:1.25},240);e.vai({x:88,y:-46},240);n.t.textContent='hã?'}],[300,'encara desconfia',()=>{m.vai({x:0,y:-46,s:2.6},240);e.vai({x:0,y:-104},240);n.t.textContent='???';e.treme(8,500)}],[420,'abreO DA EA',{el:-12,er:12}]])},
// Signs with the paws, translated; a sneeze becomes a storm
async h026(){
 const q=pc('p r-26,-56,52,44,5|#e8f2ff r-22,-52,44,36,2|n r-3,-12,6,12',{x:88}),D=[q.mais(CORACAO,{y:-33,s:2}),q.mais('g M0 -18C-14 -18 -14 -38 0 -44 14 -38 14 -18 0 -18ZM-1.500 -18h3v6h-3Z',{o:0}),q.mais('n M-14 -30C-20 -30 -20 -38 -13 -39 -11 -47 2 -48 5 -41 13 -44 18 -32 11 -30Z|a M1 -29l-7 8h5l-3 8 10 -11h-5l3 -5Z',{o:0})],gt=[];D[0].poe({o:0});
 const mostra=i=>D.forEach((p,j)=>p.vai({o:i===j?1:0},110));
 await R([[320,'encara peito',{a1y:-8,a2y:-8},()=>em(120,()=>mostra(0))],[300,'olha'],[340,'encara EA DA',()=>em(120,()=>mostra(1))],[280,'L olha b0'],[260,'cima',{lean:-6,m:.8,w1:.5,w2:.5}],[240,{lean:-10,m:1,w1:.9,w2:.9}],[120,{lean:12,x:20,hd:10,m:1.6,w1:1,w2:1,el:30,er:30,sq:.4},()=>{voa('d o0,0,1.600',9,26,-34,{dx:40,dy:12,abre:70,ms:460});q.treme(8,420);em(110,()=>mostra(2))}],[320,'firme cara mudo'],[420,'olha susto',()=>D[2].onda(u=>({y:1.5*sin(u*4)}),420)],[300,'encara boca'],[200,'b0']])},
// Between a fish and a bird there is a fish with wings
async h027(){
 const b2=pc('p r-32,-8,64,8,4|n r-27,-5.500,54,3,1.5',{x:88}),kn=pc('v o0,0,6|b o-1.500,-1.500,1.600',{x:64,y:-4}),pe=pc('z M-18 0C-10 -12 8 -12 16 0 8 12 -10 12 -18 0Z|z M-14 0l-12 -9v18Z|b o8,-3,2.500|k o8.500,-3,1.200|-#2f5fc4/1.2 M0 -6c3 4 3 8 0 12',{x:88,y:-46}),as=pc('l M0 0C-4 -14 -16 -22 -24 -20 -20 -10 -12 -2 -2 2Z|a M0 1C-6 -8 -13 -13 -18 -13 -15 -7 -9 -1 -2 2Z',{x:88,y:-50,s:0}),pa=pc('l M-12 2C-8 -10 8 -12 12 -2 18 2 8 12 -2 10L-20 12 -12 4Z|a M12 -4l9 3 -9 3Z|k o7,-3,1.400|-#b9561c/1.6 M0 10v6M4 10v6',{x:88,y:-46,s:0});
 await R([[260,'L olha'],[260,'D',{a2:84},()=>pe.onda(u=>({r:6*sin(u*2)}),260)],[380,{a2:92,a2x:16,x:8},()=>{kn.vai({x:88},360);em(180,()=>as.vai({s:1},180,'ease-out'))}],[260,'b0 susto',()=>{as.onda(u=>({r:-30*Math.abs(sin(u*2))}),260,4);pe.onda(u=>({y:-10*sin(u/2)}),1000);as.b&&as.vai({y:-50},1)}],[420,'encara ohh'],[300,'abreO mudo D olha',{a2x:24,x:16},()=>{kn.vai({x:112},280);em(120,()=>{pe.vai({s:0},160);as.vai({s:0},160);pa.vai({s:1.15},200,'ease-out')})}],[300,'firme'],[460,'cimaD DA feliz',()=>pa.vai({x:120,y:-104,r:-16},440,'ease-in').onda(u=>({sy:1+.25*sin(u*3)}),440)],[180,'b0 abreO']])},
// A creature of lines learns to walk towards him
async h028(){
 const c=pc('',{x:112,y:-20}),cab=c.mais('-v2.6 o0,-10,8|v o-4,-10,1.600|v o2,-10,1.600|-v2.6 M0 -2V6'),pa=c.mais('-v2.6 M0 0L-4 7 -3 14',{y:6}),pb=c.mais('-v2.6 M0 0L4 7 3 14',{y:6});
 const passo=ms=>{pa.onda(u=>({r:26*sin(u)}),ms);pb.onda(u=>({r:-26*sin(u)}),ms)};
 await R([[260,'L olha',()=>c.surge()],[300,{},()=>passo(300)],[260,'susto',()=>c.vai({r:-86,y:-6,x:104},230,'ease-in')],[260,'D espia abreO',()=>c.treme(8,220)],[260,'DC firme',()=>c.vai({r:0,y:-20},240,'ease-out')],[260,'E D',{lk:14},()=>{c.vai({x:90,y:-20},250);passo(250)}],[260,{},()=>c.treme(9,240)],[300,'junta leva',()=>{c.vai({x:66,y:-20},290);passo(290)}],[220,'susto'],[420,'feliz EA DA',()=>{c.onda(u=>({y:-9*Math.abs(sin(u))}),420,2);brilho(66,-60,4)}],[260,{y:20,f1y:20,f2y:20}],[160,'chao b0']])},
// Pays attention: two clues and a hidden figure
async h029(){
 const W=[['sol',60,-78],['mar',102,-86],['asa',118,-58],['peixe',74,-54],['céu',110,-28],['bico',66,-26]].map(([w,x,y],i)=>tx(w,x,y,10,i===2||i===5?'i':'#b9c7dc')),f=pc('-i1.8 M66 -30L118 -56',{o:0}),f2=pc('-i1.8 M66 -30L90 -70 118 -56',{o:0}),av=pc('i@.9 M0 0C-6 -12 -22 -16 -32 -12 -26 -8 -22 -4 -20 0L-32 6 -14 8C-2 12 12 8 14 -2L22 -6 13 -9C10 -14 2 -12 0 0Z|p o10,-5,1.400',{x:92,y:-48,s:0});
 await R([[300,'L olha cima'],[300,'testa espia',()=>W.forEach((p,i)=>i===2||i===5||p.vai({o:.22},280))],[240,'firme DB baixoD'],[320,'DC cimaD',{a2x:18},()=>f.risca(300)],[260,'puxa',()=>f2.risca(220)],[240,'susto firme b0',()=>{f.some(140);f2.some(140);W.forEach(p=>p.some(200));av.vai({s:1.25},240,'ease-out');brilho(92,-48,5)}],[460,'abreO olha',()=>av.onda(u=>({y:-4*sin(u),r:3*sin(u)}),900)],[420,'feliz encara']])},
// The sentence wraps him up, so he makes it short
async h030(){
 const f=roupa('maos','y M-27 -22h54v9h-54Z|y M-27 -11h54v9h-54Z|-c1.4 M-22 -17.500h44M-22 -6.500h40',{o:0}),tira=pc('y M0 -5H44V5H0Z|-c1.4 M5 -1.500H40M5 1.500H30',{x:50,y:-20,sx:.3}),pic=pc('y r-17,-17,34,34,4|-v2 r-17,-17,34,34,4|a o0,-3,7|-a2 M0 -13v-2M0 7v2M-10 -3h-2M10 -3h2|g M-13 13C-6 4 6 4 13 13Z',{x:70,y:-40,s:0});
 await R([[240,'L olha D'],[360,'D recua',()=>tira.vai({sx:1.9},340,'linear')],[260,'susto b0',()=>{tira.vai({x:-30,sx:1.4,o:0},240);f.vai({o:1},200)}],[160,{lean:7,hd:-5}],[160,{lean:-7,hd:5}],[160,{lean:7,hd:-5}],[260,'desconfia firme encara'],[150,'agacha',{w1:1,w2:1}],[200,'abre estica abreO',()=>{f.some(70);voa('y r-5,-2,10,4,1',9,0,-18,{dx:70,dy:34,h:10,ms:520})}],[260,'D olha chao',()=>pic.vai({s:1.2},240,'ease-out')],[460,'feliz firme',{a2:112}],[180,'b0 abreO']])}
});
}
