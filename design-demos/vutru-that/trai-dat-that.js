/* ============================================================
   TRÁI ĐẤT THẬT — bộ vẽ dùng chung cho ba bản thử «vũ trụ trông thật» (16/12/2026).

   Chị gửi ba đoạn quay màn hình (Trái Đất ảnh vệ tinh có ranh ngày đêm, quỹ đạo gắn nhãn,
   bảng điều khiển; Trái Đất – Mặt Trăng kiểu đồ họa thông tin; đám hạt sáng như bộ não) và
   dặn: «trông thật hơn trang hiện tại». Bộ này vẽ:
     - Trái Đất từ ảnh NASA Blue Marble (ngày) và Black Marble (đêm, đèn thành phố),
       ranh sáng tối theo hướng Mặt Trời, mặt biển phản chiếu, viền khí quyển xanh;
     - mây sinh bằng nhiễu (không tải ảnh mây), sao nền, Mặt Trăng (NASA LRO);
     - quỹ đạo có vệ tinh và nhãn HTML bám theo, cung bay từ Mekong Delta (Việt Nam).
   Ảnh: assets/img/vu-tru-that/ (NASA, phạm vi công cộng; lấy qua gói three-globe, MIT).
   Cần three r128 (assets/vendor/three-r128.min.js). Giảm chuyển động: vẽ một khung rồi dừng.
   ============================================================ */
