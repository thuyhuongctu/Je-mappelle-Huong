/* ============================================================
   VŨ TRỤ 3D · CẢNH MỞ ĐẦU TRANG CHỦ (12/12/2026, hướng B «Hành trình từ Cần Thơ»).

   Chị chọn hướng B (design-demos/vutru-b-hanh-trinh.html, kế hoạch docs/vu-tru-3d/ke-hoach.md).
   Ý lấy từ Gravity Lab (thuyhuongctu/Gravity-Lab, src/lib/journey3d.ts, cùng tác giả): nhìn từ
   quỹ đạo xuống mép cong Trái Đất lúc bình minh. Cần Thơ sáng lên; 49 cung bay tới 49 nền kinh tế
   còn lại trong khung dữ liệu WBES của luận án (Việt Nam là điểm xuất phát), hạt sáng chạy dọc cung
   về Cần Thơ như dữ liệu đổ về.

   Đất liền: Natural Earth ne_10m (phạm vi công cộng), cùng tệp assets/data/dia-cau-dat-lien.json
   với địa cầu ở các trang con, vẽ thành ảnh phẳng rồi bọc lên quả cầu. Toạ độ 50 nền kinh tế là tâm
   quốc gia gần đúng, chỉ để đặt chấm. Cùng danh sách với địa cầu ở trang con (dia-cau-trang-con.js);
   sửa danh sách thì sửa cả hai. assets/js/dia-cau-3d.js (địa cầu cũ của trang chủ) giữ lại làm hồ sơ, không nạp nữa.
   Quần đảo Hoàng Sa, Trường Sa có chấm và nhãn, như địa cầu ở trang con.

   Tăng cường lũy tiến: trình nạp ở cuối index.html chỉ nạp tệp này khi có WebGL, không bật «Tiết kiệm
   dữ liệu», không ở mạng 2G/3G. Khi chưa có cảnh (hoặc không bao giờ có), khung hiện ảnh tĩnh
   assets/img/vu-tru-poster.webp. Giảm chuyển động: vẽ một khung đứng yên, cung đã đầy đủ.
   Cuộn xuống thì máy quay cất cánh: bay lên, lùi xa khỏi Trái Đất (tiến độ do vu-tru-chuong.js báo
   qua sự kiện «vt-cuon»; PR 2, 12/12/2026). Ra khỏi màn hình hoặc ẩn tab thì dừng vẽ. Có nút «Dừng chuyển động» (WCAG 2.2.2, như nút dừng phim).
   Mất ngữ cảnh WebGL thì trả lại ảnh tĩnh. Cảnh chỉ để trang trí (aria-hidden).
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
    { vi: 'QĐ. Hoàng Sa (VN)', en: 'Hoàng Sa (VN)', fr: 'Hoàng Sa (VN)', at: [112.0, 16.6], cham: [[111.6, 16.5], [112.3, 16.8], [111.2, 15.8]] },
    { vi: 'QĐ. Trường Sa (VN)', en: 'Trường Sa (VN)', fr: 'Trường Sa (VN)', at: [114.3, 10.2], cham: [[114.3, 10.4], [112.9, 9.9], [115.8, 10.7], [114.4, 11.4]] }
  ];
  var MAU = { bien: '#0f3347', bienSang: '#16506a', dat: '#1f5d6b', vienDat: '#86d3d6', vang: 0xffd08a, cam: 0xf2a33a, ngoc: 0x6cc3c8, nga: 0xf4ead7, dao: '#e0b25c' };
  var R = 60;

  function vec(lon, lat) { var p = lat * RAD, l = lon * RAD; return new THREE.Vector3(Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)); }

  var r;
  try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); } catch (e) { return; }
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  r.setClearColor(0x000000, 0);
  san.appendChild(r.domElement);
  r.domElement.setAttribute('aria-hidden', 'true');

  var sc = new THREE.Scene();
  var cam = new THREE.PerspectiveCamera(38, 1, 0.1, 600);

  // Sao: chỉ ở nửa trời phía trên
  (function () {
    var g = new THREE.BufferGeometry(), p = [];
    for (var i = 0; i < 1400; i++) {
      var t = Math.random() * Math.PI * 2, u = Math.random() * 1.15, D = 260;
      p.push(D * Math.sin(u) * Math.cos(t), D * Math.cos(u), D * Math.sin(u) * Math.sin(t) - 60);
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    sc.add(new THREE.Points(g, new THREE.PointsMaterial({ color: MAU.nga, size: 0.9, transparent: true, opacity: 0.7, depthWrite: false })));
  })();

  sc.add(new THREE.AmbientLight(0x6a78a8, 0.7));
  var mt = new THREE.DirectionalLight(0xffc27a, 1.25); mt.position.set(0, 10, -60); sc.add(mt);
  var phu = new THREE.DirectionalLight(0x9fdfe0, 0.35); phu.position.set(-30, 40, 40); sc.add(phu);

  // Trái Đất: nhóm "tdat" đặt tâm dưới khung hình; nhóm con "dia" theo toạ độ địa lý
  var tdat = new THREE.Group(); tdat.position.set(0, -R - 11, 0); sc.add(tdat);
  var dia = new THREE.Group(); tdat.add(dia);

  // Xoay để Cần Thơ ở đỉnh phần nhìn thấy, phía Bắc ngả ra sau (Nhật Bản, Trung Á ở phía chân trời)
  var dich = new THREE.Vector3(0, Math.cos(0.08), -Math.sin(0.08));
  var q1 = new THREE.Quaternion().setFromUnitVectors(vec(CT[0], CT[1]), dich);
  var bac = new THREE.Vector3(0, 1, 0).applyQuaternion(q1);
  var np = bac.clone().sub(dich.clone().multiplyScalar(bac.dot(dich))).normalize();
  var sau = new THREE.Vector3(0, 0, -1); sau.sub(dich.clone().multiplyScalar(sau.dot(dich))).normalize();
  var gocXoay = Math.atan2(new THREE.Vector3().crossVectors(np, sau).dot(dich), np.dot(sau));
  var qGoc = new THREE.Quaternion().setFromAxisAngle(dich, gocXoay).multiply(q1);
  dia.quaternion.copy(qGoc);

  var cau = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0 }));
  dia.add(cau);
  var khi = new THREE.Mesh(new THREE.SphereGeometry(R * 1.03, 96, 64), new THREE.MeshBasicMaterial({ color: MAU.ngoc, transparent: true, opacity: 0.16, side: THREE.BackSide, depthWrite: false }));
  tdat.add(khi);

  // Cần Thơ: chấm vàng và vòng sáng nhịp thở
  var vCT = vec(CT[0], CT[1]);
  var den = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16), new THREE.MeshBasicMaterial({ color: MAU.vang }));
  den.position.copy(vCT).multiplyScalar(R + 0.1); dia.add(den);
  var quang = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.1, 48), new THREE.MeshBasicMaterial({ color: MAU.cam, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false }));
  quang.position.copy(den.position); quang.lookAt(vCT.clone().multiplyScalar(R * 2)); dia.add(quang);

  // 49 cung theo vòng lớn, cao dần theo khoảng cách
  var CUNG = [], SO_DIEM = 64;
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
    var g = new THREE.BufferGeometry().setFromPoints(diem);
    g.setDrawRange(0, giam ? SO_DIEM + 1 : 0);
    dia.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: i % 3 ? MAU.ngoc : MAU.cam, transparent: true, opacity: 0.5, depthWrite: false })));
    var cham = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), new THREE.MeshBasicMaterial({ color: MAU.nga }));
    cham.position.copy(b).multiplyScalar(R + 0.12); dia.add(cham);
    CUNG.push({ g: g, diem: diem, tre: 0.5 + (CUNG.length % 25) * 0.05, pha: Math.random() });
  });
  // Hạt sáng chạy từ nước bạn về Cần Thơ
  var hg = new THREE.BufferGeometry(), hp = new Float32Array(CUNG.length * 3);
  hg.setAttribute('position', new THREE.BufferAttribute(hp, 3));
  var hat = new THREE.Points(hg, new THREE.PointsMaterial({ color: MAU.vang, size: 0.55, transparent: true, opacity: 0.95, depthWrite: false }));
  hat.visible = !giam; dia.add(hat);

  // Nhãn quần đảo (HTML, chiếu từ 3D)
  var NHAN = DAO.map(function (d) {
    var el = document.createElement('span'); el.className = 'vt-nhan'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<span class="lang-vi">' + d.vi + '</span><span class="lang-en">' + d.en + '</span><span class="lang-fr">' + d.fr + '</span>';
    san.appendChild(el);
    return { el: el, v: vec(d.at[0], d.at[1]).multiplyScalar(R + 0.3) };
  });

  // Ảnh phẳng của đất liền, bọc lên quả cầu
  function veDat(d) {
    // Màn nhỏ hoặc mật độ điểm ảnh thấp: ảnh 2048 × 1024 là đủ, đỡ bộ nhớ trên điện thoại yếu
    var lon = Math.max(screen.width || 0, screen.height || 0) * (window.devicePixelRatio || 1) >= 1800;
    var W = lon ? 4096 : 2048, H = W / 2, c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d');
    var gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, MAU.bien); gr.addColorStop(0.5, MAU.bienSang); gr.addColorStop(1, MAU.bien);
    x.fillStyle = gr; x.fillRect(0, 0, W, H);
    var sc10 = d.scale || 10;
    x.fillStyle = MAU.dat; x.strokeStyle = MAU.vienDat; x.lineWidth = W / 1860; x.globalAlpha = 1;
    d.rings.forEach(function (ring) {
      var lon = 0, lat = 0, truoc = null, pts = [];
      for (var k = 0; k + 1 < ring.length; k += 2) {
        lon += ring[k]; lat += ring[k + 1];
        var L = lon / sc10, B = lat / sc10;
        if (truoc !== null) { while (L - truoc > 180) L -= 360; while (L - truoc < -180) L += 360; }
        truoc = L; pts.push([(L + 180) / 360 * W, (90 - B) / 180 * H]);
      }
      [-W, 0, W].forEach(function (dx) {
        x.beginPath();
        pts.forEach(function (p, j) { if (j) x.lineTo(p[0] + dx, p[1]); else x.moveTo(p[0] + dx, p[1]); });
        x.closePath(); x.fill(); x.globalAlpha = 0.55; x.stroke(); x.globalAlpha = 1;
      });
    });
    x.fillStyle = MAU.dao;
    DAO.forEach(function (dd) { dd.cham.forEach(function (p) { x.beginPath(); x.arc((p[0] + 180) / 360 * W, (90 - p[1]) / 180 * H, 2.6, 0, Math.PI * 2); x.fill(); }); });
    var tex = new THREE.CanvasTexture(c);
    tex.anisotropy = Math.min(4, r.capabilities.getMaxAnisotropy());
    // Ảnh phẳng có kinh độ 0 ở giữa; SphereGeometry bắt đầu u=0 ở -x. Lệch một phần tư vòng cho khớp vec().
    tex.wrapS = THREE.RepeatWrapping; tex.offset.x = 0.25;
    cau.material.map = tex; cau.material.needsUpdate = true;
  }

  var w0 = 0, h0 = 0, camGoc = new THREE.Vector3(), nhinGoc = 0, tienCuon = 0;
  function doKhung() {
    var w = san.clientWidth, h = san.clientHeight;
    if (!w || !h || (w === w0 && h === h0)) return;
    w0 = w; h0 = h;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    var hep = cam.aspect < 0.9;
    cam.fov = hep ? 46 : 36;
    cam.position.set(0, hep ? 6 : 8, hep ? 34 : 32);
    cam.updateProjectionMatrix();
    // Đặt đường chân trời ngay trên khoảng đệm dưới của khung (phần chữ ở trên không bị cung che):
    // tìm điểm tiếp tuyến xa nhất của mặt cầu trong mặt phẳng x = 0, rồi dò góc nhìn cho điểm ấy rơi đúng chỗ.
    var dem = parseFloat(getComputedStyle(khung).paddingBottom) || h * 0.3;
    var muc = 1 - 2 * Math.min(0.92, Math.max(0.5, (h - dem + 36) / h));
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
  }

  var t0 = 0, chay = false, hien = true, raf = 0, daVe = false;
  var tmp = new THREE.Vector3(), huongCam = new THREE.Vector3();
  function ve(now) {
    var t = giam ? 99 : (now - t0) / 1000;
    // Cất cánh theo cuộn: lên cao, lùi xa, ngước dần về phía chân trời (dễ dần ra cuối)
    var k = giam ? 0 : 1 - Math.pow(1 - tienCuon, 2);
    cam.position.set(camGoc.x, camGoc.y + k * 26, camGoc.z + k * 18);
    cam.lookAt(0, nhinGoc + k * 6, -10);
    // Đung đưa rất nhẹ quanh trục qua Cần Thơ, để Cần Thơ đứng yên giữa khung
    dia.quaternion.copy(new THREE.Quaternion().setFromAxisAngle(dich, giam ? 0 : Math.sin(t * 0.06) * 0.09).multiply(qGoc));
    for (var i = 0; i < CUNG.length; i++) {
      var c = CUNG[i];
      if (!giam) c.g.setDrawRange(0, Math.floor(Math.max(0, Math.min(1, (t - c.tre) / 1.8)) * (SO_DIEM + 1)));
      var tien = ((t * 0.22 + c.pha) % 1), j = Math.floor((1 - tien) * SO_DIEM);
      var p = (t - c.tre) > 1.8 ? c.diem[j] : c.diem[SO_DIEM];
      hp[i * 3] = p.x; hp[i * 3 + 1] = p.y; hp[i * 3 + 2] = p.z;
    }
    hg.attributes.position.needsUpdate = true;
    quang.scale.setScalar(1 + 0.28 * Math.sin(t * 2.2));
    r.render(sc, cam);
    // nhãn quần đảo: ẩn khi điểm quay ra sau chân trời
    dia.updateMatrixWorld();
    cam.getWorldDirection(huongCam);
    NHAN.forEach(function (n) {
      tmp.copy(n.v).applyMatrix4(dia.matrixWorld);
      var phap = tmp.clone().sub(tdat.position).normalize();
      var toiCam = cam.position.clone().sub(tmp).normalize();
      var thay = phap.dot(toiCam) > 0.08;
      tmp.project(cam);
      n.el.style.transform = 'translate(' + ((tmp.x + 1) / 2 * w0).toFixed(1) + 'px,' + ((1 - tmp.y) / 2 * h0).toFixed(1) + 'px) translate(-50%,-160%)';
      n.el.classList.toggle('hien', thay && Math.abs(tmp.x) < 1 && Math.abs(tmp.y) < 1);
    });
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
    var nen = hien && !document.hidden && !tamDung && cau.material.map;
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
      nutDung.firstChild.textContent = tamDung ? '▶' : '⏸';
      batTat();
    });
    khung.appendChild(nutDung);
  }
  r.domElement.addEventListener('webglcontextlost', function (e) {
    e.preventDefault(); chay = false; khung.classList.remove('vt-san-sang');
    NHAN.forEach(function (n) { n.el.classList.remove('hien'); });
    if (nutDung) nutDung.hidden = true;
  });

  doKhung();
  fetch('assets/data/dia-cau-dat-lien.json').then(function (x) { if (!x.ok) throw new Error(x.status); return x.json(); }).then(function (d) {
    veDat(d);
    doKhung();
    if (giam) ve(0); else { if (nutDung) nutDung.hidden = false; batTat(); }
  }).catch(function () { r.domElement.remove(); NHAN.forEach(function (n) { n.el.remove(); }); });

  var doi = function () { doKhung(); if (giam && cau.material.map) ve(0); };
  if ('ResizeObserver' in window) new ResizeObserver(doi).observe(san); else window.addEventListener('resize', doi);
  document.addEventListener('visibilitychange', batTat);
  document.addEventListener('vt-cuon', function (e) { tienCuon = +e.detail || 0; });
  (function () { var rr = khung.getBoundingClientRect(); tienCuon = Math.max(0, Math.min(1, -rr.top / Math.max(1, rr.height))); })();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { hien = es[es.length - 1].isIntersecting; batTat(); }).observe(khung);
  }
})();
