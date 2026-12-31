/* «Chuyến bay của Hương» (trang Ứng dụng, 31/12/2026). Chị: «Tôi cần theo các hiệu ứng đột phá và sáng tạo, chỉ có trên
   trang của tôi», «Hiệu ứng mới cho trang ứng dụng tiếp tục làm».
   Bấm một hành tinh: Hương phi hành gia rời tâm quỹ đạo bay tới, hành tinh ấy phồng lên thành quả cầu thủy tinh, bên trong
   là một cảnh trong bộ tranh của trang; Hương đáp xuống cạnh quả cầu với dáng hợp ứng dụng. Kéo ngang thì xoay cảnh; ‹ › bay
   sang ứng dụng kế; nút giữa hoặc Esc về quỹ đạo. Dưới chân quả cầu, một lớp giấy gấp dựng lên như sách nổi, mỗi ứng dụng
   một hình riêng; cách làm giấy (nếp gấp, mép cắt, độ nảy) theo kho mã mở xikhar/papercraft (giấy phép MIT), chị gửi. Bảng bên dưới (xuong-ung-dung.js) đổi theo.
   Cảnh cắt từ tranh sẵn có (assets/img/xuong/canh-*.webp), chỉ tải khi bấm. Không có WebGL hoặc máy bật giảm chuyển động thì
   tệp này đứng yên, trang chạy như cũ. */
