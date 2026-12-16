/* Atlas sao — trang Công bố (13/12/2026, kế hoạch Vũ trụ 3D, PR 3, hướng C).
 * Mỗi mục <article class="pub"> trên trang là một ngôi sao, tự dựng lúc chạy: thêm một mục vào danh sách là
 * có thêm sao, không phải sửa tệp này. Năm chòm theo loại công bố (data-type). Sao hình thoi đất sét = đã xuất
 * bản hoặc phần mềm có DOI (như hình thoi «người khóa» của M-AIDA); sao viền = bản thảo, preprint. Trong một chòm,
 * sao nối thành một nét không cắt nhau (theo góc quanh tâm chòm). Bấm sao: cuộn tới mục ấy. Nút lọc có sẵn của trang: làm nổi chòm tương ứng.
 * Màu: bảng pastel chế độ Vũ trụ của M-AIDA Lab 8.0, như cảnh mở đầu trang chủ (assets/js/vu-tru-trang-chu.js).
 * Danh sách chữ vẫn là nội dung chính: khung vẽ ẩn với trình đọc màn hình. Không WebGL hoặc máy tiết kiệm dữ liệu:
 * bỏ hẳn khung. Giảm chuyển động: vẽ một lần, không xoay. Ra khỏi màn hình, ẩn thẻ hoặc bấm «Dừng»: ngừng vẽ.
 * © 2026 Đỗ Thùy Hương. */
