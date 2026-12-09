/* ---- DATA ---- */
const PHAI={gh:['Giang hồ','#c8b898'],caibang:['Cái Bang','#d8924a'],thieulam:['Thiếu Lâm','#e8c050'],vodang:['Võ Đang','#8ac0e8'],hoason:['Hoa Sơn','#b09ae8'],toanchan:['Toàn Chân','#9ad0b0'],como:['Cổ Mộ','#e4e4f0'],daohoa:['Đào Hoa Đảo','#f49ac0'],tieudao:['Tiêu Dao','#8ae0d0'],daily:['Đại Lý','#f0b080'],minhgiao:['Minh giáo','#f07a6a'],khongdong:['Không Động','#b8b880'],tapha:['Tà phái','#a888c0'],nhatnguyet:['Nhật Nguyệt giáo','#d07ab0'],ngami:['Nga Mi','#f0d0e8'],conlon:['Côn Lôn','#a8d8c8'],tinhtuc:['Tinh Túc','#90c050'],bachda:['Bạch Đà Sơn','#e0e0b0'],huyetdao:['Huyết Đao môn','#c04040'],mattong:['Mật tông','#e0a040']};
const ATTR=[['sl','Sinh lực','Lượng máu. Hết máu thì gục.'],['ng','Ngoại công','Sát thương chiêu ngoại gia (quyền, chưởng, kiếm, trảo, ám khí). Ngoại công cao còn xuyên qua độ bền và làm đối thủ khó đỡ đòn.'],['nc','Nội công','Sát thương chiêu nội gia, tốc độ hồi nội lực mỗi lượt, lượng hồi máu khi chữa thương; giúp chống nội thương, hóa giải đòn nội công của đối thủ (giảm nửa sát thương) và áp đảo khả năng kháng hiệu ứng của đối thủ.'],['tp','Thân pháp','So với thân pháp đối thủ: ra đòn nhanh hơn, né đòn ngoại công nhiều hơn (đòn nội công chỉ né được một nửa), đánh trúng chắc hơn và dễ bạo kích hơn.'],['db','Độ bền','Giảm sát thương ngoại gia, tăng tỉ lệ đỡ đòn, kháng điểm huyệt, đóng băng, trúng độc; gánh một phần nội thương.']];
const AN=Object.fromEntries(ATTR.map(a=>[a[0],a[1]]));
const APTN=[['cc','Căn cốt','Tăng trưởng sinh lực và độ bền'],['ld','Lực đạo','Tăng trưởng ngoại công'],['lm','Linh mẫn','Tăng trưởng thân pháp'],['nt','Ngộ tính','Tăng trưởng nội công; võ công phát huy mạnh hơn 2% mỗi điểm']];
const CLS={
 kiem:{n:'Kiếm khách',b:{sl:100,ng:22,nc:12,tp:18,db:10},basic:{f:{ng:1},ty:'ng',pj:0},col:'#cfe9ff'},
 quyen:{n:'Quyền sư',b:{sl:150,ng:18,nc:14,tp:10,db:18},basic:{f:{ng:1},ty:'ng',pj:0},col:'#ffb04a'},
 cham:{n:'Ám khí',b:{sl:85,ng:14,nc:12,tp:24,db:8},basic:{f:{ng:.6,tp:.5},ty:'ng',pj:1},col:'#e6f0ff'},
 y:{n:'Lang y',b:{sl:95,ng:8,nc:22,tp:14,db:10},basic:{f:{nc:.8},ty:'nc',pj:1},col:'#7dff9a'}};
const RAR=[{n:'Lam',m:1},{n:'Tím',m:1.3},{n:'Vàng',m:1.7}];
/* apt: căn cốt, lực đạo, linh mẫn, ngộ tính */
const HEROES=[
 {id:'thanhphong',n:'Lý Thanh Phong',c:'kiem',r:2,ph:'hoason',apt:[5,8,7,8],h:'#2a2340',rb:'#e9eef2',a:'#3f8fd0',w:'#cfe3f0',g:'m'},
 {id:'thienhung',n:'Mạc Thiên Hùng',c:'quyen',r:2,ph:'caibang',apt:[9,10,4,5],h:'#3a2418',rb:'#b8322a',a:'#e8b83a',w:'#e8b83a',g:'m'},
 {id:'vanyen',n:'Tô Vân Yên',c:'y',r:2,ph:'daily',apt:[6,6,6,10],h:'#1e1a2e',rb:'#8fd1b4',a:'#f0f0e0',w:'#a8743a',g:'f'},
 {id:'phiyen',n:'Hà Phi Yến',c:'cham',r:1,ph:'daohoa',apt:[4,5,9,6],h:'#1e1a2e',rb:'#d0457a',a:'#f2c94c',w:'#dfe6ee',g:'f'},
 {id:'doankhac',n:'Đoàn Khắc',c:'kiem',r:1,ph:'vodang',apt:[5,7,6,6],h:'#141018',rb:'#3c3c58',a:'#c04040',w:'#b0c0d0',g:'m'},
 {id:'bachtruc',n:'Lâm Bạch Trúc',c:'y',r:1,ph:'tieudao',apt:[6,5,5,8],h:'#4a3020',rb:'#6aa84f',a:'#e9e2c8',w:'#8a5a2a',g:'f'},
 {id:'thietthu',n:'Trịnh Thiết Thủ',c:'quyen',r:1,ph:'thieulam',apt:[9,8,3,4],h:'#55504a',rb:'#5a6878',a:'#c8c8d0',w:'#c8c8d0',g:'m'},
 {id:'tieuho',n:'Cao Tiểu Hổ',c:'quyen',r:0,ph:'caibang',apt:[6,7,4,3],h:'#2a1a10',rb:'#e08a2e',a:'#3a2a1a',w:'#f0d0a0',g:'m'},
 {id:'luckiem',n:'Ngô Lục Kiếm',c:'kiem',r:0,ph:'toanchan',apt:[4,6,5,5],h:'#20202a',rb:'#4a8a5a',a:'#d8c890',w:'#c0ccd8',g:'m'},
 {id:'tieulinh',n:'Mai Tiểu Linh',c:'cham',r:0,ph:'como',apt:[3,4,8,5],h:'#2a1a20',rb:'#e07aa0',a:'#ffffff',w:'#dfe6ee',g:'f'},
 {id:'atu',n:'Vũ A Tứ',c:'kiem',r:0,ph:'hoason',apt:[5,6,5,4],h:'#302018',rb:'#8a6a4a',a:'#4a3a2a',w:'#a0a8b0',g:'m'},
 {id:'dinhthao',n:'Đinh Thảo',c:'y',r:0,ph:'minhgiao',apt:[5,4,4,7],h:'#3a2a1a',rb:'#b0c890',a:'#6a8a4a',w:'#8a5a2a',g:'f'},
 /* ---- 12 hiệp khách bổ sung ---- */
 {id:'thanhnha',n:'Liễu Thanh Nhã',c:'kiem',r:2,ph:'ngami',apt:[5,8,8,7],h:'#1a1420',rb:'#f0e0ec',a:'#b04070',w:'#e8f0f8',g:'f'},
 {id:'lanhphong',n:'Tần Lãnh Phong',c:'kiem',r:2,ph:'huyetdao',apt:[6,10,7,5],h:'#100c10',rb:'#5a1a1a',a:'#e04a3a',w:'#d0a0a0',g:'m'},
 {id:'tangcat',n:'Tang Cát',c:'quyen',r:2,ph:'mattong',apt:[10,9,3,6],h:'#4a2a10',rb:'#c07020',a:'#f0d040',w:'#f0d040',g:'m'},
 {id:'khinhla',n:'Vân Khinh La',c:'cham',r:2,ph:'tieudao',apt:[5,6,10,7],h:'#202030',rb:'#a0e0e8',a:'#ffffff',w:'#e8f8ff',g:'f'},
 {id:'vanphi',n:'Kha Vân Phi',c:'kiem',r:1,ph:'conlon',apt:[5,7,7,5],h:'#1a1a1a',rb:'#4a8a7a',a:'#e0e0c0',w:'#c8e0e0',g:'m'},
 {id:'tumac',n:'Đường Tử Mặc',c:'cham',r:1,ph:'tinhtuc',apt:[4,5,8,7],h:'#202818',rb:'#4a6a2a',a:'#a0d050',w:'#c0e080',g:'m'},
 {id:'thietnguu',n:'Âu Thiết Ngưu',c:'quyen',r:1,ph:'bachda',apt:[10,8,3,3],h:'#3a3020',rb:'#d8d0a8',a:'#6a5a3a',w:'#e0d8b0',g:'m'},
 {id:'ngocsuong',n:'Bạch Ngọc Sương',c:'y',r:1,ph:'como',apt:[5,4,7,8],h:'#e8e8f0',rb:'#c8d8f0',a:'#7090c0',w:'#f0f0ff',g:'f'},
 {id:'minhnguyet',n:'Tiết Minh Nguyệt',c:'y',r:1,ph:'daohoa',apt:[5,5,6,8],h:'#2a1a2a',rb:'#f8c8d8',a:'#40a0a0',w:'#d0a060',g:'f'},
 {id:'phukiet',n:'Hoàng Phủ Kiệt',c:'quyen',r:1,ph:'thieulam',apt:[8,8,4,4],h:'#d8b090',rb:'#d8a040',a:'#8a3a1a',w:'#e0c080',g:'m'},
 {id:'tieungu',n:'Lục Tiểu Ngư',c:'cham',r:0,ph:'gh',apt:[4,4,8,4],h:'#2a2018',rb:'#5a90c0',a:'#f0e0a0',w:'#dfe6ee',g:'f'},
 {id:'daihai',n:'Phương Đại Hải',c:'quyen',r:0,ph:'caibang',apt:[7,7,3,3],h:'#2a1a10',rb:'#8a7a5a',a:'#c05030',w:'#d0b080',g:'m'}];
