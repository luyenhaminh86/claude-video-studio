/* ---- KỲ NGỘ & DANH VỌNG ----
   Thắng ải thường có 30% gặp kỳ ngộ. Mỗi lựa chọn là một gói hiệu ứng:
   g/q: bội số vàng/chân khí của ải · gems · rep (danh vọng, + chính / − tà) · pg:[số trang, bộ lọc phái] · herb · sh (mảnh hồn cho 1 hiệp khách ngẫu nhiên)
   pill · item (trang bị) · dz (lượt đả tọa) · fight (bội số sức mạnh địch phục kích) · p (xác suất thành công, kèm no = hậu quả khi hỏng). */
const TA_PH=['tapha','nhatnguyet','tinhtuc','bachda','huyetdao'],CHINH_PH=['thieulam','vodang','ngami','toanchan','daily'];
const EVENTS=[
 {n:'Cao nhân dưới gốc tùng',t:'Một ông lão say khướt dưới gốc tùng, chìa hồ lô rỗng ra xin rượu.',c:[
  {l:'Biếu rượu ngon (1× vàng)',e:{g:-1,pg:[3],rep:3},r:'Ông lão uống cạn, cười ha hả rồi rút trong ngực ra mấy trang bí kíp nhàu nát.'},
  {l:'Lặng lẽ đi qua',e:{},r:'Ông lão ngáy khò khò. Có lẽ chỉ là một lão say bình thường.'}]},
 {n:'Bí kíp trong hang',t:'Trong hang đá có một bộ hài cốt ngồi xếp bằng, trước mặt là cuốn sách phủ bụi.',c:[
  {l:'Lấy cuốn sách',e:{pg:[2],rep:-2},r:'Sách viết toàn chiêu thức kỳ lạ. Bạn cất kỹ vào hành lý.'},
  {l:'Chôn cất tiền bối, để sách lại',e:{q:2,rep:6},r:'Chôn xong, bạn ngồi tĩnh tọa trước mộ và thấy khí huyết thông suốt lạ thường.'}]},
 {n:'Cường hào ức hiếp',t:'Gia nô của một tên cường hào đang lôi kéo một cô gái bán hoa giữa chợ.',c:[
  {l:'Ra tay can thiệp',e:{fight:.8,rep:8},r:'Bọn gia nô rút đao xông tới!'},
  {l:'Làm ngơ',e:{rep:-5},r:'Tiếng khóc xa dần sau lưng. Không ai trong đội nói gì suốt quãng đường.'}]},
 {n:'Phục kích',t:'Đường núi hẹp, đá lăn chặn lối. Một toán người bịt mặt nhảy ra.',c:[
  {l:'Rút binh khí nghênh chiến',e:{fight:1},r:'Bọn bịt mặt bao vây!'},
  {l:'Nộp tiền mãi lộ (1× vàng)',e:{g:-1},r:'Bọn chúng đếm tiền rồi biến mất vào rừng.'}]},
 {n:'Thương nhân bị cướp',t:'Một thương nhân ngồi khóc bên xe hàng trống trơn; bọn cướp vừa chạy chưa xa.',c:[
  {l:'Đuổi theo lấy lại hàng',e:{g:1.5,rep:5},r:'Bạn đoạt lại hàng, thương nhân rối rít cảm tạ và biếu một túi bạc.'},
  {l:'Đuổi theo… rồi chia chác với bọn cướp',e:{g:3,rep:-10},r:'Túi bạc nặng tay, nhưng tiếng xấu đã lan khắp giang hồ.'}]},
 {n:'Lời mời của tà phái',t:'Một người áo đen trao thiệp mời: "Giáo chủ trọng nhân tài. Vào giáo, võ công thượng thừa không thiếu."',c:[
  {l:'Nhận thiệp',e:{pg:[4,'ta'],rep:-15},r:'Người áo đen để lại mấy trang tà công. "Hẹn gặp lại, đồng đạo."'},
  {l:'Xé thiệp',e:{rep:6},r:'Người áo đen cười nhạt rồi biến mất.'}]},
 {n:'Hòa thượng hóa duyên',t:'Một vị hòa thượng già ôm bát khất thực đứng bên đường.',c:[
  {l:'Cúng dường (0.5× vàng)',e:{g:-.5,pg:[2,'thieulam'],rep:4},r:'"A di đà Phật." Vị sư tặng lại mấy trang kinh văn của Thiếu Lâm.'},
  {l:'Chắp tay chào rồi đi',e:{},r:'Vị sư mỉm cười đáp lễ.'}]},
 {n:'Hồ nước lạ',t:'Giữa thung lũng có một hồ nước bốc hơi ấm, nước trong vắt màu ngọc bích.',c:[
  {l:'Uống thử',e:{p:.6,q:4,no:{q:-1}},r:'Dòng nước nóng chạy khắp kinh mạch!',rn:'Bụng đau quặn, mất một ít chân khí để bức nước độc ra.'},
  {l:'Lấy nước tắm rửa',e:{herb:{tl:1}},r:'Bên bờ hồ mọc một đóa tuyết liên.'}]},
 {n:'Linh chi trên vách đá',t:'Trên vách đá dựng đứng có một cây linh chi đỏ thắm.',c:[
  {l:'Leo lên hái',e:{p:.7,herb:{lc:3},no:{}},r:'Hái được cả khóm linh chi!',rn:'Trượt chân suýt ngã, linh chi rơi xuống vực.'},
  {l:'Thôi, an toàn là trên hết',e:{},r:'Bạn ngắm cây linh chi thêm một lúc rồi đi tiếp.'}]},
 {n:'Mộ cổ',t:'Mưa lũ làm sạt lở, lộ ra cửa một ngôi mộ cổ.',c:[
  {l:'Vào mộ tìm đồ',e:{item:1,rep:-8},r:'Trong quan tài có một món binh khí vẫn còn sáng loáng.'},
  {l:'Lấp lại, thắp nén hương',e:{q:1.5,rep:5},r:'Gió thổi qua, như có tiếng cảm tạ.'}]},
 {n:'Đổ vương',t:'Trong quán trọ, một gã mập mời: "Đánh một ván xúc xắc, thắng nhân đôi!"',c:[
  {l:'Cược 1× vàng',e:{g:-1,p:.5,ok:{g:2}},r:'Ba con sáu! Gã mập trố mắt.',rn:'Thua sạch. Gã mập cười híp mắt.'},
  {l:'Không cờ bạc',e:{},r:'Gã mập lẩm bẩm "đồ nhát gan".'}]},
 {n:'Kiếm khách thách đấu',t:'Một kiếm khách trẻ chặn đường: "Nghe danh đã lâu, xin chỉ giáo."',c:[
  {l:'Nhận lời',e:{fight:1.1,rep:2},r:'Kiếm khách gọi thêm mấy sư huynh đệ ra làm chứng… và cùng xuất thủ!'},
  {l:'Khiêm tốn từ chối',e:{rep:1},r:'"Quân tử không tranh." Kiếm khách chắp tay rời đi.'}]},
 {n:'Người trúng độc',t:'Một người nằm bên đường, môi tím tái, hơi thở yếu ớt.',c:[
  {l:'Dùng 2 linh chi cứu người',e:{herb:{lc:-2},rep:10,gems:15},r:'Người được cứu là con trai một phú hộ; hôm sau có người mang ngọc đến tạ ơn.'},
  {l:'Đi tiếp',e:{rep:-3},r:'Bạn tự nhủ giang hồ hiểm ác, không nên dây vào.'}]},
 {n:'Đệ tử phản sư',t:'Một thiếu niên bị thương xin bạn che giấu: "Sư phụ muốn giết con vì con lỡ học trộm võ công."',c:[
  {l:'Che giấu cậu ta',e:{sh:5,rep:-5},r:'Thiếu niên cảm kích, dạy lại cho đội mấy chiêu tâm đắc.'},
  {l:'Giao cho sư môn',e:{g:1,rep:6},r:'Sư môn cảm tạ, tặng một ít lộ phí.'}]},
 {n:'Hiệp khách bị truy nã',t:'Quan binh đang lùng bắt một hiệp khách đã giết tham quan.',c:[
  {l:'Giúp hiệp khách trốn',e:{rep:7,dz:1},r:'Đêm đó cả đội cùng hiệp khách uống rượu đàm đạo võ học tới sáng.'},
  {l:'Báo quan lấy thưởng',e:{g:2,rep:-8},r:'Quan phủ trả thưởng hậu hĩnh. Dân chúng nhìn bạn bằng ánh mắt khinh bỉ.'}]},
 {n:'Lão thầy thuốc',t:'Một lão thầy thuốc đang luyện đan bên suối, mời bạn ngồi xem.',c:[
  {l:'Phụ giúp quạt lò',e:{pill:'hotam',rep:2},r:'Lão tặng một viên Cửu Hoa Ngọc Lộ Hoàn vừa luyện xong.'},
  {l:'Xin dược liệu',e:{herb:{ns:2}},r:'Lão hào phóng chia cho hai củ nhân sâm.'}]},
 {n:'Luận võ đại hội',t:'Ở thị trấn đang có hội luận võ nhỏ, người xem đông nghịt.',c:[
  {l:'Lên đài luận bàn',e:{q:2,rep:2},r:'Qua mấy trận giao lưu, đội ngộ ra nhiều điều.'},
  {l:'Đứng xem, học hỏi',e:{q:1},r:'Bàng quan giả thanh.'}]},
 {n:'Thư sinh bán sách',t:'Một thư sinh nghèo bày bán sách cũ, trong đó có vài cuốn bìa ghi chữ "võ".',c:[
  {l:'Mua hết (1× vàng)',e:{g:-1,pg:[4]},r:'Lẫn trong sách thi phú là mấy trang bí kíp thật.'},
  {l:'Cho thư sinh ít tiền',e:{g:-.3,rep:4},r:'Thư sinh rưng rưng cảm tạ.'}]},
 {n:'Đứa trẻ mồ côi',t:'Một đứa trẻ rách rưới cứ lẽo đẽo theo đội từ sáng.',c:[
  {l:'Cho bạc và gửi vào chùa',e:{g:-.5,rep:6},r:'Sư trụ trì nhận nuôi đứa trẻ.'},
  {l:'Dạy nó vài chiêu tự vệ',e:{sh:3,rep:2},r:'Dạy người cũng là tự học — cả đội ôn lại căn bản.'}]},
 {n:'Muối lậu',t:'Bến sông có thuyền buôn muối lậu đang dỡ hàng lúc nửa đêm.',c:[
  {l:'Tố giác',e:{g:1,rep:5},r:'Quan phủ thưởng cho người báo tin.'},
  {l:'Mua muối lậu bán lại',e:{g:2.5,rep:-6},r:'Lãi to, nhưng giờ bạn đã dính vào đường dây buôn lậu.'}]},
 {n:'Miếu hoang ngày mưa',t:'Mưa như trút, cả đội trú trong một ngôi miếu hoang.',c:[
  {l:'Ngồi thiền chờ tạnh',e:{dz:1},r:'Tâm cảnh thanh tịnh, như vừa đả tọa thêm một lượt.'},
  {l:'Thám hiểm hậu điện',e:{p:.5,item:1,no:{fight:.9}},r:'Sau tượng thần có một rương cũ!',rn:'Hậu điện là sào huyệt của bọn trộm!'}]},
 {n:'Ma đầu trọng thương',t:'Một tà phái ma đầu nổi tiếng nằm thoi thóp sau trận đấu với chính phái.',c:[
  {l:'Kết liễu hắn',e:{rep:10,gems:10},r:'Giang hồ trừ được một mối họa.'},
  {l:'Cứu chữa hắn',e:{rep:-10,pg:[3,'ta']},r:'Ma đầu tỉnh lại, truyền cho bạn vài chiêu tà công để trả ơn.'}]}];
