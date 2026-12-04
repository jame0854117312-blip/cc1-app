/* ===== Med chem · ชุดที่ 2 · ยับยั้งการสร้างโปรตีนและกรดนิวคลิอิก ===== */
(function(){
const E=MCE,{M,add,bond,dbl,ar,sat,sub,ringFrom,ringFromRing,poly,txt,fit,draw,XF,RING}=E;
const at=(m,p)=>add(m,[[p[0],p[1]]]);

/* ---------- 1. 30s เทียบ 50s ---------- */
FIG.abRibo={title:'ไรโบโซมของแบคทีเรียเป็น 70s ของคนเป็น 80s',h:296,
 steps:['หน่วยเล็ก 30s','หน่วยใหญ่ 50s'],
 body:()=>{
  let b='';
  b+=G(0,R(36,54,254,92,'--saf-soft',{sc:'--saf'})+T(163,90,'30s · หน่วยเล็ก',{s:16,w:700,a:'middle',c:'--saf'})
   +T(163,116,'อ่านรหัสและจับคู่ tRNA',{s:13,a:'middle',c:'--ink2'})
   +R(36,158,254,112,'--surface',{sc:'--line'})
   +T(163,184,'Aminoglycoside',{s:14,w:700,a:'middle',c:'--ink'})
   +T(163,206,'อ่านรหัสผิด โปรตีนเพี้ยน · ฆ่าเชื้อ',{s:12.5,a:'middle',c:'--ink2'})
   +T(163,234,'Tetracycline',{s:14,w:700,a:'middle',c:'--ink'})
   +T(163,256,'บัง tRNA ไม่ให้เข้า · แค่ยับยั้ง',{s:12.5,a:'middle',c:'--ink2'}));
  b+=G(1,R(350,54,254,92,'--agar-soft',{sc:'--agar'})+T(477,90,'50s · หน่วยใหญ่',{s:16,w:700,a:'middle',c:'--agar'})
   +T(477,116,'ต่อสายกรดอะมิโนและปล่อยสาย',{s:13,a:'middle',c:'--ink2'})
   +R(350,158,254,112,'--surface',{sc:'--line'})
   +T(477,184,'Macrolide · Lincosamide',{s:14,w:700,a:'middle',c:'--ink'})
   +T(477,206,'อุดทางออกของสายโปรตีน',{s:12.5,a:'middle',c:'--ink2'})
   +T(477,234,'Chloramphenicol · Linezolid',{s:14,w:700,a:'middle',c:'--ink'})
   +T(477,256,'หยุดการเชื่อมพันธะเพปไทด์',{s:12.5,a:'middle',c:'--ink2'}));
  b+=G(1,T(320,288,'ยาที่จับ 50s อยู่ใกล้กัน จึงแย่งที่กัน ไม่ควรให้ macrolide ร่วมกับ clindamycin',{s:13,w:700,a:'middle',c:'--ink'}));
  return b}};

/* ---------- 2. tetracycline ---------- */
FIG.abTetra={title:'Tetracycline — สี่วงเรียงกัน และหน้าที่ใช้จับโลหะ',h:300,
 steps:['สี่วงเรียงต่อกัน','หมู่ออกซิเจนเรียงอยู่ขอบล่าง','โลหะมาเกาะตรงนี้'],
 body:()=>{
  const r=34,gap=r*Math.sqrt(3),cy=124,x0=168;
  const cen=i=>[x0+i*gap,cy];
  /* layer 0 : วงทั้งสี่ */
  const m0=M();
  for(let i=0;i<4;i++)(i===3?ar:sat)(m0,6,cen(i)[0],cy,r,0);
  /* layer 1 : หมู่แทนที่ */
  const m1=M();
  const put=(i,k,dist,lab,col)=>{const p=RING(6,cen(i)[0],cy,r,0)[k];
   const o=at(m1,p),dx=p[0]-cen(i)[0],dy=p[1]-cy,L=Math.hypot(dx,dy);
   const q=add(m1,[[p[0]+dx/L*dist,p[1]+dy/L*dist,lab,col]]);bond(m1,o,q)};
  put(0,0,28,'N(CH₃)₂','--violet');
  put(0,3,26,'OH','--bad');
  put(1,3,26,'O','--bad');
  put(2,3,26,'OH','--bad');
  put(3,3,26,'OH','--bad');
  put(3,0,26,'OH','--ink2');
  let b='';
  b+=G(0,draw(m0)+T(320,40,'วง A B C D เชื่อมกันเป็นแนวยาว · วง D เป็นอะโรมาติก',{s:13.5,w:700,a:'middle',c:'--ink2'}));
  b+=G(1,draw(m1)+T(320,246,'หมู่ออกซิเจนทั้งแถวหันมาอยู่ขอบล่างด้านเดียวกัน',{s:13.5,w:700,a:'middle',c:'--bad'}));
  b+=G(2,'<ellipse cx="274" cy="190" rx="168" ry="26" style="fill:none;stroke:var(--saf);stroke-width:3;stroke-dasharray:7 5"/>'
   +T(320,286,'Ca²⁺ Mg²⁺ Al³⁺ Fe²⁺ Zn²⁺ มาเกาะแถวนี้ กลายเป็นก้อนที่ดูดซึมไม่ได้',{s:13.5,w:700,a:'middle',c:'--saf'}));
  return b}};

/* ---------- 3. chloramphenicol ---------- */
FIG.abChlor={title:'Chloramphenicol — ต้องเป็น 1R,2R เท่านั้น',h:270,
 steps:['เฉพาะรูป 1R,2R ที่ออกฤทธิ์'],
 body:()=>{
  const m=M();
  const c1=add(m,[[268,120]]);
  const r=ringFrom(m,c1,Math.PI,6,34);
  sub(m,r.o,r.cx,r.cy,3,30,'NO₂','--saf');
  const oh=add(m,[[268,64,'OH','--violet']]);m.b.push([c1,oh,'w']);
  const c2=add(m,[[318,150]]);bond(m,c1,c2);
  const ch2=add(m,[[318,208,'OH','--violet']]);bond(m,c2,ch2);
  const n=add(m,[[368,120,'NH','--blue']]);m.b.push([c2,n,'w']);
  const cc=add(m,[[418,150]]);bond(m,n,cc);
  const oo=add(m,[[418,206,'O','--bad']]);dbl(m,cc,oo,458,150);
  const cl=add(m,[[468,120,'CHCl₂','--saf']]);bond(m,cc,cl);
  txt(m,268,42,'C1',13,'--violet');
  txt(m,338,150,'C2',13,'--violet');
  txt(m,320,246,'สองคาร์บอนนี้มีหมู่ต่างกันทั้งสี่ด้าน จึงมีไอโซเมอร์ 4 แบบ แต่มีแค่ 1R,2R ที่ฆ่าเชื้อได้',13,'--ink');
  return draw(m)}};

/* ---------- 4. macrolide 14 เทียบ 15 ---------- */
FIG.abMacro={title:'Erythromycin วง 14 เทียบ Azithromycin วง 15',h:320,
 steps:['Erythromycin','Azithromycin'],
 body:()=>{
  const mk=(n,cx,lab)=>{const m=M();const o=sat(m,n,cx,150,54,0,lab);return{m:m,o:o}};
  const e=mk(14,168,{0:['O','--bad']});
  sub(e.m,e.o,168,150,7,26,'O','--bad');
  sub(e.m,e.o,168,150,4,26,'OH','--violet');
  sub(e.m,e.o,168,150,10,26,'OH','--violet');
  const a=mk(15,472,{0:['O','--bad'],8:['N','--ok']});
  sub(a.m,a.o,472,150,4,26,'OH','--violet');
  let b='';
  b+=G(0,draw(e.m)+T(168,52,'Erythromycin · 14 อะตอม',{s:15,w:700,a:'middle',c:'--bad'})
   +T(168,252,'มี ketone ที่ตำแหน่ง 9',{s:12.5,w:700,a:'middle',c:'--ink2'})
   +T(168,272,'และ OH ที่ 6 กับ 12',{s:12.5,w:700,a:'middle',c:'--ink2'})
   +T(168,292,'เจอกรดแล้วพังทันที',{s:12.5,w:700,a:'middle',c:'--bad'}));
  b+=G(1,draw(a.m)+T(472,52,'Azithromycin · 15 อะตอม',{s:15,w:700,a:'middle',c:'--ok'})
   +T(472,252,'แทรกไนโตรเจนเข้าไปในวง',{s:12.5,w:700,a:'middle',c:'--ink2'})
   +T(472,272,'ไม่มี ketone ที่ 9 ให้ทำปฏิกิริยา',{s:12.5,w:700,a:'middle',c:'--ink2'})
   +T(472,292,'ทนกรดที่สุดในกลุ่ม',{s:12.5,w:700,a:'middle',c:'--ok'}));
  return b}};

/* ---------- 5. เส้นทางพังในกรด ---------- */
FIG.abMacroAcid={title:'ทำไม erythromycin ถึงปวดท้อง',h:250,
 steps:['ในกระเพาะ','ได้สารที่ไม่มีฤทธิ์','ทางแก้'],
 body:()=>{
  let b='';
  b+=G(0,R(26,70,170,96,'--surface',{sc:'--line'})
   +T(111,100,'Erythromycin',{s:14.5,w:700,a:'middle',c:'--ink'})
   +T(111,126,'6-OH และ 12-OH',{s:12.5,a:'middle',c:'--ink2'})
   +T(111,148,'จ่อ ketone ที่ 9 อยู่',{s:12.5,a:'middle',c:'--ink2'})
   +T(111,190,'เจอกรด pH 1–2',{s:13,w:700,a:'middle',c:'--saf'}));
  b+=G(1,T(214,120,'→',{s:28,w:700,a:'middle',c:'--muted'})
   +R(236,70,170,96,'--bad-soft',{sc:'--bad'})
   +T(321,100,'Spiroketal',{s:14.5,w:700,a:'middle',c:'--bad'})
   +T(321,126,'ไม่มีฤทธิ์ฆ่าเชื้อแล้ว',{s:12.5,a:'middle',c:'--ink2'})
   +T(321,148,'แต่ไปกระตุ้น motilin',{s:12.5,a:'middle',c:'--ink2'})
   +T(321,190,'ปวดท้อง คลื่นไส้ ถ่ายเหลว',{s:13,w:700,a:'middle',c:'--bad'}));
  b+=G(2,T(424,120,'→',{s:28,w:700,a:'middle',c:'--muted'})
   +R(446,70,170,96,'--ok-soft',{sc:'--ok'})
   +T(531,96,'ปิดตำแหน่งที่ว่องไว',{s:14,w:700,a:'middle',c:'--ok'})
   +T(531,120,'clarithromycin ปิด 6-OH',{s:12,a:'middle',c:'--ink2'})
   +T(531,140,'roxithromycin แปลง 9-ketone',{s:12,a:'middle',c:'--ink2'})
   +T(531,160,'azithromycin ขยายเป็นวง 15',{s:12,a:'middle',c:'--ink2'})
   +T(531,190,'ทนกรด ให้สั้นลงได้',{s:13,w:700,a:'middle',c:'--ok'}));
  b+=G(2,T(320,230,'ตัวที่ทนกรดจึงกินง่ายกว่า ให้วันละครั้ง และระคายกระเพาะน้อยลงมาก',{s:13,w:700,a:'middle',c:'--ink'}));
  return b}};

/* ---------- 6. quinolone ---------- */
FIG.abQuino={title:'Quinolone — สามตำแหน่งที่ทำให้ยาแรงขึ้น',h:330,
 steps:['แกน 4-quinolone','F ที่ 6 และ piperazine ที่ 7','หน้าที่จับโลหะ'],
 body:()=>{
  const r=36,gap=r*Math.sqrt(3),cy=150,xa=230,xb=xa+gap;
  const A=RING(6,xa,cy,r,0),B=RING(6,xb,cy,r,0);
  /* layer 0 */
  const m0=M();
  ar(m0,6,xa,cy,r,0);
  const ob=sat(m0,6,xb,cy,r,0,{3:['N','--blue']});
  m0.b.push([ob+5,ob+0,2,1]);
  const o4=add(m0,[[B[0][0],B[0][1]-30,'O','--bad']]);dbl(m0,ob+0,o4,B[0][0]+40,B[0][1]);
  const co=add(m0,[[B[1][0]+34,B[1][1]-16,'COOH','--violet']]);bond(m0,ob+1,co);
  /* layer 1 */
  const m1=M();
  const f=add(m1,[[A[5][0]-30,A[5][1]-18,'F','--agar']]);
  const a5=at(m1,A[5]);bond(m1,a5,f);
  const a4=at(m1,A[4]);
  const pz=ringFrom(m1,a4,Math.PI-0.5,6,30,{3:['N','--blue'],0:['N','--blue']},null,false);
  const cp=at(m1,B[3]);
  const t1=add(m1,[[B[3][0]+8,B[3][1]+36]]),t2=add(m1,[[B[3][0]+40,B[3][1]+40]]),t3=add(m1,[[B[3][0]+26,B[3][1]+66]]);
  bond(m1,cp,t1);bond(m1,t1,t2);bond(m1,t2,t3);bond(m1,t3,t1);
  let b='';
  b+=G(0,draw(m0)+T(320,40,'วงเบนซีนเชื่อมกับวงที่มี N · มี C=O ที่ 4 และ COOH ที่ 3',{s:13.5,w:700,a:'middle',c:'--ink2'}));
  b+=G(1,draw(m1)
   +T(108,78,'F ที่ 6 เพิ่มความแรง',{s:12.5,w:700,a:'middle',c:'--agar'})
   +T(96,248,'piperazine ที่ 7',{s:12.5,w:700,a:'middle',c:'--blue'})
   +T(96,268,'คลุมแกรมลบ',{s:12.5,w:700,a:'middle',c:'--blue'})
   +T(404,282,'cyclopropyl ที่ N1',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  b+=G(2,'<ellipse cx="348" cy="118" rx="88" ry="34" style="fill:none;stroke:var(--saf);stroke-width:3;stroke-dasharray:7 5"/>'
   +T(320,314,'C=O กับ COOH ที่อยู่ติดกันคือจุดที่โลหะมาเกาะ จึงห้ามกินพร้อมยาลดกรดและธาตุเหล็ก',{s:13,w:700,a:'middle',c:'--saf'}));
  return b}};

/* ---------- 7. sulfonamide เลียนแบบ PABA ---------- */
FIG.abSulfa={title:'Sulfonamide ปลอมตัวเป็น PABA',h:330,
 steps:['PABA ของแบคทีเรีย','Sulfonamide ที่เลียนแบบ','ตัดวงจรสองจุด'],
 body:()=>{
  const mk=(cx,tail)=>{const m=M();
   const r=ar(m,6,cx,130,36,0);
   const n=sub(m,r,cx,130,3,30,'H₂N','--violet');
   if(tail==='paba'){sub(m,r,cx,130,0,30,'COOH','--ink2')}
   else{const s=sub(m,r,cx,130,0,30,'S','--saf');
    const nn=add(m,[[m.v[s][0]+46,m.v[s][1]+16,'NH','--blue']]);bond(m,s,nn);
    const rr=add(m,[[m.v[nn][0]+46,m.v[nn][1]-14,'R','--ok']]);bond(m,nn,rr)}
   return m};
  let b='';
  b+=G(0,draw(mk(150,'paba'))+T(150,40,'PABA',{s:15,w:700,a:'middle',c:'--ink'})
   +T(150,240,'สารตั้งต้นที่แบคทีเรียใช้สร้างโฟเลต',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  b+=G(1,draw(mk(420,'sulfa'))+T(420,40,'Sulfonamide',{s:15,w:700,a:'middle',c:'--violet'})
   +T(420,240,'ขนาดและระยะห่างใกล้เคียงกันมาก',{s:12.5,w:700,a:'middle',c:'--violet'})
   +T(420,262,'เอนไซม์จึงหยิบผิดตัว',{s:12.5,w:700,a:'middle',c:'--violet'}));
  b+=G(2,R(32,280,576,40,'--surface2',{sc:'--line'})
   +T(320,306,'PABA → ไดไฮโดรโฟเลต → เตตราไฮโดรโฟเลต · sulfonamide ตัดขั้นแรก · trimethoprim ตัดขั้นหลัง',{s:13,w:700,a:'middle',c:'--ink'}));
  return b}};

/* ---------- แทรกเป็นขั้นที่ 2 ของบท ---------- */
try{
 const L=LESSONS.find(x=>x.id==='mchem');
 if(L&&!L.steps.some(s=>s.t.indexOf('โปรตีนและกรดนิวคลิอิก')>=0&&s.t.indexOf('วาดใหม่')===0)){
  const i=L.steps.findIndex(s=>s.t.indexOf('วาดใหม่ · beta-lactam')===0);
  L.steps.splice(i<0?0:i+1,0,{
   t:'วาดใหม่ · ยับยั้งโปรตีนและกรดนิวคลิอิก',
   key:'30s = aminoglycoside (ฆ่า) และ tetracycline (ยับยั้ง); 50s = macrolide lincosamide chloramphenicol linezolid • tetracycline มีหมู่ออกซิเจนเรียงขอบล่างจึง chelate กับ Ca Mg Al Fe Zn ห้ามกับนมและยาลดกรด สะสมที่ฟันห้ามใช้ในเด็ก < 8 ปี ยาเสื่อมเกิด Fanconi syndrome • chloramphenicol มี 2 chiral center ออกฤทธิ์เฉพาะ 1R,2R; aplastic anemia, gray baby • erythromycin วง 14 มี 6-OH 12-OH และ ketone ที่ 9 เจอกรดเป็น spiroketal ที่กระตุ้น motilin ทำให้ปวดท้อง; clarithromycin ปิด 6-OH; azithromycin วง 15 ทนกรดที่สุด • quinolone: F ที่ 6 เพิ่มความแรง piperazine ที่ 7 คลุมแกรมลบ cyclopropyl ที่ N1 เพิ่มความแรง; C=O กับ COOH ที่ติดกันคือจุด chelation • sulfonamide เลียนแบบ PABA ตัดขั้นแรกของโฟเลต trimethoprim ตัดขั้นหลัง ใช้คู่กันเป็น sequential blockade',
   body:
    HOOK('ชุดที่ 2','ยากลุ่มนี้โจมตีโรงงานผลิตโปรตีนและการสร้าง DNA ของแบคทีเรีย · โครงสร้างทุกรูปวาดขึ้นใหม่')+
    SEC('แยก 30s กับ 50s ให้ได้ก่อน')+
    P('ไรโบโซมของแบคทีเรียเป็นแบบ <b>70s</b> ประกอบจาก <b>30s + 50s</b> ส่วนของคนเป็น <b>80s</b> (40s + 60s) ยากลุ่มนี้จึงเลือกทำลายเชื้อได้ · แต่<b>ไมโทคอนเดรียของคนใช้ไรโบโซมคล้ายแบคทีเรีย</b> จึงเป็นที่มาของพิษบางอย่าง เช่น linezolid กดไขกระดูก')+
    F('abRibo')+
    TRAP('<b>ยาที่จับ 30s มีสองตัวแต่ผลต่างกัน</b> — <b>aminoglycoside ฆ่าเชื้อ</b> เพราะทำให้อ่านรหัสผิดจนได้โปรตีนพิการ ส่วน <b>tetracycline แค่ยับยั้ง</b> เพราะเพียงบังไม่ให้ tRNA เข้า')+
    SEC('Tetracycline: หน้าที่จับโลหะคือทั้งข้อดีและข้อเสีย')+
    F('abTetra')+
    P('หมู่ออกซิเจนที่เรียงอยู่ขอบล่างทำให้ยา<b>จับโลหะได้แน่น</b> ซึ่งอธิบายทุกข้อควรระวังของยากลุ่มนี้ในคราวเดียว')+
    EXBM('ผลที่ตามมาจากการจับโลหะ',UL([
     '<b>ห้ามกินพร้อมนม ยาลดกรด ธาตุเหล็ก สังกะสี</b> — ให้ห่าง <b>2 ชั่วโมงก่อน หรือ 4–6 ชั่วโมงหลัง</b>',
     '<b>จับแคลเซียมที่ฟันและกระดูก</b> → ฟันเหลืองถาวร กระดูกโตช้า จึง<b>ห้ามใช้ในเด็กอายุต่ำกว่า 8 ปีและหญิงตั้งครรภ์</b>',
     '<b>Doxycycline จับน้อยกว่า</b> จึงกินพร้อมอาหารได้และขับทางตับ <b>ใช้ในผู้ป่วยไตเสื่อมได้</b>']))+
    TRAP('<b>ยาหมดอายุอันตราย</b> — tetracycline ที่เสื่อมเกิด <b>epimerization และ dehydration</b> ได้สารที่หมดฤทธิ์และ<b>เป็นพิษต่อท่อไต</b> ทำให้เกิด <b>Fanconi syndrome</b> จึงต้องเน้นวันหมดอายุและการเก็บ')+
    SEC('Chloramphenicol: ไอโซเมอร์เดียวที่ใช้ได้')+
    F('abChlor')+
    P('พิษที่ต้องจำ 3 อย่าง: <b>aplastic anemia</b> ซึ่ง<b>ไม่ขึ้นกับขนาดยา</b> เกิดได้แม้ใช้น้อย · <b>hemolytic anemia</b> ในผู้ที่พร่อง G6PD · <b>gray baby syndrome</b> ในทารกที่ตับยังจับคู่ glucuronide ไม่ได้ ยาจึงคั่งจนความดันตกและตัวเขียวเทา')+
    SEC('Macrolide: เรื่องของวงใหญ่กับกรดในกระเพาะ')+
    P('แกน macrolide มี 3 ส่วน — <b>lactone ring</b> วงใหญ่ (เป็น ester ที่อยู่ในวง) · <b>desosamine</b> ซึ่งเป็นน้ำตาลที่<b>ใช้จับ rRNA</b> จริง ๆ · และ <b>cladinose</b> ถ้าถอดออกจะได้กลุ่ม ketolide')+
    F('abMacro')+
    F('abMacroAcid')+
    MN('นับขนาดวง','<b>14 = erythromycin, clarithromycin, roxithromycin</b> · <b>15 = azithromycin</b> ตัวเดียวที่ทนกรดที่สุด · <b>16 = spiramycin</b>')+
    EXBM('ข้อควรระวังที่มาจากโครงสร้าง',TB(['ประเด็น','เหตุผล'],[
     ['<b>Erythromycin และ clarithromycin ยับยั้ง CYP3A4</b>','ไนโตรเจนในน้ำตาลจับเหล็กในเอนไซม์ · จึงเพิ่มระดับ statin, warfarin, carbamazepine'],
     ['<b>Azithromycin แทบไม่ยับยั้ง CYP</b>','ไนโตรเจนถูกดึงเข้าไปอยู่ในวง จึงจับเอนไซม์ได้ไม่ดี <b>เลือกใช้เมื่อผู้ป่วยกินยาหลายตัว</b>'],
     ['<b>ทั้งกลุ่มทำให้ QT ยาว</b>','ระวังเมื่อใช้ร่วมกับยาอื่นที่ยืด QT']]))+
    SEC('Quinolone: สามตำแหน่งที่ต้องชี้ได้')+
    F('abQuino')+
    EXBM('อ่านตำแหน่งบนแกน quinolone',TB(['ตำแหน่ง','ใส่อะไร','ได้อะไร'],[
     ['<b>3 และ 4</b>','<b>COOH และ C=O</b>','จับ DNA gyrase · และเป็น<b>จุดที่โลหะมาเกาะ</b>'],
     ['<b>6</b>','<b>F</b>','เข้าสู่เซลล์ดีขึ้น แรงขึ้นมาก จึงเรียก <b>fluoro</b>quinolone'],
     ['<b>7</b>','<b>piperazine</b>','<b>คลุมแกรมลบรวมถึง Pseudomonas</b>'],
     ['<b>1</b>','<b>cyclopropyl</b>','เพิ่มความแรง เช่น ciprofloxacin'],
     ['<b>8</b>','วงปิดเพิ่ม (oxazine)','<b>BA เกือบ 100%</b> เช่น ofloxacin, levofloxacin']]))+
    TRAP('ยาที่เกิด <b>chelation</b> และออกสอบคู่กันเสมอคือ <b>tetracycline</b> กับ <b>fluoroquinolone</b> · ทั้งคู่ต้องให้ห่างจากนม ยาลดกรด ธาตุเหล็ก และสังกะสี')+
    SEC('Sulfonamide และ trimethoprim: ตัดวงจรโฟเลตคนละขั้น')+
    P('แบคทีเรีย<b>สร้างโฟเลตเอง</b> ส่วนคน<b>กินโฟเลตจากอาหาร</b> นี่คือช่องว่างที่ยากลุ่มนี้ใช้')+
    F('abSulfa')+
    EXBM('ทำไมต้องให้คู่กัน',P('<b>Sulfonamide</b> ตัดขั้นที่ PABA เข้าสู่ไดไฮโดรโฟเลต · <b>Trimethoprim</b> ตัดขั้นไดไฮโดรโฟเลตไปเป็นเตตราไฮโดรโฟเลต · ตัดสองขั้นในเส้นทางเดียวกันเรียกว่า <b>sequential blockade</b> ทำให้ฤทธิ์เสริมกันจนกลายเป็น<b>ฆ่าเชื้อ</b> และเชื้อดื้อยากขึ้นมาก'))+
    TRAP('<b>Cotrimoxazole</b> ทำให้<b>โพแทสเซียมสูง</b> (trimethoprim บล็อกช่องโซเดียมที่ไต) · เพิ่มระดับ <b>warfarin</b> และ <b>phenytoin</b> · และเป็นสาเหตุคลาสสิกของ <b>Stevens-Johnson syndrome</b> · ห้ามในไตรมาสแรกและใกล้คลอด')+
    RECAP([
     '30s = aminoglycoside (ฆ่า) และ tetracycline (ยับยั้ง) · 50s = macrolide, lincosamide, chloramphenicol, linezolid',
     'tetracycline มีหน้าจับโลหะ จึงห้ามกับนมและยาลดกรด และห้ามในเด็กต่ำกว่า 8 ปี',
     'tetracycline หมดอายุ → Fanconi syndrome',
     'chloramphenicol ออกฤทธิ์เฉพาะ 1R,2R · aplastic anemia ไม่ขึ้นกับขนาด · gray baby',
     'erythromycin วง 14 พังในกรดเป็น spiroketal ที่กระตุ้น motilin · azithromycin วง 15 ทนกรดที่สุดและ CYP น้อย',
     'quinolone: F ที่ 6 · piperazine ที่ 7 · cyclopropyl ที่ 1 · COOH กับ C=O คือจุด chelation',
     'sulfonamide เลียนแบบ PABA · คู่กับ trimethoprim เป็น sequential blockade'])
  });
  if(typeof route==='function')route();
 }
}catch(e){console.error('mchem ab2 failed',e)}
})();