/* Tiểu sử ngắn */
const BIO={thanhphong:'Đệ tử chân truyền đời thứ mười bốn của Hoa Sơn, kiếm nhanh và kiêu ngạo, rời núi để tìm người thắng được mình.',
 thienhung:'Trưởng lão chấp pháp Cái Bang, một đời sống bằng hai bàn tay và một vò rượu; ghét nhất kẻ ức hiếp dân nghèo.',
 vanyen:'Thầy thuốc Đại Lý, học được Nhất Dương Chỉ từ một vị hòa thượng vô danh. Đi theo đội vì "giang hồ nhiều người bị thương".',
 phiyen:'Tỳ nữ trốn khỏi Đào Hoa Đảo, ám khí tinh thông nhưng chưa bao giờ đánh trúng người mình không muốn đánh.',
 doankhac:'Đạo sĩ Võ Đang trẻ tuổi, ít nói, giữ lời thề không giết người trước khi tìm ra kẻ đã thiêu đạo quán của sư phụ.',
 bachtruc:'Hái thuốc trên Thiên Sơn từ bé, vô tình nhặt được một trang Tiêu Dao bí kíp kẹp trong quyển sách thuốc.',
 thietthu:'Tục gia đệ tử Thiếu Lâm, mười năm gánh nước luyện Kim Chung Tráo; mạnh mẽ, chậm chạp và rất đáng tin.',
 tieuho:'Ăn mày nhỏ ở chợ Tương Dương, đánh nhau từ năm sáu tuổi. Càng bị dồn vào đường cùng càng hăng.',
 luckiem:'Đệ tử ngoại môn Toàn Chân, kiếm pháp không xuất sắc nhưng chưa từng bỏ một buổi luyện.',
 tieulinh:'Con gái người nuôi ong dưới chân Chung Nam Sơn, thả ong ngọc như thả diều.',
 atu:'Con thứ tư nhà họ Vũ, theo Hoa Sơn để đổi đời; kiếm vụng nhưng tính nhẫn nại hơn người.',
 dinhthao:'Y nữ được Minh giáo cứu từ trận dịch, mang theo ngọn lửa thánh trong lòng và túi thảo dược bên hông.',
 thanhnha:'Đệ tử út của Nga Mi, kiếm pháp lạnh lùng như sư phụ nhưng trong lòng vẫn mềm yếu với người hoạn nạn.',
 lanhphong:'Thiếu niên lớn lên trong Huyết Đao môn, muốn rửa sạch danh tiếng tà phái bằng chính thanh đao uống máu.',
 tangcat:'Lạt ma từ Tây Tạng xuống Trung Nguyên tìm kinh, sức lực như voi, tâm tính hiền như trẻ nhỏ.',
 khinhla:'Truyền nhân bí ẩn của Tiêu Dao phái, đi không để lại dấu chân, cười nhiều hơn nói.',
 vanphi:'Kiếm khách Côn Lôn mê cầm kỳ thi họa, coi mỗi trận đấu như một ván cờ.',
 tumac:'Bị Tinh Túc phái bắt làm thử độc từ nhỏ, sống sót và mang trong người trăm loại độc.',
 thietnguu:'Người chăn lạc đà ở Bạch Đà Sơn, học lỏm Linh Xà Quyền; khỏe như trâu, thật thà như đất.',
 ngocsuong:'Ẩn cư trong mộ cổ, tóc bạc từ thuở đôi mươi; chữa thương bằng hàn khí của Hàn Ngọc Sàng.',
 minhnguyet:'Cháu gái một lão nô Đào Hoa Đảo, thổi tiêu chữa bệnh và cũng thổi tiêu đánh người.',
 phukiet:'Võ tăng hoàn tục, vẫn giữ thói quen tụng kinh trước mỗi trận đánh.',
 tieungu:'Cô bé chèo đò trên sông Hán Thủy, ném đá lia mặt nước trúng cả chim bay.',
 daihai:'Đệ tử Cái Bang mập mạp, uống rượu xong đánh còn hay hơn lúc tỉnh.'};
const HD=Object.fromEntries(HEROES.map(h=>[h.id,h]));
/* ---- THIÊN PHÚ riêng (fx ở mức thường; thức tỉnh nhân đôi) ---- */
const TAL={
 thanhphong:{n:'Kiếm Tâm Thông Minh',fx:{crit:8}},thienhung:{n:'Thiết Bố Sam',fx:{dbP:12,block:4}},vanyen:{n:'Diệu Thủ Hồi Xuân',fx:{healP:15}},
 phiyen:{n:'Yến Tử Xuyên Liêm',fx:{first:6,dodge:3}},doankhac:{n:'Dĩ Nhu Chế Cương',fx:{refl:6}},bachtruc:{n:'Tiêu Dao Du',fx:{mpR:2}},
 thietthu:{n:'Kim Cương Bất Hoại',fx:{res:10,slP:8}},tieuho:{n:'Hổ Khẩu Dư Sinh',fx:{lowAtk:20}},luckiem:{n:'Kiếm Ý Như Nhất',fx:{skillP:10}},
 tieulinh:{n:'Ong Ngọc Bầu Bạn',fx:{bpoi:20}},atu:{n:'Nhẫn Nại Luyện Kiếm',fx:{ngP:8}},dinhthao:{n:'Thánh Hỏa Hộ Thân',fx:{regen:.8}}};
