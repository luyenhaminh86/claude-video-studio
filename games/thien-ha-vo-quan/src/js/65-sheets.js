// Nội dung các bảng trượt
const roleTag=r=>`<span class="tag" style="color:${ROLE[r].c}">${ROLE[r].n}</span>`;
// ---------- Công trình ----------
function openBld(k){sfx('click');openSheet(BLD[k].n,()=>sheetBld(k))}
function sheetBld(k){const B=BLD[k],lv=S.b[k],q=S.bq.find(x=>x.k===k);let h=`<p class="mu sm" style="margin:0 0 10px">${B.d}</p>`;
 // khu vực nâng cấp
 h+=`<div class="card">`;
 if(q){h+=`<div class="row"><div class="sp"><b>Đang ${lv?'nâng lên cấp '+(lv+1):'xây dựng'}</b><div class="sm mu">Còn <b data-end="${q.end}">${fmtT((q.end-now())/1000)}</b></div></div>
  <button class="btn sm ja" data-a="rush" data-v="${k}">Xong ngay ${IC('danh')}${rushCost(q)}</button></div><span class="bar" style="margin-top:8px"><i style="width:${(now()-q.st)/(q.end-q.st)*100}%"></i></span>`}
 else{const L=lv+1,err=canUp(k);
  h+=lv>=10?'<b>Đã đạt cấp tối đa</b>':`<div class="row"><div class="sp"><b>${lv?`Cấp ${lv} → ${L}`:'Xây mới'}</b><div class="sm mu">${upEffect(k,L)} · ⏱ ${fmtT(upTime(k,L))}</div></div></div>
  <div class="row" style="margin-top:8px"><div class="costs sp">${costHtml(upCost(k,L))}</div><button class="btn" data-a="up" data-v="${k}" ${err?'disabled':''}>${lv?'Nâng cấp':'Xây'}</button></div>${err?`<div class="note rd">${err}</div>`:''}`}
 h+=`</div>`;
 if(!lv)return h;
 if(WORK.includes(k)){const ws=S.ds.filter(d=>d.task===k&&!d.away),m=slots(k);
  h+=`<h2 class="sec">${B.job} <small>${ws.length}/${m} người${B.res?` · ${IC(B.res)} +${fmt(ws.reduce((a,d)=>a+workRate(k,d),0))}/ph`:''}</small></h2><div class="dl">`;
  for(const d of ws)h+=`<div class="dc">${pw(d,'s')}<div class="sp" style="min-width:0"><div class="nm" style="color:${RAR[d.r].c}">${esc(d.n)}</div><div class="sub">${lvTxt(d)}${k==='kinh'&&d.stud?` · ${esc(ART[d.stud.a].n)} ${Math.floor(d.stud.p/STUDY_PTS(ART[d.stud.a].t)*100)}%`:''}</div></div>
   <span class="sm go">${B.res?'+'+workRate(k,d).toFixed(1)+'/ph':k==='vo'?'+'+Math.round(workRate(k,d))+' KN/ph':''}</span><button class="ib" data-a="unassign" data-v="${d.id}">✕</button></div>`;
  if(ws.length<m&&k!=='kinh')h+=`<button class="btn ghost wide" data-a="pickw" data-v="${k}">+ Thêm người (${ATTRN[B.st]} càng cao càng giỏi)</button>`;
  h+='</div>'}
 if(k==='sanh')h+=recruitHtml()+`<h2 class="sec">Đặc quyền</h2><div class="card sm"><div class="kv"><span>Giới hạn cấp công trình</span><b>${lv}</b></div><div class="kv"><span>Đội thợ</span><b>${bqMax()}</b></div><div class="kv"><span>Đoàn lịch luyện</span><b>${dispMax()}</b></div><div class="kv"><span>Trận pháp đã mở</span><b>${TRANK.filter(tranOpen).length}/${TRANK.length}</b></div></div>`;
 if(k==='xa')h+=`<div class="card" style="margin-top:8px"><div class="kv"><span>Chỗ ở</span><b>${S.ds.length}/${cap()}</b></div><div class="kv"><span>Lương thảo ăn mỗi phút</span><b>${S.ds.length}</b></div></div>`;
 if(k==='kinh'){const tm=tierMax();h+=`<h2 class="sec">Bí kíp <small>Đọc được tới: ${TIER[tm]}</small></h2>`;
  h+=S.lib.slice().sort((a,b)=>ART[a].t-ART[b].t).map(a=>{const A=ART[a],lock=A.t>tm,who=S.ds.filter(d=>d.stud&&d.stud.a===a);
   return artRow(a,`data-a="studya" data-v="${a}" ${lock?'disabled':''}`,false,`<p>${lock?`<span class="rd">Cần Tàng Kinh Các cấp ${1+2*A.t}</span>`:`<span class="go">${who.length?'Đang đọc: '+who.map(d=>esc(d.n)).join(', '):'Bấm để chọn người nghiên cứu'}</span>`}</p>`)}).join('')}
 if(k==='lo')h+=forgeHtml();
 return h}
