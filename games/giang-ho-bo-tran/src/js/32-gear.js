/* ---- TRANG BỊ (không phụ thuộc DOM) ----
   Món đồ: {u: mã riêng, s: ô, q: phẩm 0–4, il: cấp đồ (theo ải rơi ra), m: [thuộc tính chính, giá trị gốc], sub: [[khóa, giá trị]], set: bộ} */
/* 8 ô trang bị. Mỗi ô có chỉ số chính riêng (m) và một đặc tính cố định (tr) tăng theo phẩm và bậc. Không có cường hóa. */
const GSLOT=[['vk','Vũ khí'],['mu','Mũ'],['ya','Áo'],['tay','Bao tay'],['hai','Giày'],['ngoc','Ngọc bội'],['nhan','Nhẫn'],['vong','Vòng cổ']];
const GTRAIT={vk:['crit',2.5],mu:['res',4],ya:['block',3],tay:['ls',1.5],hai:['dodge',2.5],ngoc:['mpR',.8],nhan:['iblock',3],vong:['regen',.3]};
const GMAIN={vk:'ng|nc',mu:'db',ya:'sl',tay:'ng',hai:'tp',ngoc:'nc',nhan:'ngP|ncP',vong:'slP'};
/* Bậc trang bị theo chương ải rơi ra (cấp đồ il = chỉ số ải) */
const GTIER=['Nhất','Nhị','Tam','Tứ','Ngũ','Lục','Thất','Bát'];
const gTier=it=>Math.min(7,Math.floor(it.il/6));
const trVal=it=>{const [k,b]=GTRAIT[it.s];return[k,+(b*(1+it.q*.5)*(1+it.il/24)).toFixed(1)]};
const GSN=Object.fromEntries(GSLOT);
const QUAL=[{n:'Phàm',c:'#8a8a8a',m:1},{n:'Lục',c:'#3a9a4a',m:1.2},{n:'Lam',c:'#3a7ad0',m:1.45},{n:'Tím',c:'#8a4ad0',m:1.75},{n:'Cam',c:'#e07a1a',m:2.1}];
/* tên đồ theo ô và phẩm */
const GNAME={vk:[['Thiết kiếm','Đơn đao','Thiết côn'],['Thanh Cương kiếm','Long Tuyền kiếm','Trúc bổng'],['Kim Xà kiếm','Bích Huyết kiếm','Uyên Ương đao','Bạch Hồng kiếm'],['Quân Tử kiếm','Thục Nữ kiếm','Đả Cẩu bổng','Tiểu Lý phi đao','Huyết đao'],['Ỷ Thiên kiếm','Đồ Long đao','Huyền Thiết trọng kiếm','Viên Nguyệt loan đao','Tử Vi nhuyễn kiếm']],
 mu:[['Khăn vải','Nón lá'],['Mũ da','Đạo quan gỗ'],['Kim quan Toàn Chân','Khăn Cái Bang','Mũ lông chồn'],['Tử kim quan','Mũ Lạt ma Mật tông','Mạng che Cổ Mộ'],['Bạch Ngọc quan','Kim Luân bảo quan','Thiên Tằm đầu cân']],
 ya:[['Áo vải thô','Áo gai'],['Áo da trâu','Đạo bào Toàn Chân','Áo lông chồn'],['Cà sa Thiếu Lâm','Áo vảy Hải Sa','Bạch y Cổ Mộ'],['Nhuyễn Vị giáp','Ô Tằm y','Kim Ti giáp'],['Thiên Tằm bảo y','Kim Ti bảo giáp','Long bào Đại Lý']],
 tay:[['Bao tay vải','Bao tay da'],['Bao tay da hươu','Hộ thủ đồng'],['Thiết thủ sáo','Hộ uyển Thiếu Lâm','Bao tay da rắn Bạch Đà'],['Kim Ti thủ sáo','Ô Tằm thủ sáo','Bao tay Huyết Đao'],['Thiên Tằm thủ sáo','Kim Cương hộ thủ','Hàn Thiết thủ sáo']],
 hai:[['Giày cỏ','Hài vải'],['Giày da hươu','Hài Côn Lôn'],['Hài Thê Vân','Hài Thảo Thượng Phi','Hài Kim Nhạn'],['Hài Thủy Thượng Phiêu','Hài Truy Phong','Hài Bích Hải'],['Hài Lăng Ba Vi Bộ','Hài Thần Hành Bách Biến','Hài Đạp Tuyết Vô Ngân']],
 ngoc:[['Ngọc thô','Bùa hộ mệnh'],['Bích ngọc bội','Ngọc Phong tương'],['Hàn ngọc bội','Mật Tông xá lợi','Ngọc Đào Hoa'],['Huyết Bồ Đề','Hắc Mộc Lệnh','Ngọc Như Ý Đại Lý'],['Thông Linh bảo ngọc','Hàn Ngọc Sàng phiến','Ngọc Hoàng bội']],
 nhan:[['Nhẫn đồng','Nhẫn bạc'],['Nhẫn phỉ thúy','Nhẫn huyền thiết'],['Nhẫn Minh giáo','Nhẫn hồng ngọc','Nhẫn Bích Lân'],['Thiết Chỉ Hoàn','Nhẫn Thánh Hỏa','Nhẫn Kim Xà'],['Thất Bảo Chỉ Hoàn','Ban Chỉ Tiêu Dao','Nhẫn Càn Khôn']],
 vong:[['Dây chuyền gỗ','Chuỗi hạt bồ đề'],['Vòng bạc','Chuỗi tràng hạt'],['Vòng ngọc trai','Chuỗi xá lợi Thiếu Lâm','Kim Linh Cổ Mộ'],['Vòng Huyết Ngọc','Chuỗi Mật Tông','Vòng Lưu Ly'],['Kim Linh Tác','Chuỗi Bồ Đề Đạt Ma','Vòng Hỏa Long Châu']]};
