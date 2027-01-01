/* Service worker - Je m'appelle Hương (trang học thuật cá nhân) */
const CACHE = 'jshuong-v548';
/* 13/12/2026 – danh sách tải trước chỉ giữ thứ trang cần để mở được khi mất mạng: các trang HTML, CSS, JS,
   phông của trang chủ, dữ liệu nhỏ và ảnh từ 30 KB trở xuống (thêm ảnh tĩnh của cảnh mở đầu). Trước đây danh sách
   gồm cả tờ tranh động, bìa nhạc, biểu tượng 512 px, three.js và phông của trang con: khoảng 6,7 MB tải ngầm ở lần ghé
   đầu và sau MỖI lần nâng số phiên bản. Những tệp ấy vẫn được lưu đệm khi trang dùng tới (nhánh cache-first bên dưới).
   Thêm tệp lớn vào đây thì cân nhắc lại con số trên. */
const CORE = [
  'index.html',   // trang chủ; nhánh navigate bên dưới quy đường dẫn gốc về khóa này
  'garden.html',
  'publications.html',
  'cv.html',
  '404.html',
  'tram.html',
  'assets/js/so-do-tram.js',
  'assets/js/chan-troi-su-kien.js',
  'music.html',
  'songbook.html',
  'trangvien.html',
  'vanphong.html',
  'blog.html',
  'so-luu-niem.html',
  'tin-tuc.html',
  'lien-he.html',
  'hop-tac.html',
  'chinh-sach-rieng-tu.html',
  'tiep-can.html',
  'apps.html',
  'nghien-cuu.html',   // 19/12/2026: trang câu chuyện «Từ phù sa tới sông Ngân» (các cảnh dời từ trang chủ)
  // Văn phòng tách thành hai mô-đun từ 20/10. Thiếu một trong hai thì trang
  // mở ra cảnh trống, mà khi có mạng lại chạy y hệt — đúng kiểu hỏng âm thầm.
  'assets/js/office-builder.js',
  'assets/js/characters.js',
  'assets/js/huong3d.js',
  'assets/js/khoa-email.js',
  'assets/js/giangday-3d.js',
  'assets/js/vu-tru-chuong.js',
  'assets/js/ben-song.js',
  'assets/js/quy-dao.js',
  'assets/js/chom-sao.js',
  'assets/js/atlas-sao.js',
  'assets/js/bay-cung-huong.js',
  'assets/css/vu-tru.css',
  'assets/js/dongho.js',
  'assets/js/music.js',
  // 07/12/2026: Hương cử động ở trang Âm nhạc (tranh-dong-2d.js) và dải «Hương đi dạo» ở trang Vườn.
  'assets/js/tranh-dong-2d.js',
  'assets/js/huong-di-dao.js',
  // 07/12/2026: hai tờ -v2 chỉnh màu tươi khớp ảnh gốc (tờ cũ xám, giữ nguyên tệp).
  // Ảnh tĩnh mới và hai tờ sprite (khoảng 450 KB): thiếu thì ngoại tuyến trang Âm nhạc vỡ ảnh album, dải đi dạo trống.
  'assets/img/huong-ai-sen-v4.webp',
  'assets/img/tranh-dong/huong-sen-dung-v3.json',
  // 08/12/2026: Hương AI cử động ở trang Vườn và trang 404 (tờ Lumina chép từ BizOn)
  'assets/img/lumina-aodai-gioi-thieu-v2-tinh.webp',
  'assets/img/tranh-dong/lumina-aodai-gioi-thieu-v2.json',
  'assets/img/lumina-aodai-ngon-cai-v2-tinh.webp',
  'assets/img/tranh-dong/lumina-aodai-ngon-cai-v2.json',
  'assets/img/lumina-aodai-reo-mung-v3-tinh.webp',
  'assets/img/tranh-dong/lumina-aodai-reo-mung-v3.json',
  // 11/12/2026: đầu trang các trang con có Hương AI cử động (tờ làm mượt viền, gấp đôi độ phân giải).
  'assets/img/lumina-somi-gioi-thieu-v2-tinh.webp',
  'assets/img/tranh-dong/lumina-somi-gioi-thieu-v2.json',
  'assets/img/lumina-aodai-nhac-v2-tinh.webp',
  'assets/img/tranh-dong/lumina-aodai-nhac-v2.json',
  'assets/js/loi-dong-bo.js',
  'assets/js/hat-theo.js',
  'assets/js/atlas.js',
  'assets/js/site-chrome.js',
  'assets/js/ban-do-chim.js',
  'assets/js/nen-sao.js',
  'assets/js/song-ngan-so.js',
  'assets/css/song-ngan-so.css',
  'assets/js/vong-do-atlas.js',
  'assets/css/vong-do-atlas.css',
  'assets/js/tuyet-roi.js',
  'assets/js/so-luu-niem.js',
  'assets/data/so-luu-niem.json',
  'assets/css/site-chrome.css',
  // Hai bo chu tu chua trong kho. Phai nam trong CORE vi trangvien.html
  // duoc luu san: thieu font thi ngoai tuyen trang viên roi ve phong he thong.
  // Ca sau tep cong lai 203 KB, tuc CORE tang 4,2%.
  'assets/css/fonts.css',
  // 04/12/2026: bảng màu chung (Aqua 2027 / Đất sét) và phông Lora cho tiêu đề giao diện Đất sét
  // (9 tệp, khoảng 190 KB) để ngoại tuyến chữ có dấu vẫn đều.
  'assets/css/bang-mau.css',
  'assets/css/dau-trang.css',
  'assets/css/tap-chi.css',
  'assets/img/dia-cau-nen-v2.svg',
  'assets/js/dia-cau-trang-con.js',
  'assets/js/dia-cau-tuong-tac.js',   // 19/12/2026: địa cầu tương tác ở màn đầu trang chủ
  'assets/css/song-dong.css',
  'assets/js/song-dong.js',
  // 31/12/2026: trang Ứng dụng dựng lại thành «Xưởng phần mềm» (mười hai hành tinh quanh Hương); hình cắt từ tranh có sẵn
  'assets/css/xuong-ung-dung.css',
  'assets/js/xuong-ung-dung.js',
  'assets/data/dia-cau-dat-lien.json',
  'assets/fonts/bevietnampro-400-vn.woff2',
  'assets/fonts/bevietnampro-500-vn.woff2',
  'assets/fonts/bevietnampro-600-vn.woff2',
  'assets/fonts/bevietnampro-700-vn.woff2',
  'manifest.webmanifest',
  // 29/12/2026: maida-film-poster.webp (25 KB, bia phim M-AIDA; phim von can mang moi xem duoc) ra khoi CORE de CORE duoi 3,5 MB
  // khi music.html them bai «Truoc anh binh minh»; van luu dem khi trang dung toi.
  'assets/img/huong-nghe-nhac-dung.webp',
  'assets/img/huong-ao-dai-sen.webp',
  'assets/img/vn-outline.svg',
  'assets/img/huong-ai-chan-dung-v2.webp',
  'assets/img/logo-huong-chu.webp',
  'assets/img/logo-huong-144.webp',
  'assets/img/greet_hero-v3.webp',
  'assets/img/npc-linh-v2.webp',
  'assets/img/npc-minh-v2.webp',
  'assets/img/npc-mai-v2.webp',
  'assets/img/npc-an-v2.webp',
  'assets/img/npc-tung-v2.webp',
  'assets/img/npc-linh-dung-v2.webp',
  'assets/img/npc-minh-dung-v2.webp',
  'assets/img/npc-mai-dung-v2.webp',
  'assets/img/npc-tung-dung-v2.webp',
  'assets/img/npc-an-dung-v2.webp',
  'assets/img/huong-ai-thuyen-v3.webp',
  // 19/12/2026: huong-ai-xe-dap-v3.webp (55 KB, chi Vuon so va Trang vien dung) ra khoi CORE de CORE duoi 3,5 MB; van luu dem khi trang dung toi.
  // 25/12/2026: huong-ai-xe-dap-v3-phai.webp (45 KB, chi garden.html dung) cung ra khoi CORE vi ly do ay.
  'assets/img/huong-ai-sen-v3.webp',
  'assets/img/huong-ai-chao-v3.webp',
  'assets/img/huong-ai-cuon-thu-v3.webp',
  'assets/img/huong-phi-hanh-gia-bang-sang-v2.webp',
  'assets/img/huong-phi-hanh-gia-ghi-so-v2.webp',
  'assets/img/huong-ai-sen-sang-v3.webp',
  'assets/img/huong-ai-doc-sach-v3.webp',
  'assets/img/huong-ai-dan-nguyet-v3.webp',
  'favicon-v2.ico',
  'icons/shortcut-trangvien.png',
  'icons/shortcut-vanphong.png',
  'icons/shortcut-garden.png',
  'icons/shortcut-music.png',
  'zenodo-stats.js',
  'sitemap.xml',
  'robots.txt',
  'assets/img/huong_clay_portrait-216.webp',
  'assets/img/huong-ai-thuyen-v3-320.webp',
  // 16/12/2026: ảnh thẻ khối «Đi tiếp» (site-chrome.js), để đọc được khi mất mạng
  // 31/12/2026: ba ảnh mới vuon-so-640-v3, hop-tac-640-v2, cong-bo-640-v2 (96 KB) không vào CORE để CORE dưới 3,5 MB; vẫn lưu đệm khi trang dùng tới.
  'assets/img/di-tiep/blog-480.webp',
  'assets/img/di-tiep/du-an-480.webp',
  'assets/img/di-tiep/trang-vien-480.webp',
  'assets/img/di-tiep/am-nhac-480.webp',
  'assets/img/di-tiep/hanh-trinh-480.webp',
  'assets/img/di-tiep/van-phong-480.webp'
];

