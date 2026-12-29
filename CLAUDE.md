# Ghi chú cho Claude Code

Những nếp riêng của kho này. Mỗi mục dưới đây là một chỗ đã từng mất thì giờ
hoặc đã từng làm hỏng một lần, nên ghi lại để lần sau khỏi dò lại từ đầu.

## Nhánh

Nhánh chính **không phải `main`** mà là `claude/academic-profile-page-psxbdv`.
Nhánh làm việc là `claude/personal-site-bizon-redirect-sxzdbb`; gộp xong thì
kéo nhánh ấy tiến lên nhánh chính rồi làm tiếp.

## Bốn nếp bắt buộc trước khi đẩy

1. **Chạy `python3 scripts/check-site.py`.** Nó canh đúng ba chỗ từng hỏng âm
   thầm — trang vẫn hiện bình thường nên không ai phát hiện:
   - `sw.js` nạp trước một tệp không tồn tại → `cache.addAll()` hỏng nguyên
     khối, cài ngoại tuyến không được, mà khi có mạng thì trang chạy y hệt;
   - `sitemap.xml` thiếu trang hoặc bị thêm URL tay;
   - liên kết nội bộ hoặc neo `#` trỏ vào hư không sau khi đổi tên tệp.

2. **Nâng số bộ nhớ đệm trong `sw.js`** (`const CACHE = 'jshuong-vNN'`) mỗi
   lần đổi nội dung. Quên thì khách cũ vẫn thấy bản cũ.

3. **Không sửa tay `sitemap.xml`.** Tệp ấy do `scripts/rebuild-sitemap.py`
   sinh lại toàn bộ; dòng chép tay sẽ biến mất ở lần chạy `update-sitemap.yml`
   kế tiếp. Thêm trang mới thì khai trong `PAGE_CONF` rồi chạy
   `python3 scripts/rebuild-sitemap.py --apply`.

4. **Tự chạy `/code-review` trên diff trước khi đẩy** (tác giả dặn 26/11/2026,
   áp dụng cho mọi kho của chị, không riêng kho này). Soát xong thì sửa những
   lỗi thật rồi mới đẩy; lỗi nào không chữa thì nói rõ vì sao. Mức `medium` là
   mặc định; thay đổi nặng — đụng JavaScript, bố cục, hay lõi 3D — thì dùng
   `high`. Kết quả rỗng `[]` là một kết quả hợp lệ: lượt rà không bịa lỗi cho
   đủ, nên đừng ép nó nặn ra việc. Thay đổi vặt thuần chữ hay siêu dữ liệu một
   dòng (ví dụ chỉ nâng số đệm) thì bỏ qua bước này — nó tốn token thật, dành
   cho thay đổi có mã hoặc có logic.

## Chrome DevTools MCP

`.mcp.json` khai máy chủ `chrome-devtools` (github.com/ChromeDevTools/chrome-devtools-mcp, Apache-2.0), ghim
`chrome-devtools-mcp@1.14.0`, giống kho BizOn: đo tốc độ (trace, Lighthouse), xem console, yêu cầu mạng, chụp màn trên
Chrome thật. Chạy ngầm (`--headless`), hồ sơ trình duyệt tạm (`--isolated`), không gửi số liệu sử dụng hay URL về Google
(`--no-usage-statistics`, `--no-performance-crux`). Nâng phiên bản thì chọn bản đã ra ít nhất hai tuần.

## Xem thử tại chỗ

```bash
python3 -m http.server 8899        # rồi mở http://127.0.0.1:8899/
```

`404.html` dùng đường dẫn tuyệt đối tính từ gốc tên miền (`/blog.html`), nên
muốn thử riêng trang ấy thì phục vụ thư mục kho ở gốc như lệnh trên.

## Tên miền

Site chạy ở **https://jemappellehuong.com** (tên miền P.A Việt Nam, đăng ký
20/10/2026). Không thêm tệp `CNAME`: site deploy bằng GitHub Actions, tên miền
khai ở Settings → Pages. Mọi URL tuyệt đối (canonical, og:, sitemap, JSON-LD)
dùng tên miền này; đường dẫn tuyệt đối nội bộ không có tiền tố
`/Je-mappelle-Huong/`.

**Hai địa chỉ cũ phải giữ chuyển hướng, đừng bỏ:**
`thuyhuongctu.github.io/Je-mappelle-Huong/` (GitHub tự lo khi khai tên miền
riêng) và `jemappellehuong.id.vn` (dùng từ 18/10 tới 20/10/2026 — ngắn, nhưng
đủ để có nơi trỏ tới; phải trỏ 301 sang `.com` và duy trì, không để hết hạn).

**Đổi tên miền thì nhớ cả những chỗ ngoài tệp HTML:** `robots.txt`,
`CITATION.cff`, `BASE_URL` trong `scripts/rebuild-sitemap.py`, dòng `curl` đối
chiếu trong `.github/workflows/update-sitemap.yml`, `scripts/check-site.py`,
`assets/css/site-chrome.css`, và `README.md`. Lần chuyển sang `.com` đếm được
**92 chỗ trên 26 tệp**.

Hai chỗ **ngoài kho này** cũng ghi địa chỉ trang: `index.html` của kho
`Research-Office` (hai liên kết về trang chủ) và các bản ghi Zenodo đã công bố.
Bản ghi Zenodo đã phát hành thì không sửa được — đó chính là lý do phải giữ
chuyển hướng từ địa chỉ cũ vĩnh viễn.

## Bộ màu đất sét

Dùng chung cho mọi trang, khai lại ở đầu mỗi tệp HTML:

```
--paper #f6f1e7   --surface #fffcf5   --ink #1c1814
--muted #6f6459   --line   #e2d8c7    --clay/--accent #c45c3a
--river/--accent2 #3f6f68              --amber/--gold  #b8842c
```

Mỗi trang tự khai ba lần: mặc định, `@media(prefers-color-scheme:dark)` có bọc
`:root:not([data-theme=light])`, và `:root[data-theme=dark]`.

**Chữ màu đất nung thì dùng `--clay-ink`, đừng dùng `--clay`/`--accent`** (từ
08/11/2026). Đất nung `#c45c3a` làm chữ trên nền giấy chỉ đạt **3,4–4,1**, dưới
ngưỡng WCAG 4,5. Đo bằng axe ra khoảng 200 chỗ trên 11 trang. Nên có hai cặp
khai cạnh `--clay`/`--accent`:

```
sáng: --clay-ink #a54d31  --on-clay #fff      (4,57 trên #f3e4da, 5,67 chữ trắng)
tối : --clay-ink #e08055  --on-clay #17130f   (6,2 chữ mực)
```

- `--clay` vẫn giữ nguyên cho mảng màu, viền, bản đồ: đấy là neo.
- Nút nền đất nung có chữ dùng `background:var(--clay-ink);color:var(--on-clay)`.
  Chữ trắng trên `#e08055` ở chế độ tối chỉ 2,84.
- `site-chrome.css` viết `var(--clay-ink,var(--accent,#c45c3a))` để trang chưa
  khai vẫn chạy.
- `vanphong.html` đã chuyển ngày 08/11/2026, cùng lúc với `index.html` của kho
  Research-Office. `trangvien.html` chuyển ngày 24/11 — trang ấy đặt tên biến
  riêng nên dùng `--nhan-chu` / `--tren-nhan`, kèm bí danh `--clay-ink` /
  `--on-clay` cho CSS dùng chung đọc được.

**Đổi mực chưa chắc đủ — có chỗ lỗi nằm ở NỀN.** Đo trong trang viên: cả sau
khi đổi sang `#a54d31`, nền `#F0E0CB` (đầu tối của dải khối đất sét) vẫn chỉ
cho 4,38 và nền hồng `#F8DCE4` cho 4,41. Nâng mỗi nền một bậc sáng, giữ nguyên
sắc và độ bão hoà, là qua: `#F2E5D3` (4,57) và `#FAE5EB` (4,71). Cũng vậy, chữ
trắng trên `#C77A2E` của huy hiệu số chỉ **3,36** — tệ hơn cả chỗ đất nung và
chẳng liên quan gì tới nó; hạ xuống `#A66626` thì được 4,62. Nhưng `#C77A2E`
còn là **màu khu «Lối kể chuyện»**, mà màu khu là neo, nên chỗ ấy để nguyên.

**Đo bằng trang đang chạy, đừng tính tay từng cặp.** Duyệt mọi phần tử có chữ,
lấy màu chữ và màu nền **thật sự tô** (leo cây cha tới nền đục đầu tiên), rồi
xét ngưỡng theo cỡ chữ và độ đậm. Cách ấy mới lòi ra chỗ hỏng **toàn site** mà
đọc tệp không thấy: `assets/css/music.css` dòng 60 viết
`color: var(--accent,#c45c3a)` cho `.hm-bai:hover`, và tệp ấy dùng chung cho
mọi trang có widget nhạc. Nay viết `var(--clay-ink,var(--accent,#c45c3a))`.

Ba thứ tiếng bằng lớp `.lang-vi` / `.lang-en` / `.lang-fr`, ẩn hiện theo
thuộc tính `lang` của `<html>`; khoá nhớ là `huong_lang`, `huong_theme`.

**Mặc định là tiếng Anh, cho mọi khách.** Trước đây có dò `navigator.language`
rồi rơi về `vi`; nay bỏ hẳn phần dò ấy: quy tắc chỉ còn *lựa chọn đã lưu của
khách → `en`*. Khách bấm nút đổi sang thứ tiếng khác thì lựa chọn ấy được nhớ
và vẫn thắng. Thẻ `<html lang>` tĩnh cũng phải là `"en"`, nếu không thì loé
tiếng Việt một nhịp trước khi JavaScript chạy.

Quy tắc ấy nằm rải ở **mười trang HTML** (mỗi trang một bản chép), cộng
`site-chrome.js`, `dongho.js`, `music.js`. Thêm trang mới thì nhớ cả ba tệp
dùng chung. Năm mô-đun trò chơi và `assets/canh/thap.html` không cần sửa vì
chúng đọc thẳng `document.documentElement.lang`; riêng cảnh tháp khi nhúng
phải truyền `?lang=` tường minh cho **cả hai** thứ tiếng, vì trong iframe nó
không thấy thẻ `<html>` của trang cha.

Đầu trang và chân trang dùng chung do `assets/js/site-chrome.js` dựng, không
viết lại trong từng tệp.

## Năm mô-đun trò chơi của trang viên

`achievements.js`, `side-quests.js`, `play-loop.js`, `minigame.js`,
`story-quest.js` dựng chữ bằng JavaScript nên không dùng được lớp `.lang-*`.
Cả năm tệp dùng chung một cách:

```js
const NG=()=>document.documentElement.lang==='en'?'en':'vi';
const T=o=>typeof o==='string'?o:(o[NG()]||o.vi);
```

Chuỗi trong dữ liệu là `{vi,en}`, và **đọc `lang` ngay lúc vẽ**, đừng nhớ lại
lúc nạp — khách đổi ngôn ngữ giữa chừng thì bảng đang mở phải vẽ lại đúng.
Mỗi mô-đun tự theo dõi `lang` bằng `MutationObserver` trên `<html>`; riêng
`play-loop.js` thì không cần vì nhãn của nó vẽ lại mỗi khung hình trong
`scan()`. Bảng đang mở phải nhớ là bảng nào để mở lại đúng nó; `minigame.js`
không vẽ lại ván đang chơi, chỉ vẽ lại màn giới thiệu.

Trang viên chỉ có **hai thứ tiếng** (vi/en), không có tiếng Pháp.

## Trang viên 3D (`trangvien.html`)

- Nhân vật là **ảnh phẳng luôn xoay về máy quay**, không phải khối 3D. Ảnh
  khai trong `DANG_ANH`, tỉ lệ trong `DANG_TL`.
- `DANG_TL` phải **đúng bằng rộng/cao của tệp ảnh**. Ảnh phải cắt sát người.
  Đặt sai thì nhân vật bị kéo bè ngang mà nhìn không ra, vì viền trong suốt
  quanh người che mất.
- Dáng do `dangHopCanh()` quyết định, theo thứ tự: đạp xe → dáng xe; chèo
  xuồng → dáng thuyền; đứng trong khu có dáng riêng → dáng khu; còn lại theo
  nét mặt. Đừng gọi thẳng `datDang()` từ chỗ khác, sẽ bị ghi đè.
- Ba phương tiện trong `phuongTien`: `'bo'`, `'xe'`, `'xuong'`. Tốc độ, nhãn
  nút, biểu tượng đều tra bảng (`PT_TOC`, `PT_NHAN`, `PT_BIEU`, `PT_TIEP`);
  hai nút đổi phương tiện hiển thị phương tiện **kế tiếp**, không phải phương
  tiện đang dùng.
- **Xuồng chỉ đi trên sông.** `trenNuoc()` xét điểm có nằm trong đa giác mặt
  sông không; `vienSong` lấy từ chính hình dựng mặt sông, nhớ đổi dấu trục
  (mặt sông xoay -90° quanh X nên điểm `(x,y)` rơi xuống thành `(x,0,-y)`).
  `benGanNhat()` thả xuồng vào **giữa dòng**, không phải chỗ nước gần nhất -
  thả sát mép thì chèo vài bước là húc bờ. `chenNuoc()` khi chạm bờ thì lái
  chệch dần tới ±1,4 rad để lướt dọc bờ; tách theo hai trục x/z là không đủ
  vì sông chạy xiên.
