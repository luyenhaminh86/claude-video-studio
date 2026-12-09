/* ---- PHÂN TÍCH TRẬN ĐẤU (không phụ thuộc DOM) ----
   analyze(b) gom số liệu u.rec của từng bên và đưa ra gợi ý vì sao thắng/thua. */
const REC_KEYS=['dmg','tak','heal','dodge','miss','crit','blk','skill','stun','kills','atk','ngAtk','blkd','ncAtk','iblk','iblkd','lost'];
const pct=(a,b)=>b>0?Math.round(100*a/b):0;
function sideSum(us){const o={n:us.length,dead:us.filter(u=>u.dead).length,mhp:us.reduce((a,u)=>a+u.mhp,0)};REC_KEYS.forEach(k=>o[k]=us.reduce((a,u)=>a+u.rec[k],0));return o}
/* Trả về {win,time,a,e,units,hints}; hints là mảng câu gợi ý, quan trọng nhất trước, tối đa 4. */
function analyze(b){const A=b.units.filter(u=>u.side==='a'),E=b.units.filter(u=>u.side==='e'),a=sideSum(A),e=sideSum(E),o=b.over||{},win=!!o.win,H=[];
 const add=(w,txt)=>H.push({w,txt});
 // tỉ lệ cơ bản
 const aMiss=pct(a.miss,a.atk),eMiss=pct(e.miss,e.atk),eCrit=pct(e.crit,e.atk-e.miss),aCrit=pct(a.crit,a.atk-a.miss),aBlk=pct(a.blkd,a.ngAtk),eBlk=pct(e.blkd,e.ngAtk),aIb=pct(a.iblkd,a.ncAtk),eIb=pct(e.iblkd,e.ncAtk);
 if(a.atk>=6&&aMiss>=25)add(aMiss,`Đội bạn bị né ${aMiss}% đòn — hãy tăng thân pháp (tư chất Linh mẫn, kinh mạch Bàng Quang, khinh công), dùng chiêu tất trúng, hoặc chiêu nội công (chỉ bị né một nửa).`);
 if(e.atk>=6&&eCrit>=22)add(eCrit,`Địch bạo kích ${eCrit}% đòn trúng — thân pháp đội bạn thấp hơn địch nhiều, bạo kích phụ thuộc chênh lệch thân pháp.`);
 if(a.ngAtk>=6&&aBlk>=20)add(aBlk,`Địch đỡ được ${aBlk}% đòn ngoại công — độ bền địch cao so với ngoại công của bạn. Tăng ngoại công, hoặc dùng chiêu nội công (độ bền không đỡ được, chỉ nội công địch hóa giải được).`);
 if(a.ncAtk>=6&&aIb>=20)add(aIb,`Địch hóa giải được ${aIb}% đòn nội công — nội công địch cao hơn của bạn. Tăng nội công hoặc chuyển sang chiêu ngoại công.`);
 if(a.lost>=3)add(10+a.lost*4,`Đội bạn mất ${a.lost} lượt vì bị điểm huyệt hoặc đóng băng — độ bền cao giúp kháng hiệu ứng, chiêu "giải độc/giải huyệt" của lang y gỡ được.`);
 const firstDead=A.filter(u=>u.dead).sort((x,y)=>x.rec.dieT-y.rec.dieT)[0];
 if(!win&&firstDead&&firstDead.rec.dieT<b.time*.35)add(45,`${firstDead.name} gục quá sớm (giây ${Math.round(firstDead.rec.dieT)}) — người đứng hàng trước cần sinh lực và độ bền cao hơn; người yếu nên lùi về hàng sau.`);
 if(!win&&a.heal===0)add(30,'Đội không hồi được chút máu nào — thử thêm lang y, hoặc nội công/chiêu có hút máu.');
 if(o.timeout)add(90,`Hết ${b.limit||BATTLE_LIMIT} giây mà chưa hạ được địch — sát thương quá thấp, hãy ưu tiên ngoại công/nội công và tầng võ công.`);
 else if(!win&&!o.quit){const share=pct(a.dmg,e.mhp);if(share<60)add(60-share+20,`Đội bạn chỉ gây được ${share}% tổng sinh lực địch — cần mạnh thêm khá nhiều: thăng cấp, tăng tầng võ công, đả thông kinh mạch.`)}
 if(win){if(eMiss>=25)add(5,`Thân pháp tốt: đội bạn né được ${eMiss}% đòn của địch.`);if(aCrit>=25)add(4,`Đội bạn bạo kích ${aCrit}% đòn trúng.`);if(eBlk>=25)add(3,`Đội bạn đỡ được ${eBlk}% đòn ngoại công của địch.`);if(eIb>=25)add(3,`Nội công vững: đội bạn hóa giải ${eIb}% đòn nội công của địch.`)}
 if(!H.length)add(0,win?'Trận đấu suôn sẻ, không có điểm yếu rõ rệt.':'Hai bên khá cân sức — thử đổi vị trí đội hình hoặc bồi dưỡng thêm một chút.');
 H.sort((x,y)=>y.w-x.w);
 return{win,time:b.time,a,e,rate:{aMiss,eMiss,aCrit,eCrit,aBlk,eBlk,aIb,eIb},units:b.units,hints:H.slice(0,4).map(h=>h.txt)}}