function upEffect(k,L){if(k==='sanh')return `Mở giới hạn cấp ${L}`+(TRANK.find(t=>TRAN[t].req===L)?`, trận pháp ${TRAN[TRANK.find(t=>TRAN[t].req===L)].n}`:'');
 if(k==='xa')return `Chỗ ở ${2+2*L}`;const B=BLD[k];return `Năng suất ×${(1+.3*(L-1)).toFixed(1)} · ${Math.min(5,1+Math.ceil(L/2))} chỗ làm`}
// ---------- Chiêu mộ ----------
function recruitHtml(){let h=`<h2 class="sec">Bảng chiêu hiền <small>Làm mới sau <b data-end="${S.candT}">${fmtT((S.candT-now())/1000)}</b></small></h2>`;
 h+=S.cand.length?'<div class="dl">'+S.cand.map((d,i)=>{const c=hireCost(d);return `<div class="dc">${pw(d)}<div class="sp" style="min-width:0"><div class="nm" style="color:${RAR[d.r].c}">${esc(d.n)}</div>
  <div class="sub">${rarTag(d)} Cấp ${d.lv} · ${ATTR.map(([a])=>`${ATTRN[a][0]}${d.a[a]}`).join(' ')}</div><div class="sub">Sở trường: ${BLD[d.job].job}</div><div class="sub">${d.arts.map(a=>`<span style="color:${TIERC[ART[a].t]}">${ART[a].n}</span>`).join(' · ')}</div></div>
  <div style="text-align:right"><div class="costs" style="justify-content:flex-end;gap:6px">${costHtml(c)}</div><button class="btn sm" style="margin-top:5px" data-a="hire" data-v="${i}">Thu nhận</button></div></div>`}).join('')+'</div>':'<div class="empty">Đã thu nhận hết. Chờ lượt mới.</div>';
 h+=`<button class="btn ghost wide" style="margin-top:8px" data-a="candre">Mời khách mới ${IC('bac')}${candRefreshCost()}</button>`;return h}
function openRecruit(){openSheet('Chiêu mộ đệ tử',()=>`<div class="note" style="margin:0 0 4px">Chỗ ở: ${S.ds.length}/${cap()}. Nâng Đệ Tử Xá để nhận thêm người; nâng Chính Sảnh để gặp kỳ tài nhiều hơn.</div>`+recruitHtml())}
// ---------- Lò rèn ----------
let FT=0;
function forgeHtml(){const tm=forgeTier();FT=Math.min(FT,tm);const c=craftCost(FT);
 let h=`<h2 class="sec">Chế tạo <small>Rèn được tới: ${MAT[tm]}</small></h2><div class="card"><div class="seg" style="margin-bottom:10px">${MAT.map((m,i)=>`<button data-a="ft" data-v="${i}" class="${FT===i?'on':''}" ${i>tm?'disabled style="opacity:.35"':''}>${m}</button>`).join('')}</div>
 <div class="row" style="margin-bottom:8px"><span class="sm mu sp">Mỗi món tốn</span><div class="costs">${costHtml(c)}</div></div><div class="grid3">`;
 for(const [ty,n] of WTY)h+=`<button class="btn ghost sm" data-a="craft" data-v="w:${ty}">⚔ ${n}</button>`;
 h+=`<button class="btn ghost sm" data-a="craft" data-v="a:">🛡 ${ARMN[FT]}</button></div><div class="note">Phẩm chất ngẫu nhiên: Thường, Tốt, Tinh, Bảo. Binh khí cùng loại với chiêu thức đang dùng tăng 15% uy lực chiêu.</div></div>`;return h}
