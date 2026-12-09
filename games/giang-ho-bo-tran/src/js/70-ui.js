/* ---- BATTLE UI ---- */
const bbar=document.getElementById('bbar'),panel=document.getElementById('panel');
function startBattle(si,spec){const b=newBattle(si,S.team,S.auto,spec);
 if(!b){toast('Hãy xếp ít nhất một hiệp khách vào Bố trận.');setTab('team');return}
 B=b;FL=[];PT=[];tone(330,.12);tone(495,.18);
 document.getElementById('tabs').style.display='none';panel.style.display='none';bbar.style.display='block';skillBar();renderBar();tutDo()}
function battleEnd(){const si=B.si,o=B.over;let msg;const nc=Object.keys(B.combos||{}).filter(c=>!S.combos[c]);nc.forEach(c=>S.combos[c]=1);if(nc.length)setTimeout(()=>toast('Lĩnh hội hợp kích: '+nc.map(c=>CD[c].n).join(', ')),1200);
 if(o.win)qInc('win');
 if(['arena','dungeon','wboss'].includes(B.kind)){actEnd(o);return}
 if(B.kind==='hard'){hardEnd(si,o);return}
 if(B.kind==='ambush'){ambushEnd(si,o);return}
 if(o.win){const r=grantWin(si);if(r.first)backupNow(S);{const ei=rollEvent(si);evNow=ei>=0?{ei,si,res:null}:null}
  msg=`<h2>Chiến thắng!</h2><p>${stName(si)} đã bị chinh phục. Nhận <b>${fmt(r.g)} vàng</b>, <b>${r.q} chân khí</b>${r.gem?`, <b>${r.gem} ngọc</b> thưởng lần đầu`:''}.</p><p>Tàn quyển võ công: ${Object.entries(r.drops).map(([a,c])=>`<b class="r${AD[a].r}">${AD[a].n}</b> ×${c}`).join(', ')}</p>${r.gear.length?`<p>Trang bị: ${r.gear.map(it=>`<b style="color:${QUAL[it.q].c}">${iname(it)}</b>${it.set?` (bộ ${GSET[it.set].n})`:''}`).join(', ')}</p>`:''}<p>Dược liệu: ${Object.entries(r.herb).map(([k,c])=>`${HERB[k].n} ×${c}`).join(', ')}</p>${r.first&&si%6===5?`<div class="card story"><b>Kết chương ${Math.floor(si/6)+1}</b><p>${STORY[Math.floor(si/6)].after}</p>${Math.floor(si/6)+1<CH.length?`<p class="mut">Mở chương ${Math.floor(si/6)+2}: ${CH[Math.floor(si/6)+1].n} · Mở ải tinh anh chương ${Math.floor(si/6)+1}.</p>`:''}</div>`:''}`;
  tone(523,.1);setTimeout(()=>tone(659,.1),110);setTimeout(()=>tone(784,.25),220)}
 else{msg=`<h2>${o.timeout?'Hết giờ':o.quit?'Rút lui':'Thất bại'}</h2><p>${o.timeout?`Trận đấu kéo dài quá ${BATTLE_LIMIT} giây.`:o.quit?'Đội đã rút khỏi trận.':'Cả đội đã gục ngã.'} Hãy thăng cấp, học chiêu thức mới, đả thông kinh mạch, hoặc xem tab Hiệp khách để biết thuộc tính nào đang thua kém kẻ địch.</p>`;tone(220,.3,'triangle')}
 save();const nx=o.win&&si+1<NST;
 setTimeout(()=>{bbar.style.display='none';panel.style.display='block';
  panel.innerHTML=msg+(o.win&&evNow?`<div id="evbox">${evView()}</div>`:'')+battleReport(B)+`<div class="row">${nx?`<button class="pri" data-go="${si+1}">Ải tiếp theo · ${stName(si+1)}</button>`:''}<button data-go="${si}">Đánh lại</button><button data-home>Về doanh trại</button></div>`;res()},900)}
/* Kỳ ngộ sau trận */
let evNow=null;
function evView(){const ev=EVENTS[evNow.ei];if(evNow.res){const r=evNow.res;return`<div class="card ev"><b>Kỳ ngộ · ${ev.n}</b><p>${r.text}</p>${r.gain.length?`<p class="mut">${r.gain.join(' · ')}</p>`:''}${r.fight?`<button class="pri" data-evfight>Nghênh chiến</button>`:''}</div>`}
 return`<div class="card ev"><b>Kỳ ngộ · ${ev.n}</b><p>${ev.t}</p><div class="row">${ev.c.map((c,k)=>`<button data-ev="${k}">${c.l}</button>`).join('')}</div><p class="mut" style="margin:4px 0 0">Danh vọng hiện tại: ${S.rep} (${repTitle(S.rep)})</p></div>`}
function ambushEnd(si,o){const r=o.win?grantAmbush(si):null;save();
 const msg=`<h2>${o.win?'Đẩy lui phục kích!':'Bị đánh lui'}</h2>${r?`<p>Thu được <b>${fmt(r.g)} vàng</b>, tàn quyển: ${Object.entries(r.pg).map(([a,n])=>`<b class="r${AD[a].r}">${AD[a].n}</b> ×${n}`).join(', ')}.</p>`:'<p>Đội rút lui an toàn, không mất gì.</p>'}`;
 setTimeout(()=>{bbar.style.display='none';panel.style.display='block';panel.innerHTML=msg+battleReport(B)+`<div class="row"><button class="pri" data-home>Về doanh trại</button></div>`;res()},900)}
function hardEnd(si,o){const r=grantHard(si,B),al=B.units.filter(u=>u.side==='a'),c=[['Thắng trận',o.win],['Không ai gục',o.win&&al.every(u=>!u.dead)],[`Thắng trong ${HARD_T} giây`,o.win&&B.time<=HARD_T]];
 const st=S.hard[si]||0,msg=`<h2>${o.win?'Chiến thắng ải tinh anh!':'Chưa vượt được ải tinh anh'}</h2><p>${c.map(([t,v])=>`<span style="color:${v?'#2a7a2a':'#b02a1a'}">${v?'★':'☆'} ${t}</span>`).join(' · ')}</p>
 <p>Thành tích tốt nhất: <span class="stars">${'★'.repeat(starN(st))}${'☆'.repeat(3-starN(st))}</span></p>${r?`<p>Nhận <b>${fmt(r.g)} vàng</b>, <b>${fmt(r.q)} chân khí</b>${r.gem?`, <b>${r.gem} ngọc</b> (sao mới)`:''}. Dược liệu: ${Object.entries(r.herb).map(([k,n])=>`${HERB[k].n} ×${n}`).join(', ')}${r.gear.length?`. Trang bị: ${r.gear.map(it=>`<b style="color:${QUAL[it.q].c}">${iname(it)}</b>`).join(', ')}`:''}.</p>`:''}`;
 if(o.win)tone(523,.1);save();
 setTimeout(()=>{bbar.style.display='none';panel.style.display='block';panel.innerHTML=msg+battleReport(B)+`<div class="row"><button class="pri" data-hgo="${si}">Đánh lại</button><button data-home>Về doanh trại</button></div>`;res()},900)}
/* Hội thoại trước trận trùm (lần đầu) */
let dlg=null;
function dlgView(){const ci=Math.floor(dlg.si/6),L=STORY[ci].pre,[w,t]=L[dlg.i],bo=CH[ci].boss,hid=S.team.find(Boolean);
 return`<h2>${CH[ci].n} · ${bo.n}</h2><div class="card dlg ${w}"><img class="pt" alt="" src="${w==='b'?lookPortrait(bo):portrait(hid)}"><div><b>${w==='b'?bo.n:HD[hid].n}</b><p>${t}</p></div></div>
 <div class="row"><button class="pri" data-dlg>${dlg.i<L.length-1?'Tiếp':'Vào trận'}</button><button data-dlgskip>Bỏ qua</button></div>`}