Object.assign(TAL,{thanhnha:{n:'Diệt Tuyệt Kiếm Tâm',fx:{crit:6,ngP:6}},lanhphong:{n:'Uống Máu Đao',fx:{ls:8}},tangcat:{n:'Long Tượng Thần Lực',fx:{ngP:8,dbP:6}},
 khinhla:{n:'Lăng Ba Thân Ảnh',fx:{first:8,mpHit:1}},vanphi:{n:'Lưỡng Nghi Tâm Pháp',fx:{dodge:4,block:4}},tumac:{n:'Vạn Độc Chi Thể',fx:{bpoi:15,poiImm:1}},
 thietnguu:{n:'Ngưu Lực',fx:{slP:12}},ngocsuong:{n:'Băng Tâm',fx:{res:12,healP:8}},minhnguyet:{n:'Bích Hải Dư Âm',fx:{mpR:1.5,skillP:5}},
 phukiet:{n:'La Hán Hộ Pháp',fx:{block:6,refl:4}},tieungu:{n:'Lội Ngược Dòng',fx:{mpDodge:4,dodge:2}},daihai:{n:'Tửu Ý Quyền',fx:{regen:.6,lowAtk:10}}});
const talFx=(id,aw)=>{const t=TAL[id];if(!t)return{};const o={};for(const k in t.fx)o[k]=t.fx[k]*(aw?2:1);return o};
const AW_COST={sh:30,g:20000};
/* ---- chiêu thức (dùng trong trận, tốn nội lực) ---- */
const C=(id,n,ph,r,cls,mp,tg,f,ty,x,by,d)=>({id,n,k:'chieu',ph,r,cls,mp,tg,f,ty,x,by,d});
const P=(id,n,k,ph,r,fx,by,d)=>({id,n,k,ph,r,fx,by,d});
const ARTS=[
 C('thaito','Thái Tổ Trường Quyền','gh',0,['quyen','y'],20,'one',{ng:1.5},'ng',{},'Kiều Phong (trận Tụ Hiền Trang)','Quyền pháp phổ thông nhất võ lâm, trong tay cao thủ vẫn uy mãnh vô song.'),
 C('toanchan','Toàn Chân Kiếm Pháp','toanchan',0,['kiem'],20,'one',{ng:1.3,tp:.3},'ng',{},'Toàn Chân thất tử','Kiếm pháp chính tông Đạo gia, vững vàng chắc chắn.'),
 C('hoason','Hoa Sơn Kiếm Pháp','hoason',0,['kiem'],20,'one',{ng:1.2,tp:.4},'ng',{crit:15},'Đệ tử phái Hoa Sơn','Kiếm thế hiểm hóc, nhắm vào chỗ sơ hở.'),
 C('ngocphong','Ngọc Phong Châm','como',0,['cham'],25,'rand',{ng:.45,tp:.45},'ng',{hits:2,poi:25},'Tiểu Long Nữ','Kim châm tẩm mật ong độc của đàn ong Cổ Mộ.'),
 C('nhatduong','Nhất Dương Chỉ','daily',1,['y','quyen','cham'],35,'ally',{nc:2},'heal',{cleanse:1},'Nhất Đăng đại sư, Đoàn thị Đại Lý','Dồn nội lực vào đầu ngón tay để trị thương, giải huyệt, giải độc cho đồng đội yếu nhất.'),
 C('hanbang','Hàn Băng Miên Chưởng','minhgiao',1,['quyen','y'],35,'one',{nc:1.4},'nc',{frz:35},'Vi Nhất Tiếu','Chưởng lực âm hàn thấu xương, có thể làm đối thủ cóng cứng mất lượt.'),
 C('lanhoa','Lan Hoa Phất Huyệt Thủ','daohoa',1,['cham','y','quyen'],30,'one',{ng:.5,tp:.8},'ng',{stun:50},'Hoàng Dược Sư','Thủ pháp điểm huyệt thanh nhã như phẩy hoa lan.'),
 C('danchi','Đạn Chỉ Thần Thông','daohoa',1,['cham'],40,'all',{nc:.4,tp:.45},'nc',{},'Hoàng Dược Sư','Búng ngón tay bắn đá vụn như ám khí, trúng toàn bộ kẻ địch.'),
 C('thaicuckiem','Thái Cực Kiếm','vodang',1,['kiem'],35,'one',{ng:.8,nc:.8},'nc',{shield:40},'Trương Tam Phong, Trương Vô Kỵ','Lấy nhu khắc cương, kiếm ý liên miên như vòng tròn.'),
 C('dacau','Đả Cẩu Bổng Pháp','caibang',1,['quyen'],35,'one',{ng:1.1,tp:.5},'ng',{stun:40,kb:30},'Hồng Thất Công, Hoàng Dung','Bổng pháp trấn bang của Cái Bang: vướng, phách, triền, chọc, khiến đối thủ chao đảo.'),
 C('bachcot','Cửu Âm Bạch Cốt Trảo','tapha',1,['quyen'],40,'one',{ng:1.6},'ng',{poi:50,ls:20},'Mai Siêu Phong','Trảo pháp tàn độc luyện sai từ Cửu Âm Chân Kinh.'),
 C('sinhtu','Sinh Tử Phù','tieudao',1,['cham','y'],45,'one',{nc:1},'nc',{poi:100,dot:2},'Thiên Sơn Đồng Mỗ, Hư Trúc','Gieo phiến băng mỏng chứa hàn khí vào huyệt đạo, đau đớn khôn cùng.'),
 C('chietmai','Thiên Sơn Chiết Mai Thủ','tieudao',1,['quyen','y'],30,'one',{ng:1,nc:1},'ng',{drain:25},'Hư Trúc','Thủ pháp bao hàm mọi võ học thiên hạ, bẻ gãy thế công của đối thủ.'),
 C('ngocnukiem','Ngọc Nữ Tố Tâm Kiếm','como',1,['kiem'],35,'one',{tp:1,ng:.5},'ng',{hits:2},'Tiểu Long Nữ, Dương Quá','Song kiếm hợp bích, một chiêu hai nhát.'),
 C('thatthuong','Thất Thương Quyền','khongdong',1,['quyen'],35,'one',{nc:2.5},'nc',{self:5},'Tạ Tốn','Mỗi quyền ẩn bảy loại kình lực; luyện chưa tới thì tự hại mình trước.'),
 C('hanglong','Hàng Long Thập Bát Chưởng','caibang',2,['quyen'],60,'row',{ng:1.5,nc:.8},'ng',{kb:30},'Kiều Phong, Hồng Thất Công, Quách Tĩnh','Chưởng pháp chí cương chí dương, Kháng Long Hữu Hối quét cả hàng trước.'),
 C('docco','Độc Cô Cửu Kiếm','hoason',2,['kiem'],55,'one',{ng:1.7,tp:1.1},'ng',{sure:1,crit:20,breakS:1},'Phong Thanh Dương, Lệnh Hồ Xung','Vô chiêu thắng hữu chiêu, nhìn ra sơ hở trong mọi chiêu thức.'),
 C('lucmach','Lục Mạch Thần Kiếm','daily',2,['y','cham','quyen'],70,'rand',{nc:.6},'nc',{hits:6},'Đoàn Dự','Sáu đạo kiếm khí vô hình phóng ra từ sáu ngón tay.'),
 C('thaicucquyen','Thái Cực Quyền','vodang',2,['quyen','y'],50,'one',{nc:1.3},'nc',{shield:60,ctr:2},'Trương Tam Phong','Dĩ tĩnh chế động, mượn lực đánh lực.'),
 C('amnhien','Ám Nhiên Tiêu Hồn Chưởng','como',2,['quyen','kiem'],55,'one',{ng:1.4,nc:1.3},'ng',{lowHp:80},'Dương Quá','Chưởng pháp sinh ra từ nỗi nhớ; càng thương tích càng mạnh.'),
 C('tichta','Tịch Tà Kiếm Pháp','nhatnguyet',2,['kiem','cham'],55,'one',{tp:.9},'ng',{hits:3,first:40},'Đông Phương Bất Bại, Lâm Bình Chi','Nhanh như quỷ mị, kiếm ra không thấy bóng.'),
 /* ---- các phái bổ sung ---- */
 C('kimdinh','Kim Đỉnh Miên Chưởng','ngami',0,['quyen','y'],25,'one',{ng:.8,nc:.9},'nc',{stun:20},'Phái Nga Mi','Chưởng pháp nhập môn của Nga Mi, mềm như bông mà kình lực ngấm sâu.'),
 C('phieutuyet','Phiêu Tuyết Xuyên Vân Chưởng','ngami',1,['quyen','y'],40,'row',{nc:1},'nc',{frz:20},'Diệt Tuyệt sư thái','Chưởng phong lạnh như tuyết bay, quét cả hàng trước.'),
 C('diettuyet','Diệt Tuyệt Kiếm Pháp','ngami',1,['kiem'],40,'one',{ng:1.5,tp:.3},'ng',{crit:25,breakS:1},'Diệt Tuyệt sư thái','Kiếm pháp không chừa đường lui, phá cả khiên hộ thể.'),
 C('luongnghikiem','Chính Lưỡng Nghi Kiếm Pháp','conlon',1,['kiem'],35,'rand',{ng:.7,tp:.5},'ng',{hits:3},'Hà Thái Xung, Ban Thục Nhàn','Kiếm pháp trấn phái Côn Lôn, biến hóa theo âm dương, ba nhát rơi vào ba kẻ địch.'),
 C('conlontam','Côn Lôn Tam Thánh Kiếm','conlon',2,['kiem','cham'],55,'one',{ng:1,tp:.8,nc:.4},'ng',{hits:3,crit:10,first:20},'Côn Lôn Tam Thánh Hà Túc Đạo','Kiếm, cầm, kỳ đều tuyệt — ba nhát kiếm nhanh như nước chảy, xong lại ra đòn sớm.'),
 C('huthi','Hủ Thi Độc Chưởng','tinhtuc',0,['quyen'],25,'one',{ng:1.25},'ng',{poi:70},'Phái Tinh Túc','Chưởng tẩm thi độc, trúng phải thịt da thối rữa.'),
 C('tamtieu','Tam Tiếu Tiêu Dao Tán','tinhtuc',2,['cham','y'],65,'all',{nc:.4,tp:.35},'nc',{poi:80,dot:2},'Đinh Xuân Thu','Độc phấn vô hình, người trúng cười ba tiếng rồi gục — độc trên cả đội địch.'),
 C('linhxa','Linh Xà Quyền','bachda',1,['quyen'],35,'one',{ng:1.2,tp:.4},'ng',{sure:1,poi:30},'Âu Dương Phong','Cánh tay uốn như rắn, đòn đánh vòng qua thế đỡ.'),
 C('capmo','Cáp Mô Công','bachda',2,['quyen','y'],65,'one',{nc:2.6},'nc',{kb:40,self:5},'Tây Độc Âu Dương Phong','Ngồi xổm như cóc, dồn toàn thân kình lực vào một chưởng; tự tổn 5% sinh lực.'),
 C('huyetdaodp','Huyết Đao Đao Pháp','huyetdao',1,['kiem'],40,'row',{ng:1.1},'ng',{ls:25},'Huyết Đao lão tổ','Đao pháp tà dị, uống máu hàng trước để nuôi thân.'),
 C('bichhai','Bích Hải Triều Sinh Khúc','daohoa',2,['y','cham'],55,'all',{nc:.65},'nc',{stun:15,drain:10},'Hoàng Dược Sư','Tiếng tiêu như sóng biển dâng, nhiễu loạn nội lực cả đội địch.'),
 C('lucduong','Thiên Sơn Lục Dương Chưởng','tieudao',2,['quyen','y'],55,'one',{ng:.7,nc:1.5},'nc',{sure:1,dot:2,poi:60},'Thiên Sơn Đồng Mỗ, Hư Trúc','Dương cương trong âm nhu; chưởng lực không thể né, gieo nội thương kéo dài.'),

 P('toanchantam','Toàn Chân Tâm Pháp','noi','toanchan',0,t=>({ncP:3*t,mpR:.6*t}),'Toàn Chân giáo','Nội công nhập môn chính tông Đạo gia.'),
 P('kimchung','Kim Chung Tráo','noi','thieulam',0,t=>({dbP:4*t,block:t}),'Thiếu Lâm','Ngạnh công hộ thể, thân như chuông vàng.'),
 P('tuha','Tử Hà Thần Công','noi','hoason',1,t=>({ncP:3*t,ngP:2*t}),'Nhạc Bất Quần','Khi vận công, tử khí hiện lên mặt.'),
 P('ngocnutam','Ngọc Nữ Tâm Kinh','noi','como',1,t=>({tpP:3*t,ncP:2*t}),'Tiểu Long Nữ, Dương Quá','Tâm pháp Cổ Mộ, thân nhẹ khí thanh.'),
 P('tieuvotuong','Tiểu Vô Tướng Công','noi','tieudao',1,t=>({ncP:3*t,res:2*t}),'Hư Trúc, Cưu Ma Trí','Vô hình vô tướng, có thể mô phỏng võ công thiên hạ.'),
 P('dichcan','Dịch Cân Kinh','noi','thieulam',2,t=>({slP:3*t,dbP:3*t,res:3*t}),'Đạt Ma tổ sư, Thiếu Lâm','Dịch cân tẩy tủy, thân thể cứng cáp, bách độc khó xâm.'),
 P('cuuduong','Cửu Dương Thần Công','noi','minhgiao',2,t=>({ncP:3*t,regen:.5*t,poiImm:t>=3?1:0}),'Trương Vô Kỵ','Chí dương nội lực tự sinh không ngừng; từ tầng 3 miễn nhiễm độc.'),
 P('bacminh','Bắc Minh Thần Công','noi','tieudao',2,t=>({ncP:2*t,mpHit:1.5*t}),'Đoàn Dự, Hư Trúc','Biển lớn dung nạp trăm sông: mỗi đòn trúng hút nội lực đối thủ.'),
 P('haptinh','Hấp Tinh Đại Pháp','noi','nhatnguyet',2,t=>({ngP:2*t,ls:1.5*t}),'Nhậm Ngã Hành','Hút tinh lực đối thủ bồi bổ bản thân.'),
 P('cankhon','Càn Khôn Đại Na Di','noi','minhgiao',2,t=>({tpP:2*t,refl:2.5*t}),'Trương Vô Kỵ','Trấn giáo thần công Minh giáo, dời lực đánh ngược lại kẻ địch.'),
 P('cuuamkinh','Cửu Âm Chân Kinh','noi','toanchan',2,t=>({slP:1.5*t,ngP:1.5*t,ncP:1.5*t,tpP:1.5*t,dbP:1.5*t}),'Hoàng Thường, Quách Tĩnh, Hoàng Dung','Kinh thư võ học tối thượng, tăng toàn diện mọi thuộc tính.'),
 P('ngamicd','Nga Mi Cửu Dương Công','noi','ngami',1,t=>({ncP:2*t,regen:.3*t,res:t}),'Quách Tương','Một phần Cửu Dương truyền lại cho Nga Mi: hồi máu và kháng hiệu ứng.'),
 P('hoacong','Hóa Công Đại Pháp','noi','tinhtuc',1,t=>({ncP:2*t,mpHit:t,poiImm:t>=5?1:0}),'Đinh Xuân Thu','Hóa tan nội lực đối thủ qua mỗi đòn đánh; tầng 5 bách độc bất xâm.'),
 P('thanchieu','Thần Chiếu Kinh','noi','gh',2,t=>({slP:2*t,regen:.6*t,res:1.5*t}),'Đinh Điển','Kỳ kinh có thể cải tử hồi sinh; hồi máu mạnh mỗi lượt.'),
 P('longtuong','Long Tượng Bát Nhã Công','noi','mattong',2,t=>({ngP:3.5*t,dbP:1.5*t}),'Kim Luân Pháp Vương','Mười ba tầng lực rồng voi của Mật tông; ngoại công tăng rất mạnh.'),
 /* ---- khinh công (bị động) ---- */
 P('thaothuong','Thảo Thượng Phi','khinh','gh',0,t=>({tpP:3*t}),'Giang hồ','Lướt trên ngọn cỏ mà đi.'),
 P('kimnhan','Kim Nhạn Công','khinh','toanchan',0,t=>({tpP:2*t,first:4*t}),'Toàn Chân giáo','Thân pháp như nhạn bay, ra đòn trước.'),
 P('thevan','Thê Vân Tung','khinh','vodang',1,t=>({tpP:3*t,dodge:.8*t}),'Võ Đang','Đạp không mà lên như leo mây.'),
 P('nhatvi','Nhất Vĩ Độ Giang','khinh','thieulam',1,t=>({tpP:2*t,dbP:2*t}),'Đạt Ma tổ sư','Một cọng lau vượt sông.'),
 P('langba','Lăng Ba Vi Bộ','khinh','tieudao',2,t=>({tpP:4*t,dodge:t,mpDodge:2*t}),'Đoàn Dự','Bộ pháp theo 64 quẻ Dịch; mỗi lần né được còn hồi nội lực.'),
 P('thanhanh','Thần Hành Bách Biến','khinh','gh',2,t=>({tpP:3*t,dodge:.6*t,first:6*t}),'Vi Tiểu Bảo','Chạy trốn thiên hạ vô địch.')];
