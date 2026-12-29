/* =============================================================================
   Màn mở đầu của văn phòng: bản vẽ mặt bằng → tường mọc → đồ đạc → lên màu →
   tối, lên đèn → cửa mở, máy quay bay vào đúng chỗ người xem bắt đầu đi.
   moDauVanPhong(THREE, o) tự dựng cảnh riêng bằng xayVanPhong() và tự dọn khi
   xong, nên không chạm vào cảnh của trang. Bản vẽ được vẽ từ chính kích thước
   của mô hình: sửa phòng trong office-builder.js thì bản vẽ đổi theo.
     o.ng   'vi' | 'en'          o.toi  trang đang ở nền tối
     o.tay  máy cảm ứng          o.fov  góc nhìn của trang (để khớp khung cuối)
     o.ep   người xem tự bấm mở: không tự bỏ qua khi máy chậm
     o.lam  gọi trang vẽ nháp một khung trong lúc bản vẽ đứng yên
     o.xong(nhanh, banPhim) gọi khi bắt đầu mờ dần sang cảnh của trang
   Trả về { bo } – bo() là bỏ qua.
   ========================================================================== */
(function () {
  'use strict';
  var DAI = 13.6, MAT_CUOI = 0.8;
  var CHU = {
    vi: { ban: 'BÀN LÀM VIỆC', loi: 'LỐI ĐI', doc: 'PHÒNG ĐỌC', cua: 'CỬA VÀO', cau: 'QUẢ ĐỊA CẦU', bang: 'BẢNG TRẮNG', thang: 'THANG TRƯỢT',
      mb: 'Mặt bằng văn phòng', moi: 'mời bạn vào!', bo: 'Bỏ qua', mo: 'Màn mở đầu: bản vẽ mặt bằng mọc thành văn phòng', phay: ',' },
    en: { ban: 'DESKS', loi: 'AISLE', doc: 'READING NOOK', cua: 'ENTRANCE', cau: 'GLOBE', bang: 'WHITEBOARD', thang: 'LIBRARY LADDER',
      mb: 'Office floor plan', moi: 'come on in!', bo: 'Skip', mo: 'Opening scene: the floor plan grows into the office', phay: '.' }
  };
  function kep(a) { return a < 0 ? 0 : a > 1 ? 1 : a; }
  function em(a) { a = kep(a); return a * a * a * (a * (a * 6 - 15) + 10); }
  function nay(a) { a = kep(a); var c = 1.2, b = a - 1; return a <= 0 ? 0 : 1 + (c + 1) * b * b * b + c * b * b; }
  function pha(a, b, t) { return a + (b - a) * t; }

  /* ---- tờ bản vẽ ---- */
  function veBanVe(T, VP, C, tay) {
    var R = VP.kich.R, S = VP.kich.S, W = 46, H = 28, P = tay ? 44 : 80;
    var cv = document.createElement('canvas'); cv.width = W * P; cv.height = H * P;
    var g = cv.getContext('2d'), hop = new T.Box3();
    g.fillStyle = '#ece6dc'; g.fillRect(0, 0, cv.width, cv.height);
    var X = function (x) { return (x + W / 2) * P; }, Z = function (z) { return (z + H / 2) * P; };
    var DAM = '#26221f', NHAT = 'rgba(60,54,48,.62)', net = P / 34;
    function vat(m, dac) {
      hop.setFromObject(m);
      var x = X(hop.min.x), z = Z(hop.min.z), w = (hop.max.x - hop.min.x) * P, h = (hop.max.z - hop.min.z) * P;
      if (dac) { g.fillStyle = DAM; g.fillRect(x - 2, z - 2, w + 4, h + 4); return; }
      g.lineWidth = net; g.strokeStyle = NHAT;
      if (/Cylinder|Lathe|Icosa|Sphere/.test(m.geometry.type) && Math.abs(w - h) < Math.max(w, h) * 0.15) {
        g.beginPath(); g.arc(x + w / 2, z + h / 2, w / 2, 0, 7); g.stroke();
      } else g.strokeRect(x, z, w, h);
    }
    VP.root.children.forEach(function (gr) {
      if (/^(san|tran)$/.test(gr.name)) return;
      gr.traverse(function (m) {
        if (!m.isMesh) return;
        if (gr.name === 'tuong') { if (/^tuong_(sau|trai|phai|truoc)/.test(m.name)) vat(m, true); else if (m.name === 'bau_cua') vat(m); return; }
        hop.setFromObject(m);
        if (Math.max(hop.max.x - hop.min.x, hop.max.z - hop.min.z) < 0.3) return;
        if (/^(sach|ray_thang|ong_den|can_den|kinh_tuyen)$|dot_|tham_|bac_|dong_|keo|nam|sao|xe_/.test(m.name)) return;
        vat(m);
      });
    });
    g.strokeStyle = DAM; g.lineWidth = net * 1.3;
    [-8, 0, 8].forEach(function (x) {
      g.strokeRect(X(x - 1.7), Z(-S - 0.2), 3.4 * P, 0.2 * P);
      g.beginPath(); g.moveTo(X(x - 1.7), Z(-S - 0.1)); g.lineTo(X(x + 1.7), Z(-S - 0.1)); g.stroke();
    });
    g.strokeStyle = NHAT; g.lineWidth = net;
    g.beginPath(); g.arc(X(-1.3), Z(S + 0.1), 1.3 * P, -Math.PI / 2, 0); g.stroke();
    g.beginPath(); g.arc(X(1.3), Z(S + 0.1), 1.3 * P, -Math.PI / 2, Math.PI, true); g.stroke();
    function chu(t, x, z, co, mau, kieu, xoay) {
      g.save(); g.translate(X(x), Z(z)); if (xoay) g.rotate(xoay);
      g.font = (kieu || '600 ') + co * P + 'px "Be Vietnam Pro",sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = mau || DAM; g.fillText(t, 0, 0); g.restore();
    }
    [[C.ban, -5, -0.45], [C.ban, 5, -0.45], [C.loi, 0, 0.4], [C.doc, 10.2, 5.05], [C.cua, 0, 9.3], [C.cau, 12.2, -6.5], [C.bang, -12.6, -3.5], [C.thang, -11.2, 3.8]]
      .forEach(function (a) { chu(a[0], a[1], a[2], 0.46); });
    function kichThuoc(x1, z1, x2, z2, t, doc) {
      g.strokeStyle = NHAT; g.lineWidth = net; g.beginPath(); g.moveTo(X(x1), Z(z1)); g.lineTo(X(x2), Z(z2));
      [[x1, z1], [x2, z2]].forEach(function (p) { g.moveTo(X(p[0] - 0.18), Z(p[1] + 0.18)); g.lineTo(X(p[0] + 0.18), Z(p[1] - 0.18)); });
      g.stroke(); chu(t, (x1 + x2) / 2 - (doc ? 0.5 : 0), (z1 + z2) / 2 + (doc ? 0 : 0.5), 0.46, null, '500 ', doc ? -Math.PI / 2 : 0);
    }
    kichThuoc(-R, S + 1, R, S + 1, (R * 2) + C.phay + '0 m'); kichThuoc(-R - 1.4, -S, -R - 1.4, S, (S * 2) + C.phay + '0 m', true);
    g.strokeStyle = DAM; g.lineWidth = net * 1.3; g.strokeRect(X(16.4), Z(7.7), 5.8 * P, 4 * P);
    chu('LE BUREAU', 19.3, 8.75, 0.74, null, '800 '); chu('DE HƯƠNG', 19.3, 9.7, 0.74, null, '800 '); chu(C.mb, 19.3, 10.85, 0.42, null, '500 ');
    g.strokeStyle = '#b23a22'; g.lineWidth = P / 12; g.lineCap = 'round';
    g.beginPath(); g.moveTo(X(19.6), Z(-7.2)); g.quadraticCurveTo(X(18.4), Z(-5), X(16), Z(-5.4));
    g.moveTo(X(16.7), Z(-6)); g.lineTo(X(15.9), Z(-5.4)); g.lineTo(X(16.8), Z(-4.8)); g.stroke();
    chu(C.moi, 18.9, -8, 0.78, '#b23a22', 'italic 700 ', -0.06);
    var tx = new T.CanvasTexture(cv); tx.encoding = T.sRGBEncoding;
    return { tx: tx, W: W, H: H };
  }
  function vanGo(T) {
    var cv = document.createElement('canvas'); cv.width = cv.height = 512; var g = cv.getContext('2d'), h = 11;
    function rn() { h = (h * 16807) % 2147483647; return h / 2147483647; }
    g.fillStyle = '#7d5434'; g.fillRect(0, 0, 512, 512);
    for (var i = 0; i < 480; i++) { g.fillStyle = 'rgba(' + (rn() < 0.5 ? '50,28,14' : '190,140,95') + ',' + rn() * 0.09 + ')'; g.fillRect(0, rn() * 512, 512, 1 + rn() * 3); }
    var t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(5, 5); return t;
  }

  window.moDauVanPhong = function (T, o) {
    var C = CHU[o.ng] || CHU.en, khung = document.createElement('div'), cv = document.createElement('canvas'), nut = document.createElement('button');
    khung.id = 'modau'; khung.setAttribute('role', 'region'); khung.setAttribute('aria-label', C.mo);
    nut.type = 'button'; nut.id = 'bomodau'; nut.textContent = C.bo + ' ›'; cv.setAttribute('aria-hidden', 'true');
    khung.appendChild(cv); khung.appendChild(nut); document.body.appendChild(khung);
    document.body.classList.add('dang-mo-dau');
    var het = false, r = null, ve = null, ma = 0, choDen = [];

    function don() {
      cancelAnimationFrame(ma); removeEventListener('keydown', phimBam, true); removeEventListener('resize', co); document.removeEventListener('visibilitychange', anTab);
      choDen.forEach(function (d) { d.dispose(); }); choDen = [];
      if (window.__md && window.__md.ve === ve) window.__md = null;
      ve = null;
      if (r) { r.dispose(); if (r.forceContextLoss) r.forceContextLoss(); r = null; }
      khung.remove();
    }
    function xong(nhanh, banPhim) {
      if (het) return; het = true;
      if (document.activeElement === nut) banPhim = true;
      document.body.classList.remove('dang-mo-dau');
      khung.style.transition = 'opacity ' + (nhanh ? 0.3 : MAT_CUOI) + 's';
      /* hết phim thì bảng mở đầu hiện sau 0,75 giây: lớp này vẫn đỡ cú chạm cho tới lúc đó */
      if (nhanh) khung.style.pointerEvents = 'none';
      nut.remove(); if (o.xong) o.xong(!!nhanh, !!banPhim);
      requestAnimationFrame(function () { khung.style.opacity = 0; });
      setTimeout(don, (nhanh ? 0.35 : MAT_CUOI + 0.05) * 1000);
    }
    function phimBam(e) {
      if (het) return;
      if (e.key === 'Tab') { e.preventDefault(); nut.focus(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey || /^F\d+$/.test(e.key)) return;
      e.stopPropagation(); e.stopImmediatePropagation();
      if (e.repeat) { e.preventDefault(); return; } /* phím đang giữ từ trước, không phải ý muốn bỏ qua */
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); xong(true, true); }
    }
    addEventListener('keydown', phimBam, true);
    nut.onclick = function (e) { xong(true, e.detail === 0); };

    var truoc = 0;
    function anTab() { truoc = 0; }
    document.addEventListener('visibilitychange', anTab);
    var cam, H0, xa, duong;
    function co() {
      if (!r) return;
      r.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
      var td = Math.tan(cam.fov * Math.PI / 360), tn = td * cam.aspect;
      /* máy ngang thấy cả khung tên bên phải; máy dọc thì chỉ lo vừa căn phòng */
      H0 = Math.max(13 / td, (cam.aspect > 1.2 ? 22.6 : 17.6) / tn);
      xa = Math.min(2.7, Math.max(1, 0.74 / tn));
      duong = [ /* giây · vị trí máy · điểm nhìn */
        [0, 0, H0, 0.02, 0, 0, 0], [1.1, 0, H0, 0.02, 0, 0, 0],
        [3.4, -8, 21.5, 20.5, 0, 0, 0.5, 1], [5.6, -12.5, 14.5, 23, 0, 0.8, 0.5, 1], [7.9, 7.5, 13, 24.5, 0, 1, 0.5, 1],
        [9.6, 4, 6.4, 25.5, 0, 1.6, 2, xa > 1 ? 0.6 : 1], [11.3, 0, 1.9, 17, 0, 1.55, 0], [DAI, 0, 1.62, 9.3, 0, 1.62 - 0.4, -0.7]
      ].map(function (d) {
        if (!d[7]) return d;
        var k = 1 + (xa - 1) * d[7];
        return [d[0], d[4] + (d[1] - d[4]) * k, d[5] + (d[2] - d[5]) * k, d[6] + (d[3] - d[6]) * k, d[4], d[5], d[6]];
      });
    }
    /* đường cong bậc ba qua các mốc, không vọt quá mốc */
    function noi(t) {
      var i = 0; while (i < duong.length - 2 && t > duong[i + 1][0]) i++;
      var a = duong[Math.max(0, i - 1)], b = duong[i], c = duong[i + 1], d = duong[Math.min(duong.length - 1, i + 2)];
      var dt = c[0] - b[0], u = kep((t - b[0]) / dt), u2 = u * u, u3 = u2 * u, ra = [];
      for (var j = 1; j < 7; j++) {
        var m0 = i ? (c[j] - a[j]) / (c[0] - a[0]) * dt : 0, m1 = i < duong.length - 2 ? (d[j] - b[j]) / (d[0] - b[0]) * dt : 0;
        if ((b[j] - a[j]) * (c[j] - b[j]) <= 0) m0 = 0; if ((d[j] - c[j]) * (c[j] - b[j]) <= 0) m1 = 0;
        ra.push((2 * u3 - 3 * u2 + 1) * b[j] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * c[j] + (u3 - u2) * m1);
      }
      return ra;
    }

    function dung() {
      r = new T.WebGLRenderer({ canvas: cv, antialias: !o.tay });
      r.setPixelRatio(Math.min(devicePixelRatio, o.tay ? 1.5 : 2));
      r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.outputEncoding = T.sRGBEncoding;
      var sc = new T.Scene(), VP = window.xayVanPhong(T, { tran: true, phangBang: true }), root = VP.root, S = VP.kich.S, nhom = {};
      cam = new T.PerspectiveCamera(o.fov, 1, 0.1, 400); sc.background = new T.Color(); sc.fog = new T.Fog(0, 60, 190);
      sc.add(root); root.updateMatrixWorld(true); root.children.forEach(function (g) { nhom[g.name] = g; });

      var bv = veBanVe(T, VP, C, o.tay), go = vanGo(T); choDen.push(bv.tx, go);
      bv.tx.anisotropy = go.anisotropy = r.capabilities.getMaxAnisotropy();
      var giay = new T.Mesh(new T.PlaneGeometry(bv.W, bv.H), new T.MeshStandardMaterial({ map: bv.tx, roughness: 1 }));
      giay.rotation.x = -Math.PI / 2; giay.position.y = 0.003; giay.receiveShadow = true; sc.add(giay);
      var ban = new T.Mesh(new T.PlaneGeometry(600, 600), new T.MeshStandardMaterial({ map: go, roughness: 0.6 }));
      ban.rotation.x = -Math.PI / 2; ban.position.y = -0.12; ban.receiveShadow = true; sc.add(ban);

      /* đất sét xám → màu thật, quét chéo qua phòng; sàn chưa tới lượt thì để lộ bản vẽ */
      var quet = { value: -40 };
      function vaMau(m, san) {
        if (m.userData.vaMau) return; m.userData.vaMau = true;
        m.onBeforeCompile = function (s) {
          s.uniforms.uQuet = quet;
          s.vertexShader = 'varying vec3 vTG;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvTG = (modelMatrix * vec4(transformed, 1.0)).xyz;');
          s.fragmentShader = 'varying vec3 vTG;\nuniform float uQuet;\n' + s.fragmentShader
            .replace('#include <color_fragment>', '#include <color_fragment>\nfloat chua = smoothstep(uQuet - 1.6, uQuet + 1.6, vTG.x + vTG.z * 0.35 + vTG.y * 0.6);\n'
              + (san ? 'if (chua > 0.5) discard;\n' : '') + 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.72, 0.69), chua);')
            .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= 1.0 - chua;');
        };
        m.customProgramCacheKey = function () { return san ? 'modau-san' : 'modau'; };
      }
      nhom.san.traverse(function (m) { if (m.isMesh) { m.material = m.material.clone(); vaMau(m.material, true); } });
      nhom.san.getObjectByName('san_nen').visible = false;
      root.traverse(function (m) { if (m.isMesh) vaMau(m.material, false); });
      nhom.tuong.traverse(function (m) { if (m.isMesh) m.castShadow = true; });

      var troi = new T.HemisphereLight(0xfff1dc, 0x8a7258, 0.5), nang = new T.DirectionalLight(0xffe9cc, 0.9), phu = new T.DirectionalLight(0xfff4e6, 0.28);
      nang.castShadow = true; nang.shadow.mapSize.set(o.tay ? 1024 : 2048, o.tay ? 1024 : 2048);
      var kb = nang.shadow.camera; kb.left = -26; kb.right = 26; kb.top = 22; kb.bottom = -22; kb.far = 80; nang.shadow.bias = -0.0006; nang.shadow.normalBias = 0.03;
      phu.position.set(6, 8, 14); sc.add(troi, nang, nang.target, phu);
      var den = [];
      VP.den.forEach(function (d, i) {
        if (o.tay && i % 2) return;
        var p = new T.PointLight(0xffc988, 0, d.nho ? 4.5 : 6.5, 1.6); p.position.set(d.x, d.y, d.z); p.userData.cuoi = o.toi ? (d.nho ? 1.1 : 0.95) : 0.45; sc.add(p); den.push(p);
      });
      var denCua = [];
      [-2.1, 2.1].forEach(function (x) {
        var p = new T.PointLight(0xffb870, 0, 9, 1.6); p.position.set(x, 3, S + 1.1); sc.add(p); denCua.push(p);
        var c = new T.Mesh(new T.CylinderGeometry(0.13, 0.2, 0.42, 20), VP.vat.den); c.position.set(x, 2.5, S + 0.42); c.name = 'den_cua'; root.add(c);
      });

      function nho(v) { v.userData.y0 = v.position.y; v.userData.s0 = v.scale.y; return v; }
      function moc(v, s) { v.visible = s > 0.001; s = Math.max(s, 0.0001); v.scale.y = v.userData.s0 * s; v.position.y = v.userData.y0 * s; }
      var tuong = nhom.tuong.children.map(nho), do_ = [], tran = nho(nhom.tran);
      root.children.forEach(function (v) { if (!/^(san|tuong|tran)$/.test(v.name)) do_.push(nho(v)); });
      tuong.forEach(function (v) { v.userData.t = (v.position.x + 16) / 32 * 0.7 + (v.position.z < 0 ? 0 : 0.5) + (/^tuong_/.test(v.name) ? 0 : 0.45); });
      do_.forEach(function (v) { v.userData.t = (v.position.x + 16) / 32 * 1.4 + Math.abs(Math.sin(v.position.z * 9)) * 0.25; });
      var canh = nhom.tuong.getObjectByName('cua_vao').children.filter(function (m) { return /^(canh|kinh|tay)/.test(m.name); });
      canh.forEach(function (m) { m.userData.x0 = m.position.x; });
      /* tờ giấy không được cháy sáng khi còn đứng yên: trừ sẵn phần sáng của đèn */
      giay.material.color.setRGB(0.74, 0.75, 0.78);
      co(); addEventListener('resize', co);

      ve = function (t) {
        t = kep(t / DAI) * DAI;
        tuong.forEach(function (v) { moc(v, em((t - 1.2 - v.userData.t) / 1.1)); });
        do_.forEach(function (v) { moc(v, v.name === 'den_cua' ? em((t - 3.4) / 0.6) : nay((t - 3.2 - v.userData.t) / 0.8)); });
        moc(tran, em((t - 8.5) / 1.1));
        quet.value = -26 + em((t - 5.5) / 2.3) * 54;
        /* tối dần, lên đèn; vào tới cửa thì sáng tối về đúng như cảnh của trang */
        var toi = em((t - 7.9) / 1.5) * (o.toi ? 1 : 1 - em((t - 11) / 2.1)), d2 = em((t - 8.3) / 1.2), ra = em((t - 9.4) / 1.6);
        troi.intensity = pha(0.62, 0.26, toi); nang.intensity = pha(0.82, o.toi ? 0.18 : 0.1, toi);
        if (!o.toi) { troi.intensity = pha(troi.intensity, 0.5, ra * (1 - toi)); nang.intensity = pha(nang.intensity, 0.9, ra * (1 - toi)); }
        nang.color.setRGB(pha(1, 0.62, toi), pha(0.91, 0.71, toi), pha(0.8, 0.84, toi)); phu.intensity = pha(0.28, 0.1, toi);
        nang.position.set(pha(-14, -6, ra), pha(28, 12, ra), pha(13, -16, ra)); nang.target.position.set(2 * ra, 0, 2 * ra);
        den.forEach(function (p) { p.intensity = d2 * pha(p.userData.cuoi, 1, toi * 0.6); });
        denCua.forEach(function (p) { p.intensity = 0.7 * d2 * Math.max(toi, 0.25); });
        var V = VP.vat;
        V.den.emissiveIntensity = pha(0.2, o.toi ? 2 : 1.3, d2); V.kinh.emissive.setRGB(pha(0.4, 0.014, toi), pha(0.69, 0.026, toi), pha(0.82, 0.058, toi)); V.kinh.emissiveIntensity = pha(0.5, 0.9, toi);
        if (V.tran) V.tran.emissiveIntensity = pha(0.45, 0.08, toi); V.man.emissiveIntensity = pha(0.4, 0.7, toi);
        sc.background.setRGB(pha(0.27, 0.03, toi), pha(0.19, 0.04, toi), pha(0.13, 0.1, toi));
        sc.fog.color.copy(sc.background).convertSRGBToLinear(); /* r128: màu nền ghi thẳng, màu sương thì còn qua bước mã hoá sRGB */
        sc.fog.near = 60 * xa; sc.fog.far = 190 * xa;
        var mo = em((t - 9.7) / 1.2); canh.forEach(function (m) { m.position.x = m.userData.x0 + (m.userData.x0 < 0 ? -1.28 : 1.28) * mo; });
        var p = noi(t); cam.position.set(p[0], p[1], p[2]); cam.lookAt(p[3], p[4], p[5]); r.render(sc, cam);
      };
      ve(0);
    }

    function chay() {
      if (het) return;
      try { dung(); } catch (loi) { xong(true); return; }
      if (o.lam) o.lam();
      var t = 0, dem = 0, cham = 0, nhap = !!o.lam;
      window.__md = { ve: ve, DAI: DAI, dung: function () { cancelAnimationFrame(ma); } };
      (function vong(n) {
        if (het && !r) return;
        ma = requestAnimationFrame(vong);
        if (!n) return;
        var buoc = truoc ? (n - truoc) / 1000 : 0; truoc = n;
        t += Math.min(buoc, 0.1);
        /* máy quá yếu (dưới 9 khung mỗi giây) thì thôi, cho vào thẳng */
        if (!o.ep && !het && buoc && ++dem > 4 && dem < 30) { if (buoc > 0.11) cham += Math.min(4, Math.max(1, buoc * 4)); if (cham > 14) { xong(true); return; } }
        if (nhap && t > 0.7) { nhap = false; o.lam(); }
        if (r) ve(t);
        if (t >= DAI) xong(false);
      })();
    }
    /* chờ phông để chữ trên bản vẽ có dấu đúng, nhưng không chờ quá 0,8 giây */
    var phong = document.fonts && document.fonts.load ? Promise.all(['500', '600', '700', '800'].map(function (c) { return document.fonts.load(c + ' 30px "Be Vietnam Pro"', 'Hương mời'); })) : Promise.resolve();
    Promise.race([phong, new Promise(function (k) { setTimeout(k, 800); })]).then(chay, chay);
    return { bo: function () { xong(true); } };
  };
})();
