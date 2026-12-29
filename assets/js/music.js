/* ============================================================
   HUONG MUSIC - hệ thống âm nhạc «Je suis Hương»
   (1) Nút nhạc nổi: gợi ý bài hát theo tâm trạng (buồn/vui/bình thường) và nhạc tần số (432/528 Hz)
   (2) Nhạc nền theo bối cảnh từng khu trong trang viên 3D
   Bài hát: songbook assets/audio/*, M-AIDA assets/audio/maida/*,
            BizOn assets/audio/bizon/*
   ============================================================ */
(function () {
  'use strict';

  /* ---------- DANH SÁCH BÀI HÁT ---------- */
  var A = 'assets/audio/';
  var SONGS = {
    // Songbook gốc - trang chủ chọn mặc định
    official:      { t: 'Je m\'appelle Hương',            f: A + 'track05.mp3' },
    track01:       { t: 'Je voudrais te parler',         f: A + 'track01.mp3' },
    track02:       { t: 'Đèn vẫn còn sáng',              f: A + 'track02-den-van-con-sang.mp3' },
    track03:       { t: 'The Lamp Still Burns',          f: A + 'track03.mp3' },
    track04:       { t: 'Hai Mươi Sáu Năm Sau',          f: A + 'track04-hai-muoi-sau-nam-sau.mp3' },
    track04_v2:    { t: 'Hai Mươi Sáu Năm Sau (v2)',     f: A + 'track04-26-nam-sau-v2.mp3' },
    // Track 05 «A Father’s Song» - hai bản thu đang dùng, đúng như trang Âm nhạc liệt kê
    // 04/12/2026: chị ẩn bản tiếng Việt «Ba gọi con về»; không còn trong danh sách phát nào.
    // track05_vi:    { t: 'Ba gọi con về (Tiếng Việt)', f: A + 'track05-father-song-vi.mp3' },
    track05_v2:    { t: 'A Father’s Song (v2)',        f: A + 'track05-father-song-v2.mp3' },
    track05_v1:    { t: 'A Father’s Song (v1)',        f: A + 'track05-father-song-v1.mp3' },
    // Track 07 co hai ban dung cua CUNG mot ban thu; ban duoi la ban dung truoc.
    le_ciel_quitte:{ t: 'Le ciel que tu n\u2019as jamais quitt\u00e9', f: A + 'le-ciel-que-tu-nas-jamais-quitte.mp3' },
    le_ciel:       { t: 'Le ciel que tu gardes',        f: A + 'le-ciel-que-tu-gardes.mp3' },
    mekong_sunfire:{ t: 'Mekong Sunfire',                 f: A + 'mekong-sunfire.mp3' },
    mekong_rise:   { t: 'Mekong Sunfire · Rise With The River', f: A + 'mekong-sunfire-rise-with-the-river.mp3', main: true },
    // 13/12/2026: «Harbor Light» (ballad R&B lời Việt, 4:29) - bài mặc định khi khách mở nhạc ở giao diện Vũ trụ tới 17/12/2026 (từ đó là mekong_rise)
    harbor_light:  { t: 'Harbor Light',                   f: A + 'harbor-light.mp3' },
    // 19/12/2026 (chị: «Cho bài golden silt journey, returning to shore, người trao ta chân trời vào các bài hát ở trang chủ»).
    // Bản thu lấy đúng bản trang Âm nhạc đặt đầu mỗi mục: «Returning to Shore» bản 5 (lời Anh, bản của MV), «Golden Silt
    // Journey · Bến phù sa» bản 2 (khác bản BizOn «Journey Golden Silt» ở trên), «Người trao ta chân trời» trong mục Biển đảo.
    golden_silt:   { t: 'Golden Silt Journey · Bến phù sa', f: A + 'golden-silt-journey-2.mp3' },
    returning_shore:{ t: 'Returning to Shore',            f: A + 'tro-ve-bo-5.mp3' },
    nguoi_trao:    { t: 'Người trao ta chân trời',        f: A + 'nguoi-trao-ta-chan-troi.mp3' },

    // M-AIDA
    maida_official:        { t: 'M-AIDA · Official',           f: A + 'maida/maida_song_official.mp3' },
    maida_heartbeat:       { t: 'M-AIDA · Heartbeat',          f: A + 'maida/maida_song_heartbeat.mp3' },
    maida_heartbeat2:      { t: 'M-AIDA · Heartbeat (r2)',     f: A + 'maida/maida_song_heartbeat_remix2.mp3' },
    maida_brandpassport:   { t: 'M-AIDA · Brand Passport',     f: A + 'maida/maida_song_brand_passport.mp3' },
    maida_instrumental:    { t: 'M-AIDA · Instrumental',       f: A + 'maida/maida_song_instrumental.mp3' },
    maida_lhumain:         { t: "M-AIDA · L'humain",           f: A + 'maida/maida_song_lhumain.mp3' },
    maida_monhistoire:     { t: 'M-AIDA · Mon Histoire',       f: A + 'maida/maida_song_mon_histoire.mp3' },
    maida_larecherche:     { t: 'M-AIDA · La Recherche (r2)',  f: A + 'maida/maida_song_la_recherche_remix2.mp3' },
    maida_scholars:        { t: 'M-AIDA · Scholars Final Say', f: A + 'maida/maida_song_scholars_final_say.mp3' },
    maida_heartbeat_v8:    { t: 'M-AIDA · The Heartbeat of M-AIDA', f: A + 'maida-heartbeat-of-maida.mp3' },
    maida_preuves_v8:      { t: 'M-AIDA · Que les preuves décident', f: A + 'maida-que-les-preuves-decident.mp3' },

    // BizOn
    bizon_batnghiep:   { t: 'BizOn · Bật Nghiệp',            f: A + 'bizon/bat-nghiep.mp3' },
    bizon_theme:       { t: 'BizOn · Theme',                 f: A + 'bizon/bizon-theme.mp3' },
    bizon_doiphusa:    { t: 'BizOn · Đồi Phú Sa',            f: A + 'bizon/doi-phu-sa.mp3' },
    bizon_mekong:      { t: 'BizOn · Mekong River',          f: A + 'bizon/mekong-river-v2.mp3' },
    bizon_journey:     { t: 'BizOn · Journey Golden Silt',   f: A + 'bizon/journey-golden-silt.mp3' },
    bizon_world_en:    { t: 'BizOn · Hương & the World (EN)',f: A + 'bizon/huong-and-the-world-en.mp3' },
    bizon_world_fr:    { t: "BizOn · Hương et le monde",     f: A + 'bizon/huong-et-le-monde.mp3' },
    bizon_vnt:         { t: 'BizOn · Việt Nam Trong Tim',    f: A + 'bizon/viet-nam-trong-tim.mp3' },
    bizon_vudubebaycao:{ t: 'BizOn · Vừa Đủ Để Bay Cao',     f: A + 'bizon/vua-du-de-bay-cao.mp3' },
    bizon_onreturn:    { t: 'BizOn · Hương on Return',     f: A + 'bizon/huong-on-return.mp3' },

    // Gravity Lab - bài chủ đề hai thứ tiếng (12/12/2026), chép nguyên vẹn từ kho Gravity-Lab (public/music/)
    // 22/12/2026: bài chủ đề «Hương Station» (5:25, lời Anh, Việt, Pháp), bài mặc định của giao diện Vũ trụ ở mọi ngôn ngữ
    // 22/12/2026 (tối): chị gửi bản thu mới (6:28) thay bản đầu; tệp cũ giữ nguyên, bài trỏ sang tệp -v3
    huong_station:  { t: 'La Maison de Madame Hương (From the Mekong to the Stars)', f: A + 'huong-station-la-maison-de-madame-huong-v3.mp3' },
    // 29/12/2026: bài đón năm mới (6:38, lời Việt, Anh, Pháp, có đoạn đếm ngược); là bài mặc định trong dịp năm mới (xem baiMacDinh())
    truoc_binh_minh: { t: 'Trước ánh bình minh (Before the First Light)', f: A + 'truoc-anh-binh-minh.mp3' },
    // ng: giao diện nào thì bản này là bài mặc định (18/12/2026, xem baiMacDinh())
    gravity_vi:     { t: 'Gravity Lab · Từ một quả táo rơi',            f: A + 'gravity/tu-mot-qua-tao-roi.mp3', ng: ['vi'] },
    gravity_en:     { t: 'Gravity Lab · From an Apple to the Stars',    f: A + 'gravity/from-an-apple-to-the-stars.mp3', ng: ['en', 'fr'] },

    // Nhạc tần số thư giãn (solfeggio) - khuôn viên trang viên
    tranquien_528:   { t: 'Tần số 528 Hz · Trang viên',    f: A + 'solfeggio_528.mp3' },
    tranquien_432:   { t: 'Tần số 432 Hz · Trang viên',    f: A + 'solfeggio_432.mp3' }
  };

  /* ---------- GỢI Ý THEO TÂM TRẠNG ---------- */
  /* mood: 'buon' | 'vui' | 'binhthuong'
     Nguồn chính: Songbook «Je m'appelle Hương» (5 bài · 12 bản thu)
     Bài M-AIDA / BizOn có sẵn làm bài bổ sung */
  var MOODS = {
    buon: {
      icon: '😢',
      vi: { tieude: 'Hôm nay có chút buồn?', noi: 'Để Hương hát một bài sưởi lòng nhé - nghe nhẹ, rồi ngày mai lại sáng.' },
      en: { tieude: 'A little sad today?', noi: 'Let Huong sing something warm - gentle listening, brighter tomorrow.' },
      fr: { tieude: 'Un peu triste aujourd\u2019hui ?', noi: 'Laissez Huong vous chanter une chanson chaleureuse \u2014 une \u00e9coute douce, demain sera plus lumineux.' },
      bai: ['track01', 'harbor_light', 'returning_shore', 'track02', 'track05_v2', 'official']
    },
    vui: {
      icon: '\u{1F60A}',
      vi: { tieude: 'Hôm nay thật vui!', noi: 'Nghe bài thư giãn thêm - để niềm vui chảy dài thêm chút nữa.' },
      en: { tieude: 'Happy today!', noi: 'Relax and let the joy flow a little longer.' },
      fr: { tieude: 'Heureux aujourd\u2019hui !', noi: 'D\u00e9tendez-vous et laissez la joie s\u2019\u00e9couler un peu plus longtemps.' },
      bai: ['track04', 'mekong_rise', 'nguoi_trao', 'golden_silt', 'mekong_sunfire', 'official', 'track05_v1', 'track03', 'gravity_vi', 'gravity_en']
    },
    binhthuong: {
      icon: '😌',
      vi: { tieude: 'Một ngày bình yên', noi: 'Bài mặc định trang chủ chọn cho bạn - nghe thoải mái nhé.' },
      en: { tieude: 'A peaceful day', noi: 'The homepage’s default pick for you - enjoy.' },
      fr: { tieude: 'Une journée paisible', noi: 'Le choix par défaut de la page d’accueil pour vous - bonne écoute.' },
      // 18/12/2026: mở đầu bằng bài Gravity Lab hợp ngôn ngữ (theoNg: bài có trường ng chỉ hiện ở đúng giao diện ấy)
      theoNg: true,
      bai: ['huong_station', 'truoc_binh_minh', 'gravity_vi', 'gravity_en', 'golden_silt', 'returning_shore', 'nguoi_trao', 'harbor_light', 'mekong_rise', 'track04_v2', 'official', 'track05_v2', 'track01']
    },
    /* 12/12/2026: nhóm nhạc tần số, dùng hai bản nền 432 Hz và 528 Hz đã có của trang viên.
       Chỉ giới thiệu là âm nền để thư giãn, tập trung; không nêu tác dụng chữa bệnh. */
    tanso: {
      icon: '\u{1F3A7}',
      vi: { tieude: 'Cần tập trung hay thư giãn?', noi: 'Âm nền tần số 432 Hz và 528 Hz, êm và đều, hợp khi đọc, viết hay nghỉ mắt. Nên vặn nhỏ.' },
      en: { tieude: 'Need to focus or unwind?', noi: 'Soft 432 Hz and 528 Hz frequency backgrounds, steady and calm for reading, writing or a short break. Best kept quiet.' },
      fr: { tieude: 'Besoin de vous concentrer ou de souffler ?', noi: 'Fonds sonores doux à 432 Hz et 528 Hz, réguliers et calmes pour lire, écrire ou faire une pause. À écouter à faible volume.' },
      bai: ['tranquien_432', 'tranquien_528']
    }
  };

  /* 18/12/2026: ngôn ngữ đọc từ <html lang> trước (trang đã đặt từ lựa chọn của khách), rồi mới tới bộ nhớ; bộ nhớ bị
     chặn (tắt cookie) thì về tiếng Anh, không về tiếng Việt như trước. */
  function docNg() {
    var l = document.documentElement.lang;
    if (l === 'vi' || l === 'en' || l === 'fr') return l;
    try { return localStorage.getItem('huong_lang') || 'en'; } catch (e) { return 'en'; }
  }
  var NG = 'en';
  try {
    NG = docNg();   /* mặc định tiếng Anh */
  } catch (e) { NG = 'en'; }

  /* ---------- ENGINE ---------- */
  var audio = new Audio();
  audio.preload = 'metadata';

  /* ---------- ANALYSER (cho visualizer 3D) ---------- */
  var analyser = null;
  var fftData = null;
  try {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) {
      var actx = new Ctx();
      analyser = actx.createAnalyser();
      analyser.fftSize = 64;   // 32 bins tần số
      analyser.smoothingTimeConstant = 0.72;
      actx.createMediaElementSource(audio).connect(analyser);
      analyser.connect(actx.destination);
      fftData = new Uint8Array(analyser.frequencyBinCount);
    }
  } catch (e) { analyser = null; }

  function getFFT() {
    if (!analyser || !fftData) return { bass: 0, mid: 0, treble: 0, wave: 0 };
    analyser.getByteFrequencyData(fftData);
    var n = fftData.length;
    var bass = 0, mid = 0, treble = 0;
    // bass: 4 bins đầu, mid: giữa, treble: 4 bins cuối
    for (var i = 0; i < 4 && i < n; i++) bass += fftData[i];
    for (var i = Math.floor(n * 0.3); i < Math.floor(n * 0.65); i++) mid += fftData[i];
    for (var i = Math.max(4, n - 4); i < n; i++) treble += fftData[i];
    return {
      bass: bass / (4 * 255),
      mid: mid / (Math.floor(n * 0.65) - Math.floor(n * 0.3)) / 255,
      treble: treble / (4 * 255),
      wave: (bass + mid + treble) / 3
    };
  }
  var vol = 0.75;
  try {
    var sv = parseFloat(localStorage.getItem('huong_music_vol'));
    if (!isNaN(sv)) vol = sv;
  } catch (e) { }
  audio.volume = vol;
  var dangPhat = '';   // key bài đang phát
  var dangMood = '';   // mood hiện tại để tự động chuyển bài
  var fader = null;    // interval fade
  var nhacNenActive = false;
  var nhapVi_widget = null;

  function fadeTo(target, ms) {
    if (fader) clearInterval(fader);
    var step = 0.03, dt = 50, per = step * (1000 / dt);
    var cur = audio.volume;
    if (Math.abs(cur - target) < 0.01) { audio.volume = target; return; }
    var dir = target > cur ? 1 : -1;
    fader = setInterval(function () {
      cur = Math.min(1, Math.max(0, cur + dir * per));
      audio.volume = cur;
      if (Math.abs(cur - target) <= per + 0.005) {
        audio.volume = target;
        clearInterval(fader); fader = null;
        if (target <= 0.005) { nhapVi_dungNhacNen(); }
      }
    }, dt);
  }

  /* 18/12/2026 (chị: «trang cá nhân không phát âm thanh»): nhạc đi qua Web Audio (bộ phân tích nhịp ở trên), mà Safari
     trên iPhone xếp Web Audio vào loại «ambient», nên nút im lặng của máy tắt tiếng nó, trong khi phim và lời dẫn vẫn
     nghe được. Khai phiên âm thanh là «playback» (Safari 16.4+) thì nhạc nghe được như phim. Chỉ khai ngay trước lúc
     thật sự phát (bài hát, âm thanh vũ trụ) và trả về «auto» khi trang đã im: phiên «playback» không trộn với ứng dụng
     khác, nên để nó bật khi chỉ chạm hay cuộn trang thì nhạc Spotify, podcast của khách bị ngắt oan.
     Chỉ trả về «auto» khi khách CHỦ ĐỘNG tắt (stopAll, nút tắt, tắt âm thanh vũ trụ), không trả khi bài tạm dừng hay
     vừa hết: bài hết thì 1,5 giây sau sang bài kế, mà lúc khoá màn hình iOS không cho phiên «auto» phát tiếp; tạm dừng
     từ màn khoá rồi bấm phát lại thì play() đi thẳng, không qua playSong, nên còn khai lại ở sự kiện 'play'. */
  function datPhien(phat) {
    try { var p = navigator.audioSession; if (p) { var k = phat ? 'playback' : 'auto'; if (p.type !== k) p.type = k; } } catch (e) { }
  }
  // Mobile: AudioContext tạo lúc load sẽ ở trạng thái 'suspended'; resume trước mỗi lần phát
  function resumeCtx() {
    try { if (actx && actx.state === 'suspended') actx.resume(); } catch (e) { }
  }
  /* ---------- NE GIONG NOI ----------
     Trang co ca nhac nen lan loi dan (garden.html) hoac giong that cua Huong
     (trangvien.html). Truoc day hai ben khong biet nhau nen phat chong len.
     duck(true) ha nhac xuong muc nen khi bat dau noi, duck(false) tra lai.
     Dem so nguon dang noi: neu hai loi dan chong nhau thi nhac chi tra lai
     khi ca hai cung ket thuc. */
  var soGiongDangNoi = 0;
  var MUC_NEN = 0.12;          // du nghe nhac, khong at loi
  function duck(batDau) {
    soGiongDangNoi = Math.max(0, soGiongDangNoi + (batDau ? 1 : -1));
    avtCapNe();
    if (audio.paused) return;
    if (soGiongDangNoi > 0) fadeTo(Math.min(vol, MUC_NEN), 220);
    else fadeTo(vol, 600);
  }
  function dangNeGiongNoi() { return soGiongDangNoi > 0; }

  /* ---------- ÂM THANH VŨ TRỤ (13/12/2026) ----------
     Âm nền tổng hợp bằng Web Audio, chuyển từ Gravity Lab (src/lib/sound.ts, cùng nhóm tác giả): năm «tần số hành tinh»
     theo cách tính quãng tám của Cousto (năm Trái Đất 136,1 Hz, ngày Trái Đất, Mặt Trăng, Sao Kim, Sao Thủy), mỗi nốt
     phát đôi lệch nhau một chút cho tiếng «thở» chậm, thêm nốt trầm 68,05 Hz, lọc thông thấp quét rất chậm và tiếng
     vang 5 giây. Không dùng tệp âm thanh nào.
     Khách tự bật trong bảng nhạc ở giao diện Vũ trụ. KHÔNG tự phát khi tải trang và không nhớ sang trang khác.
     Khi có bài hát hoặc lời dẫn, âm nền tự nhỏ xuống 22 % trong 2,5 giây rồi lên lại (như Gravity Lab). */
  var AVT = { bat: false, bus: null, chinh: null, dung: null, ne: false };
  var AVT_MUC = 0.32, AVT_NE = 0.22;
  var AVT_TAN = [[136.1, 0.22, 0], [194.18, 0.12, -0.5], [210.42, 0.08, 0.5], [221.23, 0.07, -0.3], [141.27, 0.09, 0.35]];
  function avtCtx() {
    try {
      if (typeof actx === 'undefined' || !actx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; actx = new C(); }
      if (actx.state === 'suspended') actx.resume();
      return actx;
    } catch (e) { return null; }
  }
  function avtCanNe() { return soGiongDangNoi > 0 || !!(dangPhat && !audio.paused); }
  function avtMuc() { return (AVT.ne ? AVT_NE : 1) * AVT_MUC; }
  function avtChay(c) {
    var nut = [], t = c.currentTime;
    AVT.ne = avtCanNe();
    var chinh = AVT.chinh = c.createGain(); chinh.gain.value = 0.72 * vol; chinh.connect(c.destination);
    var bus = AVT.bus = c.createGain(); bus.gain.value = 0;
    bus.gain.linearRampToValueAtTime(avtMuc(), t + 6);                 // sáu giây dâng lên, không bật đột ngột
    var nen = c.createDynamicsCompressor(); nen.threshold.value = -24; nen.ratio.value = 3;
    bus.connect(nen); nen.connect(chinh);
    var tron = c.createGain(), kho = c.createGain(), uot = c.createGain(); kho.gain.value = 0.5; uot.gain.value = 0.55;
    var dai = Math.floor(c.sampleRate * 5), ir = c.createBuffer(2, dai, c.sampleRate);
    for (var k = 0; k < 2; k++) { var d = ir.getChannelData(k); for (var i = 0; i < dai; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dai, 2.6); }
    var vang = c.createConvolver(); vang.buffer = ir;
    tron.connect(kho); tron.connect(vang); vang.connect(uot); kho.connect(bus); uot.connect(bus);
    var loc = c.createBiquadFilter(); loc.type = 'lowpass'; loc.frequency.value = 900; loc.Q.value = 0.4; loc.connect(tron);
    var quet = c.createOscillator(); quet.frequency.value = 0.03; var sau = c.createGain(); sau.gain.value = 420;
    quet.connect(sau); sau.connect(loc.frequency); quet.start(); nut.push(quet);
    AVT_TAN.forEach(function (tan, i) {
      [0, 1].forEach(function (ben) {
        var o = c.createOscillator(); o.type = i === 0 ? 'sine' : 'triangle';
        o.frequency.value = tan[0] + (ben ? 0.35 + i * 0.12 : -0.35 - i * 0.12);
        var v = c.createGain(); v.gain.value = tan[1] * 0.5;
        var lfo = c.createOscillator(); lfo.frequency.value = 0.04 + i * 0.017;
        var do_ = c.createGain(); do_.gain.value = tan[1] * 0.35; lfo.connect(do_); do_.connect(v.gain); lfo.start(t + i * 1.3);
        o.connect(v);
        if (c.createStereoPanner) { var pan = c.createStereoPanner(); pan.pan.value = Math.max(-1, Math.min(1, tan[2] + (ben ? 0.35 : -0.35))); v.connect(pan); pan.connect(loc); }
        else v.connect(loc);
        o.start(); nut.push(o, lfo);
      });
    });
    var tram = c.createOscillator(); tram.frequency.value = 68.05; var gt = c.createGain(); gt.gain.value = 0.1;
    tram.connect(gt); gt.connect(tron); tram.start(); nut.push(tram);
    AVT.dung = function () {
      var t1 = c.currentTime; bus.gain.cancelScheduledValues(t1); bus.gain.setTargetAtTime(0, t1, 0.5);
      nut.forEach(function (n) { try { n.stop(t1 + 3); } catch (e) { } });
      setTimeout(function () { try { chinh.disconnect(); } catch (e) { } }, 3200);
    };
  }
  function avtDoc(den, giay) {
    if (!AVT.bat || !AVT.bus || !actx) return;
    var t = actx.currentTime, g = AVT.bus.gain;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(den, t + giay);
  }
  function avtCapNe() { var can = avtCanNe(); if (can === AVT.ne) return; AVT.ne = can; if (!document.hidden) avtDoc(avtMuc(), 2.5); }
  function avtDat(on) {
    on = !!on; if (on === AVT.bat) return;
    if (on) { var c = avtCtx(); if (!c) return; datPhien(true); AVT.bat = true; try { avtChay(c); } catch (e) { AVT.bat = false; AVT.bus = null; } }
    else { AVT.bat = false; if (AVT.dung) AVT.dung(); AVT.dung = null; AVT.bus = null; AVT.chinh = null; if (!dangPhat || audio.paused) datPhien(false); }
    avtVe();
  }
  // Nút tắt một chạm (18/12/2026): hiện khi có tiếng, nhãn theo ngôn ngữ đang chọn
  function veNutTat() {
    var b = document.getElementById('hm-tat');
    if (!b) return;
    var coTieng = !!(dangPhat && (!audio.paused || choCham)) || AVT.bat;
    b.hidden = !coTieng;
    var NH = { vi: 'T\u1eaft \u00e2m thanh', en: 'Mute', fr: 'Couper le son' }, t = NH[NG] || NH.en;
    b.setAttribute('aria-label', t); b.title = t;
  }
  function avtVe() {
    veNutTat();
    var hang = document.getElementById('hm-vu-tru'), n = document.getElementById('hm-avt'), tt = document.getElementById('hm-avt-tt');
    if (!hang || !n) return;
    hang.hidden = !laVuTru() || !(window.AudioContext || window.webkitAudioContext);
    n.setAttribute('aria-pressed', AVT.bat ? 'true' : 'false');
    var TT = { vi: ['tắt', 'bật'], en: ['off', 'on'], fr: ['coupée', 'active'] };
    if (tt) tt.textContent = (TT[NG] || TT.en)[AVT.bat ? 1 : 0];
  }
  // ẩn thẻ: âm nền lặng đi (không treo AudioContext vì bài hát cũng đi qua đó); đổi sang giao diện khác: tắt hẳn
  document.addEventListener('visibilitychange', function () { if (document.hidden) avtDoc(0, 0.4); else avtDoc(avtMuc(), 1.5); });
  if (window.MutationObserver) new MutationObserver(function () { if (AVT.bat && !laVuTru()) avtDat(false); avtVe(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-bang-mau'] });

  /* ---------- BÀI MẶC ĐỊNH + PHÁT TIẾP KHI CHUYỂN TRANG (13/12/2026) ----------
     Chị dặn: «Harbor Light» là bài mặc định mở trong giao diện Vũ trụ, khách vẫn chọn được bài khác; khách đã bật
     nhạc thì chuyển trang trong web nhạc vẫn tiếp tục, và khách tự tắt được.
     Mỗi trang là một tài liệu riêng nên thẻ Audio không sống qua lần chuyển trang. Cách làm: ghi bài và vị trí đang
     phát vào sessionStorage (theo từng thẻ trình duyệt), trang kế tiếp đọc lại và phát tiếp từ đúng chỗ ấy. Trình duyệt
     chặn tự phát (thường gặp trên iPhone) thì nhạc tiếp tục ở lần chạm đầu tiên vào trang. Khách bấm tắt thì xóa ghi
     nhớ, trang sau im lặng. Nhạc nền theo khu của trang viên 3D không được ghi nhớ. */
  var KHOA_TIEP = 'huong_nhac_tiep', HAN_TIEP = 3 * 3600 * 1000;
  var choCham = false, luuLuc = 0, dangTat = false, tuaToi = null;   // tuaToi: vị trí sẽ tua tới khi tệp vừa nạp xong
  // Giao diện Vũ trụ (mặc định của trang) ghi data-bang-mau="vu-tru" lên <html>; Aqua không ghi thuộc tính này.
  function laVuTru() { return document.documentElement.getAttribute('data-bang-mau') === 'vu-tru'; }
  // 17/12/2026 (chị: «Chọn bài hát cho trang vũ trụ là Mekong Sunfire · Rise With The River»): giao diện Vũ trụ cũng mở bằng
  // «Mekong Sunfire · Rise With The River» như Aqua; «Harbor Light» (mặc định của Vũ trụ từ 13/12/2026) vẫn nằm trong danh sách.
  // 18/12/2026 (chị: «Chọn nhạc của trang vũ trụ là 2 bản Gravity Lab tiếng Anh ở giao diện tiếng Anh, Pháp và tiếng Việt
  // cho giao diện tiếng Việt»): bài mặc định đi theo ngôn ngữ đang chọn, đọc ngay lúc phát.
  // 22/12/2026 (chị gửi bài «La Maison de Madame Hương (From the Mekong to the Stars)»: «thêm bài hát chủ đề khi khách vào
  // trang vũ trụ»): bài chủ đề hát ba thứ tiếng nên dùng chung cho mọi ngôn ngữ; hai bản Gravity Lab vẫn trong danh sách.
  // 29/12/2026 (chị gửi bài «Trước ánh bình minh»: «Đây là bài đón năm mới, mở trên trang chủ»): trong dịp năm mới, từ 26/12
  // tới hết 12/2 theo giờ Việt Nam (Tết Dương lịch tới hết Tết Nguyên đán 2027, cùng mùa với pháo hoa), bài mặc định là bài
  // đón năm mới; ngoài dịp ấy vẫn là bài chủ đề «La Maison de Madame Hương».
  function dipNamMoi() {
    var bay = new Date(Date.now() + 7 * 3600e3), th = bay.getUTCMonth() + 1, ng = bay.getUTCDate();   // giờ VN đọc bằng các hàm UTC
    return (th === 12 && ng >= 26) || th === 1 || (th === 2 && ng <= 12);
  }
  function baiMacDinh() { return dipNamMoi() ? 'truoc_binh_minh' : 'huong_station'; }
  // Trong dịp năm mới bài đón năm mới đứng đầu danh sách; ngoài dịp lùi về cuối, khỏi chen ngay sau bài chủ đề giữa mùa hè.
  function xepNamMoi(ds) {
    var r = ds.filter(function (k) { return k !== 'truoc_binh_minh'; });
    if (dipNamMoi()) r.unshift('truoc_binh_minh'); else r.push('truoc_binh_minh');
    return r;
  }
  MOODS.binhthuong.bai = xepNamMoi(MOODS.binhthuong.bai);
  function luuTiep() {
    if (nhacNenActive || !dangPhat || audio.paused || choCham || dangTat || tuaToi !== null) return;   // dangTat: nhạc đang nhỏ dần để tắt
    try { sessionStorage.setItem(KHOA_TIEP, JSON.stringify({ k: dangPhat, t: audio.currentTime || 0, m: dangMood, ts: Date.now() })); } catch (e) { }
  }
  function xoaTiep() { try { sessionStorage.removeItem(KHOA_TIEP); } catch (e) { } }
  function docTiep() {
    var s = null;
    try { s = JSON.parse(sessionStorage.getItem(KHOA_TIEP) || 'null'); } catch (e) { s = null; }
    if (!s || !SONGS[s.k] || !(Date.now() - s.ts < HAN_TIEP)) return null;
    return s;
  }
  var EV_CHAM = ['pointerup', 'keydown', 'touchend'];
  /* 18/12/2026 (chị: «Phần này chẳng nghe âm thanh», điện thoại Android): nhạc đi qua Web Audio, mà Chrome có hai luật
     tự phát riêng. Thẻ audio được phát nếu khách đã từng tương tác với tên miền (trang trước), còn AudioContext chỉ chạy
     khi khách chạm vào CHÍNH trang này. Phát tiếp khi chuyển trang vì thế có thể «thành công» mà im lặng: bài chạy, nút
     tắt hiện, nhưng âm thanh kẹt trong AudioContext đang treo; vuốt để cuộn không được tính là chạm nên nó treo mãi.
     Nay tiepTuc() chờ AudioContext chạy (tối đa 0,4 giây) RỒI mới phát; vẫn treo thì chờ lần chạm đầu, và nếu nó tự chạy
     muộn hơn (máy chậm, tai nghe Bluetooth) thì phát tiếp ngay lúc ấy. */
  function choCtxChay(ms) {
    if (!actx || actx.state === 'running') return Promise.resolve(true);
    return new Promise(function (ok) {
      var xong = false;
      function het(kq) { if (!xong) { xong = true; ok(kq); } }
      try { actx.resume().then(function () { if (actx.state === 'running') het(true); }, function () { }); } catch (e) { }
      setTimeout(function () { het(actx.state === 'running'); }, ms);
    });
  }
  function phatTiep() {
    datPhien(true); resumeCtx();
    if (audio.volume <= 0.005) audio.volume = Math.max(0.001, vol * 0.4);
    return audio.play().then(function () {
      choCham = false; goCham();
      fadeTo(soGiongDangNoi > 0 ? Math.min(vol, MUC_NEN) : vol, 400);
      capNhatUI();
    });
  }
  // Lần chạm nào chưa được trình duyệt tính là «chạm thật» (ví dụ vuốt để cuộn) thì vẫn chờ lần sau.
  // Lần chạm vào nút tắt âm thanh không được tính là «chạm để nghe tiếp» (sự kiện bắt ở pha capture chạy trước click)
  function khiCham(e) {
    if (e && e.target && e.target.closest && e.target.closest('#hm-tat')) return;
    // vuốt để cuộn cũng bắn touchend nhưng không phải chạm thật: phát lúc ấy thì AudioContext vẫn treo, nhạc chạy im
    if (e && navigator.userActivation && !navigator.userActivation.isActive) return;
    if (!choCham || !dangPhat) { goCham(); return; } phatTiep().catch(function () { });
  }
  function goCham() { EV_CHAM.forEach(function (ev) { window.removeEventListener(ev, khiCham, true); }); }
  function tiepTuc() {
    var s = docTiep();
    if (!s || nhacNenActive || (dangPhat && !audio.paused)) return;
    var vt = Math.max(0, +s.t || 0);
    dangMood = s.m && MOODS[s.m] ? s.m : '';
    dangPhat = s.k;
    audio.loop = false;
    audio.src = SONGS[s.k].f;
    tuaToi = vt;   // chưa tua xong thì không ghi đè vị trí đã nhớ bằng số 0
    audio.addEventListener('loadedmetadata', function () {
      try { if (vt > 0 && (!isFinite(audio.duration) || vt < audio.duration - 2)) audio.currentTime = vt; } catch (e) { }
      tuaToi = null;
    }, { once: true });
    function choChamDau() {
      // Trình duyệt chặn tự phát: chờ lần chạm đầu tiên vào trang.
      choCham = true; capNhatUI();
      EV_CHAM.forEach(function (ev) { window.addEventListener(ev, khiCham, true); });
    }
    var bai = s.k;
    resumeCtx();
    choCtxChay(400).then(function (chay) {
      if (dangPhat !== bai || dangTat || !audio.paused) return;   // trong lúc chờ, khách đã đổi bài, tắt nhạc hay tự bấm phát
      if (!chay) { choChamDau(); return; }
      phatTiep().catch(choChamDau);
    });
  }
  // AudioContext chạy muộn (sau 0,4 giây) trong lúc bài đang chờ chạm: phát tiếp luôn
  if (actx) actx.addEventListener('statechange', function () {
    if (actx.state === 'running' && choCham && dangPhat && audio.paused) phatTiep().catch(function () { });
  });

  function playSong(key, opts) {
    opts = opts || {};
    choCham = false; goCham(); tuaToi = null; dangTat = false;
    var song = SONGS[key];
    if (!song) return;
    resumeCtx();
    var targetVol = typeof opts.vol !== 'undefined' ? opts.vol : vol;
    if (dangPhat === key && !audio.paused) return;
    datPhien(true);
    audio.src = song.f;
    audio.loop = !!opts.loop;
    // giữ volume hiện tại rồi fade nhẹ tới mức mong muốn - tránh ngắt quãng trên mobile khi bấm liên tục
    if (audio.volume <= 0.005) audio.volume = Math.max(0.001, targetVol * 0.4);
    audio.play().then(function () {
      fadeTo(soGiongDangNoi > 0 ? Math.min(targetVol, MUC_NEN) : Math.min(1, targetVol), 500);
    }).catch(function () { /* autoplay blocked - user click sau */ });
    dangPhat = key;
    // nếu bài hát thuộc mood đang chọn, giữ mood đó để tự động chuyển bài
    if (dangMood && MOODS[dangMood].bai.indexOf(key) === -1) {
      dangMood = ''; // bài mới không thuộc mood cũ
    }
    capNhatUI();
  }

  // Danh sách bài của một nhóm, bỏ những bài dành cho ngôn ngữ khác (nhóm có theoNg)
  function dsMood(mk) {
    var m = MOODS[mk];
    if (!m.theoNg) return m.bai;
    return m.bai.filter(function (k) { return !SONGS[k].ng || SONGS[k].ng.indexOf(NG) > -1; });
  }

  // Tự động chuyển bài khi kết thúc
  audio.addEventListener('ended', function () {
    if (audio.loop) return;

    var ds = [];
    if (dangMood && MOODS[dangMood]) {
      ds = dsMood(dangMood);
    } else {
      // nếu không trong mood, lấy danh sách bài official/songbook làm mặc định
      ds = xepNamMoi(['huong_station', 'mekong_rise', 'harbor_light', 'track04_v2', 'official', 'track05_v2', 'track01', 'track02', 'track03']);
    }

    var idx = ds.indexOf(dangPhat);
    var tiep = ds[(idx + 1) % ds.length];

    // Đợi 1 giây rồi phát bài tiếp theo
    setTimeout(function () {
      if (audio.paused && dangPhat) {
        playSong(tiep, { loop: false });
      }
    }, 1500);
  });

  function stopAll() {
    xoaTiep(); choCham = false; dangTat = true;
    if (!AVT.bat) datPhien(false);
    goCham();
    if (dangPhat && audio.paused) { try { audio.pause(); } catch (e) { } dangPhat = ''; capNhatUI(); return; }   // bài đang chờ lần chạm đầu (hoặc vừa gọi phát): bỏ luôn
    if (dangPhat) {
      fadeTo(0, 500);
      setTimeout(function () { if (!nhacNenActive) { audio.pause(); dangPhat = ''; capNhatUI(); } }, 550);
    } else {
      audio.pause();
    }
  }

  function tryLuuVol() { try { localStorage.setItem('huong_music_vol', String(vol)); } catch (e) { } }

  /* ---------- WIDGET HONG NOI ---------- */
  function dungTaoWidget() {
    var html =
      '<div id="hm-widget" style="position:fixed;visibility:hidden">' +
        /* 18/12/2026 (chị: «chưa có nút âm thanh tắt/mở?»): nút tắt một chạm, chỉ hiện khi đang có tiếng (bài hát,
           âm thanh vũ trụ, hoặc bài đang chờ lần chạm đầu). Tắt hết rồi thì nút ẩn; bấm nút nhạc để bật lại. */
        '<button type="button" id="hm-tat" hidden><span aria-hidden="true">\uD83D\uDD07</span></button>' +
        '<button id="hm-nut" title="Nh\u1ea1c \u00b7 Music \u00b7 Musique" aria-label="M\u1edf panel nh\u1ea1c">' +
          '<span class="hm-ico">\uD83C\uDFB5</span>' +
          '<span class="hm-bar" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></span>' +
        '</button>' +
        '<span class="hm-badge" aria-hidden="true"></span>' +
        '<div id="hm-panel" class="hm-an">' +
          '<div class="hm-tren"><b id="hm-title"><span class="lang-vi">Nh\u1ea1c c\u1ee7a H\u01b0\u01a1ng</span><span class="lang-en">Huong\u2019s music</span><span class="lang-fr">La musique de Huong</span></b><button type="button" id="hm-dong" aria-label="\u0110\u00f3ng \u00b7 Close">\u2715</button></div>' +
          /* 13/12/2026: dòng «đang phát» và nút tắt nằm ngay đầu bảng, khách không phải cuộn mới tắt được nhạc */
          '<div id="hm-hien-tai"></div>' +
          /* 13/12/2026: công tắc «Âm thanh vũ trụ» (chỉ hiện ở giao diện Vũ trụ), xem khối ÂM THANH VŨ TRỤ ở trên */
          '<div id="hm-vu-tru" hidden><button type="button" id="hm-avt" aria-pressed="false"><span aria-hidden="true">\uD83C\uDF0C</span> ' +
            '<span class="lang-vi">\u00c2m thanh v\u0169 tr\u1ee5</span><span class="lang-en">Cosmic ambience</span><span class="lang-fr">Ambiance cosmique</span>' +
            '<b id="hm-avt-tt"></b></button></div>' +
          '<div id="hm-mood-chon">' +
            '<span class="lang-vi">H\u00f4m nay b\u1ea1n th\u1ebf n\u00e0o?</span>' +
            '<span class="lang-en">How are you today?</span>' +
            '<span class="lang-fr">Comment allez-vous aujourd\u2019hui ?</span>' +
          '</div>' +
          '<div class="hm-moods" id="hm-moods"></div>' +
          '<div class="hm-volume"><span>\uD83D\uDD08</span>' +
            '<input type="range" id="hm-vol" min="0" max="1" step="0.05" value="' + vol.toFixed(2) + '">' +
            '<span id="hm-vol-num">' + Math.round(vol * 100) + '</span></div>' +
        '</div>' +
      '</div>';
    var div = document.createElement('div');
    div.innerHTML = html;
    document.body.appendChild(div.firstElementChild);
    var widget = document.getElementById('hm-widget');
    khiCss(function () { widget.style.visibility = ''; widget.style.position = ''; });   // music.css đã về: bỏ kiểu tạm
    var nut = document.getElementById('hm-nut');
    var panel = document.getElementById('hm-panel');

    function capNgonNgu() {
      var l = docNg();
      NG = l;
      document.querySelectorAll('#hm-widget .lang-vi,#hm-widget .lang-en,#hm-widget .lang-fr').forEach(function (el) {
        el.style.display = el.className.indexOf('lang-' + NG) > -1 ? '' : 'none';
      });
      document.querySelectorAll('#hm-widget .hm-bai[data-ng]').forEach(function (el) {
        el.hidden = el.getAttribute('data-ng').split(' ').indexOf(NG) === -1;
      });
      capNhatUI();
    }
    window.addEventListener('storage', capNgonNgu);
    window.addEventListener('huong_ng_change', capNgonNgu);
    // 18/12/2026: nút đổi ngôn ngữ chỉ đổi <html lang>, không phát sự kiện nào; theo dõi thuộc tính để danh sách
    // «Một ngày bình yên» đổi đúng bản Gravity Lab ngay khi khách đổi ngôn ngữ
    if (window.MutationObserver) new MutationObserver(capNgonNgu).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    setTimeout(capNgonNgu, 50);

    nut.addEventListener('click', function () {
      var dangDong = panel.classList.contains('hm-an');
      panel.classList.toggle('hm-an');
      /* 13/12/2026: ở giao diện Vũ trụ, khách bấm nút nhạc khi chưa có bài nào chạy thì phát luôn bài mặc định
         (xem baiMacDinh(); từ 18/12/2026 là bản Gravity Lab hợp ngôn ngữ); bảng vẫn mở để khách đổi bài hoặc tắt. Bài đang chờ lần chạm đầu thì phát tiếp bài ấy. */
      if (!dangDong) return;
      if (choCham && dangPhat) { khiCham(); return; }
      if (laVuTru() && !nhacNenActive && !(dangPhat && !audio.paused)) { dangMood = ''; playSong(baiMacDinh(), { loop: false }); }
    });
    document.getElementById('hm-avt').addEventListener('click', function () { avtDat(!AVT.bat); });
    document.getElementById('hm-tat').addEventListener('click', function () {
      stopAll(); avtDat(false); datPhien(false); capNhatUI();
      nut.focus();   // nút tắt vừa ẩn: đưa tiêu điểm về nút nhạc để người dùng bàn phím không lạc
    });
    // bài dừng hay hết vì lý do khác (phim có tiếng chen vào, hết danh sách): nút tắt đi theo
    ['play', 'pause', 'ended'].forEach(function (ev) { audio.addEventListener(ev, veNutTat); });
    avtVe();
    document.getElementById('hm-dong').addEventListener('click', function () {
      panel.classList.add('hm-an');
    });

    var moodsEl = document.getElementById('hm-moods');
    function veMoods() {
      moodsEl.innerHTML = '';
      Object.keys(MOODS).forEach(function (mk) {
        var m = MOODS[mk];
        var wrap = document.createElement('div');
        wrap.className = 'hm-mood';
        wrap.innerHTML =
          '<button data-mood="' + mk + '">' +
            '<span class="hm-face">' + m.icon + '</span>' +
            '<span class="hm-tieude lang-vi">' + m.vi.tieude + '</span>' +
            '<span class="hm-tieude lang-en">' + m.en.tieude + '</span>' +
            '<span class="hm-tieude lang-fr">' + m.fr.tieude + '</span>' +
          '</button>' +
          '<p class="hm-noi lang-vi">' + m.vi.noi + '</p>' +
          '<p class="hm-noi lang-en">' + m.en.noi + '</p>' +
          '<p class="hm-noi lang-fr">' + m.fr.noi + '</p>' +
          '<div class="hm-ds"></div>';
        var ds = wrap.querySelector('.hm-ds');
        m.bai.forEach(function (bk, i) {
          var b = document.createElement('button');
          /* nhóm theoNg: bài có trường ng là bài đề xuất và chỉ hiện ở đúng giao diện ấy. Không dùng lớp .lang-*:
             CSS chung ẩn .lang-fr ngoài giao diện Pháp, nên nút mang cả lang-en lẫn lang-fr bị ẩn ở cả hai. */
          var ngs = m.theoNg && SONGS[bk].ng;
          b.className = 'hm-bai' + ((ngs || (i === 0 && !m.theoNg)) ? ' hm-dexuat' : '');
          if (ngs) { b.setAttribute('data-ng', ngs.join(' ')); b.hidden = ngs.indexOf(NG) === -1; }
          b.textContent = SONGS[bk].t;
          b.addEventListener('click', function () {
            dangMood = mk; // ghi nhớ mood khi chọn bài từ mood
            playSong(bk, { loop: false });
          });
          ds.appendChild(b);
        });
        moodsEl.appendChild(wrap);
      });
      // hiển thị ngôn ngữ cho nội dung vừa tạo
      var cur = NG;
      moodsEl.querySelectorAll('.lang-vi,.lang-en,.lang-fr').forEach(function (el) {
        el.style.display = el.className.indexOf('lang-' + cur) > -1 ? '' : 'none';
      });
    }
    veMoods();

    document.getElementById('hm-vol').addEventListener('input', function (e) {
      vol = parseFloat(e.target.value);
      if (!audio.paused && soGiongDangNoi === 0) audio.volume = vol;
      if (AVT.chinh) AVT.chinh.gain.value = 0.72 * vol;
      tryLuuVol();
      document.getElementById('hm-vol-num').textContent = Math.round(vol * 100);
    });

    nhapVi_widget = {
      capNhat: capNhatUI,
      playNen: playNhacNen,
      dungNen: dungNhacNen,
      getVolume: function() { return vol; },
      isPaused: function() { return audio.paused; }
    };
  }

  function capNhatUI() {
    avtVe();
    var hien = document.getElementById('hm-hien-tai');
    if (hien) {
      var TAT = { vi: 'T\u1eaft nh\u1ea1c', en: 'Stop music', fr: 'Arr\u00eater' }, CHO = { vi: 'Ch\u1ea1m \u0111\u1ec3 nghe ti\u1ebfp', en: 'Tap to keep listening', fr: 'Touchez pour continuer' };
      var ng = TAT[NG] ? NG : 'en';
      if (dangPhat && SONGS[dangPhat] && (!audio.paused || choCham)) {
        hien.innerHTML = '<div class="hm-dangphat"><span>' + (choCham ? '\u25B6 ' + CHO[ng] + ' \u00b7 ' : '\uD83C\uDFB6 ') +
          SONGS[dangPhat].t +
          (nhacNenActive ? ' <small>(' + (khuDangChoi === '__khuon-vien__' ? 'nh\u1ea1c khu\u00f4n vi\u00ean' : 'nh\u1ea1c khu') + ')</small>' : '') +
          '</span><button type="button" id="hm-pause" title="' + TAT[ng] + '" aria-label="' + TAT[ng] + '">\u23F8 <span>' + TAT[ng] + '</span></button></div>';
        var pb = document.getElementById('hm-pause');
        if (pb) pb.addEventListener('click', stopAll);
      } else if (!audio.paused && dangPhat) {
        hien.innerHTML = '<div class="hm-dangphat">\uD83C\uDFB6 \u0111ang ch\u1ea1y\u2026</div>';
      } else {
        hien.innerHTML = '';
      }
    }
    /* đĩa quay + badge khi đang phát; dừng lại khi pause */
    var nut = document.getElementById('hm-nut');
    var badge = document.querySelector('#hm-widget .hm-badge');
    if (nut) { nut.classList.toggle('hm-phat', !audio.paused && dangPhat); nut.classList.toggle('hm-cho', !!(choCham && dangPhat)); }
    if (badge) badge.classList.toggle('hm-co', (!audio.paused || choCham) && dangPhat);
  }

  /* nhịp thanh bar nhẹ trong nút nhạc (6 khung/giây - không tốn tài nguyên) */
  var barTimer = null;
  function batNhacQua() {
    if (barTimer) return;
    barTimer = setInterval(function () {
      var bars = document.querySelectorAll('#hm-nut.hm-phat .hm-bar span');
      if (!bars.length) return;
      var f = getFFT ? getFFT() : null;
      var base = f ? f.wave : 0;
      bars.forEach(function (b, i) {
        var h = f
          ? 5 + (f.bass * (i % 2 === 0 ? 16 : 6) + f.mid * (i % 2 ? 12 : 4)) * 1.2 + Math.random() * 6
          : 4 + Math.sin(Date.now() / 400 + i) * 3;
        b.style.height = Math.min(22, Math.max(4, h)) + 'px';
      });
    }, 150);
  }
  batNhacQua();

  /* ---------- NHAC NEN THEO KHU ---------- */
  /* khuId -> bài hát nền phù hợp bối cảnh */
  var NHAC_KHU = {
    'hoc-thuat': 'track02',               // Đèn vẫn còn sáng - trầm tĩnh, suy tưởng (khu học thuật)
    'du-an':      'track04',               // Hai Mươi Sáu Năm Sau - hồi sinh, năng lượng tìm lại ước mơ (khu dự án)
    'thu-vien':   'track01',               // Je voudrais te parler - nội tâm, đọc trong yên lặng (khu thư viện)
    'am-nhac':    'track03',               // The Lamp Still Burns - ôm ấp, an ủi (khu âm nhạc)
    'bang-tin':   'official',              // Je m'appelle Hương - thông điệp tổng hợp (khu bảng tin)
    'gioi-thieu': 'official',              // Je m'appelle Hương bản đầy đủ - mở đầu chuyến tham quan (khu giới thiệu)
    'kho-tuong-lai': 'official',            // Je m'appelle Hương - khép chuyến tham quan bằng bài chủ đề (kho tương lai)
    'khuon-vien':  'tranquien_528'           // Sóng 528Hz - nhạc tần số thư giãn khi dạo ngoài khuôn viên
  };
  var khuDangChoi = '';

  /* Nhạc tần số thư giãn xen kẽ 528Hz / 432Hz khi dạo ngoài khuôn viên */
  var NHAC_KHUONVIEN = ['tranquien_528', 'tranquien_432'];
  var kvChiSo = 0;

  function playNhacNen(khuId) {
    var key = NHAC_KHU[khuId];
    if (!key) return;
    nhacNenActive = true;
    if (khuDangChoi === khuId && dangPhat === key && !audio.paused) return;
    playSong(key, { loop: true, vol: vol * 0.7 });
    khuDangChoi = khuId;
  }

  /* Nhạc tần số thư giãn (solfeggio) khi khách dạo ngoài khuôn viên - chưa vào khu nào */
  function playNhacKhuonVien() {
    /* Đang phat nhac khuon vien roi thi thoi. Chot cu so sanh dangPhat voi key
       VUA tinh, ma kvChiSo da tang o lan goi truoc nen key luon la ban KIA -
       chot khong bao gio giu duoc. Them audio.paused van true ngay sau play()
       vi play() bat dong bo. Hau qua do duoc: 10 lan nap solfeggio_528 va 9 lan
       solfeggio_432 trong 6 giay dau, ~38 MB tai thua. Nay xet theo dangPhat co
       nam trong danh sach nhac khuon vien khong, khong dung audio.paused. */
    if (khuDangChoi === '__khuon-vien__' && NHAC_KHUONVIEN.indexOf(dangPhat) > -1) return;
    /* 11/12/2026: chưa chạm trang thì trình duyệt chặn tự phát, nhưng gán src vẫn làm tải tệp 2 MB vô ích.
       Chờ lần chạm đầu; vòng quét của trang viên gọi lại hàm này nên nhạc vẫn bật sau khi khách chạm. */
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    if (!nhacNenActive) { nhacNenActive = true; }
    var key = NHAC_KHUONVIEN[kvChiSo % NHAC_KHUONVIEN.length];
    kvChiSo++;
    playSong(key, { loop: true, vol: Math.min(vol * 0.45, 0.3) });
    khuDangChoi = '__khuon-vien__';
  }
  function dungNhacNen() {
    nhacNenActive = false;
    khuDangChoi = '';
    fadeTo(0, 450);
  }
  function nhapVi_dungNhacNen() {
    if (nhacNenActive && audio.volume <= 0.005) { audio.pause(); }
  }

  /* Tự chèn CSS widget nhạc */
  var cssLink = document.createElement('link');
  cssLink.rel = 'stylesheet';
  cssLink.href = 'assets/css/music.css';
  /* 14/12/2026: nút nhạc được dựng trước khi music.css về thì hiện thô (một khối cao vài trăm px cuối trang) rồi nhảy
     về góc màn hình: trình duyệt tính là xô lệch bố cục, lộ rõ ở trang ngắn (Sổ lưu niệm, CV). Dựng nó ẩn và nằm ngoài
     dòng chảy; music.css về (hoặc hỏng, hoặc quá 4 giây) thì gỡ kiểu tạm để CSS thật quyết định. */
  var cssXong = false, choCss = [];
  function khiCss(f) { if (cssXong) f(); else choCss.push(f); }
  function cssDaVe() { if (cssXong) return; cssXong = true; choCss.splice(0).forEach(function (f) { try { f(); } catch (e) { } }); }
  cssLink.onload = cssDaVe; cssLink.onerror = cssDaVe; setTimeout(cssDaVe, 4000);
  document.head.appendChild(cssLink);

  /* tự động khôi phục AudioContext khi người dùng chạm trang (đặc biệt trên iOS/Android) */
  /* pointerup, touchend: trên màn cảm ứng Chrome chỉ tính hai sự kiện này (và click) là chạm thật; pointerdown,
     touchstart thì không, nên chỉ nghe hai cái ấy thì AudioContext không bao giờ chạy lại được (18/12/2026) */
  ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'click', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      // chạm vào nút tắt thì đừng đánh thức AudioContext: statechange sẽ phát bài đang chờ chạm ngay trước khi nút kịp tắt
      if (e && e.target && e.target.closest && e.target.closest('#hm-tat')) return;
      resumeCtx();
    }, { passive: true, once: false });
  });
  /* ---------- KHOI DONG ---------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', dungTaoWidget);
  } else {
    dungTaoWidget();
  }

  /* ---------- BAO TIN CHO TRANG ----------
     Nhac phat qua mot the Audio roi ngoai DOM, nen su kien 'play' cua no khong
     noi len document - trang khong the biet nhac vua bat. Phat lai mot su kien
     'huong-nhac' tren document de trang lam viec cua minh (vi du: trang chu tat
     tieng dai phim dau trang khi nhac nen bat len). */
  /* ghi nhớ bài và vị trí để trang kế tiếp phát tiếp (xem «PHÁT TIẾP KHI CHUYỂN TRANG» ở trên) */
  audio.addEventListener('play', function () { datPhien(true); });   // kể cả phát lại từ màn khoá, tai nghe
  audio.addEventListener('timeupdate', function () {
    var n = Date.now(); if (n - luuLuc < 1000) return; luuLuc = n; luuTiep();
  });
  window.addEventListener('pagehide', luuTiep);
  window.addEventListener('pageshow', function (e) { if (e.persisted) tiepTuc(); });   // quay lại bằng nút Back
  tiepTuc();

  ['play', 'pause', 'ended'].forEach(function (ev) {
    audio.addEventListener(ev, function () {
      avtCapNe();
      try {
        document.dispatchEvent(new CustomEvent('huong-nhac', {
          detail: { trangthai: ev, bai: dangPhat }
        }));
      } catch (e) { /* trinh duyet cu khong co CustomEvent thi thoi */ }
    });
  });

  window.HUONG_MUSIC = {
    playSong: playSong,
    playNhacKhuonVien: playNhacKhuonVien,
    stopAll: stopAll,
    playNhacNen: playNhacNen,
    dungNhacNen: dungNhacNen,
    SONGS: SONGS,
    getFFT: getFFT,
    duck: duck,
    dangNeGiongNoi: dangNeGiongNoi,
    amVuTru: function (on) { if (on !== undefined) avtDat(on); return AVT.bat; },
    amVuTruMuc: function () { return AVT.bus ? AVT.bus.gain.value : 0; },
    amLuong: function () { return audio.volume; },
    nhacDangPhat: function () { return !!(dangPhat && !audio.paused && audio.volume > 0.005); },
    baiMacDinh: baiMacDinh,
    baiDangPhat: function () { return dangPhat; },
    viTri: function () { return audio.currentTime || 0; },
    choCham: function () { return choCham; }
  };
})();