const AD=Object.fromEntries(ARTS.map(a=>[a.id,a]));
/* ---- MỐC TẦNG 5 VÀ 10 ----
   chiêu thức: {mp,m,x} cộng vào chiêu (m = nhân uy lực); nội/khinh công: thêm hiệu ứng bị động cố định.
   Môn không khai báo riêng dùng mốc mặc định theo loại. */
const MS_DEF={ng:[{x:{crit:10}},{m:1.15,x:{breakS:1}}],nc:[{mp:-5},{m:1.15,x:{sure:1}}],heal:[{mp:-5},{m:1.2,x:{cleanse:1}}],
 noi:[{mpR:1},{res:8}],khinh:[{dodge:2},{first:8}]};
const MS={
 docco:[{x:{crit:10}},{m:1.2,x:{hits:1}}],lucmach:[{x:{hits:1}},{x:{hits:2,sure:1}}],hanglong:[{x:{kb:10}},{m:1.25,x:{stun:20}}],
 thaicucquyen:[{x:{ctr:1}},{x:{shield:40,teamShield:15}}],nhatduong:[{mp:-5},{x:{heal:5,teamShield:10}}],tichta:[{x:{first:20}},{x:{hits:1,crit:15}}],
 sinhtu:[{x:{dot:1}},{x:{stun:30}}],capmo:[{x:{self:-5}},{m:1.25,x:{stun:25}}],tamtieu:[{x:{dot:1}},{m:1.2,x:{stun:15}}],
 cuuduong:[{regen:1},{poiImm:1,res:10}],bacminh:[{mpHit:2},{ls:5}],dichcan:[{block:4},{res:15}],cankhon:[{dodge:3},{refl:10}],
 langba:[{mpDodge:4},{dodge:6}],thanchieu:[{regen:1},{slP:10}],longtuong:[{crit:5},{ngP:15}]};
