// Dữ liệu tĩnh: tài nguyên, công trình, đệ tử, võ công, vùng đất, môn phái đối thủ, nhiệm vụ
const RES=[['bac','Bạc'],['luong','Lương thảo'],['duoc','Dược liệu'],['thiet','Huyền thiết'],['danh','Danh vọng']];
const RESN=Object.fromEntries(RES);

const RAR=[
 {n:'Phàm',c:'#b8b2a2',pts:20,g:1},
 {n:'Tinh Anh',c:'#62c29e',pts:27,g:1.2},
 {n:'Kỳ Tài',c:'#6fa8ef',pts:35,g:1.45},
 {n:'Tuyệt Thế',c:'#f0bf52',pts:45,g:1.75}];
const ATTR=[['luc','Lực','Sức đánh'],['than','Thân pháp','Tốc độ, né tránh, chí mạng'],['can','Căn cốt','Sinh lực, phòng thủ'],['ngo','Ngộ tính','Học võ nhanh, chiêu thức mạnh']];
const ATTRN=Object.fromEntries(ATTR.map(a=>[a[0],a[1]]));
const REALM=['Nhập Môn','Tam Lưu','Nhị Lưu','Nhất Lưu','Tuyệt Đỉnh','Tông Sư','Đại Tông Sư'];
const LV_CAP=re=>(re+1)*10;

// Công trình. res: tài nguyên làm ra; st: thuộc tính đệ tử quyết định năng suất; base: sản lượng/phút của 1 người ở cấp 1
const BLD={
 sanh:{n:'Chính Sảnh',c:200,d:'Trái tim võ quán. Cấp Chính Sảnh là giới hạn cấp mọi công trình, mở trận pháp mới và giúp gặp kỳ tài khi chiêu mộ.'},
 xa:{n:'Đệ Tử Xá',c:120,d:'Nơi đệ tử ăn ngủ. Mỗi cấp thêm 2 chỗ ở.'},
 ruong:{n:'Ruộng Lúa',c:80,res:'luong',st:'can',base:6,job:'Cày cấy',d:'Làm ra lương thảo. Mỗi đệ tử ăn 1 lương/phút; thiếu lương mọi việc chậm một nửa.'},
 tieu:{n:'Tiêu Cục',c:100,res:'bac',st:'than',base:11,job:'Áp tiêu',d:'Nhận áp tải hàng hóa, đem về bạc.'},
 duoc:{n:'Dược Viên',c:150,res:'duoc',st:'ngo',base:2,job:'Trồng thuốc',req:2,d:'Trồng dược liệu để đột phá cảnh giới và chữa thương.'},
 lo:{n:'Lò Rèn',c:150,res:'thiet',st:'luc',base:1.5,job:'Rèn sắt',req:2,d:'Luyện huyền thiết, rèn binh khí và giáp trụ.'},
 vo:{n:'Luyện Võ Trường',c:120,exp:1,st:'luc',base:12,job:'Luyện công',d:'Đệ tử luyện công nhận kinh nghiệm theo thời gian.'},
 kinh:{n:'Tàng Kinh Các',c:250,study:1,st:'ngo',base:1,job:'Đọc kinh',req:3,d:'Cất giữ bí kíp. Đệ tử vào đây nghiên cứu để lĩnh hội võ công.'},
};
const BK=Object.keys(BLD);
const WORK=BK.filter(k=>BLD[k].res||BLD[k].exp||BLD[k].study);

