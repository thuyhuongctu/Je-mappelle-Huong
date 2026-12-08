/* ============================================================
   ĐỊA CẦU DỮ LIỆU — quả địa cầu 3D ở đầu trang chủ (04/12/2026).

   Chị chọn hướng C («Địa cầu dữ liệu», design-demos/dong3d-c-dia-cau.html): hiệu ứng lấy từ
   chính nội dung luận án. Quả cầu bằng hạt, sáng lên 50 nền kinh tế châu Á – Thái Bình Dương
   của khung dữ liệu WBES (đúng danh sách tô trên bản đồ «Xem thêm» ở khối Nghiên cứu), các
   cung nối về Cần Thơ, những hạt nhỏ chạy dọc cung như dữ liệu đổ về. Quay chậm, kéo để xoay,
   rê vào chấm để xem tên nước.

   Tọa độ là tâm quốc gia gần đúng (Kiribati lấy Tarawa), chỉ để đặt chấm, không phải dữ liệu.
   Màu lấy từ biến CSS của giao diện đang dùng (Aqua 2027 / Đất sét, sáng / tối), đổi giao diện
   thì tô lại. Tăng cường lũy tiến như giangday-3d.js: không có THREE/WebGL thì khung giữ hidden;
   giảm chuyển động thì không tự quay, không chạy hạt; ra khỏi màn hình hoặc ẩn tab thì dừng vẽ.
   ============================================================ */
