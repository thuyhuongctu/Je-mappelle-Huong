# Bối cảnh trang viên — hướng đã chọn

- Ba hướng đã trình bày (12/08/2026): A Bình minh sen · B Hoàng hôn Mekong · C Đêm vườn trăng
  (demo: trangvien-a-binhminh.html / trangvien-b-hoanghon.html / trangvien-c-demtrang.html)
- Ảnh chụp: scratchpad bc2_*.png (đã gửi người dùng)
- **Người dùng chọn: «B · Hoàng hôn Mekong»** (AskUserQuestion, 12/08/2026)
- Đã áp config B vào trangvien.html chính thức.

# Thiết kế lại trang chính — hướng đã chọn

- Ba hướng đã trình bày (12/08/2026): A Con đường xe đạp · B Bản đồ trang viên · C Cuốn sách dọc đường
  (demo: trangchu-a-conduong.html / trangchu-b-bando.html / trangchu-c-chuongsach.html)
- **Người dùng chọn: «B · Bản đồ trang viên»** (AskUserQuestion ×2 — lần 2 xác nhận lại
  sau tin nhắn «a» mơ hồ, người dùng vẫn chốt B, 12/08/2026)
- Đã áp vào index.html: hero = bản đồ Garden Hub tương tác 7 trạm, Hương đạp xe tới trạm
  rồi cuộn/mở trang tương ứng.

# Khối Giảng dạy + trang chủ động/3D — hướng đã chọn

- Ba hướng đã trình bày (04/12/2026): A Bàn đất sét chuyển động · B Chòm sao tri thức · C Kệ sách đất sét
  (demo: giangday-a-bandatset.html / giangday-b-chomsao.html / giangday-c-kesach.html, dữ liệu giangday-data.js)
- Ảnh chụp: scratchpad gd/gd-*-m.png (đã gửi người dùng)
- **Người dùng chọn: «Ghép A + B»** (AskUserQuestion, 04/12/2026): hero có cảnh 3D đất sét của A (clayhero.js),
  khối Giảng dạy dùng ma trận học phần × loại học liệu của B, kèm đồ thị 3D nhỏ đặt cùng bảng.

# Vũ trụ 3D cho trang chủ và trang Công bố — hướng đã chọn

- Ba hướng đã trình bày (12/12/2026), lấy ý từ Gravity Lab và bộ nhận diện M-AIDA:
  A Hệ Mặt Trời của Hương · B Hành trình từ Cần Thơ · C Atlas sao học thuật
  (demo: vutru-a-he-mat-troi.html / vutru-b-hanh-trinh.html / vutru-c-atlas-sao.html; ảnh: docs/vu-tru-3d/vutru-*.webp)
- Em đề xuất B cho trang chủ, C cho trang Công bố.
- **Người dùng chọn: «Ok theo đề xuất»** (12/12/2026). Kế hoạch chia PR: docs/vu-tru-3d/ke-hoach.md.

---

## Bảng màu 2027 (04/12/2026)

- Nguồn: video phối màu «hai màu, đừng thêm màu» chị gửi, và bản tin Advertising Vietnam 04/12/2026: Pantone công bố màu của năm 2027 là PANTONE 14-4812 Aqua Splash.
- Đã cho chị xem ba hướng (ảnh chụp trang chủ thật, đè biến màu): A Aqua Splash 2027 + Be Vietnam Pro; B Đỏ rượu #790B13 & kem #FFF0DC + Playfair Display; C Xanh rêu #789575 & kem xanh #E5E8CE + Lora.
- Chị chọn (nguyên văn): «A và giữ giao diện màu đất sét cũ : chỗ cài đặt cho tùy chọn giao diện».
- Thực hiện: assets/css/bang-mau.css (Aqua mặc định, sáng/tối), menu «···» → Giao diện: Aqua 2027 / Đất sét (localStorage huong_bang_mau). Chữ đều: Be Vietnam Pro tự chứa cho cả hai; tiêu đề Đất sét dùng Lora.
- Mã hex #85CED1 là giá trị gần đúng (Pantone Connect mới có mã chính thức).

---

## Hiệu ứng động 3D đầu trang (04/12/2026)

- Chị muốn «thêm một số yếu tố động 3D trên web đột phá, hiện đại, thu hút khách».
- Ba hướng đã cho xem (ảnh chụp từng bản): A Dòng sông hạt (design-demos/dong3d-a-dong-song.html),
  B Thẻ nổi + cuộn kể chuyện (dong3d-b-the-noi.html), C Địa cầu dữ liệu (dong3d-c-dia-cau.html).
- Chị chọn (nguyên văn): «Hiệu ứng động 3D cho đầu trang chọn c».
- Thực hiện: assets/js/dia-cau-3d.js, khung #dia-cau ở .hero của index.html (từ 1024 px), đúng 50 nền kinh tế khung WBES.

---

## Vị trí và cỡ phim cầm cờ (04/12/2026)

- Chị: «Có lẽ xem xét video cầm cờ với vị trí đặt trên trang và kích cỡ phù hợp» (sau khi có địa cầu ở đầu trang).
- Đã cho xem ảnh laptop 1366×620: hiện tại (932×524) · A phim vừa (640×360, ngay dưới đầu trang) · B phim cạnh lời kể · C khúc dạo tràn mép sau khối Nghiên cứu.
- Chị trả lời «Ok» kèm ảnh chụp đúng phương án A → làm A (commit đầu của PR #179).
- Sau đó chị chốt lại «Chọn c» → bỏ A, làm **C**: phim chuyển xuống sau khối Nghiên cứu, tràn hết bề ngang màn hình, cao 16:9 nhưng không quá một màn, `object-fit: cover`, tâm ảnh 50% 40% để còn khoảng trên đầu mà vẫn giữ lá cờ; rộng trừ thanh cuộn, cao trừ thanh menu. Ảnh bìa nạp lười vì phim không còn ở màn đầu.
- Sau khi C lên web (#179), chị gửi lại ảnh chụp cách A (phim cỡ vừa, bo góc, ngay dưới tên và địa cầu) kèm lời «Tôi chọn mẫu này. Bạn xem lại có phải mẫu này được triển khai không» → «Chọn c» trước đó là hiểu nhầm; trả về **A** (bản ở commit 02547a1).

---

## Vũ trụ chi tiết cho toàn trang (16/12/2026)

- Chị muốn «xây dựng 1 vũ trụ chi tiết cho trang cá nhân, chứ k phải chỉ khám phá sơ lược», và dặn: «Áo dài trước khi bay vào vũ trụ sẽ thay trang phục phi hành gia của gravity lab».
- Tạo hình lấy từ lịch sử kho Gravity Lab: `cast/huong-ao-dai.webp` (áo dài cầm sen) và `cast/suit/huong.webp` (phi hành gia ôm mũ), tách nền, lưu tệp mới `assets/img/huong-ao-dai-gl-v1.webp`, `assets/img/huong-phi-hanh-gia-v1.webp`.
- Đã cho xem: cảnh mở đầu chung (`vutru2-mo-dau.html`: bến sông áo dài → thay trang phục → cất cánh) và ba hướng cho trang Dự án với dữ liệu thật 12 ứng dụng: A Thiên hà (`vutru2-a-thien-ha.html`), B Chòm sao (`vutru2-b-chom-sao.html`), C Trạm du hành (`vutru2-c-tram.html`).
- **Chị chọn (nguyên văn): «Chọn Trạm du hành, dựng cho toàn trang».** Kế hoạch chia PR: `docs/vu-tru-3d/tram-du-hanh.md`.
