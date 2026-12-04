/* ===== Med chem · ชุดที่ 1 · ยาต้านแบคทีเรียกลุ่ม beta-lactam และผนังเซลล์ ===== */
(function(){
const E=MCE,{M,add,bond,dbl,ar,sat,sub,ringFrom,ringFromRing,poly,txt,fit,draw,penam,XF,RING}=E;

/* ---------- 1. แกน penicillin ทีละขั้น ---------- */
FIG.abPen={title:'แกน penicillin ประกอบขึ้นทีละส่วน',h:310,
 steps:['วงสี่เหลี่ยม beta-lactam','เติมวงห้าเหลี่ยม thiazolidine','เติม side chain','จุดที่ถูกโจมตี'],
 body:()=>{
  const v=XF([[230,120],[290,120],[290,180,'N','--blue'],[230,180],[178,206,'O','--bad'],
   [348,100,'S','--saf'],[392,146],[354,196],[404,238,'COOH','--ink2'],[448,116,'CH₃','--ink2'],[448,180,'CH₃','--ink2'],
   [178,94,'NH','--blue'],[134,120],[134,174,'O','--bad'],[88,94,'R','--violet']],1,45,36);
  const mk=(bs,hi,hc)=>{const m=M();m.v=v;m.b=[];bs.forEach(b=>m.b.push(b));if(hi)m.hi=[hi.concat([hc])];return draw(m)};
  const key=(x,c,t)=>'<rect x="'+x+'" y="14" width="13" height="13" rx="3" style="fill:var('+c+');stroke:var('+c.replace('-soft','')+');stroke-width:1.5"/>'+T(x+19,26,t,{s:13,w:700,c:c.replace('-soft','')});
  let b='';
  b+=G(0,mk([[0,1],[1,2],[2,3],[3,0],[3,4,2,-1]],[0,1,2,3],'--bad-soft')+key(60,'--bad-soft','beta-lactam ring'));
  b+=G(1,mk([[1,5],[5,6],[6,7],[7,2],[7,8],[6,9],[6,10]],[1,5,6,7,2],'--blue-soft')+key(248,'--blue-soft','thiazolidine ring'));
  b+=G(2,mk([[0,11],[11,12],[12,13,2,1],[12,14]])+key(448,'--violet-soft','side chain (R)'));
  b+=G(3,'<circle cx="'+((v[2][0]+v[3][0])/2).toFixed(1)+'" cy="'+v[2][1].toFixed(1)+'" r="30" style="fill:none;stroke:var(--bad);stroke-width:3;stroke-dasharray:6 5"/>'
   +T(320,300,'พันธะ C–N ตรงนี้คือจุดที่ PBP จับ และ beta-lactamase ตัด',{s:13.5,w:700,a:'middle',c:'--bad'}));
  return b}};

/* ---------- 2. R ของ penicillin 6 ตัว ---------- */
FIG.abPenR={title:'เปลี่ยนแค่ R ได้ยาคนละตัว',h:576,
 steps:['Penicillin G','Penicillin V','Ampicillin','Amoxicillin','Cloxacillin','Ticarcillin'],
 body:()=>{
  const names=['Penicillin G','Penicillin V','Ampicillin','Amoxicillin','Cloxacillin','Ticarcillin'];
  const note=['ฉีดเท่านั้น','ทนกรด กินได้','คลุมแกรมลบ','ดูดซึมดีที่สุด','ทนเอนไซม์','คลุม Pseudomonas'];
  const pos=[[18,52],[330,52],[18,220],[330,220],[18,388],[330,388]];
  function frag(k,X,Y){
   const m=M(),BL=27,RR=29;
   const N=add(m,[[X,Y,'N','--blue']]);
   const C=add(m,[[X+BL,Y-15]]);bond(m,N,C);
   const O=add(m,[[X+BL,Y-15-30,'O','--bad']]);dbl(m,C,O,X+BL+40,Y-15);
   if(k===0){const A=add(m,[[X+2*BL,Y]]);bond(m,C,A);ringFrom(m,A,0.55,6,RR)}
   if(k===1){const A=add(m,[[X+2*BL,Y,'O','--agar']]);bond(m,C,A);
    const B=add(m,[[X+3*BL,Y-15]]);bond(m,A,B);ringFrom(m,B,0.55,6,RR)}
   if(k===2||k===3){const A=add(m,[[X+2*BL,Y]]);bond(m,C,A);
    const n2=add(m,[[X+2*BL,Y+36,'NH₂','--violet']]);bond(m,A,n2);
    const r=ringFrom(m,A,-0.5,6,RR);
    if(k===3)sub(m,r.o,r.cx,r.cy,3,26,'OH','--violet')}
   if(k===4){const r=ringFrom(m,C,-0.45,5,32,{2:['O','--agar'],3:['N','--blue']});
    sub(m,r.o,r.cx,r.cy,1,34,'CH₃','--ink2');
    const p=ringFromRing(m,r.o,r.cx,r.cy,4,6,27);
    sub(m,p.o,p.cx,p.cy,3,22,'Cl','--saf')}
   if(k===5){const A=add(m,[[X+2*BL,Y]]);bond(m,C,A);
    const co=add(m,[[X+2*BL,Y+36,'COOH','--violet']]);bond(m,A,co);
    ringFrom(m,A,-0.5,5,27,{2:['S','--saf']})}
   return m}
  let b='';
  for(let k=0;k<6;k++){
   const cx=pos[k][0],cy=pos[k][1];
   b+=G(k,'<rect x="'+cx+'" y="'+cy+'" width="292" height="156" rx="13" style="fill:var(--surface2);stroke:var(--line)"/>'
    +T(cx+12,cy+22,names[k],{s:14,w:700,c:'--violet'})
    +T(cx+280,cy+22,note[k],{s:12,w:700,a:'end',c:'--ink2'})
    +draw(fit(frag(k,0,0),cx+14,cy+32,264,116)));
  }
  b+=G(0,T(320,562,'ทุกตัวใช้แกน penicillin เดิม ต่างกันแค่ส่วนที่วาดนี้ ซึ่งต่อกับ NH ของแกน',{s:13,w:700,a:'middle',c:'--ink2'}));
  return b}};

/* ---------- 3. cephalosporin core + R1 R2 ---------- */
FIG.abCeph={title:'แกน cephalosporin และสองตำแหน่งที่ดัดแปลง',h:334,
 steps:['แกน: วง 4 + วง 6','R1 คุมขอบเขตเชื้อ','R2 คุมเภสัชจลนศาสตร์'],
 body:()=>{
  const v=XF([[220,120],[280,120],[280,180,'N','--blue'],[220,180],[172,206,'O','--bad'],
   [332,90,'S','--saf'],[384,120],[384,180],[332,210],
   [168,94,'NH','--blue'],[124,120],[124,174,'O','--bad'],[80,94,'R₁','--violet'],
   [436,210,'R₂','--agar'],[332,262,'COOH','--ink2']],1,55,34);
  const mk=bs=>{const m=M();m.v=v;m.b=bs;return draw(m)};
  let b='';
  b+=G(0,'<polygon points="'+[0,1,2,3].map(i=>v[i][0].toFixed(1)+','+v[i][1].toFixed(1)).join(' ')+'" style="fill:var(--bad-soft)"/>'
   +'<polygon points="'+[1,5,6,7,8,2].map(i=>v[i][0].toFixed(1)+','+v[i][1].toFixed(1)).join(' ')+'" style="fill:var(--ok-soft)"/>'
   +mk([[0,1],[1,2],[2,3],[3,0],[3,4,2,-1],[1,5],[5,6],[6,7,2,1],[7,8],[8,2],[8,14]])
   +T(300,320,'วง 6 เหลี่ยม dihydrothiazine — ทนเอนไซม์กว่าวง 5 ของ penicillin',{s:13,w:700,a:'middle',c:'--ok'}));
  b+=G(1,mk([[0,9],[9,10],[10,11,2,1],[10,12]])
   +T(140,76,'R₁ · กำหนดว่าคลุมเชื้ออะไร',{s:12.5,w:700,a:'middle',c:'--violet'}));
  b+=G(2,mk([[7,13]])+T(500,266,'R₂ · กำหนดค่าครึ่งชีวิตและพิษ',{s:12.5,w:700,a:'middle',c:'--agar'}));
  return b}};

/* ---------- 4. หมู่ที่ R1 R2 ที่ออกสอบ ---------- */
FIG.abCephR={title:'สามหมู่บน cephalosporin ที่ออกสอบบ่อย',h:290,
 steps:['aminothiazole · NMTT · pyridinium'],
 body:()=>{
  const m=M();
  /* 2-aminothiazole */
  const t1=ar(m,5,108,116,36,0,{0:['S','--saf'],2:['N','--blue']});
  sub(m,t1,108,116,1,30,'NH₂','--violet');
  txt(m,108,200,'Aminothiazole (R₁)',13.5,'--violet');
  txt(m,108,222,'เพิ่มฤทธิ์ต่อแกรมลบ',12.5,'--ink2');
  txt(m,108,242,'รุ่น 3 ขึ้นไปแทบทุกตัวมี',12.5,'--ink2');
  /* NMTT */
  const t2=ar(m,5,320,116,36,0,{1:['N','--blue'],2:['N','--blue'],3:['N','--blue'],4:['N','--blue']});
  sub(m,t2,320,116,0,30,'S','--saf');
  sub(m,t2,320,116,4,30,'CH₃','--ink2');
  txt(m,320,200,'NMTT (R₂)',13.5,'--bad');
  txt(m,320,222,'เลือดออกง่าย + disulfiram-like',12.5,'--bad');
  txt(m,320,242,'cefoperazone cefamandole cefotetan',12,'--ink2');
  /* pyridinium */
  ar(m,6,530,116,36,0,{0:['N⁺','--ok']});
  txt(m,530,200,'Pyridinium (R₂)',13.5,'--ok');
  txt(m,530,222,'ประจุบวก + COO⁻ = zwitterion',12.5,'--ink2');
  txt(m,530,242,'cefepime ผ่าน porin ได้เร็ว',12.5,'--ink2');
  txt(m,320,278,'ทั้งสามหมู่นี้ต่ออยู่บนแกน cephalosporin ที่ตำแหน่ง R₁ หรือ R₂',13,'--ink2');
  return draw(m)}};

/* ---------- 5. carbapenem ---------- */
FIG.abCarba={title:'Carbapenem — ทำไม imipenem ต้องมีคู่หู',h:300,
 steps:['imipenem เทียบ meropenem'],
 body:()=>{
  const m=M();
  const mk=(ox,c)=>{const v=XF([[220,120],[280,120],[280,180,'N','--blue'],[220,180],[176,206,'O','--bad'],
    [338,96,''],[384,142],[336,196],[336,250,'COOH','--ink2'],[176,94,'OH','--violet'],[430,166,'R','--agar']],0.62,ox,40);
   const o=add(m,v);
   [[0,1],[1,2],[2,3],[3,0],[1,5],[5,6],[6,7],[7,2],[7,8],[0,9],[6,10]].forEach(p=>bond(m,o+p[0],o+p[1]));
   m.b.push([o+3,o+4,2,-1]);dbl(m,o+5,o+6,m.v[o+7][0],m.v[o+7][1]);
   poly(m,[o,o+1,o+2,o+3],'--bad-soft');
   return o};
  const a=mk(40);
  txt(m,170,66,'Imipenem',15,'--bad');
  txt(m,170,236,'ไม่มี methyl ที่ C1',12.5,'--ink2');
  txt(m,170,258,'ถูก DHP-1 ที่ไตย่อย',12.5,'--bad');
  txt(m,170,280,'ต้องให้คู่กับ cilastatin',12.5,'--bad');
  const b=mk(360);
  const me=add(m,[[360+280*0.62+34,40+120*0.62-26,'CH₃','--ok']]);bond(m,b+1,me);
  m.hi.push([b+1,me,'--ok-soft']);
  txt(m,490,66,'Meropenem',15,'--ok');
  txt(m,490,236,'มี 1β-methyl บังไว้',12.5,'--ink2');
  txt(m,490,258,'ทน DHP-1 ได้เอง',12.5,'--ok');
  txt(m,490,280,'ให้เดี่ยวได้ · doripenem ertapenem ก็มี',12,'--ink2');
  return draw(m)}};

/* ---------- 6. clavulanic acid ---------- */
FIG.abBLBI={title:'Clavulanic acid — เหยื่อล่อที่หน้าตาคล้ายยา',h:280,
 steps:['เทียบกับแกน penicillin'],
 body:()=>{
  const m=M();
  const v1=XF([[220,120],[280,120],[280,180,'N','--blue'],[220,180],[176,206,'O','--bad'],
   [338,96,'S','--saf'],[384,142],[336,196],[336,250,'COOH','--ink2']],0.68,30,36);
  const o=add(m,v1);
  [[0,1],[1,2],[2,3],[3,0],[1,5],[5,6],[6,7],[7,2],[7,8]].forEach(p=>bond(m,o+p[0],o+p[1]));
  m.b.push([o+3,o+4,2,-1]);poly(m,[o,o+1,o+2,o+3],'--bad-soft');
  txt(m,190,60,'แกน penicillin',14.5,'--blue');
  txt(m,190,236,'วง 5 เหลี่ยมมีกำมะถัน',12.5,'--ink2');
  const v2=XF([[220,120],[280,120],[280,180,'N','--blue'],[220,180],[176,206,'O','--bad'],
   [338,96,'O','--agar'],[384,142],[336,196],[336,250,'COOH','--ink2'],[438,142]],0.68,330,36);
  const p=add(m,v2);
  [[0,1],[1,2],[2,3],[3,0],[1,5],[5,6],[6,7],[7,2],[7,8]].forEach(q=>bond(m,p+q[0],p+q[1]));
  m.b.push([p+3,p+4,2,-1]);dbl(m,p+6,p+9,m.v[p+7][0],m.v[p+7][1]);
  poly(m,[p,p+1,p+2,p+3],'--bad-soft');
  txt(m,500,60,'Clavulanic acid',14.5,'--agar');
  txt(m,500,236,'เปลี่ยน S เป็น O และมีพันธะคู่ยื่นออก',12.5,'--ink2');
  txt(m,320,272,'หน้าตาใกล้พอให้ beta-lactamase เข้าจับ แต่จับแล้วถอนไม่ออก เอนไซม์จึงถูกทำลายแทนตัวยาจริง',13,'--ink');
  return draw(m)}};

/* ---------- 7. vancomycin ---------- */
FIG.abVanco={title:'Vancomycin จับคนละที่กับ beta-lactam',h:300,
 steps:['beta-lactam จับเอนไซม์','vancomycin จับตัวสารตั้งต้น'],
 body:()=>{
  let b='';
  b+=G(0,R(40,70,250,80,'--blue-soft',{sc:'--blue'})+T(165,104,'Beta-lactam',{s:15,w:700,a:'middle',c:'--blue'})
   +T(165,130,'จับที่ตัวเอนไซม์ PBP',{s:13,a:'middle',c:'--ink2'})
   +R(40,176,250,96,'--surface',{sc:'--line'})
   +T(165,204,'เชื้อดื้อโดย',{s:12.5,w:700,a:'middle',c:'--ink2'})
   +T(165,228,'สร้าง beta-lactamase',{s:12.5,a:'middle',c:'--bad'})
   +T(165,250,'หรือเปลี่ยน PBP (MRSA)',{s:12.5,a:'middle',c:'--bad'}));
  b+=G(1,R(350,70,250,80,'--ok-soft',{sc:'--ok'})+T(475,104,'Vancomycin',{s:15,w:700,a:'middle',c:'--ok'})
   +T(475,130,'จับที่ปลาย D-ala-D-ala',{s:13,a:'middle',c:'--ink2'})
   +R(350,176,250,96,'--surface',{sc:'--line'})
   +T(475,204,'เชื้อดื้อโดย',{s:12.5,w:700,a:'middle',c:'--ink2'})
   +T(475,228,'เปลี่ยนปลายเป็น D-ala-D-lac',{s:12.5,a:'middle',c:'--bad'})
   +T(475,250,'(VRE) · beta-lactamase ไม่มีผล',{s:12.5,a:'middle',c:'--ink2'}));
  b+=G(1,T(320,292,'คนละเป้าหมาย จึงไม่แพ้ข้ามกัน และใช้แทนกันได้เมื่อเชื้อดื้ออีกฝั่ง',{s:13,w:700,a:'middle',c:'--ink'}));
  return b}};

/* ---------- แทรกเป็นขั้นของบท ---------- */
try{
 const L=LESSONS.find(x=>x.id==='mchem');
 if(L&&!L.steps.some(s=>s.t.indexOf('beta-lactam และยาที่ผนังเซลล์')>=0)){
  const i=L.steps.findIndex(s=>s.t.indexOf('ตัวอย่างเวอร์ชันวาดใหม่')===0);
  if(i>=0)L.steps.splice(i,1);
  L.steps.unshift({
   t:'วาดใหม่ · beta-lactam และยาที่ผนังเซลล์',
   key:'beta-lactam = amide ในวง 4 เหลี่ยม มุมพันธะถูกบีบจาก 109° เหลือ 90° จึงเครียดและพร้อมเปิดวง • ยาเลียนแบบ D-ala-D-ala ทำให้ PBP จับผิดตัวแล้วถูกล็อกถาวร • beta-lactamase ตัดพันธะ C–N จุดเดียวกัน • R ของ penicillin: เติม -O- ทนกรดกินได้ (penV), เติม -NH2 คลุมแกรมลบ (ampicillin), เติม -NH2 และ -OH ดูดซึมดีสุด (amoxicillin), isoxazolyl บังเอนไซม์ใช้กับ S. aureus (cloxacillin), thienyl-COOH คลุม Pseudomonas (ticarcillin) • cephalosporin ใช้วง 6 dihydrothiazine มี R1 คุมเชื้อ R2 คุม PK; aminothiazole เพิ่มแกรมลบ, NMTT ทำเลือดออกและ disulfiram-like, pyridinium ทำให้ cefepime เป็น zwitterion • imipenem ไม่มี 1β-methyl จึงถูก DHP-1 ย่อย ต้องคู่กับ cilastatin • clavulanic acid เปลี่ยน S เป็น O เป็นเหยื่อล่อ • vancomycin จับ D-ala-D-ala จึงไม่แพ้ข้ามกับ beta-lactam และ VRE ดื้อโดยเปลี่ยนเป็น D-ala-D-lac',
   body:
    HOOK('ชุดที่ 1','โครงสร้างในขั้นนี้วาดขึ้นใหม่ทั้งหมด ไม่ใช่ภาพสไลด์ · กดปุ่มขั้นใต้รูปเพื่อดูทีละส่วน')+
    SEC('ทำไมวงสี่เหลี่ยมถึงเป็นอาวุธ')+
    P('คาร์บอนชอบมุมพันธะราว <b>109°</b> แต่วงสี่เหลี่ยมบังคับให้เหลือ <b>90°</b> โมเลกุลจึงอยู่ในสภาพ<b>เครียด</b> พร้อมเปิดวงทันทีที่มีอะไรมาแตะ')+
    P('แบคทีเรียสร้างผนังเซลล์โดยให้ <b>transpeptidase (PBP)</b> ไปจับปลายสาย <b>D-ala-D-ala</b> แล้วเชื่อมสายเข้าด้วยกัน · วง beta-lactam มี<b>รูปร่างใกล้เคียง D-ala-D-ala</b> เอนไซม์จึงจับผิดตัว พอจับแล้ววงที่เครียดอยู่ก็เปิดออกและ<b>ล็อกเอนไซม์ไว้ถาวร</b> ผนังเซลล์สร้างต่อไม่ได้ เชื้อจึงแตกตาย')+
    F('abPen')+
    WHY('เซลล์คนไม่มีผนังเซลล์และไม่มี PBP ยากลุ่มนี้จึงแทบไม่มีพิษโดยตรง ปัญหาหลักคือ<b>การแพ้</b> ไม่ใช่ความเป็นพิษ')+
    SEC('เปลี่ยนแค่ R ได้ยาคนละตัว')+
    P('แกนกลางของ penicillin ทุกตัว<b>เหมือนกันหมด</b> สิ่งที่ต่างคือ <b>R</b> ตัวเดียว และ R นี่เองที่ตัดสินว่า<b>กินได้ไหม คลุมเชื้ออะไร ทนเอนไซม์แค่ไหน</b>')+
    F('abPenR')+
    EXBM('อ่าน R ให้ออก',TB(['เติมอะไรที่ R','ได้อะไร','ตัวอย่าง'],[
     ['<b>ไม่เติมอะไร</b> (benzyl)','ถูกกรดในกระเพาะทำลาย <b>ต้องฉีด</b>','Penicillin G'],
     ['<b>-O- คั่น</b>','ดึงอิเล็กตรอนออกจากวง beta-lactam ทำให้<b>ทนกรด กินได้</b>','Penicillin V'],
     ['<b>-NH₂</b>','มีประจุบวก ผ่านช่อง porin ของแกรมลบได้ <b>คลุมกว้างขึ้น</b>','Ampicillin'],
     ['<b>-NH₂ + -OH</b>','ดูดซึมดีขึ้นอีก <b>BA ราว 80%</b> จึงเป็นตัวเลือกแรกของยากิน','Amoxicillin'],
     ['<b>วง isoxazolyl ที่เกะกะ</b>','<b>บังไม่ให้ beta-lactamase เข้า</b> ใช้กับ S. aureus แต่ไม่คลุมแกรมลบ','Cloxacillin'],
     ['<b>thienyl + COOH</b>','ประจุลบเพิ่ม <b>คลุม Pseudomonas</b>','Ticarcillin · Piperacillin']]))+
    MN('เติมออกซิเจน เติมอะมิโน','<b>-O- → ทนกรด กินได้</b> · <b>-NH₂ → คลุมแกรมลบ</b> · <b>-NH₂ + -OH → ดูดซึมดีสุด</b> · <b>หมู่ใหญ่เกะกะ → ทนเอนไซม์</b>')+
    SEC('cephalosporin: ขยายวงแล้วได้ที่ดัดแปลงเพิ่ม')+
    P('เปลี่ยนวง 5 เหลี่ยมเป็น<b>วง 6 เหลี่ยม dihydrothiazine</b> ได้สองอย่างพร้อมกัน คือ<b>ทน beta-lactamase มากขึ้น</b> และมี<b>ตำแหน่งให้ดัดแปลง 2 จุด</b> แทนที่จะมีแค่จุดเดียว')+
    F('abCeph')+
    F('abCephR')+
    EXBM('แนวโน้มของรุ่น 1 ถึง 5',TB(['รุ่น','ตัวอย่าง','แนวโน้ม'],[
     ['<b>1</b>','cefazolin, cephalexin, cefadroxil','<b>แกรมบวกดี</b> แกรมลบน้อย'],
     ['<b>2</b>','cefuroxime, cefaclor, cefoxitin','แกรมลบเพิ่ม · cefoxitin คลุม<b>ไม่ใช้ออกซิเจน</b>'],
     ['<b>3</b>','ceftriaxone, cefotaxime, ceftazidime, cefixime','<b>แกรมลบดีมาก ผ่าน BBB ได้</b> · ceftazidime คลุม Pseudomonas'],
     ['<b>4</b>','cefepime','<b>zwitterion</b> คลุมทั้งสองฝั่ง ทน AmpC'],
     ['<b>5</b>','ceftaroline, ceftobiprole','<b>คลุม MRSA</b> เพราะจับ PBP2a ได้']])+
     P('<b>กฎรวม</b>: ยิ่งรุ่นสูง <b>แกรมลบยิ่งดี</b> แต่<b>แกรมบวกค่อยๆ ลด</b> จนถึงรุ่น 5 ที่ดึงกลับมา'))+
    TRAP('<b>NMTT</b> ไม่ได้มีทุกตัวของรุ่น 3 · ที่ต้องจำคือ <b>cefoperazone, cefamandole, cefotetan</b> ต้องเตือนผู้ป่วย<b>งดสุราระหว่างใช้และหลังหยุดยาราว 3 วัน</b> และเฝ้าระวังเลือดออก')+
    SEC('carbapenem และเหยื่อล่อ')+
    F('abCarba')+
    F('abBLBI')+
    EXBM('คู่ BLBI ที่ต้องจำ',UL([
     '<b>Amoxicillin / clavulanic acid</b> — ยากินคู่แรกที่นึกถึง',
     '<b>Ampicillin / sulbactam</b>',
     '<b>Piperacillin / tazobactam</b> — คลุม Pseudomonas และไม่ใช้ออกซิเจน',
     '<b>Cefoperazone / sulbactam</b>']))+
    SEC('vancomycin และ colistin: คนละเป้าหมาย')+
    P('<b>Vancomycin</b> ตัวใหญ่เกินกว่าจะผ่านเยื่อหุ้มชั้นนอกของแกรมลบ จึง<b>ใช้ได้กับแกรมบวกเท่านั้น</b> และมันไม่ได้จับเอนไซม์ แต่ไป<b>จับปลาย D-ala-D-ala ของสารตั้งต้น</b>โดยตรง')+
    F('abVanco')+
    P('<b>Colistin</b> เป็น cationic polypeptide ทำตัวเหมือนผงซักฟอกเจาะเยื่อหุ้มของ<b>แกรมลบ</b> เก็บไว้ใช้กับเชื้อดื้ออย่าง <b>Acinetobacter baumannii</b> · พิษหลักคือ<b>ไตแบบ ATN</b> และพิษต่อระบบประสาท')+
    TRAP('<b>Red man syndrome ไม่ใช่การแพ้ยา</b> แต่เป็นการที่ vancomycin กระตุ้น mast cell หลั่ง histamine โดยตรง เกิดหลังหยดยา 15–45 นาที · <b>แก้โดยหยดช้าลงและให้ antihistamine ไม่ต้องเปลี่ยนยา</b>')+
    RECAP([
     'beta-lactam เครียดเพราะมุมพันธะถูกบีบ และเลียนแบบ D-ala-D-ala',
     'beta-lactamase ตัดพันธะ C–N จุดเดียวกับที่ยาใช้ออกฤทธิ์',
     'R: -O- ทนกรด · -NH₂ คลุมแกรมลบ · -OH ดูดซึมดีขึ้น · หมู่ใหญ่ทนเอนไซม์',
     'cephalosporin วง 6 · R1 คุมเชื้อ R2 คุม PK · NMTT = เลือดออก + disulfiram-like',
     'cefepime เป็น zwitterion จาก pyridinium · รุ่น 5 คลุม MRSA',
     'imipenem ถูก DHP-1 ย่อย ต้องคู่กับ cilastatin · ตัวที่มี 1β-methyl ไม่ต้อง',
     'clavulanic acid เปลี่ยน S เป็น O เป็นเหยื่อล่อให้เอนไซม์',
     'vancomycin จับ D-ala-D-ala ใช้เฉพาะแกรมบวก · VRE เปลี่ยนเป็น D-ala-D-lac'])
  });
  if(typeof route==='function')route();
 }
}catch(e){console.error('mchem ab1 failed',e)}
})();
