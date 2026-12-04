/* ===================== C5 · AKI ===================== */
FIG.akiCause={title:'AKI 3 ประเภท ตามตำแหน่งที่เกิดปัญหา',h:300,steps:['Prerenal — เลือดเข้าไตน้อยลง','Intrinsic — เนื้อไตเองเสียหาย','Postrenal — ทางออกปัสสาวะอุดกั้น'],body:()=>{let b='';
b+=G(0,KID(290,50,1.15,'--agar')+T(324,236,'ไต',{s:13,w:700,a:'middle',c:'--agar'}));
b+=G(0,L(90,108,274,104,'--saf',{m:1,w:3.5})+T(90,94,'เลือดเข้าไต (renal artery)',{s:13,w:700,c:'--saf'})+NOTE(16,150,240,104,'--saf',['1 · Prerenal','เลือดไปเลี้ยงไตน้อยลง','ขาดน้ำ • hypovolemia','cardiac output ต่ำ','ยา ACEI / ARB']));
b+=G(1,C(320,100,18,'--violet-soft',{sc:'--violet',sw:2.5})+T(320,105,'glom',{s:10,a:'middle',c:'--violet'})+PA('M320,120 C300,140 340,150 318,170','none',{sc:'--violet',sw:3})+NOTE(392,22,236,122,'--violet',['2 · Intrinsic (ในเนื้อไต)','glomerulus → acute GN','ท่อไตตาย → ATN','ischemia • sepsis','amphotericin B • aminoglycoside','cisplatin']));
b+=G(2,PA('M326,206 C326,242 318,250 318,256','none',{sc:'--ok',sw:4})+E(318,274,28,16,'--ok-soft',{sc:'--ok'})+T(318,279,'กระเพาะปัสสาวะ',{s:10,a:'middle',c:'--ok'})+BLOCK(334,232,'','--bad')+NOTE(392,158,236,96,'--ok',['3 · Postrenal (อุดกั้น)','นิ่วท่อไต / กระเพาะปัสสาวะ','ต่อมลูกหมากโต','เนื้องอกกดทับทางเดินปัสสาวะ']));
return b}};

FIG.akiRev={title:'AKI ย้อนกลับได้ ถ้าจัดการสาเหตุทัน',h:200,steps:['เส้นทางของ AKI'],body:()=>{let b='';
b+=R(24,80,150,62,'--ok-soft',{sc:'--ok'})+T(99,106,'ไตปกติ',{s:15,w:700,a:'middle',c:'--ok'})+T(99,126,'GFR ปกติ',{s:12,a:'middle',c:'--ink2'});
b+=L(178,111,234,111,'--muted',{m:1});
b+=R(238,80,164,62,'--saf-soft',{sc:'--saf'})+T(320,104,'AKI',{s:16,w:700,a:'middle',c:'--saf'})+T(320,126,'เฉียบพลัน ชั่วโมง–วัน',{s:11.5,a:'middle',c:'--ink2'});
b+=PA('M300,78 C274,34 150,34 112,74','none',{sc:'--ok',sw:2.5})+T(206,28,'จัดการสาเหตุ + รักษาทัน → reversible',{s:13,w:700,a:'middle',c:'--ok'});
b+=L(406,111,460,111,'--muted',{m:1})+T(433,100,'ไม่ทัน',{s:11.5,a:'middle',c:'--bad'});
b+=R(464,56,160,50,'--bad-soft',{sc:'--bad'})+T(544,86,'CKD',{s:15,w:700,a:'middle',c:'--bad'});
b+=R(464,118,160,50,'--bad-soft',{sc:'--bad'})+T(544,148,'เสียชีวิต',{s:15,w:700,a:'middle',c:'--bad'});
return b}};

FIG.akiModel={title:'Conceptual model ของ AKI — complication เกิดได้ทุกระยะ',h:250,steps:['เส้นทางของ AKI ตาม KDIGO'],body:()=>{let b='';
 const xs=[60,172,284,396,508],lb=['Normal','Increased risk','Damage','GFR ลดลง','Kidney failure'],cs=['--ok','--saf','--violet','--violet','--bad'];
 for(let i=0;i<5;i++){b+=E(xs[i],150,52,30,cs[i]+'-soft',{sc:cs[i]})+T(xs[i],155,lb[i],{s:11.5,w:700,a:'middle',c:cs[i]});if(i<4)b+=L(xs[i]+54,150,xs[i+1]-54,150,'--muted',{m:1})}
 b+=L(562,150,596,150,'--muted',{m:1})+E(620,150,30,28,'--bad-soft',{sc:'--bad'})+T(620,155,'Death',{s:11,w:700,a:'middle',c:'--bad'});
 b+=R(190,36,320,44,'--bad-soft',{sc:'--bad'})+T(350,64,'Complications — เกิดได้จากทุกระยะ',{s:14,w:700,a:'middle',c:'--bad'});
 for(const x of [172,284,396,508])b+=L(x,120,340,82,'--muted',{d:1});
 b+=T(40,212,'ระยะที่แบ่งด้วย creatinine และ urine output = surrogate ของ GFR',{s:12,c:'--ink2'});
 b+=T(40,232,'Marker ของ damage: NGAL, KIM-1, IL-18',{s:12,c:'--ink2'});
 return b}};

FIG.akiPhase={title:'4 phase ของ ATN กับ GFR ที่เปลี่ยนไป',h:260,steps:['Initiation → Extension → Maintenance → Recovery'],body:()=>{let b='';
 b+=L(70,40,70,200,'--ink2')+L(70,200,600,200,'--ink2');
 b+=T(40,46,'GFR',{s:12,w:700,c:'--ink2'})+T(44,204,'0',{s:11,c:'--muted'})+T(600,222,'วัน',{s:11.5,a:'middle',c:'--muted'});
 b+=PA('M70,50 L150,50 L250,170 L400,170 L500,70 L590,62','none',{sc:'--violet',sw:3.5});
 b+=T(118,40,'Initiation',{s:12,w:700,a:'middle',c:'--saf'})+T(200,118,'Extension',{s:12,w:700,a:'middle',c:'--bad'})+T(325,190,'Maintenance',{s:12,w:700,a:'middle',c:'--ink2'})+T(470,110,'Recovery',{s:12,w:700,a:'middle',c:'--ok'});
 b+=NOTE(96,56,210,56,'--saf',['1 · Initiation','ischemia → cell injury','brush border หลุด → tubular obstruction']);
 b+=NOTE(316,42,300,56,'--bad',['2 · Extension','CMJ hypoxia • microvascular injury','coagulopathy และ inflammation']);
 b+=NOTE(234,212,186,42,'--blue',['3 · Maintenance','dedifferentiation • proliferation'],{s0:13,s:11.5});
 b+=NOTE(432,214,196,40,'--ok',['4 · Recovery','redifferentiation • repolarization'],{s0:13,s:11.5});
 return b}};

