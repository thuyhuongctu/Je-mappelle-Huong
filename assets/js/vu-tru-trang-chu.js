/* ============================================================
   VŨ TRỤ 3D · CẢNH MỞ ĐẦU TRANG CHỦ (12/12/2026, hướng B «Hành trình từ bến Phù Sa»).

   Chị dặn (12/12/2026): «Dạng 3D đất sét vẫn chủ đạo cho thiết kế. Phối màu hiện đại, phù hợp.»
   Nên mọi vật trong cảnh nặn bằng đất sét: Trái Đất nhám, đất liền nổi gờ tròn như đắp tay, cung
   bay là những sợi đất sét tròn, nước bạn là hạt đất sét, Cần Thơ là viên vàng có vòng.
   Lần chỉnh sau (12/12/2026, chị: «phối hạt mịn cho layout vũ trụ», «cách phối màu hiện tại chưa ổn»):
   bảng màu và hạt mịn lấy theo chế độ Vũ trụ «pastel» của app M-AIDA Lab 8.0 (cùng tác giả): sao chấm
   mềm, thiên hà xoắn bốn nhánh kem – hồng – xanh phấn, tinh vân pastel, bụi sáng chạy dọc các sợi;
   Trái Đất đất sét biển xanh phấn, đất hồng kem, Việt Nam vàng.

   Chị chọn hướng B (design-demos/vutru-b-hanh-trinh.html, kế hoạch docs/vu-tru-3d/ke-hoach.md).
   Ý lấy từ Gravity Lab (thuyhuongctu/Gravity-Lab, src/lib/journey3d.ts, cùng tác giả): nhìn từ
   quỹ đạo xuống mép cong Trái Đất lúc bình minh. bến Phù Sa (Cần Thơ) sáng lên; 49 cung bay tới 49 nền kinh tế
   còn lại trong khung dữ liệu WBES của luận án (Việt Nam là điểm xuất phát), hạt sáng chạy dọc cung
   về Cần Thơ như dữ liệu đổ về.

   Đất liền: Natural Earth ne_10m (phạm vi công cộng), cùng tệp assets/data/dia-cau-dat-lien.json
   với địa cầu ở các trang con, vẽ thành ảnh phẳng rồi bọc lên quả cầu. Toạ độ 50 nền kinh tế là tâm
   quốc gia gần đúng, chỉ để đặt chấm. Cùng danh sách với địa cầu ở trang con (dia-cau-trang-con.js);
   sửa danh sách thì sửa cả hai. assets/js/dia-cau-3d.js (địa cầu cũ của trang chủ) giữ lại làm hồ sơ, không nạp nữa.
   Quần đảo Hoàng Sa, Trường Sa có chấm và nhãn, như địa cầu ở trang con.

   Tăng cường lũy tiến: trình nạp ở cuối index.html chỉ nạp tệp này khi có WebGL, không bật «Tiết kiệm
   dữ liệu», không ở mạng 2G/3G. Khi chưa có cảnh (hoặc không bao giờ có), khung hiện ảnh tĩnh
   assets/img/vu-tru-poster-v4.webp. Giảm chuyển động: vẽ một khung đứng yên, cung đã đầy đủ.
   Cuộn xuống thì máy quay cất cánh: bay lên, lùi xa khỏi Trái Đất (tiến độ do vu-tru-chuong.js báo
   qua sự kiện «vt-cuon»; PR 2, 12/12/2026). Ra khỏi màn hình hoặc ẩn tab thì dừng vẽ. Có nút «Dừng chuyển động» (WCAG 2.2.2, như nút dừng phim).
   Mất ngữ cảnh WebGL thì trả lại ảnh tĩnh. Cảnh chỉ để trang trí (aria-hidden).
   17/12/2026: Trái Đất ảnh vệ tinh NASA thay Trái Đất đất sét (chị chọn bản ghép A + B, PR #270); cung vàng phù sa mảnh,
   viền Việt Nam, Mặt Trăng (bối cảnh thể chế, WGI) ở đúng tuần trăng âm lịch. Ảnh tĩnh lúc chờ: vu-tru-poster-v5.webp.
   Cùng ngày, bổ sung năm yếu tố còn thiếu: Mặt Trời ló trên đường cong Trái Đất, Trạm Hương + vệ tinh + tàu thăm dò tự dựng,
   mây vệ tinh thật, dải Ngân Hà (NASA SVS), sao nhấp nháy, sao băng, Mặt Trăng trôi chậm.
   17/12/2026 (chị: «cho quả địa cầu có thể chạm vào để xoay»): chạm hoặc bấm giữ lên quả địa cầu rồi kéo để xoay; thả tay thì
   quả cầu trôi thêm một chút, vài giây sau tự quay về chỗ Việt Nam. Trên điện thoại kéo ngang là xoay, vuốt dọc vẫn là cuộn trang.
   ============================================================ */