const TY={quyen:'Quyền chưởng',kiem:'Kiếm pháp',dao:'Đao pháp',con:'Côn pháp',am:'Ám khí',y:'Y thuật',noi:'Nội công'};
const TIER=['Sơ cấp','Trung cấp','Cao cấp','Tuyệt học'];
const TIERC=['#b8b2a2','#62c29e','#6fa8ef','#f0bf52'];
// Võ công. k: kiểu chiêu (one/multi/all/heal/healall), m: hệ số, n: số đòn, stun/dot/brk/cr: hiệu ứng; p: bị động (nội công)
const ART={
 truongquyen:{n:'Thái Tổ Trường Quyền',ty:'quyen',t:0,k:'one',m:1.7},
 thanhphong:{n:'Toàn Chân Kiếm Pháp',ty:'kiem',t:0,k:'one',m:1.6,cr:20},
 khaison:{n:'Ngũ Hổ Đoạn Môn Đao',ty:'dao',t:0,k:'one',m:1.85},
 daho:{n:'Thiếu Lâm Côn Pháp',ty:'con',t:0,k:'one',m:1.5,stun:.3},
 phihoang:{n:'Mãn Thiên Hoa Vũ',ty:'am',t:0,k:'multi',m:.7,h:3},
 duongkhi:{n:'Toàn Chân Tâm Pháp',ty:'noi',t:0,p:{hp:.12}},
 lahan:{n:'La Hán Quyền',ty:'quyen',t:1,k:'one',m:2,stun:.35},
 luuvan:{n:'Ngọc Nữ Kiếm Pháp',ty:'kiem',t:1,k:'multi',m:.8,h:3},
 cuongphong:{n:'Hồ Gia Đao Pháp',ty:'dao',t:1,k:'all',m:.95},
 maihoa:{n:'Băng Phách Ngân Châm',ty:'am',t:1,k:'multi',m:.55,h:4,dot:.25},
 hoixuan:{n:'Nhất Dương Chỉ',ty:'y',t:1,k:'heal',m:2.2},
 kimchung:{n:'Kim Chung Tráo',ty:'noi',t:1,p:{def:.3,hp:.1}},
 thietsa:{n:'Cửu Âm Bạch Cốt Trảo',ty:'quyen',t:2,k:'one',m:2.6,brk:.35},
 truyphong:{n:'Tịch Tà Kiếm Pháp',ty:'kiem',t:2,k:'one',m:2.9,cr:40},
 huyetanh:{n:'Huyết Đao Đao Pháp',ty:'dao',t:2,k:'one',m:2.3,dot:.35},
 batphuong:{n:'Đả Cẩu Bổng Pháp',ty:'con',t:2,k:'all',m:1.15,stun:.2},
 thaihu:{n:'Tử Hà Thần Công',ty:'noi',t:2,p:{reg:.04,en:30,hp:.1}},
 chietmai:{n:'Thiên Sơn Chiết Mai Thủ',ty:'quyen',t:2,k:'multi',m:.9,h:3,brk:.2},
 dangchi:{n:'Đạn Chỉ Thần Thông',ty:'am',t:2,k:'multi',m:.85,h:3,cr:20},
 xichluyen:{n:'Xích Luyện Thần Chưởng',ty:'quyen',t:2,k:'one',m:2.2,dot:.45},
 kimxa:{n:'Kim Xà Kiếm Pháp',ty:'kiem',t:2,k:'multi',m:.95,h:3},
 langba:{n:'Lăng Ba Vi Bộ',ty:'noi',t:2,p:{spd:.15,dg:8}},
 daudoi:{n:'Đấu Chuyển Tinh Di',ty:'noi',t:2,p:{def:.2,atk:.1}},
 phason:{n:'Hàng Long Thập Bát Chưởng',ty:'quyen',t:3,k:'all',m:1.7,brk:.3},
 thienco:{n:'Lục Mạch Thần Kiếm',ty:'kiem',t:3,k:'all',m:1,h:2},
 badao:{n:'Huyết Ma Đao',ty:'dao',t:3,k:'one',m:4.2,cr:30},
 docco:{n:'Độc Cô Cửu Kiếm',ty:'kiem',t:3,k:'one',m:3.8,cr:45,brk:.3},
 phidao:{n:'Tiểu Lý Phi Đao',ty:'am',t:3,k:'one',m:4.6,cr:50},
 linhte:{n:'Linh Tê Nhất Chỉ',ty:'quyen',t:3,k:'one',m:3.2,stun:.6},
 anhien:{n:'Ảm Nhiên Tiêu Hồn Chưởng',ty:'quyen',t:3,k:'one',m:3.6,stun:.3},
 thaicuc:{n:'Thái Cực Quyền',ty:'quyen',t:3,k:'all',m:1.3,brk:.4,stun:.15},
 cappha:{n:'Cáp Mô Công',ty:'quyen',t:3,k:'one',m:4,brk:.4},
 thienngoai:{n:'Thiên Ngoại Phi Tiên',ty:'kiem',t:3,k:'one',m:4.4,cr:30},
 quyhoa:{n:'Quỳ Hoa Bảo Điển',ty:'am',t:3,k:'multi',m:.95,h:5,cr:30},
 vanhoa:{n:'Thần Chiếu Kinh',ty:'y',t:3,k:'healall',m:1.5},
 cuuchuyen:{n:'Cửu Dương Thần Công',ty:'noi',t:3,p:{hp:.2,atk:.15,def:.15,spd:.1}},
 cuuam:{n:'Cửu Âm Chân Kinh',ty:'noi',t:3,p:{hp:.15,atk:.15,cr:10}},
 bacminh:{n:'Bắc Minh Thần Công',ty:'noi',t:3,p:{atk:.2,reg:.03,en:20}},
 canhkhon:{n:'Càn Khôn Đại Na Di',ty:'noi',t:3,p:{def:.25,dg:10,spd:.05}},
 tienthien:{n:'Tiên Thiên Công',ty:'noi',t:3,p:{hp:.15,atk:.15,def:.15,en:30}},
 dihoa:{n:'Di Hoa Tiếp Ngọc',ty:'noi',t:3,p:{def:.2,dg:12}},
 dichcan:{n:'Dịch Cân Kinh',ty:'noi',t:3,p:{hp:.3,def:.2,reg:.02}},
};
const ARTK=Object.keys(ART);
const STUDY_PTS=t=>[12,40,110,260][t];
function artDesc(a){
 if(a.p){const P=a.p,o=[];if(P.hp)o.push(`+${P.hp*100}% sinh lực`);if(P.atk)o.push(`+${P.atk*100}% công`);if(P.def)o.push(`+${P.def*100}% thủ`);
  if(P.spd)o.push(`+${P.spd*100}% tốc độ`);if(P.reg)o.push(`hồi ${P.reg*100}% sinh lực mỗi lượt`);if(P.cr)o.push(`+${P.cr}% chí mạng`);if(P.dg)o.push(`+${P.dg}% né tránh`);if(P.en)o.push(`vào trận có sẵn ${P.en} nội lực`);return 'Bị động: '+o.join(', ')+'.'}
 const m=Math.round(a.m*100);let s=a.k==='one'?`Đánh một mục tiêu ${m}% sát thương`:a.k==='multi'?`Tung ${a.h} đòn ngẫu nhiên, mỗi đòn ${m}%`:
  a.k==='all'?`Đánh toàn bộ địch ${m}%`+(a.h?` × ${a.h} lần`:''):a.k==='heal'?`Chữa cho đồng đội yếu nhất ${m}% công lực`:`Chữa toàn đội ${m}% công lực`;
 if(a.cr)s+=`, +${a.cr}% chí mạng`;if(a.stun)s+=`, ${a.stun*100}% làm choáng`;if(a.dot)s+=`, gây chảy máu/trúng độc ${a.dot*100}% mỗi lượt (3 lượt)`;if(a.brk)s+=`, phá thủ ${a.brk*100}% (2 lượt)`;return s+'.'}

