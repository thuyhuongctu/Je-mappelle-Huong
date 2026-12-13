# Giao diện «Vũ trụ» toàn web (13/12/2026)

Chị hỏi «Cần làm hiệu ứng 3d vũ trụ toàn web? Hiệu ứng aqua và đất sét trước đó vẫn giữ như các lựa chọn hiển thị»
và chọn **Vũ trụ làm mặc định**.

- **Ba giao diện** (menu «···» → Giao diện): Vũ trụ (mặc định, luôn tối), Aqua 2027, Đất sét.
  Khóa `localStorage.huong_bang_mau`: không có = Vũ trụ; `aqua`; `dat-set`.
- **Đoạn script đầu trang** (16 trang dùng `assets/css/bang-mau.css`) gắn `data-bang-mau="vu-tru"` và
  `data-theme="dark"` trước khi vẽ, nên không chớp màu. Người xem đã tự chọn Sáng (`huong_theme=light`)
  thì trang hiện Aqua sáng, không nền sao.
- **Bảng màu**: `assets/css/bang-mau.css`, mục «Vũ trụ»: đêm tím `#0E0C22`, chữ trắng ấm, nhấn vàng sao `#FFD27A`
  và xanh ngọc `#B9ECEC` (cùng tông cảnh mở đầu trang chủ), nền tinh vân bằng gradient CSS.
- **Nền sao**: `assets/js/nen-sao.js` (canvas 2D, do `site-chrome.js` nạp), ba tầng sao trôi theo cuộn,
  lấp lánh, thỉnh thoảng sao băng. Tối đa 30 khung/giây, 70–220 sao theo diện tích màn hình; tab ẩn thì ngừng;
  giảm chuyển động thì đứng yên; tiết kiệm dữ liệu thì không vẽ.
- **WebGL** vẫn chỉ ở trang chủ (cảnh mở đầu) và Atlas sao (trang Công bố).
- Không đổi: `songbook.html`, `quan-ly-songbook.html`, `trangvien.html`, `vanphong.html` (trang riêng, không dùng bảng màu chung).
