/* ---- UI: tab Hoạt động ---- */
let actTab='daily',defSlot=-1;
const ACT_TABS=[['daily','Hằng ngày'],['arena','Luận kiếm'],['dun','Phó bản'],['wb','Boss thế giới'],['ach','Thành tựu']];
const chgLine=k=>{const n=chg(k),[mx,ms]=CHG[k],o=S.act[k+'C'],w=n<mx?Math.ceil((ms-(Date.now()-o.t))/6e4):0;return`Lượt: <b>${n}/${mx}</b>${n<mx?` · hồi 1 lượt sau ${w>=60?Math.floor(w/60)+' giờ '+(w%60)+' phút':w+' phút'}`:''}`};
function actView(){const a=S.act;
 return`<h2>Hoạt động</h2>${a.title?`<p>Danh hiệu: <b class="ttl">${a.title}</b></p>`:''}<div class="row" role="tablist">${ACT_TABS.map(([k,n])=>`<button data-act="${k}" class="${actTab===k?'gold':''}">${n}</button>`).join('')}</div>
 ${{daily:dailyView,arena:arenaView,dun:dunView,wb:wbView,ach:achView}[actTab]()}`}
function dailyView(){const a=S.act,q=a.dq,ciDone=a.ci.last===dayKey();
 return`<h3>Điểm danh 7 ngày</h3><div class="ci">${CI.map((r,i)=>{const got=i<a.ci.n%7||(a.ci.n%7===0&&a.ci.n>0&&ciDone),cur=i===a.ci.n%7&&!ciDone;return`<div class="${got?'got':''} ${cur?'cur':''}"><b>Ngày ${i+1}</b><small>${ciText(r)}</small></div>`}).join('')}</div>
 <button class="pri" data-ci ${ciDone?'disabled':''}>${ciDone?'Hôm nay đã điểm danh':'Điểm danh'}</button>
 <h3>Nhiệm vụ hôm nay</h3><div class="dq">${DQ.map((d,i)=>{const c=Math.min(d.need,q.c[d.k]||0),got=q.got.includes(i);return`<div><span>${d.n}</span><span class="mut">${c}/${d.need}</span><button data-dq="${i}" ${got||!dqDone(i)?'disabled':''}>${got?'Đã nhận':'Nhận 15 ngọc'}</button></div>`}).join('')}
 <div><span><b>Hoàn thành cả 5 nhiệm vụ</b></span><span></span><button class="gold" data-dq="5" ${q.got.includes(5)||!DQ.every((_,j)=>q.got.includes(j))?'disabled':''}>${q.got.includes(5)?'Đã nhận':'Nhận 50 ngọc'}</button></div></div>`}
