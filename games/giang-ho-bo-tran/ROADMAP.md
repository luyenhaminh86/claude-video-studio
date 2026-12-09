# Giang Hồ Bố Trận — Kế hoạch công việc

Mỗi đầu mục làm riêng một lượt. Xong mục nào thì đánh dấu `[x]` và ghi ngày.

Độ lớn công việc: **S** là vài giờ, **M** là một buổi, **L** là nhiều buổi.

---

## Giai đoạn 1 — Nền móng (nên làm trước)

### 1. Tách code thành nhiều file — M — ✅ xong 09/12/2026
Toàn bộ game hiện nằm trong một file `index.html` khoảng 500 dòng, càng thêm tính năng càng khó sửa.
- [x] Tách thành các file riêng: `data/` (hiệp khách, võ công, ải), `combat.js`, `ui.js`, `render.js`, `save.js`
- [x] Thêm bước build gộp lại thành một file HTML duy nhất để vẫn chơi được offline
- [x] Viết test tự động cho công thức sát thương, né, đỡ, kháng

**Xong khi:** game chạy y hệt bản hiện tại và lệnh build ra được một file HTML.

### 2. Sao lưu và chuyển tiến trình — S — ✅ xong 09/12/2026
Tiến trình đang lưu riêng trong từng trình duyệt, đổi máy là mất.
- [x] Nút "Xuất mã lưu": tạo một chuỗi để chép hoặc gửi đi
- [x] Nút "Nhập mã lưu": dán chuỗi vào để khôi phục, có kiểm tra mã hỏng
- [x] Tự sao lưu dự phòng 3 bản gần nhất

**Xong khi:** chép tiến trình từ máy tính sang điện thoại được.

### 3. Đóng gói APK Android — M
- [x] Đóng gói bằng Capacitor: biểu tượng pixel, màn hình chờ, khóa màn hình dọc
- [x] Chạy offline hoàn toàn, nút Back của Android hoạt động đúng
- [x] Xuất file `.apk` để cài trực tiếp

**Xong khi:** cài được APK trên điện thoại, tắt mạng vẫn chơi được.

Cách lấy APK: xem [android-app/README.md](android-app/README.md). GitHub Actions tự build sau mỗi lần đẩy code. Còn chờ bạn cài thử trên điện thoại thật.

### 4. Giao diện điện thoại — M ✅ xong 09/12/2026
- [x] Bố cục riêng cho màn hình dọc: màn trận đấu cố định ở trên, bảng điều khiển cuộn ở dưới
- [x] Thanh tab chuyển xuống đáy màn hình, nút to dễ bấm bằng ngón cái
- [x] Chữ trên màn trận đấu (sát thương, tên chiêu) to hơn trên màn nhỏ

**Xong khi:** chơi thoải mái bằng một tay trên màn hình 6 inch.

---

## Giai đoạn 2 — Chiến đấu

### 5. Cân bằng độ khó và kinh tế — M ✅ xong 09/12/2026
- [x] Viết script tự mô phỏng hàng nghìn trận để đo tỉ lệ thắng từng ải theo cấp đội hình
- [x] Chỉnh đường tăng trưởng của kẻ địch, giá thăng cấp, lượng vàng và chân khí nhận được
- [x] Mục tiêu: qua mỗi chương mất khoảng 1–2 giờ chơi, không phải cày quá 5 lần cho một ải

**Xong khi:** có bảng số liệu tỉ lệ thắng từng ải, đường cong độ khó hợp lý.

Kết quả: [docs/can-bang.md](docs/can-bang.md). Bot mất 18 / 51 / 105 / 123 phút cho mỗi chương, mỗi ải đánh tối đa khoảng 2,5 lần.

### 6. Hiệu ứng riêng cho từng chiêu thức — L ✅ xong 09/12/2026
- [x] Mỗi chiêu có hoạt ảnh pixel riêng, ví dụ: Hàng Long (rồng vàng lao qua), Lục Mạch (6 tia sáng), Độc Cô (vệt kiếm nhanh), Hàn Băng (băng tinh)
- [x] Rung màn hình, chớp sáng, âm thanh riêng theo độ mạnh của chiêu
- [x] Biểu tượng trạng thái trên đầu nhân vật: điểm huyệt, độc, băng, khiên, phản kích

**Xong khi:** nhìn hiệu ứng là nhận ra chiêu nào mà không cần đọc chữ.

### 7. Nhật ký trận đấu và thống kê — S ✅ xong 09/12/2026
- [x] Bảng nhật ký từng lượt: ai đánh ai, chiêu gì, né, đỡ, bạo kích
- [x] Thống kê cuối trận: sát thương gây ra, nhận vào, hồi máu của từng người
- [x] Gợi ý: "Đội bạn bị né 40% đòn — hãy tăng thân pháp"

