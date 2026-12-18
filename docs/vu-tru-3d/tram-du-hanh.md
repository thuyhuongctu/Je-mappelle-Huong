# Trạm du hành: kế hoạch (16/12/2026)

Chị chọn hướng C «Trạm du hành» cho toàn trang (`design-demos/direction-approved.md`). Cả trang web là một trạm vũ trụ:
trang chủ là **Bến phù sa** (lối vào, Hương áo dài), các trang con chia vào sáu tầng, Hương mặc trang phục phi hành gia
Gravity Lab dẫn đường.

## Sáu tầng

| Tầng | Tên | Phòng (trang) | Màu |
|---|---|---|---|
| Bến phù sa | Lối vào | `index.html` | hổ phách |
| 01 | Phòng nghiên cứu | `publications.html`, `cv.html` | `#7fd1db` |
| 02 | Phòng nhật ký | `blog.html`, `tin-tuc.html` | `#ffbb4a` |
| 03 | Xưởng phần mềm | `apps.html`, `hop-tac.html` | `#ff9e7a` |
| 04 | Vườn sáng tạo | `garden.html`, `trangvien.html`, `vanphong.html`, `journey.html` | `#9be3a5` |
| 05 | Phòng thu | `music.html`, `songbook.html`, `audio.html` | `#b9a6ff` |
| 06 | Cầu Ô Thước (trước 18/12/2026: Phòng liên lạc) | `lien-he.html`, `so-luu-niem.html` | `#ff8fb3` |

Bảng nằm một chỗ: `TANG` trong `assets/js/site-chrome.js` (mục 7). Trạm chỉ hiện ở ba giao diện đêm (Vũ trụ mặc
định, Sen đêm, Mekong); Aqua và Đất sét giữ như cũ, theo quyết định 12/12/2026 «trời đêm chỉ ở giao diện vũ trụ».

## Chia PR

| PR | Nội dung | Tệp chính |
|---|---|---|
| 1 | Dải buồng lái dưới menu ở mọi trang có tầng (ô cửa kính, tên tầng, các phòng cùng tầng, thang máy sáu tầng); Hương phi hành gia thay hình nhân vật ở đầu trang kiểu `header.page.co-anh` (Ứng dụng, Hợp tác, Liên hệ, Tin tức); bảng điều khiển trang Ứng dụng dựng từ chính danh sách ứng dụng | `site-chrome.js`, `site-chrome.css`, `sw.js` |
| 2 | Ô cửa kính lớn và Hương phi hành gia ở đầu các trang còn lại (Công bố, CV, Blog, Vườn số, Hành trình, Âm nhạc, Sổ lưu niệm); bảng điều khiển cho trang Công bố | từng trang, `site-chrome.*` |
| 3 | Trang chủ «Bến phù sa»: Hương áo dài ở bến phù sa → cuộn thì thay trang phục phi hành gia → cất cánh; sáu chương hiện có đổi thành sáu tầng, nối với thang máy | `index.html`, `vu-tru-trang-chu.js`, `vu-tru-chuong.js` |

Mỗi PR: tăng `jshuong-vNN`, `python3 scripts/check-site.py`, chụp 1366 và 390 px, `/code-review` mức high, PR nháp,
chỉ gộp khi chị nói «Gộp».

## Tạo hình Hương phi hành gia (16/12/2026)

Chị thấy bản Gravity Lab «lùn và mập» (kiểu chibi) và muốn nhiều tư thế. Đã vẽ mới bằng Figma AI (chị duyệt), dáng cao
như bộ Hương AI, giữ bộ đồ tím có huy hiệu bản đồ Việt Nam; tệp Figma «Hương phi hành gia – 7 tư thế» trong bản nháp của
chị. Tách nền, lưu `assets/img/huong-phi-hanh-gia-<tư thế>-v1.webp`, cao 760 px:

| Tư thế | Dùng ở |
|---|---|
| `bay` | Bến phù sa (trang chủ, PR 3) |
| `doc-sach` | Tầng 01 |
| `ghi-so` | Tầng 02 |
| `bang-sang` | Tầng 03 |
| `om-sen` | Tầng 04 |
| `hat` | Tầng 05 |
| `vay-chao` | Tầng 06 |

Tư thế mỗi tầng khai ở trường `hg` (kèm bề rộng `hgW`) trong `TANG`. Bản chibi cũ `huong-phi-hanh-gia-v1.webp` chỉ còn
dùng trong `design-demos/`.

### Bản -v2 (16/12/2026, đang dùng)

Chị chưa ưng bản Figma, tự tạo lại bằng Google Stitch theo bộ prompt `docs/vu-tru-3d/prompt-huong-phi-hanh-gia.md`
(đoạn chung khóa khuôn mặt, dáng cao ~8 đầu, bộ đồ Gravity Lab; mỗi tầng một đoạn tư thế). Bảy tư thế tách nền thành
`assets/img/huong-phi-hanh-gia-<tư thế>-v2.webp` (cao 760 px; tư thế ôm sen nay là quỳ một gối). Hai ảnh cảnh mở đầu
cho PR 3 lưu sẵn: `huong-ao-dai-ben-song-v1.webp` (áo dài ở bến phù sa Hậu) và `huong-thay-trang-phuc-v1.webp`
(khoảnh khắc áo dài hóa thành bộ đồ phi hành gia), 1376×768. Bản -v1 (Figma) để lại trong kho, không dùng.