function arenaView(){const a=S.act,tg=arenaTargets(),n=chg('arena'),dc=a.def.filter(Boolean).length;
 const slot=i=>{const id=a.def[i];return`<button class="slot ${defSlot===i?'sel':''}" data-dslot="${i}">${id?`<img class="pt" alt="" src="${portrait(id)}" style="width:32px;height:32px"><span>${HD[id].n}</span>`:'<span>Trống</span>'}</button>`};
 return`<h3>Luận kiếm bảng</h3><p>Hạng hiện tại: <b>${a.rank>100?'Chưa xếp hạng':a.rank}</b> · ${rankTitle(a.rank)}</p>
 <p class="mut">Thách đấu các đội đứng trên bạn tối đa 5 hạng; thắng thì đổi hạng với họ. Mỗi ngày nhận thưởng theo hạng. ${chgLine('arena')}</p>
 <button class="gold" data-rk ${a.rank>100||a.rkDay===dayKey()?'disabled':''}>${a.rkDay===dayKey()?'Đã nhận thưởng hạng hôm nay':`Nhận thưởng hạng: ${rankGems(a.rank)} ngọc`}</button>
 <div class="arena">${tg.map(r=>{const fs=arenaFoes(r),ep=fs.reduce((s,f)=>s+pow(foeFull(f,arenaSi(r))),0);return`<div class="card"><b>Hạng ${r} · ${arenaName(r)}</b><p class="mut">${fs.map(f=>f.n).join(', ')} · lực chiến ${fmt(ep)}</p><button class="pri" data-ar="${r}" ${n<1?'disabled':''}>Khiêu chiến</button></div>`}).join('')}</div>
 <p>Đội của bạn: lực chiến <b>${fmt(teamPow())}</b> (dùng đội trong Bố trận)</p>
 <h3>Đội phòng thủ</h3><p class="mut">Mỗi ngày mới, tối đa 3 đội hạng thấp hơn sẽ tới khiêu chiến đội phòng thủ; thua thì bị đổi hạng. Chọn ô rồi chạm hiệp khách.</p>
 <div class="form"><div class="lab">Hàng sau</div><div class="lab">Hàng trước</div>${[0,1,2].map(i=>slot(i+3)+slot(i)).join('')}</div>
 <div class="row"><button data-dcopy>Chép đội Bố trận</button></div>
 ${defSlot>=0?`<div class="grid">${Object.keys(S.owned).map(id=>heroBtn(id,`data-dpick="${id}"`,a.def.includes(id)?'on':'')).join('')}</div>`:''}
 ${dc?'':'<p style="color:#b02a1a">Chưa có đội phòng thủ — hạng của bạn không bị ai giành, nhưng hãy xếp đội để giữ thể diện!</p>'}
 ${a.dlog.length?`<h3>Nhật ký phòng thủ</h3><ul>${a.dlog.map(l=>`<li>Đội hạng ${l.r} khiêu chiến: ${l.lost?'<b style="color:#b02a1a">bạn thua, mất hạng</b>':'bạn giữ vững'}</li>`).join('')}</ul>`:''}`}
function dunView(){const D=dunToday(),mx=dunMax(),n=chg('dun');
 return`<h3>Phó bản hôm nay: ${D.n}</h3><p>${D.d}</p><p class="mut">Mỗi ngày trong tuần một phó bản khác (vàng → chân khí → tàn quyển → nguyên liệu). Tầng cao mở theo tiến độ ải. ${chgLine('dun')}</p>
 <div class="stages">${Array.from({length:mx},(_,i)=>`<button data-dun="${i+1}" ${n<1?'disabled':''}>Tầng ${i+1}</button>`).join('')}</div>`}
function wbView(){const w=S.act.wb,pc=wbPct(),n=chg('wb');
 return`<h3>Boss thế giới · ${WB.n}</h3><p class="mut">Mỗi trận 45 giây. Sát thương cộng dồn cả tuần, đạt mốc thì nhận thưởng; tuần mới boss hồi sinh và mạnh theo tiến độ của bạn. ${chgLine('wb')}</p>
 <div class="wbar"><i style="width:${pc}%"></i><span>${pc.toFixed(1)}% · ${fmt(w.dmg)} sát thương</span></div>
 <div class="row">${WB_MS.map((m,i)=>{const got=w.got.includes(i);return`<button data-wbc="${i}" class="${got?'':'gold'}" ${got||pc<m?'disabled':''}>${m}%${got?' ✓':''}</button>`}).join('')}</div>
 <button class="pri" data-wbgo ${n<1?'disabled':''} style="margin-top:8px">Khiêu chiến boss</button>`}
function achView(){const a=S.act;
 return`<h3>Thành tựu · ${Object.keys(a.ach).length}/${ACH.length}</h3><div class="arts">${ACH.map(x=>{const ok=a.ach[x.id];return`<div class="art ${ok?'':'none'}"><h4 class="${ok?'r2':''}">${x.n}</h4><p>${x.d}</p><p class="mut">Danh hiệu: ${x.t} · ${x.gem} ngọc</p>${ok?`<button data-ttl="${x.t}" class="${a.title===x.t?'gold':''}">${a.title===x.t?'Đang dùng':'Dùng danh hiệu'}</button>`:''}</div>`}).join('')}</div>`}