(function () {
  'use strict';
  var khung = document.getElementById('dia-cau'), san = document.getElementById('dia-cau-san');
  if (!khung || !san || typeof THREE === 'undefined') return;
  try { var thu = document.createElement('canvas'); if (!(thu.getContext('webgl') || thu.getContext('experimental-webgl'))) return; } catch (e) { return; }

  // [tên tiếng Anh, tên tiếng Việt, vĩ độ, kinh độ] — 50 nền kinh tế khung WBES
  var NUOC = [
    ['Afghanistan', 'Afghanistan', 33.9, 67.7], ['Armenia', 'Armenia', 40.1, 45.0], ['Azerbaijan', 'Azerbaijan', 40.1, 47.6],
    ['Bangladesh', 'Bangladesh', 23.7, 90.4], ['Bhutan', 'Bhutan', 27.5, 90.4], ['Brunei Darussalam', 'Brunei', 4.5, 114.7],
    ['Cambodia', 'Campuchia', 12.6, 104.9], ['China', 'Trung Quốc', 35.9, 104.2], ['Fiji', 'Fiji', -17.7, 178.1],
    ['Georgia', 'Gruzia', 42.3, 43.4], ['India', 'Ấn Độ', 20.6, 79.0], ['Indonesia', 'Indonesia', -0.8, 113.9],
    ['Iraq', 'Iraq', 33.2, 43.7], ['Israel', 'Israel', 31.0, 34.9], ['Japan', 'Nhật Bản', 36.2, 138.3],
    ['Jordan', 'Jordan', 30.6, 36.2], ['Kazakhstan', 'Kazakhstan', 48.0, 66.9], ['Kuwait', 'Kuwait', 29.3, 47.5],
    ['Kyrgyzstan', 'Kyrgyzstan', 41.2, 74.8], ['Lao PDR', 'Lào', 19.9, 102.5], ['Lebanon', 'Liban', 33.9, 35.9],
    ['Malaysia', 'Malaysia', 4.2, 102.0], ['Mongolia', 'Mông Cổ', 46.9, 103.8], ['Myanmar', 'Myanmar', 21.9, 96.0],
    ['Nepal', 'Nepal', 28.4, 84.1], ['Oman', 'Oman', 21.5, 55.9], ['Pakistan', 'Pakistan', 30.4, 69.3],
    ['Papua New Guinea', 'Papua New Guinea', -6.3, 144.0], ['Philippines', 'Philippines', 12.9, 121.8], ['Qatar', 'Qatar', 25.35, 51.2],
    ['Republic of Korea', 'Hàn Quốc', 35.9, 127.8], ['Saudi Arabia', 'Ả Rập Xê Út', 23.9, 45.1], ['Solomon Islands', 'Quần đảo Solomon', -9.6, 160.2],
    ['Sri Lanka', 'Sri Lanka', 7.9, 80.8], ['Taiwan', 'Đài Loan', 23.7, 121.0], ['Tajikistan', 'Tajikistan', 38.9, 71.3],
    ['Thailand', 'Thái Lan', 15.9, 101.0], ['Timor-Leste', 'Timor-Leste', -8.9, 125.7], ['Turkmenistan', 'Turkmenistan', 39.0, 59.6],
    ['Uzbekistan', 'Uzbekistan', 41.4, 64.6], ['Vanuatu', 'Vanuatu', -15.4, 167.0], ['Vietnam', 'Việt Nam', 10.03, 105.78],
    ['Yemen', 'Yemen', 15.6, 48.5], ['Hong Kong SAR', 'Hồng Kông', 22.3, 114.2], ['Singapore', 'Singapore', 1.35, 103.8],
    ['Maldives', 'Maldives', 3.2, 73.2], ['Bahrain', 'Bahrain', 26.07, 50.56], ['Kiribati', 'Kiribati', 1.45, 173.0],
    ['Samoa', 'Samoa', -13.76, -172.1], ['Tonga', 'Tonga', -21.18, -175.2]
  ];
  // tên tiếng Pháp theo tên tiếng Anh (trang có bản tiếng Pháp)
  var FR = {'Afghanistan': 'Afghanistan', 'Armenia': 'Arménie', 'Azerbaijan': 'Azerbaïdjan', 'Bangladesh': 'Bangladesh', 'Bhutan': 'Bhoutan', 'Brunei Darussalam': 'Brunei', 'Cambodia': 'Cambodge', 'China': 'Chine', 'Fiji': 'Fidji', 'Georgia': 'Géorgie', 'India': 'Inde', 'Indonesia': 'Indonésie', 'Iraq': 'Irak', 'Israel': 'Israël', 'Japan': 'Japon', 'Jordan': 'Jordanie', 'Kazakhstan': 'Kazakhstan', 'Kuwait': 'Koweït', 'Kyrgyzstan': 'Kirghizistan', 'Lao PDR': 'Laos', 'Lebanon': 'Liban', 'Malaysia': 'Malaisie', 'Mongolia': 'Mongolie', 'Myanmar': 'Myanmar', 'Nepal': 'Népal', 'Oman': 'Oman', 'Pakistan': 'Pakistan', 'Papua New Guinea': 'Papouasie-Nouvelle-Guinée', 'Philippines': 'Philippines', 'Qatar': 'Qatar', 'Republic of Korea': 'Corée du Sud', 'Saudi Arabia': 'Arabie saoudite', 'Solomon Islands': 'Îles Salomon', 'Sri Lanka': 'Sri Lanka', 'Taiwan': 'Taïwan', 'Tajikistan': 'Tadjikistan', 'Thailand': 'Thaïlande', 'Timor-Leste': 'Timor oriental', 'Turkmenistan': 'Turkménistan', 'Uzbekistan': 'Ouzbékistan', 'Vanuatu': 'Vanuatu', 'Vietnam': 'Viêt Nam', 'Yemen': 'Yémen', 'Hong Kong SAR': 'Hong Kong', 'Singapore': 'Singapour', 'Maldives': 'Maldives', 'Bahrain': 'Bahreïn', 'Kiribati': 'Kiribati', 'Samoa': 'Samoa', 'Tonga': 'Tonga'};
  var IVN = 41; // Việt Nam — chấm đặt ở Cần Thơ

  var giamDong = matchMedia('(prefers-reduced-motion: reduce)').matches;
  khung.hidden = false;

  var R = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  san.appendChild(R.domElement);
  var sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  cam.position.set(0, 0, 9.8);  // đủ xa để cả quả cầu và các cung cao nằm gọn trong khung vuông
  var g = new THREE.Group(); sc.add(g);
  var BK = 2.6;

  function docBien(t) { return getComputedStyle(document.documentElement).getPropertyValue(t).trim(); }
  function mau(t, du) { try { return new THREE.Color(docBien(t) || du); } catch (e) { return new THREE.Color(du); } }
  var M = {};
  function docMau() { M = { hat: mau('--clay', '#c45c3a'), cham: mau('--clay-ink', '#a54d31'), nen: mau('--sunk', '#efe8dc'), cung: mau('--clay-ink', '#a54d31') }; }
  docMau();

  function v3(la, lo, r) {
    var p = (90 - la) * Math.PI / 180, t = (lo + 180) * Math.PI / 180;
    return new THREE.Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t));
  }

  // mặt cầu hạt (xoắn ốc Fibonacci) + lõi mờ
  var N = 2400, pp = new Float32Array(N * 3);
  for (var i = 0; i < N; i++) { var y = 1 - (i + .5) / N * 2, rr = Math.sqrt(1 - y * y), th = i * 2.399963; pp[i * 3] = Math.cos(th) * rr * BK; pp[i * 3 + 1] = y * BK; pp[i * 3 + 2] = Math.sin(th) * rr * BK; }
  var gHat = new THREE.BufferGeometry(); gHat.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  var vHat = new THREE.PointsMaterial({ color: M.hat.clone(), size: 0.034, transparent: true, opacity: 0.6 });
  g.add(new THREE.Points(gHat, vHat));
  var vLoi = new THREE.MeshBasicMaterial({ color: M.nen.clone(), transparent: true, opacity: 0.55 });
  var loi = new THREE.Mesh(new THREE.SphereGeometry(BK * 0.985, 48, 32), vLoi); g.add(loi);

  // chấm, cung và hạt chạy
  var VN = v3(NUOC[IVN][2], NUOC[IVN][3], BK * 1.01);
  var cham = [], cung = [], chay = [];
  var vCham = new THREE.MeshBasicMaterial({ color: M.cham.clone() });
  var vCung = new THREE.LineBasicMaterial({ color: M.cung.clone(), transparent: true, opacity: 0.3 });
  var vChay = new THREE.MeshBasicMaterial({ color: M.cham.clone() });
  NUOC.forEach(function (n, k) {
    var p = v3(n[2], n[3], BK * 1.01);
    var m = new THREE.Mesh(new THREE.SphereGeometry(k === IVN ? 0.085 : 0.05, 12, 10), vCham); m.position.copy(p); g.add(m);
    cham.push({ m: m, k: k });
    if (k === IVN) return;
    var giua = p.clone().add(VN).multiplyScalar(0.5); giua.setLength(BK * (1.12 + p.distanceTo(VN) * 0.07));
    var cu = new THREE.QuadraticBezierCurve3(p, giua, VN);
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(cu.getPoints(40)), vCung));
    cung.push(cu);
    var h = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), vChay); g.add(h);
    chay.push({ h: h, cu: cu, t: (k * 0.137) % 1, v: 0.0016 + (k % 5) * 0.0004 });
  });
  // vòng nhịp quanh Cần Thơ
  var vVong = new THREE.MeshBasicMaterial({ color: M.cham.clone(), transparent: true, opacity: 0.5, side: THREE.DoubleSide });
  var vong = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.13, 32), vVong);
  vong.position.copy(VN); vong.lookAt(VN.clone().multiplyScalar(2)); g.add(vong);

  // Việt Nam quay về phía người xem lúc mở
  var ry = 2.86, rx = 0.32, keo = null;

  // nhãn tiếng Việt / Anh khi rê, nhãn cho trình đọc màn hình
  var nhan = document.createElement('span'); nhan.className = 'dc-nhan'; nhan.setAttribute('aria-hidden', 'true'); san.appendChild(nhan);
  function ng() { var l = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2); return l === 'vi' ? 'vi' : (l === 'fr' ? 'fr' : 'en'); }
  var NHAN = {
    vi: 'Quả địa cầu 3D: 50 nền kinh tế châu Á – Thái Bình Dương trong dữ liệu WBES của luận án, nối về Cần Thơ.',
    en: '3D globe: the 50 Asia-Pacific economies in the dissertation’s WBES data, linked to Can Tho.',
    fr: 'Globe 3D : les 50 économies d’Asie-Pacifique des données WBES de la thèse, reliées à Can Tho.'
  };
  function veNhan() { san.setAttribute('aria-label', NHAN[ng()]); }
  veNhan();

  var rc = new THREE.Raycaster(), ms = new THREE.Vector2();
  function soi(e) {
    var r = R.domElement.getBoundingClientRect();
    ms.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    rc.setFromCamera(ms, cam);
    // thêm lõi cầu vào phép thử: chấm ở mặt sau bị lõi che thì không hiện tên
    var h = rc.intersectObjects(cham.map(function (o) { return o.m; }).concat([loi]))[0];
    if (!h || h.object === loi) { nhan.classList.remove('hien'); return; }
    var o = cham.filter(function (x) { return x.m === h.object; })[0], n = NUOC[o.k];
    var l = ng(); nhan.textContent = (l === 'vi' ? n[1] : l === 'fr' ? (FR[n[0]] || n[0]) : n[0]) + (o.k === IVN ? ' · Cần Thơ' : '');
    // giữ nhãn trong khung quả cầu (tên dài ở mép phải/trái không đẩy trang tràn ngang trên điện thoại)
    var nw = nhan.offsetWidth / 2, x = Math.max(nw, Math.min(r.width - nw, e.clientX - r.left));
    nhan.style.left = x + 'px'; nhan.style.top = (e.clientY - r.top) + 'px';
    nhan.classList.add('hien');
  }
  var anNhan = 0;
  R.domElement.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') nhan.classList.remove('hien'); keo = [e.clientX, e.clientY, ry, rx]; R.domElement.setPointerCapture(e.pointerId); san.classList.add('keo'); });
  R.domElement.addEventListener('pointermove', function (e) {
    if (keo) { ry = keo[2] + (e.clientX - keo[0]) * 0.008; rx = Math.max(-1, Math.min(1, keo[3] + (e.clientY - keo[1]) * 0.006)); yeuCau(); }
    else if (e.pointerType === 'mouse') soi(e);
  });
  function tha() { keo = null; san.classList.remove('keo'); }
  // màn cảm ứng không có rê chuột: chạm một chấm (không kéo) thì hiện tên nước (08/12/2026)
  R.domElement.addEventListener('pointerup', function (e) {
    var cham1 = keo && Math.abs(e.clientX - keo[0]) < 8 && Math.abs(e.clientY - keo[1]) < 8;
    tha();
    if (cham1 && e.pointerType !== 'mouse') {
      soi(e);
      // quả cầu vẫn quay nên chấm chạy khỏi nhãn: ẩn nhãn sau một lúc
      clearTimeout(anNhan); anNhan = setTimeout(function () { nhan.classList.remove('hien'); }, 2500);
    }
  });
  R.domElement.addEventListener('pointercancel', tha);
  // cảm ứng: trình duyệt bắn pointerleave ngay sau pointerup, nên chỉ ẩn nhãn khi rời chuột
  R.domElement.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') nhan.classList.remove('hien'); });

  function co() {
    var w = san.clientWidth, h = san.clientHeight; if (!w || !h) return;
    R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); yeuCau();
  }
  window.addEventListener('resize', co);

  var hien = true, raf = 0, tam = new THREE.Vector3();
  function ve() {
    raf = 0;
    if (!keo && !giamDong) ry += 0.0016;
    g.rotation.set(rx, ry, 0);
    if (!giamDong) {
      chay.forEach(function (c) { c.t = (c.t + c.v) % 1; c.cu.getPoint(c.t, tam); c.h.position.copy(tam); });
      var s = 1 + (Date.now() % 2000) / 2000 * 1.6; vong.scale.setScalar(s); vVong.opacity = 0.55 * (1 - (s - 1) / 1.6);
    } else {
      chay.forEach(function (c) { c.h.visible = false; });
    }
    R.render(sc, cam);
    if (hien && !document.hidden && !giamDong) raf = requestAnimationFrame(ve);
  }
  function yeuCau() { if (!raf) raf = requestAnimationFrame(ve); }

  function apMau() {
    docMau();
    vHat.color.copy(M.hat); vLoi.color.copy(M.nen); vCham.color.copy(M.cham); vCung.color.copy(M.cung);
    vChay.color.copy(M.cham); vVong.color.copy(M.cham); yeuCau();
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { hien = es[0].isIntersecting; if (hien) yeuCau(); }).observe(khung);
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) yeuCau(); });
  if ('MutationObserver' in window) {
    new MutationObserver(function (ms2) {
      if (ms2.some(function (m) { return m.attributeName !== 'lang'; })) apMau();
      veNhan();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme', 'data-bang-mau'] });
  }
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', apMau); } catch (e) {}
  co();
  window.__diaCau = { soNuoc: NUOC.length, soCung: cung.length };
})();
