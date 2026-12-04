/* ===== ตัดข้อซ้ำในบทเดียวกัน ===== */
(function(){try{
if(typeof XB==='undefined'||!XB.qs){return}
if(XB._dedup){return}XB._dedup=1;
var P=[{"keep": "qb-htn-37", "drop": "htn-11"}, {"keep": "htn-18", "drop": "qb-htn-15"}, {"keep": "htn-19", "drop": "qb-htn-26"}, {"keep": "htn-63", "drop": "qb-htn-30"}, {"keep": "htn-164", "drop": "qb-htn-32"}, {"keep": "lipid-30", "drop": "qb-lipid-18"}, {"keep": "lipid-36", "drop": "qb-lipid-13"}, {"keep": "cad-46", "drop": "qb-cad-14"}, {"keep": "cad-47", "drop": "qb-cad-4"}, {"keep": "vte-70", "drop": "qb-vte-2"}, {"keep": "vte-71", "drop": "qb-vte-0"}, {"keep": "vte-75", "drop": "qb-vte-6"}, {"keep": "vte-179", "drop": "qb-vte-4"}, {"keep": "hiv-77", "drop": "qb-hiv-0"}, {"keep": "qb-hiv-5", "drop": "hiv-82"}, {"keep": "tb-98", "drop": "qb-tb-1"}, {"keep": "qb-tb-13", "drop": "tb-99"}, {"keep": "tb-106", "drop": "qb-tb-4"}, {"keep": "tb-109", "drop": "qb-tb-6"}, {"keep": "qb-tb-13", "drop": "qb-tb-0"}, {"keep": "qb-tb-16", "drop": "qb-tb-8"}, {"keep": "qb-uri-6", "drop": "qb-uri-2"}, {"keep": "pneu-128", "drop": "qb-pneu-2"}, {"keep": "uti-133", "drop": "uti-136"}, {"keep": "gerd-233", "drop": "qb-gerd-4"}, {"keep": "gerd-238", "drop": "qb-gerd-9"}, {"keep": "qb-ar-9", "drop": "qb-ar-1"}, {"keep": "qb-ar-10", "drop": "qb-ar-4"}, {"keep": "vac-390", "drop": "qb-vac-0"}, {"keep": "dm-396", "drop": "qb-dm-22"}, {"keep": "qb-dm-39", "drop": "qb-dm-12"}, {"keep": "thy-435", "drop": "qb-thy-4"}, {"keep": "thy-436", "drop": "qb-thy-5"}, {"keep": "thy-443", "drop": "qb-thy-1"}, {"keep": "gout-465", "drop": "qb-gout-7"}, {"keep": "gout-474", "drop": "qb-gout-1"}, {"keep": "gout-475", "drop": "qb-gout-2"}, {"keep": "gout-476", "drop": "qb-gout-5"}, {"keep": "qb-op-6", "drop": "qb-op-1"}, {"keep": "contra-536", "drop": "qb-contra-0"}, {"keep": "asthma-570", "drop": "qb-asthma-8"}, {"keep": "qb-asthma-12", "drop": "qb-asthma-6"}, {"keep": "epi-705", "drop": "qb-epi-6"}, {"keep": "ha-729", "drop": "qb-ha-1"}, {"keep": "pain-733", "drop": "qb-pain-9"}, {"keep": "pain-734", "drop": "qb-pain-0"}, {"keep": "pain-736", "drop": "qb-pain-1"}];
var removed=0;
P.forEach(function(p){var k=XQ[p.keep],d=XQ[p.drop];if(!k||!d)return;
 var ys=[].concat(k.ya||[]);if(d.y&&d.y!==k.y&&ys.indexOf(d.y)<0)ys.push(d.y);
 (d.ya||[]).forEach(function(y){if(y!==k.y&&ys.indexOf(y)<0)ys.push(y)});
 if(ys.length)k.ya=ys;
 if(!k.im&&d.im)k.im=d.im; if(!k.c&&d.c)k.c=d.c; if((!k.e||!k.e.length)&&d.e&&d.e.length)k.e=d.e;
 if(!k.w&&d.w)k.w=d.w;
 var i=XB.qs.indexOf(d); if(i>=0){XB.qs.splice(i,1);removed++}
 delete XQ[p.drop];
});
if(typeof XI!=='undefined'){Object.keys(XI).forEach(function(k){delete XI[k]});
 XB.qs.forEach(function(q,i){if(q.id)XI[q.id]=i})}
if(typeof route==='function')route();
}catch(e){console.error('dedup failed',e)}})();
