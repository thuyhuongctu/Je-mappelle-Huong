/* Sơ đồ Trạm Hương (tram.html) – 16/12/2026.
 * Sáu thẻ tầng (li.sd-mat) có sẵn trong HTML, xếp lưới khi không có JS hoặc khi khách chọn giảm chuyển động.
 * Có JS: thêm .sd-3d để dựng khối lập phương bằng CSS 3D (chạy mọi trình duyệt), kéo / vuốt / phím mũi tên để xoay,
 * nhả tay thì khối tự về mặt gần nhất; nút tầng bên dưới đưa thẳng tới mặt ấy; Tab vào một phòng ở mặt khuất thì khối
 * tự quay mặt ấy ra. Bảng dưới khối kể tầng đang xem; trình duyệt có HTML-in-Canvas (Chrome 157+) thì bảng ấy nằm
 * trong <canvas content="drawable"> và được vẽ lại qua canvas, thêm lớp kính buồng lái (vệt sáng quét, viền phát sáng)
 * – chữ vẫn là HTML thật nên chọn chữ, đọc màn hình, bấm liên kết như thường. */
(function () {
  'use strict';
  var root = document.documentElement;
  var sd = document.getElementById('sd');
  if (!sd) return;
  var giam = false;
  try { giam = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var mat = [].slice.call(sd.querySelectorAll('.sd-mat'));
  var luoi = sd.querySelector('.sd-luoi'), san = sd.querySelector('.sd-san');
  var dk = sd.querySelector('.sd-dk'), bang = sd.querySelector('.sd-bang'), goi = sd.querySelector('.sd-goi');
  var lang = function () { var l = root.getAttribute('lang'); return l === 'vi' || l === 'fr' ? l : 'en'; };
  function chu(el, sel) { var n = el.querySelector(sel + ' .lang-' + lang()); return n ? n.textContent : ''; }
  function soTang(m) { return chu(m, '.sd-so') + ' 0' + (+m.getAttribute('data-i') + 1); }

  var hien = 0, rx = 0, ry = 0, dangYen = false;
  /* góc của khối để mặt i quay ra trước (xem thứ tự mặt trong CSS) */
  function gocMat(i) {
    if (i === 4 || i === 5) return { x: i === 4 ? -90 : 90, y: Math.round(ry / 360) * 360 };   // mặt trên / dưới: giữ chữ đứng thẳng
    var dich = [0, -90, -180, -270][i];
    var k = Math.round((ry - dich) / 360);   // chọn vòng gần góc hiện tại, khỏi quay dài
    return { x: 0, y: dich + k * 360 };
  }
  /* Lúc khối đứng yên, Chromium không bấm trúng liên kết trên mặt đã xoay qua lại trong không gian 3D. Nên khi khối
     dừng hẳn, mặt đang xem được đặt lại như mặt trước (chỉ translateZ), các mặt khác ẩn: hình y hệt, bấm được. Lúc bắt
     đầu xoay thì trả lại khối đúng tư thế cũ ngay (không hiệu ứng), rồi mới xoay. */
  function boYen() {
    if (!dangYen) return;
    dangYen = false;
    luoi.classList.add('sd-tuc'); luoi.classList.remove('sd-yen');
    void luoi.offsetWidth; luoi.classList.remove('sd-tuc');
  }
  function datKhoi() {
    var tf = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
    if (dangYen && luoi.style.transform === tf) return;   // đã đứng yên đúng chỗ: giữ nguyên
    boYen(); luoi.style.transform = tf;
  }
  luoi.addEventListener('transitionend', function (e) {
    if (e.target !== luoi || e.propertyName !== 'transform' || san.classList.contains('dang-keo')) return;
    if (rx % 90 === 0 && ry % 90 === 0) { dangYen = true; luoi.classList.add('sd-yen'); }
  });
  function matGan() {
    var x = Math.max(-90, Math.min(90, Math.round(rx / 90) * 90));
    if (x === -90) return 4;
    if (x === 90) return 5;
    return ((-Math.round(ry / 90)) % 4 + 4) % 4;
  }

  function veNut() {
    dk.innerHTML = mat.map(function (m, i) {
      return '<button type="button" data-i="' + i + '" style="--m:' + m.style.getPropertyValue('--m') + '" aria-pressed="' + (i === hien) + '">' +
        soTang(m) + '</button>';
    }).join('');
  }
  function veBang() {
    var m = mat[hien];
    var html = '<div class="sd-the" style="--m:' + m.style.getPropertyValue('--m') + '"><b>' + soTang(m) + ' · ' + chu(m, 'h2') + '</b>' +
      '<p>' + chu(m, 'p.mo') + '</p></div>';
    if (kinh) kinh.dat(html); else bang.innerHTML = html;
  }
  function toi(i, giuGoc) {
    hien = i;
    if (!giuGoc) { var g = gocMat(i); rx = g.x; ry = g.y; datKhoi(); }
    mat.forEach(function (m, k) { m.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    [].forEach.call(dk.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-i') === i)); });
    veBang();
  }

  /* ---------- lớp kính HTML-in-Canvas (chỉ khi trình duyệt có) ---------- */
  var kinh = null;
  (function () {
    var thu = document.createElement('canvas');
    thu.setAttribute('content', 'drawable');
    var co = thu.content === 'drawable' && 'requestPaint' in HTMLCanvasElement.prototype &&
      typeof CanvasRenderingContext2D !== 'undefined' && 'drawElementImage' in CanvasRenderingContext2D.prototype;
    if (!co) return;
    var cv = document.createElement('canvas');
    cv.setAttribute('content', 'drawable');
    var con = document.createElement('div');   // phần tử HTML thật, con của canvas, được canvas vẽ lại
    cv.appendChild(con);
    var x = cv.getContext('2d');
    if (!x) return;
    bang.appendChild(cv);
    var t0 = performance.now(), raf = 0;
    function coGiay() {
      var w = bang.clientWidth || 600, dpr = Math.min(devicePixelRatio || 1, 2);
      con.style.width = w + 'px';
      var h = Math.max(60, con.scrollHeight || con.offsetHeight || 90) + 8;
      cv.style.height = h + 'px';
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      cv.requestPaint();
    }
    cv.addEventListener('paint', function () {
      var dpr = cv.width / (bang.clientWidth || 1);
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.clearRect(0, 0, cv.width, cv.height);
      x.save(); x.scale(dpr, dpr);
      try { x.drawElementImage(con, 0, 0); } catch (e) {}
      x.restore();
      // lớp kính: vệt sáng quét chéo và viền phát sáng, vẽ đè lên ảnh của chữ (không đọc lại điểm ảnh)
      var w = cv.width, h = cv.height, p = ((performance.now() - t0) / 4200) % 1;
      var g = x.createLinearGradient(w * (p * 1.6 - 0.4), 0, w * (p * 1.6 - 0.1), h);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (var y = 0; y < h; y += 4 * dpr) { x.fillStyle = 'rgba(127,209,219,.035)'; x.fillRect(0, y, w, dpr); }
    });
    function chay() { cv.requestPaint(); raf = requestAnimationFrame(chay); }
    kinh = {
      dat: function (html) { con.innerHTML = html; coGiay(); },
      bat: function () { if (!raf && !giam) raf = requestAnimationFrame(chay); },
      tat: function () { if (raf) cancelAnimationFrame(raf); raf = 0; }
    };
    root.classList.add('sd-co-kinh');
    addEventListener('resize', coGiay);
    document.addEventListener('visibilitychange', function () { if (document.hidden) kinh.tat(); else kinh.bat(); });
    kinh.bat();
  })();

  veNut();
  dk.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[data-i]');
    if (b) toi(+b.getAttribute('data-i'));
  });
  new MutationObserver(function () { veNut(); veBang(); }).observe(root, { attributes: true, attributeFilter: ['lang'] });

  if (giam) { dk.hidden = true; bang.hidden = true; return; }   // giảm chuyển động: giữ lưới phẳng sáu thẻ, không cần bảng

  sd.classList.add('sd-3d');
  goi.hidden = false;
  san.setAttribute('tabindex', '0');
  san.setAttribute('aria-label', 'Khối lập phương sáu tầng / Six-deck cube');
  toi(0);
  rx = -16; ry = 28; datKhoi();   // lúc mở trang nghiêng nhẹ cho thấy là khối, rồi quay thẳng mặt đầu
  setTimeout(function () { toi(0); }, 650);

  // kéo / vuốt để xoay; nhả tay về mặt gần nhất. Chỉ coi là kéo khi đi quá 6 px, để bấm liên kết trên mặt vẫn được.
  var keo = null;
  san.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    keo = { x: e.clientX, y: e.clientY, rx: rx, ry: ry, dang: false, id: e.pointerId };
  });
  san.addEventListener('pointermove', function (e) {
    if (!keo || e.pointerId !== keo.id) return;
    var dx = e.clientX - keo.x, dy = e.clientY - keo.y;
    if (!keo.dang && Math.abs(dx) + Math.abs(dy) < 6) return;
    if (!keo.dang) { boYen(); keo.dang = true; san.classList.add('dang-keo'); try { san.setPointerCapture(e.pointerId); } catch (er) {} }
    ry = keo.ry + dx * 0.45; rx = Math.max(-95, Math.min(95, keo.rx - dy * 0.45));
    datKhoi();
  });
  function tha() {
    if (!keo) return;
    var dang = keo.dang; keo = null;
    if (!dang) return;
    san.classList.remove('dang-keo');
    var i = matGan();
    if (i < 4) { ry = Math.round(ry / 90) * 90; rx = 0; } else { rx = i === 4 ? -90 : 90; ry = Math.round(ry / 360) * 360; }
    datKhoi(); toi(i, true);
  }
  san.addEventListener('pointerup', tha);
  san.addEventListener('pointercancel', tha);
  // vừa kéo xong thì không coi là bấm vào phòng
  san.addEventListener('click', function (e) { if (san.classList.contains('dang-keo')) e.preventDefault(); }, true);
  san.addEventListener('keydown', function (e) {
    var map = { ArrowRight: [1, 2, 3, 0, 1, 1], ArrowLeft: [3, 0, 1, 2, 3, 3], ArrowUp: [5, 5, 5, 5, 0, 4], ArrowDown: [4, 4, 4, 4, 5, 0] };
    if (e.target !== san || !map[e.key]) return;
    e.preventDefault(); toi(map[e.key][hien]);
  });
  // Tab vào một phòng ở mặt đang khuất: quay mặt ấy ra
  sd.addEventListener('focusin', function (e) {
    var m = e.target.closest && e.target.closest('.sd-mat');
    if (m) { var i = +m.getAttribute('data-i'); if (i !== hien) toi(i); }
  });
})();