**Xong khi:** thua trận là biết ngay vì sao thua.

### Bổ sung ngoài kế hoạch ✅ 09/12/2026
- [x] Thân pháp cao → né đòn ngoại công nhiều hơn (đòn nội công chỉ né được một nửa)
- [x] Nội công cao → hóa giải đòn nội công (giảm nửa sát thương, tối đa 40%, giống độ bền đỡ đòn ngoại công)

### 8. AI kẻ địch và chiến thuật đội hình — M ✅ xong 09/12/2026
- [x] Kẻ địch chọn mục tiêu thông minh: ám khí nhắm người máu thấp, trùm dùng chiêu theo giai đoạn máu
- [x] Cho người chơi chọn chiến thuật cho từng hiệp khách: tấn công, phòng thủ, hỗ trợ
- [x] Hiệu ứng vị trí: đứng cạnh nhau được hỗ trợ, ví dụ lang y hàng sau che chắn cho cùng hàng

**Xong khi:** đổi đội hình và chiến thuật thấy rõ kết quả trận thay đổi.

Đo ở ải 1-5 với đội 3 người cấp 20 (400 trận mỗi cách): mặc định 62% thắng, cả đội tấn công 43%, quyền sư phòng thủ 73%, lang y đứng hàng trước 40%, chỉ một người hàng trước 30%.

---

## Giai đoạn 3 — Nhân vật và võ công

### 9. Trang bị — L ✅ xong 09/12/2026
- [x] 4 ô trang bị: vũ khí, y phục, hài, ngọc bội; mỗi món có phẩm chất và thuộc tính phụ ngẫu nhiên
- [x] Rơi từ ải và trùm; cường hóa bằng vàng; phân giải đồ thừa lấy nguyên liệu
- [x] Bộ trang bị: mặc đủ món cùng bộ có thêm hiệu ứng

**Xong khi:** trang bị là nguồn sức mạnh thứ ba bên cạnh cấp độ và võ công.

### 10. Hợp kích võ công — M
- [x] Hai hiệp khách dùng hai môn hợp nhau đứng cùng đội thì mở chiêu hợp kích, ví dụ Ngọc Nữ Tố Tâm Kiếm + Toàn Chân Kiếm Pháp thành Song Kiếm Hợp Bích
- [x] Môn nội công và chiêu thức hợp nhau thì có thêm hiệu ứng, ví dụ Cửu Dương + Thái Cực Quyền
- [x] Trang Võ công có danh sách hợp kích đã khám phá và chưa khám phá

**Xong khi:** có ít nhất 8 tổ hợp hợp kích, mỗi tổ hợp có hiệu ứng riêng.

### 11. Thêm võ công và chỉnh chiêu hiện có — M
- [x] Thêm khoảng 15 môn của các phái chưa có như Nga Mi, Côn Lôn, Tinh Túc (danh sách do Claude chọn, chờ bạn duyệt: xem docs/suc-manh-chieu.txt)
- [x] Mỗi môn thêm hiệu ứng ở các mốc tầng 5 và tầng 10
- [x] Rà lại độ mạnh từng chiêu theo số liệu mô phỏng ở mục 5

**Xong khi:** mỗi lối đánh có ít nhất 3 lựa chọn chiêu thức đáng dùng.

### 12. Truyền công và thức tỉnh — M
- [x] Truyền công: đem hiệp khách thừa nạp vào người chính để lấy kinh nghiệm
- [x] Thức tỉnh khi đạt 5 sao: đổi màu áo, mở thiên phú riêng của từng hiệp khách
- [x] Mỗi hiệp khách có thiên phú riêng, ví dụ Cao Tiểu Hổ đánh thường +20% khi máu thấp

**Xong khi:** mỗi hiệp khách có cá tính chiến đấu riêng.

### 13. Thêm hiệp khách và đồ họa nhân vật — L
- [x] Thêm 12 hiệp khách mới, mỗi người có tiểu sử ngắn
- [x] Sprite chibi pixel có hoạt ảnh đứng, đánh, trúng đòn, gục
- [x] Trang chân dung lớn trong màn Hiệp khách

**Xong khi:** 24 hiệp khách, mỗi người có hoạt ảnh riêng.

---

## Giai đoạn 4 — Tu luyện sâu

### 14. Kỳ kinh bát mạch — M
- [x] Sau thập nhị kinh mạch, mở Nhâm mạch và Đốc mạch (tiểu chu thiên), rồi bát mạch còn lại (đại chu thiên)
- [x] Tẩu hỏa nhập ma: xung quan thất bại nhiều lần có thể bị giảm thuộc tính tạm thời
- [x] Đồ hình kinh mạch có hoạt ảnh khí chạy theo đường kinh

