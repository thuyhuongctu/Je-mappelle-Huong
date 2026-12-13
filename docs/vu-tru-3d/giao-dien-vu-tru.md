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

## Hành trình vũ trụ ở trang chủ (13/12/2026)

Chị: «Trang vẫn không phải dạng vũ trụ, bạn xem kỹ app maida v8.0 hoặc gravity lab». Em mở Gravity Lab thật
(gravity.bizonland.com, `src/components/SpaceJourney.tsx`, `src/lib/journey3d.ts`) và thấy khác biệt chính: ở đó cảnh
3D là nhân vật chính, mỗi chặng cao 1,3 màn hình chỉ có **một thẻ gọn** bên cạnh **một vật thể đất sét riêng**, máy
quay bay từ vật thể này sang vật thể khác; nội dung chi tiết nằm sau hành trình. Bản trước của trang này để nguyên các
khu nội dung dày (bảng, đồ thị, phim) phủ lên một quả địa cầu nên không ra dạng ấy. Mã giao diện «Cosmos» của M-AIDA 8.0
không có trong các kho truy cập được (kho M-AIDA-v8.0 chỉ có máy chủ; bài test e2e mô tả «mỗi màn hình là một trạm
của chuyến bay»), nên đối chiếu theo Gravity Lab.

- `index.html`: khối `#vt-hanhtrinh` sau cảnh mở đầu, năm thẻ chặng `.vt-canh[data-chuong]` (Nghiên cứu, Dữ liệu 50 nền
  kinh tế, Giảng dạy, Phần mềm, Hợp tác). Lời trên thẻ lấy nguyên từ các khu bên dưới; nút trên thẻ (`a[data-toi]`) xuống
  đúng khu chi tiết. Khối mang `hidden`, chỉ hiện khi hành trình bật.
- `vu-tru-trang-chu.js`: sáu trạm = cảnh mở đầu + năm thẻ. Vật thể mới: hệ tám hành tinh trên bốn quỹ đạo (tám học phần,
  bốn mạch), hành tinh có vành đai với bảy vệ tinh (bảy phần mềm trên thẻ), hai thiên thể quay quanh nhau (cùng nghiên
  cứu, cùng giảng dạy). Chặng 2 nhìn từ trên xuống châu Á, chặng 3 lùi xa thấy đủ 50 cung. Máy tính: thẻ trái / phải xen
  kẽ, vật thể né sang phía đối diện; điện thoại: vật thể ở nửa trên, thẻ ở nửa dưới. Khi khối thẻ hiện / ẩn, trang giữ
  nguyên chỗ đang đọc (kể cả mở bằng liên kết `#teaching`).
- `vu-tru-chuong.js`: khi hành trình bật, thanh chương và «Bay cùng Hương» bay tới thẻ chặng; qua hết hành trình thì thanh
  chương theo dõi các khu nội dung như cũ.
- `vu-tru.css`: kiểu thẻ, lời nhắc «Cuộn để bay ↓»; nền sao 2D nằm dưới cảnh 3D nên không gian sâu có sao lấp lánh.
- Chỉ bật ở giao diện Vũ trụ khi cảnh 3D chạy được. Giao diện khác, «Giao diện cổ điển», giảm chuyển động, không WebGL:
  khối thẻ ẩn, trang như cũ.

## Chỉnh theo chế độ Cosmos của M-AIDA Lab 8.0 (13/12/2026)

Chị gửi bản quay màn hình app M-AIDA Lab 8.0 (52 giây, điện thoại) và dặn «xem giao diện vũ trụ 3D của M-AIDA để điều
chỉnh thiết kế vũ trụ». Đo trên khung hình rồi áp vào giao diện Vũ trụ; Sen đêm, Mekong, Aqua, Đất sét không đổi màu.

