/* ============================================================================
   vong-do-atlas.js — vòng đo kiểu Atlas of Global Development (World Bank, 2026) cho các trang con
   (19/12/2026), đi cùng assets/css/vong-do-atlas.css. Cùng ngôn ngữ hình với «Dòng sông Ngân của dữ liệu»
   ở trang chủ (song-ngan-so.js): con số lớn ở giữa, vòng hạt đất sét, cung tô dần khi cuộn tới, hạt bắn ra
   như bụi ở đầu cung, phần chưa tô là bụi xám.

   Dùng:  <figure class="vd" data-hat="113" data-sang="113" data-mau="clay">
            <canvas aria-hidden="true"></canvas>
            <figcaption><b>113</b><span>…</span></figcaption>
          </figure>
   data-hat: số hạt trên vòng (mỗi hạt một đơn vị); data-sang: số hạt được tô; data-mau: clay | river | amber.
   Con số và chú thích là chữ HTML thật nên trình đọc màn hình đọc được; canvas chỉ để trang trí.
   Chỉ dùng số ĐÃ CÔNG BỐ. Giảm chuyển động: vẽ đủ ngay. Không có canvas: chỉ còn chữ.
   ========================================================================== */
(function () {
  'use strict';
  var ds = [].slice.call(document.querySelectorAll('figure.vd'));
  if (!ds.length) return;
  var giam = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var TAM = {};
  function tamHat(mau) {
    if (TAM[mau]) return TAM[mau];
    var c = document.createElement('canvas'); c.width = c.height = 40;
    var x = c.getContext('2d'), r = 13.6, o = 20;
    x.fillStyle = 'rgba(20,12,6,.28)'; x.beginPath(); x.ellipse(o + r * 0.2, o + r * 0.38, r * 0.95, r * 0.7, 0, 0, 6.2832); x.fill();
    var gr = x.createRadialGradient(o - r * 0.4, o - r * 0.45, r * 0.1, o, o, r);
    gr.addColorStop(0, 'rgba(255,255,255,.65)'); gr.addColorStop(0.3, mau); gr.addColorStop(1, mau);
    x.fillStyle = gr; x.beginPath(); x.arc(o, o, r, 0, 6.2832); x.fill();
    TAM[mau] = c; return c;
  }
  function rnd(a) { var x = Math.sin(a * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function mauCss(ten, d) { return (getComputedStyle(document.documentElement).getPropertyValue(ten) || '').trim() || d; }

  ds.forEach(function (fg, so) {
    var cv = fg.querySelector('canvas'), g = cv && cv.getContext && cv.getContext('2d');
    if (!g) { fg.classList.add('vd-tinh'); return; }
    var n = Math.max(1, +fg.getAttribute('data-hat') || 100), sang = Math.min(n, +fg.getAttribute('data-sang') || n);
    var bien = { river: '--river', amber: '--amber' }[fg.getAttribute('data-mau')] || '--clay';
    var p = giam ? 1 : 0, dich = giam ? 1 : 0, raf = 0, W = 0, dpr = 1, t0 = 0;
    function doCo() {
      dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(1, cv.clientWidth);
      cv.width = Math.round(W * dpr); cv.height = Math.round(W * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function ve(t) {
      var c = W / 2, R = W * 0.36, mau = mauCss(bien, '#c45c3a'), xam = mauCss('--muted', '#6f6459');
      var den = p * sang / n, sz = Math.max(1.4, Math.min(R * 3.1416 / n * 0.62, W * 0.018));
      g.clearRect(0, 0, W, W);
      // vành khuyên nhạt và cung đậm, như Atlas
      g.globalAlpha = 0.25; g.lineWidth = 1; g.strokeStyle = xam; g.beginPath(); g.arc(c, c, R * 1.1, 0, 6.2832); g.stroke();
      if (den > 0) {
        var a0 = -Math.PI / 2, a1 = a0 + 6.2832 * den;
        g.globalAlpha = 0.16; g.fillStyle = mau; g.beginPath(); g.arc(c, c, R * 1.08, a0, a1); g.arc(c, c, R * 0.86, a1, a0, true); g.closePath(); g.fill();
        g.globalAlpha = 1; g.strokeStyle = mau; g.lineWidth = Math.max(3, W * 0.022); g.beginPath(); g.arc(c, c, R * 1.1, a0, a1); g.stroke();
      }
      // mỗi hạt một đơn vị
      for (var i = 0; i < n; i++) {
        var a = -Math.PI / 2 + 6.2832 * i / n, bat = i < sang && i / n <= den;
        g.globalAlpha = bat ? 1 : 0.4;
        var s = bat ? sz : sz * 0.8;
        g.drawImage(tamHat(bat ? mau : xam), c + Math.cos(a) * R - s * 1.47, c + Math.sin(a) * R - s * 1.47, s * 2.94, s * 2.94);
      }
      // bụi bắn ra ở đầu cung khi đang tô
      if (p > 0 && p < 1) {
        for (var k = 0; k < 26; k++) {
          var lui = rnd(k + so * 31) * 0.05, ab = -Math.PI / 2 + 6.2832 * Math.max(0, den - lui), rr = R * (1.12 + rnd(k * 3.3) * 0.28 * (1 - lui / 0.05));
          g.globalAlpha = 0.85 * (1 - lui / 0.05);
          g.drawImage(tamHat(mau), c + Math.cos(ab) * rr - 3, c + Math.sin(ab) * rr - 3, 6, 6);
        }
      }
      g.globalAlpha = 1;
    }
    function vong(ts) {
      raf = 0; if (!t0) t0 = ts;
      p = Math.min(dich, p + (ts - t0) / 1400); t0 = ts;
      ve(ts / 1000);
      if (p < dich) raf = requestAnimationFrame(vong);
    }
    doCo(); ve(0);
    if (giam || !('IntersectionObserver' in window)) { p = dich = 1; ve(0); }
    else new IntersectionObserver(function (es, io) {
      if (es[es.length - 1].isIntersecting) { dich = 1; t0 = 0; if (!raf) raf = requestAnimationFrame(vong); io.disconnect(); }
    }, { threshold: 0.45 }).observe(fg);
    var hen = 0;
    addEventListener('resize', function () { clearTimeout(hen); hen = setTimeout(function () { doCo(); ve(0); }, 150); });
    // đổi bảng màu hay sáng/tối: vẽ lại bằng màu mới
    if (window.MutationObserver) new MutationObserver(function () { ve(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-bang-mau'] });
  });
})();
