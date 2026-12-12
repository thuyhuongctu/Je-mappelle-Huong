# Vũ trụ 3D cho jemappellehuong.com: kế hoạch

Ngày 12/12/2026. Chị chọn theo đề xuất: **hướng B «Hành trình từ Cần Thơ» cho trang chủ** và
**hướng C «Atlas sao học thuật» cho trang Công bố**. Hướng A không làm.

Bản nháp: `design-demos/vutru-a-he-mat-troi.html`, `vutru-b-hanh-trinh.html`, `vutru-c-atlas-sao.html`.
Ảnh chụp: `docs/vu-tru-3d/vutru-a.webp`, `vutru-b.webp`, `vutru-c.webp`.

## Lấy ý từ đâu

| Nguồn | Lấy gì |
|---|---|
| Gravity Lab (`gravity.bizonland.com`, kho `thuyhuongctu/Gravity-Lab`) | Cuộn trang là bay qua từng cảnh (`SpaceJourney.tsx`, `journey3d.ts`); thẻ chương nền kem; nút «Đi cùng người dẫn» và «Tự khám phá»; tôn trọng giảm chuyển động |
| M-AIDA v8.0 (bộ nhận diện trong kho `thuyhuongctu/M-AIDA`, `assets/brand/README.md`) | Nền giấy `#f6f1e7`, mực `#1a1714`, hổ phách `#c0862a`, đường kẻ `#c4b8a1`, nền console `#171a19`; hình thoi nửa rỗng nửa đặc = «máy đề xuất, người khóa» |

Bản trình diễn M-AIDA v8.0 trên Drive nặng 18,8 MB, vượt giới hạn tải của công cụ, nên chưa xem được giao diện v8.0 riêng.

## Hiện trạng (đo ngày 12/12/2026)

- `index.html` 1 578 dòng. Đầu trang: chữ giới thiệu, quả địa cầu hạt `assets/js/dia-cau-3d.js` (50 nền kinh tế WBES nối về
  Cần Thơ, đặt bên phải từ 1 024 px), dưới là phim `herofilm` (Hương áo dài cầm cờ bên sông).
- Các khu bên dưới: `#tour`, `#research` (kèm bản đồ `atlas.js`), `#teaching` (đồ thị `giangday-3d.js`), `#projects`,
  `#tin-moi`, `#lien-he-nhanh`, `#inspiration`.
- `publications.html` 700 dòng, 14 mục: 4 bài tạp chí, 2 chương sách, 1 bài hội thảo, 1 bản thảo, 6 phần mềm có DOI.
- Có sẵn để dùng lại: `three-r128.min.js`, dữ liệu đất liền `assets/data/dia-cau-dat-lien.json` (Natural Earth 10m),
  danh sách 50 nền kinh tế trong `dia-cau-3d.js`, tranh `huong-ai-thuyen-v3.webp`.

## Chia việc thành PR

| PR | Nội dung | Tệp chính | Nghiệm thu |
|---|---|---|---|
| 1 | **Trang chủ · cảnh mở đầu (B)**: bầu trời bình minh, mép cong Trái Đất bằng đất liền thật, Cần Thơ sáng lên, 50 cung bay tới đúng 50 nền kinh tế WBES; tiêu đề «Từ một bến sông Cần Thơ tới năm mươi nền kinh tế»; hai nút; thẻ Hương chèo thuyền | `assets/js/vu-tru-trang-chu.js` (mới), `assets/css/vu-tru.css` (mới), `index.html`, `sw.js` | Không WebGL, tiết kiệm dữ liệu hoặc giảm chuyển động thì hiện ảnh tĩnh của cảnh; chữ đọc được trên nền; 360–390 px không tràn ngang; check-site đạt |
| 2 | **Trang chủ · cuộn là bay (B)**: 6 chương gắn với khu có sẵn (Cần Thơ → `#research` → bản đồ 50 nền kinh tế → `#teaching` → `#projects` → `#lien-he-nhanh`); máy quay bay theo vị trí cuộn; thanh chương bên phải, bấm để nhảy | `vu-tru-trang-chu.js`, `index.html` | Nội dung các khu giữ nguyên; bấm thanh chương nhảy đúng khu; ra khỏi màn hình hoặc ẩn tab thì dừng vẽ |
| 3 | **Trang Công bố · Atlas sao (C)**: ống kính đồng chứa 14 ngôi sao dựng từ chính danh sách công bố trên trang; năm chòm theo loại; sao hổ phách hình thoi = đã xuất bản hoặc có DOI, sao viền = bản thảo; bấm sao thì cuộn tới mục đó | `assets/js/atlas-sao.js` (mới), `publications.html`, `sw.js` | Thêm một mục vào danh sách thì tự có thêm sao, không phải sửa JS; danh sách chữ vẫn là nội dung chính cho máy đọc màn hình |
| 4 (tùy chị) | **«Bay cùng Hương» có lời kể**: lời đọc 6 chương VI/EN, tự sang chương | `vu-tru-trang-chu.js`, `assets/audio/…` | Chỉ phát khi khách bấm; có nút tắt tiếng |

Mỗi PR: tăng `jshuong-vNN`, chạy `python3 scripts/check-site.py`, chụp máy tính và điện thoại,
tự soát bằng `/code-review` (mức `high` vì đụng JavaScript 3D), mở PR nháp, chỉ gộp khi chị nói «Gộp».

## Câu hỏi cho chị

1. **Phim Hương áo dài cầm cờ bên sông** (`herofilm`) hiện nằm ngay dưới đầu trang. Cảnh mới chiếm đầu trang thì phim
   chuyển xuống chương 1 «Cần Thơ» (đề xuất), hay bỏ khỏi trang chủ?
2. **Màu trời đêm chỉ ở cảnh mở đầu**, phần dưới giữ giao diện Aqua sáng như hiện nay (đề xuất), hay cả trang chuyển tối?
3. **Chòm sao ở trang Công bố** chia theo loại công bố (tạp chí, chương sách, hội thảo, bản thảo, phần mềm; tự động,
   đề xuất), hay theo mạch nghiên cứu (chị gắn nhãn từng mục)?

## Làm rõ (12/12/2026)

Chị chọn cả ba phương án đề xuất:

1. Phim Hương áo dài cầm cờ bên sông chuyển xuống **chương 1 «Cần Thơ»**, ngay sau cảnh mở đầu.
2. Trời đêm **chỉ ở cảnh mở đầu**; các khu bên dưới giữ giao diện Aqua sáng (và bản tối, bản Đất sét như hiện nay).
3. Chòm sao trang Công bố **theo loại công bố**, dựng tự động từ danh sách.