/* Kết thúc các trận hoạt động */
function actEnd(o){const k=B.kind,sp=B.spec;let msg='';
 if(k==='arena'){const r0=S.act.rank,r=arenaResult(sp.rank,o.win);msg=`<h2>${o.win?'Thắng luận kiếm!':'Thua luận kiếm'}</h2><p>${o.win&&r<r0?`Bạn lên <b>hạng ${r}</b> · ${rankTitle(r)}.`:`Hạng của bạn: ${r>100?'chưa xếp hạng':r}.`}</p>`}
 else if(k==='dungeon'){const rw=o.win?dunReward(sp.lv):null;msg=`<h2>${o.win?'Phá phó bản!':'Phó bản thất bại'}</h2>${rw?`<p>${[rw.g&&`${fmt(rw.g)} vàng`,rw.q&&`${fmt(rw.q)} chân khí`,rw.m&&`${rw.m} nguyên liệu`,rw.pg&&'tàn quyển: '+Object.entries(rw.pg).map(([a,n])=>`${AD[a].n} ×${n}`).join(', '),rw.herb&&'dược liệu: '+Object.entries(rw.herb).map(([h,n])=>`${HERB[h].n} ×${n}`).join(', ')].filter(Boolean).join(' · ')}</p>`:''}`}
 else if(k==='wboss'){const bo=B.units.find(u=>u.side==='e'),d=bo.rec.tak,tot=wbRecord(d);msg=`<h2>Kết thúc khiêu chiến boss</h2><p>Gây <b>${fmt(d)}</b> sát thương · tổng tuần ${fmt(tot)} (${wbPct().toFixed(1)}%).</p>`}
 save();setTimeout(()=>{bbar.style.display='none';panel.style.display='block';panel.innerHTML=msg+battleReport(B)+`<div class="row"><button class="pri" data-home data-totab="act">Về Hoạt động</button></div>`;res()},900)}
function actClick(d){const a=S.act;
 if(d.act){actTab=d.act;defSlot=-1;return true}
 if(d.ci!==undefined){const r=checkIn();if(r){toast(`Điểm danh ngày ${r.day}: ${ciText(r.r)}`);tone(784,.2,'triangle');save()}return true}
 if(d.dq!==undefined){const r=dqClaim(+d.dq);if(r){toast(`Nhận ${r.gem} ngọc${r.g?`, ${fmt(r.g)} vàng`:''}`);save()}return true}
 if(d.rk!==undefined){const g=rankClaim();if(g){toast(`Thưởng hạng: ${g} ngọc`);save()}return true}
 if(d.dslot!==undefined){const i=+d.dslot;if(defSlot===i&&a.def[i]){a.def[i]=null;defSlot=-1;save()}else defSlot=i;return true}
 if(d.dpick){if(defSlot>=0){const j=a.def.indexOf(d.dpick);if(j>=0)a.def[j]=null;else if(a.def.filter(Boolean).length>=5&&!a.def[defSlot]){toast('Tối đa 5 người.');return true}a.def[defSlot]=d.dpick;defSlot=-1;save()}return true}
 if(d.dcopy!==undefined){a.def=[...S.team];save();toast('Đã chép đội Bố trận sang đội phòng thủ.');return true}
 if(d.wbc!==undefined){const r=wbClaim(+d.wbc);if(r){toast(`Mốc boss: ${r.gem} ngọc, ${fmt(r.g)} vàng${r.it?', '+iname(r.it):''}`);save()}return true}
 if(d.ttl){a.title=a.title===d.ttl?'':d.ttl;save();return true}
 return false}
/* Bắt đầu trận hoạt động (không nằm trong keepScroll vì rời khỏi panel) */
function actGo(d){if(d.ar!==undefined){if(!S.team.some(Boolean)){toast('Hãy xếp đội trong Bố trận.');return true}if(useChg('arena')){save();startBattle(0,arenaSpec(+d.ar))}return true}
 if(d.dun!==undefined){if(!S.team.some(Boolean)){toast('Hãy xếp đội trong Bố trận.');return true}if(useChg('dun')){save();startBattle(0,dunSpec(+d.dun))}return true}
 if(d.wbgo!==undefined){if(!S.team.some(Boolean)){toast('Hãy xếp đội trong Bố trận.');return true}if(useChg('wb')){save();startBattle(0,wbSpec())}return true}
 return false}
