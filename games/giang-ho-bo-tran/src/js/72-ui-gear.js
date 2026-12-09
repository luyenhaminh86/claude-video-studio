/* ---- GIAO DIỆN TRANG BỊ ---- */
let gearPick=null,gearOpen=null;
const statN=k=>AN[k]||(FXL[k]?FXL[k][0]:k);
const subText=([k,v])=>`${FXL[k]?FXL[k][0]:AN[k]} +${v}${FXL[k]?FXL[k][1]:''}`;
function itemCard(it,acts){const w=wearer(it.u),st=it.set&&GSET[it.set];
 return`<div class="item" style="border-color:${QUAL[it.q].c}"><b style="color:${QUAL[it.q].c}">${iname(it)}</b> <span class="mut">· ${GSN[it.s]} · ${QUAL[it.q].n} · cấp đồ ${it.il+1}</span>
 <div>${statN(it.m[0])} <b>+${fmt(mainVal(it))}</b>${it.sub.length?' · '+it.sub.map(subText).join(' · '):''}</div>
 ${st?`<div class="mut">Bộ <b style="color:${st.c}">${st.n}</b>: 2 món ${fxText(st[2])}; 4 món ${fxText(st[4])}</div>`:''}
 ${w?`<div class="mut">Đang mặc: ${HD[w].n}</div>`:''}<div class="row">${acts||''}</div></div>`}
function gearSection(id){const o=S.owned[id],G=gearOf(id);
 const slots=GSLOT.map(([s,n])=>{const it=o.gear&&o.gear[s]&&findItem(o.gear[s]);const c=it&&enhCost(it);
  return`<div class="vslot"><span class="t">${n}</span>${it?itemCard(it,`<button data-gpick="${s}">Đổi</button><button class="gold" data-enh="${it.u}" ${it.en>=15||S.gold<c.g||S.mat<c.m?'disabled':''}>${it.en>=15?'Tối đa':`Cường hóa · ${fmt(c.g)} vàng${c.m?`, ${c.m} tinh thạch`:''}`}</button><button data-gun="${s}">Tháo</button>`):`<p>Trống</p><button data-gpick="${s}">Mặc đồ</button>`}</div>`}).join('');
 let pick='';if(gearPick){const list=S.inv.filter(it=>it.s===gearPick).sort((a,b)=>ipow(b)-ipow(a));
  pick=`<div class="card"><h3 style="margin-top:0">Chọn ${GSN[gearPick].toLowerCase()} cho ${HD[id].n}</h3>${list.length?list.slice(0,30).map(it=>itemCard(it,`<button class="pri" data-gwear="${it.u}" ${o.gear&&o.gear[gearPick]===it.u?'disabled':''}>Mặc · điểm ${ipow(it)}</button>`)).join(''):'<p>Chưa có món nào. Đánh ải để nhặt trang bị; ải trùm chắc chắn rơi đồ.</p>'}<button data-gclose>Đóng</button></div>`}
 return`<h3 id="gearh">Trang bị</h3><p class="mut" style="margin:0">Vũ khí cộng ngoại công hoặc nội công, y phục cộng sinh lực, hài cộng thân pháp, ngọc bội cộng độ bền. Phẩm càng cao càng nhiều thuộc tính phụ. Mỗi cấp cường hóa +8% chỉ số chính.${G.sets.length?` Hiệu ứng bộ: ${G.sets.map(([k,n])=>`<b style="color:${GSET[k].c}">${GSET[k].n} (${n} món)</b>`).join(', ')}.`:''}</p>
 <div class="vs">${slots}</div>${pick}`}
function bagView(){const sorted=S.inv.slice().sort((a,b)=>b.q-a.q||ipow(b)-ipow(a));
 return`<h3>Túi đồ · ${S.inv.length}/${INV_MAX} · Tinh thạch <b>${fmt(S.mat)}</b></h3>
 <p class="mut">Phân giải đồ thừa lấy tinh thạch, dùng để cường hóa từ +5 và tẩy luyện (đổi lại thuộc tính phụ). Túi đầy thì món yếu nhất tự được phân giải.</p>
 <div class="row"><button class="gold" data-gauto>Tự mặc đồ tốt nhất cho cả đội</button><button data-gdis="1">Phân giải đồ Phàm, Lục không ai mặc</button></div>
 <details ${gearOpen?'open':''} data-gbag><summary>Xem túi đồ</summary>${sorted.map(it=>{const rc=rerollCost(it);return itemCard(it,`${wearer(it.u)?'':`<button data-gdel="${it.u}">Phân giải · +${dismantleVal(it)} tinh thạch</button>`}${it.q?`<button data-grr="${it.u}" ${S.mat<rc.m||S.gold<rc.g?'disabled':''}>Tẩy luyện · ${rc.m} tinh thạch, ${fmt(rc.g)} vàng</button>`:''}`)}).join('')||'<p class="mut">Túi trống.</p>'}</details>`}
/* xử lý nút trang bị; trả về true nếu đã xử lý */
function gearClick(d){
 if(d.gpick){gearPick=gearPick===d.gpick?null:d.gpick;return true}
 if(d.gclose!==undefined){gearPick=null;return true}
 if(d.gwear){equipItem(selHero,d.gwear);gearPick=null;tone(600,.08);save();return true}
 if(d.gun){S.owned[selHero].gear[d.gun]=null;save();return true}
 if(d.enh){if(enhance(d.enh)){const it=findItem(d.enh);tone(700+it.en*30,.08,'triangle');toast(`${iname(it)}`)}save();return true}
 if(d.gauto!==undefined){autoGear();toast('Đã mặc đồ tốt nhất cho cả đội');save();return true}
 if(d.gdis){let n=0,v=0;S.inv.filter(it=>it.q<=+d.gdis&&!wearer(it.u)).forEach(it=>{v+=dismantle(it.u);n++});toast(n?`Phân giải ${n} món, nhận ${v} tinh thạch`:'Không có món nào để phân giải');gearOpen=true;save();return true}
 if(d.gdel){const v=dismantle(d.gdel);if(v)toast(`Nhận ${v} tinh thạch`);gearOpen=true;save();return true}
 if(d.grr){if(reroll(d.grr))toast('Tẩy luyện xong');gearOpen=true;save();return true}
 return false}
