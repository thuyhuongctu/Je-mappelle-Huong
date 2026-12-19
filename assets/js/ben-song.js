/* ============================================================
   BẾN SÔNG: lối vào ở đầu trang chủ, «Từ phù sa tới sông Ngân» (docs/vu-tru-3d/cau-chuyen-song-ngan.md).
   Đặt data-buoc (1–3) cho section.ben-song theo vị trí cuộn:
     1 · Phù sa: video Hương chèo xuồng trên dòng Mekong;
     2 · Sông Ngân: canvas đất sét, dòng Mekong ban đêm soi bóng Dải Ngân Hà;
     3 · máy quay ngửa lên, chân trời trôi xuống, bóng sao dưới sông nối liền với sông Ngân trên trời.
   17/12/2026 (chị: «Bỏ cảnh áo dài»): bỏ cảnh thay trang phục và cảnh cất cánh; hồi 2 vẽ bằng canvas, lấy từ bản thử
   design-demos/vutru-song-ngan.html. Vòng vẽ chỉ chạy khi canvas đang hiện; giảm chuyển động: không làm gì (CSS hiện
   cảnh đầu và đủ chữ). Không đổi bố cục khi chạy, nên không xô trang.
   ============================================================ */
(function () {
  'use strict';
  var s = document.getElementById('ben-song');
  if (!s) return;
  var vid = s.querySelector('video.bs-1');
  // 17/12/2026 (chị: «Màu clip hơi tái và mờ»): điện thoại cầm dọc dùng bản clip dọc nét hơn (thẻ <source media> trong index.html);
  // ảnh chờ cũng đổi sang bản dọc cho khớp, để lúc chưa tải xong hoặc khi chỉ hiện ảnh chờ không bị mờ.
  if (vid && window.matchMedia && matchMedia('(max-width:720px) and (orientation:portrait)').matches) vid.poster = 'assets/img/huong-cheo-xuong-doc-v4-poster.webp';
  var tietKiem = !!(navigator.connection && navigator.connection.saveData);
  if (vid && (tietKiem || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches))) {
    vid.removeAttribute('autoplay'); vid.preload = 'none'; try { vid.pause(); } catch (e) {}   // chỉ ảnh chờ, không tải video
  }
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var a1 = s.querySelector('.bs-1'), cv = s.querySelector('canvas.bs-2'), ghim = s.querySelector('.bs-ghim');
  if (!cv || !cv.getContext) return;
  var ct = cv.getContext('2d');
  s.classList.add('bs-chay');   // CSS chỉ ẩn dải trạm ở bước 1–2 khi tệp này đang chạy
  function ke(x, a, b) { return Math.max(0, Math.min(1, (x - a) / (b - a))); }

  /* ---------- Đất sét: hạt vẽ sẵn ra canvas phụ, mỗi màu một tờ, rồi drawImage ---------- */
  function toi(hex, k) {
    var n = parseInt(hex.slice(1), 16);
    function f(v) { var x = Math.round(v * k).toString(16); return x.length < 2 ? '0' + x : x; }
    return '#' + f(n >> 16 & 255) + f(n >> 8 & 255) + f(n & 255);
  }
  var HAT = {}, HR = 24, HL = 4;   // bán kính hạt gốc và lề quanh hạt trong tờ
  function toHat(mau) {
    if (HAT[mau]) return HAT[mau];
    var c = document.createElement('canvas'); c.width = c.height = (HR + HL) * 2;
    var g = c.getContext('2d'), o = HR + HL;
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(o + 2, o + HR * 0.5, HR * 0.9, HR * 0.42, 0, 0, 6.283); g.fill();
    var gr = g.createRadialGradient(o - HR * 0.35, o - HR * 0.4, HR * 0.08, o, o, HR);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.25, mau); gr.addColorStop(1, toi(mau, 0.55));
    g.fillStyle = gr; g.beginPath(); g.arc(o, o, HR, 0, 6.283); g.fill();
    return (HAT[mau] = c);
  }
  function veHat(x, y, r, mau) {
    var c = toHat(mau), k = r / HR, o = (HR + HL) * k;
    ct.drawImage(c, x - o, y - o, c.width * k, c.height * k);
  }

  /* ---------- Bầu trời: băng Ngân Hà chạy chéo, sao lệch theo chiều ngang nên dày ở lõi, thưa ở rìa ---------- */
  var MAU_SAO = ['#f6f1e7', '#e3b46b', '#cfe3ff', '#f3c9b8'], SAO = [];
  (function () {
    var h = 20261217;
    function r() { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; }
    var so = innerWidth < 720 ? 900 : 1500;   // điện thoại: ít hạt hơn cho nhẹ máy
    for (var i = 0; i < so; i++) {
      var bang = r() < 0.68, x = r(), y = r();
      if (bang) { var t = r(); x = 0.18 + t * 0.64 + (r() + r() + r() + r() - 2) * 0.12; y = t; }
      SAO.push({ x: x, y: y, r: bang ? 0.9 + r() * r() * 2.6 : 1 + r() * 2.2, a: bang ? 0.45 + r() * 0.5 : 0.55 + r() * 0.45,
        mau: MAU_SAO[(r() * MAU_SAO.length) | 0], nhap: r() * 6.283 });
    }
  })();

  var W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2), nga = 0;
  function coKhung() {
    var w = Math.round(cv.clientWidth), h = Math.round(cv.clientHeight);
    if (w === W && h === H) return;
    W = w; H = h; cv.width = Math.max(1, W * DPR); cv.height = Math.max(1, H * DPR);
  }
  function veBo(chan) {
    if (chan - 60 > H) return;
    // bờ cây phía xa: những khối đất sét tròn, sáng ở đỉnh
    var h = 7;
    function r() { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; }
    for (var x = -30; x <= W + 30; x += 26 + r() * 22) {
      var rk = 14 + r() * 20, y = chan - rk * 0.35, gr = ct.createRadialGradient(x - rk * 0.3, y - rk * 0.5, rk * 0.1, x, y, rk);
      gr.addColorStop(0, '#4d5b3c'); gr.addColorStop(1, '#1a2016');
      ct.fillStyle = gr; ct.beginPath(); ct.arc(x, y, rk, Math.PI, 0); ct.closePath(); ct.fill();
    }
    ct.fillStyle = '#1a2016'; ct.fillRect(0, chan - 4, W, 6);
  }
  /* ---------- 19/12/2026: nền sông Ngân là ảnh đất sét (docs/vu-tru-3d/prompt-minh-hoa-vu-tru.md, ảnh 1) ----------
     Ảnh phóng 1,22 lần so với vừa khung để có chỗ «ngửa máy»: nga = 0 thấy mặt sông và bến (đáy ảnh), nga = 1 thấy dải
     Ngân Hà (đỉnh ảnh). Ảnh chưa tải xong hoặc lỗi thì vẽ cảnh hạt như cũ. Chỉ vẽ lại khi nga hoặc cỡ khung đổi. Chỉ tải ảnh
     khi khối sắp cuộn tới (trang chủ cũng có #ben-song nhưng ẩn ở bố cục vũ trụ). */
  var anh = new Image(), anhSan = false, veCuoi = '';
  anh.decoding = 'async';
  anh.onload = function () { anhSan = true; veCuoi = ''; hen(); };
  function veAnh() {
    var khoa = W + 'x' + H + ':' + nga.toFixed(4);
    if (khoa === veCuoi) return;
    veCuoi = khoa;
    ct.setTransform(DPR, 0, 0, DPR, 0, 0);
    // màn dọc: ảnh ngang chỉ hiện một dải hẹp, nên phóng ít hơn và cho khung trượt theo nội dung: bến thuyền (78% bề
    // ngang ảnh) khi còn ở mặt sông, dải Ngân Hà (62%) khi đã ngửa lên
    var doc = H > W, k = Math.max(W / anh.naturalWidth, H / anh.naturalHeight) * (doc ? 1.1 : 1.22), w = anh.naturalWidth * k, h = anh.naturalHeight * k;
    var e = nga * nga * (3 - 2 * nga), fx = doc ? 0.78 - 0.16 * e : 0.5;
    var x = Math.max(W - w, Math.min(0, W / 2 - fx * w)), y = (H - h) * (1 - e);
    ct.drawImage(anh, x, y, w, h);
  }
  function veTroi(t) {
    if (anhSan) { veAnh(); return; }
    ct.setTransform(DPR, 0, 0, DPR, 0, 0);
    // máy quay ngửa: chân trời ở 58% khung, trôi xuống 135% (ra khỏi khung) khi cuộn hết hồi 2
    var e = nga * nga * (3 - 2 * nga), chan = H * (0.58 + e * 0.77), cao = H * 2, dinh = chan - cao;
    var g = ct.createLinearGradient(0, Math.max(0, dinh), 0, chan);
    g.addColorStop(0, '#120e1a'); g.addColorStop(0.7, '#241a2c'); g.addColorStop(1, '#4a3038');
    ct.fillStyle = g; ct.fillRect(0, 0, W, H);
    // quầng Ngân Hà: ấm, mờ như bụi phấn
    for (var k = 0; k < 22; k++) {
      var u = k / 21, qx = (0.18 + u * 0.64) * W, qy = dinh + u * cao;
      if (qy < -300 || qy > chan + 300) continue;
      var rr = Math.max(W * 0.2, H * 0.16), gr = ct.createRadialGradient(qx, qy, 0, qx, qy, rr);
      gr.addColorStop(0, 'rgba(240,200,170,.07)'); gr.addColorStop(1, 'rgba(240,200,170,0)');
      ct.fillStyle = gr; ct.fillRect(qx - rr, qy - rr, rr * 2, rr * 2);
    }
    var i, sa;
    for (i = 0; i < SAO.length; i++) {
      sa = SAO[i]; var y = dinh + sa.y * cao;
      if (y < -4 || y > chan) continue;
      ct.globalAlpha = sa.a * (0.8 + 0.2 * Math.sin(t * 0.0012 + sa.nhap));
      veHat(sa.x * W, y, sa.r, sa.mau);
    }
    ct.globalAlpha = 1;
    if (chan >= H) { veBo(chan); return; }
    // mặt sông: những dải đất sét xanh --river gợn sóng, mỗi dải có mép sáng
    var day = 14, sau = H - chan;
    for (i = 0; i < day; i++) {
      var y0 = chan + sau * i / day, y1 = chan + sau * (i + 1) / day + 2, f = 1 - i / day;
      ct.fillStyle = toi('#3f6f68', 0.35 + 0.45 * f);
      ct.beginPath(); ct.moveTo(0, y1);
      for (var x = 0; x <= W + 20; x += 20) ct.lineTo(x, y0 + Math.sin(x * 0.018 + i * 2.1) * 3 + Math.sin(t * 0.0015 + x * 0.012 + i * 1.7) * 2.2);
      ct.lineTo(W + 20, y1); ct.closePath(); ct.fill();
      ct.strokeStyle = 'rgba(190,230,220,' + (0.10 + 0.12 * f) + ')'; ct.lineWidth = 1.4; ct.stroke();
    }
    veBo(chan);
    // bóng sao dưới nước: hạt dẹt, lay theo sóng, nhạt dần về phía người xem
    for (i = 0; i < SAO.length; i++) {
      sa = SAO[i]; var d = chan - (dinh + sa.y * cao);
      if (d < 0 || d > sau) continue;
      var by = chan + d * 0.92, lay = Math.sin(t * 0.002 + by * 0.09) * (2 + d * 0.02);
      ct.save(); ct.globalAlpha = sa.a * 0.5 * (1 - d / sau);
      ct.translate(sa.x * W + lay, by); ct.scale(2.2, 0.45); veHat(0, 0, sa.r, sa.mau); ct.restore();
    }
  }

  /* ---------- Cuộn: chọn cảnh, bật tắt vòng vẽ ---------- */
  var cho = false, buocTruoc = '', raf = 0, hienCanvas = false;
  function vong(t) { raf = 0; if (!hienCanvas || document.hidden) return; coKhung(); veTroi(t); raf = requestAnimationFrame(vong); }
  function ve() {
    cho = false;
    if (!s.offsetHeight) { hienCanvas = false; return; }   // bị ẩn (giao diện sáng, bố cục Cổ điển)
    var r = s.getBoundingClientRect(), dai = s.offsetHeight - (ghim.offsetHeight || innerHeight);
    if (!anh.getAttribute('src') && r.top < innerHeight * 2 && r.bottom > 0)
      anh.src = 'assets/img/minh-hoa/song-ngan-v1-1376.webp';   // luôn bản lớn: vừa khung theo chiều cao nên bản 800 phóng quá 4 lần trên điện thoại
    var p = ke(-r.top, 0, Math.max(1, dai));
    var v2 = ke(p, 0.22, 0.38);
    nga = ke(p, 0.4, 1);
    a1.style.opacity = String(1 - v2);
    cv.style.opacity = String(v2);
    if (vid && !tietKiem) { var thay = v2 < 1 && r.bottom > 0; if (thay && vid.paused) { var h = vid.play(); if (h && h.catch) h.catch(function () {}); } else if (!thay && !vid.paused) vid.pause(); }
    hienCanvas = v2 > 0 && r.bottom > 0 && r.top < innerHeight;
    if (hienCanvas && !raf) raf = requestAnimationFrame(vong);
    var b = p > 0.62 ? '3' : v2 > 0.5 ? '2' : '1';
    if (b !== buocTruoc) { s.setAttribute('data-buoc', b); buocTruoc = b; }
  }
  function hen() { if (!cho) { cho = true; requestAnimationFrame(ve); } }
  addEventListener('scroll', hen, { passive: true });
  addEventListener('resize', hen);
  document.addEventListener('visibilitychange', hen);
  new MutationObserver(hen).observe(document.documentElement, { attributes: true, attributeFilter: ['data-bang-mau', 'data-theme', 'data-bo-cuc'] });
  ve();
})();