const repTitle=r=>r>=60?'Đại hiệp':r>=30?'Hiệp sĩ':r>-30?'Lãng khách':r>-60?'Tà nhân':'Ma đầu';
/* Danh vọng giới hạn võ công: chính phái (≥30) không học tà công; tà nhân (≤−30) không được Phật/Đạo môn truyền thụ */
function canLearn(a){const r=S.rep||0;if(r>=30&&TA_PH.includes(a.ph))return{ok:false,why:'Danh vọng chính phái quá cao, không thể học tà công'};
 if(r<=-30&&CHINH_PH.includes(a.ph))return{ok:false,why:`${PHAI[a.ph][0]} không truyền võ cho kẻ tà đạo`};return{ok:true}}
function rollEvent(si){if(si%6===5||Math.random()>=.3)return-1;return Math.floor(Math.random()*EVENTS.length)}
function evPg(n,f){const pool=ARTS.filter(a=>f==='ta'?TA_PH.includes(a.ph):f?a.ph===f:true).filter(a=>canLearn(a).ok||f==='ta');const out={};
 for(let i=0;i<n;i++){const a=pool[Math.floor(Math.random()*pool.length)];if(!a)break;addPg(a.id,1);out[a.id]=(out[a.id]||0)+1}return out}
/* Áp dụng một lựa chọn. Trả về {text, gain:[mô tả], fight:bội số|0} */
function resolveEvent(ei,k,si){const ev=EVENTS[ei],ch=ev.c[k],G=stageGold(si),Q=stageQi(si),gain=[];let e=ch.e,text=ch.r,fight=0;
 if(e.g&&e.g<0&&S.gold<-e.g*G)return{text:'Không đủ vàng.',gain:[],fight:0,fail:true};
 if(e.herb)for(const h in e.herb)if(e.herb[h]<0&&(S.herb[h]||0)<-e.herb[h])return{text:'Không đủ dược liệu.',gain:[],fight:0,fail:true};
 const apply=e=>{if(e.g){const v=Math.round(e.g*G);S.gold+=v;gain.push(`${v>0?'+':''}${fmt(v)} vàng`)}
  if(e.q){const v=Math.round(e.q*Q);S.qi=Math.max(0,S.qi+v);gain.push(`${v>0?'+':''}${fmt(v)} chân khí`)}
  if(e.gems){S.gems+=e.gems;gain.push(`+${e.gems} ngọc`)}
  if(e.rep){S.rep=Math.max(-100,Math.min(100,(S.rep||0)+e.rep));gain.push(`danh vọng ${e.rep>0?'+':''}${e.rep}`)}
  if(e.pg){const o=evPg(e.pg[0],e.pg[1]);gain.push('tàn quyển: '+Object.entries(o).map(([a,n])=>`${AD[a].n} ×${n}`).join(', '))}
  if(e.herb)for(const h in e.herb){S.herb[h]=(S.herb[h]||0)+e.herb[h];gain.push(`${e.herb[h]>0?'+':''}${e.herb[h]} ${HERB[h].n}`)}
  if(e.sh){const ids=Object.keys(S.owned),id=ids[Math.floor(Math.random()*ids.length)];S.owned[id].sh+=e.sh;gain.push(`${HD[id].n} +${e.sh} mảnh hồn`)}
  if(e.pill){S.pill[e.pill]=(S.pill[e.pill]||0)+1;gain.push(`+1 ${PILL[e.pill].n}`)}
  if(e.item){const it=rollItem(si+2);addItem(it);gain.push(`trang bị ${iname(it)}`)}
  if(e.dz){dzAvail();S.dz.n=Math.min(5,S.dz.n+e.dz);gain.push(`+${e.dz} lượt đả tọa`)}
  if(e.fight)fight=e.fight};
 if(e.g&&e.p&&e.ok){apply({g:e.g});e={...e,g:0}}
 if(e.p!==undefined){if(Math.random()<e.p)apply(e.ok||e);else{apply(e.no||{});text=ch.rn||'Không thành.'}}else apply(e);
 return{text,gain,fight}}
/* Trận phục kích của kỳ ngộ: địch của ải hiện tại nhân hệ số */
function ambushSpec(si,mul){return{kind:'ambush',title:'Kỳ ngộ · Phục kích',ci:Math.floor(si/6),foes:stageFoes(si).map(f=>({...f,p:f.p*mul})).map(f=>({f,st:foeFull(f,si)}))}}
function grantAmbush(si){const g=stageGold(si)*2;S.gold+=g;const pg=evPg(2);return{g,pg}}
