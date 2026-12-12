/* Trang con sinh động (12/12/2026), đi cùng assets/css/song-dong.css:
   1. chèn con thuyền Hương chèo (ảnh có sẵn huong-ai-thuyen-v2.webp) lên dải sóng ở mép dưới đầu trang;
   2. các mục, tin, ứng dụng hiện dần khi cuộn tới.
   Chỉ trang trí: thuyền aria-hidden. Người xem chọn giảm chuyển động thì thuyền đứng yên, không có hiện dần. */
(function () {
  'use strict';
  var dau = document.querySelector('.tap-chi header.page.co-anh');
  if (dau && !dau.querySelector('.thuyen-chay')) {
    var t = document.createElement('img');
    t.className = 'thuyen-chay';
    t.src = 'assets/img/huong-ai-thuyen-v2.webp';
    t.alt = '';
    t.width = 851; t.height = 820;
    t.decoding = 'async'; t.loading = 'lazy';
    t.setAttribute('aria-hidden', 'true');
    dau.appendChild(t);
  }

  var giam = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (giam || !('IntersectionObserver' in window)) return;
  var ds = document.querySelectorAll('.tap-chi main > .khoi, .tap-chi main > .nhom, .tap-chi .app, .tap-chi .tin li, .tap-chi .dv-the');
  if (!ds.length) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('sd-hien'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  /* In trang: hiện hết. */
  window.addEventListener('beforeprint', function () {
    Array.prototype.forEach.call(ds, function (el) { el.classList.add('sd-hien'); });
  });
  var cao = window.innerHeight;
  Array.prototype.forEach.call(ds, function (el) {
    /* Phần đã nằm trong màn hình lúc mở trang thì để yên, tránh nháy. */
    if (el.getBoundingClientRect().top < cao * 0.92) return;
    el.classList.add('sd-cho');
    io.observe(el);
  });
})();
