/* ============================================================
   ĐỊA CẦU SAU HƯƠNG AI ở các trang con kiểu Tạp chí (12/12/2026).

   Cách vẽ lấy từ quả địa cầu đất sét của Gravity Lab (thuyhuongctu/Gravity-Lab,
   src/components/Globe.tsx, cùng tác giả): biển được chiếu sáng từ góc trên trái,
   đất liền nổi như đất sét có bóng đổ, Việt Nam tô riêng, quần đảo Hoàng Sa và
   Trường Sa có chấm và nhãn, vành khí quyển màu ngọc. Trên quả cầu là 50 nền kinh
   tế trong khung dữ liệu luận án (cùng danh sách với địa cầu 3D ở trang chủ) và
   các cung nối về Cần Thơ, có hạt sáng chạy dọc cung.

   Đất liền: Natural Earth ne_10m (phạm vi công cộng), đã giản lược cho Gravity Lab,
   nạp từ assets/data/dia-cau-dat-lien.json khi quả cầu vào khung nhìn. Đường bờ
   Việt Nam: bản 1:50m của Natural Earth, như Gravity Lab.
   Tăng cường lũy tiến: không có canvas hay tắt JS thì giữ hình địa cầu tĩnh bằng CSS.
   Giảm chuyển động: quả cầu đứng yên, không có hạt chạy. Ra khỏi màn hình hoặc ẩn
   tab thì dừng vẽ. Chỉ để trang trí (aria-hidden), không nhận thao tác.
   ============================================================ */
