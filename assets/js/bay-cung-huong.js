/* «Bay cùng Hương» — chuyến bay có lời kể qua sáu chương trang chủ (13/12/2026, kế hoạch Vũ trụ 3D, PR 4).
 * Chỉ chạy khi khách bấm nút «Bay cùng Hương». Mỗi chương: bay tới chương (dùng chính thanh chương #vt-ray của
 * assets/js/vu-tru-chuong.js, nên khối «Xem thêm» của Nghiên cứu tự mở), hiện phụ đề, đọc lời kể, rồi tự sang chương sau.
 * Giọng đọc, theo thứ tự ưu tiên:
 *   1. giọng chị thu sẵn: assets/audio/bay-cung-huong/<vi|en|fr>/01.mp3 … 06.mp3, khai trong danh-sach.json cùng thư mục
 *      (chưa có thì bỏ qua);
 *   2. giọng đọc có sẵn trên máy khách (Web Speech), đọc từng câu cho khỏi bị cắt giữa chừng;
 *   3. không có giọng nào hoặc khách tắt tiếng: chỉ phụ đề, tự sang chương theo độ dài lời.
 * Phụ đề luôn hiện (aria-live). Có nút tạm dừng, chương sau, tắt tiếng, dừng; phím Esc dừng. Khách tự cuộn (bánh xe, vuốt,
 * phím cuộn) thì dừng chuyến bay, như «Tự khám phá» của Gravity Lab. Nhạc của trang không tắt: nó tự nhỏ xuống dưới lời kể rồi lên lại (từ 13/12/2026).
 * 17/12/2026 (chị: «Hương AI dẫn tour thì bạn cho tự động và thủ công»): hai chế độ, đổi ngay trên bảng, máy nhớ lựa chọn.
 *   · Tự động: như trước, kể xong một chặng thì tự bay sang chặng sau; khách tự cuộn thì dừng chuyến bay.
 *   · Thủ công: kể xong thì chờ; khách bấm «Chặng trước», «Chặng sau», hoặc tự cuộn tới chặng nào Hương kể chặng ấy.
 * 18/12/2026 (Ghép): chặng 2, 3 bay tới hồi 3–4 («toi»); chặng 6 vẫn bay xuống phần liên hệ, chỉ nhận vùng hồi 5 («vung»)
 *   khi khách tự cuộn. Hồi 3–5 ẩn thì theo thanh chương.
 * 19/12/2026 (hướng A): hồi 3–5 chuyển sang nghien-cuu.html; chặng 2 bay tới ba thẻ «Ba câu hỏi» (#ba-cau-hoi), chặng 3 và 6
 *   theo thanh chương như các chặng khác. Mỗi lần sang chặng phát sự kiện «bch-chang» (số chặng, từ 0) để quả địa cầu ở
 *   đầu trang (dia-cau-tuong-tac.js) bật lớp hợp lời kể.
 * 21/12/2026 (chị: tour tự động vẫn lỗi): cảnh vũ trụ «02 · Nghiên cứu» (#canh-research) đã có lại ngay sau Bến sông, còn
 *   «Ba câu hỏi» nằm dưới cảnh Cầu Ô Thước, nên chặng 2 bay vượt qua chặng 3–6 rồi chặng 3 lại nhảy ngược lên. Bỏ «toi» của
 *   chặng 2: cả sáu chặng theo thanh chương, đi một chiều từ trên xuống.
 * © 2026 Đỗ Thùy Hương. */