(function () {
  'use strict';
  var khung = document.getElementById('vu-tru'), san = document.getElementById('vt-san');
  if (!khung || !san || typeof THREE === 'undefined' || !window.fetch) return;

  var giam = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var RAD = Math.PI / 180;
  var CT = [105.78, 10.03];
  // [kinh độ, vĩ độ] — 50 nền kinh tế khung WBES (Việt Nam là Cần Thơ, bỏ khi vẽ cung)
  var NUOC = [[67.7,33.9],[45,40.1],[47.6,40.1],[90.4,23.7],[90.4,27.5],[114.7,4.5],[104.9,12.6],[104.2,35.9],[178.1,-17.7],[43.4,42.3],[79,20.6],[113.9,-0.8],[43.7,33.2],[34.9,31],[138.3,36.2],[36.2,30.6],[66.9,48],[47.5,29.3],[74.8,41.2],[102.5,19.9],[35.9,33.9],[102,4.2],[103.8,46.9],[96,21.9],[84.1,28.4],[55.9,21.5],[69.3,30.4],[144,-6.3],[121.8,12.9],[51.2,25.35],[127.8,35.9],[45.1,23.9],[160.2,-9.6],[80.8,7.9],[121,23.7],[71.3,38.9],[101,15.9],[125.7,-8.9],[59.6,39],[64.6,41.4],[167,-15.4],[105.78,10.03],[48.5,15.6],[114.2,22.3],[103.8,1.35],[73.2,3.2],[50.56,26.07],[173,1.45],[-172.1,-13.76],[-175.2,-21.18]];
  var DAO = [
    { vi: 'QĐ. Hoàng Sa', en: 'Hoàng Sa (VN)', fr: 'Hoàng Sa (VN)', at: [112.0, 16.6], cham: [[111.6, 16.5], [112.3, 16.8], [111.2, 15.8]] },
    { vi: 'QĐ. Trường Sa', en: 'Trường Sa (VN)', fr: 'Trường Sa (VN)', at: [114.3, 10.2], cham: [[114.3, 10.4], [112.9, 9.9], [115.8, 10.7], [114.4, 11.4]] }
  ];
  // Bảng màu «pastel» của chế độ Vũ trụ trong app M-AIDA Lab 8.0 (cùng tác giả): biển xanh phấn, đất hồng
  // kem, Việt Nam vàng; sợi bay theo màu các hành tinh pastel; thiên hà kem – hồng – xanh phấn
  // 13/12/2026: chỉnh theo bản quay màn hình chế độ Cosmos (nền tối) của M-AIDA Lab 8.0 chị gửi: không gian đen xanh,
  // bụi sao và tinh vân vàng, hành tinh thủy tinh viền xanh ngọc / xanh lam / vàng / lục. Trái Đất đất sét: biển xanh đậm,
  // đất màu cát, Việt Nam vàng; sợi bay theo bốn màu viền hành tinh.
  var MAU = { bien: '#143648', bienSang: '#1f566b', dat: '#eadfc6', vienDat: '#b89c6c', vn: '#ffbb4a', vienVN: '#d28f1e', dao: '#ffc46b',
    vang: 0xffbb4a, hong: 0x7fd1db, kem: 0xfff4e4,
    soi: [0xffbb4a, 0x7fd1db, 0x9db2ea, 0xff9dbb, 0xf2d08a, 0xff9e7a],
    gIn: '#fff3d6', gGiua: '#f6b070', gNgoai: '#a85878', tinhVan: ['#f0b860', '#3c6fa0', '#c0507a', '#c98a3a', '#2f5f8a'] };
  // viền và lõi của bốn kiểu hành tinh thủy tinh: xanh ngọc, xanh lam, vàng, hồng sen (hồng sen là màu riêng của trang này,
  // M-AIDA dùng lục; chị dặn 13/12/2026: «không nên mô phỏng y chang M-AIDA 8.0, cần có điểm nhấn»)
  var KINH = [[0x7fd1db, 0x1d4c5a], [0x9db2ea, 0x3a4f86], [0xf2c14e, 0xb07f2a], [0xff9dbb, 0x8f3d5c]];
  var HEP = window.innerWidth < 720, HE = HEP ? 0.45 : 1; // điện thoại: ít hạt hơn, như M-AIDA
  var VN = [[107.97,21.51],[107.81,21.5],[107.64,21.37],[107.41,21.29],[107.37,21.13],[107.17,20.95],[107.08,21.0],[106.98,20.97],[106.89,20.95],[106.76,20.99],[106.68,21],[106.74,20.81],[106.55,20.53],[106.52,20.29],[106.17,19.99],[105.98,19.94],[105.81,19.47],[105.79,19.29],[105.64,19.06],[105.73,18.78],[105.81,18.65],[105.89,18.5],[106.14,18.26],[106.41,18.05],[106.46,17.87],[106.36,17.77],[106.52,17.66],[106.93,17.22],[107.18,16.9],[107.55,16.64],[107.59,16.57],[107.8,16.4],[107.88,16.31],[107.99,16.34],[108.09,16.24],[108.21,16.09],[108.27,16.09],[108.29,15.99],[108.45,15.76],[108.67,15.48],[108.82,15.38],[108.94,15.0],[109.08,14.72],[109.14,14.38],[109.21,14.15],[109.25,14.05],[109.29,13.77],[109.25,13.59],[109.27,13.28],[109.38,13.03],[109.42,12.72],[109.38,12.67],[109.27,12.71],[109.31,12.39],[109.22,12.07],[109.26,11.96],[109.22,11.96],[109.2,12.0],[109.17,11.91],[109.19,11.77],[109.17,11.66],[109.04,11.59],[108.99,11.34],[108.7,11.2],[108.42,11.04],[108.18,10.92],[108.0,10.72],[107.56,10.55],[107.38,10.46],[107.23,10.42],[107.09,10.5],[107.02,10.63],[106.98,10.62],[106.95,10.4],[106.81,10.43],[106.61,10.46],[106.7,10.46],[106.78,10.38],[106.76,10.3],[106.49,10.3],[106.6,10.23],[106.78,10.15],[106.71,10.06],[106.66,9.95],[106.6,9.86],[106.45,9.94],[106.18,10.14],[106.56,9.72],[106.54,9.6],[106.38,9.56],[105.93,9.96],[106.11,9.67],[106.21,9.5],[106.17,9.4],[105.4,8.96],[105.19,8.71],[104.89,8.58],[104.9,8.75],[104.81,9.19],[104.9,9.82],[105.09,9.9],[105.08,10.0],[104.97,10.1],[104.8,10.2],[104.66,10.17],[104.59,10.27],[104.43,10.41],[104.51,10.46],[104.69,10.52],[104.85,10.53],[104.98,10.66],[105.06,10.73],[105.02,10.89],[105.16,10.9],[105.31,10.85],[105.41,10.95],[105.58,10.97],[105.75,10.99],[105.85,10.86],[105.94,10.88],[106.1,10.8],[106.13,10.92],[106.16,11.04],[105.89,11.24],[105.86,11.37],[105.83,11.56],[105.85,11.63],[105.93,11.65],[106.01,11.76],[106.24,11.71],[106.4,11.69],[106.41,11.74],[106.41,11.95],[106.63,11.97],[106.77,12.05],[107.05,12.18],[107.21,12.3],[107.33,12.32],[107.45,12.3],[107.54,12.43],[107.54,12.71],[107.48,12.93],[107.55,13.22],[107.59,13.52],[107.46,13.82],[107.36,14.02],[107.33,14.13],[107.36,14.37],[107.49,14.55],[107.52,14.71],[107.53,14.87],[107.48,14.98],[107.56,15.06],[107.63,15.19],[107.62,15.31],[107.46,15.47],[107.28,15.62],[107.19,15.75],[107.19,15.84],[107.39,15.95],[107.4,16.04],[107.3,16.08],[107.07,16.28],[106.93,16.35],[106.85,16.52],[106.79,16.49],[106.7,16.46],[106.64,16.54],[106.55,16.65],[106.53,16.88],[106.47,16.98],[106.33,17.14],[106.01,17.41],[105.9,17.53],[105.69,17.74],[105.6,17.92],[105.52,18.08],[105.4,18.18],[105.27,18.23],[105.11,18.41],[105.09,18.5],[105.14,18.62],[105.11,18.68],[104.72,18.8],[104.52,18.93],[104.11,19.2],[103.92,19.27],[103.9,19.34],[104.03,19.42],[104.05,19.56],[104.03,19.68],[104.13,19.68],[104.55,19.61],[104.74,19.75],[104.81,19.9],[104.93,20.02],[104.89,20.17],[104.81,20.22],[104.68,20.23],[104.66,20.33],[104.5,20.41],[104.37,20.44],[104.48,20.53],[104.58,20.6],[104.53,20.69],[104.35,20.82],[104.1,20.95],[103.88,20.86],[103.71,20.72],[103.56,20.74],[103.21,20.84],[102.88,21.2],[102.87,21.34],[102.91,21.51],[102.96,21.63],[102.92,21.71],[102.84,21.73],[102.8,21.8],[102.74,21.68],[102.66,21.68],[102.63,21.77],[102.58,21.9],[102.44,22.03],[102.18,22.28],[102.18,22.41],[102.3,22.55],[102.41,22.71],[102.47,22.75],[102.6,22.7],[102.83,22.59],[102.94,22.47],[103.0,22.45],[103.14,22.54],[103.19,22.64],[103.3,22.76],[103.36,22.75],[103.49,22.59],[103.57,22.73],[103.64,22.77],[103.94,22.54],[103.99,22.59],[104.05,22.75],[104.21,22.81],[104.3,22.71],[104.53,22.8],[104.63,22.82],[104.74,22.86],[104.81,23.01],[104.86,23.14],[105.0,23.19],[105.24,23.32],[105.35,23.31],[105.5,23.18],[105.55,23.07],[105.78,22.97],[105.9,22.93],[106.0,22.98],[106.15,22.97],[106.25,22.87],[106.34,22.86],[106.54,22.91],[106.78,22.78],[106.7,22.64],[106.58,22.57],[106.54,22.39],[106.59,22.32],[106.65,22.24],[106.66,22.02],[106.7,21.99],[106.79,21.98],[106.92,21.92],[107.01,21.89],[107.06,21.79],[107.27,21.71],[107.43,21.64],[107.64,21.61],[107.8,21.64],[107.97,21.51]];

  var R = 60;

  function vec(lon, lat) { var p = lat * RAD, l = lon * RAD; return new THREE.Vector3(Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)); }

  var r;
  try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); } catch (e) { return; }
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  r.setClearColor(0x000000, 0);
  san.appendChild(r.domElement);
  r.domElement.setAttribute('aria-hidden', 'true');

  var sc = new THREE.Scene();
  var cam = new THREE.PerspectiveCamera(38, 1, 0.1, 1600);

  // ---- Hạt mịn, phối như chế độ Vũ trụ của M-AIDA Lab 8.0 ----
  // chấm mềm: một vệt sáng tròn mờ dần, dùng cho mọi hạt
  function chamMem(trong, giua) {
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, trong); g.addColorStop(0.25, giua); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  var CHAM = chamMem('rgba(255,255,255,1)', 'rgba(255,255,255,.35)');
  // Lớp trời đi theo máy quay (như nền xa vô tận): sao, thiên hà, tinh vân luôn nằm trong khung, ở nửa trên
  var nenTroi = new THREE.Group(); cam.add(nenTroi); sc.add(cam);
  var CONG = THREE.AdditiveBlending;
  function tronMau(a, b, t) { return new THREE.Color(a).lerp(new THREE.Color(b), t); }
  // sao: vỏ cầu xa, chỉ nửa trời phía trên
  (function () {
    var n = Math.round(4200 * HE), p = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var D = 700 + Math.random() * 500, nuaCao = D * 0.42;
      p.set([(Math.random() - 0.5) * nuaCao * 5, (Math.random() * 1.15 - 0.35) * nuaCao, -D], i * 3);
    }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    nenTroi.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 3.0, map: CHAM, color: 0xfff1d8, transparent: true, opacity: 0.9, depthWrite: false })));
  })();
  // sao nửa trời phía dưới: ở cảnh mở đầu nằm khuất sau Trái Đất, lộ ra khi máy quay bay vào không gian (13/12/2026)
  (function () {
    var n = Math.round(2600 * HE), p = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var D = 700 + Math.random() * 500, nuaCao = D * 0.42;
      p.set([(Math.random() - 0.5) * nuaCao * 5, -(0.3 + Math.random() * 0.75) * nuaCao, -D], i * 3);
    }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    nenTroi.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 2.9, map: CHAM, color: 0xfff1d8, transparent: true, opacity: 0.8, depthWrite: false })));
  })();
  // thiên hà xoắn bốn nhánh lơ lửng sau chân trời, quay rất chậm
  var thienHa = new THREE.Group(); thienHa.position.set(330, 170, -1000); thienHa.rotation.set(1.15, 0.2, -0.45); thienHa.scale.setScalar(1.9); nenTroi.add(thienHa);
  (function () {
    var n = Math.round(15000 * HE), p = new Float32Array(n * 3), m = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var r0 = Math.pow(Math.random(), 1.6) * 150, goc = (i % 4) / 4 * Math.PI * 2 + r0 * 0.042;
      p.set([Math.cos(goc) * r0 + (Math.random() - 0.5) * (4 + r0 * 0.18), (Math.random() - 0.5) * (2 + 12 / (1 + r0 * 0.1)), Math.sin(goc) * r0 + (Math.random() - 0.5) * (4 + r0 * 0.18)], i * 3);
      var cl = r0 < 55 ? tronMau(MAU.gIn, MAU.gGiua, r0 / 55) : tronMau(MAU.gGiua, MAU.gNgoai, Math.min(1, (r0 - 55) / 95));
      m.set([cl.r, cl.g, cl.b], i * 3);
    }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(m, 3));
    thienHa.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 2.2, map: CHAM, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, blending: CONG })));
    var loi = new THREE.Sprite(new THREE.SpriteMaterial({ map: chamMem('rgba(255,238,220,1)', 'rgba(255,158,140,.45)'), blending: CONG, depthWrite: false, transparent: true }));
    loi.scale.set(70, 70, 1); thienHa.add(loi);
  })();
  // tinh vân pastel: những đám mây mờ ghép từ nhiều vệt tròn
  (function () {
    function may(mau, hat) {
      var c = document.createElement('canvas'); c.width = c.height = 256; var x = c.getContext('2d');
      var col = new THREE.Color(mau), s0 = hat * 131 + 7, rnd = function () { return (s0 = s0 * 16807 % 2147483647) / 2147483647; };
      for (var k = 0; k < 22; k++) {
        var u = 128 + (rnd() - 0.5) * 120, v = 128 + (rnd() - 0.5) * 120, rr = 30 + rnd() * 70, g = x.createRadialGradient(u, v, 0, u, v, rr);
        g.addColorStop(0, 'rgba(' + (col.r * 255 | 0) + ',' + (col.g * 255 | 0) + ',' + (col.b * 255 | 0) + ',' + (0.08 + rnd() * 0.12) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = g; x.fillRect(0, 0, 256, 256);
      }
      return new THREE.CanvasTexture(c);
    }
    var so = HEP ? 4 : 7;
    for (var i = 0; i < so; i++) {
      var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: may(MAU.tinhVan[i % MAU.tinhVan.length], i), transparent: true, opacity: 0.2, depthWrite: false, blending: CONG }));
      var to = 420 + (i % 3) * 160; sp.scale.set(to, to, 1);
      sp.position.set((i - so / 2) * 170 + (i % 2 ? 60 : -60), 120 + (i % 4) * 70, -1100 - (i % 3) * 60);
      nenTroi.add(sp);
    }
  })();

  // Ánh sáng như studio nặn đất sét: trời tím nhạt phủ trên, đất phản đào phía dưới, đèn chính ấm từ
  // trước bên trái để gờ đất nổi bóng, đèn viền hoàng hôn phía sau
  sc.add(new THREE.HemisphereLight(0xe3ecff, 0x1c2a3a, 0.72));
  var mt = new THREE.DirectionalLight(0xfff4e8, 0.8); mt.position.set(-40, 50, 35); sc.add(mt);
  var vien = new THREE.DirectionalLight(0x7fd1db, 0.55); vien.position.set(10, 8, -70); sc.add(vien);

  // Trái Đất: nhóm "tdat" đặt tâm dưới khung hình; nhóm con "dia" theo toạ độ địa lý
  var tdat = new THREE.Group(); tdat.position.set(0, -R - 11, 0); sc.add(tdat);
  var dia = new THREE.Group(); tdat.add(dia);

  // Xoay để bến Phù Sa nằm giữa phần nhìn thấy, hơi ngả về phía máy quay; phía Bắc ngả ra sau
  // (Nhật Bản, Trung Á ở phía chân trời), các cung tỏa ra trên mặt cầu thay vì dồn ở chân trời
  var dich = new THREE.Vector3(0, Math.cos(0.13), Math.sin(0.13));
  var q1 = new THREE.Quaternion().setFromUnitVectors(vec(CT[0], CT[1]), dich);
  var bac = new THREE.Vector3(0, 1, 0).applyQuaternion(q1);
  var np = bac.clone().sub(dich.clone().multiplyScalar(bac.dot(dich))).normalize();
  var sau = new THREE.Vector3(0, 0, -1); sau.sub(dich.clone().multiplyScalar(sau.dot(dich))).normalize();
  var gocXoay = Math.atan2(new THREE.Vector3().crossVectors(np, sau).dot(dich), np.dot(sau));
  var qGoc = new THREE.Quaternion().setFromAxisAngle(dich, gocXoay).multiply(q1);
  dia.quaternion.copy(qGoc);

  function datSet(mau, them) {
    var m = new THREE.MeshStandardMaterial({ color: mau, roughness: 0.92, metalness: 0 });
    if (them) for (var k in them) m[k] = them[k];
    return m;
  }
  /* 17/12/2026: Trái Đất ảnh vệ tinh (chị chọn bản ghép A + B, PR #270: «trông thật hơn», có nét riêng).
     Ảnh NASA Blue Marble (ngày), Black Marble (đèn đêm), mặt nạ biển và địa hình (phạm vi công cộng, lấy qua gói
     three-globe, MIT), trong assets/img/vu-tru-that/. Ranh ngày đêm theo hướng Mặt Trời: bình minh vừa qua Mekong Delta,
     phía tây còn đêm với đèn thành phố. Mây sinh bằng nhiễu, không tải ảnh mây. Màn lớn tải ảnh 4K, còn lại 2K. */
  // 17/12/2026 (bổ sung năm yếu tố còn thiếu): Mặt Trời hiện trong cảnh. Ở cảnh mở đầu Mặt Trời vừa ló khỏi đường cong
  // Trái Đất (MT_BINH_MINH), ranh sáng tối đi qua Mekong Delta; bay lên các chặng sau thì trời sáng dần (MT_NGAY).
  var MT_BINH_MINH = new THREE.Vector3(0.38, 0.16, -0.91).normalize(), MT_NGAY = new THREE.Vector3(1, 0.32, -0.12).normalize();
  // chỗ vẽ đĩa Mặt Trời ở cảnh mở đầu: sát trên đường cong Trái Đất nhìn từ máy quay (thấp hơn hướng chiếu sáng, để vừa thấy
  // Mặt Trời ló lên vừa thấy Mekong Delta lúc rạng sáng); các chặng sau trùng với hướng chiếu sáng
  var MT_HINH = new THREE.Vector3(0.05, window.innerWidth < 720 ? -0.47 : -0.385, -0.92).normalize(), huongMT = new THREE.Vector3();   // điện thoại: thấp hơn, chỉ ló quầng sáng, khỏi chói vào hàng nút
  var MAT_TROI = MT_BINH_MINH.clone();
  var ANH_TD = 'assets/img/vu-tru-that/', lonManh = Math.max(screen.width || 0, screen.height || 0) * (window.devicePixelRatio || 1) >= 1800;
  var taiAnh = new THREE.LoadingManager(), boTai = new THREE.TextureLoader(taiAnh), daTai = false;
  function anhTD(ten) { var t = boTai.load(ANH_TD + ten); t.wrapS = THREE.RepeatWrapping; t.anisotropy = Math.min(4, r.capabilities.getMaxAnisotropy()); return t; }
  var UNI = { ngay: { value: anhTD(lonManh ? 'trai-dat-ngay-4k.webp' : 'trai-dat-ngay-2k.webp') }, dem: { value: anhTD(lonManh ? 'trai-dat-dem-4k.webp' : 'trai-dat-dem-2k.webp') },
    nuoc: { value: anhTD('trai-dat-nuoc-1k.webp') }, diaHinh: { value: anhTD('trai-dat-dia-hinh-1k.webp') }, matTroi: { value: MAT_TROI }, tg: { value: 0 }, may: { value: anhTD('may-2k.webp') } };
  var VS_TD = 'varying vec2 vUv; varying vec3 vN; varying vec3 vW;' +
    'void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }';
  // ảnh phẳng có kinh độ 0 ở giữa; SphereGeometry bắt đầu u=0 ở -x: lệch một phần tư vòng cho khớp vec() (như bản đất sét cũ)
  // Mây: ảnh mây vệ tinh (Natural Earth III của Tom Patterson, phạm vi công cộng; qua turban/webgl-earth và three-globe),
  // trôi chậm theo thời gian, có bóng đổ lệch về phía khuất nắng. Gần ranh sáng tối mặt đất và mây ngả màu cam bình minh.
  var FS_TD = 'uniform sampler2D ngay, dem, nuoc, diaHinh, may; uniform vec3 matTroi; uniform float tg; varying vec2 vUv; varying vec3 vN; varying vec3 vW;' +
    'void main(){ vec2 u=vec2(vUv.x+0.25,vUv.y); vec3 N=normalize(vN), L=normalize(matTroi), V=normalize(cameraPosition-vW);' +
    ' float d=dot(N,L), sang=smoothstep(-0.12,0.22,d); vec3 cN=texture2D(ngay,u).rgb, cD=texture2D(dem,u).rgb;' +
    ' float bien=texture2D(nuoc,u).r, cao=texture2D(diaHinh,u).r; vec2 um=vec2(u.x+tg*0.00035,u.y);' +
    ' float m=texture2D(may,um).r, bong=texture2D(may,um+vec2(0.0035,0.0018)).r;' +
    ' vec3 mau=cN*(0.06+1.05*max(d,0.0))*(0.92+0.16*cao)*(1.0-0.38*bong);' +
    ' vec3 H=normalize(L+V); mau+=vec3(1.0,0.93,0.8)*pow(max(dot(N,H),0.0),60.0)*bien*0.5*sang*(1.0-m);' +
    ' float ranh=smoothstep(0.38,0.02,d)*smoothstep(-0.16,0.04,d); vec3 nang=mix(vec3(1.0),vec3(1.28,0.8,0.55),ranh);' +
    ' mau=mix(mau,vec3(0.98)*(0.06+1.05*max(d,0.0)),smoothstep(0.08,0.75,m))*nang;' +
    ' vec3 den=cD*vec3(1.0,0.78,0.45)*1.7*(1.0-sang)*(1.0-m*0.85); vec3 toi=cN*vec3(0.035,0.05,0.085)*(1.0-sang);' +
    ' float fr=pow(1.0-max(dot(N,V),0.0),3.0); vec3 vien=mix(vec3(0.32,0.6,1.0),vec3(1.0,0.56,0.26),ranh*0.85);' +
    ' gl_FragColor=vec4(mau*sang+den+toi+vien*fr*0.5*smoothstep(-0.3,0.5,d),1.0); }';
  var FS_KQ = 'uniform vec3 matTroi; varying vec2 vUv; varying vec3 vN; varying vec3 vW;' +
    'void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vW); float fr=pow(1.0-abs(dot(N,V)),2.6);' +
    ' float d=dot(N,normalize(matTroi)); float ranh=smoothstep(0.5,0.0,abs(d));' +
    ' gl_FragColor=vec4(mix(vec3(0.35,0.62,1.0),vec3(1.0,0.58,0.28),ranh*0.8),fr*smoothstep(-0.45,0.35,d)*(0.85+0.5*ranh)); }';
  var cau = new THREE.Mesh(new THREE.SphereGeometry(R, 128, 96), new THREE.ShaderMaterial({ uniforms: UNI, vertexShader: VS_TD, fragmentShader: FS_TD }));
  dia.add(cau);
  var khi = new THREE.Mesh(new THREE.SphereGeometry(R * 1.025, 96, 64), new THREE.ShaderMaterial({ uniforms: { matTroi: UNI.matTroi },
    vertexShader: VS_TD, fragmentShader: FS_KQ, transparent: true, side: THREE.BackSide, blending: CONG, depthWrite: false }));
  tdat.add(khi);
  /* Mặt Trăng (17/12/2026, từ bản ghép A + B): hình minh họa cho bối cảnh thể chế (WGI), biến điều tiết quan hệ
     quốc tế hóa – hiệu quả trong luận án; không phải kết quả ước lượng. Ảnh NASA LRO. Đặt cạnh Trái Đất, hiện rõ ở
     chặng «50 nền kinh tế» khi máy quay lùi xa. Phần sáng theo đúng tuần trăng âm lịch hôm nay (tuổi trăng tính từ kỳ
     trăng mới 06/01/2000 18:14 UTC, chu kỳ 29,53 ngày): hướng chiếu sáng tính lại theo máy quay mỗi khung. */
  var TUOI_TRANG = (((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588853 + 29.530588853) % 29.530588853;
  var PHA_TRANG = TUOI_TRANG / 29.530588853;
  var UNI_MT = { anh: { value: anhTD('mat-trang-1k.webp') }, chieu: { value: new THREE.Vector3(1, 0, 0) } };
  var trang = new THREE.Mesh(new THREE.SphereGeometry(16, 64, 48), new THREE.ShaderMaterial({ uniforms: UNI_MT, vertexShader: VS_TD,
    fragmentShader: 'uniform sampler2D anh; uniform vec3 chieu; varying vec2 vUv; varying vec3 vN; varying vec3 vW;' +
      'void main(){ vec3 c=texture2D(anh,vUv).rgb; float d=dot(normalize(vN),normalize(chieu)); gl_FragColor=vec4(c*(0.035+1.1*smoothstep(-0.04,0.3,d)),1.0); }' }));
  trang.visible = false; sc.add(trang);   // chỗ đứng đặt trong datTram, theo khung nhìn chặng 3
  var nhanTrang = document.createElement('span'); nhanTrang.className = 'vt-nhan vt-nhan-trang'; nhanTrang.setAttribute('aria-hidden', 'true');
  // 24/12/2026 (chị: «gắn link liên kết đến các trang mà web có đề cập như trang về thể chế»): bấm nhãn này thì mở trang
  // chính thức của bộ chỉ số WGI. Nhãn nằm ở lớp nền (sau nội dung, trong khối aria-hidden) nên không làm thẻ <a> được:
  // bắt cú bấm theo toạ độ, y như nhãn Hương Station (ganTram). Người dùng bàn phím có liên kết WGI ngay trong chữ thẻ «03 · Dữ liệu».
  var WGI_URL = 'https://www.worldbank.org/en/publication/worldwide-governance-indicators';
  function hienThat(el) {   // lớp «hien» chỉ được vòng vẽ cập nhật; vòng vẽ dừng thì nó đứng yên, nên đo độ mờ thật cả chuỗi cha
    for (var o = 1; el && el.nodeType === 1; el = el.parentElement) {
      var cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      o *= parseFloat(cs.opacity) || 0;
    }
    return o > 0.5;
  }
  function ganWGI(x, y, dich) {
    if (!nhanTrang.classList.contains('hien') || root.classList.contains('vt-qua') || !hienThat(nhanTrang)) return false;
    if (dich && dich.closest && dich.closest('a, button, input, select, textarea, label, summary, dialog, [role=button]')) return false;
    // bấm vào chữ đọc được (đoạn văn, tiêu đề, thẻ chương) thì là bấm chữ, không phải bấm nhãn nằm dưới nó
    if (dich && dich.closest && dich.closest('p, h1, h2, h3, h4, li, figcaption, blockquote, .vt-the')) return false;
    var nr = nhanTrang.getBoundingClientRect();
    return x >= nr.left - 6 && x <= nr.right + 6 && y >= nr.top - 6 && y <= nr.bottom + 6;
  }
  nhanTrang.innerHTML = '<span class="lang-vi">Bối cảnh thể chế (WGI)</span><span class="lang-en">Institutional context (WGI)</span><span class="lang-fr">Contexte institutionnel (WGI)</span>';
  san.appendChild(nhanTrang);
  var trucDung = new THREE.Vector3(0, 1, 0), tuTrang = new THREE.Vector3(), viTrang = new THREE.Vector3(), trangGoc = null;
  function chieuTrang() {
    // nhìn từ máy quay: trăng tròn khi Mặt Trời ở sau lưng người xem, trăng mới khi ở sau Mặt Trăng; trăng đầu tháng sáng bên phải
    tuTrang.copy(cam.position).sub(trang.position).normalize();
    UNI_MT.chieu.value.copy(tuTrang).applyAxisAngle(trucDung, Math.PI - PHA_TRANG * 2 * Math.PI);
  }
  /* ---- 17/12/2026: năm yếu tố còn thiếu của một cảnh vũ trụ (chị duyệt «Ok làm») ----
     1. Mặt Trời: đĩa sáng, quầng chói và vệt ngang, đặt ở vô cực theo MAT_TROI; Trái Đất che dần khi Mặt Trời xuống sau đường cong.
     2. Vật thể nhân tạo, tự dựng bằng hình khối (không dùng tranh có bản quyền): Trạm Hương và một vệ tinh quay quanh Trái Đất,
        một tàu thăm dò ở chặng cuối «Câu hỏi tiếp theo».
     3. Mây thật: trong shader Trái Đất phía trên.  4. Dải Ngân Hà: ảnh NASA SVS Deep Star Maps 2020 (phạm vi công cộng).
     5. Chuyển động: mây trôi, vệ tinh quay, sao nhấp nháy, sao băng thưa, Mặt Trăng trôi chậm. Giảm chuyển động: đứng yên. */
  var denMT = new THREE.DirectionalLight(0xfff2dc, 1.05); sc.add(denMT);
  var spMT = new THREE.Sprite(new THREE.SpriteMaterial({ map: chamMem('rgba(255,253,244,1)', 'rgba(255,224,170,.5)'), blending: CONG, depthWrite: false, transparent: true }));
  spMT.scale.set(190, 190, 1); sc.add(spMT);
  var spQuang = new THREE.Sprite(new THREE.SpriteMaterial({ map: chamMem('rgba(255,214,150,.55)', 'rgba(255,170,90,.16)'), blending: CONG, depthWrite: false, depthTest: false, transparent: true, opacity: 0.5 }));
  spQuang.scale.set(760, 760, 1); sc.add(spQuang);
  var spVet = new THREE.Sprite(new THREE.SpriteMaterial({ map: (function () {
    var c = document.createElement('canvas'); c.width = 256; c.height = 16; var x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 256, 0);
    g.addColorStop(0, 'rgba(255,230,190,0)'); g.addColorStop(0.5, 'rgba(255,244,220,.9)'); g.addColorStop(1, 'rgba(255,230,190,0)');
    x.fillStyle = g; x.fillRect(0, 5, 256, 6); return new THREE.CanvasTexture(c); })(), blending: CONG, depthWrite: false, transparent: true, opacity: 0.55 }));
  spVet.scale.set(540, 18, 1); sc.add(spVet);
  var viMT = new THREE.Vector3(), chieuMT = new THREE.Vector3();
  // Mặt Trời có bị Trái Đất che không (tia từ máy quay theo hướng Mặt Trời cắt quả cầu): quầng chói tắt dần theo
  function doLoMT() {
    var oc = chieuMT.copy(tdat.position).sub(cam.position), tca = oc.dot(huongMT);
    if (tca < 0) return 1;
    var kc = Math.sqrt(Math.max(0, oc.lengthSq() - tca * tca));
    return Math.max(0, Math.min(1, (kc - R * 0.985) / (R * 0.09)));
  }
  // Dải Ngân Hà: quả cầu trời đi theo máy quay (chỉ theo vị trí), xoay để dải sáng vắt chéo phía sau chân trời
  var nganHa = new THREE.Mesh(new THREE.SphereGeometry(1480, 48, 32), new THREE.MeshBasicMaterial({ map: anhTD('ngan-ha-1k.webp'), side: THREE.BackSide,
    transparent: true, opacity: 0.6, depthWrite: false, blending: CONG }));
  nganHa.renderOrder = -3; nganHa.rotation.set(0.55, 2.2, 0.5); sc.add(nganHa);
  // Sao nhấp nháy: một lớp sao sáng riêng, mỗi sao một nhịp
  var UNI_SAO = { tg: { value: 0 }, tl: { value: r.getPixelRatio() } };
  (function () {
    var n = HEP ? 70 : 150, p = new Float32Array(n * 3), ph = new Float32Array(n);
    for (var i = 0; i < n; i++) { var D = 800 + Math.random() * 300, nc = D * 0.42; p.set([(Math.random() - 0.5) * nc * 5, (Math.random() * 1.6 - 0.8) * nc, -D], i * 3); ph[i] = Math.random() * 6.283; }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('pha', new THREE.BufferAttribute(ph, 1));
    nenTroi.add(new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: UNI_SAO, transparent: true, depthWrite: false, blending: CONG,
      vertexShader: 'attribute float pha; uniform float tg, tl; varying float vA; void main(){ vA=0.35+0.65*abs(sin(tg*(0.7+fract(pha)*1.3)+pha)); gl_PointSize=(2.2+fract(pha*3.7)*2.4)*tl; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'varying float vA; void main(){ float d=length(gl_PointCoord-0.5); gl_FragColor=vec4(vec3(1.0,0.96,0.88)*smoothstep(0.5,0.0,d)*vA,1.0); }' })));
  })();
  // Sao băng: một vệt sáng lướt qua trời, cách nhau 7–15 giây
  var sbG = new THREE.BufferGeometry(); sbG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
  var saoBang = new THREE.Line(sbG, new THREE.LineBasicMaterial({ color: 0xfff4dc, transparent: true, opacity: 0, blending: CONG, depthWrite: false }));
  saoBang.frustumCulled = false; nenTroi.add(saoBang);
  var sbLuc = 5, sbTu = new THREE.Vector3(), sbHuong = new THREE.Vector3();
  function veSaoBang(t) {
    if (t > sbLuc + 1.1) { sbLuc = t + 7 + Math.random() * 8; sbTu.set((Math.random() - 0.5) * 900, 120 + Math.random() * 230, -900); sbHuong.set(Math.random() < 0.5 ? -1 : 1, -0.35 - Math.random() * 0.3, 0).normalize(); }
    var k = (t - sbLuc) / 1.1;
    if (k < 0 || k > 1) { saoBang.material.opacity = 0; return; }
    var a = sbG.attributes.position, dau = 260 * k, duoi = Math.max(0, dau - 70);
    a.setXYZ(0, sbTu.x + sbHuong.x * dau, sbTu.y + sbHuong.y * dau, sbTu.z); a.setXYZ(1, sbTu.x + sbHuong.x * duoi, sbTu.y + sbHuong.y * duoi, sbTu.z);
    a.needsUpdate = true; saoBang.material.opacity = Math.sin(Math.PI * k) * 0.9;
  }
  // Vật liệu tàu: vỏ trắng, lá vàng cách nhiệt, pin mặt trời xanh thẫm, khung tối
  var VL = { vo: new THREE.MeshStandardMaterial({ color: 0xe9e6df, roughness: 0.5, metalness: 0.35, emissive: new THREE.Color(0x6f6a60), emissiveIntensity: 0.45 }),
    vang: new THREE.MeshStandardMaterial({ color: 0xd9a63c, roughness: 0.38, metalness: 0.8, emissive: new THREE.Color(0x7a5a18), emissiveIntensity: 0.5 }),
    pin: new THREE.MeshStandardMaterial({ color: 0x2a55b8, roughness: 0.32, metalness: 0.6, emissive: new THREE.Color(0x163a8a), emissiveIntensity: 0.8 }),
    toi: new THREE.MeshStandardMaterial({ color: 0x2b2e35, roughness: 0.7, metalness: 0.4 }),
    sen: new THREE.MeshStandardMaterial({ color: 0xff9dbb, roughness: 0.5, metalness: 0.2, emissive: new THREE.Color(0x7a2f4a), emissiveIntensity: 0.6 }) };
  function hop(w, h, d, vl, x, y, z) { var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), vl); m.position.set(x || 0, y || 0, z || 0); return m; }
  function tru(bk, dai, vl, truc) { var m = new THREE.Mesh(new THREE.CylinderGeometry(bk, bk, dai, 16), vl); if (truc === 'x') m.rotation.z = Math.PI / 2; else if (truc === 'z') m.rotation.x = Math.PI / 2; return m; }
  // Trạm Hương: lõi hai mô-đun, giàn ngang tám tấm pin, hai tấm tản nhiệt, một vành sen hồng (nét riêng của trang)
  var tram = new THREE.Group();
  tram.add(tru(0.46, 3.6, VL.vo, 'z')); var md2 = tru(0.38, 2.4, VL.vo, 'y'); md2.position.z = 0.5; tram.add(md2);
  var nut = new THREE.Mesh(new THREE.SphereGeometry(0.58, 20, 14), VL.vang); nut.position.z = 0.5; tram.add(nut);
  tram.add(hop(10, 0.16, 0.16, VL.toi));
  [-4.4, -3.2, 3.2, 4.4].forEach(function (x) { [-1.55, 1.55].forEach(function (y) { tram.add(hop(0.9, 2.7, 0.05, VL.pin, x, y, 0)); }); });
  tram.add(hop(0.05, 1.3, 0.7, VL.vo, -1.3, 0, -0.9)); tram.add(hop(0.05, 1.3, 0.7, VL.vo, 1.3, 0, -0.9));
  var vanhSen = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.06, 10, 40), VL.sen); vanhSen.position.z = -1.2; tram.add(vanhSen);
  // Vệ tinh: thân lá vàng, hai cánh pin, chảo thu
  var veTinh = new THREE.Group();
  veTinh.add(hop(0.9, 0.9, 1.3, VL.vang)); veTinh.add(hop(3.0, 0.05, 1.0, VL.pin, -2.1, 0, 0)); veTinh.add(hop(3.0, 0.05, 1.0, VL.pin, 2.1, 0, 0));
  var chao = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 10, 0, Math.PI * 2, 0, 1.0), new THREE.MeshStandardMaterial({ color: 0xf1efe9, roughness: 0.45, metalness: 0.3, side: THREE.DoubleSide }));
  chao.rotation.x = Math.PI; chao.position.y = -0.95; veTinh.add(chao);
  // hai quỹ đạo: mặt phẳng đi qua Mekong Delta để tàu lướt ngang cảnh mở đầu; vệ tinh nghiêng hơn, xa hơn
  function quyDao(vat, banKinh, nghieng, co) {
    var truc = new THREE.Group(); truc.position.copy(tdat.position);
    truc.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -Math.sin(0.13), Math.cos(0.13)).applyAxisAngle(new THREE.Vector3(0, 1, 0), nghieng).normalize());
    var quay = new THREE.Group(); truc.add(quay); vat.position.set(banKinh, 0, 0); vat.scale.setScalar(co); quay.add(vat); sc.add(truc); return quay;
  }
  var qdTram = quyDao(tram, R * 1.15, 0.0, HEP ? 1.2 : 1.5), qdVeTinh = quyDao(veTinh, R * 1.32, 0.9, 1.6);
  tram.rotation.set(0.5, 0.4, 0.2); veTinh.rotation.set(0.3, 0, 0.6);
  var nhanTram = document.createElement('span'); nhanTram.className = 'vt-nhan vt-nhan-tram'; nhanTram.setAttribute('aria-hidden', 'true');
  nhanTram.textContent = 'La Maison de Madame Hương'; // tên riêng của trạm, giữ nguyên ở cả ba thứ tiếng (17/12/2026)
  /* 17/12/2026 (chị: «trang có thể làm sáng tạo hơn ở chỗ kết hợp bấm chọn trên quả địa cầu 3D, ví dụ có Hương Station»):
     trạm bay quanh địa cầu bấm được. Bấm (hoặc chạm) vào trạm hay nhãn của nó thì mở «cửa trạm»: khối lập phương sáu tầng của
     trang Sơ đồ trạm (tram.html?nhung=1) trong một hộp thoại kính; bấm một phòng trên khối là tới trang ấy. Nhãn có thêm dòng mời
     bấm. Bàn phím và trình đọc màn hình dùng nút «Vào Hương Station» cạnh nút «Bay cùng Hương» (cùng mở hộp thoại này). */
  var moiTram = document.createElement('small'); moiTram.className = 'vt-moi-tram';
  moiTram.innerHTML = '<span class="lang-vi">Bấm để mở 6 tầng</span><span class="lang-en">Tap to open the 6 decks</span><span class="lang-fr">Touchez pour ouvrir les 6 ponts</span>';
  nhanTram.appendChild(moiTram);
  var tramMH = { x: -999, y: -999, hien: false }, cuaTram = null, nutTram = document.getElementById('vt-mo-tram');
  function ganTram(x, y, dich, rong) {
    if (!tramMH.hien || !khung.classList.contains('vu-tru')) return false;
    if (dich && dich.closest && dich.closest('a, button, input, select, textarea, label, summary, dialog, [role=button]')) return false;
    var nr = nhanTram.getBoundingClientRect();   // nhãn có thể bị kéo vào trong khung (mép màn hình hẹp), nên đo chính nó
    if (x >= nr.left - 10 && x <= nr.right + 10 && y >= nr.top - 10 && y <= nr.bottom + 10) return true;
    var rc = r.domElement.getBoundingClientRect(), dx = x - rc.left - tramMH.x, dy = y - rc.top - tramMH.y;
    return dx * dx + dy * dy < rong * rong;   // thân trạm
  }
  function moCuaTram() {
    if (!cuaTram) {
      cuaTram = document.createElement('dialog'); cuaTram.className = 'vt-cua-tram'; cuaTram.setAttribute('aria-labelledby', 'vt-ct-ten');
      cuaTram.innerHTML = '<div class="vt-ct-dau"><p class="vt-ct-ten" id="vt-ct-ten"><span class="vt-ct-den" aria-hidden="true"></span>Hương Station · <span class="lang-vi">sáu tầng trên một khối</span><span class="lang-en">six decks on one cube</span><span class="lang-fr">six ponts sur un cube</span></p>' +
        '<button type="button" class="vt-ct-dong"><span class="lang-vi">Đóng</span><span class="lang-en">Close</span><span class="lang-fr">Fermer</span> <span aria-hidden="true">✕</span></button></div>' +
        '<iframe class="vt-ct-khung" title="Hương Station: six decks on one cube" loading="lazy"></iframe>' +
        '<p class="vt-ct-chan"><span class="lang-vi">Kéo để xoay khối, bấm một phòng để đi tới.</span><span class="lang-en">Drag to turn the cube, tap a room to go there.</span><span class="lang-fr">Faites tourner le cube, touchez une pièce pour y aller.</span> <a href="tram.html"><span class="lang-vi">Mở trang Sơ đồ trạm</span><span class="lang-en">Open the station map</span><span class="lang-fr">Ouvrir le plan</span> →</a></p>';
      document.body.appendChild(cuaTram);
      cuaTram.querySelector('.vt-ct-dong').addEventListener('click', function () { cuaTram.close(); });
      cuaTram.addEventListener('click', function (e) { if (e.target === cuaTram) cuaTram.close(); });   // bấm ra nền mờ thì đóng
      cuaTram.addEventListener('close', function () { root.classList.remove('vt-cua-mo'); });
    }
    var kh = cuaTram.querySelector('iframe'); if (!kh.getAttribute('src')) kh.setAttribute('src', 'tram.html?nhung=1');
    if (typeof cuaTram.showModal !== 'function') { location.href = 'tram.html'; return; }   // trình duyệt rất cũ: mở thẳng trang sơ đồ
    if (!cuaTram.open) { cuaTram.showModal(); root.classList.add('vt-cua-mo'); }
  }
  if (nutTram) { nutTram.hidden = false; nutTram.addEventListener('click', moCuaTram); }
  window.__vtTram = { gan: ganTram, mo: moCuaTram, mh: tramMH };   // cho test
  var xNhan = 0, yNhan = 0;
  document.addEventListener('pointerdown', function (e) { xNhan = e.clientX; yNhan = e.clientY; }, true);
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || Math.abs(e.clientX - xNhan) + Math.abs(e.clientY - yNhan) > 10) return;   // vừa kéo quả cầu thì không tính là bấm
    if (ganTram(e.clientX, e.clientY, e.target, 46)) { e.preventDefault(); moCuaTram(); }
    else if (ganWGI(e.clientX, e.clientY, e.target)) { e.preventDefault(); window.open(WGI_URL, '_blank', 'noopener'); }
  });
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    root.classList.toggle('vt-tro-tram', ganTram(e.clientX, e.clientY, e.target, 40));
    root.classList.toggle('vt-tro-wgi', ganWGI(e.clientX, e.clientY, e.target));
  }, { passive: true });
  var nuaTram = 0;
  san.appendChild(nhanTram);
  var viTram = new THREE.Vector3(), tamTD = new THREE.Vector3();
  function biTraiDatChe(p) {
    var dv = tamTD.copy(p).sub(cam.position), dai = dv.length(); dv.multiplyScalar(1 / dai);
    var oc = chieuMT.copy(tdat.position).sub(cam.position), tca = oc.dot(dv);
    return tca > 0 && tca < dai && oc.lengthSq() - tca * tca < R * R;
  }
  // Tàu thăm dò ở chặng cuối: chảo lớn hướng về Trái Đất, cần dài, nguồn điện đồng vị; trôi rất chậm
  var tauDo = new THREE.Group();
  var chaoLon = new THREE.Mesh(new THREE.SphereGeometry(2.3, 36, 14, 0, Math.PI * 2, 0, 0.95), new THREE.MeshStandardMaterial({ color: 0xf3f1ea, roughness: 0.42, metalness: 0.25, side: THREE.DoubleSide }));
  chaoLon.scale.set(1, 0.42, 1); chaoLon.position.y = -0.2; tauDo.add(chaoLon);
  var than = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.6, 10), VL.vang); than.position.y = -1.1; tauDo.add(than);
  var loa = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.5, 12), VL.toi); loa.position.y = 1.35; tauDo.add(loa);
  [0, 2.094, 4.189].forEach(function (g) { var c = tru(0.03, 1.7, VL.toi, 'y'); c.position.set(Math.cos(g) * 0.75, 0.75, Math.sin(g) * 0.75); c.rotation.z = Math.cos(g) * 0.5; c.rotation.x = -Math.sin(g) * 0.5; tauDo.add(c); });
  var can = tru(0.045, 10, VL.vo, 'x'); can.position.set(5.6, -1.4, 0); can.rotation.y = 0.25; tauDo.add(can);
  for (var kc2 = 1; kc2 <= 6; kc2++) { var vg = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 6, 12), VL.vo); vg.position.set(1.2 + kc2 * 1.5, -1.4, -kc2 * 0.38); vg.rotation.y = Math.PI / 2; tauDo.add(vg); }
  var nguon = tru(0.2, 2.6, VL.toi, 'x'); nguon.position.set(-2.6, -1.5, 0.6); tauDo.add(nguon);
  tauDo.add(hop(0.7, 0.5, 0.5, VL.toi, -1.3, -1.9, -1.1));
  tauDo.scale.setScalar(HEP ? 2.2 : 2.8); tauDo.rotation.set(0.9, 0.3, -0.5); sc.add(tauDo);

  // Việt Nam: viền vàng phù sa mảnh trên ảnh vệ tinh; Hoàng Sa, Trường Sa: chấm vàng (nhãn HTML như cũ)
  dia.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(VN.map(function (p) { return vec(p[0], p[1]).multiplyScalar(R * 1.0015); })),
    new THREE.LineBasicMaterial({ color: 0xffc46b, transparent: true, opacity: 0.95 })));
  DAO.forEach(function (dd) { dd.cham.forEach(function (p) {
    var c = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffc46b }));
    c.position.copy(vec(p[0], p[1])).multiplyScalar(R + 0.1); dia.add(c);
  }); });

  // Bến Phù Sa (Cần Thơ): viên đất sét vàng nhô lên, vòng đất sét san hô thở nhịp quanh chân
  var vCT = vec(CT[0], CT[1]);
  var den = new THREE.Mesh(new THREE.SphereGeometry(0.75, 32, 24), datSet(MAU.vang, { emissive: new THREE.Color(0x7a4a10), emissiveIntensity: 0.35 }));
  den.position.copy(vCT).multiplyScalar(R + 0.45); dia.add(den);
  var quang = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.2, 14, 48), datSet(MAU.hong));
  quang.position.copy(vCT).multiplyScalar(R + 0.15); quang.lookAt(vCT.clone().multiplyScalar(R * 2)); dia.add(quang);

  // 49 cung theo vòng lớn, cao dần theo khoảng cách
  var CUNG = [], SO_DIEM = 64, hatGeo = new THREE.SphereGeometry(0.3, 12, 10);
  NUOC.forEach(function (n, i) {
    if (n[0] === CT[0] && n[1] === CT[1]) return;
    var b = vec(n[0], n[1]), w = vCT.angleTo(b), s = Math.sin(w);
    if (s < 1e-4) return;
    var diem = [];
    for (var k = 0; k <= SO_DIEM; k++) {
      var t = k / SO_DIEM;
      var v = vCT.clone().multiplyScalar(Math.sin((1 - t) * w) / s).add(b.clone().multiplyScalar(Math.sin(t * w) / s)).normalize();
      diem.push(v.multiplyScalar(R * (1.004 + (0.012 + 0.065 * w) * Math.sin(Math.PI * t))));
    }
    // sợi đất sét tròn theo cung; vẽ dần theo từng đoạn ống (chỉ số tam giác xếp theo chiều dài)
    var g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(diem), SO_DIEM, 0.085, 6, false);
    var tong = g.index.count;
    g.setDrawRange(0, giam ? tong : 0);
    // 17/12/2026: sợi vàng phù sa phát sáng mảnh, hợp với ảnh vệ tinh (thay sợi đất sét nhiều màu)
    dia.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: [0xffc46b, 0xffd98f, 0xf2b35a][i % 3], transparent: true, opacity: 0.85 })));
    var cham = new THREE.Mesh(hatGeo, new THREE.MeshBasicMaterial({ color: 0xfff1d0 }));
    cham.position.copy(b).multiplyScalar(R + 0.3); dia.add(cham);
    CUNG.push({ g: g, tong: tong, diem: diem, tre: 0.5 + (CUNG.length % 25) * 0.05, pha: Math.random() });
  });
  // Bụi sáng (hạt mịn) chạy dọc mỗi sợi từ nước bạn về bến Phù Sa, như dòng dữ liệu đổ về
  var MOI = HEP ? 6 : 12, nBui = CUNG.length * MOI, buiP = new Float32Array(nBui * 3), buiPha = new Float32Array(nBui);
  for (var q = 0; q < nBui; q++) buiPha[q] = Math.random();
  var buiG = new THREE.BufferGeometry(); buiG.setAttribute('position', new THREE.BufferAttribute(buiP, 3));
  var bui = new THREE.Points(buiG, new THREE.PointsMaterial({ size: 1.1, map: CHAM, color: 0xfff1d6, transparent: true, opacity: 0.95, depthWrite: false, blending: CONG }));
  bui.frustumCulled = false; bui.visible = !giam; dia.add(bui);

  // Nhãn quần đảo (HTML, chiếu từ 3D)
  var NHAN = DAO.map(function (d) {
    var el = document.createElement('span'); el.className = 'vt-nhan'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<span class="lang-vi">' + d.vi + '</span><span class="lang-en">' + d.en + '</span><span class="lang-fr">' + d.fr + '</span>';
    san.appendChild(el);
    return { el: el, v: vec(d.at[0], d.at[1]).multiplyScalar(R + 0.3), cho: 0 };
  });
  /* 21/12/2026 (chị: nút «Dừng chuyển động» và nút nhạc che nhãn Trường Sa trên điện thoại): nhãn đứng trên chấm
     như cũ; chỗ ấy bị một nút nổi che thì chuyển lên chéo trái, chéo phải, sang trái, phải hoặc dưới chấm;
     chỗ nào cũng bị che thì ẩn.
     dx, dy: góc trên trái của nhãn so với chấm, tính theo bề rộng w và bề cao h của nhãn. */
  var CHO_NHAN = [
    { t: 'translate(-50%,-160%)', dx: function (w) { return -w / 2; }, dy: function (h) { return -1.6 * h; } },
    { t: 'translate(calc(-100% + 6px),-160%)', dx: function (w) { return -w + 6; }, dy: function (h) { return -1.6 * h; } },
    { t: 'translate(-6px,-160%)', dx: function () { return -6; }, dy: function (h) { return -1.6 * h; } },
    { t: 'translate(calc(-100% - 10px),-50%)', dx: function (w) { return -w - 10; }, dy: function (h) { return -h / 2; } },
    { t: 'translate(10px,-50%)', dx: function () { return 10; }, dy: function (h) { return -h / 2; } },
    { t: 'translate(-50%,70%)', dx: function (w) { return -w / 2; }, dy: function (h) { return 0.7 * h; } }
  ];
  var NUT_NOI = '.vt-dung,#hm-nut,#hm-tat,.tuyet-an,.tuyet-bat,.vt-cuon-goi';
  var demTranh = 0, nutNoi = [], gocKhung = { x: 0, y: 0 };
  function docNutNoi() {
    var rc = r.domElement.getBoundingClientRect(); gocKhung.x = rc.left; gocKhung.y = rc.top;
    nutNoi = [];
    document.querySelectorAll(NUT_NOI).forEach(function (e) {
      if (e.hidden || !e.offsetWidth) return;
      var s = getComputedStyle(e);
      if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity < 0.15) return;
      var q = e.getBoundingClientRect();
      if (q.bottom < 0 || q.top > innerHeight) return;
      nutNoi.push({ l: q.left - 4, t: q.top - 4, r: q.right + 4, b: q.bottom + 4 });
    });
    NHAN.forEach(function (n) { n.w = n.el.offsetWidth; n.h = n.el.offsetHeight; });   // đổi thứ tiếng thì bề rộng đổi
  }
  function chonCho(n, px, py) {
    var w = n.w || 0, h = n.h || 0, vw = innerWidth, duPhong = -1;
    for (var i = 0; i < CHO_NHAN.length; i++) {
      var l = gocKhung.x + px + CHO_NHAN[i].dx(w), t = gocKhung.y + py + CHO_NHAN[i].dy(h);
      var che = nutNoi.some(function (q) { return l < q.r && l + w > q.l && t < q.b && t + h > q.t; });
      if (che) continue;
      if (l >= 2 && l + w <= vw - 2) return i;
      if (duPhong < 0) duPhong = i;   // không bị che nhưng chạm mép: chỉ dùng khi không còn chỗ nào gọn hơn
    }
    return duPhong;
  }
  /* Khi cảnh không chạy (giảm chuyển động hoặc đã bấm «Dừng chuyển động») nhãn chỉ được đặt lại lúc vẽ, nên vẽ
     lại một khung khi trang cuộn (nút nhạc đứng yên, nhãn trôi theo), khi đổi thứ tiếng (nhãn đổi bề rộng) và
     khi nút nhạc, nút tắt tiếng hiện hay ẩn. */
  var henVe = 0;
  function veLaiKhiDung() {
    if (chay || !daTai || henVe) return;
    henVe = requestAnimationFrame(function () { henVe = 0; if (!chay && daTai) ve(performance.now()); });
  }
  addEventListener('scroll', veLaiKhiDung, { passive: true });
  if (window.MutationObserver) {
    new MutationObserver(veLaiKhiDung).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    var theoNutNhac = function () {
      var w = document.getElementById('hm-widget');
      if (!w) return false;
      var mo = new MutationObserver(veLaiKhiDung);
      mo.observe(w, { attributes: true, attributeFilter: ['style', 'class'] });
      var tat = document.getElementById('hm-tat');
      if (tat) mo.observe(tat, { attributes: true, attributeFilter: ['hidden'] });
      veLaiKhiDung();
      return true;
    };
    if (!theoNutNhac()) {
      var choNut = new MutationObserver(function () { if (theoNutNhac()) choNut.disconnect(); });
      choNut.observe(document.body, { childList: true });
    }
  }


  var w0 = 0, h0 = 0, camGoc = new THREE.Vector3(), nhinGoc = 0, tienCuon = 0;
  function doKhung() {
    var noi = hanhTrinh ? lop : san, w = noi.clientWidth, h = noi.clientHeight;
    if (!w || !h || (w === w0 && h === h0)) return;
    w0 = w; h0 = h;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    var hep = cam.aspect < 0.9;
    // Đứng xa và cao để thấy rõ độ cong của quả cầu đất sét, ảnh đất liền không bị phóng vỡ hạt
    cam.fov = hep ? 40 : 30;
    cam.position.set(0, hep ? 30 : 34, hep ? 92 : 96);
    cam.updateProjectionMatrix();
    // Đặt đường chân trời ngay trên khoảng đệm dưới của khung (phần chữ ở trên không bị cung che):
    // tìm điểm tiếp tuyến xa nhất của mặt cầu trong mặt phẳng x = 0, rồi dò góc nhìn cho điểm ấy rơi đúng chỗ.
    var dem = parseFloat(getComputedStyle(khung).paddingBottom) || h * 0.3;
    // hành trình: canvas ghim cả màn hình, nên tính chỗ chân trời theo vị trí khung mở đầu khi trang ở đầu
    // phần mở đầu phía trên khung (Bến phù sa 16/12/2026, hồi 3 «quỹ đạo», hồi 4–5 «chòm sao» 18/12/2026): tính như khi khung mở đầu nằm đầu
    // màn hình. Phần nào bị ẩn (giao diện khác, bố cục Cổ điển) thì offsetHeight = 0.
    // 19/12/2026: chỉ cộng phần nằm TRÊN khung mở đầu; Bến phù sa gọn nay nằm dưới khung, cộng vào thì chân trời lệch hẳn
    var bsCao = ['ben-song', 'quy-dao', 'chom-sao'].reduce(function (s, id) { var e = document.getElementById(id); return s + (e && (e.compareDocumentPosition(khung) & Node.DOCUMENT_POSITION_FOLLOWING) ? e.offsetHeight : 0); }, 0);
    var yPix = hanhTrinh ? khung.getBoundingClientRect().top + (window.scrollY || 0) - bsCao + khung.offsetHeight - dem + 36 : h - dem + 36;
    var muc = 1 - 2 * Math.min(0.92, Math.max(0.5, yPix / h));
    cam.clearViewOffset();
    var C = tdat.position, d = cam.position.clone().sub(C), D = d.length(), dh = d.clone().normalize();
    var e = new THREE.Vector3(0, -dh.z, dh.y); if (e.z > 0) e.negate();
    var ca = R / D, T = C.clone().add(dh.multiplyScalar(R * ca)).add(e.multiplyScalar(R * Math.sqrt(1 - ca * ca)));
    var lo = -60, hi = 60;
    for (var k = 0; k < 32; k++) {
      var mid = (lo + hi) / 2;
      cam.lookAt(0, mid, -10); cam.updateMatrixWorld();
      if (T.clone().project(cam).y > muc) lo = mid; else hi = mid;
    }
    cam.lookAt(0, (lo + hi) / 2, -10);
    camGoc.copy(cam.position); nhinGoc = (lo + hi) / 2;
    datTram(hep);
  }

  /* ---- Chạm để xoay quả địa cầu (17/12/2026) ----
     qKeo là phần xoay do người xem kéo, nhân trước phần xoay gốc (Cần Thơ giữa khung). Canvas nằm sau nội dung và không
     nhận sự kiện, nên nghe ở document rồi dò tia xem điểm chạm có rơi trên quả cầu không; chạm vào thẻ chữ, nút, liên kết
     thì bỏ qua. Góc xoay tính sao cho mặt đất đi theo ngón tay. Thả tay: trôi theo đà, 5 giây sau từ từ quay về. */
  var qKeo = new THREE.Quaternion(), qTamKeo = new THREE.Quaternion(), qDonVi = new THREE.Quaternion();
  var trucKeo = new THREE.Vector3(), tiaKeo = new THREE.Raycaster(), ndcKeo = new THREE.Vector2(), cauKeo = new THREE.Sphere();
  var dangKeo = false, daXoay = false, tocKeoX = 0, tocKeoY = 0, tThaKeo = 0, tVeKeo = 0, xKeo = 0, yKeo = 0, tDiKeo = 0, goiY = null;
  var KHONG_KEO = 'a,button,input,select,textarea,label,summary,video,audio,[role="button"],.vt-the,.bch-bang,header,nav,footer,dialog,h1,h2,h3,p,li,blockquote';
  function trungCau(x, y, dich) {
    if (!daTai || !daVe || !khung.classList.contains('vu-tru')) return false;
    if (dich && dich.closest && dich.closest(KHONG_KEO)) return false;
    if (hanhTrinh && (!hienBay || cur > 2.6 || root.classList.contains('vt-chua-toi'))) return false;
    var rc = r.domElement.getBoundingClientRect();
    if (!rc.width || !rc.height || x < rc.left || x > rc.right || y < rc.top || y > rc.bottom) return false;
    ndcKeo.set((x - rc.left) / rc.width * 2 - 1, 1 - (y - rc.top) / rc.height * 2);
    tiaKeo.setFromCamera(ndcKeo, cam);
    cauKeo.set(tdat.position, R * 1.01);
    return tiaKeo.ray.intersectsSphere(cauKeo);
  }
  // số radian cho mỗi điểm ảnh kéo: mặt cầu ngay dưới máy quay đi đúng bằng quãng ngón tay đi
  function gocMoiDiem() {
    var d = Math.max(6, cam.position.distanceTo(tdat.position) - R);
    return Math.min(0.012, 2 * d * Math.tan(cam.fov * RAD / 2) / (Math.max(1, h0) * R));
  }
  function xoayKeo(gx, gy) {
    if (gx) { trucKeo.set(0, 1, 0).applyQuaternion(cam.quaternion); qKeo.premultiply(qTamKeo.setFromAxisAngle(trucKeo, gx)); }
    if (gy) { trucKeo.set(1, 0, 0).applyQuaternion(cam.quaternion); qKeo.premultiply(qTamKeo.setFromAxisAngle(trucKeo, gy)); }
    qKeo.normalize();
  }
  function capNhatKeo(now) {
    var dt = tVeKeo ? Math.min(0.05, Math.max(0.001, (now - tVeKeo) / 1000)) : 0.016; tVeKeo = now;
    if (dangKeo || !daXoay) return;
    if (Math.abs(tocKeoX) > 0.002 || Math.abs(tocKeoY) > 0.002) {   // trôi theo đà
      xoayKeo(tocKeoX * dt, tocKeoY * dt);
      var ham = Math.pow(0.94, dt * 60); tocKeoX *= ham; tocKeoY *= ham;
    } else if (now - tThaKeo > 5000) {   // quay về chỗ Việt Nam
      qKeo.slerp(qDonVi, 1 - Math.pow(0.975, dt * 60));
      if (Math.abs(qKeo.w) > 0.99999) { qKeo.copy(qDonVi); daXoay = false; }
    }
  }
  function batDauKeo(x, y) {
    dangKeo = true; daXoay = true; xKeo = x; yKeo = y; tocKeoX = tocKeoY = 0; tDiKeo = performance.now();
    root.classList.add('vt-dang-keo');
    if (goiY) { goiY.remove(); goiY = null; }
  }
  function diKeo(x, y, caDoc) {
    var k = gocMoiDiem(), gx = (x - xKeo) * k, gy = caDoc ? (y - yKeo) * k : 0, now = performance.now(), dt = Math.max(0.008, (now - tDiKeo) / 1000);
    xKeo = x; yKeo = y; tDiKeo = now;
    xoayKeo(gx, gy);
    tocKeoX = tocKeoX * 0.5 + gx / dt * 0.5; tocKeoY = tocKeoY * 0.5 + gy / dt * 0.5;
    if (!chay && daTai) ve(now);   // đang «Dừng chuyển động» hoặc giảm chuyển động: vẽ một khung theo tay kéo
  }
  function thaKeo() {
    if (!dangKeo) return;
    dangKeo = false; tThaKeo = performance.now();
    if (tThaKeo - tDiKeo > 120 || giam || !chay) tocKeoX = tocKeoY = 0;   // dừng tay rồi mới thả thì không trôi
    tocKeoX = Math.max(-2.5, Math.min(2.5, tocKeoX)); tocKeoY = Math.max(-2.5, Math.min(2.5, tocKeoY));
    root.classList.remove('vt-dang-keo', 'vt-cham-cau');
  }
  // chuột và bút: kéo cả hai chiều
  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'touch' || e.button !== 0 || dangKeo || !trungCau(e.clientX, e.clientY, e.target)) return;
    e.preventDefault();   // khỏi bôi chữ, khỏi kéo ảnh
    batDauKeo(e.clientX, e.clientY);
    function di(ev) { diKeo(ev.clientX, ev.clientY, true); }
    function tha() { removeEventListener('pointermove', di); removeEventListener('pointerup', tha); removeEventListener('pointercancel', tha); thaKeo(); }
    addEventListener('pointermove', di); addEventListener('pointerup', tha); addEventListener('pointercancel', tha);
  });
  var choTro = false;
  document.addEventListener('pointermove', function (e) {   // con trỏ thành bàn tay khi nằm trên quả cầu
    if (e.pointerType === 'touch' || dangKeo || choTro) return;
    choTro = true;
    requestAnimationFrame(function () { choTro = false; root.classList.toggle('vt-tro-cau', trungCau(e.clientX, e.clientY, e.target)); });
  }, { passive: true });
  // cảm ứng: kéo ngang là xoay (chặn cuộn), vuốt dọc thì để trang cuộn như thường
  document.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1 || dangKeo) return;
    var c = e.touches[0];
    if (!trungCau(c.clientX, c.clientY, e.target)) return;
    var x0 = c.clientX, y0 = c.clientY, id = c.identifier, khoa = 0;   // khoa: 0 chưa rõ, 1 xoay, 2 cuộn
    root.classList.add('vt-cham-cau');   // báo cho «Bay cùng Hương»: cú chạm này có thể là xoay, đừng coi là tự cuộn
    function tim(ds) { for (var i = 0; i < ds.length; i++) if (ds[i].identifier === id) return ds[i]; return null; }
    function di(ev) {
      var t = tim(ev.touches); if (!t) return;
      if (!khoa) {
        var dx = Math.abs(t.clientX - x0), dy = Math.abs(t.clientY - y0);
        if (dx < 6 && dy < 6) return;
        khoa = dx > dy * 1.15 ? 1 : 2;
        if (khoa === 1) batDauKeo(t.clientX, t.clientY); else root.classList.remove('vt-cham-cau');
      }
      if (khoa === 1) { if (ev.cancelable) ev.preventDefault(); diKeo(t.clientX, t.clientY, false); }
    }
    function tha(ev) {
      if (ev.type !== 'touchcancel' && tim(ev.touches)) return;
      removeEventListener('touchmove', di); removeEventListener('touchend', tha); removeEventListener('touchcancel', tha);
      root.classList.remove('vt-cham-cau'); thaKeo();
    }
    addEventListener('touchmove', di, { passive: false }); addEventListener('touchend', tha); addEventListener('touchcancel', tha);
  }, { passive: true });

  var t0 = 0, chay = false, hien = true, raf = 0, daVe = false;
  var tmp = new THREE.Vector3(), huongCam = new THREE.Vector3();
  function ve(now) {
    var t = giam ? 99 : (now - t0) / 1000;
    // Cất cánh theo cuộn: lên cao, lùi xa, ngước dần về phía chân trời (dễ dần ra cuối)
    if (hanhTrinh) bayTheoCuon(now);
    else {
      var k = giam ? 0 : 1 - Math.pow(1 - tienCuon, 2);
      cam.position.set(camGoc.x, camGoc.y + k * 26, camGoc.z + k * 18);
      cam.lookAt(0, nhinGoc + k * 6, -10);
    }
    // Đung đưa rất nhẹ quanh trục qua Cần Thơ, để Cần Thơ đứng yên giữa khung
    capNhatKeo(now);
    dia.quaternion.copy(qKeo).multiply(qTamKeo.setFromAxisAngle(dich, giam ? 0 : Math.sin(t * 0.06) * 0.09)).multiply(qGoc);
    for (var i = 0; i < CUNG.length; i++) {
      var c = CUNG[i];
      if (!giam) c.g.setDrawRange(0, Math.floor(Math.max(0, Math.min(1, (t - c.tre) / 1.8)) * c.tong / 6) * 6);
      var daXong = (t - c.tre) > 1.8;
      for (var m = 0; m < MOI; m++) {
        var o = i * MOI + m, tien = (t * 0.16 + buiPha[o]) % 1, p = c.diem[daXong ? Math.floor((1 - tien) * SO_DIEM) : SO_DIEM];
        buiP[o * 3] = p.x + Math.sin(o * 12.9 + t) * 0.12; buiP[o * 3 + 1] = p.y + Math.cos(o * 7.3) * 0.12; buiP[o * 3 + 2] = p.z;
      }
    }
    buiG.attributes.position.needsUpdate = true;
    thienHa.rotation.y = 0.2 + t * 0.01;
    UNI.tg.value = t; trang.visible = hanhTrinh && cur > 0.5; trang.rotation.y = t * 0.004;
    // trời sáng dần theo chuyến bay; Mặt Trời, quầng chói và đèn cho tàu đi theo hướng ấy
    var kS = hanhTrinh ? Math.min(1, Math.max(0, cur / 1.3)) : 0; kS = kS * kS * (3 - 2 * kS);
    MAT_TROI.copy(MT_BINH_MINH).lerp(MT_NGAY, kS).normalize();
    denMT.position.copy(MAT_TROI).multiplyScalar(100);
    huongMT.copy(MT_HINH).lerp(MAT_TROI, kS).normalize();
    viMT.copy(huongMT).multiplyScalar(1250).add(cam.position); spMT.position.copy(viMT); spQuang.position.copy(viMT); spVet.position.copy(viMT);
    var lo = doLoMT(); spQuang.material.opacity = 0.5 * lo; spVet.material.opacity = 0.34 * lo;
    nganHa.position.copy(cam.position);
    if (!giam) {
      UNI_SAO.tg.value = t; veSaoBang(t);
      qdTram.rotation.y = 0.95 + t * 0.075; qdVeTinh.rotation.y = 4.1 - t * 0.05;   // một vòng khoảng 84 giây: trạm lướt qua cảnh mở đầu trong 15 giây đầu
      tram.rotation.z = 0.2 + t * 0.05; vanhSen.rotation.z = t * 0.6; veTinh.rotation.y = t * 0.08;
      tauDo.rotation.y = 0.3 + t * 0.03;
      if (trangGoc) trang.position.copy(trangGoc).sub(tdat.position).applyAxisAngle(trucDung, 0.1 * Math.sin(t * 0.03)).add(tdat.position);
    } else { qdTram.rotation.y = 1.32; qdVeTinh.rotation.y = 4.1; }
    chieuTrang();
    quang.scale.setScalar(1 + 0.18 * Math.sin(t * 2.2));
    r.render(sc, cam);
    // nhãn quần đảo: ẩn khi điểm quay ra sau chân trời
    dia.updateMatrixWorld();
    cam.getWorldDirection(huongCam);
    var doLai = !chay || (demTranh++ % 6) === 0;   // đo nút nổi mỗi 6 khung (khi dừng thì đo mỗi lần vẽ)
    if (doLai) docNutNoi();
    NHAN.forEach(function (n) {
      tmp.copy(n.v).applyMatrix4(dia.matrixWorld);
      var phap = tmp.clone().sub(tdat.position).normalize();
      var toiCam = cam.position.clone().sub(tmp).normalize();
      var thay = phap.dot(toiCam) > 0.08;
      tmp.project(cam);
      var px = (tmp.x + 1) / 2 * w0, py = (1 - tmp.y) / 2 * h0;
      var hien = thay && Math.abs(tmp.x) < 1 && Math.abs(tmp.y) < 1 && (!hanhTrinh || cur < 0.5);
      if (hien) n.cho = chonCho(n, px, py);   // chỉ cộng trừ trên số đã đo, chạy mỗi khung cho nhãn bám theo khi địa cầu xoay
      if (n.cho < 0) hien = false;   // chỗ nào cũng bị nút che: ẩn còn hơn chữ nằm dưới nút
      var c = CHO_NHAN[Math.max(n.cho, 0)];
      n.el.style.transform = 'translate(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px) ' + c.t;
      n.el.classList.toggle('hien', hien);
    });
    viTrang.copy(trang.position).add(new THREE.Vector3(0, -18, 0)).project(cam);
    nhanTrang.style.transform = 'translate(' + ((viTrang.x + 1) / 2 * w0).toFixed(1) + 'px,' + ((1 - viTrang.y) / 2 * h0).toFixed(1) + 'px) translate(-50%,6px)';
    nhanTrang.classList.toggle('hien', trang.visible && cur > 0.6 && cur < 2.6 && viTrang.z < 1 && Math.abs(viTrang.x) < 0.95 && Math.abs(viTrang.y) < 0.95);
    tram.getWorldPosition(viTram); var cheTram = biTraiDatChe(viTram); viTram.project(cam);
    if (!nuaTram) nuaTram = nhanTram.offsetWidth / 2 + 8; // nhãn dài: giữ trọn trong khung
    nhanTram.style.transform = 'translate(' + Math.min(Math.max((viTram.x + 1) / 2 * w0, nuaTram), Math.max(nuaTram, w0 - nuaTram)).toFixed(1) + 'px,' + ((1 - viTram.y) / 2 * h0).toFixed(1) + 'px) translate(-50%,-46px)';
    nhanTram.classList.toggle('hien', !cheTram && (!hanhTrinh || cur < 1.6) && !(HEP && (!hanhTrinh || cur < 0.4)) && viTram.z < 1 && Math.abs(viTram.x) < 0.95 && Math.abs(viTram.y) < 0.9);
    tramMH.x = (viTram.x + 1) / 2 * w0; tramMH.y = (1 - viTram.y) / 2 * h0; tramMH.hien = nhanTram.classList.contains('hien');
    if (!daVe) { daVe = true; khung.classList.add('vt-san-sang'); }
  }
  // Thời gian chỉ trôi khi đang vẽ: dừng rồi chạy tiếp thì cảnh nối liền, không nhảy
  var tDaChay = 0, tamDung = false;
  function khungHinh(now) {
    if (!chay) { raf = 0; return; }
    if (!t0) t0 = now - tDaChay * 1000;
    tDaChay = (now - t0) / 1000;
    ve(now); raf = requestAnimationFrame(khungHinh);
  }
  function batTat() {
    if (giam) return;
    var nen = (hanhTrinh ? hienBay : hien) && khung.classList.contains('vu-tru') && !document.hidden && !tamDung && daTai;
    if (nen && !chay) { chay = true; t0 = 0; if (!raf) raf = requestAnimationFrame(khungHinh); }
    else if (!nen && chay) { chay = false; }
  }
  var nutDung = null;
  if (!giam) {
    nutDung = document.createElement('button');
    nutDung.type = 'button'; nutDung.className = 'vt-dung'; nutDung.setAttribute('aria-pressed', 'false'); nutDung.hidden = true;
    nutDung.innerHTML = '<span aria-hidden="true">⏸</span> <span class="lang-vi">Dừng chuyển động</span><span class="lang-en">Pause motion</span><span class="lang-fr">Mettre en pause</span>';
    nutDung.addEventListener('click', function () {
      tamDung = !tamDung;
      nutDung.setAttribute('aria-pressed', String(tamDung));
      khung.classList.toggle('vt-tam-dung', tamDung); // dừng cả thuyền nhấp nhô (CSS)
      nutDung.firstChild.textContent = tamDung ? '▶' : '⏸';
      batTat();
    });
    khung.appendChild(nutDung);
  }
  // gợi ý một lần: quả địa cầu kéo được (CSS cho hiện khi cảnh đã vẽ rồi tự mờ; kéo lần đầu thì gỡ)
  goiY = document.createElement('p');
  goiY.className = 'vt-goi-y'; goiY.setAttribute('aria-hidden', 'true');
  goiY.innerHTML = '<span aria-hidden="true">↔</span> <span class="lang-vi">Chạm và kéo để xoay địa cầu</span><span class="lang-en">Drag the globe to spin it</span><span class="lang-fr">Faites glisser le globe pour le tourner</span>';
  khung.appendChild(goiY);
  r.domElement.addEventListener('webglcontextlost', function (e) {
    e.preventDefault(); chay = false; khung.classList.remove('vt-san-sang');
    NHAN.forEach(function (n) { n.el.classList.remove('hien'); }); nhanTrang.classList.remove('hien'); nhanTram.classList.remove('hien');
    if (nutDung) nutDung.hidden = true;
  });

  /* ---- Vật thể đất sét của các chặng (13/12/2026; chị: «Trang vẫn không phải dạng vũ trụ, xem kỹ Gravity Lab») ----
     Như Gravity Lab, mỗi chặng có một vật thể riêng và máy quay bay từ vật thể này sang vật thể khác:
     · Giảng dạy: một «hệ mặt trời» tám hành tinh trên bốn quỹ đạo (tám học phần, bốn mạch chương trình)
     · Phần mềm: hành tinh có vành đai và bảy vệ tinh (bảy phần mềm ghi trên thẻ)
     · Hợp tác: hai thiên thể quay quanh nhau (cùng nghiên cứu, cùng giảng dạy)
     Chỉ dựng lưới khi cần (lần đầu bật hành trình), đặt xa Trái Đất nên không lọt vào cảnh mở đầu. */
  var VT = { he: null, ve: null, doi: null, dong: [] };
  var TAM_HE = new THREE.Vector3(0, 430, -560), TAM_VE = new THREE.Vector3(660, 330, -1500), TAM_DOI = new THREE.Vector3(-540, 640, -2300);
  function quang3(mau, to) {
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: chamMem(mau, mau.replace(/[\d.]+\)$/, '.28)')), blending: CONG, depthWrite: false, transparent: true }));
    sp.scale.set(to, to, 1); return sp;
  }
  // hành tinh thủy tinh như trong M-AIDA: lõi trong mờ, vỏ ngoài chỉ vẽ mặt sau nên hiện thành một viền màu quanh hình cầu
  function bong(bk, kieu, mat) {
    var k = KINH[kieu % KINH.length], n = mat || 36, nh = new THREE.Group();
    nh.add(new THREE.Mesh(new THREE.SphereGeometry(bk * 1.13, n, Math.round(n * 0.7)), new THREE.MeshBasicMaterial({ color: k[0], side: THREE.BackSide, transparent: true, opacity: 0.95 })));
    nh.add(new THREE.Mesh(new THREE.SphereGeometry(bk, n, Math.round(n * 0.7)), new THREE.MeshStandardMaterial({ color: k[1], roughness: 0.36, metalness: 0.08,
      emissive: new THREE.Color(k[1]), emissiveIntensity: 0.45, transparent: true, opacity: 0.84 })));
    return nh;
  }
  function dungVatThe() {
    if (VT.he) return;
    // hệ tám học phần: mặt trời vàng, bốn quỹ đạo, tám hành tinh thủy tinh (mỗi mạch chương trình một màu viền)
    var he = new THREE.Group(); he.position.copy(TAM_HE); he.rotation.set(0.42, 0, 0.12); sc.add(he); VT.he = he;
    var mtroi = new THREE.Mesh(new THREE.SphereGeometry(17, 48, 32), datSet(0xf0b860, { emissive: new THREE.Color(0xd9822b), emissiveIntensity: 0.6 }));
    he.add(mtroi); he.add(quang3('rgba(255,206,120,1)', 120));
    [36, 54, 72, 90].forEach(function (rq, i) {
      var vong = new THREE.Mesh(new THREE.TorusGeometry(rq, 0.22, 8, 120), new THREE.MeshBasicMaterial({ color: KINH[i][0], transparent: true, opacity: 0.38 }));
      vong.rotation.x = Math.PI / 2; he.add(vong);
      var quay = new THREE.Group(); he.add(quay);
      for (var k = 0; k < 2; k++) {
        var ht = bong(4.2 + ((i + k) % 3) * 1.1, i, 28);
        var goc = k * Math.PI + i * 0.9; ht.position.set(Math.cos(goc) * rq, 0, Math.sin(goc) * rq); quay.add(ht);
      }
      VT.dong.push(function (t) { quay.rotation.y = t * (0.16 - i * 0.028); });
    });
    // hành tinh phần mềm: quả cầu thủy tinh xanh ngọc, vành đai vàng mảnh và bảy vệ tinh
    var ve = new THREE.Group(); ve.position.copy(TAM_VE); ve.rotation.set(0.5, 0, -0.28); sc.add(ve); VT.ve = ve;
    ve.add(bong(27, 0, 64));
    var vanh = new THREE.Mesh(new THREE.TorusGeometry(46, 2.4, 12, 120), datSet(0xf2c14e, { emissive: new THREE.Color(0x8a5a12), emissiveIntensity: 0.35 })); vanh.rotation.x = Math.PI / 2; vanh.scale.z = 0.1; ve.add(vanh);
    var vanh2 = new THREE.Mesh(new THREE.TorusGeometry(57, 1.6, 10, 120), datSet(0x9db2ea)); vanh2.rotation.x = Math.PI / 2; vanh2.scale.z = 0.1; ve.add(vanh2);
    var vtQuay = new THREE.Group(); ve.add(vtQuay);
    for (var m = 0; m < 7; m++) {
      var vt = bong(3 + (m % 3) * 0.9, m + 1, 24);
      var g2 = m / 7 * Math.PI * 2; vt.position.set(Math.cos(g2) * 76, Math.sin(m * 1.7) * 7, Math.sin(g2) * 76); vtQuay.add(vt);
    }
    VT.dong.push(function (t) { vtQuay.rotation.y = t * 0.12; });
    // hai thiên thể quay quanh nhau: vàng và xanh lam
    var doi = new THREE.Group(); doi.position.copy(TAM_DOI); doi.rotation.set(0.38, 0, 0.1); sc.add(doi); VT.doi = doi;
    var cap = new THREE.Group(); doi.add(cap);
    var a1 = bong(21, 2, 56); a1.position.x = -24; cap.add(a1);
    var a2 = bong(15, 1, 48); a2.position.x = 34; cap.add(a2);
    var qd = new THREE.Mesh(new THREE.TorusGeometry(52, 0.26, 8, 120), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.32 })); qd.rotation.x = Math.PI / 2; doi.add(qd);
    doi.add(quang3('rgba(127,209,219,1)', 190));
    VT.dong.push(function (t) { cap.rotation.y = t * 0.2; });
  }

  /* ---- Cuộn để bay (13/12/2026; chị: «Cuộn để bay làm chưa chuẩn. Xem gravity lab») ----
     Theo cách của Gravity Lab (src/lib/journey3d.ts, cùng tác giả): cảnh ghim cố định sau sáu chương; mỗi chương
     là một trạm máy quay; vị trí cuộn (đường mốc 15 % từ mép trên) đổi thành số thực «trạm k + phần đã đi»;
     máy quay đuổi theo êm, nảy lên giữa hai trạm, vệt sao kéo dài theo tốc độ cuộn. Chỉ bật ở giao diện
     Vũ trụ (nền tối) và khi không giảm chuyển động; giao diện khác giữ cảnh trong khung mở đầu như cũ. */
  var root = document.documentElement, hanhTrinh = false, hienBay = true, lop = null;
  // vị trí đầu khung mở đầu trên trang (0 khi khung nằm đầu trang; dưới phần Bến phù sa thì lớn hơn)
  function dauKhung() { return khung.getBoundingClientRect().top + (window.scrollY || 0); }
  var P = [], L = [], dich0 = 0, cur = 0, cuonY = 0, daBay = false, tTruoc = 0;
  var nhinBay = new THREE.Vector3(), tmpL = new THREE.Vector3();
  var khoiHT = document.getElementById('vt-hanhtrinh');
  var CHUONG = [khung].concat([].slice.call(khoiHT ? khoiHT.querySelectorAll('.vt-canh') : []));
  var OX = [], OY = []; // độ lệch khung nhìn của từng trạm (phần của bề rộng / bề cao): vật thể né sang phía không có thẻ
  function V(x, y, z) { return new THREE.Vector3(x, y, z); }
  // trạm: 1 bến Phù Sa · 2 lên cao thấy châu Á · 3 lùi xa thấy đủ 50 cung · 4 vòng sang trái · 5 ra sau địa cầu · 6 lùi xa dưới thiên hà
  function datTram(hep) {
    var C = tdat.position, m = hep ? 1.5 : 1;
    // đứng cách tâm vật thể bao xa để cả vật thể (bán kính bk) nằm gọn trong khung, nhìn chếch xuống gocCao
    function dung(tam, bk, gocCao) {
      var d = bk * 1.45 / Math.tan(cam.fov * RAD / 2) / Math.min(1, cam.aspect * 0.95);
      return tam.clone().add(V(0, d * Math.sin(gocCao), d * Math.cos(gocCao)));
    }
    // chặng 2: nhìn từ trên xuống châu Á (bến Phù Sa ở đỉnh quả cầu), gần để thấy rõ các cung; chặng 3: lùi xa thấy cả quả cầu và đủ 50 cung
    P = [camGoc.clone(), dung(C.clone().add(V(0, 30, 0)), 44, 1.05), dung(C, 74, 0.95),
      dung(TAM_HE, 96, 0.34), dung(TAM_VE, 84, 0.2), dung(TAM_DOI, 60, 0.16)];
    L = [V(0, nhinGoc, -10), C.clone().add(V(0, 30, 0)), C.clone(), TAM_HE.clone(), TAM_VE.clone(), TAM_DOI.clone()];
    // Mặt Trăng: nằm phía trên Trái Đất trong khung nhìn chặng 3 («50 nền kinh tế»), lùi ra sau một chút
    var f3 = L[2].clone().sub(P[2]).normalize(), ph3 = new THREE.Vector3().crossVectors(f3, V(0, 1, 0)).normalize(), tr3 = new THREE.Vector3().crossVectors(ph3, f3);
    trang.position.copy(L[2]).add(tr3.multiplyScalar(R * (hep ? 1.7 : 1.4))).add(ph3.multiplyScalar(hep ? 0 : -R * 0.05)).add(f3.multiplyScalar(R * 0.9));
    trangGoc = trang.position.clone();
    // tàu thăm dò: phía trước cặp thiên thể của chặng cuối, lệch về bên không có thẻ chữ
    var f6 = L[5].clone().sub(P[5]).normalize(), ph6 = new THREE.Vector3().crossVectors(f6, V(0, 1, 0)).normalize(), tr6 = new THREE.Vector3().crossVectors(ph6, f6);
    tauDo.position.copy(P[5]).add(f6.multiplyScalar(190)).add(ph6.multiplyScalar(hep ? 0 : 14)).add(tr6.multiplyScalar(hep ? 30 : 30));
    while (P.length < CHUONG.length) { P.push(P[P.length - 1].clone()); L.push(L[L.length - 1].clone()); }
    P.length = L.length = CHUONG.length;
    // máy tính: thẻ trái thì vật thể sang phải (lệch âm), thẻ phải thì vật thể sang trái; điện thoại: vật thể lên nửa trên
    OX = CHUONG.map(function (el, i) { return hep ? 0 : i === 0 ? (w0 >= 1100 ? -0.3 : 0) : (el.classList.contains('vt-phai') ? 0.2 : -0.2); });   // khung mở đầu (16/12/2026): máy tính rộng thì chữ bên trái, quả địa cầu dời sang phải
    OY = CHUONG.map(function (el, i) { return i === 0 ? (!hep && w0 >= 1100 ? 0.17 : 0) : !hep ? 0 : 0.2; });   // khung mở đầu máy tính rộng: nâng quả địa cầu lên nửa phải
  }
  // vệt sao giữa hai trạm, theo tốc độ cuộn (như warp của Gravity Lab)
  var WN = HEP ? 160 : 420, wPos = new Float32Array(WN * 6), wHat = [];
  for (var wi = 0; wi < WN; wi++) { var wg0 = Math.random() * 6.283, wr = 25 + Math.random() * 110; wHat.push([Math.cos(wg0) * wr, Math.sin(wg0) * wr, -Math.random() * 500]); }
  var wGeo = new THREE.BufferGeometry(); wGeo.setAttribute('position', new THREE.BufferAttribute(wPos, 3));
  var wMat = new THREE.LineBasicMaterial({ color: 0xfff1d6, transparent: true, opacity: 0, blending: CONG, depthWrite: false });
  var vet = new THREE.LineSegments(wGeo, wMat); vet.frustumCulled = false; vet.visible = false; cam.add(vet);

  function dinhTram() {
    var y = cuonY + innerHeight * 0.15, n = CHUONG.length, top = [];
    for (var i = 0; i < n; i++) { var el = CHUONG[i]; top.push(el && el.getClientRects().length ? el.getBoundingClientRect().top + cuonY : null); }
    // chương đang thu gọn (ví dụ «50 nền kinh tế» trong «Xem thêm»): đặt mốc giữa hai chương kề bên
    for (var j = 0; j < n; j++) if (top[j] === null) {
      var a = j ? top[j - 1] : 0, b = null;
      for (var t = j + 1; t < n && b === null; t++) b = top[t];
      top[j] = b === null ? a : (a + b) / 2;
    }
    var k = 0;
    while (k < n - 1 && y >= top[k + 1]) k++;
    var A = top[k], B = k < n - 1 ? top[k + 1] : A + 1;
    dich0 = Math.min(n - 1, k + Math.max(0, Math.min(1, (y - A) / Math.max(1, B - A))));
    // qua hết chương cuối thì tắt lớp ghim, nền sao của trang làm tiếp
    var cuoi = CHUONG[n - 1], rc = cuoi ? cuoi.getBoundingClientRect() : null;
    var qua = rc ? y > rc.top + cuonY + rc.height * 0.8 : false;
    root.classList.toggle('vt-qua', qua);
    root.classList.toggle('vt-dau', Math.abs(cuonY - dauKhung()) < 40);
    // còn ở phần Bến phù sa phía trên: ẩn lớp cảnh 3D, tới gần đầu khung mở đầu mới hiện (khỏi đè lên chữ đang trồi lên)
    root.classList.toggle('vt-chua-toi', cuonY < dauKhung() - innerHeight * 0.15);
    hienBay = !qua;
  }
  var choCuon = false;
  function khiCuon() {
    choCuon = false;
    cuonY = window.scrollY || 0;
    if (!hanhTrinh) return;
    dinhTram();
    batTat();
    if (!chay && daTai) ve(performance.now()); // đang «Dừng chuyển động»: vẽ một khung theo vị trí mới
  }
  addEventListener('scroll', function () { if (!choCuon) { choCuon = true; requestAnimationFrame(khiCuon); } }, { passive: true });

  function bayTheoCuon(now) {
    var dt = tTruoc ? Math.min(0.05, Math.max(0.001, (now - tTruoc) / 1000)) : 0.016; tTruoc = now;
    var truoc = cur, tinh = tamDung || !chay;
    cur = tinh ? dich0 : cur + (dich0 - cur) * (1 - Math.pow(0.94, dt * 60));
    if (Math.abs(dich0 - cur) < 1e-4) cur = dich0;
    var toc = tinh ? 0 : Math.abs(cur - truoc) / (dt * 60);
    var n = P.length, i = Math.min(n - 2, Math.floor(cur)), f = Math.min(1, cur - i), e = f * f * (3 - 2 * f);
    cam.position.lerpVectors(P[i], P[i + 1], e);
    cam.position.y += Math.sin(e * Math.PI) * (i === 0 ? 10 : 22);
    tmpL.lerpVectors(L[i], L[i + 1], e);
    if (!daBay || tinh) { nhinBay.copy(tmpL); daBay = true; } else nhinBay.lerp(tmpL, 1 - Math.pow(0.88, dt * 60));
    cam.lookAt(nhinBay);
    // chặng đầu: ảnh trôi lên cùng khung mở đầu (con thuyền vẫn ngồi trên chân trời), rồi máy quay bay hẳn lên
    var lech = i === 0 ? Math.max(0, Math.min(cuonY - dauKhung(), khung.offsetHeight)) * (1 - e) : 0;   // tính từ đầu khung mở đầu (từ 16/12/2026 có Bến phù sa nằm trên)
    // vật thể né sang phía không có thẻ (như các cảnh lệch bên của Gravity Lab)
    var ngangX = (OX[i] + (OX[i + 1] - OX[i]) * e) * w0, docY = (OY[i] + (OY[i + 1] - OY[i]) * e) * h0 + lech;
    if (Math.abs(docY) > 0.5 || Math.abs(ngangX) > 0.5) cam.setViewOffset(w0, h0, ngangX, docY, w0, h0); else cam.clearViewOffset();
    for (var vd = 0; vd < VT.dong.length; vd++) VT.dong[vd](tinh ? 0 : now / 1000);
    // trời bình minh nhạt dần thành vũ trụ sâu; màn tối mờ giúp đọc chữ trên cảnh
    lop.style.setProperty('--vt-binh-minh', Math.max(0, 1 - cur * 0.85).toFixed(3));
    lop.style.setProperty('--vt-man', Math.max(0, Math.min(0.16, (cur - 0.5) * 0.3)).toFixed(3)); // thẻ có nền riêng, chỉ cần màn rất nhẹ
    var w = Math.min(1, toc * 30);
    wMat.opacity = w * 0.7; vet.visible = w > 0.02;
    if (vet.visible) {
      var dai = 4 + w * 60, tien = toc * 1600;
      for (var q2 = 0; q2 < WN; q2++) {
        var h = wHat[q2]; h[2] += tien; if (h[2] > 0) h[2] -= 500;
        wPos.set([h[0], h[1], h[2], h[0], h[1], h[2] - dai], q2 * 6);
      }
      wGeo.attributes.position.needsUpdate = true;
    }
  }

  function apCheDo() {
    var muon = !giam && CHUONG.length > 1 && khung.classList.contains('vu-tru') && root.getAttribute('data-bang-mau') === 'vu-tru' && root.getAttribute('data-theme') !== 'light';
    if (muon === hanhTrinh) return;
    hanhTrinh = muon;
    // khối thẻ chặng chỉ hiện khi hành trình bật; giữ nguyên chỗ người xem đang đọc khi khối hiện / ẩn
    if (khoiHT) {
      // 19/12/2026: đo từ chính đầu khối thẻ chặng, không từ đáy khung mở đầu: Bến phù sa nay nằm giữa hai phần ấy
      var yTruoc = window.scrollY || 0, truocHT = khoiHT.previousElementSibling, cao0 = khoiHT.offsetHeight;
      var day0 = (cao0 ? khoiHT.getBoundingClientRect().top : (truocHT || khung).getBoundingClientRect().bottom) + yTruoc;
      khoiHT.hidden = !muon;
      var cao1 = khoiHT.offsetHeight;
      if (cao1 !== cao0) {
        // Trang mở bằng liên kết tới một khu (ví dụ #teaching): trình duyệt đang cuộn mượt tới vị trí cũ của khu ấy,
        // nên đưa lại về đúng khu sau khi khối thẻ hiện ra; người xem tự cuộn thì thôi.
        var bam = muon && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
        if (bam && bam !== khung && !khoiHT.contains(bam) && !khung.contains(bam) && performance.now() < 20000) {
          var tuCuon = false, danh = function () { tuCuon = true; };
          ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (ev) { addEventListener(ev, danh, { once: true, passive: true, capture: true }); });
          [0, 350, 1100].forEach(function (ms) { setTimeout(function () { if (!tuCuon && bam.getClientRects().length) { bam.scrollIntoView({ behavior: 'instant', block: 'start' }); khiCuon(); } }, ms); });
        }
        else if (yTruoc > day0 + cao0) window.scrollTo({ top: yTruoc + cao1 - cao0, behavior: 'instant' });
        else if (yTruoc > day0) window.scrollTo({ top: Math.max(0, day0 - innerHeight * 0.5), behavior: 'instant' });
      }
    }
    if (muon) {
      dungVatThe();
      if (!lop) { lop = document.createElement('div'); lop.className = 'vt-ghim'; lop.setAttribute('aria-hidden', 'true'); document.body.insertBefore(lop, document.body.firstChild); }
      lop.appendChild(r.domElement); NHAN.forEach(function (x) { lop.appendChild(x.el); }); lop.appendChild(nhanTrang); lop.appendChild(nhanTram); // hai nhãn này phải theo canvas, nếu không sẽ trôi mất khi cuộn
      r.setPixelRatio(Math.min(window.devicePixelRatio || 1, HEP ? 1.25 : 1.5));
      document.dispatchEvent(new CustomEvent('vt-sap-hanh-trinh'));   // vu-tru-chuong.js: khu nào người xem đã tới thì để mở, trước khi các khu trùng gập lại
      root.classList.add('vt-hanh-trinh');
      cuonY = window.scrollY || 0; w0 = h0 = 0; doKhung(); dinhTram(); cur = dich0; daBay = false; tTruoc = 0;
    } else {
      san.appendChild(r.domElement); NHAN.forEach(function (x) { san.appendChild(x.el); }); san.appendChild(nhanTrang); san.appendChild(nhanTram);
      r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      // tắt hành trình: các khu .ct đang gập bung ra và Liên hệ hiện lại; giữ khu đang đọc đứng yên trên màn hình
      var moc = innerHeight * 0.4, dangDoc = [].slice.call(document.querySelectorAll('#main > section')).filter(function (el) {
        var q = el.getBoundingClientRect(); return el.getClientRects().length && q.top <= moc && q.bottom > moc; })[0];
      var tDoc = dangDoc && dangDoc.getBoundingClientRect().top;
      root.classList.remove('vt-hanh-trinh', 'vt-qua'); cam.clearViewOffset(); vet.visible = false;
      if (dangDoc) window.scrollBy({ top: dangDoc.getBoundingClientRect().top - tDoc, behavior: 'instant' });
      w0 = h0 = 0; doKhung();
    }
    batTat();
    if (!chay && daTai) ve(performance.now());
  }
  window.__vtBay = { thongSo: function () { return { hanhTrinh: hanhTrinh, cur: cur, dich: dich0, chay: chay, hien: hienBay, tram: P.length, xoay: 2 * Math.acos(Math.min(1, Math.abs(qKeo.w))), dangKeo: dangKeo }; } };
  new MutationObserver(apCheDo).observe(root, { attributes: true, attributeFilter: ['data-bang-mau', 'data-theme'] });

  doKhung();
  taiAnh.onLoad = function () {
    daTai = true;
    apCheDo();
    doKhung();
    if (giam) ve(0); else { if (nutDung) nutDung.hidden = false; batTat(); }
  };
  taiAnh.onError = function () { if (daTai) return; daTai = false; taiAnh.onLoad = function () {}; r.domElement.remove(); NHAN.forEach(function (n) { n.el.remove(); }); nhanTrang.remove(); nhanTram.remove(); };

  var doi = function () { doKhung(); if (giam && daTai) ve(0); };
  if ('ResizeObserver' in window) new ResizeObserver(doi).observe(san); else window.addEventListener('resize', doi);
  window.addEventListener('resize', function () { if (hanhTrinh) { w0 = h0 = 0; doKhung(); dinhTram(); } });
  document.addEventListener('visibilitychange', batTat);
  document.addEventListener('vt-cuon', function (e) { tienCuon = +e.detail || 0; });
  document.addEventListener('vt-bo-cuc', function () { w0 = h0 = 0; doKhung(); apCheDo(); batTat(); });
  (function () { var rr = khung.getBoundingClientRect(); tienCuon = Math.max(0, Math.min(1, -rr.top / Math.max(1, rr.height))); })();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { hien = es[es.length - 1].isIntersecting; batTat(); }).observe(khung);
  }
})();
