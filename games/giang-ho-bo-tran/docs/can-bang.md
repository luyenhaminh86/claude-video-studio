# Cân bằng độ khó và kinh tế

Số liệu dưới đây lấy từ `node tools/balance-sim.mjs 10`. Đó là trung bình 10 lượt bot tự chơi từ đầu đến hết chương 8 (48 ải).

## Bot chơi thế nào

- Đánh ở tốc độ ×2, mỗi trận cộng thêm 10 giây thao tác.
- Cứ chơi 30 phút thì nghỉ 2 giờ. Mỗi lần nghỉ, bot nhận 2 giờ bế quan, đả tọa 5 lượt (trúng 60% nhịp) và mua tàn quyển ở Tàng Kinh Các.
- Thấy tỉ lệ thắng ải mới dưới 50% thì quay về cày ải cao nhất đã qua, tiêu hết tài nguyên rồi mới đánh tiếp.
- Bot tiêu tài nguyên tham lam: chiêu mộ, nâng sao, thức tỉnh, lĩnh ngộ và tăng tầng võ công, đột phá cảnh giới, đả thông kinh mạch (kể cả xung quan có thể tẩu hỏa), thăng cấp, cường hóa trang bị.
- Mỗi lần nghỉ bot làm việc ngày: luyện 2 mẻ đan (Đại Hoàn, Tiểu Hoàn) rồi cho người trong đội uống, đánh 2 lượt phó bản (xoay vòng vàng / chân khí / tàn quyển / dược liệu), thử tối đa 3 Ải tinh anh chưa đủ 3 sao.
- Bot không tính lôi đài, boss thế giới, nhiệm vụ ngày, điểm danh và kỳ ngộ. Người chơi thật có thêm các nguồn này nên sẽ nhanh hơn bảng dưới một chút.

## Kết quả

Thời gian chơi mỗi chương (phút), không tính lúc nghỉ: **17 / 36 / 77 / 83 / 140 / 134 / 250 / 171**. Tổng khoảng 15 giờ chơi thực.
Chương 1 cố ý ngắn vì là phần nhập môn. Từ chương 5, khi đội đã gần kịch cấp 100 và cảnh giới Võ thánh, sức mạnh tăng chủ yếu nhờ kỳ kinh bát mạch, tầng võ công, trang bị và đan dược. Vì vậy địch các chương 7–8 tăng chậm lại.

Các ải chặn vẫn là ải trùm cuối chương (1-6, 2-6, 3-6, 4-6, 5-5, 6-6, 7-6, 8-6). Trước các ải đó người chơi phải cày lại ải cũ hoặc đột phá.

```
Ải    Thắng lần đầu  Lần thử  Trận cày  Phút/ải  Tổng phút  Cấp TB  Cảnh giới  Kinh mạch  Lực chiến đội/địch
1-1        100%       1.0       0.0      0.3          0     5.4        0.0          2      1262/398
1-2         34%       1.3       3.9      1.7          2     7.4        0.0          3      1322/1054
1-3         57%       1.1       1.7      1.6          4     8.8        0.0          3      1541/1260
1-4         64%       1.1       0.9      1.3          5     9.8        0.0          3      1697/1496
1-5          7%       1.5       5.7      3.9          9    13.2        0.0          4      1848/1781
1-6          0%       1.5      13.5      7.8         17    18.4        0.0          6      2290/2273
2-1        100%       1.0       0.0      0.4         17    19.1        0.0          6      3275/2506
2-2         97%       1.1       0.3      0.7         18    19.4        0.0          7      3320/2951
2-3         28%       1.7       6.9      4.8         22    20.1        0.2          7      3369/3490
2-4         56%       1.3       3.3      4.0         26    20.4        0.5          8      3665/4115
2-5         10%       1.2       7.0      5.5         32    22.0        1.0         10      4001/4852
2-6          0%       1.7      41.6     20.6         53    32.6        1.0         14      4700/6134
3-1        100%       1.0       0.0      0.5         53    33.4        1.0         14      8083/6738
3-2         90%       1.1       0.3      0.7         54    33.7        1.0         15      8139/7661
3-3         48%       1.8       4.8      4.4         58    35.4        1.0         15      8243/8717
3-4         18%       2.0      12.0      9.6         68    38.8        1.1         17      8674/9892
3-5          0%       1.7      38.9     23.8         92    41.3        1.6         22      9748/11271
3-6          0%       1.9      67.4     38.2        130    48.5        2.0         27     11755/13826
4-1         89%       1.1       0.2      0.6        130    48.9        2.0         27     16262/14611
4-2         68%       1.8       5.3      4.0        134    49.8        2.0         27     16334/16063
4-3          5%       1.9      20.7     14.1        148    53.0        2.0         30     16726/17636
4-4         23%       2.0       7.3      8.7        157    54.1        2.0         30     18386/19379
4-5          3%       2.6      30.7     25.6        183    58.1        2.1         33     19043/21273
4-6          3%       2.6      39.4     30.0        213    61.0        2.6         37     21412/25281
5-1         12%       2.1      21.6     26.7        239    64.5        3.0         41     24449/25701
5-2         36%       2.5       7.6      7.7        247    65.7        3.0         41     27665/27604
5-3         37%       2.4       7.6      7.9        255    66.5        3.1         42     28710/29669
5-4         20%       2.1      26.0     21.2        276    68.6        3.2         45     29234/31817
5-5          3%       2.5      66.1     50.3        327    73.4        3.4         51     31515/34202
5-6         17%       3.8      33.2     26.7        353    76.3        3.6         54     35840/39723
6-1         32%       2.3      10.9     12.8        366    77.9        3.7         56     38607/39459
6-2         50%       1.6       3.0      3.0        369    78.3        3.7         56     40359/41820
6-3         10%       2.5      52.8     41.6        411    80.7        3.8         63     40810/44282
6-4         22%       3.0      17.3     17.6        428    81.6        4.0         65     44591/46878
6-5         40%       2.3       6.0      6.5        435    82.1        4.0         66     46604/49679
6-6          3%       2.9      85.9     52.3        487    86.4        4.0         76     47662/56871
7-1         29%       1.7      13.3     14.8        502    88.3        4.0         79     54998/55754
7-2         28%       3.4      10.8     13.2        515    88.9        4.0         81     57643/57957
7-3         10%       3.3      32.2     36.8        552    89.9        4.0         86     58590/60219
7-4         14%       4.2      30.5     33.8        586    90.5        4.0         90     60675/62588
7-5         26%       2.3      11.9     16.4        602    90.9        4.0         93     62736/65093
7-6          2%       3.8     191.8    134.9        737    92.5        4.0        119     63748/69118
8-1         91%       1.1       0.0      0.5        738    92.5        4.0        119     74234/70364
8-2         59%       1.4       3.3      1.9        740    92.7        4.0        120     75128/73451
8-3         28%       2.5      23.5     17.5        757    93.3        4.0        124     75328/76666
8-4         31%       2.0      26.2     36.7        794    93.7        4.0        129     77391/80125
8-5         39%       2.5       4.6      7.0        801    93.8        4.0        130     78834/83699
8-6          9%       2.9     140.5    107.4        908    94.8        4.0        151     79202/90229
```