| Thành phần | M-AIDA (đo trên khung hình) | Trang này sau khi chỉnh |
|---|---|---|
| Nền | đen xanh `#030409`–`#0D1019` | `--paper:#05070D`, `--surface:#0D1119` |
| Bụi sao, tinh vân | vàng `#CBAE77`, hạt rất nhỏ, tụ thành đám | `nen-sao.js`: tối đa 360 sao (một phần ba vàng) + đám bụi vàng tối đa 200 hạt; thiên hà và tinh vân 3D ngả vàng |
| Nhãn (eyebrow) | vàng `#FFBB4A`, chữ hoa giãn | `--clay:#FFBB4A` |
| Nút chính, liên kết | xanh ngọc, chữ tối | `--clay-ink:#7FD1DB`, `--on-clay:#06202A` |
| Thẻ | kính tối, viền sáng mảnh, bo 28 px, đầu thẻ có chân dung «Hương AI» và một dòng việc đang làm | `.vt-the`, `.vt-the-ai` |
| Hành tinh | cầu thủy tinh, viền xanh ngọc / xanh lam / vàng / lục | `bong()` trong `vu-tru-trang-chu.js`: lõi trong mờ + vỏ mặt sau làm viền |
| Nhân vật | Hương AI đứng giữa mỗi cảnh, mỗi cảnh một dáng | `.vt-nguoi`: năm ảnh tĩnh sẵn có (cuộn thư, chỉ tay, đọc sách, giới thiệu, chào) |

- Trái Đất đất sét giữ nguyên hình, đổi màu: biển xanh đậm, đất màu cát, Việt Nam vàng, khí quyển xanh ngọc.
- Ảnh tĩnh dự phòng mới `assets/img/vu-tru-poster-v3.webp` (ảnh v2 màu tím vẫn giữ trong kho).
- Sửa kèm: nhãn chặng trước đây bị luật `.vt-the p` đè nên xám và mảnh; vạch ngang mảnh ở đầu mỗi chặng (viền trên của
  `section`); nút trên thẻ có lúc dừng lệch khu nội dung trên máy tính (`denNoiDung` trong `vu-tru-chuong.js` đo vị trí
  khi trang còn đang bay; giờ chờ trang đứng yên rồi mới đo, người xem tự cuộn thì thôi chỉnh).
- Bài tham khảo chị gửi kèm (Ngôi Sao Số, GraphicMama) chỉ dùng làm ý tưởng chung; không chép mã hay hình.

### Điểm nhấn riêng: dải «bình minh phù sa» (13/12/2026)

Chị dặn khi duyệt: «không nên mô phỏng y chang M-AIDA 8.0, cần có điểm nhấn». Giữ nền đen xanh, thẻ kính và nhãn vàng,
nhưng các chỗ M-AIDA dùng xanh ngọc cho hành động thì trang này dùng một dải màu riêng, đi từ vàng sao qua cam phù sa
tới hồng sen (`#FFBB4A` → `#FF9E7A` → `#FF8FB3`, chữ trên dải `#2A1206`), gợi câu mở đầu «Từ bến Phù Sa…» và hoa sen.

| Chỗ dùng | Tệp |
|---|---|
| Nút hành động chính mọi trang, nút «Liên hệ» ở đầu trang | `bang-mau.css` (`--nhan`, `--tren-nhan`) |
| Nút chính và cụm chữ nhấn ở cảnh mở đầu («fifty economies») | `vu-tru.css` (`--vt-nut`, `--vt-cam2`) |
| Nét mảnh ở mép trên mỗi thẻ chặng, viên đang chọn trên thanh chặng | `vu-tru.css` (`.vt-the::before`, `.vt-ray.tren-dem`) |
| Hành tinh thủy tinh thứ tư màu hồng sen (M-AIDA: lục), hai màu cung hồng và cam, thiên hà và quầng mặt trời ngả hồng vàng | `vu-tru-trang-chu.js` (`KINH`, `MAU`) |
| Ba phần mười hạt của đám bụi sao màu hồng sen | `nen-sao.js` |
| Chặng Hợp tác: Hương AI cầm đóa sen («Tặng bạn một đóa sen») | `index.html` (`huong-ai-sen-v4.webp`) |

Xanh ngọc vẫn giữ cho liên kết, ngôn ngữ đang chọn và mục menu đang mở. Sen đêm và Mekong không có nét trên thẻ, màu như cũ.

