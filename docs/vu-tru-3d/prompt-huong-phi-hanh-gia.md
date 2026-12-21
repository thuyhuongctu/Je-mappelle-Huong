# Prompt ảnh: Hương phi hành gia (Trạm du hành)

## Cách dùng

- Mỗi lần tạo ảnh, đính kèm hai ảnh mẫu:
  1. `mau-dang.png`: Hương AI áo dài, để giữ khuôn mặt, tóc và dáng cao.
  2. `mau-do.png`: bộ đồ phi hành gia Gravity Lab, chỉ lấy trang phục.
- Dán **đoạn chung** trước, rồi dán **một đoạn tư thế** ngay sau.
- Khổ dọc 2:3, nền trơn màu kem để em tách nền sạch.
- Ảnh xong chị gửi em bản gốc, độ phân giải đầy đủ. Em tách nền, đặt tên `-v2` và gắn vào trang (không ghi đè bản cũ).

---

## Đoạn chung (dán đầu mọi prompt)

```
Use the FIRST reference image for the character's face, hair and body proportions, and the SECOND reference image only for the costume. Do not copy the second image's cartoon proportions.

Full-body 3D clay-style character render, soft matte clay texture, premium stylized 3D animation look, consistent with the first reference.
The character: an elegant young Vietnamese woman in her late twenties, tall and slender, realistic adult proportions of about 8 heads tall, long legs, narrow waist, small head, NOT chibi, NOT childlike, NOT a big head, NOT stocky.
Face exactly like the first reference: soft oval face, warm light skin, gentle dark-brown eyes, natural brows, small kind smile. Long wavy chestnut-brown hair falling below the shoulders, a small cream flower clip on the left side of the hair.
Costume from the second reference, but tailored and slim-fitting on an adult body: deep indigo-purple astronaut suit with thin glowing teal piping along the arms and legs, a coral-pink collar ring and coral cuffs, a cream chest plate with a round navy badge showing a small golden map of Vietnam, purple gloves, purple space boots.
Front or three-quarter view, the whole figure visible from the top of the hair to the soles of the boots with a little margin, centered. Soft studio lighting from the upper left, gentle shading.
Plain flat light cream background (#F3EFE8), no floor line, no pedestal, no shadow plate, no text, no logo, no watermark.
```

---

## Bảy tư thế (mỗi tầng một tư thế)

### 1. Bến sông: cất cánh (trang chủ)
```
Pose: flying upward in zero gravity, body tilted diagonally, one arm reaching up toward the top right, the other arm open to the side, legs gracefully together and slightly bent, long hair flowing upward, joyful confident smile. The round space helmet with a dark visor held in the lower hand.
```

### 2. Tầng 01 · Phòng nghiên cứu: đọc tài liệu
```
Pose: standing in three-quarter view, holding an open research journal in her left hand, right index finger touching a small glowing teal holographic chart floating above the page, eyes on the chart, thoughtful smile.
```

### 3. Tầng 02 · Phòng nhật ký: ghi sổ
```
Pose: standing, writing with a pen in a small brown leather logbook held at chest height, head slightly tilted, calm focused smile. The round space helmet resting on the ground beside her right boot.
```

### 4. Tầng 03 · Xưởng phần mềm: bảng điều khiển
```
Pose: standing in three-quarter view facing right, both hands raised touching a floating translucent teal holographic screen with small app icons, confident smile, looking at the screen.
```

### 5. Tầng 04 · Vườn sáng tạo: chậu sen
```
Pose: kneeling elegantly on one knee, back straight, holding a small terracotta pot with a blooming pink lotus in both hands at chest height, looking at it tenderly. The round space helmet on the ground beside her.
```

### 6. Tầng 05 · Phòng thu: hát
```
Pose: standing, singing into a vintage silver handheld microphone in her right hand, left arm open to the side, eyes softly closed, chin slightly lifted, a few small glowing teal music notes floating near her shoulder.
```

### 7. Tầng 06 · Phòng liên lạc: vẫy chào
```
Pose: standing upright, waving hello with her right hand raised beside her face, left hand holding the round space helmet against her hip, warm welcoming smile, looking at the viewer.
```

---

## Ảnh cho cảnh mở đầu (trang chủ «Bến sông», làm ở PR 3)

Hai ảnh này không dùng đoạn chung ở trên (vì có cảnh nền). Chỉ đính kèm ảnh mẫu 1.