- Chèo xuồng và phần «tự đi tới khu» loại trừ nhau: các khu đều trên bờ, mà
  phần tự đi không xét mặt nước nên sẽ kéo xuồng lên cỏ. Vào xuồng thì xoá
  `mucTieuDi` và huỷ tour; đang chèo mà có đích thì tự chuyển về đi bộ.
- Màn hình có **chín cụm nổi do năm tệp CSS khác nhau đặt chỗ**;
  `assets/css/hud-gon.css` sinh ra chỉ để chúng khỏi chồng nhau. Thêm cụm mới
  thì phải canh lại ở đó.
- Bảng nội dung một khu và bảng trợ giúp dùng chung một bảng; cả hai đều phải
  đặt lớp `body.dang-doc-khu` để các cụm nổi ẩn đi.

## Tám bức vẽ trên bản đồ trang viên

Bảng «Bản đồ trang viên» (`#toancanh`) trước đây đánh số 1–8 lên từng khu; nay
mỗi khu là một huy hiệu tròn có **bức vẽ đúng công trình có thật ở khu ấy trong
cảnh 3D** — chồng hồ sơ và kính lúp, rương kho báu, nhà sàn sách, sân khấu tre,
bảng làng, nhà chính, đèn lồng, hải đăng. Bảng `TRANH_KHU` nằm ngay trên
`veBanDoLon()`.

Ba điều ràng buộc, đã đo chứ không đoán:

- **Vẽ trong hộp 32×32, nhưng huy hiệu là hình tròn.** Nửa đường chéo của hộp
  là 22,6 trong khi vành chỉ bán kính 17, nên bốn góc hộp lòi ra ngoài. Giữ nét
  trong vòng bán kính 14 quanh `(16,16)`.
- **Cỡ thật: 38px trên máy tính, 28px trên điện thoại.** Khung SVG 400 đơn vị
  hiện ra 446px ở bề ngang 1180 và 338px ở bề ngang 390. Nét mảnh hơn ~1,2 đơn
  vị sẽ biến mất ở cỡ điện thoại — dùng mảng đặc, đừng dùng nét.
- **Đừng để hai khu cùng một dáng.** Thư viện và Nhà chính trong cảnh 3D đều
  mái đỏ; vẽ y như thế thì ở 28px không phân biệt nổi. Thư viện vẽ thành nhà
  sàn có cột và thang (đúng như phụ đề «Nhà sàn tri thức»), khác hẳn dáng nhà
  chính có cửa sát đất.

Huy hiệu to lên (bán kính 16 → 17) nên **ao sen giữa bản đồ phải nhỏ lại** (15
→ 12): khu Nhà chính chỉ cách tâm ao 26 đơn vị, để nguyên thì hai hình dính vào
nhau.

Số thứ tự vẫn còn, nhưng ở **danh sách bên cạnh**, vì đó mới là chỗ nó làm
việc: nó là phím tắt 1–8. Dòng mẹo dưới bảng phải nói đúng chỗ ấy.

Bảng «Đi đâu?» (`bd-chon`, mở từ bản đồ tròn ở góc) vẫn dùng emoji — `TRANH_KHU`
khai trong phạm vi của `#toancanh` nên chỗ kia không với tới.

## Mặt đất và lối mòn trang viên

Mặt đất **không còn là `CircleGeometry`**. Đĩa quạt ấy chỉ có 73 đỉnh, toàn
nằm ở mép, nên không có chỗ nào đặt vân — cảnh vì thế có một mảng phẳng trơn
một màu chiếm gần nửa khung hình. Nay là `RingGeometry(.02, 68, 132, 36)`,
4 921 đỉnh, tô bằng **màu theo đỉnh** (`vertexColors`). Vành sẫm riêng ngày
trước gộp luôn vào đây nên bớt được một mesh.

`material.color` phải để **trắng**: với `vertexColors` nó là hệ số *nhân*.
`datMauGoc` cũng là trắng, còn noir đặt `nenDat:'#241B15'` thì nhân xuống
thành nền nâu sẫm — đúng ý, không phải sửa gì thêm ở `apThoiKhac()`.

**Gò chỉ nâng ở ngoài vòng đi lại.** Bắt đầu từ bán kính 50 và theo bình
phương, nên ở 52 (`BAN_KINH`) mới cao 0,03 đơn vị. Đo lại sau khi dựng: **0
đỉnh** trong vòng 52 lệch quá 0,05. Nhờ thế mọi công trình, cây cối và nhân
vật giữ nguyên độ cao, không phải viết hàm tra chiều cao địa hình. Muốn làm
địa hình thật cho cả bản đồ thì phải tra chiều cao cho từng thứ một, kể cả
`nhanVat.position.y` — đó là việc khác, đừng lẫn vào đây.

Chỗ sông cắt qua vành ngoài phải **ép phẳng** (sông chạy tới x = ±62, tức ra
ngoài vòng 52), nếu không gò nhô lên xuyên qua mặt nước.

Vân cỏ dùng **ba tần số** chồng lên nhau. Một tần số thôi thì ra những mảng
tròn đều, nhìn phát hiện ngay là hàm sin.

Khi tính màu theo vị trí, nhớ mặt đất xoay -90° quanh X nên đỉnh `(x,y)` rơi
xuống thế giới thành `(x, 0, -y)`. Quên dấu trừ thì vân cỏ và bờ cát lệch sang
đúng phía đối diện so với sông thật.

### Một nguồn dữ liệu, nhiều nơi dùng

Đã dính **ba** lần vì chép lại hình dạng thay vì lấy từ nguồn — cùng một công
thức sai, cùng một kiểu hỏng:

- **Sông trên bản đồ vẽ ngược phía** suốt bấy lâu. Bản đồ dùng một công thức
  sin riêng, `z = sin(x*.05)*7 + 8`, cho z từ 1 tới 15 — toàn dương; mà
  `vienSong` đo được nằm ở z từ **-21 tới 2**. Nay bản đồ vẽ thẳng từ
  `vienSong`.
- **Lối mòn** nay khai ở `TUYEN_MON` ngoài hàm `loiDi()`, để bản đồ vẽ lại
  chính mạng ấy.
- **Cỏ mọc giữa sông.** `coLua()` và `luongHoa()` né sông bằng đúng công thức
  sin sai ấy. Đo bằng 200 000 mẫu trong cảnh đang chạy: **8,25%** số vị trí
  lọt qua guard cũ nằm trên mặt nước — với 900 bụi cỏ là khoảng **74 bụi mọc
  giữa dòng**. Nay cả hai dùng `xaSong()`, và đếm lại được **0** bụi trên
  nước.

Quy tắc rút ra: hễ thấy một hằng số hình học viết tay ở chỗ thứ hai, đi tìm
nguồn của nó. Ba lần rồi.

**Lần thứ tư, 20/10:** công thức ấy còn nằm ở **ba chỗ nữa** mà ba lần trước
không ai dò tới — **26 bông sen**, **3 thuyền nan** và **bản đồ tròn ở góc**
(bản đồ lớn `#toancanh` đã sửa, bản đồ góc `veBanDo()` thì sót). Đo trong cảnh
đang chạy: **0/26** sen và **0/3** thuyền nằm trên nước. Nay sen và thuyền đặt
bằng `trenNuoc()` + `canhBo()`, bản đồ góc tô thẳng đa giác `vienSong`; đo lại
được 26/26 và 3/3. Dò bằng `grep -n "sin(x\*\.05)"`: nay chỉ còn trong chú thích.

`canhBo(x, z)` là khoảng cách tới **mép** sông dù điểm ở trên nước hay trên bờ;
`xaSong()` nay gọi nó và trả 0 khi điểm trên nước. Đặt thứ gì ven bờ **phía
trong nước** (sen, thuyền neo) thì phải dùng `canhBo()`, vì `xaSong()` không
phân biệt sát bờ với giữa dòng. `huongBo()` cho góc quay để vật nằm dọc bờ.

Danh sách lối mòn cũ là **một đường đi liền mạch**, nên muốn rẽ nhánh phải
quay ngược lại — mỗi lần quay ngược dựng thêm một tấm phẳng nằm đè khít lên
tấm cũ, cùng `y = 0,07`, hai mặt tranh nhau. Đếm được 16 tấm cho 11 đoạn thật.
Nay viết thành từng **tuyến riêng** rồi bỏ trùng bằng khoá hai đầu đoạn: 14
tấm cho đủ **tám** khu.

Trước đó hai khu **không hề có lối mòn nào dẫn tới** — «Lối kể chuyện»
`(-16,42)` và «Kho tương lai» `(-12,-38)`.

## Mô hình ngoài (Kenney) trong trang viên

Dừa ven sông (`duaVenSong()`) là mô hình CC0 của Kenney nạp bằng `GLTFLoader`.
Hai chỗ đã vấp ở cảnh thử, đừng mắc lại khi thêm mô hình Kenney khác:

- **Nature Kit khai `metallicFactor = 1` cho mọi vật liệu.** Trang viên không có
  ảnh môi trường nên vật «kim loại» hiện gần đen. Gán vật liệu qua `vatLieu()`
  (đặt `metalness: 0`), đừng giữ vật liệu gốc.
- **Watercraft Kit dùng ảnh màu ngoài** `Textures/colormap.png`, chép thiếu thì
  nạp lỗi. Nature Kit thì không.

Màu: dùng lại màu **đã có** trong cảnh (gỗ thuyền `#C08A5A`, lá tre `#79B25C`),
đừng nhuộm sang màu mới — bảng màu cảnh 3D đã gom có chủ đích (mục «Bảng màu
trang viên»). Đặt thì **gom cụm** tránh nước, tám khu, cầu, lối mòn; 17 cây chỉ
thêm 37 mesh.

## Ánh sáng trang viên

Số thật **không nằm ở chỗ khai đèn** mà ở `BC_CH` — bảng bốn thời khắc
(`sang` / `chieu` / `dem` / `noir`). `apThoiKhac()` ghi đè giá trị khởi tạo
ngay lúc nạp, nên sửa chỗ khai đèn là vô ích.

Thước đo là **tỉ lệ đèn phụ trên đèn chính**, và «đèn phụ» phải tính **cả đèn
trời lẫn đèn viền**. Trước đây tỉ lệ ấy là 0,81 ở buổi chiều (đèn trời 0,75 +
một đèn phụ cố định 0,35 mà `apThoiKhac()` không hề động tới, chia cho đèn nắng
1,35) — mọi khối được rọi gần như đều từ mọi phía nên cảnh bẹt hoàn toàn. Nay
giữ khoảng **0,31** cho hai buổi ban ngày.

Đã mắc một lần rồi: hạ đèn trời mà lại đặt đèn viền 0,52 thì **bù lại gần hết**,
tổng đèn phụ vẫn 1,04 — đo ra thì vùng tối không sâu thêm chút nào. Đèn viền
phải rất nhẹ (0,10–0,18).

Cũng đã mắc: nâng đèn chính **và** nâng phơi sáng cùng lúc thì vùng sáng cháy
trắng. Hình khối sinh ra từ **tỉ lệ**, không từ tổng lượng sáng — nâng đèn
chính thì giữ nguyên hoặc hạ phơi sáng.

Khung bóng `BONG_NUA` ±34 và **chạy theo tầm nhìn**: tâm đặt trước mặt nhân vật
`BONG_TRUOC` = 16 đơn vị theo hướng máy quay, không phải ngay dưới chân — đặt
dưới chân thì phần xa trong tầm mắt mất bóng. Mỗi texel còn 0,033 đơn vị thay
vì 0,051. Bóng «bơi» khi khung dịch không thành vấn đề ở đây: khung chỉ dịch
khi nhân vật hoặc máy quay động, mà lúc ấy cả cảnh đang động.

Vị trí đèn trong `nangViTri` phải **kéo về một khoảng cách cố định** (`NANG_XA`
= 72) rồi mới dùng. Đèn định hướng chỉ quan tâm hướng, mà mấy thời khắc mặt
trời thấp khai vị trí rất gần gốc toạ độ (noir: `[-18,9,21]`, dài 29) — để
nguyên thì có vật nằm gần đèn hơn mặt phẳng `near` của khung bóng và bị cắt.

### Đo thế nào

Chụp **cùng một khuôn hình** trước/sau: đặt thẳng `nhanVat.position` và
`gocMay`, đừng chờ nhân vật đi bộ tới. Nhớ **đóng bảng bản đồ** (nó tự mở ở
bước hướng dẫn đầu) *rồi mới* bấm qua ba bước `#th-guide-next` — bảng bản đồ
nằm trên nên hướng dẫn không bấm được.

Cắt một vùng thuần cảnh 3D rồi đo ba con số. «Độ lệch chuẩn» của cả vùng
**không dùng được** — nó lẫn màu khác nhau giữa các vật với bóng đổ trong một
vật, và đã cho kết quả sai một lần. Dùng:

- **bách phân vị 3 và 97**: vùng tối phải sâu xuống, vùng sáng nên giữ nguyên;
- **năng lượng tần cao** = độ lệch chuẩn của `ảnh − ảnh_làm_mờ(σ=9)`: đây mới
  là bóng đổ trong từng vật.

Đo ở buổi chiều, vùng các khối cầu: p3 172 → 130, biên độ 49 → 75, năng lượng
tần cao 8,24 → 14,15.

Máy chủ thử tại chỗ phải là bản **đa luồng** (`ThreadingMixIn`); bản
`python3 -m http.server` một luồng bị nghẽn khi Chromium mở nhiều kết nối, lần
tải sau treo luôn. Chặn `*.mp3/mp4` trong Playwright cho nhẹ.

## Kiến trúc tám khu

Mỗi khu trước đây chỉ là một đĩa đất tôn cao, một vành màu, và tấm biển trên
hai cột — không có thềm để bước lên, không có nét dọc nào, nên nhìn từ xa là
một cái đĩa chứ không phải một *chỗ*. Nay có bốn thứ lặp lại ở cả tám khu:
**thềm bậc, lan can, hai cột cổng có đèn, mái ngói nhỏ che biển** (`KT_HH`,
`dungKienTruc()`).

**Cổng đứng ở chân thềm, không phải trên nền.** Đặt trên nền thì hai cây cột
chỉ lạc giữa sân; đặt ở chân thềm thì khách đi xuyên qua rồi mới bước lên,
đúng thứ tự của một lối vào.

**Hình học khai một lần cho cả tám khu.** Đo trước khi làm: 1 603 mesh mà dùng
tới 1 161 hình học — gần như mỗi mesh một hình riêng. Hai thứ đông nhất (cột
lan can 64 cái, bậc thềm 24 cái) dựng bằng `InstancedMesh`. Kết quả: **+80
mesh nhưng chỉ +1 lệnh vẽ**, và số hình học còn *giảm* (1 161 → 1 157).

`InstancedMesh` đặt theo toạ độ **thế giới**, không phải toạ độ trong nhóm của
khu — nhớ cộng `khu.vt` vào.

Vòng lan can là `TorusGeometry` có `arc`. Torus nằm trong mặt phẳng XY và cung
bắt đầu từ góc 0; nhóm bao ngoài xoay -90° quanh X để hạ xuống mặt phẳng XZ,
khi ấy điểm góc φ rơi xuống `(R·cos φ, 0, −R·sin φ)` — nên muốn khoảng hở quay
về +z thì cung phải bắt đầu ở −90° cộng nửa khoảng hở.

### Biển chỉ đường chưa bao giờ hiện đúng

Lỗi có sẵn, đo mới thấy. Tấm biển vốn là một `ExtrudeGeometry` có dán ảnh,
nhưng `ExtrudeGeometry` **sinh toạ độ ảnh bằng chính toạ độ của hình phẳng**:
ở đây u chạy −2,2…2,2 và v chạy −1,1…1,1 thay vì 0…1. Đo được **91,9% số đỉnh
nằm ngoài khoảng 0…1**, mà kiểu bọc là `ClampToEdge`, nên gần hết mặt biển chỉ
là pixel mép bị kéo dãn. Thêm nữa, ảnh vẽ hình chữ nhật **bo góc** nên bốn góc
trong suốt, mà vật liệu không bật `transparent` → bốn góc hiện ra **đen**.

Sửa: mặt biển là `PlaneGeometry` (toạ độ ảnh đúng 0…1) đặt trước khung bo góc,
và ảnh lấp kín cả khung trước khi vẽ viền.

**`hopTron()` dày hơn con số truyền vào.** Nó là `ExtrudeGeometry` có vát dày
0,06 mỗi bên, nên `hopTron(w, h, .34, …)` thật ra dày **0,46**. Đặt mặt biển ở
z 4,10 trước khung ở 3,9 thì vẫn bị khung che, vì mặt trước của khung ở 4,13.
Phải 4,24.

## Máy quay và chế độ ngắm toàn cảnh

Ống kính đi bộ là **38°**, không phải 46° như trước. 46° là góc rộng của trò
chơi bắn súng: phối cảnh mạnh, vật gần phình ra, cả trang viên nhìn như đồ
chơi rải trên bàn. Cảnh tháp mượn của ThreeUI để **11°**, gần như phép chiếu
trực giao — nhưng 11° gắn lên máy quay bám nhân vật thì khách mất phương
hướng, đi vài bước là lạc.

Thu góc lại thì vật cũng nhỏ đi, nên **khoảng cách máy quay phải nhân lên
`tan(23°)/tan(19°) = 1,23`** mới giữ được cỡ khuôn hình. Độ cao nhân 1,12.
Quên bước này thì nhân vật teo lại giữa màn hình.

**Chế độ ngắm toàn cảnh** (`doiNgamCanh()`, phím `C`, nút trong bảng bản đồ):
máy quay rời nhân vật, bay một vòng quanh trang viên ở bán kính 104, cao 50,
ống kính **20°**. Đây là chỗ duy nhất dùng được ống kính thật dài. Ba thứ phải
đổi theo, nếu không khuôn hình hỏng:

- **Khung bóng mở ra ±58.** Khung ±34 chạy theo tầm nhìn chỉ hợp lúc đi bộ; ở
  đây cả trang viên nằm trong khuôn hình nên chỗ nào mất bóng là thấy ngay.
- **Sương kéo xa gấp 2,6 lần.** Sương vốn đặc hẳn từ 130 đơn vị, mà máy quay
  đứng cách tâm 104 — để nguyên thì cả trang viên chìm trong sương. Tính hệ số
  ngay trong `apThoiKhac()` chứ không tính lúc bật, để đổi thời khắc giữa
  chừng vẫn đúng.
- **Cất mây.** Mây bay ở độ cao 20–30 nên có đám rơi đúng trước ống kính, che
  nửa khuôn hình.

**Dọn màn hình thì làm ngược lại đừng liệt kê.** Năm mô-đun trò chơi tự gắn
thẻ của chúng vào `body` lúc chạy, nên danh sách viết tay luôn lạc hậu — đã
thử và sót đúng bốn cụm. Quy tắc dùng được là
`body.dang-ngam > *:not(#san):not(#ngam-meo){display:none !important}`.

## Bảng màu trang viên

### Đếm màu cho đúng

`trangvien.html` có **ba khối `<style>`**. Cắt CSS bằng
`s.replace(''.join(cac_khoi), '')` thì **không khớp gì cả** — phép nối chỉ ra
một chuỗi liền, mà trong tệp ba khối nằm rời nhau. Đã đo sai một lần vì thế và
báo nhầm «108 màu trong cảnh 3D»; đúng ra là 58. Phải xoá theo **vị trí đầu
cuối**, không xoá theo chuỗi.

Bốn vùng màu tách bạch, đừng trộn khi đếm hay khi sửa:

| vùng | là gì | có được đụng không |
| --- | --- | --- |
| ba khối `<style>` | giao diện, bộ màu đất sét chung của trang web | không, đấy là việc khác |
| `BC_CH` | bốn thời khắc | chỉ sửa có chủ đích |
| mảng `KHU` | tám màu khu + HTML trong bảng nội dung | tám màu khu là **neo**, không đổi |
| còn lại | cảnh 3D + `TRANH_KHU` | đây mới là chỗ gom màu |

### Gom màu: bỏ bản sao, đừng đổi ý đồ

Gom theo **ΔE trong không gian Lab**, duyệt từ màu dùng nhiều tới màu dùng ít,
giữ màu đầu của mỗi cụm. Ngưỡng **ΔE < 8** là chỗ mắt không phân biệt được
từng màu một. Neo cố định: tám màu khu, nước, năm sắc cỏ của mặt đất, lối mòn,
chấm hồng của nhân vật, và ba bậc giấy `#FFFCF5` / `#F6F1E7` / `#E2D8C7` lấy
từ chính bộ màu đất sét của trang web — nhờ thế cảnh 3D và các trang web dùng
chung một họ giấy.

Kết quả: cảnh 3D **58 → 46** màu, tám bức vẽ bản đồ 38 → 33, cả tệp 261 → 243.
Lệch lớn nhất khi gom: ΔE 7,8.

### Nhiều sắc không phải là vấn đề — cùng một bậc sáng mới là

Bốn màu `tham` trong `BC_CH` tô **14 vòng tròn bán kính 3–9** phủ phần lớn mặt
đất. Đo ra thì chúng chênh nhau **1 bậc sáng** ở buổi chiều (81, 79, 80, 79),
và 4–7 bậc ở ba thời khắc kia. Bốn màu mà về giá trị sáng là một, nên mặt đất
không có lớp lang dù có tới bốn sắc.

Cách sửa: **giữ nguyên sắc và độ bão hoà, chỉ trải lại độ sáng** quanh đúng
giá trị trung bình cũ, bốn bậc cách nhau khoảng 21 điểm. Giữ trung bình thì độ
sáng chung của cảnh không nhảy, chỉ có cấu trúc hiện ra — đo được: trung vị
giữ nguyên 209, còn bách phân vị 3 xuống 136 → 125 và năng lượng tần cao lên
14,86 → 18,91.

Với noir và đêm phải **chặn sàn** độ sáng (không dưới 0,03) kẻo ra mảng đen
đặc.

## Cảnh tháp mượn từ ThreeUI (`assets/canh/thap.html`)

Bóc từ `src/shaders/japanese-tower/Towers.html` của
<https://github.com/MengTo/threeui> — **MIT, Copyright (c) 2026 Meng To**,
toàn văn ở `assets/vendor/threeui-LICENSE.txt`. Kho ấy là thư viện **React**
(`peerDependencies: react >=18 <20`), cần npm + Vite, nên **không cắm thẳng
vào trang tĩnh được**. Nhưng trong `src/shaders/**` có 70 tệp `.html` chạy độc
lập — chính bản vanilla trước khi bọc React. Đấy là đường dùng được.

Bốn điều đã đo, để lần sau khỏi dò lại:

- **2,4 MB của tệp gốc gần hết là dữ liệu nhúng**: 593 KB three.js, 1 063 KB
  nhạc nền base64 (44% tệp), 564 KB ảnh nền. Mã cảnh thật chỉ ~190 KB. Bỏ
  three và nhạc thì còn 712 KB. `loadBuf()` vốn đã trả về null khi khoá rỗng
  nên bỏ nhạc không phải sửa gì thêm.
- **Chạy được trên r128** dù kho khai `three >=0.149`: cảnh chỉ dùng 40 lớp,
  đều có từ r128, và đã có sẵn nhánh `if(...!==undefined)` cho cả
  `sRGBEncoding` lẫn `SRGBColorSpace`. Kiểm bằng Chromium: không lỗi nào.
- **Nhãn các nút do JS ghi lúc chạy** từ `id` trong `STYLES`/`WEATHER`/`TIMES`.
  Sửa chữ trong HTML là vô ích — phải dịch trong `setBtn()`. Cũng vậy,
  `applyStyle(2)` ở cuối tệp mới quyết định kiểu lúc mở, không phải giá trị
  khởi tạo của `styleIdx`.
- **`.sub-cn` ghi bằng `textContent`**, nên `&nbsp;` hiện ra thành chữ. Muốn
  khoảng trắng không ngắt thì dùng thẳng ký tự U+00A0.

Bản gốc hiện **phần trăm âm** vài giây đầu (đo được −19%) vì mốc thời gian bắt
đầu trước 0 cho máy quay kịp ổn định. Đã chặn ở chỗ hiện chữ, không đụng đồng
hồ.

Ba chỗ nữa đã vấp rồi mới thấy:

- **Tệp gốc viết `<!doctype html>` chữ thường.** Tìm `<!DOCTYPE html>` chữ hoa
  thì `str.replace` không báo gì mà cũng không làm gì - ghi nguồn MIT tưởng đã
  chèn hoá ra không có. Chèn xong phải kiểm lại bằng `grep`, đừng tin lời gọi.
- **Bảng màu phải khai ở cả hai nơi.** `THEMES` trong JS ghi đè lúc chạy, nhưng
  khung hình đầu tiên vẫn vẽ bằng `:root`, nên để nguyên thì loé bảng màu cũ
  một nhịp.
- **Đừng đổi tên `const T=THREE`** để lấy chữ `T` cho hàm dịch: có 169 chỗ gọi
  `T.`. Hàm dịch ở tệp này tên là `TR()`.

Trang nhúng vào khu «Kho tương lai» của trang viên bằng iframe, **gắn lúc mở
bảng và gỡ lúc đóng** (`gamThap()` / `goThap()` trong `trangvien.html`): đây là
cảnh WebGL thứ hai, để nó chạy song song với trang viên thì nặng máy, mà gỡ
node là cách chắc chắn nhất để trình duyệt thả ngữ cảnh WebGL và vòng lặp vẽ.
Ngôn ngữ truyền qua `?lang=` vì trong iframe nó không thấy thẻ `<html>` của
trang cha.

**Không khai trong `sw.js`**: tệp nặng 718 KB, thêm vào thì bộ nhớ đệm tăng
16%, mà đây chỉ là phần tô điểm - không có mạng thì bảng khu vẫn đọc được, chỉ
thiếu cảnh tháp.

