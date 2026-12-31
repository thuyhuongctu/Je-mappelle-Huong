/* Đón năm mới 2027 (31/12/2026, chị: «trên trang jemappellehuong.com bạn cũng gắn đếm ngược đến giao thừa và dựng video chúc tết
 * chỉ có Hương và Mùi», «Như bên bizonland.com»). Phỏng theo js/don-nam-moi.js của kho BizOn. © 2026 Đỗ Thùy Hương & Phan Anh Tú.
 * Trang chủ tự mở một hộp có đồng hồ đếm ngược tới 0 giờ 1/1/2027 (giờ Việt Nam) và Hương cùng bé Mùi chào năm mới.
 * - Tự mở một lần mỗi phiên; đóng rồi thì còn thẻ nhỏ dưới hàng nút ở màn đầu để mở lại.
 * - PHIM là đầu đường dẫn, nối thêm «vi.mp4», «vi-poster.webp»…; để rỗng thì hộp hiện tranh Hương và Mùi. Hộp phát phim, tắt tiếng lúc tự chạy (trình duyệt buộc vậy), nút «Bật tiếng»
 *   nằm dưới phim để không che chữ trên điện thoại; hộp mở lúc giao thừa thì phim nhảy tới đoạn đếm, pháo hoa nổ đúng 0 giờ.
 * - Hết 3/1/2027 thì không làm gì nữa. Khách bật «giảm chuyển động» hoặc «tiết kiệm dữ liệu»: không tự mở, chỉ có thẻ.
 * - Không khai trong CORE của sw.js: chỉ dùng bốn ngày, mà danh sách ấy đã sát mức 3,5 MB; tệp vẫn được lưu đệm khi trang dùng tới.
 * - Thử: ?nammoi=1 (mở cả ngoài dịp, kể cả đã xem); tắt hẳn: ?nammoi=0. */