// Binh khí / giáp do Lò Rèn chế tạo
const WTY=[['kiem','Kiếm'],['dao','Đao'],['con','Côn'],['quyen','Thủ Sáo'],['am','Phi Tiêu']];
const WTYN=Object.fromEntries(WTY);
const MAT=['Thiết','Tinh Cương','Hàn Thiết','Huyền Thiết','Thần Binh'];
const ARMN=['Bố Y','Bì Giáp','Thiết Giáp','Nhuyễn Giáp','Kim Ti Giáp'];
const QUAL=[{n:'Thường',c:'#b8b2a2',m:1,p:60},{n:'Tốt',c:'#62c29e',m:1.25,p:28},{n:'Tinh',c:'#6fa8ef',m:1.55,p:10},{n:'Bảo',c:'#f0bf52',m:2,p:2}];

// Vùng đất hành tẩu: mỗi vùng 6 ải, ải cuối là trùm
const REG=[
 {n:'Thanh Khê Trấn',d:'Thị trấn ven sông, lưu manh hoành hành chợ phiên.',lv:1,foes:['Lưu manh','Côn đồ','Tay sai'],boss:'Hổ Đầu Trương',
  bg:{sky:['#9cc4de','#f1dfb4'],far:'#8fae9a',near:'#5e8a5c',gr:'#a8925f',gr2:'#8c7848'},art:['truongquyen','khaison','daho'],drop:['thanhphong','phihoang','daho']},
 {n:'Hắc Phong Lĩnh',d:'Núi đen gió dữ, sào huyệt sơn tặc.',lv:7,foes:['Sơn tặc','Cung thủ trại','Đầu mục'],boss:'Độc Nhãn Lang',
  bg:{sky:['#c9905e','#f3d29a'],far:'#6f5a4e',near:'#4b4038',gr:'#7a6448',gr2:'#5e4b36'},art:['khaison','daho','phihoang','lahan'],drop:['lahan','kimchung','luuvan']},
 {n:'Bích Thủy Hồ',d:'Hồ biếc mênh mông, thủy khấu chặn thuyền buôn.',lv:15,foes:['Thủy khấu','Ngư phủ thuê','Hải đạo'],boss:'Giao Long Vương',
  bg:{sky:['#6fb0c9','#d4eadf'],far:'#4f8a92',near:'#2f6a72',gr:'#7da38f',gr2:'#5a8572'},art:['luuvan','cuongphong','phihoang'],drop:['cuongphong','hoixuan','maihoa']},
 {n:'Vạn Độc Cốc',d:'Thung lũng sương độc, Ngũ Độc môn luyện cổ.',lv:25,foes:['Độc đồng','Xà nữ','Cổ sư'],boss:'Vạn Độc Lão Mẫu',
  bg:{sky:['#5b6b4a','#b9c48a'],far:'#3e4f36',near:'#2c3a28',gr:'#5d6a3f',gr2:'#46512f'},art:['maihoa','huyetanh','xichluyen'],drop:['thietsa','huyetanh','thaihu','xichluyen']},
 {n:'Băng Phách Sơn',d:'Tuyết phủ quanh năm, kiếm khách hàn băng ẩn tu.',lv:35,foes:['Băng cung đệ tử','Hàn kiếm khách','Tuyết sơn tăng'],boss:'Hàn Băng Thánh Nữ',
  bg:{sky:['#a9c1dc','#eef3f7'],far:'#c7d6e6',near:'#9fb4cc',gr:'#e6edf3',gr2:'#c5d1dd'},art:['truyphong','batphuong','chietmai'],drop:['truyphong','batphuong','vanhoa','chietmai']},
 {n:'Huyết Nguyệt Giáo',d:'Tổng đàn ma giáo dưới vầng trăng máu.',lv:47,foes:['Giáo đồ','Hộ pháp','Tử sĩ'],boss:'Huyết Nguyệt Giáo Chủ',
  bg:{sky:['#2a1020','#8a2b2b'],far:'#3a1a24',near:'#24121a',gr:'#4a2a2a',gr2:'#341c1e'},art:['thienco','badao','phason','huyetanh','quyhoa'],drop:['phason','thienco','badao','cuuchuyen']},
];
const STAGES=6;