function battleReport(b){const r=analyze(b),mx=Math.max(1,...r.units.map(u=>Math.max(u.rec.dmg,u.rec.tak,u.rec.heal)));
 const bar=(v,c)=>`<span class="rb"><i style="width:${Math.round(100*v/mx)}%;background:${c}"></i></span>${fmt(Math.round(v))}`;
 const row=u=>`<tr class="${u.dead?'dd':''}"><td>${esc(u.name)}${u.boss?' 👑':''}</td><td>${bar(u.rec.dmg,'#d0452a')}</td><td>${bar(u.rec.tak,'#5a6a8a')}</td><td>${bar(u.rec.heal,'#3a9a4a')}</td><td>${u.rec.kills}</td><td>${u.rec.atk?pct(u.rec.miss,u.rec.atk)+'%':'—'}</td><td>${u.rec.crit}</td></tr>`;
 const tb=(side,t)=>`<h3>${t}</h3><div class="scroll"><table class="rep"><tr><th>Nhân vật</th><th>Gây ra</th><th>Nhận vào</th><th>Hồi máu</th><th>Hạ</th><th>Bị né</th><th>Bạo</th></tr>${r.units.filter(u=>u.side===side).map(row).join('')}</table></div>`;
 const lg=b.log.map(l=>`<div class="lg ${l.side}"><span>${l.t.toFixed(1)}s</span> ${esc(l.txt)}</div>`).join('');
 return`<div class="card hint"><b>${r.win?'Nhận xét':'Vì sao thua?'}</b><ul>${r.hints.map(h=>`<li>${h}</li>`).join('')}</ul>
  <p class="mut" style="margin:4px 0 0">Trận kéo dài ${Math.round(r.time)} giây · Đội bạn: ${r.rate.aMiss}% đòn bị né, ${r.rate.aCrit}% bạo kích, ${r.rate.aBlk}% bị đỡ, ${r.rate.aIb}% bị hóa giải · Địch: ${r.rate.eMiss}% bị né, ${r.rate.eCrit}% bạo kích, ${r.rate.eBlk}% bị đỡ, ${r.rate.eIb}% bị hóa giải</p></div>
 <details><summary>Thống kê từng người</summary>${tb('a','Đội bạn')}${tb('e','Kẻ địch')}</details>
 <details><summary>Nhật ký trận đấu (${b.log.length} dòng)</summary><div class="log">${lg}</div></details>`}
function skillBar(){document.getElementById('skills').innerHTML=B.units.filter(u=>u.side==='a').map((u,i)=>`<button class="sk" data-sk="${i}"><span>${u.name}</span><span>${u.sk.length?u.sk.map(s=>s.n).join(' / '):'Chưa có chiêu thức'}</span><span class="en"><i></i></span></button>`).join('')}
function renderBar(){document.getElementById('bAuto').textContent='Chiêu thức tự động: '+(S.auto?'Bật':'Tắt');document.getElementById('bSpd').textContent='Tốc độ ×'+S.spd;const bp=document.getElementById('bPill'),n=S.pill.hotam||0;bp.textContent=`Ngọc Lộ Hoàn (${n})`;bp.disabled=!n||(B&&(B.pills||0)>=2)}
const fmtS=n=>n>=1e6?(n/1e6).toFixed(n>=1e7?0:1).replace('.',',')+'Tr':n>=1e4?Math.floor(n/1e3)+'K':fmt(n);
let logN=-1;
/* Nhật ký trận chạy trực tiếp dưới thanh chiêu thức (lấp chỗ trống trên điện thoại dọc) */
function liveLog(){const el=document.getElementById('blive');if(!el||!B||B.log.length===logN)return;logN=B.log.length;
 el.innerHTML=B.log.slice(-24).reverse().map(l=>`<div class="lg ${l.side}">${esc(l.txt)}</div>`).join('')}
function updBar(){if(!B)return;liveLog();const al=B.units.filter(u=>u.side==='a');document.querySelectorAll('.sk').forEach((b,i)=>{const u=al[i];b.querySelector('i').style.width=u.mp+'%';b.classList.toggle('ready',!u.dead&&!S.auto&&u.sk.some(s=>u.mp>=s.mp));b.classList.toggle('dead',u.dead)})}
bbar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!B)return;
 if(b.id==='bAuto'){S.auto=!S.auto;B.auto=S.auto;save();renderBar()}
 else if(b.id==='bSpd'){S.spd=S.spd===1?2:S.spd===2?3:1;save();renderBar()}
 else if(b.id==='bPill'){if(useHotam(B)){tone(660,.15,'triangle');save()}renderBar()}
 else if(b.id==='bQuit'){if(!B.over){B.over={win:false,quit:true};battleEnd()}}
 else if(b.dataset.sk){const u=B.units.filter(v=>v.side==='a')[+b.dataset.sk];if(u&&!u.dead&&u.sk.some(s=>u.mp>=s.mp)){u.q=true;u.atb=Math.max(u.atb,100)}}});
/* ---- UI ---- */
const TABS=[['map','Giang hồ'],['team','Bố trận'],['heroes','Hiệp khách'],['arts','Võ công'],['train','Tu luyện'],['gacha','Chiêu mộ'],['act','Hoạt động']];
let expCode='',impText='',impMsg='',impOk=false,restoreArm=-1;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
let tab='map',selSt=Math.min(NST-1,S.cleared+1),selSlot=-1,selHero=Object.keys(S.owned)[0],eqPick=null,pulls=[],resetArm=false,artF='chieu';
function res(){const q=document.querySelector('#res .hq');document.getElementById('res').innerHTML=`<span class="chip">Vàng <b>${fmtS(S.gold)}</b></span><span class="chip">Ngọc <b>${fmtS(S.gems)}</b></span><span class="chip">Chân khí <b>${fmtS(S.qi)}</b></span>`;if(q&&!B)document.getElementById('res').appendChild(q)}
function setTab(t){tab=t;eqPick=null;render()}
function heroBtn(id,attr,extra=''){const h=HD[id],o=S.owned[id];
 return`<button class="hero ${extra}" ${attr}><img class="pt" alt="" src="${portrait(id)}"><span><span class="r${h.r}">${h.n}</span><span>${CLS[h.c].n} ${phc(h.ph)}</span><span>${o?`Cấp ${o.lv} · ${REALMS[o.rl].n}`:'Chưa có'}</span>${o?`<span class="stars">${'★'.repeat(o.st)}</span>`:''}</span></button>`}
const owner=aid=>Object.keys(S.owned).find(id=>Object.values(S.owned[id].eq).includes(aid));
function artLine(a,hid){const s=S.arts[a.id]||{t:0},t=s.t||1;
 if(a.k==='chieu'){const st=hid?full(hid):null,sk=st?skillOf(a.id,t,artMult(a.id,hid),st,st.cls):null;
  return`Tốn <b>${a.mp}</b> nội lực · Mục tiêu: ${TGN[a.tg]} · ${a.ty==='heal'?'Hồi máu':a.ty==='ng'?'Ngoại gia':'Nội gia'}: ${fText(a.f)}${t>1?` (+${12*(t-1)}% theo tầng)`:''}${sk?` = <b>${fmt(sk.pw)}</b> uy lực`:''}${(x=>xText(x)?'<br>Hiệu ứng: '+xText(x):'')(sk?sk.x:t>=5?skillOf(a.id,t,1,{sl:0,ng:0,nc:0,tp:0,db:0},'').x:a.x)}`}
 return fxText(hid?pasFx(a.id,hid):a.fx(t))}
/* Mục con trong từng tab (thanh phân đoạn): mỗi mục vừa một màn hình điện thoại */
const SUB={team:'form',hero:'stat',train:'mer'};
const seg=(key,items,cur,dis)=>`<div class="seg" role="tablist">${items.map(([k,n])=>`<button role="tab" data-sub="${key}:${k}" class="${k===cur?'on':''}" aria-selected="${k===cur}" ${dis&&k!==cur?'disabled':''}>${n}</button>`).join('')}</div>`;
/* Ô hiệp khách thu gọn: chân dung + tên + cấp */
function tile(id,attr,cls=''){const h=HD[id],o=S.owned[id];
 return`<button class="ht ${cls}" ${attr} aria-label="${h.n}"><img class="pt" alt="" src="${portrait(id)}"><span class="r${h.r}">${h.n.split(' ').slice(-2).join(' ')}</span><small>${o?`Cấp ${o.lv} <span class="stars">${'★'.repeat(o.st)}</span>`:'Chưa có'}</small></button>`}
