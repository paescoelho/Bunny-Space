'use strict';
// Forces and balance: 151 to 160.
{
const {R,pc,tx,letra,roupa,em,eu,orelha,vira,voa,brilho,po,gotas,sobrancelha,sin,cos}=bunny.palco.roteiro;
bunny.guarda({
// The cloth goes, the crockery stays, and so does not his bow tie
async h151(){
 const me2=pc('m r-30,-30,60,4,1|m r-26,-27,4,27|m r22,-27,4,27',{x:84}),to=pc('r M-32 -31H32V-12L26 -18 20 -12 14 -18 8 -12 2 -18 -4 -12 -10 -18 -16 -12 -22 -18 -32 -12Z|b@.8 r-32,-31,64,3',{x:84}),lo=[pc('b r-6,-12,12,12,2|-b2 M6 -9c5 0 5 6 0 6',{x:66,y:-31}),pc('#98bcff M-9 0C-12 -10 -6 -16 0 -16S12 -10 9 0Z|#98bcff o0,-17,2.500|-#98bcff/3 M9 -8l8 -5M-9 -10c-7 0 -7 8 0 8',{x:86,y:-31}),pc('b e0,-1.500,10,2|#e9b872 r-6,-8,12,6,2|r o0,-10,2.500',{x:106,y:-31})],gr=roupa('maos','a M0 -22L-11 -28V-15ZM0 -22L11 -28V-15Z|a o0,-21.500,3',{}),g2=pc('a M0 0L-11 -6V7ZM0 0L11 -6V7Z|a o0,.500,3',{x:0,y:-22,o:0});void me2;
 await R([[260,'olha'],[220,'leva'],[300,'encara desconfia'],[220,'olha abreO empurra leva'],[120,'puxa leva',{lean:-16,x:-40},()=>{to.vai({x:30,r:-8,sx:.6},130,'ease-in');lo.forEach((p,i)=>p.treme(8-i*2,460))}],[260,'recua b0',{lean:-6,a1:-70,a2:60},()=>{to.vai({x:-34,y:20,r:-70,s:.8},240,'ease-out',6);gr.poe({o:0});g2.poe({o:1});g2.vai({x:-38,y:-4,r:-260},300,'ease-in',22)}],[300,'firme pe b0 susto olha'],[420,'feliz EA DA encara'],[240,'abreO baixo peito'],[300,'olhaE susto b0'],[260,'encara cansa']])},
// Flicks the card: the coin drops in the glass, the card comes back as a peak for his hat
async h152(){
 const cp=pc('w@.35 M-12 -34H12L9 0H-9Z|-d1.500 M-12 -34L-9 0H9L12 -34',{x:78}),ca=pc('b r-18,-2.500,36,3,1|r r-14,-2,28,1.200',{x:78,y:-35}),mo=pc('a e0,0,7,2.500|#e0a526 e0,1,7,2.500|a e0,0,7,2.500',{x:78,y:-40}),ch=roupa('cabeca','z M-24 -60C-22 -84 22 -84 24 -60Z|b r-24,-64,48,4',{}),ab=roupa('cabeca','b r12,-63,36,4,1|r r16,-62,28,1.500',{o:0});void ch;
 await R([[240,'olha'],[240,'D',{a2x:-6}],[240,{a2x:-16,w2:.5,sq:.1}],[90,'D abreO firme',{a2x:22},()=>{ca.vai({x:150,y:-96,r:700},330,'ease-out');mo.vai({y:-4},260,'ease-in').fim.then(()=>{cp.treme(5,260);mo.treme(20,200);brilho(78,-10,3)})}],[300,'b0 baixoD'],[260,'feliz encara'],[200,'abreO cimaD',{},()=>{ca.poe({x:140,y:-110});ca.vai({x:30,y:-61,r:1440},300,'ease-in')}],[160,'susto',{hd:-7},()=>0],[240,'firme encara cima',{},()=>{ca.poe({o:0});ab.poe({o:1});ab.treme(14,260)}],[300,'DA feliz'],[160,'abreO b0 cara']])},
// The balloon car shoots away and parks backwards next to his paw
async h153(){
 const cr=pc('',{x:62,y:0}),co=cr.mais('r M-18 -8C-18 -14 -8 -14 -5 -20H8C12 -14 20 -14 20 -8V-5H-18Z|w M-3 -18H6L9 -13H-5Z|k o-10,-4,4.500|k o11,-4,4.500|d o-10,-4,1.800|d o11,-4,1.800'),ba=cr.mais('a M0 0C-4 -4 -10 -14 -24 -14S-42 -4 -42 0 -36 12 -24 12 -4 4 0 0Z|b@.5 e-30,-6,4,3',{x:-12,y:-18,s:.15,r:30});void co;
 const so=i=>[[170,'recua',{lean:-4,x:-6,f1x:0,m:.2,lk:18,ly:6}],[190,'agacha firme',{m:.6,lean:9,x:14,w1:.5,w2:.5,lk:18,ly:8},()=>ba.vai({s:[.45,.72,1][i],r:30},180,'ease-out')]];
 await R([[220,'olha DB'],...so(0),...so(1),...so(2),[200,'firme mudo abreO b0 susto'],[110,'D',()=>0]]);
 const jato=()=>{for(let i=0;i<6;i++)em(i*60,()=>{const p=pc('d@.8 o0,0,3',{x:cr.x-26,y:-12});p.vai({x:p.x-16,o:0,s:1.800},300).fim.then(()=>p.n.remove())})};jato();ba.vai({s:.3},600,'linear');cr.vai({x:176},420,'ease-in');
 await R([[300,'b0 olha',{lk:24,el:-16,er:-16}],[260,'DA cimaD feliz firme',{el:0,er:0}],[180,'abreO olha b0',{},()=>{cr.vai({x:60},560,'ease-out');ba.vai({s:.12},500)}],[300,{ly:12}],[220,'susto baixoD',{f2x:-14},()=>cr.treme(3,200)],[300,'firme pe queixo'],[260,'feliz encara b0']])},
// A ball of cotton lands where his tail is
async h154(){
 const ba=pc('t M-8 0L0 -16 8 0Z',{x:84}),al=pc('m r-34,-2,64,4,2|t M-38 -10C-38 -2 -24 -2 -24 -10Z',{x:84,y:-16,r:-14}),al2=pc('#d5e0ef o0,1,7|b o-4,0,4.500|b o4,1,4.500|b o0,-4,5',{x:53,y:-18});void ba;
 await R([[220,'olha baixoD'],[200,'D',{},()=>al.vai({r:-20},180)],[200,'queixo',{},()=>al.vai({r:-14},180)],[220,'firme leva DA'],[130,'D agacha',{a2x:36,a2:70},()=>{al.vai({r:24},100,'ease-out');al2.vai({x:20,y:-150,r:300},480,'ease-out')}],[300,'firme b0 cimaD'],[220,'cima']]);vira(-150,260);
 al2.vai({x:4,y:-12,r:700},420,'ease-in');await R([[300,'cima'],[160,'agacha susto',{tail:1.800},()=>0]]);al2.treme(16,260);
 await R([[260,'firme encara',{tail:.8}],[220,{tail:1.600,x:10}],[220,{tail:.8,x:-10}]]);vira(0,260);em(120,()=>al2.vai({o:0},120));await R([[260,'firme pe olha'],[420,'feliz encara',{hd:6}],[160,'abreO cara b0']])},
// Tug of war against a snail that has not noticed
async h155(){
 const co=pc('-y3 M0 0H120',{x:34,y:-28}),sn=pc('#e8cfa5 M14 0C14 -4 6 -4 -4 -4 -8 -4 -8 -10 -12 -10S-16 -2 -10 0Z|-#e8cfa5/1.200 M-12 -9l-1 -6M-14 -8l-4 -5|z o3,-10,8|-#2b4f9e/1.500 M3 -10C0 -12 -2 -8 2 -6 7 -5 9 -11 5 -14|-y2.500 M3 -18C-2 -22 -8 -26 -20 -28',{x:176,sx:1,o:0}),p=(a)=>({a1:80,a1x:76,a1y:14,a2:84,a2x:10,...a});
 await R([[240,'olha',p({})],[220,'puxa',p({lean:-14,x:-30,f2x:20}),()=>co.vai({x:26},210)],[260,{lean:-18,x:-40,w1:1,w2:1,sq:.4},()=>co.treme(1,260)],[240,'firme abreO',p({lean:6,x:18}),()=>co.vai({x:40},220)],[240,'puxa cansa',p({lean:-18,x:-44}),()=>co.vai({x:22},220)],[200,{lean:-20,sq:.5}]]);
 sn.poe({o:1});sn.vai({x:126},1500,'linear').onda(u=>({sx:1+.1*sin(u*5)}),1500);co.vai({sx:.62,x:30},1500,'linear');
 await R([[300,'abreO firme olha',p({es:1})],[300,'susto'],[460,{}],[300,'encara desconfia',p({hd:4})],[300,'olha b0 abreO',{},()=>co.vai({y:-4,sy:1},260,'ease-in')],[260,'DB feliz',{},()=>sn.vai({x:112},600,'linear')],[200,'encara b0 abreO']])},
// A pencil stands on its point; a ladybird comes to see
async h156(){
 const ta=pc('m r-24,-4,48,4,1|t r-2,-24,4,22|t r-8,-26,16,3,1',{x:82}),la=pc('a r-3,-52,6,42|s r-3,-58,6,7,2|d r-3,-53,6,3|#e9cfa0 M-3 -10H3L0 0Z|k M-1 -3.200H1L0 0Z|-d1.800 M-1 -24C-14 -22 -24 -10 -24 4M1 -24C14 -22 24 -10 24 4|n o-24,7,5|n o24,7,5',{x:82,y:-27,r:0,o:0}),jo=pc('r M-6 0C-6 -8 6 -8 6 0Z|k M4 0c0 -4 5 -4 4 0Z|k o-2,-2.500,1|k o1.500,-4,1|k o2,-1.500,.9|-r1 M-2 -6l-3 -4M1 -6l3 -4',{x:150,y:-120,o:0});void ta;
 await R([[220,'olha'],[200,'DC cimaD',()=>la.vai({o:1},120)],[260,'desconfia',{a2:130},()=>la.vai({r:9},250)],[240,{a2:138},()=>la.vai({r:-7},230)],[300,'firme abreO',{a2:132},()=>la.vai({r:2},260)],[240,'b0 recua',{},()=>la.vai({r:0},200)],[300,'boca olha',{},()=>la.onda(u=>({r:3*sin(u)*(1-u)}),600)],[500,'b0 cimaD firme pe',{},()=>{jo.poe({o:1});jo.vai({x:82,y:-84},480,'ease-in-out',-14).onda(u=>({y:4*sin(u*3)}),480)}],[260,'susto',{},()=>{la.onda(u=>({r:11*sin(u*1.500)*(1-u)}),900);jo.onda(u=>({x:-11*sin(u*1.500)*(1-u)}),900)}],[420,'agacha',{a1:-70,a2:70}],[360,'firme b0 feliz encara'],[160,'abreO']])},
// Where the two lines cross, there is the point of balance
async h157(){
 const f=pc('',{x:82,y:-92}),fo=f.mais('v M-14 -6C-4 -14 4 0 18 -8 30 -2 20 14 26 26 12 40 4 24 -10 34 -26 28 -14 12 -24 4 -24 -2 -18 -4 -14 -6Z',{}),l1=fo.mais('-p1.500 M-12 -4L12 30',{o:0}),l2=fo.mais('-p1.500 M20 -4L-12 30',{o:0}),pr=f.mais('r o0,0,3',{}),fi=pc('-y1.200 M0 0V46|n o0,48,3.500',{x:82,y:-92}),po2=fo.mais('a o3.500,14,3.500',{s:0});fo.poe({x:12,y:4,r:0});
 await R([[260,'L olha'],[260,'DC cimaD',{},()=>fo.treme(10,260)],[260,'firme D',{a2:118},()=>l1.risca(240)],[320,'leva',{},()=>fo.vai({x:-18,y:8,r:64},300,'ease-in-out')],[260,'D',{a2:100},()=>{fo.treme(8,260);l2.risca(240)}],[260,'b0 queixo',()=>{fi.some(120);pr.some(120);po2.vai({s:1},200,'ease-out')}],[300,'susto firme'],[300,'DA olha abreO',{a2:174,a2x:18},()=>{const r0=0;fo.vai({r:r0,x:-58,y:-10},290,'ease-in-out',10)}],[520,'cimaD',{a2:176,a2x:18},()=>fo.onda(u=>({r:9*sin(u)}),520)],[420,'encara feliz',{a1:-80},()=>fo.onda(u=>({r:-6*sin(u)}),420)],[160,'abreO b0']])},
// A narrow base: open its feet and everything calms down
async h158(){
 const b2=pc('m r-12,-5,24,5,2|t M-3 -5H3L4 -14H-4Z|m r-16,-18,32,5,2',{}),l1=pc('m r-18,-4,20,4,2',{x:-8,sx:.3}),l2=pc('m r-2,-4,20,4,2',{x:8,sx:.3}),ba=(g,x)=>({lean:g,x:-x,a1:g>0?-130:-60,a2:g>0?60:130,hd:-g*.6,f1y:0,f2y:0});
 eu({y:-18},300,'ease-out',18);await R([[300,'salta encara'],[120,'neutro',{sq:.3,f1x:26,f2x:-26}]]);
 const t2=(g,ms)=>{[b2].forEach(p=>p.vai({r:g},ms));eu({r:g*.6},ms)};
 await R([[230,'susto',ba(13,14),()=>t2(7,230)],[230,ba(-14,-16),()=>t2(-9,230)],[220,ba(16,18),()=>t2(10,220)],[200,ba(-12,-12),()=>t2(-7,200)],[220,'firme baixo',{a1:-90,a2:90},()=>t2(0,200)],[240,'desconfia']]);
 l1.vai({x:-13,sx:1},200,'ease-out');l2.vai({x:13,sx:1},200,'ease-out');
 await R([[240,'abreO agacha b0',{f1x:0,f2x:0},()=>po(0,-2,5)],[300,'firme encara',{a1y:-6,a2y:-6,m:.3}],[420,'cansa mudo',{a1y:8,a2y:8}],[360,'feliz abre',{es:1,el:0,er:0,hy:0,sq:0}],[160,'b0 abreO']]);eu({y:0,r:0},230,'ease-in',10);await R([[230,'salta'],[140,'chao']])},
// On a stool: arms in, faster; an ear is the brake
async h159(){
 const bq=pc('n r-2.500,-14,5,14|n M-14 0L0 -6 14 0Z|r r-18,-18,36,6,3|-b1.500 M-12 -15h4M6 -15h4',{}),ve=()=>{for(const s of [-1,1]){const l=pc('-w1.800@.8 M-30 0Q0 10 30 0',{y:-34-s*16,sx:s});l.onda(u=>({sx:cos(u),o:1-u}),420).some(420)}};
 eu({y:-18},280,'ease-out',16);await R([[280,'salta encara'],[140,'neutro',{sq:.25}],[200,'abre firme feliz']]);
 const G=(a,ms)=>bunny.yaw(a*bunny.palco.roteiro.d,ms);G(360,760);bq.onda(u=>({sx:1-.1*Math.abs(sin(u*2))}),760);await R([[760,'abreO',{el:-14,er:14}]]);
 bunny.yaw(0,1);G(1080,820);ve();em(300,ve);await R([[160,'peito susto',{el:4,er:-4,sq:-.1}],[660,{w1:.3,w2:.3}]]);bunny.yaw(0,1);G(360,520);await R([[520,'b0',{el:-10,er:88},()=>orelha(2,{sy:1.250},160)]]);bunny.yaw(0,1);orelha(2,{sy:1},200);
 await R([[200,'firme abreO',{er:60,el:0,lean:6}],[160,{er:0,lean:-6}],[160,{lean:5,hd:8}],[160,{lean:-4,hd:-8}],[300,'firme encara cansa']]);eu({y:0},230,'ease-in',10);await R([[230,'salta abreO'],[140,'chao']])},
// With a heel on the wall he cannot bend: the ear does the job
async h160(){
 const pa=pc('#54658a r-14,-96,14,96,1|-#3c4a69/1 M-14 -80H0M-14 -64H0M-14 -48H0M-14 -32H0M-14 -16H0M-7 -96V-80M-7 -64V-48M-7 -32V-16',{x:-26,atras:true}),fl=pc('-g2 M0 0C2 -8 -1 -12 0 -18|g M0 -5C5 -10 9 -7 7 -4 4 -2 2 -3 0 -5Z|s o-5,-20,4|s o5,-20,4|s o0,-25,4|s o0,-15,4|a o0,-20,3',{x:52});void pa;
 await R([[240,'encara',{f1x:-16}],[240,'olha baixoD'],[260,'DB',{a2x:20,a2:60,lean:6,x:6}],[200,{lean:16,x:30},()=>0],[180,'susto',{lean:22,x:44,a1:-150,f1y:20}],[220,'firme recua b0',{f1y:0,f1x:-16,x:-10}],[300,'desconfia encara'],[260,'DB olha baixoD',{a2x:26,a2:56,lean:9,x:10}],[220,{w1:1,w2:1,a2x:34}],[240,'firme b0 abreO encara'],[220,'cima',{er:8}]]);
 orelha(2,{r:98,sy:1.450},320,'ease-in-out');await R([[320,'baixoD',{hd:12,hy:16,lean:5,x:6}],[140,{hd:15,hy:22},()=>fl.treme(10,140)]]);orelha(2,{r:34,sy:1.100},300,'ease-in-out');fl.vai({x:44,y:-62,r:30},300,'ease-in-out',8);
 await R([[300,'firme encara susto',{hy:0,hd:0}],[260,'DC feliz',{},()=>0],[300,{a2:120},()=>{fl.vai({x:34,y:-30,r:10},280)}],[160,'abreO b0']])}
});
}