Kiểu tháp Việt Nam (`buildThap`, các giai đoạn NỀN MÓNG → THÂN THÁP → MÁI NGÓI
→ TẦNG TRÊN → ĐỈNH THÁP) **có sẵn trong bản gốc**, không phải ta thêm vào.

Cảnh nào khác trong kho ấy cũng cần đối chiếu trước: phần lớn kéo Tailwind,
GSAP, Iconify, Google Fonts, và ảnh từ kho Supabase riêng của tác giả —
`ASSET-LICENSES.md` nói rõ **media ngoài không thuộc giấy phép MIT**.

## Kiểm bằng trình duyệt thật

**Playwright chạy ở Node, không ở Python.** Đo lại 10/11/2026: không bản
`python3` nào trong máy `import playwright` được — cả `/usr/bin/python3` lẫn
`python3` mặc định đều không. Gói nằm ở
`/opt/node-tools/node_modules/playwright` (1.63.0). Ghi chú cũ bảo dùng bản
Python ở `/usr/bin/python3`; nay sai, đừng thử lại.

```js
import pw from '/opt/node-tools/node_modules/playwright/index.js';
const { chromium } = pw;
const b = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: ['--enable-unsafe-swiftshader', '--use-gl=swiftshader'] });
```

Riêng dòng `import` ấy vấp hai lần mới qua, cả hai đều không đoán ra:

- **`import ... from 'playwright'` không tìm ra gói** nếu script nằm ngoài
  `/opt/node-tools` (`ERR_MODULE_NOT_FOUND`): ESM phân giải theo thư mục của
  chính tệp script, và `NODE_PATH` không áp dụng cho ESM. Phải viết đường dẫn
  tuyệt đối. Đứng ở `/opt/node-tools` mà chạy thì cũng được, nhưng script
  vẫn phải nằm trong đó.
- **Gói là CommonJS**, nên `import { chromium } from '…/index.js'` báo
  «Named export 'chromium' not found». Phải nhập mặc định rồi rút ra, như trên.

Máy chủ thử tại chỗ thì viết luôn bằng `http` của Node cho cùng một tiến
trình — khỏi phải bắc cầu sang Python, và Node vốn đa luồng nên không dính
chỗ nghẽn ở mục «Đo thế nào». Muốn kiểm `manifest.webmanifest` thì
`fetch` thẳng rồi `json()` ngay trong script ấy, không cần trình duyệt: cách
này bắt được JSON hỏng và đối chiếu được từng `url` của `shortcuts` với tệp
có thật.

Ba giới hạn của môi trường kiểm, **không phải lỗi của trang**:

- ~~Chromium ở đây không có H.264~~ — **đo lại 19/11/2026 thì SAI**: bản
  Chromium hiện tại phát được `.mp4` H.264. Đo trên
  `assets/video/trong-toi-co-mot-nuoc-nam.mp4`: `canPlayType` trả `probably`,
  `loadedmetadata` cho đúng 112,73 giây và 1280×720, `play()` chạy tới giây
  1,46, `video.error` là null. Nên **kiểm video được**, đừng bỏ qua như ghi
  chú cũ dặn;
- `gc.zgo.at` (đếm lượt xem) và Google Fonts bị cổng ra mạng chặn;
- kết xuất bằng phần mềm nên trang viên chạy rất chậm — muốn kiểm phần dáng
  thì đặt thẳng `nhanVat.position` thay vì chờ nhân vật đi bộ tới.

Vào trang viên phải: chờ `#nut-vao` hết `disabled` rồi bấm, sau đó bấm hết ba
bước của `#th-guide-next`.

### Gói tệp Pages nặng 487 MB, và hệ quả của nó

Đo 23/11: cây tệp 497 MB, trong đó **165 tệp `.mp3` chiếm 423 MB** — 85% cả
site. `.mp4` thêm 48 MB. Đây **không** phải chỗ nên dọn: app Chansonia phát
nhạc trực tuyến thẳng từ `jemappellehuong.com/assets/audio`, nên các tệp ấy
phải nằm đó.

Nhưng nửa gigabyte làm bước phát hành mong manh, và đã hỏng thật:

**`deploy-pages` hỏi artifact quá sớm.** Đo ở run 45290404715: artifact
finalize lúc `23:38:04.8` với đủ Artifact ID, rồi `deploy-pages` hỏi lúc
`23:38:05.3` — **nửa giây sau** — và nhận «Found 0 artifact(s)». API danh
sách artifact chưa kịp ghi nhận gói 487 MB. Lỗi hiện ra như lỗi hạ tầng
(«Is githubstatus.com reporting issues…») nên dễ tưởng là nhất thời.

