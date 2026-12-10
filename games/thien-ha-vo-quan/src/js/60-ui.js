// Giao diện: đầu trang, điều hướng, các tab, bảng trượt (sheet), thông báo
let TAB='trang',FIL='all';
const NAV=[['trang','Sơn Trang','home'],['de','Đệ Tử','ppl'],['hanh','Hành Tẩu','map'],['loi','Lôi Đài','arena'],['kho','Bảo Khố','scroll']];
const $=s=>document.querySelector(s);
function toast(s,k=''){const el=document.createElement('div');el.className='toast '+k;el.innerHTML=s;$('#toasts').appendChild(el);
 setTimeout(()=>{el.style.transition='opacity .3s';el.style.opacity=0;setTimeout(()=>el.remove(),300)},2600);while($('#toasts').children.length>3)$('#toasts').firstChild.remove()}
const costHtml=c=>Object.entries(c).filter(([,v])=>v>0).map(([k,v])=>`<span class="cost ${S.res[k]<v?'bad':''}">${IC(k)}${fmt(v)}</span>`).join('');
const gainHtml=o=>Object.entries(o).filter(([k,v])=>RESN[k]&&v>0).map(([k,v])=>`<span class="cost">${IC(k)}+${fmt(v)}</span>`).join('');
const rarTag=d=>`<span class="tag" style="color:${RAR[d.r].c}">${RAR[d.r].n}</span>`;
const pw=(d,cls)=>`<span class="pw" style="--rc:${RAR[d.r].c}">${portImg(d,'pt '+(cls||''))}</span>`;
function taskName(d){if(d.away)return '<span class="tag bl">Lịch luyện</span>';if(d.stud)return `<span class="tag bl">Đọc ${esc(ART[d.stud.a].n)}</span>`;
 if(d.task)return `<span class="tag ja">${BLD[d.task].job}</span>`;return '<span class="tag go">Rảnh</span>'}
const lvTxt=d=>`Cấp ${d.lv} · ${REALM[d.re]}`;

// ---------- đầu trang ----------
function header(){const r=rates(),f=hungry()?.5:1;
 const net={bac:r.bac*f,luong:r.luong*f-r.eat,duoc:r.duoc*f,thiet:r.thiet*f,danh:0};
 $('#res').innerHTML=RES.map(([k])=>{const v=net[k];return `<button class="rc" data-a="resinfo" data-v="${k}"><span class="v">${IC(k)}${fmt(S.res[k])}</span><span class="r ${v<0?'neg':v>0?'pos':''}">${v?(v>0?'+':'')+fmt(Math.round(v))+'/ph':k==='danh'?'Danh vọng':''}</span></button>`}).join('');
 $('#qsub').textContent=`Chính Sảnh cấp ${S.b.sanh} · ${S.ds.length}/${cap()} đệ tử${hungry()?' · ĐÓI!':''}`}
function navHtml(){const dots={trang:questReady()||!!S.ev,de:S.ds.some(d=>!d.task&&!d.away)||S.ds.some(d=>!canBrk(d)),hanh:S.disp.some(x=>now()>=x.end),loi:S.lei.claim!==dayKey()||S.lei.tk>0&&S.lei.rank>1,kho:false};
 $('#nav').innerHTML=NAV.map(([k,n,i])=>`<button data-a="tab" data-v="${k}" class="${TAB===k?'on':''}"><img src="${icon(i,TAB===k?'#e8b955':'#a49f90')}" alt="">${n}${dots[k]?'<i class="dot"></i>':''}</button>`).join('')}
function render(){if(!S)return;header();navHtml();const m=$('#main');
 if(TAB==='trang'){m.className='full';if(!m.querySelector('.scene')){m.innerHTML='';sceneMount(m);m.insertAdjacentHTML('beforeend','<div class="ovl t" id="ovt"></div><div class="ovl b" id="ovb"></div>')}else SC.dirty=true;ovTrang();return}
 m.className='';const st=m.scrollTop,same=m.dataset.tab===TAB;m.dataset.tab=TAB;
 m.innerHTML=`<div class="view">${({de:vDe,hanh:vHanh,loi:vLoi,kho:vKho})[TAB]()}</div>`;if(same)m.scrollTop=st;else m.scrollTop=0;hydrate(m)}