(function (g) {
  'use strict';
  var GOC = (document.currentScript && document.currentScript.src || '').replace(/design-demos\/.*$/, '');
  var ANH = GOC + 'assets/img/vu-tru-that/';

  function viTri(lat, lon, r) {
    var phi = (90 - lat) * Math.PI / 180, th = (lon + 180) * Math.PI / 180;
    return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
  }

  var VS = [
    'varying vec2 vUv; varying vec3 vN; varying vec3 vW;',
    'void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz;',
    ' gl_Position=projectionMatrix*viewMatrix*w; }'
  ].join('\n');

  var FS_DAT = [
    'uniform sampler2D ngay, dem, nuoc, diaHinh; uniform vec3 matTroi; uniform float tg; uniform float coMay;',
    'varying vec2 vUv; varying vec3 vN; varying vec3 vW;',
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);',
    ' return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
    'float fbm(vec2 p){float v=0.0,a=0.5;for(int k=0;k<5;k++){v+=a*n(p);p*=2.03;a*=0.5;}return v;}',
    'void main(){',
    ' vec3 N=normalize(vN); vec3 L=normalize(matTroi); vec3 V=normalize(cameraPosition-vW);',
    ' float d=dot(N,L); float sang=smoothstep(-0.12,0.22,d);',
    ' vec3 cNgay=texture2D(ngay,vUv).rgb; vec3 cDem=texture2D(dem,vUv).rgb;',
    ' float bien=texture2D(nuoc,vUv).r; float cao=texture2D(diaHinh,vUv).r;',
    ' vec3 mau=cNgay*(0.06+1.05*max(d,0.0))*(0.92+0.16*cao);',
    ' vec3 H=normalize(L+V); float sp=pow(max(dot(N,H),0.0),48.0)*bien*0.55*sang;',
    ' mau+=vec3(1.0,0.93,0.8)*sp;',
    ' float may=0.0; if(coMay>0.5){ vec2 q=vec2(vUv.x*6.0+tg*0.004,vUv.y*3.0);',
    '  may=smoothstep(0.6,0.9,fbm(q*3.1+fbm(q*1.7)*1.4))*0.6; }',
    ' mau=mix(mau,vec3(0.97)*(0.08+1.0*max(d,0.0)),may);',
    ' vec3 den=cDem*vec3(1.0,0.78,0.45)*1.6*(1.0-sang)*(1.0-may*0.8);',
    ' float fr=pow(1.0-max(dot(N,V),0.0),3.0);',
    ' vec3 kq=mau*sang+den+vec3(0.32,0.6,1.0)*fr*0.55*smoothstep(-0.3,0.5,d);',
    ' gl_FragColor=vec4(kq,1.0); }'
  ].join('\n');

  var FS_KQ = [
    'uniform vec3 matTroi; varying vec3 vN; varying vec3 vW; varying vec2 vUv;',
    'void main(){ vec3 N=normalize(vN); vec3 V=normalize(cameraPosition-vW);',
    ' float fr=pow(1.0-abs(dot(N,V)),2.6); float d=dot(N,normalize(matTroi));',
    ' float a=fr*smoothstep(-0.45,0.35,d)*0.9;',
    ' gl_FragColor=vec4(vec3(0.35,0.62,1.0),a); }'
  ].join('\n');

  function sao(soLuong, banKinh) {
    var hh = new THREE.BufferGeometry(), p = new Float32Array(soLuong * 3), c = new Float32Array(soLuong * 3);
    for (var i = 0; i < soLuong; i++) {
      var u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      var r = banKinh * (0.8 + Math.random() * 0.2);
      p[i * 3] = r * s * Math.cos(t); p[i * 3 + 1] = r * u; p[i * 3 + 2] = r * s * Math.sin(t);
      var m = 0.55 + Math.random() * 0.45, am = Math.random();
      c[i * 3] = m * (am > 0.85 ? 1 : 0.85); c[i * 3 + 1] = m * 0.9; c[i * 3 + 2] = m * (am < 0.2 ? 1 : 0.92);
    }
    hh.setAttribute('position', new THREE.BufferAttribute(p, 3));
    hh.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return new THREE.Points(hh, new THREE.PointsMaterial({ size: 1.4, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.9 }));
  }

  function tao(o) {
    var khung = o.khung, giam = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (getComputedStyle(khung).position === 'static') khung.style.position = 'relative';
    var cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    Object.assign(cv.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block' });
    khung.appendChild(cv);
    var lopNhan = document.createElement('div');
    lopNhan.className = 'tdt-nhan-lop';
    Object.assign(lopNhan.style, { position: 'absolute', inset: '0', pointerEvents: 'none', overflow: 'hidden' });
    khung.appendChild(lopNhan);

    var may = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: !!o.trongSuot });
    may.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    var canh = new THREE.Scene();
    var cam = new THREE.PerspectiveCamera(o.goc || 32, 1, 0.1, 400);
    var vc = o.camera || [0, 0.6, 6.4];
    cam.position.set(vc[0], vc[1], vc[2]); cam.lookAt(o.nhin ? new THREE.Vector3().fromArray(o.nhin) : new THREE.Vector3());
    if (o.sao !== false) canh.add(sao(2600, 120));

    var matTroi = new THREE.Vector3().fromArray(o.matTroi || [-1, 0.25, 0.55]).normalize();
    var tai = new THREE.TextureLoader();
    function t(ten) { var x = tai.load(ANH + ten); x.anisotropy = 4; return x; }
    var UNI = { ngay: { value: t('trai-dat-ngay-2k.webp') }, dem: { value: t('trai-dat-dem-2k.webp') },
      nuoc: { value: t('trai-dat-nuoc-1k.webp') }, diaHinh: { value: t('trai-dat-dia-hinh-1k.webp') },
      matTroi: { value: matTroi }, tg: { value: 0 }, coMay: { value: o.may === false ? 0 : 1 } };
    var R = o.banKinh || 1;
    var nhom = new THREE.Group(); nhom.rotation.z = (o.nghieng == null ? 23.4 : o.nghieng) * Math.PI / 180;
    canh.add(nhom);
    var dat = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), new THREE.ShaderMaterial({ uniforms: UNI, vertexShader: VS, fragmentShader: FS_DAT }));
    dat.rotation.y = o.xoayDau == null ? -1.9 : o.xoayDau;
    nhom.add(dat);
    var kq = new THREE.Mesh(new THREE.SphereGeometry(R * 1.035, 64, 48), new THREE.ShaderMaterial({
      uniforms: { matTroi: UNI.matTroi }, vertexShader: VS, fragmentShader: FS_KQ,
      transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    canh.add(kq);

    var nhan = [], vatBay = [];
    function themNhan(vat, chu, lop) {
      var e = document.createElement('span'); e.className = 'tdt-nhan ' + (lop || ''); e.textContent = chu;
      lopNhan.appendChild(e); nhan.push({ vat: vat, e: e }); return e;
    }

    /* Mặt Trăng */
    var trang = null;
    if (o.matTrang) {
      var mt = o.matTrang;
      trang = new THREE.Mesh(new THREE.SphereGeometry(R * (mt.coDo || 0.27), 48, 32),
        new THREE.MeshStandardMaterial({ map: t('mat-trang-1k.webp'), roughness: 1, metalness: 0 }));
      canh.add(trang);
      var den = new THREE.DirectionalLight(0xffffff, 1.25); den.position.copy(matTroi).multiplyScalar(10); canh.add(den);
      canh.add(new THREE.AmbientLight(0x223344, 0.25));
      trang.userData = { r: mt.banKinh || 3.2, tocDo: mt.tocDo != null ? mt.tocDo : 0.05, goc: mt.goc != null ? mt.goc : 0.6, nghieng: mt.nghieng || 0.09 };
      if (mt.vienQuyDao !== false) canh.add(vongElip(trang.userData.r, trang.userData.r, trang.userData.nghieng, mt.mauVien || 0xffffff, 0.35));
      if (mt.nhan) themNhan(trang, mt.nhan, 'tdt-nhan-trang');
    }

    /* quỹ đạo vệ tinh: [{r, dep, nghieng, xoay, tocDo, mau, ve:[{ten, pha}]}] */
    (o.quyDao || []).forEach(function (q) {
      var dep = q.dep || 0.42, ng = q.nghieng || 0.32, xo = q.xoay || 0;
      var vong = vongElip(q.r, q.r * dep, 0, q.mau || 0xcfe3ff, q.doMo || 0.45);
      var g2 = new THREE.Group(); g2.rotation.set(ng, xo, 0); g2.add(vong); canh.add(g2);
      (q.ve || []).forEach(function (v) {
        var cham = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 8), new THREE.MeshBasicMaterial({ color: q.mauCham || 0xffffff }));
        g2.add(cham);
        vatBay.push({ vat: cham, r: q.r, dep: dep, pha: v.pha || 0, tocDo: q.tocDo || 0.08 });
        if (v.ten) themNhan(cham, v.ten, v.lop);
      });
    });

    /* cung bay từ một điểm gốc trên mặt đất */
    var cungDs = [];
    if (o.cung) {
      var goc = o.cung.goc;
      o.cung.den.forEach(function (d, i) {
        var a = viTri(goc[0], goc[1], R), b = viTri(d[0], d[1], R);
        var giua = a.clone().add(b).multiplyScalar(0.5); var dai = a.distanceTo(b);
        giua.setLength(R + 0.12 + dai * 0.28);
        var cv2 = new THREE.QuadraticBezierCurve3(a, giua, b);
        var dd = new THREE.Line(new THREE.BufferGeometry().setFromPoints(cv2.getPoints(48)),
          new THREE.LineBasicMaterial({ color: o.cung.mau || 0xffc36b, transparent: true, opacity: 0.42 }));
        dat.add(dd);
        var hat = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff1c9 }));
        dat.add(hat); cungDs.push({ cv: cv2, hat: hat, pha: i / o.cung.den.length });
      });
      var cham0 = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 10), new THREE.MeshBasicMaterial({ color: 0xffd27a }));
      cham0.position.copy(viTri(goc[0], goc[1], R * 1.004)); dat.add(cham0);
      if (o.cung.nhanGoc) themNhan(cham0, o.cung.nhanGoc, 'tdt-nhan-goc');
    }

    function vongElip(a, b, nghieng, mau, mo) {
      var pts = []; for (var i = 0; i <= 160; i++) { var k = i / 160 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(k) * a, 0, Math.sin(k) * b)); }
      var l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: mau, transparent: true, opacity: mo }));
      l.rotation.x = nghieng; return l;
    }

    function coLai() {
      var w = khung.clientWidth, h = khung.clientHeight; if (!w || !h) return;
      may.setSize(w, h, false); cam.aspect = w / h;
      if (o.camTheoKhung) o.camTheoKhung(cam, w, h);
      cam.updateProjectionMatrix();
    }
    var ro = new ResizeObserver(coLai); ro.observe(khung); coLai();

    var v3 = new THREE.Vector3(), t0 = performance.now(), dangChay = true, thay = true;
    new IntersectionObserver(function (es) { thay = es[0].isIntersecting; }).observe(khung);
    function capNhat(t) {
      UNI.tg.value = t;
      dat.rotation.y = (o.xoayDau == null ? -1.9 : o.xoayDau) + t * (o.tocXoay == null ? 0.035 : o.tocXoay);
      if (trang) { var u = trang.userData, k = u.goc + t * u.tocDo; trang.position.set(Math.cos(k) * u.r, Math.sin(k) * u.r * u.nghieng, Math.sin(k) * u.r); trang.rotation.y = -k; }
      vatBay.forEach(function (b) { var k = b.pha + t * b.tocDo; b.vat.position.set(Math.cos(k) * b.r, 0, Math.sin(k) * b.r * b.dep); });
      cungDs.forEach(function (c) { c.hat.position.copy(c.cv.getPoint((c.pha + t * 0.12) % 1)); });
      var w = khung.clientWidth, h = khung.clientHeight;
      nhan.forEach(function (n) {
        n.vat.getWorldPosition(v3);
        var sau = v3.clone().sub(cam.position).length() > cam.position.length() + 0.05 && v3.clone().setY(0).length() < R * 1.1;
        v3.project(cam);
        n.e.style.transform = 'translate(' + ((v3.x * 0.5 + 0.5) * w).toFixed(1) + 'px,' + ((-v3.y * 0.5 + 0.5) * h).toFixed(1) + 'px)';
        n.e.style.opacity = sau ? 0.25 : 1;
      });
      if (o.moiKhung) o.moiKhung(t, { cam: cam, dat: dat, canh: canh });
    }
    function ve(now) {
      if (!dangChay) return; requestAnimationFrame(ve);
      if (!thay || document.hidden) return;
      capNhat((now - t0) / 1000); may.render(canh, cam);
    }
    if (giam) { setTimeout(function () { capNhat(8); may.render(canh, cam); }, 400); }
    else requestAnimationFrame(ve);
    /* veLai: vẽ lại một khung ngay (dùng khi giảm chuyển động mà máy quay đổi chỗ theo cuộn) */
    function veLai() { capNhat(giam ? 8 : (performance.now() - t0) / 1000); may.render(canh, cam); }
    return { canh: canh, cam: cam, dat: dat, viTri: viTri, veLai: veLai, dung: function () { dangChay = false; ro.disconnect(); } };
  }
  g.TraiDatThat = { tao: tao, viTri: viTri };
})(window);