// Môn phái đối thủ ở Lôi Đài (hạng 1 mạnh nhất)
const RIVN=['Vô Cực Môn','Thiên Ưng Bang','Hàn Sơn Phái','Tử Trúc Lâm','Ngũ Hành Tông','Phi Long Bảo','Lạc Hà Cốc','Kim Đao Môn','Hồng Liên Giáo','Bạch Hạc Phái','Thiết Kiếm Bang','Thanh Vân Môn'];

// Tên đệ tử
const HO=['Lâm','Tô','Vân','Đoàn','Mạc','Tạ','Bạch','Hàn','Lục','Phương','Diệp','Thẩm','Liễu','Tần','Cố','Hạ','Tiêu','Trác','Lăng','Mộ','Cát','Nhạc','Tống','Thôi'];
const TEN_M=['Phong','Hạo','Thiên','Kiệt','Vũ','Minh','Trường','Khải','Dật','Hiên','Tuấn','Bình','Thừa','Viễn','Sơn','Hùng','Lãng','Trạch','Kỳ','Nhiên','Duệ','Thạch'];
const TEN_F=['Nguyệt','Tuyết','Lan','Vân','Dao','Yên','Thanh','Linh','Nhi','Hà','Băng','Diệp','Uyển','Sương','Hoa','Ngọc','Tâm','Như'];
const DEM_M=['Tử','Vô','Kiếm','Văn','Thiếu','Bá','',''];
const DEM_F=['Thu','Mộng','Tiểu','Ngọc','Băng','',''];