const _akiD={};
LESSONS.push({id:'aki',ch:5,exam:'จุดที่มาจากข้อสอบเก่า CC1/MCQ • กดหัวข้อเพื่อไปยังจุดนั้นในบทเรียน',short:'AKI',th:'ไตวายเฉียบพลัน (AKI)',hue:'agar',blurb:'นิยามและเกณฑ์ KDIGO → ระยะ 1–3 → สาเหตุ 3 ประเภท (prerenal / intrinsic / postrenal) และการแยก prerenal กับ intrinsic → การรักษา ภาวะแทรกซ้อน โภชนาการ และข้อบ่งชี้ฟอกไต AEIOU',steps:[

{t:'นิยาม เกณฑ์ KDIGO และระยะของ AKI',key:'AKI (ชื่อเดิม acute renal failure) = ไตทำงานแย่ลงเฉียบพลันภายในชั่วโมง–วัน ส่วนใหญ่ reversible • เกณฑ์ KDIGO 2012 เข้าข้อใดข้อหนึ่ง: SCr เพิ่ม ≥0.3 mg/dL ใน 48 ชม. • SCr เพิ่ม ≥1.5 เท่าของ baseline ใน 7 วัน • urine output <0.5 mL/kg/ชม. นาน 6 ชม. • ค่าที่เปลี่ยน: SCr↑ BUN↑ GFR/CrCl↓ • azotemia = BUN กับ SCr คั่ง • oliguria <400 mL/วัน • anuria <100 mL/วัน',body:
HOOK('ส่วนที่ 1 · นิยามและระยะ','ผู้ป่วยนอน ICU วันนี้ SCr 1.1 เมื่อวาน 0.7 ปัสสาวะยังออกดี — เข้าเกณฑ์ AKI แล้วหรือยัง และอยู่ระยะไหน')+
P('บทนี้แบ่งเป็น 3 ส่วน:')+
ROADMAP('aki',[['ส่วนที่ 1 · ขั้น 1',1,'นิยามและระยะ','เกณฑ์ KDIGO • stage 1–3'],['ส่วนที่ 2 · ขั้น 2',2,'สาเหตุ 3 ประเภท','prerenal • intrinsic • postrenal'],['ส่วนที่ 3 · ขั้น 3',3,'การรักษา','ภาวะแทรกซ้อน • โภชนาการ • AEIOU']])+
SEC('AKI คืออะไร')+
P('<b>Acute Kidney Injury (AKI)</b> ตำราเก่าเรียก <b>acute renal failure</b> เป็นภาวะที่การทำงานของไตแย่ลงอย่าง<b>เฉียบพลัน</b> ภายในเวลาไม่กี่ชั่วโมงจนถึงเป็นวัน และ<b>ส่วนใหญ่ reversible</b> คือกลับมาเป็นปกติได้ถ้าจัดการสาเหตุทัน')+
F('akiRev')+
P('สิ่งที่เปลี่ยนในผู้ป่วย AKI: '+hl('SCr สูงขึ้น')+' • '+hl('BUN สูงขึ้น')+' • แต่ '+hl('GFR หรือ creatinine clearance ลดลง'))+
SEC('Conceptual model ของ AKI')+
F('akiModel')+
P('เส้นทางของโรค: <b>Normal → Increased risk → Damage → GFR ลดลง → Kidney failure → Death</b> • <b>ภาวะแทรกซ้อนเกิดได้จากทุกระยะ</b> ไม่ใช่เฉพาะระยะท้าย • ระยะที่แบ่งด้วย creatinine และ urine output เป็นเพียง <b>surrogate</b> ของ GFR ที่ลดลง ส่วน marker ของการบาดเจ็บ เช่น '+hl('NGAL')+' '+hl('KIM-1')+' '+hl('IL-18')+' เป็น surrogate ของ damage')+
SEC('เกณฑ์วินิจฉัย KDIGO 2012')+
P('เข้า<b>ข้อใดข้อหนึ่ง</b> ก็ถือว่าเป็น AKI ทันที')+
EXB('เกณฑ์ KDIGO ของ AKI',OL(['<b>SCr เพิ่มขึ้น ≥'+d('0.3 mg/dL')+' ภายใน 48 ชั่วโมง</b> เทียบกับ baseline','<b>SCr เพิ่มขึ้น ≥'+d('1.5 เท่า')+' ของ baseline ภายใน 7 วัน</b>','<b>ปัสสาวะออกน้อยกว่า '+d('0.5 mL/kg/ชั่วโมง')+' ติดต่อกัน 6 ชั่วโมง</b>']))+
SEC('ศัพท์ที่ต้องแยกให้ออก')+
TB(['ศัพท์','ความหมาย'],[['<b>Azotemia</b>','ร่างกายสะสม BUN (blood urea nitrogen) และ SCr สูงขึ้น'],['<b>Oliguria</b>','ปัสสาวะออก <b>น้อยกว่า 400 mL/วัน</b>'],['<b>Anuria</b>','ปัสสาวะออก <b>น้อยกว่า 100 mL/วัน</b>']])+
MN('0.3 / 1.5 / 0.5','<b>0.3</b> mg/dL ใน 48 ชม. → <b>1.5</b> เท่าใน 7 วัน → ปัสสาวะ <b>0.5</b> mL/kg/ชม. 6 ชม. — เรียงเลขลงมา 0.3 → 1.5 → 0.5')+
SEC('ระยะของ AKI (stage 1–3)')+
P('แบ่งระยะได้ 2 ทาง คือดูจาก<b>ระดับ SCr</b> หรือดูจาก<b>ปริมาณปัสสาวะ</b> ใช้เกณฑ์ที่ให้ระยะ<b>สูงกว่า</b>')+
EXB('Staging ของ AKI',TB(['Stage','Serum creatinine','Urine output'],[['<b>1</b>','1.5–1.9 เท่าของ baseline <b>หรือ</b> เพิ่ม ≥0.3 mg/dL','<0.5 mL/kg/ชม. นาน 6–12 ชม.'],['<b>2</b>','2.0–2.9 เท่าของ baseline','<0.5 mL/kg/ชม. นาน ≥12 ชม.'],['<b>3</b>','≥3 เท่าของ baseline <b>หรือ</b> SCr เพิ่มขึ้นถึง ≥4.0 mg/dL (≥353.6 μmol/L) <b>หรือ</b> เริ่ม renal replacement therapy <b>หรือ</b> ในผู้ป่วยอายุ <18 ปี ที่ eGFR ลดลงเหลือ <35 mL/min/1.73 m²','<0.3 mL/kg/ชม. นาน ≥24 ชม. <b>หรือ</b> anuria ≥12 ชม.']]))+
WHY('ทำไม AKI ถึง reversible แต่ CKD ไม่ — เพราะ AKI เกิดเร็วจนเนื้อไตยังไม่ถูกแทนที่ด้วยพังผืด ถ้าตัดสาเหตุออกได้ทัน เซลล์ท่อไตงอกใหม่ได้ แต่ถ้าปล่อยไว้นาน เซลล์ตายถาวรและกลายเป็น CKD')+
RECAP(['AKI = ไตแย่ลงเฉียบพลัน ชั่วโมง–วัน ส่วนใหญ่ reversible','KDIGO: SCr ≥0.3 ใน 48 ชม. • ≥1.5 เท่าใน 7 วัน • UO <0.5 mL/kg/ชม. 6 ชม.','Azotemia = BUN+SCr คั่ง • oliguria <400 mL/วัน • anuria <100 mL/วัน','Stage 3 = SCr ≥3 เท่า หรือ ≥4.0 mg/dL หรือเริ่มฟอกไต','จัดการสาเหตุไม่ทัน → CKD หรือเสียชีวิต']),
quiz:{q:'ผู้ป่วย baseline SCr 0.8 mg/dL วันนี้ SCr 1.2 mg/dL (ผ่านไป 36 ชั่วโมง) ปัสสาวะ 0.8 mL/kg/ชม. ควรสรุปอย่างไร',o:['เป็น AKI stage 1 เพราะ SCr เพิ่ม 0.4 mg/dL ภายใน 48 ชั่วโมง','ยังไม่เป็น AKI เพราะปัสสาวะยังออกดี','เป็น AKI stage 2 เพราะ SCr เพิ่ม 1.5 เท่า','ยังไม่เป็น AKI เพราะ SCr ยังไม่ถึง 4.0 mg/dL'],a:0,w:'เกณฑ์ KDIGO เข้าข้อใดข้อหนึ่งก็พอ SCr เพิ่ม 0.4 mg/dL (≥0.3) ภายใน 48 ชั่วโมง เข้าเกณฑ์แล้ว และอัตราส่วน 1.2/0.8 = 1.5 เท่า จัดเป็น stage 1 ส่วนปัสสาวะที่ยังออกดีไม่ได้ตัด AKI ออก'}},

{t:'สาเหตุ 3 ประเภท และการแยก prerenal กับ intrinsic',key:'Prerenal = เลือดเข้าไตน้อยลง (ขาดน้ำ hypovolemia cardiac output ต่ำ ACEI/ARB) • Intrinsic = เนื้อไตเสียหายเอง (acute GN, ATN จาก ischemia sepsis หรือ nephrotoxin: amphotericin B aminoglycoside cisplatin) • Postrenal = อุดกั้น (นิ่ว ต่อมลูกหมากโต) • แยก prerenal vs intrinsic: BUN/SCr >20 vs <10 • specific gravity >1.020 vs <1.010 • urine osmolality >500 vs 250–300 • urine Na <20 vs >40 • FENa <1% vs >1% • sediment ปกติ vs มี tubular epithelial cell และ cast',body:
HOOK('ส่วนที่ 2 · สาเหตุ','ผู้ป่วย 2 รายมี SCr สูงเท่ากัน รายหนึ่ง urine Na 12 FENa 0.6% อีกรายพบ tubular epithelial cell ในตะกอนปัสสาวะ — รักษาต่างกันอย่างไร')+
ROADMAP('aki',[['ส่วนที่ 1 · ขั้น 1',1,'นิยามและระยะ',''],['ส่วนที่ 2 · ขั้น 2',2,'สาเหตุ 3 ประเภท','prerenal • intrinsic • postrenal'],['ส่วนที่ 3 · ขั้น 3',3,'การรักษา','']])+
SEC('สาเหตุของ AKI มีมาก')+
P('KDIGO แยกเป็น <b>exposures</b> (สิ่งที่มากระทำต่อไต) และ <b>susceptibilities</b> (สิ่งที่ทำให้ไตไวต่อการบาดเจ็บ)')+
TB(['Exposures','Susceptibilities'],[
['<b>Sepsis</b>','<b>ภาวะขาดน้ำ</b> หรือ volume depletion'],
['Critical illness','อายุมาก'],
['<b>Circulatory shock</b>','เพศหญิง'],
['แผลไฟไหม้ (burns)','เชื้อชาติ (black race)'],
['Trauma','<b>CKD เดิม</b> — เกิด AKI ซ้อนเรียก <b>AKI on top CKD</b>'],
['ผ่าตัดหัวใจ โดยเฉพาะที่ใช้ <b>cardiopulmonary bypass</b>','โรคเรื้อรังของหัวใจ ปอด ตับ'],
['ผ่าตัดใหญ่ที่ไม่ใช่หัวใจ','โรคเบาหวาน'],
['<b>ยาที่มีพิษต่อไต</b> (nephrotoxic drugs)','มะเร็ง'],
['<b>Radiocontrast agents</b> (สารทึบรังสี)','ภาวะโลหิตจาง'],
['พืชและสัตว์ที่มีพิษ','']])+
SEC('แบ่งตามตำแหน่งที่เกิดปัญหา 3 ประเภท')+
F('akiCause')+
TB(['ประเภท','ปัญหาอยู่ที่','ตัวอย่าง'],[
['<b>Prerenal AKI</b>','เลือดหรือของเหลวเข้าสู่ glomerulus <b>น้อยลง</b>','<b>Hypovolemia</b> • ขาดน้ำ<br><b>Cardiac output ลดลง</b><br><b>Effective circulating volume ลดลง</b>: congestive heart failure • liver failure<br><b>เสีย renal autoregulation</b>: <b>NSAIDs</b> • <b>ACEI / ARB</b> • <b>cyclosporine</b>'],
['<b>Intrinsic (intrarenal) AKI</b>','ความผิดปกติ<b>ภายในเนื้อไตเอง</b> แยกตามโครงสร้างที่เสียหาย','<b>Glomerular</b> → acute glomerulonephritis<br><b>Tubules และ interstitium</b> → acute tubular necrosis (ATN), interstitial nephritis<br><b>Vascular</b> → vasculitis • malignant hypertension • TTP-HUS'],
['<b>Postrenal AKI</b>','<b>obstruction</b> ของทางออกปัสสาวะ','<b>Bladder outlet obstruction</b> เช่น ต่อมลูกหมากโต<br><b>Bilateral pelvoureteral obstruction</b> เช่น นิ่วท่อไตสองข้าง หรือข้างเดียวในคนที่มีไตข้างเดียว']])+
SEC('Acute tubular necrosis (ATN)')+
P('ATN เป็น intrinsic AKI ที่พบบ่อย เกิด<b>การตายของเซลล์ท่อไต</b> เมื่อเซลล์เกิด injury ต่อเนื่อง GFR จะค่อย ๆ ลดลง สาเหตุหลัก 3 กลุ่ม')+
UL(['<b>Ischemia</b> — ขาดเลือดไปเลี้ยงท่อไต','<b>Sepsis</b> หรือการติดเชื้อ','<b>Nephrotoxin</b>'])+
EXB('Nephrotoxin ที่ทำให้เกิด ATN',TB(['กลุ่ม','ตัวอย่าง'],[
['<b>Exogenous</b> (จากภายนอก)',hl('iodinated contrast')+' • '+hl('aminoglycosides')+' • '+hl('cisplatin')+' • '+hl('amphotericin B')],
['<b>Endogenous</b> (จากในร่างกาย)','<b>hemolysis</b> • <b>rhabdomyolysis</b> • <b>myeloma</b> • intratubular crystals']]))+
SEC('Phase ของ ATN')+
F('akiPhase')+
TB(['Phase','เกิดอะไรขึ้น'],[
['<b>1 · Initiation</b>','เริ่มมี ischemia → cell injury • สูญเสีย brush border membrane • เซลล์หลุดลอก (exfoliation) → เกิด <b>tubular obstruction</b> • GFR เริ่มตก'],
['<b>2 · Extension</b>','<b>CMJ hypoxia</b> (corticomedullary junction) • microvascular injury ร่วมกับ obstruction, coagulopathy และ inflammation • GFR ตกต่อเนื่อง'],
['<b>3 · Maintenance</b>','GFR ต่ำคงที่ • เซลล์เริ่ม dedifferentiation, migration และ proliferation'],
['<b>4 · Recovery</b>','เซลล์ redifferentiation และ repolarization • GFR ค่อย ๆ กลับขึ้น']])+
P('แต่ละ phase อาจต้องการการรักษาที่ต่างกัน ตามกลไกที่กำลังทำงานอยู่ในช่วงนั้น')+
SEC('แยก prerenal กับ intrinsic จากค่าแล็บ')+
EXB('ตารางแยก prerenal vs intrinsic AKI',TB(['พารามิเตอร์','Prerenal','Intrinsic (intrarenal)'],[
['<b>BUN / SCr</b>','<b>> 20</b>','< 10'],
['<b>Urine specific gravity</b>','<b>> 1.020</b>','< 1.010'],
['<b>Urine osmolality</b>','<b>> 500</b> mOsm','250–300 mOsm'],
['<b>Urine sodium</b>','<b>< 20</b> mEq/L','> 40 mEq/L'],
['<b>FENa</b>','<b>< 1%</b>','> 1%'],
['<b>Urine sediment</b>','มักไม่ค่อยพบอะไร','พบ <b>tubular epithelial cell</b> และ <b>cast</b> จากเซลล์ที่ตาย']]))+
WHY('Prerenal คือไตยัง "ดี" แต่เลือดมาน้อย ไตจึงพยายาม<b>สงวนน้ำและโซเดียม</b>สุดกำลัง → ปัสสาวะเข้มข้น (osmolality และ specific gravity สูง) โซเดียมในปัสสาวะต่ำ FENa ต่ำ และ urea ถูกดูดกลับไปด้วยจึงทำให้ BUN/SCr สูง ส่วน intrinsic คือท่อไตพังแล้ว สงวนอะไรไม่ได้ ค่าจึงกลับกันทุกตัว และมีเศษเซลล์หลุดมาในปัสสาวะ')+
TRAP('ข้อสอบชอบถาม <b>urine sediment</b> ถ้าเจอ tubular epithelial cell หรือ cast ให้ตอบ <b>intrinsic</b> ทันที ไม่ใช่ prerenal')+
PRL(['Prerenal = เลือดเข้าน้อย • Intrinsic = เนื้อไตพัง • Postrenal = ทางออกตัน','ACEI/ARB ทำให้เกิด prerenal AKI','Nephrotoxin ที่ต้องจำ: amphotericin B, aminoglycoside, cisplatin','Prerenal: BUN/SCr >20, FENa <1%, urine Na <20, ปัสสาวะเข้มข้น']),
quiz:{q:'ผู้ป่วยท้องเสีย 3 วัน SCr สูงขึ้น ตรวจพบ urine Na 14 mEq/L, FENa 0.5%, BUN/SCr 26, urine sediment ปกติ ควรวินิจฉัยและจัดการอย่างไร',o:['Prerenal AKI — ชดเชยสารน้ำด้วย isotonic crystalloid','Intrinsic AKI จาก ATN — เตรียมฟอกไต','Postrenal AKI — ส่งตรวจอัลตราซาวด์หาการอุดกั้น','Acute glomerulonephritis — ให้สเตียรอยด์'],a:0,w:'ค่าทุกตัวเข้าทาง prerenal (BUN/SCr >20, urine Na <20, FENa <1%, sediment ปกติ) สาเหตุคือขาดน้ำจากท้องเสีย รักษาด้วยการชดเชยสารน้ำที่สาเหตุ'}},

{t:'การรักษา ภาวะแทรกซ้อน โภชนาการ และข้อบ่งชี้ฟอกไต',key:'หลักรักษา 5 ข้อ: หาและรักษาที่สาเหตุ • แก้ fluid imbalance • ติดตาม SCr กับ urine output สม่ำเสมอ • เลี่ยงยา nephrotoxic (ถ้าจำเป็นต้องปรับขนาดและติดตามใกล้ชิด) • พิจารณา RRT • ภาวะแทรกซ้อนที่พบบ่อยสุดคือ hyperkalemia • NaHCO₃ ให้เมื่อ pH <7.1 • พลังงาน 25–30 kcal/kg/วัน โปรตีน 0.8–1 g/kg/วัน (ไม่ฟอก) 1–1.5 (RRT) ถึง 1.7 (CRRT) • loop diuretic ห้ามให้ถ้า dehydration • สารน้ำเริ่มด้วย isotonic crystalloid • คุมน้ำตาล 110–149 mg/dL • ไม่แนะนำ N-acetylcysteine ป้องกัน AKI ในผู้ป่วยวิกฤต • ข้อบ่งชี้ฟอกไต = AEIOU',body:
HOOK('ส่วนที่ 3 · การรักษา','ผู้ป่วย AKI บวม ปัสสาวะน้อย แพทย์สั่ง furosemide — เภสัชกรต้องเช็กอะไรก่อน ถึงจะยอมให้ยาตัวนี้')+
ROADMAP('aki',[['ส่วนที่ 1 · ขั้น 1',1,'นิยามและระยะ',''],['ส่วนที่ 2 · ขั้น 2',2,'สาเหตุ 3 ประเภท',''],['ส่วนที่ 3 · ขั้น 3',3,'การรักษา','ภาวะแทรกซ้อน • โภชนาการ • AEIOU']])+
SEC('เป้าหมายการรักษา')+
UL(['ทำให้ <b>fluid และ electrolyte</b> กลับมาเป็นปกติ','<b>Nutrition support</b> ให้เพียงพอ','ป้องกันและรักษา<b>ภาวะแทรกซ้อน</b>','ป้องกันการพัฒนาจาก <b>AKI ไปเป็น CKD</b>'])+
SEC('หลักการรักษา 5 ข้อ')+
EXB('หลักการรักษา AKI',OL([
'<b>หาสาเหตุให้ได้และรักษาที่สาเหตุ</b> — จากหัวใจก็ไปแก้หัวใจ จากขาดน้ำก็ชดเชยสารน้ำ จากยา (ACEI, ARB) ก็จัดการที่ยา จาก sepsis ก็รักษาการติดเชื้อ',
'<b>จัดการ fluid imbalance</b> — ถ้าขาดน้ำต้องชดเชยสารน้ำ และ<b>ปรับ cardiac output กับ renal blood flow</b>ให้เหมาะสม',
'<b>ติดตาม SCr และ urine output อย่างสม่ำเสมอ</b> รวมถึง fluid balance และน้ำหนักตัว',
'<b>หลีกเลี่ยงยาที่มีผลต่อไต</b> ถ้าจำเป็นต้องใช้ ให้<b>ปรับขนาดยา</b>และติดตามใกล้ชิด',
'<b>พิจารณา renal replacement therapy (RRT)</b> เมื่อจัดการทุกอย่างแล้วยังไม่ดีขึ้น']))+
SEC('ภาวะแทรกซ้อนและการจัดการ')+
TB(['ภาวะแทรกซ้อน','จัดการอย่างไร'],[
['<b>Hyperkalemia</b> — พบบ่อยที่สุด','รักษาภาวะ K สูง • หลีกเลี่ยงยาที่ทำให้ K สูงขึ้น • หลีกเลี่ยงอาหาร K สูง'],
['<b>Hypocalcemia</b>','ให้ calcium supplement'],
['<b>Pulmonary edema</b> (น้ำท่วมปอด)','ให้ยาขับปัสสาวะเพื่อขับน้ำออก'],
['<b>Metabolic acidosis</b>','ให้ '+hl('sodium bicarbonate')+' เมื่อ '+EX('เกณฑ์ให้ NaHCO₃ ใน AKI','<b>pH ของเลือด < 7.1</b>')],
['<b>การติดเชื้อ</b> (sepsis, UTI)','รักษาการติดเชื้อ'],
['<b>ภาวะเลือดออก</b>','จัดการภาวะเลือดออก']])+
SEC('Nutrition support')+
EXB('โภชนาการในผู้ป่วย AKI',TB(['รายการ','ปริมาณ'],[
['<b>พลังงาน</b>',d('25–30 kcal/kg/วัน')],
['<b>โปรตีน</b> — ไม่ได้ฟอกไต',d('0.8–1 g/kg/วัน')],
['<b>โปรตีน</b> — ได้รับ renal replacement therapy',d('1–1.5 g/kg/วัน')],
['<b>โปรตีน</b> — ทำ CRRT',d('สูงถึง 1.7 g/kg/วัน')]]))+
WHY('ผู้ป่วย CRRT ต้องการโปรตีนมากที่สุด เพราะฟอกเลือดตลอดเวลา จึงสูญเสียโปรตีนไปกับการฟอกมากกว่าคนทั่วไป')+
SEC('ยาขับปัสสาวะ — จุดที่พลาดบ่อย')+
TRAP('จะให้ <b>loop diuretic</b> ได้ก็ต่อเมื่อผู้ป่วย<b>ไม่มีภาวะ dehydration</b> ถ้ามี dehydration อยู่แล้ว<b>ห้ามให้เด็ดขาด</b> เพราะจะยิ่งทำให้ AKI หนักขึ้นและผู้ป่วยช็อก')+
SEC('สารน้ำและการควบคุมน้ำตาล')+
UL(['เริ่มด้วย <b>isotonic crystalloid</b> เช่น normal saline — ดีกว่าพวก colloid','ถ้าไม่ตอบสนองต่อ isotonic crystalloid จึงเปลี่ยนไปใช้ <b>colloid</b> เช่น albumin หรือ starch','คุมน้ำตาลในเลือดให้อยู่ช่วง '+d('110–149 mg/dL'),'<b>ไม่แนะนำให้ใช้ N-acetylcysteine</b> เพื่อป้องกัน AKI ในผู้ป่วยวิกฤต<b>ที่มีความดันโลหิตต่ำ</b>'])+
SEC('ข้อบ่งชี้ของ renal replacement therapy')+
MN('A E I O U','ข้อบ่งชี้ฟอกไต 5 ข้อ จำด้วยสระ <b>AEIOU</b>')+
EXB('AEIOU — ข้อบ่งชี้ฟอกไต',TB(['ตัวอักษร','ข้อบ่งชี้'],[
['<b>A</b>','<b>Acid-base abnormality</b> — metabolic acidosis จากการสะสมของกรดอินทรีย์และอนินทรีย์ ที่ไม่ตอบสนองต่อการรักษาเบื้องต้น'],
['<b>E</b>','<b>Electrolyte imbalance</b> — <b>hyperkalemia</b>, <b>hypermagnesemia</b> เช่น hyperkalemia ที่ให้ polystyrene sulfonate และ calcium gluconate แล้วยังไม่ดีขึ้น'],
['<b>I</b>','<b>Intoxication</b> — <b>salicylates</b> • <b>lithium</b> • <b>methanol</b> • <b>ethylene glycol</b> • <b>theophylline</b> • <b>phenobarbital</b>'],
['<b>O</b>','<b>Overload of fluid</b> — volume overload เช่น postoperative fluid gain'],
['<b>U</b>','<b>Uremia</b> — สะสม uremic toxin เช่น BUN สูงมาก']]))+
SEC('หลังหายจาก AKI')+
P('ประเมินผู้ป่วย'+hl('ทุก 3 เดือน')+' เพื่อดูว่าพัฒนาต่อไปเป็น <b>CKD</b> หรือไม่')+
CS(['"ตอนนี้ไตคุณบาดเจ็บเฉียบพลัน ถ้าแก้ต้นเหตุได้ทันไตกลับมาเป็นปกติได้ แต่ต้องงดยาที่ทำร้ายไตก่อน"','"ยาแก้ปวดกลุ่ม NSAIDs และยาสมุนไพรบางชนิดทำให้ไตแย่ลง ถ้าจะซื้อยากินเองให้ปรึกษาเภสัชกรก่อนทุกครั้ง"','"หลังหายแล้วยังต้องมาเจาะเลือดดูค่าไตทุก 3 เดือน เพราะบางคนกลายเป็นโรคไตเรื้อรังตามมา"'])+
RECAP(['รักษาที่สาเหตุเป็นอันดับหนึ่ง แล้วจึงแก้ fluid, ติดตาม SCr และ urine output','เลี่ยงยา nephrotoxic ถ้าเลี่ยงไม่ได้ให้ปรับขนาดและติดตามใกล้ชิด','ภาวะแทรกซ้อนที่พบบ่อยสุดคือ hyperkalemia • NaHCO₃ ให้เมื่อ pH <7.1','พลังงาน 25–30 kcal/kg/วัน โปรตีน 0.8–1 → 1–1.5 (RRT) → ถึง 1.7 (CRRT)','Loop diuretic ห้ามให้ถ้ามี dehydration','ข้อบ่งชี้ฟอกไต = AEIOU','หลังหาย ประเมินทุก 3 เดือนว่าเป็น CKD หรือไม่']),
quiz:{q:'ผู้ป่วย AKI stage 3 มี K 6.8 mEq/L ให้ polystyrene sulfonate และ calcium gluconate แล้ว K ยัง 6.5 mEq/L ขั้นต่อไปที่เหมาะสมที่สุดคือ',o:['พิจารณาทำ renal replacement therapy','เพิ่มขนาด polystyrene sulfonate เป็นสองเท่า','ให้ furosemide ทันทีโดยไม่ต้องประเมินสถานะสารน้ำ','ให้ N-acetylcysteine เพื่อป้องกันไตเสื่อมเพิ่ม'],a:0,w:'Electrolyte imbalance ที่ไม่ตอบสนองต่อการรักษาเบื้องต้นคือตัว E ใน AEIOU ซึ่งเป็นข้อบ่งชี้ของ renal replacement therapy ส่วน furosemide ต้องประเมินก่อนว่าไม่มี dehydration และ N-acetylcysteine ไม่แนะนำให้ใช้ป้องกัน AKI ในผู้ป่วยวิกฤต'}}

]});