Sửa bằng cách tách `pages.yml` thành **hai job** `build` → `deploy` đúng
khuôn mẫu Pages chính thức, thay vì một job như trước. Job sau phải chờ cấp
máy mới, đủ chục giây cho API kịp. Lần chạy thành công gần nhất trước đó
(#160, 03:12) cùng cỡ gói ấy mà qua được, nên đây là cuộc đua chứ không phải
ngưỡng cứng — tách job là để khỏi phải may.

**Đo lại sau khi sửa: đúng.** Run 45295068626 — `build` tải xong lúc
`00:11:45` và kết thúc `00:11:47`, `deploy` bắt đầu `00:11:52` rồi hỏi
artifact lúc `00:11:53`. Khoảng cách đi từ **0,5 giây lên 8 giây** và qua
ngay. Không còn là giả thuyết.

**ĐỪNG CHẠY LẠI JOB HỎNG.** `upload-pages-artifact` đặt `overwrite: false`,
nên mỗi lần «Re-run failed jobs» lại tải thêm **một artifact nữa cùng tên**
vào cùng run. Đã đếm tới 4, và lỗi đổi thành «Multiple artifacts named
"github-pages" were unexpectedly found … Artifact count is 4» — từ đó run ấy
không bao giờ qua được nữa. Muốn phát hành lại thì **đẩy một commit mới**.

**Phiên đám mây không chạy lại workflow được.** Cả
`POST .../rerun-failed-jobs` lẫn `POST .../workflows/pages.yml/dispatches`
đều trả **403 «Resource not accessible by integration»**. Cùng loại với chỗ
403 khi tạo kho ở mục «Hai chỗ vấp khi dựng kho mới». Nên khi cần chạy lại,
hoặc nhờ tác giả bấm, hoặc đẩy commit.

### Kiểm bản ĐANG CHẠY

**Chỗ cần đọc vẫn là `sw.js`, không phải trang.** Tệp ấy bé, và số
`jshuong-vNN` trong đó nói thẳng commit nào đang phục vụ. Pages dựng lại cả
cây tệp một lượt, nên số đệm đúng nghĩa là mọi tệp của commit ấy — kể cả tệp
nhạc vài megabyte không đọc nổi qua công cụ — đều đã lên theo.

**Nhưng từ phiên đám mây thì hiện KHÔNG đọc được.** Đo lại 21/10, cả ba
đường đều tắc:

| đường | kết quả |
| --- | --- |
| `curl https://jemappellehuong.com/...` | `connect_rejected` — cổng ra mạng từ chối host |
| Chromium (Playwright) | `ERR_TUNNEL_CONNECTION_FAILED`, cùng cổng ấy |
| Firecrawl `firecrawl_scrape` | **hết hạn mức tài khoản** |

Ghi chú cũ bảo «chặn `thuyhuongctu.github.io`, đọc qua Firecrawl» — nay sai
cả hai vế: chặn **cả tên miền `.com`**, và Firecrawl không còn dùng được.
Đừng thử lại ba đường ấy rồi tưởng trang hỏng.

**Ba cách còn dùng được, theo thứ tự:**

1. **Tác giả tự mở** `https://jemappellehuong.com/sw.js` rồi gửi ảnh chụp.
   Đây là chứng cứ đọc tận nơi, chắc nhất. Trình duyệt trả bản cũ thì thêm
   `?t=1` vào cuối địa chỉ.
2. **Đọc lần chạy `Deploy to GitHub Pages`** của đúng commit ấy qua API
   GitHub. Thành công nghĩa là cả cây tệp của commit ấy đã phát hành — suy
   ra được, nhưng là **suy từ bản dựng chứ không phải đọc tệp thật**, nên
   nói đúng mức ấy, đừng nói chắc như đã đọc.
3. **Mở cổng mạng** cho phiên: trình đơn môi trường đám mây ở thanh tiêu đề
   → *Edit* → *Network access*, thêm `jemappellehuong.com` vào *Allowed
   domains*, giữ nguyên ô *Allow package managers*.
   <https://code.claude.com/docs/en/cloud-environments#network-access>

Nếu sau này Firecrawl dùng lại được: nhớ **nó trả về trang đã qua trình
duyệt**, không phải tệp gốc. Đường dẫn tương đối bị viết thành tuyệt đối,
`controls` thành `controls=""`, và các nút do JavaScript của trang tự chèn
(nút «Hiện lời bài hát») cũng nằm trong đó. Đo mục `#shore` ra **11 dòng
khác nhau mà không dòng nào là khác nội dung**. So chữ nghĩa, đừng so từng
byte. Và đặt `maxAge: 0` để khỏi lấy bản lưu.

## Lời commit

Viết tiếng Việt, giọng bình thường. Nói **vì sao** chứ không chỉ nói đã đổi
gì; nếu có chỗ hỏng có sẵn từ trước thì ghi rõ là có sẵn. Ghi lại đã kiểm
những gì, bằng con số thật.

**Tác giả commit luôn là `thuyhuongctu <thuyhuongctu@gmail.com>`.** Không thêm
dòng `Co-Authored-By: Claude`, `Claude-Session` hay dòng nào ghi công cho công
cụ, kể cả khi hệ thống gợi ý thêm. Gộp PR kiểu squash qua API thì tự đặt lời
commit, vì GitHub sẽ chép dòng đồng tác giả từ các commit trong nhánh sang.
Mô tả PR cũng không thêm dòng «Generated with Claude Code».

Quy định có từ 20/10/2026. Các commit đã gộp trước ngày ấy (#105, #106, #111)
còn mang dòng đồng tác giả; để nguyên vì viết lại lịch sử nhánh chính phải ghi
đè lên GitHub, rủi ro hơn cái được.

## Logo: hai tệp SVG gốc, mọi ảnh sinh lại từ đó

Từ 23/11 logo là **hai** tệp SVG, không phải một:

| tệp | dùng cho | vì sao |
| --- | --- | --- |
| `assets/img/lr-seal.svg` | `lr-seal-round.webp` 1024, ảnh og | con dấu đủ: vành trên «JE M'APPELLE HƯƠNG», vành dưới «LECTURER & RESEARCHER», giữa là LR |
| `assets/img/lr-seal-gon.svg` | favicon, mọi tệp trong `icons/`, `lr-seal-round-144.webp` | bỏ hẳn chữ vành — ở 16px nó không đọc được mà vẫn chiếm chỗ, ép chữ LR phải nhỏ lại |

Mọi tệp PNG/WebP/ICO đều **dựng lại từ hai tệp SVG ấy bằng Chromium**, đừng
sửa tay tệp ảnh. Bản maskable sinh thêm từ `lr-seal-gon.svg` bằng cách thay
`<circle r=49>` bằng `<rect>` tràn viền, vòng còn r=39 và chữ hạ xuống 40.

### `textPath` trên cung: chiều cung quyết định chữ xuôi hay ngược

Vành dưới chạy ngược suốt mấy lượt, phải xoay ảnh mới đọc được. Chữ bám
**theo chiều vẽ** của đường, nên cung vành dưới phải đi **từ mé trái, ngược
chiều kim đồng hồ, xuống đáy, rồi sang phải**:

```
vành trên: M12.33 60.09 A39 39 0 1 1 87.67 60.09   (sweep 1, thuận chiều)
vành dưới: M7.50  38.61 A44 44 0 1 0 92.50 38.61   (sweep 0, ngược chiều)
```

Bán kính hai vành **không bằng nhau, và đúng là phải thế**. Chữ trên cung
thuận chiều mọc **ra ngoài**, chữ trên cung ngược chiều mọc **vào trong**.
Để cả hai cùng r = 39 thì tâm hai dải chữ lệch nhau 5 đơn vị — 51px ở bản
1024. Vành trên r = 39 cỡ chữ 8, vành dưới r = 44 cỡ chữ 6 thì tâm cả hai
rơi vào khoảng 42.

Cung phải **đủ dài cho chữ**. Đã vấp: cung 113 đơn vị mà chữ cần 133 nên
tràn ra và bị cắt. Cung 210° ở r = 39 dài 143, ở r = 44 dài 161; hai dòng
chữ hiện tại cần 96 và 87.

### `apple-touch-icon.png` phải ĐẶC, không được có alpha

iOS **không nhận** nền trong suốt cho biểu tượng màn hình chính: nó ghép
lên **nền đen**, nên một con dấu tròn trên nền trong suốt sẽ hiện thành ô
đen có hình tròn ở giữa. Đã dính đúng một lần — đo ra 25,6% pixel trong
suốt ở bốn góc ngoài hình tròn, trong khi bản cũ là RGB đặc.

Nên tệp ấy dựng riêng: nền `#c45c3a` **tràn viền** (iOS tự bo góc), đặc
hoàn toàn. Kiểm bằng cách đọc pixel góc ảnh — phải ra (196, 92, 58), không
phải trong suốt.

`icon-192`/`icon-512` và hai tệp `lr-seal-round*` thì **giữ nền trong
suốt**, chỗ ấy đúng: chúng nằm trên nền trang. Hai bản maskable vốn kín
khung nên không dính.

`favicon.ico` để **ba cỡ 16/32/48**, ra 8 KB. Thử sáu cỡ thì lên 59 KB mà
không chỗ nào dùng tới cỡ lớn.

### Mỗi tác phẩm một con dấu riêng — đừng chép đè

`Research-Office` **không** dùng bản chép: nó có con dấu riêng «LE BUREAU DE
HƯƠNG» chữ H, vốn đã đúng bộ màu. Đừng thấy nó khác kho chính mà tưởng cũ
rồi ghi đè. `Le-Domaine-de-Huong` thì khác: `assets/img/lr-seal-round.webp`
bên ấy là **chính con dấu Je m'appelle Hương** đứng ở liên kết về trang chủ
(`index.html` dòng 734), nên tệp ấy phải chép theo kho chính; còn
`favicon.ico` và `icons/` của nó là ảnh chân dung Hương, chuyện riêng.

## Ảnh

WebP, cắt sát nội dung. Ảnh nhân vật cần nền trong suốt.

Nguồn là JPG nền đen thì **đừng suy độ phủ ra từ độ sáng**. Đã thử hai lần và
hỏng cả hai: chia ngược màu cho độ phủ thì sai nguyên lý, viền vẫn tối; lấy
độ phủ từ một dải độ sáng mềm thì bóng tối của chính nhân vật — khe giữa tóc
và cổ, nếp gấp sâu — bị tính là nền, thành nửa trong suốt rồi bị phần nối màu
tràn vào, hiện lên nền sáng thành mảng xám rách.

Matte của những ảnh này đen tuyệt đối (đo góc ảnh: đúng 0) và mép nhân vật
rất gọn — diện tích thân chỉ đổi 0,2% khi ngưỡng chạy từ 8 tới 24. Nên làm
thế này, không đoán gì cả:

1. `thân = sáng hơn 12`. Bóng của nhân vật vẫn sáng hơn mức ấy nên ở lại.
2. Khép mép một vòng 3×3 cho hết răng cưa do nén JPEG; giữ cụm lớn nhất; lấp
   những lỗ thủng nhỏ hơn 200px. **Đừng lấp lỗ thủng lớn** — khoảng hở thật
   giữa cánh tay và thân người phải để trong suốt.
3. Độ phủ là nhị phân. Lấy màu của pixel **sáng hơn 40 và là vật liệu thật**
   gần nhất trong lõi, thay vào **hai chỗ**: ngoài lõi (thân co vào 2px), *và*
   những pixel do bước 2 thêm vào mặt nạ. Vế thứ hai dễ quên: pixel khép mép
   hay lấp lỗ thêm vào vốn là nền đen, nằm sâu quá thì quy tắc "ngoài lõi"
   không với tới, nên chúng giữ nguyên màu đen và hiện ra thành **chấm đen
   rải dọc viền** — kẽ ngón tay, mép tóc, khe giữa các lọn. Đo ở dáng chào:
   đúng 310 pixel như thế. Sửa xong thì pixel đen trung tính của cả tám tấm
   giảm 4739 → 545, riêng dáng đạp xe 1740 → 29.
   Pixel cho màu cũng phải là vật liệu thật, nếu không mấy lỗ đen vừa lấp sẽ
   cho màu ra viền và mép áo dài trắng dính đốm đen.
4. Thu nhỏ về cỡ đích bằng LANCZOS. **Chính bước này sinh ra độ phủ từng phần
   ở mép**, đúng đắn, thay cho việc ta ngồi đoán.

Đừng lấy "tỉ lệ pixel mép còn tối" làm thước đo: tóc sẫm ở mép vốn phải tối,
nên con số ấy cao hay thấp không nói lên điều gì. Phóng to mà nhìn. Muốn đo
bằng số thì đếm pixel **đặc và đen trung tính** — `max(RGB) < 38` *và*
`max - min < 14` — vì nền là đen trung tính còn tóc là nâu (R hơn hẳn B).
Đã ba lần dùng nhầm thước và ba lần tưởng xong trong khi chưa xong.

Công thức trên là cho **tám dáng của Hương**, nguồn độ phân giải đầy đủ, tóc
nâu. Năm nhân vật kia (`npc-*.webp`) là ảnh chụp màn hình điện thoại, tóc đen,
và hỏng ở đúng ba chỗ khác — đã sửa, ghi lại để khỏi mắc lại:

1. **Khung đầu nhỏ hơn cỡ đích thì bước 4 không hề xảy ra.** Đầu của Linh,
   Minh, Mai, Tùng chỉ 318–357px mà đích là 360, tức là đang **phóng to**.
   Độ phủ từng phần ở mép vì thế không sinh ra được: alpha ở lại dạng nhị phân
   đúng độ phân giải gốc, mép thành bậc thang và lốm đốm — nhìn là «bể».
   Cách sửa: **lấy mẫu gấp ba** (độ sáng nội suy song tuyến, màu nội suy
   LANCZOS) rồi mới ngưỡng, sau đó thu về 360. Mép cắt khi ấy nằm dưới mức
   pixel gốc, thu nhỏ xong thành độ phủ từng phần thật. Trước khi chạy, hãy
   **in ra tỉ lệ đích/nguồn**; lớn hơn 1 là đang phóng to, phải lấy mẫu thêm.

2. **Đừng lấp lỗ thủng theo diện tích.** Ngưỡng 200px là của ảnh Hương. Tóc
   đen sẫm hơn ngưỡng 12 nên bị đục thủng thành mảng lớn tới 2349px, để trống
   thì hiện ra vết trắng giữa tóc. Đo cả năm tấm: mọi lỗ khép kín đều có độ
   sáng trung bình 4–12 và gần như không pixel nào bằng 0, trong khi nền thật
   thì 99,99% bằng 0. Nên xét **thành phần của lỗ**, không xét diện tích: lỗ
   nào có quá 70% pixel bằng đúng 0 mới là nền nhìn xuyên qua. Ngưỡng lại ở
   mức gấp ba còn đục thêm chấm nhỏ, nên sau đó khép một vòng rồi lấp hết lỗ
   khép kín lần nữa.

3. **Lỗ đã lấp thì giữ nguyên màu của chính nó.** Bước 3 bảo thay màu cho mọi
   pixel mà bước 2 thêm vào — đúng với ảnh Hương, vì lỗ ở đó chỉ vài chục
   pixel nền đen. Ở đây lỗ là tóc thật, thay hết thì cả mảng tóc bị bôi phẳng
   thành vệt trơn (tóc tết của Linh thành khối ô liu bẹt). Chỉ thay pixel
   **đen tuyệt đối** (`max(RGB) ≤ 2`) nằm lọt trong thân, và lấy màu từ **vật
   liệu bất kỳ** kể cả tóc sẫm — lấy từ vật liệu sáng thì thành đốm sáng giữa
   tóc.

Với năm tấm này, thước «đặc và đen trung tính» **không dùng được**: tóc các
nhân vật vốn đen trung tính nên số đếm 2000–9000 là tóc thật, không phải nền
lọt vào. Chỉ `an` (tóc bạc) đo được: 315. Phải phóng to mà nhìn. Một con số
dùng được là **số pixel mép có độ phủ từng phần**: nếu gần bằng 0 thì alpha
vẫn nhị phân, tức là chưa hề thu nhỏ.

### Năm tranh TOÀN THÂN cho văn phòng (`npc-*-dung.webp`)

Nguồn thứ ba, lại hỏng ở chỗ khác nữa. Năm tấm này dựng đứng trong
`vanphong.html`, cao 820 cho khớp tám dáng của Hương. Bốn tấm nền đen; riêng
An là chuyện riêng, xem dưới.

**Ngưỡng 12 ăn mất quần sẫm.** Ngưỡng ấy là của ảnh Hương. Đo diện tích cụm
lớn nhất theo ngưỡng, so ngưỡng 12 với ngưỡng 2: Tùng mất **11,4%** diện tích
thân, trong khi An 3,0%, Minh 5,7%, Linh 6,0%, Mai 6,2%. Quần và giày sẫm của
Tùng nằm sát mức ngưỡng. Nền ở đây đúng bằng 0 tới **99,88–100%** số pixel
viền, nên hạ ngưỡng được.

**Nhưng hạ ngưỡng thì nhiễu nén JPEG quanh người lọt vào thành viền đen xơ.**
Chỗ hỏng là **hình dạng** mặt nạ, không phải màu — nên thay màu viền không cứu
được. Cách đúng: **làm mượt TRƯỚC KHI ngưỡng**, lọc Gauss rồi mới so ngưỡng,
và chỉ dùng bản đã làm mượt để dựng mặt nạ; màu vẫn lấy từ ảnh gốc.

Thước đo độ xù xì: **chu vi chia căn bậc hai diện tích**, càng thấp càng mượt.
Đo trên lưới sigma × ngưỡng thì **sigma 2,0 ngưỡng 4** thắng rõ — giữ 99,2–100%
diện tích mà độ xù xì giảm khoảng 30%:

| | An | Linh | Mai | Minh | Tùng |
| --- | --- | --- | --- | --- | --- |
| sigma 0, ngưỡng 2 | 7,35 | 8,65 | 9,22 | 8,38 | 9,76 |
| sigma 2,0, ngưỡng 4 | **4,85** | **6,22** | **6,92** | **5,65** | **7,34** |

Ba bước còn lại giữ nguyên như trên: khép mép 3×3, giữ cụm lớn nhất, lấp lỗ
theo **thành phần** chứ không theo diện tích, thay màu dải mép, rồi thu nhỏ
bằng LANCZOS. Lần này thân nguồn cao 1049–1372 px, đích 820, tỉ lệ 0,60–0,78 —
đều là **thu nhỏ**, nên mép có độ phủ từng phần thật: đo được 7 692–8 431
pixel, cùng khoảng với tám dáng Hương (6 825–31 538).

### An: nền XÁM và một cái BỤC GỖ — đừng cắt bục, hãy dìm nó

Tấm của An là ảnh chụp màn hình ứng dụng: nền **xám (~120)** chứ không đen,
người đứng trên một **bục gỗ**, còn cả thanh trạng thái. Ba cách đã thử rồi
bỏ, ghi lại để khỏi thử lại:

1. **Mô hình nền theo từng hàng** (trung vị 90 cột ngoài cùng mỗi bên) rồi
   ngưỡng: **đục thủng khăn xám và tóc bạc**. Đo được chỗ nhạt nhất của khăn
   chỉ lệch **31** so với nền, trong khi nền lệch 12 và áo dài lệch 122. Lại
   dính cả vệt bóng đổ trên phông nền.
2. **Phân loại giày/gỗ bằng màu: không được.** Màu giày `[109,68,49]` chỉ cách
   màu gỗ `[75,58,46]` đúng **35,6**; riêng giày phải `[93,52,34]` gần như
   trùng màu gỗ. Thử thật thì bộ lọc **xoá luôn giày phải**.
3. **Đánh dấu cả dải mặt bục là nền rồi chừa hai hộp bàn chân:** GrabCut **bỏ
   luôn hai bàn chân**, vì chúng bị nền bao quanh từ mọi phía.

Cách chạy được: **GrabCut một lượt cho cả người KÈM bục** — bục lệch **435** so
với nền nên tách rất dễ, khác hẳn việc tách giày khỏi gỗ. Rồi trong cảnh 3D thì
phóng ảnh to lên theo tỉ lệ phần thân và **dìm phần bục xuống dưới mặt sàn**;
sàn che đi, người vẫn cao đúng 1,95 như bốn người kia.

Đo đế giày bằng chỗ **bề rộng nhảy vọt** (mặt bục rộng hơn đôi chân): hàng 703
của 820, tức thân chiếm **0,857** chiều cao ảnh. Trường `dungPhan` trong
`vanphong.html` giữ con số ấy, mặc định 1 — ai không khai thì chạy y như cũ,
nên không phải viết trường hợp riêng cho An.

Nền xám thì GrabCut hợp, còn nền rối thì không: cắt sáu người khỏi
`nhom-nhan-vat.webp` bằng GrabCut đã hỏng hẳn — mất đầu, lấy cả lá cây và bậc
thềm. Nền mượt mới là chỗ GrabCut chạy tốt.

### Đối chiếu hai kho thì so TỆP, đừng so ảnh chụp

Đã mất công một lần: trừ pixel hai ảnh chụp văn phòng của hai kho ra 3,6–10,1%
khác nhau, tưởng hai bản lệch nhau. Không phải — mỗi nhân vật có
`pha: Math.random()*6.28` nên nhịp nhún khác nhau mỗi lần tải.

Đổi ảnh nhân vật thì nhớ `DANG_TL` trong `trangvien.html`, cặp `dungTL` /
`dungPhan` trong `vanphong.html` **và bản sao của nó bên kho Research-Office**,
cùng cặp `width`/`height` của ảnh chữ ký trong `music.html` — đọc thẳng từ tệp,
đừng chép tay.

Thêm `width`/`height` vào một thẻ `<img>` vốn chưa có thì **phải xem lớp CSS
của nó có `height:auto` chưa**. Thiếu, mà CSS lại đè `width`, thì chiều cao
lấy nguyên con số trong thuộc tính và ảnh bị bóp ngang — `.anh-nv` trong
`trangvien.html` đã vấp đúng thế: ảnh vuông 360×360 hiện ra thành 210×360.

## Thêm một bài hát vào trang Âm nhạc

Làm lần đầu cho «Returning to Shore» và bản lời Việt «Trở về bờ» của nó. Bốn
chỗ mất thì giờ, ghi lại cả bốn.

### Công cụ: đo lại trước khi tin, môi trường có đổi

Ghi 10/10: `ffmpeg` không cài sẵn, phải lấy đường dẫn qua `imageio-ffmpeg`, và
`ffprobe` không có bản nào.

**Đo lại 21/10 thì ngược hẳn:** `/usr/bin/ffmpeg` và `/usr/bin/ffprobe` đều có
sẵn, còn gói `imageio-ffmpeg` thì **không** cài được nữa (`pip install` chạy
xong mà `import` vẫn hỏng). Nên cứ `command -v ffmpeg ffprobe` trước, đừng tin
dòng này.

Cũng vậy, đo 10/11/2026: `numpy` chỉ có ở `/usr/bin/python3`, không có ở
`python3` mặc định; `PIL` thì **cả hai** bản đều có; `cv2` thì **không bản
nào** có. Dòng này trước đây gọi `/usr/bin/python3` là «bản chạy Playwright» —
nay không còn đúng, xem mục «Kiểm bằng trình duyệt thật».

### Mã lại hay chép nguyên dòng, tuỳ nguồn

- Nguồn `.m4a` chứa **Opus** thì phải mã sang mp3. Đặt bitrate **cao hơn
  nguồn** để chỗ chuyển mã khỏi ăn thêm: Opus 133 kb/s đã cho mp3 192 kb/s.
- Nguồn **đã là mp3** thì `-c:a copy`, chỉ đặt thêm `-metadata title` và
  `-metadata artist`. **Mã lại chỉ để sửa thẻ là mất chất lượng không vì cái
  gì.**
- Nhớ `-map 0:a:0`: tệp `.m4a` xuất ra từ công cụ sinh nhạc có kèm một dòng
  phụ đề `mov_text`, mp3 không chứa được.

### Độ to: đo rồi hãy quyết, thường là đừng chuẩn hoá

Đo bằng `-af ebur128=peak=true`, so với **bản nằm ngay cạnh nó trên trang**:

| | bản Anh | lời Việt (5:23) | lời Việt (4:28) |
| --- | --- | --- | --- |
| Độ to tích hợp | −14,3 LUFS | −15,4 | **−14,6** |
| Đỉnh | 0,1 dBFS | 0,3 | −0,5 |

Chênh **dưới khoảng 1 LU thì để yên**. Chuẩn hoá là phải mã lại lần nữa, tức
mất chất lượng thật để đổi lấy chỗ chênh tai không nhận ra.

### Thẻ ID3 giữ nguyên dòng ghi chú của nguồn

Đúng nguyên tắc A.2 của `ho-so-quyen-tac-gia/04-cong-cu-ho-tro.md`: **không
giấu việc có dùng công cụ**. Chỉ đặt thêm `title` và `artist` cho khớp bản
cùng bài.

**Đếm số tệp tự khai thì đừng đọc một cửa sổ cố định.** Đọc 4096 byte đầu mỗi
tệp thì ra 50; đọc đúng vùng thẻ — lấy độ dài từ **bốn byte synchsafe** của
tiêu đề ID3v2 — thì ra **52 trên 88**. Hai tệp hụt là tệp có ảnh bìa nhúng,
thẻ dài hơn 4096 byte nên dòng ghi chú nằm sau ảnh. Mục A.3b từng ghi «13
trong 87» chính vì đo hụt kiểu này; con số đúng là 52/88.

### Đổi tệp nhạc thì vẫn phải nâng số bộ nhớ đệm

Tệp `.mp3` **không** khai trong `CORE` của `sw.js` (nặng, mà trang vẫn đọc
được khi mất mạng). Nhưng hễ `music.html` đổi thì vẫn nâng `jshuong-vNN` như
thường.

### Hai bản lời của cùng một bài: MỘT khối `.lyrics`, không phải hai

Script cuối `music.html` dựng nút «Hiện lời bài hát» cho **mọi** phần tử
`.lyrics`. Tách hai bản lời thành hai khối là ra **hai cái nút giống hệt nhau
trong một mục**, khách không biết nút nào mở gì.

Phân bản bằng lớp **`.lyr-ver`**, không dùng thẳng `h3`: `.lyrics h3` là kiểu
của *tên đoạn* (KHỔ 1, ĐIỆP KHÚC) — chữ hoa, màu đất nung — nên hai dòng phân
bản mà giống hệt tên đoạn thì không phân bản được gì.

Cũng **đừng mượn khung hai cột `.bilingual-lyrics`** của Track 05: quy tắc
`.lyric-panel h3` khai *sau* `.lyrics h3` nên sẽ đè kiểu lên hết tên đoạn,
gạch chân từng chữ «KHỔ 1» một. Track 05 hợp khung ấy vì lời nó là văn xuôi
trong thẻ `pre`.

Chỉ dẫn diễn trong ngoặc vuông (tiếng biển, cách hát, nhạc cụ) đặt vào thẻ
`.note` của từng mục — đúng lối phần lời tiếng Anh vẫn dùng sẵn.

**Kiểm nút MV thì phải chờ `networkidle`, đừng chờ `domcontentloaded`.** Nút
`.mv-yt` do script cuối `music.html` gắn trình xử lý; tải trang bằng
`waitUntil:'domcontentloaded'` rồi bấm ngay thì **không có iframe nào hiện ra**
và tưởng khối mới hỏng. Đã đo nhầm đúng một lần như thế. Cách chắc: bấm thêm
một nút MV **đã có sẵn** làm đối chứng trong cùng lần chạy — cả ba nút cùng ra
0 iframe trước và 1 iframe sau thì mới là trang đúng.

**Kiểm nút «Hiện lời bài hát» thì đo CHIỀU CAO, đừng đo `display`.** Nút đặt lớp
`lyrics-collapsed` / `lyrics-open` lên chính khối `.lyrics` rồi ẩn **các con**
(`.lyrics.lyrics-collapsed > :not(.lyrics-toggle){display:none}`), nên
`getComputedStyle` của khối mẹ luôn trả `block` dù đang gập — và `h3` con cũng
trả `block`, đo trên khối lời cũ cũng y hệt. Thước dùng được: chiều cao khối
(85px khi gập, hơn 2000px khi mở) và nhãn nút.

### Thay bản thu thì ĐO THỜI LƯỢNG rồi đối chiếu lời

Bản thu thay vào ngắn hơn bản cũ **55 giây, tức 17%**. Hoá ra không phải cùng
lời dựng gọn mà là **bỏ hẳn 9 khổ**: khổ thứ hai của Khổ 1, Khổ 2 và Khổ 3,
nguyên mục Tiền điệp khúc 2, nguyên lần lặp điệp khúc giữa bài, khổ cuối của
điệp khúc cuối, và hai khổ ở phần Kết. Để nguyên thì **trang in những câu bản
thu không hát** — hỏng âm thầm đúng kiểu mục đầu tệp này cảnh báo.

Nên: lệch thời lượng quá vài giây thì **hỏi lời của chính bản thu ấy**, đừng
giả định lời cũ còn đúng. Nghe thì không nghe được, nhưng thời lượng thì đo
được.

Tên bài viết **thường** theo lối tiếng Việt: «Trở về bờ», không phải «Trở Về
Bờ». Đã một lần chép nhầm cách viết hoa từ tên tệp gửi tới rồi phải sửa lại.

## Gỡ dấu chìm khỏi video

Đã làm một lần cho dấu bốn cánh của Gemini ở `assets/video/trangvien-intro.mp4`.
Ghi lại vì cách làm đúng khác hẳn cách làm đầu tiên nghĩ ra.

**Đừng bôi xoá.** `delogo` của ffmpeg nội suy từ mép hộp, nên trên nền có nét —
song cửa gỗ, lá sen — nó để lại một vệt nhoè trôi theo khung hình. Dấu chìm ở
đây là **một lớp màu phủ có độ phủ cố định**, nên giải ngược được:

    nền = (quan sát − α·trắng) / (1 − α)

Khớp α thế nào: chọn những khung mà **vành quanh dấu chìm phẳng** (độ gồ ghề
< 9 mức), coi nền dưới dấu bằng trung vị vành, rồi bình phương tối thiểu qua
tất cả các khung ấy. Ở đây 81 khung, nền trải từ 20,7 tới 208,7 — đủ rộng để
α không bị nền nào kéo lệch. Kết quả α tối đa 0,567; sai số còn lại trong lõi
3,4 mức sáng.

Ba chỗ đã vấp:

- **Một khung không đủ.** Lấy α từ riêng thẻ kết (nền kem phẳng) thì ba kênh
  R/G/B ra ba giá trị khác nhau 0,10 — dấu hiệu mô hình sai. Giải bằng **hai
  nền phẳng rất khác nhau** (kem 229 và gỗ sẫm 48) thì ba kênh khớp nhau trong
  0,003, và lộ ra lớp phủ đúng là **trắng**.
- **Làm trong RGB thì sao còn ngả đỏ.** Vì video là `yuv420p`: màu chỉ có nửa
  độ phân giải nên vệt màu của dấu chìm nhoè rộng hơn chính nó. Cách đúng là
  **tách ra**: kênh sáng thì giải ngược, hai kênh màu thì **lấp lại** từ xung
  quanh (nới mặt nạ thêm 2 px). Màu vốn trơn nên lấp không mất gì.
- **Viền tối quanh sao** là nhiễu nén của bản gốc bị khuếch đại `1/(1−α)` ≈ 2,3
  lần. Lấp riêng **dải mép** (nơi `|∇α| > 0,03`, ở đây 608 điểm = 0,066% khung
  hình) bằng nghiệm Laplace, giữ nguyên phần lõi đã giải đúng.

**Thước đo dùng được là tương quan với chính mặt nạ dấu chìm**, không phải
«trung bình trong hộp so với vành» — thước sau đo nội dung cảnh chứ không đo
dấu chìm, và đã cho kết quả vô nghĩa một lần (khung 24 ra −45 trong khi ảnh
nhìn hoàn toàn bình thường). Đo tương quan: **0,862 → 0,071**, trong khi nền
nhiễu tự nhiên đo ở sáu ô không hề có dấu chìm là 0,021. SSIM so bản gốc 0,989.

Ảnh bìa cắt ra từ video cũng mang dấu chìm — nhớ dựng lại. Tìm đúng khung đã
cắt bằng tương quan toàn ảnh (ở đây khung 49, giống 0,9998), và chọn chất lượng
WebP sao cho **PSNR khớp bản cũ** (q=84 cho 39,28 dB so với 39,23 dB).

Gỡ dấu chìm không đổi nguồn gốc tác phẩm: chỗ ghi nhận là `THIRD-PARTY.md`, và
SynthID chìm vẫn còn trong tệp.

## Văn phòng nghiên cứu có HAI bản, phải sửa cả hai

`vanphong.html` trong kho này và `index.html` của kho
`thuyhuongctu/Research-Office` là **cùng một tệp**. Kho riêng là bản
chính thức để trích dẫn (có DOI Zenodo); bản ở đây là bản trưng bày trong hệ
sinh thái trang cá nhân.

**Văn phòng không còn là một tệp.** Từ 20/10 nó tách thành nhiều tệp, phải chép sang
cả hai kho cùng lúc:

| tệp | là gì |
| --- | --- |
| `vanphong.html` / `index.html` | trang, HUD, hội thoại, hai bảng, vòng lặp |
| `assets/js/office-builder.js` | `xayVanPhong()` dựng phòng, `lamNguoi()` dựng người |
| `assets/js/characters.js` | `window.NGUOI` — sáu người và câu trả lời viết sẵn |
| `assets/js/mo-dau-van-phong.js` | màn mở đầu: bản vẽ mọc thành phòng (từ 29/12/2026) |
| `assets/video/le-bureau-intro.mp4` + `-poster.webp` | phim giới thiệu 63 giây |

Hai tệp JS đầu **phải nằm trong `CORE` của `sw.js`**: thiếu một trong hai thì trang
mở ra cảnh trống, mà khi có mạng lại chạy y hệt. `mo-dau-van-phong.js` thì không:
`CORE` đã sát mức 3,5 MB, thiếu nó trang chỉ bỏ màn mở đầu. Video cũng **không** — 3,8 MB,
`preload="none"`, mở trong bảng riêng, thiếu nó văn phòng vẫn chạy (đúng tiền
lệ cảnh tháp).

### Màn mở đầu (29/12/2026)

Tự chạy **một lần** cho mỗi máy (`localStorage.vp_modau`), sau đó mở lại bằng nút
ở bảng mở đầu. Không tự chạy khi máy xin giảm chuyển động, khi mở bằng `?vao=1`
hay `?modau=0`; `?modau=1` thì luôn chạy. Cảnh dựng riêng bằng `xayVanPhong()` và
tự dọn khi xong, nên không đụng cảnh của trang. Bản vẽ được vẽ từ kích thước của
mô hình, **đừng thay bằng ảnh**: sửa phòng là bản vẽ đổi theo. Khung cuối phải
trùng chỗ đứng đầu tiên (`nx` = 0; 1,62; 9,3) và ánh sáng của `apNen()`: đổi một
trong hai thì sửa cả `duong` và các số cuối trong `ve()`. Đo khung cố định:
`__md.dung(); __md.ve(giây)`.

### Đã lệch nhau một lần, ba tuần mới phát hiện

Kho riêng được dựng lại riêng và kho này không hay biết: đo ngày 20/10 thì
`index.html` bên ấy sửa lần cuối **17/10** còn `vanphong.html` bên này từ
**26/9**, hai tệp 977 dòng mà chỉ **227 dòng chung**. Đã gộp bằng cách lấy bản
mới của kho riêng.

Lệch được vì **kho riêng tự chứa và tự chạy**, nên sửa bên ấy xong là xem thấy
kết quả ngay, chẳng có gì nhắc phải chép về. Nếp duy nhất chặn được: sửa văn
phòng ở **đâu** cũng chép sang bên kia **trong cùng một lần**, đừng để sang
hôm sau.

Trong chính tệp trang, khác nhau đúng **năm chỗ** — và cả năm đều là **tự
trỏ về mình**, không chỗ nào là khác nội dung. Từ 21/10 là bốn chứ không còn
ba như ghi chú cũ (hai chỗ sinh ra khi thêm mã DOI); từ 23/11 là năm, khi
thêm thẻ chia sẻ.

| chỗ | bên `Je-mappelle-Huong` | bên `Research-Office` |
| --- | --- | --- |
| hai liên kết về trang chủ | `href="index.html"` | `https://jemappellehuong.com/` |
| `<link rel=canonical>` | `…com/vanphong.html` | `…bureau.jemappellehuong.com/` |
| `url` trong JSON-LD | `…com/vanphong.html` | `…bureau.jemappellehuong.com/` |
| `og:url`, `og:image`, `twitter:image` | `…com/…` | `…bureau.jemappellehuong.com/…` |
| câu trích dẫn ở bảng mở đầu | «đây là **bản trưng bày**, bản để trích dẫn ở kho riêng» | «đây **là** bản để trích dẫn» |

Đếm bằng `diff` thì ra **18 dòng** chứ không phải 5, vì mỗi chỗ tính cả hai
bên và khối chú thích cạnh `canonical` cũng viết khác nhau. Đừng thấy 18 mà
tưởng hai bản đã lệch nội dung.

**Cố ý không cho cả hai cùng trỏ về `.com`**: làm thế là bảo công cụ tìm kiếm
bỏ qua bản có DOI, mà bản ấy mới là bản để trích dẫn. Tự trỏ về mình là nếp
của mọi trang khác trong kho này, và không bên nào dìm bên nào. Câu trích dẫn
theo đúng lẽ ấy: mỗi bên nói đúng vai của chính nó.

Ngoài tệp trang, kho riêng còn có thêm `README.md`, `LICENSE`, `CITATION.cff`,
`.zenodo.json`, `THIRD-PARTY.md`, `manifest.webmanifest` riêng, `.nojekyll` và
quy trình dựng Pages riêng. Kho ấy **không có `sw.js`**, nên sửa bên ấy không
phải nâng số bộ nhớ đệm — khác với `Le-Domaine-de-Huong`, kho ấy có.

Trang viên cũng có **đúng bốn chỗ tự trỏ về mình ấy** (canonical, `og:url`,
`url` trong JSON-LD, câu trích dẫn trong khu Nhà chính) — nhưng **đừng suy ra
hai tệp chỉ khác nhau bốn chỗ**. Kho `Le-Domaine-de-Huong` không phải bản chép
nguyên: đo ngày 21/10 thì `trangvien.html` và `index.html` bên ấy lệch nhau
**68 dòng**, phần lớn là những chỗ cố ý cắt — tám thẻ nhạc (18 xuống 10) và
các liên kết nội bộ viết thành tuyệt đối — đã kể ở mục «Kho riêng KHÔNG phải
bản chép nguyên». Chỉ văn phòng mới là cặp chép nguyên, nên chỉ ở đó mới
đếm được đúng bốn.

### Gộp từ bản sao NÔNG thì `origin/<nhánh>` không có

Vấp 21/10 ở kho `research-office`. Đẩy nhánh lên bình thường, nhưng
`git merge --squash origin/claude/doi-trich-dan` báo **«not something we can
merge»**: bản sao nông chỉ theo dõi nhánh chính nên không có ref
`origin/<nhánh>` dù nhánh ấy đã nằm trên GitHub. Gộp từ **nhánh cục bộ**
(`git merge --squash claude/doi-trich-dan`) là xong. Đừng tưởng đẩy hỏng.

### Dải dưới màn hình điện thoại chỉ đủ chỗ cho hai cụm

Ở 390px có bốn thứ tranh nhau khoảng 180px cuối màn hình: cần gạt `#can`
(y 708–824), nhóm nút `#dieu` (770–824), thẻ «Chạm» `#nhac` (649–692) và dòng
mẹo `#goiy-tay`. Đặt dòng mẹo **bên cạnh** cần gạt thì nó đâm vào `#dieu` —
đo được chồng **37px ở 430, 77px ở 390, 107px ở 360**, càng hẹp càng nặng.

Dời lên **trên** cần gạt (`left:18px`, `bottom: safe + 128px`) là hết chồng với
`#can` và `#dieu`, nhưng lại đâm vào `#nhac` 66px khi đứng gần nhân vật. Chỗ ấy
không còn khoảng trống nào để né nữa.

Nên giải bằng **loại trừ, không bằng toạ độ**: `veNhacNho()` bật lớp
`body.co-nhac`, và `body.co-nhac #goiy-tay{display:none}`. Lúc có người đứng
gần thì thẻ «Chạm» quan trọng hơn dòng mẹo kéo cần gạt. Đo lại ở 360/390/430,
cả hai trạng thái: **0 cặp chồng nhau**.

Đo thì phải ép **cả hai trạng thái**: thêm `body.tay` rồi thêm `#nhac.hien` +
`body.co-nhac`. Chỉ đo một trạng thái thì bỏ sót đúng cái chồng nặng nhất.

Chỗ chồng **3px** giữa `#bang` và `#the` ở riêng 360px đã sửa ngày 24/11.
Tính ra thì rõ: `48vw + 46vw` cộng hai lề 12px thành 362,4px ở bề ngang 360.
Không hạ hai con số ấy xuống — làm thế thì mỗi bề ngang lại phải đo lại. Dùng
`calc(52vw - 24px)` và `calc(48vw - 24px)`: tổng luôn là `100vw - 48`, cộng
hai lề thành `100vw - 24`, nên **khe hở cố định 24px ở mọi bề ngang**. Đo lại
ở 360/390/430, cả hai trạng thái: 0 cặp chồng.

Sửa nội dung văn phòng thì **chép sang cả hai rồi kiểm cả hai**. Quên một bên
thì bản có DOI và bản đang chạy nói khác nhau — mà DOI là thứ người ta trích
dẫn. Lý do tách kho ghi ở `ho-so-quyen-tac-gia/05-ung-vien-tiep-theo.md`.

Kho riêng **tự chứa**: three.js, năm tệp phông, sáu tranh nhân vật đều chép
sang. Thêm một tệp mới vào văn phòng thì phải chép cả tệp ấy sang kho riêng,
nếu không bản có DOI sẽ 404 đúng chỗ ấy mà bản ở đây vẫn chạy bình thường —
lại thêm một kiểu hỏng âm thầm.

### Siêu dữ liệu Zenodo của kho riêng khai ở HAI tệp

`.zenodo.json` **đứng trên** `CITATION.cff` khi Zenodo dựng bản ghi cho một bản
phát hành. Đổi tiêu đề, tóm tắt hay từ khoá thì sửa cả hai — quên một bên thì
GitHub hiện một đằng (đọc `CITATION.cff`) còn Zenodo ghi một nẻo.

Hai chỗ đã đo, đừng dò lại:

- **Trường `license` chỉ nhận một mã trong bộ từ vựng có sẵn.** Tra
  `/api/vocabularies/licenses` thì cả bộ có đúng **một** mã không-mở dùng được:
  `other-closed` («Other (Not Open)»). Nên `.zenodo.json` **không** khai được
  câu chữ giấy phép đầy đủ; muốn đẹp thì sau mỗi lần phát hành vào Edit sửa một
  ô. Đánh đổi có chủ ý: được cái không bao giờ rơi lại vào mặc định
  `cc-by-4.0` — thứ nguy hiểm thật, vì nó cho phép người khác phát tán lại.
- **`access_right: restricted` là CÓ CHỦ Ý — đừng mở ra.** Tác giả khoá tệp vì
  bản quyền không cho tải. Mục Files của bản ghi hiện **Restricted** là đúng ý,
  không phải chỗ hỏng; thấy thế thì **để yên**, đừng vào Edit đặt lại Public.

  Ghi chú trước đây dặn ngược hẳn — bảo đặt `open` vì «`LICENSE` viết rõ công
  trình được công bố để đọc, tham khảo và trích dẫn». Đọc kỹ lại thì câu ấy cho
  **đọc và trích dẫn**, chưa bao giờ hứa cho **tải**. Suy từ một câu sang một
  quyền nó không nói là chỗ sai, và đã khiến tôi ba lần giục mở khoá thứ tác
  giả cố ý khoá.

  Đo 21/10 trên `Le-Domaine-de-Huong`: `.zenodo.json` khai `"access_right":
  "open"`, kho để **public**, vậy mà cả hai bản ghi `v1.0.0` và `v1.0.1` vẫn
  hiện Restricted — «The record is publicly accessible, but files are restricted
  to users with access». Chưa rõ Zenodo bỏ hẳn trường cũ ấy hay suy từ giấy phép
  `other-closed` ra; chưa đo được nên đừng ghi là đã biết. Dù sao kết quả cũng
  trùng ý tác giả, nên không phải can thiệp.

`.zenodo.json` **cố ý không khai `version`**, để Zenodo lấy thẳng tên thẻ. Nên
đặt thẻ là `v1.1`, **không phải** `v.1.1` — bản đầu tiên đã lỡ mang tên `v.1.0`
đúng vì lẽ ấy và phải sửa tay. Thẻ ba số (`v1.0.0`) cũng được, miễn là
`CITATION.cff` khai `version` **khớp tên thẻ**; hai chỗ ấy lệch nhau thì nút
«Cite this repository» của GitHub nói một đằng, Zenodo ghi một nẻo.

Cả hai kho nay cùng khai `access_right: "restricted"`. `Research-Office` vốn
đã thế; `Le-Domaine-de-Huong` sửa ngày 22/10 từ `open` sang, cho tệp khai
đúng ý tác giả thay vì xin Zenodo mở tệp.

## Trang viên cũng có HAI bản, từ 21/10

`trangvien.html` trong kho này và `index.html` của kho
`thuyhuongctu/Le-Domaine-de-Huong` là **cùng một cảnh**. Kho riêng là bản chính
thức để trích dẫn (có DOI Zenodo); bản ở đây là bản trưng bày trong hệ sinh
thái trang cá nhân. Nếp y như văn phòng: **sửa ở đâu cũng chép sang bên kia
trong cùng một lần.**

Tên tác phẩm là «Le Domaine de Hương», song song với «Le Bureau de Hương» của
kho văn phòng. Tên **tác phẩm** và tên **kho** là hai thứ tách bạch: đổi tên
kho là gãy địa chỉ và gãy liên kết trong bản ghi DOI đã phát hành.

### Kho riêng KHÔNG phải bản chép nguyên

Khác hẳn văn phòng. Gói đầy đủ của trang viên đo được **132 tệp, 32,0 MB**;
bản tách chỉ **93 tệp, 19 MB**. Ba nhóm cố ý bỏ, và lý do không phải dung
lượng mà là **ranh giới tác phẩm**:

- **Đoạn trích 15 giây «Mekong Sunfire»** (`docs/mv/mekong-sunfire-hook-15s.mp3`).
  Đo tương quan tín hiệu với `assets/audio/bizon/bat-nghiep-mekong-sunfire.mp3`:
  **0,9996 tại giây 181**, nền 0,0089 — tức trích đoạn nguyên văn của một bản
  thu **đồng sở hữu với Phan Anh Tú**. Để lại thì tác phẩm lưu trữ thành hai
  tác giả, đúng cái bẫy mục «Hai chỗ về giấy phép» đã cảnh báo.
- **Thư viện nhạc trong `music.js`**, rút 34 bài xuống 2 (hai bản solfeggio của
  khuôn viên). Bản gốc liệt kê 10 bài `bizon/` cũng thuộc phần đồng sở hữu.
- **Ba bài hát và cả `deck-ecosystem/`** — tác phẩm khác, có hồ sơ riêng.

Giọng đọc lấy bản `_vi` và `_en`, bỏ `_fr`: trang viên chỉ có hai thứ tiếng.

### Ba nhóm tệp mà phép duyệt tĩnh KHÔNG thấy

Dò phụ thuộc bằng cách đọc `src=` / `href=` thì sót, vì ba chỗ này ghép chuỗi
**lúc chạy**. Đo bằng Chromium mới lộ ra, đúng ba chỗ 404:

- `assets/css/site-chrome.css` — `site-chrome.js` tự chèn;
- `assets/audio/solfeggio_528.mp3` và `_432` — `music.js` ghép từ biến `A`;
- `assets/voice/voice_{kieu}_{NG}.mp3` — khuôn tên dựng lúc chạy.

**Đừng duyệt qua `sw.js`.** Tệp ấy khai 96 mục đệm cho *cả trang web*, nên phép
duyệt kéo vào 112 tệp thay vì 62.

### Kiểm thì phải ĐI BỘ THẬT, đừng nhảy bằng lệnh

Đặt thẳng `nhanVat.position` để nhảy vào một khu thì vòng lặp âm thanh đặt
`volume` thành NaN và sinh ra **193–194 lỗi console giả** — trên *cả* bản gốc
lẫn bản tách. Giữ phím mũi tên năm giây thì cả hai ra **0 lỗi**. Lại đúng bài
học ở mục «Cụm nổi»: giả lập trạng thái bằng cách gán biến thì phải kiểm xem
vòng lặp có ghi đè không.

Số đo của bản tách: **0** yêu cầu ra ngoài, **0** phản hồi ≥ 400, **0** lỗi
trang, **1719** mesh (đúng bằng bản gốc), 8 khu, đổi vi/en chạy đúng, 60 mục
`sw.js` CORE đều tồn tại.

### Bản sao trong phiên đám mây là bản NÔNG

`git log` ở phiên này cắt ở **86 commit**, mốc sớm nhất 22/09/2026 — **không
phải** ngày tạo thật. Hồ sơ quyền tác giả cần ngày hoàn thành chính xác (mục
`01` dặn «lấy từ lịch sử git, đừng ghi ước chừng»), nên phải
`git fetch --unshallow` rồi mới lấy số. Đo lại đủ: **367 commit**, và
`trangvien.html` tạo **12/08/2026**, **103 commit** chạm vào tệp, **một** địa
chỉ tác giả duy nhất.

### Hai chỗ vấp khi dựng kho mới

- **GitHub App của phiên không tạo được kho** — `403 Resource not accessible by
  integration`. Tác giả phải tự tạo kho rỗng trước, rồi mới `add_repo`.
- **Thẻ git không đẩy được qua cổng mạng** của phiên: commit lên bình thường,
  thẻ thì đứt sideband mỗi lần, kể cả với refspec tường minh. Không sao — tạo
  thẻ bằng giao diện GitHub lúc phát hành là xong, mà đằng nào Zenodo cũng chỉ
  nghe **release** chứ không nghe thẻ trần.

### Công tắc Zenodo: đừng suy, hãy mở ra nhìn

Zenodo chỉ nghe bản phát hành **sau** lúc bật công tắc, không hồi tố. Nhưng
đừng suy ra trạng thái từ lời kể: lần này đã kết luận nhầm rằng `v1.0.0` trượt
và ghi hẳn điều ấy vào một lời commit, trong khi nó đã Published. Phải mở
<https://zenodo.org/account/settings/github/> mà nhìn.

Và nhớ `CITATION.cff` phải điền **DOI khái niệm** (dòng «Cite all versions» ở
trang bản ghi), không phải DOI của riêng một bản phát hành.

## Trước khi thêm tệp mới

Đối chiếu đã. Nhiều tệp gửi tới hoá ra trùng với tệp đã có trong kho, hoặc là
bản chưa nén của tệp đã có. So bằng tương quan ảnh thu nhỏ, hoặc bằng khung
hình với video — đừng nhìn tên tệp mà đoán.

## Mật độ, và giới hạn của cách đo bằng số

Sau năm chặng nâng cấp, trang viên vẫn bị nhận xét là «chưa đẹp». Đo lại thì
nguyên nhân không phải ánh sáng cũng không phải bảng màu — cả hai đã sửa rồi.

Đếm trong cảnh đang chạy: **3 381 mesh, trong đó 2 455 là vật trang trí nhỏ**
(1 371 hình cầu dưới 1,2 đơn vị, 959 hình nón), rải **đều** khắp trang viên.
Mật độ đều nghĩa là không có khoảng trống, mà không có khoảng trống thì không
có hình khối. Mắt không tìm được chỗ nghỉ nên cảnh nhìn bẹt.

Cách sửa là **gụm thành cụm**: `TAM_KHOM` (20 tâm, tự tránh nhau, tránh nước
và tránh nền khu) cộng `diemKhom()` lấy điểm quanh tâm bằng trung bình ba số
ngẫu nhiên, nên cụm có lõi dày rìa thưa. `coLua` 900 → 430, `luongHoa` 420 →
192, chấm hoa 70 → 38. Tổng 3 381 → 2 653.

### Đây mới là chỗ quan trọng

**Mọi thước đo bằng số ở mục «Đo thế nào» đều ĐI LÙI sau khi sửa, trong khi
bức tranh khá lên rõ rệt.** Ngắm toàn cảnh, trước → sau:

| | trước | sau |
| --- | --- | --- |
| năng lượng tần cao | 18,52 | **15,08** |
| % trong dải hẹp 205–212 | 15,4% | **18,8%** |
| p50 → p97 | 23,84 | **18,58** |

Không phải sửa hỏng. Là vì **năng lượng tần cao đo mật độ chi tiết**, mà thưa
bớt đồ trang trí thì chi tiết tất nhiên giảm; còn tỉ lệ dải hẹp tăng chính vì
đã có cỏ trống thật — thứ vừa cố tạo ra.

Bách phân vị và năng lượng tần cao là thước đo của **độ tương phản và chất
liệu**, không phải của **bố cục**. Bố cục là thứ bậc và khoảng trống, không
thước nào trong số ấy đo được. Gặp lần sau thì **nhìn ảnh, đừng kéo con số lên
lại** — kéo lên là quay về đúng chỗ vừa thoát ra.

## Nước là khối tối của cảnh

Màu nước cũ `#9FD3E8` có độ sáng **201,5**, cỏ nền `#A9DDA0` là **205,5** —
cách nhau 4 bậc, nên con sông tan vào bãi cỏ và nhìn từ xa không thấy nước.
Nay dùng `#3F6F68`, tức đúng `--river` của bộ màu đất sét trang web, độ sáng
**100,3**: cách cỏ 105 bậc.

Kèm theo hạ `roughness` xuống .14 để mặt nước bắt nắng thành vệt sáng — dải
sáng vì thế mở ra ở **cả hai đầu** chứ không chỉ thêm một đầu tối.

Bốn màu cỏ cũng trải lại. `t` trong `veVanDat()` là tổng ba tích sin-cos nên
**dồn quanh 0,5**; cách cũ còn nhân 1,5 rồi kẹp, nên mọi đỉnh có t ≥ 0,667 đều
ra đúng một màu. Đo được: **52% khung hình nằm gọn trong 7 bậc sáng**. Nay kéo
độ lệch quanh 0,5 ra 1,9 lần rồi rải lên bốn bậc cách đều (118 → 171 → 205 →
227); khoảng cách p50→p97 lúc đứng giữa trang viên từ 5,8 lên 36,2.

## Tám khu phải khác dáng nhau

Chặng 4 dựng bộ kiến trúc dùng chung và cho cả tám khu **cùng** thềm, **cùng**
lan can, **cùng** cổng, **cùng** mái. Tưởng là cho chúng hình hài, hoá ra xoá
mất thứ làm chúng khác nhau: nhìn từ xa là tám cái vòng y hệt, không nhận ra
đâu là Nghiên cứu đâu là Âm nhạc. Trớ trêu là ngay trong tệp này đã có dòng
«Đừng để hai khu cùng một dáng» cho tám huy hiệu bản đồ — theo được ở đó rồi
làm ngược lại trong cảnh 3D.

Nay `KT_DANG` khai ba thứ quyết định bóng dáng cho từng khu:

- `vong`: `'tron'` (vành torus như cũ) / `'vuong'` (ba cạnh thẳng, chừa cạnh
  +z làm lối vào) / `'khong'` (bỏ hẳn, khu mở nhìn thấu qua);
- `mai`: có mái ngói nhỏ che biển hay không;
- `tru`: **một nét dọc riêng** — `dungTru()` dựng tháp vuông, khung chữ A,
  mái nhà sàn cao, vòm sân khấu, cột cờ, dãy đèn lồng, cột buồm.

Nét dọc là thứ đọc được **xa nhất** vì nó cắt lên nền trời. Đó mới là cái phân
biệt khu này với khu kia ở tầm nhìn từ giữa trang viên, chứ không phải màu vành
hay chữ trên biển.

### InstancedMesh: cắt `count` khi dùng ít hơn cấp phát

Chỗ này **suýt hỏng âm thầm**. `ktCotIM` cấp phát `KHU.length * KT_SO_COT` = 64
thể hiện từ hồi cả tám khu đều có lan can tròn. Nay ba khu bỏ lan can và hai
khu dùng lan can vuông bốn cột, nên chỉ đặt **32**. Thể hiện không đặt thì ma
trận là **đơn vị**, tức cột hiện ra ngay **gốc toạ độ**.

Đo trong cảnh đang chạy: để nguyên `count = 64` thì có **32 cột chồng lên nhau
giữa trang viên**; đặt `ktCotIM.count = ktCotN` thì còn **0**. Trang vẫn chạy
bình thường trong cả hai trường hợp nên rất dễ không nhận ra.

## Cụm nổi: đo cho đúng, rồi mờ đi khi đang đi

### Đừng đo bằng hộp bao

Lần đầu đếm bằng `getBoundingClientRect()` của các con trực tiếp của `body` và
báo **«13 cụm che 31,6% màn hình»**. Sai. Hai chỗ hỏng:

- `#vnmark` (bản đồ Việt Nam chìm) có `opacity: .07` và **`z-index: -1`**, tức
  nằm *sau* canvas — hộp bao 333×366 nhưng gần như vô hình. Đếm hộp bao thì nó
  thành cụm lớn nhất với 12,5%.
- `#hud-tren` có hộp bao rộng cả màn hình nên ra 10,6%, trong khi các nút thật
  bên trong chỉ chiếm **2,44%**.

Cách đo dùng được: phủ **lưới 4px**, duyệt xuống tới lá, chỉ tính phần tử **có
nền hoặc có chữ**, bỏ phần tử `opacity < .25` hoặc `z-index < 0` (và dừng đệ
quy ở đó luôn, vì con của một cụm đã mờ thì cũng mờ theo).

Đo lại cho đúng: **13,5% trên máy tính 1280, 27,5% trên điện thoại 390** — trên
điện thoại nặng **gấp đôi**.

### Mờ đi khi đang đi

Bỏ hẳn cụm nào cũng tiếc vì lúc đứng lại khách cần chúng. Nên: `body.dang-di`
cho cụm phụ mờ còn 0,12; đứng lại 0,4 giây thì hiện về. Mờ chứ không ẩn, để bố
cục không nhảy.

Lớp `.hud-phu` do JS gắn lúc chạy theo lối **loại trừ** (`HUD_GIU` kể ra những
cụm phải giữ), kèm `MutationObserver` trên `body` cho những cụm gắn muộn — vì
năm mô-đun trò chơi tự gắn thẻ lúc chạy nên danh sách viết tay luôn lạc hậu.

Đo được: **13,5% → 6,7%** trên máy tính 1280 và **27,5% → 11,8%** trên điện
thoại 390. Con số 6,7 khớp đúng phần giữ lại — `hud-tren` 3,13 + `ban-do` 1,74
+ `can` 1,58 + `skip-link` 0,25 = 6,70.

### Kiểm cái này: huỷ tour rồi bấm phím đi THẬT

Mất ba lượt đo sai mới ra. Hai cách giả lập «đang đi» đều **không dùng được**:

- `dungYen = 0`: vòng lặp cộng `dungYen += dt` nên 0,4 giây sau lớp `dang-di`
  tự tắt, đo xong ra số gần như không đổi;
- `dungYen = -1e6`: tưởng chắc ăn, nhưng **nhánh tour tự đi đặt lại
  `dungYen = 0` mỗi khung hình**, ghi đè luôn. Nên kịch bản nào có bấm qua ba
  bước hướng dẫn (tour chạy sau đó) thì ra một kết quả, kịch bản nào không bấm
  lại ra kết quả ngược — hai lần đo mâu thuẫn nhau mà cả hai đều sai.

Cách đúng: huỷ tour (`huyTour()`, `mucTieuDi = null`) rồi **giữ phím mũi tên**
bằng `keyboard.down('ArrowUp')`. Đo xong thì đọc luôn
`document.body.classList.contains('dang-di')` và `opacity` của một cụm mẫu để
biết chắc trạng thái lúc đo, đừng tin là mình đã đặt đúng.

Bài học chung: **giả lập trạng thái bằng cách gán biến thì phải kiểm xem có
nhánh nào trong vòng lặp ghi đè biến ấy không.** Ở đây có, và nó làm hỏng hai
lượt đo liền.