// ---------- Đệ tử ----------
function openDisc(id){sfx('click');openSheet('Đệ tử',()=>sheetDisc(id))}
function sheetDisc(id){const d=disc(id);if(!d)return '<div class="empty">Không còn trong võ quán.</div>';const s=stats(d),E=eff(d),cap0=LV_CAP(d.re),be=canBrk(d);
 let h=`<div class="hero">${pw(d,'l')}<div class="sp" style="min-width:0"><h3 style="color:${RAR[d.r].c}">${esc(d.n)}</h3><div class="row w" style="gap:5px;margin-top:4px">${rarTag(d)}<span class="tag go">${REALM[d.re]}</span>${taskName(d)}</div>
  <div class="sm mu" style="margin-top:6px">Cấp ${d.lv}/${cap0} · KN ${fmt(d.exp)}/${fmt(expNeed(d.lv))}</div><span class="bar bl" style="margin-top:3px"><i style="width:${d.exp/expNeed(d.lv)*100}%"></i></span></div></div>`;
 if(d.lv>=cap0&&d.re<REALM.length-1)h+=`<div class="card" style="margin-top:10px;border-color:#6a5326"><div class="row"><div class="sp"><b class="go">Đột phá ${REALM[d.re+1]}</b><div class="costs" style="margin-top:4px">${costHtml(brkCost(d))}</div>${be?`<div class="note rd">${be}</div>`:''}</div><button class="btn" data-a="brk" data-v="${d.id}" ${be?'disabled':''}>Đột phá</button></div></div>`;
 h+=`<h2 class="sec">Thuộc tính <small>Sở trường: ${BLD[d.job].job}</small></h2><div class="attrs">${ATTR.map(([a,n,ds])=>`<div class="attr"><div class="l"><span>${n}</span><b>${Math.round(E[a])}</b></div><span class="bar go"><i style="width:${Math.min(100,E[a]/60*100)}%"></i></span></div>`).join('')}</div>
 <h2 class="sec">Chiến đấu <small>Lực chiến <b class="go">${fmt(power(d))}</b></small></h2><div class="stats">
 ${[['Sinh lực',s.hp],['Công',s.atk],['Thủ',s.def],['Tốc độ',s.spd],['Chí mạng',Math.round(s.cr)+'%'],['Né tránh',Math.round(s.dg)+'%']].map(([a,b])=>`<div class="stat"><small>${a}</small><b>${b}</b></div>`).join('')}</div>`;
 // việc
 h+=`<h2 class="sec">Công việc</h2>`;
 if(d.away)h+='<div class="card sm mu">Đang đi lịch luyện, chưa về.</div>';
 else{h+=`<div class="grid3">${WORK.map(k=>{const n=S.ds.filter(x=>x.task===k).length,full=n>=slots(k)&&d.task!==k,no=!S.b[k];
  return `<button class="btn sm ${d.task===k?'':'ghost'}" data-a="setTask" data-v="${d.id}:${k}" ${no||full||k==='kinh'?'disabled':''}>${BLD[k].job}${d.job===k?' ★':''}</button>`}).join('')}
  <button class="btn sm ${d.task?'ghost':''}" data-a="setTask" data-v="${d.id}:">Nghỉ</button></div><div class="note">★ là sở trường (+30% năng suất). Đọc kinh: vào Tàng Kinh Các chọn bí kíp.</div>`}
 // võ công
 h+=`<h2 class="sec">Võ công <small>Bấm để đổi chiêu đang dùng</small></h2>`;
 if(d.stud){const A=ART[d.stud.a];h+=`<div class="card sm" style="margin-bottom:6px">Đang nghiên cứu <b style="color:${TIERC[A.t]}">${A.n}</b> · ${Math.floor(d.stud.p/STUDY_PTS(A.t)*100)}%<span class="bar bl" style="margin-top:5px"><i style="width:${d.stud.p/STUDY_PTS(A.t)*100}%"></i></span></div>`}
 h+=d.arts.map(a=>artRow(a,`data-a="eqArt" data-v="${d.id}:${a}"`,d.eq.c===a||d.eq.n===a,d.eq.c===a||d.eq.n===a?'<p class="go">Đang dùng</p>':'')).join('');
 // trang bị
 h+=`<h2 class="sec">Trang bị</h2><div class="grid2">`;
 for(const sl of ['w','ar']){const it=item(d[sl]);h+=`<button class="art" data-a="pickg" data-v="${d.id}:${sl}" style="display:block"><span class="sm mu">${sl==='w'?'Binh khí':'Giáp'}</span><br>${it?`<b style="color:${QUAL[it.q].c}">${esc(it.n)}</b><br><span class="sm mu">${it.k==='w'?'Công +'+it.atk:'Sinh lực +'+it.hp+' · Thủ +'+it.def}</span>`:'<span class="mu">— Trống —</span>'}</button>`}
 h+=`</div><div style="margin-top:18px;text-align:center"><button class="sm rd" data-a="expel" data-v="${d.id}" style="min-height:36px">Trục xuất khỏi môn phái</button></div>`;return h}
