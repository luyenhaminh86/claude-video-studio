/* ---- HƯỚNG DẪN TÂN THỦ & TRỢ GIÚP "?" ---- */
/* Mỗi bước: t nội dung, hl phần tử cần nhấn mạnh, ok điều kiện tự sang bước sau */
const TUT=[
 {t:'Chào mừng tới <b>Giang Hồ Bố Trận</b>! Trước hết, hãy xem đội hình: chạm tab <b>Bố trận</b>.',hl:'[data-tab="team"]',ok:()=>tab==='team'},
 {t:'<b>Hàng trước</b> chịu đòn trước, <b>hàng sau</b> an toàn hơn. Quyền sư, kiếm khách nên đứng trước; ám khí, lang y đứng sau. Xong thì sang tab <b>Giang hồ</b>.',hl:'[data-tab="map"]',ok:()=>tab==='map'},
 {t:'Chọn ải <b>1-1</b> rồi bấm <b>Xuất chiến</b>.',hl:'[data-go]',ok:()=>!!B||S.cleared>=0},
 {t:'Trong trận, thanh <b style="color:#4aa8ff">xanh</b> dưới tên là nội lực. Đủ nội lực, hiệp khách tự tung chiêu (hoặc tắt <b>Chiêu thức tự động</b> rồi chạm thẻ hiệp khách để tự ra chiêu).',hl:'#skills',ok:()=>!B&&S.cleared>=0,battle:true},
 {t:'Thắng trận sẽ rơi <b>tàn quyển võ công</b>. Vào tab <b>Võ công</b> xem nào.',hl:'[data-tab="arts"]',ok:()=>tab==='arts'},
 {t:'Môn có viền <b style="color:#2a8a3a">xanh</b> là đã đủ tàn quyển: chạm vào rồi bấm <b>Lĩnh ngộ</b>. Có thể bạn đã đủ cho <b>Kim Chung Tráo</b> (mục Nội công) hoặc <b>Ngọc Phong Châm</b>. Sau đó vào <b>Hiệp khách → Võ học</b> để gắn võ công.',hl:'.at.up,[data-art]',ok:()=>tab==='heroes'||Object.values(S.arts).filter(a=>a.t).length>4},
 {t:'Ở trang <b>Hiệp khách</b>: mục <b>Võ học</b> để gắn môn đã lĩnh ngộ, mục <b>Bồi dưỡng</b> để thăng cấp. Rồi đánh tiếp ải <b>1-2</b>.',hl:'[data-tab="heroes"]',ok:()=>S.cleared>=1},
 {t:'Thắng trận còn có <b>chân khí</b>. Vào <b>Tu luyện</b> và bấm <b>Đả thông huyệt</b> — mỗi huyệt tăng thuộc tính cho cả đội.',hl:'[data-tab="train"]',ok:()=>S.mer>=1},
 {t:'Tuyệt vời! Bạn đã biết bố trận, dùng chiêu, học võ và đả thông kinh mạch. Hãy vượt ải <b>1-3</b>. Mỗi màn hình đều có nút <b>?</b> giải thích chi tiết. Chúc thuận buồm xuôi gió!',hl:'[data-tab="map"]',ok:()=>S.cleared>=2}];
function tutDo(){let box=document.getElementById('tut');document.querySelectorAll('.tut-hl').forEach(e=>e.classList.remove('tut-hl'));
 if(S.tut===undefined||(S.tut===0&&S.cleared>=2))S.tut=99;
 while(S.tut<TUT.length&&TUT[S.tut].ok()&&!(TUT[S.tut].battle&&B)){S.tut++;save()}
 if(S.tut>=TUT.length){if(box)box.remove();return}
 const st=TUT[S.tut];if(!box){box=document.createElement('div');box.id='tut';box.setAttribute('role','status');document.body.appendChild(box)}
 box.innerHTML=`<b>Hướng dẫn ${S.tut+1}/${TUT.length}</b><p>${st.t}</p><div class="row"><button data-tutnext>Đã hiểu</button><button data-tutskip>Bỏ qua hướng dẫn</button></div>`;
 const hl=document.querySelector(st.hl);if(hl)hl.classList.add('tut-hl')}