(function () {
  'use strict';
  var hinh = document.querySelector('.tap-chi header.page.co-anh .dau-anh');
  if (!hinh || !window.HTMLCanvasElement || !window.fetch) return;
  var cv = document.createElement('canvas');
  var ctx = cv.getContext && cv.getContext('2d');
  if (!ctx) return;
  cv.className = 'dia-cau-ve';
  cv.setAttribute('aria-hidden', 'true');
  hinh.insertBefore(cv, hinh.firstChild);

  var RAD = Math.PI / 180;
  var giam = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var CT = [105.78, 10.03];
  var NUOC = [[67.7,33.9],[45,40.1],[47.6,40.1],[90.4,23.7],[90.4,27.5],[114.7,4.5],[104.9,12.6],[104.2,35.9],[178.1,-17.7],[43.4,42.3],[79,20.6],[113.9,-0.8],[43.7,33.2],[34.9,31],[138.3,36.2],[36.2,30.6],[66.9,48],[47.5,29.3],[74.8,41.2],[102.5,19.9],[35.9,33.9],[102,4.2],[103.8,46.9],[96,21.9],[84.1,28.4],[55.9,21.5],[69.3,30.4],[144,-6.3],[121.8,12.9],[51.2,25.35],[127.8,35.9],[45.1,23.9],[160.2,-9.6],[80.8,7.9],[121,23.7],[71.3,38.9],[101,15.9],[125.7,-8.9],[59.6,39],[64.6,41.4],[167,-15.4],[105.78,10.03],[48.5,15.6],[114.2,22.3],[103.8,1.35],[73.2,3.2],[50.56,26.07],[173,1.45],[-172.1,-13.76],[-175.2,-21.18]];
  var VN = [[107.97,21.51],[107.81,21.5],[107.64,21.37],[107.41,21.29],[107.37,21.13],[107.17,20.95],[107.08,21.0],[106.98,20.97],[106.89,20.95],[106.76,20.99],[106.68,21],[106.74,20.81],[106.55,20.53],[106.52,20.29],[106.17,19.99],[105.98,19.94],[105.81,19.47],[105.79,19.29],[105.64,19.06],[105.73,18.78],[105.81,18.65],[105.89,18.5],[106.14,18.26],[106.41,18.05],[106.46,17.87],[106.36,17.77],[106.52,17.66],[106.93,17.22],[107.18,16.9],[107.55,16.64],[107.59,16.57],[107.8,16.4],[107.88,16.31],[107.99,16.34],[108.09,16.24],[108.21,16.09],[108.27,16.09],[108.29,15.99],[108.45,15.76],[108.67,15.48],[108.82,15.38],[108.94,15.0],[109.08,14.72],[109.14,14.38],[109.21,14.15],[109.25,14.05],[109.29,13.77],[109.25,13.59],[109.27,13.28],[109.38,13.03],[109.42,12.72],[109.38,12.67],[109.27,12.71],[109.31,12.39],[109.22,12.07],[109.26,11.96],[109.22,11.96],[109.2,12.0],[109.17,11.91],[109.19,11.77],[109.17,11.66],[109.04,11.59],[108.99,11.34],[108.7,11.2],[108.42,11.04],[108.18,10.92],[108.0,10.72],[107.56,10.55],[107.38,10.46],[107.23,10.42],[107.09,10.5],[107.02,10.63],[106.98,10.62],[106.95,10.4],[106.81,10.43],[106.61,10.46],[106.7,10.46],[106.78,10.38],[106.76,10.3],[106.49,10.3],[106.6,10.23],[106.78,10.15],[106.71,10.06],[106.66,9.95],[106.6,9.86],[106.45,9.94],[106.18,10.14],[106.56,9.72],[106.54,9.6],[106.38,9.56],[105.93,9.96],[106.11,9.67],[106.21,9.5],[106.17,9.4],[105.4,8.96],[105.19,8.71],[104.89,8.58],[104.9,8.75],[104.81,9.19],[104.9,9.82],[105.09,9.9],[105.08,10.0],[104.97,10.1],[104.8,10.2],[104.66,10.17],[104.59,10.27],[104.43,10.41],[104.51,10.46],[104.69,10.52],[104.85,10.53],[104.98,10.66],[105.06,10.73],[105.02,10.89],[105.16,10.9],[105.31,10.85],[105.41,10.95],[105.58,10.97],[105.75,10.99],[105.85,10.86],[105.94,10.88],[106.1,10.8],[106.13,10.92],[106.16,11.04],[105.89,11.24],[105.86,11.37],[105.83,11.56],[105.85,11.63],[105.93,11.65],[106.01,11.76],[106.24,11.71],[106.4,11.69],[106.41,11.74],[106.41,11.95],[106.63,11.97],[106.77,12.05],[107.05,12.18],[107.21,12.3],[107.33,12.32],[107.45,12.3],[107.54,12.43],[107.54,12.71],[107.48,12.93],[107.55,13.22],[107.59,13.52],[107.46,13.82],[107.36,14.02],[107.33,14.13],[107.36,14.37],[107.49,14.55],[107.52,14.71],[107.53,14.87],[107.48,14.98],[107.56,15.06],[107.63,15.19],[107.62,15.31],[107.46,15.47],[107.28,15.62],[107.19,15.75],[107.19,15.84],[107.39,15.95],[107.4,16.04],[107.3,16.08],[107.07,16.28],[106.93,16.35],[106.85,16.52],[106.79,16.49],[106.7,16.46],[106.64,16.54],[106.55,16.65],[106.53,16.88],[106.47,16.98],[106.33,17.14],[106.01,17.41],[105.9,17.53],[105.69,17.74],[105.6,17.92],[105.52,18.08],[105.4,18.18],[105.27,18.23],[105.11,18.41],[105.09,18.5],[105.14,18.62],[105.11,18.68],[104.72,18.8],[104.52,18.93],[104.11,19.2],[103.92,19.27],[103.9,19.34],[104.03,19.42],[104.05,19.56],[104.03,19.68],[104.13,19.68],[104.55,19.61],[104.74,19.75],[104.81,19.9],[104.93,20.02],[104.89,20.17],[104.81,20.22],[104.68,20.23],[104.66,20.33],[104.5,20.41],[104.37,20.44],[104.48,20.53],[104.58,20.6],[104.53,20.69],[104.35,20.82],[104.1,20.95],[103.88,20.86],[103.71,20.72],[103.56,20.74],[103.21,20.84],[102.88,21.2],[102.87,21.34],[102.91,21.51],[102.96,21.63],[102.92,21.71],[102.84,21.73],[102.8,21.8],[102.74,21.68],[102.66,21.68],[102.63,21.77],[102.58,21.9],[102.44,22.03],[102.18,22.28],[102.18,22.41],[102.3,22.55],[102.41,22.71],[102.47,22.75],[102.6,22.7],[102.83,22.59],[102.94,22.47],[103.0,22.45],[103.14,22.54],[103.19,22.64],[103.3,22.76],[103.36,22.75],[103.49,22.59],[103.57,22.73],[103.64,22.77],[103.94,22.54],[103.99,22.59],[104.05,22.75],[104.21,22.81],[104.3,22.71],[104.53,22.8],[104.63,22.82],[104.74,22.86],[104.81,23.01],[104.86,23.14],[105.0,23.19],[105.24,23.32],[105.35,23.31],[105.5,23.18],[105.55,23.07],[105.78,22.97],[105.9,22.93],[106.0,22.98],[106.15,22.97],[106.25,22.87],[106.34,22.86],[106.54,22.91],[106.78,22.78],[106.7,22.64],[106.58,22.57],[106.54,22.39],[106.59,22.32],[106.65,22.24],[106.66,22.02],[106.7,21.99],[106.79,21.98],[106.92,21.92],[107.01,21.89],[107.06,21.79],[107.27,21.71],[107.43,21.64],[107.64,21.61],[107.8,21.64],[107.97,21.51]];
  var DAO = [
    { vi: 'QĐ. Hoàng Sa', en: 'Hoàng Sa (VN)', fr: 'Hoàng Sa (VN)', at: [112.0, 16.6], dy: -9, cham: [[111.6, 16.5], [112.3, 16.8], [111.2, 15.8]] },
    { vi: 'QĐ. Trường Sa', en: 'Trường Sa (VN)', fr: 'Trường Sa (VN)', at: [114.3, 10.2], dy: 16, cham: [[114.3, 10.4], [112.9, 9.9], [115.8, 10.7], [114.4, 11.4]] }
  ];
  var MAU = { bienSang: '#6cc3c8', bienSau: '#0d4a55', dat: '#c9b48d', vienDat: '#6d5a3a', vn: '#c47a62', dao: '#c9a35a' };

  function vec(lon, lat) { var p = lat * RAD, l = lon * RAD; return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)]; }
  var nhin = { lon: 140, lat: 12 };
  function chieu(v) {
    var l = -nhin.lon * RAD, x1 = v[0] * Math.cos(l) + v[2] * Math.sin(l), z1 = -v[0] * Math.sin(l) + v[2] * Math.cos(l);
    var p = nhin.lat * RAD, y2 = v[1] * Math.cos(p) - z1 * Math.sin(p), z2 = v[1] * Math.sin(p) + z1 * Math.cos(p);
    return { x: x1, y: -y2, z: z2, truoc: z2 >= 0 || Math.hypot(x1, y2) > 1 };
  }
  function cung(a, b) {
    var dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), om = Math.acos(dot), s = Math.sin(om);
    var nang = 0.22 * Math.min(1, om / Math.PI) + 0.02, out = [];
    for (var i = 0; i <= 40; i++) {
      var t = i / 40, p;
      if (s < 1e-6) p = a.slice();
      else { var wa = Math.sin((1 - t) * om) / s, wb = Math.sin(t * om) / s; p = [wa * a[0] + wb * b[0], wa * a[1] + wb * b[1], wa * a[2] + wb * b[2]]; }
      var h = 1 + nang * Math.sin(Math.PI * t);
      out.push([p[0] * h, p[1] * h, p[2] * h]);
    }
    return out;
  }
  var vCT = vec(CT[0], CT[1]);
  var CUNG = NUOC.filter(function (p) { return Math.abs(p[0] - CT[0]) > 0.01; })
    .map(function (p, i) { return { pts: cung(vec(p[0], p[1]), vCT), k: (i * 0.137) % 1 }; });
  var DIEM = NUOC.map(function (p) { return vec(p[0], p[1]); });
  var VNV = VN.map(function (p) { return vec(p[0], p[1]); });
  var LUOI = [];
  (function () {
    var lon, lat, l;
    for (lon = -180; lon < 180; lon += 30) { l = []; for (lat = -80; lat <= 80; lat += 4) l.push(vec(lon, lat)); LUOI.push(l); }
    for (lat = -60; lat <= 60; lat += 30) { l = []; for (lon = -180; lon <= 180; lon += 4) l.push(vec(lon, lat)); LUOI.push(l); }
  })();
  var DAT = [];

  var W = 1, dpr = 1, R = 1, cx = 0, cy = 0;
  function doKhung() {
    var r = cv.getBoundingClientRect();
    if (r.width < 2) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; cv.width = Math.round(W * dpr); cv.height = Math.round(W * dpr);
    R = W * 0.44; cx = W / 2; cy = W / 2;
  }
  function net(pts) {
    var but = false; ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      var p = chieu(pts[i]);
      if (!p.truoc) { but = false; continue; }
      var x = cx + p.x * R, y = cy + p.y * R;
      if (but) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      but = true;
    }
    ctx.stroke();
  }
  /* Vòng đất liền trên nửa cầu nhìn thấy: điểm ở mặt sau được đẩy ra mép theo hướng của nó. */
  function vong(pts) {
    var thay = false; ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      var p = chieu(pts[i]), x = p.x, y = p.y;
      if (p.z < 0) { var d = Math.hypot(x, y) || 1; x /= d; y /= d; } else thay = true;
      if (i === 0) ctx.moveTo(cx + x * R, cy + y * R); else ctx.lineTo(cx + x * R, cy + y * R);
    }
    ctx.closePath();
    return thay;
  }
  function ngonNgu() {
    var l = (document.documentElement.getAttribute('lang') || 'vi').slice(0, 2);
    return l === 'en' || l === 'fr' ? l : 'vi';
  }
  function tron(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); }

  function ve(now) {
    var i;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, W);
    var halo = ctx.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.12);
    halo.addColorStop(0, 'rgba(79,209,197,0.30)'); halo.addColorStop(1, 'rgba(79,209,197,0)');
    ctx.fillStyle = halo; tron(cx, cy, R * 1.12); ctx.fill();
    var bien = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.05, cx, cy, R);
    bien.addColorStop(0, MAU.bienSang); bien.addColorStop(1, MAU.bienSau);
    ctx.fillStyle = bien; tron(cx, cy, R); ctx.fill();

    ctx.save(); tron(cx, cy, R); ctx.clip();
    ctx.lineWidth = 0.6; ctx.strokeStyle = 'rgba(214,255,248,0.08)';
    for (i = 0; i < LUOI.length; i++) net(LUOI[i]);
    ctx.save(); ctx.translate(1.5, 2.5); ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (i = 0; i < DAT.length; i++) if (vong(DAT[i])) ctx.fill();
    ctx.restore();
    ctx.fillStyle = MAU.dat; ctx.strokeStyle = MAU.vienDat; ctx.lineWidth = 0.6;
    for (i = 0; i < DAT.length; i++) if (vong(DAT[i])) { ctx.fill(); ctx.stroke(); }
    if (vong(VNV)) { ctx.fillStyle = MAU.vn; ctx.fill(); ctx.strokeStyle = 'rgba(125,26,58,0.8)'; ctx.stroke(); }
    var sang = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.45, 0, cx - R * 0.4, cy - R * 0.45, R * 0.9);
    sang.addColorStop(0, 'rgba(255,241,207,0.22)'); sang.addColorStop(1, 'rgba(255,241,207,0)');
    ctx.fillStyle = sang; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    var ria = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R);
    ria.addColorStop(0, 'rgba(7,6,26,0)'); ria.addColorStop(1, 'rgba(7,6,26,0.55)');
    ctx.fillStyle = ria; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(79,209,197,0.4)'; tron(cx, cy, R); ctx.stroke();

    ctx.lineCap = 'round';
    for (i = 0; i < CUNG.length; i++) {
      var c = CUNG[i];
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(79,209,197,0.10)'; net(c.pts);
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(159,245,230,0.55)'; net(c.pts);
      if (!giam) {
        var t = (now * 0.00012 + c.k) % 1, p = chieu(c.pts[Math.round(t * (c.pts.length - 1))]);
        if (p.truoc) { ctx.fillStyle = '#d6fff8'; tron(cx + p.x * R, cy + p.y * R, 1.6); ctx.fill(); }
      }
    }
    for (i = 0; i < DIEM.length; i++) {
      var q = chieu(DIEM[i]);
      if (q.z < 0) continue;
      var x = cx + q.x * R, y = cy + q.y * R;
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; tron(x + 0.8, y + 1.2, 2.4); ctx.fill();
      var bi = ctx.createRadialGradient(x - 0.8, y - 1, 0.2, x, y, 2.4);
      bi.addColorStop(0, '#ffffff'); bi.addColorStop(1, '#4fd1c5');
      ctx.fillStyle = bi; tron(x, y, 2.4); ctx.fill();
    }
    var nn = ngonNgu(), nhan = [];
    var ct = chieu(vCT);
    if (ct.z >= 0) {
      var X = cx + ct.x * R, Y = cy + ct.y * R;
      ctx.fillStyle = '#fff1cf'; tron(X, Y, 4); ctx.fill();
      ctx.strokeStyle = 'rgba(255,214,140,0.95)'; ctx.lineWidth = 1.5; tron(X, Y, 8); ctx.stroke();
      nhan.push({ t: 'Cần Thơ', x: X - 11, y: Y + 4, canh: 'right' });
    }
    for (i = 0; i < DAO.length; i++) {
      var d = DAO[i], co = false;
      for (var j = 0; j < d.cham.length; j++) {
        var pp = chieu(vec(d.cham[j][0], d.cham[j][1]));
        if (pp.z < 0) continue;
        co = true;
        ctx.fillStyle = MAU.dao; tron(cx + pp.x * R, cy + pp.y * R, 1.8); ctx.fill();
      }
      var a = chieu(vec(d.at[0], d.at[1]));
      /* Nhãn đặt trên (Hoàng Sa) và dưới (Trường Sa) chấm, để không lấn sang phía Hương AI. */
      if (co && a.z >= 0) nhan.push({ t: d[nn], x: cx + a.x * R, y: cy + a.y * R + d.dy, canh: 'center' });
    }
    ctx.font = "600 11px 'Be Vietnam Pro', sans-serif";
    ctx.lineJoin = 'round';
    for (i = 0; i < nhan.length; i++) {
      var n = nhan[i];
      ctx.textAlign = n.canh;
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(7,6,26,0.85)'; ctx.strokeText(n.t, n.x, n.y);
      ctx.fillStyle = '#fbfaff'; ctx.fillText(n.t, n.x, n.y);
    }
  }

  var chay = false, hien = false, raf = 0, goc = 0, truoc = 0;
  /* Quả cầu lắc nhẹ (kinh độ tâm 140 ± 6) để Việt Nam, Hoàng Sa, Trường Sa luôn nằm bên trái Hương AI, không bị che. */
  function khung(now) {
    raf = 0;
    if (!chay) return;
    var dt = truoc ? Math.min(now - truoc, 100) : 16;
    truoc = now;
    goc += dt * 0.00016;
    nhin.lon = 140 + Math.sin(goc) * 6;
    ve(now);
    raf = requestAnimationFrame(khung);
  }
  function batTat() {
    if (giam) return;
    var nen = hien && !document.hidden && DAT.length > 0;
    if (nen && !chay) { chay = true; truoc = 0; if (!raf) raf = requestAnimationFrame(khung); }
    else if (!nen && chay) { chay = false; if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  }
  function napDat() {
    fetch('assets/data/dia-cau-dat-lien.json').then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (d) {
      var sc = d.scale || 10;
      DAT = d.rings.map(function (ring) {
        var out = [], x = 0, y = 0;
        for (var k = 0; k + 1 < ring.length; k += 2) { x += ring[k]; y += ring[k + 1]; out.push(vec(x / sc, y / sc)); }
        return out;
      });
      hinh.classList.add('co-dia-cau-ve');
      doKhung();
      if (giam) ve(0); else batTat();
    }).catch(function () { cv.remove(); });
  }
  window.addEventListener('resize', function () { doKhung(); if (DAT.length) ve(performance.now()); });
  document.addEventListener('visibilitychange', batTat);
  /* Đổi ngôn ngữ: vẽ lại nhãn quần đảo khi quả cầu đang đứng yên. */
  new MutationObserver(function () { if (DAT.length && !chay) ve(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  doKhung();
  var daNap = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      hien = es[0].isIntersecting;
      if (hien && !daNap) { daNap = true; napDat(); } else batTat();
    }).observe(cv);
  } else { hien = true; daNap = true; napDat(); }
})();