function pickGear(id,sl){openSheet(sl==='w'?'Chọn binh khí':'Chọn giáp',()=>{const d=disc(id),k=sl==='w'?'w':'a',L=S.items.filter(i=>i.k===k).sort((a,b)=>ipow(b)-ipow(a));
 return (d[sl]?`<button class="btn ghost wide" data-a="ungear" data-v="${id}:${sl}" style="margin-bottom:8px">Tháo ra</button>`:'')+(L.length?L.map(i=>itemRow(i,`data-a="gear" data-v="${id}:${i.id}"`)).join(''):'<div class="empty">Chưa có. Vào Lò Rèn để chế tạo.</div>')},true)}
function pickWorker(k){openSheet('Chọn người: '+BLD[k].job,()=>{const L=S.ds.filter(d=>!d.away&&d.task!==k).sort((a,b)=>workRate(k,b)-workRate(k,a));
 return '<div class="dl">'+(L.map(d=>`<button class="dc" data-a="assign" data-v="${d.id}:${k}">${pw(d,'s')}<div class="sp" style="min-width:0"><div class="nm" style="color:${RAR[d.r].c}">${esc(d.n)}${d.job===k?' ★':''}</div><div class="sub">${lvTxt(d)} ${taskName(d)}</div></div>
 <span class="sm go">${BLD[k].res?'+'+workRate(k,d).toFixed(1)+'/ph':'+'+Math.round(workRate(k,d))+' KN/ph'}</span></button>`).join('')||'<div class="empty">Không còn ai.</div>')+'</div>'},true)}
function pickStudent(a){openSheet('Nghiên cứu '+ART[a].n,()=>{const L=S.ds.filter(d=>!d.away&&!d.arts.includes(a)).sort((x,y)=>eff(y).ngo-eff(x).ngo);const full=S.ds.filter(x=>x.task==='kinh').length>=slots('kinh');
 return `<p class="sm mu" style="margin:0 0 8px">Cần ${STUDY_PTS(ART[a].t)} điểm lĩnh hội. Ngộ tính càng cao càng nhanh. Tàng Kinh Các còn ${slots('kinh')-S.ds.filter(x=>x.task==='kinh').length} chỗ.</p><div class="dl">`+
 (L.map(d=>{const r=workRate('kinh',d);return `<button class="dc" data-a="study" data-v="${d.id}:${a}" ${full&&d.task!=='kinh'?'disabled':''}>${pw(d,'s')}<div class="sp" style="min-width:0"><div class="nm" style="color:${RAR[d.r].c}">${esc(d.n)}</div><div class="sub">Ngộ tính ${Math.round(eff(d).ngo)} ${taskName(d)}</div></div><span class="sm go">≈ ${fmtT(STUDY_PTS(ART[a].t)/r*60)}</span></button>`}).join('')||'<div class="empty">Ai cũng biết rồi.</div>')+'</div>'},true)}
