/* ===== Med chem · ชุดที่ 6 · ยาต้านไวรัส ===== */
(function(){
const E=MCE,{M,add,bond,dbl,ar,sat,sub,fuse,ringFrom,ringFromRing,poly,txt,fit,draw,XF,RING}=E;
const ch=(m,i,dx,dy,lab,col)=>{const p=m.v[i];const j=add(m,[[p[0]+dx,p[1]+dy,lab,col]]);bond(m,i,j);return j};

/* เบสไพริมิดีน (thymine หรือ cytosine) · คืน index ของ N1 ที่ใช้ต่อกับน้ำตาล */
function pyrim(m,cx,cy,r,kind){
 const o=sat(m,6,cx,cy,r,0,{3:['N','--blue'],5:['N','--blue']});
 dbl(m,o+1,o+2,cx,cy);
 const a=sub(m,o,cx,cy,4,24,'O','--bad');m.b[m.b.length-1]=[o+4,a,2,1];
 if(kind==='t'){const b2=sub(m,o,cx,cy,0,24,'O','--bad');m.b[m.b.length-1]=[o,b2,2,1];
  sub(m,o,cx,cy,1,24,'CH₃','--ink2')}
 else sub(m,o,cx,cy,0,24,'NH₂','--violet');
 return o+3}
/* น้ำตาล 5 เหลี่ยม · คืน {o, c3, c4} */
function sugar(m,cx,cy,r,het){
 const o=sat(m,5,cx,cy,r,0,{4:[het||'O','--agar']});
 return{o:o,c1:o,c2:o+1,c3:o+2,c4:o+3}}

/* เบสพิวรีน · amino=true สำหรับ guanine, false สำหรับ hypoxanthine · คืน index ของ N9 */
function purin(m,cx,cy,r,amino){
 const o=ar(m,6,cx,cy,r,0,{1:['N','--blue'],3:['N','--blue']});
 const f=fuse(m,o+4,o+5,5,[cx,cy],{2:['N','--blue'],4:['N','--blue']},false);
 dbl(m,f.idx[2],f.idx[3],f.cx,f.cy);
 sub(m,o,cx,cy,0,24,'O','--bad');
 if(amino)sub(m,o,cx,cy,2,24,'NH₂','--violet');
 return f.idx[4]}

/* ---------- 1. วงจรไวรัสกับตำแหน่งยา ---------- */
FIG.avCycle={title:'ยาต้าน HIV แต่ละกลุ่มตัดคนละขั้น',h:320,
 steps:['เข้าเซลล์','ถอดรหัสเป็น DNA','แทรกและสร้างโปรตีน'],
 body:()=>{
  const row=(y,t,d,c)=>R(40,y,560,62,'--'+c+'-soft',{sc:'--'+c,r:12})
   +T(320,y+26,t,{s:14.5,w:700,a:'middle',c:'--'+c})
   +T(320,y+48,d,{s:12.5,a:'middle',c:'--ink2'});
  let b='';
  b+=G(0,row(46,'Entry และ fusion inhibitor','maraviroc บล็อก CCR5 · enfuvirtide บล็อกการหลอมรวม','ok'));
  b+=G(1,row(118,'NRTIs และ NNRTIs','ตัดที่ reverse transcriptase คนละตำแหน่ง','violet'));
  b+=G(2,row(190,'Integrase inhibitor','dolutegravir · raltegravir กันไม่ให้ DNA แทรกเข้าโครโมโซม','blue')
   +row(262,'Protease inhibitor','ritonavir · lopinavir กันการตัดโปรตีนให้สมบูรณ์','saf'));
  return b}};

/* ---------- 2. กายวิภาคของ nucleoside ---------- */
FIG.avNucleo={title:'ทำไมตำแหน่ง 3′ ถึงสำคัญที่สุด',h:330,
 steps:['เบสกับน้ำตาล','ตำแหน่ง 5′ ใช้ต่อฟอสเฟต','ตำแหน่ง 3′ ใช้ต่อเบสตัวถัดไป'],
 body:()=>{
  const m=M();
  const n1=pyrim(m,300,96,34,'t');
  const sg=sugar(m,300,196,32);
  bond(m,sg.c1,n1);
  const oh5=sub(m,sg.o,300,196,3,26,'OH','--violet');
  const oh3=sub(m,sg.o,300,196,2,26,'OH','--bad');
  let b='';
  b+=G(0,draw(m)+T(132,96,'เบส',{s:14,w:700,a:'middle',c:'--blue'})+T(132,196,'น้ำตาล',{s:14,w:700,a:'middle',c:'--agar'}));
  b+=G(1,T(176,254,'5′ · ต่อฟอสเฟตตรงนี้',{s:12.5,w:700,a:'middle',c:'--violet'}));
  b+=G(2,'<circle cx="368" cy="250" r="30" style="fill:none;stroke:var(--bad);stroke-width:3;stroke-dasharray:6 5"/>'
   +T(470,290,'3′ · ต้องมี OH เบสตัวถัดไปจึงต่อได้',{s:12.5,w:700,a:'middle',c:'--bad'})
   +T(320,320,'ยากลุ่ม NRTIs เปลี่ยนตำแหน่ง 3′ ให้ไม่มี OH สายจึงจบตรงนั้น',{s:13.5,w:700,a:'middle',c:'--bad'}));
  return b}};

/* ---------- 3. NRTIs สี่ตัว ---------- */
FIG.avNRTI={title:'NRTIs — ดูที่ตำแหน่ง 3′ ของทุกตัว',h:448,
 steps:['Zidovudine (AZT)','Stavudine (d4T)','Lamivudine (3TC)','Didanosine (ddI)'],
 body:()=>{
  const names=['Zidovudine · AZT','Stavudine · d4T','Lamivudine · 3TC','Didanosine · ddI'],
   note=['3′ เป็น azide','3′,4′ เป็นพันธะคู่','3′ ถูกแทนด้วย S','ไม่มีหมู่ใดที่ 3′'];
  const pos=[[18,52],[330,52],[18,244],[330,244]];
  function frag(k){
   const m=M();
   const n1=k===3?purin(m,-118,0,26,false):pyrim(m,-116,0,30,k===2?'c':'t');
   const sg=sugar(m,0,0,28,k===2?'S':'O');
   bond(m,sg.c1,n1);
   sub(m,sg.o,0,0,3,24,'OH','--violet');
   if(k===0)sub(m,sg.o,0,0,2,24,'N₃','--bad');
   if(k===1)dbl(m,sg.c2,sg.c3,0,0);
   if(k===2)m.v[sg.o+4][2]='S';
   return m}
  let b='';
  for(let k=0;k<4;k++){const cx=pos[k][0],cy=pos[k][1];
   b+=G(k,'<rect x="'+cx+'" y="'+cy+'" width="292" height="178" rx="13" style="fill:var(--surface2);stroke:var(--line)"/>'
    +T(cx+12,cy+22,names[k],{s:13.5,w:700,c:'--violet'})
    +T(cx+280,cy+22,note[k],{s:12,w:700,a:'end',c:'--bad'})
    +draw(fit(frag(k),cx+12,cy+32,268,138)));}
  b+=G(0,T(320,438,'ทุกตัวไม่มี OH ที่ 3′ จึงเป็น chain terminator เหมือนกันหมด',{s:13,w:700,a:'middle',c:'--ink2'}));
  return b}};

/* ---------- 4. ขั้นเติมฟอสเฟต ---------- */
FIG.avPhos={title:'NRTIs ต้องเติมฟอสเฟตสามขั้น NtRTIs เหลือสอง',h:260,
 steps:['NRTIs','NtRTIs'],
 body:()=>{
  const node=(x,y,t,c)=>'<circle cx="'+x+'" cy="'+y+'" r="26" style="fill:var(--'+c+'-soft);stroke:var(--'+c+');stroke-width:2"/>'
   +T(x,y+5,t,{s:12,w:700,a:'middle',c:'--'+c});
  let b='';
  b+=G(0,T(90,78,'NRTIs',{s:15,w:700,a:'middle',c:'--violet'})
   +node(176,78,'ยา','violet')+L(206,78,254,78,'--muted',{m:1})
   +node(284,78,'MP','violet')+L(314,78,362,78,'--muted',{m:1})
   +node(392,78,'DP','violet')+L(422,78,470,78,'--muted',{m:1})
   +node(500,78,'TP','ok')
   +T(560,78,'ออกฤทธิ์',{s:12.5,w:700,c:'--ok'})
   +T(338,122,'ต้องผ่านเอนไซม์ของเซลล์ 3 ครั้ง · ขั้นแรกมักเป็นคอขวด',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  b+=G(1,T(90,186,'NtRTIs',{s:15,w:700,a:'middle',c:'--ok'})
   +node(284,186,'ยา','ok')+L(314,186,362,186,'--muted',{m:1})
   +node(392,186,'DP','ok')+L(422,186,470,186,'--muted',{m:1})
   +node(500,186,'TP','ok')
   +T(560,186,'ออกฤทธิ์',{s:12.5,w:700,c:'--ok'})
   +T(338,230,'tenofovir และ adefovir มีฟอสเฟตติดมาแล้ว และเป็น ester prodrug เพราะประจุลบทำให้ดูดซึมไม่ได้',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  return b}};

/* ---------- 5. NNRTIs ---------- */
FIG.avNNRTI={title:'NRTIs กับ NNRTIs จับคนละที่บนเอนไซม์เดียวกัน',h:300,
 steps:['ตำแหน่งเร่งปฏิกิริยา','กระเป๋าข้าง'],
 body:()=>{
  let b='';
  b+='<path d="M120,96 q200,-40 400,0 q40,70 0,140 q-200,40 -400,0 q-40,-70 0,-140 z" style="fill:var(--surface2);stroke:var(--line);stroke-width:2"/>';
  b+=T(320,80,'Reverse transcriptase',{s:14.5,w:700,a:'middle',c:'--ink2'});
  b+=G(0,'<circle cx="250" cy="166" r="34" style="fill:var(--violet-soft);stroke:var(--violet);stroke-width:2"/>'
   +T(250,172,'NRTI',{s:12.5,w:700,a:'middle',c:'--violet'})
   +T(250,240,'catalytic site',{s:12.5,w:700,a:'middle',c:'--violet'})
   +T(250,262,'แข่งกับเบสจริง',{s:12,a:'middle',c:'--ink2'}));
  b+=G(1,'<circle cx="420" cy="166" r="34" style="fill:var(--saf-soft);stroke:var(--saf);stroke-width:2"/>'
   +T(420,172,'NNRTI',{s:12,w:700,a:'middle',c:'--saf'})
   +T(420,240,'allosteric site',{s:12.5,w:700,a:'middle',c:'--saf'})
   +T(420,262,'บิดรูปเอนไซม์ · non-competitive',{s:12,a:'middle',c:'--ink2'})
   +T(320,292,'รุ่น 1 (nevirapine efavirenz) กลายพันธุ์จุดเดียวก็ดื้อทั้งกลุ่ม · รุ่น 2 (etravirine rilpivirine) บิดตัวได้จึงทนกว่า',{s:12.5,w:700,a:'middle',c:'--ink'}));
  return b}};

/* ---------- 6. acyclovir ---------- */
FIG.avACV={title:'Acyclovir — น้ำตาลที่ถูกตัดครึ่ง',h:360,
 steps:['Guanosine ของจริง','Acyclovir ที่ขาดวง','ถูกปลุกด้วยเอนไซม์ของไวรัสเท่านั้น'],
 body:()=>{
  const mkbase=(m,cx,cy)=>purin(m,cx,cy,30,true);
  const m0=M();const n0=mkbase(m0,150,110);
  const sg=sugar(m0,150,218,30);bond(m0,sg.c1,n0);
  sub(m0,sg.o,150,218,2,24,'OH','--bad');
  sub(m0,sg.o,150,218,3,24,'OH','--violet');
  const m1=M();const n1=mkbase(m1,470,110);
  const a=ch(m1,n1,0,42),bq=ch(m1,a,42,22,'O','--agar'),c=ch(m1,bq,42,-22);
  ch(m1,c,42,22,'OH','--violet');
  let b='';
  b+=G(0,draw(m0)+T(150,38,'Guanosine',{s:15,w:700,a:'middle',c:'--ink'})
   +T(150,292,'มีน้ำตาลวงสมบูรณ์ และมี OH ที่ 3′',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  b+=G(1,draw(m1)+T(470,38,'Acyclovir',{s:15,w:700,a:'middle',c:'--violet'})
   +T(470,292,'เหลือแค่สายเปิด ไม่มีตำแหน่ง 3′ ให้ต่อสาย',{s:12.5,w:700,a:'middle',c:'--violet'}));
  b+=G(2,R(40,310,560,34,'--ok-soft',{sc:'--ok',r:10})
   +T(320,332,'ขั้นแรกของการเติมฟอสเฟตใช้ thymidine kinase ของไวรัสเท่านั้น ยาจึงติดอาวุธเฉพาะในเซลล์ที่ติดเชื้อ',{s:12.5,w:700,a:'middle',c:'--ok'}));
  return b}};

/* ---------- แทรกเป็นขั้นที่ 6 ---------- */
try{
 const L=LESSONS.find(x=>x.id==='mchem');
 if(L&&!L.steps.some(s=>s.t.indexOf('วาดใหม่ · ยาต้านไวรัส')===0)){
  const i=L.steps.findIndex(s=>s.t.indexOf('วาดใหม่ · PPI')===0);
  L.steps.splice(i<0?0:i+1,0,{
   t:'วาดใหม่ · ยาต้านไวรัส',
   key:'ตำแหน่งออกฤทธิ์ตามวงจรไวรัส: entry/fusion → reverse transcriptase (NRTIs NNRTIs) → integrase → protease • nucleoside = เบส + น้ำตาล; ต้องมี OH ที่ 3′ สายถึงต่อได้ NRTIs ทุกตัวจึงเปลี่ยนตำแหน่ง 3′ (AZT เป็น azide, d4T เป็นพันธะคู่, 3TC มี S แทน C, ddI ไม่มีหมู่) จึงเป็น chain terminator • NRTIs ต้อง phosphorylate 3 ขั้น ส่วน NtRTIs (tenofovir adefovir) มีฟอสเฟตแล้วเหลือ 2 ขั้น และเป็น ester prodrug • NNRTIs จับ allosteric site แบบ non-competitive รูป butterfly; รุ่น 1 ดื้อง่ายจาก K103N รุ่น 2 diarylpyrimidine บิดตัวได้ • acyclovir คือ guanosine ที่ตัดวงน้ำตาลเหลือสายเปิด ถูกกระตุ้นขั้นแรกด้วย thymidine kinase ของไวรัสเท่านั้น • valacyclovir เป็น L-valine ester เพิ่ม BA จาก 20% เป็น 55%; famciclovir → penciclovir ผ่าน xanthine oxidase',
   body:
    HOOK('ชุดที่ 6','ไวรัสใช้เครื่องจักรของเซลล์เราเป็นหลัก ยาจึงต้องเล็งไปที่ของไม่กี่อย่างที่เป็นของไวรัสเองเท่านั้น')+
    SEC('แผนที่ของยาทั้งหมด')+
    F('avCycle')+
    SEC('กายวิภาคของ nucleoside')+
    F('avNucleo')+
    WHY('การต่อสาย DNA คือการเอาฟอสเฟตที่ตำแหน่ง 5′ ของเบสตัวใหม่ มาเชื่อมกับ <b>OH ที่ตำแหน่ง 3′</b> ของเบสตัวเดิม · ถ้าตัวที่ถูกใส่เข้าไป<b>ไม่มี 3′-OH</b> สายก็จบตรงนั้นทันที เรียกว่า <b>chain terminator</b>')+
    SEC('NRTIs — ดูที่ 3′ ของทุกตัว')+
    F('avNRTI')+
    EXBM('พิษที่ผูกกับโครงสร้าง',TB(['ยา','จำอะไร'],[
     ['<b>Zidovudine (AZT)</b>','<b>กดไขกระดูก</b> ซีดและเม็ดเลือดขาวต่ำ'],
     ['<b>Stavudine (d4T) และ didanosine (ddI)</b>','<b>ปลายประสาทอักเสบ</b> และ <b>lactic acidosis</b> จากพิษต่อไมโทคอนเดรีย · ddI ยัง<b>ทำให้ตับอ่อนอักเสบ</b>'],
     ['<b>Lamivudine (3TC) และ emtricitabine (FTC)</b>','<b>ทนได้ดีที่สุด</b> · ใช้ได้กับไวรัสตับอักเสบบีด้วย'],
     ['<b>Abacavir (ABC)</b>','<b>แพ้รุนแรงในผู้ที่มียีน HLA-B*5701</b> ต้องตรวจก่อนใช้']]))+
    SEC('ทำไม NtRTIs ถึงเร็วกว่า')+
    F('avPhos')+
    TRAP('<b>Tenofovir มีสองรูป</b> · <b>TDF</b> ให้ระดับยาในเลือดสูงจึงเสี่ยง<b>พิษต่อไตและกระดูก</b> · <b>TAF</b> เป็น prodrug รุ่นใหม่ที่ปล่อยยาในเซลล์เป้าหมาย ใช้ขนาดต่ำกว่าสิบเท่าและปลอดภัยต่อไตมากกว่า')+
    SEC('NNRTIs จับคนละที่')+
    F('avNNRTI')+
    EXBM('เทียบสองกลุ่มที่โจมตีเอนไซม์เดียวกัน',TB(['','<b>NRTIs</b>','<b>NNRTIs</b>'],[
     ['เป็นอะไร','สารเลียนแบบเบส','สารเคมีที่ไม่เหมือนเบสเลย'],
     ['ต้องเปลี่ยนรูปก่อนไหม','<b>ต้อง phosphorylate 3 ขั้น</b>','<b>ไม่ต้อง</b> ออกฤทธิ์ได้ทันที'],
     ['จับที่ไหน','<b>catalytic site</b> แข่งกับเบสจริง','<b>allosteric site</b> แบบ non-competitive'],
     ['ดื้อยา','ต้องสะสมหลายการกลายพันธุ์','<b>จุดเดียว (K103N) ก็ดื้อทั้งกลุ่ม</b> ในรุ่น 1'],
     ['ใช้กับไวรัสอะไร','HIV-1 และ HIV-2','<b>HIV-1 เท่านั้น</b>']]))+
    TRAP('<b>Efavirenz</b> ทำให้ฝันร้าย เวียนหัว และอารมณ์แปรปรวน จึงแนะนำให้กิน<b>ก่อนนอนและตอนท้องว่าง</b> · <b>Nevirapine</b> เสี่ยง<b>ผื่นรุนแรงและตับอักเสบ</b> จึงต้องเริ่มด้วยขนาดต่ำก่อนสองสัปดาห์')+
    SEC('ยาต้านเริมและงูสวัด')+
    F('avACV')+
    EXBM('Prodrug ของกลุ่มเริม',UL([
     '<b>Valacyclovir</b> = acyclovir ที่ติด <b>L-valine</b> ทำให้ถูกดูดซึมผ่านตัวขนส่งกรดอะมิโน <b>BA เพิ่มจากราว 20% เป็น 55%</b>',
     '<b>Famciclovir</b> ถูกเปลี่ยนเป็น <b>penciclovir</b> โดยอาศัย <b>xanthine oxidase</b>',
     '<b>Ganciclovir</b> ใช้กับ CMV แต่<b>กดไขกระดูกแรง</b>',
     'ทุกตัวขับทางไต ต้อง<b>ปรับขนาดตามการทำงานของไต</b> และให้ดื่มน้ำมาก ๆ เพราะตกผลึกที่ท่อไตได้']))+
    RECAP([
     'ต้องมี 3′-OH สาย DNA จึงต่อได้ · NRTIs ทุกตัวตัดตรงนี้',
     'NRTIs เติมฟอสเฟต 3 ขั้น · NtRTIs เหลือ 2 ขั้นและเป็น ester prodrug',
     'NNRTIs จับ allosteric site แบบ non-competitive · ใช้กับ HIV-1 เท่านั้น',
     'abacavir ต้องตรวจ HLA-B*5701 · AZT กดไขกระดูก · d4T และ ddI พิษต่อปลายประสาท',
     'acyclovir ถูกปลุกด้วย thymidine kinase ของไวรัส จึงปลอดภัยกับเซลล์ปกติ',
     'valacyclovir และ famciclovir เป็น prodrug ที่เพิ่มการดูดซึม'])
  });
  if(typeof route==='function')route();
 }
}catch(e){console.error('mchem av failed',e)}
})();
