/* ---- TRẬN PHÁP ----
   Mỗi trận pháp có bậc (Sơ/Trung/Cao/Tuyệt giai), điều kiện bày trận, cộng chỉ số cho mọi người trong trận
   và cộng thêm cho người đứng ở "trận nhãn" (ô eye). Mở theo tiến độ ải (un = phải qua ải số un), nâng cấp bằng vàng.
   Khóa: slP/ngP/ncP/tpP/dbP = % chỉ số; crit, dodge, block, iblock, res = % tỉ lệ; mpR = hồi nội lực; ls = hút máu. */
const TGIAI=['Sơ giai','Trung giai','Cao giai','Tuyệt giai'];
const TRAN={
 tamtai:{n:'Tam Tài Trận',g:0,un:-1,eye:1,need:{min:3},b:{slP:6,dbP:5},e:{dbP:12},d:'Thiên – Địa – Nhân, ba người đứng thành thế chân vạc.'},
 luongnghi:{n:'Lưỡng Nghi Trận',g:0,un:5,eye:4,need:{min:4,even:1},b:{ngP:5,ncP:5},e:{ncP:12},d:'Âm dương cân bằng: hàng trước và hàng sau phải đông bằng nhau.'},
 tutuong:{n:'Tứ Tượng Trận',g:1,un:11,eye:0,need:{min:4},b:{tpP:7,dodge:4},e:{crit:10},d:'Thanh Long, Bạch Hổ, Chu Tước, Huyền Vũ trấn bốn phương.'},
 dacau:{n:'Đả Cẩu Trận',g:1,un:11,eye:0,need:{min:3,ph:'caibang',phn:2},b:{ngP:10,crit:4},e:{ngP:12},d:'Trận pháp trấn bang của Cái Bang: ít nhất 2 đệ tử Cái Bang, trận nhãn phải là người Cái Bang.'},
 nguhanh:{n:'Ngũ Hành Trận',g:1,un:17,eye:1,need:{min:5},b:{ngP:6,ncP:6,res:6},e:{slP:15},d:'Kim Mộc Thủy Hỏa Thổ tương sinh, cần đủ 5 người.'},
 lahan:{n:'La Hán Trận',g:2,un:23,eye:1,need:{min:4,ph:'thieulam',phn:1},b:{slP:10,dbP:14,block:6},e:{dbP:15},d:'Đại trận hộ tự của Thiếu Lâm: trận nhãn phải là cao tăng Thiếu Lâm.'},
 chanvo:{n:'Chân Võ Thất Tiệt Trận',g:2,un:23,eye:4,need:{min:4,ph:'vodang',phn:1},b:{ncP:10,iblock:8,tpP:5},e:{ncP:15,mpR:3},d:'Trương Tam Phong sáng chế cho Võ Đang thất hiệp: trận nhãn phải là đệ tử Võ Đang.'},
 batquai:{n:'Kỳ Môn Bát Quái Trận',g:2,un:29,eye:4,need:{min:5},b:{tpP:10,dodge:6,crit:5},e:{ncP:15},d:'Kỳ môn độn giáp của Hoàng Dược Sư, địch vào trận như lạc vào mê cung.'},
 bacdau:{n:'Thiên Cương Bắc Đẩu Trận',g:3,un:35,eye:1,need:{min:5},b:{slP:10,ngP:10,ncP:10,block:5},e:{res:15,slP:10},d:'Tuyệt học của Toàn Chân: bảy người như bảy sao Bắc Đẩu, một người bị đánh cả trận cùng ứng cứu.'},
 chuthien:{n:'Chu Thiên Tinh Đấu Đại Trận',g:3,un:41,eye:1,need:{min:5},b:{slP:12,ngP:12,ncP:12,tpP:8,dbP:8},e:{crit:10,ls:5},d:'Đại trận tối thượng, vận chuyển chu thiên tinh đấu, chỉ người đã đi hết giang hồ mới bày được.'}};
const TKEY={slP:'Sinh lực',ngP:'Ngoại công',ncP:'Nội công',tpP:'Thân pháp',dbP:'Độ bền',crit:'Bạo kích',dodge:'Né',block:'Đỡ đòn',iblock:'Hóa giải',res:'Kháng hiệu ứng',mpR:'Hồi nội lực',ls:'Hút máu'};
const TMAX=5;
const tranMul=lv=>1+.25*(Math.max(1,lv)-1);
const tranOpen=k=>S.cleared>=TRAN[k].un;
const tranLv=k=>tranOpen(k)?Math.max(1,(S.trp&&S.trp.lv[k])||1):0;
const tranCost=k=>{const lv=tranLv(k);return lv>=TMAX?0:Math.round(3000*(TRAN[k].g+1)*Math.pow(2.4,lv-1))};
/* Kiểm tra điều kiện bày trận cho đội (mảng 6 ô). Trả về {ok, why} */
function tranCheck(k,team){const T=TRAN[k],N=T.need,ids=team.map((id,i)=>id&&[id,i]).filter(Boolean);
 if(!tranOpen(k))return{ok:false,why:`Mở sau khi qua ${stName(T.un)}`};
 if(ids.length<N.min)return{ok:false,why:`Cần ít nhất ${N.min} người`};
 if(N.even){const f=ids.filter(([,i])=>i<3).length;if(f*2!==ids.length)return{ok:false,why:'Hàng trước và hàng sau phải đông bằng nhau'}}
 if(N.ph){const n=ids.filter(([id])=>HD[id].ph===N.ph).length,eid=team[T.eye];
  if(n<N.phn)return{ok:false,why:`Cần ${N.phn} người ${PHAI[N.ph][0]}`};if(!eid||HD[eid].ph!==N.ph)return{ok:false,why:`Trận nhãn (${slotName(T.eye)}) phải là người ${PHAI[N.ph][0]}`}}
 return{ok:true,why:''}}
const slotName=i=>(i<3?'hàng trước ':'hàng sau ')+['trên','giữa','dưới'][i%3];
/* Chỉ số cộng thêm cho người ở ô slot khi đội team bày trận đang chọn (k mặc định = S.trp.cur) */
function tranB(slot,team,k){k=k||(S.trp&&S.trp.cur);if(!k||!TRAN[k]||!tranCheck(k,team).ok)return null;const T=TRAN[k],m=tranMul(tranLv(k)),o={};
 for(const [a,v] of Object.entries(T.b))o[a]=v*m;if(slot===T.eye)for(const [a,v] of Object.entries(T.e))o[a]=(o[a]||0)+v*m;
 for(const a in o)o[a]=Math.round(o[a]*10)/10;return o}
function tranSet(k){if(k&&(!TRAN[k]||!tranOpen(k)))return false;S.trp.cur=k||'';return true}
function tranUp(k){const c=tranCost(k);if(!tranOpen(k)||!c||S.gold<c)return false;S.gold-=c;S.trp.lv[k]=tranLv(k)+1;return true}
/* Trận pháp tốt nhất đội đang bày được (dùng cho bot cân bằng và gợi ý) */
function tranBest(team){let best='',bp=0;for(const k in TRAN){if(!tranCheck(k,team).ok)continue;const p=team.reduce((a,id,i)=>a+(id?pow(full(id,tranB(i,team,k))):0),0);if(p>bp){bp=p;best=k}}return best}