const msOf=a=>MS[a.id]||(a.k==='chieu'?MS_DEF[a.ty]||MS_DEF.ng:MS_DEF[a.k]);
function msText(a,i){const m=msOf(a)[i];if(a.k!=='chieu')return fxText(m);const o=[];if(m.mp)o.push(`${m.mp>0?'+':''}${m.mp} nội lực`);if(m.m)o.push(`+${Math.round((m.m-1)*100)}% uy lực`);if(m.x)o.push(m.x.self<0?'không còn tự tổn':m.x.dot&&!m.x.poi?`độc nặng thêm ×${m.x.dot}`:xText(m.x));return o.join(', ')}
/* ---- HỢP KÍCH ----
   pair: hai hiệp khách cùng đội, người thứ nhất mang chiêu a[0], người thứ hai mang chiêu a[1] → người thứ nhất có thêm chiêu hợp kích
   (uy lực = tổng uy lực hai chiêu × m). self: một người mang nội công a[0] và chiêu a[1] → chiêu a[1] được tăng cường (mod). */
const COMBO=[
 {id:'songkiem',n:'Song Kiếm Hợp Bích',t:'pair',a:['ngocnukiem','toanchan'],mp:60,tg:'one',ty:'ng',m:1.3,x:{hits:3,crit:15},d:'Ngọc Nữ Tố Tâm Kiếm và Toàn Chân Kiếm Pháp bổ khuyết cho nhau — như Dương Quá và Tiểu Long Nữ hợp kích.'},
 {id:'kiemkhi',n:'Kiếm Khí Tung Hoành',t:'pair',a:['lucmach','docco'],mp:80,tg:'rand',ty:'nc',m:.9,x:{hits:9,sure:1},d:'Kiếm khí vô hình của Lục Mạch dẫn theo kiếm ý vô chiêu của Độc Cô, chín đạo không thể né.'},
 {id:'caibang',n:'Cái Bang Song Tuyệt',t:'pair',a:['hanglong','dacau'],mp:75,tg:'row',ty:'ng',m:1.1,x:{stun:35,kb:30},d:'Hai tuyệt kỹ trấn bang của Cái Bang cùng xuất: chưởng phong quét hàng trước, bổng pháp khóa chân.'},
 {id:'daohoa',n:'Đào Hoa Lạc Anh',t:'pair',a:['lanhoa','danchi'],mp:60,tg:'all',ty:'ng',m:1,x:{stun:30},d:'Phất huyệt thủ và đạn chỉ của Hoàng Dược Sư kết thành trận hoa rơi điểm huyệt cả đội địch.'},
 {id:'luongnghi',n:'Thái Cực Lưỡng Nghi',t:'pair',a:['thaicuckiem','thaicucquyen'],mp:60,tg:'one',ty:'nc',m:1.1,x:{shield:80,ctr:2,teamShield:25},d:'Kiếm và quyền Thái Cực âm dương tương sinh; tạo khiên cho cả đội.'},
 {id:'tieudao',n:'Tiêu Dao Song Tuyệt',t:'pair',a:['sinhtu','chietmai'],mp:65,tg:'one',ty:'nc',m:1.2,x:{poi:100,dot:3,drain:40},d:'Sinh Tử Phù gieo hàn độc, Chiết Mai Thủ cướp sạch nội lực — tuyệt học của phái Tiêu Dao.'},
 {id:'banghoa',n:'Băng Hỏa Lưỡng Trọng',t:'pair',a:['hanbang','thatthuong'],mp:65,tg:'one',ty:'nc',m:1.35,x:{frz:60},d:'Hàn khí của Vi Nhất Tiếu và kình lực Thất Thương của Tạ Tốn — hai vị pháp vương Minh giáo.'},
 {id:'hacbach',n:'Hắc Bạch Song Sát',t:'pair',a:['bachcot','tichta'],mp:65,tg:'one',ty:'ng',m:1.25,x:{hits:2,poi:60,ls:25,first:30},d:'Trảo độc và kiếm quỷ mị của tà phái, nhanh và tàn nhẫn.'},
 {id:'cuuduongthaicuc',n:'Cửu Dương hộ Thái Cực',t:'self',a:['cuuduong','thaicucquyen'],mod:{x:{shield:30,heal:8}},d:'Có nội lực Cửu Dương, Thái Cực Quyền dày khiên hơn và còn hồi 8% sinh lực.'},
 {id:'bacminhlucmach',n:'Bắc Minh dưỡng Lục Mạch',t:'self',a:['bacminh','lucmach'],mod:{mp:-20},d:'Nội lực Bắc Minh như biển, Lục Mạch Thần Kiếm tốn ít hơn 20 nội lực.'},
 {id:'tuhahoason',n:'Tử Hà nhập kiếm',t:'self',a:['tuha','hoason'],mod:{x:{crit:20},m:1.15},d:'Tử Hà Thần Công thúc kiếm Hoa Sơn: +15% uy lực, +20% bạo kích.'},
 {id:'ngocnutamkiem',n:'Ngọc Nữ tâm kiếm hợp nhất',t:'self',a:['ngocnutam','ngocnukiem'],mod:{x:{hits:1}},d:'Tâm pháp và kiếm pháp Cổ Mộ đồng nguyên: Ngọc Nữ Tố Tâm Kiếm thêm một nhát.'}];