/* ===================== C5 · CKD ===================== */
FIG.ckdMbd={title:'CKD-MBD: ไตเสื่อมทำให้กระดูกพังได้อย่างไร',h:330,steps:['ไตทำงานลดลง','ขับฟอสเฟตได้น้อย → PO₄ สูง','สร้าง active vitamin D ได้น้อย → Ca ต่ำ','PTH หลั่งเพิ่ม → สลายกระดูก'],body:()=>{let b='';
b+=G(0,KID(60,70,0.78,'--violet')+T(78,196,'ไต',{s:13,w:700,a:'middle',c:'--violet'})+T(78,216,'GFR ลดลง',{s:11.5,a:'middle',c:'--ink2'}));
b+=G(1,L(140,100,210,100,'--muted',{m:1})+NOTE(214,70,200,64,'--bad',['ขับฟอสเฟตได้น้อยลง','PO₄ คั่งในเลือด → hyperphosphatemia']));
b+=G(2,L(140,160,210,170,'--muted',{m:1})+NOTE(214,146,200,82,'--saf',['สร้าง active vitamin D ลดลง','ลำไส้ดูดซึม Ca ได้น้อย','Ca ในเลือดต่ำ → hypocalcemia']));
b+=G(3,L(418,104,474,138,'--muted',{m:1})+L(418,182,474,160,'--muted',{m:1})+NOTE(452,124,176,58,'--agar',['ต่อม parathyroid','หลั่ง PTH เพิ่มขึ้น'])+L(540,186,540,228,'--muted',{m:1})+NOTE(430,232,198,74,'--bad',['Secondary hyperparathyroidism','เร่ง bone resorption','กระดูกถูกสลาย กระดูกพรุน']));
return b}};

FIG.ckdVitD={title:'เส้นทางของวิตามินดี — ทำไมไตเสียแล้วต้องให้รูปที่ออกฤทธิ์',h:250,steps:['แสงแดดกระตุ้นที่ผิวหนัง','ตับเติม OH ตำแหน่ง 25','ไตเติม OH ตำแหน่ง 1 → รูปออกฤทธิ์'],body:()=>{let b='';
b+=G(0,C(70,56,20,'--saf-soft',{sc:'--saf',sw:2.5})+L(70,22,70,30,'--saf')+L(40,56,32,56,'--saf')+L(100,36,108,28,'--saf')+T(70,92,'แสงแดด',{s:12.5,w:700,a:'middle',c:'--saf'})+R(26,110,120,54,'--saf-soft',{rx:12,sc:'--saf'})+T(86,134,'ผิวหนัง',{s:13,w:700,a:'middle',c:'--saf'})+T(86,152,'vitamin D3',{s:11,a:'middle',c:'--ink2'}));
b+=G(1,L(150,138,210,138,'--muted',{m:1})+PA('M216,106 C262,92 330,100 344,134 C352,162 318,186 268,186 C230,186 212,166 212,142 Z','--violet-soft',{sc:'--violet'})+T(280,142,'ตับ',{s:14,w:700,a:'middle',c:'--violet'})+T(280,162,'25-OH vitamin D3',{s:11,a:'middle',c:'--ink2'}));
b+=G(2,L(352,138,406,138,'--muted',{m:1})+KID(420,70,0.68,'--agar')+T(442,194,'ไต',{s:13,w:700,a:'middle',c:'--agar'})+NOTE(482,96,146,86,'--agar',['เติม OH ตำแหน่ง 1','1,25-(OH)₂ D3','= calcitriol','รูปที่ออกฤทธิ์']));
return b}};

FIG.ckdAnemia={title:'โลหิตจางใน CKD: ไตสร้าง erythropoietin ได้น้อยลง',h:240,steps:['ไตเสื่อม → EPO ลดลง','ไขกระดูกสร้างเม็ดเลือดแดงได้น้อย'],body:()=>{let b='';
b+=G(0,KID(70,50,0.8,'--violet')+T(90,184,'ไต',{s:13,w:700,a:'middle',c:'--violet'})+L(156,110,232,110,'--muted',{m:1})+T(194,98,'EPO ลดลง',{s:12.5,w:700,a:'middle',c:'--bad'}));
b+=G(1,R(238,58,160,120,'--saf-soft',{sc:'--saf'})+T(318,92,'ไขกระดูก',{s:14,w:700,a:'middle',c:'--saf'})+T(318,114,'สร้าง RBC ได้น้อยลง',{s:11.5,a:'middle',c:'--ink2'})+C(286,146,11,'--bad-soft',{sc:'--bad'})+C(318,146,11,'--bad-soft',{sc:'--bad'})+C(350,146,11,'--bad-soft',{sc:'--bad',op:0.35})+L(404,118,452,118,'--muted',{m:1})+NOTE(456,72,170,92,'--bad',['Anemia ใน CKD','Hb <13 (ชาย) <12 (หญิง)','normochromic normocytic','ถ้าขาดเหล็ก → hypochromic microcytic']));
return b}};

