# Thiên Hạ Võ Quán

Game kiếm hiệp pixel, chơi offline: xây dựng và quản lý võ quán, thu nhận đệ tử là các nhân vật trong tiểu thuyết Kim Dung và Cổ Long, bố trận 5 người rồi hành tẩu giang hồ.

- **Sơn Trang**: bản đồ võ quán. Bấm vào công trình để xây, nâng cấp và phân người làm việc. Tài nguyên vẫn sinh ra khi tắt game (tối đa 8 giờ).
- **Đệ Tử**: chiêu mộ ở Chính Sảnh, hoặc gặp hiệp khách ghé Sơn Môn. Nhân vật lừng danh mang theo tuyệt kỹ riêng, ví dụ Kiều Phong với Hàng Long Thập Bát Chưởng, Lý Tầm Hoan với Tiểu Lý Phi Đao.
- **Bố trận**: đội hình 5 vị trí (Tiền phong, Trung quân, Hậu vệ) và 6 trận pháp, từ Nhất Tự Trường Xà tới Thiên Cương Bắc Đẩu Trận. Mỗi trận pháp lên được 5 tầng.
- **Hành Tẩu**: 6 vùng đất, mỗi vùng 6 ải. Trận đánh tự động. Có lịch luyện để phái đệ tử đi xa nhận chiến lợi phẩm.
- **Lôi Đài**: leo hạng với 12 môn phái, nhận thưởng mỗi ngày.

## Chạy và phát triển

```bash
node build.mjs     # gộp src/ thành index.html
npm test           # kiểm tra luật chơi
node tools/bot.mjs 30   # bot chơi thử 30 giờ để cân bằng
```

Mở `index.html` bằng trình duyệt là chơi được, không cần mạng. Bản Android nằm trong `android-app/`.