// Nhiệm vụ chính tuyến: dẫn dắt người chơi từng bước
const QUEST=[
 ['Phân công 1 đệ tử ra Ruộng Lúa',S=>S.ds.some(d=>d.task==='ruong'),{bac:100}],
 ['Nâng Chính Sảnh lên cấp 2',S=>S.b.sanh>=2,{bac:250,thiet:20}],
 ['Thắng ải 1 ở Thanh Khê Trấn',S=>S.clr['0-0'],{bac:150,danh:10}],
 ['Chiêu mộ thêm 1 đệ tử',S=>S.st.recruit>=1,{bac:150,luong:80}],
 ['Nâng Luyện Võ Trường lên cấp 2',S=>S.b.vo>=2,{bac:120,luong:60}],
 ['Xây Lò Rèn',S=>S.b.lo>=1,{thiet:30,bac:100}],
 ['Rèn 1 món binh khí hoặc giáp',S=>S.st.craft>=1,{bac:200}],
 ['Xây Dược Viên',S=>S.b.duoc>=1,{duoc:20,bac:150}],
 ['Hạ trùm Hổ Đầu Trương (Thanh Khê Trấn)',S=>S.clr['0-5'],{bac:400,danh:30}],
 ['Có 6 đệ tử trong võ quán',S=>S.ds.length>=6,{luong:200,bac:200}],
 ['Nâng Chính Sảnh lên cấp 3',S=>S.b.sanh>=3,{bac:500,thiet:40}],
 ['Xây Tàng Kinh Các',S=>S.b.kinh>=1,{bac:300}],
 ['Lĩnh hội 1 môn võ công mới',S=>S.st.learn>=1,{duoc:40,bac:200}],
 ['Một đệ tử đột phá lên Tam Lưu',S=>S.ds.some(d=>d.re>=1),{bac:500,danh:30}],
 ['Phái đệ tử đi lịch luyện 1 lần',S=>S.st.disp>=1,{bac:300,luong:200}],
 ['Thắng 1 trận ở Lôi Đài',S=>S.st.lw>=1,{danh:40,bac:300}],
 ['Hạ trùm Độc Nhãn Lang (Hắc Phong Lĩnh)',S=>S.clr['1-5'],{bac:1000,danh:60,thiet:80}],
 ['Nâng Chính Sảnh lên cấp 5',S=>S.b.sanh>=5,{bac:1500,duoc:100}],
 ['Có 10 đệ tử trong võ quán',S=>S.ds.length>=10,{luong:600,bac:800}],
 ['Hạ trùm Giao Long Vương (Bích Thủy Hồ)',S=>S.clr['2-5'],{bac:2500,danh:100,thiet:150}],
 ['Một đệ tử đạt Nhất Lưu',S=>S.ds.some(d=>d.re>=3),{bac:3000,duoc:200}],
 ['Lọt vào top 5 Lôi Đài',S=>S.lei.rank<=5,{danh:150,bac:2000}],
 ['Hạ trùm Vạn Độc Lão Mẫu (Vạn Độc Cốc)',S=>S.clr['3-5'],{bac:6000,danh:200,thiet:300}],
 ['Nâng Chính Sảnh lên cấp 8',S=>S.b.sanh>=8,{bac:8000,duoc:400}],
 ['Hạ trùm Hàn Băng Thánh Nữ (Băng Phách Sơn)',S=>S.clr['4-5'],{bac:12000,danh:300}],
 ['Đứng đầu Lôi Đài',S=>S.lei.rank<=1,{danh:500,bac:10000}],
 ['Diệt Huyết Nguyệt Giáo Chủ, danh chấn thiên hạ',S=>S.clr['5-5'],{bac:30000,danh:1000}],
];

