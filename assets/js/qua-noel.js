/* ============================================================
   QUÀ NOEL (24/12/2026, chị: «xem hiệu ứng mới của Google cho Noel, triển khai lại sáng tạo hơn và có đặc trưng trên
   jemappellehuong.com và bizonland.com», «chọn icone trang trí từ các tạo hình của trang»).
   Phỏng theo hiệu ứng Holiday của Gemini (đồ trang trí 3D bay vào, xoay lộn rồi rơi), nhưng mỗi trang có một nhân vật
   bay ngang trời rắc quà, và quà là chính các tạo hình đất sét của trang:
   - jemappellehuong.com: Hương phi hành gia rắc sáu biểu tượng đất sét của sáu tầng Hương Station;
   - bizonland.com: rồng xanh ôm sầu riêng rắc sầu riêng, cúp, hoa hồng vàng, huy hiệu.
   Dùng chung cho hai kho (assets/js/ bên jemappellehuong.com, js/ bên bizonland.com): sửa một bên thì chép sang bên kia.
   tuyet-roi.js nạp tệp này với data-bo="jmh" hoặc data-bo="bizon", nên chỉ chạy trong mùa tuyết (1/12 – 10/1).

   - Tự chạy MỘT lần mỗi phiên, sau khi trang tải xong; không chạy khi khách đã ẩn tuyết (còn nút ❄) hay bật «giảm chuyển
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
  var CAU_HINH = {
    jmh: {
      bay: 'assets/img/huong-phi-hanh-gia-bay-v2.webp', bayCao: 0.2,   // chiều cao người bay so với chiều cao màn hình
      qua: ['dt-0', 'dt-1', 'dt-2', 'dt-3', 'dt-4', 'dt-5'].map(function (t) { return 'assets/img/noel/' + t + '.webp'; }),
      sang: 'rgba(255,196,140,', kim: ['#ffd98a', '#fff3d6', '#f2a9bd']
    },
    bizon: {
      bay: 'assets/character/arcade-rong-bay-sau-rieng-cut.webp', bayCao: 0.22,
      qua: ['sau-rieng', 'cup', 'hoa-hong', 'huy-hieu-84', 'huy-hieu-sao', 'huy-hieu-vn'].map(function (t) { return 'assets/noel/' + t + '.webp'; }),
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

  var dangChay = false;
  function chay() {
    if (dangChay || giam) return;
    nap(function () { if (anh.bay && anh.qua.length) batDau(); });
  }

  function batDau() {
    dangChay = true;
    var cv = document.createElement('canvas');
    cv.className = 'qua-noel'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:66';
    document.body.appendChild(cv);
    var x = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0;
    function co() { W = innerWidth; H = innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    co(); addEventListener('resize', co);

    var nho = W < 600, SO_QUA = nho ? 16 : 28;
    var bay = anh.bay, bh = Math.max(110, Math.min(230, H * CAU_HINH.bayCao)), bw = bh * bay.naturalWidth / bay.naturalHeight;
    var T_BAY = nho ? 3.4 : 4.2;   // giây nhân vật bay hết bề ngang
    var vat = [], kim = [], thaDa = 0, t0 = 0, truoc = 0, raf = 0, ketThuc = 0;

    function viTriBay(t) {   // nhân vật bay từ trái sang phải, nhấp nhô như lướt sóng / lượn gió
      var p = t / T_BAY;
      return { x: -bw + p * (W + bw * 2), y: H * 0.16 + Math.sin(t * 2.6) * H * 0.025, nghieng: Math.sin(t * 2.6 + 1) * 0.08 };
    }
    function tha(px, py, vxBay) {
      var im = anh.qua[thaDa % anh.qua.length]; thaDa++;
      var s = (nho ? 46 : 60) + Math.random() * (nho ? 18 : 26);
      vat.push({ im: im, x: px, y: py, vx: vxBay * 0.25 + (Math.random() - 0.5) * 220, vy: -120 - Math.random() * 220,
        g: 0, vg: (Math.random() - 0.5) * 7, s: s, w: s * im.naturalWidth / Math.max(im.naturalWidth, im.naturalHeight),
        h: s * im.naturalHeight / Math.max(im.naturalWidth, im.naturalHeight), nay: 0, mo: 1, tuoi: 0 });
    }
    function bung(px, py, n) {   // kim tuyến nhỏ khi quà chạm đáy và sau lưng nhân vật
      for (var i = 0; i < n; i++) kim.push({ x: px, y: py, vx: (Math.random() - 0.5) * 160, vy: -Math.random() * 160 - 20,
        r: 1.2 + Math.random() * 2.2, mau: CAU_HINH.kim[i % CAU_HINH.kim.length], song: 0.5 + Math.random() * 0.6, tuoi: 0 });
    }

    function ve(now) {
      if (!t0) { t0 = now; truoc = now; }
      var dt = Math.min(0.05, (now - truoc) / 1000), t = (now - t0) / 1000; truoc = now;
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      // ánh sáng ấm loé lên rồi tắt, như nền đổi sắc trong hiệu ứng gốc
      var sang = Math.max(0, Math.min(1, t / 0.6, (T_BAY + 1.6 - t) / 1.2)) * 0.16;
      if (sang > 0) {
        var gr = x.createRadialGradient(W / 2, H * 0.15, 0, W / 2, H * 0.15, Math.max(W, H) * 0.8);
        gr.addColorStop(0, CAU_HINH.sang + sang + ')'); gr.addColorStop(1, CAU_HINH.sang + '0)');
        x.fillStyle = gr; x.fillRect(0, 0, W, H);
      }
      // nhân vật bay, rắc quà đều tay
      if (t < T_BAY) {
        var b = viTriBay(t), vxBay = (W + bw * 2) / T_BAY;
        // rắc theo quãng đường ĐÃ BAY TRÊN MÀN HÌNH (không theo thời gian, vì lúc chưa vào hay đã ra khỏi màn hình
        // vẫn tính giờ), và mỗi khung hình nhiều nhất một món, để quà không bung cả chùm ở mép trái mà cũng không hụt.
        var tay = b.x + bw * 0.5, canTha = Math.ceil(Math.max(0, Math.min(1, tay / W)) * SO_QUA);
        if (thaDa < canTha && tay > 0 && tay < W) tha(tay, b.y + bh * 0.55, vxBay);
        if (Math.random() < 0.7) bung(b.x + bw * 0.2, b.y + bh * 0.5, 1);
        x.save(); x.translate(b.x + bw / 2, b.y + bh / 2); x.rotate(b.nghieng);
        x.shadowColor = 'rgba(0,0,0,.28)'; x.shadowBlur = 18; x.shadowOffsetY = 10;
        x.drawImage(bay, -bw / 2, -bh / 2, bw, bh); x.restore();
      }
      // quà: trọng lực, xoay lộn, nảy một lần ở đáy rồi mờ dần
      var san = H - 6;
      for (var i = vat.length - 1; i >= 0; i--) {
        var v = vat[i]; v.tuoi += dt;
        v.vy += 1250 * dt; v.x += v.vx * dt; v.y += v.vy * dt; v.g += v.vg * dt;
        if (v.y + v.h / 2 > san && v.vy > 0) {
          if (v.nay < 1) { v.y = san - v.h / 2; v.vy *= -0.38; v.vx *= 0.6; v.vg *= 0.5; v.nay++; bung(v.x, san - 4, 5); }
          else v.mo -= dt * 2.2;
        }
        if (v.nay >= 1) v.mo -= dt * 0.9;
        if (v.mo <= 0 || v.x < -120 || v.x > W + 120) { vat.splice(i, 1); continue; }
        x.save(); x.globalAlpha = Math.max(0, Math.min(1, v.mo)); x.translate(v.x, v.y); x.rotate(v.g);
        var pop = Math.min(1, v.tuoi / 0.18); x.scale(0.6 + 0.4 * pop, 0.6 + 0.4 * pop);
        x.shadowColor = 'rgba(0,0,0,.22)'; x.shadowBlur = 8; x.shadowOffsetY = 5;
        x.drawImage(v.im, -v.w / 2, -v.h / 2, v.w, v.h); x.restore();
      }
      for (var j = kim.length - 1; j >= 0; j--) {
        var k = kim[j]; k.tuoi += dt; if (k.tuoi > k.song) { kim.splice(j, 1); continue; }
        k.vy += 300 * dt; k.x += k.vx * dt; k.y += k.vy * dt;
        x.globalAlpha = 1 - k.tuoi / k.song; x.fillStyle = k.mau;
        x.beginPath(); x.arc(k.x, k.y, k.r, 0, 6.2832); x.fill(); x.globalAlpha = 1;
      }
      if (t > T_BAY && !vat.length && !kim.length) { xong(); return; }
      if (t > T_BAY + 6) { xong(); return; }   // chốt an toàn
      raf = requestAnimationFrame(ve);
    }
    function xong() {
      if (ketThuc) return; ketThuc = 1;
      cancelAnimationFrame(raf); removeEventListener('resize', co); document.removeEventListener('visibilitychange', an);
      cv.remove(); dangChay = false;
    }
    function an() { if (document.hidden) xong(); }   // khách chuyển thẻ: dừng hẳn, khỏi chạy ngầm
    document.addEventListener('visibilitychange', an);
    raf = requestAnimationFrame(ve);
  }

  // Bấm nút ❄ «Bật tuyết rơi» (tuyet-roi.js) thì quà bay lại.
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('.tuyet-bat')) setTimeout(chay, 300);
  }, true);

  window.__quaNoel = { chay: chay, bo: BO };

  function tuChay() {
    if (!ep && (doc('qua_noel') === '1' || document.querySelector('.tuyet-bat'))) return;   // đã xem trong phiên, hoặc khách đã ẩn tuyết
    ghi('qua_noel', '1'); chay();
  }
  function hen() { setTimeout(tuChay, 1600); }
  if (document.readyState === 'complete') hen(); else addEventListener('load', hen, { once: true });
})();