document.addEventListener('click',e=>{const b=e.target.closest('#tut button');if(!b)return;e.stopPropagation();if(b.dataset.tutskip!==undefined)S.tut=99;else S.tut++;save();tutDo()},true);
setInterval(()=>{if(S.tut!==undefined&&S.tut<TUT.length)tutDo()},1500);
/* Trợ giúp từng màn hình */
const HELP={
 map:['Giang hồ','Mỗi chương 6 ải, ải thứ 6 là trùm. Lực chiến xanh nghĩa là đội bạn mạnh hơn địch.','Thắng ải nhận vàng, chân khí, tàn quyển, trang bị và dược liệu; lần đầu còn được ngọc. Thắng ải thường có 30% gặp kỳ ngộ.','Hạ trùm mở ải tinh anh (địch ×1,8) với 3 sao: thắng, không ai gục, thắng trong 30 giây.','Danh vọng chính/tà thay đổi qua kỳ ngộ: ≥30 thì không học được tà công, ≤−30 thì Phật/Đạo môn không truyền võ.'],
 team:['Bố trận','Tối đa 5 người, 6 ô: 3 hàng trước, 3 hàng sau. Địch đánh hàng trước trước; hàng sau chỉ bị đánh khi hàng trước gục (trừ chiêu đánh nhiều người).','Chiến thuật: Công (+15% sát thương, −8% phòng thủ), Thủ (+14% phòng thủ, +10% đỡ đòn), Hộ (lang y hồi máu sớm và mạnh hơn).','Trận pháp: chọn ở mục Trận pháp. Cả đội được cộng chỉ số, người đứng ở trận nhãn ◎ được cộng thêm. Mở trận mới khi qua ải, nâng cấp bằng vàng. Có trận cần đủ người hoặc đúng môn phái ở trận nhãn.','Hai người mang hai chiêu tương hợp sẽ mở hợp kích. Trang phục và mũ cho biết môn phái của từng người.'],
 heroes:['Hiệp khách','Sinh lực, ngoại công, nội công, thân pháp, độ bền liên quan nhau: thân pháp cao né đòn ngoại công tốt, nội công cao hóa giải đòn nội công.','Thăng cấp tốn vàng; đột phá cảnh giới cần cấp, sao, chân khí và vàng. Mảnh hồn (từ chiêu mộ trùng) để lên sao; 5 sao thì thức tỉnh.','Truyền công: hiệp khách không ra trận trả lại 80% công lực cho người khác.','Trang bị 8 món: vũ khí, mũ, áo, bao tay, giày, ngọc bội, nhẫn, vòng cổ. Mỗi ô có chỉ số chính và đặc tính riêng (vũ khí bạo kích, mũ kháng hiệu ứng, áo đỡ đòn, bao tay hút máu, giày né tránh, ngọc bội hồi nội lực, nhẫn hóa giải nội công, vòng cổ hồi máu). Phẩm và bậc càng cao càng mạnh; không cường hóa được. Đủ bộ có hiệu ứng.'],
 arts:['Võ công','Chiêu thức tốn nội lực trong trận; nội công và khinh công là bị động.','Mỗi tầng chiêu mạnh thêm 12%; tầng 5 và 10 có hiệu ứng mốc. Cùng môn phái với hiệp khách thì mạnh thêm 30%.','Hợp kích: hai người cùng đội mang hai chiêu tương hợp, hoặc một người mang nội công hợp với chiêu.'],
 train:['Tu luyện','Đả thông huyệt bằng chân khí; huyệt cuối mỗi kinh là xung quan, có thể thất bại. Thất bại liên tiếp có nguy cơ tẩu hỏa nhập ma (−15% thuộc tính 30 phút).','Đả tọa: chạm đúng lúc chấm đỏ trong cung vàng. Học nội công các phái để mở kiểu nhịp mới.','Lò luyện đan dùng dược liệu; đan giúp tăng nội công, hồi máu trong trận, hỗ trợ xung quan.','Bế quan: rời game vẫn tích lũy tối đa 8 giờ; chọn 2 hiệp khách bế quan riêng để lên cấp.'],
 gacha:['Chiêu mộ','Dùng Chiêu Mộ Lệnh (tặng 1000 lệnh lúc bắt đầu) hoặc ngọc để mời hiệp khách. Trùng người thì nhận 10 mảnh hồn để lên sao.'],
 act:['Hoạt động','Điểm danh mỗi ngày, làm 5 nhiệm vụ ngày nhận ngọc.','Luận kiếm: thách đấu đội trên mình tối đa 5 hạng; thưởng theo hạng mỗi ngày; xếp đội phòng thủ để giữ hạng.','Phó bản đổi theo thứ trong tuần; boss thế giới cộng dồn sát thương cả tuần. Lượt đánh hồi theo giờ thực.','Thành tựu cho ngọc và danh hiệu.']};
/* Nút ? nằm trên thanh tài nguyên; tiêu đề tab trong bảng ẩn đi (thanh tab dưới đáy đã cho biết đang ở đâu) */
function helpBtn(){const r=document.getElementById('res'),h=panel.querySelector('h2');r.querySelectorAll('.hq').forEach(e=>e.remove());if(h&&!B)h.classList.add('vh');if(HELP[tab]&&!B)r.insertAdjacentHTML('beforeend',`<button class="hq" data-help="${tab}" aria-label="Giải thích màn hình ${HELP[tab][0]}">?</button>`)}
function helpShow(k){const H=HELP[k];let d=document.getElementById('help');if(!d){d=document.createElement('div');d.id='help';d.setAttribute('role','dialog');document.body.appendChild(d)}
 d.innerHTML=`<div><h3>${H[0]}</h3>${H.slice(1).map(p=>`<p>${p}</p>`).join('')}<button class="pri" data-helpx>Đóng</button></div>`;d.style.display='flex'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-help],[data-helpx]');if(b){e.stopPropagation();if(b.dataset.help)helpShow(b.dataset.help);else document.getElementById('help').style.display='none'}
 else if(e.target.id==='help')e.target.style.display='none'},true);
