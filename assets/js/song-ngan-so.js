/* ============================================================================
   song-ngan-so.js — «Dòng sông Ngân của dữ liệu» (19/12/2026), đi cùng song-ngan-so.css
   ----------------------------------------------------------------------------
   Ý từ Atlas of Global Development 2026 của Ngân hàng Thế giới: hạt bay tụ thành biểu đồ khi cuộn.
   Ở đây hạt là sao. Bến 0: sao chảy thành dải sông Ngân. Bến 1–3: dòng dừng lại, lắng thành một vòng
   hạt, mỗi hạt sáng là một đơn vị của con số đã công bố (113 nghiên cứu; 17 trên 50 nền kinh tế;
   107 đợt khảo sát quốc gia–năm). Bến 4: sao đổ về hình Việt Nam (assets/js/vn-shape.js, Natural Earth),
   sáng ở Cần Thơ. Chỉ quy mô và số đã công bố, không có kết quả luận án chưa công bố.

   Một canvas 2D dính (sticky) cả khối; tiến độ = vị trí cuộn trong khối. Chỉ vẽ khi khối trong màn hình
   và tab đang mở. Điện thoại ít hạt hơn, độ phân giải điểm ảnh tối đa 1,5. Giảm chuyển động: dòng không
   trôi, hạt nhảy thẳng tới bến đang đọc. Tiết kiệm dữ liệu hoặc không có canvas: thêm lớp .sns-tinh,
   thẻ đứng như đoạn văn.
   ========================================================================== */