self.addEventListener('install', (e) => {
  // cache.addAll() từ chối cả danh sách nếu có hai mục trùng nhau (InvalidStateError) và service worker không cài được:
  // lỗi này đã nằm trên trang từ bản v120 (21/09/2026) tới v362. Lọc trùng ở đây; scripts/check-site.py cũng kiểm.
  // cache: 'reload' (19/12/2026): addAll() mặc định được lấy từ bộ nhớ đệm HTTP của trình duyệt (GitHub Pages để 10 phút),
  // nên một vu-tru.css cũ còn trong đó bị chép thẳng vào bộ đệm phiên bản MỚI và nằm lì tới lần nâng số sau, trong khi
  // trang (đi mạng trước) đã là bản mới: chị thấy ba thẻ «Ba câu hỏi» mất hết kiểu, thành một đoạn chữ gạch chân.
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(Array.from(new Set(CORE)).map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Same-origin: network-first for the page (always fresh content), cache-first for assets.
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Nhạc và phim: trình duyệt xin từng đoạn (Range) và tua; bộ đệm không lưu được câu trả lời 206, còn trả cả tệp cho
  // một yêu cầu Range thì có trình duyệt không tua được. Để trình duyệt tự lo, không đi qua bộ đệm.
  if (e.request.headers.has('range') || /\.(mp3|m4a|mp4|webm|ogg|wav)$/i.test(url.pathname)) return;
  if (e.request.mode === 'navigate') {
    const url = new URL(e.request.url);
    const key = url.pathname === '/' || url.pathname.endsWith('/index.html') ? 'index.html' : url.pathname;
    e.respondWith(
      fetch(e.request)
        .then((r) => { caches.open(CACHE).then((c) => c.put(key, r.clone())); return r; })
        .catch(() => caches.match(key))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
      if (r.ok) caches.open(CACHE).then((c) => c.put(e.request, r.clone()));
      return r;
    }))
  );
});