// ---------- Bố trận ----------
function openTran(after){openSheet('Bố trận',()=>sheetTran(after))}
function sheetTran(after){const cur=S.tran.cur,T=TRAN[cur],sp=teamSpec(),p=lineup();
 let h=`<div class="card" style="border-color:#5a4826"><div class="row"><div class="sp"><b class="go" style="font-family:var(--serif);font-size:16px">${T.n}</b> <span class="tag go">Tầng ${S.tran.lv[cur]||1}/${TRAN_MAX}</span><div class="sm mu" style="margin-top:3px">${T.d}</div>
 <div class="sm" style="margin-top:5px">${bonTxt(sp.bon)}${T.full?` <span class="${sp.ids.length>=5?'ja':'mu'}">(đủ 5 người ×${T.full})</span>`:''}</div></div></div></div>
 <h2 class="sec">Đội hình <small>${sp.ids.length}/${teamMax()} người · Lực chiến <b class="go">${fmt(teamPow(sp.ds))}</b></small></h2>
 <div class="dl">${p.map((id,i)=>{const d=disc(id),r=T.ro[i];return `<button class="dc" data-a="slot" data-v="${i}"><span class="tag" style="width:74px;justify-content:center;color:${ROLE[r].c}">${ROLE[r].n}</span>
  ${d?`${pw(d,'s')}<div class="sp" style="min-width:0"><div class="nm" style="color:${RAR[d.r].c}">${esc(d.n)}</div><div class="sub">${lvTxt(d)} · ${fmt(power(d))}</div></div>`:'<div class="sp mu">— Trống, bấm để chọn —</div>'}</button>`}).join('')}</div>
 <div class="note">Tiền phong: ${ROLE.T.d}. Trung quân: ${ROLE.C.d}. Hậu vệ: ${ROLE.H.d}. Ô trống sẽ tự điền người mạnh nhất.</div>
 
 <h2 class="sec">Trận pháp</h2>`;
 h+=TRANK.map(k=>{const X=TRAN[k],o=tranOpen(k),lv=S.tran.lv[k]||1,on=k===cur;
  return `<div class="art ${on?'on':''}" style="${o?'':'opacity:.45'}"><span class="ai go">${X.n[0]}</span><span class="ab"><b>${X.n}</b> ${o?`<span class="tag">Tầng ${lv}</span>`:`<span class="tag rd">Chính Sảnh ${X.req}</span>`}
  <p>${[...X.ro].map(r=>`<span style="color:${ROLE[r].c}">●</span>`).join('')} ${bonTxt(tranBonAt(k,lv))}</p>
  ${o?`<div class="row" style="margin-top:6px">${on?'<span class="tag go">Đang dùng</span>':`<button class="btn sm ghost" data-a="tset" data-v="${k}">Dùng</button>`}<span class="sp"></span>${lv<TRAN_MAX?`<span class="costs">${costHtml(tranUpCost(k,lv))}</span><button class="btn sm" data-a="tup" data-v="${k}">Lên tầng</button>`:'<span class="tag ja">Viên mãn</span>'}</div>`:''}</span></div>`}).join('');
 if(after)h+=`<div class="stick"><button class="btn wide" data-a="go">⚔ Xuất chiến</button></div>`;
 return h}
function tranBonAt(k,lv){const T=TRAN[k],m=1+.25*(lv-1),o={};for(const x in T.b)o[x]=T.b[x]*m;return o}
function bonTxt(b){const N={atk:'công',def:'thủ',hp:'sinh lực',spd:'tốc độ'};return Object.entries(b).map(([k,v])=>N[k]?`+${Math.round(v*100)}% ${N[k]}`:`+${Math.round(v)}% ${k==='cr'?'chí mạng':'né'}`).join(', ')}
function pickSlot(i){openSheet('Chọn người cho ô '+(i+1),()=>{const p=lineup(false),cur=disc(p[i]);const L=S.ds.filter(d=>!d.away).sort((a,b)=>power(b)-power(a));
 return (cur?`<button class="btn ghost wide" data-a="slotset" data-v="${i}:0" style="margin-bottom:8px">Để trống ô này</button>`:'')+'<div class="dl">'+L.map(d=>{const j=p.indexOf(d.id);
 return `<button class="dc ${j===i?'sel':''}" data-a="slotset" data-v="${i}:${d.id}">${pw(d,'s')}<div class="sp" style="min-width:0"><div class="nm" style="color:${RAR[d.r].c}">${esc(d.n)}</div><div class="sub">${lvTxt(d)} · Sinh lực ${stats(d).hp}${j>=0?' · <span class="go">đang ở ô '+(j+1)+'</span>':''}</div></div><div class="rt"><b>${fmt(power(d))}</b></div></button>`}).join('')+'</div>'},true)}
// ---------- Trận đánh ----------
let PEND=null;
function openStage(ri,s){const f=stageFoes(ri,s),R=REG[ri],rw=stageRw(ri,s),first=!S.clr[ri+'-'+s];PEND={k:'stage',ri,s};
 openSheet(`${R.n} · ${s===STAGES-1?'Trùm':'Ải '+(s+1)}`,()=>{const sp=teamSpec(),mp=teamPow(sp.ds),fp=teamPow(f);
  return `<div class="card"><div class="row"><div class="sp"><div class="sm mu">Quân địch · Lực chiến</div><b style="font-size:18px" class="${fp>mp?'rd':''}">${fmt(fp)}</b></div><div style="text-align:right"><div class="sm mu">Đội ta (${TRAN[S.tran.cur].n})</div><b style="font-size:18px" class="${mp>=fp?'ja':''}">${fmt(mp)}</b></div></div>
  <div class="row w" style="margin-top:8px;gap:6px">${f.map(x=>`<span class="tag" style="color:${RAR[x.r].c}">${x.mul>1?'☠ ':''}${esc(x.n)} · ${x.lv}</span>`).join('')}</div></div>
  <h2 class="sec">Phần thưởng ${first?'<small class="go">Lần đầu ×2 bạc</small>':''}</h2><div class="card costs">${gainHtml({bac:rw.bac*(first?2:1),thiet:rw.thiet,duoc:rw.duoc,danh:first?rw.danh:Math.ceil(rw.danh/3)})}<span class="cost">${IC('exp')}+${fmt(rw.exp)} KN/người</span>
  ${first&&[2,4,5].includes(s)?'<span class="tag bl">+ Bí kíp</span>':''}</div>`+sheetTran(true)})}
