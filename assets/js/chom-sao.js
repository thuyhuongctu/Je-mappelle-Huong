/* ============================================================
   HỒI 4–5 (18/12/2026, docs/vu-tru-3d/cau-chuyen-song-ngan.md): hai canvas đất sét ở section#chom-sao của trang chủ.
     #cs-phoi · Chồng phơi sáng: phân tích tổng hợp như chồng nhiều lần phơi sáng. Hạt là MÔ PHỎNG, rút quanh các số
       đã công bố của Do & Phan (2025): r = 0,07, KTC 95% 0,04–0,09, khoảng dự báo −0,13–0,26. Không phải từng nghiên
       cứu trong bài; trang ghi rõ điều ấy dưới hình.
     #cs-cau · Cầu Ô Thước: chim đất sét bay tới bắc cầu qua sông Ngân, nối bờ nghiên cứu với bờ người học.
       Nền và chim là ảnh (28/12/2026): assets/img/minh-hoa/cau-o-thuoc-{nen,chim}-v1.webp, tải khi khung sắp hiện;
       chưa có ảnh thì vẽ bằng hạt đất sét như bản đầu.
   Bộ đất sét (hạt, ống, khung) lấy từ quy-dao.js qua window.datSet, nên tệp này phải nạp SAU quy-dao.js.
   Chữ trên canvas đọc thứ tiếng lúc vẽ; chỉ vẽ canvas đang hiện; giảm chuyển động: vẽ khung cuối, đứng yên.
   ============================================================ */
