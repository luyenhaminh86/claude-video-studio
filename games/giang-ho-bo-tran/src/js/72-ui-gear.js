/* ---- GIAO DIỆN TRANG BỊ ---- */
let gearPick=null,gearOpen=null;
const statN=k=>AN[k]||(FXL[k]?FXL[k][0]:k);
const subText=([k,v])=>`${FXL[k]?FXL[k][0]:AN[k]} +${v}${FXL[k]?FXL[k][1]:''}`;
function itemCard(it,acts){const w=wearer(it.u),st=it.set&&GSET[it.set];
 return`<div class="item" style="border-color:${QUAL[it.q].c}"><b style="color:${QUAL[it.q].c}">${iname(it)}</b> <span class="mut">· ${GSN[it.s]} · phẩm ${QUAL[it.q].n} · ${GTIER[gTier(it)]} giai</span>
 <div>${statN(it.m[0])} <b>+${it.m[0].endsWith('P')?mainVal(it)+'%':fmt(mainVal(it))}</b> · <b>${subText(trVal(it))}</b>${it.sub.length?' · '+it.sub.map(subText).join(' · '):''}</div>
 ${st?`<div class="mut">Bộ <b style="color:${st.c}">${st.n}</b>: 2 món ${fxText(st[2])}; 4 món ${fxText(st[4])}</div>`:''}
 ${w?`<div class="mut">Đang mặc: ${HD[w].n}</div>`:''}<div class="row">${acts||''}</div></div>`}
const mainT=it=>`${statN(it.m[0])} +${it.m[0].endsWith('P')?mainVal(it)+'%':fmt(mainVal(it))}`;
/* Một dòng gọn cho món đồ (dùng trong bảng chọn) */
function itemLine(it,act){const st=it.set&&GSET[it.set];return`<div class="iline" style="border-color:${QUAL[it.q].c}"><div><b style="color:${QUAL[it.q].c}">${iname(it)}</b> <small class="mut">${QUAL[it.q].n} · ${GTIER[gTier(it)]} giai</small><br><small>${mainT(it)} · ${subText(trVal(it))}${it.sub.length?' · '+it.sub.map(subText).join(' · '):''}${st?` · <b style="color:${st.c}">bộ ${st.n}</b>`:''}</small></div>${act||''}</div>`}
function gearSection(id){const o=S.owned[id],G=gearOf(id);
 const tiles=GSLOT.map(([s,n])=>{const it=o.gear&&o.gear[s]&&findItem(o.gear[s]);
  return`<button class="gs ${gearPick===s?'sel':''}" data-gpick="${s}" ${it?`style="border-color:${QUAL[it.q].c}"`:''}><small>${n}</small>${it?`<b style="color:${QUAL[it.q].c}">${iname(it)}</b><small>${mainT(it)}</small>`:'<b class="mut">Trống</b><small>&nbsp;</small>'}</button>`}).join('');
 if(gearPick){const cur=o.gear&&o.gear[gearPick]&&findItem(o.gear[gearPick]),list=S.inv.filter(it=>it.s===gearPick&&it!==cur).sort((a,b)=>ipow(b)-ipow(a)).slice(0,cur?3:4);
  SHEET=`<div class="row sb"><b>${GSN[gearPick]} · ${HD[id].n}</b><span><button data-gclose aria-label="Đóng">✕</button></span></div>
  <p class="mut">Đặc tính riêng của ${GSN[gearPick].toLowerCase()}: ${FXL[GTRAIT[gearPick][0]][0]}.</p>
  ${cur?itemLine(cur,`<button data-gun="${gearPick}">Tháo</button>`):''}
  ${list.length?list.map(it=>itemLine(it,`<button class="pri" data-gwear="${it.u}">${wearer(it.u)?'Lấy':'Mặc'}${ipow(it)>(cur?ipow(cur):0)?' ▲':''}</button>`)).join(''):`<p class="mut">${cur?'Không có món khác.':'Chưa có món nào. Đánh ải để nhặt; ải trùm chắc chắn rơi đồ.'}</p>`}`}
 return`<div class="gslots">${tiles}</div>${G.sets.length?`<p class="mut" style="margin:2px 0">Hiệu ứng bộ: ${G.sets.map(([k,n])=>`<b style="color:${GSET[k].c}">${GSET[k].n} (${n} món)</b>`).join(', ')}.</p>`:''}`}
function bagView(){const sorted=S.inv.slice().sort((a,b)=>b.q-a.q||ipow(b)-ipow(a));
 return`<div class="row"><button class="gold" data-gauto>Tự mặc đồ tốt nhất</button><button data-gdis="1">Phân giải đồ Phàm, Lục thừa</button></div>
 <p class="mut">Túi ${S.inv.length}/${INV_MAX}. Phẩm ${QUAL.map(q=>`<b style="color:${q.c}">${q.n}</b>`).join('›')}; bậc Nhất→Bát giai theo chương. Không cường hóa — tìm món tốt hơn để thay.</p>
 <details ${gearOpen?'open':''} data-gbag><summary>Xem túi đồ</summary>${sorted.map(it=>itemLine(it,wearer(it.u)?`<small class="mut">${HD[wearer(it.u)].n}</small>`:`<button data-gdel="${it.u}">+${fmt(dismantleVal(it))}💰</button>`)).join('')||'<p class="mut">Túi trống.</p>'}</details>`}
/* xử lý nút trang bị; trả về true nếu đã xử lý */
function gearClick(d){
 if(d.gpick){gearPick=gearPick===d.gpick?null:d.gpick;return true}
 if(d.gclose!==undefined){gearPick=null;return true}
 if(d.gwear){equipItem(selHero,d.gwear);tone(600,.08);save();return true}
 if(d.gun){S.owned[selHero].gear[d.gun]=null;save();return true}
 if(d.gauto!==undefined){autoGear();toast('Đã mặc đồ tốt nhất cho cả đội');save();return true}
 if(d.gdis){let n=0,v=0;S.inv.filter(it=>it.q<=+d.gdis&&!wearer(it.u)).forEach(it=>{v+=dismantle(it.u);n++});toast(n?`Phân giải ${n} món, nhận ${fmt(v)} vàng`:'Không có món nào để phân giải');gearOpen=true;save();return true}
 if(d.gdel){const v=dismantle(d.gdel);if(v)toast(`Nhận ${fmt(v)} vàng`);gearOpen=true;save();return true}
 return false}
