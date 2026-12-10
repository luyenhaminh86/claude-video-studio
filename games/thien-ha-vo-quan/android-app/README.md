# Bản Android (APK)

Vỏ Android dựng bằng [Capacitor](https://capacitorjs.com). Bên trong là đúng file `../index.html` của game, chạy hoàn toàn offline.

## Tải APK có sẵn

Mỗi lần thư mục `games/thien-ha-vo-quan` thay đổi và được đẩy lên GitHub, workflow **Thiên Hạ Võ Quán APK** sẽ tự build lại.

1. Trên GitHub, mở tab **Actions** rồi chọn **Thiên Hạ Võ Quán APK**.
2. Bấm vào lượt chạy mới nhất có dấu ✓ xanh.
3. Kéo xuống mục **Artifacts** và tải `thien-ha-vo-quan-apk` (file zip chứa `app-debug.apk`).
4. Chép file APK sang điện thoại, mở nó và cho phép "Cài ứng dụng từ nguồn không xác định".

Muốn build lại bằng tay: vào tab Actions, chọn workflow này rồi bấm **Run workflow**.

## Build trên máy của bạn

Cần Node 20 trở lên, JDK 21 và Android Studio (hoặc Android SDK 35).

```bash
cd games/thien-ha-vo-quan && node build.mjs
cd android-app && npm ci && npm run sync
cd android && ./gradlew assembleDebug
```

File APK nằm ở `android/app/build/outputs/apk/debug/app-debug.apk`.

## Ghi chú

- Màn hình khóa ở chiều dọc.
- Nút Back: đang ở tab khác thì quay về Giang hồ. Đang đánh thì nhấn hai lần để rút lui. Ở màn Giang hồ thì nhấn hai lần để thoát.
- Đổi icon và màn hình chờ: sửa `tools/make-icons.cjs` rồi chạy `node tools/make-icons.cjs`.
- Bản `debug` chỉ để tự cài. Muốn đưa lên Google Play cần tạo khóa ký (keystore) và build bản `release`.
- Tiến trình lưu trong bộ nhớ của ứng dụng, tách riêng với trình duyệt. Dùng **Tu luyện → Sao lưu** để chuyển tiến trình giữa trình duyệt và điện thoại.

## Thông báo

Bản APK dùng `@capacitor/local-notifications` để báo khi tâm cảnh đầy 5/5 và khi bế quan đủ 8 giờ. Lần đầu mở game, Android 13 trở lên sẽ hỏi quyền gửi thông báo; nếu từ chối thì game vẫn chạy bình thường, chỉ không có thông báo. Lịch thông báo được hẹn lại mỗi khi bạn rời app.

## Tải APK có sẵn

Mỗi lần thư mục game thay đổi, GitHub Actions build APK và đăng lên trang Releases với link cố định:
https://github.com/luyenhaminh86/claude-video-studio/releases/download/thien-ha-apk/ThienHaVoQuan.apk

APK được ký bằng `debug.keystore` cố định trong thư mục này (khóa debug, mật khẩu chuẩn `android`), nên bản mới cài đè lên bản cũ và giữ nguyên tiến trình. Số phiên bản tăng theo số lượt build. Muốn phát hành công khai (Google Play) thì cần khóa ký riêng, cất trong GitHub Secrets.
