/* ============================================================
   KHÓA EMAIL — một số nội dung chỉ mở khi khách để lại email (04/12/2026).

   Chị chọn: khóa CV & tài liệu tải về, blog, lời bài hát & bản thu; khóa mềm, email lưu Supabase.
   Email gửi qua RPC bizon_guest_signup đã chạy trên production cho BizOn
   (BizOn: supabase/migrations/20261119000000_khach_dang_ky_email.sql): bảng guest_signups
   bật RLS, không ai đọc qua API công khai; hàm bắt buộc đồng ý, kiểm định dạng, trùng email
   thì bỏ qua, chặn quá 300 lượt mới mỗi giờ. Nguồn ghi «jmh-cv», «jmh-blog», «jmh-nhac»,
   «jmh-tai-lieu» để tách với khách của BizOn. Không đổi cơ sở dữ liệu.

   Đây là khóa MỀM: nội dung vẫn nằm trong mã trang (máy tìm kiếm đọc được, không có JS thì
   thấy đủ). Lưu được email thì nhớ trên máy (localStorage 'huong_email_mo') và mở mọi trang.

   Đánh dấu trong HTML:
   - data-khoa-email="<bộ chọn>" trên một khối: giữ các con trực tiếp tới hết phần tử khớp
     bộ chọn đầu tiên (vd. "p" = đoạn đầu), ẩn phần còn lại, chèn thẻ mời đăng ký.
     Không còn gì đáng ẩn sau phần giữ (chỉ còn dòng liên kết) thì để nguyên.
   - data-khoa-email="cao" : khối dài (lời bài hát) thu thấp lại, mờ dần ở đáy.
   - data-khoa-email-nghe trên khối chứa <audio>: khách chưa đăng ký nghe 30 giây đầu.
   - data-khoa-email-nut trên nút/liên kết (tải PDF, in CV): bấm thì hỏi email trước,
     lưu xong thì làm tiếp việc ấy.
   - data-khoa-email-nguon trên <html>: nguồn ghi vào bảng (cv, blog, nhac, tai-lieu).
   ============================================================ */
