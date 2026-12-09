# Giang Hồ Bố Trận

Game kiếm hiệp bố trận phong cách pixel, chạy offline trong trình duyệt.

- **Chơi:** mở `index.html` bằng trình duyệt. Đây là file được build từ `src/`, không sửa trực tiếp.
- **Sửa code:** sửa trong `src/`, rồi chạy `node build.mjs` để tạo lại `index.html`.
- **Kiểm thử:** `npm test` (hoặc `node --test test/*.test.mjs`).
- **Mô phỏng cân bằng:** `node tools/balance-sim.mjs 10` cho bot tự chơi hết game rồi in bảng tỉ lệ thắng và thời gian từng ải. Xem [docs/can-bang.md](docs/can-bang.md).
- **Bản Android:** xem [android-app/README.md](android-app/README.md). GitHub Actions tự build APK.
- **Kiểm tra đã build chưa:** `node build.mjs --check`.
- **Kế hoạch công việc:** xem `ROADMAP.md`.

## Cấu trúc `src/`

| File | Nội dung |
|---|---|
| `index.template.html` | Khung HTML; CSS và JS được chèn vào khi build |
| `style.css` | Giao diện |
| `js/00-data.js` | Dữ liệu: môn phái, thuộc tính, lối đánh, hiệp khách, võ công, chương, kinh mạch |
| `js/10-sprites.js` | Vẽ nhân vật pixel |
| `js/20-state.js` | Trạng thái người chơi, lưu, tải, chuyển bản lưu cũ |
| `js/30-rules.js` | Công thức thuộc tính, tương quan hai bên, chi phí, kẻ địch, phần thưởng |
| `js/40-combat.js` | Lõi trận đấu, không phụ thuộc giao diện (dùng được cho mô phỏng) |
| `js/45-report.js` | Phân tích trận: gom số liệu từng bên, đưa ra gợi ý vì sao thua (không phụ thuộc giao diện) |
| `js/50-render.js` | Âm thanh, vẽ màn hình chính |
| `js/60-train.js` | Đồ hình kinh mạch, mini-game đả tọa |
| `js/70-ui.js` | Các màn hình và xử lý nút bấm |
| `js/99-main.js` | Vòng lặp chính |

Các file `js/` được nối theo thứ tự tên và bọc trong một khối `{ }` khi build. `00`–`40` không được dùng DOM để còn chạy được trong Node (test và mô phỏng).
