/* ============================================================
   LÀN HƯƠNG (31/12/2026, chị: «Tôi cần theo các hiệu ứng đột phá và sáng tạo, chỉ có trên trang của tôi»).
   Hương là mùi thơm. Chạm vào tên «Đỗ Thùy Hương» ở màn đầu trang chủ thì chính những con chữ ấy tan thành một làn hương,
   rồi làn hương tự kết thành hình: Hương áo dài cầm sen → bản đồ Việt Nam có Hoàng Sa, Trường Sa → từ bến Phù Sa (Cần Thơ)
   tỏa tới 50 nền kinh tế của luận án → (tới hết 3/1/2027) số 2027 → trở về đúng cái tên. Đó là câu mở đầu trang
   («Từ bến Phù Sa tới năm mươi nền kinh tế») kể bằng tên người viết, nên không chép sang trang khác được.

   - Ngón tay hay chuột đi qua thì làn hương rẽ và cuộn theo; chạm (không kéo) thì sang hình kế; ✕ hoặc Esc thì về trang.
   - Mỗi hạt là một điểm WebGL, màu lấy từ chính ảnh và chữ thật của trang; không dùng thư viện, không ảnh mới.
   - Không tự chạy. Không có WebGL hay khách bật «giảm chuyển động»: tên vẫn là tên, không có nút.
   - Tệp chỉ gắn một nút trong suốt lên tên; canvas, ảnh và dữ liệu bản đồ chỉ tải khi bấm. Xong thì gỡ sạch.
   - Đất liền, danh sách 50 nền kinh tế, hai quần đảo: cùng nguồn với địa cầu của trang (dia-cau-trang-con.js, vn-shape.js);
     sửa danh sách bên ấy thì sửa ở đây.
   - Thử: ?lanhuong=1 (tự mở khi trang tải xong).
   ============================================================ */