const CD=Object.fromEntries(COMBO.map(c=>[c.id,c]));
/* Hoạt ảnh riêng từng chiêu: [kiểu, màu chính, màu phụ]. Kiểu được vẽ trong 50-render.js (VFXD). */
const VFXM={thaito:['fist','#ffb04a','#fff3a0'],toanchan:['arc','#8ad8ff','#ffffff'],hoason:['stab','#c8a0ff','#ffffff'],ngocphong:['needles','#ffe066','#9be05a'],
 nhatduong:['finger','#ffd84a','#7dff9a'],hanbang:['ice','#a8e0ff','#ffffff'],lanhoa:['petals','#f49ac0','#ffffff'],danchi:['pebbles','#d8c8a8','#ffffff'],
 thaicuckiem:['taiji','#ffffff','#1a1a2a'],dacau:['staff','#6ad06a','#2a8a3a'],bachcot:['claw','#e8e8d8','#c02a2a'],sinhtu:['seal','#cfe9ff','#8a5ad0'],
 chietmai:['plum','#ff7a9a','#ffffff'],ngocnukiem:['twin','#ffffff','#ff9ad0'],thatthuong:['seven','#ff5a4a','#ffd84a'],hanglong:['dragon','#ffd84a','#ff8a2a'],
 docco:['slash9','#e8f4ff','#8ac0e8'],lucmach:['beams6','#b8f0ff','#ffffff'],thaicucquyen:['taiji','#e8e8e8','#202030'],amnhien:['sorrow','#4a6ad0','#b8c8ff'],tichta:['ghost','#d02a4a','#1a0a14'],
 kimdinh:['fist','#f0d0e8','#ffffff'],phieutuyet:['ice','#e8f4ff','#a8d0ff'],diettuyet:['stab','#f0d0e8','#c04060'],luongnghikiem:['arc','#a8d8c8','#ffffff'],conlontam:['slash9','#a8d8c8','#ffe8a0'],
 huthi:['claw','#90c050','#3a4a20'],tamtieu:['petals','#90c050','#d0f080'],linhxa:['claw','#e0e0b0','#60a040'],capmo:['dragon','#e0e0b0','#a0a060'],huyetdaodp:['slash9','#c04040','#ff8080'],
 bichhai:['seal','#4ab0e0','#c8f0ff'],lucduong:['finger','#ffd84a','#ff8a2a'],
 songkiem:['twin','#ffffff','#8ad8ff'],kiemkhi:['beams6','#e8f4ff','#ffd84a'],caibang:['dragon','#6ad06a','#ffd84a'],daohoa:['petals','#f49ac0','#d8c8a8'],luongnghi:['taiji','#ffffff','#202030'],tieudao:['seal','#8ae0d0','#8a5ad0'],banghoa:['seven','#a8e0ff','#ff5a4a'],hacbach:['ghost','#e8e8d8','#c02a2a']};
const KIND={chieu:'Chiêu thức',noi:'Nội công',khinh:'Khinh công'},RARV=['Phàm phẩm','Thượng phẩm','Tuyệt thế'];
const SLOTS=[['c1','Chiêu thức 1','chieu',0],['noi','Nội công','noi',0],['c2','Chiêu thức 2','chieu',1],['khinh','Khinh công','khinh',2]];
const TGN={one:'một kẻ địch',row:'cả hàng trước',all:'mọi kẻ địch',rand:'kẻ địch ngẫu nhiên',ally:'đồng đội yếu nhất'};
const FXL={slP:['Sinh lực','%'],ngP:['Ngoại công','%'],ncP:['Nội công','%'],tpP:['Thân pháp','%'],dbP:['Độ bền','%'],mpR:['Hồi nội lực mỗi lượt',''],regen:['Hồi máu mỗi lượt','%'],ls:['Hút máu','%'],refl:['Phản đòn','%'],res:['Kháng hiệu ứng','%'],iblock:['Hóa giải nội công','%'],dodge:['Né tránh','%'],crit:['Bạo kích','%'],block:['Đỡ đòn','%'],first:['Ra đòn sớm',''],mpHit:['Hút nội lực mỗi đòn',''],mpDodge:['Hồi nội lực khi né',''],poiImm:['Miễn nhiễm độc',''],lowAtk:['Sát thương khi máu dưới 50%','%'],healP:['Lượng hồi máu','%'],skillP:['Uy lực chiêu thức','%'],bpoi:['Đánh thường gây độc','%']};
const fxText=o=>Object.entries(o).filter(([,v])=>v).map(([k,v])=>k==='poiImm'?'Miễn nhiễm độc':`${FXL[k][0]} +${+v.toFixed(1)}${FXL[k][1]}`).join(', ')||'Chưa có';
function xText(x){const o=[];if(x.teamShield)o.push(`khiên ${x.teamShield}% cho đồng đội`);if(x.heal)o.push(`hồi ${x.heal}% sinh lực`);if(x.hits)o.push(`${x.hits} đòn`);if(x.sure)o.push('không thể né hay đỡ');if(x.crit)o.push(`+${x.crit}% bạo kích`);if(x.breakS)o.push('phá khiên');if(x.stun)o.push(`${x.stun}% điểm huyệt (bất động 1 lượt)`);if(x.frz)o.push(`${x.frz}% đóng băng (mất 1 lượt)`);
 if(x.poi)o.push(`${x.poi}% gây độc 3 lượt${x.dot?' (độc nặng ×'+x.dot+')':''}`);if(x.ls)o.push(`hút máu ${x.ls}%`);if(x.shield)o.push(`tạo khiên ${x.shield}% sát thương gây ra`);if(x.ctr)o.push(`phản kích mọi đòn trong ${x.ctr} lượt`);if(x.self)o.push(`tự tổn ${x.self}% sinh lực`);
 if(x.lowHp)o.push(`+${x.lowHp}% sát thương khi máu dưới 50%`);if(x.drain)o.push(`cướp ${x.drain} nội lực`);if(x.kb)o.push('đẩy lùi lượt ra đòn');if(x.first)o.push('sau đó ra đòn sớm hơn');if(x.cleanse)o.push('giải độc, giải huyệt, phá băng');return o.join(', ')}