Cột "Thắng lần đầu" là tỉ lệ thắng khi đội vừa tới ải, trước khi đi cày. Các ải chặn nằm ở 0–10% là cố ý.

## Đã chỉnh gì

| Hạng mục | Trước | Sau |
|---|---|---|
| Sức mạnh địch | `p = .55·(1+.35·ải)·1.05^ải`, lực chiến thay đổi thất thường theo đội hình ngẫu nhiên | Mỗi ải có lực chiến mục tiêu (`stageTarget`): ải 1-1 = 400, sau đó nhân theo hệ số từng chương 1.19 / 1.18 / 1.14 / 1.10 / 1.075 / 1.06 / 1.04 / 1.045; trùm ×1.08 (chương 7: ×1.02, chương 8: ×1.03). Địch được co giãn để khớp mục tiêu (sai số < 8%). |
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

## Độ khó (bản 12/2026)

Cài đặt có 3 mức độ khó, nhân lên sức mạnh địch: Dễ ×0.6, Thường ×0.78 (mặc định), Khó ×1.0 (bằng bảng trên).
Ải tinh anh giảm từ ×1.8 xuống ×1.5. Bot ở mức Thường: 7 / 23 / 50 / 47 / 112 / 103 / 84 / 62 phút mỗi chương (≈8 giờ cho cả 8 chương, trước đây ≈15 giờ).

## Trận pháp

10 trận pháp chia 4 bậc (Sơ, Trung, Cao, Tuyệt giai), mở theo tiến độ ải. Mỗi trận cộng chỉ số cho cả đội, người đứng ở trận nhãn ◎ được cộng thêm; nâng tối đa cấp 5 (gấp đôi cấp 1).
Một số trận cần điều kiện: đủ số người, hàng trước bằng hàng sau (Lưỡng Nghi), hoặc trận nhãn phải là người của môn phái (Đả Cẩu – Cái Bang, La Hán – Thiếu Lâm, Chân Võ – Võ Đang).
Bot tự chọn trận mạnh nhất bày được và nâng cấp bằng vàng dư: 7 / 25 / 52 / 50 / 111 / 79 / 122 / 29 phút mỗi chương ở mức Thường.

## Tuyệt kỹ bản mệnh

Mỗi hiệp khách có 3 tuyệt kỹ riêng theo nguyên tác (2 chiêu sát thương, 1 tâm pháp), mở ở cấp 5 / 15 / 30, tầng tăng theo cấp (1 + cấp/10, tối đa 10).
Bot ở mức Thường sau khi thêm tuyệt kỹ: 5 / 19 / 32 / 38 / 86 / 81 / 87 / 25 phút mỗi chương (≈6 giờ).

## Trang bị 8 ô (bản 12/2026)

Vũ khí, mũ, áo, bao tay, giày, ngọc bội, nhẫn, vòng cổ. Mỗi ô có chỉ số chính riêng và một đặc tính cố định (bạo kích, kháng hiệu ứng, đỡ đòn, hút máu, né tránh, hồi nội lực, hóa giải nội công, hồi máu) tăng theo phẩm (Phàm → Cam) và bậc (Nhất → Bát giai theo chương). Bỏ cường hóa và tẩy luyện; phân giải đồ ra vàng; đồ cường hóa cũ được quy thẳng vào chỉ số.
Bot ở mức Thường: 4 / 20 / 37 / 27 / 70 / 53 / 76 / 22 phút mỗi chương.
