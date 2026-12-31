/* Xưởng phần mềm (trang Ứng dụng, 31/12/2026): bấm một hành tinh trên quỹ đạo thì bảng bên dưới hiện ứng dụng ấy (bảng viết sẵn M-AIDA để trang không xô khi mã chạy); nút «Xem phim»
   phát phim ngắn sẵn có ngay trong ô ảnh; bộ lọc theo nơi cài. Mọi chữ lấy từ chính thẻ ứng dụng trên trang (giữ các lớp .lang-*),
   nên thêm hay sửa một ứng dụng chỉ sửa ở một chỗ. Không có JavaScript thì hành tinh là liên kết tới thẻ ứng dụng. */
(function () {
  'use strict';
  var goc = document.querySelector('.xuong'); if (!goc) return;
  function t(vi, en, fr) { return '<span class="lang-vi">' + vi + '</span><span class="lang-en">' + en + '</span><span class="lang-fr">' + fr + '</span>'; }
  var the = [].slice.call(goc.querySelectorAll('.luoi .app'));

  /* ---------- quỹ đạo và bảng ---------- */
  var man = document.getElementById('ud-man'), ht = [].slice.call(goc.querySelectorAll('.ud-ht a')), dang = null;
  function chon(a) {
    var li = document.getElementById(a.hash.slice(1));
    if (!li || a === dang) return;
    var anh = li.querySelector('.app-anh'), web = li.querySelector('a.mo-web'), nhom = li.closest('.nhom');
    if (dang) dang.removeAttribute('aria-current');
    dang = a; a.setAttribute('aria-current', 'true');
    man.setAttribute('data-nhom', nhom.getAttribute('data-nhom'));
    man.querySelector('.m-bia').src = anh.getAttribute('src');
    man.querySelector('.m-bi').src = a.querySelector('img').getAttribute('src');
    man.querySelector('.m-nhom').innerHTML = nhom.querySelector('h2').innerHTML;
    man.querySelector('.m-ten').innerHTML = li.querySelector('h3').innerHTML;
    man.querySelector('.m-mo').innerHTML = li.querySelector('.mo-ta').innerHTML;
    man.querySelector('.m-mo-web').href = web.href;
    man.querySelector('.m-xem').href = a.hash;
  }
  if (man && ht.length) {
    var chuot = window.matchMedia && matchMedia('(hover:hover)').matches, cho = 0;
    ht.forEach(function (a) {
      // chờ một nhịp rồi mới đổi: đường chuột xuống nút «Mở ứng dụng» hay đi ngang qua hành tinh khác
      if (chuot) {
        a.addEventListener('mouseenter', function () { clearTimeout(cho); cho = setTimeout(function () { chon(a); }, 180); });
        a.addEventListener('mouseleave', function () { clearTimeout(cho); });
      }
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        if (window.CHUYEN_BAY && CHUYEN_BAY.toi(a)) { clearTimeout(cho); e.preventDefault(); chon(a); return; }   // chuyen-bay.js: Hương bay tới, hành tinh mở thành quả cầu
        if (a === dang) { hienHet(); return; }          // bấm lần nữa (hoặc máy tính đã rê chuột vào): đi tới thẻ ứng dụng
        clearTimeout(cho); e.preventDefault(); chon(a);
      });
    });
    man.querySelector('.m-xem').addEventListener('click', function () { hienHet(); });
    window.XUONG = { chon: chon };
    dang = ht[0]; dang.setAttribute('aria-current', 'true');   // bảng của ứng dụng đầu đã viết sẵn trong trang
  }

  /* ---------- phim ngắn ---------- */
  function dungPhim(tru) { [].forEach.call(goc.querySelectorAll('.ud-cua video'), function (k) { if (k !== tru) k.pause(); }); }
  the.forEach(function (li) {
    var tep = li.getAttribute('data-phim'); if (!tep) return;
    var o = li.querySelector('.ud-cua'), anh = o.querySelector('.app-anh'), b = document.createElement('button');
    b.type = 'button'; b.className = 'ud-phim';
    b.innerHTML = '<span>' + t('Xem phim', 'Play film', 'Voir le film') + '<span class="sr-only"> ' + li.querySelector('h3').innerHTML + '</span></span><small>' + li.getAttribute('data-dai') + '</small>';
    b.addEventListener('click', function () {
      var v = document.createElement('video');
      v.controls = true; v.playsInline = true; v.poster = anh.currentSrc || anh.src; v.src = tep;
      v.setAttribute('aria-label', li.querySelector('h3').textContent.trim());
      v.addEventListener('play', function () {
        dungPhim(v);
        var nhac = window.HUONG_MUSIC; if (nhac && nhac.nhacDangPhat && nhac.nhacDangPhat()) nhac.stopAll();   // như trang chủ: phim có tiếng thì tắt nhạc nền
      });
      o.replaceChild(v, b); v.focus();
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
    o.appendChild(b);
  });

  /* ---------- bộ lọc ---------- */
  var loc = document.getElementById('ud-loc'), nut = [];
  var KIEU = [
    ['', t('Tất cả', 'All', 'Toutes')],
    ['a[href*="play.google.com/store/"]', 'Google Play'],
    ['a[href*="apps.microsoft.com/detail/"]', 'Microsoft Store'],
    ['[data-phim]', t('Có phim', 'With a film', 'Avec un film')]
  ];
  function hop(li, k) { return !k[0] || li.matches(k[0]) || !!li.querySelector(k[0]); }
  function locTheo(i) {
    the.forEach(function (li) {
      li.hidden = !hop(li, KIEU[i]);
      if (li.hidden) { var v = li.querySelector('video'); if (v) v.pause(); }   // thẻ bị ẩn thì phim trong thẻ cũng dừng
    });
    goc.classList.toggle('dang-loc', i > 0);
    [].forEach.call(goc.querySelectorAll('.nhom[data-loc]'), function (s) { s.hidden = !s.querySelector('.app:not([hidden])'); });
    nut.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
  }
  function hienHet() { if (nut.length) locTheo(0); }
  if (loc) {
    KIEU.forEach(function (k, i) {
      var n = the.filter(function (li) { return hop(li, k); }).length, b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-pressed', i ? 'false' : 'true');
      b.innerHTML = k[1] + ' <b>' + n + '</b>';
      b.addEventListener('click', function () { locTheo(i); });
      nut.push(b); loc.appendChild(b);
    });
    // bảng điều khiển (site-chrome.js) trỏ tới từng thẻ: đang lọc thì hiện lại đủ rồi mới nhảy
    goc.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.sc-dieukhien a[href^="#"]'); if (a) hienHet(); }, true);
  }
})();
