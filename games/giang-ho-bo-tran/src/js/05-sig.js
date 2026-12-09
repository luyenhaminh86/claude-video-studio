/* ---- TUYỆT KỸ BẢN MỆNH ----
   Mỗi hiệp khách có 3 tuyệt kỹ cố định theo nguyên tác: 2 chiêu sát thương + 1 tâm pháp.
   Mở khi thăng cấp (SIG_LV), không cần gắn ô, không học được bằng tàn quyển. Tầng theo cấp nhân vật (SIG_T). */
const SIG_LV=[5,15,30];/* chiêu 1, tâm pháp, chiêu 2 */
const SIG_T=lv=>Math.max(1,Math.min(10,1+Math.floor(lv/10)));
const SIGD={
 thanhphong:[['Phá Kiếm Thức','one',45,{ng:1.4,tp:.9},'ng',{sure:1,breakS:1,crit:15},'slash9','#c8a0ff','#ffffff','Một thức trong Độc Cô Cửu Kiếm: nhìn thấu sơ hở, đòn không thể né, phá cả khiên hộ thể.'],
  ['Phá Khí Thức','row',60,{ng:1.1,tp:.6,nc:.4},'ng',{stun:25},'arc','#e0d0ff','#8a6aff','Thức cuối Độc Cô Cửu Kiếm, chuyên phá nội công: quét cả hàng, khiến địch khựng lại.'],
  ['Hấp Tinh Đại Pháp',t=>({ngP:1.5*t,ls:.8*t}),'Học từ Nhậm Ngã Hành trong ngục dưới Tây Hồ: mỗi đòn hút sinh lực đối thủ.']],
 thienhung:[['Kháng Long Hữu Hối','one',45,{ng:1.6,nc:.6},'ng',{kb:30},'dragon','#ffb04a','#fff3a0','Chiêu đầu Hàng Long Thập Bát Chưởng, lực chưởng như rồng lao xuống.'],
  ['Phi Long Tại Thiên','row',65,{ng:1.4,nc:.7},'ng',{stun:20,kb:20},'dragon','#ffd84a','#ff7a2a','Rồng bay trên trời, chưởng phong quét cả hàng địch.'],
  ['Hào Khí Khiết Đan',t=>({slP:1.5*t,ngP:1.5*t,regen:.2*t}),'Tửu lượng và hào khí của Bắc Kiều Phong: càng đánh càng hăng.']],
 vanyen:[['Chỉ Điểm Sơ Hở','one',35,{nc:1.2,tp:.4},'nc',{stun:30,breakS:1},'finger','#9ad8ff','#ffffff','Thuộc làu võ học thiên hạ, chỉ một câu đã chỉ ra yếu huyệt đối thủ.'],
  ['Lang Hoàn Ngọc Động','all',55,{nc:.6},'nc',{teamShield:15},'seal','#c8f0d8','#ffd84a','Kho bí kíp của Mạn Đà Sơn Trang: phá giải chiêu thức mọi kẻ địch, che chắn cả đội.'],
  ['Bác Thông Võ Học',t=>({ncP:1.5*t,skillP:t}),'Hiểu thấu mọi môn phái: chiêu thức của cả người dùng đều mạnh hơn.']],
 phiyen:[['Ngọc Tiêu Kiếm Pháp','one',35,{tp:.9,ng:.7},'ng',{hits:2},'stab','#7ae0a0','#ffffff','Dùng ống tiêu ngọc làm kiếm, chiêu thức thanh nhã của Đào Hoa Đảo.'],
  ['Bích Hải Triều Sinh','row',45,{nc:.9},'nc',{stun:15},'petals','#7ae0c0','#ffffff','Tiếng tiêu như sóng biển, làm loạn nội lực cả hàng địch.'],
  ['Kỳ Môn Ngũ Hành',t=>({tpP:1.5*t,dodge:.4*t}),'Học thuật kỳ môn của sư phụ Hoàng Dược Sư: thân pháp khó lường.']],
 doankhac:[['Nhu Vân Kiếm Pháp','one',30,{ng:1,nc:.6},'ng',{},'taiji','#8ac0e8','#ffffff','Kiếm pháp nhập môn Võ Đang, mềm như mây trôi.'],
  ['Thần Môn Thập Tam Kiếm','one',45,{ng:1.2,tp:.5},'ng',{hits:2,crit:10},'arc','#8ac0e8','#e8e8f0','Mười ba kiếm nhắm huyệt Thần Môn trên cổ tay đối thủ.'],
  ['Võ Đang Cửu Dương Công',t=>({ncP:1.5*t,regen:.15*t}),'Phần Cửu Dương Trương Tam Phong truyền lại cho Võ Đang.']],
 bachtruc:[['Thiên Sơn Kiếm Trận','rand',35,{ng:.6,tp:.4},'ng',{hits:3},'slash9','#6ab890','#ffffff','Kiếm trận của bốn chị em Mai Lan Trúc Cúc, kiếm quang đan chéo.'],
  ['Thiên Sơn Chiết Mai','one',40,{ng:.8,nc:.8},'ng',{drain:20},'claw','#8ae0d0','#ffffff','Thủ pháp Linh Thứu Cung, bẻ gãy thế công và rút nội lực.'],
  ['Linh Thứu Tâm Pháp',t=>({ncP:1.5*t,healP:t}),'Tâm pháp Linh Thứu Cung: y thuật Tiêu Dao càng thêm tinh diệu.']],
 thietthu:[['Đại Lực Kim Cương Chưởng','one',35,{ng:1.5},'ng',{kb:20},'fist','#ffd84a','#ffffff','Một trong bảy mươi hai tuyệt kỹ Thiếu Lâm, chưởng lực cương mãnh.'],
  ['Nhất Chỉ Thiền','one',45,{nc:1.6},'nc',{stun:30},'finger','#ffe080','#ffffff','Dồn công lực mấy chục năm vào một ngón tay.'],
  ['Kim Cương Bất Hoại',t=>({dbP:1.5*t,res:.8*t}),'Thân thể cao tăng như kim cương, đao kiếm khó tổn hại.']],
 tieuho:[['Liên Hoa Chưởng','one',20,{ng:1.4},'ng',{},'fist','#d8924a','#fff3a0','Chưởng pháp nhập môn Cái Bang, nở như hoa sen.'],
  ['Bao Bố Phủ Đầu','one',30,{ng:1.2,tp:.4},'ng',{stun:25},'staff','#a08050','#e8d8a0','Ném bao bố trùm đầu đối thủ rồi nện gậy — mẹo vặt lão ăn mày.'],
  ['Cái Bang Tâm Pháp',t=>({slP:1.2*t,ngP:t}),'Ăn gió nằm sương luyện thành gân cốt.']],
 luckiem:[['Đồng Quy Kiếm Pháp','one',25,{ng:1.5},'ng',{self:4,crit:10},'stab','#9ad0b0','#ffffff','Kiếm pháp liều chết của Toàn Chân, đồng quy ư tận.'],
  ['Thiên Cương Bắc Đẩu Kiếm','row',30,{ng:.9,tp:.3},'ng',{},'arc','#9ad0b0','#ffd84a','Kiếm thế theo bảy sao Bắc Đẩu, quét cả hàng.'],
  ['Toàn Chân Huyền Môn',t=>({ncP:1.2*t,mpR:.3*t}),'Nội công Huyền Môn chính tông, nội lực hồi nhanh.']],
 tieulinh:[['Ngọc Phong Tề Phát','rand',25,{ng:.4,tp:.4},'ng',{hits:3,poi:20},'needles','#ffe066','#9be05a','Thả cả đàn ong ngọc Cổ Mộ đốt loạn trận địch.'],
  ['Xích Luyện Thần Chưởng','one',30,{ng:1,nc:.5},'ng',{poi:50},'claw','#ff5a4a','#ffb0c0','Độc chưởng sư phụ Lý Mạc Sầu truyền lại, để lại dấu tay đỏ.'],
  ['Cổ Mộ Tâm Pháp',t=>({tpP:1.5*t,dodge:.3*t}),'Ngủ trên giường hàn ngọc mà luyện, thân pháp nhẹ như khói.']],
 atu:[['Tịch Tà Kiếm · Lưu Tinh','one',30,{tp:1.2,ng:.4},'ng',{hits:2,first:20},'stab','#ff6aa0','#ffffff','Kiếm Tịch Tà nhanh như sao băng, ra đòn trước cả đối thủ.'],
  ['Phiên Thiên Chưởng','one',25,{ng:1.3},'ng',{},'fist','#c8a0ff','#ffffff','Gia truyền Phúc Uy tiêu cục.'],
  ['Tịch Tà Tâm Quyết',t=>({tpP:1.5*t,crit:.4*t}),'Muốn luyện thần công, phải tự… Đổi lấy tốc độ quỷ mị.']],
 dinhthao:[['Càn Khôn Na Di (sơ)','one',30,{nc:1.2},'nc',{shield:30},'taiji','#ff9a6a','#ffd84a','Phần nhập môn Càn Khôn Đại Na Di, mượn lực đánh lực.'],
  ['Thánh Hỏa Lệnh Võ Công','row',35,{nc:.9},'nc',{dot:1},'beams6','#ff7a1a','#ffd84a','Võ công quái dị khắc trên Thánh Hỏa Lệnh của Minh giáo Ba Tư.'],
  ['Thánh Hỏa Hộ Thân',t=>({healP:1.5*t,regen:.15*t}),'Lòng hiền dịu của Tiểu Chiêu: chữa thương càng mạnh.']],
 thanhnha:[['Cửu Âm Bạch Cốt Trảo','one',45,{ng:1.8},'ng',{poi:40,ls:15},'claw','#c8c8e0','#7a5a8a','Trảo pháp học vội từ Cửu Âm Chân Kinh giấu trong Ỷ Thiên Kiếm.'],
  ['Ỷ Thiên Kiếm Pháp','one',60,{ng:1.6,tp:.8},'ng',{crit:25,breakS:1},'slash9','#e8f0ff','#ffd84a','Kiếm Ỷ Thiên chém sắt như chém bùn, phá mọi khiên hộ thân.'],
  ['Cửu Âm Chân Kinh (tốc thành)',t=>({tpP:1.5*t,ngP:1.5*t}),'Luyện tắt mà thành, nhanh và hiểm.']],
 lanhphong:[['Huyết Đao Kinh','row',45,{ng:1.2,tp:.3},'ng',{ls:25},'arc','#e03a2a','#ff9a8a','Đao pháp quái dị học trong tuyết sơn, đao uống máu nuôi người.'],
  ['Liên Thành Kiếm Pháp','one',60,{ng:1.7,tp:.6},'ng',{hits:2,crit:15},'twin','#e0e0f0','#e03a2a','Kiếm pháp ẩn chứa bí mật Liên Thành Quyết.'],
  ['Thần Chiếu Kinh',t=>({slP:2*t,regen:.25*t}),'Đinh Điển truyền lại trong ngục: sinh cơ không dứt.']],
 tangcat:[['Hỏa Diệm Đao','row',45,{nc:1.4},'nc',{dot:2},'beams6','#ff7a1a','#ffe060','Chưởng đao vô hình như lửa thiêu, uy chấn Thổ Phồn.'],
  ['Ban Nhược Chưởng','one',65,{ng:1.2,nc:1.4},'nc',{kb:30,stun:20},'seal','#ffd84a','#ff7a1a','Mượn Tiểu Vô Tướng Công thi triển tuyệt kỹ Thiếu Lâm.'],
  ['Tiểu Vô Tướng Công',t=>({ncP:1.5*t,ngP:t,res:.5*t}),'Vô hình vô tướng, mô phỏng được mọi võ công.']],
 khinhla:[['Sinh Tử Phù · Đồng Mỗ','one',45,{nc:1.3},'nc',{poi:120,dot:2},'ice','#a8e0ff','#ffffff','Phiến băng mỏng gieo vào huyệt, sống không bằng chết.'],
  ['Thiên Sơn Lục Dương Chưởng','all',60,{nc:.7,tp:.3},'nc',{sure:1},'seven','#8ae0d0','#ffffff','Dương cương trong âm nhu, không ai né được.'],
  ['Bát Hoang Lục Hợp Duy Ngã Độc Tôn Công',t=>({ncP:2*t,slP:t}),'Thần công phản lão hoàn đồng của Thiên Sơn Đồng Mỗ.']],
 vanphi:[['Chính Lưỡng Nghi Kiếm','rand',35,{ng:.7,tp:.5},'ng',{hits:3},'slash9','#a8d8c8','#ffffff','Kiếm pháp trấn phái Côn Lôn, biến hóa theo âm dương.'],
  ['Côn Lôn Phi Long','one',45,{ng:1.3,tp:.5},'ng',{first:20},'stab','#a8d8c8','#ffd84a','Một kiếm vượt núi Côn Lôn.'],
  ['Côn Lôn Tâm Pháp',t=>({dbP:1.2*t,ncP:1.2*t}),'Tâm pháp cầm kỳ thi họa, tĩnh mà vững.']],
 tumac:[['Liệt Hỏa Độc Diễm','row',40,{nc:.9},'nc',{poi:60},'beams6','#90c050','#e0ff80','Lửa độc Tinh Túc phun ra cả hàng.'],
  ['Hủ Thi Độc','one',35,{ng:1.2},'ng',{poi:80},'claw','#90c050','#4a6a2a','Thi độc ngấm thịt, đau đớn khôn tả.'],
  ['Hóa Công Đại Pháp',t=>({ncP:t,mpHit:.6*t,poiImm:t>=5?1:0}),'Hóa tan nội lực địch; tầng 5 bách độc bất xâm.']],
 thietnguu:[['Linh Xà Quyền','one',35,{ng:1.2,tp:.5},'ng',{sure:1,poi:30},'claw','#e0e0b0','#90c050','Cánh tay uốn như rắn, vòng qua thế đỡ.'],
  ['Thiết Phiến Điểm Huyệt','one',40,{ng:.8,tp:.8},'ng',{stun:40},'plum','#e8d8b0','#c02a2a','Quạt giấy công tử Bạch Đà Sơn điểm thẳng yếu huyệt.'],
  ['Bạch Đà Sơn Tâm Pháp',t=>({ngP:1.2*t,dbP:t,poiImm:t>=5?1:0}),'Nuôi rắn độc từ bé, bách độc khó xâm.']],
 ngocsuong:[['Bạch Lụa Kim Linh','rand',35,{tp:.7,nc:.3},'ng',{hits:3,stun:10},'needles','#ffffff','#ffd84a','Dải lụa trắng buộc chuông vàng, chuông kêu là huyệt đạo trúng.'],
  ['Ngọc Nữ Tố Tâm Kiếm','one',45,{tp:1,ng:.5},'ng',{hits:2},'twin','#e4e4f0','#9ad8ff','Song kiếm hợp bích, một chiêu hai nhát.'],
  ['Ngọc Nữ Tâm Kinh',t=>({tpP:1.5*t,healP:t,res:.4*t}),'Thập nhị thiểu, thập nhị đa: tâm như băng tuyết.']],
 minhnguyet:[['Đả Cẩu Bổng · Bán Tự Quyết','one',35,{ng:.9,tp:.6},'ng',{stun:35},'staff','#5ad04a','#ffffff','Chữ "Bán" trong tám chữ Đả Cẩu Bổng Pháp: vướng chân, quật ngã.'],
  ['Lạc Anh Thần Kiếm Chưởng','row',45,{ng:.7,tp:.5},'ng',{},'petals','#f49ac0','#ffffff','Chưởng pháp Đào Hoa Đảo, đẹp như hoa đào rơi.'],
  ['Nhuyễn Vị Giáp',t=>({refl:t,dbP:t}),'Bảo giáp gai nhím của Đào Hoa Đảo: ai đánh vào tự chuốc đau.']],
 phukiet:[['Thiên Sơn Chiết Mai Thủ','one',40,{ng:.9,nc:.9},'ng',{drain:25},'claw','#8ae0d0','#ffffff','Thủ pháp Đồng Mỗ truyền, bao hàm võ học thiên hạ.'],
  ['Thiên Sơn Lục Dương Chưởng','one',50,{nc:1.6},'nc',{sure:1,dot:2},'seven','#ffd84a','#8ae0d0','Dương cương trong âm nhu, trúng là nội thương.'],
  ['Bắc Minh Chân Khí',t=>({ncP:2*t,mpHit:.5*t}),'Bảy mươi năm công lực Vô Nhai Tử dồn vào người.']],
 tieungu:[['Tinh Quái Ám Khí','rand',25,{tp:.5,ng:.3},'ng',{hits:3},'pebbles','#dfe6ee','#ffd84a','Học lỏm từ mười đại ác nhân, ném gì cũng trúng.'],
  ['Giả Chết Phản Đòn','one',30,{ng:1,tp:.6},'ng',{first:30,crit:20},'ghost','#c8b898','#ffffff','Nằm giả chết rồi bật dậy đánh lén — trò quen của Tiểu Ngư Nhi.'],
  ['Ác Nhân Cốc Tâm Pháp',t=>({dodge:.5*t,tpP:t,poiImm:t>=5?1:0}),'Lớn lên giữa ác nhân, chuyện gì cũng từng nếm.']],
 daihai:[['Đả Cẩu Trận','row',30,{ng:.9},'ng',{stun:15},'staff','#d8924a','#ffffff','Bày trận gậy của Cái Bang, quật cả hàng địch.'],
  ['Hàng Long Tam Thức','one',35,{ng:1.4,nc:.3},'ng',{kb:20},'dragon','#d8924a','#fff3a0','Ba thức Hàng Long được bang chủ ban thưởng.'],
  ['Cái Bang Tửu Khí',t=>({slP:1.2*t,regen:.1*t}),'Một bầu rượu, một bụng hào khí.']]};
/* Tạo các môn võ riêng, đưa vào AD (không vào ARTS để không rơi ra từ tàn quyển/cửa hàng) */
const SIG={};
for(const [hid,L] of Object.entries(SIGD)){const h=HD[hid],ids=[];
 L.forEach((d,i)=>{const id='s_'+hid+i;let a;
  if(i<2){const [n,tg,mp,f,ty,x,vk,c1,c2,de]=d;a=C(id,n,h.ph,h.r,[h.c],mp,tg,f,ty,x,h.n,de);VFXM[id]=[vk,c1,c2]}
  else{const [n,fx,de]=d;a=P(id,n,'noi',h.ph,h.r,fx,h.n,de)}
  a.sig=hid;AD[id]=a;ids.push(id)});
 SIG[hid]=ids}
/* Thứ tự mở: chiêu 1 (cấp 5), tâm pháp (cấp 15), chiêu 2 (cấp 30) */
const SIG_ORD=[0,2,1];
const sigLv=i=>SIG_LV[SIG_ORD.indexOf(i)];
const sigOpen=(hid,lv)=>(SIG[hid]||[]).filter((_,i)=>lv>=sigLv(i));