(function () {
  'use strict';
  var nutMo = document.getElementById('vt-bay'), bang = document.getElementById('bch-bang'), ray = document.getElementById('vt-ray');
  var nutDau = document.getElementById('bs-nghe'), nutVua = nutMo, keTaiCho = false;   // nút ở đầu trang (18/12/2026); nút vừa bấm
  if (!nutMo || !bang || !ray) return;

  var LOI = [
    { id: 'ben-song',
      vi: 'Xin chào, tôi là Đỗ Thùy Hương, giảng viên và nhà nghiên cứu ở đồng bằng sông Cửu Long. Phù sa quê tôi theo dòng Mekong xuôi về, có hạt đi hàng nghìn cây số. Nhiều doanh nghiệp cũng rời quê nhà, ra tận thị trường nước ngoài. Tôi nghiên cứu xem những chuyến đi ấy mang về được gì. Mời bạn bay cùng tôi, từ phù sa tới sông Ngân.',
      en: 'Hello, I am Do Thuy Huong, a lecturer and researcher in the Mekong Delta of Viet Nam. Where I come from, some grains of silt have travelled thousands of kilometres down the Mekong to reach us. Many firms leave home too, for markets abroad, and I study what the journey brings them. Come and fly with me, from the silt to the Milky Way.',
      fr: 'Bonjour, je suis Do Thuy Huong, enseignante et chercheuse dans le delta du Mékong, au Viêt Nam. Chez moi, certains grains de limon ont descendu le Mékong sur des milliers de kilomètres avant d’arriver. Bien des entreprises quittent elles aussi leur pays, pour des marchés étrangers, et j’étudie ce que le voyage leur rapporte. Envolez-vous avec moi, du limon jusqu’à la Voie lactée.' },
    { id: 'research',
      vi: 'Ra nước ngoài, doanh nghiệp có khá hơn không? Phó giáo sư, tiến sĩ Phan Anh Tú và tôi đã gộp kết quả của một trăm mười ba nghiên cứu để tìm câu trả lời. Tính trung bình, doanh nghiệp hoạt động ở nước ngoài nhiều hơn có kết quả tốt hơn, nhưng chỉ một chút. Còn từng nghiên cứu thì mỗi bài mỗi khác, như mỗi hành tinh đi một quỹ đạo riêng.',
      en: 'Does going abroad pay off for firms? Associate Professor Phan Anh Tu and I pooled one hundred and thirteen studies to find out. On average, firms that do more of their business abroad perform better, but only by a little. The studies themselves differ widely, like planets, each in its own orbit.',
      fr: 'Une entreprise se porte-t-elle mieux quand elle part à l’étranger ? Avec Phan Anh Tu, professeur associé, nous avons réuni cent treize études pour le savoir. En moyenne, les entreprises les plus présentes à l’étranger font un peu mieux, mais à peine. Et d’une étude à l’autre, les résultats varient beaucoup : à chaque planète son orbite.' },
    { id: 'ban-do-50',
      vi: 'Vì sao khác nhau nhiều đến vậy? Tôi đang tìm lời giải trên tấm bản đồ này, ở năm mươi nền kinh tế châu Á – Thái Bình Dương. Có nơi điện ổn định, hàng qua hải quan nhanh; có nơi thì chưa. Mỗi bến có một luật chơi riêng.',
      en: 'Why do the results differ so much? I am looking for the answer on this map, across fifty Asia-Pacific economies. In some places the power is steady and customs are quick; in others, not yet. Each shore has its own rules of the game.',
      fr: 'Pourquoi de telles différences ? Je cherche la réponse sur cette carte, dans cinquante économies d’Asie-Pacifique. Ici, le courant est stable et la douane rapide ; là, pas encore. Chaque rive a ses propres règles du jeu.' },
    { id: 'teaching',
      vi: 'Tìm được gì, tôi mang về lớp học. Tám học phần, môn nào cũng có học liệu mở do tôi xây dựng, một mình hoặc cùng đồng nghiệp. Vào trò chơi mô phỏng, sinh viên tự ra quyết định, thấy kết quả, rồi cùng nhau bàn xem tại sao.',
      en: 'What I find, I bring back to class. Eight courses, each with open materials I made, alone or with colleagues. In the simulation games, students make their own decisions, see what happens, and then, together, work out why.',
      fr: 'Ce que je trouve, je l’apporte en classe. Huit cours, chacun avec des ressources ouvertes que j’ai créées, seule ou avec des collègues. Dans les jeux de simulation, les étudiants décident eux-mêmes, voient le résultat, puis cherchent ensemble à comprendre pourquoi.' },
    { id: 'projects',
      vi: 'Một phần lớp học ấy có thể đi cùng bạn. Tôi tự viết ứng dụng để sinh viên tập điều hành doanh nghiệp, ôn bài, hay tìm hiểu dòng vốn nước ngoài ngay trên điện thoại và máy tính. Ứng dụng nào cũng mở được trên web. Bạn ghé trang Ứng dụng, xem cái nào hợp với mình nhé.',
      en: 'You can take a little of that classroom with you, too. I write apps that let students practise running a business, review their lessons, or explore foreign investment, on a phone or a computer. Every one of them opens on the web. Visit the Apps page and see which one suits you.',
      fr: 'Un peu de cette classe peut aussi voyager avec vous. J’écris des applications pour que les étudiants s’exercent à diriger une entreprise, révisent leurs cours ou explorent les investissements étrangers, sur téléphone comme sur ordinateur. Toutes s’ouvrent aussi sur le web. Passez voir la page Applications et choisissez celle qui vous convient.' },
    { id: 'lien-he-nhanh',
      vi: 'Chuyện xưa kể rằng đàn chim ô thước kết cánh thành cầu qua sông Ngân, cho Ngưu Lang và Chức Nữ gặp nhau. Tôi cũng muốn bắc một nhịp cầu như thế, nối nghiên cứu với lớp học. Nếu bạn muốn cùng nghiên cứu, mời tôi thỉnh giảng hay đưa BizOn vào lớp, bạn cứ viết thư cho tôi. Cảm ơn bạn đã bay cùng Hương.',
      en: 'In an old story, magpies link their wings to make a bridge across the Milky Way, so that two parted lovers can meet. I would like to build one too, between research and the classroom. If you would like a research partner, a guest lecturer, or BizOn in your class, please write to me. Thank you for flying with Huong.',
      fr: 'Selon un vieux conte, des pies unissent leurs ailes en un pont sur la Voie lactée, pour que deux amoureux séparés se retrouvent. J’aimerais en bâtir un, moi aussi, entre la recherche et la salle de classe. Si vous souhaitez mener une recherche avec moi, m’inviter à donner un cours ou utiliser BizOn avec vos étudiants, écrivez-moi. Merci d’avoir fait le voyage avec Huong.' }
  ];
  var NHAN = { vi: { dung: 'Tạm dừng', tiep: 'Tiếp tục', sau: 'Chặng sau', tat: 'Tắt tiếng', bat: 'Bật tiếng', thoat: 'Dừng chuyến bay', het: 'Hết chuyến bay. Cảm ơn bạn!', chuong: 'Chặng',
      truoc: 'Chặng trước', truocN: 'Trước', sauN: 'Sau', thoatN: 'Dừng', td: 'Tự động', tc: 'Thủ công', nhom: 'Chế độ dẫn tour', goiY: 'Bấm «Chặng sau» hoặc tự cuộn: tới chặng nào, Hương kể chặng ấy.' },
    en: { dung: 'Pause', tiep: 'Resume', sau: 'Next stop', tat: 'Mute', bat: 'Unmute', thoat: 'End the flight', het: 'The flight is over. Thank you!', chuong: 'Stop',
      truoc: 'Previous stop', truocN: 'Back', sauN: 'Next', thoatN: 'End', td: 'Auto', tc: 'Manual', nhom: 'Tour mode', goiY: 'Tap “Next stop” or scroll: Huong narrates the stop you reach.' },
    fr: { dung: 'Pause', tiep: 'Reprendre', sau: 'Étape suivante', tat: 'Couper le son', bat: 'Activer le son', thoat: 'Arrêter le vol', het: 'Fin du vol. Merci !', chuong: 'Étape',
      truoc: 'Étape précédente', truocN: 'Préc.', sauN: 'Suiv.', thoatN: 'Arrêter', td: 'Auto', tc: 'Manuel', nhom: 'Mode de visite', goiY: 'Touchez « Étape suivante » ou faites défiler : Huong raconte l’étape atteinte.' } };
  var MA = { vi: 'vi-VN', en: 'en-US', fr: 'fr-FR' };
  var giam = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var coGiong = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  function ngonNgu() { var l = document.documentElement.getAttribute('lang') || 'vi'; return LOI[0][l] ? l : 'vi'; }

  var eSo = bang.querySelector('.bch-so'), eLoi = bang.querySelector('.bch-loi'),
    nDung = bang.querySelector('.bch-dung'), nSau = bang.querySelector('.bch-sau'), nTieng = bang.querySelector('.bch-tieng'), nThoat = bang.querySelector('.bch-thoat'),
    nTruoc = bang.querySelector('.bch-truoc'), nTD = bang.querySelector('.bch-td'), nTC = bang.querySelector('.bch-tc'), eNhom = bang.querySelector('.bch-chedo'), eGoiY = bang.querySelector('.bch-goi-y');
  // chế độ dẫn tour: tự động (mặc định) hoặc thủ công; máy nhớ lựa chọn lần trước
  var KHOA_CD = 'jshuong-bch-che-do', thuCong = false, choBam = false;   // choBam: đã kể xong chặng, đang chờ khách (thủ công)
  try { thuCong = localStorage.getItem(KHOA_CD) === 'thu-cong'; } catch (e) {}
  var dangBay = false, tamDung = false, imLang = false, chuong = 0, cau = [], soCau = 0, hen = 0, luot = 0, amThanh = null, giongChi = {}, dungGiongChi = false;

  // giọng chị thu sẵn (nếu có): danh-sach.json là mảng tên tệp theo thứ tự chương
  function taiGiongChi(l) {
    if (giongChi[l] !== undefined) return Promise.resolve(giongChi[l]);
    if (!window.fetch) return Promise.resolve(giongChi[l] = null);
    return fetch('assets/audio/bay-cung-huong/' + l + '/danh-sach.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (ds) { return (giongChi[l] = Array.isArray(ds) && ds.length >= LOI.length ? ds : null); }, function () { return (giongChi[l] = null); });
  }
  function chonGiong(l) {
    if (!coGiong) return null;
    var ds = speechSynthesis.getVoices() || [], dung = ds.filter(function (v) { return v.lang && v.lang.replace('_', '-').toLowerCase().indexOf(l) === 0; });
    return dung.filter(function (v) { return v.lang.replace('_', '-') === MA[l]; })[0] || dung[0] || null;
  }
  function tachCau(t) { return (t.match(/[^.!?;:]+[.!?;:]*/g) || [t]).map(function (s) { return s.trim(); }).filter(Boolean); }

  function veNut() {
    var n = NHAN[ngonNgu()];
    nDung.textContent = tamDung ? '▶ ' + n.tiep : '❚❚ ' + n.dung;
    // điện thoại hẹp: nhãn ngắn cho vừa ba cột, tên đầy đủ nằm ở aria-label
    var hep = !!(window.matchMedia && matchMedia('(max-width:600px)').matches);
    nSau.textContent = '⏭ ' + (hep ? n.sauN : n.sau); nSau.setAttribute('aria-label', n.sau);
    nTieng.textContent = imLang ? '🔈 ' + n.bat : '🔇 ' + n.tat;
    nThoat.textContent = '✕ ' + (hep ? n.thoatN : n.thoat); nThoat.setAttribute('aria-label', n.thoat);
    nSau.hidden = chuong >= LOI.length - 1;
    if (nTruoc) { nTruoc.textContent = '⏮ ' + (hep ? n.truocN : n.truoc); nTruoc.setAttribute('aria-label', n.truoc); nTruoc.hidden = !thuCong || chuong < 1; }
    if (nTD && nTC) {
      nTD.textContent = n.td; nTC.textContent = n.tc;
      nTD.setAttribute('aria-pressed', String(!thuCong)); nTC.setAttribute('aria-pressed', String(thuCong));
      if (eNhom) eNhom.setAttribute('aria-label', n.nhom);
    }
    if (eGoiY) { eGoiY.textContent = n.goiY; eGoiY.hidden = !thuCong; }
    bang.classList.toggle('bch-cho', thuCong && choBam);
  }
  // kể xong một chặng: tự động thì bay tiếp, thủ công thì chờ khách bấm hoặc cuộn
  function hetChuong(ma) {
    hen = setTimeout(function () {
      if (ma !== luot || !dangBay) return;
      if (thuCong) { choBam = true; ne(false); veNut(); } else sangChuong(chuong + 1);
    }, 900);
  }
  /* 13/12/2026: nhạc không còn bị tắt khi cất cánh. Lúc lời dẫn đang nói, nhạc tự nhỏ xuống (HUONG_MUSIC.duck) để
     không lấn tiếng, rồi lên lại khi tạm dừng, tắt tiếng lời dẫn hoặc hạ cánh. Giữa hai chặng vẫn giữ mức nhỏ để
     nhạc không phập phồng. Chỉ có phụ đề (không có giọng) thì không hạ nhạc. */
  var dangNe = false;
  function ne(on) { on = !!on; if (on === dangNe) return; dangNe = on; try { var M = window.HUONG_MUSIC; if (M && M.duck) M.duck(on); } catch (e) {} }
  function im() {
    clearTimeout(hen); hen = 0;
    if (coGiong) try { speechSynthesis.cancel(); } catch (e) {}
    if (amThanh) { amThanh.onended = null; try { amThanh.pause(); } catch (e) {} amThanh = null; }
  }
  // đọc tiếp từ câu soCau của chương hiện tại; xong cả chương thì sang chương sau
  function docTiep(l) {
    var ma = ++luot;
    if (!dangBay || tamDung) return;
    if (soCau >= cau.length) { hetChuong(ma); return; }
    var c = cau[soCau], giong = imLang ? null : chonGiong(l);
    function xong() { if (ma !== luot || !dangBay || tamDung) return; soCau++; docTiep(l); }
    if (!giong) { ne(false); hen = setTimeout(xong, Math.max(1800, c.length * 70)); return; } // chỉ phụ đề: khoảng 14 ký tự mỗi giây
    ne(true);
    var u = new SpeechSynthesisUtterance(c); u.voice = giong; u.lang = giong.lang; u.rate = l === 'vi' ? 1 : 0.98;
    var gac = setTimeout(xong, Math.max(4000, c.length * 140)); // phòng khi trình duyệt không báo «end»
    u.onend = u.onerror = function () { clearTimeout(gac); xong(); };
    speechSynthesis.speak(u);
  }
  function docChuong() {
    var l = ngonNgu(), t = LOI[chuong][l]; cau = []; soCau = 0; dungGiongChi = false; choBam = false;
    eSo.textContent = NHAN[l].chuong + ' ' + (chuong + 1) + '/' + LOI.length; eLoi.textContent = t; veNut();
    taiGiongChi(l).then(function (ds) {
      if (!dangBay || tamDung) return;
      if (ds && !imLang) { // giọng chị: một tệp cho cả chương
        dungGiongChi = true; var ma = ++luot; amThanh = new Audio('assets/audio/bay-cung-huong/' + l + '/' + ds[chuong]);
        ne(true);
        amThanh.onended = function () { if (ma === luot) hetChuong(ma); };
        amThanh.play().catch(function () { amThanh = null; dungGiongChi = false; cau = tachCau(t); soCau = 0; docTiep(l); });
        return;
      }
      cau = tachCau(t); soCau = 0; docTiep(l);
    });
  }
  function dichCua(i, vung) { var id = LOI[i] && (LOI[i].toi || (vung && LOI[i].vung)), el = id && document.getElementById(id); return el && el.getClientRects().length ? el : null; }
  // thủ công: chặng ở chỗ khách đang xem (vùng hồi 3–5 theo «toi», ngoài ra theo thanh chương)
  function chuongTaiCho() {
    var moc = innerHeight * 0.4, k = -1, day = -Infinity, i, el, r;
    for (i = 0; i < LOI.length; i++) {
      el = dichCua(i, true); if (!el) continue;
      r = el.getBoundingClientRect(); day = Math.max(day, r.bottom);
      if (r.top <= moc && (k < 0 || r.top > dichCua(k, true).getBoundingClientRect().top)) k = i;
    }
    if (day > moc) return k < 0 ? 0 : k;
    // qua hồi 5 mà chưa tới thẻ chặng nào: thanh chương không tô gì, giữ chặng đang kể
    var a = ray.querySelector('a[aria-current]'), id = a ? (a.getAttribute('href') || '').slice(1) : '';
    for (i = 0; i < LOI.length; i++) if (LOI[i].id === id) return i;
    return -1;
  }
  function baoChang(i) { try { document.dispatchEvent(new CustomEvent('bch-chang', { detail: i })); } catch (e) {} }
  function sangChuong(i) {
    im(); ++luot;
    if (i >= LOI.length) { ketThuc(true); return; }
    if (i < 0) i = 0;
    chuong = i; tamDung = false; choBam = false; baoChang(i);
    var a = ray.querySelector('a[href="#' + LOI[i].id + '"]');
    var taiCho = keTaiCho && i === 0; keTaiCho = false;   // vừa bấm ở đầu trang: chặng 1 kể tại chỗ, một lần
    var dich = dichCua(i);
    dangTuBay = true;
    if (!taiCho) { if (dich) dich.scrollIntoView({ behavior: giam ? 'instant' : 'smooth', block: 'start' }); else if (a) a.click(); }
    setTimeout(function () { dangTuBay = false; }, 200);
    var ma = luot; hen = setTimeout(function () { if (ma === luot && dangBay) docChuong(); }, giam ? 250 : 1300);
    eSo.textContent = NHAN[ngonNgu()].chuong + ' ' + (i + 1) + '/' + LOI.length; eLoi.textContent = '…'; veNut();
  }
  var dangTuBay = false;
  function batDau() {
    if (dangBay) return;
    dangBay = true; tamDung = false; bang.hidden = false; document.documentElement.classList.add('bch-dang-bay');
    // chặng 3 (bản đồ 50 nền kinh tế) nằm trong khối Nghiên cứu thu gọn: mở sẵn để thanh chương và chế độ thủ công thấy được
    var nc = document.getElementById('research'), ncNut = nc && nc.querySelector('.xem-them-nc');
    if (nc) nc.classList.add('mo-nc'); if (ncNut) ncNut.setAttribute('aria-expanded', 'true');
    SU_KIEN.forEach(function (ev) { addEventListener(ev, tuCuon, { capture: true, passive: true }); });
    if (coGiong) try { speechSynthesis.getVoices(); } catch (e) {}
    sangChuong(0);
    nDung.focus({ preventScroll: true });
  }
  function ketThuc(xongHet) {
    im(); ++luot; dangBay = false; tamDung = false; choBam = false; ne(false);
    document.documentElement.classList.remove('bch-dang-bay');
    SU_KIEN.forEach(function (ev) { removeEventListener(ev, tuCuon, true); });
    if (xongHet) { eSo.textContent = ''; eLoi.textContent = NHAN[ngonNgu()].het; nDung.hidden = nSau.hidden = nTieng.hidden = true; if (nTruoc) nTruoc.hidden = true; if (eGoiY) eGoiY.hidden = true; hen = setTimeout(dong, 3500); }
    else dong();
  }
  function dong() { bang.hidden = true; nDung.hidden = nTieng.hidden = false; try { var gap = nutVua.closest('details:not([open])'); (gap ? gap.querySelector('summary') : nutVua).focus({ preventScroll: true }); } catch (e) {} }
  // khách tự cuộn: dừng chuyến bay (phím trong bảng điều khiển thì không tính)
  var SU_KIEN = ['wheel', 'touchmove', 'keydown'], PHIM = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '];
  function tuCuon(e) {
    if (!dangBay || dangTuBay) return;
    if (e.type === 'keydown') { if (e.key === 'Escape') { ketThuc(false); return; } if ((e.target instanceof Node && bang.contains(e.target)) || PHIM.indexOf(e.key) < 0) return; }
    if (e.type === 'touchmove' && e.target instanceof Node && bang.contains(e.target)) return;
    // đang chạm để xoay quả địa cầu (vu-tru-trang-chu.js): không phải tự cuộn
    if (e.type === 'touchmove' && document.documentElement.classList.contains('vt-cham-cau')) return;
    // quả địa cầu tương tác ở đầu trang (dia-cau-tuong-tac.js): vuốt hay bấm mũi tên trên nó là xoay địa cầu, không phải cuộn
    if (e.target instanceof Element && e.target.closest('[data-dia-cau-tt]')) return;
    if (thuCong) return;   // thủ công: khách cứ cuộn, Hương kể theo chặng khách tới (xem theoRay)
    ketThuc(false);
  }
  // Thủ công: thanh chương đổi chặng đang xem (aria-current) thì Hương kể chặng ấy, chờ 0,7 giây cho khách cuộn xong
  var henRay = 0;
  function theoRay() {
    if (!dangBay || !thuCong || dangTuBay) return;
    var i = chuongTaiCho();
    clearTimeout(henRay);
    if (i < 0 || i === chuong) return;
    henRay = setTimeout(function () {
      if (!dangBay || !thuCong || i === chuong) return;
      im(); ++luot; chuong = i; tamDung = false; choBam = false; baoChang(i);
      eSo.textContent = NHAN[ngonNgu()].chuong + ' ' + (i + 1) + '/' + LOI.length; veNut();
      docChuong();
    }, 700);
  }
  if ('MutationObserver' in window) new MutationObserver(theoRay).observe(ray, { attributes: true, subtree: true, attributeFilter: ['aria-current'] });
  addEventListener('scroll', function () { if (dangBay && thuCong) theoRay(); }, { passive: true });
  function datCheDo(tc) {
    if (tc === thuCong) return;
    thuCong = tc; try { localStorage.setItem(KHOA_CD, tc ? 'thu-cong' : 'tu-dong'); } catch (e) {}
    // đang chờ ở cuối chặng mà chuyển sang tự động: bay tiếp luôn
    if (!tc && dangBay && choBam && !tamDung) { choBam = false; veNut(); sangChuong(chuong + 1); return; }
    veNut();
  }
  // chạy tiếp chương đang dở: đang bay giữa hai chương thì bay lại; giọng thu sẵn thì đọc lại cả chương; giọng máy thì từ câu đang dở
  function tiepTuc() {
    var l = ngonNgu();
    if (eLoi.textContent === '…') { sangChuong(chuong); return; }
    if (thuCong && choBam) return;   // đã kể xong chặng này, đang chờ khách
    if (dungGiongChi || (giongChi[l] && !imLang) || !cau.length) { docChuong(); return; }
    docTiep(l);
  }
  nutMo.hidden = false;
  nutMo.addEventListener('click', function () { if (dangBay) return; nutVua = nutMo; batDau(); });
  // 18/12/2026: nút thứ hai ở đầu trang (#bs-nghe), cạnh «Cuộn tiếp». Nút cũ nằm sâu dưới phần Nghiên cứu nên khách ở
  // đầu trang chỉ nghe nhạc mà không biết có giọng kể. Bấm từ đây thì chặng 1 kể tại chỗ (đoạn phù sa đang hiện ngay
  // trên màn), không cuộn lại; từ chặng 2 mới bay như thường. Hạ cánh thì trả tiêu điểm về đúng nút đã bấm.
  if (nutDau) { nutDau.hidden = false; nutDau.addEventListener('click', function () { if (dangBay) return; nutVua = nutDau; keTaiCho = true; batDau(); }); }
  nDung.addEventListener('click', function () {
    if (!dangBay) return;
    tamDung = !tamDung;
    if (tamDung) { im(); ++luot; ne(false); } else tiepTuc();
    veNut();
  });
  nSau.addEventListener('click', function () { if (dangBay) sangChuong(chuong + 1); });
  if (nTruoc) nTruoc.addEventListener('click', function () { if (dangBay) sangChuong(chuong - 1); });
  if (nTD) nTD.addEventListener('click', function () { datCheDo(false); });
  if (nTC) nTC.addEventListener('click', function () { datCheDo(true); });
  nTieng.addEventListener('click', function () {
    imLang = !imLang; veNut(); if (imLang) ne(false);
    if (dangBay && !tamDung) { im(); ++luot; tiepTuc(); }
  });
  nThoat.addEventListener('click', function () { ketThuc(false); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && dangBay && !tamDung) { tamDung = true; im(); ++luot; ne(false); veNut(); } });
})();