function goFight(){const P=PEND;if(!P)return;const sp=teamSpec();if(!sp.ids.length)return toast('Chưa có ai trong đội hình','rd');closeSheet();
 if(P.k==='stage'){const {ri,s}=P;playBattle({title:REG[ri].n,sub:s===STAGES-1?'Trùm '+REG[ri].boss:'Ải '+(s+1),A:sp.ds,B:stageFoes(ri,s),oa:sp,bg:REG[ri].bg,
  onEnd:r=>{if(r.win){const o=winStage(ri,s,sp.ids);save();return `<div class="costs" style="justify-content:center">${gainHtml(o)}<span class="cost">${IC('exp')}+${fmt(o.exp)}</span></div>${o.man?`<div>📜 Nhận bí kíp <b style="color:${TIERC[ART[o.man].t]}">${ART[o.man].n}</b></div>`:''}${o.lv.length?`<div class="ja">${o.lv.map(esc).join(', ')} lên cấp!</div>`:''}`}
   loseStage(sp.ids);save();return '<div class="mu">Đệ tử rút về dưỡng sức, nhận một ít kinh nghiệm. Hãy luyện công, rèn binh khí hoặc đổi trận pháp rồi thử lại.</div>'},
  next:(()=>{const n=s+1<STAGES?[ri,s+1]:ri+1<REG.length?[ri+1,0]:null;return n?()=>{if(stageOpen(...n))openStage(...n)}:null})(),nextLabel:'Ải kế tiếp ›'})}
 if(P.k==='lei'){const r0=leiTarget();playBattle({title:'Lôi Đài',sub:'Khiêu chiến '+RIVN[r0-1]+' (hạng '+r0+')',A:sp.ds,B:rivalTeam(r0),oa:sp,bg:{sky:['#3a2a3a','#c88a5a'],far:'#5a3a3a',near:'#3a2a2a',gr:'#8a6a4a',gr2:'#6a4a32'},
  onEnd:r=>{const o=leiResult(r.win);save();return r.win?`<div>Võ quán lên <b class="go">hạng ${S.lei.rank}</b></div><div class="costs" style="justify-content:center">${gainHtml(o)}</div>`:'<div class="mu">Mất 1 lượt thách đấu.</div>'}})}}
function openLei(){if(S.lei.tk<=0)return toast('Hết lượt hôm nay','rd');PEND={k:'lei'};const r0=leiTarget(),f=rivalTeam(r0);
 openSheet('Khiêu chiến '+RIVN[r0-1],()=>`<div class="card"><div class="row"><div class="sp"><div class="sm mu">Đối thủ hạng ${r0}</div><b style="font-size:18px">${fmt(teamPow(f))}</b></div><div style="text-align:right"><div class="sm mu">Đội ta</div><b style="font-size:18px">${fmt(teamPow(teamSpec().ds))}</b></div></div>
 <div class="row w" style="margin-top:8px;gap:6px">${f.map(x=>`<span class="tag" style="color:${RAR[x.r].c}">${esc(x.n)} · ${x.lv}</span>`).join('')}</div></div>`+sheetTran(true))}