const fText=f=>Object.entries(f).map(([k,v])=>`${v}×${AN[k]}`).join(' + ');
/* Chiến thuật từng hiệp khách: [tên, mô tả] */
const TAC={cong:['Tấn công','+15% sát thương gây ra nhưng nhận thêm 8%. Ưu tiên kết liễu kẻ địch yếu máu.'],thu:['Phòng thủ','Nhận ít hơn 14% sát thương, +10% đỡ đòn, thu hút đòn cận chiến về mình. Gây ít hơn 15% sát thương.'],ho:['Hỗ trợ','Hồi máu mạnh hơn 25% và hồi sớm hơn; mỗi lượt truyền 6 nội lực cho đồng đội ít nội lực nhất. Gây ít hơn 15% sát thương.']};
const REALMS=[{n:'Hậu thiên',cap:20,m:1,qi:0,g:0},{n:'Tiên thiên',cap:40,m:1.25,qi:300,g:1500},{n:'Tông sư',cap:60,m:1.55,qi:1500,g:8000},{n:'Đại tông sư',cap:80,m:1.9,qi:4000,g:25000},{n:'Võ thánh',cap:100,m:2.3,qi:9000,g:60000}];
const MER=[['Thủ Thái Âm Phế','slP',2,'#e8e0d0'],['Thủ Dương Minh Đại Trường','ngP',1.5,'#f0c060'],['Túc Dương Minh Vị','dbP',2,'#e0a040'],['Túc Thái Âm Tỳ','slP',2,'#d8b050'],['Thủ Thiếu Âm Tâm','ncP',1.5,'#ff5a4a'],['Thủ Thái Dương Tiểu Trường','ngP',1.5,'#ff8a5a'],['Túc Thái Dương Bàng Quang','tpP',1.5,'#5a9aff'],['Túc Thiếu Âm Thận','dbP',2,'#4a6aff'],['Thủ Quyết Âm Tâm Bào','ncP',1.5,'#ff6ab0'],['Thủ Thiếu Dương Tam Tiêu','mpR',.5,'#ffa0d0'],['Túc Thiếu Dương Đởm','tpP',1.5,'#7ae07a'],['Túc Quyết Âm Can','crit',.4,'#4ac46a']].map(([n,k,v,c])=>({n:n+' kinh',k,v,c}));
/* Kỳ kinh bát mạch: Nhâm, Đốc (tiểu chu thiên) rồi sáu mạch còn lại (đại chu thiên) */
MER.push(...[['Nhâm','ncP',2.5,'#9ad8ff'],['Đốc','slP',3,'#ffd84a'],['Xung','ngP',2.5,'#ff7a4a'],['Đới','dbP',3,'#c8a0ff'],['Âm Duy','res',1,'#7ae0c0'],['Dương Duy','tpP',2.5,'#ffb0e0'],['Âm Kiểu','mpR',.6,'#a0ffa0'],['Dương Kiểu','crit',.6,'#ffffff']].map(([n,k,v,c])=>({n:n+' mạch',k,v,c,ky:1})));
const MER12=96,MERN=MER.length*8;
/* Thưởng chu thiên: khi đả thông xong Nhâm + Đốc, và khi xong toàn bộ bát mạch */
const CHU=[{at:112,n:'Tiểu chu thiên',fx:{slP:5,ngP:5,ncP:5,tpP:5,dbP:5,mpR:1}},{at:160,n:'Đại chu thiên',fx:{slP:10,ngP:10,ncP:10,tpP:10,dbP:10,res:10}}];
const FOES=[
 {n:'Sơn tặc',c:'kiem',sk:['thaito'],h:'#2a1a10',rb:'#7a6040',a:'#3a3030',w:'#9aa0a8',g:'m'},
 {n:'Hắc y quyền',c:'quyen',sk:['thatthuong'],h:'#1a1010',rb:'#3a3040',a:'#802a2a',w:'#802a2a',g:'m'},
 {n:'Nữ thích khách',c:'cham',sk:['ngocphong'],h:'#1a1018',rb:'#5a2a4a',a:'#2a1a2a',w:'#c0c8d0',g:'f'},
 {n:'Độc y',c:'y',sk:['sinhtu'],h:'#3a4a2a',rb:'#4a5a3a',a:'#2a3a20',w:'#6a4a2a',g:'m'},
 /* địch mới, chỉ xuất hiện từ chương ch trở đi */
 {n:'Thủy khấu',c:'kiem',sk:['huyetdaodp'],ch:4,h:'#1a1a10',rb:'#2a5a6a',a:'#c0a040',w:'#b0c0c8',g:'m'},
 {n:'Lạt ma Tây Vực',c:'quyen',sk:['linhxa'],ch:5,h:'#3a2010',rb:'#c06020',a:'#f0c040',w:'#f0c040',g:'m'},
 {n:'Cẩm y vệ',c:'kiem',sk:['diettuyet'],ch:6,h:'#101010',rb:'#8a1a3a',a:'#e0c060',w:'#d0d8e0',g:'m'},
 {n:'Huyết Ma nữ đồ',c:'y',sk:['phieutuyet'],ch:7,h:'#2a0a10',rb:'#5a0a1a',a:'#ff4a4a',w:'#8a2a2a',g:'f'}];
const CH=[
 {n:'Rừng Trúc',sky:['#8fcfc4','#e2f3e4'],hill:'#5d9a6a',hill2:'#3c7650',gr:'#6b8f3a',g2:'#557a2c',deco:'bamboo',boss:{n:'Hắc Hổ Trại Chủ',c:'quyen',sk:['thatthuong','thaito'],pas:'kimchung',h:'#1a1010',rb:'#d07a20',a:'#1a1010',w:'#1a1010',g:'m'}},
 {n:'Sơn Trại',sky:['#e8956a','#f7dcb0'],hill:'#9a6a4a',hill2:'#6e4a34',gr:'#a3864f',g2:'#8a6e3e',deco:'fence',boss:{n:'Xích Đao Lão Quái',c:'kiem',sk:['tichta','hoason'],pas:'haptinh',h:'#e0e0e0',rb:'#8a1a1a',a:'#2a1a1a',w:'#d0d8e0',g:'m'}},
 {n:'Hắc Phong Cốc',sky:['#2a1f48','#6a4a7a'],hill:'#2e2446',hill2:'#1c1730',gr:'#3e3550',g2:'#30283f',deco:'rocks',boss:{n:'Độc Thủ Tà Nương',c:'cham',sk:['sinhtu','ngocphong'],pas:'ngocnutam',h:'#2a1030',rb:'#6a2a8a',a:'#40d080',w:'#40d080',g:'f'}},
 {n:'Tuyết Sơn',sky:['#a8c4e4','#eef4fb'],hill:'#e8eef6',hill2:'#a8b8cc',gr:'#dfe8f2',g2:'#c4d2e2',deco:'pine',boss:{n:'Băng Phách Ma Tôn',c:'kiem',sk:['hanbang','thaicuckiem'],pas:'dichcan',h:'#e8f4ff',rb:'#2a4a7a',a:'#a8e0ff',w:'#c8f0ff',g:'m'}},
 {n:'Giang Nam Thủy Hương',sky:['#f0b8a0','#fbe8d0'],hill:'#7aa890',hill2:'#4a7a6a',gr:'#7a9a5a',g2:'#5f8048',deco:'reeds',boss:{n:'Thủy Long Bang Chủ',c:'quyen',sk:['hanglong','dacau'],pas:'bacminh',h:'#0a1a20',rb:'#1a5a7a',a:'#e8d080',w:'#e8d080',g:'m'}},
 {n:'Đại Mạc Tây Vực',sky:['#f0a050','#fbe0a0'],hill:'#e0b070',hill2:'#c89050',gr:'#e8c888',g2:'#d0a868',deco:'dunes',boss:{n:'Sa Mạc Độc Vương',c:'cham',sk:['tamtieu','huthi'],pas:'hoacong',h:'#e0d0b0',rb:'#6a4a1a',a:'#90c050',w:'#c0e080',g:'m'}},
 {n:'Hoàng Thành Đại Nội',sky:['#2a3060','#8a7aa0'],hill:'#4a3a5a',hill2:'#2a2040',gr:'#8a8078',g2:'#706860',deco:'palace',boss:{n:'Huyết Y Đốc Chủ',c:'kiem',sk:['tichta','luongnghikiem'],pas:'thanhanh',h:'#e8e0e8',rb:'#a01a2a',a:'#f0c840',w:'#f0f0ff',g:'m'}},
 {n:'Huyết Nguyệt Đỉnh',sky:['#200810','#6a1a20'],hill:'#3a1018',hill2:'#24080e',gr:'#4a3030',g2:'#3a2424',deco:'flames',sun:'#ff5a4a',boss:{n:'Huyết Ma Giáo Chủ',c:'quyen',sk:['lucduong','amnhien','hanglong'],pas:'cuuamkinh',h:'#f0f0f0',rb:'#3a0a10',a:'#ff3a3a',w:'#ff8a8a',g:'m'}}];
