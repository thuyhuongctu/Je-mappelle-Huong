/* ============================================================
   VŨ TRỤ 3D · THANH CHƯƠNG TRANG CHỦ (12/12/2026, hướng B, PR 2 trong docs/vu-tru-3d/ke-hoach.md).

   Trang chủ là một chuyến đi sáu chương: Bến Phù Sa → Nghiên cứu → 50 nền kinh tế → Tám học phần →
   Phần mềm → Câu hỏi tiếp theo. Thanh chương (#vt-ray, chữ ba thứ tiếng nằm sẵn trong index.html)
   đánh dấu chương đang đọc và cho bấm để bay tới. Không cần WebGL: thanh chạy cả khi cảnh 3D
   không tải. Chương «50 nền kinh tế» nằm trong khối «Xem thêm» của Nghiên cứu: bấm vào thì mở khối
   ấy trước rồi mới cuộn.

   Ngoài ra phát sự kiện «vt-cuon» (tiến độ 0–1 khi rời cảnh mở đầu) để vu-tru-trang-chu.js cho máy
   quay cất cánh theo vị trí cuộn.
   ============================================================ */
(function () {
  'use strict';
  var ray = document.getElementById('vt-ray');
  var dau = document.getElementById('vu-tru');
  if (!ray || !dau) return;
  var giam = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var MUC = [].slice.call(ray.querySelectorAll('a[href^="#"]')).map(function (a) {
    return { a: a, el: document.getElementById(a.getAttribute('href').slice(1)) };
  }).filter(function (m) { return m.el; });
  if (!MUC.length) return;
  ray.hidden = false;

  function dangHien(el) { return el.getClientRects().length > 0; }

  var hienTai = null, cho = false;
  function capNhat() {
    cho = false;
    var moc = innerHeight * 0.4, chon = MUC[0];
    MUC.forEach(function (m) {
      if (!dangHien(m.el)) return;
      if (m.el.getBoundingClientRect().top <= moc) chon = m;
    });
    if (chon !== hienTai) {
      if (hienTai) hienTai.a.removeAttribute('aria-current');
      chon.a.setAttribute('aria-current', 'step');
      hienTai = chon;
    }
    var r = dau.getBoundingClientRect();
    ray.classList.toggle('tren-dem', r.bottom > moc);
    // tiến độ rời cảnh mở đầu: 0 khi ở đầu trang, 1 khi đáy cảnh chạm mép trên màn hình
    var tien = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height)));
    document.dispatchEvent(new CustomEvent('vt-cuon', { detail: tien }));
  }
  function henCapNhat() { if (!cho) { cho = true; requestAnimationFrame(capNhat); } }
  addEventListener('scroll', henCapNhat, { passive: true });
  addEventListener('resize', henCapNhat);
  capNhat();

  var dangChinh = null; // lượt chỉnh vị trí đang chờ (hủy khi bấm chương khác)
  ray.addEventListener('click', function (e) {
    // Ctrl/Cmd/Shift-click, nút giữa: để trình duyệt mở thẻ mới như liên kết thường
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var el = document.getElementById(a.getAttribute('href').slice(1));
    if (!el) return;
    e.preventDefault();
    // chương nằm trong khối đang thu gọn: mở khối trực tiếp (không bấm nút, vì nút còn dời tiêu điểm và cuộn trang)
    if (!dangHien(el)) {
      var sec = document.getElementById('research'), nut = sec && sec.querySelector('.xem-them-nc');
      if (sec) sec.classList.add('mo-nc');
      if (nut) nut.setAttribute('aria-expanded', 'true');
    }
    // 'instant' bỏ qua html{scroll-behavior:smooth} khi người xem chọn giảm chuyển động
    var cach = giam ? 'instant' : 'smooth';
    el.scrollIntoView({ behavior: cach, block: 'start' });
    if (history.replaceState) history.replaceState(null, '', '#' + el.id);
    // đưa tiêu điểm tới chương cho người dùng bàn phím, không cuộn thêm
    if (!el.hasAttribute('tabindex')) { el.setAttribute('tabindex', '-1'); el.classList.add('vt-dich'); }
    el.focus({ preventScroll: true });

    // Trên đường bay, khối phía trên có thể cao thêm (ảnh, đồ thị 3D Giảng dạy nạp lười) làm chương
    // trôi xuống. Bay xong thì kiểm lại và chỉnh cho khớp, tối đa ba lần. Người xem tự cuộn
    // (bánh xe, chạm, phím, kéo thanh cuộn) thì thôi chỉnh, không kéo họ ngược lại.
    if (dangChinh) dangChinh();
    var lan = 0, mocTren = parseFloat(getComputedStyle(el).scrollMarginTop) || 0, hen = 0;
    var SU_KIEN = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    function thoi() {
      clearTimeout(hen); dangChinh = null;
      SU_KIEN.forEach(function (ev) { removeEventListener(ev, thoi, true); });
    }
    dangChinh = thoi;
    SU_KIEN.forEach(function (ev) { addEventListener(ev, thoi, { capture: true, passive: true }); });
    // Ngoài ra nếu vị trí cuộn đã khác chỗ lần chỉnh trước đặt (kéo thanh cuộn, cuộn bằng nút giữa…)
    // thì cũng thôi.
    var yCuoi = null;
    (function kiem() {
      hen = setTimeout(function () {
        if (yCuoi !== null && Math.abs(scrollY - yCuoi) > 4) { thoi(); return; }
        if (Math.abs(el.getBoundingClientRect().top - mocTren) > 24 && lan++ < 3) { el.scrollIntoView({ behavior: 'instant', block: 'start' }); yCuoi = scrollY; kiem(); }
        else thoi();
      }, giam ? 250 : 1100);
    })();
  });
})();