let selHd=false;
function mapView(){const ci=Math.floor(selSt/6),c=CH[ci],maxCh=Math.floor(Math.min(NST-1,S.cleared+1)/6);
 const st=(n,hd)=>{const si=ci*6+n,lock=si>S.cleared+1,m=S.hard[si]||0,lb=n===5?'Trùm':`${ci+1}-${n+1}`;
  return hd?`<button data-hst="${si}" class="${si===selSt&&selHd?'sel':''}">${lb}<small>${'★'.repeat(starN(m))}<span style="opacity:.3">${'★'.repeat(3-starN(m))}</span></small></button>`
  :`<button data-st="${si}" ${lock?'disabled':''} class="${si<=S.cleared?'done':si===S.cleared+1?'cur':''} ${si===selSt&&!selHd?'sel':''}">${lb}</button>`};
 let h=`<h2>Giang hồ</h2><div class="chsel"><button data-ch="-1" ${ci?'':'disabled'} aria-label="Chương trước">◀</button><div><b>Chương ${ci+1} · ${c.n}</b><small>Danh vọng ${S.rep>0?'+':''}${S.rep} · <span style="color:${S.rep>=0?'#2a6aa0':'#a02a5a'}">${repTitle(S.rep)}</span></small></div><button data-ch="1" ${ci<maxCh?'':'disabled'} aria-label="Chương sau">▶</button></div>
 <p class="story">${STORY[ci].intro}</p><div class="stages">${[0,1,2,3,4,5].map(n=>st(n)).join('')}</div>
 ${hardOpen(ci*6)?`<div class="lab2">Ải tinh anh</div><div class="stages hard">${[0,1,2,3,4,5].map(n=>st(n,1)).join('')}</div>`:''}`;
 const hd=selHd&&hardOpen(selSt),fs=hd?hardFoes(selSt):stageFoes(selSt),ff=fs.map(f=>foeFull(f,selSt)),ep=ff.reduce((a,f)=>a+pow(f),0),tp=teamPow(),m=S.hard[selSt]||0;
 return h+`<div class="card stc"><div class="row sb"><b>${hd?'Tinh anh ':''}${stName(selSt)} · ${scName(selSt)}${selSt%6===5?' · Trùm':''}</b><span>Địch <b>${fmt(ep)}</b> · Đội <b style="color:${tp>=ep?'#2a7a2a':'#b02a1a'}">${fmt(tp)}</b></span></div>
 <p class="foes">${fs.map(f=>f.boss?`<b>${f.n}</b>`:f.n).join(' · ')}</p>
 ${hd?`<p class="mut">${[['Thắng',1],['Không ai gục',2],[`Dưới ${HARD_T} giây`,4]].map(([t,b])=>`<span style="color:${m&b?'#2a7a2a':'#7a6a5a'}">${m&b?'★':'☆'} ${t}</span>`).join(' · ')} · mỗi sao mới 15 ngọc</p>`
  :`<p class="mut">Thưởng: ${fmt(stageGold(selSt))} vàng, ${stageQi(selSt)} chân khí, tàn quyển${selSt>S.cleared?` · lần đầu ${selSt%6===5?'100 ngọc':'20 ngọc'}`:''}</p>`}
 <button class="pri big" ${hd?`data-hgo="${selSt}"`:`data-go="${selSt}"`}>Xuất chiến</button></div>`}
function teamView(){const ck=S.trp.cur&&TRAN[S.trp.cur]?tranCheck(S.trp.cur,S.team):null,eye=ck?TRAN[S.trp.cur].eye:-1;
 const slot=i=>{const id=S.team[i];return`<button class="slot ${selSlot===i?'sel':''} ${i===eye?'eye':''}" data-slot="${i}">${id?`<img class="pt" alt="" src="${portrait(id)}"><span>${HD[id].n}</span>`:'<span>Trống</span>'}${i===eye?'<i class="eyeb" title="Trận nhãn">◎</i>':''}</button>`};
 const trLine=S.trp.cur&&TRAN[S.trp.cur]?` · <b>${TRAN[S.trp.cur].n}</b> ${ck.ok?'<span style="color:#2a7a2a">hiệu lực, ◎ trận nhãn</span>':`<span style="color:#b02a1a">chưa đủ điều kiện: ${ck.why}</span>`}`:'';
 const n=S.team.filter(Boolean).length;
 return`<h2>Bố trận</h2>${seg('team',[['form','Đội hình'],['tran','Trận pháp'],['tac','Chiến thuật']],SUB.team)}
 ${SUB.team==='tac'?tacView():SUB.team==='tran'?tranView():`<div class="form"><div class="lab">Hàng sau</div><div class="lab">Hàng trước</div>${[0,1,2].map(i=>slot(i+3)+slot(i)).join('')}</div>
 <p class="mut">Lực chiến <b>${fmt(teamPow())}</b> · ${n}/5 người${trLine} · ${selSlot>=0?'Chạm hiệp khách để đặt vào ô đã chọn; chạm lại ô để gỡ.':'Chạm hiệp khách để thêm/bớt.'}</p>
 <div class="tiles">${Object.keys(S.owned).sort((a,b)=>S.team.includes(b)-S.team.includes(a)||pow(full(b))-pow(full(a))).map(id=>tile(id,`data-pick="${id}"`,S.team.includes(id)?'on':'')).join('')}</div>`}`}
const tfx=o=>Object.entries(o).map(([k,v])=>`${TKEY[k]} +${Math.round(v*10)/10}${k==='mpR'?'':'%'}`).join(', ');
let trSel='';
function tranView(){const cur=S.trp.cur;if(!TRAN[trSel])trSel=TRAN[cur]?cur:'tamtai';const k=trSel,T=TRAN[k],op=tranOpen(k),lv=tranLv(k),m=tranMul(lv||1),ck=tranCheck(k,S.team),c=tranCost(k),on=cur===k;
 const sc=o=>Object.fromEntries(Object.entries(o).map(([a,v])=>[a,v*m]));
 const chip=([q,X])=>{const ok=tranCheck(q,S.team).ok;return`<button class="trb ${q===k?'sel':''} ${q===cur?'on':''}" data-trv="${q}">${tranOpen(q)?'':'🔒 '}${X.n.replace(' Trận','').replace(' Đại','')}${tranOpen(q)?`<small>${TGIAI[X.g].replace(" giai","")} · c${tranLv(q)}${ok?' ✓':''}</small>`:`<small>${TGIAI[X.g].replace(" giai","")}</small>`}</button>`};
 return`<div class="card trc ${on?'on':''}"><div class="row sb"><b>${T.n}</b><span class="mut">${TGIAI[T.g]}${op?' · cấp '+lv+'/'+TMAX:''}</span></div>
 <small>${T.d}</small><small>Cả đội: <b>${tfx(sc(T.b))}</b></small><small>Trận nhãn ◎ ${slotName(T.eye)}: <b>${tfx(sc(T.e))}</b></small>
 ${op?`<small style="color:${ck.ok?'#2a7a2a':'#b02a1a'}">${ck.ok?'✓ Đội hiện tại bày được trận này':'✗ '+ck.why}</small><div class="row"><button class="${on?'gold':'pri'}" data-trs="${on?'':k}">${on?'Đang dùng · bỏ trận':'Bày trận'}</button>${c?`<button data-tru="${k}" ${S.gold<c?'disabled':''}>Lên cấp · ${fmt(c)}💰</button>`:'<span class="mut">Đã tối đa</span>'}</div>`:`<small class="mut">🔒 ${ck.why}</small>`}</div>
<div class="trl">${Object.entries(TRAN).map(chip).join('')}</div>
`}
function tacView(){const mem=S.team.map((id,slot)=>id&&{id,slot,cls:HD[id].c,ph:HD[id].ph,name:HD[id].n}).filter(Boolean);if(!mem.length)return'<p>Chưa có ai trong đội.</p>';
 const fm=formation(mem);
 return mem.map(m=>{const t=tacOf(m.id),n=fm[m.slot].notes;return`<div class="card tacc"><b>${HD[m.id].n} <span class="mut">· ${m.slot<3?'hàng trước':'hàng sau'}</span></b>
  <div class="row tacb">${Object.entries(TAC).map(([k,[nm]])=>`<button class="${k===t?'pri':''}" data-tac="${m.id}:${k}" aria-pressed="${k===t}">${nm}</button>`).join('')}</div>
  <p class="mut">${TAC[t][1]}${n.length?' · '+n.join(' · '):''}</p></div>`}).join('')}

function heroView(){if(!S.owned[selHero])selHero=Object.keys(S.owned)[0];
 const id=selHero,h=HD[id],o=S.owned[id],st=full(id),R=REALMS[o.rl],cap=R.cap,sub=SUB.hero;
 const head=`<div class="hhead"><button data-hnav="-1" aria-label="Hiệp khách trước">◀</button><img class="pt" alt="" src="${portrait(id)}"><div><b class="r${h.r}">${h.n}</b> <span class="stars">${'★'.repeat(o.st)}${'☆'.repeat(5-o.st)}</span>${o.aw?' <b style="color:#b8860b">· Thức tỉnh</b>':''}
  <small>${CLS[h.c].n} · ${phc(h.ph)} · ${R.n} · Cấp ${o.lv}/${cap} · LC ${fmt(pow(st))}</small></div><button data-hnav="1" aria-label="Hiệp khách sau">▶</button></div>`;
 const body={list:heroList,stat:heroStat,art:heroArt,gear:()=>gearSection(id)+bagView(),up:heroUp}[sub](id,o,st,R,cap);
 return`<h2>Hiệp khách</h2>${head}${seg('hero',[['list','Danh sách'],['stat','Chỉ số'],['art','Võ học'],['gear','Trang bị'],['up','Bồi dưỡng']],sub)}${body}`}