(function () {
  'use strict';
  var h1 = document.querySelector('#vu-tru h1');
  if (!h1 || !window.requestAnimationFrame) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try { if (!document.createElement('canvas').getContext('webgl')) return; } catch (e) { return; }

  var sc = document.currentScript, GOC = sc && sc.src ? sc.src.replace(/assets\/js\/[^/]*$/, '') : '';
  var CT = [105.78, 10.03];   // Cần Thơ
  var NUOC = [[67.7,33.9],[45,40.1],[47.6,40.1],[90.4,23.7],[90.4,27.5],[114.7,4.5],[104.9,12.6],[104.2,35.9],[178.1,-17.7],[43.4,42.3],[79,20.6],[113.9,-0.8],[43.7,33.2],[34.9,31],[138.3,36.2],[36.2,30.6],[66.9,48],[47.5,29.3],[74.8,41.2],[102.5,19.9],[35.9,33.9],[102,4.2],[103.8,46.9],[96,21.9],[84.1,28.4],[55.9,21.5],[69.3,30.4],[144,-6.3],[121.8,12.9],[51.2,25.35],[127.8,35.9],[45.1,23.9],[160.2,-9.6],[80.8,7.9],[121,23.7],[71.3,38.9],[101,15.9],[125.7,-8.9],[59.6,39],[64.6,41.4],[167,-15.4],[105.78,10.03],[48.5,15.6],[114.2,22.3],[103.8,1.35],[73.2,3.2],[50.56,26.07],[173,1.45],[-172.1,-13.76],[-175.2,-21.18]];
  var DAO = [{ vi: 'Hoàng Sa', at: [112, 16.4], cham: [[111.6, 16.5], [112.3, 16.8], [111.2, 15.8], [112.7, 16.1]] },
    { vi: 'Trường Sa', at: [114.3, 10.2], cham: [[114.3, 10.4], [112.9, 9.9], [115.8, 10.7], [114.4, 11.4], [113.6, 8.9], [111.9, 8.6]] }];
  var gioVN = new Date(Date.now() + 7 * 3600e3);
  var CO_2027 = gioVN.getTime() < Date.UTC(2027, 0, 4);
  function ng() { var l = (document.documentElement.lang || 'vi').slice(0, 2); return l === 'en' || l === 'fr' ? l : 'vi'; }
  var CHU = {
    nut: { vi: 'Chạm vào tên để làn hương kể chuyện', en: 'Touch the name and let its fragrance tell the story', fr: 'Touchez le nom, son parfum raconte l’histoire' },
    dong: { vi: 'Về trang', en: 'Back to the page', fr: 'Retour à la page' },
    goi: { vi: 'Đưa ngón tay qua làn hương · chạm để sang hình kế', en: 'Sweep through the fragrance · tap for the next shape', fr: 'Effleurez le parfum · touchez pour la forme suivante' },
    huong: { vi: 'Hương là mùi thơm.', en: 'In Vietnamese, “hương” means fragrance.', fr: 'En vietnamien, « hương » veut dire parfum.' },
    vn: { vi: 'Từ bến Phù Sa, Cần Thơ', en: 'From the Phù Sa wharf in Cần Thơ', fr: 'Du quai de Phù Sa, à Cần Thơ' },
    nuoc: { vi: 'tới năm mươi nền kinh tế.', en: 'to fifty economies.', fr: 'à cinquante économies.' },
    tet: { vi: 'Chúc mừng năm mới', en: 'Happy New Year', fr: 'Bonne année' }
  };

  /* ---------- nút trên tên ---------- */
  var st = document.createElement('style');
  st.textContent =
    '#vu-tru h1{position:relative}' +
    '.lh-nut{position:absolute;inset:-9px 0;margin:auto;width:min(100%,15em);padding:0;border:0;background:none;cursor:pointer;border-radius:14px;-webkit-tap-highlight-color:transparent}' +
    '.lh-nut:focus-visible{outline:0}.lh-nut:focus-visible::after{content:"";position:absolute;inset:4px -10px 3px;border:2px solid #ffc46b;border-radius:12px}' +
    '.lh-nut i{position:absolute;right:.1em;top:50%;width:1.05em;height:1.05em;margin-top:-.62em;pointer-events:none}' +
    '.lh-nut svg{display:block;width:100%;height:100%;overflow:visible;fill:none;stroke:#ffc46b;stroke-width:1.7;stroke-linecap:round}' +
    '.lh-nut path{stroke-dasharray:26;animation:lh-khoi 3.2s ease-in-out 1.4s 3 both}.lh-nut path+path{animation-delay:1.75s}' +
    '@keyframes lh-khoi{0%{stroke-dashoffset:26;opacity:0}45%{opacity:1}70%,100%{stroke-dashoffset:0;opacity:.9}}' +
    '.lh-man{position:fixed;inset:0;z-index:9000;background:radial-gradient(120% 90% at 50% 42%,rgba(24,18,46,.972),rgba(7,6,16,.99));opacity:0;transition:opacity .55s ease;touch-action:none;cursor:pointer;overflow:hidden}' +
    '.lh-man.hien{opacity:1}.lh-man canvas{position:absolute;inset:0;width:100%;height:100%;display:block}' +
    '.lh-anh{position:absolute;opacity:0;pointer-events:none;max-width:none}' +
    '.lh-loi{position:absolute;left:16px;right:16px;bottom:max(84px,12vh);margin:0;text-align:center;font:600 clamp(1.12rem,2.6vw,1.7rem)/1.35 var(--sans,system-ui);color:#fff3dc;opacity:0;transform:translateY(8px);transition:opacity .6s,transform .6s;pointer-events:none;text-shadow:0 2px 14px rgba(0,0,0,.7)}' +
    '.lh-loi.hien{opacity:1;transform:none}' +
    '.lh-goi{position:absolute;left:16px;right:16px;bottom:max(30px,4.5vh);margin:0;text-align:center;font:500 .88rem/1.4 var(--sans,system-ui);color:#c9c1d8;pointer-events:none}' +
    '.lh-x{position:absolute;top:max(14px,env(safe-area-inset-top));right:14px;min-width:44px;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(20,16,38,.7);color:#fff;font:600 .9rem/1 var(--sans,system-ui);cursor:pointer}' +
    '.lh-x:focus-visible{outline:2px solid #ffc46b;outline-offset:2px}' +
    '.lh-dao{position:absolute;margin:0;transform:translate(-50%,0);font:italic 600 .8rem/1.2 var(--sans,system-ui);color:#ffe2a8;opacity:0;transition:opacity .6s;pointer-events:none;white-space:nowrap;text-shadow:0 1px 6px #000}.lh-dao.hien{opacity:1}' +
    '@media print{.lh-nut,.lh-man{display:none}}';
  document.head.appendChild(st);
  var nut = document.createElement('button');
  nut.type = 'button'; nut.className = 'lh-nut';
  nut.innerHTML = '<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 21c-3-4 4-6 1-10S9 5 10 3"/><path d="M15 21c-3-4 4-6 1-10s0-5 1-7"/></svg></i>';
  function ten() { nut.title = CHU.nut[ng()]; nut.setAttribute('aria-label', CHU.nut[ng()]); }
  ten(); new MutationObserver(ten).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  h1.parentNode.insertBefore(nut, h1.nextSibling);
  // nút là anh em của h1 (không lồng nút vào tiêu đề); đặt đúng lên chỗ dòng chữ
  function dat() {
    var s = chuTen(); if (!s) return;
    var r = s.getBoundingClientRect(), c = nut.offsetParent ? nut.offsetParent.getBoundingClientRect() : { left: 0, top: 0 };
    var f = parseFloat(getComputedStyle(h1).fontSize) || 24, w = r.width + f * 1.5;
    nut.style.cssText = 'inset:auto;left:' + (r.left - c.left - f * 0.1) + 'px;top:' + (r.top - c.top + r.height / 2 - Math.max(44, r.height + 8) / 2) + 'px;width:' + w + 'px;height:' + Math.max(44, r.height + 8) + 'px;margin:0;font-size:' + f + 'px';
  }
  function chuTen() {
    var ds = h1.querySelectorAll('span'), i;
    for (i = 0; i < ds.length; i++) if (ds[i].getClientRects().length) return ds[i];
    return h1.getClientRects().length ? h1 : null;
  }
  dat(); addEventListener('resize', dat); addEventListener('load', dat);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(dat);
  if (window.ResizeObserver) new ResizeObserver(dat).observe(h1.parentNode);
  nut.addEventListener('click', mo);

  /* ---------- lấy điểm ---------- */
  var S = null;   // trạng thái màn đang mở
  function giay(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  // Lấy đúng n điểm có màu từ một canvas, rải đều theo diện tích; toạ độ cộng thêm (ox, oy), chia tỉ lệ k.
  function layDiem(c, n, ox, oy, k, nguong) {
    var W = c.width, H = c.height, d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data, o = [], i;
    for (i = 3; i < d.length; i += 4) if (d[i] > (nguong < 0 ? 20 + Math.random() * 235 : nguong || 110)) o.push(i - 3);
    var ra = new Float32Array(n * 5); if (!o.length) return ra;
    var buoc = o.length / n;
    for (i = 0; i < n; i++) {
      var j = o[Math.min(o.length - 1, Math.floor((i + Math.random()) * buoc))], p = j / 4;
      ra[i * 5] = ox + ((p % W) + Math.random()) / k; ra[i * 5 + 1] = oy + (Math.floor(p / W) + Math.random()) / k;
      ra[i * 5 + 2] = d[j] / 255; ra[i * 5 + 3] = d[j + 1] / 255; ra[i * 5 + 4] = d[j + 2] / 255;
    }
    return ra;
  }
  // Hạt xếp theo hàng từ trên xuống. Máy yếu phải bớt hạt ở cuối mảng thì hình cụt chân, nên trộn cùng một thứ tự cho mọi hình.
  function tron(h) {
    var n = S.n0, d = h.d, o = new Float32Array(n * 5), i, j, k; if (h.tron) return h;
    if (!S.thu) { S.thu = new Uint16Array(n); var nn = 1021; while (n % nn === 0) nn += 2; for (i = 0; i < n; i++) S.thu[i] = (i * nn) % n; }
    for (i = 0; i < n; i++) { j = S.thu[i] * 5; k = i * 5; o[k] = d[j]; o[k + 1] = d[j + 1]; o[k + 2] = d[j + 2]; o[k + 3] = d[j + 3]; o[k + 4] = d[j + 4]; }
    h.d = o; h.tron = true; return h;
  }
  function anh(u) { return new Promise(function (ok, hong) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = hong; i.src = GOC + u; }); }
  function tep(u, ten) { return new Promise(function (ok, hong) { if (window[ten]) return ok(); var s = document.createElement('script'); s.src = GOC + u; s.onload = ok; s.onerror = hong; document.head.appendChild(s); }); }

  /* ---------- các hình ---------- */
  function hinhTen() {
    var s = chuTen(), r = s.getBoundingClientRect(), cs = getComputedStyle(h1), k = 3, c = giay((r.width + 8) * k, (r.height + 12) * k), x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, 0, c.height); g.addColorStop(0, '#fff3dc'); g.addColorStop(1, '#f0b35e');
    x.scale(k, k); x.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillStyle = g;
    try { x.letterSpacing = cs.letterSpacing; } catch (e) { }
    x.fillText(s.textContent.trim(), r.width / 2 + 4, r.height / 2 + 6);
    return { d: layDiem(c, S.n0, r.left - 4, r.top - 6, k), co: Math.max(1.5, S.nho ? 1.5 : 1.9), giu: 0 };
  }
  function hinhAnh(im, cao, giuaY) {
    var h = S.H * cao, w = h * im.naturalWidth / im.naturalHeight, k = Math.min(2, im.naturalHeight / h), c = giay(w * k, h * k);
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    return { d: layDiem(c, S.n0, S.W / 2 - w / 2, S.H * giuaY - h / 2, k), co: Math.sqrt(w * h * 0.62 / S.n0) * 1.6, giu: 3.6, anh: [im.src, S.W / 2 - w / 2, S.H * giuaY - h / 2, w, h] };
  }
  function vong(x, r, f) { x.beginPath(); for (var i = 0; i < r.length; i++) { var p = f(r[i]); if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); } x.closePath(); }
  // khung chiếu phẳng: kinh độ, vĩ độ → điểm trên màn hình
  function khung(l0, l1, v0, v1, x, y, w, h) {
    var c = Math.cos((v0 + v1) / 2 * Math.PI / 180), k = Math.min(w / ((l1 - l0) * c), h / (v1 - v0));
    var ox = x + (w - (l1 - l0) * c * k) / 2, oy = y + (h - (v1 - v0) * k) / 2;
    return function (p) { return [ox + (p[0] - l0) * c * k, oy + (v1 - p[1]) * k]; };
  }
  function hinhVN() {
    var V = window.VN_SHAPE, F = khung(101.6, 117.2, 7.6, 23.9, S.W * 0.06, S.H * 0.08, S.W * 0.88, S.H * 0.66), c = giay(S.W, S.H), x = c.getContext('2d');
    // VN_SHAPE là toạ độ khung 1000 × 1129; quy về kinh vĩ độ theo hai đầu đất liền
    var B = V.rings.reduce(function (m, r) { return r.length > m.length ? r : m; }), a = [1e9, -1e9, 1e9, -1e9];
    B.forEach(function (p) { a[0] = Math.min(a[0], p[0]); a[1] = Math.max(a[1], p[0]); a[2] = Math.min(a[2], p[1]); a[3] = Math.max(a[3], p[1]); });
    function ll(p) { return [102.14 + (p[0] - a[0]) / (a[1] - a[0]) * (109.46 - 102.14), 23.39 - (p[1] - a[2]) / (a[3] - a[2]) * (23.39 - 8.56)]; }
    var g = x.createLinearGradient(0, F([0, 23.4])[1], 0, F([0, 8.5])[1]); g.addColorStop(0, '#9fe0d2'); g.addColorStop(0.55, '#ffd98a'); g.addColorStop(1, '#ff9d6e');
    x.fillStyle = g; V.rings.forEach(function (r) { vong(x, r, function (p) { return F(ll(p)); }); x.fill(); });
    var R = Math.max(2.6, S.H * 0.0052); x.fillStyle = '#ffd98a';
    DAO.forEach(function (q) { q.cham.forEach(function (p) { p = F(p); x.beginPath(); x.arc(p[0], p[1], R, 0, 6.3); x.fill(); }); });
    var t = F(CT); S.ct = t; x.fillStyle = '#fff'; x.beginPath(); x.arc(t[0], t[1], R * 1.9, 0, 6.3); x.fill();
    var h = { d: layDiem(c, S.n0, 0, 0, 1), co: S.nho ? 2.1 : 2.6, giu: 3.6, nhan: DAO.map(function (q) { var p = F([q.at[0], q.at[1] - 1.9]); return [q.vi, p[0], p[1]]; }) };
    // đảo rất nhỏ so với đất liền: dành hẳn một phần hạt cho hai quần đảo để không bao giờ mờ mất
    var m = Math.floor(S.n0 * 0.05), ds = []; DAO.forEach(function (q) { q.cham.forEach(function (p) { ds.push(F(p)); }); });
    for (var i = 0; i < m; i++) { var j = (i * 19 + 7) % S.n0, p = ds[i % ds.length], go = Math.random() * 6.283, rr = Math.sqrt(Math.random()) * R; h.d[j * 5] = p[0] + Math.cos(go) * rr; h.d[j * 5 + 1] = p[1] + Math.sin(go) * rr; h.d[j * 5 + 2] = 1; h.d[j * 5 + 3] = 0.87; h.d[j * 5 + 4] = 0.56; }
    return h;
  }
  function hinhNuoc() {
    var F = khung(24, 192, -26, 58, S.W * 0.02, S.H * 0.1, S.W * 0.96, S.H * 0.62), c = giay(S.W * 2, S.H * 2), x = c.getContext('2d'), D = S.dat, i, j;
    x.scale(2, 2); x.beginPath(); x.rect(S.W * 0.02, F([0, 57])[1], S.W * 0.96, F([0, -26])[1] - F([0, 57])[1]); x.clip(); x.fillStyle = '#5aa9b5';
    D.rings.forEach(function (r) {
      var p = [], a = r[0], b = r[1]; p.push([a / D.scale, b / D.scale]);
      for (var i = 2; i < r.length; i += 2) { a += r[i]; b += r[i + 1]; p.push([a / D.scale, b / D.scale]); }
      vong(x, p, F); x.fill();
    });
    // mép bắc mờ dần thay vì cắt ngang
    var y0 = F([0, 57])[1], y1 = F([0, 34])[1], g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(0,0,0,.04)'); g.addColorStop(1, '#000');
    x.globalCompositeOperation = 'destination-in'; x.fillStyle = g; x.fillRect(0, 0, S.W, S.H);
    var t = F(CT), dat = Math.floor(S.n0 * 0.52), h = { d: new Float32Array(S.n0 * 5), co: S.nho ? 1.6 : 2, giu: 4.2 }; h.d.set(layDiem(c, dat, 0, 0, 2, -1));   // hạt còn lại: cung hương và 50 điểm
    for (i = dat; i < S.n0; i++) {
      j = i % NUOC.length; var q = F([NUOC[j][0] < 0 ? NUOC[j][0] + 360 : NUOC[j][0], NUOC[j][1]]), u = Math.random(), nh = Math.random() < 0.42;
      var dx = q[0] - t[0], dy = q[1] - t[1], cong = Math.hypot(dx, dy) * 0.24, go = Math.random() * 6.283, rr = Math.sqrt(Math.random()) * (S.nho ? 2.1 : 3.4), o = i * 5;
      if (nh) { h.d[o] = q[0] + Math.cos(go) * rr; h.d[o + 1] = q[1] + Math.sin(go) * rr; h.d[o + 2] = 1; h.d[o + 3] = 0.9; h.d[o + 4] = 0.66; }
      else { h.d[o] = t[0] + dx * u; h.d[o + 1] = t[1] + dy * u - Math.sin(u * Math.PI) * cong; h.d[o + 2] = 1; h.d[o + 3] = 0.72 - 0.2 * u; h.d[o + 4] = 0.36 + 0.3 * u; }
    }
    // hai quần đảo cũng có mặt trên bản đồ này
    var ds = []; DAO.forEach(function (q) { q.cham.forEach(function (p) { ds.push(F(p)); }); });
    for (i = 0; i < Math.floor(S.n0 * 0.02); i++) { var w = (dat + i * 7) * 5, e = ds[i % ds.length]; h.d[w] = e[0] + (Math.random() - 0.5) * 1.6; h.d[w + 1] = e[1] + (Math.random() - 0.5) * 1.6; h.d[w + 2] = 1; h.d[w + 3] = 0.85; h.d[w + 4] = 0.5; }
    return h;
  }
  function hinhSo() {
    var f = Math.min(S.W * 0.36, S.H * 0.34), c = giay(S.W, f * 1.3), x = c.getContext('2d'), g = x.createLinearGradient(S.W * 0.1, 0, S.W * 0.9, 0);
    g.addColorStop(0, '#ffd98a'); g.addColorStop(0.5, '#ff9d8a'); g.addColorStop(1, '#8fd4c6');
    x.font = '800 ' + f + 'px "Be Vietnam Pro",system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = g; x.fillText('2027', S.W / 2, c.height / 2);
    return { d: layDiem(c, S.n0, 0, S.H * 0.42 - c.height / 2, 1), co: S.nho ? 2.2 : 3, giu: 3 };
  }

  /* ---------- WebGL ---------- */
  function gl0(cv) {
    var g = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true });
    if (!g) return null;
    function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); return o; }
    function pr(v, f) { var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, v)); g.attachShader(p, sh(g.FRAGMENT_SHADER, f)); g.bindAttribLocation(p, 0, 'p'); g.bindAttribLocation(p, 1, 'c'); g.linkProgram(p); return g.getProgramParameter(p, g.LINK_STATUS) ? p : null; }
    // c.a: độ đục; z của p: cỡ hạt; w: 0 = hạt đặc (ảnh), 1 = hơi sáng cộng dồn (khói)
    var hat = pr('attribute vec4 p;attribute vec4 c;uniform vec2 k;uniform float d;varying vec4 m;varying float s;void main(){gl_Position=vec4(p.x*k.x-1.,1.-p.y*k.y,0,1);gl_PointSize=max(1.,p.z*d);m=c;s=p.w;}',
      'precision mediump float;varying vec4 m;varying float s;void main(){float r=length(gl_PointCoord-.5)*2.;float a=mix(smoothstep(1.,.62,r),exp(-r*r*3.2)*step(r,1.),s)*m.a;if(a<.004)discard;gl_FragColor=vec4(m.rgb*a,a*(1.-s*.75));}');
    var mo2 = pr('attribute vec4 p;void main(){gl_Position=vec4(p.xy,0,1);}', 'precision mediump float;uniform float a;void main(){gl_FragColor=vec4(0,0,0,a);}');
    if (!hat || !mo2) return null;
    return { g: g, hat: hat, mo: mo2, uK: g.getUniformLocation(hat, 'k'), uD: g.getUniformLocation(hat, 'd'), uA: g.getUniformLocation(mo2, 'a'),
      bP: g.createBuffer(), bC: g.createBuffer(), bV: g.createBuffer() };
  }

  /* ---------- mở, đóng ---------- */
  function mo() {
    if (S || !chuTen()) return;
    var man = document.createElement('div'); man.className = 'lh-man'; man.setAttribute('role', 'dialog'); man.setAttribute('aria-modal', 'true'); man.setAttribute('aria-label', CHU.nut[ng()]);
    man.innerHTML = '<canvas aria-hidden="true"></canvas><img class="lh-anh" alt="" aria-hidden="true"><p class="lh-dao"></p><p class="lh-dao"></p><p class="lh-loi" aria-live="polite"></p><p class="lh-goi"></p><button type="button" class="lh-x"></button>';
    var W = innerWidth, H = innerHeight, nho = W < 700, cv = man.firstChild;
    S = { man: man, cv: cv, W: W, H: H, nho: nho, n: nho ? 8500 : 15000, n0: nho ? 8500 : 15000, to: 1, dpr: Math.min(devicePixelRatio || 1, 2), loi: man.querySelector('.lh-loi'), dao: man.querySelectorAll('.lh-dao'), anh: man.querySelector('.lh-anh'),
      raf: 0, truoc: 0, t: 0, tH: 0, i: -1, hinh: [], tay: null, ve: false };
    man.querySelector('.lh-goi').textContent = CHU.goi[ng()]; man.querySelector('.lh-x').textContent = '✕ ' + CHU.dong[ng()];
    cv.width = Math.round(W * S.dpr); cv.height = Math.round(H * S.dpr);
    S.G = gl0(cv); if (!S.G) { S = null; return; }
    var n = S.n, ten0 = tron(hinhTen());
    S.p = new Float32Array(n * 4); S.c = new Float32Array(n * 4); S.v = new Float32Array(n * 2); S.r = new Float32Array(n * 2);
    for (var i = 0; i < n; i++) {
      S.p[i * 4] = ten0.d[i * 5]; S.p[i * 4 + 1] = ten0.d[i * 5 + 1]; S.p[i * 4 + 2] = ten0.co; S.p[i * 4 + 3] = 0;
      S.c[i * 4] = ten0.d[i * 5 + 2]; S.c[i * 4 + 1] = ten0.d[i * 5 + 3]; S.c[i * 4 + 2] = ten0.d[i * 5 + 4]; S.c[i * 4 + 3] = 1;
      S.r[i * 2] = Math.random(); S.r[i * 2 + 1] = Math.random();
    }
    S.den = ten0; document.body.appendChild(man); S.cuon = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    S.anTen = h1.style.opacity; h1.style.opacity = '0';
    void man.offsetWidth; man.classList.add('hien'); S.x = man.querySelector('.lh-x'); S.x.focus({ preventScroll: true });
    S.x.addEventListener('click', function (e) { e.stopPropagation(); dong(); });
    man.addEventListener('pointerdown', function (e) { if (e.target === S.x) return; S.tay = { x: e.clientX, y: e.clientY, vx: 0, vy: 0, x0: e.clientX, y0: e.clientY, t0: S.t, m: 1 }; });
    man.addEventListener('pointermove', function (e) { var q = S.tay || (S.tay = { x: e.clientX, y: e.clientY, vx: 0, vy: 0, m: 0 }); q.vx += (e.clientX - q.x); q.vy += (e.clientY - q.y); q.x = e.clientX; q.y = e.clientY; q.m = 1; });
    S.tha = function (e) { var q = S && S.tay; if (!q || q.x0 == null) return; var cham = e.target !== S.x && Math.hypot(e.clientX - q.x0, e.clientY - q.y0) < 10 && S.t - q.t0 < 0.5; q.x0 = null; if (e.pointerType !== 'mouse') S.tay = null; if (cham) ke(); };
    addEventListener('pointerup', S.tha);
    man.addEventListener('pointercancel', function () { if (S) S.tay = null; });
    addEventListener('keydown', phim, true); addEventListener('resize', doi); document.addEventListener('visibilitychange', an);
    // tải phần cần cho các hình; hình nào hỏng thì bỏ qua hình ấy
    var toi = S;
    Promise.all([
      anh('assets/img/huong-ao-dai-gl-v1.webp').catch(function () { }),
      tep('assets/js/vn-shape.js', 'VN_SHAPE').catch(function () { }),
      fetch(GOC + 'assets/data/dia-cau-dat-lien.json').then(function (r) { return r.json(); }).catch(function () { })
    ]).then(function (k) {
      if (S !== toi) return;
      S.dat = k[2];
      if (k[0]) S.hinh.push(['huong', function () { return hinhAnh(k[0], 0.68, 0.42); }]);
      if (window.VN_SHAPE) S.hinh.push(['vn', hinhVN]);
      if (S.dat) S.hinh.push(['nuoc', hinhNuoc]);
      if (CO_2027) S.hinh.push(['tet', hinhSo]);
      S.san = true;
    });
    S.raf = requestAnimationFrame(khungHinh);
  }
  function phim(e) {
    if (!S) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); dong(); }
    else if (e.key === 'Tab') { e.preventDefault(); S.x.focus(); }
    else if ((e.key === 'ArrowRight' || e.key === ' ') && !(e.key === ' ' && document.activeElement === S.x)) { e.preventDefault(); ke(); }
  }
  function an() { if (document.hidden) dong(true); }
  // xoay máy thì về trang; thanh địa chỉ của điện thoại ẩn hiện (chỉ cao thấp chút ít) thì kệ
  function doi() { if (S && (innerWidth !== S.W || Math.abs(innerHeight - S.H) > S.H * 0.25)) dong(); }
  function ke() { if (S && S.san && !S.ve) { S.i++; S.tH = 0; loi(null); if (S.i >= S.hinh.length) { S.den = tron(hinhTen()); S.ve = true; } else { S.den = tron(S.hinh[S.i][1]()); S.moi = true; } datAnh(); S.den.tu = S.t; } }
  // Hạt kết xong thì ảnh thật hiện dần đúng chỗ ấy, để khuôn mặt rõ nét; đưa tay khuấy thì ảnh tan, chỉ còn hương.
  function datAnh() {
    var a = S.den.anh; S.anhMo = 0;
    if (a) { S.anh.src = a[0]; S.anh.style.cssText = 'left:' + a[1] + 'px;top:' + a[2] + 'px;width:' + a[3] + 'px;height:' + a[4] + 'px;opacity:0'; }
    // độ trễ của từng hạt tính một lần cho mỗi hình
    var u = Math.min(S.W, S.H), d = S.den.d; S.tre = S.tre || new Float32Array(S.n0);
    for (var i = 0; i < S.n0; i++) S.tre[i] = DAN * (0.75 * (0.5 + 0.5 * Math.sin(d[i * 5] * 0.9 / u * 6.283 + d[i * 5 + 1] / u * 4)) + 0.25 * S.r[i * 2]);
  }
  function loi(k) {
    S.loi.classList.toggle('hien', !!k); if (k) S.loi.textContent = CHU[k][ng()];
    for (var i = 0; i < 2; i++) { var q = k && S.den.nhan && S.den.nhan[i]; S.dao[i].classList.toggle('hien', !!q); if (q) { S.dao[i].textContent = q[0]; S.dao[i].style.left = q[1] + 'px'; S.dao[i].style.top = q[2] + 'px'; } }
  }
  function dong(gap) {
    if (!S || S.dong) return; var s = S; s.dong = true;
    removeEventListener('keydown', phim, true); removeEventListener('resize', doi); removeEventListener('pointerup', s.tha); document.removeEventListener('visibilitychange', an);
    h1.style.opacity = s.anTen; document.documentElement.style.overflow = s.cuon; s.man.classList.remove('hien');
    setTimeout(function () { cancelAnimationFrame(s.raf); var e = s.G.g.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); s.man.remove(); if (S === s) S = null; nut.focus({ preventScroll: true }); }, gap === true ? 0 : 560);
  }

  /* ---------- mỗi khung hình ---------- */
  var DAN = 1.5;   // giây: từ hạt đầu tới hạt cuối rời hình cũ
  function khungHinh(now) {
    if (!S) return;
    S.raf = requestAnimationFrame(khungHinh);
    var that = S.truoc ? now - S.truoc : 16; S.truoc = now;
    // máy yếu: khung hình trung bình chậm hơn 30 ms thì bớt hạt dần (hình vẫn đủ nét nhờ hạt to lên), không để giật
    S.tb = (S.tb || 16) * 0.92 + that * 0.08;
    if (S.tb > 30 && S.n > S.n0 * 0.36 && (S.dem = (S.dem || 0) + 1) > 24) { S.n = Math.floor(S.n * 0.8); S.dem = 0; S.to = Math.sqrt(S.n0 / S.n); }
    buoc(Math.min(0.05, that / 1000)); if (S) ve(S.vet);
  }
  function buoc(dt) {
    S.t += dt; S.tH += dt;
    if (S.i < 0 && S.san && S.t > 0.75) ke();
    var D = S.den, tH = S.tH, n = S.n, p = S.p, c = S.c, v = S.v, r = S.r, W = S.W, H = S.H, t = S.t, i, q = S.tay, tan = S.i >= 0;
    var T_KET = DAN + 1.6, ban = S.nho ? 78 : 120, u = Math.min(W, H);
    var sang = S.i === 0 ? (S.nho ? 0.05 : 0.09) + 0.9 * Math.pow(Math.min(1, Math.max(0, tH - 0.3) / 1.9), 2) : 1;   // lúc mới rời tên, hạt còn chen nhau: sáng ít thôi kẻo cháy trắng
    var luc = u * 1.05, O = u / 26, GX = Math.ceil(W / O) + 3, GY = Math.ceil(H / O) + 3, T = S.truong && S.truong.length === GX * GY * 2 ? S.truong : (S.truong = new Float32Array(GX * GY * 2));
    if (tan && tH < DAN + 1.7) {   // trường xoáy không phân kỳ (đạo hàm của hàm dòng, ba tầng), tính trên lưới thưa rồi nội suy cho nhẹ
      var a1 = 5.2 / u, a2 = 11 / u, a3 = 23 / u, gx, gy;
      for (gy = 0; gy < GY; gy++) for (gx = 0; gx < GX; gx++) {
        var X = (gx - 1) * O, Y = (gy - 1) * O, p1 = a1 * X + t * 0.7, q1 = a1 * Y - t * 0.5, p2 = a2 * X - t * 0.9 + 1.7, q2 = a2 * Y + t * 0.6 + 0.6, p3 = a3 * X + t * 1.3, q3 = a3 * Y - t + 2.1, z = (gy * GX + gx) * 2;
        T[z] = -(Math.sin(p1) * Math.sin(q1) + 0.7 * Math.sin(p2) * Math.sin(q2) + 0.3 * Math.sin(p3) * Math.sin(q3));
        T[z + 1] = -(Math.cos(p1) * Math.cos(q1) + 0.7 * Math.cos(p2) * Math.cos(q2) + 0.3 * Math.cos(p3) * Math.cos(q3));
      }
    }
    for (i = 0; i < n; i++) {
      var o = i * 4, x = p[o], y = p[o + 1], tx = D.d[i * 5], ty = D.d[i * 5 + 1], r1 = r[i * 2], r2 = r[i * 2 + 1];
      // hạt rời đi theo làn: chỗ nào trên hình trước thì đi trước, nên thấy dải lụa chứ không phải một đám nổ
      var tre = tan ? S.tre[i] : 0;
      var g = tan ? (tH - tre) : 9, ket = g <= 0.15 ? 0 : Math.min(1, (g - 0.15) / 1.35); ket = ket * ket * (3 - 2 * ket);
      if (S.ve && tan) ket = Math.min(1, ket * 1.1);
      var khoi = 1 - ket, ax = 0, ay = 0;
      if (khoi > 0.01 && tan) {
        var lx = Math.max(0, Math.min(GX - 1.01, x / O + 1)), ly = Math.max(0, Math.min(GY - 1.01, y / O + 1)), ix = lx | 0, iy = ly | 0, hx = lx - ix, hy = ly - iy, z0 = (iy * GX + ix) * 2, z1 = z0 + GX * 2;
        var fx = (T[z0] * (1 - hx) + T[z0 + 2] * hx) * (1 - hy) + (T[z1] * (1 - hx) + T[z1 + 2] * hx) * hy;
        var fy = (T[z0 + 1] * (1 - hx) + T[z0 + 3] * hx) * (1 - hy) + (T[z1 + 1] * (1 - hx) + T[z1 + 3] * hx) * hy;
        var L = luc * khoi * (0.7 + 0.6 * r2);
        ax += (fx * 0.9) * L; ay += (fy * 0.75 - 0.34) * L;   // hương bay lên
        ax += (W / 2 - x) * 0.5 * khoi; ay += (H * 0.42 - y) * 0.5 * khoi;   // không trôi khỏi màn
      }
      var K = 6 + 120 * ket * ket; if (!tan) K = 60;
      ax += (tx - x) * K * (ket || (tan ? 0 : 1)); ay += (ty - y) * K * (ket || (tan ? 0 : 1));
      if (q && q.m) {
        var qx = x - q.x, qy = y - q.y, d2 = qx * qx + qy * qy, R2 = ban * ban;
        if (d2 < R2) { var m = 1 - d2 / R2, d = Math.sqrt(d2) + 1; ax += (qx / d * 900 + q.vx * 210 - qy / d * 620) * m; ay += (qy / d * 900 + q.vy * 210 + qx / d * 620) * m; }
      }
      var can = Math.exp(-(2.1 + 15 * ket) * dt);
      v[i * 2] = (v[i * 2] + ax * dt) * can; v[i * 2 + 1] = (v[i * 2 + 1] + ay * dt) * can;
      p[o] = x + v[i * 2] * dt; p[o + 1] = y + v[i * 2 + 1] * dt;
      var toc = Math.min(1, Math.sqrt(v[i * 2] * v[i * 2] + v[i * 2 + 1] * v[i * 2 + 1]) / (u * 0.5)), hoi = Math.max(tan ? khoi : 0, toc * 0.85);
      p[o + 2] += ((D.co * S.to * (0.85 + 0.3 * r2)) * (1 + hoi * 1.6) - p[o + 2]) * Math.min(1, dt * (tan && tH < 0.9 ? 2.2 : 7)); p[o + 3] = hoi;
      var mk = Math.min(1, dt * (0.6 + 5 * ket)), hr = 1, hg = 0.78 - 0.22 * r1, hb = 0.5 + 0.28 * r1;   // giữa đường là màu khói hổ phách, hồng sen
      var kr = hr * khoi + D.d[i * 5 + 2] * ket, kg = hg * khoi + D.d[i * 5 + 3] * ket, kb = hb * khoi + D.d[i * 5 + 4] * ket;
      if (!tan) { kr = D.d[i * 5 + 2]; kg = D.d[i * 5 + 3]; kb = D.d[i * 5 + 4]; }
      c[o] += (kr - c[o]) * mk; c[o + 1] += (kg - c[o + 1]) * mk; c[o + 2] += (kb - c[o + 2]) * mk;
      c[o + 3] += ((hoi > 0.25 ? (0.04 + 0.05 * r2) * sang : 0.96) - c[o + 3]) * Math.min(1, dt * (hoi > 0.25 ? 11 : 5));
    }
    if (q) { q.vx *= 0.7; q.vy *= 0.7; }
    S.vet = tan && tH > 0.3 ? Math.min(1, (tH - 0.3) / 0.5) * Math.max(0, 1 - Math.max(0, tH - DAN) / 1.2) : 0;
    if (D.anh) { var hienA = tan && tH > T_KET - 0.35 && !(q && q.m && Math.abs(q.vx) + Math.abs(q.vy) > 2) ? 1 : 0; S.anhMo += (hienA - S.anhMo) * Math.min(1, dt * (hienA ? 3 : 14)); S.anh.style.opacity = (S.anhMo * 0.96).toFixed(3); }
    else if (S.anhMo !== -1) { S.anh.style.opacity = 0; S.anhMo = -1; }
    if (S.moi && tH > T_KET - 0.7) { S.moi = false; loi(S.hinh[S.i][0]); }
    window.__lanHuong = { hinh: S.i < 0 ? 'ten' : S.ve ? 've' : S.hinh[S.i][0], t: tH, ket: tH > T_KET };
    if (tan && !S.dong) { if (S.ve) { if (tH > T_KET - 0.1) dong(); } else if (tH > T_KET + D.giu && !(q && q.x0 != null)) ke(); }
  }
  function ve(vet) {
    var G = S.G, g = G.g; g.viewport(0, 0, S.cv.width, S.cv.height); g.enable(g.BLEND);
    if (vet > 0.02) {   // khi bay thì giữ lại vệt mờ của khung trước, thành dải lụa
      g.useProgram(G.mo); g.bindBuffer(g.ARRAY_BUFFER, G.bV); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 0, 1, 3, -1, 0, 1, -1, 3, 0, 1]), g.STATIC_DRAW);
      g.enableVertexAttribArray(0); g.disableVertexAttribArray(1); g.vertexAttribPointer(0, 4, g.FLOAT, false, 0, 0);
      g.blendFunc(g.ZERO, g.ONE_MINUS_SRC_ALPHA); g.uniform1f(G.uA, 1 - 0.84 * Math.min(1, vet)); g.drawArrays(g.TRIANGLES, 0, 3);
    } else { g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); }
    g.useProgram(G.hat); g.uniform2f(G.uK, 2 / S.W, 2 / S.H); g.uniform1f(G.uD, S.dpr); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    g.bindBuffer(g.ARRAY_BUFFER, G.bP); g.bufferData(g.ARRAY_BUFFER, S.p, g.DYNAMIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 4, g.FLOAT, false, 0, 0);
    g.bindBuffer(g.ARRAY_BUFFER, G.bC); g.bufferData(g.ARRAY_BUFFER, S.c, g.DYNAMIC_DRAW); g.enableVertexAttribArray(1); g.vertexAttribPointer(1, 4, g.FLOAT, false, 0, 0);
    g.drawArrays(g.POINTS, 0, S.n);
  }
  // tua: chạy trước n giây không vẽ (cho kiểm thử và ảnh chụp trên máy không có card đồ hoạ)
  window.LAN_HUONG = { mo: mo, dong: dong, ke: ke, tua: function (s, vet) { for (var i = 0; S && !S.dong && i < s * 60; i++) { buoc(1 / 60); if (vet) ve(S.vet); } if (S && !vet) ve(0); } };
  if (/[?&]lanhuong=1\b/.test(location.search)) { if (document.readyState === 'complete') setTimeout(mo, 900); else addEventListener('load', function () { setTimeout(mo, 900); }, { once: true }); }
})();