(function () {
  'use strict';
  var URL_ = 'https://ceytblfelodpnudomccn.supabase.co';
  var KEY = 'sb_publishable_5FPpCma_dVUs05K4hvahzQ_Yeq0bLJt';   // khóa công khai (publishable), BizOn cũng dùng
  var NHO = 'huong_email_mo';
  var NGHE_THU = 30;
  var EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  var root = document.documentElement;

  function daMo() { try { return !!localStorage.getItem(NHO); } catch (e) { return false; } }
  if (daMo()) return;

  function ng() { var l = (root.getAttribute('lang') || 'en').slice(0, 2); return l === 'vi' || l === 'fr' ? l : 'en'; }
  var CHU = {
    vi: {
      moi: 'Phần còn lại dành cho người đăng ký email.', nut: 'Đăng ký email để xem tiếp',
      nghe: 'Bạn đã nghe 30 giây đầu. Đăng ký email để nghe trọn bài.',
      tieude: 'Mở toàn bộ nội dung', dan: 'Để lại email một lần là mở được CV, tài liệu tải về, bài blog, lời bài hát và bản thu trên cả trang.',
      email: 'Email của bạn', dongy: 'Tôi đồng ý để Đỗ Thùy Hương lưu email này (chung danh sách với BizOn) để mở nội dung và thỉnh thoảng gửi tin mới về các dự án của Hương. Có thể yêu cầu xóa bất cứ lúc nào.',
      cs: 'Chính sách riêng tư', gui: 'Mở nội dung', dong: 'Đóng',
      sai: 'Email chưa đúng, bạn kiểm tra lại giúp.', chua: 'Cần đánh dấu đồng ý để lưu email.',
      dang: 'Đang lưu…', loi: 'Chưa lưu được email, thử lại sau ít phút.', xong: 'Cảm ơn bạn! Nội dung đã mở.'
    },
    en: {
      moi: 'The rest is for email subscribers.', nut: 'Subscribe with email to continue',
      nghe: 'You have heard the first 30 seconds. Subscribe with email to hear the whole song.',
      tieude: 'Unlock all content', dan: 'Leave your email once to open the CV, downloads, blog posts, lyrics and recordings across the site.',
      email: 'Your email', dongy: 'I agree that Do Thuy Huong may store this email (in the same list as BizOn) to unlock content and occasionally send news about her projects. I can ask for it to be deleted at any time.',
      cs: 'Privacy policy', gui: 'Unlock', dong: 'Close',
      sai: 'Please check your email address.', chua: 'Please tick the consent box so the email can be stored.',
      dang: 'Saving…', loi: 'Could not save your email, please try again in a few minutes.', xong: 'Thank you! The content is now open.'
    },
    fr: {
      moi: 'La suite est réservée aux abonnés par e-mail.', nut: 'S’abonner par e-mail pour continuer',
      nghe: 'Vous avez écouté les 30 premières secondes. Abonnez-vous par e-mail pour tout écouter.',
      tieude: 'Débloquer tout le contenu', dan: 'Laissez votre e-mail une seule fois pour ouvrir le CV, les téléchargements, le blog, les paroles et les enregistrements.',
      email: 'Votre e-mail', dongy: 'J’accepte que Do Thuy Huong conserve cet e-mail (dans la même liste que BizOn) pour débloquer le contenu et envoyer parfois des nouvelles de ses projets. Je peux demander sa suppression à tout moment.',
      cs: 'Politique de confidentialité', gui: 'Débloquer', dong: 'Fermer',
      sai: 'Vérifiez votre adresse e-mail.', chua: 'Cochez la case de consentement pour enregistrer l’e-mail.',
      dang: 'Enregistrement…', loi: 'Impossible d’enregistrer l’e-mail, réessayez dans quelques minutes.', xong: 'Merci ! Le contenu est ouvert.'
    }
  };
  function t(k) { return (CHU[ng()] || CHU.en)[k]; }

  /* ---------- kiểu: dùng biến màu của từng trang, có giá trị dự phòng ---------- */
  var st = document.createElement('style');
  st.textContent =
    '.ke-an{display:none!important}' +
    '.ke-cao:not(.lyrics-collapsed){position:relative;max-height:15em;overflow:hidden}' +
    '.lyrics-collapsed + .ke-moi{display:none}' +
    '.ke-cao:not(.lyrics-collapsed)::after{content:"";position:absolute;left:0;right:0;bottom:0;height:5em;pointer-events:none;' +
      'background:linear-gradient(to bottom,transparent,var(--surface,#fffcf5))}' +
    '.ke-moi{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin:12px 0;padding:12px 14px;' +
      'border:1px dashed var(--line,#e2d8c7);border-radius:14px;background:var(--surface,#fffcf5);color:var(--muted,#6f6459);font-size:.92rem}' +
    '.ke-moi button,.ke-hop button[type=submit]{font:600 .9rem system-ui,sans-serif;padding:9px 14px;border-radius:999px;border:0;cursor:pointer;' +
      'background:var(--clay-ink,#a54d31);color:var(--on-clay,#fff);min-height:40px}' +
    '.ke-hop{max-width:min(440px,calc(100vw - 32px));border:1px solid var(--line,#e2d8c7);border-radius:18px;padding:22px;' +
      'background:var(--surface,#fffcf5);color:var(--ink,#1c1814);box-shadow:0 20px 50px rgba(0,0,0,.25)}' +
    '.ke-hop::backdrop{background:rgba(20,16,12,.45)}' +
    '.ke-hop h2{margin:0 0 6px;font-size:1.2rem}.ke-hop p{margin:0 0 12px;color:var(--muted,#6f6459);font-size:.92rem;line-height:1.5}' +
    '.ke-hop label{display:block;font-size:.88rem;margin:0 0 10px}' +
    '.ke-hop input[type=email]{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:10px 12px;font:inherit;' +
      'border:1px solid var(--line,#e2d8c7);border-radius:10px;background:var(--paper,#fff);color:var(--ink,#1c1814)}' +
    '.ke-hop .ke-dy{display:flex;gap:8px;align-items:flex-start;line-height:1.45}.ke-hop .ke-dy input{margin-top:3px;flex:none}' +
    '.ke-hop .ke-hang{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-top:14px}' +
    '.ke-hop .ke-dong{background:none;border:0;color:var(--muted,#6f6459);text-decoration:underline;cursor:pointer;font:inherit;min-height:40px}' +
    '.ke-hop .ke-tb{min-height:1.3em;font-size:.86rem;margin:8px 0 0}.ke-hop .ke-tb.loi{color:#b3261e}';
  document.head.appendChild(st);

  /* ---------- ẩn phần sau, chèn thẻ mời ---------- */
  var khoi = [], the = [];
  function theMoi(cau) {
    var d = document.createElement('div');
    d.className = 'ke-moi'; d.setAttribute('data-ke-cau', cau || 'moi');
    d.innerHTML = '<span aria-hidden="true">🔒</span><span class="ke-cau"></span><button type="button"></button>';
    d.querySelector('button').addEventListener('click', function () { moHop(null); });
    the.push(d); return d;
  }
  [].forEach.call(document.querySelectorAll('[data-khoa-email]'), function (k) {
    var bc = k.getAttribute('data-khoa-email');
    if (bc === 'cao') {
      k.classList.add('ke-cao'); khoi.push({ cao: k });
      k.parentNode.insertBefore(theMoi(), k.nextSibling);
      return;
    }
    var con = [].slice.call(k.children), giu = -1;
    for (var i = 0; i < con.length; i++) { if (con[i].matches(bc)) { giu = i; break; } }
    if (giu < 0) return;
    var sau = con.slice(giu + 1).filter(function (e) { return !e.matches('script,style,template,.post-links'); });
    if (!sau.some(function (e) { return e.matches('p,ul,ol,h2,h3,figure,table,pre,blockquote,div'); })) return;
    sau.forEach(function (e) { e.classList.add('ke-an'); });
    khoi.push({ an: sau });
    con[giu].parentNode.insertBefore(theMoi(), con[giu].nextSibling);
  });

  /* ---------- nghe thử 30 giây ---------- */
  function catNghe(e) {
    var a = e.target;
    if (!a || a.tagName !== 'AUDIO' || !a.closest('[data-khoa-email-nghe]')) return;
    if (a.currentTime > NGHE_THU) {
      a.pause(); a.currentTime = NGHE_THU;
      var c = a.closest('[data-khoa-email-nghe]') || a.parentNode;
      if (!c.querySelector('.ke-moi')) c.appendChild(theMoi('nghe'));
      veChu(); moHop(null);
    }
  }
  // sự kiện media không nổi bọt nhưng vẫn đi qua pha capture, nên một listener trên document
  // bắt được cả <audio> trang chèn sau (khu Âm nhạc của trangvien.html dựng bằng innerHTML)
  document.addEventListener('timeupdate', catNghe, true);

  /* ---------- nút/liên kết cần email (tải PDF, in CV) ---------- */
  var viecCho = null;
  function chanNut(e) {
    var n = e.target.closest && e.target.closest('[data-khoa-email-nut]');
    if (!n || daMo()) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    moHop(function () {
      // đi cùng thẻ: window.open sau fetch không còn cử chỉ người dùng nên bị chặn popup
      if (n.tagName === 'A') location.href = n.href;
      else n.click();
    });
  }
  document.addEventListener('click', chanNut, true);

  /* ---------- hộp đăng ký (thẻ <dialog>) ---------- */
  var hop = null;
  function taoHop() {
    hop = document.createElement('dialog');
    hop.className = 'ke-hop'; hop.setAttribute('aria-labelledby', 'ke-tieude');
    hop.innerHTML = '<form method="dialog" novalidate>' +
      '<h2 id="ke-tieude"></h2><p class="ke-dan"></p>' +
      '<label><span class="ke-l-email"></span><input type="email" name="email" autocomplete="email" required maxlength="254"></label>' +
      '<label class="ke-dy"><input type="checkbox" name="dongy"><span><span class="ke-l-dy"></span> <a href="chinh-sach-rieng-tu.html#cs-email" class="ke-l-cs"></a></span></label>' +
      '<p class="ke-tb" role="status" aria-live="polite"></p>' +
      '<div class="ke-hang"><button type="button" class="ke-dong"></button><button type="submit"></button></div></form>';
    document.body.appendChild(hop);
    var f = hop.querySelector('form');
    hop.querySelector('.ke-dong').addEventListener('click', function () { viecCho = null; hop.close(); });
    // trangvien.html nghe phím ở window (b đổi xe, c đổi camera, mũi tên, Esc đóng bảng): giữ phím trong hộp
    hop.addEventListener('keydown', function (e) { e.stopPropagation(); });
    hop.addEventListener('close', function () { viecCho = null; });
    f.addEventListener('submit', guiEmail);
    veChu();
  }
  function moHop(viec) {
    if (daMo()) { if (viec) viec(); return; }
    viecCho = viec;
    if (!hop) taoHop();
    if (typeof hop.showModal !== 'function') {   // trình duyệt quá cũ: không chặn
      moHet(); if (viec) viec(); return;
    }
    if (!hop.open) hop.showModal();
    hop.querySelector('input[type=email]').focus();
  }
  function bao(s, loi) { var p = hop.querySelector('.ke-tb'); p.textContent = s; p.classList.toggle('loi', !!loi); }
  function guiEmail(ev) {
    ev.preventDefault();
    var f = ev.target, email = f.email.value.trim();
    if (!EMAIL_RE.test(email) || email.length > 254) { bao(t('sai'), true); f.email.focus(); return; }
    if (!f.dongy.checked) { bao(t('chua'), true); f.dongy.focus(); return; }
    var nut = f.querySelector('button[type=submit]');
    nut.disabled = true; bao(t('dang'));
    var nguon = 'jmh-' + (root.getAttribute('data-khoa-email-nguon') || 'tai-lieu');
    fetch(URL_ + '/rest/v1/rpc/bizon_guest_signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY },
      body: JSON.stringify({ p_email: email, p_consent: true, p_lang: ng() === 'vi' ? 'vi' : 'en', p_source: nguon })
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (j) {
        if (!r.ok) throw new Error((j && j.message) || ('HTTP ' + r.status));
        try { localStorage.setItem(NHO, '1'); } catch (e) {}
        bao(t('xong'));
        var viec = viecCho; viecCho = null;
        setTimeout(function () { hop.close(); moHet(); if (viec) viec(); }, 700);
      });
    }).catch(function (e) {
      nut.disabled = false;
      bao(/không hợp lệ/i.test(String(e && e.message)) ? t('sai') : t('loi'), true);
    });
  }

  /* ---------- mở hết ---------- */
  function moHet() {
    khoi.forEach(function (k) {
      if (k.cao) k.cao.classList.remove('ke-cao');
      if (k.an) k.an.forEach(function (e) { e.classList.remove('ke-an'); });
    });
    the.forEach(function (d) { if (d.parentNode) d.parentNode.removeChild(d); });
    document.removeEventListener('timeupdate', catNghe, true);
    document.removeEventListener('click', chanNut, true);
  }
  // mở ở thẻ khác (cùng trang web) thì thẻ này cũng mở
  window.addEventListener('storage', function (e) { if (e.key === NHO && e.newValue) moHet(); });

  /* ---------- chữ theo ngôn ngữ ---------- */
  function veChu() {
    the.forEach(function (d) {
      d.querySelector('.ke-cau').textContent = t(d.getAttribute('data-ke-cau') === 'nghe' ? 'nghe' : 'moi');
      d.querySelector('button').textContent = t('nut');
    });
    if (!hop) return;
    hop.querySelector('#ke-tieude').textContent = t('tieude');
    hop.querySelector('.ke-dan').textContent = t('dan');
    hop.querySelector('.ke-l-email').textContent = t('email');
    hop.querySelector('.ke-l-dy').textContent = t('dongy');
    hop.querySelector('.ke-l-cs').textContent = t('cs');
    hop.querySelector('.ke-dong').textContent = t('dong');
    hop.querySelector('button[type=submit]').textContent = t('gui');
  }
  veChu();
  if ('MutationObserver' in window) {
    new MutationObserver(veChu).observe(root, { attributes: true, attributeFilter: ['lang'] });
  }
  window.__khoaEmail = { moHet: moHet, soKhoi: function () { return khoi.length; }, soNghe: function () { return document.querySelectorAll('[data-khoa-email-nghe] audio').length; } };
})();
