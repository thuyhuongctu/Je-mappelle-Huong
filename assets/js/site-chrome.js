/* ============================================================
   KHUNG TRANG DUNG CHUNG - Je m'appelle Huong
   Dung ba thanh phan len moi trang de khong phai chep tay vao tung tep HTML:

     1. Ban do Viet Nam chim  - #vnmark
     2. Ngan keo tien ich "..." - am thanh & tour, dong ho the gioi, chia se
     3. Chan trang dung chung  - .sitefoot
     4. Bao ve anh va video     - chan chuot phai, keo tha, tai video, in trang;
                                  dong dau (c) len anh va video
     5. Menu chung              - .sc-head (03/12/2026), giong nhau tren moi trang

   Chu trong khung nay do JavaScript ve theo thuoc tinh lang cua <html>, khong
   dung cac the .lang-vi/.lang-en cua trang, vi moi trang khai bao bo CSS ngon
   ngu cua rieng no. Khi nguoi doc doi ngon ngu, MutationObserver ve lai.

   Cach dung: them <script src="assets/js/site-chrome.js" defer></script>
   vao cuoi <body>. Tep tu nap assets/css/site-chrome.css.
   Trang muon bo mot phan nao thi dat thuoc tinh tren <html>, vi du
   <html data-chrome="no-foot"> (gia tri: no-menu, no-map, no-util, no-foot,
   no-protect: bo phan 4; cho-in: van cho in trang, nhu cv.html co nut In/PDF).
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var bo = (root.getAttribute('data-chrome') || '').split(/\s+/);
  function tat(x) { return bo.indexOf(x) > -1; }

  function ng() {
    /* Trang mặc định mở ra bằng tiếng Anh, nên khi chưa có thuộc tính lang
       thì rơi về en chứ không phải vi. */
    var l = (root.getAttribute('lang') || 'en').slice(0, 2).toLowerCase();
    return (l === 'en' || l === 'fr') ? l : 'vi';
  }
  /* chon chuoi theo ngon ngu dang hien; thieu tieng Phap thi dung tieng Anh */
  function t(vi, en, fr) {
    var l = ng();
    if (l === 'en') return en;
    if (l === 'fr') return fr || en;
    return vi;
  }

  /* Tu chen CSS cua khung - trang chi can goi mot the <script>. */
  (function () {
    var co = document.querySelector('link[href$="assets/css/site-chrome.css"]');
    if (co) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'assets/css/site-chrome.css';
    document.head.appendChild(l);
  })();

  /* ============================================================
     LÁ CHẮN QUẢNG CÁO (04/12/2026)
     Chị muốn trang có cơ chế chặn quảng cáo, nút quảng bá bị chèn vào trang. Hai lớp:
     1) Thẻ <meta http-equiv="Content-Security-Policy"> ở đầu mỗi trang: trình duyệt chỉ cho
        chạy script, mở khung nhúng và gọi mạng tới các máy chủ trang thật sự dùng
        (GoatCounter, Supabase, Zenodo, World Bank, Google Form, YouTube không cookie).
        Script quảng cáo do mạng, wifi công cộng hay mã lạ chèn vào bị chặn ngay.
        (vanphong.html, trangvien.html có thẻ riêng từ 04/12/2026, chép giống hệt sang bản sinh đôi ở
        kho Research-Office và Le-Domaine-de-Huong: thêm máy chủ mới thì sửa cả hai kho.)
     2) Đoạn dưới đây: theo dõi trang, gỡ khung nhúng lạ, khối quảng cáo quen (adsbygoogle, gpt)
        và nút quảng bá mà tiện ích trình duyệt chèn vào (vd. Jenni AI «Se connecter à Jenni»
        cạnh mã DOI). Khung của tiện ích hữu ích (mật khẩu, dịch, đọc màn hình) để yên.
     Giới hạn: tiện ích trình duyệt chạy với quyền cao hơn trang; trang chỉ gỡ được những gì
     chúng chèn vào trang, không tắt được tiện ích. Gỡ liên tục quá nhiều lần thì dừng lại để
     không giành giật với tiện ích làm nặng máy.
     ============================================================ */
  (function () {
    if (!('MutationObserver' in window)) return;
    try {
      /* Chỉ gỡ khung nhúng qua http(s) tới máy chủ lạ và khung srcdoc (trang không dùng); khung của
         tiện ích trình duyệt (chrome-extension:…, moz-extension:…) như trình quản lý mật khẩu, trình
         dịch, công cụ đọc màn hình thì để yên. Script lạ không gỡ ở đây: một thẻ <script> đã chèn
         vẫn chạy dù bị gỡ, nên việc chặn script là của CSP. */
      var CHO = [location.origin, 'https://www.youtube-nocookie.com'];
      var QUEN = 'ins.adsbygoogle,[id^="google_ads"],[id^="div-gpt-ad"],[data-jenni]';
      var dem = 0, moc = Date.now();
      function goc(src) { try { return new URL(src, location.href).origin; } catch (e) { return ''; } }
      function tenCo(el, chu) {
        var c = ((el.getAttribute && (el.getAttribute('class') || '')) + ' ' + (el.id || '')).toLowerCase();
        return c.indexOf(chu) > -1 || el.tagName.toLowerCase().indexOf(chu) > -1;
      }
      function la(el) {
        if (!el || el.nodeType !== 1) return false;
        var tg = el.tagName;
        if (tg === 'IFRAME') {
          if (el.hasAttribute('srcdoc')) return true;
          var src = el.getAttribute('src') || '';
          if (/^https?:/i.test(src) || src.indexOf('//') === 0) return CHO.indexOf(goc(src)) < 0;
          return false;
        }
        if (tenCo(el, 'jenni')) return true;
        if (el.matches && el.matches(QUEN)) return true;
        // nút nhỏ mới chèn chỉ ghi tên tiện ích quảng bá (không có trong mã trang)
        if ((tg === 'BUTTON' || tg === 'A' || tg === 'DIV' || tg === 'SPAN') && el.children.length <= 3 && !el.querySelector('img,video,canvas') &&
            /\bjenni\b/i.test(el.textContent || '') && (el.textContent || '').length < 80) return true;
        return false;
      }
      function go(el) { if (el.parentNode) el.parentNode.removeChild(el); dem++; }
      function quet(n) {
        if (la(n)) { go(n); return; }
        if (!n.querySelectorAll) return;
        var con = n.querySelectorAll('iframe,' + QUEN + ',[class],[id]');
        for (var k = 0; k < con.length; k++) if (la(con[k])) go(con[k]);
      }
      var ob = new MutationObserver(function (ms) {
        if (Date.now() - moc > 5000) { dem = 0; moc = Date.now(); }
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === 'attributes') { if (la(m.target)) go(m.target); continue; }
          for (var j = 0; j < m.addedNodes.length; j++) quet(m.addedNodes[j]);
        }
        if (dem > 60) ob.disconnect();   // bị chèn lại liên tục: thôi, đừng giành giật làm nặng máy
      });
      // dọn một lượt những gì đã bị chèn trước khi tệp này chạy (tệp nạp kiểu defer)
      var co = document.querySelectorAll('iframe,' + QUEN);
      for (var c = 0; c < co.length; c++) if (la(co[c])) go(co[c]);
      ob.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'srcdoc', 'class', 'id'] });
    } catch (e) { /* trình duyệt cũ: bỏ lá chắn, phần còn lại của khung trang vẫn chạy */ }
  })();

  /* 13/12/2026: đặt lại MỘT LẦN cho khách cũ về giao diện Vũ trụ (bỏ lựa chọn giao diện, Sáng/Tối và bố cục trang chủ
     đã lưu từ trước). Đoạn script đầu mỗi trang làm việc này trước khi vẽ; lặp lại ở đây cho trang chỉ có site-chrome.js
     (trangvien.html). Khóa 'huong_dat_lai' đánh dấu đã làm, nên lựa chọn mới của khách sau đó được giữ như thường. */
  try {
    if (localStorage.getItem('huong_dat_lai') !== '1') {
      localStorage.removeItem('huong_bang_mau'); localStorage.removeItem('huong_theme'); localStorage.removeItem('jshuong_bo_cuc');
      localStorage.setItem('huong_dat_lai', '1');
    }
  } catch (e) {}

  /* Giao diện đổi ở thẻ khác (cùng trang web) thì thẻ này đổi theo, kể cả trang không có ngăn kéo. */
  window.addEventListener('storage', function (e) {
    if (e.key !== 'huong_bang_mau') return;
    apBang(e.newValue);
  });

  /* Năm giao diện (13/12/2026): Vũ trụ (mặc định), Sen đêm, Mekong hoàng hôn (ba giao diện đêm, luôn tối), Aqua 2027, Đất sét.
     Lưu ở 'huong_bang_mau': không có khóa = Vũ trụ; 'sen-dem'; 'mekong'; 'aqua'; 'dat-set'. Đoạn script đầu mỗi trang làm đúng việc này trước khi vẽ. */
  function apBang(b) {
    b = (b === 'aqua' || b === 'dat-set' || b === 'sen-dem' || b === 'mekong') ? b : 'vu-tru';
    var chonSang = null;
    try { chonSang = localStorage.getItem('huong_theme'); } catch (e) {}
    if (b === 'aqua') root.removeAttribute('data-bang-mau'); else root.setAttribute('data-bang-mau', b);
    if (b !== 'aqua' && b !== 'dat-set') { if (chonSang !== 'light') root.setAttribute('data-theme', 'dark'); }   // ba giao diện đêm luôn tối
    else if (!chonSang) root.removeAttribute('data-theme');   // về theo máy khi người xem chưa tự chọn Sáng/Tối
    return b;
  }

  /* nền sao của giao diện Vũ trụ: nạp một lần, tự bật, tắt theo giao diện */
  (function () {
    if (window.nenSao || document.querySelector('script[src*="nen-sao.js"]')) return;
    var me = document.currentScript && document.currentScript.src;
    var sc = document.createElement('script');
    sc.src = me ? me.replace(/site-chrome\.js(\?.*)?$/, 'nen-sao.js') : 'assets/js/nen-sao.js';
    sc.defer = true;
    document.head.appendChild(sc);
  })();

  /* tuyết rơi mùa đông (16/12/2026, như Google Stitch, có nút «Ẩn tuyết»): tệp tự kiểm mùa (1/12–25/12; 26/12–3/1 và Tết Nguyên đán thì nạp pháo hoa) và lựa chọn
     ẩn của khách. Không nạp ở trang 3D toàn màn hình (data-chrome="no-util": trang viên). Tuyết đọng trên nút nhạc. */
  (function () {
    if (tat('no-util') || window.__tuyetRoi || document.querySelector('script[src*="tuyet-roi.js"]')) return;
    var me = document.currentScript && document.currentScript.src;
    var sc = document.createElement('script');
    sc.src = me ? me.replace(/site-chrome\.js(\?.*)?$/, 'tuyet-roi.js') : 'assets/js/tuyet-roi.js';
    sc.defer = true;
    sc.setAttribute('data-dong', '#hm-nut');
    sc.setAttribute('data-vi-tri', 'trai');
    document.head.appendChild(sc);
  })();

  /* danh sach ham ve lai khi doi ngon ngu */
  var veLai = [];

  /* ============================================================
     1. BAN DO VIET NAM CHIM
     Duong bo dat lien, quan dao Hoang Sa va Truong Sa, dao Phu Quoc va
     Con Dao, la co o Lung Cu (cuc Bac) va diem danh dau Can Tho.
     Hinh hoc lay tu ban do nen cua M-AIDA de hai trang cua cung tac gia
     khong ve Viet Nam lech nhau.
     ============================================================ */
  var LH = '<path d="M-2.4 0 L-1.4 -7 H1.4 L2.4 0 Z" fill="none" stroke="currentColor" stroke-width="1"/>' +
    '<line x1="-2.6" y1="0" x2="2.6" y2="0" stroke="currentColor" stroke-width="1"/>' +
    '<rect x="-1.7" y="-9.2" width="3.4" height="2.2" rx="0.6" fill="none" stroke="currentColor" stroke-width="1"/>' +
    '<circle class="lh-light" cx="0" cy="-8.1" r="1.3" fill="#e8483f"/>' +
    '<circle class="lh-halo" cx="0" cy="-8.1" r="4.2" fill="none" stroke="#e8483f" stroke-width="1"/>';

  function veBanDo() {
    if (tat('no-map') || document.getElementById('vnmark')) return;
    var d = document.createElement('div');
    d.id = 'vnmark';
    d.setAttribute('aria-hidden', 'true');

    function ten() {
      var hs = t('Hoàng Sa', 'Hoang Sa', 'Hoang Sa');
      var ts = t('Trường Sa', 'Truong Sa', 'Truong Sa');
      var lc = t('Lũng Cú', 'Lung Cu', 'Lung Cu');
      var ct = t('Cần Thơ', 'Can Tho', 'Can Tho');
      return '<g font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" ' +
        'fill="currentColor" font-size="13" font-style="italic" opacity=".85">' +
        '<text x="330" y="216">' + hs + '</text>' +
        '<text x="404" y="452">' + ts + '</text>' +
        '<text x="124" y="20">' + lc + '</text>' +
        '<text x="136" y="429">' + ct + '</text>' +
        '</g>';
    }

    function svg() {
      return '<svg viewBox="-12 -46 604 664" xmlns="http://www.w3.org/2000/svg" overflow="visible">' +
        '<g fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">' +
        /* duong bo dat lien */
        '<polygon points="108.9,25.2 148.2,39.0 145.3,52.5 158.2,69.0 186.7,80.1 166.7,96.0 158.2,99.0 148.2,102.0 138.2,120.0 126.8,129.0 120.3,156.0 125.4,177.0 142.5,189.0 159.6,210.0 174.4,231.0 192.4,243.0 202.9,258.0 210.9,273.0 216.6,291.0 222.3,312.0 223.7,336.0 220.9,357.0 218.0,378.0 198.1,396.0 183.8,405.0 159.6,415.5 152.5,417.0 146.8,429.0 141.1,441.0 119.7,456.0 95.5,468.0 94.6,454.5 93.5,439.5 101.2,427.5 96.3,415.5 84.1,413.4 101.2,399.0 124.0,397.5 124.8,378.0 140.2,374.4 145.3,363.0 172.4,348.0 169.6,321.0 169.6,294.0 172.4,284.4 173.8,270.0 169.6,249.0 153.9,240.0 134.0,219.0 116.8,198.0 104.0,174.0 72.7,147.0 85.5,137.4 88.3,121.5 81.2,113.4 44.2,99.0 39.9,86.4 18.2,83.4 18.5,54.0 31.3,43.5 52.7,50.4 61.3,42.0 81.2,43.2 95.8,38.4 105.5,32.4 108.9,25.2"/>' +
        /* dao Phu Quoc */
        '<ellipse cx="71.2" cy="419.4" rx="4.5" ry="7"/>' +
        '</g>' +
        '<g fill="currentColor">' +
        /* Con Dao */
        '<circle cx="145.3" cy="465.6" r="1.8"/>' +
        /* quan dao Hoang Sa */
        '<g opacity=".95"><circle cx="287.8" cy="219.0" r="1.5"/><circle cx="299.2" cy="225.0" r="1.5"/><circle cx="307.8" cy="220.5" r="1.5"/><circle cx="319.2" cy="231.0" r="1.5"/><circle cx="299.2" cy="237.0" r="1.5"/><circle cx="290.7" cy="229.5" r="1.5"/><circle cx="312.1" cy="240.0" r="1.5"/></g>' +
        /* quan dao Truong Sa */
        '<g opacity=".95"><circle cx="296.4" cy="384.0" r="1.4"/><circle cx="322.0" cy="402.0" r="1.4"/><circle cx="350.5" cy="393.0" r="1.4"/><circle cx="364.8" cy="414.0" r="1.4"/><circle cx="339.2" cy="432.0" r="1.4"/><circle cx="313.5" cy="438.0" r="1.4"/><circle cx="379.0" cy="429.0" r="1.4"/><circle cx="353.4" cy="462.0" r="1.4"/><circle cx="324.9" cy="474.0" r="1.4"/><circle cx="367.7" cy="489.0" r="1.4"/><circle cx="290.7" cy="420.0" r="1.4"/><circle cx="393.3" cy="447.0" r="1.4"/></g>' +
        '</g>' +
        ten() +
        /* la co o Lung Cu - cuc Bac */
        '<g transform="translate(108.9,25.2)">' +
        '<line x1="0" y1="0" x2="0" y2="-22" stroke="#8a6a4f" stroke-width="1.6"/>' +
        '<rect x="0.8" y="-22" width="17" height="11" rx="1.2" fill="#da251d"/>' +
        '<path fill="#ffce00" d="M9.3 -19.9 10.3 -17.2 13.1 -17.2 10.8 -15.5 11.7 -12.8 9.3 -14.5 6.9 -12.8 7.8 -15.5 5.5 -17.2 8.3 -17.2Z"/>' +
        '</g>' +
        /* Can Tho - noi tac gia song va lam viec */
        '<g transform="translate(122.0,425.1)">' +
        '<path fill="#b8842c" d="M0 -7 1.9 -2.2 7 -2.2 2.9 0.9 4.4 5.8 0 2.8 -4.4 5.8 -2.9 0.9 -7 -2.2 -1.9 -2.2Z"/>' +
        '</g>' +
        /* den bien tren hai quan dao va hai hon dao */
        '<g class="lh" transform="translate(302.1,228.0)">' + LH + '</g>' +
        '<g class="lh" transform="translate(344.8,435.0)">' + LH + '</g>' +
        '<g class="lh" transform="translate(71.2,419.4)">' + LH + '</g>' +
        '<g class="lh" transform="translate(145.3,465.6)">' + LH + '</g>' +
        '</svg>';
    }

    d.innerHTML = svg();
    document.body.appendChild(d);
    veLai.push(function () { d.innerHTML = svg(); });
  }

  /* ============================================================
     2. NGAN KEO TIEN ICH "..."
     ============================================================ */
  var SHARE = [
    ['GitHub', 'https://github.com/thuyhuongctu',
      '<path d="M12 1.8a10.3 10.3 0 00-3.3 20c.6.1.8-.2.8-.5v-2c-2.9.6-3.5-1.2-3.5-1.2-.5-1.2-1.2-1.5-1.2-1.5-1-.6 0-.6 0-.6 1 0 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9a2 2 0 01.7-1.4c-2.3-.2-4.7-1.1-4.7-5.1 0-1.1.4-2 1-2.8-.1-.2-.4-1.3.1-2.7 0 0 .9-.3 2.9 1a9.8 9.8 0 015.1 0c2-1.3 2.9-1 2.9-1 .5 1.4.2 2.5.1 2.7.7.8 1 1.7 1 2.8 0 4-2.4 4.9-4.7 5.1.4.3.7 1 .7 1.9v2.8c0 .3.2.6.8.5A10.3 10.3 0 0012 1.8z"/>'],
    ['X', 'https://twitter.com/intent/tweet?text={T}&url={U}',
      '<path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.4l-5-6.5L6 22H2.9l7.3-8.4L1.6 2H8l4.5 6 5.4-6h1zm-1.1 18h1.7L7 3.9H5.2L17.8 20z"/>'],
    ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u={U}',
      '<path d="M13.5 22v-8.1h2.7l.4-3.1h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4v2.4H7.6v3.1h2.8V22h3.1z"/>'],
    ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url={U}',
      '<path d="M5 3.5a2.5 2.5 0 11-.02 5A2.5 2.5 0 015 3.5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9z"/>'],
    ['Email', 'mailto:?subject={T}&body={U}',
      '<path d="M2 5h20a1 1 0 011 1v12a1 1 0 01-1 1H2a1 1 0 01-1-1V6a1 1 0 011-1zm10 7.2L3.4 7v11h17.2V7L12 12.2zM4.6 7h14.8L12 10.8 4.6 7z"/>']
  ];

  /* Cot moc quoc gia: Dinh Doc Lap cho Viet Nam, thap Eiffel cho Phap. */
  var MOC = {
    vn: '<svg class="lmk" viewBox="0 0 40 28" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M20 1.5v5.5"/><path d="M20 1.5h4.5v2.8H20" fill="currentColor" stroke="none"/><path d="M4 8h32"/><path d="M6 8v5.5M34 8v5.5"/><path d="M9 9.6v3.4M12 9.6v3.4M15 9.6v3.4M18 9.6v3.4M22 9.6v3.4M25 9.6v3.4M28 9.6v3.4M31 9.6v3.4"/><path d="M5.5 13.5h29"/><path d="M8 13.5v6M14 13.5v6M20 13.5v6M26 13.5v6M32 13.5v6"/><path d="M5 19.5h30"/><path d="M3 22.5h34"/><path d="M1.5 25.5h37"/></g></svg>',
    fr: '<svg class="lmk" viewBox="0 0 20 28" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M10 1.5v3"/><path d="M8.9 4.5C8.9 12 6.6 18.5 3 25.5"/><path d="M11.1 4.5C11.1 12 13.4 18.5 17 25.5"/><path d="M7.3 12.5h5.4"/><path d="M5.4 18.5h9.2"/><path d="M3 25.5c2.6-3.4 11.4-3.4 14 0"/></g></svg>'
  };
  var DONGHO = [
    { moc: 'vn', tz: 'Asia/Ho_Chi_Minh', vi: 'Việt Nam', en: 'Vietnam', fr: 'Vietnam' },
    { moc: 'fr', tz: 'Europe/Paris', vi: 'Pháp', en: 'France', fr: 'France' }
  ];

  function veNganKeo() {
    if (tat('no-util') || document.querySelector('.sc-drawer')) return;

    /* Trang chu va vuon so da co san nut "..." - gan noi dung vao menu do,
       khong tao them nut thu hai. Cac trang khac tu dung nut rieng. */
    var menu = document.getElementById('menu');
    var chu = document.querySelector('.topctl') || document.querySelector('.ctl') ||
      document.querySelector('.tools');
    if (!menu && !chu) return;

    var hop = document.createElement('div');
    hop.className = 'sc-drawer' + (menu ? ' sc-inline' : '');
    hop.id = 'sc-drawer';
    if (!menu) hop.hidden = true;

    function noiDung() {
      return '<div class="sc-sec">' +
        '<span class="sc-k" id="sc-gd-k">' + t('Giao diện', 'Theme', 'Thème') + '</span>' +
        '<div class="sc-row sc-bang" role="group" aria-labelledby="sc-gd-k">' +
        '<button type="button" class="sc-mau" data-bang="vu-tru"><i style="background:#0D1119"></i><i style="background:linear-gradient(135deg,#FFBB4A,#FF8FB3)"></i>' + t('Vũ trụ', 'Cosmos', 'Cosmos') + '</button>' +
        '<button type="button" class="sc-mau" data-bang="sen-dem"><i style="background:#16101F"></i><i style="background:#FF6F91"></i>' + t('Sen đêm', 'Lotus night', 'Lotus de nuit') + '</button>' +
        '<button type="button" class="sc-mau" data-bang="mekong"><i style="background:#062A30"></i><i style="background:#FFB347"></i>' + t('Mekong hoàng hôn', 'Mekong sunset', 'Crépuscule du Mékong') + '</button>' +
        '<button type="button" class="sc-mau" data-bang="aqua"><i style="background:#85CED1"></i><i style="background:#0E6A6F"></i>' + t('Aqua 2027', 'Aqua 2027', 'Aqua 2027') + '</button>' +
        '<button type="button" class="sc-mau" data-bang="dat-set"><i style="background:#c45c3a"></i><i style="background:#f3e4da"></i>' + t('Đất sét', 'Clay', 'Argile') + '</button>' +
        '</div>' +
        '<p class="sc-note">' + t('Vũ trụ là giao diện mặc định; Vũ trụ, Sen đêm và Mekong hoàng hôn luôn nền tối; Aqua Splash là màu của năm 2027; Đất sét là giao diện cũ.', 'Cosmos is the default look; Cosmos, Lotus night and Mekong sunset are always dark; Aqua Splash is the 2027 colour of the year; Clay is the original look.', 'Cosmos est l’apparence par défaut ; Cosmos, Lotus de nuit et Crépuscule du Mékong sont toujours sombres ; Aqua Splash est la couleur 2027 ; Argile est l’apparence d’origine.') + '</p>' +
        '</div>' +
        '<div class="sc-sec">' +
        '<span class="sc-k">' + t('Âm thanh &amp; tour', 'Audio &amp; guided tour', 'Audio &amp; visite guidée') + '</span>' +
        '<div class="sc-row">' +
        '<button type="button" class="sc-btn" id="sc-nhac" title="' + t('Mở bảng nhạc', 'Open the music panel', 'Ouvrir le panneau musique') + '" aria-label="' + t('Mở bảng nhạc', 'Open the music panel', 'Ouvrir le panneau musique') + '">&#9834;</button>' +
        '<a class="sc-btn" href="trangvien.html" title="' + t('Tham quan trang viên có lời dẫn', 'Guided tour of the estate', 'Visite guidée du domaine') + '" aria-label="' + t('Tham quan trang viên có lời dẫn', 'Guided tour of the estate', 'Visite guidée du domaine') + '">&#127911;</a>' +
        '</div>' +
        '<p class="sc-note">' + t('Nhạc chỉ phát khi bạn bấm.', 'Music plays only when you press.', 'La musique ne démarre que sur votre clic.') + '</p>' +
        '</div>' +
        '<div class="sc-sec">' +
        '<span class="sc-k">' + t('Đồng hồ thế giới', 'World clocks', 'Horloges du monde') + '</span>' +
        '<div class="sc-clocks" id="sc-clocks"></div>' +
        '</div>' +
        '<div class="sc-sec">' +
        '<span class="sc-k">' + t('Chia sẻ', 'Share', 'Partager') + '</span>' +
        '<div class="sc-share">' + nutChiaSe() + '</div>' +
        '</div>';
    }

    function nutChiaSe() {
      var u = encodeURIComponent(location.href.split('#')[0]);
      var ti = encodeURIComponent(document.title || 'Je m\'appelle Hương');
      return SHARE.map(function (s) {
        var href = s[1].replace('{U}', u).replace('{T}', ti);
        return '<a class="sc-sh" href="' + href + '"' +
          (href.indexOf('mailto:') === 0 ? '' : ' target="_blank" rel="noopener"') +
          ' aria-label="' + s[0] + '" title="' + s[0] + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true">' + s[2] + '</svg></a>';
      }).join('');
    }

    /* Giao diện: Vũ trụ (mặc định), Aqua 2027 hoặc Đất sét. Lưu 'huong_bang_mau'; đoạn script đầu
       mỗi trang đọc khóa này trước khi vẽ (xem assets/css/bang-mau.css). */
    function bangMau() { try { var v = localStorage.getItem('huong_bang_mau'); return v === 'dat-set' || v === 'aqua' || v === 'sen-dem' || v === 'mekong' ? v : 'vu-tru'; } catch (e) { return 'vu-tru'; } }
    function datBang(b) {
      /* Người xem bấm chọn một giao diện đêm (Vũ trụ, Sen đêm, Mekong) nghĩa là muốn thấy đúng giao diện ấy:
         bỏ lựa chọn «Sáng» đã lưu từ trước, nếu có. Không làm vậy thì trang vẫn sáng như Aqua và trông như
         nút chọn giao diện bị hỏng (13/12/2026). Nút «Sáng / Tối» vẫn dùng được sau đó. */
      if (b !== 'aqua' && b !== 'dat-set') { try { if (localStorage.getItem('huong_theme') === 'light') localStorage.removeItem('huong_theme'); } catch (e) {} }
      b = apBang(b);
      try { if (b === 'vu-tru') localStorage.removeItem('huong_bang_mau'); else localStorage.setItem('huong_bang_mau', b); } catch (e) {}
      danhDauBang();
    }
    function danhDauBang() {
      var a = root.getAttribute('data-bang-mau'), b = a === 'dat-set' || a === 'vu-tru' || a === 'sen-dem' || a === 'mekong' ? a : 'aqua';
      [].forEach.call(hop.querySelectorAll('.sc-mau'), function (n) {
        n.setAttribute('aria-pressed', String(n.getAttribute('data-bang') === b));
      });
    }
    apBang(bangMau());
    window.addEventListener('storage', function (e) { if (e.key === 'huong_bang_mau') danhDauBang(); });

    function noiDay() {
      hop.innerHTML = noiDung();
      [].forEach.call(hop.querySelectorAll('.sc-mau'), function (n) {
        n.addEventListener('click', function () { datBang(n.getAttribute('data-bang')); });
      });
      danhDauBang();
      var nn = document.getElementById('sc-nhac');
      if (nn) nn.addEventListener('click', function () {
        /* assets/js/music.js dung nut nhac noi #hm-nut; bam ho nguoi doc. */
        var hm = document.getElementById('hm-nut');
        if (hm) { hm.click(); hm.scrollIntoView({ block: 'nearest' }); return; }
        /* Trang khong nap music.js thi dua sang trang Am nhac, dung de nut bam ma im lang. */
        location.href = 'music.html';
      });
      veDongHo();
    }

    if (menu) {
      menu.appendChild(hop);
    } else {
      chu.classList.add('sc-host');
      var nut = document.createElement('button');
      nut.type = 'button';
      nut.className = 'sc-more';
      nut.id = 'sc-more';
      nut.setAttribute('aria-expanded', 'false');
      nut.setAttribute('aria-controls', 'sc-drawer');
      nut.innerHTML = '&#8943;';
      function nhan() {
        var s = t('Giao diện, nhạc, tour, đồng hồ, chia sẻ', 'Theme, music, tour, clocks, share', 'Thème, musique, visite, horloges, partage');
        nut.title = s; nut.setAttribute('aria-label', s);
      }
      nhan();
      veLai.push(nhan);
      nut.addEventListener('click', function () {
        var mo = hop.hidden;
        hop.hidden = !mo;
        nut.setAttribute('aria-expanded', String(mo));
      });
      document.addEventListener('click', function (e) {
        if (hop.hidden) return;
        if (chu.contains(e.target)) return;
        hop.hidden = true;
        nut.setAttribute('aria-expanded', 'false');
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !hop.hidden) {
          hop.hidden = true;
          nut.setAttribute('aria-expanded', 'false');
          nut.focus();
        }
      });
      chu.appendChild(nut);
      chu.appendChild(hop);
    }

    noiDay();
    veLai.push(noiDay);
  }

  /* dong ho chay that - gio dia phuong cua tung noi */
  function veDongHo() {
    var box = document.getElementById('sc-clocks');
    if (!box) return;
    var l = ng();
    box.innerHTML = DONGHO.map(function (z) {
      return '<span class="sc-ck" data-tz="' + z.tz + '">' + MOC[z.moc] +
        '<span class="ckt"><span class="cty">' + z[l] + '</span><span class="tm"></span></span>' +
        '<span class="dt"></span></span>';
    }).join('');
    nhipDongHo();
  }

  function muiGio(loc, tz, now) {
    try {
      var p = new Intl.DateTimeFormat(loc, { timeZone: tz, timeZoneName: 'shortOffset' }).formatToParts(now);
      for (var i = 0; i < p.length; i++) if (p[i].type === 'timeZoneName') return p[i].value;
    } catch (e) { }
    return '';
  }

  function nhipDongHo() {
    var box = document.getElementById('sc-clocks');
    if (!box) return;
    var l = ng();
    var loc = l === 'vi' ? 'vi-VN' : (l === 'fr' ? 'fr-FR' : 'en-GB');
    var now = new Date();
    [].slice.call(box.querySelectorAll('.sc-ck')).forEach(function (c) {
      var tz = c.getAttribute('data-tz');
      try {
        c.querySelector('.tm').textContent =
          new Intl.DateTimeFormat(loc, { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz }).format(now);
        var off = muiGio(loc, tz, now);
        c.querySelector('.dt').textContent =
          new Intl.DateTimeFormat(loc, { day: '2-digit', month: '2-digit', timeZone: tz }).format(now) +
          (off ? ' · ' + off : '');
      } catch (e) { }
    });
  }

  /* ============================================================
     3. CHAN TRANG DUNG CHUNG
     ============================================================ */
  function veChanTrang() {
    if (tat('no-foot') || document.querySelector('.sitefoot')) return;

    var f = document.createElement('footer');
    f.className = 'sitefoot';

    function noiDung() {
      var nam = new Date().getFullYear();
      return '<div class="sf-in">' +
        '<div class="sf-grid">' +

        '<div>' +
        '<a class="sf-mark" href="index.html">' +
        '<span>Je m\'appelle Hương<br>' + t('Giảng viên &amp; Nhà nghiên cứu', 'Lecturer &amp; Researcher', 'Enseignante &amp; Chercheuse') + '</span></a>' +
        '<p class="sf-tag">' + t('Nghiên cứu, giảng dạy và sáng tạo cùng AI.', 'Research, teaching and creativity with AI.', 'Recherche, enseignement et création avec l\u2019IA.') + '</p>' +
        '<div class="sf-slogan">' +
        '<svg class="rose" viewBox="0 0 40 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="20" cy="14.6" r="7.4"/><circle cx="20" cy="14.6" r="4.2"/>' +
        '<path d="M20 12.6c-1.3 0-2.3.8-2.3 2s1 2 2.3 2"/><path d="M20 21.4V42"/>' +
        '<path d="M20 30.4c-4.2-1.2-6-4.4-9.4-4.4 1.2 4.4 4.4 6.4 9.4 6.4z"/>' +
        '<path d="M20 36.4c4.2-1.2 6-4.4 9.4-4.4-1.2 4.4-4.4 6.4-9.4 6.4z"/></g></svg>' +
        '<span class="sl">La vie en rose</span></div>' +
        '<div class="sf-card">' +
        '<img src="assets/img/huong-ai-chan-dung-v2.webp" width="360" height="360" loading="lazy" decoding="async" alt="" onerror="this.style.display=\'none\'">' +
        '<div>' +
        '<div class="an">' + t('Đỗ Thùy Hương', 'Do Thuy Huong', 'Do Thuy Huong') + '</div>' +
        '<div class="ar">' + t('Giảng viên &amp; Nhà nghiên cứu', 'Lecturer &amp; Researcher', 'Enseignante &amp; Chercheuse') + '</div>' +
        '<div class="ao"><a href="https://orcid.org/0000-0002-7711-2487" target="_blank" rel="noopener">ORCID 0000-0002-7711-2487</a></div>' +
        '<div class="ao"><a href="mailto:thuyhuongctu@gmail.com">thuyhuongctu@gmail.com</a></div>' +
        '</div></div>' +
        '</div>' +

        '<div class="sf-cols">' +
        '<div class="sf-col"><div class="sf-ch">' + t('Học thuật', 'Academic', 'Académique') + '</div>' +
        '<div><a href="index.html">' + t('Trang chủ', 'Home', 'Accueil') + '</a></div>' +
        '<div><a href="publications.html">' + t('Công bố', 'Publications', 'Publications') + '</a></div>' +
        '<div><a href="cv.html">CV</a></div>' +
        '<div><a href="tin-tuc.html">' + t('Tin tức', 'News', 'Actualités') + '</a></div>' +
        '<div><a href="blog.html">Blog</a></div>' +
        '<div><a href="hop-tac.html">' + t('Hợp tác &amp; dịch vụ', 'Workshops &amp; services', 'Ateliers &amp; services') + '</a></div>' +
        '<div><a href="lien-he.html">' + t('Liên hệ', 'Contact', 'Contact') + '</a></div></div>' +

        '<div class="sf-col"><div class="sf-ch">' + t('Khu vườn', 'The garden', 'Le jardin') + '</div>' +
        '<div><a href="garden.html">' + t('Vườn số', 'Digital garden', 'Jardin numérique') + '</a></div>' +
        '<div><a href="trangvien.html">' + t('Trang viên 3D', '3D estate', 'Domaine 3D') + '</a></div>' +
        '<div><a href="music.html">' + t('Âm nhạc', 'Music', 'Musique') + '</a></div>' +
        '<div><a href="so-luu-niem.html">' + t('Sổ lưu niệm', 'Guest book', 'Livre d\u2019or') + '</a></div></div>' +

        '<div class="sf-col"><div class="sf-ch">' + t('Hồ sơ', 'Profiles', 'Profils') + '</div>' +
        '<div><a href="https://scholar.google.com/citations?user=jSvAVnsAAAAJ" target="_blank" rel="noopener">Google Scholar</a></div>' +
        '<div><a href="https://www.researchgate.net/profile/Do-Thuy-Huong" target="_blank" rel="noopener">ResearchGate</a></div>' +
        '<div><a href="https://osf.io/m25qs/" target="_blank" rel="noopener">OSF</a></div>' +
        '<div><a href="https://github.com/thuyhuongctu" target="_blank" rel="noopener">GitHub</a></div>' +
        '<div><a href="https://www.youtube.com/channel/UCNt0O_5hQ5nxsSGeTfRFAgA" target="_blank" rel="noopener">YouTube</a></div></div>' +

        /* 31/12/2026 (chị: đưa mục Tiện ích ra chân trang cho dễ tìm, gộp kiểm tra văn bản ký số vào đó).
           Công cụ của nơi khác, chỉ liên kết, không nhúng; giới thiệu đầy đủ ở apps.html#tien-ich. */
        '<div class="sf-col"><div class="sf-ch">' + t('Tiện ích', 'Utilities', 'Outils') + '</div>' +
        '<div><a href="apps.html#tien-ich">' + t('Mọi tiện ích', 'All utilities', 'Tous les outils') + '</a></div>' +
        '<div><a href="https://edufind.isavn.edu.vn/" target="_blank" rel="noopener">' + t('Tra cứu tạp chí', 'Journal lookup', 'Recherche de revues') + '</a></div>' +
        '<div><a href="https://neac.gov.vn/vi" target="_blank" rel="noopener">' + t('Kiểm tra ký số', 'Verify e-signatures', 'Vérifier une signature') + '</a></div></div>' +

        '<div class="sf-col"><div class="sf-ch">' + t('Dự án', 'Projects', 'Projets') + '</div>' +
        '<div><a href="apps.html">' + t('Mọi ứng dụng', 'All apps', 'Toutes les applications') + '</a></div>' +
        '<div><a href="https://maida.jemappellehuong.com/" target="_blank" rel="noopener">M-AIDA</a></div>' +
        '<div><a href="https://bizonland.com/" target="_blank" rel="noopener">BizOn</a></div>' +
        '<div><a href="https://enquiz.bizonland.com/" target="_blank" rel="noopener">EnQuiz</a></div>' +
        '<div><a href="https://gravity.bizonland.com/" target="_blank" rel="noopener">Gravity Lab</a></div>' +
        '<div><a href="https://bizonland.com/app/aibis.html" target="_blank" rel="noopener">AIBIS Global Market Engine</a></div>' +
        '<div><a href="https://comdraft.jemappellehuong.com/" target="_blank" rel="noopener">ComDraft</a></div>' +
        '<div><a href="https://bizonland.com/cham/" target="_blank" rel="noopener">CHAM Homestay</a></div>' +
        '<div><a href="https://wct.jemappellehuong.com/" target="_blank" rel="noopener">We Create Tomorrow</a></div>' +
        '<div><a href="https://chansonia.jemappellehuong.com/" target="_blank" rel="noopener">Chansonia</a></div>' +
        '<div><a href="https://games.jemappellehuong.com/" target="_blank" rel="noopener">Su Viet Games</a></div>' +
        '<div><a href="https://bizonland.com/ho-chieu-sau-rieng.html" target="_blank" rel="noopener">Durian Passport</a></div>' +
        '<div><a href="https://bizonland.com/xuong-nhan-hieu/" target="_blank" rel="noopener">Local Specialty Brand Lab</a></div>' +
        '<div><a href="https://bureau.jemappellehuong.com/" target="_blank" rel="noopener">Le Bureau de Huong</a></div>' +
        '<div><a href="https://domaine.jemappellehuong.com/" target="_blank" rel="noopener">Le Domaine de Huong</a></div></div>' +
        '</div>' +

        '</div>' +
        '<div class="sf-rule"></div>' +
        '<div class="sf-fine"><div class="sf-row">' +
        '<span>© ' + nam + ' ' + t('Đỗ Thùy Hương · Cần Thơ, Việt Nam', 'Do Thuy Huong · Can Tho, Vietnam', 'Do Thuy Huong · Cần Thơ, Vietnam') + '</span>' +
        '<span>' + t('HTML/CSS/JS thuần · PWA chạy offline', 'Plain HTML/CSS/JS · offline-capable PWA', 'HTML/CSS/JS · PWA hors ligne') + '</span>' +
        /* 03/12/2026: hai trang nền theo chuẩn trang quốc tế */
        '<span><a href="chinh-sach-rieng-tu.html">' + t('Chính sách riêng tư', 'Privacy', 'Confidentialité') + '</a> · ' +
        '<a href="tiep-can.html">' + t('Tiếp cận', 'Accessibility', 'Accessibilité') + '</a></span>' +
        /* DOI khái niệm của chính trang này (mọi phiên bản), không phải của một bản
           phát hành lẻ. Trước đây chỉ có trong README và CITATION.cff, tức là
           người đọc trang không thấy đường nào để trích dẫn. */
        '<span>' + t('Trích dẫn trang: ', 'Cite this site: ', 'Citer ce site : ') + '<a href="https://doi.org/10.5281/zenodo.22003853" target="_blank" rel="noopener">DOI 10.5281/zenodo.22003853</a></span>' +
        '</div>' +
        /* Trang la PWA: service worker tra ban DA LUU truoc roi moi ra mang, nen
           khach cu van doc duoc khi mat mang - nhung cung co the dang xem ban cu
           ma khong hay. Nut nay xoa bo nho dem, go dang ky service worker, roi
           tai lai. Dat o chan trang vi day la cho ghi chu ky thuat, khong chen
           vao noi dung. */
        '<div class="sf-moi">' +
        '<button type="button" class="sf-nut-moi">' +
        '<svg class="sf-xoay" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.65 2.35A7.95 7.95 0 0 0 8 0C3.58 0 0 3.58 0 8s3.58 8 8 8c3.73 0 6.84-2.55 7.73-6h-2.08A6 6 0 1 1 8 2c1.66 0 3.14.69 4.22 1.78L9 7h7V0l-2.35 2.35z"/></svg>' +
        '<span class="sf-nhan">' + t('Lấy bản mới nhất', 'Get the latest version', 'Obtenir la dernière version') + '</span>' +
        '</button>' +
        '<span class="sf-moi-ghi">' + t(
          'Trang giữ sẵn một bản để đọc được khi mất mạng. Bấm nút này nếu ngờ mình đang xem bản cũ.',
          'The site keeps a copy so it works offline. Use this if you suspect you are seeing an old version.',
          'Le site garde une copie pour fonctionner hors ligne. Utilisez ceci si vous pensez voir une ancienne version.') +
        '</span></div>' +
        '</div>';
    }

    f.innerHTML = noiDung();
    document.body.appendChild(f);
    veLai.push(function () { f.innerHTML = noiDung(); });

    /* Gan tren CHINH f, khong gan tren nut: doi ngon ngu thi noiDung() ve lai
       innerHTML va moi nut ben trong bi thay moi, con f thi khong - nen trinh
       uy quyen la cach duy nhat song sot qua lan ve lai. */
    f.addEventListener('click', function (e) {
      var nut = e.target && e.target.closest ? e.target.closest('.sf-nut-moi') : null;
      if (!nut || nut.disabled) return;
      nut.disabled = true;
      nut.classList.add('dang');
      var nhan = nut.querySelector('.sf-nhan');
      if (nhan) nhan.textContent = t('Đang lấy bản mới…', 'Fetching the latest…', 'Récupération…');

      var roi = false;
      function taiLai() { if (roi) return; roi = true; location.reload(); }

      var viec = [];
      try {
        if (window.caches && caches.keys) {
          viec.push(caches.keys().then(function (ks) {
            return Promise.all(ks.map(function (k) { return caches.delete(k); }));
          }));
        }
        if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
          viec.push(navigator.serviceWorker.getRegistrations().then(function (rs) {
            return Promise.all(rs.map(function (r) { return r.unregister(); }));
          }));
        }
      } catch (err) { /* ngu canh khong an toan hoac trinh duyet cu: cu tai lai */ }

      /* Tai lai du mot viec nao do treo: tham nhat van con la lan tai lai thuong. */
      setTimeout(taiLai, 4000);
      if (!viec.length) return taiLai();
      Promise.all(viec).then(taiLai, taiLai);
    });
  }

  /* ---------- 4. bao ve anh va video ----------
     Trinh duyet khong cho trang nao chan phim chup man hinh hay cong cu quay
     man hinh cua may: phan nay chi lam kho viec luu anh/video thong thuong.
     Chu tren trang van boi chon duoc, de nguoi doc chep trich dan va DOI.
     Chan chuot phai chi tren anh/video, khong tren canvas: trang vien 3D can
     chuot phai de xoay may quay.
     Dau (c) dong len anh da BO ngay 20/10: no nam de len goc tren phai cua
     MOI anh lon, ke ca anh hero ngay tren ten tac gia o trang chu. */
  function laMedia(el) { return el && el.closest && el.closest('img,video,picture'); }
  function baoVe(goc) {
    var ds = goc.querySelectorAll ? goc.querySelectorAll('img,video') : [];
    for (var i = 0; i < ds.length; i++) {
      var el = ds[i];
      if (el.bvChan) continue;
      el.bvChan = true;
      el.setAttribute('draggable', 'false');
      if (el.tagName === 'VIDEO') {
        el.setAttribute('controlslist', 'nodownload noremoteplayback');
        el.disablePictureInPicture = true;
      }
    }
  }
  function veBaoVe() {
    if (!tat('cho-in')) root.classList.add('bv-khong-in');
    document.addEventListener('contextmenu', function (e) { if (laMedia(e.target)) e.preventDefault(); });
    document.addEventListener('dragstart', function (e) { if (laMedia(e.target)) e.preventDefault(); });
    baoVe(document);
    /* nam mo-dun tro choi va bang noi dung tu gan anh/video luc chay */
    if ('MutationObserver' in window) {
      var cho = false;
      new MutationObserver(function () {
        if (cho) return; cho = true;
        requestAnimationFrame(function () { cho = false; baoVe(document); });
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  /* ============================================================
     5. MENU CHUNG (03/12/2026)
     Mot thanh menu giong nhau tren moi trang, kieu trang giang vien dai hoc
     quoc te: Gioi thieu, Nghien cuu, Cong bo, Giang day, Du an, Blog, nhom
     "Sang tao" mo ra danh sach; ben phai nut CV va Lien he.
     Nut ngon ngu / sang-toi cua tung trang (.ctl, .topctl) duoc CHUYEN vao
     thanh nay (giu nguyen su kien), menu "..." (#menu) cua trang chu cung vay.
     Thanh cu (.dmnav, .brandmini, header.top) an di bang lop sc-co-menu.
     Trang 3D toan man (trang vien) dat data-chrome="no-menu".
     ============================================================ */
  var TRANG = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (TRANG.indexOf('.') < 0) TRANG += '.html';   // Pages phục vụ cả /blog lẫn /blog.html
  function laTrang(href) { return href.split('#')[0].toLowerCase() === TRANG; }
  function veMenu() {
    if (tat('no-menu') || document.getElementById('sc-head')) return;
    var h = document.createElement('header');
    h.className = 'sc-head'; h.id = 'sc-head';
    var MUC = [
      ['index.html#about', 'Giới thiệu', 'About', 'À propos'],
      { id: 'sch-nc', ten: ['Nghiên cứu', 'Research', 'Recherche'], muc: [
        ['index.html#research', 'Hướng nghiên cứu', 'Research themes', 'Axes de recherche', 'Câu hỏi, dữ liệu, kết quả', 'Questions, data, findings', 'Questions, données, résultats'],
        ['publications.html', 'Công bố', 'Publications', 'Publications', 'Bài báo, dữ liệu, phần mềm', 'Papers, data, software', 'Articles, données, logiciels']
      ] },
      ['index.html#teaching', 'Giảng dạy', 'Teaching', 'Enseignement'],
      ['apps.html', 'Dự án', 'Projects', 'Projets'],
      { id: 'sch-tb', ten: ['Tin &amp; Blog', 'News &amp; Blog', 'Actus &amp; Blog'], muc: [
        ['tin-tuc.html', 'Tin tức', 'News', 'Actualités', 'Việc mới, theo ngày', 'What is new, by date', 'Les nouveautés, par date'],
        ['blog.html', 'Blog', 'Blog', 'Blog', 'Bài viết dài hơn', 'Longer reads', 'Articles plus longs']
      ] }
    ];   // 29/12/2026: gom Nghiên cứu + Công bố, Tin tức + Blog thành hai nhóm, thanh menu còn sáu mục
    var SANG_TAO = [
      ['garden.html', 'Vườn số', 'Digital garden', 'Jardin numérique', 'Lối vào mọi trò chơi và sáng tác', 'Entry to every game and creation', 'Entrée vers jeux et créations'],
      ['trangvien.html', 'Trang viên 3D', '3D estate', 'Domaine 3D', 'Đi bộ qua tám khu', 'Walk through eight areas', 'Promenade en huit zones'],
      ['music.html', 'Âm nhạc', 'Music', 'Musique', 'Album và bài hát', 'Albums and songs', 'Albums et chansons'],
      ['journey.html', 'Hành trình', 'Journey', 'Parcours', 'Chặng đường nghiên cứu', 'The research path', 'Le parcours de recherche'],
      ['so-luu-niem.html', 'Sổ lưu niệm', 'Guestbook', 'Livre d’or', 'Lời nhắn của khách', 'Notes from visitors', 'Mots des visiteurs']
    ];
    function duong(h) { return (TRANG === 'index.html' && h.indexOf('index.html#') === 0) ? h.slice(10) : h; }   // trên trang chủ: #about, không tải lại trang
    function lk(m, cls) {
      var on = laTrang(m[0]) && m[0].indexOf('#') < 0;
      return '<a href="' + duong(m[0]) + '"' + (cls ? ' class="' + cls + '"' : '') + (on ? ' aria-current="page"' : '') + '>' + t(m[1], m[2], m[3]) + '</a>';
    }
    // một nhóm mở ra danh sách; g = { id, ten: [vi, en, fr], muc: [[href, vi, en, fr, mô tả vi, en, fr], …] }
    function nhom(g) {
      var on = g.muc.some(function (m) { return laTrang(m[0]) && m[0].indexOf('#') < 0; });
      return '<li class="sch-grp"><button type="button" class="sch-mo' + (on ? ' on' : '') + '" aria-expanded="false" aria-controls="' + g.id + '">' +
        t(g.ten[0], g.ten[1], g.ten[2]) + ' <span aria-hidden="true">▾</span></button>' +
        '<ul class="sch-sub" id="' + g.id + '" hidden>' +
        g.muc.map(function (m) {
          var dang = laTrang(m[0]) && m[0].indexOf('#') < 0;
          return '<li><a href="' + duong(m[0]) + '"' + (dang ? ' aria-current="page"' : '') + '><b>' + t(m[1], m[2], m[3]) + '</b><small>' + t(m[4], m[5], m[6]) + '</small></a></li>';
        }).join('') + '</ul></li>';
    }
    function noiDung() {
      return '<div class="sch-in">' +
        '<a class="sch-mark" href="index.html" aria-label="' + t('Je m\'appelle Hương: về trang chủ', 'Je m\'appelle Hương: home', 'Je m\'appelle Hương : accueil') + '"><img src="assets/img/logo-huong-144.webp" alt="" width="34" height="34" onerror="this.style.display=\'none\'">' +
        '<span><b>Je m\'appelle Hương</b><small>' + t('Giảng viên &amp; Nhà nghiên cứu', 'Lecturer &amp; Researcher', 'Enseignante &amp; Chercheuse') + '</small></span></a>' +
        '<nav class="sch-nav" id="sch-nav" aria-label="' + t('Mục chính', 'Main', 'Principal') + '"><ul>' +
        MUC.map(function (m) { return m.muc ? nhom(m) : '<li>' + lk(m) + '</li>'; }).join('') +
        nhom({ id: 'sch-st', ten: ['Sáng tạo', 'Creative', 'Création'], muc: SANG_TAO }) +
        '<li class="sch-chi-dt">' + lk(['cv.html', 'CV', 'CV', 'CV']) + '</li>' +
        '<li class="sch-chi-dt">' + lk(['hop-tac.html', 'Hợp tác &amp; dịch vụ', 'Workshops &amp; services', 'Ateliers &amp; services']) + '</li>' +
        '<li class="sch-chi-dt">' + lk(['lien-he.html', 'Liên hệ', 'Contact', 'Contact']) + '</li>' +
        '</ul></nav>' +
        '<div class="sch-act">' + lk(['cv.html', 'CV', 'CV', 'CV'], 'sch-cv') + lk(['lien-he.html', 'Liên hệ', 'Contact', 'Contact'], 'sch-lh') +
        '<span class="sch-ctl"></span>' +
        '<button type="button" class="sch-burger" aria-expanded="false" aria-controls="sch-nav" aria-label="' + t('Mở menu', 'Open menu', 'Ouvrir le menu') + '"><span></span><span></span><span></span></button>' +
        '</div></div>';
    }
    h.innerHTML = noiDung();
    // Chen sau cac lien ket "toi noi dung" o dau body
    var dau = document.body.firstElementChild;
    while (dau && dau.tagName === 'A' && /skip/.test(dau.className)) dau = dau.nextElementSibling;
    document.body.insertBefore(h, dau);
    root.classList.add('sc-co-menu');

    // Chuyen nut ngon ngu / sang-toi cua trang vao thanh menu
    var ctl = document.querySelector('header.top .ctl') || document.querySelector('.topctl');
    if (!ctl) {   // audio.html: .langtog (và nút làm mới) đứng riêng ngay dưới body
      var le = [].slice.call(document.querySelectorAll('body > .langtog, body > .toprefresh'));
      if (le.length) { ctl = document.createElement('span'); ctl.className = 'topctl'; le.forEach(function (x) { ctl.appendChild(x); }); }
    }
    function datCtl() { var o = h.querySelector('.sch-ctl'); if (ctl && o && ctl.parentNode !== o) o.appendChild(ctl); }
    var menuCu = document.querySelector('header.top #menu');
    function datMenuCu() { if (menuCu && menuCu.parentNode !== h) h.appendChild(menuCu); }
    datCtl(); datMenuCu();

    // màn hẹp (≤ 1320 px): bảng ☰ bày sẵn mọi nhóm, nút nhóm chỉ là nhãn, nên không nhận Tab và không báo «đang đóng»
    var hep = window.matchMedia ? window.matchMedia('(max-width:1320px)') : { matches: false };
    function trangThaiNhom() {
      h.querySelectorAll('.sch-mo').forEach(function (mo) {
        mo.setAttribute('aria-expanded', String(!!hep.matches));
        if (hep.matches) mo.setAttribute('tabindex', '-1'); else mo.removeAttribute('tabindex');
        var sub = document.getElementById(mo.getAttribute('aria-controls')); if (sub) sub.hidden = !hep.matches;
      });
    }
    if (hep.addEventListener) hep.addEventListener('change', function () { dongHet(); trangThaiNhom(); });
    function dongNhom(tru) {
      if (hep.matches) return;
      h.querySelectorAll('.sch-mo').forEach(function (mo) {
        if (mo === tru) return;
        mo.setAttribute('aria-expanded', 'false'); var sub = document.getElementById(mo.getAttribute('aria-controls')); if (sub) sub.hidden = true;
      });
    }
    function dongHet() {
      var bg = h.querySelector('.sch-burger');
      dongNhom();
      h.classList.remove('mo'); if (bg) bg.setAttribute('aria-expanded', 'false');
    }
    // một lần cho cả trang (không gắn lại mỗi lần đổi ngôn ngữ)
    document.addEventListener('click', function (e) { if (!h.contains(e.target)) dongHet(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dongHet(); });
    function ganSuKien() {
      var bg = h.querySelector('.sch-burger');
      trangThaiNhom();
      h.querySelectorAll('.sch-mo').forEach(function (mo) {
        mo.addEventListener('click', function (e) {
          e.stopPropagation(); if (hep.matches) return; dongNhom(mo);
          var m = mo.getAttribute('aria-expanded') !== 'true', sub = document.getElementById(mo.getAttribute('aria-controls'));
          mo.setAttribute('aria-expanded', String(m)); if (sub) sub.hidden = !m;
        });
      });
      if (bg) bg.addEventListener('click', function (e) { e.stopPropagation(); var m = !h.classList.contains('mo'); h.classList.toggle('mo', m); bg.setAttribute('aria-expanded', String(m)); });
      h.querySelectorAll('.sch-nav a').forEach(function (a) { a.addEventListener('click', dongHet); });
    }
    ganSuKien();
    veLai.push(function () {
      // vẽ lại chữ theo ngôn ngữ mới; nút đang được chọn (thường là nút VI/EN vừa bấm) giữ nguyên focus
      var dangChon = document.activeElement;
      var o = h.querySelector('.sch-ctl'); if (ctl && o && ctl.parentNode === o) o.removeChild(ctl);
      var m = menuCu && menuCu.parentNode === h ? h.removeChild(menuCu) : null;
      h.innerHTML = noiDung(); datCtl(); if (m) h.appendChild(m); ganSuKien();
      if (dangChon && dangChon !== document.body && dangChon.isConnected && document.activeElement !== dangChon) { try { dangChon.focus({ preventScroll: true }); } catch (e) { } }
    });
  }

  /* ============================================================
     6. DI TIEP (16/12/2026)
     Cuoi moi trang, ngay tren chan trang: ba the co anh dan sang ba noi
     lien quan, de khach doc xong mot trang biet di dau tiep thay vi quay
     lai menu. Ban do lien quan nam o DI_TIEP; trang khong co trong bang
     (trang chu, trang vien, 404, chinh sach...) thi khong ve. Tat bang
     data-chrome="no-next". Anh la ban nho 16:9 (480x270, tu 31/12/2026 la 640x360) trong assets/img/di-tiep/;
     dien thoai cat con gan vuong o giua, nen nhan vat phai dung giua anh
     (anh dung = nhan vat tach nen, ve "vua khung" tren nen mau).
     ============================================================ */
  var NOI = {
    'publications.html': { nhom: ['Học thuật', 'Academic', 'Recherche'], ten: ['Công bố khoa học', 'Publications', 'Publications'], mo: ['Bài báo, chương sách, dữ liệu có DOI', 'Papers, chapters and data with DOIs', 'Articles, chapitres et données avec DOI'], anh: 'assets/img/di-tiep/cong-bo-640-v2.webp' },
    'cv.html': { nhom: ['Học thuật', 'Academic', 'Recherche'], ten: ['CV', 'CV', 'CV'], mo: ['Học vấn, giảng dạy, kinh nghiệm', 'Education, teaching, experience', 'Formation, enseignement, expérience'], anh: 'assets/img/huong-ai-chan-dung-v2.webp', vua: 1 },
    'blog.html': { nhom: ['Học thuật', 'Academic', 'Recherche'], ten: ['Blog học thuật', 'Academic blog', 'Blog académique'], mo: ['Ghi chép nghiên cứu, mỗi bài một DOI', 'Research notes, each with a DOI', 'Notes de recherche, chacune avec un DOI'], anh: 'assets/img/di-tiep/blog-480.webp' },
    'tin-tuc.html': { nhom: ['Học thuật', 'Academic', 'Recherche'], ten: ['Tin tức', 'News', 'Actualités'], mo: ['Hoạt động mới, xếp từ mới đến cũ', 'Latest activities, newest first', 'Activités récentes'], anh: 'assets/img/lumina-aodai-nhac-v2-tinh.webp', vua: 1 },
    'apps.html': { nhom: ['Dự án', 'Projects', 'Projets'], ten: ['Mọi ứng dụng', 'All apps', 'Toutes les applications'], mo: ['M-AIDA, BizOn, EnQuiz, ComDraft…', 'M-AIDA, BizOn, EnQuiz, ComDraft…', 'M-AIDA, BizOn, EnQuiz, ComDraft…'], anh: 'assets/img/di-tiep/du-an-480.webp' },
    'hop-tac.html': { nhom: ['Dự án', 'Projects', 'Projets'], ten: ['Hợp tác &amp; dịch vụ', 'Workshops &amp; services', 'Ateliers &amp; services'], mo: ['Tập huấn, thỉnh giảng, thiết kế website', 'Training, guest teaching, website design', 'Formations, cours invités, sites web'], anh: 'assets/img/di-tiep/hop-tac-640-v2.webp' },
    'lien-he.html': { nhom: ['Liên hệ', 'Contact', 'Contact'], ten: ['Liên hệ', 'Contact', 'Contact'], mo: ['Thư điện tử, hẹn trao đổi', 'Email, book a conversation', 'E-mail, prendre rendez-vous'], anh: 'assets/img/huong-ai-cuon-thu-v3.webp', vua: 1 },
    'garden.html': { nhom: ['Sáng tạo', 'Creative', 'Création'], ten: ['Vườn số', 'Digital garden', 'Jardin numérique'], mo: ['Lối vào mọi trò chơi và sáng tác', 'Entry to every game and creation', 'Entrée vers jeux et créations'], anh: 'assets/img/di-tiep/vuon-so-640-v3.webp' },
    'trangvien.html': { nhom: ['Sáng tạo', 'Creative', 'Création'], ten: ['Trang viên 3D', '3D estate', 'Domaine 3D'], mo: ['Đi bộ, đạp xe, chèo xuồng qua tám khu', 'Walk, cycle or paddle through eight areas', 'Marcher, pédaler ou ramer en huit zones'], anh: 'assets/img/di-tiep/trang-vien-480.webp' },
    'music.html': { nhom: ['Sáng tạo', 'Creative', 'Création'], ten: ['Âm nhạc', 'Music', 'Musique'], mo: ['Album, bài hát, MV', 'Albums, songs, music videos', 'Albums, chansons, clips'], anh: 'assets/img/di-tiep/am-nhac-480.webp' },
    'journey.html': { nhom: ['Sáng tạo', 'Creative', 'Création'], ten: ['Nhật ký sáng tạo', 'Creative journal', 'Journal créatif'], mo: ['Từ bản phác đất sét đến phần mềm có DOI', 'From clay sketch to software with a DOI', 'De l’esquisse en argile au logiciel avec DOI'], anh: 'assets/img/di-tiep/hanh-trinh-480.webp' },
    'vanphong.html': { nhom: ['Sáng tạo', 'Creative', 'Création'], ten: ['Văn phòng của Hương', 'Hương’s office', 'Le bureau de Hương'], mo: ['Gặp đồng nghiệp ảo, xem bàn làm việc', 'Meet virtual colleagues at the desks', 'Rencontrer des collègues virtuels'], anh: 'assets/img/di-tiep/van-phong-480.webp' },
    'so-luu-niem.html': { nhom: ['Sáng tạo', 'Creative', 'Création'], ten: ['Sổ lưu niệm', 'Guestbook', 'Livre d’or'], mo: ['Để lại một lời nhắn', 'Leave a note', 'Laisser un mot'], anh: 'assets/img/greet_hero-v3.webp', vua: 1 }
  };
  // Ba noi nen ghe tiep cho tung trang: mot noi cung nhom, mot noi o nhom khac, mot loi lien he hoac sang tao.
  var DI_TIEP = {
    'publications.html': ['blog.html', 'apps.html', 'cv.html'],
    'cv.html': ['publications.html', 'hop-tac.html', 'lien-he.html'],
    'blog.html': ['publications.html', 'journey.html', 'tin-tuc.html'],
    'tin-tuc.html': ['blog.html', 'apps.html', 'music.html'],
    'apps.html': ['garden.html', 'hop-tac.html', 'publications.html'],
    'hop-tac.html': ['apps.html', 'cv.html', 'lien-he.html'],
    'lien-he.html': ['hop-tac.html', 'so-luu-niem.html', 'publications.html'],
    'garden.html': ['trangvien.html', 'music.html', 'journey.html'],
    'music.html': ['garden.html', 'trangvien.html', 'journey.html'],
    'journey.html': ['apps.html', 'blog.html', 'garden.html'],
    'so-luu-niem.html': ['garden.html', 'music.html', 'lien-he.html']
  };
  function veDiTiep() {
    if (tat('no-next') || document.getElementById('sc-ditiep')) return;
    var ds = (DI_TIEP[TRANG] || []).filter(function (h) { return NOI[h]; });
    if (!ds.length) return;
    var s = document.createElement('section');
    s.className = 'sc-ditiep'; s.id = 'sc-ditiep';
    s.setAttribute('aria-labelledby', 'sc-dt-h');
    function the(h) {
      var n = NOI[h];
      return '<li><a class="dt-the" href="' + h + '">' +
        '<span class="dt-anh' + (n.vua ? ' vua' : '') + '"><img src="' + n.anh + '" alt="" width="480" height="270" loading="lazy" decoding="async"></span>' +
        '<span class="dt-chu"><span class="dt-nhom">' + t(n.nhom[0], n.nhom[1], n.nhom[2]) + '</span>' +
        '<b>' + t(n.ten[0], n.ten[1], n.ten[2]) + '</b>' +
        '<span class="dt-mo">' + t(n.mo[0], n.mo[1], n.mo[2]) + '</span></span>' +
        '<span class="dt-mui" aria-hidden="true">→</span></a></li>';
    }
    function noiDung() {
      return '<div class="dt-in">' +
        '<p class="dt-k">' + t('Đi tiếp', 'Keep exploring', 'Continuer') + '</p>' +
        '<h2 id="sc-dt-h">' + t('Ba nơi nên ghé tiếp', 'Three places to visit next', 'Trois endroits à visiter ensuite') + '</h2>' +
        '<ul class="dt-ds">' + ds.map(the).join('') + '</ul></div>';
    }
    s.innerHTML = noiDung();
    var chan = document.querySelector('.sitefoot');
    if (chan) document.body.insertBefore(s, chan); else document.body.appendChild(s);
    veLai.push(function () { s.innerHTML = noiDung(); });
  }

  /* ============================================================
     7. TRAM DU HANH (16/12/2026, chi chon huong C «Tram du hanh» cho
     toan trang; ban nhap: design-demos/vutru2-c-tram.html)
     Ca trang web la mot tram vu tru: trang chu la «Ben song» (loi vao),
     cac trang con chia vao sau tang. Ngay duoi menu, moi trang co mot dai
     buong lai: o cua kinh nho (hanh tinh mau cua tang), ten tang, cac
     phong cung tang, va thang may sang tang khac. Trang co hinh nhan vat
     o dau trang (header.page.co-anh) thi Huong mac trang phuc phi hanh
     gia cua Gravity Lab. Trang Ung dung co them bang dieu khien dung tu
     chinh danh sach ung dung tren trang.
     Chi hien o ba giao dien dem (Vu tru, Sen dem, Mekong); Aqua va Dat set
     giu nhu cu (CSS an di). Tat bang data-chrome="no-tram".
     ============================================================ */
  var TANG = [
    { so: '01', mau: '#7fd1db', hg: 'doc-sach', hgW: 321, ten: ['Phòng nghiên cứu', 'Research deck', 'Pont recherche'],
      phong: [['publications.html', 'Công bố', 'Publications', 'Publications'], ['cv.html', 'CV', 'CV', 'CV']] },
    { so: '02', mau: '#ffbb4a', hg: 'ghi-so', hgW: 358, ten: ['Phòng nhật ký', 'Logbook deck', 'Pont journal'],
      phong: [['blog.html', 'Blog', 'Blog', 'Blog'], ['tin-tuc.html', 'Tin tức', 'News', 'Actualités']] },
    { so: '03', mau: '#ff9e7a', hg: 'bang-sang', hgW: 346, ten: ['Xưởng phần mềm', 'Software workshop', 'Atelier logiciel'],
      phong: [['apps.html', 'Ứng dụng', 'Apps', 'Applications'], ['hop-tac.html', 'Hợp tác &amp; dịch vụ', 'Workshops &amp; services', 'Ateliers &amp; services']] },
    { so: '04', mau: '#9be3a5', hg: 'om-sen', hgW: 503, ten: ['Vườn sáng tạo', 'Creative garden', 'Jardin créatif'],
      phong: [['garden.html', 'Vườn số', 'Digital garden', 'Jardin numérique'], ['trangvien.html', 'Trang viên 3D', '3D estate', 'Domaine 3D'], ['vanphong.html', 'Văn phòng', 'Office', 'Bureau'], ['journey.html', 'Hành trình', 'Journey', 'Parcours']] },
    { so: '05', mau: '#b9a6ff', hg: 'hat', hgW: 369, ten: ['Phòng thu', 'Recording studio', 'Studio'],
      phong: [['music.html', 'Âm nhạc', 'Music', 'Musique'], ['songbook.html', 'Sổ bài hát', 'Songbook', 'Recueil'], ['audio.html', 'Bản thu', 'Recordings', 'Enregistrements']] },
    { so: '06', mau: '#ff8fb3', hg: 'cau-o-thuoc', anh: 'assets/img/huong-phi-hanh-gia-cau-o-thuoc-v2.webp', hgW: 523, ten: ['Cầu Ô Thước', 'Magpie bridge', 'Pont des pies'],   // 18/12/2026: hồi 5 «Cầu Ô Thước» thay «Phòng liên lạc»
      phong: [['lien-he.html', 'Liên hệ', 'Contact', 'Contact'], ['so-luu-niem.html', 'Sổ lưu niệm', 'Guestbook', 'Livre d’or']] }
  ];
  /* Huong phi hanh gia: moi tang mot tu the. Ban -v2 (16/12/2026) do chi tao bang Google Stitch theo bo prompt
     trong docs/vu-tru-3d/prompt-huong-phi-hanh-gia.md, giu bo do Gravity Lab; ban -v1 (Figma AI) chi doi lai, khong dung.
     Tep: assets/img/huong-phi-hanh-gia-<tu the>-v2.webp; tu the «bay» danh cho Ben song (trang chu). */
  /* Bieu tuong cua tung o tren thang tram (net ve 24 x 24, tu ve): xuong, ban do gap, sach mo, so ghi, the ma, mam cay, not nhac, loi nhan */
  var HINH_TANG = {
    ben: '<path d="M3 14h18l-2.5 4.5h-13z"/><path d="M12 3.5V11M12 4.5l4.5 6.5H12"/>',
    sodo: '<path d="M9 4 3 6.5V20l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
    '01': '<path d="M12 6.5C10 5 7 4.6 3.5 5v13c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5C17 4.6 14 5 12 6.5z"/><path d="M12 6.5v13"/>',
    '02': '<path d="M6 3.5h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6z"/><path d="M6 3.5v17M10 8h4.5M10 12h4.5"/>',
    '03': '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',
    '04': '<path d="M12 21v-9"/><path d="M12 12c0-4-3-6.5-7.5-6.5C4.5 10 7.5 12 12 12z"/><path d="M12 14.5c0-3 2.5-5 7-5 0 3.5-2.5 5-7 5z"/>',
    '05': '<path d="M9 18V5l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="15" r="2.5"/>',
    '06': '<path d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M8 10.5h8"/>'
  };
  function hgCua(tg) { return tg.anh || 'assets/img/huong-phi-hanh-gia-' + tg.hg + '-v2.webp'; }   // anh: tầng có ảnh riêng, không theo mẫu -v2
  function laDem() {   // trạm chỉ hiện ở ba giao diện đêm khi đang tối (CSS cùng điều kiện)
    return /^(vu-tru|sen-dem|mekong)$/.test(root.getAttribute('data-bang-mau') || '') && root.getAttribute('data-theme') === 'dark';
  }
  function tangCuaTrang() {
    for (var i = 0; i < TANG.length; i++) {
      for (var j = 0; j < TANG[i].phong.length; j++) if (laTrang(TANG[i].phong[j][0])) return TANG[i];
    }
    return null;
  }
  /* o cua kinh: hanh tinh mau cua tang tren nen sao, ve mot lan vao canvas */
  function veKinh(cv, mau) {
    var w = cv.width = 192, h = cv.height = 192, x = cv.getContext && cv.getContext('2d');
    if (!x) return;
    x.fillStyle = '#03050b'; x.fillRect(0, 0, w, h);
    var r = 7; for (var k = 0; k < mau.length; k++) r = (r * 31 + mau.charCodeAt(k)) % 2147483647;
    function R() { r = (r * 16807) % 2147483647; return r / 2147483647; }
    for (var i = 0; i < 90; i++) { x.fillStyle = 'rgba(225,232,248,' + (0.25 + R() * 0.6) + ')'; x.beginPath(); x.arc(R() * w, R() * h, R() * 1.5, 0, 7); x.fill(); }
    var g = x.createRadialGradient(66, 70, 6, 92, 100, 78);
    g.addColorStop(0, '#fff6e6'); g.addColorStop(0.35, mau); g.addColorStop(1, '#0d1220');
    x.fillStyle = g; x.beginPath(); x.arc(92, 100, 58, 0, 7); x.fill();
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2.5; x.beginPath(); x.ellipse(92, 100, 88, 18, -0.25, 0, 7); x.stroke();
    var l = x.createLinearGradient(0, 0, w, h); l.addColorStop(0, 'rgba(255,255,255,.12)'); l.addColorStop(0.4, 'rgba(255,255,255,0)');
    x.fillStyle = l; x.fillRect(0, 0, w, h);
  }
  function veTram() {
    if (tat('no-tram') || tat('no-menu') || document.getElementById('sc-tram')) return;   // trang không có menu chung (trang viên 3D toàn màn hình) thì không chen dải
    var tg = tangCuaTrang();
    /* 17/12/2026 (chi: «ket cau trang lai tu dau de khach de vao trang, vi du Huong Station, tang 01… vi khi moi vao trang
       se hien thi anh Huong cheo xuong»): trang chu («Ben phu sa», loi vao) truoc day khong co dai tram, khach chi thay canh
       Huong cheo xuong va phai cuon moi biet tram co gi. Nay trang chu cung co dai: nam de len mep tren cua canh Ben phu sa
       (khong day bo cuc), «Ben phu sa» la o dang dung, ten tung tang luon hien de khach bam vao ngay.
       17/12/2026 toi (chi duyet de xuat don kem «Tu phu sa toi song Ngan»): o trang chu dai chi hien o buoc 3 cua Ben phu sa,
       buoc 1–2 mo di (van Tab toi duoc, co tieu diem thi hien). Xem vu-tru.css, muc BEN SONG.
       19/12/2026 (huong A): Ben phu sa o trang chu thanh mot dai gon (.ben-gon); dai tram nam trong .ben-tram o dau dai ay. */
    var khungBen = !tg && laTrang('index.html') ? document.querySelector('#ben-song .bs-ghim, #ben-song .ben-tram') : null;
    if (!tg && !khungBen) return;
    var laBen = !tg;
    if (laBen) tg = { so: '', mau: '#ffbb4a', ten: ['Bến phù sa', 'Mekong landing', 'Quai du Mékong'], phong: [] };
    else root.classList.add('sc-co-tram');
    var d = document.createElement('nav');
    d.className = 'sc-tram' + (laBen ? ' sc-tram-ben' : ''); d.id = 'sc-tram';
    d.style.setProperty('--tram-mau', tg.mau);
    function noiDung() {
      var phong = tg.phong.map(function (p) {
        return '<a href="' + p[0] + '"' + (laTrang(p[0]) ? ' aria-current="page"' : '') + '>' + t(p[1], p[2], p[3]) + '</a>';
      }).join('<span aria-hidden="true">·</span>');
      if (laBen) phong = '<span class="tr-moi">' + t('Chọn một tầng để vào trạm', 'Pick a deck to enter the station', 'Choisissez un pont pour entrer dans la station') + '</span>';
      /* 17/12/2026 (chi: «cac chu o thanh ngang tren nhu Ben phu sa, So do… tao lai dang 3D dat set noir, co the them icon»):
         moi o la mot mieng dat set noir noi khoi, co vien bi dat set mau cua tang mang bieu tuong (xuong, ban do, sach, so, ma, mam, not nhac, loi nhan). */
      var o = function (lop, href, hien, mau, hinh, tren, duoi) {
        return '<li><a' + (lop ? ' class="' + lop + '"' : '') + ' href="' + href + '"' + hien + ' style="--tram-mau:' + mau + '"><i class="tr-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + HINH_TANG[hinh] + '</svg></i><span class="tr-nh"><b>' + tren + '</b><span class="tr-ten">' + duoi + '</span></span></a></li>';
      };
      var thang = o('tr-ben', 'index.html', laBen ? ' aria-current="page"' : '', '#ffbb4a', 'ben', t('Bến phù sa', 'Mekong landing', 'Quai du Mékong'), t('Lối vào', 'Entrance', 'Entrée')) +
        o('tr-ben tr-sodo', 'tram.html', '', '#ffbb4a', 'sodo', t('Sơ đồ', 'Map', 'Plan'), t('Cả trạm', 'Whole station', 'Toute la station')) +
        TANG.map(function (k) {
          return o('', k.phong[0][0], k === tg ? ' aria-current="true"' : '', k.mau, k.so, t('Tầng', 'Deck', 'Pont') + ' ' + k.so, t(k.ten[0], k.ten[1], k.ten[2]));
        }).join('');
      return '<div class="tr-in">' +
        '<span class="tr-kinh" aria-hidden="true"><canvas width="192" height="192"></canvas></span>' +
        '<div class="tr-chu"><p class="tr-hud"><span class="tr-den" aria-hidden="true"></span>' + t('Hương Station', 'Hương Station', 'Station Hương') + ' · ' +
          (laBen ? t(tg.ten[0], tg.ten[1], tg.ten[2]) + ' · ' + t('Lối vào', 'Entrance', 'Entrée') : t('Tầng', 'Deck', 'Pont') + ' ' + tg.so + ' · ' + t(tg.ten[0], tg.ten[1], tg.ten[2])) + '</p>' +
        '<p class="tr-phong">' + phong + '</p></div>' +
        '<ul class="tr-thang">' + thang + '</ul></div>';
    }
    function ve() {
      d.innerHTML = noiDung();
      d.setAttribute('aria-label', t('Các tầng của trạm', 'Station decks', 'Ponts de la station'));
      veKinh(d.querySelector('canvas'), tg.mau);
      var on = d.querySelector('.tr-thang [aria-current]');   // thang tầng tràn (điện thoại): cuộn để tầng đang đứng nằm trong khung
      var u = d.querySelector('.tr-thang');
      if (on && u.scrollWidth > u.clientWidth + 1) { u.scrollLeft = Math.max(0, on.getBoundingClientRect().left - u.getBoundingClientRect().left + u.scrollLeft - 16); }
    }
    if (laBen) { khungBen.insertBefore(d, khungBen.firstChild); ve(); veLai.push(ve); return; }
    var menu = document.getElementById('sc-head');
    menu.parentNode.insertBefore(d, menu.nextSibling);
    ve();
    veLai.push(ve);
    doiTrangPhuc(tg);
    veCuaKinh(tg);
    if (laTrang('apps.html')) veBangDieuKhien();
    if (laTrang('publications.html')) veBangCongBo();
  }
  /* O cua kinh lon o dau cac trang khong co hinh nhan vat (Cong bo, CV, Blog, Vuon so, Hanh trinh, Am nhac,
     So luu niem): trang danh dau khoi dau trang bang data-tram-o; CSS chua san le phai (chi giao dien dem, man
     >= 900 px) nen chen o cua vao khong xo trang. Hinh Huong theo tu the cua tang. */
  function veCuaKinh(tg) {
    var hd = document.querySelector('[data-tram-o]');
    if (!hd || hd.querySelector('.tram-o')) return;
    var o = document.createElement('div');
    o.className = 'tram-o'; o.setAttribute('aria-hidden', 'true');
    o.style.setProperty('--tram-mau', tg.mau);
    o.innerHTML = '<span class="to-kinh"><canvas width="192" height="192"></canvas></span>' +
      '<img src="' + hgCua(tg) + '" width="' + tg.hgW + '" height="760" alt="" loading="lazy" decoding="async">';
    veKinh(o.querySelector('canvas'), tg.mau);
    hd.appendChild(o);
  }
  /* Huong phi hanh gia thay hinh nhan vat o dau trang (chi trong giao dien dem, do CSS quyet) */
  function doiTrangPhuc(tg) {
    var fig = document.querySelector('header.page.co-anh .dau-anh');
    if (!fig || fig.querySelector('.tram-hg')) return;
    var hd = fig.closest('header'); hd.classList.add('tram-cua');
    // giao diện đêm lúc mở trang: không nạp tờ tranh động của nhân vật cũ (bị ẩn, tốn ~300 KB). site-chrome.js nạp trước
    // tranh-dong-2d.js nên gỡ thuộc tính kịp; đổi sang Aqua/Đất sét giữa chừng thì nhân vật cũ hiện ảnh tĩnh.
    if (laDem()) [].forEach.call(fig.querySelectorAll('img[data-tranh-dong]'), function (i) { i.removeAttribute('data-tranh-dong'); });
    var im = document.createElement('img');
    im.className = 'tram-hg'; im.src = hgCua(tg); im.width = tg.hgW; im.height = 760; im.decoding = 'async';   // kích thước thật của tệp: khung giữ đúng chỗ trước khi ảnh tải xong
    im.alt = t('Hương mặc trang phục phi hành gia', 'Hương in a space suit', 'Hương en combinaison spatiale');
    fig.appendChild(im);
    veLai.push(function () { im.alt = t('Hương mặc trang phục phi hành gia', 'Hương in a space suit', 'Hương en combinaison spatiale'); });
  }
  /* Bang dieu khien trang Ung dung: mot dong cho moi muc li.app tren trang, lay chu tu chinh
     muc ay (giu cac the .lang-*), nen them ung dung vao trang la bang tu co them dong. */
  function veBangDieuKhien() {
    var main = document.getElementById('main');
    var ds = main ? [].slice.call(main.querySelectorAll('section.nhom li.app')) : [];
    if (!ds.length || document.getElementById('sc-dieukhien')) return;
    var doi = 0, play = 0, ms = 0;
    var dong = ds.map(function (li, i) {
      if (!li.id) li.id = 'ud-' + (i + 1);
      var h3 = li.querySelector('h3'), sec = li.closest('section.nhom'), h2 = sec && sec.querySelector('h2');
      var mo = li.querySelector('h3 ~ p:not(.dc)');
      var coDoi = !!li.querySelector('a[href*="doi.org/"]'), coPlay = !!li.querySelector('a[href*="play.google.com/store/"]');
      if (li.querySelector('a[href*="apps.microsoft.com/detail/"]')) ms++;
      if (coDoi) doi++; if (coPlay) play++;
      return '<tr><th scope="row"><a href="#' + li.id + '">' + (h3 ? h3.innerHTML : '') + '</a></th>' +
        '<td class="b-nhom">' + (h2 ? h2.innerHTML : '') + '</td>' +
        '<td class="b-mo">' + (mo ? mo.innerHTML : '') + '</td>' +
        '<td><span class="b-den' + (coDoi ? ' on' : '') + '"></span><span class="sr-only">' + (coDoi ? 'DOI' : '–') + '</span></td>' +
        '<td><span class="b-den' + (coPlay ? ' play' : '') + '"></span><span class="sr-only">' + (coPlay ? 'Google Play' : '–') + '</span></td></tr>';
    }).join('');
    var b = document.createElement('section');
    b.className = 'sc-dieukhien'; b.id = 'sc-dieukhien';
    function dau() {
      // thanh gọn cao cố định (CSS giữ chỗ sẵn trước khi JS chạy, khỏi xô trang); bấm thì mở bảng
      return '<details class="b-mo-bang"><summary class="b-tren"><h2 id="sc-dk-h">' + t('Bảng điều khiển', 'Control panel', 'Tableau de bord') + '</h2>' +
        '<span class="b-so">' + ds.length + ' ' + t('ứng dụng', 'apps', 'applications') + ' · ' + doi + ' DOI · ' + play + ' Google Play' + (ms ? '<span class="b-ms"> · ' + ms + ' Microsoft Store</span>' : '') + '</span>' +
        '<span class="b-nut"><span class="b-n-mo">' + t('Mở bảng', 'Open panel', 'Ouvrir') + '</span><span class="b-n-dong">' + t('Thu bảng', 'Close panel', 'Fermer') + '</span></span></summary>' +
        '<div class="b-cuon"><table><caption class="sr-only">' + t('Mọi ứng dụng trên trang: nhóm, việc làm được, DOI, bản Google Play', 'Every app on this page: group, purpose, DOI, Google Play build', 'Toutes les applications : groupe, usage, DOI, version Google Play') + '</caption>' +
        '<thead><tr><th scope="col">' + t('Ứng dụng', 'App', 'Application') + '</th><th scope="col">' + t('Nhóm', 'Group', 'Groupe') + '</th><th scope="col">' + t('Việc làm được', 'What it does', 'Usage') + '</th><th scope="col">DOI</th><th scope="col">Play</th></tr></thead>' +
        '<tbody>' + dong + '</tbody></table></div></details>';
    }
    b.setAttribute('aria-labelledby', 'sc-dk-h');
    b.innerHTML = dau();
    main.insertBefore(b, main.firstChild);
    veLai.push(function () { var mo = b.querySelector('details').open; b.innerHTML = dau(); b.querySelector('details').open = mo; });
  }

  /* Bang dieu khien trang Cong bo: moi loai cong bo mot dong (so luong, so co DOI, nam), dem tu chinh cac
     article.pub tren trang; nut «Loc» bam vao nut loc san co cua trang. */
  function veBangCongBo() {
    var main = document.getElementById('main');
    var ds = main ? [].slice.call(main.querySelectorAll('article.pub')) : [];
    if (!ds.length || document.getElementById('sc-dieukhien')) return;
    var loai = {}, thuTu = [], doi = 0;
    ds.forEach(function (a) {
      var k = a.getAttribute('data-type') || '', y = +a.getAttribute('data-year') || 0, coDoi = !!a.querySelector('a[href*="doi.org/"]');
      if (!loai[k]) { loai[k] = { n: 0, doi: 0, tu: y, den: y }; thuTu.push(k); }
      var l = loai[k]; l.n++; if (coDoi) { l.doi++; doi++; }
      if (y) { l.tu = Math.min(l.tu || y, y); l.den = Math.max(l.den, y); }
    });
    function nutLoc(k) { return document.querySelector('.pub-filters button[data-f="' + k.replace(/"/g, '') + '"]'); }
    var b = document.createElement('section');
    b.className = 'sc-dieukhien sc-dk-cb'; b.id = 'sc-dieukhien';
    function dau() {
      var dong = thuTu.map(function (k) {
        var l = loai[k], n = nutLoc(k);
        return '<tr><th scope="row">' + (n ? n.innerHTML : k) + '</th><td>' + l.n + '</td><td>' + l.doi + '</td>' +
          '<td class="b-nhom">' + (l.tu && l.tu !== l.den ? l.tu + '–' + l.den : (l.den || '–')) + '</td>' +
          '<td>' + (n ? '<button type="button" class="b-loc" data-f="' + k + '">' + t('Lọc', 'Filter', 'Filtrer') + '</button>' : '') + '</td></tr>';
      }).join('');
      return '<details class="b-mo-bang"><summary class="b-tren"><h2 id="sc-dk-h">' + t('Bảng điều khiển', 'Control panel', 'Tableau de bord') + '</h2>' +
        '<span class="b-so">' + ds.length + ' ' + t('công bố', 'works', 'travaux') + ' · ' + doi + ' DOI · ' + thuTu.length + ' ' + t('loại', 'types', 'types') + '</span>' +
        '<span class="b-nut"><span class="b-n-mo">' + t('Mở bảng', 'Open panel', 'Ouvrir') + '</span><span class="b-n-dong">' + t('Thu bảng', 'Close panel', 'Fermer') + '</span></span></summary>' +
        '<div class="b-cuon"><table><caption class="sr-only">' + t('Công bố theo loại: số lượng, số có DOI, các năm', 'Works by type: count, with DOI, years', 'Travaux par type : nombre, avec DOI, années') + '</caption>' +
        '<thead><tr><th scope="col">' + t('Loại', 'Type', 'Type') + '</th><th scope="col">' + t('Số lượng', 'Count', 'Nombre') + '</th><th scope="col">DOI</th><th scope="col">' + t('Năm', 'Years', 'Années') + '</th><th scope="col"><span class="sr-only">' + t('Lọc danh sách', 'Filter the list', 'Filtrer la liste') + '</span></th></tr></thead>' +
        '<tbody>' + dong + '</tbody></table></div></details>';
    }
    b.setAttribute('aria-labelledby', 'sc-dk-h');
    b.innerHTML = dau();
    b.addEventListener('click', function (e) {
      var nut = e.target.closest && e.target.closest('.b-loc');
      if (!nut) return;
      var n = nutLoc(nut.getAttribute('data-f'));
      if (n) { n.click(); var f = document.querySelector('.pub-filters'); if (f) f.scrollIntoView({ block: 'start' }); n.focus({ preventScroll: true }); }
    });
    main.insertBefore(b, main.firstChild);
    veLai.push(function () { var mo = b.querySelector('details').open; b.innerHTML = dau(); b.querySelector('details').open = mo; });
  }

  /* ---------- khoi dong ---------- */
  /* ============================================================
     CANH DEU CHU (17/12/2026). Chi: «Chu can canh deu, cac doan van ban dang lon xon khong deu».
     Doan van (p, li, figcaption, dd, blockquote) dai tu hai dong tro len duoc canh deu hai ben.
     17/12/2026 (chi: «canh deu nhung can linh dong cac noi dung canh giua»): doan von canh giua (loi dan dau trang, chu thich)
     giu nguyen canh giua; doan co mot chuoi dai lien mach (dia chi thu, duong dan) khong canh deu, vi dong dung truoc chuoi ay
     bi gian khoang trang rat rong. Chu mot dong, tieu de, nut, menu, loi bai hat (co xuong dong <br>) va khoi co
     khoi con ben trong thi giu nguyen. Canh deu khong doi cho ngat dong nen trang khong xo lech. Tat: data-chrome="no-deu".
     17/12/2026 (chi: «cac cho chu canh giua bi canh deu can chinh»): moi lan quet go lop cu roi do lai, de doan canh giua do
     thua huong (bo cuc dien thoai) khong bi lop cu de len; bo qua chu co lon (tu 22px) va cot qua hep.
     19/12/2026 (chi: «chinh hien thi chu cac cho nao loi canh deu, canh giua»): bo luat «chuoi dai 22 ky tu» (no dem ca chu cua
     ngon ngu dang an nen bo sot nhieu doan); thay bang do that: canh deu xong, dong nao gian qua 0,75 lan co chu thi doan ve canh
     trai. Doan canh giua nhieu dong duoc chia dong can nhau (text-wrap: balance).
     ============================================================ */
  // Khoang trang lon nhat giua hai chu lien nhau tren cung mot dong (tinh theo co chu). Chi doc chu dang hien: chu cua ngon
  // ngu dang an (span display:none) khong co hinh nen bi bo qua.
  function kheLon(el, co) {
    var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, r = document.createRange(), truoc = null, max = 0;
    while ((n = tw.nextNode())) {
      if (!n.parentElement || !n.parentElement.getClientRects().length) continue;
      var re = /\S+/g, m;
      while ((m = re.exec(n.data))) {
        r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
        var rs = r.getClientRects(); if (!rs.length) continue;
        var a = rs[0], z = rs[rs.length - 1];
        if (truoc && Math.abs(a.top - truoc.top) < a.height / 2 && a.left - truoc.right > max) max = a.left - truoc.right;
        truoc = { top: z.top, right: z.right };
      }
    }
    return max / co;
  }
  function chuHien(el) { return (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim(); }
  // Dau ngan cach co khoang trang hai ben (« · », « / », « – », « | ») bam vao chu dung truoc bang khoang trang khong ngat,
  // de dau khong roi xuong dau dong moi (vd. «Giang vien · Nha nghien cuu / · Nha phat trien»). Chi doi chu tinh trong trang.
  function giuDau() {
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      return / [·•|–—\/] /.test(n.data) && !n.parentElement.closest('script, style, pre, code, textarea, [contenteditable]') ? 1 : 3;
    } });
    var ds = [], n;
    while ((n = tw.nextNode())) ds.push(n);
    ds.forEach(function (x) { x.data = x.data.replace(/ ([·•|–—\/]) /g, '\u00a0$1 '); });
  }
  function canhDeu() {
    if (tat('no-deu') || !window.getComputedStyle) return;
    giuDau();
    // Go lop cu truoc khi do: .sc-deu dat tren chinh doan van nen de len kieu canh giua THUA HUONG tu khoi cha. Khong go thi
    // doan duoc canh deu luc bo cuc con canh trai (may tinh) se van canh deu khi bo cuc chuyen sang canh giua (xoay may, thu
    // cua so), vi lan quet sau chi doc thay 'justify'. Canh deu khong doi cho ngat dong nen go roi gan lai khong lam trang xo.
    var LOP = ['sc-deu', 'sc-deu-giua', 'sc-trai', 'sc-can'], cu = [];
    var cuEl = document.body.querySelectorAll('.sc-deu, .sc-deu-giua, .sc-trai, .sc-can');
    for (var j = 0; j < cuEl.length; j++) {
      cu.push([cuEl[j], LOP.filter(function (l) { return cuEl[j].classList.contains(l); })]);
      cuEl[j].classList.remove.apply(cuEl[j].classList, LOP);
    }
    var ds = document.body.querySelectorAll('p, li, figcaption, dd, blockquote, h1, h2, h3');   // nhieu trang dat noi dung ngoai <main> (dau trang, bai viet), nen quet ca than trang
    var viec = [], giua = [], soi = [], deuGiua = [];
    for (var i = 0; i < ds.length; i++) {
      var el = ds[i];
      if (el.closest('nav, #sc-head, .sc-tram, dialog, pre, [hidden], [data-khong-deu]')) continue;
      var tieuDe = /^H[1-3]$/.test(el.tagName);
      // <br> khong chan canh deu: dong dung truoc <br> la dong cuoi nen tu canh theo dau dong (loi bai hat moi dong mot <br> nen
      // khong doi gi). 24/12/2026: truoc day <br> loai ca doan, nen chu thich MV, dong chu co xuong dong deu bi bo sot.
      if (!tieuDe && el.querySelector('p, ul, ol, div, table, figure, img, video, audio, canvas, svg, button, input, select, textarea, h1, h2, h3, h4, pre')) continue;
      if (!el.getClientRects().length) continue;
      var cs = getComputedStyle(el);
      if (cs.display !== 'block' && cs.display !== 'list-item') continue;
      var dong = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5;
      var cao = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      var nhieu = cao > dong * 1.6, ta = cs.textAlign, co = parseFloat(cs.fontSize) || 16;
      if (!nhieu) continue;
      if (ta === 'center') {
        if (el.querySelector('br')) continue;
        // 24/12/2026: doan canh giua dai (tu 4 dong, tu 160 chu) kho doc vi hai mep deu lom chom: canh deu, rieng dong cuoi
        // canh giua. Doan ngan (loi dan mot hai dong) giu canh giua, chia dong can nhau.
        if (!tieuDe && cao > dong * 3.6 && chuHien(el).length >= 160 && co < 22 && el.clientWidth / co >= 16) { deuGiua.push(el); soi.push([el, co]); }
        else giua.push(el);
        continue;
      }
      if (tieuDe) continue;
      if (ta === 'justify') { soi.push([el, co]); continue; }   // trang tu canh deu: van do khe ben duoi
      if (!(ta === 'start' || ta === 'left')) continue;   // canh phai, canh rieng: de nguyen
      if (chuHien(el).length < 60) continue;   // chi tinh chu dang hien (khong cong ban dich dang an)
      if (co >= 22) continue;   // chu co lon (khau hieu, loi chao): canh deu lam gian khoang trang rat rong
      if (el.clientWidth / co < 16) continue;   // cot qua hep (duoi khoang 32 ky tu mot dong): canh deu ra lo ho
      viec.push(el); soi.push([el, co]);
    }
    viec.forEach(function (el) { el.classList.add('sc-deu'); });
    giua.forEach(function (el) { el.classList.add('sc-can'); });
    deuGiua.forEach(function (el) { el.classList.add('sc-deu-giua'); });
    // Quy tac canh giua cua trang manh hon lop nay (vd .dia-cau figcaption) thi lop khong an: tra ve canh giua can dong nhu cu.
    deuGiua.forEach(function (el) {
      if (getComputedStyle(el).textAlign !== 'justify') { el.classList.remove('sc-deu-giua'); el.classList.add('sc-can'); }
    });
    // Do lai sau khi canh deu: dong nao gian qua 1 lan co chu (thuong do mot tu dai, dia chi thu, duong dan, cot hep) thi ca
    // doan ve canh trai (nguong 0,75 co chu: 1 lan van thay ho ro). Doc het roi moi ghi de chi ep trinh duyet dan trang mot lan.
    // 24/12/2026: nguong theo be rong cot. Cot rong (tu 28 lan co chu) chiu duoc khe toi 1,15 lan co chu: do tren trang that,
    // doan van thuong o cot 666 px co dong gian 0,86-1,06 lan ma nhin van deu, con cho xau that (chu dinh bieu tuong, duong dan)
    // ra tu 1,4 tro len. Nguong cu 0,75 tra ve canh trai ca nhung doan ay. Cot hep (dien thoai) nguong 1,0: khe rong hon nua thi canh trai de doc hon.
    var hong = soi.filter(function (x) { return kheLon(x[0], x[1]) > (x[0].clientWidth / x[1] >= 28 ? 1.15 : 1.0); });
    hong.forEach(function (x) {
      var c = x[0].classList;
      if (c.contains('sc-deu')) c.remove('sc-deu');
      else if (c.contains('sc-deu-giua')) { c.remove('sc-deu-giua'); c.add('sc-can'); }
      else if (c.contains('sc-can')) return;   // da tra ve canh giua o tren: khong ep canh trai
      else c.add('sc-trai');
    });
    // Doan dang an luc quet (khoi gap, lop phu chua mo) thi khong do duoc: tra lai lop cu, khoi luc hien ra bi canh trai.
    for (var k = 0; k < cu.length; k++) if (!cu[k][0].getClientRects().length) cu[k][0].classList.add.apply(cu[k][0].classList, cu[k][1]);
  }
  function veCanhDeu() {
    if (tat('no-deu')) return;
    var hen = 0, lai = function () { clearTimeout(hen); hen = setTimeout(canhDeu, 180); };
    canhDeu();
    window.addEventListener('load', lai);
    window.addEventListener('resize', lai);
    document.addEventListener('toggle', lai, true);   // mo khoi gap (details): do lai doan vua hien
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(lai);
    veLai.push(lai);
    // 29/12/2026: trang chu chuyen chu man dau tu canh giua sang canh trai khi canh 3D chay duoc (lop vt-hanh-trinh them sau khi
    // da quet), nen dong cuoi doan gioi thieu bi giu canh giua: do lai moi khi lop ay doi. Lop khac cua <html> doi khi cuon thi bo qua.
    if ('MutationObserver' in window) {
      var ht = root.classList.contains('vt-hanh-trinh');
      new MutationObserver(function () { var c = root.classList.contains('vt-hanh-trinh'); if (c !== ht) { ht = c; lai(); } }).observe(root, { attributes: true, attributeFilter: ['class'] });
    }
    // 24/12/2026: noi dung chen sau khi tai (bai viet, so luu niem, the dung tu du lieu) cung duoc quet. Chi phan ung khi co
    // khoi chu moi duoc chen (bo qua dong ho, thanh nhac... chi doi chu hay thuoc tinh), de khong do lai lien tuc.
    if ('MutationObserver' in window) {
      new MutationObserver(function (ds) {
        for (var i = 0; i < ds.length; i++) for (var j = 0; j < ds[i].addedNodes.length; j++) {
          var n = ds[i].addedNodes[j];
          if (n.nodeType === 1 && !n.closest('#sc-head, .sc-tram, nav') && (n.matches('p, li, figcaption, dd, blockquote') || n.querySelector('p, li, figcaption, dd, blockquote'))) { lai(); return; }
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  function chay() {
    veMenu();
    veTram();
    veBanDo();
    veNganKeo();
    veDiTiep();
    veChanTrang();
    veCanhDeu();
    if (!tat('no-protect')) veBaoVe();
    setInterval(nhipDongHo, 30000);
    if ('MutationObserver' in window) {
      new MutationObserver(function () {
        veLai.forEach(function (fn) { try { fn(); } catch (e) { } });
      }).observe(root, { attributes: true, attributeFilter: ['lang'] });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', chay);
  } else {
    chay();
  }
})();