function ovTrang(){const q=QUEST[S.q],rd=questReady();
 $('#ovt').innerHTML=q?`<button class="qpill ${rd?'ready':''}" data-a="quest"><span class="qi">${rd?'✓':S.q+1}</span><span class="qt">${esc(q[0])}<small>${rd?'Bấm để nhận thưởng: ':'Thưởng: '}${gainHtml(q[2])}</small></span></button>`:
  '<div class="qpill"><span class="qi">★</span><span class="qt">Đã hoàn thành mọi nhiệm vụ. Danh chấn thiên hạ!</span></div>';
 const idle=S.ds.filter(d=>!d.task&&!d.away).length,q2=S.bq[0];
 $('#ovb').innerHTML=`<button class="fab" data-a="tab" data-v="de">👤 <span>${idle?`<b>${idle}</b> đệ tử đang rảnh`:'Mọi đệ tử đều có việc'}</span></button>`+
  (q2?`<button class="fab" data-a="bld" data-v="${q2.k}">🔨 ${BLD[q2.k].n} <b data-end="${q2.end}">${fmtT((q2.end-now())/1000)}</b></button>`:`<button class="fab" data-a="bld" data-v="sanh">🔨 Thợ đang rảnh</button>`)}
function hydrate(el){el.querySelectorAll('canvas[data-reg]').forEach(c=>{const r=REG[+c.dataset.reg];const b=battleBg(r.bg);c.width=BW;c.height=48;c.getContext('2d').drawImage(b,0,-24)})}

// ---------- tab Đệ Tử ----------
function vDe(){const L=S.ds.filter(d=>FIL==='all'||(FIL==='idle'&&!d.task&&!d.away)||(FIL==='work'&&d.task&&!d.away)||(FIL==='away'&&d.away)).sort((a,b)=>power(b)-power(a));
 return `<h2 class="sec">Đệ tử <small>${S.ds.length}/${cap()} chỗ ở</small></h2>
 <div class="row" style="margin-bottom:10px"><div class="seg sp">${[['all','Tất cả'],['idle','Rảnh'],['work','Đang làm'],['away','Đi xa']].map(([k,n])=>`<button data-a="fil" data-v="${k}" class="${FIL===k?'on':''}">${n}</button>`).join('')}</div>
 <button class="btn sm" data-a="recruit">+ Chiêu mộ</button></div>
 <div class="dl">${L.map(d=>`<button class="dc" data-a="disc" data-v="${d.id}">${pw(d)}<div style="min-width:0"><div class="nm" style="color:${RAR[d.r].c}">${esc(d.n)}</div>
 <div class="sub">${lvTxt(d)} ${taskName(d)}${!canBrk(d)?'<span class="tag go">Đột phá!</span>':''}</div><span class="bar bl" style="margin-top:5px;width:120px"><i style="width:${d.exp/expNeed(d.lv)*100}%"></i></span></div>
 <div class="rt"><b>${fmt(power(d))}</b><small>Lực chiến</small></div></button>`).join('')||'<div class="empty">Không có ai.</div>'}</div>`}

// ---------- tab Hành Tẩu ----------
function tranCard(){const sp=teamSpec();return `<button class="card row" data-a="tran" style="width:100%;text-align:left;margin-bottom:4px"><div class="sp" style="min-width:0"><div class="sm mu">Trận pháp · ${sp.ids.length}/${teamMax()} người</div><b class="go" style="font-family:var(--serif)">${TRAN[S.tran.cur].n}</b> <span class="tag">Tầng ${S.tran.lv[S.tran.cur]||1}</span>
 <div class="row" style="gap:3px;margin-top:6px">${sp.ds.map(d=>pw(d,'s')).join('')}</div></div><div class="rt" style="text-align:right"><b class="go">${fmt(teamPow(sp.ds))}</b><div class="sm mu">Bố trận ›</div></div></button>`}