// Khách đến Sơn Môn
const VISIT={
 hiepkhach:{n:'Hiệp khách lang thang',d:'Một kẻ giang hồ phiêu bạt xin ở lại võ quán.'},
 thuongnhan:{n:'Thương nhân',d:'Gánh hàng rong có bí kíp và vật liệu hiếm.'},
 khieuchien:{n:'Kẻ khiêu chiến',d:'Một võ sĩ phái khác đến thách đấu tay đôi trước cổng.'},
 nandan:{n:'Nạn dân',d:'Gia đình chạy loạn xin chút lương thảo.'},
 caonhan:{n:'Cao nhân ẩn thế',d:'Lão nhân tóc bạc nguyện chỉ điểm cho một đệ tử, đổi lấy dược liệu.'},
};

// Trận pháp: 5 vị trí, mỗi vị trí một vai. T=Tiền phong (thủ cao, hút đòn), C=Trung quân (nhanh), H=Hậu vệ (đánh mạnh, ít bị nhắm)
const ROLE={T:{n:'Tiền phong',c:'#e0584a',d:'+20% thủ, hút phần lớn đòn đánh thường'},C:{n:'Trung quân',c:'#e8b955',d:'+10% tốc độ, vào trận có 20 nội lực'},H:{n:'Hậu vệ',c:'#6fa8ef',d:'+15% công, ít bị nhắm tới'}};
const TRAN={
 nhattu:{n:'Nhất Tự Trường Xà',req:1,ro:'TTCCH',b:{atk:.05},d:'Đội hình hàng dọc cơ bản, tiến thoái nhịp nhàng.'},
 tamtai:{n:'Tam Tài Trận',req:2,ro:'TCCHH',b:{hp:.08,atk:.04},d:'Thiên – Địa – Nhân hợp nhất, công thủ cân bằng.'},
 tutuong:{n:'Tứ Tượng Trận',req:3,ro:'TTTCH',b:{def:.1,hp:.06},d:'Bốn phương trấn giữ, tiền phong vững như núi.'},
 nguhanh:{n:'Ngũ Hành Trận',req:5,ro:'TCHCH',b:{atk:.06,def:.06,hp:.06,spd:.04},d:'Ngũ hành tương sinh, đủ 5 người thì uy lực tăng gấp rưỡi.',full:1.5},
 batquai:{n:'Bát Quái Trận',req:7,ro:'TCCHH',b:{dg:6,cr:8,spd:.06},d:'Biến hóa khôn lường, địch khó đánh trúng.'},
 thiencuong:{n:'Thiên Cương Bắc Đẩu Trận',req:9,ro:'TTCHH',b:{atk:.1,def:.1,hp:.1,spd:.05,cr:5},d:'Trận pháp tối thượng, bảy sao hợp lực.'},
};
const TRANK=Object.keys(TRAN);