(function () {
  'use strict';
  var D = window.datSet;
  var sec = document.getElementById('chom-sao');
  var ph = document.getElementById('cs-phoi'), cau = document.getElementById('cs-cau');
  if (!D || !sec || !ph || !cau || !ph.getContext) return;
  var NG = D.NG, T = D.T, veHat = D.veHat, veOng = D.veOng, toi = D.toi, FONT = D.FONT, giam = D.giam;
  function so(v, chu) {   // 0,07 (vi, fr) · 0.07 (en); dấu trừ Unicode
    var l = NG(), s = Math.abs(v).toFixed(chu === undefined ? 2 : chu);
    if (l !== 'en') s = s.replace('.', ',');
    return (v < 0 ? '−' : '') + s;
  }

  /* ---------- Hồi 4 · chồng phơi sáng ---------- */
  // Số đã công bố (Do & Phan, 2025): 113 nghiên cứu, r = 0,07, KTC 95% [0,04; 0,09], khoảng dự báo [−0,13; 0,26].
  // Mô phỏng hiệu ứng ngẫu nhiên: τ suy từ khoảng dự báo, rồi chỉnh sai số từng nghiên cứu để sai số chuẩn gộp khớp
  // nửa KTC (0,025 / 1,96), và dời cả bộ để trung bình gộp đúng 0,07. Chỉ để vẽ, không để đọc số từng hạt.
  var K_NC = 113, MU = 0.07, CI_LO = 0.04, CI_HI = 0.09, SE_GOP = (CI_HI - CI_LO) / 2 / 1.96, PI_LO = -0.13, PI_HI = 0.26;
  var TAU = Math.sqrt(Math.pow((PI_HI - PI_LO) / 2 / 1.98, 2) - SE_GOP * SE_GOP);
  var NC = (function () {
    var r = D.rng(2025), a = [], i;
    function z() { return Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r()); }
    for (i = 0; i < K_NC; i++) { var s0 = 0.05 + 0.09 * r(); a.push({ s0: s0, z1: z(), z2: z(), y: r(), pha: r() * 6.28 }); }
    function seGop(k) { var w = 0; a.forEach(function (n) { w += 1 / (k * k * n.s0 * n.s0 + TAU * TAU); }); return Math.sqrt(1 / w); }
    var lo = 0.05, hi = 10;
    for (i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (seGop(m) > SE_GOP) hi = m; else lo = m; }
    var sw = 0, swy = 0;
    a.forEach(function (n) { n.se = lo * n.s0; n.w = 1 / (n.se * n.se + TAU * TAU); n.r = MU + TAU * n.z1 + n.se * n.z2; sw += n.w; swy += n.w * n.r; });
    var lech = MU - swy / sw;
    a.forEach(function (n) { n.r += lech; });
    return a;
  })();
  function gop(n) {   // trung bình gộp và sai số chuẩn của n nghiên cứu đầu
    var sw = 0, swy = 0;
    for (var i = 0; i < n; i++) { sw += NC[i].w; swy += NC[i].w * NC[i].r; }
    return { m: swy / sw, se: Math.sqrt(1 / sw) };
  }
  var MUC = [1, 10, K_NC];
  var CHU_PH = {
    nut: [{ vi: '1 lần phơi sáng', en: '1 exposure', fr: '1 pose' }, { vi: '10 lần', en: '10 exposures', fr: '10 poses' },
          { vi: 'Cả 113 lần', en: 'All 113', fr: 'Les 113' }],
    nhom: { vi: 'Chọn số lần phơi sáng', en: 'Choose the number of exposures', fr: 'Choisir le nombre de poses' },
    mo: [{ vi: 'Một nghiên cứu là một đốm sáng: chưa đủ để nói gì về bầu trời.',
           en: 'One study is a single point of light: not enough to say anything about the sky.',
           fr: 'Une étude n’est qu’un point lumineux : trop peu pour dire quoi que ce soit du ciel.' },
         { vi: 'Mười nghiên cứu: các đốm sáng tản ra hai phía của số 0, ước lượng chung còn chao đảo.',
           en: 'Ten studies: the points scatter on both sides of zero, and the pooled estimate still wobbles.',
           fr: 'Dix études : les points se dispersent des deux côtés de zéro, l’estimation commune vacille encore.' },
         { vi: 'Cả 113 nghiên cứu: tín hiệu dương nhưng mờ, r = 0,07 (khoảng tin cậy 95% từ 0,04 đến 0,09). Dải mờ rộng bên ngoài là khoảng dự báo, từ −0,13 đến 0,26 (Do & Phan, 2025).',
           en: 'All 113 studies: a positive but faint signal, r = 0.07 (95% CI 0.04 to 0.09). The wide haze around it is the prediction interval, −0.13 to 0.26 (Do & Phan, 2025).',
           fr: 'Les 113 études : un signal positif mais pâle, r = 0,07 (IC à 95\u00a0% de 0,04 à 0,09). Le large halo autour est l’intervalle de prédiction, de −0,13 à 0,26 (Do & Phan, 2025).' }],
    nhan: { vi: 'Mô phỏng chồng phơi sáng: mỗi hạt đất sét là một nghiên cứu, trục ngang là hệ số tương quan giữa quốc tế hóa và hiệu quả. ',
            en: 'Simulated exposure stacking: each clay bead is one study; the horizontal axis is the correlation between internationalization and performance. ',
            fr: 'Empilement de poses simulé : chaque perle d’argile est une étude ; l’axe horizontal est la corrélation entre internationalisation et performance. ' },
    ngang: { vi: 'Hệ số tương quan r →', en: 'Correlation r →', fr: 'Corrélation r →' },
    mp: { vi: 'mô phỏng', en: 'simulated', fr: 'simulé' },
    du: { vi: 'khoảng dự báo', en: 'prediction interval', fr: 'intervalle de prédiction' }
  };
  var oNhom = sec.querySelector('#cs-nhom'), moTa = document.getElementById('cs-mo-ta'), chon = 2, nHien = 0;
  var A = { g: ph.getContext('2d'), W: 0, H: 0 };
  MUC.forEach(function (n, i) {
    var b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--mau', '#e3b46b');
    b.addEventListener('click', function () { chon = i; if (giam || n < nHien) nHien = n; chuPH(); vePH(performance.now()); chay(); });
    oNhom.appendChild(b);
  });
  function chuPH() {
    oNhom.setAttribute('aria-label', T(CHU_PH.nhom));
    Array.prototype.forEach.call(oNhom.children, function (b, i) { b.textContent = T(CHU_PH.nut[i]); b.setAttribute('aria-pressed', String(i === chon)); });
    moTa.textContent = T(CHU_PH.mo[chon]);
    ph.setAttribute('aria-label', T(CHU_PH.nhan) + T(CHU_PH.mo[chon]));
  }
  function vePH(t) {
    D.coKhung(ph, A);
    var g = A.g, W = A.W, H = A.H, L = 22, R = 22, Tp = 44, B = 50, w = W - L - R, h = H - Tp - B, XLO = -0.45, XHI = 0.55;
    function X(v) { return L + (v - XLO) / (XHI - XLO) * w; }
    g.fillStyle = '#1d171d'; g.fillRect(0, 0, W, H);
    var r = D.rng(7), i;
    for (i = 0; i < 46; i++) { g.globalAlpha = 0.22; veHat(g, r() * W, r() * H, 0.7 + r() * 1.2, D.MAU_SAO[i % 4]); }
    g.globalAlpha = 1;
    var n = Math.max(1, Math.floor(nHien)), G = gop(n), xong = n >= K_NC, nhanDu = null;
    // khoảng dự báo: hiện dần khi đủ nhiều lần phơi sáng
    if (n >= 10) {
      var kd = Math.min(1, (n - 10) / 60);
      var lo = X(xong ? PI_LO : G.m - 1.98 * Math.sqrt(TAU * TAU + G.se * G.se)), hi = X(xong ? PI_HI : G.m + 1.98 * Math.sqrt(TAU * TAU + G.se * G.se));
      var gd = g.createLinearGradient(lo, 0, hi, 0);
      gd.addColorStop(0, 'rgba(127,209,219,0)'); gd.addColorStop(0.5, 'rgba(127,209,219,' + (0.16 * kd) + ')'); gd.addColorStop(1, 'rgba(127,209,219,0)');
      g.fillStyle = gd; g.fillRect(lo, Tp, hi - lo, h);
      if (xong) {
        g.strokeStyle = 'rgba(127,209,219,.45)'; g.setLineDash([3, 5]); g.lineWidth = 1;
        g.beginPath(); g.moveTo(lo, Tp); g.lineTo(lo, Tp + h); g.moveTo(hi, Tp); g.lineTo(hi, Tp + h); g.stroke(); g.setLineDash([]);
        nhanDu = lo;   // nhãn viết sau cùng, khỏi bị ống gộp và hạt đè lên
      }
    }
    // số 0
    g.strokeStyle = 'rgba(226,216,199,.28)'; g.setLineDash([4, 6]); g.beginPath(); g.moveTo(X(0), Tp - 8); g.lineTo(X(0), Tp + h); g.stroke(); g.setLineDash([]);
    // các lần phơi sáng: hạt mới nhất lấp lánh
    for (i = 0; i < n; i++) {
      var c = NC[i], rr = 1.6 + 5.2 * Math.sqrt(c.w / NC[0].w) * 0.55, moi = n - i;
      var lap = giam ? 0 : Math.max(0, 1 - moi / 8) * (0.5 + 0.5 * Math.sin(t / 160 + c.pha));
      g.globalAlpha = 0.55 + 0.45 * Math.min(1, 6 / Math.sqrt(n)) + 0.2 * lap;
      veHat(g, X(Math.max(XLO, Math.min(XHI, c.r))), Tp + 14 + c.y * (h - 40), rr + lap * 2, c.r < 0 ? '#a89a8c' : '#f3c9b8');
    }
    g.globalAlpha = 1;
    // quầng gộp: càng nhiều lần phơi sáng càng sáng, càng hẹp
    var cx = X(G.m), bk = Math.max(6, (X(G.m + 1.96 * G.se) - X(G.m - 1.96 * G.se)) / 2), sang = Math.min(1, Math.sqrt(n / K_NC) + 0.15);
    var gq = g.createRadialGradient(cx, Tp + h / 2, 2, cx, Tp + h / 2, Math.max(bk * 2.2, 24));
    gq.addColorStop(0, 'rgba(255,214,140,' + (0.55 * sang) + ')'); gq.addColorStop(1, 'rgba(255,214,140,0)');
    g.fillStyle = gq; g.fillRect(cx - bk * 3, Tp, bk * 6, h);
    veOng(g, [[cx, Tp + 4], [cx, Tp + h - 4]], 7, '#e3b46b', 0.35 + 0.65 * sang);
    g.fillStyle = '#f6f1e7'; g.font = '600 13px ' + FONT; g.textAlign = 'left';
    var nh = xong ? 'r = ' + so(MU) + '  [' + so(CI_LO) + (NG() === 'en' ? ', ' : '; ') + so(CI_HI) + ']' : 'r ≈ ' + so(G.m) + ' (' + T(CHU_PH.mp) + ')';
    var chu = 'n = ' + n + ' · ' + nh, tw = g.measureText(chu).width;   // canh giữa trên quầng, không tràn khỏi khung
    g.fillText(chu, Math.max(8, Math.min(W - 8 - tw, cx - tw / 2)), Tp - 14);
    // trục
    g.fillStyle = '#c8bdb0'; g.font = '12px ' + FONT; g.textAlign = 'center';
    [-0.4, -0.2, 0, 0.2, 0.4].forEach(function (v) { g.fillText(v === 0 ? '0' : so(v, 1), X(v), H - B + 22); });
    g.fillText(T(CHU_PH.ngang), L + w / 2, H - 8);
    if (nhanDu !== null) {   // nhãn khoảng dự báo: trên nền tối, canh trái từ mép dải, không tràn khung
      var nd = T(CHU_PH.du) + ' ' + so(PI_LO) + ' … ' + so(PI_HI);
      g.font = '11px ' + FONT; g.textAlign = 'left';
      var dw = g.measureText(nd).width, dx = Math.max(4, Math.min(W - dw - 10, nhanDu + 6)), dy = Tp + h - 8;
      g.fillStyle = 'rgba(29,23,29,.88)'; g.fillRect(dx - 4, dy - 12, dw + 8, 17);
      g.fillStyle = '#7fd1db'; g.fillText(nd, dx, dy);
    }
  }

  /* ---------- Hồi 5 · cầu Ô Thước ---------- */
  var PM = ['BizOn', 'Gravity Lab', 'EnQuiz', 'Chansonia', 'M-AIDA', 'ComDraft', 'CHAM'];
  var CHU_C = {
    nc: { vi: 'Nghiên cứu', en: 'Research', fr: 'Recherche' },
    nh: { vi: 'Người học', en: 'Learners', fr: 'Apprenants' },
    song: { vi: 'sông Ngân', en: 'Silver River', fr: 'Rivière d’argent' },
    nhan: { vi: 'Cầu Ô Thước nặn bằng đất sét: đàn chim bắc cầu qua sông Ngân, nối bờ nghiên cứu với bờ người học. Bảy con chim lớn là bảy phần mềm: ',
            en: 'A clay magpie bridge: a flock of birds spans the Silver River, linking the research bank to the learners’ bank. The seven large birds are seven pieces of software: ',
            fr: 'Un pont des pies en argile : un vol d’oiseaux enjambe la Rivière d’argent et relie la rive de la recherche à celle des apprenants. Les sept grands oiseaux sont sept logiciels : ' }
  };
  var SO_CHIM = 21, CHIM = (function () {
    var r = D.rng(77), a = [];
    for (var i = 0; i < SO_CHIM; i++) a.push({ s: (i + 0.5) / SO_CHIM, lon: i % 3 === 1, tre: i * 0.17 + r() * 0.25, x0: r(), y0: r(), pha: r() * 6.28 });
    var k = 0; a.forEach(function (c) { if (c.lon) c.ten = PM[k++]; });
    return a;
  })();
  var C = { g: cau.getContext('2d'), W: 0, H: 0 }, t0 = 0;
  function chuC() { cau.setAttribute('aria-label', T(CHU_C.nhan) + PM.join(', ') + '.'); }
  function veChim(g, x, y, rr, vo, mau) {
    var v = Math.sin(vo) * 0.8;   // nhịp vỗ cánh
    g.fillStyle = toi(mau, 0.5);
    g.beginPath(); g.moveTo(x - rr * 0.3, y); g.lineTo(x - rr * 1.9, y - rr * (0.6 + v)); g.lineTo(x - rr * 0.6, y + rr * 0.3); g.fill();
    g.beginPath(); g.moveTo(x + rr * 0.3, y); g.lineTo(x + rr * 1.9, y - rr * (0.6 + v)); g.lineTo(x + rr * 0.6, y + rr * 0.3); g.fill();
    veHat(g, x, y, rr, mau);
  }
  // Ảnh nền hai bờ và tờ sáu dáng chim: 0 cánh lên · 1 cánh ngang · 2 cánh xuống · 3 lượn (chim khách), 4 · 5 quạ.
  // Sáu ô canh theo con mắt nên đổi dáng đầu không giật. taiAnh gọi một lần, lúc khung sắp hiện.
  var ANH = { nen: null, chim: null, goi: false }, CHIM_CAO = 207 / 220;
  function taiAnh() {
    if (ANH.goi) return; ANH.goi = true;
    ['nen', 'chim'].forEach(function (k) {
      var im = new Image(); im.decoding = 'async';
      im.onload = function () { ANH[k] = im; if (ANH.nen && ANH.chim) { if (hienC) t0 = performance.now(); if (giam) veTinh(); } };
      im.src = 'assets/img/minh-hoa/cau-o-thuoc-' + k + '-v1.webp';
    });
  }
  function veChimAnh(g, x, y, rong, o, trai, nghieng) {   // (x, y) là thân chim; trai: quay mặt sang trái
    var c = ANH.chim, w = c.width / 6;
    g.save(); g.translate(x, y); g.rotate(nghieng); if (trai) g.scale(-1, 1);
    g.drawImage(c, w * o, 0, w, c.height, -rong * 0.6, -rong * CHIM_CAO * 0.58, rong, rong * CHIM_CAO);
    g.restore();
  }
  function veBoCu(g, W, H, yb) {   // hai bờ bằng hạt: sao Ngưu Lang (Altair) bên nghiên cứu, sao Chức Nữ (Vega) bên người học
    veOng(g, [[0, yb + 26], [W * 0.22, yb + 18]], 14, '#6b5446', 1);
    veOng(g, [[W * 0.78, yb + 18], [W, yb + 26]], 14, '#6b5446', 1);
    veHat(g, W * 0.11, yb - 8, 13, '#e3b46b'); veHat(g, W * 0.89, yb - 8, 13, '#7fd1db');
  }
  function nhanC(g, chu, x, y, mau) {   // chữ trên nền tối bo tròn, luôn nằm gọn trong khung
    var w = g.measureText(chu).width + 16; x = Math.max(w / 2 + 6, Math.min(C.W - w / 2 - 6, x));
    g.fillStyle = 'rgba(20,16,30,.78)'; g.beginPath();
    if (g.roundRect) g.roundRect(x - w / 2, y - 14, w, 20, 10); else g.rect(x - w / 2, y - 14, w, 20);
    g.fill(); g.fillStyle = mau; g.fillText(chu, x, y);
  }
  // giữa dòng sông Ngân trong ảnh nền, theo tỉ lệ khung (ngang, dọc)
  var SONG = [[0.43, 0], [0.47, 0.17], [0.535, 0.35], [0.52, 0.52], [0.48, 0.66], [0.5, 0.78], [0.56, 0.85], [0.42, 1]];
  function giuaSong(u) { var i = Math.min(SONG.length - 2, Math.floor(u * (SONG.length - 1))), f = u * (SONG.length - 1) - i, a = SONG[i], b = SONG[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
  function veC(t) {
    D.coKhung(cau, C);
    var g = C.g, W = C.W, H = C.H, i, coAnh = !!(ANH.nen && ANH.chim);
    g.fillStyle = '#1d171d'; g.fillRect(0, 0, W, H);
    var r = D.rng(9), troi = giam ? 0 : t / 9000, yb = H * 0.66;
    if (coAnh) {   // phủ kín khung, cắt bớt hai mép
      var n = ANH.nen, k = Math.max(W / n.width, H / n.height);
      g.imageSmoothingQuality = 'high';
      g.drawImage(n, (W - n.width * k) / 2, (H - n.height * k) / 2, n.width * k, n.height * k);
    }
    // hạt sáng trôi theo dòng sông Ngân
    for (i = 0; i < (coAnh ? 46 : 170); i++) {
      var u = (r() + troi * (coAnh ? 0.6 : 1)) % 1, lech = r() - 0.5, ro = r(), sg = 0.25 + 0.5 * r(), p = coAnh ? giuaSong(u) : [0.5 + lech * 0.1 + (u - 0.5) * 0.16, u];
      g.globalAlpha = coAnh ? sg * Math.min(1, u * 8, (1 - u) * 8) : sg;
      veHat(g, W * (p[0] + lech * 0.1), p[1] * H, 0.8 + ro * 1.6, D.MAU_SAO[i % 4]);
    }
    g.globalAlpha = 1;
    if (!coAnh) veBoCu(g, W, H, yb);
    g.textAlign = 'center'; g.font = 'italic 12px ' + FONT;
    nhanC(g, T(CHU_C.song), W * 0.5, H - 12, '#cfe3ff');
    g.font = '600 13px ' + FONT;
    nhanC(g, T(CHU_C.nc), W * 0.15, coAnh ? H - 12 : yb + 52, '#ffe2aa'); nhanC(g, T(CHU_C.nh), W * 0.86, coAnh ? H - 12 : yb + 52, '#bdeef0');
    // vòm cầu: từ mép bờ nghiên cứu sang mép bờ người học
    var p0 = coAnh ? [W * 0.27, H * 0.7] : [W * 0.2, yb - 4], p1 = [W * 0.505, coAnh ? H * 0.06 : H * 0.16], p2 = coAnh ? [W * 0.74, H * 0.7] : [W * 0.8, yb - 4];
    function q(s) { var a = 1 - s; return [a * a * p0[0] + 2 * a * s * p1[0] + s * s * p2[0], a * a * p0[1] + 2 * a * s * p1[1] + s * s * p2[1]]; }
    function doc(s) { return Math.atan2((1 - s) * (p1[1] - p0[1]) + s * (p2[1] - p1[1]), (1 - s) * (p1[0] - p0[0]) + s * (p2[0] - p1[0])); }
    // chim cách đều nhau theo chiều dài vòm, không theo tham số của đường cong
    var dai = [0], N = 60, cu = q(0);
    for (i = 1; i <= N; i++) { var m = q(i / N); dai.push(dai[i - 1] + Math.hypot(m[0] - cu[0], m[1] - cu[1])); cu = m; }
    function deu(s) { var L = s * dai[N], j = 1; while (j < N && dai[j] < L) j++; return (j - 1 + (L - dai[j - 1]) / (dai[j] - dai[j - 1])) / N; }
    var tg = giam ? 99 : (t - t0) / 1000, ve = [], nhan = W >= 520;
    // chim lớn vẽ sau cùng để không bị đàn chim nhỏ che
    CHIM.map(function (c, j) { return j; }).sort(function (a, b) { return CHIM[a].lon - CHIM[b].lon; }).forEach(function (j) {
      var c = CHIM[j], cs = coAnh ? deu(c.s) : c.s, d = q(cs), u = Math.max(0, Math.min(1, (tg - c.tre) / 1.4)), e = 1 - Math.pow(1 - u, 3);
      var trai = c.s > 0.5, tuPhai = coAnh ? trai : c.x0 >= 0.5;   // mỗi nửa đàn bay vô từ bờ của mình, đầu hướng về đỉnh cầu
      var sx = tuPhai ? W + 40 : -40, sy = c.y0 * H * 0.5;
      var x = sx + (d[0] - sx) * e, y = sy + (d[1] - sy) * e - Math.sin(e * Math.PI) * 30;
      if (coAnh) {
        var nhip = tg * 1.1 + c.pha, dap = nhip % 6.283 < 0.9, o;   // đậu rồi: phần lớn thời gian lượn, lâu lâu vỗ cánh một nhịp
        if (c.lon || j % 2) o = u < 1 ? [0, 1, 2, 1][Math.floor(tg * 11 + c.pha) % 4] : !giam && dap ? [1, 0, 1][Math.floor(nhip % 6.283 / 0.3)] : 3;
        else o = u < 1 ? 4 + Math.floor(tg * 9 + c.pha) % 2 : !giam && dap ? 4 : 5;
        if (u >= 1 && !giam) y += Math.sin(tg * 1.6 + c.pha) * 1.2;
        if (c.lon) {
          var hq = g.createRadialGradient(x, y, 1, x, y, W * 0.055);
          hq.addColorStop(0, 'rgba(255,220,150,.5)'); hq.addColorStop(1, 'rgba(255,220,150,0)');
          g.fillStyle = hq; g.fillRect(x - W * 0.06, y - W * 0.06, W * 0.12, W * 0.12);
        }
        veChimAnh(g, x, y, W * (c.lon ? 0.118 : 0.09), o, trai, doc(cs) * 0.6 * u);
      } else veChim(g, x, y, c.lon ? 8 : 5.5, u < 1 ? tg * 14 + c.pha : 1.2 + Math.sin(tg * 2 + c.pha) * 0.25, c.lon ? '#f3c9b8' : '#cfc3b6');
      if (c.lon && u >= 1 && nhan) ve.push([d[0], d[1], c.ten, doc(cs)]);
    });
    g.font = '600 11px ' + FONT;
    ve.forEach(function (v, j) { if (coAnh) { var ph1 = Math.sin(v[3]), xa = W * 0.066; nhanC(g, v[2], v[0] + ph1 * (xa + g.measureText(v[2]).width / 2 + 4), v[1] - Math.cos(v[3]) * xa + 4, '#f6f1e7'); } else { g.fillStyle = '#f6f1e7'; g.fillText(v[2], v[0], v[1] - (j % 2 ? 30 : 15)); } });
    // khi cầu đã liền: một hạt ý tưởng đi từ bờ nghiên cứu qua cầu tới người học
    var lien = tg - CHIM[SO_CHIM - 1].tre - 1.4;
    if (lien > 0) {
      var s = giam ? 0.5 : (lien / 3.2) % 1, d = q(coAnh ? deu(s) : s), yh = d[1] - (coAnh ? W * 0.03 : 12), rh = coAnh ? Math.max(18, W * 0.045) : 18;
      var gl = g.createRadialGradient(d[0], yh, 1, d[0], yh, rh);
      gl.addColorStop(0, 'rgba(255,226,170,.85)'); gl.addColorStop(1, 'rgba(255,226,170,0)');
      g.fillStyle = gl; g.beginPath(); g.arc(d[0], yh, rh, 0, 6.283); g.fill();
      veHat(g, d[0], yh, 5, '#fff3d6');
    }
  }

  /* ---------- Vòng lặp: chỉ vẽ canvas đang hiện ---------- */
  var hienPH = false, hienC = false, raf = 0, tTruoc = 0;
  function khung(t) {
    raf = 0;
    if (document.hidden || !(hienPH || hienC)) { tTruoc = 0; return; }
    var dt = tTruoc ? Math.min(0.1, (t - tTruoc) / 1000) : 0; tTruoc = t;
    var dich = MUC[chon];
    if (nHien < dich) nHien = Math.min(dich, nHien + Math.max(1, dich / 2.4) * dt * (dich > 10 ? 1 : 3));
    if (hienPH) vePH(t);
    if (hienC) veC(t);
    raf = requestAnimationFrame(khung);
  }
  function chay() { if (!giam && !raf) raf = requestAnimationFrame(khung); }
  function veTinh() { if (giam) nHien = MUC[chon]; if (ph.clientWidth) vePH(0); if (cau.clientWidth) veC(0); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ds) {
      ds.forEach(function (e) {
        if (e.target === ph) hienPH = e.isIntersecting;
        else { if (e.isIntersecting && !hienC && !t0) t0 = performance.now(); hienC = e.isIntersecting; }
      });
      if (giam) veTinh(); else chay();
    });
    io.observe(ph); io.observe(cau);
    var ioTai = new IntersectionObserver(function (ds) { if (ds.some(function (e) { return e.isIntersecting; })) { ioTai.disconnect(); taiAnh(); } }, { rootMargin: '900px 0px' });
    ioTai.observe(cau);
  } else { taiAnh(); hienPH = hienC = true; nHien = MUC[chon]; }
  function doiChu() { chuPH(); chuC(); veTinh(); }
  new MutationObserver(doiChu).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-bang-mau', 'data-theme', 'data-bo-cuc'] });
  addEventListener('resize', veTinh);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) chay(); });
  doiChu(); chay();
})();
