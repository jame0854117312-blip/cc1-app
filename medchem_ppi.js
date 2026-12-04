/* ===== Med chem · ชุดที่ 5 · Proton pump inhibitor ===== */
(function(){
const E=MCE,{M,add,bond,dbl,ar,sat,sub,fuse,ringFrom,ringFromRing,poly,txt,fit,draw,XF,RING}=E;
const ch=(m,i,dx,dy,lab,col)=>{const p=m.v[i];const j=add(m,[[p[0]+dx,p[1]+dy,lab,col]]);bond(m,i,j);return j};

/* ---------- 1. การหลั่งกรด ---------- */
FIG.ppiAcid={title:'ทางกระตุ้นสามทาง แต่ปลายทางเดียว',h:310,
 steps:['สามตัวกระตุ้น','ปั๊มที่ปลายทาง','ยาตัดตรงไหน'],
 body:()=>{
  let b='';
  b+=G(0,R(34,52,168,46,'--surface',{sc:'--line'})+T(118,80,'Gastrin',{s:14,w:700,a:'middle',c:'--ink'})
   +R(236,52,168,46,'--surface',{sc:'--line'})+T(320,80,'Acetylcholine',{s:14,w:700,a:'middle',c:'--ink'})
   +R(438,52,168,46,'--blue-soft',{sc:'--blue'})+T(522,80,'Histamine · H₂',{s:14,w:700,a:'middle',c:'--blue'})
   +L(118,98,300,140,'--muted',{m:1})+L(320,98,320,140,'--muted',{m:1})+L(522,98,340,140,'--muted',{m:1}));
  b+=G(1,R(200,146,240,54,'--violet-soft',{sc:'--violet'})
   +T(320,170,'H⁺/K⁺-ATPase',{s:16,w:700,a:'middle',c:'--violet'})
   +T(320,190,'ปั๊มสุดท้ายที่ปล่อยกรดออกมา',{s:12,a:'middle',c:'--ink2'})
   +L(320,200,320,226,'--muted',{m:1})
   +R(236,228,168,42,'--surface2',{sc:'--line'})+T(320,254,'HCl ในกระเพาะ',{s:14,w:700,a:'middle',c:'--ink'}));
  b+=G(2,T(560,124,'H2RA ปิดทางเดียว',{s:12.5,w:700,a:'middle',c:'--saf'})
   +T(130,172,'PPI ปิดที่ปลายทาง',{s:12.5,w:700,a:'middle',c:'--violet'})
   +T(320,296,'ปิดที่ปลายทางจึงคุมกรดได้ไม่ว่าจะถูกกระตุ้นด้วยทางไหน PPI จึงแรงกว่า H2RA มาก',{s:13,w:700,a:'middle',c:'--ink'}));
  return b}};

/* ---------- 2. แกน PPI ---------- */
FIG.ppiCore={title:'แกนของ PPI สามส่วน',h:310,
 steps:['วง pyridine','สะพาน sulfinyl','วง benzimidazole'],
 body:()=>{
  const m=M();
  const py=ar(m,6,150,150,36,0,{3:['N','--blue']});
  const c=sub(m,py,150,150,1,26);
  const s=ch(m,c,34,24,'S','--saf');
  const o=ch(m,s,0,-44,'O','--bad');m.b[m.b.length-1][2]=2;m.b[m.b.length-1][3]=1;
  const bz=ar(m,6,430,150,36,0);
  const im=fuse(m,bz+5,bz+4,5,[430,150],{2:['N','--blue'],4:['N','--blue']},false);
  dbl(m,im.idx[2],im.idx[3],im.cx,im.cy);
  bond(m,s,im.idx[3]);
  sub(m,py,150,150,0,24,'OCH₃','--ink2');
  sub(m,bz,430,150,1,24,'OCH₃','--ink2');
  const nv=m.v.length;
  let b='';
  b+=G(0,draw({v:m.v,b:m.b.slice(0,6),hi:[],t:[]})+T(150,70,'Pyridine',{s:15,w:700,a:'middle',c:'--blue'})
   +T(150,268,'ส่วนที่รับโปรตอน',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  b+=G(1,draw({v:m.v,b:m.b.slice(6,9),hi:[],t:[]})+T(320,250,'Sulfinyl S=O',{s:14,w:700,a:'middle',c:'--saf'})
   +T(320,272,'หัวใจของการออกฤทธิ์',{s:12.5,w:700,a:'middle',c:'--saf'}));
  b+=G(2,draw({v:m.v,b:m.b.slice(9),hi:[],t:[]})+T(452,70,'Benzimidazole',{s:15,w:700,a:'middle',c:'--violet'})
   +T(452,268,'ส่วนที่ไปจับปั๊ม',{s:12.5,w:700,a:'middle',c:'--violet'})
   +T(320,300,'ยาแต่ละตัวต่างกันแค่หมู่แทนที่บนสองวงนี้ เช่น omeprazole เป็น OCH₃ ส่วน lansoprazole เป็น OCH₂CF₃',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  return b}};

/* ---------- 3. ขั้นการกระตุ้น ---------- */
FIG.ppiAct={title:'ยาที่ติดอาวุธเฉพาะในที่ที่เป็นกรดจัด',h:280,
 steps:['กลืนลงไป','สะสมใน canaliculus','เปลี่ยนเป็น sulfenamide','ล็อกปั๊มถาวร'],
 body:()=>{
  const box=(x,f,sc,t1,t2,t3)=>R(x,70,142,110,f,{sc:sc,r:12})+T(x+71,98,t1,{s:13.5,w:700,a:'middle',c:sc})
   +T(x+71,126,t2,{s:11.5,a:'middle',c:'--ink2'})+T(x+71,148,t3,{s:11.5,a:'middle',c:'--ink2'});
  const ar2=x=>T(x,130,'→',{s:24,w:700,a:'middle',c:'--muted'});
  let b='';
  b+=G(0,box(10,'--surface','--line','เป็นกลาง','ไม่มีประจุ จึงเดินผ่าน','เยื่อหุ้มเซลล์ได้'));
  b+=G(1,ar2(166)+box(176,'--blue-soft','--blue','ถูกโปรตอน','ใน canaliculus pH < 2','มีประจุแล้วออกไม่ได้'));
  b+=G(2,ar2(332)+box(342,'--saf-soft','--saf','Sulfenamide','รูปที่ว่องไวมาก','พร้อมจับกำมะถัน'));
  b+=G(3,ar2(498)+box(508,'--violet-soft','--violet','S–S กับ cysteine','ล็อกปั๊มถาวร','สร้างปั๊มใหม่ 24–48 ชม.'));
  b+=G(1,T(320,212,'เพราะสะสมเฉพาะที่ปั๊มเท่านั้น ยาจึงออกฤทธิ์ตรงจุดและไม่กวนที่อื่น',{s:13,w:700,a:'middle',c:'--ink'}));
  b+=G(3,T(320,248,'ฤทธิ์หายก็ต่อเมื่อเซลล์สร้างปั๊มใหม่ ไม่ใช่เมื่อยาหมดจากเลือด นี่คือเหตุผลที่ให้วันละครั้งได้',{s:13,w:700,a:'middle',c:'--violet'}));
  return b}};

/* ---------- 4. R กับ S ---------- */
FIG.ppiEso={title:'Omeprazole กับ Esomeprazole ต่างกันที่กำมะถัน',h:290,
 steps:['R-form','S-form (esomeprazole)'],
 body:()=>{
  const mk=(cx,wedge)=>{const m=M();
   const a=add(m,[[cx-50,150]]);const s=add(m,[[cx,150,'S','--saf']]);bond(m,a,s);
   const c=add(m,[[cx+50,150]]);bond(m,s,c);
   const o=add(m,[[cx,96,'O','--bad']]);m.b.push([s,o,wedge?'w':1]);
   if(!wedge){for(let i=0;i<4;i++)m.b.push([s,o,1]);}
   return m};
  let b='';
  b+=G(0,draw(mk(170,false))+T(170,66,'R-omeprazole',{s:15,w:700,a:'middle',c:'--ink2'})
   +T(170,206,'ถูก CYP2C19 ทำลายเร็ว',{s:12.5,w:700,a:'middle',c:'--ink2'})
   +T(170,228,'ระดับยาต่ำกว่า',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  b+=G(1,draw(mk(470,true))+T(470,66,'S-omeprazole = Esomeprazole',{s:15,w:700,a:'middle',c:'--ok'})
   +T(470,206,'ถูกทำลายช้ากว่า',{s:12.5,w:700,a:'middle',c:'--ok'})
   +T(470,228,'ระดับยาสูงและอยู่นานกว่า',{s:12.5,w:700,a:'middle',c:'--ok'})
   +T(320,264,'omeprazole ที่ขายทั่วไปเป็นของผสมครึ่งต่อครึ่ง ส่วน esomeprazole คัดเอาเฉพาะข้างที่ทนกว่า',{s:13,w:700,a:'middle',c:'--ink'}));
  return b}};

/* ---------- 5. drug interaction ---------- */
FIG.ppiDI={title:'สองกลุ่มปฏิกิริยาที่ต้องจำ',h:270,
 steps:['ผ่านเอนไซม์ CYP2C19','ผ่านการลดกรด'],
 body:()=>{
  let b='';
  b+=G(0,R(30,56,274,180,'--saf-soft',{sc:'--saf'})
   +T(167,84,'ทาง CYP2C19',{s:15,w:700,a:'middle',c:'--saf'})
   +T(167,114,'Omeprazole และ esomeprazole',{s:12.5,w:700,a:'middle',c:'--ink'})
   +T(167,136,'ยับยั้งเอนไซม์นี้',{s:12.5,a:'middle',c:'--ink2'})
   +T(167,166,'Clopidogrel เป็น prodrug',{s:12.5,w:700,a:'middle',c:'--ink'})
   +T(167,188,'ที่ต้องใช้ CYP2C19 เปลี่ยนรูป',{s:12.5,a:'middle',c:'--ink2'})
   +T(167,216,'→ เลือก pantoprazole หรือ rabeprazole',{s:12.5,w:700,a:'middle',c:'--saf'}));
  b+=G(1,R(336,56,274,180,'--blue-soft',{sc:'--blue'})
   +T(473,84,'ทางการลดกรด',{s:15,w:700,a:'middle',c:'--blue'})
   +T(473,114,'ยาที่ต้องใช้กรดในการดูดซึม',{s:12.5,w:700,a:'middle',c:'--ink'})
   +T(473,140,'ketoconazole · itraconazole',{s:12.5,a:'middle',c:'--ink2'})
   +T(473,162,'ธาตุเหล็ก · แคลเซียมคาร์บอเนต',{s:12.5,a:'middle',c:'--ink2'})
   +T(473,184,'วิตามิน B12',{s:12.5,a:'middle',c:'--ink2'})
   +T(473,216,'→ ดูดซึมลดลงเมื่อใช้ PPI นาน',{s:12.5,w:700,a:'middle',c:'--blue'}));
  return b}};

/* ---------- แทรกเป็นขั้นที่ 5 ---------- */
try{
 const L=LESSONS.find(x=>x.id==='mchem');
 if(L&&!L.steps.some(s=>s.t.indexOf('วาดใหม่ · PPI')===0)){
  const i=L.steps.findIndex(s=>s.t.indexOf('วาดใหม่ · Antihistamine')===0);
  L.steps.splice(i<0?0:i+1,0,{
   t:'วาดใหม่ · PPI',
   key:'กรดถูกกระตุ้นได้ 3 ทาง (gastrin, acetylcholine, histamine) แต่ปลายทางเดียวคือ H+/K+-ATPase; H2RA ปิดทางเดียว PPI ปิดปลายทางจึงแรงกว่า • แกน PPI = pyridine + sulfinyl (S=O) + benzimidazole ต่างกันแค่หมู่แทนที่ • เป็น weak base prodrug ที่เป็นกลางจึงผ่านเยื่อหุ้มได้ พอถึง canaliculus ที่ pH < 2 ถูกโปรตอนจนมีประจุและออกไม่ได้ แล้วเปลี่ยนเป็น sulfenamide จับ cysteine ของปั๊มด้วยพันธะ disulfide แบบถาวร ฤทธิ์หายเมื่อสร้างปั๊มใหม่ 24–48 ชม. • ต้องเคลือบ enteric และกินก่อนอาหาร 30–60 นาที ห้ามบดเม็ด • esomeprazole = S-enantiomer ถูก CYP2C19 ทำลายช้ากว่า ระดับยาสูงและนานกว่า • omeprazole และ esomeprazole ยับยั้ง CYP2C19 จึงลดฤทธิ์ clopidogrel ให้เลือก pantoprazole หรือ rabeprazole • ลดกรดจึงลดการดูดซึม ketoconazole itraconazole ธาตุเหล็ก B12 แคลเซียมคาร์บอเนต • ใช้นานเสี่ยงกระดูกหัก แมกนีเซียมต่ำ และ C. difficile',
   body:
    HOOK('ชุดที่ 5','PPI คือยาที่ออกแบบให้ตัวเอง<b>ไม่มีฤทธิ์</b> จนกว่าจะไปถึงที่ที่เป็นกรดจัดที่สุดในร่างกาย ซึ่งมีอยู่ที่เดียว')+
    SEC('ทำไมต้องปิดที่ปลายทาง')+
    F('ppiAcid')+
    P('เซลล์ parietal ถูกกระตุ้นได้ 3 ทาง แต่ทุกทางไปจบที่ปั๊มตัวเดียวกัน · <b>H2RA ปิดได้ทางเดียว</b> กรดจึงยังหลั่งจาก gastrin และ acetylcholine ได้ · <b>PPI ปิดที่ปั๊ม</b> จึงคุมได้หมด')+
    SEC('แกนโครงสร้าง')+
    F('ppiCore')+
    SEC('ขั้นตอนที่เปลี่ยนยาให้ออกฤทธิ์')+
    F('ppiAct')+
    EXBM('สิ่งที่ตามมาจากกลไกนี้',UL([
     '<b>ต้องเคลือบ enteric</b> เพราะถ้าโดนกรดในกระเพาะก่อน ยาจะถูกกระตุ้นผิดที่แล้วเสียไปเปล่า ๆ · <b>ห้ามบดหรือเคี้ยวเม็ด</b>',
     '<b>กินก่อนอาหาร 30–60 นาที</b> เพราะยาจับได้เฉพาะปั๊มที่<b>กำลังทำงาน</b> และอาหารคือสิ่งที่ปลุกปั๊มให้ตื่น',
     '<b>ยังไม่เห็นผลเต็มที่ในวันแรก</b> ต้องใช้ 3–5 วันจึงคุมกรดได้เต็มที่ เพราะต้องรอให้ปั๊มรุ่นต่อ ๆ มาถูกจับจนหมด',
     '<b>ฤทธิ์อยู่นานกว่าค่าครึ่งชีวิตของยามาก</b> ค่าครึ่งชีวิตในเลือดเพียง 1–2 ชั่วโมง แต่คุมกรดได้ทั้งวัน']))+
    SEC('Omeprazole กับ esomeprazole')+
    F('ppiEso')+
    WHY('กำมะถันของ PPI มีหมู่ต่างกันสี่ด้าน จึงเป็น<b>ศูนย์ไครัล</b> · เอนไซม์ CYP2C19 ทำลาย <b>R-form เร็วกว่า</b> การแยกเอาเฉพาะ <b>S-form</b> จึงได้ยาที่ระดับสูงกว่าและสม่ำเสมอกว่าในขนาดที่เท่ากัน')+
    SEC('ปฏิกิริยาระหว่างยา')+
    F('ppiDI')+
    TRAP('<b>คู่ที่ออกสอบบ่อยที่สุดคือ PPI กับ clopidogrel</b> · clopidogrel เป็น prodrug ที่ต้องอาศัย <b>CYP2C19</b> เปลี่ยนเป็นรูปออกฤทธิ์ · omeprazole และ esomeprazole ยับยั้งเอนไซม์นี้ จึงลดฤทธิ์ต้านเกล็ดเลือด · ถ้าจำเป็นต้องใช้คู่กันให้เลือก <b>pantoprazole</b> หรือ <b>rabeprazole</b>')+
    EXBM('ผลจากการใช้ระยะยาว',TB(['ผล','กลไก'],[
     ['<b>กระดูกหักง่ายขึ้น</b>','ลดการดูดซึมแคลเซียมที่ต้องอาศัยกรด'],
     ['<b>แมกนีเซียมในเลือดต่ำ</b>','รบกวนการดูดซึมที่ลำไส้ · ทำให้ชักหรือหัวใจเต้นผิดจังหวะได้'],
     ['<b>ติดเชื้อ C. difficile และปอดอักเสบ</b>','กรดคือด่านฆ่าเชื้อด่านแรก เมื่อกรดน้อยเชื้อผ่านได้มากขึ้น'],
     ['<b>วิตามิน B12 ต่ำ</b>','ต้องใช้กรดแยก B12 ออกจากโปรตีนในอาหาร'],
     ['<b>Rebound acid hypersecretion</b>','หยุดยาทันทีแล้วกรดพุ่งกลับ จึงควร<b>ค่อย ๆ ลดขนาด</b>']]))+
    RECAP([
     'กรดกระตุ้นได้ 3 ทาง แต่ปลายทางเดียวคือ H⁺/K⁺-ATPase',
     'แกน PPI = pyridine + sulfinyl + benzimidazole',
     'เป็น prodrug ที่ถูกกระตุ้นด้วยกรดเฉพาะที่ปั๊ม แล้วจับแบบถาวร',
     'เคลือบ enteric · กินก่อนอาหาร 30–60 นาที · ห้ามบดเม็ด',
     'esomeprazole คือ S-enantiomer ที่ถูก CYP2C19 ทำลายช้ากว่า',
     'omeprazole ยับยั้ง CYP2C19 จึงกวน clopidogrel ให้เลือก pantoprazole',
     'ใช้นานเสี่ยงกระดูกหัก แมกนีเซียมต่ำ B12 ต่ำ และ C. difficile'])
  });
  if(typeof route==='function')route();
 }
}catch(e){console.error('mchem ppi failed',e)}
})();
