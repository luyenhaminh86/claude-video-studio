# Cân bằng độ khó và kinh tế

Số liệu dưới đây lấy từ `node tools/balance-sim.mjs 20`. Đó là trung bình 20 lượt bot tự chơi từ đầu đến hết chương 4.

## Bot chơi thế nào

- Đánh ở tốc độ ×2, mỗi trận cộng thêm 10 giây thao tác.
- Cứ chơi 30 phút thì nghỉ 2 giờ. Mỗi lần nghỉ, bot nhận 2 giờ bế quan, đả tọa 5 lượt (trúng 60% nhịp) và mua tàn quyển ở Tàng Kinh Các.
- Thấy tỉ lệ thắng ải mới dưới 50% thì quay về cày ải cao nhất đã qua, tiêu hết tài nguyên rồi mới đánh tiếp.
- Bot tiêu tài nguyên tham lam: chiêu mộ, nâng sao, lĩnh ngộ và tăng tầng võ công, đột phá cảnh giới, đả thông kinh mạch, thăng cấp.

## Kết quả

Thời gian chơi mỗi chương (phút), không tính lúc nghỉ: **18 / 51 / 105 / 123**. Tổng khoảng 5 giờ.
Chương 1 cố ý ngắn vì là phần nhập môn.

Mỗi ải chỉ phải đánh tối đa khoảng 2,5 lần, đạt mục tiêu "không quá 5 lần". Thời gian chủ yếu nằm ở việc cày lại ải cũ trước các ải chặn: 2-6, 3-5, 3-6, 4-3 và 4-6. Đây là những chỗ phải đột phá cảnh giới mới qua được.

```
Ải    Thắng lần đầu  Lần thử  Trận cày  Phút/ải  Tổng phút  Cấp TB  Cảnh giới  Kinh mạch  Lực chiến đội/địch
1-1        100%       1.0       0.0      0.3          0     5.6        0.0          2      1180/398
1-2          5%       1.4       6.3      2.5          3     8.5        0.0          3      1235/1054
1-3        100%       1.0       0.0      0.5          3     8.9        0.0          3      1492/1260
1-4          4%       1.4       5.5      3.4          7    12.1        0.0          4      1551/1496
1-5         16%       1.2       5.0      3.0         10    14.3        0.0          5      1970/1781
1-6          4%       1.6      15.7      8.1         18    18.4        0.0          6      2242/2273
2-1         90%       1.1       0.1      0.6         18    19.1        0.0          7      2960/2506
2-2         99%       1.0       0.0      0.5         19    19.3        0.0          7      2998/2951
2-3          0%       1.2      19.9     10.1         29    22.7        1.0          9      3031/3490
2-4         93%       1.0       0.0      0.5         29    22.9        1.0          9      3985/4115
2-5          7%       1.5      18.3      9.6         39    26.5        1.0         12      4024/4852
2-6          0%       2.5      71.5     29.7         69    38.3        1.0         18      4953/6134
3-1        100%       1.0       0.0      0.4         69    38.6        1.0         18      7699/6738
3-2         15%       1.6      19.5      8.4         78    40.4        1.4         19      7734/7661
3-3         78%       1.5       0.6      1.5         79    40.4        1.4         19      8470/8717
3-4          8%       2.0      35.1     21.6        101    43.8        1.9         22      8499/9892
3-5          2%       2.2      53.3     36.7        137    48.5        2.0         26     10076/11271
3-6          1%       2.5      70.8     36.3        174    55.3        2.0         30     12159/13826
4-1         52%       2.1       3.3      4.4        178    56.5        2.0         30     15129/14611
4-2         54%       1.6       3.7      3.8        182    56.9        2.0         31     15546/16063
4-3          1%       2.0     100.9     50.5        232    63.0        2.9         37     15735/17636
4-4        100%       1.0       0.0      0.4        233    63.0        2.9         37     19241/19379
4-5         23%       2.5      31.9     13.8        247    64.3        3.0         39     19316/21273
4-6          6%       2.1      76.7     50.6        297    68.8        3.0         44     20296/25281
```

Cột "Thắng lần đầu" là tỉ lệ thắng khi đội vừa tới ải, trước khi đi cày. Các ải chặn nằm ở 0–10% là cố ý.

## Đã chỉnh gì

| Hạng mục | Trước | Sau |
|---|---|---|
| Sức mạnh địch | `p = .55·(1+.35·ải)·1.05^ải`, lực chiến thay đổi thất thường theo đội hình ngẫu nhiên | Mỗi ải có lực chiến mục tiêu (`stageTarget`): ải 1-1 = 400, sau đó nhân theo hệ số từng chương 1.19 / 1.18 / 1.14 / 1.10; trùm ×1.08. Địch được co giãn để khớp mục tiêu (sai số < 8%). |
| Đội hình địch | Có ải toàn đánh xa, không ai đứng hàng trước | Ải thường luôn có ít nhất một kẻ cận chiến ở hàng trước |
| Giá thăng cấp | `8 + 1.2·cấp^1.5` | `8 + 0.9·cấp^1.75`, rẻ hơn lúc đầu, đắt hơn về sau |
| Vàng đột phá | 1.500 / 6.000 / 15.000 / 30.000 | 1.500 / 8.000 / 25.000 / 60.000 |
| Chân khí mỗi ải | `10 + 3·ải` | `12·1.13^ải`, cuối game gấp khoảng 2,5 lần |
| Chân khí bế quan | `30 + 10·(ải+1)` mỗi giờ | `40·1.12^(ải+1)` mỗi giờ |
| Ngọc khi đánh lại | 0 | 2 (ải trùm: 6) |
| Giá nâng sao | 10 mảnh × số sao | 5 mảnh × số sao |
| Sao cần để đột phá | Tiên thiên 1, Tông sư 2, Đại tông sư 3, Võ thánh 4 | 1 / 1 / 2 / 3 |

Lý do: lần chạy đầu bot qua cả game trong 90 phút. Cuối game vàng dư hơn 100 nghìn, trong khi sao (phải chiêu mộ trùng mới có) chặn cứng đột phá cảnh giới.

## Chỉnh tiếp thế nào

- Độ khó: sửa `STAGE_E0`, `STAGE_G` và `BOSS_E` trong `src/js/30-rules.js`.
- Kinh tế: sửa `stageGold`, `stageQi`, `idleRate`, `lvCost` và `REALMS` trong `src/js/00-data.js`.
- Sau mỗi lần sửa, chạy `node tools/balance-sim.mjs 10` để xem bảng mới. Thêm `--csv` để xuất ra bảng tính, hoặc `--debug` để xem tài nguyên sau từng ải.