function heroList(id){const ids=HEROES.map(x=>x.id).sort((a,b)=>(!!S.owned[b]-!!S.owned[a])||HD[b].r-HD[a].r);
 return`<p class="mut">${Object.keys(S.owned).length}/${HEROES.length} hiệp khách. Chạm để xem.</p><div class="tiles">${ids.map(i=>tile(i,S.owned[i]?`data-hero="${i}"`:'disabled',(S.owned[i]?'':'off')+(i===id?' on':''))).join('')}</div>`}
function heroStat(id,o,st,R){const ap=apt(id),av=avgFoe(selSt),bs=CLS[HD[id].c].basic,bpw=Object.entries(bs.f).reduce((s,[k,v])=>s+v*st[k],0);
 const rel=[['Né ngoại công',R_.dodge(st,av).toFixed(0)+'%'],['Né nội công',R_.dodge(st,av,'nc').toFixed(0)+'%'],['Địch né bạn',R_.dodge(av,st).toFixed(0)+'%'],['Bạo kích',R_.crit(st,av).toFixed(0)+'%'],['Đỡ đòn ngoại gia',R_.block(st,av).toFixed(0)+'%'],['Hóa giải nội công',R_.iblock(st,av).toFixed(0)+'%'],['Kháng hiệu ứng',R_.res(st,av).toFixed(0)+'%'],['Tốc độ so với địch',(Math.sqrt(st.tp/av.tp)).toFixed(2)+'×'],['Đòn thường gây',fmt(R_.dmg(bpw,bs.ty,av))],['Đòn địch gây',fmt(R_.dmg(av.ng,'ng',st))]];
 const pr=k=>{const a=st.parts[k];return`<tr><td>${AN[k]}</td><td>${fmt(a[0])}</td><td>${fmt(a[1])}</td><td>${fmt(a[2])}</td><td>+${a[3].toFixed(1)}%</td><td>+${a[4].toFixed(1)}%</td><td>+${fmt(a[5])}, +${a[6].toFixed(1)}%</td><td><b>${fmt(st[k])}</b></td></tr>`};
 return`<div class="attr">${ATTR.map(([k,n])=>`<div>${n}<b>${fmt(st[k])}</b></div>`).join('')}</div>
 <p class="tal"><b>Thiên phú · ${TAL[id].n}</b>${o.aw?' (×2)':''}: ${fxText(talFx(id,o.aw))}</p>
 <div class="apts">${APTN.map(([k,n])=>`<div class="apt"><b>${n}</b><span class="bar"><i style="width:${Math.min(100,ap[k]*7)}%"></i></span><b>${ap[k]}</b></div>`).join('')}</div>
 <h3>So với địch ở ${stName(selSt)}</h3><div class="stat">${rel.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>
 ${Object.values(st.fx).some(Boolean)?`<p class="mut">Đặc hiệu: ${fxText(st.fx)}</p>`:''}
 <details><summary>Tiểu sử</summary><p class="bio">${BIO[id]||''}</p></details>
 <details><summary>Mỗi thuộc tính làm gì</summary><table>${ATTR.map(([k,n,d])=>`<tr><td><b>${n}</b></td><td class="w">${d}</td></tr>`).join('')}</table></details>
 <details><summary>Nguồn thuộc tính</summary><div class="scroll"><table><tr><th></th><th>Gốc</th><th>Cấp</th><th>×CG</th><th>Võ</th><th>Mạch</th><th>Đồ</th><th>Tổng</th></tr>${ATTR.map(a=>pr(a[0])).join('')}</table></div></details>`}
function heroArt(id,o,st){const h=HD[id],bs=CLS[h.c].basic,bpw=Object.entries(bs.f).reduce((s,[k,v])=>s+v*st[k],0);
 const slots=SLOTS.map(([s,n,k,rl])=>{const lock=o.rl<rl,a=o.eq[s];
  return`<div class="vslot ${lock?'lock':''} ${eqPick===s?'sel':''}"><span class="t">${n}</span><p>${lock?`Mở ở cảnh giới ${REALMS[rl].n}`:a?`<b class="r${AD[a].r}">${AD[a].n}</b> · tầng ${S.arts[a].t}${sect(a,id)?' · <b>Bản môn</b>':''}<br><span class="mut">${artLine(AD[a],id)}</span>`:'Trống'}</p>
  ${lock?'':`<button data-eq="${s}" class="${eqPick===s?'gold':''}">${a?'Đổi':'Gắn'}</button>`}</div>`}).join('');
 let pick='';if(eqPick){const k=SLOTS.find(x=>x[0]===eqPick)[2],list=ARTS.filter(a=>a.k===k&&S.arts[a.id]&&S.arts[a.id].t>0&&(k!=='chieu'||a.cls.includes(h.c))).sort((a,b)=>b.r-a.r||S.arts[b.id].t-S.arts[a.id].t);
  pick=`<div class="card"><div class="row sb"><b>Chọn ${KIND[k].toLowerCase()}</b><span class="row">${o.eq[eqPick]?'<button data-equip="">Tháo</button>':''}<button data-eqclose>Đóng</button></span></div>
  ${list.length?`<div class="alist">${list.map(a=>{const ow=owner(a.id),on=Object.values(o.eq).includes(a.id);return`<button class="at" data-equip="${a.id}" ${on?'disabled':''}><b class="r${a.r}">${a.n}</b><small>Tầng ${S.arts[a.id].t}${sect(a.id,id)?' · Bản môn ×1.3':''}${on?' · đang dùng':ow?' · của '+HD[ow].n:''}</small></button>`}).join('')}</div>`
  :`<p>Chưa lĩnh ngộ môn ${KIND[k].toLowerCase()} nào${k==='chieu'?' hợp với '+CLS[h.c].n.toLowerCase():''}.</p>`}</div>`}
 const sig=(SIG[id]||[]).map((a,i)=>{const A=AD[a],L=sigLv(i),op=o.lv>=L,t=SIG_T(o.lv),sk=op&&A.k==='chieu'?st.sk.find(k=>k.a===a):null;
  return`<div class="sigr ${op?'':'lock'}"><p><b class="r${A.r}">${A.n}</b> <span class="mut">(${A.k==='chieu'?'tuyệt kỹ':'tâm pháp'})</span>${op?` · tầng ${t}`:` · <span style="color:#b02a1a">mở ở cấp ${L}</span>`}<br><span class="mut">${sk?`${sk.mp} nội lực · uy lực ${fmt(sk.pw)} · `:A.k==='noi'&&op?fxText(Object.fromEntries(Object.entries(A.fx(t)).map(([k,v])=>[k,k==='poiImm'?v:Math.round(v*artMult(a,id)*10)/10])))+' · ':''}${A.d}</span></p></div>`}).join('');
 return`${pick}<h3 class="sigh">Tuyệt kỹ bản mệnh</h3><div class="sigs">${sig}</div><p class="mut">Đòn thường: ${bs.ty==='ng'?'ngoại gia':'nội gia'} ${fText(bs.f)} = ${fmt(bpw)} uy lực.${o.rl>=3?` Chiêu thức +${o.rl>=4?20:10}% nhờ cảnh giới.`:''}</p><div class="vs">${slots}</div>`}
function heroUp(id,o,st,R,cap){const need=starCost(o.st),c=lvCost(o.lv),NR=REALMS[o.rl+1],rReq=realmReq(o);let c5=0;for(let l=o.lv;l<Math.min(cap,o.lv+5);l++)c5+=lvCost(l);
 return`<div class="row"><button class="pri" data-lv="1" ${o.lv>=cap||S.gold<c?'disabled':''}>Thăng cấp · ${fmt(c)}</button><button data-lv="5" ${o.lv>=cap||S.gold<c5?'disabled':''}>+5 cấp · ${fmt(c5)}</button><button class="gold" data-star ${o.st>=5||o.sh<need?'disabled':''}>Lên sao · ${o.sh}/${o.st<5?need:'—'} mảnh</button></div>
 ${NR?`<div class="card"><b>Đột phá: ${R.n} → ${NR.n}</b><p class="mut">${['Cấp '+cap,'★'+STAR_NEED[o.rl+1],fmt(NR.qi)+' chân khí',fmt(NR.g)+' vàng'].map((t,i)=>`<span style="color:${rReq[i]?'#2a7a2a':'#b02a1a'}">${rReq[i]?'✓':'✗'} ${t}</span>`).join(' · ')}<br>Thuộc tính ×${NR.m}, giới hạn cấp ${NR.cap}${SLOTS.filter(x=>x[3]===o.rl+1).map(x=>`, mở ô ${x[1].toLowerCase()}`).join('')}.</p>
 <button class="pri" data-realm ${rReq.every(Boolean)?'':'disabled'}>Đột phá</button></div>`:'<p class="mut">Đã đạt cảnh giới tối cao.</p>'}
 ${pillView(id)}${awView(id)}${tcView(id)}`}
 /* Thức tỉnh và truyền công */
