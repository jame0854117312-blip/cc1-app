/* ===== mini molecule engine (ใช้ร่วมกันทุกชุดของบท med chem) ===== */
var MCE=(function(){
const BW=2.4;
function XF(v,s,tx,ty){return v.map(p=>{const q=[p[0]*s+tx,p[1]*s+ty];if(p[2]!=null)q[2]=p[2];if(p[3]!=null)q[3]=p[3];return q})}
function RING(n,cx,cy,r,rot){const a=[];for(let i=0;i<n;i++){const t=(rot||0)+i*2*Math.PI/n;a.push([cx+r*Math.sin(t),cy-r*Math.cos(t)])}return a}
function M(){return{v:[],b:[],hi:[],t:[]}}
function add(m,pts){const o=m.v.length;pts.forEach(p=>m.v.push(p));return o}
function bond(m,i,j,o,sd,c){m.b.push([i,j,o||1,sd,c])}
function dbl(m,i,j,cx,cy){const a=m.v[i],b=m.v[j];const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;
 const px=dy/L,py=-dx/L;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
 m.b.push([i,j,2,(px*(cx-mx)+py*(cy-my))>0?1:-1]);}
/* วงอะโรมาติก n เหลี่ยม พร้อมพันธะคู่สลับที่ชี้เข้าใน */
function ar(m,n,cx,cy,r,rot,lab){const p=RING(n,cx,cy,r,rot||0);
 if(lab)Object.keys(lab).forEach(k=>{p[+k][2]=lab[k][0];p[+k][3]=lab[k][1]});
 const o=add(m,p);
 for(let i=0;i<n;i++){const j=o+i,k=o+(i+1)%n;if(i%2===0)dbl(m,j,k,cx,cy);else bond(m,j,k)}
 return o}
/* สร้างวงใหม่ที่ "เชื่อมติด" กับวงเดิมโดยใช้พันธะ ia-ib ร่วมกัน */
function fuse(m,ia,ib,n,away,lab,arom){
 const A=m.v[ia],B=m.v[ib],s=Math.hypot(B[0]-A[0],B[1]-A[1]);
 const R=s/(2*Math.sin(Math.PI/n)),mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
 let px=-(B[1]-A[1])/s,py=(B[0]-A[0])/s;
 if(px*(away[0]-mx)+py*(away[1]-my)>0){px=-px;py=-py}
 const h=R*Math.cos(Math.PI/n),cx=mx+px*h,cy=my+py*h;
 const a0=Math.atan2(A[1]-cy,A[0]-cx),a1=Math.atan2(B[1]-cy,B[0]-cx);
 let d=a1-a0;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
 const st=(d>0?1:-1)*2*Math.PI/n,idx=[ia,ib];
 for(let k=2;k<n;k++){const t=a0+st*k,p=[cx+R*Math.cos(t),cy+R*Math.sin(t)];
  if(lab&&lab[k]){p[2]=lab[k][0];p[3]=lab[k][1]}idx.push(add(m,[p]))}
 for(let k=1;k<n;k++){const i=idx[k],j=idx[(k+1)%n];
  if(arom&&k%2===1)dbl(m,i,j,cx,cy);else bond(m,i,j)}
 return{idx:idx,cx:cx,cy:cy}}
/* ต่อหมู่ออกจาก "นอกวง" เสมอ กันเส้นตัดผ่านวง */
function sub(m,o,cx,cy,k,dist,lab,col){const v=m.v[o+k];
 const dx=v[0]-cx,dy=v[1]-cy,L=Math.hypot(dx,dy)||1;
 const p=[v[0]+dx/L*dist,v[1]+dy/L*dist];if(lab){p[2]=lab;p[3]=col}
 const i=add(m,[p]);bond(m,o+k,i);return i}
/* ต่อวงใหม่ออกจากอะตอมเดิม ตามทิศ ang (เรเดียน, y ชี้ลง) */
function ringFrom(m,from,ang,n,r,lab,bl,arom){const a=m.v[from];bl=bl||r*1.05;
 const ux=Math.cos(ang),uy=Math.sin(ang);
 const vx=a[0]+ux*bl,vy=a[1]+uy*bl,cx=vx+ux*r,cy=vy+uy*r;
 const rot=Math.atan2(vx-cx,cy-vy);
 const o=(arom===false?sat:ar)(m,n,cx,cy,r,rot,lab);
 bond(m,from,o);return{o:o,cx:cx,cy:cy}}
/* ต่อวงใหม่จากเวอร์เท็กซ์ของวงเดิม โดยยิงออกนอกวงเดิม */
function ringFromRing(m,o,cx,cy,k,n,r,lab,bl,arom){const v=m.v[o+k];
 return ringFrom(m,o+k,Math.atan2(v[1]-cy,v[0]-cx),n,r,lab,bl,arom)}
/* วงอิ่มตัว */
function sat(m,n,cx,cy,r,rot,lab){const p=RING(n,cx,cy,r,rot||0);
 if(lab)Object.keys(lab).forEach(k=>{p[+k][2]=lab[k][0];p[+k][3]=lab[k][1]});
 const o=add(m,p);for(let i=0;i<n;i++)bond(m,o+i,o+(i+1)%n);return o}
function poly(m,idx,c){m.hi.push(idx.concat([c]))}
function txt(m,x,y,t,s,c,a){m.t.push([x,y,t,s||12.5,a||'middle',c||'--ink2'])}
function bboxOf(m){let a=1e9,b=1e9,c=-1e9,d=-1e9;
 m.v.forEach(p=>{const r=p[2]?(p[2].length>2?17:12):1;a=Math.min(a,p[0]-r);b=Math.min(b,p[1]-r-5);c=Math.max(c,p[0]+r);d=Math.max(d,p[1]+r+3)});
 (m.t||[]).forEach(t=>{const w=String(t[2]).length*t[3]*0.56;a=Math.min(a,t[0]-w/2);c=Math.max(c,t[0]+w/2);b=Math.min(b,t[1]-t[3]);d=Math.max(d,t[1]+4)});
 return[a,b,c,d]}
/* ย่อและจัดกึ่งกลางให้พอดีกรอบ กันล้นกรอบทุกกรณี */
function fit(m,x,y,w,h){const B=bboxOf(m),bw=B[2]-B[0]||1,bh=B[3]-B[1]||1;
 const s=Math.min(1,w/bw,h/bh),tx=x+(w-bw*s)/2-B[0]*s,ty=y+(h-bh*s)/2-B[1]*s;
 m.v=m.v.map(p=>{const q=[p[0]*s+tx,p[1]*s+ty];if(p[2]!=null)q[2]=p[2];if(p[3]!=null)q[3]=p[3];return q});
 m.t=(m.t||[]).map(t=>[t[0]*s+tx,t[1]*s+ty,t[2],t[3],t[4],t[5]]);
 return m}
function draw(m){
 let s='';
 (m.hi||[]).forEach(h=>{const c=h[h.length-1];
  s+='<polygon points="'+h.slice(0,-1).map(i=>m.v[i][0].toFixed(1)+','+m.v[i][1].toFixed(1)).join(' ')+'" style="fill:var('+c+')"/>'});
 (m.b||[]).forEach(bd=>{
  const a=m.v[bd[0]],b=m.v[bd[1]],o=bd[2]||1,sd=bd[3]||1,col=bd[4]||'--ink';
  const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
  const t1=a[2]?11:0,t2=b[2]?11:0;
  const x1=a[0]+ux*t1,y1=a[1]+uy*t1,x2=b[0]-ux*t2,y2=b[1]-uy*t2;
  const ln=(X1,Y1,X2,Y2)=>'<line x1="'+X1.toFixed(1)+'" y1="'+Y1.toFixed(1)+'" x2="'+X2.toFixed(1)+'" y2="'+Y2.toFixed(1)+'" style="stroke:var('+col+');stroke-width:'+BW+';stroke-linecap:round"/>';
  if(o===2){const px=uy*3.3*sd,py=-ux*3.3*sd;s+=ln(x1,y1,x2,y2);s+=ln(x1+px+ux*5,y1+py+uy*5,x2+px-ux*5,y2+py-uy*5)}
  else if(o===3){const px=uy*3.6,py=-ux*3.6;s+=ln(x1,y1,x2,y2);s+=ln(x1+px,y1+py,x2+px,y2+py);s+=ln(x1-px,y1-py,x2-px,y2-py)}
  else if(o==='w'){const px=uy*4.5,py=-ux*4.5;
   s+='<polygon points="'+x1.toFixed(1)+','+y1.toFixed(1)+' '+(x2+px).toFixed(1)+','+(y2+py).toFixed(1)+' '+(x2-px).toFixed(1)+','+(y2-py).toFixed(1)+'" style="fill:var('+col+')"/>'}
  else s+=ln(x1,y1,x2,y2);
 });
 const used=new Set();(m.b||[]).forEach(bd=>{used.add(bd[0]);used.add(bd[1])});
 const only=(m.b||[]).length>0;
 m.v.forEach((p,pi)=>{if(!p[2])return;if(only&&!used.has(pi))return;const c=p[3]||'--ink';
  s+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(p[2].length>2?15:10.5)+'" style="fill:var(--surface)"/>';
  s+='<text x="'+p[0].toFixed(1)+'" y="'+(p[1]+5.3).toFixed(1)+'" font-size="14.5" text-anchor="middle" font-weight="700" style="fill:var('+c+')">'+p[2]+'</text>'});
 (m.t||[]).forEach(t=>{s+='<text x="'+t[0]+'" y="'+t[1]+'" font-size="'+t[3]+'" text-anchor="'+t[4]+'" font-weight="700" style="fill:var('+t[5]+')">'+t[2]+'</text>'});
 return s}
/* แกน penicillin: คืน index ของจุดต่อ side chain (idx.R) */
function penam(m,s,tx,ty,opt){
 opt=opt||{};
 const o=add(m,XF([[230,120],[290,120],[290,180,'N','--blue'],[230,180],[178,206,'O','--bad'],
  [348,100,'S','--saf'],[392,146],[354,196],[404,238,'COOH','--ink2'],[448,116,'CH₃','--ink2'],[448,180,'CH₃','--ink2'],
  [178,94,'NH','--blue'],[134,120],[134,174,'O','--bad']],s,tx,ty));
 [[0,1],[1,2],[2,3],[3,0],[1,5],[5,6],[6,7],[7,2],[7,8],[6,9],[6,10],[0,11],[11,12]].forEach(p=>bond(m,o+p[0],o+p[1]));
 m.b.push([o+3,o+4,2,-1]);m.b.push([o+12,o+13,2,1]);
 if(opt.hiLactam)poly(m,[o,o+1,o+2,o+3],'--bad-soft');
 if(opt.hiRing5)poly(m,[o+1,o+5,o+6,o+7,o+2],'--blue-soft');
 return{o:o,C:o+12,ring:[o,o+1,o+2,o+3]}}
return{XF:XF,RING:RING,M:M,add:add,bond:bond,dbl:dbl,ar:ar,sat:sat,sub:sub,fuse:fuse,ringFrom:ringFrom,ringFromRing:ringFromRing,poly:poly,txt:txt,fit:fit,bboxOf:bboxOf,draw:draw,penam:penam}
})();