**Xong khi:** tu luyện có mục tiêu dài hạn sau khi xong 96 huyệt.

### 15. Đan dược và luyện đan — M
- [x] Các loại đan: Đại Hoàn Đan (tăng nội công), Tiểu Hoàn Đan, Hộ Tâm Đan (dùng trong trận)
- [x] Lò luyện đan: dùng dược liệu rơi từ ải, thời gian luyện, tỉ lệ thành công
- [x] Đan dược hỗ trợ xung quan, giảm nguy cơ tẩu hỏa

**Xong khi:** có vòng lặp thu thập dược liệu → luyện đan → tu luyện.

### 16. Bế quan và đả tọa nâng cao — S
- [x] Chọn hiệp khách bế quan riêng để lấy kinh nghiệm khi offline
- [x] Đả tọa có nhiều kiểu nhịp tương ứng các tâm pháp
- [x] Thông báo khi tâm cảnh đầy (bản APK)

**Xong khi:** người chơi có lý do quay lại game mỗi ngày.

---

## Giai đoạn 5 — Nội dung và lối chơi

### 17. Thêm chương và cốt truyện — L
- [x] Thêm 4 chương mới, mỗi chương có cảnh nền pixel và trùm riêng
- [x] Hội thoại ngắn trước trận trùm, cốt truyện xuyên suốt về đội hiệp khách
- [x] Ải độ khó cao: mở sau khi qua chương, 3 sao theo điều kiện (không ai gục, thắng dưới 30 giây...)

**Xong khi:** 8 chương, có cốt truyện đọc được từ đầu đến cuối.

### 18. Kỳ ngộ — M
- [ ] Sự kiện ngẫu nhiên khi vượt ải: gặp cao nhân, nhặt bí kíp, cứu người, bị phục kích
- [ ] Lựa chọn có hậu quả: giúp đỡ được hảo cảm môn phái, cướp đoạt được vàng nhưng mất danh vọng
- [ ] Hệ thống danh vọng chính tà ảnh hưởng đến võ công có thể học

**Xong khi:** có ít nhất 20 sự kiện kỳ ngộ.

### 19. Luận kiếm (đấu trường) — M
- [ ] Đấu với các đội hình AI dựng sẵn có thứ hạng
- [ ] Leo hạng nhận ngọc và danh hiệu mỗi ngày
- [ ] Phòng thủ: tự xếp đội phòng thủ để đội AI khác thách đấu

**Xong khi:** có bảng xếp hạng 100 bậc với phần thưởng theo hạng.

### 20. Phó bản ngày và boss thế giới — M
- [ ] Mỗi ngày một phó bản riêng: vàng, chân khí, tàn quyển, nguyên liệu
- [ ] Boss thế giới: đánh nhiều lượt, cộng dồn sát thương, thưởng theo mốc
- [ ] Giới hạn lượt mỗi ngày, hồi theo giờ thực

**Xong khi:** có hoạt động hằng ngày ngoài việc đi ải.

### 21. Nhiệm vụ ngày và thành tựu — S
- [ ] 5 nhiệm vụ mỗi ngày (đánh 3 ải, đả tọa 2 lần, tăng tầng 1 võ công...)
- [ ] Thành tựu lâu dài có danh hiệu
- [ ] Điểm danh 7 ngày

**Xong khi:** có danh sách việc cần làm mỗi lần mở game.

---

## Giai đoạn 6 — Hoàn thiện

### 22. Hướng dẫn người mới — S
- [ ] Hướng dẫn từng bước ở 3 ải đầu: bố trận, dùng chiêu, học võ, đả thông huyệt
- [ ] Biểu tượng "?" giải thích ở mỗi màn hình

### 23. Âm thanh và nhạc nền — M
- [ ] Nhạc nền 8-bit riêng cho doanh trại, trận đánh, trùm (tạo bằng code, không cần file nhạc)
- [ ] Âm thanh riêng cho từng loại chiêu
- [ ] Chỉnh âm lượng nhạc và hiệu ứng riêng

### 24. Kiểm thử và sửa lỗi tổng thể — M
- [ ] Chạy thử trên nhiều điện thoại và trình duyệt
- [ ] Kiểm tra lưu, tải và chuyển dữ liệu giữa các phiên bản
- [ ] Đo hiệu năng trên máy yếu

---

## Thứ tự đề xuất

1 → 2 → 5 → 7 → 3 → 4, sau đó chọn tùy ý trong giai đoạn 3–5, cuối cùng là giai đoạn 6.

Lý do: tách code (1) giúp các mục sau làm nhanh và ít lỗi; cân bằng (5) và nhật ký trận (7) giúp mọi thay đổi sau này đo được bằng số liệu.