(function () {
  'use strict';
  var khoi = document.getElementById('song-ngan-so');
  if (!khoi) return;
  var cv = khoi.querySelector('.sns-cv');
  var g = cv && cv.getContext && cv.getContext('2d');
  var tietKiem = !!(navigator.connection && navigator.connection.saveData);
  if (!g || tietKiem) { khoi.classList.add('sns-tinh'); return; }
  var giam = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var buoc = [].slice.call(khoi.querySelectorAll('.sns-buoc'));
  var tam = khoi.querySelector('.sns-tam');
  var so = [].slice.call(khoi.querySelectorAll('.sns-so'));
  var S = buoc.length;

  // màu trên trời đêm: đất nung, dòng sông (sáng lên cho nền tối), hổ phách, sao trắng, sao mờ
  var DAT = [224, 128, 85], SONG = [127, 209, 219], HO = [240, 196, 120], TRANG = [244, 246, 248], MO = [120, 132, 150];
  // vòng của từng bến: số hạt sáng, số hạt được tô, màu
  var VONG = {
    1: { n: 113, sang: 113, mau: DAT },
    2: { n: 50, sang: 17, mau: SONG },
    3: { n: 107, sang: 107, mau: HO }
  };

  var quanDao = [null, null];
  var TEN_QD = { vi: ['Quần đảo Hoàng Sa', 'Quần đảo Trường Sa'], en: ['Hoàng Sa Archipelago', 'Trường Sa Archipelago'], fr: ['Archipel de Hoàng Sa', 'Archipel de Trường Sa'] };
  var W = 0, H = 0, dpr = 1, hat = [], N = 0, diemVN = [], canTho = [268 / 1129, 1020 / 1129];
  var dung = false, tDung = 0;   // nút «Dừng chuyển động» (WCAG 2.2.2): đứng yên, chỉ vẽ lại khi cuộn
  var hien = false, raf = 0, t0 = 0, dauCuon = 0, P = 0, bDang = -1;

  function rnd(a) { var x = Math.sin(a * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function gauss(a) { return (rnd(a) + rnd(a + 17.3) + rnd(a + 41.9) - 1.5) / 1.5; }
  function tron(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }

  /* điểm rải trong hình Việt Nam (đất liền + đảo + hai quần đảo), toạ độ 0..1 theo chiều cao */
  function taoDiemVN(soDiem) {
    var V = window.VN_SHAPE; diemVN = [];
    if (!V) return;
    var rings = V.rings, w = V.w, h = V.h;
    function trong(x, y) {
      var c = false;
      for (var r = 0; r < rings.length; r++) {
        var p = rings[r];
        for (var i = 0, j = p.length - 1; i < p.length; j = i++) {
          if (((p[i][1] > y) !== (p[j][1] > y)) && (x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0])) c = !c;
        }
      }
      return c;
    }
    // một phần tư số điểm nằm trên đường viền cho hình rõ nét
    var vien = rings[0], dai = Math.round(soDiem * 0.28);
    for (var k = 0; k < dai; k++) {
      var q = vien[Math.floor(k / dai * (vien.length - 1))];
      diemVN.push([q[0] / h, q[1] / h, 1]);
    }
    // hai quần đảo Hoàng Sa và Trường Sa: mỗi đảo một chùm hạt sáng, đánh dấu 2 để vẽ to và sáng hơn
    (V.dao || []).forEach(function (d) { for (var m = 0; m < 9; m++) diemVN.push([(d[0] + gauss(m * 3.7 + d[0]) * d[2] * 0.7) / h, (d[1] + gauss(m * 5.1 + d[1]) * d[2] * 0.7) / h, 2]); });
    var ds = V.dao || [];
    function tamCum(a) { var x = 0, y = 0; a.forEach(function (d) { x += d[0]; y += d[1]; }); return a.length ? [x / a.length / h, y / a.length / h] : null; }
    quanDao = [tamCum(ds.slice(0, 4)), tamCum(ds.slice(4))];
    var thu = 0;
    while (diemVN.length < soDiem && thu < soDiem * 60) {
      thu++;
      var x = rnd(thu * 1.7) * w, y = rnd(thu * 2.3 + 9) * h;
      if (trong(x, y)) diemVN.push([x / h, y / h, 0]);
    }
    canTho = [268 / h, 1020 / h];
    window.__snsW = w / h;
  }

  function taoHat() {
    var dt = W < 700;
    N = dt ? 700 : Math.min(2000, Math.round(W * H / 700));
    hat = [];
    for (var i = 0; i < N; i++) {
      var r1 = rnd(i + 1);
      hat.push({
        u: rnd(i * 3.1),                      // vị trí dọc dòng sông
        lan: gauss(i * 5.7),                  // lệch ngang khỏi tim dòng
        toc: 0.012 + rnd(i * 7.9) * 0.02,     // tốc độ trôi
        goc: rnd(i * 2.9) * 6.2832,           // góc khi là bụi quanh vòng
        rr: gauss(i * 4.3),                   // lệch bán kính khi là bụi
        tre: rnd(i * 8.3) * 0.28,             // trễ khi chuyển bến
        co: 0.7 + rnd(i * 6.1) * 1.3,         // cỡ
        mauSong: r1 < 0.3 ? HO : r1 < 0.45 ? SONG : TRANG,
        pha: rnd(i * 9.7) * 6.2832
      });
    }
    taoDiemVN(N);
  }

  function doCo() {
    var r = khoi.querySelector('.sns-san').getBoundingClientRect();
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    taoHat();
    datTam();
  }

  function hinh() {   // tâm và bán kính vòng, khung bản đồ
    var dt = W <= 860;
    var cx = dt ? W * 0.5 : W * 0.66, cy = dt ? H * 0.3 : H * 0.5;
    var R = dt ? Math.min(W * 0.33, H * 0.2) : Math.min(H * 0.3, W * 0.2);
    var mh = dt ? H * 0.5 : H * 0.84;
    return { cx: cx, cy: cy, R: R, mh: mh };
  }
  function datTam() {
    var k = hinh();
    if (tam) { tam.style.left = k.cx + 'px'; tam.style.top = k.cy + 'px'; }
  }

  /* vị trí và màu của hạt i ở bến b, thời điểm t */
  function viTri(i, b, t, o) {
    var h = hat[i], k = hinh();
    if (b === 0 || b < 0) {
      var u = (h.u + (giam ? 0 : t * h.toc)) % 1;
      var x = W * (-0.08 + 1.16 * u);
      var y = H * (0.82 - 0.62 * u) + Math.sin(u * 7.5 + (giam ? 0 : t * 0.25)) * H * 0.06;
      var be = H * 0.085 * (1 + 0.6 * Math.sin(u * 4 + 1));
      o.x = x + h.lan * be * 0.45; o.y = y + h.lan * be;
      o.c = h.mauSong; o.a = 0.45 + 0.55 * (1 - Math.min(1, Math.abs(h.lan))); o.s = 0.6 + h.co; o.tron = false;
      return;
    }
    if (b >= 4 && !diemVN.length) { viTri(i, 3, t, o); return; }   // vn-shape.js chưa tải (ngoại tuyến): đứng ở vòng bến 3
    if (b >= 4) {
      var d = diemVN[i % (diemVN.length || 1)] || [0.3, 0.5, 0];
      var ww = (window.__snsW || 0.886) * k.mh;
      var ox = k.cx - ww / 2, oy = (W <= 860 ? k.cy - k.mh * 0.42 : H * 0.08);
      o.x = ox + d[0] * k.mh; o.y = oy + d[1] * k.mh;
      var gx = ox + canTho[0] * k.mh, gy = oy + canTho[1] * k.mh;
      var kc = Math.hypot(o.x - gx, o.y - gy);
      var gan = Math.max(0, 1 - kc / (k.mh * 0.09));
      o.c = gan > 0 ? SONG : d[2] ? HO : DAT; o.a = d[2] ? 1 : 0.8 + gan * 0.2; o.s = (d[2] === 2 ? 2.6 : d[2] ? 1.9 : 1.5) + h.co * 0.6 + gan * 2; o.tron = d[2] === 2;
      return;
    }
    var v = VONG[b], quay = giam ? 0 : t * 0.04;
    if (i < v.n) {
      var a = -Math.PI / 2 + 6.2832 * i / v.n;
      o.x = k.cx + Math.cos(a) * k.R; o.y = k.cy + Math.sin(a) * k.R;
      var bat = i < v.sang;
      o.c = bat ? v.mau : MO; o.a = bat ? 1 : 0.55; o.s = bat ? 3.1 : 2.2; o.tron = true;
      return;
    }
    var ag = h.goc + quay * (h.rr > 0 ? 1 : -1);
    var rr = k.R * (1.12 + Math.abs(h.rr) * 0.55) + (giam ? 0 : Math.sin(t * 0.6 + h.pha) * 3);
    if (h.rr < -0.55) rr = k.R * (0.55 + rnd(i) * 0.25);
    o.x = k.cx + Math.cos(ag) * rr; o.y = k.cy + Math.sin(ag) * rr;
    o.c = h.mauSong === TRANG ? MO : v.mau; o.a = 0.18 + 0.3 * rnd(i * 3.3); o.s = h.co * 0.9; o.tron = false;
  }

  var A = {}, B = {};
  function ve(t) {
    g.clearRect(0, 0, W, H);
    var k0 = Math.floor(P), f = P - k0, k1 = Math.min(S - 1, k0 + 1);
    if (giam) { k0 = Math.round(P); k1 = k0; f = 0; }
    var k = hinh();
    // vạch vòng mờ cho các bến có vòng
    for (var b = 1; b <= 3; b++) {
      var w8 = Math.max(0, 1 - Math.abs(P - b) * 1.8);
      if (!w8) continue;
      var v = VONG[b];
      g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,' + (0.12 * w8) + ')';
      g.beginPath(); g.arc(k.cx, k.cy, k.R, 0, 6.2832); g.stroke();
      g.lineWidth = 6; g.lineCap = 'round';
      g.strokeStyle = 'rgba(' + v.mau.join(',') + ',' + (0.28 * w8) + ')';
      g.beginPath(); g.arc(k.cx, k.cy, k.R, -Math.PI / 2, -Math.PI / 2 + 6.2832 * v.sang / v.n * Math.min(1, w8 * 1.4)); g.stroke();
    }
    for (var i = 0; i < N; i++) {
      var h = hat[i];
      viTri(i, k0, t, A);
      var e = 0;
      if (k1 !== k0) {
        e = tron(0.18 + h.tre, 0.62 + h.tre, f);
        if (e > 0) viTri(i, k1, t, B);
      }
      var x = A.x, y = A.y, c = A.c, a = A.a, s = A.s, tr = A.tron;
      if (e > 0) {
        var xo = Math.sin(e * Math.PI) * (h.lan * 60 + 30) * (i % 2 ? 1 : -1);
        x = A.x + (B.x - A.x) * e + xo * 0.6; y = A.y + (B.y - A.y) * e - Math.sin(e * Math.PI) * 40 * rnd(i * 1.3);
        c = [A.c[0] + (B.c[0] - A.c[0]) * e, A.c[1] + (B.c[1] - A.c[1]) * e, A.c[2] + (B.c[2] - A.c[2]) * e];
        a = A.a + (B.a - A.a) * e; s = A.s + (B.s - A.s) * e; tr = e > 0.5 ? B.tron : A.tron;
      }
      var nh = giam ? 1 : 0.78 + 0.22 * Math.sin(t * 1.7 + h.pha);
      g.fillStyle = 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (a * nh).toFixed(3) + ')';
      if (tr) { g.beginPath(); g.arc(x, y, s, 0, 6.2832); g.fill(); }
      else g.fillRect(x - s / 2, y - s / 2, s, s);
    }
    // Cần Thơ: một quầng sáng nhịp chậm ở bến cuối
    var wc = Math.max(0, 1 - Math.abs(P - (S - 1)) * 1.6);
    if (wc > 0 && diemVN.length) {
      var ww = (window.__snsW || 0.886) * k.mh, ox = k.cx - ww / 2, oy = (W <= 860 ? k.cy - k.mh * 0.42 : H * 0.08);
      var gx = ox + canTho[0] * k.mh, gy = oy + canTho[1] * k.mh, rq = 10 + (giam ? 4 : 6 * (1 + Math.sin(t * 2)));
      var gr = g.createRadialGradient(gx, gy, 0, gx, gy, rq * 2.4);
      gr.addColorStop(0, 'rgba(255,255,255,' + (0.95 * wc) + ')'); gr.addColorStop(0.3, 'rgba(127,209,219,' + (0.6 * wc) + ')'); gr.addColorStop(1, 'rgba(127,209,219,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(gx, gy, rq * 2.4, 0, 6.2832); g.fill();
      var ng = document.documentElement.lang, ten = TEN_QD[ng] || TEN_QD.en;
      g.font = '600 ' + (W <= 860 ? 11 : 13) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'bottom';
      quanDao.forEach(function (q, j) {
        if (!q) return;
        var qx = ox + q[0] * k.mh, qy = oy + q[1] * k.mh - (W <= 860 ? 30 : 24);
        var bw = g.measureText(ten[j]).width / 2 + 6;
        qx = Math.max(bw, Math.min(W - bw, qx));
        g.fillStyle = 'rgba(240,196,120,' + (0.95 * wc) + ')'; g.fillText(ten[j], qx, qy);
      });
    }
  }

  function tienDo() {
    var r = khoi.getBoundingClientRect();
    var tong = Math.max(1, buoc.length ? buoc[buoc.length - 1].getBoundingClientRect().bottom - buoc[0].getBoundingClientRect().top - innerHeight : 1);
    var da = -buoc[0].getBoundingClientRect().top;
    P = Math.max(0, Math.min(S - 1, da / tong * (S - 1)));
    var bn = Math.round(P);
    if (bn !== bDang) {
      bDang = bn;
      buoc.forEach(function (el, j) { el.classList.toggle('dang', j === bn); });
    }
    so.forEach(function (el) {
      var j = +el.getAttribute('data-buoc');
      var op = giam ? (j === bn ? 1 : 0) : Math.max(0, 1 - Math.abs(P - j) * 2.4);
      el.style.opacity = op.toFixed(2);
    });
    return r;
  }

  function vong(ts) {
    raf = 0;
    if (!hien || document.hidden) return;
    tienDo();
    if (!dung) tDung = ts / 1000;
    ve(tDung);
    if (!giam && !dung) raf = requestAnimationFrame(vong);
  }
  function chay() { if (!raf && hien) raf = requestAnimationFrame(vong); }

  if (!giam) {
    var nut = document.createElement('button');
    nut.type = 'button'; nut.className = 'sns-dung'; nut.setAttribute('aria-pressed', 'false');
    nut.innerHTML = '<span aria-hidden="true">⏸</span> <span class="lang-vi">Dừng chuyển động</span><span class="lang-en">Pause motion</span><span class="lang-fr">Mettre en pause</span>';
    nut.addEventListener('click', function () {
      dung = !dung;
      nut.setAttribute('aria-pressed', String(dung));
      nut.firstChild.textContent = dung ? '▶' : '⏸';
      chay();
    });
    khoi.querySelector('.sns-san').appendChild(nut);
  }
  doCo();
  tienDo();
  ve(0);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { hien = es[es.length - 1].isIntersecting; chay(); }, { rootMargin: '100px 0px' }).observe(khoi);
  } else { hien = true; chay(); }
  addEventListener('scroll', function () { if (giam || dung) chay(); }, { passive: true });
  var hen = 0;
  addEventListener('resize', function () { clearTimeout(hen); hen = setTimeout(function () { doCo(); chay(); if (giam) ve(0); }, 150); });
  document.addEventListener('visibilitychange', chay);
})();