/* Cốt truyện: lời mở chương, hội thoại trước trận trùm (b = trùm, a = đội), lời kết sau khi hạ trùm */
const STORY=[
 {intro:'Làng nhỏ bên rừng trúc bị sơn tặc cướp sạch lương thực. Vài người trẻ không quen biết nhau quyết định đứng ra.',
  pre:[['b','Bọn nhãi ranh! Có biết ai chống lưng cho Hắc Hổ trại không?'],['a','Là ai cũng vậy. Trả lại lương thực cho dân làng.'],['b','Đợi Huyết Ma Lệnh xuất thế, các ngươi sẽ biết thế nào là hối hận!']],
  after:'Trên người trại chủ có một mảnh lệnh bài đỏ như máu, khắc nửa chữ "Huyết". Đội hiệp khách quyết định lần theo nó.'},
 {intro:'Mảnh lệnh bài dẫn đường đến sơn trại của Xích Đao Lão Quái — kẻ một mình chém chết mười hai tiêu sư.',
  pre:[['b','Mảnh lệnh bài đó là của lão phu! Giao ra, lão phu cho chết toàn thây.'],['a','Lệnh bài này là gì mà tà phái các ngươi tranh nhau như chó tranh xương?'],['b','Hỏi người chết đi!']],
  after:'Trước khi gục, Lão Quái buột miệng: "Chủ nhân ở Hắc Phong Cốc sẽ không tha cho các ngươi…" Mảnh lệnh bài thứ hai khớp với mảnh đầu.'},
 {intro:'Hắc Phong Cốc quanh năm mù độc. Người vào cốc ít ai trở ra.',
  pre:[['b','Mấy đứa trẻ đẹp đẽ thế này, làm phân bón cho vườn độc thảo của ta thì tiếc quá.'],['a','Chúng tôi chỉ muốn biết Huyết Ma Lệnh là gì.'],['b','Biết rồi thì càng không được sống.']],
  after:'Tà Nương để lại lá thư: lệnh bài có bốn mảnh, mảnh cuối nằm trong tay Băng Phách Ma Tôn trên Tuyết Sơn.'},
 {intro:'Gió tuyết như dao. Trên đỉnh núi có kẻ luyện hàn công bằng máu người.',
  pre:[['b','Ba mảnh lệnh bài tự tìm đến tận cửa. Thiên ý!'],['a','Ghép đủ bốn mảnh thì sao?'],['b','Thì người cầm lệnh hiệu triệu được toàn bộ tà phái thiên hạ.']],
  after:'Bốn mảnh ghép lại hiện ra một tấm bản đồ: Huyết Ma giáo đang tụ tập thủy khấu ở Giang Nam.'},
 {intro:'Sông nước Giang Nam hiền hòa, nhưng thuyền buôn mất tích ngày một nhiều.',
  pre:[['b','Lệnh bài trong tay các ngươi vốn là của giáo ta. Nộp lại, ta tha cho đi đường thủy.'],['a','Các ngươi cướp thuyền dân để làm gì?'],['b','Để chở binh khí qua sa mạc. Biết đến đây là đủ rồi!']],
  after:'Sổ sách của Thủy Long bang cho thấy binh khí được chở về Tây Vực, giao cho Sa Mạc Độc Vương.'},
 {intro:'Nắng sa mạc thiêu cháy cả đá. Giữa biển cát là một thành cổ đổ nát.',
  pre:[['b','Đi ngàn dặm qua sa mạc chỉ để chết dưới tay ta? Đáng thương.'],['a','Ai đứng sau Huyết Ma giáo?'],['b','Người mà cả hoàng đế cũng phải nể mặt.']],
  after:'Độc Vương khai ra: Huyết Ma giáo đã mua chuộc Huyết Y Đốc Chủ trong hoàng cung để mượn danh triều đình.'},
 {intro:'Đêm kinh thành, tường đỏ ngói vàng im lìm. Lính tuần qua lại như bóng ma.',
  pre:[['b','Võ lâm thảo dã cũng dám tự tiện vào Đại Nội?'],['a','Ông dùng ấn triều đình che chở cho tà giáo.'],['b','Triều đình là ta. Giang hồ cũng sắp là ta.']],
  after:'Trong thư phòng của Đốc chủ có mật thư: Huyết Ma Giáo Chủ đang bế quan trên Huyết Nguyệt Đỉnh, sắp luyện thành Huyết Ma Công.'},
 {intro:'Trăng đỏ treo trên đỉnh núi. Trận chiến cuối cùng.',
  pre:[['b','Các ngươi đã phá hỏng kế hoạch hai mươi năm của bản tọa.'],['a','Một đám người không quen biết, đi cùng nhau từ một làng nhỏ ven rừng trúc… để đến đây.'],['b','Vậy thì chết cùng nhau đi!']],
  after:'Huyết Ma giáo tan rã. Đội hiệp khách không màng danh lợi, lặng lẽ trở về. Giang hồ từ đó lưu truyền tên họ. (Ải tinh anh vẫn chờ bạn.)'}];
const NST=CH.length*6;
/* Kiểu nhịp đả tọa, mở khi lĩnh ngộ nội công của các phái tương ứng */
const DZSTY={deu:{n:'Đều đặn',ph:null,mul:1,d:'Chấm chạy đều, cung vàng đứng yên.'},
 nghich:{n:'Nghịch chuyển',ph:['tieudao'],mul:1.15,d:'Mỗi nhịp chấm đổi chiều quay. Chân khí ×1,15.'},
 tri:{n:'Liệt hỏa',ph:['minhgiao','mattong'],mul:1.3,d:'Trúng nhịp thì chấm tăng tốc rất nhanh. Chân khí ×1,3.'},
 troi:{n:'Nước chảy',ph:['como','ngami'],mul:1.2,d:'Cung vàng trôi chậm quanh vòng. Chân khí ×1,2.'},
 song:{n:'Lưỡng nghi',ph:['thieulam','toanchan','hoason','vodang'],mul:1.1,d:'Hai cung đối xứng, cung hẹp hơn. Chân khí ×1,1.'}};

