/* Hương đi dạo: một dải ngang, Hương áo dài đi qua đi lại, tới mép thì đứng lại một nhịp rồi quay đầu.
 * Tờ sprite đi ngang (assets/img/tranh-dong/huong-di-ngang.webp kèm .json) chép từ BizOn; tờ gốc quay mặt sang phải,
 * đi sang trái thì lật gương. Tốc độ khớp sải chân: 0,96 lần chiều cao khung mỗi giây ở 24 khung/giây (theo Bến BizOn 3D:
 * đi 1,15 đơn vị mỗi giây, khung tranh cao 1,2 đơn vị), nên bàn chân không trượt.
 * Không JS, tờ tải hỏng hoặc người xem chọn «giảm chuyển động»: Hương đứng yên giữa dải ở khung đầu (CSS lo phần ấy).
 * Ra khỏi màn hình, thẻ bị ẩn hoặc bấm «Tạm dừng» thì dừng hẳn. Không gọi mạng ngoài trang.
 * © 2026 Đỗ Thùy Hương. */
(function () {
  'use strict';
  var GIAM = false; try { GIAM = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var TOC = 0.96, NGHI = 0.7;
  function gan(dai) {
    if (dai.huongDiDao || GIAM || !window.fetch || !window.requestAnimationFrame) return;
    var nv = dai.querySelector('.hdd-nv'), to = dai.querySelector('.hdd-to'), duong = dai.getAttribute('data-to');
    var khung = dai.closest('.hdd-khung'), nut = khung && khung.querySelector('.hdd-nut');
    if (!nv || !to || !duong) return;
    // data-toc: tốc độ riêng của dải (bội số chiều cao dải mỗi giây), ví dụ dải Hương đạp xe đi nhanh hơn đi bộ
    var toc = parseFloat(dai.getAttribute('data-toc')) || TOC;
    var api = dai.huongDiDao = { sanSang: false, dangDi: false, x: 0, huong: 1, khung: 0 };
    fetch(duong + '.json').then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).then(function (j) {
      if (!(j.khung > 0 && j.cot > 0 && j.hang > 0 && j.fps > 0)) throw new Error('json');
      var x = null, huong = 1, dem = 0, cho = 0, truoc = 0, raf = 0, thay = true, dung = false;
      function ve() {
        var k = cho > 0 ? 0 : Math.floor(dem) % j.khung, c = k % j.cot, h = Math.floor(k / j.cot);
        to.style.backgroundPosition = (j.cot > 1 ? c / (j.cot - 1) * 100 : 0) + '% ' + (j.hang > 1 ? h / (j.hang - 1) * 100 : 0) + '%';
        to.style.transform = huong < 0 ? 'scaleX(-1)' : '';
        nv.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
        api.x = x; api.huong = huong; api.khung = k;
      }
      function buoc(t) {
        raf = 0; if (dung || !thay || document.hidden) return;
        var dt = truoc ? Math.min(0.1, (t - truoc) / 1000) : 0; truoc = t;
        var max = Math.max(0, dai.clientWidth - nv.offsetWidth);
        if (x === null) x = max / 2;
        if (cho > 0) { cho -= dt; if (cho <= 0) { cho = 0; huong = -huong; } }
        else {
          x += huong * toc * dai.clientHeight * dt; dem += dt * j.fps;
          if (x >= max && huong > 0) { x = max; cho = NGHI; } else if (x <= 0 && huong < 0) { x = 0; cho = NGHI; }
        }
        x = Math.min(max, Math.max(0, x)); ve(); chay();
      }
      function chay() { api.dangDi = !dung && thay && !document.hidden; if (api.dangDi && !raf) raf = requestAnimationFrame(buoc); }
      function ngung() { if (raf) cancelAnimationFrame(raf); raf = 0; truoc = 0; api.dangDi = false; }
      // tờ và lưới khung lấy theo JSON (CSS chỉ là dáng đứng dự phòng khi không có JS)
      to.style.backgroundImage = 'url("' + duong + '.webp")'; to.style.backgroundSize = (j.cot * 100) + '% ' + (j.hang * 100) + '%';
      nv.style.left = '0';
      x = Math.max(0, dai.clientWidth - nv.offsetWidth) / 2; ve();
      dai.classList.add('hdd-chay'); api.sanSang = true;
      if (nut) {
        nut.hidden = false;
        nut.addEventListener('click', function () {
          // đổi nhãn nút («Tạm dừng» ↔ «Đi tiếp»), không dùng aria-pressed để trình đọc màn hình khỏi đọc ngược nghĩa
          dung = !dung; nut.setAttribute('data-dung', dung ? '1' : '0');
          if (dung) ngung(); else chay();   // giữ nguyên nhịp nghỉ ở mép nếu đang nghỉ, đi tiếp không nghỉ lại lần nữa
        });
      }
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { thay = es[es.length - 1].isIntersecting; if (thay) chay(); else ngung(); }).observe(dai);
      document.addEventListener('visibilitychange', function () { if (document.hidden) ngung(); else chay(); });
      chay();
    }).catch(function () { api.hong = true; });
  }
  function quet() { var ds = document.querySelectorAll('.hdd[data-to]'); for (var i = 0; i < ds.length; i++) gan(ds[i]); }
  // trang gắn data-to muộn (chỉ khi dải sắp vào khung nhìn, để khỏi tải tờ sprite sớm) thì gọi lại hàm quét này
  window.huongDiDaoQuet = quet;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', quet); else quet();
})();