// Tên đệ tử lấy từ nhân vật trong tiểu thuyết Kim Dung, Cổ Long. Nhân vật càng lừng danh, độ hiếm càng cao. "*" = nữ.
const NAMES=[
 'Lục Đại Hữu,Lao Đức Nặc,Lương Phát,Thi Đái Tử,Đào Căn Tiên,Đào Cán Tiên,Đào Chi Tiên,Đào Diệp Tiên,Đào Hoa Tiên,Đào Thực Tiên,Kha Trấn Ác,Chu Thông,Hàn Bảo Câu,Nam Hy Nhân,Trương A Sinh,Toàn Kim Phát,Hàn Tiểu Oánh*,Song Nhi*,Lục Quan Anh,Trình Dao Ca*,Doãn Khắc Tây,Bình Nhất Chỉ,Thiết Truyền Giáp,Tống Điềm Nhi*,Lý Hồng Tụ*,Hắc Trân Châu*,Bạch Thế Kính,Tần Hồng Miên*,Cam Bảo Bảo*,Nghi Hòa*,Tiểu Thúy*,Mã Quang Tá,Hoàng Chân',
 'Trình Anh*,Lục Vô Song*,Gia Luật Tề,Quách Phù*,Võ Tu Văn,Võ Đôn Nho,Tống Thanh Thư,Du Liên Châu,Trương Thúy Sơn,Ân Lê Đình,Nhạc Linh San*,Điền Bá Quang,Nghi Lâm*,Mộc Uyển Thanh*,Chung Linh*,A Tử*,Bao Bất Đồng,Phong Ba Ác,Tiểu Chiêu*,Ân Ly*,Tôn Tiểu Hồng*,Cao Á Nam*,Hồ Thiết Hoa,Cơ Băng Nhạn,Tô Dung Dung*,Thượng Quan Phi Yến*,Tư Không Trích Tinh,Long Khiếu Vân,Lâm Tiên Nhi*,Lam Phượng Hoàng*,Hướng Vấn Thiên,Đinh Điển,Lục Thừa Phong,Hoa Tranh*,Thiết Tâm Lan*',
 'Chu Chỉ Nhược*,Triệu Mẫn*,Nhậm Doanh Doanh*,Vương Ngữ Yên*,A Châu*,Mộ Dung Phục,Hoa Mãn Lâu,Phó Hồng Tuyết,Diệp Khai,A Phi,Tiểu Ngư Nhi,Hoa Vô Khuyết,Thẩm Lãng,Quách Tương*,Trần Gia Lạc,Viên Thừa Chí,Hồ Phỉ,Địch Vân,Thạch Phá Thiên,Lâm Bình Chi,Chu Bá Thông,Kinh Vô Mệnh,Thượng Quan Kim Hồng,Hoắc Thanh Đồng*,Hương Hương Công Chúa*,Lý Mạc Sầu*,Mai Siêu Phong*,Thiên Sơn Đồng Lão*,Âu Dương Khắc,Đoàn Chính Thuần',
 'Quách Tĩnh,Hoàng Dung*,Dương Quá,Tiểu Long Nữ*,Trương Vô Kỵ,Lệnh Hồ Xung,Kiều Phong,Đoàn Dự,Hư Trúc,Lý Tầm Hoan,Lục Tiểu Phụng,Sở Lưu Hương,Tây Môn Xuy Tuyết,Diệp Cô Thành,Yến Nam Thiên,Phong Thanh Dương,Hồng Thất Công,Hoàng Dược Sư,Trương Tam Phong,Vương Trùng Dương,Nhất Đăng Đại Sư,Âu Dương Phong,Đông Phương Bất Bại*'
].map(t=>t.split(',').map(x=>({n:x.replace('*',''),g:x.endsWith('*')?'f':'m'})));

// Tuyệt kỹ mang theo khi gia nhập (chiêu chính trước, nội công sau). Bí kíp được cất vào Tàng Kinh Các.
const SIGA={'Quách Tĩnh':'phason,cuuam','Hoàng Dung':'batphuong,dangchi','Dương Quá':'anhien,cuuam','Tiểu Long Nữ':'luuvan,cuuam','Trương Vô Kỵ':'thaicuc,cuuchuyen,canhkhon',
 'Lệnh Hồ Xung':'docco,dichcan','Kiều Phong':'phason','Đoàn Dự':'thienco,bacminh,langba','Hư Trúc':'chietmai,bacminh','Lý Tầm Hoan':'phidao','Lục Tiểu Phụng':'linhte,langba',
 'Sở Lưu Hương':'dangchi,langba','Tây Môn Xuy Tuyết':'docco','Diệp Cô Thành':'thienngoai','Yến Nam Thiên':'thienngoai,dichcan','Phong Thanh Dương':'docco,dichcan',
 'Hồng Thất Công':'phason,batphuong','Hoàng Dược Sư':'dangchi,chietmai','Trương Tam Phong':'thaicuc,cuuchuyen','Vương Trùng Dương':'thanhphong,tienthien','Nhất Đăng Đại Sư':'hoixuan,tienthien',
 'Âu Dương Phong':'cappha,cuuam','Đông Phương Bất Bại':'quyhoa,langba','Chu Chỉ Nhược':'thietsa,cuuam','Triệu Mẫn':'cuongphong','Nhậm Doanh Doanh':'maihoa','Vương Ngữ Yên':'hoixuan,langba',
 'Mộ Dung Phục':'kimxa,daudoi','Phó Hồng Tuyết':'badao','Diệp Khai':'phidao','A Phi':'truyphong','Tiểu Ngư Nhi':'lahan,dihoa','Hoa Vô Khuyết':'chietmai,dihoa','Thẩm Lãng':'luuvan',
 'Trần Gia Lạc':'chietmai','Viên Thừa Chí':'kimxa','Hồ Phỉ':'cuongphong','Địch Vân':'huyetanh,vanhoa','Lâm Bình Chi':'truyphong','Chu Bá Thông':'lahan,cuuam','Kinh Vô Mệnh':'truyphong',
 'Thượng Quan Kim Hồng':'batphuong','Lý Mạc Sầu':'xichluyen','Mai Siêu Phong':'thietsa','Thiên Sơn Đồng Lão':'chietmai,bacminh','Âu Dương Khắc':'maihoa','Đoàn Chính Thuần':'hoixuan',
 'Hương Hương Công Chúa':'hoixuan','Hoắc Thanh Đồng':'luuvan','A Châu':'lahan','Quách Tương':'lahan','Thạch Phá Thiên':'lahan,tienthien',
 'Nghi Lâm':'hoixuan','Điền Bá Quang':'khaison','Tôn Tiểu Hồng':'maihoa','Cơ Băng Nhạn':'thanhphong','Hồ Thiết Hoa':'truongquyen','Tư Không Trích Tinh':'phihoang','Lam Phượng Hoàng':'maihoa',
 'Hướng Vấn Thiên':'khaison','Nhạc Linh San':'thanhphong','Mộc Uyển Thanh':'phihoang','Trương Thúy Sơn':'thanhphong','Du Liên Châu':'truongquyen','Gia Luật Tề':'truongquyen','Lục Vô Song':'thanhphong',
 'Kha Trấn Ác':'daho','Song Nhi':'thanhphong','Bình Nhất Chỉ':'hoixuan'};
