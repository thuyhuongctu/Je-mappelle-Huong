/* ============================================================================
   song-ngan-so.js — «Dòng sông Ngân của dữ liệu» (19/12/2026), đi cùng song-ngan-so.css
   ----------------------------------------------------------------------------
   Làm lại 19/12/2026 theo trang gốc Atlas of Global Development 2026 (World Bank) và lời chị dặn: «giữ hình
   3D đất sét vốn có của web và kết hợp hiệu ứng».

   Học từ Atlas: nền trơn, nhiều khoảng thở; mỗi màn một con số lớn ở GIỮA một vòng đo; vòng tô dần khi cuộn
   tới, hạt bắn ra như bụi ở đầu cung; phần chưa tô là bụi xám. Thẻ chữ có vạch màu bên trái.
   Giữ của trang: hạt là hạt đất sét (tròn, điểm sáng, bóng đổ), và mỗi bến có một tượng Hương đất sét đã có
   sẵn trên trang đứng cạnh vòng đo: giao diện vũ trụ thì Hương mặc đồ phi hành gia (vẫy chào, đọc sách, ghi sổ,
   bảng sáng, bay về), bảng màu sáng thì áo dài (chào, đọc sách, cuộn thư, tấm bảng, chèo xuồng).

   Bến 0: hạt trôi thành dòng sông. Bến 1–3: vòng đo, mỗi hạt trên vòng là một đơn vị của con số đã công bố
   (113 nghiên cứu; 17 trên 50 nền kinh tế; 107 đợt khảo sát quốc gia–năm). Bến 4: bản đồ chấm lưới Việt Nam
   có quần đảo Hoàng Sa và Trường Sa (assets/js/vn-shape.js, Natural Earth), sáng ở Cần Thơ, xuồng đất sét đậu
   cạnh đồng bằng. Chỉ quy mô và số đã công bố, không có kết quả luận án chưa công bố.

   Màu đọc từ biến CSS của bảng màu đang dùng (--paper, --ink, --clay, --river, --amber, --muted), nên vòng đo
   hợp với cả năm bảng màu. Một canvas 2D dính cả khối; chỉ vẽ khi khối trong màn hình và tab đang mở. Giảm
   chuyển động: không trôi, vòng tô đủ ngay. Tiết kiệm dữ liệu hoặc không có canvas: lớp .sns-tinh, thẻ đứng
   như đoạn văn, tượng không hiện.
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
  var san = khoi.querySelector('.sns-san');
  var buoc = [].slice.call(khoi.querySelectorAll('.sns-buoc'));
  var tam = khoi.querySelector('.sns-tam');
  var so = [].slice.call(khoi.querySelectorAll('.sns-so'));
  var S = buoc.length;

  /* tượng đất sét (loading="lazy": bản tĩnh ẩn sân khấu nên trình duyệt không tải) */
  var tuong = [].slice.call(khoi.querySelectorAll('.sns-tuong img'));
  function tlAnh(im) { var w = +im.getAttribute('width'), h = +im.getAttribute('height'); return w && h ? w / h : 0.5; }

  // vòng của từng bến: số hạt (đơn vị), số hạt được tô, biến màu
  var VONG = { 1: { n: 113, sang: 113, bien: '--clay' }, 2: { n: 50, sang: 17, bien: '--river' }, 3: { n: 107, sang: 107, bien: '--amber' } };
  var TEN_QD = { vi: ['Quần đảo Hoàng Sa', 'Quần đảo Trường Sa'], en: ['Hoàng Sa Archipelago', 'Trường Sa Archipelago'], fr: ['Archipel de Hoàng Sa', 'Archipel de Trường Sa'] };

  /* ---- hạt đất sét: mỗi màu một tấm vẽ sẵn (tròn, sáng trên trái, sẫm ở rìa, bóng đổ nhẹ) ---- */
  var TAM = {}, CO_TAM = 40;
  function tamHat(mau) {
    if (TAM[mau]) return TAM[mau];
    var c = document.createElement('canvas'); c.width = c.height = CO_TAM;
    var x = c.getContext('2d'), r = CO_TAM * 0.34, o = CO_TAM / 2;
    x.fillStyle = 'rgba(20,12,6,.28)'; x.beginPath(); x.ellipse(o + r * 0.2, o + r * 0.38, r * 0.95, r * 0.7, 0, 0, 6.2832); x.fill();
    var gr = x.createRadialGradient(o - r * 0.4, o - r * 0.45, r * 0.1, o, o, r);
    gr.addColorStop(0, 'rgba(255,255,255,.65)'); gr.addColorStop(0.3, mau); gr.addColorStop(1, mau);
    x.fillStyle = gr; x.beginPath(); x.arc(o, o, r, 0, 6.2832); x.fill();
    var vien = x.createRadialGradient(o, o, r * 0.55, o, o, r);
    vien.addColorStop(0, 'rgba(0,0,0,0)'); vien.addColorStop(1, 'rgba(30,15,5,.28)');
    x.fillStyle = vien; x.beginPath(); x.arc(o, o, r, 0, 6.2832); x.fill();
    TAM[mau] = c; return c;
  }

  var W = 0, H = 0, dpr = 1, hat = [], N = 0, diemVN = [], quanDao = [null, null], canTho = [268 / 1129, 1020 / 1129], tlVN = 1000 / 1129, oVN = 0.012;
  var dung = false, tDung = 0, hien = false, raf = 0, P = 0, bDang = -1, M = {};
  var px = new Float32Array(0), py = new Float32Array(0), sao = [];

  function rnd(a) { var x = Math.sin(a * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function gauss(a) { return (rnd(a) + rnd(a + 17.3) + rnd(a + 41.9) - 1.5) / 1.5; }
  function tron(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function ngonNgu() { var l = document.documentElement.lang; return l === 'vi' || l === 'fr' ? l : 'en'; }

  /* màu của bảng màu đang dùng; đọc lại khi đổi bảng màu hoặc giao diện sáng/tối */
  function docMau() {
    var cs = getComputedStyle(document.documentElement);
    function v(k, d) { return (cs.getPropertyValue(k) || '').trim() || d; }
    M = { paper: v('--paper', '#f6f1e7'), ink: v('--ink', '#1c1814'), muted: v('--muted', '#6f6459'),
      '--clay': v('--clay', '#c45c3a'), '--river': v('--river', '#3f6f68'), '--amber': v('--amber', '#b8842c') };
    M.dong = [M['--clay'], M['--river'], M['--amber']];
    // giao diện vũ trụ (nền tối): giữ trời sao và dải Ngân Hà phía sau vòng đo
    var c = document.createElement('canvas').getContext('2d'); c.fillStyle = M.paper; var hx = c.fillStyle;
    var rgb = /^#([0-9a-f]{6})$/i.test(hx) ? [1, 3, 5].map(function (i) { return parseInt(hx.substr(i, 2), 16); }) : [255, 255, 255];
    M.dem = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) < 70;
    doiAnh();
  }
  /* giao diện vũ trụ (nền tối): Hương mặc đồ phi hành gia (src trong HTML); bảng màu sáng: áo dài (data-sang).
     Đổi cả width/height vì choTuong() lấy tỉ lệ ảnh từ hai thuộc tính ấy. */
  function doiAnh() {
    tuong.forEach(function (im) {
      if (!im.getAttribute('data-dem')) im.setAttribute('data-dem', im.getAttribute('src') + '|' + im.getAttribute('width') + '|' + im.getAttribute('height'));
      var v = (M.dem ? im.getAttribute('data-dem') : im.getAttribute('data-sang') || im.getAttribute('data-dem')).split('|');
      if (im.getAttribute('src') !== v[0]) { im.setAttribute('width', v[1]); im.setAttribute('height', v[2]); im.src = v[0]; }
    });
  }

  /* bản đồ chấm lưới: điểm lưới so le trong hình Việt Nam, cộng chùm điểm hai quần đảo.
     [x, y, loại, đảo]: loại 0 = đất liền, 2 = Hoàng Sa, 3 = Trường Sa; toạ độ chia cho chiều cao hình. */
  function taoDiemVN(soDiem) {
    var V = window.VN_SHAPE; diemVN = [];
    if (!V || !V.rings) return;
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
    var ds = V.dao || [];
    ds.forEach(function (d, k) {
      for (var m = 0; m < 5; m++) diemVN.push([(d[0] + gauss(m * 3.7 + d[0]) * d[2] * 0.5) / h, (d[1] + gauss(m * 5.1 + d[1]) * d[2] * 0.5) / h, k < 4 ? 2 : 3, k]);
    });
    function tamCum(a) { var x = 0, y = 0; a.forEach(function (d) { x += d[0]; y += d[1]; }); return a.length ? [x / a.length / h, y / a.length / h] : null; }
    quanDao = [tamCum(ds.slice(0, 4)), tamCum(ds.slice(4))];
    var trung = 0; for (var q = 0; q < 1500; q++) if (trong(rnd(q * 1.7) * w, rnd(q * 2.3 + 9) * h)) trung++;
    var can = Math.max(50, soDiem - diemVN.length), buocL = Math.sqrt(trung / 1500 * w * h / can);
    var luoi = [];
    for (var y = buocL / 2, hang = 0; y < h; y += buocL * 0.866, hang++) {
      for (var x = (hang % 2 ? buocL / 2 : 0) + buocL / 4; x < w; x += buocL) if (trong(x, y)) luoi.push([x / h, y / h, 0, -1]);
    }
    var nhay = Math.max(1, luoi.length / can);
    for (var t = 0; t < luoi.length && diemVN.length < soDiem; t += nhay) diemVN.push(luoi[Math.floor(t)]);
    canTho = [268 / h, 1020 / h]; tlVN = w / h; oVN = buocL / h;
  }

  function taoHat() {
    N = W < 700 ? 650 : Math.min(1400, Math.round(W * H / 750));
    hat = [];
    for (var i = 0; i < N; i++) {
      hat.push({ u: rnd(i * 3.1), lan: gauss(i * 5.7), toc: 0.01 + rnd(i * 7.9) * 0.016, g: rnd(i * 1.37),
        rr: Math.abs(gauss(i * 4.3)), tre: rnd(i * 8.3) * 0.28, co: 0.7 + rnd(i * 6.1) * 0.6, d: i % 3, pha: rnd(i * 9.7) * 6.2832 });
    }
    px = new Float32Array(N); py = new Float32Array(N);
    sao = [];
    for (var q = 0, ns = Math.round(W * H / 2600); q < ns; q++) {
      var ux = rnd(q * 5.3 + 2), dai = rnd(q * 3.9 + 7) < 0.45;   // gần nửa số sao tụ theo dải Ngân Hà chéo màn hình
      sao.push([ux * W, dai ? H * (0.95 - 0.85 * ux) + gauss(q * 2.2) * H * 0.12 : rnd(q * 7.1 + 1) * H, 0.4 + rnd(q * 1.9) * 1.1, rnd(q * 4.4) * 6.28]);
    }
    taoDiemVN(N);
  }

  /* chiều cao thẻ của từng bến (điện thoại: thẻ ở đáy, hình dùng phần phía trên) */
  var caoThe = [], dem = 0;
  function doThe() {
    caoThe = buoc.map(function (el) { var t = el.querySelector('.sns-the'); return t ? t.offsetHeight : 0; });
    dem = parseFloat(getComputedStyle(buoc[0]).paddingBottom) || 0;
  }
  function doCo() {
    var r = san.getBoundingClientRect();
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    docMau(); doThe(); taoHat();
  }

  /* tâm, bán kính vòng đo, khung bản đồ, và vùng dành cho tượng.
     Máy tính: thẻ bên trái, vòng ở giữa phải, tượng đứng bên phải vòng. Điện thoại: thẻ ở đáy; vòng lệch trái
     trong phần phía trên thẻ, tượng đứng sát mép phải. Chiều cao thẻ nội suy theo P nên hình co giãn êm. */
  function hinh() {
    var dt = W <= 860 && H > W * 0.75, tren = dt ? 70 : 76, k;   // điện thoại nằm ngang: dùng bố cục máy tính
    if (dt) {
      var k0 = Math.floor(P), k1 = Math.min(S - 1, k0 + 1), f = P - k0;
      var the = caoThe.length ? caoThe[k0] + ((caoThe[k1] || 0) - caoThe[k0]) * f : H * 0.4;
      var day = H - dem - the - 12, cao = Math.max(1, day - tren);
      var R = Math.max(6, Math.min(W * 0.27, cao / 2.6));
      k = { dt: true, cx: Math.max(R + 14, W * 0.42), cy: tren + cao / 2, R: R, tren: tren, day: day,
        mh: Math.max(20, Math.min(cao - 6, (W - 12) / tlVN)), oy: tren + 2 };
    } else {
      var R2 = Math.min(H * 0.27, W * 0.16);
      k = { dt: false, cx: W * 0.6, cy: H * 0.53, R: R2, tren: tren, day: H - 24, mh: H * 0.8, oy: H * 0.12 };
    }
    k.ox = dt ? (W - tlVN * k.mh) / 2 : k.cx - tlVN * k.mh / 2;   // điện thoại: bản đồ giữa màn, vòng lệch trái chừa chỗ cho tượng
    return k;
  }
  function datTam(k) {
    if (!tam) return;
    tam.style.left = k.cx + 'px'; tam.style.top = k.cy + 'px';
    tam.style.setProperty('--sns-r', Math.round(k.R) + 'px');
  }
  // vòng đo tô dần khi cuộn tới bến (giảm chuyển động: tô đủ ngay)
  function to(b) { return giam ? 1 : tron(b - 0.6, b - 0.08, P); }

  /* tượng của bến j: chỗ đứng (trái, đáy) và chiều cao, theo hình của khung hiện tại */
  function choTuong(j, im, k) {
    var tl = tlAnh(im), h, x, y;
    if (j === S - 1) {
      var gx = k.ox + canTho[0] * k.mh, gy = k.oy + canTho[1] * k.mh;
      if (k.dt && quanDao[0] && quanDao[1]) {   // điện thoại: phía tây đồng bằng không còn chỗ, xuồng ra biển giữa hai quần đảo
        h = k.mh * (tl < 0.8 ? 0.26 : 0.16);   // dáng đứng/bay (cao) thì to hơn xuồng (dẹt)
        x = k.ox + (quanDao[0][0] + quanDao[1][0]) / 2 * k.mh - h * tl / 2; y = k.oy + (quanDao[0][1] + quanDao[1][1]) / 2 * k.mh + h / 2;
        x = Math.min(W - h * tl - 4, x);
      } else {   // máy tính: xuồng đậu phía tây Cần Thơ
        h = k.mh * (tl < 0.8 ? 0.3 : 0.19);
        x = Math.max(4, gx - h * tl - 34); y = gy + h * 0.6;
      }
    } else if (j === 0) {   // bến đầu: đứng ở phía phải, dưới dòng sông
      h = k.dt ? Math.min((k.day - k.tren) * 0.78, H * 0.36) : H * 0.52;
      x = k.dt ? W - h * tl - 8 : W * 0.8 - h * tl / 2; y = k.dt ? k.day : H * 0.94;
    } else if (k.dt) {   // điện thoại: sát mép phải, không chạm vòng
      var rong = Math.max(30, W - (k.cx + k.R * 1.08) - 6);
      h = Math.min(k.R * 2.3, (k.day - k.tren) * 0.92, rong / tl);
      x = W - h * tl - 6; y = k.cy + k.R * 1.12;
    } else {   // máy tính: đứng bên phải vòng, chân ngang đáy vòng
      h = Math.min(k.R * 2.2, (W - k.cx - k.R * 1.1 - 30) / tl);
      x = k.cx + k.R * 1.1; y = k.cy + k.R * 1.08;
    }
    return { x: x, y: Math.min(H - 4, y), h: Math.max(0, h) };
  }
  function veTuong(k) {
    tuong.forEach(function (im) {
      var j = +im.getAttribute('data-buoc'), c = choTuong(j, im, k);
      var op = giam ? (j === Math.round(P) ? 1 : 0) : Math.max(0, 1 - Math.abs(P - j) * 2.2);
      im.style.height = Math.round(c.h) + 'px';
      im.style.transform = 'translate(' + Math.round(c.x) + 'px,' + Math.round(c.y - c.h + (1 - op) * 18) + 'px)';
      im.style.opacity = op.toFixed(2);
      im.style.visibility = op > 0.01 ? 'visible' : 'hidden';
    });
  }

  /* vị trí, màu, cỡ của hạt i ở bến b */
  function viTri(i, b, t, o, k) {
    var h = hat[i], song = giam || dung ? 0 : 1, sz = k.dt ? 1.6 : 2;
    if (b <= 0) {   // dòng sông uốn khúc, chảy từ dưới trái lên trên phải
      var u = (h.u + (giam ? 0 : t * h.toc)) % 1;
      var x = W * (-0.06 + 1.12 * u);
      var y = H * (0.78 - 0.5 * u) + Math.sin(u * 6.4 + 0.4) * H * 0.08;
      var be = H * (k.dt ? 0.045 : 0.06) * (1 + 0.5 * Math.sin(u * 5 + 1));
      o.x = x + h.lan * be * 0.35; o.y = y + h.lan * be;
      o.m = Math.abs(h.lan) > 0.8 ? M.muted : M.dong[h.d]; o.a = 0.5 + 0.5 * (1 - Math.min(1, Math.abs(h.lan))); o.s = sz + 0.2 + h.co * 1.1;
      return;
    }
    if (b >= 4 && !diemVN.length) b = 3;   // vn-shape.js chưa tải (ngoại tuyến): đứng ở vòng bến 3
    if (b >= 4) {
      var d = diemVN[i % diemVN.length], s0 = oVN * k.mh;
      o.x = k.ox + d[0] * k.mh; o.y = k.oy + d[1] * k.mh;
      var gx = k.ox + canTho[0] * k.mh, gy = k.oy + canTho[1] * k.mh;
      var gan = Math.max(0, 1 - Math.hypot(o.x - gx, o.y - gy) / (k.mh * 0.06));
      o.m = gan > 0 ? M['--river'] : d[2] >= 2 ? M['--amber'] : M['--clay']; o.a = 1;
      o.s = d[2] >= 2 ? Math.max(3, s0 * 0.75) : Math.max(1.1, s0 * 0.36) * (0.9 + h.co * 0.2);
      return;
    }
    var v = VONG[b], s = to(b), R = k.R, mau = M[v.bien], tl = v.sang / v.n;
    if (i < v.n) {   // một hạt = một đơn vị của con số; hạt tô màu khi cung đi qua, còn lại xám
      var a = -Math.PI / 2 + 6.2832 * i / v.n, bat = i < v.sang && i / v.n <= s * tl;
      o.x = k.cx + Math.cos(a) * R * 0.9; o.y = k.cy + Math.sin(a) * R * 0.9;
      o.m = bat ? mau : M.muted; o.a = bat ? 1 : 0.45; o.s = Math.min(R * 0.9 * 3.1416 / v.n * 0.62, sz * 2.1);
      return;
    }
    var ag = -Math.PI / 2 + 6.2832 * h.g;
    if (i < N * 0.6) {
      if (h.g <= s * tl) {   // trên cung đã tô; gần đầu cung thì bắn ra như bụi
        var dau = s * tl - h.g, bui = dau < 0.06 && s < 1 ? (0.06 - dau) / 0.06 : 0;
        var r = R * (1.02 + h.rr * 0.04) + bui * R * (0.08 + 0.4 * rnd(i * 2.1)) + (h.rr > 1 ? song * Math.sin(t * 1.4 + h.pha) * 1.5 : 0);
        o.x = k.cx + Math.cos(ag + bui * 0.12) * r; o.y = k.cy + Math.sin(ag + bui * 0.12) * r;
        o.m = mau; o.a = 1; o.s = sz * 0.9 + h.co * 0.8;
      } else {   // phần chưa tô: bụi xám tản ngoài vành
        var r2 = R * (1.04 + h.rr * 0.12) + song * Math.sin(t * 0.9 + h.pha) * 1.2;
        o.x = k.cx + Math.cos(ag) * r2; o.y = k.cy + Math.sin(ag) * r2;
        o.m = M.muted; o.a = 0.45; o.s = sz * 0.8 + h.co * 0.5;
      }
      return;
    }
    // bụi nền: thưa, mờ, lệch về phía trái vòng như trong Atlas
    var a3 = Math.PI * (0.55 + 0.9 * h.g), r3 = R * (1.14 + h.rr * 0.3) + song * Math.sin(t * 0.7 + h.pha) * 2;
    o.x = k.cx + Math.cos(a3) * r3; o.y = k.cy + Math.sin(a3) * r3;
    o.m = M.muted; o.a = 0.28; o.s = sz * 0.7 + h.co * 0.4;
  }

  /* chữ trên canvas, có viền màu nền để đọc được trên hạt; không tràn khỏi khung */
  function chu(txt, x, y, co, neo) {
    g.font = '700 ' + co + 'px "Be Vietnam Pro",system-ui,sans-serif';
    var w = g.measureText(txt).width, x0 = neo === 'right' ? x - w : neo === 'left' ? x : x - w / 2;
    x0 = Math.max(4, Math.min(W - 4 - w, x0));
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.lineWidth = 4; g.strokeStyle = M.paper; g.strokeText(txt, x0, y);
    g.fillStyle = M.ink; g.fillText(txt, x0, y);
  }

  var A = {}, B = {};
  function ve(t) {
    g.clearRect(0, 0, W, H);
    var k0 = Math.floor(P), f = P - k0, k1 = Math.min(S - 1, k0 + 1);
    if (giam) { k0 = Math.round(P); k1 = k0; f = 0; }
    var k = hinh();
    datTam(k); veTuong(k);
    if (M.dem) {   // trời sao lấp lánh (đứng yên khi dừng hoặc giảm chuyển động)
      g.fillStyle = '#fff';
      for (var q = 0; q < sao.length; q++) {
        var st = sao[q]; g.globalAlpha = 0.25 + 0.45 * (giam || dung ? 0.6 : 0.5 + 0.5 * Math.sin(t * 1.3 + st[3]));
        g.fillRect(st[0], st[1], st[2], st[2]);
      }
      g.globalAlpha = 1;
    }

    // lòng sông ở bến 0
    var w0 = Math.max(0, 1 - P * 1.6);
    if (w0 > 0) {
      g.globalAlpha = 0.12 * w0; g.strokeStyle = M['--river']; g.lineWidth = H * (k.dt ? 0.12 : 0.15); g.lineCap = 'round';
      g.beginPath();
      for (var s = 0; s <= 40; s++) { var u = s / 40, xx = W * (-0.06 + 1.12 * u), yy = H * (0.78 - 0.5 * u) + Math.sin(u * 6.4 + 0.4) * H * 0.08; if (s) g.lineTo(xx, yy); else g.moveTo(xx, yy); }
      g.stroke(); g.globalAlpha = 1;
    }
    // vòng đo bến 1–3: vành mảnh, vành khuyên tô nhạt, cung đậm
    for (var b = 1; b <= 3; b++) {
      var wb = Math.max(0, 1 - Math.abs(P - b) * 1.8);
      if (!wb) continue;
      var v = VONG[b], sb = to(b) * v.sang / v.n, mau = M[v.bien], a0 = -Math.PI / 2, a1 = a0 + 6.2832 * sb;
      g.globalAlpha = 0.3 * wb; g.lineWidth = 1; g.strokeStyle = M.muted;
      g.beginPath(); g.arc(k.cx, k.cy, k.R, 0, 6.2832); g.stroke();
      if (sb > 0) {
        g.globalAlpha = 0.16 * wb; g.fillStyle = mau;
        g.beginPath(); g.arc(k.cx, k.cy, k.R * 0.99, a0, a1); g.arc(k.cx, k.cy, k.R * 0.8, a1, a0, true); g.closePath(); g.fill();
        g.globalAlpha = wb; g.strokeStyle = mau; g.lineWidth = k.dt ? 5 : 7; g.lineCap = 'butt';
        g.beginPath(); g.arc(k.cx, k.cy, k.R * 0.985, a0, a1); g.stroke();
      }
      g.globalAlpha = 1;
    }

    for (var i = 0; i < N; i++) {
      var h = hat[i];
      viTri(i, k0, t, A, k);
      var e = 0;
      if (k1 !== k0) { e = tron(0.18 + h.tre, 0.62 + h.tre, f); if (e > 0) viTri(i, k1, t, B, k); }
      var x = A.x, y = A.y, m2 = A.m, a = A.a, sz = A.s;
      if (e > 0) {
        var xo = Math.sin(e * Math.PI) * (h.lan * 40 + 18) * (i % 2 ? 1 : -1);
        x = A.x + (B.x - A.x) * e + xo * 0.5; y = A.y + (B.y - A.y) * e - Math.sin(e * Math.PI) * 26 * rnd(i * 1.3);
        m2 = e > 0.5 ? B.m : A.m; a = A.a + (B.a - A.a) * e; sz = A.s + (B.s - A.s) * e;
      }
      px[i] = x; py[i] = y;
      g.globalAlpha = a;
      g.drawImage(tamHat(m2), x - sz * 1.47, y - sz * 1.47, sz * 2.94, sz * 2.94);
    }
    g.globalAlpha = 1;

    // bến cuối: quầng Cần Thơ, nhãn Cần Thơ và hai quần đảo
    var w4 = Math.max(0, 1 - Math.abs(P - (S - 1)) * 1.6);
    if (w4 > 0 && diemVN.length) {
      var gx = k.ox + canTho[0] * k.mh, gy = k.oy + canTho[1] * k.mh, rq = 8 + (giam || dung ? 4 : 4 * (1 + Math.sin(t * 2)));
      var gr = g.createRadialGradient(gx, gy, 0, gx, gy, rq * 2.4);
      gr.addColorStop(0, 'rgba(255,255,255,' + (0.9 * w4) + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(gx, gy, rq * 2.4, 0, 6.2832); g.fill();
      if (w4 > 0.4) {
        var co = k.dt ? 11 : 13, ten = TEN_QD[ngonNgu()];
        chu('Cần Thơ', gx + rq * 2 + 4, gy - 4, co + 1, 'left');
        quanDao.forEach(function (qd, j) { if (qd) chu(ten[j], k.ox + qd[0] * k.mh, k.oy + qd[1] * k.mh - (k.dt ? 18 : 22), co); });
      }
    }
  }

  function tienDo() {
    // đo theo đáy bến: thẻ j nằm sát đáy sân đúng lúc P = j, kể cả khi bến thấp hơn màn hình (điện thoại, 29/12/2026)
    var dau = buoc[0].getBoundingClientRect().bottom, cuoi = buoc[S - 1].getBoundingClientRect().bottom;
    P = Math.max(0, Math.min(S - 1, (san.getBoundingClientRect().height - dau) / Math.max(1, cuoi - dau) * (S - 1)));
    var bn = Math.round(P);
    if (bn !== bDang) { bDang = bn; buoc.forEach(function (el, j) { el.classList.toggle('dang', j === bn); }); }
    so.forEach(function (el) {
      var j = +el.getAttribute('data-buoc');
      el.style.opacity = (giam ? (j === bn ? 1 : 0) : Math.max(0, 1 - Math.abs(P - j) * 2.4)).toFixed(2);
    });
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

  // nút dừng chuyển động (WCAG 2.2.2): biểu tượng ❚❚ / ▶ do CSS vẽ theo aria-pressed
  if (!giam) {
    var nut = document.createElement('button');
    nut.type = 'button'; nut.className = 'sns-dung'; nut.setAttribute('aria-pressed', 'false');
    nut.innerHTML = '<span class="sns-ic" aria-hidden="true"></span><span class="sns-nhan"><span class="lang-vi">Dừng chuyển động</span><span class="lang-en">Pause motion</span><span class="lang-fr">Mettre en pause</span></span>';
    nut.addEventListener('click', function () { dung = !dung; nut.setAttribute('aria-pressed', String(dung)); chay(); });
    san.appendChild(nut);
  }
  doCo(); tienDo(); ve(0);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { hien = es[es.length - 1].isIntersecting; chay(); }, { rootMargin: '100px 0px' }).observe(khoi);
  } else { hien = true; chay(); }
  addEventListener('scroll', function () { if (giam || dung) chay(); }, { passive: true });
  var hen = 0;
  addEventListener('resize', function () { clearTimeout(hen); hen = setTimeout(function () { doCo(); tienDo(); ve(tDung); chay(); }, 150); });
  document.addEventListener('visibilitychange', chay);
  // đổi ngôn ngữ, bảng màu hay giao diện: đọc lại màu, đo lại thẻ (bản EN/FR dài hơn), vẽ lại
  function doiChu() { docMau(); doThe(); tienDo(); ve(tDung); chay(); }
  if (window.MutationObserver) new MutationObserver(doiChu).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme', 'data-bang-mau'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(doiChu);
  // bảng màu aqua, đất sét theo giao diện sáng/tối của máy: đổi giữa chừng thì đọc lại màu
  var mq = window.matchMedia && matchMedia('(prefers-color-scheme: dark)');
  if (mq) { if (mq.addEventListener) mq.addEventListener('change', doiChu); else if (mq.addListener) mq.addListener(doiChu); }
  if (window.ResizeObserver) { var roHen = 0, ro = new ResizeObserver(function () { clearTimeout(roHen); roHen = setTimeout(doiChu, 60); }); khoi.querySelectorAll('.sns-the').forEach(function (el) { ro.observe(el); }); }

  // cho kiểm thử: đếm điểm hai quần đảo, độ tản của hạt
  window.__sns = {
    banDo: function () {
      var hs = {}, ts = {};
      diemVN.forEach(function (d, i) { if (i < N && d[2] === 2) hs[d[3]] = 1; if (i < N && d[2] === 3) ts[d[3]] = 1; });
      return { hoangSa: Object.keys(hs).length, truongSa: Object.keys(ts).length, nhan: diemVN.length ? TEN_QD[ngonNgu()] : [] };
    },
    doTan: function () {
      var mx = 0, my = 0, v = 0, i;
      for (i = 0; i < N; i++) { mx += px[i]; my += py[i]; }
      mx /= N; my /= N;
      for (i = 0; i < N; i++) v += (px[i] - mx) * (px[i] - mx) + (py[i] - my) * (py[i] - my);
      return Math.sqrt(v / N);
    }
  };
})();