// ---------- Lịch luyện ----------
const DSEL={ri:0,di:0,ids:[]};
function openDisp(){const ok=REG.map((_,i)=>i).filter(i=>S.clr[i+'-'+(STAGES-1)]);DSEL.ri=ok[ok.length-1];DSEL.ids=[];openSheet('Phái đoàn lịch luyện',sheetDisp)}
function sheetDisp(){const ok=REG.map((_,i)=>i).filter(i=>S.clr[i+'-'+(STAGES-1)]),pv=dispPreview(DSEL.ri,DSEL.ids,DSEL.di);const inTeam=new Set(lineup(false));
 return `<h2 class="sec">Nơi đến</h2><div class="seg" style="flex-wrap:wrap">${ok.map(i=>`<button data-a="dri" data-v="${i}" class="${DSEL.ri===i?'on':''}">${REG[i].n}</button>`).join('')}</div>
 <h2 class="sec">Thời gian</h2><div class="seg">${DISP.map((x,i)=>`<button data-a="ddi" data-v="${i}" class="${DSEL.di===i?'on':''}">${x[1]}</button>`).join('')}</div>
 <h2 class="sec">Người đi <small>${DSEL.ids.length}/3 · Sức mạnh ${Math.round(pv.ratio*100)}% vùng đất</small></h2>
 <div class="dl">${S.ds.filter(d=>!d.away).sort((a,b)=>power(b)-power(a)).map(d=>`<button class="dc ${DSEL.ids.includes(d.id)?'sel':''}" data-a="dsel" data-v="${d.id}"><span class="chk">${DSEL.ids.includes(d.id)?'✓':''}</span>${pw(d,'s')}<div class="sp" style="min-width:0"><div class="nm" style="color:${RAR[d.r].c}">${esc(d.n)}</div><div class="sub">${lvTxt(d)} ${taskName(d)}${inTeam.has(d.id)?'<span class="tag rd">Trong đội hình</span>':''}</div></div><div class="rt"><b>${fmt(power(d))}</b></div></button>`).join('')}</div>
 <div class="card" style="position:sticky;bottom:0;margin-top:10px;box-shadow:0 -8px 20px var(--p1)"><div class="sm mu">Dự kiến mang về</div><div class="costs" style="margin:5px 0 8px">${gainHtml(pv)}<span class="cost">${IC('exp')}+${fmt(pv.exp)}</span><span class="tag bl">Bí kíp ${Math.round(pv.man*100)}%</span></div>
 <button class="btn wide" data-a="dgo" ${DSEL.ids.length?'':'disabled'}>Lên đường</button><div class="note">Người đi xa sẽ bỏ việc đang làm và không ra trận được cho tới khi về.</div></div>`}
// ---------- Khách ----------
function openVisitor(){if(!S.ev)return;sfx('click');openSheet(VISIT[S.ev.k].n,sheetVisit)}
function sheetVisit(){const e=S.ev;if(!e)return '<div class="empty">Khách đã đi.</div>';let h=`<div class="hero"><span class="pw" style="--rc:#e8b955"><img class="pt l" src="${portrait(e.lk,'quyen')}"></span><div class="sp"><p style="margin:0">${VISIT[e.k].d}</p><div class="sm mu" style="margin-top:4px">Sẽ rời đi sau <b data-end="${e.until}">${fmtT((e.until-now())/1000)}</b></div></div></div><div style="margin-top:12px">`;
 if(e.k==='hiepkhach'){const d=e.d;h+=`<div class="dc">${pw(d)}<div class="sp"><div class="nm" style="color:${RAR[d.r].c}">${esc(d.n)}</div><div class="sub">${rarTag(d)} Cấp ${d.lv} · ${ATTR.map(([a])=>`${ATTRN[a][0]}${d.a[a]}`).join(' ')}</div></div></div>
  <div class="row" style="margin-top:10px"><button class="btn ghost sp" data-a="vno">Từ chối</button><button class="btn sp" data-a="vyes" ${S.ds.length>=cap()?'disabled':''}>Thu nhận (miễn phí)</button></div>${S.ds.length>=cap()?'<div class="note rd">Đệ Tử Xá đã đầy.</div>':''}`}
 if(e.k==='thuongnhan')h+=e.goods.map((g,i)=>`<div class="dc"><div class="sp">${g.man?`📜 Bí kíp <b style="color:${TIERC[ART[g.man].t]}">${ART[g.man].n}</b> <span class="tag">${TY[ART[g.man].ty]}</span>`:gainHtml(g.thiet?{thiet:g.thiet}:g.duoc?{duoc:g.duoc}:{luong:g.luong})}</div><span class="costs">${costHtml({bac:g.bac})}</span><button class="btn sm" data-a="vbuy" data-v="${i}" ${g.sold?'disabled':''}>${g.sold?'Đã mua':'Mua'}</button></div>`).join('<div style="height:6px"></div>')+'<button class="btn ghost wide" style="margin-top:10px" data-a="vno">Tiễn khách</button>';
 if(e.k==='khieuchien'){const f=e.foe;h+=`<div class="card"><b>${esc(f.n)}</b> <span class="tag" style="color:${RAR[f.r].c}">${RAR[f.r].n}</span> · Cấp ${f.lv} · Lực chiến ${fmt(power(f))}<div class="note">Chọn một đệ tử ra đấu tay đôi. Thắng được danh vọng và bạc.</div></div><div class="dl" style="margin-top:8px">`+
  S.ds.filter(d=>!d.away).sort((a,b)=>power(b)-power(a)).slice(0,6).map(d=>`<button class="dc" data-a="vduel" data-v="${d.id}">${pw(d,'s')}<div class="sp"><div class="nm" style="color:${RAR[d.r].c}">${esc(d.n)}</div><div class="sub">${lvTxt(d)}</div></div><div class="rt"><b>${fmt(power(d))}</b></div></button>`).join('')+'</div><button class="btn ghost wide" style="margin-top:10px" data-a="vno">Đóng cổng không tiếp</button>'}
 if(e.k==='nandan')h+=`<div class="row"><button class="btn ghost sp" data-a="vno">Từ chối</button><button class="btn sp" data-a="vyes" ${S.res.luong<e.cost?'disabled':''}>Cho ${IC('luong')}${e.cost}</button></div><div class="note">Giúp người được tiếng thơm: +${3*S.b.sanh+5} danh vọng.</div>`;
 if(e.k==='caonhan')h+=`<div class="note" style="margin-bottom:8px">Trả ${costHtml({duoc:e.cost})} để cao nhân truyền công cho 1 đệ tử (nhận 80% kinh nghiệm một cấp).</div><div class="dl">`+S.ds.filter(d=>!d.away&&d.lv<LV_CAP(d.re)).sort((a,b)=>power(b)-power(a)).slice(0,6).map(d=>`<button class="dc" data-a="vteach" data-v="${d.id}" ${S.res.duoc<e.cost?'disabled':''}>${pw(d,'s')}<div class="sp"><div class="nm" style="color:${RAR[d.r].c}">${esc(d.n)}</div><div class="sub">${lvTxt(d)}</div></div><span class="go sm">+${fmt(expNeed(d.lv)*.8)} KN</span></button>`).join('')+'</div><button class="btn ghost wide" style="margin-top:10px" data-a="vno">Tiễn khách</button>';
 return h+'</div>'}