/* Lò luyện đan (tab Tu luyện) và dùng đan (trang Hiệp khách) */
function alchemyView(){const left=loLeft(),lo=S.lo;
 return`
 <p>Dược liệu: ${Object.entries(HERB).map(([k,h])=>`<b style="color:${h.c};text-shadow:0 0 1px #000">${h.n}</b> ${S.herb[k]||0}`).join(' · ')}</p>
 ${lo?`<div class="card"><b>Đang luyện: ${PILL[lo.p].n}</b> ${left?`· còn ${Math.ceil(left/6e4)} phút`:'· <b>đã xong</b>'} <button class="pri" data-collect ${left?'disabled':''}>Mở lò</button></div>`:''}
 <div class="pills">${Object.entries(PILL).map(([k,p])=>`<div class="pill"><div><b>${p.n} <span class="mut">· có ${S.pill[k]||0}</span></b><small>${p.d}</small><small class="mut">${Object.entries(p.r).map(([h,v])=>`${HERB[h].n} ×${v}`).join(', ')} · ${p.min} phút · ${p.ok}%</small></div>
  <div class="row"><button data-brew="${k}" ${canBrew(k)?'':'disabled'}>Luyện</button>${k==='phachuong'?`<button class="gold" data-take="phachuong" ${S.pill.phachuong>0&&!S.pillB?'':'disabled'}>${S.pillB?'Đã uống':'Uống'}</button>`:k==='thanhtam'?`<button class="gold" data-take="thanhtam" ${S.pill.thanhtam>0&&(!S.pillG||thnLeft())?'':'disabled'}>${thnLeft()?'Giải tẩu hỏa':S.pillG?'Đã uống':'Uống'}</button>`:''}</div></div>`).join('')}</div>`}
function pillView(id){const o=S.owned[id],pl=o.pl||{};
 return`<div class="card"><b>Đan dược</b> <span class="mut">· nội công +${pillStat(o).ncP}%${pillStat(o).slP?`, sinh lực +${pillStat(o).slP}%`:''} từ đan</span><div class="row" style="margin-top:6px">${Object.keys(PMAX).map(k=>`<button data-take="${k}" ${S.pill[k]>0&&(pl[k]||0)<PMAX[k]?'':'disabled'}>${PILL[k].n} · ${pl[k]||0}/${PMAX[k]} · còn ${S.pill[k]||0}</button>`).join('')}</div></div>`}
function awView(id){const o=S.owned[id];if(o.aw)return'';const rq=awReq(o);
 return`<div class="card"><b>Thức tỉnh</b><p class="mut" style="margin:4px 0">Thiên phú ×2, mọi thuộc tính +10%, đổi màu áo.</p><p class="mut" style="margin:4px 0">${['★★★★★',AW_COST.sh+' mảnh hồn',fmt(AW_COST.g)+' vàng'].map((t,i)=>`<span style="color:${rq[i]?'#2a7a2a':'#b02a1a'}">${rq[i]?'✓':'✗'} ${t}</span>`).join(' · ')}</p><button class="gold" data-aw ${rq.every(Boolean)?'':'disabled'}>Thức tỉnh</button></div>`}
function tcView(id){const o=S.owned[id],cap=REALMS[o.rl].cap,don=Object.keys(S.owned).filter(i=>i!==id&&S.owned[i].lv>1&&!S.team.includes(i));
 return`<details class="card"><summary>Truyền công · ${don.length} người có thể truyền</summary><p class="mut" style="margin:4px 0">Người ngoài đội về cấp 1, 80% vàng đã dùng cho họ thành cấp cho ${HD[id].n} (tối đa ${cap}).</p>
 ${don.length?`<div class="alist">${don.map(i=>`<button class="at" data-tc="${i}" ${o.lv>=cap?'disabled':''}><b>${HD[i].n}</b><small>Cấp ${S.owned[i].lv} → ${fmt(tcValue(i))} vàng</small></button>`).join('')}</div>`:'<p class="mut" style="margin:0">Chưa có hiệp khách ngoài đội nào trên cấp 1.</p>'}</details>`}
function shopGet(){if(!S.shop||Date.now()-S.shop.t>3*36e5||S.shop.items.some(it=>!AD[it.a]))shopRoll();return S.shop}
function shopRoll(){const items=[];for(let i=0;i<4;i++){const a=pickArt(i===3?.5:.06),q=1+Math.floor(Math.random()*3),gem=a.r===2;
 items.push({a:a.id,q,gem,p:gem?q*30:Math.round(q*(80+120*a.r)*(1+Math.max(0,S.cleared)*.08)),b:false})}S.shop={t:Date.now(),items};save()}
let selArt={},artOpen=false,SHEET='',artAll=false;
const artReady=a=>{const s=S.arts[a.id];if(!s||s.t>=10)return false;const c=artCost(a,s.t);return s.pg>=c.pg&&S.gold>=c.g&&canLearn(a).ok};
function artsView(){const tabs=[...Object.entries(KIND),['combo','Hợp kích'],['shop','Tàng Kinh Các']];
 let body;if(artF==='combo')body=comboView();else if(artF==='shop')body=shopView();
 else{const all=ARTS.filter(a=>a.k===artF),has=a=>{const s=S.arts[a.id];return s&&(s.t||s.pg)},list=all.filter(a=>artAll||has(a)).sort((a,b)=>artReady(b)-artReady(a)||!!(S.arts[b.id]||{}).t-!!(S.arts[a.id]||{}).t||b.r-a.r);
  if(artOpen&&AD[selArt[artF]])SHEET=artCard(AD[selArt[artF]]);
  body=`<div class="alist">${list.map(a=>{const s=S.arts[a.id]||{t:0,pg:0},cs=artCost(a,s.t),mx=s.t>=10;
   return`<button class="at ${s.t?'':'none'} ${a.id===selArt[artF]?'on':''} ${artReady(a)?'up':''}" data-asel="${a.id}"><b class="r${a.r}">${a.n}</b><small>${mx?'Viên mãn':s.t?`Tầng ${s.t} · ${s.pg}/${cs.pg} trang`:`Chưa học · ${s.pg}/${cs.pg} trang`}${artReady(a)?' · <b style="color:#2a8a3a">nâng được</b>':''}</small></button>`}).join('')}</div>${all.length>list.length||artAll?`<button class="more" data-aall>${artAll?'Chỉ hiện môn đã có tàn quyển':`Xem cả ${all.length-list.length} môn chưa có tàn quyển`}</button>`:''}`}
 return`<h2>Võ công</h2>${seg('arts',tabs,artF)}${body}`}
function artCard(a){const s=S.arts[a.id]||{t:0,pg:0},cs=artCost(a,s.t),mx=s.t>=10,ow=owner(a.id),cl=canLearn(a);
 return`<div class="art1"><div class="row sb"><b class="r${a.r}">${a.n}</b><span class="mut">${RARV[a.r]} · ${phc(a.ph)}</span><button data-shx aria-label="Đóng">✕</button></div>
 <p class="mut">${a.cls?a.cls.map(c=>CLS[c].n).join(', ')+' · ':''}Truyền thừa: ${a.by}${ow?` · Đang dùng: <b>${HD[ow].n}</b>`:''}</p><p>${a.d}</p>
 <p class="mut">${artLine(a)}${a.k!=='chieu'&&!mx?'<br>Tầng '+(s.t+1)+': '+fxText(a.fx(s.t+1)):''}<br>${[5,10].map((L,i)=>`<span style="${s.t>=L?'color:#2a7a2a;font-weight:600':''}">Tầng ${L}: ${msText(a,i)}</span>`).join(' · ')}</p>
 ${cl.ok?'':`<p style="color:#b02a1a">${cl.why}.</p>`}
 <div class="row sb"><span>${s.t?`Tầng <b>${s.t}</b>/10`:'Chưa lĩnh ngộ'} · tàn quyển ${s.pg}${mx?'':'/'+cs.pg}</span>${mx?'<b>Đã viên mãn</b>':`<button class="${s.t?'gold':'pri'}" data-art="${a.id}" ${s.pg<cs.pg||S.gold<cs.g||!cl.ok?'disabled':''}>${s.t?`Tăng tầng · ${fmt(cs.g)} vàng`:'Lĩnh ngộ'}</button>`}</div></div>`}