const _ckdD={};
LESSONS.push({id:'ckd',ch:5,exam:'จุดที่มาจากข้อสอบเก่า CC1/MCQ • กดหัวข้อเพื่อไปยังจุดนั้นในบทเรียน',short:'CKD',th:'โรคไตเรื้อรัง (CKD)',hue:'violet',blurb:'นิยามและเกณฑ์ 3 เดือน → ระยะ G1–G5 และ A1–A3 → ปัจจัยเสี่ยง → เสาหลักการรักษา SGLT2i, RAS inhibitor, statin และ finerenone → ภาวะแทรกซ้อน 4 กลุ่ม: metabolic acidosis, anemia, CKD-MBD และโรคหัวใจหลอดเลือด',steps:[

{t:'นิยาม การประเมิน GFR ระยะ G/A และปัจจัยเสี่ยง',key:'CKD = ความผิดปกติของโครงสร้างหรือการทำงานของไต นานเกิน 3 เดือน • เกณฑ์: GFR <60 mL/min หรือมี marker ของ kidney damage (albuminuria AER ≥30 mg/วัน หรือ ACR ≥30 mg/g, sediment ผิดปกติ, electrolyte ผิดปกติ, histology ผิดปกติ, โครงสร้างผิดปกติ, เคยปลูกถ่ายไต) • CKD-EPI แม่นยำที่สุด • G1 ≥90, G2 60–89, G3a 45–59, G3b 30–44, G4 15–29, G5 <15 • A1 <30, A2 30–299, A3 ≥300 mg/g • ส่วนใหญ่ asymptomatic เริ่มมีอาการ stage 3',body:
HOOK('ส่วนที่ 1 · นิยามและระยะ','เป็นบทที่ออกข้อสอบบ่อยที่สุดในหมวดไต ผู้ป่วย eGFR 72 แต่ ACR 180 mg/g ติดต่อกัน 6 เดือน — เป็น CKD หรือไม่ และอยู่ระยะไหน')+
P('บทนี้แบ่งเป็น 3 ส่วน:')+
ROADMAP('ckd',[['ส่วนที่ 1 · ขั้น 1',1,'นิยามและระยะ','เกณฑ์ • G1–G5 • A1–A3 • ปัจจัยเสี่ยง'],['ส่วนที่ 2 · ขั้น 2',2,'เสาหลักการรักษา','SGLT2i • RASi • statin • finerenone'],['ส่วนที่ 3 · ขั้น 3',3,'ภาวะแทรกซ้อน','acidosis • anemia • CKD-MBD • CVD']])+
SEC('นิยามของ CKD')+
P('<b>Chronic Kidney Disease (CKD)</b> ตำราเก่าเรียก <b>chronic kidney failure</b> คือความผิดปกติของ<b>โครงสร้างไต</b>หรือ<b>การทำงานของไต</b> ที่พบต่อเนื่อง'+hl('นานเกินกว่า 3 เดือน'))+
EXB('เกณฑ์วินิจฉัย CKD',P('เข้า<b>ข้อใดข้อหนึ่ง</b> และเป็นต่อเนื่อง <b>> 3 เดือน</b>')+TB(['กลุ่มเกณฑ์','รายละเอียด'],[
['<b>การทำงานของไตลดลง</b>','<b>GFR < 60</b> mL/min/1.73 m²'],
['<b>Marker ของ kidney damage</b>','<b>Albuminuria</b>: albumin excretion rate ≥30 mg/วัน หรือ albumin-to-creatinine ratio (ACR) ≥30 mg/g<br>ตะกอนปัสสาวะผิดปกติ<br>ความผิดปกติของ electrolyte<br>ความผิดปกติจาก <b>histology</b><br>ความผิดปกติของ<b>โครงสร้าง</b>จากภาพถ่าย<br>ประวัติ <b>kidney transplant</b>']]))+
SEC('ประเมินการทำงานของไตอย่างไร')+
P('สมัยก่อนประเมินด้วย <b>creatinine clearance</b> จากสูตร <b>Cockcroft-Gault</b>')+
'<div style="margin:12px 0;text-align:center;font-size:15px"><b>CrCl</b> &nbsp;=&nbsp; <span style="display:inline-block;vertical-align:middle;text-align:center"><span style="display:block;padding:0 10px 3px">(140 − อายุ) × น้ำหนัก (kg)</span><span style="display:block;border-top:2px solid var(--ink2);padding:3px 10px 0">72 × SCr (mg/dL)</span></span> &nbsp;<span style="color:var(--muted)">(× 0.85 ถ้าเป็นเพศหญิง)</span></div>'+
P('แต่สูตร Cockcroft-Gault <b>ไม่ค่อยแม่นยำ</b> จึงมีสมการใหม่ตามมา')+
TB(['สมการ','จุดเด่น'],[['<b>Cockcroft-Gault</b>','ประเมิน CrCl ใช้ง่าย แต่ความแม่นยำต่ำ'],['<b>MDRD</b>','สมการแรกที่พัฒนาเพื่อประเมิน GFR'],['<b>CKD-EPI</b>','<b>แม่นยำที่สุดในปัจจุบัน</b> ใช้ทั้ง creatinine และ <b>cystatin C</b> ร่วมกับเชื้อชาติ']])+
SEC('ระยะของ CKD ตาม GFR (G stage)')+
EXB('G stage ของ CKD',TB(['Stage','GFR (mL/min/1.73 m²)'],[['<b>G1</b>','≥ 90'],['<b>G2</b>','60–89'],['<b>G3a</b>','45–59'],['<b>G3b</b>','30–44'],['<b>G4</b>','15–29'],['<b>G5</b> (kidney failure)','< 15']]))+
SEC('ระยะตามการรั่วของโปรตีน (A stage)')+
EXB('A stage ของ CKD',TB(['Stage','ACR (mg/g)','ACR (mg/mmol)','แปลผล'],[['<b>A1</b>','< 30','< 3','ปกติถึงเพิ่มเล็กน้อย'],['<b>A2</b>','30–299','3–29','เพิ่มปานกลาง'],['<b>A3</b>','≥ 300','≥ 30','เพิ่มมาก']]))+
SEC('CKD จัดระยะด้วย 3 แกน = CGA')+
EXB('CGA — Cause, GFR, Albuminuria',TB(['แกน','คืออะไร'],[
['<b>C</b> — Cause','สาเหตุของโรคไต'],
['<b>G</b> — GFR category','G1–G5'],
['<b>A</b> — Albuminuria category','A1–A3']])+
P('เอา G กับ A มาไขว้กันเป็นตาราง<b>ระดับความเสี่ยง</b> และบอกว่าต้องติดตามถี่แค่ไหน')+
TB(['','A1 (<30)','A2 (30–299)','A3 (≥300)'],[
['<b>G1</b> ≥90','Screen 1 · เสี่ยงต่ำ','Treat 1 · เสี่ยงปานกลาง','Treat 3 · เสี่ยงสูง'],
['<b>G2</b> 60–89','Screen 1 · เสี่ยงต่ำ','Treat 1 · เสี่ยงปานกลาง','Treat 3 · เสี่ยงสูง'],
['<b>G3a</b> 45–59','Treat 1 · เสี่ยงปานกลาง','Treat 2 · เสี่ยงสูง','Treat 3 · เสี่ยงสูงมาก'],
['<b>G3b</b> 30–44','Treat 2 · เสี่ยงสูง','Treat 3 · เสี่ยงสูงมาก','Treat 3 · เสี่ยงสูงมาก'],
['<b>G4</b> 15–29','Treat 3 · เสี่ยงสูงมาก','Treat 3 · เสี่ยงสูงมาก','Treat 4+ · เสี่ยงสูงมาก'],
['<b>G5</b> <15','Treat 4+ · เสี่ยงสูงมาก','Treat 4+ · เสี่ยงสูงมาก','Treat 4+ · เสี่ยงสูงมาก']]))+
P('ตัวเลขหลังคำว่า Treat คือ<b>จำนวนครั้งที่ควรประเมินต่อปี</b> • G1–G2 ที่ A1 และไม่มี marker อื่นของโรคไต ยัง<b>ไม่นับเป็น CKD</b> แค่คัดกรองปีละครั้ง')+
TRAP('อย่าดู GFR อย่างเดียว ต้องดู<b>การรั่วของโปรตีนควบคู่เสมอ</b> ผู้ป่วย GFR 72 (G2) แต่ ACR 180 mg/g (A2) นาน 6 เดือน ก็เป็น CKD แล้ว')+
SEC('ปัจจัยเสี่ยง 3 กลุ่ม')+
TB(['กลุ่ม','ความหมาย','ตัวอย่าง'],[
['<b>Susceptibility</b>','ทำให้ไต<b>ไวต่อการถูกทำลาย</b>มากขึ้น','อายุมากขึ้น • ไตขนาดเล็กกว่าปกติ • น้ำหนักแรกเกิดน้อย • เชื้อชาติ • ประวัติคนในครอบครัวเป็นโรคไต • การศึกษาน้อยหรือรายได้ต่ำ • โรค systemic inflammation เช่น รูมาตอยด์ SLE • ไขมันในเลือดสูง'],
['<b>Initiation</b>','<b>นำไปสู่การทำลายไตโดยตรง</b>','เบาหวาน • ความดันโลหิตสูง • โรค autoimmune • โรคถุงน้ำที่ไต • ยาที่มีผลต่อไต • ความผิดปกติของทางเดินปัสสาวะ'],
['<b>Progression</b>','ทำให้<b>ไตถูกทำลายมากขึ้น</b>','คุมน้ำตาลไม่ได้ (hyperglycemia) • คุมความดันไม่ได้ • <b>โปรตีนรั่ว > 1 g/วัน</b> • สูบบุหรี่']])+
WHY('เบาหวานและความดันอยู่ในกลุ่ม initiation เพราะตัวโรคเองทำลายไต แต่ถ้า<b>คุมไม่ได้</b> โรคเดียวกันนั้นจะกลายเป็นปัจจัย progression ที่เร่งให้ไตเสื่อมเร็วขึ้นอีก')+
SEC('อาการของ CKD')+
P('ส่วนใหญ่ CKD เป็น'+hl('asymptomatic disease')+' รู้ได้จากค่าการทำงานของไตที่ค่อย ๆ ลดลงและโปรตีนที่รั่วออกมา อาการมัก<b>เริ่มแสดงเมื่อเข้าสู่ระยะที่ 3</b>')+
TB(['ระบบ','อาการและภาวะแทรกซ้อน'],[
['<b>หัวใจและหลอดเลือด</b>','บวม • ความดันโลหิตสูง • หัวใจโต • หัวใจเต้นผิดจังหวะ • ไขมันในเลือดผิดปกติ'],
['<b>ทางเดินอาหาร</b>','อาการกรดไหลย้อน • น้ำหนักตัวลดลง'],
['<b>ต่อมไร้ท่อ</b>','hyperparathyroidism • active vitamin D ลดลง • เสี่ยงเกาต์'],
['<b>โลหิตวิทยา</b>','anemia • เลือดออกง่าย • ขาดธาตุเหล็ก'],
['<b>สารน้ำและเกลือแร่</b>','<b>hypernatremia</b> • <b>hyponatremia</b> • <b>hyperkalemia</b> • <b>metabolic acidosis</b>']])+
RECAP(['CKD = ผิดปกติที่โครงสร้างหรือการทำงานของไต นานเกิน 3 เดือน','เกณฑ์: GFR <60 หรือมี marker ของ kidney damage โดยเฉพาะ albuminuria ACR ≥30 mg/g','CKD-EPI แม่นยำที่สุด ใช้ creatinine + cystatin C','G1 ≥90 • G2 60–89 • G3a 45–59 • G3b 30–44 • G4 15–29 • G5 <15','A1 <30 • A2 30–299 • A3 ≥300 mg/g','ปัจจัยเสี่ยง: susceptibility / initiation / progression','ส่วนใหญ่ไม่มีอาการ เริ่มแสดงอาการที่ stage 3']),
quiz:{q:'ผู้ป่วยเบาหวาน eGFR 38 mL/min/1.73 m² ตรวจซ้ำห่างกัน 4 เดือนได้ค่าใกล้เคียงกัน ACR 420 mg/g ควรจัดระยะอย่างไร',o:['CKD G3b A3','CKD G3a A2','CKD G4 A3','ยังไม่เข้าเกณฑ์ CKD เพราะตรวจเพียง 2 ครั้ง'],a:0,w:'eGFR 38 อยู่ในช่วง 30–44 = G3b และ ACR 420 mg/g ≥300 = A3 ส่วนเกณฑ์เวลาครบแล้วเพราะพบต่อเนื่องเกิน 3 เดือน'}},

{t:'เป้าหมาย เสาหลักการรักษา และการปรับขนาดยาตามไต',key:'เป้าหมาย 3 ข้อ: ชะลอการดำเนินโรค • คุมโรคร่วม (HT, DM) • ป้องกันและรักษาภาวะแทรกซ้อน • เสาหลัก KDIGO: SGLT2i ทุกคนที่ไม่มีข้อห้าม + RAS inhibitor (ACEI หรือ ARB) + statin • เสริมด้วย ns-MRA (finerenone) และ dihydropyridine CCB • เป้า SBP <120 mmHg, HbA1c <7% • ห้ามใช้ ACEI ร่วมกับ ARB • ติดตาม SCr และ K ที่ 2–4 สัปดาห์ • GFR ลด <30% ใช้ต่อได้ • finerenone: eGFR ≥25, K ปกติ, ยังมี albuminuria — eGFR ≥60 ให้ 20 mg/วัน, 25–59 ให้ 10 mg/วัน • metformin ห้ามใช้เมื่อ GFR <30',body:
HOOK('ส่วนที่ 2 · การรักษา','ผู้ป่วย CKD ได้ enalapril อยู่ 3 สัปดาห์ต่อมา SCr ขึ้น 22% และ K 4.6 mEq/L — ควรหยุดยาหรือไม่')+
ROADMAP('ckd',[['ส่วนที่ 1 · ขั้น 1',1,'นิยามและระยะ',''],['ส่วนที่ 2 · ขั้น 2',2,'เสาหลักการรักษา','SGLT2i • RASi • statin • finerenone'],['ส่วนที่ 3 · ขั้น 3',3,'ภาวะแทรกซ้อน','']])+
SEC('เป้าหมายการรักษา 3 ข้อ')+
OL(['<b>ชะลอการดำเนินไปของโรค</b> ให้เข้าสู่ระยะสุดท้ายช้าที่สุด','<b>ควบคุมโรคร่วม</b> โดยเฉพาะความดันโลหิตสูงและเบาหวาน','<b>ป้องกันและรักษาภาวะแทรกซ้อน</b> ทั้ง fluid/electrolyte imbalance และโรคหัวใจหลอดเลือด'])+
SEC('เสาหลักของการรักษาตาม KDIGO')+
EXB('ยาที่ผู้ป่วย CKD ควรได้',TB(['กลุ่มยา','เหตุผล'],[
['<b>SGLT2 inhibitor</b> — ต้องมีแน่ ๆ ถ้าไม่มีข้อห้าม','ลดการรั่วของโปรตีนในปัสสาวะ และชะลอการเสื่อมของไต'],
['<b>RAS inhibitor</b> (ACEI หรือ ARB) — ใช้คุมความดัน','ลดโปรตีนรั่วได้ดีที่สุด และชะลอการเสื่อมของไต'],
['<b>Statin</b>','ป้องกันการเกิดโรค ASCVD'],
['<b>ns-MRA</b> (finerenone) — ยาเสริม','ใช้เมื่อคุมความดันหรือโปรตีนรั่วไม่ได้ และช่วยผลด้านหัวใจหลอดเลือด'],
['<b>Dihydropyridine CCB</b> และ/หรือ <b>diuretic</b> — ยาเสริม','ใช้เมื่อยังไม่ถึงเป้าความดัน'],
['<b>Steroidal MRA</b>','ใช้เฉพาะ <b>resistant hypertension</b> และ <b>eGFR ≥ 45</b>'],
['<b>Antiplatelet</b>','เฉพาะผู้ที่มี <b>clinical ASCVD</b>'],
['<b>Ezetimibe / PCSK9i</b>','พิจารณาตามความเสี่ยง ASCVD และระดับไขมัน']]))+
PRL(['<b>SGLT2i ให้ต่อเนื่องจนกว่าจะเข้าสู่การฟอกไตหรือปลูกถ่ายไต</b>','<b>RAS inhibitor ใช้ขนาดสูงสุดที่ทนได้</b> ถ้ามีความดันโลหิตสูง','<b>Statin</b> ใช้ความแรงระดับ moderate หรือ high intensity','ประเมินปัจจัยเสี่ยงซ้ำทุก <b>3–6 เดือน</b>'])+
SEC('การปรับเปลี่ยนพฤติกรรม')+
UL(['<b>Aerobic exercise</b> '+d('90–150 นาที/สัปดาห์')+' หรือ '+d('มากกว่า 30 นาที 5 ครั้ง/สัปดาห์'),'ควบคุมน้ำหนักตัว','รับประทานอาหารที่มาจาก<b>พืช</b>เป็นหลักมากกว่าอาหารจากสัตว์','ลด <b>ultra-processed food</b> เช่น ไส้กรอกและอาหารแปรรูป','โปรตีนใน CKD stage 3–5 ประมาณ '+d('0.8 g/kg/วัน')+' — ต้องให้เพียงพอ ไม่ใช่จำกัดจนขาด','<b>เลิกบุหรี่</b>'])+
SEC('เป้าหมายของโรคร่วม')+
EXB('เป้าหมาย BP และน้ำตาลใน CKD',TB(['โรคร่วม','เป้าหมาย'],[['<b>ความดันโลหิตสูง</b>','systolic blood pressure '+hl('< 120 mmHg')],['<b>เบาหวาน</b>','HbA1c '+hl('< 7%')]]))+
P('เป้า HbA1c ปรับเป็นรายบุคคลได้ตั้งแต่ '+hl('< 6.5%')+' ถึง '+hl('< 8.0%')+' ยิ่งเข้าข้อทางขวามาก ยิ่งตั้งเป้าหลวมขึ้น')+
TB(['ตั้งเป้าเข้มได้ (< 6.5%)','ตั้งเป้าหลวม (< 8.0%)'],[
['CKD <b>G1</b>','CKD <b>G5</b>'],
['Macrovascular complication ไม่มีหรือน้อย','มีหรือรุนแรง'],
['โรคร่วมน้อย','โรคร่วมมาก'],
['Life expectancy ยาว','สั้น'],
['รู้ตัวเวลาน้ำตาลต่ำ (hypoglycemia awareness)','ไม่รู้ตัว'],
['เข้าถึงการดูแลภาวะน้ำตาลต่ำได้','เข้าถึงยาก'],
['ยาที่ใช้ทำให้น้ำตาลต่ำได้น้อย','ทำให้น้ำตาลต่ำได้มาก']])+
SEC('การใช้ยาลดความดันใน CKD')+
EXB('ข้อบ่งใช้ ACEI / ARB ใน CKD',P('เริ่ม <b>ACEI หรือ ARB</b> ในผู้ป่วย <b>CKD ที่มี albuminuria (G1–G4, A2–A3)</b> และมีความดันโลหิตสูง <b>ทั้งผู้ที่เป็นเบาหวานและไม่เป็นเบาหวาน</b> เพราะชะลอโปรตีนรั่วและชะลอการเสื่อมของไตได้'))+
P('ยาที่ใช้คุมความดันใน CKD มี 3 กลุ่มหลัก: <b>diuretic</b> • <b>ACEI/ARB</b> • <b>CCB</b> • ตาม KDIGO 2021 อาจเริ่มด้วย <b>2–3 ตัวร่วมกัน</b> โดยเลือกจาก thiazide-type diuretic และ/หรือ ACEI หรือ ARB (<b>แต่ไม่ใช่ทั้งคู่</b>) และ/หรือ CCB และเพิ่ม beta-blocker หรือยากลุ่มอื่นตาม compelling indication')+
TRAP(EX('ห้ามใช้ ACEI คู่กับ ARB','<b>เลือกใช้เพียงตัวใดตัวหนึ่งเท่านั้น ห้ามใช้ ACEI ร่วมกับ ARB</b> เพราะเพิ่มความเสี่ยงต่อ <b>acute kidney injury</b> และ <b>hyperkalemia</b>'))+
P('ถ้ายังคุมความดันไม่ได้ จึงเพิ่มยาตัวอื่น')+
TB(['ยาเสริม','หมายเหตุ'],[['<b>Thiazide diuretic</b>','เลือกใช้ thiazide ไม่ใช่ furosemide เพราะ <b>furosemide คุมความดันได้ไม่ดีเท่า thiazide</b>'],['<b>Calcium channel blocker</b>','กลุ่ม dihydropyridine']])+
SEC('แนวทางติดตามความดันหลังได้รับยา')+
TREE('ติดตามความดันในผู้ป่วย CKD',{t:'หลังได้รับยาลดความดัน ดู systolic BP',q:1,c:'--violet',br:[
['SBP ≥ 120 mmHg',{t:'เพิ่มขนาดยา หรือ add on ยาเพิ่ม',c:'--saf'},'n'],
['SBP < 120 mmHg',{t:'ดู diastolic BP ต่อ',c:'--blue',br:[
['DBP ≥ 100 ใน visit นี้ หรือ ≥ 90 ใน 2 visit ที่ผ่านมา',{t:'เพิ่มขนาดยา หรือ add on ยาเพิ่ม',c:'--saf'},'n'],
['ไม่เข้าเกณฑ์ข้างต้น',{t:'ใช้ขนาดยาเดิมต่อไป',c:'--ok'},'y']]},'y']]},'เป้าหมายคือ SBP < 120 mmHg')+
SEC('ติดตาม SCr และโพแทสเซียมหลังเริ่ม RAS inhibitor')+
P('ติดตามที่'+hl('2–4 สัปดาห์')+'หลังเริ่มยาหรือปรับขนาดยา')+
EXB('การแปลผล SCr และ K หลังให้ ACEI/ARB',TREE('หลังให้ ACEI หรือ ARB 2–4 สัปดาห์',{t:'ดูค่า K และ GFR',q:1,c:'--violet',br:[
['K ปกติ และ GFR ลดลง < 30%',{t:'ใช้ขนาดเดิมต่อได้ หรือเพิ่มขนาดได้ถ้ายังคุมความดันไม่ได้',c:'--ok',ex:1},'y'],
['เกิด hyperkalemia',{t:'ทบทวนยาอื่นและอาหารที่มี K สูง → ให้ furosemide ช่วยขับ K → ให้ sodium bicarbonate → ให้ potassium binder',c:'--saf',next:{t:'ยังสูงอยู่ จึงค่อยลดขนาดหรือหยุด ACEI/ARB',c:'--bad'}},'n'],
['GFR ลดลง ≥ 30%',{t:'ทบทวนว่ามียาอื่นที่ทำให้เกิด AKI หรือไม่ • มีภาวะขาดน้ำหรือ volume depletion หรือไม่ • ใช้ diuretic ร่วมหรือไม่',c:'--saf',next:{t:'ยังไม่ดีขึ้น จึงลดขนาดหรือหยุด ACEI/ARB',c:'--bad'}},'n']]},'หลักคือ GFR ลดลงน้อยกว่า 30% ถือว่ายอมรับได้ ให้ยาต่อได้'))+
SEC('ผู้ป่วย CKD ที่เป็นเบาหวานร่วมด้วย')+
TB(['ยา','ข้อพิจารณาตาม GFR'],[
['<b>SGLT2 inhibitor</b>','ควรเป็นยาที่เลือกใช้ เพราะคุมน้ำตาลและชะลอการเสื่อมของไต • '+hl('GFR < 20 ไม่แนะนำ')],
['<b>Metformin</b>',hl('GFR ≥ 30 ใช้ได้')+' • '+hl('GFR < 30 เป็นข้อห้าม')+' เพราะเสี่ยง lactic acidosis'],
['<b>GLP-1 receptor agonist</b>','เป็นยาฉีด ช่วยชะลอการเสื่อมของไตได้ด้วย']])+
SEC('เริ่ม SGLT2 inhibitor อย่างไรให้ปลอดภัย')+
EXB('แนวปฏิบัติก่อนเริ่ม SGLT2i ใน CKD + เบาหวาน',TB(['ขั้นตอน','รายละเอียด'],[
['<b>คัดเลือกผู้ป่วย</b>','ใช้ได้เมื่อ <b>eGFR ≥ 20</b> • ได้ประโยชน์มากถ้า <b>ACR ≥ 200 mg/g</b> หรือมี <b>heart failure</b>'],
['<b>ข้อควรระวัง</b>','เสี่ยงติดเชื้ออวัยวะเพศ • <b>diabetic ketoacidosis</b> • แผลที่เท้า • ผู้ที่ได้ยากดภูมิ'],
['<b>ยาที่ใช้</b>','canagliflozin 100 mg • dapagliflozin 10 mg • empagliflozin 10 mg'],
['<b>สอนผู้ป่วย</b>','<b>sick day protocol</b> (หยุดยาเมื่อป่วยหนัก) • การดูแลช่วงผ่าตัด • การดูแลเท้า'],
['<b>ความเสี่ยงน้ำตาลต่ำ</b>','ถ้าใช้ insulin หรือ sulfonylurea ร่วม พิจารณาลดขนาดยาเหล่านั้น'],
['<b>ความเสี่ยงขาดน้ำ</b>','ถ้าใช้ diuretic ร่วม หรือเคยมี AKI พิจารณาลดขนาด diuretic'],
['<b>ติดตาม</b>',EX('eGFR ตกช่วงแรกหลังเริ่ม SGLT2i','คาดว่า <b>eGFR จะตกลงเฉียบพลันช่วงแรก ซึ่งไม่ใช่เหตุผลให้หยุดยา</b>')]]))+
SEC('Finerenone — non-steroidal MRA')+
EXB('เกณฑ์และขนาดของ finerenone',TB(['หัวข้อ','รายละเอียด'],[
['<b>ใช้เมื่อ</b>','ผู้ป่วย CKD ที่เป็นเบาหวาน <b>eGFR ≥ 25</b> • <b>serum K ปกติ</b> • ยังมี <b>albuminuria</b> ทั้งที่ใช้ RAS inhibitor ในขนาดสูงแล้ว'],
['<b>ขนาด</b>','eGFR ≥ 60 → '+d('20 mg/วัน')+'<br>eGFR 25–59 → '+d('10 mg/วัน')],
['<b>ประโยชน์</b>','ช่วยป้องกันการเสื่อมของไตและผลด้านหัวใจหลอดเลือด']]))+
EXB('ใช้ finerenone ตามระดับโพแทสเซียม',TB(['ระดับ K','ทำอย่างไร'],[
['<b>K ≤ 4.8 mmol/L</b>','<b>เริ่มยาได้</b> — 10 mg/วัน ถ้า eGFR 25–59 • 20 mg/วัน ถ้า eGFR ≥ 60<br>ติดตาม K ที่ <b>1 เดือน</b> หลังเริ่ม แล้วทุก <b>4 เดือน</b><br>ถ้าใช้ 10 mg อยู่ ให้เพิ่มเป็น 20 mg/วัน<br>ถ้าเคยหยุดเพราะ K สูงและตอนนี้ K ≤ 5.0 ให้เริ่มใหม่ที่ 10 mg/วัน'],
['<b>K 4.9–5.5 mmol/L</b>','<b>ใช้ต่อได้</b> ที่ขนาด 10 หรือ 20 mg/วัน • ติดตาม K ทุก <b>4 เดือน</b>'],
['<b>K > 5.5 mmol/L</b>','<b>หยุดยาไว้ก่อน</b> • ปรับอาหารและยาอื่นที่ทำให้ K สูง • ตรวจ K ซ้ำ • เริ่มใหม่เมื่อ <b>K ≤ 5.0</b>']]))+
SEC('ยาเบาหวานที่ต้องปรับขนาดตามไต')+
EXB('การปรับขนาดยาเบาหวานตามระยะ CKD',TB(['ยา','Stage 3b (eGFR 30–44)','Stage 4 (15–29)','Stage 5 (<15)'],[
['<b>Metformin</b>','ลดขนาดเหลือ 1,000 mg/วัน','<b>ห้ามใช้</b>','<b>ห้ามใช้</b>'],
['<b>Insulin</b>','เริ่มและปรับขนาดอย่างระมัดระวังเพื่อเลี่ยงน้ำตาลต่ำ','เช่นเดียวกัน','เช่นเดียวกัน'],
['<b>Canagliflozin</b>','สูงสุด 100 mg/วัน','ไม่แนะนำให้เริ่ม แต่ใช้ต่อได้ 100 mg/วัน จนถึงฟอกไต','เช่นเดียวกัน'],
['<b>Dapagliflozin</b>','10 mg/วัน','10 mg/วัน • <b>ไม่แนะนำให้เริ่มเมื่อ eGFR < 25</b> ใช้ต่อได้ถ้าทนได้','ไม่แนะนำให้เริ่ม'],
['<b>Empagliflozin</b>','10 mg/วัน','10 mg/วัน','<b>ไม่แนะนำให้เริ่มเมื่อ eGFR < 20</b> ใช้ต่อได้ถ้าทนได้'],
['<b>Ertugliflozin</b>','<b>ไม่แนะนำเมื่อ eGFR < 45</b>','ไม่แนะนำ','ไม่แนะนำ'],
['<b>Exenatide</b>','ระวังเวลาเริ่มหรือเพิ่มขนาด • เลี่ยงสูตรฉีดสัปดาห์ละครั้ง','<b>ไม่แนะนำ</b>','<b>ไม่แนะนำ</b>'],
['<b>Dulaglutide • Liraglutide • Semaglutide</b>','ไม่ต้องปรับขนาด','ไม่ต้องปรับขนาด','ไม่ต้องปรับขนาด'],
['<b>Lixisenatide</b>','ไม่ต้องปรับขนาด','ไม่ต้องปรับขนาด','<b>ไม่แนะนำ</b>'],
['<b>Alogliptin</b>','สูงสุด 12.5 mg/วัน','สูงสุด 6.25 mg/วัน','สูงสุด 6.25 mg/วัน'],
['<b>Linagliptin</b>',hl('ไม่ต้องปรับขนาด'),hl('ไม่ต้องปรับขนาด'),hl('ไม่ต้องปรับขนาด')],
['<b>Saxagliptin</b>','สูงสุด 2.5 mg/วัน','สูงสุด 2.5 mg/วัน','สูงสุด 2.5 mg/วัน'],
['<b>Sitagliptin</b>','สูงสุด 50 mg/วัน','สูงสุด 25 mg/วัน','สูงสุด 25 mg/วัน'],
['<b>Glimepiride</b>','เริ่มที่ 1 mg/วัน แล้วค่อย ๆ ปรับ','เช่นเดียวกัน','เช่นเดียวกัน'],
['<b>Glipizide</b>','เริ่มต่ำ เช่น 2.5 mg วันละครั้ง แล้วค่อย ๆ ปรับ','เช่นเดียวกัน','เช่นเดียวกัน'],
['<b>Glyburide (glibenclamide)</b>','<b>ไม่แนะนำ</b>','<b>ไม่แนะนำ</b>','<b>ไม่แนะนำ</b>'],
['<b>Pioglitazone</b>','ไม่ต้องปรับขนาด','ไม่ต้องปรับขนาด','ไม่ต้องปรับขนาด'],
['<b>Acarbose • Miglitol</b>','ไม่ต้องปรับขนาด','<b>ไม่แนะนำ</b>','<b>ไม่แนะนำ</b>']]))+
MN('ไตแย่ → 2 ตัวที่ไม่ต้องปรับ','<b>Lina</b>gliptin และ <b>pio</b>glitazone ไม่ต้องปรับขนาดทุกระยะ • ส่วน sulfonylurea เลือก <b>glipizide หรือ glimepiride</b> โดยเริ่มขนาดต่ำ และ<b>เลี่ยง glyburide</b>')+
EXB('GLP-1 RA กับการทำงานของไต',TB(['ยา','ขนาด','การปรับใน CKD'],[
['<b>Dulaglutide</b>','0.75 และ 1.5 mg สัปดาห์ละครั้ง','ไม่ต้องปรับ • ใช้เมื่อ eGFR > 15'],
['<b>Exenatide</b>','10 μg วันละ 2 ครั้ง','ใช้เมื่อ <b>CrCl > 30</b>'],
['<b>Exenatide extended-release</b>','2 mg สัปดาห์ละครั้ง','ใช้เมื่อ <b>eGFR > 45</b>'],
['<b>Liraglutide</b>','1.2 และ 1.8 mg วันละครั้ง','ไม่ต้องปรับ • ข้อมูลใน CKD รุนแรงยังจำกัด'],
['<b>Lixisenatide</b>','10 และ 20 μg วันละครั้ง','ไม่ต้องปรับ • <b>ไม่แนะนำเมื่อ eGFR < 15</b>'],
['<b>Semaglutide ฉีด</b>','0.5 และ 1 mg สัปดาห์ละครั้ง','ไม่ต้องปรับ'],
['<b>Semaglutide กิน</b>','3, 7 หรือ 14 mg วันละครั้ง','ไม่ต้องปรับ']]))+
CS(['"ยาเบาหวานบางตัวต้องหยุดเมื่อค่าไตต่ำลง อย่าปรับยาเองและอย่าซื้อยากินเอง"','"ออกกำลังกายแบบแอโรบิก 90–150 นาทีต่อสัปดาห์ และเลิกบุหรี่ ช่วยชะลอไตเสื่อมได้จริง"','"โปรตีนต้องกินให้พอดี ไม่ใช่งดโปรตีน ประมาณ 0.8 กรัมต่อน้ำหนักตัว 1 กิโลกรัมต่อวัน"'])+
RECAP(['เสาหลัก: SGLT2i + RAS inhibitor + statin • เสริม finerenone และ dihydropyridine CCB','SBP < 120 mmHg • HbA1c < 7%','เริ่ม ACEI หรือ ARB เสมอ แต่ห้ามใช้ทั้งสองคู่กัน','ติดตาม SCr และ K ที่ 2–4 สัปดาห์ • GFR ลดลง <30% ให้ยาต่อได้','ยาเสริมคุมความดันเลือก thiazide ไม่ใช่ furosemide','Finerenone: eGFR ≥25, K ปกติ, ยังมี albuminuria • ≥60 ให้ 20 mg • 25–59 ให้ 10 mg','Metformin ห้ามใช้เมื่อ GFR <30 • SGLT2i ส่วนใหญ่ต้อง GFR >20']),
quiz:{q:'ผู้ป่วย CKD เริ่ม losartan 3 สัปดาห์ก่อน ผลเลือดวันนี้ K 4.5 mEq/L (เดิม 4.3) และ eGFR ลดลงจาก 48 เหลือ 38 mL/min/1.73 m² ความดัน 134/82 mmHg ควรทำอย่างไร',o:['ใช้ยาต่อและพิจารณาเพิ่มขนาด เพราะ GFR ลดลงประมาณ 21% ซึ่งน้อยกว่า 30% และ K ปกติ','หยุด losartan ทันทีเพราะ eGFR ลดลง','เพิ่ม enalapril เข้าไปคู่กันเพื่อลดโปรตีนรั่วให้มากขึ้น','เปลี่ยนเป็น furosemide เพื่อคุมความดันแทน'],a:0,w:'GFR ที่ลดลงน้อยกว่า 30% หลังเริ่ม RAS inhibitor พร้อม K ปกติ ถือว่ายอมรับได้ ใช้ขนาดเดิมต่อหรือเพิ่มขนาดได้ถ้ายังไม่ถึงเป้า SBP <120 ส่วนการใช้ ACEI คู่กับ ARB เป็นสิ่งที่ห้าม'}},

{t:'ภาวะแทรกซ้อน: acidosis, anemia, CKD-MBD และโรคหัวใจหลอดเลือด',key:'4 ภาวะแทรกซ้อน: metabolic acidosis (เป้า HCO₃⁻ >22 ให้ NaHCO₃), anemia (Hb <13 ชาย <12 หญิง • ขาดเหล็กเมื่อ TSAT <30% หรือ ferritin <500 • หยุดเหล็กเมื่อ ferritin >700 หรือ TSAT ≥40% • ESA เริ่มเมื่อ Hb <10 เป้า 10–11.5 ไม่เกิน 11.5 • ปรับขนาดไม่ถี่กว่า 4 สัปดาห์ • Hb ขึ้น >1 g/dL ใน 2–4 สัปดาห์ ลดขนาด 25–50%), CKD-MBD (เป้า Ca 8.8–10.2, PO₄ 2.4–4.5 • phosphate binder • vitamin D • cinacalcet) และ CVD (statin ± ezetimibe, aspirin เฉพาะ secondary prevention)',body:
HOOK('ส่วนที่ 3 · ภาวะแทรกซ้อน','ผู้ป่วย CKD stage 4 Hb 9.2 g/dL TSAT 22% ferritin 180 ng/mL — ควรเริ่ม erythropoietin เลยหรือไม่')+
ROADMAP('ckd',[['ส่วนที่ 1 · ขั้น 1',1,'นิยามและระยะ',''],['ส่วนที่ 2 · ขั้น 2',2,'เสาหลักการรักษา',''],['ส่วนที่ 3 · ขั้น 3',3,'ภาวะแทรกซ้อน','acidosis • anemia • CKD-MBD • CVD']])+
P('ภาวะแทรกซ้อนหลักของ CKD มี <b>4 กลุ่ม</b>')+
SEC('1 · Metabolic acidosis')+
P('ไตขับกรดออกจากร่างกายได้น้อยลง → เลือดเป็นกรด → ถ้าปล่อยไว้นานจะส่งผลต่อกระดูก ทำให้กระดูกผุ เรียก <b>osteodystrophy</b>')+
TB(['หัวข้อ','รายละเอียด'],[
['<b>เป้าหมาย</b>','serum bicarbonate '+hl('> 22 mEq/L')],
['<b>ยาที่ใช้</b>','<b>sodium bicarbonate</b> มีทั้งรูปรับประทานและยาฉีด โดยทั่วไปใช้รูปรับประทาน'],
['<b>ข้อควรระวัง</b>','อาจทำให้ <b>โซเดียมสูง</b> • ท้องอืด • เรอ • บวม'],
['<b>ทางเลือกอื่น</b>','Shohl&#39;s solution (sodamint เป็นชื่อการค้าของ sodium bicarbonate ชนิดเม็ด) แต่ Shohl&#39;s solution ปัจจุบันไม่ค่อยมีใช้'],
['<b>ป้องกันล่วงหน้า</b>','พิจารณาให้ยาร่วมกับหรือไม่ร่วมกับการปรับอาหาร เพื่อ<b>ป้องกัน</b>ไม่ให้เกิด acidosis ที่มีนัยทางคลินิก เช่นเมื่อ serum bicarbonate <b>&lt; 18 mmol/L</b>']])+
SEC('2 · Anemia')+
F('ckdAnemia')+
P('นิยาม anemia: Hb '+hl('< 13 g/dL ในผู้ชาย')+' หรือ '+hl('< 12 g/dL ในผู้หญิง'))+
P('ลักษณะเม็ดเลือดมักเป็น <b>normochromic normocytic anemia</b> เพราะสาเหตุหลักคือ<b>ขาดฮอร์โมน erythropoietin</b> แต่ถ้าผู้ป่วยขาดธาตุเหล็กร่วมด้วย จะกลายเป็น <b>hypochromic microcytic anemia</b> จึงต้องดูผลเลือดประกอบเสมอ')+
SEC('สาเหตุของ anemia ใน CKD — มักมีหลายสาเหตุพร้อมกัน')+
UL(['<b>ขาด EPO</b> หรือ EPO hyporesponsiveness','<b>ขาดธาตุเหล็ก</b>','<b>เสียเลือด</b> — ทางเดินอาหาร (มะเร็ง พยาธิ) หรือจากการฟอกเลือด','<b>อายุเม็ดเลือดแดงสั้นลง</b>','<b>Hyperparathyroidism</b> หรือความผิดปกติของไทรอยด์','<b>ไขกระดูกถูกกด</b> จากการอักเสบ จากยา (ACEI, ARB, proliferation signal inhibitor ในผู้ปลูกถ่ายไต) หรือจากมะเร็ง (MDS, myelofibrosis)','ขาดสารอาหารอื่น — <b>folate, vitamin B12</b>','<b>การอักเสบเรื้อรัง</b> — CHF, โรคอ้วน, โรค autoimmune','<b>โลหิตจางทางพันธุกรรม</b> — thalassemia, sickle cell anemia','<b>Anti-ESA antibody-mediated pure red cell aplasia (PRCA)</b>'])+
P('ผลที่ตามมาเมื่อปล่อยให้ anemia ไม่ได้รับการรักษา: อัตราตายสูงขึ้น • ไตเสื่อมเร็วขึ้น • เสี่ยงโรคหัวใจและ MACE • หัวใจห้องล่างซ้ายโต • หัวใจล้มเหลว • คุณภาพชีวิตแย่ลง • มวลกล้ามเนื้อและแรงลดลง • สมรรถภาพการทำงานลดลง • สมองทำงานแย่ลงและเสี่ยงภาวะสมองเสื่อม • ต้องให้เลือดและนอนโรงพยาบาลบ่อยขึ้น')+
SEC('Workup ของ anemia ใน CKD')+
UL(['<b>CBC</b> — ดู red blood cell, hemoglobin, hematocrit','<b>Iron status</b> — serum iron, serum ferritin, <b>TSAT</b> (transferrin saturation)','<b>Folate และ vitamin B12</b> — แต่ใน CKD มักจะปกติ'])+
TB(['ระยะ CKD','ความถี่ในการตรวจ'],[['Stage 3','อย่างน้อยปีละ 1 ครั้ง'],['Stage 4','ปีละ 2 ครั้ง'],['Stage 5','ทุก 3 เดือน']])+
SEC('การรักษา anemia — ดูธาตุเหล็กก่อนเสมอ')+
EXB('แนวทางรักษา anemia ใน CKD',TREE('ผู้ป่วย CKD ที่มี anemia',{t:'ตรวจ iron status ก่อน',q:1,c:'--violet',br:[
['TSAT < 30% หรือ ferritin < 500 ng/mL (ขาดเหล็ก)',{t:'ให้ธาตุเหล็กเสริม เริ่มด้วยรูปรับประทาน',c:'--saf',ex:1,next:{t:'ไม่ตอบสนองใน 1–3 เดือน หรือดูดซึมไม่ดี หรือทน ADR ไม่ได้ หรือผู้ป่วยฟอกเลือด → เปลี่ยนเป็น IV iron',c:'--blue'}},'y'],
['TSAT > 30% และ ferritin > 500 ng/mL (ไม่ขาดเหล็ก)',{t:'ยังมี anemia อยู่ → เริ่ม ESA (erythropoietin)',c:'--ok',ex:1},'n']]}))+
EXB('เกลือธาตุเหล็กชนิดรับประทาน',TB(['เกลือธาตุเหล็ก','% iron','Elemental iron ที่ได้'],[
['<b>Ferrous fumarate</b> 200 mg',hl('33%'),'66 mg'],
['<b>Ferrous sulfate</b> 300 mg',hl('20%'),'60 mg'],
['<b>Ferrous gluconate</b> 300 mg',hl('12%'),'36 mg']]))+
MN('33 – 20 – 12','<b>Fu</b>marate 33% > <b>Su</b>lfate 20% > <b>Glu</b>conate 12% — เรียงตามตัวอักษรย้อนกลับ Fu Su Glu')+
PRL(['Elemental iron ที่แนะนำประมาณ '+d('200 mg/วัน'),'ธาตุเหล็กชนิดรับประทานปัจจุบันแนะนำให้กิน '+hl('วันละครั้ง ไม่แยกมื้อ')+' เพราะได้ผลไม่ต่างกันและทนผลข้างเคียงได้ดีกว่า','หยุดธาตุเหล็กเมื่อ '+hl('ferritin > 700 ng/mL')+' หรือ '+hl('TSAT ≥ 40%')])+
TB(['เปรียบเทียบ','ธาตุเหล็กชนิดกิน','ธาตุเหล็กชนิดฉีด'],[
['การเพิ่ม Hb, ferritin, TSAT','ช้ากว่า','<b>เร็วกว่า</b> • ชะลอและลดการใช้ ESA • คุณภาพชีวิตดีขึ้นเร็วกว่า'],
['ผลข้างเคียง','<b>เกิดบ่อยกว่าแต่รุนแรงน้อยกว่า</b> — ท้องผูกและอาการทางเดินอาหารพบบ่อย ถ้าผู้ป่วยมีอาการเหล่านี้อยู่เดิม ควรเลือกชนิดฉีด','<b>เกิดน้อยกว่าแต่รุนแรงกว่า</b> — ความดันต่ำและ hypersensitivity พบไม่บ่อย แต่เกิดได้กับยาฉีดทุกตัว โดยเฉพาะผู้ที่มีประวัติแพ้ยา'],
['ราคาและความสะดวก','ถูก • สะดวก • เหมาะกับคนที่ไม่อยากมาโรงพยาบาลบ่อยหรือเดินทางลำบาก','แพง • ต้องมีบุคลากรที่ได้รับการฝึก'],
['การใช้ยาตามสั่ง','อาจไม่สม่ำเสมอ','<b>มั่นใจได้ว่าได้รับยาครบ</b>'],
['ข้อจำกัดอื่น','<b>เลี่ยงถ้าการดูดซึมในลำไส้บกพร่อง</b> • ช่วยรักษาเส้นเลือดไว้ทำ hemodialysis','ต้องคำนึงถึงผลต่อเส้นเลือดที่จะใช้ทำ hemodialysis']])+
EXB('ธาตุเหล็กชนิดฉีด',TB(['ยา','Test dose','Repletion','Maintenance'],[
['<b>Iron dextran</b>','<b>ต้องทำ</b>','100 mg × 10 ครั้ง','25–100 mg ทุก 1 สัปดาห์'],
['<b>Iron sucrose</b>','ไม่ต้อง','100 mg × 10 ครั้ง','50–100 mg ทุก 1–2 สัปดาห์'],
['<b>Iron gluconate</b>','ไม่ต้อง','125 mg × 8 ครั้ง','62.5–125 mg ทุก 1–2 สัปดาห์']]))+
SEC('Erythropoiesis-stimulating agent (ESA)')+
EXB('หลักการใช้ ESA',TB(['หัวข้อ','รายละเอียด'],[
['<b>เริ่มเมื่อ</b>','Hb '+hl('< 10 g/dL')+' • ในผู้ป่วย stage 5 ที่ฟอกไต เริ่มเมื่อ Hb อยู่ช่วง 9–10 g/dL'],
['<b>เป้าหมาย Hb</b>',hl('10–11.5 g/dL')+' • <b>ไม่ควรเกิน 11.5</b> (และไม่เกิน 13 g/dL ในทุกกรณี) เพราะเป้าที่สูงกว่า 11.5 เพิ่มความเสี่ยง <b>ความดันโลหิตสูง</b> และเป้าที่สูงกว่านั้นอีกเพิ่มความเสี่ยง <b>vascular event</b>'],
['<b>เป้าหมายธาตุเหล็ก</b>','TSAT > 30% และ ferritin > 500 ng/mL'],
['<b>เช็กก่อนใช้</b>','ประวัติ <b>stroke</b> และประวัติ <b>มะเร็ง</b> — ถ้ามีควรหลีกเลี่ยง'],
['<b>การปรับขนาด</b>','ปรับไม่ถี่กว่า<b>ทุก 4 สัปดาห์</b> • ยกเว้น Hb เพิ่มขึ้น > 1 g/dL ภายใน 2–4 สัปดาห์ → '+hl('ลดขนาด 25–50%')],
['<b>รูปแบบ</b>','มีทั้ง SC และ IV แนะนำ <b>SC</b> มากกว่า • epoetin alfa, epoetin beta, darbepoetin'],
['<b>ADR</b>','<b>hypertension</b> (เด่นที่สุด) • อาการแพ้ • ปวดหัว ปวดเมื่อย • คลื่นไส้อาเจียน ท้องเสีย • อาการคล้ายหวัด • peripheral edema'],
['<b>หยุดยาเมื่อ</b>','Hb > 11.5 g/dL • หรือความดันสูงเกิน 180/100 mmHg']]))+
P('ก่อนเริ่ม ESA หรือ HIF-PHI ต้อง<b>แก้ทุกสาเหตุของ anemia ที่แก้ได้ก่อน</b> โดยเฉพาะภาวะขาดธาตุเหล็ก และแนวทางแนะนำให้ใช้ <b>ESA เป็น first line มากกว่า HIF-PHI</b>')+
EXB('ขนาดเริ่มต้นและค่าครึ่งชีวิตของ ESA',TB(['ESA','ค่าครึ่งชีวิต IV / SC (ชม.)','ขนาดที่ใช้'],[
['<b>Epoetin alfa</b>','6.8 / 19.4','ยังไม่ฟอกไต: ~50 unit/kg สัปดาห์ละ 1–2 ครั้ง<br>G5D: 50–100 unit/kg สัปดาห์ละ 3 ครั้ง<br>SC: 80–120 unit/kg/สัปดาห์ แบ่ง 2–3 ครั้ง • IV: 120–180 unit/kg/สัปดาห์ แบ่ง 3 ครั้ง'],
['<b>Epoetin beta</b>','8.8 / 24.2','เช่นเดียวกับ epoetin alfa'],
['<b>Darbepoetin</b>','25.3 / 48.4','0.45 μg/kg สัปดาห์ละครั้ง หรือ 0.75 μg/kg ทุก 2 สัปดาห์'],
['<b>CERA</b> (methoxy polyethylene glycol-epoetin beta)','133 / 137','0.6 μg/kg ทุก 2 สัปดาห์']]))+
P('<b>Hb และ Hct จะเพิ่มขึ้นเต็มที่ใน 2–6 สัปดาห์หลังเริ่ม ESA</b> จึงไม่ควรปรับขนาดถี่กว่าเดือนละครั้ง • ใน G5D ถ้า Hb ขึ้น <1.0 g/dL ที่ 4 สัปดาห์ ให้เพิ่มขนาด และถ้า Hb ขึ้น >2 g/dL ใน 4 สัปดาห์ ให้ลดขนาดลง')+
SEC('HIF-PHI — ยาใหม่')+
P('<b>Hypoxia-inducible factor prolyl hydroxylase inhibitor (HIF-PHI)</b> '+hl('ยังไม่มีใช้ในประเทศไทย')+' ใช้ในผู้ที่ไม่ตอบสนองต่อ ESA')+
TRAP(EX('HIF-PHI ห้ามใช้ร่วมกับ ESA','<b>ห้ามใช้ HIF-PHI ร่วมกับ ESA เด็ดขาด</b> ถ้าจะใช้ให้เลือกเพียงตัวใดตัวหนึ่ง • ใช้ขนาดต่ำสุดที่จำเป็น • ห้ามใช้เกินขนาดสูงสุด • หลีกเลี่ยงการให้ red blood cell transfusion'))+
SEC('3 · CKD-MBD (chronic kidney disease – mineral and bone disorder)')+
F('ckdMbd')+
P('ลำดับเหตุการณ์: ไตกรองได้น้อยลง → <b>ขับฟอสเฟตได้น้อยลง</b> → hyperphosphatemia • พร้อมกันนั้น <b>สังเคราะห์วิตามินดีรูปออกฤทธิ์ได้ลดลง</b> → ลำไส้ดูดซึมแคลเซียมได้น้อย → hypocalcemia • ทั้งสองอย่างกระตุ้นให้หลั่ง <b>PTH</b> มากขึ้น = <b>secondary hyperparathyroidism</b> → เร่ง <b>bone resorption</b> กระดูกถูกสลาย')+
EXB('นิยามของ CKD-MBD',P('ความผิดปกติของ<b>แร่ธาตุและกระดูกทั้งระบบ</b>ที่เกิดจาก CKD โดยมีอย่างใดอย่างหนึ่งหรือหลายอย่างร่วมกัน')+UL([
'ความผิดปกติของ <b>calcium, phosphorus, PTH</b> หรือ metabolism ของ <b>vitamin D</b>',
'ความผิดปกติของ <b>bone turnover, mineralization, volume, linear growth</b> หรือ <b>strength</b>',
'<b>Vascular หรือ soft-tissue calcification</b>']))+
P('ใน CKD G3a–G5D การรักษา CKD-MBD ต้องดู <b>phosphate, calcium และ PTH ร่วมกันเป็นชุด</b> และดูแนวโน้มจากการตรวจหลายครั้ง ไม่ใช่ตัดสินจากค่าเดียวครั้งเดียว')+
F('ckdVitD')+
P('แสงแดดกระตุ้น <b>vitamin D3</b> ที่ผิวหนัง → ตับเปลี่ยนเป็น <b>25-OH vitamin D3</b> → ไตเติมหมู่ไฮดรอกซิลที่ตำแหน่งที่ 1 ได้ <b>1,25-(OH)₂ D3 = calcitriol</b> ซึ่งเป็นรูปที่ออกฤทธิ์ ดังนั้นเมื่อไตทำงานไม่ดี วิตามินดีรูปออกฤทธิ์จึงลดลง')+
EXB('เป้าหมายและความถี่ในการติดตาม CKD-MBD',TB(['พารามิเตอร์','เป้าหมาย'],[
['<b>Calcium</b>',hl('8.8–10.2 mg/dL')],
['<b>Phosphate</b>',hl('2.4–4.5 mg/dL')],
['<b>PTH</b>','ยังไม่มีเกณฑ์ที่เหมาะสมชัดเจน']])+
TB(['พารามิเตอร์','CKD stage 3','CKD stage 4','CKD stage 5 (รวมผู้ฟอกไต)'],[
['<b>Calcium และ phosphorus</b>','ทุก 6–12 เดือน','ทุก 3–6 เดือน',hl('ทุก 1–3 เดือน')],
['<b>PTH</b>','ตามค่าตั้งต้นและการดำเนินโรค','ทุก 6–12 เดือน',hl('ทุก 3–6 เดือน')],
['<b>ALP</b>','—','ทุก 12 เดือน หรือถี่กว่านั้นถ้า PTH สูง','ทุก 12 เดือน หรือถี่กว่านั้นถ้า PTH สูง']]))+
P('ยิ่งระยะสูง ยิ่งต้องติดตาม<b>ถี่ขึ้น</b>')+
SEC('จัดการ hyperphosphatemia')+
P('เริ่มจาก<b>จำกัดอาหารที่มีฟอสเฟตสูง</b> แล้วจึงใช้ <b>phosphate binder</b> ซึ่งเป็นยาจับฟอสเฟตในทางเดินอาหาร')+
TB(['อาหารที่มีฟอสเฟตสูง'],[['เค้ก • นม • เนย • พาย • ไอศกรีม'],['ถั่วต่าง ๆ • ลูกนัท • เมล็ดพืช'],['อาหารที่มียีสต์ • ไข่แดง'],['อาหารทะเลแช่แข็ง • เนื้อสัตว์แปรรูป'],['น้ำอัดลม']])+
SEC('Phosphate binder — แตะเพื่ออ่านทุกรายละเอียด')+
DHUB([{h:'ยาจับฟอสเฟต (phosphate binder)',n:'calcium salt = drug of choice • aluminium ใช้สั้น ๆ • sevelamer และ lanthanum ไม่มี Ca และ Al',c:'--violet',items:[
_ckdD.ca=DRP('Calcium salts','calcium carbonate • calcium acetate · drug of choice',[
['ใช้','<b>ยาจับฟอสเฟตที่นิยมใช้ที่สุด</b> • ใช้เป็นหลักใน CKD stage 3–4 ที่ฟอสเฟตยังไม่สูงมาก'],
['Elemental calcium','<b>Calcium carbonate 40%</b> • <b>Calcium acetate 25%</b>'],
['เลือกตัวไหน','<b>Calcium acetate จับฟอสเฟตได้ดีกว่า</b> แต่<b>ราคาแพงกว่า</b> calcium carbonate'],
['ขนาด','สูงสุด '+d('1,500 mg ของ elemental calcium ต่อวัน')],
['วิธีกิน','<b>เคี้ยวพร้อมอาหาร</b>'],
['ADR','<b>Hypercalcemia</b> — เกลือ carbonate ทำให้เกิดมากกว่า acetate • <b>soft tissue และ vascular calcification</b> • <b>ท้องผูก</b>'],
['ระวัง','ถ้าผู้ป่วยมีแคลเซียมในเลือดสูงอยู่แล้ว ควรหลีกเลี่ยงเกลือแคลเซียม']],null,'--violet'),
_ckdD.al=DRP('Aluminium hydroxide','aluminium salt · ใช้ระยะสั้นเท่านั้น',[
['ใช้','ใช้เมื่อผู้ป่วยมี<b>แคลเซียมในเลือดสูง</b> หรือมี <b>Ca × PO₄ > 55</b> • ลดฟอสเฟตได้เร็วและดี'],
['ระยะเวลา',EX('aluminium binder ห้ามใช้เกิน 4 สัปดาห์','<b>ห้ามใช้เกิน 4 สัปดาห์</b>')],
['ADR','ใช้ต่อเนื่องนานทำให้เกิด <b>3B</b>: <b>B</b>lood — anemia • <b>B</b>rain — ความจำเสื่อม • <b>B</b>one — osteomalacia'],
['วิธีกิน','เคี้ยวพร้อมอาหาร']],null,'--bad'),
_ckdD.sev=DRP('Sevelamer','non-calcium non-aluminium binder',[
['กลไก','จับฟอสเฟตในทางเดินอาหาร โดย<b>ไม่มีแคลเซียมและไม่มีอะลูมิเนียม</b>ในโครงสร้าง'],
['ข้อดี','<b>ลด LDL cholesterol</b> • เทียบกับ calcium carbonate แล้วพบว่า<b>ลดอัตราการเสียชีวิตรวม</b> <b>ชะลอการต้องเริ่มฟอกไต</b> <b>ลด arrhythmia</b> และ<b>ลด cardiovascular mortality</b> (Di Iorio B et al.) ซึ่งเป็นข้อดีเหนือ binder ตัวอื่น'],
['วิธีกิน',EX('sevelamer กลืนทั้งเม็ด','<b>กลืนทั้งเม็ด ไม่ต้องเคี้ยว</b> ต่างจาก binder ตัวอื่นที่ให้เคี้ยวพร้อมอาหาร')],
['ADR','ไม่สบายท้อง • ปวดหัว • เวียนหัว • <b>metabolic acidosis</b> (พบในรูปเกลือ hydrochloride ปัจจุบันเป็นเกลือ carbonate จึงพบน้อยมาก)'],
['ข้อจำกัด','ราคาแพง • <b>ต้องกินหลายเม็ดต่อมื้อ</b> • เป็น<b>ยานอกบัญชียาหลักแห่งชาติ</b>']],null,'--ok'),
_ckdD.lan=DRP('Lanthanum carbonate','non-calcium non-aluminium binder',[
['กลไก','จับฟอสเฟต โดยไม่มีแคลเซียมและอะลูมิเนียมในโครงสร้าง'],
['ข้อดี','<b>ความแรงสูง</b> • ความเสี่ยงต่อ hypercalcemia ต่ำ'],
['วิธีกิน','เคี้ยวพร้อมอาหาร'],
['ADR','ผลข้างเคียงต่อ<b>กระดูก</b> และต่อ<b>ตับ</b>'],
['ข้อจำกัด','ราคาแพง']],null,'--agar')]}])+
SEC('เลือก phosphate binder ตัวไหน')+
EXB('การเลือก phosphate binder',TB(['ภาวะผู้ป่วย','ยาจับฟอสเฟต'],[
['<b>CKD ระยะ 3 หรือ 4</b>','<b>Calcium based</b>'],
['<b>CKD ระยะ 5</b> • serum calcium <b>&lt; 10.2 mg/dL</b>','<b>Calcium based</b> หรือ <b>non-calcium / non-aluminium based</b> (sevelamer, lanthanum)'],
['<b>CKD ระยะ 5</b> • serum calcium <b>&gt; 10.2 mg/dL</b> และ <b>PTH &lt; 150 pg/mL สองครั้งติดต่อกัน</b>','<b>หลีกเลี่ยง calcium based</b>'],
['มี <b>vascular หรือ tissue calcification</b>','<b>หลีกเลี่ยง calcium based</b>'],
['<b>Serum phosphate &gt; 7.0 mg/dL</b>','<b>Aluminium based</b> (ไม่เกิน 4 สัปดาห์) หรือ <b>non-calcium / non-aluminium based</b> เพราะลดฟอสเฟตได้เร็ว']]))+
SEC('จัดการ secondary hyperparathyroidism')+
EXB('วิตามินดีใน CKD',TB(['ระยะ','ยาที่เลือกใช้'],[
['<b>CKD stage 3–4</b>','<b>Ergocalciferol</b> (รูปที่ยังไม่ออกฤทธิ์) หรือ <b>calcitriol</b> (รูปออกฤทธิ์) หรือ <b>cinacalcet</b>'],
['<b>CKD stage 5</b>','ใช้<b>รูปที่ออกฤทธิ์เลย คือ calcitriol</b> เพราะรอให้ไตเปลี่ยนรูปไม่ทัน']]))+
TB(['รูปวิตามินดี','สถานะ'],[['<b>Calcitriol</b> (1,25-(OH)₂ D3)','<b>รูปที่ออกฤทธิ์แล้ว</b>'],['<b>Alfacalcidol</b>','<b>ยังไม่ออกฤทธิ์</b> ต้องถูกเปลี่ยนที่ไตก่อน'],['<b>Ergocalciferol</b>','ยังไม่ออกฤทธิ์']])+
EXB('ขนาดของวิตามินดีและอนุพันธ์',TB(['ยา','ขนาด'],[
['<b>Calcitriol</b>','กิน 0.25–15 mcg (ทุกวัน หรือ 3 ครั้ง/สัปดาห์)<br>ฉีด 0.5–1.5 mcg (3 ครั้ง/สัปดาห์)'],
['<b>Paricalcitol</b>','กิน 1–4 mcg (ทุกวัน หรือ 3 ครั้ง/สัปดาห์)<br>ฉีด 2.5–15 mcg (3 ครั้ง/สัปดาห์)'],
['<b>Doxercalciferol</b>','กิน 5–20 mcg (ทุกวัน หรือ 3 ครั้ง/สัปดาห์)<br>ฉีด 2–8 mcg (3 ครั้ง/สัปดาห์)']]))+
P('<b>ADR ของวิตามินดี</b>: hyperphosphatemia • hypercalcemia • <b>vascular calcification</b>')+
TB(['ยา','กลไกและข้อสังเกต'],[['<b>Cinacalcet</b>','เพิ่มความไวของ <b>calcium-sensing receptor</b> → ลดระดับ PTH • ADR: <b>hypocalcemia</b> • ใช้ใน <b>CKD stage 3–4</b> <b>ไม่ใช้ใน stage 5</b> • ปัจจุบันใช้ไม่มาก']])+
SEC('4 · โรคหัวใจและหลอดเลือด')+
EXB('ใครควรได้ statin และใครควรได้ ezetimibe ร่วมด้วย',TB(['ผู้ป่วยไขมันในเลือดสูงที่เป็น CKD','TLC','Statin','Statin + ezetimibe'],[
['อายุ ≥ 50 ปี และ <b>GFR ≥ 60</b>','✓','✓','✗'],
['อายุ ≥ 50 ปี และ <b>GFR &lt; 60</b>','✓','✓','<b>✓</b>'],
['อายุ <b>18–49 ปี</b> ที่มีอย่างน้อย 1 ข้อ: known CAD (MI หรือเคยทำ revascularization) • เบาหวาน • เคยเป็น ischemic stroke • ความเสี่ยงเสียชีวิตจากโรคหัวใจหลอดเลือดหรือ non-fatal MI ใน 10 ปี &gt; 10%','✓','✓','✗'],
['<b>ฟอกไต</b>','✓','✓','<b>✓</b>'],
['<b>ปลูกถ่ายไต</b>','✓','✓','✗']]))+
P('เป้าหมายระดับ LDL ให้ดูจากแนวทางการรักษาไขมันในเลือดสูง')+
EXB('ขนาดสูงสุดของ statin ใน eGFR G3a–G5 รวมผู้ฟอกไตและผู้ปลูกถ่ายไต',TB(['Statin','ขนาดสูงสุด (mg/วัน)'],[
['<b>Atorvastatin</b>',hl('20')],
['<b>Rosuvastatin</b>',hl('10')],
['<b>Simvastatin</b>',hl('40')],
['<b>Simvastatin / ezetimibe</b>','20 / 10'],
['<b>Fluvastatin</b>','80'],
['<b>Pravastatin</b>','40'],
['<b>Pitavastatin</b>','2'],
['<b>Lovastatin</b>','ไม่มีข้อมูล']])+
P('ใน G1–G2 ใช้ขนาดตามประชากรทั่วไปได้ • <b>rosuvastatin 40 mg ไม่แนะนำในผู้ป่วย CKD 1–2 ที่ไม่ได้ปลูกถ่ายไต</b> เพราะเพิ่มความเสี่ยงผลข้างเคียงต่อไต • <b>cyclosporine ยับยั้ง metabolism ของ statin บางตัว</b> ทำให้ระดับยาในเลือดสูงขึ้น'))+
SEC('ยาต้านเกล็ดเลือดใน CKD')+
EXB('Aspirin ใน CKD ให้เฉพาะ secondary prevention',TB(['สถานการณ์','แนวทาง'],[
['<b>Secondary prevention</b> — CKD ที่มี ASCVD เดิม เช่นเคยเป็น ischemic stroke หรือ MI','<b>ให้ aspirin</b> • ถ้าแพ้หรือทน ADR ไม่ได้ → ใช้ <b>P2Y12 receptor antagonist</b> เช่น clopidogrel'],
['<b>Primary prevention</b> — ไม่เคยเป็น ASCVD มาก่อน','<b>ไม่แนะนำ</b> เพราะอาจมีโทษมากกว่าประโยชน์']]))+

RECAP(['Metabolic acidosis: เป้า HCO₃⁻ >22 ให้ sodium bicarbonate','Anemia: ดูธาตุเหล็กก่อนเสมอ ขาดเหล็กเมื่อ TSAT <30% หรือ ferritin <500','ESA เริ่มเมื่อ Hb <10 เป้า 10–11.5 ปรับขนาดไม่ถี่กว่า 4 สัปดาห์','CKD-MBD: PO₄ สูง + active vit D ต่ำ → Ca ต่ำ → PTH สูง → กระดูกสลาย','Ca 8.8–10.2 • PO₄ 2.4–4.5','Calcium salt เป็น binder หลัก • aluminium ไม่เกิน 4 สัปดาห์ • sevelamer กลืนทั้งเม็ด','Stage 5 ใช้ calcitriol • cinacalcet ใช้ stage 3–4 ไม่ใช้ stage 5','Statin ±ezetimibe ตาม GFR • aspirin เฉพาะ secondary prevention']),
quiz:{q:'ผู้ป่วย CKD stage 4 Hb 9.2 g/dL, TSAT 22%, ferritin 180 ng/mL ขั้นตอนต่อไปที่เหมาะสมที่สุดคือ',o:['ให้ธาตุเหล็กชนิดรับประทานก่อน เพราะเข้าเกณฑ์ขาดธาตุเหล็ก','เริ่ม erythropoietin ทันที เพราะ Hb < 10','ให้ธาตุเหล็กชนิดฉีดทันที','ให้เลือดเพื่อให้ Hb ถึง 12 g/dL'],a:0,w:'TSAT 22% (<30%) และ ferritin 180 (<500) บ่งชี้ว่าขาดธาตุเหล็ก ต้องแก้ธาตุเหล็กก่อน โดยเริ่มด้วยรูปรับประทาน จะเริ่ม ESA ก็ต่อเมื่อไม่ได้ขาดธาตุเหล็กแล้วแต่ยังมี anemia และเป้า Hb คือ 10–11.5 ไม่ใช่ 12'}}

]});

/* ---- wire the two new lessons into chapter 5 and re-render ---- */
try{
  var _c5=CHAPTERS.find(function(x){return x.n===5});
  if(_c5&&_c5.ids.indexOf('aki')<0){_c5.ids.push('aki','ckd');_c5.flow='สารน้ำและเกลือแร่ → กรด–ด่าง → ไตวายเฉียบพลัน → ไตเรื้อรัง'}
  var _i=ORDER.indexOf('ab');
  if(_i>=0&&ORDER.indexOf('aki')<0)ORDER.splice(_i+1,0,'aki','ckd');
  if(typeof route==='function')route();
}catch(e){console.error('renal wire failed',e)}