(function () {
  'use strict';
  var khung = document.getElementById('atlas-sao'), san = khung && khung.querySelector('.as-san');
  if (!khung || !san) return;
  var tietKiem = !!(navigator.connection && navigator.connection.saveData);
  function bo() { khung.hidden = true; }
  if (tietKiem || !window.requestAnimationFrame) { bo(); return; }
  (function () { // không có WebGL thì bỏ khung trước khi tải three.js
    try { var c = document.createElement('canvas'); if (!(c.getContext('webgl') || c.getContext('experimental-webgl'))) { bo(); return; } } catch (e) { bo(); return; }
    if (window.THREE) { batDau(); return; }
    var s = document.createElement('script'); s.src = 'assets/vendor/three-r128.min.js'; s.async = true;
    s.onload = batDau; s.onerror = bo; document.head.appendChild(s);
  })();

  function batDau() {
    var THREE = window.THREE; if (!THREE) { bo(); return; }
    var giam = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var HEP = window.innerWidth < 720;

    // ---- Dữ liệu: đọc thẳng từ danh sách trên trang ----
    var CHOM = [
      { ma: 'Journal Article', mau: 0xf6b8c8, tam: [-12, 6.5, 0], vi: 'Bài tạp chí', en: 'Journal articles', fr: 'Articles' },
      { ma: 'Book Chapter', mau: 0xf8d1a8, tam: [11, 7.5, -2], vi: 'Chương sách', en: 'Book chapters', fr: 'Chapitres' },
      { ma: 'Conference Paper', mau: 0xf3e4a0, tam: [1.5, -0.5, 2], vi: 'Hội nghị', en: 'Conferences', fr: 'Conférences' },
      { ma: 'Preprint', mau: 0xcdbaf0, tam: [13.5, -7.5, 0], vi: 'Bản thảo', en: 'Preprints', fr: 'Prépublications' },
      { ma: 'Software', mau: 0xb6d8f2, tam: [-10, -7.5, 1], vi: 'Phần mềm', en: 'Software', fr: 'Logiciels' }
    ];
    var KHAC = { ma: '', mau: 0xb8e6c9, tam: [0, -12, 0], vi: 'Khác', en: 'Other', fr: 'Autres' };
    function chomCua(t) { for (var i = 0; i < CHOM.length; i++) if (t === CHOM[i].ma || t.indexOf(CHOM[i].ma) === 0) return CHOM[i]; return KHAC; }
    var BAI = [].slice.call(document.querySelectorAll('article.pub')).map(function (el) {
      var t = el.getAttribute('data-type') || '', tieuDe = el.querySelector('.pub-title');
      return { el: el, loai: t, nam: +el.getAttribute('data-year') || 0, ten: tieuDe ? tieuDe.textContent.trim() : '',
        nhanLoai: (el.querySelector('.pub-type') || {}).textContent || t,
        vien: /^(Preprint|Manuscript|Working)/i.test(t), chom: chomCua(t) };
    });
    if (!BAI.length) { bo(); return; }
    if (BAI.some(function (b) { return b.chom === KHAC; })) CHOM.push(KHAC);

    var r;
    try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); } catch (e) { bo(); return; }
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)); r.setClearColor(0x000000, 0);
    r.domElement.setAttribute('aria-hidden', 'true'); san.appendChild(r.domElement);
    var sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.1, 600);
    var CONG = THREE.AdditiveBlending;
    function chamMem(trong, giua) {
      var c = document.createElement('canvas'); c.width = c.height = 64;
      var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, trong); g.addColorStop(0.25, giua); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
    }
    var CHAM = chamMem('rgba(255,255,255,1)', 'rgba(255,255,255,.35)');
    var hat = 11; function ngauNhien() { return (hat = hat * 16807 % 2147483647) / 2147483647; } // cố định: lần nào cũng cùng một bầu trời

    // ---- Nền: hạt mịn, thiên hà nhỏ, tinh vân (như M-AIDA) ----
    (function () {
      var n = HEP ? 900 : 1800, p = new Float32Array(n * 3);
      for (var i = 0; i < n; i++) p.set([(ngauNhien() - 0.5) * 170, (ngauNhien() - 0.5) * 110, -30 - ngauNhien() * 90], i * 3);
      var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
      sc.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 0.9, map: CHAM, color: 0xf6f1ff, transparent: true, opacity: 0.85, depthWrite: false })));
    })();
    var thienHa = new THREE.Group(); thienHa.position.set(34, 18, -70); thienHa.rotation.set(1.1, 0.2, -0.5); sc.add(thienHa);
    (function () {
      var n = HEP ? 2500 : 5000, p = new Float32Array(n * 3), m = new Float32Array(n * 3), a = new THREE.Color(0xffe6c7), b = new THREE.Color(0xf6b8c8), c = new THREE.Color(0xb6d8f2);
      for (var i = 0; i < n; i++) {
        var r0 = Math.pow(ngauNhien(), 1.6) * 22, goc = (i % 4) / 4 * Math.PI * 2 + r0 * 0.28;
        p.set([Math.cos(goc) * r0 + (ngauNhien() - 0.5) * (0.6 + r0 * 0.18), (ngauNhien() - 0.5) * 0.8, Math.sin(goc) * r0 + (ngauNhien() - 0.5) * (0.6 + r0 * 0.18)], i * 3);
        var cl = r0 < 8 ? a.clone().lerp(b, r0 / 8) : b.clone().lerp(c, Math.min(1, (r0 - 8) / 14)); m.set([cl.r, cl.g, cl.b], i * 3);
      }
      var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(m, 3));
      thienHa.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 0.55, map: CHAM, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: CONG })));
    })();
    [0xcdbaf0, 0xf6b8c8, 0xb6d8f2].forEach(function (mau, i) {
      var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: chamMem('rgba(255,255,255,.5)', 'rgba(255,255,255,.12)'), color: mau, transparent: true, opacity: 0.32, depthWrite: false, blending: CONG }));
      sp.scale.set(70 + i * 16, 54 + i * 12, 1); sp.position.set(-40 + i * 38, (i % 2 ? -14 : 16), -80); sc.add(sp);
    });

    // ---- Ánh sáng studio nặn đất sét (như cảnh mở đầu) ----
    sc.add(new THREE.HemisphereLight(0xf1ecff, 0xf6c8d8, 0.7));
    var den = new THREE.DirectionalLight(0xfff4e8, 0.8); den.position.set(-20, 26, 30); sc.add(den);
    var vien = new THREE.DirectionalLight(0xf6b8c8, 0.45); vien.position.set(10, 6, -40); sc.add(vien);

    // ---- Các chòm sao ----
    var bauTroi = new THREE.Group(); sc.add(bauTroi);
    var CO = HEP ? 1.4 : 1; // điện thoại: khung vuông nhỏ nên sao to hơn cho dễ chạm
    var THOI = new THREE.OctahedronGeometry(0.85, 0), VONG = new THREE.TorusGeometry(0.72, 0.17, 12, 32), LOI = new THREE.SphereGeometry(0.26, 12, 10);
    var HAO = chamMem('rgba(255,255,255,.9)', 'rgba(255,255,255,.25)');
    var SAO = [], CHAM_DUOC = [];
    CHOM.forEach(function (ch) {
      var ds = BAI.filter(function (b) { return b.chom === ch; }).sort(function (a, b) { return a.nam - b.nam; });
      if (!ds.length) { ch.trong = true; return; }
      ch.nhom = new THREE.Group(); ch.nhom.position.set(ch.tam[0], ch.tam[1], ch.tam[2]); bauTroi.add(ch.nhom);
      var diem = [];
      ds.forEach(function (b, k) { // xoắn kiểu hoa hướng dương: thêm sao thì chòm nở ra, không chồng lên nhau
        var goc = k * 2.399 + ch.tam[0] * 0.3, rr = ds.length === 1 ? 0 : 1.5 + 1.75 * Math.sqrt(k);
        var v = new THREE.Vector3(Math.cos(goc) * rr, Math.sin(goc) * rr * 0.78, (ngauNhien() - 0.5) * 3); diem.push(v);
        var vl = new THREE.MeshStandardMaterial({ color: ch.mau, roughness: 0.9, metalness: 0, transparent: true, opacity: 1 });
        var m = new THREE.Mesh(b.vien ? VONG : THOI, vl); m.position.copy(v);
        if (b.vien) { var loi = new THREE.Mesh(LOI, vl); m.add(loi); }
        var hao = new THREE.Sprite(new THREE.SpriteMaterial({ map: HAO, color: ch.mau, transparent: true, opacity: 0.55, depthWrite: false, blending: CONG }));
        hao.scale.set(3.6 * CO, 3.6 * CO, 1); hao.position.copy(v); ch.nhom.add(hao); ch.nhom.add(m);
        var s = { bai: b, m: m, hao: hao, pha: ngauNhien() * 6.28, quay: (ngauNhien() - 0.5) * 0.8, chom: ch, to: 1 };
        m.userData.sao = s; SAO.push(s); CHAM_DUOC.push(m);
      });
      if (diem.length > 1) { // nối bằng sợi đất sét kem, theo góc quanh tâm chòm nên các nét không cắt nhau
        var noi = diem.slice().sort(function (a, b) { return Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x); });
        var duong = new THREE.CatmullRomCurve3(noi, false, 'centripetal');
        ch.soi = new THREE.Mesh(new THREE.TubeGeometry(duong, diem.length * 16, 0.07, 6, false),
          new THREE.MeshStandardMaterial({ color: 0xfff4e4, roughness: 0.95, transparent: true, opacity: 0.55 }));
        ch.nhom.add(ch.soi);
      }
      // nhãn chòm (HTML, theo ngôn ngữ trang)
      ch.nhan = document.createElement('span'); ch.nhan.className = 'as-nhan';
      ch.nhan.innerHTML = '<span class="lang-vi">' + ch.vi + '</span><span class="lang-en">' + ch.en + '</span><span class="lang-fr">' + ch.fr + '</span>';   // 16/12/2026: bỏ con số đếm theo ý chị
      ch.nhan.style.setProperty('--mau', '#' + new THREE.Color(ch.mau).getHexString());
      ch.dinh = new THREE.Vector3(0, -(ds.length === 1 ? 2.2 : 2.6 + 1.75 * Math.sqrt(ds.length - 1) * 0.78), 0);
      san.appendChild(ch.nhan);
    });

    // ---- Khung, máy quay ----
    var w0 = 0, h0 = 0, XA = 23, CAO = 14;
    function doKhung() {
      var w = san.clientWidth, h = san.clientHeight; if (!w || !h || (w === w0 && h === h0)) return;
      w0 = w; h0 = h; r.setSize(w, h, false); cam.aspect = w / h;
      var tanD = Math.tan(cam.fov * Math.PI / 360);
      cam.position.set(0, 0, Math.max(CAO / tanD, XA / (tanD * cam.aspect)) + 6); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
    }

    // ---- Lọc theo nút có sẵn của trang ----
    var loc = 'all';
    function hopLoc(t) { return loc === 'all' || loc.split(',').some(function (x) { return t === x || t.indexOf(x) === 0; }); }
    function apLoc() {
      CHOM.forEach(function (ch) {
        if (ch.trong) return;
        var sang = SAO.some(function (s) { return s.chom === ch && hopLoc(s.bai.loai); });
        if (ch.soi) ch.soi.material.opacity = sang ? 0.55 : 0.12; ch.nhan.classList.toggle('mo', !sang);
      });
      SAO.forEach(function (s) { var sang = hopLoc(s.bai.loai); s.m.material.opacity = sang ? 1 : 0.2; s.hao.material.opacity = sang ? 0.55 : 0.08; s.sang = sang; });
      veLai();
    }
    [].forEach.call(document.querySelectorAll('.pub-filters button'), function (n) {
      n.addEventListener('click', function () { loc = n.getAttribute('data-f') || 'all'; apLoc(); });
    });

    // ---- Chỉ chuột: nổi sao, hiện tên; bấm thì cuộn tới mục ----
    var meo = khung.querySelector('.as-meo'), tia = new THREE.Raycaster(), chuot = new THREE.Vector2(), dangChi = null, nghieng = { x: 0, y: 0 };
    function chon(e) {
      var hc = r.domElement.getBoundingClientRect();
      chuot.set((e.clientX - hc.left) / hc.width * 2 - 1, -((e.clientY - hc.top) / hc.height) * 2 + 1);
      nghieng.x = chuot.x; nghieng.y = chuot.y;
      tia.setFromCamera(chuot, cam);
      var trung = tia.intersectObjects(CHAM_DUOC, true)[0], s = null;
      for (var o = trung && trung.object; o && !s; o = o.parent) s = o.userData && o.userData.sao;
      return s && s.sang !== false ? s : null;
    }
    function chi(s, e) {
      if (dangChi !== s) {
        if (dangChi) dangChi.to = 1; dangChi = s; if (s) s.to = 1.45;
        r.domElement.style.cursor = s ? 'pointer' : '';
        if (s) {
          meo.textContent = ''; var b = document.createElement('b'); b.textContent = s.bai.ten; meo.appendChild(b);
          meo.appendChild(document.createTextNode((s.bai.nam ? s.bai.nam + ' · ' : '') + s.bai.nhanLoai.trim()));
        }
        meo.classList.toggle('hien', !!s);
      }
      if (s && e) {
        var hc = san.getBoundingClientRect(), x = e.clientX - hc.left, y = e.clientY - hc.top;
        meo.style.transform = 'translate(' + Math.min(Math.max(8, x + 14), Math.max(8, hc.width - meo.offsetWidth - 8)) + 'px,' + Math.max(8, y - meo.offsetHeight - 12) + 'px)';
      }
      veLai();
    }
    r.domElement.addEventListener('pointermove', function (e) { chi(chon(e), e); });
    r.domElement.addEventListener('pointerleave', function () { chi(null); nghieng.x = nghieng.y = 0; });
    r.domElement.addEventListener('click', function (e) {
      var s = chon(e) || dangChi; if (!s) return; // sao đang xoay: lấy sao vừa chỉ tới nếu cú bấm lệch một chút
      var bai = s.bai.el;
      if (bai.style.display === 'none') { var tat = document.querySelector('.pub-filters button[data-f="all"]'); if (tat) tat.click(); }
      bai.setAttribute('tabindex', '-1');
      bai.scrollIntoView({ behavior: giam ? 'auto' : 'smooth', block: 'center' });
      try { bai.focus({ preventScroll: true }); } catch (x) {}
      bai.classList.remove('pub-sang'); void bai.offsetWidth; bai.classList.add('pub-sang');
      setTimeout(function () { bai.classList.remove('pub-sang'); }, 2600);
    });

    // ---- Vẽ ----
    var t0 = 0, tDa = 0, raf = 0, chay = false, hien = true, dung = false, tmp = new THREE.Vector3();
    function ve(t) {
      bauTroi.rotation.y = (giam ? 0 : Math.sin(t * 0.11) * 0.22) + nghieng.x * 0.12;
      bauTroi.rotation.x = (giam ? 0 : Math.sin(t * 0.08) * 0.06) - nghieng.y * 0.08;
      thienHa.rotation.y = 0.2 + t * 0.02;
      SAO.forEach(function (s) {
        var dich = s.to * CO, k = s.m.scale.x, moi = k + (dich - k) * (giam ? 1 : 0.2);
        s.m.scale.set(moi, s.bai.vien ? moi : moi * 1.25, moi);
        if (!giam) { s.m.rotation.y = t * s.quay + s.pha; if (s.sang !== false) s.hao.material.opacity = 0.42 + 0.16 * Math.sin(t * 1.6 + s.pha); }
      });
      r.render(sc, cam);
      bauTroi.updateMatrixWorld();
      CHOM.forEach(function (ch) {
        if (ch.trong) return;
        tmp.copy(ch.dinh).applyMatrix4(ch.nhom.matrixWorld).project(cam);
        ch.nhan.style.transform = 'translate(' + ((tmp.x + 1) / 2 * w0).toFixed(1) + 'px,' + ((1 - tmp.y) / 2 * h0).toFixed(1) + 'px) translate(-50%,0)';
      });
      if (!khung.classList.contains('as-san-sang')) khung.classList.add('as-san-sang');
    }
    function khungHinh(now) {
      if (!chay) { raf = 0; return; }
      if (!t0) t0 = now - tDa * 1000; tDa = (now - t0) / 1000;
      ve(tDa); raf = requestAnimationFrame(khungHinh);
    }
    function veLai() { if (!chay) { doKhung(); ve(tDa); } } // giảm chuyển động / đang dừng: vẽ lại một khung khi có thay đổi
    function batTat() {
      var nen = !giam && hien && !dung && !document.hidden;
      if (nen && !chay) { chay = true; t0 = 0; if (!raf) raf = requestAnimationFrame(khungHinh); }
      else if (!nen && chay) chay = false;
    }
    var nut = khung.querySelector('.as-nut');
    if (nut && !giam) {
      nut.hidden = false;
      nut.addEventListener('click', function () { dung = !dung; nut.setAttribute('data-dung', dung ? '1' : '0'); batTat(); });
    }
    r.domElement.addEventListener('webglcontextlost', function (e) { e.preventDefault(); chay = false; bo(); });
    window.addEventListener('resize', function () { doKhung(); veLai(); });
    document.addEventListener('visibilitychange', batTat);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { hien = es[es.length - 1].isIntersecting; batTat(); }).observe(khung);
    doKhung(); apLoc(); ve(0); batTat();
  }
})();