function vHanh(){const ns=nextStage();let h=`<h2 class="sec">Hành tẩu giang hồ</h2>`+tranCard();
 REG.forEach((R,ri)=>{const open=stageOpen(ri,0),done=S.clr[ri+'-'+(STAGES-1)],cur=ns&&ns[0]===ri;
  h+=`<div class="reg ${open?'':'lock'}"><div class="rh"><canvas data-reg="${ri}"></canvas><div class="rt"><b>${R.n}</b><small>${open?R.d:'Hạ trùm vùng trước để mở'}</small></div>
  <div class="rp">${done?'<span class="tag ja">Đã bình định</span>':cur?'<span class="tag go">Đang tiến</span>':''}</div></div>`;
  if(open)h+=`<div class="stg">${Array.from({length:STAGES},(_,s)=>{const c=S.clr[ri+'-'+s],o=stageOpen(ri,s),boss=s===STAGES-1,isCur=ns&&ns[0]===ri&&ns[1]===s;
   return `<button class="st ${c?'clr':''} ${isCur?'cur':''} ${boss?'boss':''}" data-a="stage" data-v="${ri}-${s}" ${o?'':'disabled'}>${boss?'☠':s+1}<small>${c?'✓':'Lv '+Math.round(R.lv+s*1.1)}</small></button>`}).join('')}</div>`;
  h+='</div>'});
 h+=`<h2 class="sec">Lịch luyện <small>Phái đệ tử đi xa, về mang theo chiến lợi phẩm</small></h2>`;
 const dm=dispMax();
 S.disp.forEach(x=>{const ok=now()>=x.end;h+=`<div class="card"><div class="row"><div class="sp"><b>${REG[x.ri].n}</b> <span class="mu sm">· ${DISP[x.di][1]}</span>
  <div class="row" style="margin-top:6px;gap:4px">${x.ids.map(disc).filter(Boolean).map(d=>pw(d,'s')).join('')}</div></div>
  ${ok?`<button class="btn ja" data-a="dclaim" data-v="${x.id}">Nhận</button>`:`<div style="text-align:right"><b data-end="${x.end}">${fmtT((x.end-now())/1000)}</b><span class="bar" style="width:90px;margin-top:4px"><i style="width:${(now()-x.st)/(x.end-x.st)*100}%"></i></span></div>`}</div></div>`});
 if(S.disp.length<dm)h+=`<button class="btn ghost wide" data-a="dnew" ${REG.some((_,ri)=>S.clr[ri+'-'+(STAGES-1)])?'':'disabled'}>+ Phái đoàn lịch luyện (${S.disp.length}/${dm})</button>
  ${REG.some((_,ri)=>S.clr[ri+'-'+(STAGES-1)])?'':'<div class="note">Hạ trùm Thanh Khê Trấn để mở lịch luyện.</div>'}`;
 return h}
const dispMax=()=>1+(S.b.sanh>=5)+(S.b.sanh>=8);

// ---------- tab Lôi Đài ----------
function vLoi(){const me=S.lei.rank,tg=leiTarget(),dl=leiDaily(),cl=S.lei.claim===dayKey();
 let h=`<h2 class="sec">Lôi Đài võ lâm <small>Lượt thách đấu: <b class="go">${S.lei.tk}</b>/5 mỗi ngày</small></h2>
 <div class="card row"><div class="sp"><div class="mu sm">Thứ hạng của võ quán</div><div style="font-family:var(--serif);font-size:26px;color:var(--go)">Hạng ${me}</div>
 <div class="sm mu">Thưởng mỗi ngày: ${gainHtml(dl)}</div></div><button class="btn ${cl?'':'ja'}" data-a="lclaim" ${cl?'disabled':''}>${cl?'Đã nhận':'Nhận thưởng'}</button></div>
 <h2 class="sec">Đội hình ra lôi đài</h2>${tranCard()}<h2 class="sec">Bảng xếp hạng</h2>`;
 // dựng thứ tự: các phái giữ thứ hạng tương đối, võ quán chen vào vị trí "me"
 const order=[];let k=0;/*thứ tự*/for(let r=1;r<=13;r++){if(r===me)order.push({me:1,r});else order.push({r,nm:RIVN[k++]})}
 h+=order.map(o=>{const team=o.me?null:rivalTeam(o.r);const p=o.me?teamPow(teamSpec().ds):teamPow(team);
  return `<div class="lad ${o.me?'me':''} top${o.r}"><span class="rk">${o.r}</span><div class="sp"><b>${o.me?esc(S.name||'Thiên Hạ Võ Quán'):o.nm}</b><div class="sm mu">${o.me?'Võ quán của bạn':team.length+' cao thủ · cấp '+team[0].lv} · Lực chiến ${fmt(p)}</div></div>
  ${!o.me&&o.r===tg?`<button class="btn sm red" data-a="lfight" ${S.lei.tk>0?'':'disabled'}>Khiêu chiến</button>`:''}</div>`}).join('');
 return h}