function shopView(){const sh=shopGet(),left=Math.max(0,3*36e5-(Date.now()-sh.t)),hh=Math.floor(left/36e5),mm=Math.floor(left%36e5/6e4);
 return`<p class="mut">Hàng mới sau ${hh} giờ ${mm} phút.</p><div class="alist">${sh.items.map((it,i)=>{const a=AD[it.a];return`<div class="card shopi"><b class="r${a.r}">${a.n}</b><small>${KIND[a.k]} · ${phc(a.ph)} · ${it.q} tàn quyển</small>
  <button class="${it.gem?'gold':''}" data-buy="${i}" ${it.b||(it.gem?S.gems:S.gold)<it.p?'disabled':''}>${it.b?'Đã mua':`Mua · ${fmt(it.p)} ${it.gem?'ngọc':'vàng'}`}</button></div>`}).join('')}</div>
 <div class="row" style="margin-top:8px"><button data-reroll ${S.gems<20?'disabled':''}>Làm mới ngay · 20 ngọc</button></div>`}
function comboView(){const act=new Set(teamCombos(S.team).map(o=>o.c.id));S.team.filter(Boolean).forEach(id=>full(id).selfCombo.forEach(c=>act.add(c)));
 const seen=c=>S.combos[c.id]||act.has(c.id);
 return`<p class="mut">Đã biết ${COMBO.filter(seen).length}/${COMBO.length}. Hai người cùng đội mang hai chiêu tương hợp, hoặc nội công hợp chiêu, sẽ có thêm chiêu hợp kích.</p>
 <div class="alist">${COMBO.map(c=>{const k=seen(c);return`<div class="card cmb ${k?'':'none'}"><b class="r${k?2:0}">${k?c.n:'？？？'}${act.has(c.id)?' <span style="color:#2a8a3a">· đang có</span>':''}</b>
 <small>${c.t==='pair'?'Song nhân':'Nội công + chiêu'} · ${k?c.a.map(a=>AD[a].n).join(' + '):AD[c.a[0]].n+' + ？'}</small>${k?`<small>${c.d}${c.t==='pair'?` · ${c.mp} nội lực · ×${c.m}`:''}</small>`:''}</div>`}).join('')}</div>`}
function trainView(){const sub=SUB.train;
 return`<h2>Tu luyện</h2>${seg('train',[['mer','Kinh mạch'],['dz','Đả tọa'],['dan','Luyện đan'],['bq','Bế quan'],['set','Cài đặt']],sub,DZ.on)}${{mer:merView,dz:dzView,dan:alchemyView,bq:bqView,set:setView}[sub]()}`}
function merView(){const k=S.mer,m=Math.floor(k/8),p=k%8,MB=merB();
 const lock=k>=MER12&&S.cleared<11,nxt=k<MERN&&!lock?MER[m]:null,cost=k<MERN?merCost(k):0,brk=p===7,ky=k>=MER12,ch=CHU.find(c=>k<c.at),tl=thnLeft();
 const risk=S.mfail>=1?Math.max(0,(ky?40:25)-(S.pillG||0)):0;
 return`<div class="mw"><canvas id="mer" aria-label="Đồ hình kinh mạch"></canvas><div>
 <b>${ky?'Kỳ kinh bát mạch · '+(k-MER12)+'/64':'Thập nhị kinh mạch · '+k+'/96'}</b>
 ${tl?`<p class="thn"><b>Tẩu hỏa nhập ma!</b> Cả đội −15% thuộc tính, còn ${Math.ceil(tl/6e4)} phút.</p>`:''}
 ${nxt?`<p>Đang đả thông <b style="color:#000;background:${nxt.c};padding:0 4px">${nxt.n}</b> · huyệt ${p+1}/8<br>Huyệt kế: <b>${fxText({[nxt.k]:nxt.v})}</b> cho cả đội</p>
 ${brk?`<p class="mut">Huyệt cuối (xung quan): thành công <b>${merChance()}%</b>${ky?'':', thông kinh +2% mọi thuộc tính'}.${risk?` <span style="color:#b02a1a">Nguy cơ tẩu hỏa ${risk}%.</span>`:''}</p>`:''}
 <button class="pri" data-mer ${S.qi<cost?'disabled':''}>${brk?'Xung quan':'Đả thông'} · ${fmt(cost)} chân khí</button>`
 :lock?'<p><b>Thập nhị kinh mạch đã thông.</b> Qua trùm chương 2 để mở Kỳ kinh bát mạch.</p>':'<p><b>Đại chu thiên viên mãn.</b></p>'}
 ${ch&&ky?`<p class="mut">${ch.n} (huyệt ${ch.at-MER12}): ${fxText(ch.fx)}</p>`:''}
 <p class="mut">Tổng cho cả đội: ${fxText(MB)}</p></div></div>`}
function dzView(){const n=dzAvail(),wait=n<5?Math.max(0,Math.ceil((12e5-(Date.now()-S.dz.t))/6e4)):0;
 return`<div class="mw"><canvas id="dz" aria-label="Vòng vận khí"></canvas><div>
 <p>Tâm cảnh <b>${n}/5</b>${n<5?` · hồi sau ${wait} phút`:''}<br><span class="mut">Mỗi nhịp gốc ${dzBase()} chân khí</span></p>
 <div class="row">${DZ.on?'<button class="pri big" data-dztap>Vận khí!</button>':`<button class="pri big" data-dz ${n<1?'disabled':''}>Đả tọa</button>`}</div>
 <p class="mut">Chạm vòng (hoặc nút) khi chấm đỏ nằm trong cung vàng. Trúng liên tiếp +25% mỗi nhịp; 8 nhịp mỗi lượt.</p></div></div>
 <div class="row dzm">${Object.entries(DZSTY).map(([k,v])=>{const on=dzStyles().includes(k);return`<button data-dzm="${k}" class="${S.dzm===k?'gold':''}" ${on&&!DZ.on?'':'disabled'} title="${v.d}">${v.n}${on?'':' 🔒'}</button>`}).join('')}</div>
 <p class="mut">${DZSTY[S.dzm]?DZSTY[S.dzm].d:''}</p>`}
function bqView(){const ia=idleAmt(),ir=idleRate();
 return`<p>Khi rời game, đội vẫn tích lũy <b>${fmt(ir.g)} vàng</b> và <b>${fmt(ir.q)} chân khí</b> mỗi giờ, tối đa 8 giờ.</p>
 <button class="gold big" data-idle ${ia.g<1?'disabled':''}>Thu hoạch ${fmt(ia.g)} vàng, ${fmt(ia.q)} chân khí</button>
 <h3>Bế quan riêng (tối đa 2)</h3><p class="mut">Mỗi người được thêm công lực bằng 60% số vàng bế quan, tự đổi thành cấp.</p>
 <div class="tiles">${Object.keys(S.owned).map(id=>{const on=(S.bq||[]).includes(id);return tile(id,`data-bq="${id}" ${!on&&(S.bq||[]).length>=2?'disabled':''}`,on?'on':'')}).join('')}</div>`}