### A. Áo dài ở bến sông
```
3D clay-style render, the same young Vietnamese woman as the reference image: tall and slender, about 8 heads tall, long wavy chestnut-brown hair with a small cream flower clip. She wears a flowing white áo dài with white trousers and holds a single pink lotus. She stands on a small wooden pier on the Hậu River in Cần Thơ at dusk, coconut palms and stilt houses silhouetted on the far bank, warm orange-pink sky reflecting on calm water, the first stars appearing. Full body visible, wide 16:9 composition with the character on the left third. No text.
```

### B. Khoảnh khắc thay trang phục
```
3D clay-style render, the same young Vietnamese woman as the reference image, tall and slender, standing on a wooden pier at twilight. A soft spiral of glowing teal and golden light swirls around her: the white áo dài dissolves into sparkles from the shoulders down and transforms into a slim deep indigo-purple astronaut suit with teal piping, coral collar ring and a cream chest plate with a golden map-of-Vietnam badge. Half of the outfit is still white silk, half is already the space suit. Calm magical mood, full body visible, wide 16:9, no text.
```

---

## 8. Cầu Ô Thước (18/12/2026): thay ảnh vẫy chào ở thẻ 06

Hồi 5 của «Từ phù sa tới sông Ngân» kể chuyện cầu Ô Thước. Thẻ «06 · Hợp tác» của Hương Station sẽ đổi thành thẻ
cầu Ô Thước, dùng ảnh này thay `huong-phi-hanh-gia-vay-chao-v2.webp`. Ảnh là tranh phẳng đặt cạnh thẻ, **không phải
cảnh 3D**, nên không phải sửa `vu-tru-trang-chu.js`. Dán đoạn chung trước, rồi đoạn này:

```
Pose: she stands on a small arched bridge made of clay crows and magpies, wings spread and touching to form the deck, the bridge seen from a slight three-quarter angle and cropped just below her boots so only a short section of birds shows under her feet. One hand is stretched forward with the palm open, as if inviting the viewer to cross; the other hand holds a small glowing cream-white lotus at chest height. Warm, welcoming smile, looking at the viewer. Two or three clay magpies (black and white with a blue sheen on the wings) still flying in at her side, one landing near her outstretched hand. Keep the birds small so the figure stays the clear subject. No river, no stars, no sky in the image: the page draws the Silver River behind her.
```

Khổ dọc 2:3, nền kem phẳng như các ảnh khác. Em tách nền, cắt sát người lẫn đoạn cầu, đặt tên
`huong-phi-hanh-gia-cau-o-thuoc-v1.webp`, rồi mới đổi thẻ 06.

**Đã làm (18/12/2026).** Chị tạo bằng Google Stitch (848×1264, nền kem). Tách nền bằng nền trơn ước lượng từ phần
không-thân (bắt cả vết tối góc ảnh), alpha dốc theo độ lệch màu, gỡ màu nền ở mép; khoảng giữa hai chân và kẽ tay
là lỗ toàn nền nên để trong suốt. Đoạn cầu bị khung cắt ở hai bên và đáy nên làm mờ dần thay vì cắt thẳng. Ra
`huong-phi-hanh-gia-cau-o-thuoc-v1.webp` 523×760, 52 KB. **Không** khai trong `CORE` của `sw.js` (CORE đã sát
ngưỡng 3,5 MB; tiền lệ: ảnh ôm sen, hát, đọc sách cũng không có); ảnh vẫn được lưu đệm khi trang dùng tới.
`site-chrome.js` đọc trường `anh` nếu tầng có ảnh riêng không theo mẫu `-v2`.

**Bản -v2 (21/12/2026).** Chị: «cần vẽ thêm viền cho giống các trang phục phi hành gia ở các nơi khác». Bộ đồ -v1 chỉ có
viền xanh ở hai bên hông; các tư thế khác còn đường viền giữa thân, chữ V ở hông và vòng xanh–cam ở cổ giày.
`scripts/ve-vien-phi-hanh-gia-cau-o-thuoc.py` vẽ thêm ba đường viền (bóng đổ, mép tối, thân dây, điểm sáng như dây đất
sét) và đổi ống giày cuộn sang màu cam san hô giữ nguyên sáng tối, chỉ trên phần người (alpha đặc). Ra
`huong-phi-hanh-gia-cau-o-thuoc-v2.webp` 523×760, 60 KB; -v1 giữ nguyên. Đổi đường dẫn ở `index.html`, `tram.html`,
`site-chrome.js`.
