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

## Cuộn để bay (13/12/2026)

Chị: «Cuộn để bay làm chưa chuẩn. Xem gravity lab và maida v8.0». Bản trước chỉ cho máy quay nhích lên trong khung
mở đầu, khung trôi đi là hết cảnh. Bản này làm theo `src/lib/journey3d.ts` của Gravity Lab
(kho M-AIDA-v8.0 chỉ có phần máy chủ, không có cảnh cuộn để đối chiếu):

- Giao diện Vũ trụ: `vu-tru-trang-chu.js` chuyển canvas vào lớp ghim `.vt-ghim` (cả màn hình, sau nội dung).
- Sáu trạm máy quay theo sáu chương của thanh `#vt-ray`: bến Phù Sa → lên cao thấy châu Á → lùi xa thấy đủ 50 cung
  → vòng sang trái → ra sau địa cầu → lùi xa dưới thiên hà.
- Vị trí cuộn (đường mốc 15 % từ mép trên) thành số thực «trạm k + phần đã đi»; chương đang thu gọn («50 nền kinh tế»)
  lấy mốc giữa hai chương kề bên. Máy quay đuổi theo êm, nảy lên giữa hai trạm, vệt sao dài theo tốc độ cuộn.
- Chặng đầu: ảnh trôi lên cùng khung mở đầu nên con thuyền vẫn ngồi trên chân trời. Máy tính: từ chương 2 địa cầu lệch
  sang phải cho cột chữ thoáng. Trời bình minh nhạt dần thành vũ trụ sâu; màn tối mờ tăng dần cho chữ dễ đọc.
- Qua hết chương cuối thì lớp ghim mờ đi, ngừng vẽ, nền sao của trang hiện lại.
- Aqua, Đất sét, «Giao diện cổ điển», giảm chuyển động: giữ cảnh trong khung mở đầu như cũ.
- Lớp ghim tên `.vt-ghim` (không dùng `.vt-bay`: tên này đã là nút «Bay cùng Hương»).

## Giao diện Sen đêm (13/12/2026)

Chị chọn «Sen đêm» từ bảng bảy bộ phối màu theo luật 60–30–10 (nền đậm, màu phụ, một màu nhấn):
nền tím than `#16101F` (thẻ `#241A33`), chữ phụ tím nhạt `#E9DDF7`, nhấn hồng sen `#FF6F91`.
Luôn tối như Vũ trụ; không có nền sao (chỉ quầng sen mờ bằng gradient CSS); trang chủ giữ cảnh trong khung
mở đầu (cuộn để bay chỉ ở Vũ trụ). Khóa `huong_bang_mau = 'sen-dem'`. Bộ chọn giờ có bốn nút:
Vũ trụ · Sen đêm · Aqua 2027 · Đất sét.

## Giao diện Mekong hoàng hôn (13/12/2026)

Chị chọn thêm «Mekong hoàng hôn» từ cùng bảng phối màu: nền xanh sông đêm `#062A30` (thẻ `#0D3B42`), chữ phụ
ngọc `#7FC8C2` (nối tiếp Aqua), nhấn cam hoàng hôn `#FFB347`. Luôn tối như Vũ trụ và Sen đêm; quầng hoàng hôn
mờ bằng gradient CSS, không nền sao. Khóa `huong_bang_mau = 'mekong'`. Bộ chọn giờ có năm nút:
Vũ trụ · Sen đêm · Mekong hoàng hôn · Aqua 2027 · Đất sét. Ba giao diện đêm (Vũ trụ, Sen đêm, Mekong) luôn gắn
`data-theme="dark"` trừ khi người xem đã tự chọn Sáng.

## Nhạc cho hai phim và điểm nhấn màu trang chủ (13/12/2026)

Chị: «Thêm nhạc vào 2 video này lấy từ các bài hát của trang. Cách phối màu tại trang chủ có vẻ không nổi bật,
không điểm nhấn?»

- **Nhạc:** mỗi phim ở dải «Trên sông, trên phố» có nút «♪ Nghe nhạc · tên bài» ở góc dưới trái. Phim chèo xuồng phát
  «Mekong Sunfire · Rise With The River» (`mekong_rise`), phim đạp xe phát «Je m'appelle Hương» (`official`), bằng bộ
  phát chung `window.HUONG_MUSIC` (music.js), không ghép tiếng vào tệp mp4 (phim chỉ dài 9 giây, lặp). Chỉ phát khi
  người xem bấm; bấm lại thì dừng; bấm phim kia thì đổi bài. Hai bài này vốn đã có trong bộ phát nổi của trang.
  «Bến Phù Sa» chưa dùng vì bản thu ấy đang nằm sau khóa email ở trang Âm nhạc.
- **Điểm nhấn (luật 60–30–10):** ở cảnh mở đầu, màu nhấn `--vt-cam` dồn vào ba chỗ: dòng nhãn trên cùng, cụm chữ nhấn
  trong câu chính (dải màu vàng → cam đào → hồng thay dải pastel nhạt), và nút hành động chính «Công bố» (nền màu nhấn
  thay nền kem). Màu nhấn này theo giao diện đêm đang chọn: Vũ trụ vàng sao, Sen đêm hồng sen, Mekong cam hoàng hôn.
  Dải phim có vạch màu nhấn dưới tiêu đề; nút nhạc đang phát tô màu nhấn.
