/* Service worker - Je m'appelle Hương (trang học thuật cá nhân) */
const CACHE = 'jshuong-v365';
const CORE = [
  './',
  'index.html',
  'garden.html',
  'publications.html',
  'cv.html',
  '404.html',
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
  'assets/vendor/three-r128.min.js',
  // Văn phòng tách thành hai mô-đun từ 20/10. Thiếu một trong hai thì trang
  // mở ra cảnh trống, mà khi có mạng lại chạy y hệt — đúng kiểu hỏng âm thầm.
  'assets/js/office-builder.js',
  'assets/js/characters.js',
  'assets/js/huong3d.js',
  'assets/js/khoa-email.js',
  'assets/js/giangday-3d.js',
  'assets/js/vu-tru-trang-chu.js',
  'assets/js/vu-tru-chuong.js',
  'assets/js/atlas-sao.js',
  'assets/js/bay-cung-huong.js',
  'assets/js/dia-cau-3d.js',
  'assets/css/vu-tru.css',
  'assets/img/vu-tru-poster-v3.webp',
  'assets/js/dongho.js',
  'assets/js/music.js',
  // 07/12/2026: Hương cử động ở trang Âm nhạc (tranh-dong-2d.js) và dải «Hương đi dạo» ở trang Vườn.
  'assets/js/tranh-dong-2d.js',
  'assets/js/huong-di-dao.js',
  // 07/12/2026: hai tờ -v2 chỉnh màu tươi khớp ảnh gốc (tờ cũ xám, giữ nguyên tệp).
  // Ảnh tĩnh mới và hai tờ sprite (khoảng 450 KB): thiếu thì ngoại tuyến trang Âm nhạc vỡ ảnh album, dải đi dạo trống.
  'assets/img/huong-ai-sen-v4.webp',
  'assets/img/tranh-dong/huong-sen-dung-v3.json',
  'assets/img/tranh-dong/huong-sen-dung-v3.webp',
  // 08/12/2026: Hương AI cử động ở trang Vườn và trang 404 (tờ Lumina chép từ BizOn)
  'assets/img/lumina-aodai-gioi-thieu-v2-tinh.webp',
  'assets/img/tranh-dong/lumina-aodai-gioi-thieu-v2.json',
  'assets/img/tranh-dong/lumina-aodai-gioi-thieu-v2.webp',
  'assets/img/lumina-aodai-ngon-cai-v2-tinh.webp',
  'assets/img/tranh-dong/lumina-aodai-ngon-cai-v2.json',
  'assets/img/tranh-dong/lumina-aodai-ngon-cai-v2.webp',
  'assets/img/lumina-aodai-reo-mung-v3-tinh.webp',
  'assets/img/tranh-dong/lumina-aodai-reo-mung-v3.json',
  'assets/img/tranh-dong/lumina-aodai-reo-mung-v3.webp',
  // 11/12/2026: đầu trang các trang con có Hương AI cử động (tờ làm mượt viền, gấp đôi độ phân giải).
  'assets/img/lumina-somi-gioi-thieu-v2-tinh.webp',
  'assets/img/tranh-dong/lumina-somi-gioi-thieu-v2.json',
  'assets/img/tranh-dong/lumina-somi-gioi-thieu-v2.webp',
  'assets/img/lumina-aodai-nhac-v2-tinh.webp',
  'assets/img/tranh-dong/lumina-aodai-nhac-v2.json',
  'assets/img/tranh-dong/lumina-aodai-nhac-v2.webp',
  'assets/img/lumina-ao-len-v3-tinh.webp',
  'assets/img/tranh-dong/lumina-ao-len-v3.json',
  'assets/img/tranh-dong/lumina-ao-len-v3.webp',
  'assets/img/tranh-dong/huong-di-ngang-v2.json',
  'assets/img/tranh-dong/huong-di-ngang-v2.webp',
  'assets/js/loi-dong-bo.js',
  'assets/js/hat-theo.js',
  'assets/js/atlas.js',
  'assets/js/site-chrome.js',
  'assets/js/nen-sao.js',
  'assets/js/so-luu-niem.js',
  'assets/data/so-luu-niem.json',
  'assets/css/site-chrome.css',
  // Hai bo chu tu chua trong kho. Phai nam trong CORE vi trangvien.html
  // duoc luu san: thieu font thi ngoai tuyen trang viên roi ve phong he thong.
  // Ca sau tep cong lai 203 KB, tuc CORE tang 4,2%.
  'assets/css/fonts.css',
  'assets/fonts/baloo2-vn.woff2',
  // 04/12/2026: bảng màu chung (Aqua 2027 / Đất sét) và phông Lora cho tiêu đề giao diện Đất sét
  // (9 tệp, khoảng 190 KB) để ngoại tuyến chữ có dấu vẫn đều.
  'assets/css/bang-mau.css',
  'assets/css/dau-trang.css',
  'assets/css/tap-chi.css',
  'assets/img/dia-cau-nen-v2.svg',
  'assets/js/dia-cau-trang-con.js',
  'assets/css/song-dong.css',
  'assets/js/song-dong.js',
  'assets/data/dia-cau-dat-lien.json',
  'assets/fonts/lora-400-vietnamese.woff2',
  'assets/fonts/lora-400-latin.woff2',
  'assets/fonts/lora-400-latin-ext.woff2',
  'assets/fonts/lora-400i-vietnamese.woff2',
  'assets/fonts/lora-400i-latin.woff2',
  'assets/fonts/lora-400i-latin-ext.woff2',
  'assets/fonts/lora-600-vietnamese.woff2',
  'assets/fonts/lora-600-latin.woff2',
  'assets/fonts/lora-600-latin-ext.woff2',
  'assets/fonts/bevietnampro-400-vn.woff2',
  'assets/fonts/bevietnampro-500-vn.woff2',
  'assets/fonts/bevietnampro-600-vn.woff2',
  'assets/fonts/bevietnampro-700-vn.woff2',
  'manifest.webmanifest',
  'assets/img/huong_clay_portrait.webp',
  'assets/img/vn-map-3d.webp',
  'assets/img/hero-co-poster.webp',
  'assets/img/maida-film-poster.webp',
  'assets/img/bizon-intro-en-poster.webp',
  'assets/img/trang-web-intro-poster.webp',
  'assets/img/enquiz-intro-poster.webp',
  'assets/img/chansonia-app-poster.webp',
  'assets/img/wct-trailer-poster.webp',
  'assets/img/comdraft-character.webp',
  'assets/img/comdraft-app.webp',
  'assets/img/cham-tan-loc-poster.webp',
  'assets/img/mekong-sunfire-cover.webp',
  'assets/img/music-cover-ba-cong-con.webp',
  'assets/img/ba-goi-con-ve-poster.webp',
  'assets/img/huong-nghe-nhac-dung.webp',
  'assets/img/huong-nghe-nhac-ngoi-v2.webp',
  'assets/img/huong-ao-dai-sen.webp',
  'assets/img/vn-outline.svg',
  'assets/img/huong_clay_full.webp',
  'assets/img/huong-ai-chan-dung-v2.webp',
  'assets/img/logo-huong-chu.webp',
  'assets/img/logo-huong-512.webp',
  'assets/img/logo-huong-144.webp',
  'assets/img/garden_hub.webp',
  'assets/img/greet_hero-v3.webp',
  'assets/img/huong-ai-chan-dung-v2.webp',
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
  'assets/img/nhom-nhan-vat.webp',
  'assets/img/cheo-xuong-dong-sen.webp',
  'assets/img/huong_chi-v2.webp',
  'assets/img/huong_xedap_full-v2.webp',
  'assets/img/huong_silver_tablet-480.webp',
  'assets/img/huong_silver_room-480.webp',
  'assets/img/pose_gioithieu_fix-v3.webp',
  'assets/img/pose_gioithieu2_fix-v2.webp',
  'assets/img/pose_reo_fix-v3.webp',
  'assets/img/pose_teo2_fix-v2.webp',
  'assets/img/huong-ai-sen-v3.webp',
  'assets/img/huong-ai-chao-v3.webp',
  'assets/img/huong-ai-cuon-thu-v3.webp',
  'assets/img/huong-ai-sen-sang-v3.webp',
  'assets/img/huong-ai-xe-dap-v3.webp',
  'assets/img/huong-ai-doc-sach-v3.webp',
  'assets/img/huong-ai-dan-nguyet-v3.webp',
  'assets/img/huong-ai-thuyen-v3.webp',
  'assets/img/khu-thu-vien-thuyen.webp',
  'assets/img/khu-hoc-thuat-an-thu.webp',
  'assets/img/khu-am-nhac-dan-nguyet.webp',
  'assets/img/khu-loi-ke-den-long.webp',
  'assets/img/khu-gioi-thieu-chong-tra.webp',
  'assets/img/khu-tuong-lai-xe-dap.webp',
  'favicon-v2.ico',
  'icons/icon-192-v3.png',
  'icons/icon-512-v3.png',
  'icons/icon-maskable-192-v3.png',
  'icons/icon-maskable-512-v3.png',
  'icons/apple-touch-icon-v3.png',
  'icons/shortcut-trangvien.png',
  'icons/shortcut-vanphong.png',
  'icons/shortcut-garden.png',
  'icons/shortcut-music.png',
  'zenodo-stats.js',
  'sitemap.xml',
  'robots.txt'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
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