// ---------- Menu ----------
function openMenu(){openSheet('Thiết lập',()=>`<div class="card"><div class="kv"><span>Âm thanh</span><button class="btn sm ${S.opt.snd?'':'ghost'}" data-a="snd">${S.opt.snd?'Bật':'Tắt'}</button></div>
 <div class="kv"><span>Lưu tự động</span><span class="mu sm">Mỗi 10 giây, trên máy này</span></div></div>
 <h2 class="sec">Hướng dẫn nhanh</h2><div class="card sm" style="line-height:1.55">
 <p style="margin:0 0 6px">• <b>Sơn Trang</b>: bấm vào công trình để xây, nâng cấp và phân người làm việc. Đệ tử làm ra tài nguyên ngay cả khi bạn tắt game (tối đa 8 giờ).</p>
 <p style="margin:0 0 6px">• <b>Lương thảo</b>: mỗi đệ tử ăn 1 lương/phút. Hết lương thì mọi việc chậm một nửa.</p>
 <p style="margin:0 0 6px">• <b>Hành Tẩu</b>: đánh từng ải với đội hình 5 người. Bố trận để tăng chỉ số; Tiền phong chịu đòn, Hậu vệ đánh mạnh.</p>
 <p style="margin:0 0 6px">• <b>Đột phá</b>: đạt cấp tối đa của cảnh giới thì dùng dược liệu để lên cảnh giới mới.</p>
 <p style="margin:0">• <b>Sơn Môn</b>: thỉnh thoảng có khách tới cổng (dấu !). Bấm vào để tiếp.</p></div>
 <h2 class="sec">Dữ liệu</h2><button class="btn ghost wide" data-a="reset">Chơi lại từ đầu</button>`)}
function openOffline(sec,g){openSheet('Trong lúc vắng mặt',()=>`<p class="mu" style="margin-top:0">Bạn đã rời võ quán ${fmtT(sec)}${sec>=8*3600?' (tính tối đa 8 giờ)':''}. Đệ tử vẫn chăm chỉ làm việc:</p><div class="card costs">${gainHtml(g)||'<span class="mu">Không có gì mới.</span>'}</div>
 ${g.up?`<div class="note ja">${g.up}</div>`:''}<button class="btn wide" style="margin-top:12px" data-a="close">Tuyệt vời</button>`)}