const HLOOK={'Hư Trúc':{hs:'bald',rc:'#8b5b3b',rc2:'#c58e3c'},'Nhất Đăng Đại Sư':{hs:'bald',rc:'#c58e3c',rc2:'#a1423c'},'Tiểu Long Nữ':{rc:'#ecebe4',rc2:'#c9d6e6',hs:'long'},
 'Đông Phương Bất Bại':{rc:'#b0303a',rc2:'#e0b14a',hs:'bun'},'Hồng Thất Công':{rc:'#7a6a4a',rc2:'#5b7b3b',hs:'band',hc:'#8e8e96'},'Hoàng Dược Sư':{rc:'#3f8b6b',rc2:'#e4ddc9'},
 'Trương Tam Phong':{rc:'#e4ddc9',rc2:'#2b3b4b',hc:'#d8d8dc',hs:'bun'},'Vương Trùng Dương':{rc:'#e4ddc9',rc2:'#3f6f9f',hs:'bun'},'Âu Dương Phong':{rc:'#ecebe4',rc2:'#4b4c56',hc:'#8e8e96'},
 'Phong Thanh Dương':{rc:'#4b4c56',rc2:'#ecebe4',hc:'#d8d8dc'},'Tây Môn Xuy Tuyết':{rc:'#f2f2ee',rc2:'#d0d0d8',hs:'long'},'Diệp Cô Thành':{rc:'#f2f2ee',rc2:'#e0b14a',hs:'bun'},
 'Kiều Phong':{rc:'#5b4b3b',rc2:'#2b2733',hs:'band'},'Hoàng Dung':{rc:'#5fae62',rc2:'#e4ddc9',hs:'buns'},'Quách Tĩnh':{rc:'#3f6f9f',rc2:'#8b5b3b',hs:'bun'},
 'Lệnh Hồ Xung':{rc:'#3f8b6b',rc2:'#c58e3c',hs:'band'},'Lục Tiểu Phụng':{rc:'#a1423c',rc2:'#e0b14a'},'Lý Tầm Hoan':{rc:'#4b4c56',rc2:'#a1423c',hs:'short'},
 'Sở Lưu Hương':{rc:'#6b4c9f',rc2:'#e4ddc9'},'Đoàn Dự':{rc:'#e4ddc9',rc2:'#3f6f9f',hs:'bun'},'Trương Vô Kỵ':{rc:'#a1423c',rc2:'#2b3b4b'},'Dương Quá':{rc:'#4b4c56',rc2:'#2b3b4b',hs:'long'},
 'Nghi Lâm':{hs:'veil',rc:'#8e8e96',rc2:'#c9c9cf'},'Lý Mạc Sầu':{rc:'#b8862e',rc2:'#e4ddc9'},'Chu Chỉ Nhược':{rc:'#7a7a86',rc2:'#e4ddc9'},'Triệu Mẫn':{rc:'#a1423c',rc2:'#e0b14a'}};