/* bộ trang bị: hiệu ứng khi mặc 2 và 4 món cùng bộ */
const GSET={thanhphong:{n:'Lăng Ba',c:'#8ae0d0',2:{tpP:10},4:{dodge:8,first:10}},kimcuong:{n:'Kim Cương Bất Hoại',c:'#e8c050',2:{dbP:12},4:{block:10,res:10}},
 huyetsat:{n:'Huyết Đao',c:'#d0452a',2:{ngP:10},4:{crit:10,ls:5}},thaiat:{n:'Cửu Dương',c:'#8ac0e8',2:{ncP:10},4:{iblock:10,mpR:3}}};
const SUBK=[['slP',3],['ngP',2.5],['ncP',2.5],['tpP',2.5],['dbP',3],['crit',2],['dodge',1.6],['block',2],['iblock',2],['res',3],['ls',1.2],['mpR',.8]];
const MAINK=s=>{const o=GMAIN[s].split('|');return o[Math.floor(Math.random()*o.length)]};
const mainBase=(k,il,q)=>(k.endsWith('P')?(1.5+.2*il):.75*(k==='sl'?6:1)*(4+1.6*il))*QUAL[q].m;
const mainVal=it=>it.m[0].endsWith('P')?+(+it.m[1]).toFixed(1):Math.round(it.m[1]);
let GID=0;const gid=()=>Date.now().toString(36)+(GID++).toString(36);
/* Tạo một món đồ ở cấp il (thường là chỉ số ải). q có thể ép trước. */
function rollItem(il,q,slot){if(q===undefined){const r=Math.random()*100,b=il*1.2;q=r<2+b*.25?4:r<9+b*.6?3:r<28+b?2:r<60?1:0;q=Math.min(4,q)}
 const s=slot||GSLOT[Math.floor(Math.random()*GSLOT.length)][0],k=MAINK(s),sub=[],pool=SUBK.slice();
 for(let i=0;i<q;i++){const j=Math.floor(Math.random()*pool.length),[sk,sv]=pool.splice(j,1)[0];sub.push([sk,+(sv*(1+il/20)*(.7+Math.random()*.6)).toFixed(1)])}
 const set=q>=2&&Math.random()<.35?Object.keys(GSET)[Math.floor(Math.random()*4)]:null;
 return{u:gid(),s,q,il,m:[k,+mainBase(k,il,q).toFixed(1)],sub,set}}
