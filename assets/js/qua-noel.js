/* ============================================================
   QUÀ NOEL (24/12/2026, chị: «xem hiệu ứng mới của Google cho Noel, triển khai lại sáng tạo hơn và có đặc trưng trên
   jemappellehuong.com và bizonland.com», «chọn icone trang trí từ các tạo hình của trang»).
   Phỏng theo hiệu ứng Holiday của Gemini (đồ trang trí 3D bay vào, xoay lộn rồi rơi), nhưng mỗi trang có một nhân vật
   bay ngang trời rắc quà, và quà là chính các tạo hình đất sét của trang:
   - jemappellehuong.com: Hương phi hành gia rắc sáu biểu tượng đất sét của sáu tầng Hương Station;
   - bizonland.com: hai bé rồng đội mũ Noel rắc sầu riêng, cúp, hoa hồng vàng, huy hiệu.
   Dùng chung cho hai kho (assets/js/ bên jemappellehuong.com, js/ bên bizonland.com): sửa một bên thì chép sang bên kia.
   tuyet-roi.js nạp tệp này với data-bo="jmh" hoặc data-bo="bizon", nên chỉ chạy trong mùa tuyết (1/12 – 25/12).

   - 24/12 (chị gửi bản quay thứ hai, «xem lại»): bên Gemini quà BUNG THEO THAO TÁC — vuốt sang thẻ mới thì một chùm đồ
     trang trí bắn từ đáy màn hình lên rồi bay vụt ra mép trên. Nay cũng vậy: cuộn được khoảng một màn hình thì bung một
     chùm 5–7 món (cách nhau ≥ 2,5 giây, tối đa 8 chùm mỗi lần xem trang). Quà xen kẽ tạo hình riêng của trang với sáu món
     Noel nhỏ đất sét (nl-*.webp: quả châu, sao, gậy kẹo, hộp quà, chuông, cành thông).
   - Màn bay mở đầu tự chạy MỘT lần mỗi phiên, sau khi trang tải xong; không chạy khi khách đã ẩn tuyết (còn nút ❄) hay bật «giảm chuyển
     động». Bấm nút ❄ «Bật tuyết rơi» thì quà bay lại. Thử: ?qua=1 (chạy kể cả đã xem trong phiên); tắt hẳn: ?qua=0.
   - Một canvas phủ màn hình, không nhận chuột, gỡ khỏi trang khi xong (khoảng 6 giây). Ảnh nạp xong mới chạy.
   ============================================================ */