function setView(){
 return`<h3>Độ khó</h3>${seg('diff',DIFF.map((d,i)=>[i,d[0]+' ×'+d[1]]),S.diff)}<p class="mut">Đổi lúc nào cũng được; áp dụng cho ải, ải khó, lôi đài và boss thế giới.</p><div class="row"><button data-snd>Âm thanh: ${S.snd?'Bật':'Tắt'}</button><label class="vol">Nhạc <input type="range" min="0" max="100" step="5" value="${Math.round(S.vm*100)}" data-vol="vm"></label><label class="vol">Hiệu ứng <input type="range" min="0" max="100" step="5" value="${Math.round(S.vs*100)}" data-vol="vs"></label></div>
 <h3>Sao lưu tiến trình</h3><p class="mut">Xuất mã lưu để chuyển sang máy khác hoặc cất phòng khi mất dữ liệu.</p>
 <div class="row"><button class="gold" data-exp>Xuất mã lưu</button>${expCode?'<button data-copy>Sao chép mã</button>':''}</div>
 ${expCode?`<textarea id="expc" readonly rows="3" aria-label="Mã lưu">${expCode}</textarea>`:''}
 <textarea id="imp" rows="2" aria-label="Nhập mã lưu" placeholder="Dán mã lưu (GHBT3.…) vào đây để nhập">${esc(impText)}</textarea>
 ${impMsg?`<p style="color:${impOk?'#2a7a2a':'#b02a1a'}">${impMsg}</p>`:''}
 <div class="row"><button class="pri" data-imp>${impOk?'Chạm lần nữa để thay tiến trình':'Kiểm tra và nhập'}</button></div>
 <h3>Bản dự phòng tự động</h3>
 ${backups().map((b,i)=>`<div class="vslot"><span class="t">${new Date(b.t).toLocaleString('vi-VN')}</span><p>${b.cl>=0?'Đã qua '+stName(b.cl):'Chưa qua ải nào'} · cấp cao nhất ${b.lv}</p><button data-restore="${i}">${restoreArm===i?'Chạm lần nữa':'Khôi phục'}</button></div>`).join('')||'<p class="mut">Chưa có bản dự phòng.</p>'}
 <div class="row" style="margin-top:8px"><button data-reset>${resetArm?'Chạm lần nữa để xóa hết':'Chơi lại từ đầu'}</button></div>
 <p class="mut">Game chạy hoàn toàn offline. Nhân vật, chiêu thức, bảo vật lấy theo tiểu thuyết Kim Dung và Cổ Long.</p>`}
function gachaView(){return`<h2>Chiêu mộ</h2><p class="mut">Tỉ lệ: Lam 70% · Tím 25% · Vàng 5%. Trùng người đổi thành 10 mảnh hồn để lên sao.</p>
 ${S.ve>0?`<div class="ve"><b>Chiêu Mộ Lệnh: ${S.ve}</b><div class="row">${[1,10,100].map(n=>`<button class="${n===1?'pri':'gold'}" data-vpull="${n}" ${S.ve<n?'disabled':''}>Dùng ${n}</button>`).join('')}</div></div>`:''}
 <div class="row"><button class="pri" data-pull="1" ${S.gems<100?'disabled':''}>1 lần · 100 ngọc</button><button class="gold" data-pull="10" ${S.gems<900?'disabled':''}>10 lần · 900 ngọc</button></div>
 ${pulls.length>10?pullSum():pulls.length?`<h3>Vừa chiêu mộ</h3><div class="tiles">${pulls.map(p=>tile(p.id,`data-hero="${p.id}"`,p.dup?'':'on')).join('')}</div><p class="mut">Ô vàng: gia nhập mới · còn lại: +10 mảnh hồn</p>`:''}`}
function pullSum(){const c={},nw=new Set();for(const p of pulls){c[p.id]=(c[p.id]||0)+1;if(!p.dup)nw.add(p.id)}
 const ids=Object.keys(c).sort((a,b)=>HD[b].r-HD[a].r||c[b]-c[a]),gold=pulls.filter(p=>HD[p.id].r===2).length;
 return`<h3>Vừa chiêu mộ ${pulls.length} lần</h3><p>Vàng: <b>${gold}</b> lượt · Mới: <b>${nw.size}</b> người</p>
 ${nw.size?`<div class="tiles">${[...nw].map(id=>tile(id,`data-hero="${id}"`,'on')).join('')}</div>`:''}
 <p class="mut">${ids.map(id=>`${HD[id].n} ×${c[id]}`).join(' · ')}</p>`}
function render(){res();campUnits();
 const tb=document.getElementById('tabs');tb.style.display='flex';panel.style.display='block';
 tb.innerHTML=TABS.map(([k,n])=>`<button role="tab" aria-selected="${k===tab}" data-tab="${k}">${n}</button>`).join('');
 if(actTick())save();const na=achCheck();if(na.length){save();setTimeout(()=>toast('Thành tựu: '+na.map(x=>`${x.n} (+${x.gem} ngọc)`).join(', ')),300)}
 SHEET='';panel.innerHTML={map:mapView,team:teamView,heroes:heroView,arts:artsView,train:trainView,gacha:gachaView,act:actView}[tab]();sheetSet();helpBtn();tutDo()}
function pull(n,ve){if(ve){if(S.ve<n)return;S.ve-=n}else{const cost=n===10?900:100;if(S.gems<cost)return;S.gems-=cost}pulls=[];
 for(let i=0;i<n;i++){const r=Math.random(),rr=r<.05?2:r<.3?1:0,pool=HEROES.filter(x=>x.r===rr),hh=pool[Math.floor(Math.random()*pool.length)];
  const dup=!!S.owned[hh.id];if(dup)S.owned[hh.id].sh+=10;else S.owned[hh.id]=newHero();pulls.push({id:hh.id,dup})}
 tone(784,.1);setTimeout(()=>tone(1046,.2,'triangle'),120);save();render()}