function bestTeam(){return S.ds.filter(d=>!d.away).sort((a,b)=>power(b)-power(a)).slice(0,teamMax())}

// ---------- tab Bảo Khố ----------
function vKho(){let h=`<h2 class="sec">Bí kíp <small>${S.lib.length}/${ARTK.length} cuốn</small></h2>`;
 h+=S.lib.slice().sort((a,b)=>ART[b].t-ART[a].t).map(a=>artRow(a)).join('');
 h+=`<div class="note">Bí kíp nằm trong Tàng Kinh Các. Phái đệ tử vào đó để nghiên cứu.</div>`;
 h+=`<h2 class="sec">Binh khí & giáp <small>${S.items.length} món</small></h2>`;
 h+=S.items.length?S.items.slice().sort((a,b)=>ipow(b)-ipow(a)).map(i=>itemRow(i,`data-a="item" data-v="${i.id}"`)).join(''):'<div class="empty">Chưa có món nào. Xây Lò Rèn để chế tạo.</div>';
 h+=`<h2 class="sec">Thành tích</h2><div class="card"><div class="kv"><span>Trận thắng</span><b>${S.st.win}</b></div><div class="kv"><span>Đệ tử đã chiêu mộ</span><b>${S.st.recruit}</b></div>
 <div class="kv"><span>Võ công đã lĩnh hội</span><b>${S.st.learn}</b></div><div class="kv"><span>Món đã rèn</span><b>${S.st.craft}</b></div><div class="kv"><span>Lôi đài thắng</span><b>${S.st.lw}</b></div></div>`;
 return h}
function artRow(a,attr='',on=false,extra=''){const A=ART[a];return `<button class="art ${on?'on':''}" ${attr}><span class="ai" style="color:${TIERC[A.t]};box-shadow:inset 0 0 0 1px ${TIERC[A.t]}55">${A.n[0]}</span>
 <span class="ab"><b style="color:${TIERC[A.t]}">${A.n}</b> <span class="tag">${TY[A.ty]}</span> <span class="tag">${TIER[A.t]}</span><p>${artDesc(A)}</p>${extra}</span></button>`}
function itemRow(i,attr='',extra=''){const q=QUAL[i.q],who=S.ds.find(d=>d.w===i.id||d.ar===i.id);
 return `<button class="art" ${attr}><span class="ai" style="color:${q.c};box-shadow:inset 0 0 0 1px ${q.c}55">${i.k==='w'?'⚔':'🛡'}</span><span class="ab"><b style="color:${q.c}">${esc(i.n)}</b> <span class="tag" style="color:${q.c}">${q.n}</span>
 <p>${i.k==='w'?`Công +${i.atk} · hợp với ${TY[i.ty]}`:`Sinh lực +${i.hp} · Thủ +${i.def}`}${who?` · <span class="go">${esc(who.n)} đang dùng</span>`:''}</p>${extra}</span></button>`}

// ---------- Sheet ----------
const SH={st:[]};
function openSheet(t,f,push){if(!push)SH.st=[];SH.st.push({t,f});showSheet()}
function showSheet(){const c=SH.st[SH.st.length-1];if(!c)return closeSheet();$('#sheet').classList.remove('hide');$('#shT').textContent=c.t;
 const b=$('#shB'),y=b.scrollTop,same=SH.last===c;b.innerHTML=(SH.st.length>1?'<button class="back" data-a="back">‹ Quay lại</button>':'')+c.f();if(same)b.scrollTop=y;else b.scrollTop=0;SH.last=c}
const reSheet=()=>{if(SH.st.length&&!$('#sheet').classList.contains('hide'))showSheet()};
function closeSheet(){SH.st=[];SH.last=null;$('#sheet').classList.add('hide')}
function backSheet(){SH.st.pop();showSheet()}
function refresh(){render();reSheet()}
