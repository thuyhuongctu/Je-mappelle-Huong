/* ============================================================
   HỒI 3 (18/12/2026, docs/vu-tru-3d/cau-chuyen-song-ngan.md): hai canvas đất sét ở section#quy-dao của trang chủ.
     #qd-hocong · Nhiều quỹ đạo cho một câu hỏi: ba dạng đường cong ĐÃ CÔNG BỐ (chữ U ngược, chữ U, ba giai đoạn).
       Chỉ là hình dạng: biên độ và vị trí đỉnh chọn cho dễ nhìn, không lấy từ ước lượng nào.
     #qd-khien · Lá chắn số: hai ống vẽ từ hệ số Bảng 2 của Do & Phan (2026), năng suất tương đối = exp(β·x).
   Chữ trên canvas đọc thứ tiếng ngay lúc vẽ (vi/en/fr), đổi tiếng thì vẽ lại. Chỉ vẽ canvas đang hiện; giảm chuyển động:
   vẽ khung tĩnh, không lăn hạt. Hạt và ống đất sét cùng cách vẽ với ben-song.js (bản thử design-demos/vutru-song-ngan.html).
   ============================================================ */
(function () {
  'use strict';
  var sec = document.getElementById('quy-dao');
  var hc = document.getElementById('qd-hocong'), kh = document.getElementById('qd-khien');
  if (!sec || !hc || !kh || !hc.getContext) return;
  var giam = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  function NG() { var l = (document.documentElement.lang || 'en').slice(0, 2); return l === 'vi' || l === 'fr' ? l : 'en'; }
  function T(o) { return typeof o === 'string' ? o : (o[NG()] || o.en); }
  function rng(h) { return function () { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; }; }

  /* ---------- Đất sét: hạt vẽ sẵn ra canvas phụ, ống có bóng đổ, thân tối, thân sáng, vệt bóng loáng ---------- */
  function toi(hex, k) {
    var n = parseInt(hex.slice(1), 16);
    function f(v) { var x = Math.round(v * k).toString(16); return x.length < 2 ? '0' + x : x; }
    return '#' + f(n >> 16 & 255) + f(n >> 8 & 255) + f(n & 255);
  }
  var HAT = {}, HR = 24, HL = 4;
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
  function veHat(g, x, y, r, mau) { var c = toHat(mau), k = r / HR, o = (HR + HL) * k; g.drawImage(c, x - o, y - o, c.width * k, c.height * k); }
  function veOng(g, pts, rong, mau, mo) {
    g.save(); g.lineCap = g.lineJoin = 'round'; g.globalAlpha = mo;
    function net(dy, w, c) { g.strokeStyle = c; g.lineWidth = w; g.beginPath();
      for (var i = 0; i < pts.length; i++) { if (i) g.lineTo(pts[i][0], pts[i][1] + dy); else g.moveTo(pts[i][0], pts[i][1] + dy); } g.stroke(); }
    net(rong * 0.45, rong, 'rgba(0,0,0,.4)');
    net(0, rong, toi(mau, 0.62));
    net(-rong * 0.08, rong * 0.72, mau);
    net(-rong * 0.24, rong * 0.22, 'rgba(255,248,235,.55)');
    g.restore();
  }
  var MAU_SAO = ['#f6f1e7', '#e3b46b', '#cfe3ff', '#f3c9b8'];
  var FONT = '"Be Vietnam Pro",system-ui,sans-serif';
  function coKhung(cv, o) {
    var w = Math.round(cv.clientWidth), h = Math.round(cv.clientHeight);
    if (w !== o.W || h !== o.H) { o.W = w; o.H = h; cv.width = Math.max(1, w * DPR); cv.height = Math.max(1, h * DPR); }
    o.g.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  // chom-sao.js (hồi 4–5) dùng lại đúng bộ đất sét này, khỏi chép hai bản; nạp sau tệp này (cùng defer, giữ thứ tự)
  window.datSet = { NG: NG, T: T, rng: rng, toi: toi, veHat: veHat, veOng: veOng, coKhung: coKhung, MAU_SAO: MAU_SAO, FONT: FONT, giam: giam };

  /* ---------- Nhiều quỹ đạo cho một câu hỏi ---------- */
  var DANG = [
    { ten: { vi: 'Chữ U ngược', en: 'Inverted U', fr: 'U inversé' }, mau: '#e08055', nguon: 'Hitt et al., 1997',
      f: function (x) { return 1 - 4 * (x - 0.5) * (x - 0.5); },
      mo: { vi: 'Hiệu quả tăng khi bắt đầu ra nước ngoài, đạt đỉnh, rồi giảm khi chi phí điều phối vượt lợi ích.',
            en: 'Performance rises as the firm first goes abroad, peaks, then falls once coordination costs outweigh the gains.',
            fr: 'La performance augmente avec les premiers pas à l’étranger, atteint un pic, puis baisse quand les coûts de coordination dépassent les gains.' } },
    { ten: { vi: 'Chữ U', en: 'U shape', fr: 'En U' }, mau: '#7fd1db', nguon: 'Ruigrok & Wagner, 2003',
      f: function (x) { return 4 * (x - 0.5) * (x - 0.5); },
      mo: { vi: 'Giai đoạn đầu chịu chi phí học hỏi nên hiệu quả giảm; tích luỹ đủ kinh nghiệm thì hiệu quả tăng trở lại.',
            en: 'Early on, learning costs pull performance down; with enough experience it rises again.',
            fr: 'Au début, les coûts d’apprentissage font baisser la performance ; avec assez d’expérience, elle remonte.' } },
    { ten: { vi: 'Ba giai đoạn', en: 'Three stages', fr: 'Trois étapes' }, mau: '#e3b46b', nguon: 'Contractor et al., 2003; Lu & Beamish, 2004',
      f: function (x) { return 0.4 * x - 0.5 * Math.sin(2 * Math.PI * 0.9 * x); },   // giảm - tăng - giảm
      mo: { vi: 'Giảm lúc mới ra đi, tăng ở giai đoạn giữa, rồi chững hoặc giảm khi mở rộng quá mức.',
            en: 'It falls at first, rises in the middle stage, then levels off or falls with over-expansion.',
            fr: 'Elle baisse au départ, monte à l’étape intermédiaire, puis stagne ou baisse en cas d’expansion excessive.' } }
  ];
  // chuẩn hoá mỗi đường về [0,1] theo chính nó để ba dạng cùng một khung
  DANG.forEach(function (d) {
    var lo = Infinity, hi = -Infinity;
    for (var x = 0; x <= 1.0001; x += 0.01) { var y = d.f(x); if (y < lo) lo = y; if (y > hi) hi = y; }
    d.y = function (x) { return (d.f(x) - lo) / (hi - lo); };
  });
  var CHU_HC = {
    nhom: { vi: 'Chọn dạng quỹ đạo', en: 'Choose an orbit shape', fr: 'Choisir une forme d’orbite' },
    nhan: { vi: 'Ba đường cong nặn bằng đất sét: trục ngang là mức độ quốc tế hóa, trục dọc là hiệu quả hoạt động kinh doanh. Đang chọn: ',
            en: 'Three clay curves: the horizontal axis is the degree of internationalization, the vertical axis is firm performance. Selected: ',
            fr: 'Trois courbes en argile : l’axe horizontal est le degré d’internationalisation, l’axe vertical la performance de l’entreprise. Sélection : ' },
    ben: { vi: 'Bến nhà', en: 'Home shore', fr: 'Rive natale' },
    the: { vi: 'Thị trường thế giới', en: 'World markets', fr: 'Marchés mondiaux' },
    ngang: { vi: 'Mức độ quốc tế hóa →', en: 'Degree of internationalization →', fr: 'Degré d’internationalisation →' },
    doc: { vi: 'Hiệu quả hoạt động →', en: 'Performance →', fr: 'Performance →' }
  };
  var oNhom = sec.querySelector('.qd-nhom'), moTa = document.getElementById('qd-mo-ta'), chon = 0;
  var A = { g: hc.getContext('2d'), W: 0, H: 0 };
  DANG.forEach(function (d, i) {
    var b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--mau', d.mau);
    b.addEventListener('click', function () { chon = i; chuHC(); veHC(performance.now()); });
    oNhom.appendChild(b);
  });
  function chuHC() {
    oNhom.setAttribute('aria-label', T(CHU_HC.nhom));
    Array.prototype.forEach.call(oNhom.children, function (b, i) { b.textContent = T(DANG[i].ten); b.setAttribute('aria-pressed', String(i === chon)); });
    var d = DANG[chon], t = document.createElement('b');
    t.textContent = T(d.ten) + ' (' + d.nguon + '). ';
    moTa.replaceChildren(t, T(d.mo));
    hc.setAttribute('aria-label', T(CHU_HC.nhan) + T(d.ten) + ' (' + d.nguon + ').');
  }
  function veHC(t) {
    coKhung(hc, A);
    var g = A.g, W = A.W, H = A.H, L = 40, R = 24, Tp = 34, B = 46, w = W - L - R, h = H - Tp - B;
    function X(x) { return L + x * w; } function Y(y) { return Tp + (1 - y) * h; }
    g.fillStyle = '#1d171d'; g.fillRect(0, 0, W, H);
    var r = rng(11);
    for (var i = 0; i < 40; i++) { g.globalAlpha = 0.25; veHat(g, r() * W, r() * H, 0.8 + r() * 1.4, MAU_SAO[i % 4]); }
    g.globalAlpha = 1;
    g.fillStyle = '#c8bdb0'; g.font = '12px ' + FONT;
    g.textAlign = 'left'; g.fillText(T(CHU_HC.ben), L, H - B + 24);
    g.textAlign = 'right'; g.fillText(T(CHU_HC.the), L + w, H - B + 24);
    g.textAlign = 'center'; g.fillText(T(CHU_HC.ngang), L + w / 2, H - 8);
    g.save(); g.translate(16, Tp + h / 2); g.rotate(-Math.PI / 2); g.fillText(T(CHU_HC.doc), 0, 0); g.restore();
    function diem(d) { var p = []; for (var x = 0; x <= 1.0001; x += 0.02) p.push([X(x), Y(d.y(x))]); return p; }
    DANG.forEach(function (d, k) { if (k !== chon) veOng(g, diem(d), 4, d.mau, 0.28); });
    var d = DANG[chon];
    veOng(g, diem(d), 11, d.mau, 1);
    // một hạt «doanh nghiệp» lăn dọc quỹ đạo, từ bến nhà ra thế giới
    var u = giam ? 0.08 : ((t / 5200) % 1);
    veHat(g, X(u), Y(d.y(u)) - 10, 7, '#f6f1e7');
  }

  /* ---------- Lá chắn số ---------- */
  // Bảng 2 (Do & Phan, 2026), mô hình log năng suất: trở ngại −0,133; trở ngại × công nghệ +0,110.
  // Chưa ứng dụng β = −0,133 (−12,5%/bậc); đã ứng dụng β = −0,023 (−2,3%/bậc). Vẽ trong khoảng 0–2 của thang 0–4.
  var B_CHUA = -0.133, B_DA = -0.133 + 0.110, X_MAX = 2;
  var CHU_KH = {
    ngang: { vi: 'Mức trở ngại thể chế (thang 0–4) →', en: 'Institutional obstacles (0–4 scale) →', fr: 'Obstacles institutionnels (échelle 0–4) →' },
    nhan: { vi: 'Hai ống đất sét: năng suất tương đối giảm khi trở ngại thể chế tăng. Ở mức trở ngại 2, doanh nghiệp chưa ứng dụng công nghệ giảm khoảng {a}, doanh nghiệp đã ứng dụng chỉ giảm khoảng {b}.',
            en: 'Two clay tubes: relative productivity falls as institutional obstacles rise. At obstacle level 2, firms without technology are about {a} lower, adopters only about {b} lower.',
            fr: 'Deux tubes d’argile : la productivité relative baisse quand les obstacles institutionnels augmentent. Au niveau 2, les entreprises sans technologie perdent environ {a}, celles qui l’ont adoptée environ {b} seulement.' }
  };
  function phanTram(v, giuDau) {   // −23,4% (vi) · −23.4% (en) · −23,4 % (fr); dấu trừ Unicode
    var l = NG(), so = Math.abs(v).toLocaleString(l === 'vi' ? 'vi-VN' : l === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return (giuDau && v < 0 ? '−' : '') + so + (l === 'fr' ? '\u00a0%' : '%');
  }
  function giam2(b) { return Math.round(1000 * (Math.exp(b * X_MAX) - 1)) / 10; }
  var K = { g: kh.getContext('2d'), W: 0, H: 0 };
  function chuKH() {
    kh.setAttribute('aria-label', T(CHU_KH.nhan).replace('{a}', phanTram(giam2(B_CHUA), false)).replace('{b}', phanTram(giam2(B_DA), false)));
  }
  function veKH(t) {
    coKhung(kh, K);
    var g = K.g, W = K.W, H = K.H, L = 48, R = 70, Tp = 70, B = 46, w = W - L - R, h = H - Tp - B, yLo = 70, yHi = 102;
    function X(x) { return L + x / X_MAX * w; } function Y(v) { return Tp + (yHi - v) / (yHi - yLo) * h; }
    g.fillStyle = '#1d171d'; g.fillRect(0, 0, W, H);
    // mây đất sét: dày dần theo mức trở ngại
    var r = rng(5), i;
    for (i = 0; i < 26; i++) {
      var u0 = Math.sqrt(r()), x0 = L + u0 * w, y0 = 18 + r() * 36, rk = 6 + u0 * 16;
      g.globalAlpha = 0.25 + 0.55 * u0;
      veHat(g, x0 - rk * 0.7, y0 + 4, rk * 0.7, '#8a7f8c'); veHat(g, x0, y0, rk, '#8a7f8c'); veHat(g, x0 + rk * 0.75, y0 + 3, rk * 0.75, '#8a7f8c');
    }
    g.globalAlpha = 1;
    g.fillStyle = '#c8bdb0'; g.font = '12px ' + FONT; g.textAlign = 'center';
    [0, 1, 2].forEach(function (v) { g.fillText(String(v), X(v), H - B + 22); });
    g.fillText(T(CHU_KH.ngang), L + w / 2, H - 8);
    g.textAlign = 'right';
    [100, 90, 80].forEach(function (v) {
      g.fillStyle = '#c8bdb0'; g.fillText(v + (NG() === 'fr' ? '\u00a0%' : '%'), L - 8, Y(v) + 4);
      g.strokeStyle = 'rgba(226,216,199,.12)'; g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(L + w, Y(v)); g.stroke();
    });
    function duong(b) { var p = []; for (var x = 0; x <= X_MAX + 1e-9; x += X_MAX / 40) p.push([X(x), Y(100 * Math.exp(b * x))]); return p; }
    veOng(g, duong(B_CHUA), 10, '#a89a8c', 1);
    veOng(g, duong(B_DA), 10, '#7fd1db', 1);
    g.textAlign = 'left'; g.font = '600 13px ' + FONT;
    g.fillStyle = '#d9cec2'; g.fillText(phanTram(giam2(B_CHUA), true), X(X_MAX) + 10, Y(100 * Math.exp(B_CHUA * X_MAX)) + 4);
    g.fillStyle = '#7fd1db'; g.fillText(phanTram(giam2(B_DA), true), X(X_MAX) + 10, Y(100 * Math.exp(B_DA * X_MAX)) + 4);
    // hai hạt doanh nghiệp bay qua mây; hạt đã ứng dụng công nghệ có khiên đất sét trong suốt
    var u = giam ? 0.5 : ((t / 6000) % 1), x = u * X_MAX, x1 = X(x);
    var y1 = Y(100 * Math.exp(B_CHUA * x)) - 10, y2 = Y(100 * Math.exp(B_DA * x)) - 10;
    veHat(g, x1, y1, 7, '#f6f1e7');
    veHat(g, x1, y2, 7, '#f6f1e7');
    var kg = g.createRadialGradient(x1 - 5, y2 - 6, 2, x1, y2, 17);
    kg.addColorStop(0, 'rgba(207,240,245,.45)'); kg.addColorStop(1, 'rgba(127,209,219,.12)');
    g.fillStyle = kg; g.beginPath(); g.arc(x1, y2, 17, 0, 6.283); g.fill();
    g.strokeStyle = 'rgba(207,240,245,.7)'; g.lineWidth = 2; g.beginPath(); g.arc(x1, y2, 17, -2.6, -0.6); g.stroke();
  }

  /* ---------- Vòng lặp: chỉ vẽ canvas đang hiện ---------- */
  var hienHC = false, hienKH = false, raf = 0;
  function khung(t) {
    raf = 0;
    if (document.hidden || !(hienHC || hienKH)) return;
    if (hienHC) veHC(t);
    if (hienKH) veKH(t);
    raf = requestAnimationFrame(khung);
  }
  function chay() { if (!giam && !raf) raf = requestAnimationFrame(khung); }
  function veTinh() { if (hc.clientWidth) veHC(0); if (kh.clientWidth) veKH(0); }   // vẽ một khung (giảm chuyển động, đổi tiếng, đổi cỡ)
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ds) {
      ds.forEach(function (e) { if (e.target === hc) hienHC = e.isIntersecting; else hienKH = e.isIntersecting; });
      if (giam) veTinh(); else chay();
    });
    io.observe(hc); io.observe(kh);
  } else { hienHC = hienKH = true; }
  function doiChu() { chuHC(); chuKH(); veTinh(); }
  new MutationObserver(doiChu).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-bang-mau', 'data-theme', 'data-bo-cuc'] });
  addEventListener('resize', veTinh);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) chay(); });
  doiChu(); chay();
})();