let tt;function toast(m){const t=document.getElementById('toast');t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',2400)}
const keepScroll=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||b.closest('#bbar')||b.closest('#pager'))return;const d=b.dataset;
 if(d.tab){artOpen=false;resetArm=false;impOk=false;impMsg='';restoreArm=-1;expCode='';setTab(d.tab);return}
 if(d.go!==undefined){const si=+d.go,ci=Math.floor(si/6);if(si%6===5&&!S.seen[ci]&&S.team.some(Boolean)){dlg={si,i:0};panel.innerHTML=dlgView();scrollTo(0,0);return}startBattle(si);return}
 if(d.dlg!==undefined||d.dlgskip!==undefined){const L=STORY[Math.floor(dlg.si/6)].pre;if(d.dlg!==undefined&&dlg.i<L.length-1){dlg.i++;panel.innerHTML=dlgView();return}S.seen[Math.floor(dlg.si/6)]=1;save();const si=dlg.si;dlg=null;startBattle(si);return}
 if(d.ev!==undefined&&evNow&&!evNow.res){const r=resolveEvent(evNow.ei,+d.ev,evNow.si);if(!r.fail){evNow.res=r;save()}else toast(r.text);document.getElementById('evbox').innerHTML=evView();return}
 if(d.evfight!==undefined&&evNow&&evNow.res&&evNow.res.fight){const {si}=evNow,m=evNow.res.fight;evNow=null;startBattle(si,ambushSpec(si,m));return}
 if(d.hgo!==undefined){const si=+d.hgo;if(hardOpen(si))startBattle(si,hardSpec(si));return}
 if(d.home!==undefined){B=null;if(d.totab)tab=d.totab;render();return}
 if(actGo(d))return;
 keepScroll(()=>{
 if(gearClick(d)){}
 else if(actClick(d)){}
 else if(d.sub){const [k,v]=d.sub.split(':');if(k==='diff'){S.diff=+v;save()}else if(k==='arts')artF=v;else SUB[k]=v;eqPick=null;gearPick=null;artOpen=false}
 else if(d.ch){const ci=Math.max(0,Math.min(Math.floor(Math.min(NST-1,S.cleared+1)/6),Math.floor(selSt/6)+ +d.ch));selSt=Math.min(ci*6+5,S.cleared+1);selHd=false}
 else if(d.hnav){const ids=Object.keys(S.owned),i=ids.indexOf(selHero);selHero=ids[(i+ +d.hnav+ids.length)%ids.length];eqPick=null;gearPick=null}
 else if(d.asel){selArt[artF]=d.asel;artOpen=true}
 else if(d.shx!==undefined){artOpen=false}
 else if(d.aall!==undefined){artAll=!artAll}
 else if(d.st){selSt=+d.st;selHd=false}
 else if(d.hst){selSt=+d.hst;selHd=true}
 else if(d.trv){trSel=d.trv}
 else if(d.trs!==undefined){tranSet(d.trs);save()}
 else if(d.tru){if(tranUp(d.tru)){toast(TRAN[d.tru].n+' lên cấp '+tranLv(d.tru));tone(880,.1,'triangle')}save()}
 else if(d.tac){const [id,t]=d.tac.split(':');if(S.owned[id]&&TAC[t]){S.owned[id].tac=t;save()}}
 else if(d.slot!==undefined){const i=+d.slot;if(selSlot===i&&S.team[i]){S.team[i]=null;selSlot=-1;save()}else selSlot=i}
 else if(d.pick){const id=d.pick,cur=S.team.indexOf(id);let tgt=selSlot;
  if(tgt<0){if(cur>=0){S.team[cur]=null;save();render();return}tgt=[0,1,2,3,4,5].find(i=>!S.team[i]);if(tgt===undefined){toast('Đội đã đủ 5 người.');return}}
  if(!S.team[tgt]&&cur<0&&S.team.filter(Boolean).length>=5){toast('Đội đã đủ 5 người.');return}
  if(cur>=0)S.team[cur]=S.team[tgt];S.team[tgt]=id;selSlot=-1;save()}
 else if(d.hero){selHero=d.hero;tab='heroes';if(SUB.hero==='list')SUB.hero='stat';eqPick=null;gearPick=null}
 else if(d.lv){const o=S.owned[selHero],lv0=o.lv;for(let i=0;i<+d.lv&&o.lv<REALMS[o.rl].cap&&S.gold>=lvCost(o.lv);i++){S.gold-=lvCost(o.lv);o.lv++}tone(700,.08);(SIG[selHero]||[]).forEach((a,i)=>{const L=sigLv(i);if(lv0<L&&o.lv>=L){toast(`${HD[selHero].n} lĩnh ngộ ${AD[a].k==='noi'?'tâm pháp':'tuyệt kỹ'} ${AD[a].n}!`);[523,659,784,1047].forEach((f,j)=>note(f,.2,'triangle',.04,j*.08))}});save()}
 else if(d.brew){if(brew(d.brew)){toast(`Đã nhóm lò luyện ${PILL[d.brew].n}.`);tone(330,.15,'triangle');save();render()}}
 else if(d.collect!==undefined){const r=collect();if(r){toast(r.ok?`Luyện thành ${PILL[r.p].n}!`:`Mẻ ${PILL[r.p].n} bị cháy lò, thất bại.`);tone(r.ok?784:150,.25,r.ok?'triangle':'sawtooth');save();render()}}
 else if(d.take){if(takePill(d.take,selHero)){toast(`Đã dùng ${PILL[d.take].n}.`);tone(600,.12,'triangle');save();render()}}
 else if(d.aw!==undefined){if(awaken(selHero)){tone(392,.1);setTimeout(()=>tone(784,.3,'triangle'),120);toast(`${HD[selHero].n} thức tỉnh! Thiên phú ${TAL[selHero].n} mạnh gấp đôi.`);save();render()}}
 else if(d.tc){if(confirm(`${HD[d.tc].n} sẽ về cấp 1 để truyền công cho ${HD[selHero].n}. Tiếp tục?`)){const r=transfer(d.tc,selHero);if(r){toast(`${HD[selHero].n} +${r.lv} cấp${r.refund?`, hoàn ${fmt(r.refund)} vàng`:''}.`);save();render()}}}
 else if(d.star!==undefined){const o=S.owned[selHero];if(o.sh>=starCost(o.st)&&o.st<5){o.sh-=starCost(o.st);o.st++;tone(523,.1);setTimeout(()=>tone(1046,.25,'triangle'),100);toast(`${HD[selHero].n} đạt ${o.st} sao! Tư chất +1`);save()}}
 else if(d.realm!==undefined){const o=S.owned[selHero],NR=REALMS[o.rl+1];if(NR&&realmReq(o).every(Boolean)){S.qi-=NR.qi;S.gold-=NR.g;o.rl++;tone(392,.15,'triangle');setTimeout(()=>tone(784,.3,'triangle'),150);toast(`${HD[selHero].n} đột phá ${NR.n}!`);save()}}
 else if(d.eq){eqPick=eqPick===d.eq?null:d.eq;PG.i=0}
 else if(d.eqclose!==undefined){eqPick=null}
 else if(d.equip!==undefined){const a=d.equip,o=S.owned[selHero];if(a){const ow=owner(a);if(ow){const e=S.owned[ow].eq;for(const t in e)if(e[t]===a)e[t]=null}}o.eq[eqPick]=a||null;eqPick=null;tone(600,.08);save()}
 else if(d.art){const a=AD[d.art],s=S.arts[a.id],c=artCost(a,s.t),cl=canLearn(a);if(!cl.ok)toast(cl.why);else if(s.pg>=c.pg&&S.gold>=c.g&&s.t<10){s.pg-=c.pg;S.gold-=c.g;s.t++;qInc('art');tone(660,.1,'triangle');setTimeout(()=>tone(990,.15,'triangle'),90);toast(s.t===1?`Lĩnh ngộ ${a.n}!`:`${a.n} đạt tầng ${s.t}`);save()}}
 else if(d.buy!==undefined){const it=S.shop.items[+d.buy];if(!it.b&&(it.gem?S.gems:S.gold)>=it.p){if(it.gem)S.gems-=it.p;else S.gold-=it.p;it.b=true;addPg(it.a,it.q);toast(`Nhận ${it.q} tàn quyển ${AD[it.a].n}`);save()}}
 else if(d.reroll!==undefined){if(S.gems>=20){S.gems-=20;shopRoll()}}
 else if(d.mer!==undefined){const k=S.mer,c=merCost(k);if(k<MERN&&!(k>=MER12&&S.cleared<11)&&S.qi>=c){S.qi-=c;if(k%8===7){const r=breakMer();if(r==='ok'){qInc('mer');toast(`Đả thông ${MER[Math.floor(k/8)].n}!${CHU.some(c=>c.at===S.mer)?' '+CHU.find(c=>c.at===S.mer).n+' viên mãn!':''}`);tone(523,.1);setTimeout(()=>tone(1046,.3,'triangle'),120)}else if(r==='thn'){toast('Tẩu hỏa nhập ma! Cả đội −15% thuộc tính trong 30 phút.');tone(110,.5,'sawtooth')}else{toast('Xung quan thất bại, khí huyết đảo lộn. Lần sau dễ hơn.');tone(150,.3,'sawtooth')}}else{S.mer++;qInc('mer');tone(700+k%8*60,.08,'triangle')}save()}}
 else if(d.dz!==undefined){dzStart();return}
 else if(d.dztap!==undefined){dzTap();return}
 else if(d.pull){pull(+d.pull);return}
 else if(d.vpull){pull(+d.vpull,true);return}
 else if(d.idle!==undefined){const a=claimIdle(),l=Object.entries(a.lv).map(([id,n])=>`${HD[id].n} +${n} cấp`).join(', ');toast(`Thu hoạch ${fmt(a.g)} vàng, ${fmt(a.q)} chân khí${l?' · '+l:''}`);save()}
 else if(d.bq){toggleBq(d.bq);save()}
 else if(d.dzm){if(dzStyles().includes(d.dzm)){S.dzm=d.dzm;save()}}
 else if(d.snd!==undefined){S.snd=!S.snd;volSet();save()}
 else if(d.exp!==undefined){expCode=exportCode(S)}
 else if(d.copy!==undefined){const t=document.getElementById('expc');try{navigator.clipboard.writeText(expCode).then(()=>toast('Đã sao chép mã lưu'),()=>{t.select();toast('Hãy giữ vào ô mã và chọn Sao chép')})}catch(e){t.select();toast('Hãy giữ vào ô mã và chọn Sao chép')}return}
 else if(d.imp!==undefined){const r=importCode(impText);if(!r.ok){impOk=false;impMsg=r.err}
  else if(!impOk){impOk=true;const s2=r.state;impMsg=`Mã hợp lệ: ${Object.keys(s2.owned).length} hiệp khách, đã qua ${s2.cleared>=0?stName(s2.cleared):'chưa qua ải nào'}, ${fmt(s2.gold)} vàng. Tiến trình hiện tại sẽ được giữ trong bản dự phòng.`}
  else{backupNow(S);S=r.state;save();backupNow(S);impOk=false;impMsg='';impText='';selHero=Object.keys(S.owned)[0];selSt=Math.min(NST-1,S.cleared+1);toast('Đã nhập tiến trình')}}
 else if(d.restore!==undefined){const i=+d.restore;if(restoreArm!==i)restoreArm=i;else{const b=backups()[i],r=b&&importCode(b.code);restoreArm=-1;if(r&&r.ok){backupNow(S);S=r.state;save();selHero=Object.keys(S.owned)[0];selSt=Math.min(NST-1,S.cleared+1);toast('Đã khôi phục bản dự phòng')}else toast('Bản dự phòng bị lỗi')}}
 else if(d.reset!==undefined){if(resetArm){S=fresh();save();resetArm=false;selSt=0;pulls=[];selHero='tieuho';toast('Đã bắt đầu lại từ đầu.')}else{resetArm=true}}
 render()})});
setInterval(()=>{const a=document.activeElement;if(!B&&tab==='train'&&!DZ.on&&!(a&&a.tagName==='TEXTAREA'))keepScroll(render)},20000);
document.addEventListener('input',e=>{if(e.target.id==='imp'){impText=e.target.value;if(impOk||impMsg){impOk=false;impMsg=''}}});

