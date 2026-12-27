/* ============================================================
   GIẢNG DẠY 3D — đồ thị học phần ↔ học liệu ở khối Giảng dạy trang chủ (04/12/2026).

   Hướng «Ghép A + B» (design-demos/direction-approved.md). Đọc thẳng bảng
   .gd-bang: mỗi hàng là một học phần (nút đất nung), mỗi liên kết .mat là một
   học liệu (nút xanh sông, gộp theo địa chỉ). Cạnh nối học phần với học liệu
   dùng trong lớp. Bảng vẫn là nội dung chính; đồ thị chỉ là lớp minh hoạ.

   Tăng cường lũy tiến:
   - Chỉ chạy khi có THREE và WebGL; không thì khung #gd-3d giữ thuộc tính hidden.
   - prefers-reduced-motion: không tự quay, vẫn kéo xoay được.
   - Tạm dừng khi khung ra khỏi màn hình hoặc tab ẩn.
   - Nhãn nút vẽ lại khi đổi ngôn ngữ (thuộc tính lang của <html>).
   ============================================================ */
(function () {
  'use strict';
  var khung = document.getElementById('gd-3d'), san = document.getElementById('gd-3d-san');
  var bang = document.querySelector('.gd-bang');
  if (!khung || !san || !bang || typeof THREE === 'undefined') return;
  try {
    var thu = document.createElement('canvas');
    if (!(thu.getContext('webgl') || thu.getContext('experimental-webgl'))) return;
  } catch (e) { return; }

  var giamDong = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hangs = [].slice.call(bang.querySelectorAll('tbody tr'));
  khung.hidden = false;

  var R = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  san.appendChild(R.domElement);
  var sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  cam.position.set(0, 0, 16);
  sc.add(new THREE.HemisphereLight(0xfff7ea, 0xb9a98f, 1.1));
  var den = new THREE.DirectionalLight(0xffffff, 0.7); den.position.set(4, 6, 8); sc.add(den);
  var g = new THREE.Group(); sc.add(g);

  function tenHien(el) { return (el.innerText || el.textContent || '').replace(/\s*↗\s*$/, '').replace(/\s+/g, ' ').trim(); }
  function viTri(i, n, r) { // trải đều trên mặt cầu (xoắn ốc Fibonacci)
    var y = 1 - (i + 0.5) / n * 2, rr = Math.sqrt(1 - y * y), t = i * 2.399963;
    return new THREE.Vector3(Math.cos(t) * rr * r, y * r, Math.sin(t) * rr * r);
  }
  /* Màu lấy từ biến CSS của giao diện đang dùng (Aqua 2027 hay Đất sét, sáng hay tối):
     học phần = --clay, học liệu = --river, cạnh = --muted. Đổi giao diện thì tô lại (apMau). */
  function bien(ten, du) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(ten).trim();
    try { return new THREE.Color(v || du); } catch (e) { return new THREE.Color(du); }
  }
  var MAU = {};
  function docBien(ten) { return getComputedStyle(document.documentElement).getPropertyValue(ten).trim(); }
  // --gd-hp: Aqua khai sắc đậm hơn --clay vì quả cầu được chiếu sáng nên trông nhạt hơn ô màu phẳng
  function docMau() { MAU = { hp: bien(docBien('--gd-hp') ? '--gd-hp' : '--clay', '#c45c3a'), hl: bien('--river', '#3f6f68'), canh: bien('--muted', '#9c8a72') }; }
  docMau();
  var nut = [];
  function taoNut(loai, p, kt) {
    var m = new THREE.Mesh(new THREE.SphereGeometry(kt, 24, 18),
      new THREE.MeshStandardMaterial({ color: (loai === 'hp' ? MAU.hp : MAU.hl).clone(), roughness: 0.85 }));
    m.position.copy(p); g.add(m);
    var el = document.createElement('span'); el.className = 'gd-nut ' + loai; el.setAttribute('aria-hidden', 'true'); san.appendChild(el);
    var o = { m: m, el: el, loai: loai }; nut.push(o); return o;
  }
  // học phần
  var hp = hangs.map(function (tr, i) {
    var o = taoNut('hp', viTri(i, hangs.length, 2.3), 0.34);
    o.nguon = tr.querySelector('.gd-ten b'); o.ma = tr.querySelector('.gd-ma'); o.k = i; return o;
  });
  // học liệu, gộp theo địa chỉ
  var hl = [], theoDiaChi = {};
  hangs.forEach(function (tr) {
    [].forEach.call(tr.querySelectorAll('a.mat'), function (a) {
      var k = a.getAttribute('href');
      if (!theoDiaChi[k]) { theoDiaChi[k] = { a: a }; hl.push(theoDiaChi[k]); }
    });
  });
  hl.forEach(function (h, i) { var o = taoNut('hl', viTri(i, hl.length, 4.6), 0.2); o.nguon = h.a; h.o = o; });
  var canh = [];
  hangs.forEach(function (tr, i) {
    [].forEach.call(tr.querySelectorAll('a.mat'), function (a) {
      var o2 = theoDiaChi[a.getAttribute('href')].o;
      var geo = new THREE.BufferGeometry().setFromPoints([hp[i].m.position, o2.m.position]);
      var l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: MAU.canh.clone(), transparent: true, opacity: 0.5 }));
      g.add(l); canh.push({ l: l, i: i, o: o2 });
    });
  });
  /* Nhãn gọn để đồ thị không rối chữ: học phần chỉ ghi mã HP-0x, học phần đang chọn thì ghi thêm tên;
     bản ghi DOI chỉ ghi «DOI». Tên đầy đủ luôn có trong bảng bên dưới. */
  var NHAN = {
    vi: 'Đồ thị 3D nối tám học phần với học liệu mở; bảng bên dưới có cùng nội dung.',
    en: '3D graph linking eight courses to their open materials; the table below has the same content.',
    fr: 'Graphe 3D reliant huit cours à leurs ressources ouvertes ; le tableau ci-dessous a le même contenu.'
  };
  function veNhan() {
    var l = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2);
    san.setAttribute('aria-label', NHAN[l] || NHAN.en);
    nut.forEach(function (o) {
      if (o.loai === 'hp') o.el.textContent = tenHien(o.ma) + (o.k === chon ? ' · ' + tenHien(o.nguon) : '');
      else o.el.textContent = o.nguon.getAttribute('data-loai') === 'doi' ? 'DOI' : tenHien(o.nguon);
      o.w = o.el.offsetWidth; o.h = o.el.offsetHeight;   // cỡ nhãn cho bước tránh chồng chữ trong ve()
    });
  }
  // làm sáng một học phần (−1: bỏ chọn)
  var chon = -1;
  veNhan();
  // phông chữ nạp xong thì nhãn rộng ra: đo lại cỡ cho bước tránh chồng chữ
  try { document.fonts.ready.then(function () { veNhan(); yeuCau(); }); } catch (e) {}
  function sang(i) {
    chon = i;
    nut.forEach(function (o) {
      var lienQuan = i < 0 || o === hp[i] || canh.some(function (c) { return c.i === i && c.o === o; });
      o.el.classList.toggle('mo', !lienQuan);
    });
    canh.forEach(function (c) {
      c.l.material.opacity = i < 0 ? 0.5 : (c.i === i ? 1 : 0.07);
      c.l.material.color.copy(c.i === i ? MAU.hp : MAU.canh);
    });
    hp.forEach(function (o, k) { o.m.scale.setScalar(k === i ? 1.45 : 1); });
    hangs.forEach(function (tr, k) { tr.classList.toggle('chon', k === i); var b = tr.querySelector('.gd-chon'); if (b) b.setAttribute('aria-pressed', String(k === i)); });
    veNhan(); yeuCau();
  }
  // Cả hàng bấm được bằng chuột/chạm; nút .gd-chon trong ô tên cho bàn phím (Enter/Space) và trình đọc màn hình.
  hangs.forEach(function (tr, i) {
    tr.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;          // bấm vào liên kết học liệu: để trình duyệt mở
      sang(chon === i ? -1 : i);
    });
  });

  // xoay: tự quay chậm; kéo chuột để xoay cả hai trục. Trên màn cảm ứng, touch-action:pan-y giữ cuộn dọc
  // cho trang nên chỉ vuốt ngang mới xoay.
  var rx = 0.22, ry = 0, keo = null;
  R.domElement.addEventListener('pointerdown', function (e) { keo = [e.clientX, e.clientY, ry, rx]; R.domElement.setPointerCapture(e.pointerId); san.style.cursor = 'grabbing'; });
  R.domElement.addEventListener('pointermove', function (e) {
    if (!keo) return;
    ry = keo[2] + (e.clientX - keo[0]) * 0.008;
    rx = Math.max(-0.9, Math.min(0.9, keo[3] + (e.clientY - keo[1]) * 0.005));
    yeuCau();
  });
  function tha() { keo = null; san.style.cursor = ''; }
  R.domElement.addEventListener('pointerup', tha);
  R.domElement.addEventListener('pointercancel', tha);

  function co() {
    var w = san.clientWidth, h = san.clientHeight; if (!w || !h) return;   // khu Giảng dạy đang gập
    R.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < 560 ? 19 : 16; cam.updateProjectionMatrix();
    yeuCau();
  }
  window.addEventListener('resize', co);

  var hien = true, raf = 0, v = new THREE.Vector3();
  function ve() {
    raf = 0;
    if (!keo && !giamDong) ry += 0.0022;
    g.rotation.set(rx, ry, 0);
    R.render(sc, cam);
    var w = san.clientWidth, h = san.clientHeight;
    nut.forEach(function (o) {
      o.m.getWorldPosition(v); v.project(cam);
      o.x = (v.x + 1) / 2 * w; o.y = (1 - v.y) / 2 * h; o.z = v.z;
      o.el.style.left = o.x + 'px';
      o.el.style.top = o.y + 'px';
      o.el.style.zIndex = String(Math.round((1 - v.z) * 1000));
    });
    tranhChong();
    if (hien && !document.hidden && !giamDong) raf = requestAnimationFrame(ve);
  }
  /* 08/12/2026: trên điện thoại (và cả máy tính, khi quay tới góc dày nút) nhãn chồng lên nhau thành một đám chữ
     không đọc được. Mỗi khung: xếp nhãn theo thứ tự ưu tiên (nút không bị làm mờ trước; trong cùng nhóm thì nút gần
     máy quay hơn trước, để nhãn phía sau không che mất nhãn phía trước), nhãn nào đè lên nhãn đã đặt thì ẩn đi.
     Học phần đang chọn đặt sau các học liệu của nó: nhãn ấy dài (mã + tên) mà tên đã sáng trong bảng, còn học liệu
     liên quan mới là thứ người xem cần đọc. Quả cầu vẫn còn, quay tiếp là nhãn hiện lại. */
  function uuTien(o) { return o.el.classList.contains('mo') ? 0 : (chon >= 0 && o === hp[chon] ? 1 : 2); }
  function tranhChong() {
    var dat = [], thu = nut.slice().sort(function (a, b) { return uuTien(b) - uuTien(a) || a.z - b.z; });
    thu.forEach(function (o) {
      if (!o.w) { o.w = o.el.offsetWidth; o.h = o.el.offsetHeight; }
      var x0 = o.x - o.w / 2 - 2, x1 = o.x + o.w / 2 + 2, y0 = o.y - 1.5 * o.h - 2, y1 = o.y - 0.5 * o.h + 2;
      var de = dat.some(function (d) { return x0 < d[2] && x1 > d[0] && y0 < d[3] && y1 > d[1]; });
      o.el.classList.toggle('an', de);
      if (!de) dat.push([x0, y0, x1, y1]);
    });
  }
  function yeuCau() { if (!raf) raf = requestAnimationFrame(ve); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { hien = es[0].isIntersecting; if (hien) co(); }).observe(khung);
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) yeuCau(); });
  function apMau() {
    docMau();
    nut.forEach(function (o) { o.m.material.color.copy(o.loai === 'hp' ? MAU.hp : MAU.hl); });
    sang(chon);
  }
  if ('MutationObserver' in window) {
    new MutationObserver(function (ms) {
      if (ms.some(function (m) { return m.attributeName !== 'lang'; })) apMau();
      veNhan(); yeuCau();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme', 'data-bang-mau'] });
  }
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', apMau); } catch (e) {}
  co();
  window.__giangDay3D = { sang: sang, soNut: function () { return { hocPhan: hp.length, hocLieu: hl.length, canh: canh.length }; } };
})();
