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
    // hoi: hồi 3–5 kể cùng chuyện với chương 02, 03, 06 ([data-ray], 18/12/2026)
    return { a: a, el: document.getElementById(id), canh: document.querySelector('.vt-canh[data-chuong="' + id + '"]'),
      hoi: [].slice.call(document.querySelectorAll('[data-ray="' + id + '"]')) };
  }).filter(function (m) { return m.el; });
  function coHanhTrinh() { return root.classList.contains('vt-hanh-trinh'); }
  if (!MUC.length) return;
  ray.hidden = false;

  function dangHien(el) { return el.getClientRects().length > 0; }

  var hienTai = null, cho = false;
  function capNhat() {
    cho = false;
    var moc = innerHeight * 0.4, chon = MUC[0];
    var hoiTren = null, hoiTop = -Infinity, hoiDay = -Infinity;
    MUC.forEach(function (m) {
      m.hoi.forEach(function (h) {
        if (!dangHien(h)) return; var r = h.getBoundingClientRect();
        hoiDay = Math.max(hoiDay, r.bottom);
        if (r.top <= moc && r.top > hoiTop) { hoiTop = r.top; hoiTren = m; }
      });
    });
    if (hoiTren && hoiDay > moc) chon = hoiTren;
    else if (hoiTren) chon = null;   // qua hồi 5, chưa tới thẻ chặng: đừng tô lại 01 khi Bến phù sa đã ở xa phía trên
    if (coHanhTrinh()) MUC.forEach(function (m) {
      if (m.canh && dangHien(m.canh) && m.canh.getBoundingClientRect().top <= moc) chon = m;
    });
    MUC.forEach(function (m) {
      if (!dangHien(m.el) || m === MUC[0]) return;
      if (m.el.getBoundingClientRect().top <= moc) chon = m;
    });
    if (chon !== hienTai) {
      if (hienTai) hienTai.a.removeAttribute('aria-current');
      if (chon) chon.a.setAttribute('aria-current', 'step');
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
    // Cổ điển ẩn Bến phù sa: chương 01 lùi về #vu-tru
    if (!dangHien(el) && a === MUC[0].a) el = dau;
    e.preventDefault();
    // hành trình đang bật: bay tới thẻ chặng (đường mốc 15 % như máy quay dùng), không tới khu nội dung
    var muc = MUC.filter(function (m) { return m.a === a; })[0];
    // Chương 01 không có thẻ chặng. Từ #322 Bến phù sa nằm ngay sau màn đầu, nên bay tới chính nó theo cùng mốc 15 %
    // (không qua denNoiDung: lối ấy đặt mép trên ở 76 px, màn cao thì thẻ chặng 02 vượt đường 40 % và thanh tô nhầm 02;
    // lại dời tiêu điểm khỏi bảng «Bay cùng Hương» khi chuyến bay lùi về chặng 1). Bến phù sa bị ẩn (el đã lùi về
    // #vu-tru) thì vẫn về đầu trang.
    if (coHanhTrinh() && muc && (muc.canh ? dangHien(muc.canh) : muc === MUC[0])) {
      if (dangChinh) dangChinh();
      var dich = muc.canh ? muc.canh.getBoundingClientRect().top + scrollY - innerHeight * 0.15 + 2
        : el === dau ? 0 : el.getBoundingClientRect().top + scrollY - innerHeight * 0.15;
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
    // trôi xuống. Bay xong thì kiểm lại và chỉnh cho khớp, tối đa bốn lần. Người xem tự cuộn
    // (bánh xe, chạm, phím, kéo thanh cuộn) thì thôi chỉnh, không kéo họ ngược lại.
    // 13/12/2026: trước đây kiểm sau đúng 1,1 giây; đường bay dài (từ thẻ chặng xuống khu nội dung, vài nghìn điểm ảnh)
    // chưa xong lúc ấy nên lần chỉnh đầu đặt sai chỗ, rồi vòng kiểm tự dừng vì thấy vị trí cuộn đổi. Giờ chia hai pha:
    //   pha bay: chờ trang ĐỨNG YÊN hai nhịp liền mới đo; trang cuộn NGƯỢC hướng bay thì hiểu là người xem tự cuộn;
    //   pha canh (sau lần chỉnh đầu, theo dõi thêm 1,5 giây mỗi lượt): vị trí cuộn tự đổi là người xem, thôi chỉnh;
    //   vị trí cuộn đứng yên mà chương vẫn lệch (khối phía trên vừa cao thêm) thì chỉnh lại.
    if (dangChinh) dangChinh();
    var lan = 0, mocTren = parseFloat(getComputedStyle(el).scrollMarginTop) || 0, hen = 0;
    var SU_KIEN = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    function thoi() {
      clearTimeout(hen); dangChinh = null;
      SU_KIEN.forEach(function (ev) { removeEventListener(ev, thoi, true); });
    }
    dangChinh = thoi;
    SU_KIEN.forEach(function (ev) { addEventListener(ev, thoi, { capture: true, passive: true }); });
    function lech() { return el.getBoundingClientRect().top - mocTren; }
    var NHIP = giam ? 120 : 170;
    var huong = lech() >= 0 ? 1 : -1, yTruoc = scrollY, yen = 0, het = Date.now() + 8000, yDat = null, canh = 0;
    function chinh() { el.scrollIntoView({ behavior: 'instant', block: 'start' }); yDat = yTruoc = scrollY; yen = 0; canh = 0; }
    (function kiem() {
      hen = setTimeout(function () {
        var y = scrollY, d = Math.abs(lech());
        if (yDat === null) {                                   // pha bay
          if (Math.abs(y - yTruoc) > 1) {
            if ((y - yTruoc) * huong < -40) { thoi(); return; }  // cuộn ngược hướng bay: người xem tự cuộn
            yTruoc = y; yen = 0;
            if (Date.now() < het) kiem(); else thoi();
            return;
          }
          if (++yen < 2) { kiem(); return; }
          if (d > 24) { lan++; chinh(); kiem(); } else thoi();
          return;
        }
        if (Math.abs(y - yDat) > 4) { thoi(); return; }        // pha canh: vị trí cuộn tự đổi là người xem
        if (d > 24 && lan < 4) { lan++; chinh(); kiem(); return; }
        if (++canh * NHIP < 1500) kiem(); else thoi();
      }, NHIP);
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