(function () {
  'use strict';
  var MOC = Date.UTC(2026, 11, 31, 17, 0, 0);          // 0 giờ 1/1/2027 giờ Việt Nam
  var TU = Date.UTC(2026, 11, 30, 17, 0, 0);           // từ 0 giờ 31/12/2026
  var DEN = Date.UTC(2027, 0, 3, 17, 0, 0);            // hết 3/1/2027
  var PHIM = 'assets/video/huong-mui-don-nam-moi-2027-v1-', DEM = 19, KHOA = 'don_nam_moi_2027';  // DEM: giây của số «10» trong phim
  var TRANH = 'assets/img/huong-be-mui-don-xuan-2027-v1.webp';
  function tinh(ms) {
    var s = Math.max(0, Math.ceil((MOC - ms) / 1000));
    return { trongDip: ms >= TU && ms < DEN, qua: s === 0, giay: s, h: Math.floor(s / 3600), m: Math.floor(s / 60) % 60, s: s % 60 };
  }
  window.JMH_DON_NAM_MOI = { tinh: tinh, MOC: MOC, DEM: DEM };

  var q = location.search, ep = /[?&]nammoi=1\b/.test(q);
  if (/[?&]nammoi=0\b/.test(q) || !(ep || tinh(Date.now()).trongDip)) return;
  var CHU = {
    vi: { tieude: 'Đếm ngược tới giao thừa', gmt: 'Giờ Việt Nam (GMT+7)', chuc: 'Chúc mừng năm mới 2027!', phu: 'Hương và bé Mùi chúc bạn một năm mới bình an.', gio: 'giờ', phut: 'phút', giay: 'giây', bat: 'Bật tiếng', dong: 'Đóng', con: 'Còn ', toi: ' tới giao thừa', xem: 'Chúc mừng năm mới 2027', tranh: 'Hương mặc áo dài trắng cầm cành mai, bay cùng bé dê Mùi ngậm hoa sen', video: 'Phim Hương và bé Mùi đón năm mới 2027' },
    en: { tieude: 'Countdown to 2027', gmt: 'Midnight in Viet Nam (GMT+7)', chuc: 'Happy New Year 2027!', phu: 'Hương and Mùi the little goat wish you a peaceful new year.', gio: 'hours', phut: 'minutes', giay: 'seconds', bat: 'Turn sound on', dong: 'Close', con: '', toi: ' to 2027 in Viet Nam', xem: 'Happy New Year 2027', tranh: 'Hương in a white áo dài holding an apricot blossom branch, flying with Mùi, a little goat carrying a lotus', video: 'Film: Hương and Mùi welcome New Year 2027' },
    fr: { tieude: 'Compte à rebours vers 2027', gmt: 'Minuit au Viêt Nam (GMT+7)', chuc: 'Bonne année 2027 !', phu: 'Hương et Mùi, le petit chevreau, vous souhaitent une année paisible.', gio: 'heures', phut: 'minutes', giay: 'secondes', bat: 'Activer le son', dong: 'Fermer', con: '', toi: ' avant 2027 au Viêt Nam', xem: 'Bonne année 2027', tranh: 'Hương en áo dài blanc, une branche d’abricotier à la main, vole avec Mùi, un petit chevreau portant un lotus', video: 'Film : Hương et Mùi accueillent l’année 2027' }
  };
  function ng() { var l = (document.documentElement.lang || '').slice(0, 2); return CHU[l] ? l : 'en'; }
  function hai(n) { return (n < 10 ? '0' : '') + n; }
  function tao(the, lop, chu) { var e = document.createElement(the); if (lop) e.className = lop; if (chu) e.textContent = chu; return e; }

  // Màu của giao diện Vũ trụ (bang-mau.css): đêm xanh sâu, vàng sao, dải «bình minh phù sa»; hộp luôn tối ở mọi giao diện.
  var NHAN = 'linear-gradient(92deg,#FFBB4A,#FF9E7A 55%,#FF8FB3)';
  var CSS = '.dnm{box-sizing:border-box;width:min(900px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 20px);margin:auto;padding:0;border:1px solid #2A3444;border-radius:22px;overflow:auto;color:#F4F6F8;background:radial-gradient(70% 60% at 86% 0,rgba(255,187,74,.16),transparent 70%),radial-gradient(70% 60% at 6% 100%,rgba(127,209,219,.12),transparent 70%),#0A0E16;box-shadow:0 26px 70px rgba(0,0,0,.7);font-family:var(--sans,system-ui,sans-serif)}'
    + '.dnm::backdrop{background:rgba(3,4,9,.74)}.dnm-trong{padding:18px 20px 20px}'
    + '.dnm-dau{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}'
    + '.dnm h2{margin:2px 0 0;font:700 clamp(21px,3.4vw,30px)/1.25 var(--sans,system-ui,sans-serif);color:#F4F6F8;letter-spacing:0}.dnm-gmt{display:block;margin-top:3px;color:#FFBB4A;font-size:14px;font-weight:600}'
    + '.dnm-x{flex:none;width:44px;height:44px;padding:0;border:1px solid #2A3444;border-radius:50%;background:#141B26;color:#F4F6F8;font:400 24px/1 system-ui,sans-serif;cursor:pointer}'
    + '.dnm-so{display:flex;justify-content:center;gap:clamp(8px,2vw,16px);margin:14px 0}'
    + '.dnm-so div{min-width:clamp(80px,17vw,120px);padding:9px 6px 10px;border:1px solid #2A3444;border-radius:16px;text-align:center;background:#111824}'
    + '.dnm-so b{display:block;font-size:clamp(32px,6.4vw,54px);line-height:1.1;font-weight:700;font-variant-numeric:tabular-nums;color:#FFBB4A;background:' + NHAN + ';-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}.dnm-so span{font-size:14px;font-weight:600;color:#AEB6C2}'
    + '.dnm p{margin:12px 0 0;text-align:center;font-size:17px;line-height:1.5;color:#F4F6F8}'
    + '.dnm-khung{position:relative;margin-top:14px;border-radius:16px;overflow:hidden;background:#05070D}.dnm-khung video{display:block;width:100%;aspect-ratio:16/9;max-height:60dvh;background:#05070D}'
    + '.dnm-tranh{display:grid;place-items:center;aspect-ratio:16/9;max-height:52dvh;width:100%;background:radial-gradient(60% 70% at 50% 46%,rgba(127,209,219,.16),transparent 70%),radial-gradient(1.5px 1.5px at 12% 22%,#fff,transparent),radial-gradient(1.5px 1.5px at 28% 74%,#FFE2A8,transparent),radial-gradient(2px 2px at 47% 12%,#fff,transparent),radial-gradient(1.5px 1.5px at 66% 82%,#fff,transparent),radial-gradient(2px 2px at 82% 24%,#FFE2A8,transparent),radial-gradient(1.5px 1.5px at 92% 62%,#fff,transparent),radial-gradient(1.5px 1.5px at 6% 52%,#fff,transparent),#05070D}'
    + '.dnm-tranh img{display:block;width:auto;height:auto;max-width:72%;max-height:42dvh;animation:dnm-bay 5s ease-in-out infinite alternate}@keyframes dnm-bay{from{transform:translateY(7px) rotate(-1deg)}to{transform:translateY(-7px) rotate(1deg)}}'
    + '.dnm-bat{display:block;margin:12px auto 0;min-height:48px;padding:10px 22px;border:0;border-radius:999px;background:' + NHAN + ';color:#2A1206;font:700 17px/1.2 var(--sans,system-ui,sans-serif);cursor:pointer;white-space:nowrap}'
    + '.dnm .dnm-bao{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%)}.dnm [hidden]{display:none}.dnm button:focus-visible,#dnm-the:focus-visible{outline:3px solid #7FD1DB;outline-offset:3px}'
    + '#dnm-the{display:inline-flex;align-items:center;gap:9px;min-height:44px;margin:10px 0 14px;padding:7px 17px;border:1px solid var(--line,#2A3444);border-radius:999px;background:var(--surface,#0D1119);color:var(--ink,#F4F6F8);font:600 15px/1.3 var(--sans,system-ui,sans-serif);font-variant-numeric:tabular-nums;cursor:pointer}#dnm-the::before{content:"✦";color:var(--accent,#FFBB4A)}#dnm-the::after{content:"→";color:var(--clay-ink,#7FD1DB)}'
    + '@media (prefers-reduced-motion:reduce){.dnm-tranh img{animation:none}}';

  function khoiDong() {
    if (typeof HTMLDialogElement !== 'function') return;
    var st = tao('style'); st.textContent = CSS; document.head.appendChild(st);
    var hop = tao('dialog', 'dnm'), trong = tao('div', 'dnm-trong'), dau = tao('div', 'dnm-dau'), cot = tao('div'), h = tao('h2'), gmt = tao('span', 'dnm-gmt'), x = tao('button', 'dnm-x', '×');
    h.id = 'dnm-tieude'; hop.setAttribute('aria-labelledby', 'dnm-tieude'); x.type = 'button'; cot.appendChild(h); cot.appendChild(gmt); dau.appendChild(cot); dau.appendChild(x);
    var so = tao('div', 'dnm-so'), o = {}; so.setAttribute('role', 'timer');
    ['h', 'm', 's'].forEach(function (k) { var d = tao('div'); o[k] = tao('b'); o['n' + k] = tao('span'); d.appendChild(o[k]); d.appendChild(o['n' + k]); so.appendChild(d); });
    var khung = tao('div', 'dnm-khung'), chuc = tao('p'), v = null, bat = null, anh = null;
    if (PHIM) {
      v = tao('video'); v.muted = true; v.controls = true; v.preload = 'none'; v.setAttribute('playsinline', '');
      bat = tao('button', 'dnm-bat'); bat.type = 'button'; khung.appendChild(v);
    } else { var o_ = tao('div', 'dnm-tranh'); anh = tao('img'); anh.width = 787; anh.height = 560; anh.decoding = 'sync'; o_.appendChild(anh); khung.appendChild(o_); }
    // phim đã có lời chúc, bỏ dòng chúc cho hộp vừa màn hình
    [dau, so, khung, bat, v ? null : chuc].forEach(function (e) { if (e) trong.appendChild(e); }); hop.appendChild(trong); document.body.appendChild(hop);
    var the = tao('button'); the.type = 'button'; the.id = 'dnm-the';
    var nut = document.querySelector('.hero .acts'); if (nut) nut.parentNode.insertBefore(the, nut.nextSibling);   // chèn ngay khi mã chạy, đừng chờ load kẻo màn đầu nhảy

    var bao = tao('p', 'dnm-bao'); bao.setAttribute('role', 'status'); trong.appendChild(bao);   // báo cho trình đọc màn hình lúc giao thừa
    var tieng = null, quaTruoc = null, hen = 0;
    function ghi(e, chu) { if (e.textContent !== chu) e.textContent = chu; }
    function chay() { var p = v.play(); if (p && p.catch) p.catch(function () { }); }
    function ve() {
      var l = ng(), c = CHU[l], bay = Date.now(), t = tinh(bay);
      if (!ep && bay >= DEN) { clearInterval(hen); if (hop.open) hop.close(); the.remove(); return; }   // trang để mở qua 3/1
      if (tieng !== l) {
        tieng = l; x.setAttribute('aria-label', c.dong); o.nh.textContent = c.gio; o.nm.textContent = c.phut; o.ns.textContent = c.giay; gmt.textContent = c.gmt; chuc.textContent = c.phu;
        if (v) {
          v.poster = PHIM + l + '-poster.webp'; v.setAttribute('aria-label', c.video); bat.textContent = '🔊 ' + c.bat;
          if (v.getAttribute('src')) { v.src = PHIM + l + '.mp4'; if (hop.open) chay(); }
        } else anh.alt = c.tranh;
      }
      ghi(h, t.qua ? c.chuc : c.tieude); so.hidden = gmt.hidden = t.qua;
      ghi(o.h, hai(t.h)); ghi(o.m, hai(t.m)); ghi(o.s, hai(t.s));
      ghi(the, t.qua ? c.xem : c.con + hai(t.h) + ':' + hai(t.m) + ':' + hai(t.s) + c.toi);
      if (quaTruoc === false && t.qua) bao.textContent = c.chuc; quaTruoc = t.qua;
      // 11 giây cuối: giữ phim khớp đồng hồ (mở hộp muộn, thẻ ngủ rồi thức, đóng rồi mở lại đều về đúng chỗ)
      if (v && hop.open && !t.qua && t.giay <= 11 && v.readyState >= 1) {
        var cho = DEM + 10 - (MOC - bay) / 1000;
        if (Math.abs(v.currentTime - cho) > 0.6) { v.currentTime = cho; chay(); }
      }
    }
    function mo() {
      if (hop.open) return;
      if (v && !v.getAttribute('src')) v.src = PHIM + ng() + '.mp4';
      if (anh && !anh.getAttribute('src')) anh.src = TRANH;
      ve(); hop.showModal(); if (v) chay();
      try { sessionStorage.setItem(KHOA, '1'); } catch (e) { }
    }
    x.addEventListener('click', function () { hop.close(); });
    hop.addEventListener('click', function (e) { if (e.target === hop) hop.close(); });
    if (v) {
      hop.addEventListener('close', function () { v.pause(); });
      bat.addEventListener('click', function () { var t = tinh(Date.now()); var nhac = window.HUONG_MUSIC; if (nhac && nhac.nhacDangPhat && nhac.nhacDangPhat()) nhac.stopAll(); v.muted = false; v.volume = 1; if (t.giay > 60 || t.qua) v.currentTime = 0; chay(); });
      v.addEventListener('volumechange', function () { bat.hidden = !v.muted; });
    }
    the.addEventListener('click', mo);
    hen = setInterval(ve, 250); ve();
    var mang = navigator.connection || {}, it = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, xem = false;
    try { xem = !!sessionStorage.getItem(KHOA); } catch (e) { }
    if (!(ep || (!xem && !it && !mang.saveData))) return;
    // khách đã bấm, gõ hay cuộn trước khi trang tải xong thì thôi, đừng chen ngang (ví dụ đang «Bay cùng Hương»); thẻ nhỏ vẫn còn đó
    var dangDung = false, SK = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
    function cham() { dangDung = true; }
    SK.forEach(function (k) { window.addEventListener(k, cham, { passive: true }); });
    function tuMo() { if (anh) anh.src = TRANH; setTimeout(function () {
      SK.forEach(function (k) { window.removeEventListener(k, cham); });
      if (ep || (!dangDung && !document.querySelector('dialog[open]'))) mo();
    }, 600); }
    if (document.readyState === 'complete') tuMo(); else window.addEventListener('load', tuMo, { once: true });
  }
  khoiDong();
})();
