/* ============================================================
   BẾN SÔNG (16/12/2026, Trạm du hành): lối vào ở đầu trang chủ. Đặt --bs (0–1) và data-buoc (1–3) cho
   section.ben-song theo vị trí cuộn; CSS mờ dần ba cảnh: áo dài ở Bến phù sa → thay trang phục → cất cánh.
   Giảm chuyển động: không làm gì (CSS hiện cảnh đầu và đủ chữ). Không đổi bố cục khi chạy, nên không xô trang.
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
  var a1 = s.querySelector('.bs-1'), a2 = s.querySelector('.bs-2'), a3 = s.querySelector('.bs-3');
  function ke(x, a, b) { return Math.max(0, Math.min(1, (x - a) / (b - a))); }
  var cho = false, buocTruoc = '';
  function ve() {
    cho = false;
    if (!s.offsetHeight) return;                       // bị ẩn (giao diện sáng, bố cục Cổ điển)
    var r = s.getBoundingClientRect(), dai = s.offsetHeight - (s.querySelector('.bs-ghim').offsetHeight || innerHeight);
    var p = ke(-r.top, 0, Math.max(1, dai));
    var v2 = ke(p, 0.26, 0.42), v3 = ke(p, 0.6, 0.76);
    a2.style.opacity = String(v2 * (1 - v3));
    a1.style.opacity = String(1 - v2);
    if (vid && !tietKiem) { var thay = v2 < 1 && r.bottom > 0; if (thay && vid.paused) { var h = vid.play(); if (h && h.catch) h.catch(function () {}); } else if (!thay && !vid.paused) vid.pause(); }
    a3.style.opacity = String(v3);
    s.style.setProperty('--bs3', String(ke(p, 0.6, 1)));
    var b = v3 > 0.5 ? '3' : v2 > 0.5 ? '2' : '1';
    if (b !== buocTruoc) { s.setAttribute('data-buoc', b); buocTruoc = b; }
  }
  function hen() { if (!cho) { cho = true; requestAnimationFrame(ve); } }
  addEventListener('scroll', hen, { passive: true });
  addEventListener('resize', hen);
  new MutationObserver(hen).observe(document.documentElement, { attributes: true, attributeFilter: ['data-bang-mau', 'data-theme', 'data-bo-cuc'] });
  ve();
})();