(function () {
  'use strict';
  var khung = document.querySelector('.ud-quy-dao'), ds = khung && [].slice.call(khung.querySelectorAll('.ud-ht li'));
  if (!ds || !ds.length || !window.WebGLRenderingContext) return;
  var it = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)'); if (it && it.matches) return;
  var A = 'assets/img/', P = A + 'huong-phi-hanh-gia-', vong = khung.querySelector('.ud-vong'), chi = khung.querySelector('.ud-huong');
  // dáng của Hương và tâm cảnh (0..1 theo chiều ngang tranh) cho từng ứng dụng
  var DANG = { 'm-aida': ['bang-sang', .34], 'gravity-lab': ['ghi-so', .57], aibis: ['vay-chao', .62], 'le-bureau': ['vay-chao', .52], 'le-domaine': ['om-sen', .56], bizon: ['bang-sang', .5],
    enquiz: ['doc-sach', .62], comdraft: ['ghi-so', .36], cham: ['om-sen', .5], 'su-viet': ['doc-sach', .55], 'durian-passport': ['om-sen', .45], 'brand-lab': ['ghi-so', .42], chansonia: ['hat', .6], wct: ['hat', .55] };
  // bốn dáng bay chị tạo (31/12/2026): [rộng, cao, hông x, hông y] tính bằng điểm ảnh; người đứng thẳng cùng cỡ cao 550 điểm
  var BAY = { bat: [384, 464, 170, 226], luot: [576, 253, 270, 196], ham: [264, 465, 110, 235], dap: [242, 447, 100, 224] }, CAO = 550, HONG = .526;
  var MAU = { nc: [.5, .82, .86], gd: [1, .73, .29], an: [.73, .65, 1] };
  var ma = ds.map(function (li) { return li.querySelector('a').hash.slice(4); });

  /* ---------- giấy gấp: mỗi hình là vài lớp giấy cắt, có mép cắt sẫm và một đường sáng phía đèn ---------- */
  var M = '#3b2419', K = '#fff1d6', H = '#ee8f8a', GIAY = { nc: ['#1f5f69', '#3a8f95', '#86cdc9'], gd: ['#a94f2c', '#d98a42', '#f3c777'], an: ['#4a3b86', '#7a66c4', '#bbabec'] };
  function l(d, f, k) { return '<path d="' + d + '" fill="' + f + '"' + (k ? ' stroke="' + M + '" stroke-width="' + k + '" stroke-linejoin="round" stroke-linecap="round"' : '') + '/>'; }
  function o(x, y, r, f, k) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (k ? ' stroke="' + M + '" stroke-width="' + k + '"' : '') + '/>'; }
  function net(d, m, k) { return '<path d="' + d + '" fill="none" stroke="' + m + '" stroke-width="' + k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function sen(x, y, z) { function c(d, f) { return l(d, f, 1.6); } return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + c('M0 0C-34 -4 -40 -22 -38 -32C-20 -32 -6 -20 0 0Z', H) + c('M0 0C34 -4 40 -22 38 -32C20 -32 6 -20 0 0Z', H) + c('M0 0C-24 -14 -26 -36 -18 -48C-4 -40 2 -20 0 0Z', '#f7b3a8') + c('M0 0C24 -14 26 -36 18 -48C4 -40 -2 -20 0 0Z', '#f7b3a8') + c('M0 0C-14 -18 -12 -42 0 -58C12 -42 14 -18 0 0Z', '#ffd9cf') + net('M0 -8V-40', H, 1.6) + '</g>'; }
  var HINH = {
    'm-aida': function (c) { return l('M14 100V16Q14 10 20 10H80Q86 10 86 16V100Z', K, 2.4) + l('M14 24V16Q14 10 20 10H80Q86 10 86 16V24Z', c[1]) + net('M52 32V92', c[0], 1.6) + [[34, 58, 42], [44, 70, 54], [30, 50, 66], [48, 78, 78]].map(function (v) { return net('M' + v[0] + ' ' + v[2] + 'H' + v[1], M, 2) + l('M' + ((v[0] + v[1]) / 2 - 4) + ' ' + (v[2] - 4) + 'h8v8h-8z', H, 1.2); }).join('') + l('M52 86l9 5l-9 5l-9 -5z', c[1], 1.4); },
    'gravity-lab': function (c) { return l('M50 34C30 22 12 38 14 62C16 86 34 102 50 96C66 102 84 86 86 62C88 38 70 22 50 34Z', '#d9483b', 2.4) + l('M26 46C20 56 22 70 28 78C24 62 28 52 36 44Z', '#f28a72') + net('M50 34C50 24 54 16 60 10', M, 4) + l('M56 22C66 8 84 10 90 18C80 28 66 30 56 22Z', '#7fae5b', 2) + net('M58 21C68 18 76 17 84 18', K, 1.6); },
    aibis: function (c) { return net('M30 100V8', M, 5) + net('M30 100V8', K, 2.6) + l('M32 12C50 4 62 22 86 12V52C62 62 50 44 32 52Z', c[1], 2.4) + l('M32 26C50 18 62 36 86 26V38C62 48 50 30 32 38Z', c[2]) + o(30, 8, 5, H, 2) + l('M10 100C16 88 44 88 50 100Z', c[0], 2.2); },
    'le-bureau': function (c) { return l('M12 100V84H78V100Z', c[0], 2.2) + l('M18 84V68H84V84Z', H, 2.2) + l('M14 68V54H74V68Z', c[2], 2.2) + net('M22 92H66M28 76H72M24 61H60', K, 2.2) + net('M46 54V30L62 18', M, 4) + l('M50 6L84 24L72 36L46 20Z', K, 2.2) + o(68, 34, 5, '#ffd27a', 1.6); },
    'le-domaine': function () { return sen(50, 98, 1.32); },
    bizon: function (c) { return l('M18 100V46H82V100Z', K, 2.4) + l('M28 100V66H50V100Z', c[0], 1.8) + l('M58 84V66H76V84Z', '#8fd0cc', 1.8) + [0, 1, 2, 3, 4].map(function (i) { return l('M' + (10 + i * 16) + ' 46L' + (18 + i * 12.8) + ' 20H' + (30.8 + i * 12.8) + 'L' + (26 + i * 16) + ' 46Q' + (18 + i * 16) + ' 56 ' + (10 + i * 16) + ' 46Z', i % 2 ? K : '#d9583f', 1.6); }).join('') + net('M50 20V6', M, 2.4) + l('M50 6L70 11L50 16Z', H, 1.6); },
    enquiz: function (c) { return l('M50 8C28 8 18 26 20 42C22 56 34 62 36 74H64C66 62 78 56 80 42C82 26 72 8 50 8Z', '#ffd27a', 2.4) + l('M32 26C28 34 30 44 34 50C32 40 36 30 42 22Z', K) + net('M42 74V52L50 58L58 52V74', M, 2.2) + l('M36 74H64V84H36Z', c[1], 2) + l('M40 84H60V94H40Z', c[0], 2) + l('M44 94H56V100H44Z', M); },
    comdraft: function (c) { return l('M20 100V10H64L80 26V100Z', K, 2.4) + l('M64 10V26H80Z', c[2], 2) + net('M30 36H68M30 48H70M30 60H62M30 72H52', c[0], 2.6) + l('M52 92L82 46L92 52L62 98L50 102Z', H, 2.2) + l('M82 46L87 38L97 44L92 52Z', c[1], 2) + o(36, 87, 6, '#d9483b', 1.4); },
    cham: function (c) { return net('M26 100V72M50 100V72M74 100V72', M, 4) + l('M20 78V46H80V78Z', K, 2.2) + l('M42 78V54H58V78Z', c[0], 1.8) + l('M26 66V54H36V66ZM64 66V54H74V66Z', '#ffd27a', 1.4) + l('M6 50L30 14H70L94 50Z', c[1], 2.4) + net('M20 42H80M28 30H72M14 48L34 16M50 48V16M86 48L66 16', c[2], 1.8) + l('M14 82V76H86V82Z', '#b9743f', 1.8); },
    'su-viet': function (c) { return net('M38 76V8M66 76V20', M, 3.4) + l('M38 12C60 18 62 48 40 68Z', '#d9583f', 2.2) + net('M39 26C46 28 51 30 54 32M40 40C48 42 52 43 55 44M40 54C46 55 49 55 51 56', K, 1.8) + l('M66 24C82 30 84 52 68 68Z', c[1], 2.2) + l('M36 16C22 28 18 50 22 66L36 68Z', '#f3c777', 2.2) + l('M8 74H92C88 92 78 100 66 100H32C20 100 12 90 8 74Z', '#7a4427', 2.4) + net('M14 82H86', '#f3c777', 2.2) + o(24, 90, 3, K, 1); },
    'durian-passport': function (c) { var g = '', i; for (i = 0; i < 12; i++) { var a = i * Math.PI / 6; g += l('M' + (46 + 15 * Math.cos(a - .2)).toFixed(1) + ' ' + (50 + 15 * Math.sin(a - .2)).toFixed(1) + 'L' + (46 + 21 * Math.cos(a)).toFixed(1) + ' ' + (50 + 21 * Math.sin(a)).toFixed(1) + 'L' + (46 + 15 * Math.cos(a + .2)).toFixed(1) + ' ' + (50 + 15 * Math.sin(a + .2)).toFixed(1) + 'Z', '#a8b84a'); }
      return l('M22 100V14L88 8V94Z', K, 2.2) + l('M14 100V12Q14 6 20 6H72Q78 6 78 12V94Q78 100 72 100Z', '#2c6b46', 2.4) + net('M22 10V96', '#1f4f33', 2) + net('M32 20H62M36 84H58', '#f3c777', 3) + g + o(46, 50, 15.5, '#8fa53c', 1.8) + l('M46 38C53 42 54 58 46 62C38 58 39 42 46 38Z', '#ffe08a', 1.6) + net('M46 40V60', '#b9743f', 1.4) + net('M46 34V28', M, 3); },
    'brand-lab': function (c) { return l('M20 40H80C88 52 88 82 78 98Q76 100 72 100H28Q24 100 22 98C12 82 12 52 20 40Z', '#e0a92e', 2.4) + l('M14 40L20 28H80L86 40L78 36L70 43L60 37L50 44L40 37L30 43L22 36Z', '#d9693f', 2.2) + l('M24 28C24 14 76 14 76 28Z', '#e8835a', 2.2) + net('M20 29H80', K, 3.4) + net('M50 29C40 20 34 26 50 29C66 26 60 20 50 29', K, 2.4) + l('M28 54Q28 50 32 50H68Q72 50 72 54V84Q72 88 68 88H32Q28 88 28 84Z', K, 2) + l('M38 80C36 64 48 56 62 57C63 72 54 82 38 80Z', '#2f8a58', 1.8) + net('M36 83L58 61', K, 1.8); },
    chansonia: function (c) { return net('M36 82V20L80 10V72', M, 6) + net('M36 82V20L80 10V72', c[2], 3) + l('M36 18L80 8V24L36 34Z', H, 2) + '<g transform="rotate(-18 26 84)"><ellipse cx="26" cy="84" rx="15" ry="11" fill="' + c[2] + '" stroke="' + M + '" stroke-width="2.4"/></g><g transform="rotate(-18 70 74)"><ellipse cx="70" cy="74" rx="15" ry="11" fill="' + c[1] + '" stroke="' + M + '" stroke-width="2.4"/></g>' + net('M18 82Q22 77 28 77M62 72Q66 67 72 67', K, 2); },
    wct: function (c) { return l('M30 100C32 90 68 90 70 100Z', c[0], 2.2) + net('M50 94V64', M, 4.5) + net('M24 40C24 74 76 74 76 40', M, 5) + net('M24 40C24 74 76 74 76 40', c[2], 2.4) + l('M34 26C34 4 66 4 66 26V42C66 64 34 64 34 42Z', H, 2.4) + net('M36 22H64M35 32H65M36 42H64', K, 2) + l('M84 14l3 7l8 1l-6 5l2 8l-7 -4l-7 4l2 -8l-6 -5l8 -1z', '#ffd27a', 1.6); }
  };
  // [lớp trước Hương?, trái %, rộng %, cao %, hình(khung 0..100 hoặc rộng), chân %]
  function boGiay(i) {
    var n = ma[i], c = GIAY[ds[i].getAttribute('data-nhom')] || GIAY.nc;
    function doi(w, h, trong) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none">' + trong + '</svg>'; }
    function song(f, m, x) { var d = 'M0 44V26C20 8 38 8 56 22S96 40 118 22S160 4 182 20S226 40 246 20S286 6 300 22V44C240 66 60 66 0 44Z', h = ''; for (var k = 0; k < 11; k++) h += net('M' + (8 + k * 26 + x) + ' ' + (44 + 9 * Math.sin((k + .8) / 11.6 * 3.14)).toFixed(1) + 'q7 -8 14 0', m, 2.6); return doi(300, 60, l(d, f, 2) + net('M2 26C20 10 38 10 56 24S96 42 118 24S160 6 182 22S226 42 246 22S286 8 298 23', 'rgba(255,246,224,.75)', 1.8) + h); }
    function doiNui(f, m) { return doi(160, 70, l('M0 70C20 30 50 4 84 4C118 4 146 34 160 70Z', f, 2) + net('M12 56C32 26 56 8 84 8', 'rgba(255,246,224,.6)', 1.8) + [30, 58, 86, 114].map(function (x, k) { return net('M' + x + ' ' + (58 - (k % 2) * 14) + 'q8 -10 16 0', m, 2.4); }).join('')); }
    var la = '<ellipse cx="50" cy="42" rx="46" ry="11" fill="#5f9b62" stroke="' + M + '" stroke-width="1.8"/>' + net('M50 42L18 36M50 42L82 36M50 42V52', '#a9cf8f', 1.8);
    return [[0, 4, 42, 15, doiNui(c[0], c[1]), 6], [0, 54, 44, 17, doiNui(c[0], c[1]), 6], [0, 26, 48, 12, doiNui(c[1], c[2]), 6],
      [2, 1, 23, 23, doi(100, 102, HINH[n] ? HINH[n](c)   : sen(50, 98, 1.3)), 8.5], [1, -3, 106, 13, song(c[1], c[2], 0), 0], [1, 40, 20, 11, doi(100, 56, la + sen(50, 44, .72)), 0], [1, -3, 106, 8, song(c[2], K, 12), -3]];
  }
  function datGiay(i) {
    var hai = lop.querySelectorAll('.cb-giay'); hai[0].textContent = hai[1].textContent = ''; S.giay = boGiay(i).map(function (g, k) {
      var e = document.createElement('div'), x = g[0] === 2 ? (S.ben > 0 ? g[1] : 100 - g[1] - g[2]) : g[1]; e.innerHTML = g[4];
      e.style.cssText = 'left:' + x + '%;width:' + g[2] + '%;height:' + S.W * g[3] / 100 + 'px;bottom:' + S.W * g[5] / 100 + 'px'; hai[g[0] === 1 ? 1 : 0].appendChild(e);
      return { e: e, p: 0, v: 0, d: 0, w: 1, x: k };
    }); veGiay(0);
  }
  function gapGiay(len, tre) { (S.giay || []).forEach(function (g) { hen(tre + (len ? g.x : 6 - g.x) * (len ? .07 : .03), .01, function () { g.d = len; if (!len && g.v > -1) g.v = 1.2; }, em); }); }
  function veGiay(dt) {   // lò xo bản lề: dựng nảy quá 12% rồi rung nhẹ, gập êm hơn
    (S.giay || []).forEach(function (g) {
      for (var n = 0; n < 3 && dt; n++) { var h = dt / 3, k = g.d ? 82 : 60; g.v += ((g.d - g.p) * k - g.v * (g.d ? 9.2 : 11.5)) * h; g.p = Math.max(0, g.p + g.v * h); }
      g.e.style.visibility = g.p < .03 ? 'hidden' : ''; g.e.style.transform = 'perspective(' + S.W * 2.2 + 'px) rotateX(' + ((g.p - 1) * 90 + (g.p > .9 ? Math.sin(S.T * 1.1 + g.x) * .9 : 0)).toFixed(2) + 'deg)';
    });
  }

  function t(vi, en, fr) { return '<span class="lang-vi">' + vi + '</span><span class="lang-en">' + en + '</span><span class="lang-fr">' + fr + '</span>'; }
  function em(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
  function vao(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function nay(x) { var c = 1.35; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }   // tới nơi thì dôi ra một chút rồi về
  function tron(a, b, e) { return a + (b - a) * e; }

  /* ---------- dựng khung ---------- */
  var lop, bong, cv, gl, ch, dn, vet, dk, S = null, dungSan = false;
  function dung() {
    dungSan = true;
    lop = document.createElement('div'); lop.className = 'cb'; lop.hidden = true;
    lop.innerHTML = '<i class="cb-bong"></i><div class="cb-vet"></div><canvas class="cb-cau" aria-hidden="true"></canvas><div class="cb-giay" aria-hidden="true"></div><div class="cb-huong"><img class="d-dung" alt="" decoding="async">' + Object.keys(BAY).map(function (k) { return '<img class="d-' + k + '" alt="" decoding="async" src="' + P + k + '-v1.webp">'; }).join('') + '</div><div class="cb-giay" aria-hidden="true"></div>' +
      '<div class="cb-dk" role="group"><button type="button" class="cb-truoc"><span class="sr-only">' + t('Ứng dụng trước', 'Previous app', 'Application précédente') + '</span></button>' +
      '<button type="button" class="cb-ve"><i></i>' + t('Quỹ đạo', 'Orbits', 'Orbites') + '</button>' +
      '<button type="button" class="cb-sau"><span class="sr-only">' + t('Ứng dụng kế', 'Next app', 'Application suivante') + '</span></button></div>';
    khung.appendChild(lop);
    bong = lop.querySelector('.cb-bong'); cv = lop.querySelector('canvas'); ch = lop.querySelector('.cb-huong'); vet = lop.querySelector('.cb-vet'); dk = lop.querySelector('.cb-dk');
    dn = {}; [].forEach.call(ch.children, function (g) { dn[g.className.slice(2)] = g; });
    dn.dung.addEventListener('error', function () { var c = chi.getAttribute('src'); if (dn.dung.getAttribute('src') !== c) { dn.dung.src = c; if (S) xep(dn.dung); } });
    if (!moGL()) { lop.remove(); lop = null; return false; }
    dk.querySelector('.cb-truoc').addEventListener('click', function () { sang(-1); });
    dk.querySelector('.cb-sau').addEventListener('click', function () { sang(1); });
    dk.querySelector('.cb-ve').addEventListener('click', ve);
    lop.addEventListener('keydown', function (e) { if (e.key === 'Escape') ve(); else if (e.key === 'ArrowRight') sang(1); else if (e.key === 'ArrowLeft') sang(-1); else return; e.preventDefault(); });
    cv.addEventListener('pointerdown', function (e) { if (!S || S.ban) return; S.keo = { x: e.clientX, p: S.xoay }; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.addEventListener('pointermove', function (e) { if (S && S.keo) { var m = (S.keo.x - e.clientX) / (S.R * 2), n = S.keo.p + m; S.da = n - S.xoay; S.xoay = Math.max(-1.25, Math.min(1.25, n)); S.nghi = 0; } });
    ['pointerup', 'pointercancel'].forEach(function (k) { cv.addEventListener(k, function () { if (S) S.keo = null; }); });
    cv.addEventListener('webglcontextlost', function () { if (S) xong(); lop.remove(); lop = null; });
    return true;
  }

  /* ---------- quả cầu thủy tinh ---------- */
  var u = {}, anh = {};
  function moGL() {
    gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return false;
    var vs = 'attribute vec2 a;varying vec2 p;void main(){p=a;gl_Position=vec4(a,0.,1.);}';
    var fs = 'precision highp float;varying vec2 p;uniform sampler2D A,B;uniform vec4 ka,kb;uniform float tr,xo,px,T,huong;uniform vec3 mau;uniform vec2 cr;' +
      // k = (tỉ lệ ngang/cao, tâm ngang, biên xoay, phóng)
      'vec3 lay(sampler2D s,vec4 k,vec2 q){vec2 v=vec2(k.y+k.z*xo+q.x*.5*k.w/k.x,.5-q.y*.5*k.w);v=1.-abs(1.-mod(v,2.));return texture2D(s,v).rgb;}' +
      'vec3 canh(sampler2D s,vec4 k,vec2 q,float r){float c=.012*pow(r,5.);return vec3(lay(s,k,q*(1.-c)).r,lay(s,k,q).g,lay(s,k,q*(1.+c)).b);}' +
      'void main(){float r=length(p);if(r>1.){gl_FragColor=vec4(0.);return;}float z=sqrt(1.-r*r);' +
      'float g=(1.-r)*(1.-r)*5.2*sin(tr*3.14159)*huong;vec2 q=mat2(cos(g),sin(g),-sin(g),cos(g))*p;' +          // cảnh cuộn xoáy khi đổi ứng dụng
      'q*=.74+.26*pow(r,5.);q+=cr*.05*z;q.y+=.004*sin(q.x*9.+T*1.3)*(1.-r);' +
      'float m=smoothstep(0.,.22,tr*1.24-(.5+.5*p.x*huong)*.62-.4*r*r);' +
      'vec3 c=mix(canh(A,ka,q,r),canh(B,kb,q,r),m);' +
      'c*=.97+.1*p.y+.05*z;c*=1.-.5*pow(smoothstep(.25,1.12,length(p-vec2(-.34,.36))*.72),2.);' +               // khối: sáng trên trái, tối dưới phải
      'float vien=pow(1.-z,2.4);c=mix(c,mau*(.72+.5*max(0.,dot(normalize(vec3(p,z)),normalize(vec3(-.4,.8,.3))))),vien*.62);' +
      'vec2 h=p-vec2(-.42,.56)-cr*.05;h=mat2(.8,.6,-.6,.8)*h;float l=smoothstep(.055,.0,abs(length(h*vec2(1.,2.5))-.2)-.02);' +
      'float cung=smoothstep(.86,.9,r)*smoothstep(.965,.93,r)*smoothstep(.45,.98,dot(p/r,vec2(-.62,.78)));' +      // vệt sáng cong sát mép kính
      'float cung2=smoothstep(.88,.92,r)*smoothstep(.97,.94,r)*smoothstep(.8,1.,dot(p/r,vec2(.62,-.78)));' +
      'float dom=smoothstep(.075,.03,length((p-vec2(-.47,.6)-cr*.06)*vec2(1.,1.35)));' +
      'c+=cung*.55+cung2*.28*mau+dom*.75+l*0.;' +
      'float a=smoothstep(1.,1.-px*2.2,r);gl_FragColor=vec4(c*a,a);}';
    function sh(k, s) { var o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { if (window.console) console.warn('Chuyến bay:', gl.getProgramInfoLog(pr)); return false; }
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    ['A', 'B', 'ka', 'kb', 'tr', 'xo', 'px', 'T', 'huong', 'mau', 'cr'].forEach(function (k) { u[k] = gl.getUniformLocation(pr, k); });
    gl.uniform1i(u.A, 0); gl.uniform1i(u.B, 1);
    return true;
  }
  function tex(img) {
    var x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); return x;
  }
  // cảnh của ứng dụng i: có ngay ảnh hành tinh, tranh lớn về thì thay
  function canh(i) {
    var n = ma[i], c = anh[n]; if (c) return c;
    var nho = ds[i].querySelector('img'); c = anh[n] = { tex: null, k: [1, .5, 0, 1], xong: false };
    if (nho.complete && nho.naturalWidth) c.tex = tex(nho);
    var m = new Image(); m.decoding = 'async';
    m.onload = function () {
      if (!lop || gl.isContextLost()) return;
      var r = m.naturalWidth / m.naturalHeight, x = DANG[n] ? DANG[n][1] : .5, nua = .5 / r, bien = Math.max(0, .5 - nua);
      x = Math.max(nua, Math.min(1 - nua, x)); if (c.tex) gl.deleteTexture(c.tex);
      c.tex = tex(m); c.k = [r, x, Math.min(bien, Math.max(x - nua, 1 - nua - x)), 1]; c.min = nua; c.xong = true;
    };
    m.src = A + 'xuong/canh-' + n + '.webp';
    var d = new Image(); d.src = P + dang(i) + '-v2.webp';
    return c;
  }
  function dang(i) { return (DANG[ma[i]] || ['vay-chao'])[0]; }

  /* ---------- thời gian ---------- */
  function hen(tre, dai, f, e, xongRoi) { S.viec.push({ t: -tre, d: dai, f: f, e: e || vao, x: xongRoi }); }
  function buoc(dt) {
    var s = S; if (!s) return; s.T += dt; s.nghi += dt;
    var cu = s.viec, them = []; s.viec = [];   // việc mới hẹn trong lúc chạy (chấm đất sét) vào danh sách của nhịp sau
    cu.forEach(function (v) { v.t += dt; if (v.t < 0) { s.viec.push(v); return; } var k = Math.min(1, v.t / v.d); v.f(v.e(k), k); if (k < 1) s.viec.push(v); else if (v.x) them.push(v); });
    them.forEach(function (v) { if (S === s) v.x(); });
    if (S !== s) return;
    if (!s.keo) { s.xoay += s.da; s.da *= Math.pow(.02, dt); if (s.nghi > 2.4) s.xoay += (.42 * Math.sin(s.T * .4) - s.xoay) * Math.min(1, dt * .8); else s.xoay = Math.max(-1, Math.min(1, s.xoay)); }
    s.cr[0] += (s.tro[0] - s.cr[0]) * Math.min(1, dt * 5); s.cr[1] += (s.tro[1] - s.cr[1]) * Math.min(1, dt * 5);
    if (s.h.muon && s.h.muon !== s.h.dang) dang1(s.h.muon);
    veGiay(dt); ve1();
  }
  function ve1() {
    var s = S, n = s.b || s.a, c = 1, k;
    var x = tron(s.goc.x, s.cx, s.mo), y = tron(s.goc.y, s.cy, s.mo), r = Math.max(.02, tron(s.goc.r, s.R, s.mo));
    cv.style.transform = 'translate(' + (x - s.R) + 'px,' + (y - s.R) + 'px) scale(' + (r / s.R) + ')'; cv.style.opacity = s.hien;
    bong.style.transform = 'translate(' + (x - s.R * 1.35) + 'px,' + (y - s.R * 1.35) + 'px) scale(' + (r / s.R) + ')'; bong.style.opacity = s.hien * em(s.mo);
    if (s.a.tex && n.tex) {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, s.a.tex); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, n.tex);
      gl.uniform4fv(u.ka, s.a.k); gl.uniform4fv(u.kb, n.k); gl.uniform1f(u.tr, s.b ? s.doi : s.xoay0); gl.uniform1f(u.xo, s.xoay); gl.uniform1f(u.px, 1 / (cv.width / 2)); gl.uniform1f(u.T, s.T);
      gl.uniform1f(u.huong, s.chieu); gl.uniform3fv(u.mau, s.mau); gl.uniform2fv(u.cr, s.cr); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    // Hương: gốc tọa độ là hông; đứng thì thở nhẹ quanh bàn chân, ở giữa quỹ đạo thì bồng bềnh
    var h = s.h, cao = s.caoGoc * h.c, tho = h.dat ? 1 + .006 * Math.sin(s.T * 2.1) : 1, nen = h.nen * tho, chan = cao * (1 - HONG);
    var ny = h.dat ? (1 - nen) * chan : h.troi * Math.sin(s.T * 1.7) * s.W * .006;
    ch.style.transform = 'translate(' + h.x.toFixed(2) + 'px,' + (h.y + ny).toFixed(2) + 'px) rotate(' + h.q.toFixed(2) + 'deg) scale(' + (h.lat * h.c / Math.sqrt(nen)).toFixed(4) + ',' + (h.c * nen).toFixed(4) + ')';
  }

  /* ---------- đường bay ---------- */
  function cham(x, y, k) {   // vệt chấm đất sét như trong tranh «Quỹ đạo»
    var e = document.createElement('i'), c = S.W * (.012 + .012 * ((k * 7) % 5) / 4); e.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + c + 'px;height:' + c + 'px'; vet.appendChild(e);
    hen(.55, .7, function (v) { e.style.opacity = 1 - v; e.style.transform = 'translate(-50%,-50%) translateY(' + v * 10 + 'px) scale(' + (1 - .5 * v) + ')'; }, em, function () { e.remove(); });
  }
  // đổi dáng: dáng mới hiện lên trên dáng cũ trong một chớp rồi mới cất dáng cũ, nên người không bao giờ trong suốt
  function dang1(k, nhanh) {
    var h = S.h; h.muon = k; if (h.dang === k) return; var g = dn[k], cu = dn[h.dang]; if (!g.complete || !g.naturalWidth) return;   // ảnh chưa về: buoc() gọi lại khi có
    Object.keys(dn).forEach(function (x) { if (x !== k && x !== h.dang) dn[x].style.opacity = 0; }); h.dang = k; ch.appendChild(g); g.style.opacity = 0;
    hen(0, nhanh || .05, function (e) { if (h.dang === k) g.style.opacity = e; }, function (x) { return x; }, function () { if (h.dang === k && cu) cu.style.opacity = 0; });
  }
  function xep(g) {   // đặt ảnh dáng sao cho hông trùng gốc
    var k = g.className.slice(2), b = BAY[k], H = S ? S.caoGoc : 0; if (!H) return;
    if (b) { var z = H / CAO; g.style.cssText += ';width:' + b[0] * z + 'px;height:' + b[1] * z + 'px;left:' + -b[2] * z + 'px;top:' + -b[3] * z + 'px'; }
    else { var q = /om-sen/.test(g.src) ? .74 : 1; g.style.height = H * q + 'px'; g.style.top = H * (1 - HONG - q) + 'px'; }
  }
  // đường cong trơn đi qua các mốc, đo sẵn chiều dài để tốc độ chỉ do nhịp bay quyết định
  function duong(m) {
    var o = [], n = m.length, L = 0; function g(i) { return m[Math.max(0, Math.min(n - 1, i))]; }
    for (var i = 0; i < n - 1; i++) for (var j = i ? 1 : 0; j <= 40; j++) {
      var t = j / 40, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), v = function (k) { return .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); }, x = v(0), y = v(1), q = o[o.length - 1];
      if (q) L += Math.hypot(x - q[0], y - q[1]); o.push([x, y, L]);
    }
    return function (s) { var z = s * L, lo = 0, hi = o.length - 1; while (hi - lo > 1) { var k = (lo + hi) >> 1; if (o[k][2] < z) lo = k; else hi = k; } var f = (z - o[lo][2]) / Math.max(1e-6, o[hi][2] - o[lo][2]); return { x: tron(o[lo][0], o[hi][0], f), y: tron(o[lo][1], o[hi][1], f), L: L }; };
  }
  function goc(a) { while (a > 180) a -= 360; while (a < -180) a += 360; return a; }
  /* một chuyến bay: (nhún) → bật lên → lướt → hãm lại → (đáp, nhún, đứng thẳng).
     moc: các mốc của đường bay; c1: cỡ người lúc tới; k.dat0/k.dat1: xuất phát/đáp trên mặt giấy hay lơ lửng */
  function bay(moc, c1, tre, dai, k, xongRoi) {
    var h = S.h, nhun = k.dat0 ? .2 : 0, c0 = h.c, W = S.W, xuong = 43 / CAO * S.caoGoc;
    if (k.dat0) { hen(tre, .13, function (e) { h.y = k.y0 + xuong * c0 * e; h.nen = 1 - .05 * e; }, em); hen(tre + .02, .01, function () { h.lat = h.huong = moc[1][0] < moc[0][0] ? -1 : 1; dang1('dap'); }, em); }
    hen(tre + nhun, dai, (function () {
      var d, cu = 0, so = 0, lx, ly, tr = 0, ch0 = 0, bat = false;
      return function (_, u) {
        if (!d) { var b = moc.slice(); b[0] = [h.x, h.y]; d = duong(b); lx = h.x; ly = h.y; h.dat = 0; h.troi = 0; }
        // nhịp: bật nhanh, lướt đều, về cuối chậm hẳn lại
        var p = Math.pow(u, 1.3), f = p / (p + Math.pow(1 - u, 1.6)), q = d(f), con = q.L * (1 - f), vx = q.x - lx, vy = q.y - ly, v = Math.hypot(vx, vy), dt = Math.max(1e-4, (u - tr) * dai);
        h.x = q.x; h.y = q.y; h.c = tron(c0, c1, em(f)); lx = q.x; ly = q.y; tr = u;
        if (Math.abs(vx) > v * .3 && v > .05 && con > W * .1) h.huong = vx < 0 ? -1 : 1;
        h.lat += (h.huong - h.lat) * (1 - Math.exp(-dt * 26));
        var a = v > .02 ? Math.atan2(vy, Math.max(.0001, vx * h.huong)) * 57.3 : 0, dich = 0, di = f * q.L;
        if (di < Math.min(W * .13, q.L * .2)) { dang1('bat'); dich = goc(a + 48) * .4; h.nen = 1 + .05 * em(1 - u * 6); }
        else if (con > Math.min(W * .3, q.L * .3)) { dang1('luot'); dich = Math.max(-62, Math.min(38, goc(a + 13))); h.nen = 1; }
        else { dang1('ham', .05); dich = -9 * em(con / (W * .3)); h.nen = 1; }
        h.q += (dich * h.huong - h.q) * (1 - Math.exp(-dt * (bat ? 11 : 60))); bat = true;
        cu += v; if (cu > W * .05 && v / dt > W * .5) { cu = 0; var g = (h.q * h.huong + 167) / 57.3, r = S.caoGoc * h.c * .42; cham(q.x + Math.cos(g) * r * h.huong, q.y + Math.sin(g) * r, so++); }
        if (u === 1) { h.q = 0; h.lat = h.huong; }
      };
    })(), function (x) { return x; }, function () {
      if (!k.dat1) { h.troi = 1; dang1('dung', .06); h.lat = 1; h.nen = 1; if (xongRoi) xongRoi(); return; }
      // chạm giấy: nhún xuống rồi đứng thẳng, hai bàn chân giữ nguyên chỗ
      var y = h.y; h.dat = 1; dang1('dap', .05);
      hen(0, .34, function (_, x) { h.nen = 1 - .09 * Math.sin(Math.min(1, x * 1.5) * 3.1416) * (x < .67 ? 1 : 0) ; }, em);
      hen(.24, .05, function () { dang1('dung', .05); }, em, function () { h.lat = h.huong = 1; });
      hen(.22, .24, function (e) { h.y = y - xuong * h.c * e; h.nen = 1 + .025 * Math.sin(e * 3.1416); }, em, function () { h.nen = 1; if (xongRoi) xongRoi(); });
    });
  }
  function choDung(ben) { var c = S.W * .54 / S.caoGoc; return { x: S.cx + ben * S.W * .355, chan: S.W * .93, c: c, y: S.W * .93 - S.caoGoc * c * (1 - HONG), dap: S.W * .93 - S.caoGoc * c * (1 - HONG) + 43 / CAO * S.caoGoc * c }; }
  function tuThe(i) { dn.dung.src = i < 0 ? chi.getAttribute('src') : P + dang(i) + '-v2.webp'; xep(dn.dung); }
  function mauCua(i) { return (MAU[ds[i].getAttribute('data-nhom')] || MAU.nc).slice(); }

  function hanhTinh(e) {   // e = 0 đủ quỹ đạo, 1 dạt hết ra ngoài
    var g = S.goc; ds.forEach(function (li, j) {
      var v = S.vt[j], dx = v.x - g.x, dy = v.y - g.y, o = j === S.i ? (S.hien > 0 ? 0 : 1) : 1 - em(e * 1.5);
      li.style.transform = e || j === S.i ? 'translate(' + dx * e * .9 + 'px,' + dy * e * .9 + 'px) scale(' + (1 + .5 * e) + ')' : ''; li.style.opacity = o;
    });
    vong.style.transformOrigin = g.x + 'px ' + g.y + 'px'; vong.style.transform = 'scale(' + (1 + .8 * e) + ')'; vong.style.opacity = 1 - em(e * 1.4);
  }
  function viTri(i) { var v = S.vt[i]; return { x: v.x, y: v.y, r: v.r }; }
  function doKhung() {
    var W = khung.clientWidth, H = khung.clientHeight, g = khung.getBoundingClientRect(), tl = g.width / W || 1;
    S.W = W; S.H = H; S.cx = W * .5; S.cy = W * .45; S.R = W * .405;
    S.vt = ds.map(function (li) { var c = getComputedStyle(li), a = li.querySelector('a'); return { x: parseFloat(c.left), y: parseFloat(c.top), r: a.offsetWidth / 2 }; });
    var d = Math.min(2, window.devicePixelRatio || 1), p = Math.round(S.R * 2 * d); cv.width = cv.height = p; cv.style.width = cv.style.height = S.R * 2 + 'px'; gl.viewport(0, 0, p, p);
    bong.style.width = bong.style.height = S.R * 2.7 + 'px'; S.caoGoc = H * .32; Object.keys(dn).forEach(function (k) { xep(dn[k]); });
  }

  /* ---------- ba việc: tới, sang, về ---------- */
  function toi(a) {
    var i = ds.indexOf(a.closest('li')); if (i < 0) return false;
    if (S) return true;
    if (!dungSan && !dung()) return false; if (!lop) return false;
    khung.classList.add('dang-bay', 'da-bay'); lop.hidden = false;
    S = { i: i, T: 0, viec: [], mo: 0, hien: 0, doi: 0, xoay0: 0, xoay: 0, da: 0, nghi: 9, chieu: 1, cr: [0, 0], tro: [0, 0], ban: true, ben: 1, mau: mauCua(i) };
    window.__chuyenBay = S; doKhung(); S.goc = viTri(i); S.a = canh(i); S.b = null;
    S.h = { x: S.W * .5, y: S.H * (.315 + .32 * HONG), c: 1, q: 0, lat: 1, huong: 1, nen: 1, dat: 0, troi: 1, dang: 'dung' }; tuThe(-1); Object.keys(dn).forEach(function (k) { dn[k].style.opacity = k === 'dung' ? 1 : 0; }); chi.style.visibility = 'hidden';
    S.ben = S.goc.x < S.W * .5 - 1 ? -1 : 1;
    dk.style.opacity = 0; dk.inert = true; khung.querySelector('.ud-ht').inert = true;
    // một mạch: rời tâm, đưa tay chạm hành tinh, vượt lên trước quả cầu đang nở rồi hạ xuống cạnh nó
    var g = S.goc, b = S.ben, n = choDung(b), W = S.W;
    bay([[S.h.x, S.h.y], [g.x - b * W * .07, g.y + (g.y > S.h.y ? -.05 : .03) * W], [S.cx + b * W * .25, W * .12], [S.cx + b * W * .34, W * .36], [n.x, n.dap]], n.c, 0, 1.6, { dat1: 1 }, function () { S.ban = false; hien(); });
    hen(.9, .01, function () { tuThe(i); }, em);
    // hành tinh phồng thành quả cầu ngay khi Hương chạm tới
    hen(.42, .12, function (e) { S.hien = 1; hanhTinh(0); }, em);
    hen(.44, 1.05, function (e, k) { S.mo = nay(vao(k)); S.xoay0 = 0; hanhTinh(vao(Math.min(1, k * 1.15))); }, function (x) { return x; });
    lop.style.setProperty('--cb-mau', 'rgb(' + S.mau.map(function (v) { return Math.round(v * 255); }) + ')'); datGiay(i); gapGiay(1, .9);
    chay(); return true;
  }
  function hien() {
    dk.inert = false; if (document.activeElement === document.body) dk.querySelector('.cb-sau').focus({ preventScroll: true });   // danh sách hành tinh vừa bị khóa nên tiêu điểm phải có chỗ mới
    hen(0, .3, function (e) { dk.style.opacity = e; }, em); canh((S.i + 1) % ds.length); if (S.ban2) { var f = S.ban2; S.ban2 = null; f(); } }
  function sang(d) {
    if (!S || S.ban) { if (S) S.ban2 = function () { sang(d); }; return; }
    var j = (S.i + d + ds.length) % ds.length, m0 = S.mau.slice(), m1 = mauCua(j); S.ban = true; S.chieu = S.ben; S.b = canh(j); S.doi = 0; S.i = j; S.ben = -S.ben;
    if (window.XUONG) XUONG.chon(ds[j].querySelector('a'));
    var n = choDung(S.ben), W = S.W, x0 = S.h.x;
    bay([[x0, S.h.y], [tron(x0, S.cx, .22), W * .3], [S.cx, W * .1], [tron(S.cx, n.x, .82), W * .27], [n.x, n.dap]], n.c, 0, 1.5, { dat0: 1, dat1: 1, y0: S.h.y }, function () { S.ban = false; canh((j + d + ds.length) % ds.length); if (S.ban2) { var f = S.ban2; S.ban2 = null; f(); } });
    gapGiay(0, .2); hen(.7, .05, function () { tuThe(j); }, em, function () { datGiay(j); gapGiay(1, .1); });
    hen(.4, .95, function (e, k) { S.doi = k; S.xoay *= 1 - k * .3; S.mau = m0.map(function (v, z) { return tron(v, m1[z], e); }); }, em, function () { S.a = S.b; S.b = null; S.doi = 0; });
  }
  function ve() {
    if (!S || S.ban) { if (S) S.ban2 = ve; return; }
    S.ban = true; S.goc = viTri(S.i); dk.inert = true; gapGiay(0, .2); hen(0, .2, function (e) { dk.style.opacity = 1 - e; }, em);
    hen(.35, .8, function (e, k) { S.mo = 1 - vao(k); hanhTinh(1 - vao(k)); }, em);
    var W = S.W, b = S.ben; bay([[S.h.x, S.h.y], [S.cx + b * W * .32, W * .42], [S.cx + b * W * .17, W * .28], [W * .5, S.H * (.315 + .32 * HONG)]], 1, 0, 1.15, { dat0: 1, y0: S.h.y }, function () { hen(.12, .01, function () {}, em, xong); });
    hen(.6, .05, function () { tuThe(-1); }, em);
  }
  function xong() {
    var i = S.i; S = null; window.__chuyenBay = null; cancelAnimationFrame(rq); rq = 0; vet.textContent = ''; [].forEach.call(lop.querySelectorAll('.cb-giay'), function (g) { g.textContent = ''; }); lop.hidden = true; khung.classList.remove('dang-bay'); chi.style.visibility = '';
    ds.forEach(function (li) { li.style.transform = li.style.opacity = ''; }); vong.style.transform = vong.style.opacity = vong.style.transformOrigin = '';
    khung.querySelector('.ud-ht').inert = false; if (lop.contains(document.activeElement) || document.activeElement === document.body) ds[i].querySelector('a').focus({ preventScroll: true });
  }

  /* ---------- nhịp vẽ: chỉ chạy khi khung đang hiện ---------- */
  var rq = 0, truoc = 0, thay = true, tay = false;
  function chay() { if (!rq && S && thay && !document.hidden && !tay) { truoc = performance.now(); rq = requestAnimationFrame(nhip); } }
  function nhip(n) { rq = 0; if (!S || tay) return; var dt = Math.min(.05, (n - truoc) / 1000); truoc = n; buoc(dt); if (S && thay && !document.hidden) rq = requestAnimationFrame(nhip); }
  if (window.IntersectionObserver) new IntersectionObserver(function (v) { thay = v[0].isIntersecting; chay(); }).observe(khung);
  document.addEventListener('visibilitychange', chay);
  addEventListener('resize', function () { if (!S || khung.clientWidth === S.W) return; if (S.ban) { xong(); return; } doKhung(); S.goc = viTri(S.i); var c = choDung(S.ben); S.h.x = c.x; S.h.y = c.y; S.h.c = c.c; tuThe(S.i); datGiay(S.i); S.giay.forEach(function (g) { g.p = g.d = 1; }); veGiay(0); ve1(); });
  khung.addEventListener('pointermove', function (e) { if (!S || e.pointerType === 'touch') return; var g = khung.getBoundingClientRect(); S.tro = [((e.clientX - g.left) / g.width - .5) * 2, -((e.clientY - g.top) / g.height - .45) * 2]; });

  (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(function () { Object.keys(BAY).forEach(function (k) { new Image().src = P + k + '-v1.webp'; }); });

  window.CHUYEN_BAY = { toi: toi, sang: sang, ve: ve, tua: function (s) { tay = true; cancelAnimationFrame(rq); rq = 0; for (var i = 0; i < s * 60 - .001; i++) buoc(1 / 60); }, tha: function () { tay = false; chay(); } };
})();
