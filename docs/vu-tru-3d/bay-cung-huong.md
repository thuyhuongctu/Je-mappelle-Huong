# «Bay cùng Hương»: chuyến bay có lời kể qua sáu chương trang chủ

Ngày 13/12/2026, kế hoạch Vũ trụ 3D, PR 4. Mã: `assets/js/bay-cung-huong.js`. Lời kể ba thứ tiếng nằm ngay đầu tệp ấy
(mảng `LOI`), sửa chữ ở đó.

## Cách chạy
- Nút «✈ Bay cùng Hương» ở hàng nút đầu trang. Chỉ chạy khi khách bấm.
- Mỗi chương: trang bay tới chương (dùng thanh chương của `vu-tru-chuong.js`), hiện phụ đề, đọc lời, rồi tự sang chương sau.
- Bảng điều khiển: Tạm dừng / Tiếp tục, Chương sau, Tắt tiếng, Dừng chuyến bay. Esc hoặc tự cuộn trang thì dừng.
- Nhạc nền của trang tắt khi bắt đầu kể.

## Giọng đọc
1. **Giọng chị thu** (ưu tiên nếu có). Thu sáu đoạn, mỗi chương một tệp mp3, rồi đặt vào:
   `assets/audio/bay-cung-huong/vi/01.mp3 … 06.mp3` (và `en/`, `fr/` nếu có), kèm tệp `danh-sach.json` cùng thư mục:
   `["01.mp3","02.mp3","03.mp3","04.mp3","05.mp3","06.mp3"]`. Không cần sửa mã.
2. **Giọng đọc của máy khách** (Web Speech): điện thoại và Chrome thường có giọng tiếng Việt; chất lượng tùy máy.
3. Máy không có giọng phù hợp hoặc khách tắt tiếng: chỉ phụ đề, tự sang chương theo độ dài lời (khoảng 14 ký tự mỗi giây).

Dịch vụ đọc của Edge không chạy được trên máy đám mây (proxy chặn), nên bản đầu chưa có tệp giọng đọc sẵn.

## Giọng chị (13/12/2026)
Chị gửi ba gói thu sẵn (tiếng Việt, Anh, Pháp; mỗi gói 6 đoạn, mp3 44,1 kHz mono, 8–14 giây mỗi đoạn). Em đổi tên theo thứ tự
chương (`01.mp3` … `06.mp3`), cân độ to về −16 LUFS (`loudnorm`), mã hóa lại 80 kbps cho giọng nói, ghi `danh-sach.json` cho
mỗi thứ tiếng trong `assets/audio/bay-cung-huong/<vi|en|fr>/`. Trang tự dùng giọng chị thay giọng đọc của máy.

## Thu lại chặng 1 và 2 tiếng Việt (13/12/2026)

Chị gửi hai bản thu lại (`xin_chao_t.mp3`, `chang_hai.mp3`). Lưu thành `vi/01-v2.mp3`, `vi/02-v2.mp3` (cùng cách xử lý:
−16 LUFS, 80 kbps một kênh), `vi/danh-sach.json` trỏ sang hai tệp mới; tệp cũ `01.mp3`, `02.mp3` giữ nguyên trong kho.
Khác bản cũ: chặng 1 đọc «Mời bạn cùng bay qua sáu chặng» (khớp phụ đề; bản cũ đọc «cùng bay cùng tôi»); chặng 2 đọc
«hiệu quả hoạt động kinh doanh của doanh nghiệp», nên phụ đề tiếng Việt của chặng 2 thêm chữ «kinh doanh» cho khớp giọng đọc.
