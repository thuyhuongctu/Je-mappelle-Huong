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
  // Hành trình vũ trụ (13/12/2026): khi vu-tru-trang-chu.js bật hành trình (html.vt-hanh-trinh), mỗi chương có thêm
  // một «thẻ chặng» (.vt-canh[data-chuong]) nằm trước các khu nội dung. Thanh chương khi ấy bay tới thẻ chặng;
  // các khu nội dung vẫn được theo dõi khi người xem đã cuộn qua hết hành trình.
  var root = document.documentElement;
  var MUC = [].slice.call(ray.querySelectorAll('a[href^="#"]')).map(function (a) {
    var id = a.getAttribute('href').slice(1);
    return { a: a, el: document.getElementById(id), canh: document.querySelector('.vt-canh[data-chuong="' + id + '"]') };
  }).filter(function (m) { return m.el; });
  function coHanhTrinh() { return root.classList.contains('vt-hanh-trinh'); }
  if (!MUC.length) return;
  ray.hidden = false;

  function dangHien(el) { return el.getClientRects().length > 0; }

  var hienTai = null, cho = false;
  function capNhat() {
    cho = false;
    var moc = innerHeight * 0.4, chon = MUC[0];
    if (coHanhTrinh()) MUC.forEach(function (m) {
      if (m.canh && dangHien(m.canh) && m.canh.getBoundingClientRect().top <= moc) chon = m;
    });
    MUC.forEach(function (m) {
      if (!dangHien(m.el) || m === MUC[0]) return;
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
    // hành trình đang bật: bay tới thẻ chặng (đường mốc 15 % như máy quay dùng), không tới khu nội dung
    var muc = MUC.filter(function (m) { return m.a === a; })[0];
    if (coHanhTrinh() && muc && (muc.canh ? dangHien(muc.canh) : muc === MUC[0])) {
      if (dangChinh) dangChinh();
      var dich = muc.canh ? muc.canh.getBoundingClientRect().top + scrollY - innerHeight * 0.15 + 2 : 0;
      window.scrollTo({ top: Math.max(0, dich), behavior: giam ? 'instant' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', '#' + el.id);
      return;
    }
    denNoiDung(el);
  });

  // Tới một khu nội dung (dùng cho thanh chương khi không có hành trình và cho nút trên thẻ chặng)
  function denNoiDung(el) {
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
  }

  // nút trên thẻ chặng (a[data-toi]): xuống đúng khu nội dung, mở khối đang thu gọn nếu cần
  document.addEventListener('click', function (e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[data-toi]');
    var el = a && document.getElementById(a.getAttribute('data-toi'));
    if (!el) return;
    e.preventDefault();
    denNoiDung(el);
  });
})();