(function () {
  'use strict';
  if (window.__quaNoel) return;
  var sc = document.currentScript;
  var BO = (sc && sc.getAttribute('data-bo')) === 'bizon' ? 'bizon' : 'jmh';
  var SRC = (sc && sc.src) || '';
  var q = location.search;
  if (/[?&]qua=0\b/.test(q)) return;
  var ep = /[?&]qua=1\b/.test(q);
  var giam = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Gốc thư mục ảnh tính từ chỗ đặt tệp này: <gốc>/assets/js/qua-noel.js (jmh) hoặc <gốc>/js/qua-noel.js (bizon).
  var GOC = SRC.replace(/(assets\/)?js\/qua-noel\.js(\?.*)?$/, '');
  // Sáu món Noel nhỏ đất sét (quả châu, sao, gậy kẹo, hộp quà, chuông, cành thông): chung cho hai trang, rơi ở cỡ nhỏ hơn
  // và xen kẽ với tạo hình riêng của trang (tệp tên «nl-…»).
  var NHO = ['nl-chau', 'nl-sao', 'nl-gay-keo', 'nl-hop-qua', 'nl-chuong', 'nl-canh-thong'];
  var CAU_HINH = {
    jmh: {
      bay: 'assets/img/huong-phi-hanh-gia-bay-v2.webp', bayCao: 0.2,   // chiều cao người bay so với chiều cao màn hình
      qua: ['dt-0', 'dt-1', 'dt-2', 'dt-3', 'dt-4', 'dt-5'].concat(NHO).map(function (t) { return 'assets/img/noel/' + t + '.webp'; }),
      sang: 'rgba(255,196,140,', kim: ['#ffd98a', '#fff3d6', '#f2a9bd']
    },
    bizon: {
      // 24/12/2026: hai bé rồng đội mũ Noel bay ngang (tranh chị Hương tạo), thay bé rồng ôm sầu riêng
      bay: 'assets/noel/rong-noel-bay.webp', bayCao: 0.24,
      qua: ['sau-rieng', 'cup', 'hoa-hong', 'huy-hieu-84', 'huy-hieu-sao', 'huy-hieu-vn'].concat(NHO).map(function (t) { return 'assets/noel/' + t + '.webp'; }),
      sang: 'rgba(150,230,200,', kim: ['#ffd36b', '#fff4c9', '#9fe3c8']
    }
  }[BO];

  function doc(k, kho) { try { return (kho || sessionStorage).getItem(k); } catch (e) { return null; } }
  function ghi(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } }

  var anh = null;   // ảnh đã nạp: { bay: Image, qua: [Image] }
  function nap(xong) {
    if (anh) { xong(); return; }
    var ds = [CAU_HINH.bay].concat(CAU_HINH.qua), con = ds.length, kq = [];
    ds.forEach(function (u, i) {
      var im = new Image(); im.decoding = 'async';
      im.onload = im.onerror = function () { kq[i] = im.naturalWidth ? im : null; if (--con === 0) { anh = { bay: kq[0], qua: kq.slice(1).filter(Boolean) }; xong(); } };
      im.src = GOC + u;
    });
  }

  // ---- Một canvas, một vòng vẽ dùng chung cho cả màn bay mở đầu lẫn các chùm quà bung khi cuộn. Canvas chỉ có mặt khi
  // còn thứ gì đang bay; hết thì gỡ khỏi trang. ----
  var D = null;   // trạng thái đang vẽ: { cv, x, W, H, dpr, vat, kim, bay, raf, truoc }
  function may() {
    if (D) return D;
    var cv = document.createElement('canvas');
    cv.className = 'qua-noel'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:66';
    document.body.appendChild(cv);
    D = { cv: cv, x: cv.getContext('2d'), vat: [], kim: [], bay: null, raf: 0, truoc: 0, thaDa: 0 };
    co(); addEventListener('resize', co); document.addEventListener('visibilitychange', an);
    D.raf = requestAnimationFrame(ve);
    return D;
  }
  function co() {
    if (!D) return;
    D.dpr = Math.min(window.devicePixelRatio || 1, 2); D.W = innerWidth; D.H = innerHeight;
    D.cv.width = Math.round(D.W * D.dpr); D.cv.height = Math.round(D.H * D.dpr);
  }
  function an() { if (document.hidden) xong(); }   // khách chuyển thẻ: dừng hẳn, khỏi chạy ngầm
  function xong() {
    if (!D) return;
    cancelAnimationFrame(D.raf); removeEventListener('resize', co); document.removeEventListener('visibilitychange', an);
    D.cv.remove(); D = null;
  }
  function laNho(im) { return /\/nl-[^\/]*$/.test(im.src); }
  function chon() {   // xen kẽ: một tạo hình riêng của trang, một món Noel nhỏ
    var le = D.thaDa % 2 === 1, nhom = anh.qua.filter(function (q) { return le === laNho(q); });
    if (!nhom.length) nhom = anh.qua;
    var im = nhom[Math.floor(D.thaDa / 2) % nhom.length]; D.thaDa++;
    return im;
  }
  function them(im, px, py, vx, vy, phao) {
    var nho = D.W < 600, s = ((nho ? 46 : 60) + Math.random() * (nho ? 18 : 26)) * (laNho(im) ? 0.6 : 1);
    var M = Math.max(im.naturalWidth, im.naturalHeight);
    D.vat.push({ im: im, x: px, y: py, vx: vx, vy: vy, g: 0, vg: (Math.random() - 0.5) * 7, w: s * im.naturalWidth / M,
      h: s * im.naturalHeight / M, nay: 0, mo: 1, tuoi: 0, phao: !!phao });
  }
  function bung(px, py, n) {   // kim tuyến nhỏ
    for (var i = 0; i < n; i++) D.kim.push({ x: px, y: py, vx: (Math.random() - 0.5) * 160, vy: -Math.random() * 160 - 20,
      r: 1.2 + Math.random() * 2.2, mau: CAU_HINH.kim[i % CAU_HINH.kim.length], song: 0.5 + Math.random() * 0.6, tuoi: 0 });
  }

  // Màn mở đầu: nhân vật bay ngang trời rắc quà; quà rơi, nảy một nhịp ở đáy rồi mờ.
  function moDau() {
    may();
    var im = anh.bay, nho = D.W < 600, bh = Math.max(110, Math.min(230, D.H * CAU_HINH.bayCao));
    D.bay = { im: im, h: bh, w: bh * im.naturalWidth / im.naturalHeight, T: nho ? 3.4 : 4.2, t: 0, so: nho ? 16 : 28, da: 0 };
  }
  // Chùm quà bung (theo hiệu ứng của Gemini: vuốt hay cuộn sang chỗ mới thì một chùm đồ trang trí bắn từ đáy màn hình
  // lên, bay vụt qua rồi ra khỏi mép trên). Mỗi chùm 5–7 món, toả hình quạt quanh một điểm ở đáy.
  function phao() {
    may();
    var n = D.W < 600 ? 5 : 7, cx = D.W * (0.25 + Math.random() * 0.5), v0 = Math.sqrt(2 * 900 * D.H * 1.25);
    for (var i = 0; i < n; i++) {
      var lech = (i - (n - 1) / 2) / n;
      them(chon(), cx + lech * D.W * 0.18, D.H + 50 + Math.random() * 40, lech * 520 + (Math.random() - 0.5) * 90,
        -v0 * (0.92 + Math.random() * 0.16), true);
    }
  }

  function ve(now) {
    if (!D) return;
    if (!D.truoc) D.truoc = now;
    var dt = Math.min(0.05, (now - D.truoc) / 1000), x = D.x, W = D.W, H = D.H; D.truoc = now;
    x.setTransform(D.dpr, 0, 0, D.dpr, 0, 0); x.clearRect(0, 0, W, H);
    var b = D.bay;
    if (b) {
      b.t += dt;
      // ánh sáng ấm loé lên rồi tắt, như nền đổi sắc trong hiệu ứng gốc
      var sang = Math.max(0, Math.min(1, b.t / 0.6, (b.T + 0.4 - b.t) / 1.2)) * 0.16;
      if (sang > 0) {
        var gr = x.createRadialGradient(W / 2, H * 0.15, 0, W / 2, H * 0.15, Math.max(W, H) * 0.8);
        gr.addColorStop(0, CAU_HINH.sang + sang + ')'); gr.addColorStop(1, CAU_HINH.sang + '0)');
        x.fillStyle = gr; x.fillRect(0, 0, W, H);
      }
      var p = b.t / b.T, bx = -b.w + p * (W + b.w * 2), by = H * 0.16 + Math.sin(b.t * 2.6) * H * 0.025, vxBay = (W + b.w * 2) / b.T;
      // rắc theo quãng đường ĐÃ BAY TRÊN MÀN HÌNH, mỗi khung hình nhiều nhất một món: quà không bung cả chùm ở mép trái
      // lúc nhân vật vừa vào, và không hụt món nào lúc nhân vật đã ra.
      var tay = bx + b.w * 0.5, can = Math.ceil(Math.max(0, Math.min(1, tay / W)) * b.so);
      if (b.da < can && tay > 0 && tay < W) { them(chon(), tay, by + b.h * 0.55, vxBay * 0.25 + (Math.random() - 0.5) * 220, -120 - Math.random() * 220); b.da++; }
      if (Math.random() < 0.7) bung(bx + b.w * 0.2, by + b.h * 0.5, 1);
      x.save(); x.translate(bx + b.w / 2, by + b.h / 2); x.rotate(Math.sin(b.t * 2.6 + 1) * 0.08);
      x.shadowColor = 'rgba(0,0,0,.28)'; x.shadowBlur = 18; x.shadowOffsetY = 10;
      x.drawImage(b.im, -b.w / 2, -b.h / 2, b.w, b.h); x.restore();
      if (b.t > b.T) D.bay = null;
    }
    var san = H - 6;
    for (var i = D.vat.length - 1; i >= 0; i--) {
      var v = D.vat[i]; v.tuoi += dt;
      v.vy += (v.phao ? 900 : 1250) * dt; v.x += v.vx * dt; v.y += v.vy * dt; v.g += v.vg * dt;
      if (v.phao) {   // bắn lên: ra khỏi mép trên thì thôi; ai hụt đà rơi lại quá đáy cũng thôi
        if ((v.y + v.h < -10 && v.vy < 0) || (v.vy > 0 && v.y - v.h > H + 60)) { D.vat.splice(i, 1); continue; }
      } else {
        if (v.y + v.h / 2 > san && v.vy > 0) {
          if (v.nay < 1) { v.y = san - v.h / 2; v.vy *= -0.38; v.vx *= 0.6; v.vg *= 0.5; v.nay++; bung(v.x, san - 4, 5); }
          else v.mo -= dt * 2.2;
        }
        if (v.nay >= 1) v.mo -= dt * 0.9;
        if (v.mo <= 0 || v.x < -120 || v.x > W + 120) { D.vat.splice(i, 1); continue; }
      }
      x.save(); x.globalAlpha = Math.max(0, Math.min(1, v.mo)); x.translate(v.x, v.y); x.rotate(v.g);
      x.shadowColor = 'rgba(0,0,0,.22)'; x.shadowBlur = 8; x.shadowOffsetY = 5;
      x.drawImage(v.im, -v.w / 2, -v.h / 2, v.w, v.h); x.restore();
    }
    for (var j = D.kim.length - 1; j >= 0; j--) {
      var k = D.kim[j]; k.tuoi += dt; if (k.tuoi > k.song) { D.kim.splice(j, 1); continue; }
      k.vy += 300 * dt; k.x += k.vx * dt; k.y += k.vy * dt;
      x.globalAlpha = 1 - k.tuoi / k.song; x.fillStyle = k.mau;
      x.beginPath(); x.arc(k.x, k.y, k.r, 0, 6.2832); x.fill(); x.globalAlpha = 1;
    }
    if (!D.bay && !D.vat.length && !D.kim.length) { xong(); return; }
    D.raf = requestAnimationFrame(ve);
  }

  function tatQua() { return giam || !!document.querySelector('.tuyet-bat'); }   // khách đã ẩn tuyết: không bay gì
  function chay() { if (!tatQua()) nap(function () { if (anh.bay && anh.qua.length) moDau(); }); }

  // Cuộn: cứ đi được khoảng một màn hình thì bung một chùm, cách nhau ít nhất 2,5 giây, tối đa 8 chùm mỗi lần xem trang
  // để khỏi thành phiền. Bắt cả khung cuộn bên trong (cuộn ngang các thẻ trên điện thoại) bằng sự kiện ở pha bắt.
  // Chỉ tính cuộn do KHÁCH làm (trong 1,2 giây sau bánh xe, chạm, phím, kéo): cuộn do trang tự làm — tải lại giữa trang,
  // nhảy tới #neo, scrollIntoView của cảnh vũ trụ — không được bung quà khi khách chưa động tay.
  var quang = 0, lanCuoi = 0, soChum = 0, viTri = new WeakMap(), tayLuc = 0;
  // Mốc vị trí ghi ngay từ lúc nạp, rồi mỗi lần cuộn (kể cả cuộn do trang tự làm) đều cập nhật mốc. Đừng ghi mốc lúc có
  // bánh xe: trình duyệt cuộn trang trước khi sự kiện bánh xe tới script, nên mốc ghi lúc ấy đã là vị trí SAU khi cuộn.
  var goc0 = document.scrollingElement || document.documentElement;
  if (goc0) viTri.set(goc0, [goc0.scrollLeft, goc0.scrollTop]);
  function ghiMoc() { tayLuc = Date.now(); }
  ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(function (ev) { addEventListener(ev, ghiMoc, { capture: true, passive: true }); });
  document.addEventListener('scroll', function (e) {
    if (soChum >= 8 || tatQua()) return;
    var el = e.target === document ? document.scrollingElement || document.documentElement : e.target;
    if (!el || el.nodeType !== 1) return;
    var cu = viTri.get(el) || [el.scrollLeft, el.scrollTop];
    viTri.set(el, [el.scrollLeft, el.scrollTop]);
    if (Date.now() - tayLuc > 1200) return;
    quang += Math.abs(el.scrollTop - cu[1]) + Math.abs(el.scrollLeft - cu[0]);
    var bay = Date.now();
    if (quang < innerHeight * 0.85 || bay - lanCuoi < 2500) return;
    quang = 0; lanCuoi = bay; soChum++;
    nap(function () { if (anh.qua.length && !document.hidden) phao(); });
  }, { capture: true, passive: true });

  // Bấm nút ❄ «Bật tuyết rơi» (tuyet-roi.js) thì quà bay lại.
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('.tuyet-bat')) setTimeout(chay, 300);
  }, true);

  window.__quaNoel = { chay: chay, phao: function () { nap(function () { if (anh.qua.length) phao(); }); }, bo: BO };

  function tuChay() {
    if (!ep && (doc('qua_noel') === '1' || document.querySelector('.tuyet-bat'))) return;   // đã xem trong phiên, hoặc khách đã ẩn tuyết
    ghi('qua_noel', '1'); chay();
  }
  function hen() { setTimeout(tuChay, 1600); }
  if (document.readyState === 'complete') hen(); else addEventListener('load', hen, { once: true });
})();
