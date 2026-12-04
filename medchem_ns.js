/* ===== Med chem · ชุดที่ 3 · NSAIDs ===== */
(function(){
const E=MCE,{M,add,bond,dbl,ar,sat,sub,ringFrom,ringFromRing,poly,txt,fit,draw,XF,RING}=E;
const ch=(m,i,dx,dy,lab,col)=>{const p=m.v[i];const j=add(m,[[p[0]+dx,p[1]+dy,lab,col]]);bond(m,i,j);return j};
const carb=(m,i,dx,dy,odx,ody)=>{const c=ch(m,i,dx,dy);const p=m.v[c];
 const o=add(m,[[p[0]+odx,p[1]+ody,'O','--bad']]);dbl(m,c,o,p[0]-odx,p[1]-ody);return c};

/* ---------- 1. เส้นทาง arachidonic acid ---------- */
FIG.nsPath={title:'เส้นทางจากเยื่อหุ้มเซลล์สู่อาการปวดและไข้',h:320,
 steps:['ฟอสโฟลิปิดและ arachidonic acid','COX-1 กับ COX-2','ยาตัดตรงไหน'],
 body:()=>{
  let b='';
  b+=G(0,R(216,40,208,46,'--surface2',{sc:'--line'})+T(320,70,'ฟอสโฟลิปิดที่เยื่อหุ้มเซลล์',{s:14,w:700,a:'middle',c:'--ink'})
   +L(320,86,320,112,'--muted',{m:1})+T(332,104,'phospholipase A₂',{s:12.5,w:700,c:'--violet'})
   +R(216,114,208,44,'--violet-soft',{sc:'--violet'})+T(320,142,'Arachidonic acid',{s:15,w:700,a:'middle',c:'--violet'})
   +L(320,158,320,184,'--muted',{m:1}));
  b+=G(1,R(76,186,218,56,'--ok-soft',{sc:'--ok'})+T(185,210,'COX-1 · มีอยู่ตลอดเวลา',{s:13.5,w:700,a:'middle',c:'--ok'})
   +T(185,232,'ปกป้องกระเพาะ · ไต · เกล็ดเลือด',{s:12,a:'middle',c:'--ink2'})
   +R(346,186,218,56,'--bad-soft',{sc:'--bad'})+T(455,210,'COX-2 · ถูกเหนี่ยวนำ',{s:13.5,w:700,a:'middle',c:'--bad'})
   +T(455,232,'ปวด บวม ไข้',{s:12,a:'middle',c:'--ink2'})
   +L(300,170,185,186,'--muted',{m:1})+L(340,170,455,186,'--muted',{m:1}));
  b+=G(2,R(76,256,218,46,'--surface',{sc:'--ok'})+T(185,274,'PGE₂ · PGI₂ · TXA₂',{s:13,w:700,a:'middle',c:'--ink'})
   +T(185,294,'ยับยั้งแล้วกัดกระเพาะ เลือดออก',{s:12,a:'middle',c:'--ink2'})
   +R(346,256,218,46,'--surface',{sc:'--bad'})+T(455,274,'PGE₂ ที่จุดอักเสบ',{s:13,w:700,a:'middle',c:'--ink'})
   +T(455,294,'ยับยั้งแล้วหายปวดหายไข้',{s:12,a:'middle',c:'--ink2'})
   +T(470,132,'สเตียรอยด์ตัดที่ขั้นนี้',{s:12.5,w:700,a:'middle',c:'--saf'})
   +T(120,178,'NSAID ตัดที่ขั้นนี้',{s:12.5,w:700,a:'middle',c:'--saf'}));
  return b}};

/* ---------- 2. side pocket ---------- */
FIG.nsPocket={title:'COX-2 มีกระเป๋าข้างที่ COX-1 ไม่มี',h:300,
 steps:['ช่องของ COX-1','ช่องของ COX-2','ยาที่เลือก COX-2'],
 body:()=>{
  let b='';
  const chan=(x,c)=>R(x,96,116,150,'--surface',{sc:c,r:16});
  b+=G(0,chan(96,'--ok')+T(154,80,'COX-1',{s:16,w:700,a:'middle',c:'--ok'})
   +'<circle cx="154" cy="150" r="22" style="fill:var(--violet-soft);stroke:var(--violet);stroke-width:2"/>'
   +T(154,156,'NSAID',{s:11,w:700,a:'middle',c:'--violet'})
   +'<rect x="196" y="176" width="26" height="26" rx="6" style="fill:var(--bad-soft);stroke:var(--bad);stroke-width:2"/>'
   +T(246,194,'Ile 523 ตัวใหญ่ ปิดทาง',{s:12.5,w:700,c:'--bad'})
   +T(154,266,'ช่องตรงอย่างเดียว',{s:13,w:700,a:'middle',c:'--ink2'}));
  b+=G(1,chan(400,'--bad')+T(458,80,'COX-2',{s:16,w:700,a:'middle',c:'--bad'})
   +'<rect x="492" y="170" width="76" height="38" rx="9" style="fill:var(--bad-soft);stroke:var(--bad);stroke-width:2"/>'
   +T(530,194,'side pocket',{s:11.5,w:700,a:'middle',c:'--bad'})
   +T(458,266,'ตำแหน่ง 523 เป็น Val ตัวเล็ก จึงเปิดเป็นกระเป๋า',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  b+=G(2,'<circle cx="458" cy="140" r="22" style="fill:var(--violet-soft);stroke:var(--violet);stroke-width:2"/>'
   +T(458,146,'coxib',{s:11,w:700,a:'middle',c:'--violet'})
   +L(478,152,506,176,'--violet',{m:1})
   +T(320,292,'หมู่ sulfonamide ขนาดใหญ่ของ coxib ยื่นเข้ากระเป๋านี้ จึงเข้า COX-1 ไม่ได้',{s:13,w:700,a:'middle',c:'--violet'}));
  return b}};

/* ---------- 3. aspirin ---------- */
FIG.nsAspirin={title:'Aspirin เติมหมู่เดียวแล้วเปลี่ยนทุกอย่าง',h:300,
 steps:['Salicylic acid','เติม acetyl ได้ aspirin','acetyl ถูกส่งต่อให้เอนไซม์'],
 body:()=>{
  const mk=(cx,acet)=>{const m=M();
   const r=ar(m,6,cx,140,34,0);
   sub(m,r,cx,140,0,26,'COOH','--ink2');
   if(!acet)sub(m,r,cx,140,1,24,'OH','--violet');
   else{const o=sub(m,r,cx,140,1,24,'O','--agar');
    const c=carb(m,o,30,18,0,28);ch(m,c,30,-18,'CH₃','--saf')}
   return m};
  let b='';
  b+=G(0,draw(mk(140,false))+T(140,44,'Salicylic acid',{s:15,w:700,a:'middle',c:'--ink'})
   +T(140,250,'มีแค่ -OH',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  b+=G(1,draw(mk(400,true))+T(400,44,'Acetyl salicylic acid',{s:15,w:700,a:'middle',c:'--violet'})
   +T(400,250,'เปลี่ยน -OH เป็น ester ของ acetyl',{s:12.5,w:700,a:'middle',c:'--violet'}));
  b+=G(2,R(34,266,572,30,'--violet-soft',{sc:'--violet',r:10})
   +T(320,286,'acetyl ถูกถ่ายไปติดที่ serine 530 ของ COX · ยับยั้งแบบผันกลับไม่ได้ จึงคุมเกล็ดเลือดได้ 7–10 วัน',{s:12.5,w:700,a:'middle',c:'--violet'}));
  return b}};

/* ---------- 4. หกกลุ่มโครงสร้าง ---------- */
FIG.nsClass={title:'หกกลุ่มโครงสร้างของ NSAID',h:668,
 steps:['Salicylic acid','Acetic acid','Propionic acid','Fenamic acid','Oxicam (enolic)','Coxib'],
 body:()=>{
  const names=['Aspirin','Diclofenac','Ibuprofen','Mefenamic acid','Piroxicam','Celecoxib'];
  const note=['salicylic acid','acetic acid','propionic acid','fenamic acid','enolic acid','coxib'];
  const pos=[[18,52],[330,52],[18,248],[330,248],[18,444],[330,444]];
  function frag(k){
   const m=M(),R0=26;
   if(k===0){const r=ar(m,6,0,0,R0,0);sub(m,r,0,0,0,24,'COOH','--ink2');
    const o=sub(m,r,0,0,1,22,'O','--agar');const c=carb(m,o,28,16,0,26);ch(m,c,28,-16,'CH₃','--saf')}
   if(k===1){const r=ar(m,6,0,0,R0,0);
    const a=sub(m,r,0,0,2,24);ch(m,a,28,16,'COOH','--ink2');
    const n=sub(m,r,0,0,0,24,'NH','--blue');
    const r2=ringFrom(m,n,-1.1,6,R0);
    sub(m,r2.o,r2.cx,r2.cy,1,20,'Cl','--saf');sub(m,r2.o,r2.cx,r2.cy,5,20,'Cl','--saf')}
   if(k===2){const r=ar(m,6,0,0,R0,0);
    const a=sub(m,r,0,0,1,24);ch(m,a,28,-16,'COOH','--ink2');ch(m,a,2,28,'CH₃','--violet');
    const b1=sub(m,r,0,0,4,24);const b2=ch(m,b1,-28,16);ch(m,b2,-28,-16,'CH₃','--ink2')}
   if(k===3){const r=ar(m,6,0,0,R0,0);sub(m,r,0,0,1,24,'COOH','--ink2');
    const n=sub(m,r,0,0,0,24,'NH','--blue');
    const r2=ringFrom(m,n,-0.9,6,R0);
    sub(m,r2.o,r2.cx,r2.cy,1,20,'CH₃','--ink2');sub(m,r2.o,r2.cx,r2.cy,5,20,'CH₃','--ink2')}
   if(k===4){const g=R0*Math.sqrt(3);
    ar(m,6,0,0,R0,0);
    const o2=sat(m,6,g,0,R0,0,{0:['S','--saf'],3:['N','--blue']});
    sub(m,o2,g,0,1,22,'OH','--violet');
    const c=carb(m,o2+2,26,16,0,26);ch(m,c,28,-16,'NH-R','--ok')}
   if(k===5){const p=ar(m,5,0,0,24,0,{1:['N','--blue'],2:['N','--blue']});
    const a=ringFromRing(m,p,0,0,4,6,24);
    sub(m,a.o,a.cx,a.cy,3,22,'SO₂NH₂','--violet');
    const bq=ringFromRing(m,p,0,0,3,6,24);
    sub(m,p,0,0,0,24,'CF₃','--saf')}
   return m}
  let b='';
  for(let k=0;k<6;k++){const cx=pos[k][0],cy=pos[k][1];
   b+=G(k,'<rect x="'+cx+'" y="'+cy+'" width="292" height="184" rx="13" style="fill:var(--surface2);stroke:var(--line)"/>'
    +T(cx+12,cy+22,names[k],{s:14,w:700,c:'--violet'})
    +T(cx+280,cy+22,note[k],{s:12,w:700,a:'end',c:'--ink2'})
    +draw(fit(frag(k),cx+12,cy+32,268,142)));}
  b+=G(0,T(320,654,'สี่กลุ่มแรกมีหมู่ COOH · oxicam ใช้ enol แทน · coxib ไม่มีหมู่กรดแต่ใช้ sulfonamide',{s:13,w:700,a:'middle',c:'--ink2'}));
  return b}};

/* ---------- 5. ความเลือกต่อ COX-2 ---------- */
FIG.nsSel={title:'ไล่ลำดับความเลือกต่อ COX-2',h:240,
 steps:['จาก COX-1 ไป COX-2'],
 body:()=>{
  let b='';
  b+=L(60,120,580,120,'--muted',{m:1});
  b+=T(60,100,'เลือก COX-1',{s:13.5,w:700,c:'--ok'})+T(580,100,'เลือก COX-2',{s:13.5,w:700,a:'end',c:'--bad'});
  const items=[[86,'Ketorolac'],[168,'Aspirin'],[250,'Indomethacin'],[330,'Ibuprofen'],[410,'Naproxen'],[478,'Meloxicam'],[552,'Celecoxib']];
  items.forEach((it,i)=>{const x=it[0];
   b+='<circle cx="'+x+'" cy="120" r="6" style="fill:var(--violet)"/>';
   b+=T(x,i%2?152:174,it[1],{s:12.5,w:700,a:'middle',c:'--ink'});});
  b+=T(320,210,'ยิ่งซ้ายยิ่งกัดกระเพาะ · ยิ่งขวายิ่งเสี่ยงหัวใจ · naproxen อยู่กลางจึงรบกวนหัวใจน้อยที่สุด',{s:13,w:700,a:'middle',c:'--ink2'});
  return b}};

/* ---------- 6. ตารางตัดสินใจ ---------- */
FIG.nsRisk={title:'เลือก NSAID จากความเสี่ยงของผู้ป่วย',h:270,
 steps:['ความเสี่ยงทางเดินอาหาร','เพิ่มความเสี่ยงหัวใจ'],
 body:()=>{
  let b='';
  const cell=(x,y,w,h,f,sc)=>R(x,y,w,h,f,{sc:sc,r:10});
  b+=G(0,T(150,62,'GI ต่ำ',{s:13.5,w:700,a:'middle',c:'--ink2'})
   +T(330,62,'GI ปานกลาง',{s:13.5,w:700,a:'middle',c:'--ink2'})
   +T(510,62,'GI สูง',{s:13.5,w:700,a:'middle',c:'--ink2'})
   +T(64,112,'CV ต่ำ',{s:13.5,w:700,a:'middle',c:'--ink2'})
   +cell(96,76,170,72,'--ok-soft','--ok')+T(181,110,'NSAID ตัวไหนก็ได้',{s:13,w:700,a:'middle',c:'--ok'})
   +cell(276,76,170,72,'--surface2','--line')+T(361,104,'NSAID + PPI',{s:13,w:700,a:'middle',c:'--ink'})
   +T(361,128,'หรือ misoprostol',{s:12,a:'middle',c:'--ink2'})
   +cell(456,76,170,72,'--saf-soft','--saf')+T(541,104,'COX-2 inhibitor',{s:13,w:700,a:'middle',c:'--saf'})
   +T(541,128,'+ PPI',{s:12.5,w:700,a:'middle',c:'--saf'}));
  b+=G(1,T(64,196,'CV สูง',{s:13.5,w:700,a:'middle',c:'--ink2'})
   +cell(96,160,170,72,'--surface2','--line')+T(181,194,'Naproxen',{s:13.5,w:700,a:'middle',c:'--ink'})
   +cell(276,160,170,72,'--surface2','--line')+T(361,186,'Naproxen + PPI',{s:13,w:700,a:'middle',c:'--ink'})
   +T(361,210,'ติดตามความดันและไต',{s:12,a:'middle',c:'--ink2'})
   +cell(456,160,170,72,'--bad-soft','--bad')+T(541,186,'หลีกเลี่ยง NSAID',{s:13.5,w:700,a:'middle',c:'--bad'})
   +T(541,210,'ใช้ยาอื่นแทน',{s:12.5,w:700,a:'middle',c:'--bad'})
   +T(320,258,'CV สูงให้เลือก naproxen เพราะยับยั้ง COX-1 สม่ำเสมอจึงรบกวนเกล็ดเลือดน้อยที่สุด',{s:13,w:700,a:'middle',c:'--ink'}));
  return b}};

/* ---------- แทรกเป็นขั้นที่ 3 ---------- */
try{
 const L=LESSONS.find(x=>x.id==='mchem');
 if(L&&!L.steps.some(s=>s.t.indexOf('วาดใหม่ · NSAIDs')===0)){
  const i=L.steps.findIndex(s=>s.t.indexOf('วาดใหม่ · ยับยั้งโปรตีน')===0);
  L.steps.splice(i<0?0:i+1,0,{
   t:'วาดใหม่ · NSAIDs',
   key:'arachidonic acid → COX → PGH2 → prostaglandin และ TXA2; สเตียรอยด์ตัดที่ phospholipase A2 ส่วน NSAID ตัดที่ COX • COX-1 มีตลอดเวลา ปกป้องกระเพาะ ไต เกล็ดเลือด; COX-2 ถูกเหนี่ยวนำเมื่ออักเสบ • ตำแหน่ง 523 ของ COX-1 เป็น isoleucine ตัวใหญ่ปิดทาง ส่วน COX-2 เป็น valine ตัวเล็กจึงเปิดเป็น side pocket ให้หมู่ sulfonamide ของ coxib เข้าได้ • NSAID ทั่วไปใช้ COOH จับ arginine 120 • aspirin ส่ง acetyl ไปติด serine 530 จึงยับยั้งแบบ irreversible คุมเกล็ดเลือด 7–10 วัน • จำแนก: salicylic, acetic (indomethacin sulindac diclofenac), propionic (ibuprofen naproxen ketoprofen), fenamic (mefenamic), enolic/oxicam (piroxicam meloxicam), coxib, non-acidic (nabumetone prodrug) • GI สูง + CV สูง เลี่ยง NSAID; CV สูงเลือก naproxen + PPI; กิน aspirin ก่อน ibuprofen 2 ชั่วโมง',
   body:
    HOOK('ชุดที่ 3','ยาแก้ปวดที่ใช้กันทั้งโลก แต่ผลข้างเคียงทั้งหมดอธิบายได้จากเอนไซม์ตัวเดียวที่มีสองหน้า')+
    SEC('เส้นทางที่ต้องวาดได้')+
    F('nsPath')+
    WHY('สเตียรอยด์ตัดที่ <b>phospholipase A₂</b> ซึ่งอยู่ต้นน้ำกว่า จึงปิดทั้งสาย prostaglandin และ leukotriene · NSAID ตัดที่ <b>COX</b> จึงปิดเฉพาะ prostaglandin และ thromboxane ส่วน leukotriene ยังสร้างได้ นี่คือเหตุผลที่ NSAID กระตุ้นหอบในผู้ป่วยบางราย')+
    SEC('COX-1 กับ COX-2 ต่างกันแค่กรดอะมิโนตัวเดียว')+
    F('nsPocket')+
    MN('จำด้วยเลข 523','<b>COX-1 = Isoleucine ตัวใหญ่ ปิดช่อง</b> · <b>COX-2 = Valine ตัวเล็ก เปิดเป็นกระเป๋า</b> · ยาที่มีหมู่ sulfonamide ใหญ่จึงเข้าได้แค่ COX-2')+
    P('NSAID ทั่วไปใช้หมู่ <b>carboxylic acid</b> จับกับ <b>arginine 120</b> ที่ปากช่อง ซึ่งมีเหมือนกันทั้งสองชนิด จึงยับยั้งทั้งคู่')+
    SEC('Aspirin: หมู่เดียวที่เปลี่ยนทุกอย่าง')+
    F('nsAspirin')+
    EXBM('ทำไม aspirin ถึงพิเศษ',UL([
     '<b>ยับยั้งแบบผันกลับไม่ได้</b> เพราะส่ง acetyl ไปติดที่ serine 530 · เกล็ดเลือดไม่มีนิวเคลียสจึงสร้าง COX ใหม่ไม่ได้ ฤทธิ์จึงอยู่<b>ตลอดอายุเกล็ดเลือด 7–10 วัน</b>',
     '<b>ขนาดต่ำ (81 mg) เลือก COX-1 ของเกล็ดเลือด</b> จึงกันลิ่มเลือด · ขนาดสูงจึงจะต้านอักเสบ',
     '<b>ต้องหยุดก่อนผ่าตัดราว 7 วัน</b>',
     '<b>ห้ามในเด็กที่มีไข้จากไวรัส</b> เพราะเสี่ยง <b>Reye syndrome</b>']))+
    TRAP('<b>Ibuprofen ลบล้างฤทธิ์ป้องกันหัวใจของ aspirin</b> เพราะไปนั่งขวางตำแหน่งที่ aspirin ต้อง acetylate · ให้กิน <b>aspirin ก่อนอย่างน้อย 2 ชั่วโมง</b> หรือกิน ibuprofen หลัง aspirin 8 ชั่วโมง')+
    SEC('จำแนกตามโครงสร้าง')+
    F('nsClass')+
    EXBM('อ่านโครงสร้างแล้วบอกกลุ่ม',TB(['กลุ่ม','จุดสังเกตในโครงสร้าง','ตัวอย่างและจุดเด่น'],[
     ['<b>Salicylic acid</b>','COOH ติดวงโดยตรง และมี O ที่ตำแหน่งข้างเคียง','aspirin · diflunisal'],
     ['<b>Acetic acid</b>','COOH ห่างวงด้วยคาร์บอน <b>1 ตัว</b>','indomethacin, sulindac (มี indole) · <b>diclofenac</b> มี Cl 2 ตัวบังคับให้สองวงบิดตั้งฉากจึงแรงมาก'],
     ['<b>Propionic acid</b>','COOH ห่างวง 1 คาร์บอน และมี <b>CH₃ เพิ่ม</b> ทำให้เกิด chiral center','ibuprofen, naproxen, ketoprofen · <b>ทนได้ดีที่สุด</b>'],
     ['<b>Fenamic acid</b>','COOH ติดวง และมี <b>NH</b> เชื่อมสองวง','mefenamic acid · ระคายกระเพาะและพิษต่อไตง่ายกว่า'],
     ['<b>Enolic acid (oxicam)</b>','<b>ไม่มี COOH</b> ความเป็นกรดมาจาก enol','piroxicam, meloxicam · จับโปรตีนสูง <b>ค่าครึ่งชีวิตยาว ให้วันละครั้ง</b>'],
     ['<b>Coxib</b>','วง 5 เหลี่ยมกลาง + อะโรมาติก 2 วง + <b>sulfonamide</b>','celecoxib · parecoxib เป็น prodrug ของ valdecoxib']]))+
    P('<b>Non-acidic</b>: <b>nabumetone</b> เป็น prodrug ที่ยังไม่เป็นกรดตอนผ่านกระเพาะ จึง<b>ระคายกระเพาะน้อย</b>')+
    SEC('เลือกใช้จริงอย่างไร')+
    F('nsSel')+
    F('nsRisk')+
    TRAP('<b>ยาที่ถูกถอนทะเบียน</b>: <b>rofecoxib</b> และ <b>valdecoxib</b> เพราะเพิ่มกล้ามเนื้อหัวใจตาย · <b>lumiracoxib</b> เพราะพิษต่อตับ · ที่ยังใช้อยู่คือ <b>celecoxib, etoricoxib, parecoxib</b>')+
    EXBM('ข้อควรระวังร่วมของทั้งกลุ่ม',UL([
     '<b>ไต</b> — prostaglandin ขยายหลอดเลือดขาเข้าของไต NSAID จึงลดเลือดไปไต · <b>triple whammy</b> = NSAID + ACEI หรือ ARB + ยาขับปัสสาวะ ทำให้ไตวายเฉียบพลัน',
     '<b>ความดัน</b> — ทำให้คั่งน้ำและโซเดียม ความดันขึ้น และลดฤทธิ์ยาลดความดัน',
     '<b>หอบ</b> — ผู้ป่วย <b>Samter triad</b> (หอบ + ริดสีดวงจมูก + แพ้ aspirin) ห้ามใช้',
     '<b>ตั้งครรภ์</b> — ไตรมาสที่ 3 ห้ามใช้ เพราะทำให้ ductus arteriosus ปิดก่อนกำหนด']))+
    RECAP([
     'สเตียรอยด์ตัดที่ phospholipase A₂ · NSAID ตัดที่ COX',
     'COX-1 ปกป้องกระเพาะและเกล็ดเลือด · COX-2 ก่อการอักเสบ',
     'ตำแหน่ง 523: COX-1 เป็น Ile ปิดทาง · COX-2 เป็น Val เปิดเป็น side pocket',
     'aspirin acetylate serine 530 จึง irreversible และคุมเกล็ดเลือด 7–10 วัน',
     'จำแนก: salicylic, acetic, propionic, fenamic, enolic (oxicam), coxib, non-acidic',
     'GI สูง + CV สูง = เลี่ยง NSAID · CV สูง = naproxen + PPI',
     'กิน aspirin ก่อน ibuprofen อย่างน้อย 2 ชั่วโมง'])
  });
  if(typeof route==='function')route();
 }
}catch(e){console.error('mchem ns failed',e)}
})();
