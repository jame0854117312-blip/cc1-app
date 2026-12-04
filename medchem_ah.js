/* ===== Med chem · ชุดที่ 4 · Histamine และ Antihistamine ===== */
(function(){
const E=MCE,{M,add,bond,dbl,ar,sat,sub,ringFrom,ringFromRing,poly,txt,fit,draw,XF,RING}=E;
const ch=(m,i,dx,dy,lab,col)=>{const p=m.v[i];const j=add(m,[[p[0]+dx,p[1]+dy,lab,col]]);bond(m,i,j);return j};

/* ---------- 1. แกนร่วมของ H1 ---------- */
FIG.ahCore={title:'แกนร่วมของ H1 antihistamine ทุกตัว',h:324,
 steps:['วงอะโรมาติกสองวง','อะตอมกลาง X','สายสองคาร์บอนและ amine ปลาย'],
 body:()=>{
  const cx=250,cy=150;
  const A=RING(6,150,96,32,0),B=RING(6,150,210,32,0);
  const m0=M();
  ar(m0,6,150,96,32,0);ar(m0,6,150,210,32,0);
  const c0=add(m0,[[250,150]]);
  bond(m0,c0,0+2);bond(m0,c0,6+1);
  const m1=M();
  const cc=add(m1,[[250,150]]);
  const x=add(m1,[[306,150,'X','--saf']]);bond(m1,cc,x);
  const m2=M();
  const x2=add(m2,[[306,150]]);
  const a=ch(m2,x2,48,-26),b2=ch(m2,a,48,26);
  const n=ch(m2,b2,48,-26,'N','--violet');
  ch(m2,n,36,36,'CH₃','--ink2');ch(m2,n,48,-26,'CH₃','--ink2');
  let b='';
  b+=G(0,draw(m0)+T(150,52,'Ar₁ และ Ar₂',{s:14,w:700,a:'middle',c:'--blue'})
   +T(136,282,'phenyl · pyridyl · thienyl',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  b+=G(1,draw(m1)+T(306,110,'X',{s:13.5,w:700,a:'middle',c:'--saf'})
   +T(320,312,'O = ethanolamine · C = alkylamine · N = ethylenediamine',{s:13,w:700,a:'middle',c:'--saf'}));
  b+=G(2,draw(m2)+T(474,68,'amine ตติยภูมิ',{s:13,w:700,a:'middle',c:'--violet'})
   +T(430,246,'สายยาว 2 คาร์บอนคือระยะที่พอดีที่สุด',{s:12.5,w:700,a:'middle',c:'--ink2'}));
  return b}};

/* ---------- 2. หกกลุ่ม ---------- */
FIG.ahGroups={title:'หกกลุ่มของ H1 antihistamine',h:692,
 steps:['Ethanolamine','Alkylamine','Ethylenediamine','Phenothiazine','Piperazine','Piperidine'],
 body:()=>{
  const names=['Diphenhydramine','Chlorpheniramine','Tripelennamine','Promethazine','Cetirizine','Loratadine'];
  const note=['ethanolamine','alkylamine','ethylenediamine','phenothiazine','piperazine','piperidine'];
  const pos=[[18,52],[330,52],[18,256],[330,256],[18,460],[330,460]];
  const tail=(m,i,lab)=>{const a=ch(m,i,34,20),b2=ch(m,a,34,-20);
   const n=ch(m,b2,34,20,lab||'N','--violet');return n};
  function frag(k){
   const m=M(),R0=24;
   if(k===0){const c=add(m,[[0,0]]);
    ringFrom(m,c,-2.3,6,R0);ringFrom(m,c,2.3,6,R0);
    const o=ch(m,c,34,0,'O','--agar');tail(m,o)}
   if(k===1){const c=add(m,[[0,0]]);
    const p=ringFrom(m,c,-2.3,6,R0);sub(m,p.o,p.cx,p.cy,3,20,'Cl','--saf');
    ringFrom(m,c,2.3,6,R0,{3:['N','--blue']});
    tail(m,c)}
   if(k===2){const n1=add(m,[[0,0,'N','--agar']]);
    ringFrom(m,n1,-2.3,6,R0);
    const cm=ch(m,n1,-4,40);ringFrom(m,cm,1.9,6,R0,{3:['N','--blue']});
    tail(m,n1)}
   if(k===3){const g=R0*Math.sqrt(3);
    ar(m,6,-g,0,R0,0);
    const mid=sat(m,6,0,0,R0,0,{0:['S','--saf'],3:['N','--blue']});
    ar(m,6,g,0,R0,0);
    tail(m,mid+3)}
   if(k===4){const pz=sat(m,6,0,0,R0,0,{0:['N','--blue'],3:['N','--blue']});
    const c=ch(m,pz,30,-28);
    ringFrom(m,c,-2.4,6,R0);ringFrom(m,c,-0.5,6,R0);
    const a=ch(m,pz+3,0,36),o=ch(m,a,40,26,'O','--agar');
    ch(m,o,52,-30,'COOH','--violet')}
   if(k===5){const g=R0*Math.sqrt(3);
    ar(m,6,-g*0.9,0,R0,0);ar(m,6,g*0.9,0,R0,0);
    const top=add(m,[[0,-R0-6]]);bond(m,top,0+5);bond(m,top,6+1);
    const bot=add(m,[[0,R0+6]]);bond(m,bot,0+3);bond(m,bot,6+3);
    const pp=ringFrom(m,bot,1.5,6,R0,{3:['N','--blue']},null,false);
    sub(m,pp.o,pp.cx,pp.cy,3,34,'CO₂Et','--violet')}
   return m}
  let b='';
  for(let k=0;k<6;k++){const cx=pos[k][0],cy=pos[k][1];
   b+=G(k,'<rect x="'+cx+'" y="'+cy+'" width="292" height="192" rx="13" style="fill:var(--surface2);stroke:var(--line)"/>'
    +T(cx+12,cy+22,names[k],{s:14,w:700,c:'--violet'})
    +T(cx+280,cy+22,note[k],{s:12,w:700,a:'end',c:'--ink2'})
    +draw(fit(frag(k),cx+14,cy+32,264,150)));}
  b+=G(0,T(320,678,'สามกลุ่มแรกดูที่อะตอมกลาง · สามกลุ่มหลังเอาปลาย amine ไปขังไว้ในวง',{s:13,w:700,a:'middle',c:'--ink2'}));
  return b}};

/* ---------- 3. ทำไมรุ่นเก่าง่วง ---------- */
FIG.ahBBB={title:'ทำไมรุ่นเก่าง่วง รุ่นใหม่ไม่ง่วง',h:300,
 steps:['รุ่นที่ 1 ผ่านเข้าสมอง','รุ่นที่ 2 ผ่านไม่ได้'],
 body:()=>{
  let b='';
  b+=R(40,120,560,30,'--surface2',{sc:'--line',r:8})+T(320,140,'เยื่อกั้นเลือดกับสมอง (BBB)',{s:13,w:700,a:'middle',c:'--ink2'});
  b+=G(0,'<circle cx="170" cy="76" r="26" style="fill:var(--bad-soft);stroke:var(--bad);stroke-width:2"/>'
   +T(170,82,'รุ่น 1',{s:12.5,w:700,a:'middle',c:'--bad'})
   +L(170,104,170,186,'--bad',{m:1})
   +'<circle cx="170" cy="212" r="26" style="fill:var(--bad-soft);stroke:var(--bad);stroke-width:2"/>'
   +T(170,218,'ในสมอง',{s:11.5,w:700,a:'middle',c:'--bad'})
   +T(170,262,'เป็นกลาง ละลายไขมันดี',{s:12.5,w:700,a:'middle',c:'--ink2'})
   +T(170,284,'ง่วง · ปากแห้ง · ปัสสาวะไม่ออก',{s:12.5,w:700,a:'middle',c:'--bad'}));
  b+=G(1,'<circle cx="470" cy="76" r="26" style="fill:var(--ok-soft);stroke:var(--ok);stroke-width:2"/>'
   +T(470,82,'รุ่น 2',{s:12.5,w:700,a:'middle',c:'--ok'})
   +L(470,104,470,116,'--ok',{m:1})
   +T(470,172,'✕ ผ่านไม่ได้',{s:15,w:700,a:'middle',c:'--ok'})
   +T(470,214,'มีประจุ (COOH หรือ amine ที่แตกตัว)',{s:12.5,w:700,a:'middle',c:'--ink2'})
   +T(470,236,'และถูก P-gp ปั๊มกลับออกมา',{s:12.5,w:700,a:'middle',c:'--ink2'})
   +T(470,278,'ไม่ง่วง · ให้วันละครั้ง',{s:12.5,w:700,a:'middle',c:'--ok'}));
  return b}};

/* ---------- 4. prodrug และ active metabolite ---------- */
FIG.ahMetab={title:'ตัวแม่กับตัวลูกที่ออกสอบบ่อย',h:300,
 steps:['hydroxyzine → cetirizine','loratadine → desloratadine','terfenadine → fexofenadine'],
 body:()=>{
  const row=(y,a,b2,note,c,st)=>R(40,y,230,54,'--surface',{sc:'--line'})+T(155,y+24,a,{s:14,w:700,a:'middle',c:'--ink'})
   +T(155,y+44,st,{s:11.5,a:'middle',c:'--ink2'})
   +T(300,y+32,'→',{s:24,w:700,a:'middle',c:'--muted'})
   +R(330,y,230,54,'--'+c+'-soft',{sc:'--'+c})+T(445,y+24,b2,{s:14,w:700,a:'middle',c:'--'+c})
   +T(445,y+44,note,{s:11.5,a:'middle',c:'--ink2'});
  let b='';
  b+=G(0,row(56,'Hydroxyzine','Cetirizine','ออกซิไดซ์ปลายเป็น COOH จึงไม่ผ่าน BBB','ok','ง่วงมาก ใช้เป็นยานอนหลับได้'));
  b+=G(1,row(136,'Loratadine','Desloratadine','ตัวออกฤทธิ์จริง ผ่าน CYP3A4 และ 2D6','ok','เป็น prodrug'));
  b+=G(2,row(216,'Terfenadine','Fexofenadine','ตัวออกฤทธิ์ที่ปลอดภัย','ok','ถูกถอนทะเบียน · QT ยาว')
   +T(320,294,'terfenadine ถูกถอนเพราะถ้าตับถูกยับยั้ง ตัวแม่จะคั่งแล้วบล็อกช่อง hERG ทำให้หัวใจเต้นผิดจังหวะ',{s:12.5,w:700,a:'middle',c:'--bad'}));
  return b}};

/* ---------- 5. H2RA ---------- */
FIG.ahH2={title:'H2RA — วงเบส + สาย 4 อะตอม + หมู่มีขั้ว',h:300,
 steps:['แกนร่วม','วงที่ต่างกันของแต่ละตัว'],
 body:()=>{
  const m=M();
  const r=ar(m,5,110,116,34,0,{0:['N','--blue'],2:['N','--blue']});
  const c1=sub(m,r,110,116,3,26);
  const c2=ch(m,c1,34,20),s1=ch(m,c2,34,-20,'S','--saf'),c3=ch(m,s1,34,20),c4=ch(m,c3,34,-20);
  const pol=ch(m,c4,38,20,'หมู่มีขั้ว','--violet');
  let b='';
  b+=G(0,draw(m)+T(110,56,'วงเฮเทอโรไซคลิกที่เป็นเบส',{s:13,w:700,a:'middle',c:'--blue'})
   +T(300,232,'สายยืดหยุ่นยาว 4 อะตอม',{s:13,w:700,a:'middle',c:'--ink2'}));
  b+=G(1,R(36,252,174,42,'--surface',{sc:'--line'})+T(123,270,'Cimetidine',{s:13,w:700,a:'middle',c:'--ink'})
   +T(123,288,'imidazole · ยับยั้ง CYP450',{s:11.5,a:'middle',c:'--bad'})
   +R(226,252,174,42,'--surface',{sc:'--line'})+T(313,270,'Ranitidine',{s:13,w:700,a:'middle',c:'--ink'})
   +T(313,288,'furan · ไม่ยับยั้ง CYP',{s:11.5,a:'middle',c:'--ink2'})
   +R(416,252,186,42,'--surface',{sc:'--line'})+T(509,270,'Famotidine · Nizatidine',{s:13,w:700,a:'middle',c:'--ink'})
   +T(509,288,'thiazole · แรงกว่า',{s:11.5,a:'middle',c:'--ok'}));
  return b}};

/* ---------- แทรกเป็นขั้นที่ 4 ---------- */
try{
 const L=LESSONS.find(x=>x.id==='mchem');
 if(L&&!L.steps.some(s=>s.t.indexOf('วาดใหม่ · Antihistamine')===0)){
  const i=L.steps.findIndex(s=>s.t.indexOf('วาดใหม่ · NSAIDs')===0);
  L.steps.splice(i<0?0:i+1,0,{
   t:'วาดใหม่ · Antihistamine',
   key:'แกน H1 = Ar1 + Ar2 (phenyl pyridyl thienyl) + อะตอมกลาง X + สาย 2 คาร์บอน + amine ตติยภูมิ • X เป็น O = ethanolamine (diphenhydramine ง่วงมาก), C = alkylamine (chlorpheniramine ง่วงน้อยกว่า (+) แรงกว่า (−)), N = ethylenediamine • phenothiazine (promethazine) ง่วงมาก ห้ามในเด็ก < 2 ปี • piperazine (cyclizine hydroxyzine cetirizine) เด่นแก้เวียนหัว • piperidine (cyproheptadine loratadine fexofenadine) • รุ่น 2 ไม่ง่วงเพราะมีประจุและถูก P-gp ปั๊มออก • hydroxyzine→cetirizine, loratadine→desloratadine (CYP3A4 2D6), terfenadine→fexofenadine; terfenadine และ astemizole ถูกถอนเพราะบล็อก hERG ทำ QT ยาว • H2RA = วงเบส + สาย 4 อะตอม + หมู่มีขั้ว; cimetidine ยับยั้ง CYP450 และ antiandrogen ส่วน famotidine ไม่',
   body:
    HOOK('ชุดที่ 4','ยาแก้แพ้ทั้งหมดใช้โครงเดียวกัน ถ้าอ่านแกนออก จะเดาได้เลยว่าตัวไหนง่วง ตัวไหนไม่ง่วง')+
    SEC('ฮิสตามีนและตัวรับ')+
    P('ฮิสตามีนสร้างจากกรดอะมิโน <b>histidine</b> โดยเอนไซม์ decarboxylase · มี pKa สองค่าคือ <b>5.8</b> ที่วง imidazole และ <b>9.4</b> ที่ amine ปลายสาย แปลว่าที่ pH ร่างกาย<b>ปลายสายมีประจุบวก</b> ซึ่งเป็นส่วนที่ใช้จับตัวรับ')+
    WHY('Antihistamine ส่วนใหญ่<b>ไม่ได้แย่งที่กับฮิสตามีนตรง ๆ</b> แต่ไปตรึงตัวรับไว้ในรูปที่ไม่ทำงาน (<b>inverse agonist</b>) · นี่คือเหตุผลเชิงกลไกว่าทำไมให้ยา<b>ก่อน</b>สัมผัสสารก่อภูมิแพ้จึงได้ผลดีกว่าให้ตอนมีอาการแล้ว')+
    SEC('แกนร่วมที่ต้องอ่านออก')+
    F('ahCore')+
    MN('ดูอะตอมกลางแล้วรู้กลุ่มทันที','<b>O = ethanolamine</b> · <b>C = alkylamine</b> · <b>N = ethylenediamine</b> · ถ้าปลาย amine ถูกขังอยู่ในวง ให้ดูว่าเป็นวงอะไร')+
    SEC('หกกลุ่ม')+
    F('ahGroups')+
    EXBM('จุดเด่นของแต่ละกลุ่ม',TB(['กลุ่ม','ตัวอย่าง','จำอะไร'],[
     ['<b>Ethanolamine</b> (X = O)','diphenhydramine, dimenhydrinate, doxylamine','<b>ง่วงและ anticholinergic มากที่สุด</b> · dimenhydrinate คือ diphenhydramine จับคู่กับ 8-chlorotheophylline เพื่อลดง่วง · orphenadrine และ benztropine ใช้ในพาร์กินสัน'],
     ['<b>Alkylamine</b> (X = C)','chlorpheniramine, brompheniramine, triprolidine','<b>ง่วงน้อยกว่า</b> · มี chiral center <b>(+) แรงกว่า (−)</b> ตัวที่แยกแล้วคือ dexchlorpheniramine'],
     ['<b>Ethylenediamine</b> (X = N)','tripelennamine, antazoline','ระคายทางเดินอาหารมาก'],
     ['<b>Phenothiazine</b>','promethazine','ง่วงมาก + แก้อาเจียน · <b>ห้ามใช้ในเด็กอายุต่ำกว่า 2 ปี</b> เพราะกดการหายใจ'],
     ['<b>Piperazine</b>','cyclizine, meclizine, hydroxyzine, cetirizine','เด่นเรื่อง<b>เวียนศีรษะและคลื่นไส้</b>'],
     ['<b>Piperidine</b>','cyproheptadine, loratadine, fexofenadine','cyproheptadine <b>กระตุ้นความอยากอาหาร</b> · รุ่นใหม่ส่วนใหญ่อยู่กลุ่มนี้']]))+
    SEC('ทำไมรุ่นใหม่ไม่ง่วง')+
    F('ahBBB')+
    F('ahMetab')+
    TRAP('<b>Fexofenadine ห้ามกินกับน้ำผลไม้</b> เพราะน้ำส้มและน้ำเกรปฟรุตยับยั้งตัวขนส่ง OATP ทำให้ดูดซึมลดลงเกือบครึ่ง · ให้กินกับ<b>น้ำเปล่า</b> · และ <b>cetirizine ขับทางไต</b> จึงต้องลดขนาดในผู้ป่วยไตเสื่อม ส่วน <b>loratadine ผ่านตับ</b> จึงระวังในโรคตับ')+
    SEC('H2 receptor antagonist')+
    F('ahH2')+
    EXBM('เทียบ 4 ตัว',TB(['ยา','วงที่ใช้','จุดที่ออกสอบ'],[
     ['<b>Cimetidine</b>','imidazole เหมือนฮิสตามีน','<b>ยับยั้ง CYP450 แรง</b> · มีฤทธิ์ <b>antiandrogen</b> ทำให้เต้านมโตในชายและเสื่อมสมรรถภาพ'],
     ['<b>Ranitidine</b>','furan','ไม่ยับยั้ง CYP · ถูกเรียกคืนทั่วโลกเพราะปนเปื้อน NDMA'],
     ['<b>Famotidine</b>','thiazole','<b>แรงที่สุดในกลุ่ม</b> ไม่ยับยั้ง CYP'],
     ['<b>Nizatidine</b>','thiazole','BA เกือบ 100%']]))+
    TRAP('<b>H2RA เกิดการทนยาภายใน 1–2 สัปดาห์</b> เพราะตัวรับถูกปรับขึ้น จึงไม่เหมาะกับการใช้ระยะยาว ต่างจาก PPI ที่ไม่เกิด')+
    RECAP([
     'แกน H1: Ar₁ + Ar₂ + X + สาย 2 คาร์บอน + amine ตติยภูมิ',
     'X: O = ethanolamine · C = alkylamine · N = ethylenediamine',
     'ง่วงมาก = ethanolamine และ phenothiazine · ง่วงน้อย = alkylamine',
     'รุ่น 2 ไม่ง่วงเพราะมีประจุและถูก P-gp ปั๊มออกจากสมอง',
     'cetirizine, desloratadine, fexofenadine คือ active metabolite ของยารุ่นก่อน',
     'terfenadine และ astemizole ถูกถอนเพราะ QT ยาวจากการบล็อก hERG',
     'H2RA: วงเบส + สาย 4 อะตอม + หมู่มีขั้ว · cimetidine ยับยั้ง CYP และ antiandrogen'])
  });
  if(typeof route==='function')route();
 }
}catch(e){console.error('mchem ah failed',e)}
})();