const iname=it=>{const L=GNAME[it.s][it.q];let h=0;for(const ch of String(it.u))h=(h*31+ch.charCodeAt(0))>>>0;return L[h%L.length]};
/* Điểm đánh giá một món để so sánh nhanh (gần với lực chiến) */
const ipow=it=>Math.round(mainVal(it)*(it.m[0]==='sl'?.25:it.m[0].endsWith('P')?6:2.1)+trVal(it)[1]*(it.s==='ngoc'?12:it.s==='vong'?20:4)+it.sub.reduce((a,[k,v])=>a+v*(k.endsWith('P')?6:4),0)+(it.set?10:0));
/* Phân giải đồ thừa đổi lấy vàng */
const dismantleVal=it=>Math.round(15*(it.q+1)*(it.q+1)*(1+it.il/6));
const findItem=u=>S.inv.find(it=>it.u===u);
const wearer=u=>Object.keys(S.owned).find(id=>Object.values(S.owned[id].gear||{}).includes(u));
/* Gộp toàn bộ trang bị của một hiệp khách: chỉ số cộng thẳng, % và hiệu ứng (gồm bộ). */
function gearOf(id){const o=S.owned[id],flat={},P={},fx={},cnt={};
 for(const [s] of GSLOT){const u=o.gear&&o.gear[s],it=u&&findItem(u);if(!it)continue;
  if(it.m[0].endsWith('P'))P[it.m[0]]=(P[it.m[0]]||0)+mainVal(it);else flat[it.m[0]]=(flat[it.m[0]]||0)+mainVal(it);{const [tk,tv]=trVal(it);fx[tk]=(fx[tk]||0)+tv}it.sub.forEach(([k,v])=>{if(k.endsWith('P'))P[k]=(P[k]||0)+v;else fx[k]=(fx[k]||0)+v});if(it.set)cnt[it.set]=(cnt[it.set]||0)+1}
 const sets=[];for(const k in cnt){const st=GSET[k];[2,4].forEach(n=>{if(cnt[k]>=n){sets.push([k,n]);for(const [kk,v] of Object.entries(st[n]))(kk.endsWith('P')?P:fx)[kk]=((kk.endsWith('P')?P:fx)[kk]||0)+v}})}
 return{flat,P,fx,sets,cnt}}
/* Đồ rơi khi thắng ải: ải thường 35%, trùm chắc chắn 1 món (lần đầu thêm 1 món Tím trở lên). */
function gearDrop(si,first){const out=[],boss=si%6===5;if(boss||Math.random()<.35)out.push(rollItem(si));if(boss&&first)out.push(rollItem(si,Math.random()<.25?4:3));
 out.forEach(it=>addItem(it));return out}
const INV_MAX=80;
function addItem(it){S.inv.push(it);if(S.inv.length>INV_MAX){/* túi đầy: tự phân giải món yếu nhất không ai mặc */const free=S.inv.filter(x=>!wearer(x.u)).sort((a,b)=>ipow(a)-ipow(b))[0];if(free)dismantle(free.u)}}
function dismantle(u){const it=findItem(u);if(!it||wearer(u))return 0;const v=dismantleVal(it);S.gold+=v;S.inv=S.inv.filter(x=>x.u!==u);return v}
function equipItem(id,u){const it=findItem(u);if(!it)return;const w=wearer(u);if(w)S.owned[w].gear[it.s]=null;const o=S.owned[id];o.gear=o.gear||{};o.gear[it.s]=u}
/* Mặc đồ tốt nhất cho cả đội (dùng cho nút "Tự mặc đồ" và bot mô phỏng). */
function autoGear(){const team=S.team.filter(Boolean);for(const id of team){const o=S.owned[id];o.gear=o.gear||{};
 for(const [s] of GSLOT){const cand=S.inv.filter(it=>it.s===s&&(!wearer(it.u)||wearer(it.u)===id||!team.includes(wearer(it.u)))).sort((a,b)=>ipow(b)-ipow(a))[0];if(cand)equipItem(id,cand.u)}}}
