/* ============================================================
   ĐỊA CẦU TƯƠNG TÁC — quả địa cầu đất sét ở đầu trang chủ, hướng A (19/12/2026).

   Chị: «Chọn A và tôi muốn tương tác được trên trái đất ở trang chủ». Cách vẽ lấy từ
   dia-cau-trang-con.js (đất sét theo Gravity Lab, Việt Nam tô riêng, Hoàng Sa và Trường Sa
   có chấm và nhãn), thêm phần tương tác:
   - kéo để xoay (chuột: hai trục; cảm ứng: chỉ trục ngang, để vuốt dọc vẫn cuộn trang);
   - chạm hoặc bấm vào một chấm: Cần Thơ, dòng Mekong, một trong 50 nền kinh tế, hai quần đảo
     → thẻ thông tin bên cạnh (aria-live);
   - ba nút «lớp» quay quả cầu tới đúng chỗ và mở thẻ: Bến nhà, Dòng Mekong, 50 nền kinh tế;
   - phím mũi tên xoay khi quả cầu đang được chọn.
   Cảnh mở đầu (khoảng 4 giây, lần đầu quả cầu vào màn hình): quay từ cao nguyên Tây Tạng, hạt phù sa chạy dọc dòng
   Mekong về Cần Thơ, rồi 50 cung sáng lần lượt bật ra từ Cần Thơ tới 50 nền kinh tế — đúng câu chuyện từ nước nhà
   (home country) ra các nước sở tại (host country). Khách kéo, chạm, bấm nút hay phím là cảnh dừng ngay.
   «Bay cùng Hương» (bay-cung-huong.js) phát sự kiện «bch-chang»: chặng 1 bật lớp Dòng Mekong, chặng 3 bật 50 nền kinh tế.
   Đứng yên 6 giây thì quả cầu tự lắc nhẹ quanh châu Á. Giảm chuyển động: không tự quay, không
   hạt chạy, chuyển cảnh tức thì. Ra khỏi màn hình hoặc ẩn tab thì dừng vẽ.

   Dòng Mekong là đường vẽ gần đúng qua các điểm trên sông, chỉ để minh hoạ, không phải dữ liệu
   thuỷ văn. Tọa độ 50 nền kinh tế là tâm quốc gia gần đúng, cùng danh sách với
   dia-cau-trang-con.js và dia-cau-3d.js; sửa danh sách thì sửa cả ba.
   Đất liền: Natural Earth (phạm vi công cộng), assets/data/dia-cau-dat-lien.json; đường bờ Việt Nam
   bản 1:50m của Natural Earth, chép từ dia-cau-trang-con.js.
   ============================================================ */
(function () {
  'use strict';
  var goc = document.querySelector('[data-dia-cau-tt]');
  if (!goc || !window.HTMLCanvasElement || !window.fetch) return;
  var san = goc.querySelector('.dctt-san'), the = goc.querySelector('.dctt-the');
  var cv = document.createElement('canvas'), ctx = cv.getContext && cv.getContext('2d');
  if (!san || !the || !ctx) return;
  cv.setAttribute('tabindex', '0');
  cv.setAttribute('role', 'img');
  san.appendChild(cv);

  var RAD = Math.PI / 180;
  var giam = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var CT = [105.78, 10.03];

  // [kinh độ, vĩ độ, tên Anh, tên Việt, tên Pháp]
  var NUOC = [[67.7,33.9,'Afghanistan','Afghanistan','Afghanistan'],[45,40.1,'Armenia','Armenia','Arménie'],[47.6,40.1,'Azerbaijan','Azerbaijan','Azerbaïdjan'],[90.4,23.7,'Bangladesh','Bangladesh','Bangladesh'],[90.4,27.5,'Bhutan','Bhutan','Bhoutan'],[114.7,4.5,'Brunei','Brunei','Brunei'],[104.9,12.6,'Cambodia','Campuchia','Cambodge'],[104.2,35.9,'China','Trung Quốc','Chine'],[178.1,-17.7,'Fiji','Fiji','Fidji'],[43.4,42.3,'Georgia','Gruzia','Géorgie'],[79,20.6,'India','Ấn Độ','Inde'],[113.9,-0.8,'Indonesia','Indonesia','Indonésie'],[43.7,33.2,'Iraq','Iraq','Irak'],[34.9,31,'Israel','Israel','Israël'],[138.3,36.2,'Japan','Nhật Bản','Japon'],[36.2,30.6,'Jordan','Jordan','Jordanie'],[66.9,48,'Kazakhstan','Kazakhstan','Kazakhstan'],[47.5,29.3,'Kuwait','Kuwait','Koweït'],[74.8,41.2,'Kyrgyzstan','Kyrgyzstan','Kirghizistan'],[102.5,19.9,'Lao PDR','Lào','Laos'],[35.9,33.9,'Lebanon','Liban','Liban'],[102,4.2,'Malaysia','Malaysia','Malaisie'],[103.8,46.9,'Mongolia','Mông Cổ','Mongolie'],[96,21.9,'Myanmar','Myanmar','Myanmar'],[84.1,28.4,'Nepal','Nepal','Népal'],[55.9,21.5,'Oman','Oman','Oman'],[69.3,30.4,'Pakistan','Pakistan','Pakistan'],[144,-6.3,'Papua New Guinea','Papua New Guinea','Papouasie-Nouvelle-Guinée'],[121.8,12.9,'Philippines','Philippines','Philippines'],[51.2,25.35,'Qatar','Qatar','Qatar'],[127.8,35.9,'Republic of Korea','Hàn Quốc','Corée du Sud'],[45.1,23.9,'Saudi Arabia','Ả Rập Xê Út','Arabie saoudite'],[160.2,-9.6,'Solomon Islands','Quần đảo Solomon','Îles Salomon'],[80.8,7.9,'Sri Lanka','Sri Lanka','Sri Lanka'],[121,23.7,'Taiwan','Đài Loan','Taïwan'],[71.3,38.9,'Tajikistan','Tajikistan','Tadjikistan'],[101,15.9,'Thailand','Thái Lan','Thaïlande'],[125.7,-8.9,'Timor-Leste','Timor-Leste','Timor oriental'],[59.6,39,'Turkmenistan','Turkmenistan','Turkménistan'],[64.6,41.4,'Uzbekistan','Uzbekistan','Ouzbékistan'],[167,-15.4,'Vanuatu','Vanuatu','Vanuatu'],[105.78,10.03,'Viet Nam','Việt Nam','Viêt Nam'],[48.5,15.6,'Yemen','Yemen','Yémen'],[114.2,22.3,'Hong Kong SAR','Hồng Kông','Hong Kong'],[103.8,1.35,'Singapore','Singapore','Singapour'],[73.2,3.2,'Maldives','Maldives','Maldives'],[50.56,26.07,'Bahrain','Bahrain','Bahreïn'],[173,1.45,'Kiribati','Kiribati','Kiribati'],[-172.1,-13.76,'Samoa','Samoa','Samoa'],[-175.2,-21.18,'Tonga','Tonga','Tonga']];
  var VN = [[107.97,21.51],[107.81,21.5],[107.64,21.37],[107.41,21.29],[107.37,21.13],[107.17,20.95],[107.08,21.0],[106.98,20.97],[106.89,20.95],[106.76,20.99],[106.68,21],[106.74,20.81],[106.55,20.53],[106.52,20.29],[106.17,19.99],[105.98,19.94],[105.81,19.47],[105.79,19.29],[105.64,19.06],[105.73,18.78],[105.81,18.65],[105.89,18.5],[106.14,18.26],[106.41,18.05],[106.46,17.87],[106.36,17.77],[106.52,17.66],[106.93,17.22],[107.18,16.9],[107.55,16.64],[107.59,16.57],[107.8,16.4],[107.88,16.31],[107.99,16.34],[108.09,16.24],[108.21,16.09],[108.27,16.09],[108.29,15.99],[108.45,15.76],[108.67,15.48],[108.82,15.38],[108.94,15.0],[109.08,14.72],[109.14,14.38],[109.21,14.15],[109.25,14.05],[109.29,13.77],[109.25,13.59],[109.27,13.28],[109.38,13.03],[109.42,12.72],[109.38,12.67],[109.27,12.71],[109.31,12.39],[109.22,12.07],[109.26,11.96],[109.22,11.96],[109.2,12.0],[109.17,11.91],[109.19,11.77],[109.17,11.66],[109.04,11.59],[108.99,11.34],[108.7,11.2],[108.42,11.04],[108.18,10.92],[108.0,10.72],[107.56,10.55],[107.38,10.46],[107.23,10.42],[107.09,10.5],[107.02,10.63],[106.98,10.62],[106.95,10.4],[106.81,10.43],[106.61,10.46],[106.7,10.46],[106.78,10.38],[106.76,10.3],[106.49,10.3],[106.6,10.23],[106.78,10.15],[106.71,10.06],[106.66,9.95],[106.6,9.86],[106.45,9.94],[106.18,10.14],[106.56,9.72],[106.54,9.6],[106.38,9.56],[105.93,9.96],[106.11,9.67],[106.21,9.5],[106.17,9.4],[105.4,8.96],[105.19,8.71],[104.89,8.58],[104.9,8.75],[104.81,9.19],[104.9,9.82],[105.09,9.9],[105.08,10.0],[104.97,10.1],[104.8,10.2],[104.66,10.17],[104.59,10.27],[104.43,10.41],[104.51,10.46],[104.69,10.52],[104.85,10.53],[104.98,10.66],[105.06,10.73],[105.02,10.89],[105.16,10.9],[105.31,10.85],[105.41,10.95],[105.58,10.97],[105.75,10.99],[105.85,10.86],[105.94,10.88],[106.1,10.8],[106.13,10.92],[106.16,11.04],[105.89,11.24],[105.86,11.37],[105.83,11.56],[105.85,11.63],[105.93,11.65],[106.01,11.76],[106.24,11.71],[106.4,11.69],[106.41,11.74],[106.41,11.95],[106.63,11.97],[106.77,12.05],[107.05,12.18],[107.21,12.3],[107.33,12.32],[107.45,12.3],[107.54,12.43],[107.54,12.71],[107.48,12.93],[107.55,13.22],[107.59,13.52],[107.46,13.82],[107.36,14.02],[107.33,14.13],[107.36,14.37],[107.49,14.55],[107.52,14.71],[107.53,14.87],[107.48,14.98],[107.56,15.06],[107.63,15.19],[107.62,15.31],[107.46,15.47],[107.28,15.62],[107.19,15.75],[107.19,15.84],[107.39,15.95],[107.4,16.04],[107.3,16.08],[107.07,16.28],[106.93,16.35],[106.85,16.52],[106.79,16.49],[106.7,16.46],[106.64,16.54],[106.55,16.65],[106.53,16.88],[106.47,16.98],[106.33,17.14],[106.01,17.41],[105.9,17.53],[105.69,17.74],[105.6,17.92],[105.52,18.08],[105.4,18.18],[105.27,18.23],[105.11,18.41],[105.09,18.5],[105.14,18.62],[105.11,18.68],[104.72,18.8],[104.52,18.93],[104.11,19.2],[103.92,19.27],[103.9,19.34],[104.03,19.42],[104.05,19.56],[104.03,19.68],[104.13,19.68],[104.55,19.61],[104.74,19.75],[104.81,19.9],[104.93,20.02],[104.89,20.17],[104.81,20.22],[104.68,20.23],[104.66,20.33],[104.5,20.41],[104.37,20.44],[104.48,20.53],[104.58,20.6],[104.53,20.69],[104.35,20.82],[104.1,20.95],[103.88,20.86],[103.71,20.72],[103.56,20.74],[103.21,20.84],[102.88,21.2],[102.87,21.34],[102.91,21.51],[102.96,21.63],[102.92,21.71],[102.84,21.73],[102.8,21.8],[102.74,21.68],[102.66,21.68],[102.63,21.77],[102.58,21.9],[102.44,22.03],[102.18,22.28],[102.18,22.41],[102.3,22.55],[102.41,22.71],[102.47,22.75],[102.6,22.7],[102.83,22.59],[102.94,22.47],[103.0,22.45],[103.14,22.54],[103.19,22.64],[103.3,22.76],[103.36,22.75],[103.49,22.59],[103.57,22.73],[103.64,22.77],[103.94,22.54],[103.99,22.59],[104.05,22.75],[104.21,22.81],[104.3,22.71],[104.53,22.8],[104.63,22.82],[104.74,22.86],[104.81,23.01],[104.86,23.14],[105.0,23.19],[105.24,23.32],[105.35,23.31],[105.5,23.18],[105.55,23.07],[105.78,22.97],[105.9,22.93],[106.0,22.98],[106.15,22.97],[106.25,22.87],[106.34,22.86],[106.54,22.91],[106.78,22.78],[106.7,22.64],[106.58,22.57],[106.54,22.39],[106.59,22.32],[106.65,22.24],[106.66,22.02],[106.7,21.99],[106.79,21.98],[106.92,21.92],[107.01,21.89],[107.06,21.79],[107.27,21.71],[107.43,21.64],[107.64,21.61],[107.8,21.64],[107.97,21.51]];
  var MEKONG = [[94.6,33.4],[95.8,32.6],[97.2,31.2],[98.4,29.6],[98.9,28.3],[99.2,26.9],[99.4,25.6],[100.1,24.4],[100.5,23.3],[100.8,22.0],[100.4,21.0],[100.1,20.3],[101.0,20.1],[102.1,19.9],[101.7,18.6],[102.6,17.97],[103.8,18.3],[104.7,17.4],[104.8,16.5],[105.8,15.1],[105.9,14.1],[106.0,13.5],[106.0,12.5],[105.4,11.8],[104.92,11.56],[105.3,11.0],[105.6,10.5],[105.78,10.03],[106.2,9.85],[106.6,9.6]];
  var DAO = [
    { vi: 'QĐ. Hoàng Sa', en: 'Hoàng Sa (VN)', fr: 'Hoàng Sa (VN)', at: [112.0, 16.6], dy: -9, cham: [[111.6, 16.5], [112.3, 16.8], [111.2, 15.8]] },
    { vi: 'QĐ. Trường Sa', en: 'Trường Sa (VN)', fr: 'Trường Sa (VN)', at: [114.3, 10.2], dy: 16, cham: [[114.3, 10.4], [112.9, 9.9], [115.8, 10.7], [114.4, 11.4]] }
  ];
  var MAU = { bienSang: '#6cc3c8', bienSau: '#0d4a55', dat: '#c9b48d', vienDat: '#6d5a3a', vn: '#c47a62', dao: '#c9a35a', song: '#e3b46b' };

  /* Nội dung thẻ. {ten} là tên nước theo ngôn ngữ đang hiện. */
  var NOI = {
    nha: {
      k: { vi: 'Bến nhà · nước nhà (home country)', en: 'Home port · home country', fr: 'Port d’attache · pays d’origine' },
      t: { vi: 'Cần Thơ, Việt Nam', en: 'Cần Thơ, Việt Nam', fr: 'Cần Thơ, Viêt Nam' },
      p: { vi: 'Nơi tôi là nghiên cứu sinh tiến sĩ Quản trị kinh doanh, tại Trường Kinh tế, Đại học Cần Thơ, và nơi BizOn ra đời: trò chơi mô phỏng để sinh viên đưa một doanh nghiệp từ nước nhà ra thị trường các nước sở tại (host country).',
           en: 'Where I am a PhD candidate in Business Administration, at the School of Economics, Can Tho University, and where BizOn was born: a simulation game in which students take a firm from its home country into host-country markets.',
           fr: 'Là où je suis doctorante en gestion, à l’École d’économie de l’Université de Cần Thơ, et là où est né BizOn : un jeu de simulation où les étudiants emmènent une entreprise de son pays d’origine vers les marchés des pays d’accueil.' },
      a: [['#teaching', { vi: 'Học liệu mở', en: 'Open materials', fr: 'Ressources ouvertes' }], ['https://bizonland.com/', { vi: 'BizOn', en: 'BizOn', fr: 'BizOn' }]]
    },
    song: {
      k: { vi: 'Dòng Mekong', en: 'The Mekong', fr: 'Le Mékong' },
      t: { vi: 'Từ cao nguyên Tây Tạng về đồng bằng', en: 'From the Tibetan Plateau to the delta', fr: 'Du plateau tibétain au delta' },
      p: { vi: 'Có những hạt phù sa ở bến sông Cần Thơ đã theo dòng Mekong xuôi hàng nghìn cây số <cite>(Mekong River Commission [MRC], 2010, pp. 6, 72)</cite>. Doanh nghiệp cũng rời nước nhà như thế để ra với thị trường các nước sở tại.',
           en: 'Some of the silt at the Cần Thơ landing has travelled thousands of kilometres down the Mekong <cite>(Mekong River Commission [MRC], 2010, pp. 6, 72)</cite>. Firms leave their home country in the same way, for markets in host countries.',
           fr: 'Certains grains d’alluvions du quai de Cần Thơ ont descendu le Mékong sur des milliers de kilomètres <cite>(Mekong River Commission [MRC], 2010, pp. 6, 72)</cite>. Les entreprises quittent de même leur pays d’origine pour les marchés des pays d’accueil.' },
      a: [['#ben-song', { vi: 'Bến phù sa', en: 'The silt landing', fr: 'Le quai des alluvions' }]]
    },
    kt: {
      k: { vi: '50 nền kinh tế', en: '50 economies', fr: '50 économies' },
      t: { vi: 'Năm mươi bầu trời thể chế', en: 'Fifty institutional skies', fr: 'Cinquante ciels institutionnels' },
      p: { vi: 'Năm mươi nền kinh tế châu Á – Thái Bình Dương trong khảo sát doanh nghiệp của Ngân hàng Thế giới (WBES). Mỗi nền kinh tế là một bối cảnh thể chế riêng, nơi quốc tế hóa có thể giúp hoặc không giúp doanh nghiệp. Chạm vào một chấm để xem tên.',
           en: 'Fifty Asia-Pacific economies in the World Bank Enterprise Surveys (WBES). Each is its own institutional context, where internationalization may or may not help firms. Tap a dot to see its name.',
           fr: 'Cinquante économies d’Asie-Pacifique dans les enquêtes d’entreprises de la Banque mondiale (WBES). Chacune est un contexte institutionnel propre, où l’internationalisation peut aider ou non les entreprises. Touchez un point pour voir son nom.' },
      a: [['#research', { vi: 'Nghiên cứu', en: 'Research', fr: 'Recherche' }]]
    },
    nuoc: {
      k: { vi: 'Một trong 50 nền kinh tế · nước sở tại (host country)', en: 'One of 50 economies · host country', fr: 'Une des 50 économies · pays d’accueil' },
      p: { vi: 'Nằm trong năm mươi nền kinh tế châu Á – Thái Bình Dương của khảo sát doanh nghiệp WBES. Cung sáng nối {ten} về Cần Thơ.',
           en: 'One of the fifty Asia-Pacific economies in the WBES enterprise surveys. The glowing arc links {ten} to Cần Thơ.',
           fr: 'L’une des cinquante économies d’Asie-Pacifique des enquêtes d’entreprises WBES. L’arc lumineux relie {ten} à Cần Thơ.' },
      a: [['#research', { vi: 'Nghiên cứu', en: 'Research', fr: 'Recherche' }]]
    },
    dao: {
      k: { vi: 'Biển Đông · Việt Nam', en: 'East Sea · Việt Nam', fr: 'Mer de l’Est · Viêt Nam' },
      p: { vi: 'Quần đảo của Việt Nam, đánh dấu như trên mọi bản đồ của trang này.', en: 'An archipelago of Việt Nam, marked as on every map on this site.', fr: 'Archipel du Viêt Nam, indiqué comme sur toutes les cartes de ce site.' },
      a: []
    }
  };
  var TIEU = { vi: 'Địa cầu tương tác: kéo để xoay, chạm vào chấm để xem thông tin', en: 'Interactive globe: drag to rotate, tap a dot for details', fr: 'Globe interactif : glisser pour tourner, toucher un point pour les détails' };

  function vec(lon, lat) { var p = lat * RAD, l = lon * RAD; return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)]; }
  var nhin = { lon: 108, lat: 16 };
  function chieu(v) {
    var l = -nhin.lon * RAD, x1 = v[0] * Math.cos(l) + v[2] * Math.sin(l), z1 = -v[0] * Math.sin(l) + v[2] * Math.cos(l);
    var p = nhin.lat * RAD, y2 = v[1] * Math.cos(p) - z1 * Math.sin(p), z2 = v[1] * Math.sin(p) + z1 * Math.cos(p);
    return { x: x1, y: -y2, z: z2, truoc: z2 >= 0 || Math.hypot(x1, y2) > 1 };
  }
  function cung(a, b) {
    var dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), om = Math.acos(dot), s = Math.sin(om);
    var nang = 0.22 * Math.min(1, om / Math.PI) + 0.02, out = [];
    for (var i = 0; i <= 40; i++) {
      var t = i / 40, p;
      if (s < 1e-6) p = a.slice();
      else { var wa = Math.sin((1 - t) * om) / s, wb = Math.sin(t * om) / s; p = [wa * a[0] + wb * b[0], wa * a[1] + wb * b[1], wa * a[2] + wb * b[2]]; }
      var h = 1 + nang * Math.sin(Math.PI * t);
      out.push([p[0] * h, p[1] * h, p[2] * h]);
    }
    return out;
  }
  var vCT = vec(CT[0], CT[1]);
  var CUNG = NUOC.map(function (p, i) { return Math.abs(p[0] - CT[0]) > 0.01 ? { pts: cung(vec(p[0], p[1]), vCT), k: (i * 0.137) % 1, i: i } : null; });
  var DIEM = NUOC.map(function (p) { return vec(p[0], p[1]); });
  var VNV = VN.map(function (p) { return vec(p[0], p[1]); }), DAT = [];
  /* Dòng sông lấy mẫu dày để hạt phù sa trôi đều. */
  var SONG = (function () {
    var out = [];
    for (var i = 0; i + 1 < MEKONG.length; i++) for (var k = 0; k < 4; k++) {
      var t = k / 4, a = MEKONG[i], b = MEKONG[i + 1];
      out.push(vec(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t));
    }
    out.push(vec(MEKONG[MEKONG.length - 1][0], MEKONG[MEKONG.length - 1][1]));
    return out;
  })();
  var LUOI = [];
  (function () {
    var lon, lat, l;
    for (lon = -180; lon < 180; lon += 30) { l = []; for (lat = -80; lat <= 80; lat += 4) l.push(vec(lon, lat)); LUOI.push(l); }
    for (lat = -60; lat <= 60; lat += 30) { l = []; for (lon = -180; lon <= 180; lon += 4) l.push(vec(lon, lat)); LUOI.push(l); }
  })();

  var lop = null, chon = null, ro = null; // lớp đang bật, vật đang chọn, vật đang rê chuột
  var moDau = null, MD_DAI = 4200;        // cảnh mở đầu: {t0}; t0 = 0 nghĩa là chưa vẽ khung đầu
  function kep(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function xongMoDau() { if (moDau) { moDau = null; tuQuay = false; nghi = 0; } }
  function ngonNgu() {
    var l = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2);
    return l === 'vi' || l === 'fr' ? l : 'en';
  }
  function tenNuoc(i, nn) { var p = NUOC[i]; return nn === 'vi' ? p[3] : nn === 'fr' ? p[4] : p[2]; }

  var W = 1, dpr = 1, R = 1, cx = 0, cy = 0;
  function doKhung() {
    var r = san.getBoundingClientRect();
    if (r.width < 2) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; cv.width = Math.round(W * dpr); cv.height = Math.round(W * dpr);
    R = W * 0.42; cx = W / 2; cy = W / 2;
  }
  function net(pts) {
    var but = false; ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      var p = chieu(pts[i]);
      if (!p.truoc) { but = false; continue; }
      var x = cx + p.x * R, y = cy + p.y * R;
      if (but) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      but = true;
    }
    ctx.stroke();
  }
  function vong(pts) {
    var thay = false; ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      var p = chieu(pts[i]), x = p.x, y = p.y;
      if (p.z < 0) { var d = Math.hypot(x, y) || 1; x /= d; y /= d; } else thay = true;
      if (i === 0) ctx.moveTo(cx + x * R, cy + y * R); else ctx.lineTo(cx + x * R, cy + y * R);
    }
    ctx.closePath();
    return thay;
  }
  function tron(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); }

  var dich = []; // vật bấm được trên màn hình ở khung vừa vẽ: {x, y, r, vat}
  function ve(now) {
    var i, nn = ngonNgu();
    /* tiến độ cảnh mở đầu: sông vẽ dần từ 0,3 tới 2,2 giây, cung bật dần từ 2,3 tới 4,0 giây */
    var mdT = moDau ? (moDau.t0 ? now - moDau.t0 : 0) : MD_DAI, fs = kep((mdT - 300) / 1900), fc = kep((mdT - 2300) / 1700);
    function phanCung(c) { return fc >= 1 ? 1 : kep((fc - c.k * 0.55) / 0.45); }
    dich = [];
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, W);
    var halo = ctx.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.14);
    halo.addColorStop(0, 'rgba(79,209,197,0.30)'); halo.addColorStop(1, 'rgba(79,209,197,0)');
    ctx.fillStyle = halo; tron(cx, cy, R * 1.14); ctx.fill();
    var bien = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.05, cx, cy, R);
    bien.addColorStop(0, MAU.bienSang); bien.addColorStop(1, MAU.bienSau);
    ctx.fillStyle = bien; tron(cx, cy, R); ctx.fill();

    ctx.save(); tron(cx, cy, R); ctx.clip();
    ctx.lineWidth = 0.6; ctx.strokeStyle = 'rgba(214,255,248,0.08)';
    for (i = 0; i < LUOI.length; i++) net(LUOI[i]);
    ctx.save(); ctx.translate(1.5, 2.5); ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (i = 0; i < DAT.length; i++) if (vong(DAT[i])) ctx.fill();
    ctx.restore();
    ctx.fillStyle = MAU.dat; ctx.strokeStyle = MAU.vienDat; ctx.lineWidth = 0.6;
    for (i = 0; i < DAT.length; i++) if (vong(DAT[i])) { ctx.fill(); ctx.stroke(); }
    if (vong(VNV)) { ctx.fillStyle = MAU.vn; ctx.fill(); ctx.strokeStyle = 'rgba(125,26,58,0.8)'; ctx.stroke(); }
    /* Dòng Mekong: bóng tối rồi dải vàng phù sa; sáng hơn khi lớp «Dòng Mekong» bật. */
    var songSang = lop === 'song' || (ro && ro.loai === 'song');
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    var songVe = fs >= 1 ? SONG : SONG.slice(0, Math.max(2, Math.round(fs * SONG.length)));
    ctx.lineWidth = songSang ? 5 : 3.4; ctx.strokeStyle = 'rgba(40,24,10,0.45)'; net(songVe);
    ctx.lineWidth = songSang ? 3 : 1.8; ctx.strokeStyle = MAU.song; net(songVe);
    if (fs < 1 && fs > 0) { // hạt phù sa dẫn đầu dòng chảy
      var dauS = chieu(songVe[songVe.length - 1]);
      if (dauS.z >= 0) { ctx.fillStyle = '#fff1cf'; tron(cx + dauS.x * R, cy + dauS.y * R, 3.2); ctx.fill(); }
    }
    if (!giam && fs >= 1) {
      for (var h = 0; h < 6; h++) {
        var t = (now * 0.00006 + h / 6) % 1, q = chieu(SONG[Math.round(t * (SONG.length - 1))]);
        if (q.z >= 0) { ctx.fillStyle = '#fff1cf'; tron(cx + q.x * R, cy + q.y * R, songSang ? 2.2 : 1.5); ctx.fill(); }
      }
    }
    for (i = 0; i < SONG.length; i += 3) {
      var s = chieu(SONG[i]);
      if (s.z > 0.05) dich.push({ x: cx + s.x * R, y: cy + s.y * R, r: 9, vat: { loai: 'song' } });
    }
    var sang = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.45, 0, cx - R * 0.4, cy - R * 0.45, R * 0.9);
    sang.addColorStop(0, 'rgba(255,241,207,0.22)'); sang.addColorStop(1, 'rgba(255,241,207,0)');
    ctx.fillStyle = sang; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    var ria = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R);
    ria.addColorStop(0, 'rgba(7,6,26,0)'); ria.addColorStop(1, 'rgba(7,6,26,0.55)');
    ctx.fillStyle = ria; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(79,209,197,0.4)'; tron(cx, cy, R); ctx.stroke();

    /* Cung nối 50 nền kinh tế về Cần Thơ. Lớp «Dòng Mekong» bật thì cung lùi lại cho dòng sông nổi lên. */
    var mo = lop === 'song' ? 0.35 : 1, nuocChon = chon && chon.loai === 'nuoc' ? chon.i : -1;
    for (i = 0; i < CUNG.length; i++) {
      var c = CUNG[i];
      if (!c) continue;
      var noi = c.i === nuocChon || (ro && ro.loai === 'nuoc' && ro.i === c.i), fi = phanCung(c);
      if (fi <= 0) continue;
      // cung bật ra từ Cần Thơ: vẽ khúc cuối (đầu Cần Thơ) dài dần về phía nước kia
      var ptsVe = fi >= 1 ? c.pts : c.pts.slice(Math.floor((1 - fi) * (c.pts.length - 1)));
      ctx.lineWidth = noi ? 5 : 3; ctx.strokeStyle = 'rgba(79,209,197,' + (0.10 * mo) + ')'; net(ptsVe);
      ctx.lineWidth = noi ? 2 : 1; ctx.strokeStyle = noi ? '#fff1cf' : 'rgba(159,245,230,' + ((lop === 'kt' ? 0.75 : 0.5) * mo) + ')'; net(ptsVe);
      if (!giam && fi >= 1) {
        var u = (now * 0.00012 + c.k) % 1, pc = chieu(c.pts[Math.round(u * (c.pts.length - 1))]);
        if (pc.truoc) { ctx.fillStyle = 'rgba(214,255,248,' + mo + ')'; tron(cx + pc.x * R, cy + pc.y * R, 1.6); ctx.fill(); }
      }
    }
    var to = lop === 'kt' ? 3.2 : 2.4;
    for (i = 0; i < DIEM.length; i++) {
      if (!CUNG[i] || phanCung(CUNG[i]) < 1) continue;
      var qd = chieu(DIEM[i]);
      if (qd.z < 0) continue;
      var x = cx + qd.x * R, y = cy + qd.y * R, la = i === nuocChon || (ro && ro.loai === 'nuoc' && ro.i === i), rr = la ? 4.2 : to;
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; tron(x + 0.8, y + 1.2, rr); ctx.fill();
      var bi = ctx.createRadialGradient(x - 0.8, y - 1, 0.2, x, y, rr);
      bi.addColorStop(0, '#ffffff'); bi.addColorStop(1, la ? '#e3b46b' : '#4fd1c5');
      ctx.fillStyle = bi; tron(x, y, rr); ctx.fill();
      if (qd.z > 0.08) dich.push({ x: x, y: y, r: 12, vat: { loai: 'nuoc', i: i } });
    }
    var nhan = [];
    var ct = chieu(vCT);
    if (ct.z >= 0) {
      var X = cx + ct.x * R, Y = cy + ct.y * R, nhip = giam ? 0 : (now * 0.0015) % 1;
      if (!giam) { ctx.strokeStyle = 'rgba(255,214,140,' + (0.7 * (1 - nhip)) + ')'; ctx.lineWidth = 1.5; tron(X, Y, 8 + nhip * 12); ctx.stroke(); }
      ctx.fillStyle = '#fff1cf'; tron(X, Y, lop === 'nha' ? 5.5 : 4.2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,214,140,0.95)'; ctx.lineWidth = 1.5; tron(X, Y, 8); ctx.stroke();
      nhan.push({ t: 'Cần Thơ', x: X - 11, y: Y + 4, canh: 'right' });
      dich.push({ x: X, y: Y, r: 16, vat: { loai: 'nha' } });
    }
    for (i = 0; i < DAO.length; i++) {
      var d = DAO[i], co = false;
      for (var j = 0; j < d.cham.length; j++) {
        var pp = chieu(vec(d.cham[j][0], d.cham[j][1]));
        if (pp.z < 0) continue;
        co = true;
        ctx.fillStyle = MAU.dao; tron(cx + pp.x * R, cy + pp.y * R, 1.8); ctx.fill();
      }
      var a = chieu(vec(d.at[0], d.at[1]));
      if (co && a.z >= 0) {
        nhan.push({ t: d[nn], x: cx + a.x * R, y: cy + a.y * R + d.dy, canh: 'center' });
        dich.push({ x: cx + a.x * R, y: cy + a.y * R, r: 11, vat: { loai: 'dao', i: i } });
      }
    }
    var tenRo = ro && ro.loai === 'nuoc' ? ro : (chon && chon.loai === 'nuoc' ? chon : null);
    if (tenRo) {
      var qn = chieu(DIEM[tenRo.i]);
      if (qn.z >= 0) nhan.push({ t: tenNuoc(tenRo.i, nn), x: cx + qn.x * R, y: cy + qn.y * R - 9, canh: 'center' });
    }
    ctx.font = "600 11px 'Be Vietnam Pro', sans-serif";
    ctx.lineJoin = 'round';
    for (i = 0; i < nhan.length; i++) {
      var n = nhan[i];
      ctx.textAlign = n.canh;
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(7,6,26,0.85)'; ctx.strokeText(n.t, n.x, n.y);
      ctx.fillStyle = '#fbfaff'; ctx.fillText(n.t, n.x, n.y);
    }
  }

  /* ---------- Thẻ thông tin ---------- */
  function chu(o, nn) { return typeof o === 'string' ? o : (o[nn] || o.en); }
  function veThe() {
    var nn = ngonNgu();
    cv.setAttribute('aria-label', TIEU[nn]);
    if (!chon) { the.hidden = true; return; }
    var g = chon.loai === 'nuoc' ? NOI.nuoc : chon.loai === 'dao' ? NOI.dao : NOI[chon.loai];
    var ten = chon.loai === 'nuoc' ? tenNuoc(chon.i, nn) : chon.loai === 'dao' ? DAO[chon.i][nn] : chu(g.t, nn);
    var h = '<p class="dctt-k">' + chu(g.k, nn) + '</p><h3>' + ten + '</h3><p>' + chu(g.p, nn).replace('{ten}', ten) + '</p>';
    if (g.a.length) h += '<p class="dctt-nut">' + g.a.map(function (a) {
      var ngoai = /^https?:/.test(a[0]);
      return '<a href="' + a[0] + '"' + (ngoai ? ' target="_blank" rel="noopener"' : '') + '>' + chu(a[1], nn) + (ngoai ? ' ↗' : ' →') + '</a>';
    }).join(' ') + '</p>';
    the.innerHTML = h;
    the.hidden = false;
  }

  /* ---------- Chuyển động ---------- */
  function lech(a, b) { var d = (a - b) % 360; return ((d % 360) + 540) % 360 - 180; }
  function goiLon() { nhin.lon = ((nhin.lon % 360) + 540) % 360 - 180; }
  var dich0 = null, tuQuay = !giam, nghi = 0, pha = 0, vLon = 0;
  var TAM = { nha: [106, 12], song: [101, 21], kt: [92, 22] };
  function quayToi(lon, lat) {
    if (giam) { nhin.lon = lon; nhin.lat = lat; ve(0); return; }
    dich0 = { lon: lon, lat: lat };
    tuQuay = false; nghi = 0; vLon = 0;
    batTat(true);
  }
  function chonVat(v, quay) {
    xongMoDau();
    chon = v;
    if (v && quay) {
      var p = v.loai === 'nuoc' ? NUOC[v.i] : v.loai === 'dao' ? DAO[v.i].at : TAM[v.loai];
      /* Trên màn rộng thẻ nằm đè nửa phải quả cầu: đẩy vật sang trái tâm để thẻ không che nó. */
      var dayLech = getComputedStyle(the).position === 'absolute' ? 24 : 0;
      quayToi(p[0] + dayLech, Math.max(-35, Math.min(45, p[1])));
    }
    veThe();
    if (giam || !chay) ve(performance.now());
  }
  var nutLop = goc.querySelectorAll('[data-lop]');
  function datLop(l) {
    lop = l;
    for (var i = 0; i < nutLop.length; i++) nutLop[i].setAttribute('aria-pressed', nutLop[i].getAttribute('data-lop') === l ? 'true' : 'false');
  }
  for (var b = 0; b < nutLop.length; b++) nutLop[b].addEventListener('click', function () {
    var l = this.getAttribute('data-lop');
    datLop(l);
    chonVat({ loai: l }, true);
  });

  var chay = false, hien = false, raf = 0, truoc = 0;
  function khung(now) {
    raf = 0;
    if (!chay) return;
    var dt = truoc ? Math.min(now - truoc, 100) : 16;
    truoc = now;
    if (moDau) {
      if (!moDau.t0) moDau.t0 = now;
      var tm = now - moDau.t0, e = kep(tm / 3000); e = e * e * (3 - 2 * e);
      // từ cao nguyên Tây Tạng (đầu nguồn) xuôi về đồng bằng
      nhin.lon = 96 + (108 - 96) * e; nhin.lat = 30 + (16 - 30) * e;
      if (tm >= MD_DAI) { moDau = null; tuQuay = true; pha = 0; }
    } else if (dich0) {
      var dl = lech(dich0.lon, nhin.lon), db = dich0.lat - nhin.lat, k = 1 - Math.pow(0.0025, dt / 1000);
      nhin.lon += dl * k; nhin.lat += db * k;
      if (Math.abs(dl) < 0.05 && Math.abs(db) < 0.05) dich0 = null;
    } else if (!keo) {
      if (Math.abs(vLon) > 0.001) { nhin.lon += vLon * dt; vLon *= Math.pow(0.04, dt / 1000); }
      nghi += dt;
      if (!tuQuay && nghi > 6000 && !chon) { tuQuay = true; pha = Math.asin(Math.max(-1, Math.min(1, lech(nhin.lon, 108) / 28))) || 0; }
      if (tuQuay) {
        pha += dt * 0.00012;
        var mucLon = 108 + Math.sin(pha) * 28;
        nhin.lon += lech(mucLon, nhin.lon) * Math.min(1, dt * 0.002);
        nhin.lat += (16 - nhin.lat) * Math.min(1, dt * 0.001);
      }
    }
    goiLon();
    ve(now);
    raf = requestAnimationFrame(khung);
  }
  function batTat(ep) {
    if (giam) { if (DAT.length) ve(0); return; }
    var nen = hien && !document.hidden && DAT.length > 0;
    if (nen && !chay) { chay = true; truoc = 0; if (!raf) raf = requestAnimationFrame(khung); }
    else if (!nen && chay) { chay = false; if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    if (ep && nen && !raf) raf = requestAnimationFrame(khung);
  }

  /* ---------- Kéo, chạm, rê ---------- */
  var keo = null;
  function viTri(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function timVat(p) {
    var tot = null, gan = 1e9;
    for (var i = dich.length - 1; i >= 0; i--) {
      var d = dich[i], k = Math.hypot(d.x - p.x, d.y - p.y);
      // ưu tiên chấm (nước, Cần Thơ, quần đảo) hơn dòng sông khi cùng gần
      var phat = d.vat.loai === 'song' ? 4 : 0;
      if (k <= d.r && k + phat < gan) { gan = k + phat; tot = d.vat; }
    }
    return tot;
  }
  cv.addEventListener('pointerdown', function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    var p = viTri(e);
    xongMoDau();
    keo = { x0: p.x, y0: p.y, x: p.x, y: p.y, lon: nhin.lon, lat: nhin.lat, t: performance.now(), di: 0, cam: e.pointerType === 'touch' };
    tuQuay = false; dich0 = null; nghi = 0; vLon = 0;
    try { cv.setPointerCapture(e.pointerId); } catch (er) { /* trình duyệt cũ */ }
    san.classList.add('keo');
  });
  cv.addEventListener('pointermove', function (e) {
    var p = viTri(e);
    if (!keo) {
      if (e.pointerType === 'mouse') {
        var v = timVat(p), cu = ro;
        ro = v; cv.style.cursor = v ? 'pointer' : 'grab';
        if ((cu && cu.loai) !== (v && v.loai) || (cu && cu.i) !== (v && v.i)) { if (giam || !chay) ve(performance.now()); }
      }
      return;
    }
    var dx = p.x - keo.x, now = performance.now();
    keo.di += Math.abs(dx) + Math.abs(p.y - keo.y);
    var doMoiPx = 180 / (Math.PI * R);
    nhin.lon = keo.lon - (p.x - keo.x0) * doMoiPx;
    if (!keo.cam) nhin.lat = Math.max(-60, Math.min(70, keo.lat + (p.y - keo.y0) * doMoiPx));
    var dtk = Math.max(1, now - keo.t);
    vLon = -dx * doMoiPx / dtk;
    keo.x = p.x; keo.y = p.y; keo.t = now;
    if (giam || !chay) ve(now);
  });
  function tha(e, huy) {
    if (!keo) return;
    var bam = !huy && keo.di < 6;
    /* Kéo rồi giữ yên mới thả thì không văng tiếp theo vận tốc cũ. */
    if (performance.now() - keo.t > 80) vLon = 0;
    goiLon();
    keo = null; san.classList.remove('keo');
    if (bam) {
      var v = timVat(viTri(e));
      if (v) { datLop(v.loai === 'nuoc' ? 'kt' : v.loai === 'dao' ? null : v.loai); chonVat(v, false); }
      else { datLop(null); chonVat(null, false); }
      vLon = 0;
    }
    if (giam) vLon = 0;
  }
  cv.addEventListener('pointerup', function (e) { tha(e, false); });
  cv.addEventListener('pointercancel', function (e) { tha(e, true); });
  cv.addEventListener('pointerleave', function () { if (ro) { ro = null; if (giam || !chay) ve(performance.now()); } });
  cv.addEventListener('keydown', function (e) {
    var b = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[e.key];
    if (b) { e.preventDefault(); xongMoDau(); quayToi(nhin.lon + b[0], Math.max(-60, Math.min(70, nhin.lat + b[1]))); }
    else if (e.key === 'Escape' && chon) { datLop(null); chonVat(null, false); }
  });

  /* «Bay cùng Hương»: chặng 1 kể về dòng Mekong, chặng 3 về 50 nền kinh tế. Chỉ đổi lớp và quay quả cầu, không mở thẻ,
     để phụ đề của chuyến bay (aria-live) không bị thẻ đọc chồng lên. */
  document.addEventListener('bch-chang', function (e) {
    var l = e.detail === 0 ? 'song' : e.detail === 2 ? 'kt' : null;
    if (!l) return;
    xongMoDau(); datLop(l);
    if (chon) { chon = null; veThe(); }
    quayToi(TAM[l][0], TAM[l][1]);
  });

  /* ---------- Nạp ---------- */
  function giaiNen(ring, sc) {
    var out = [], x = 0, y = 0;
    for (var k = 0; k + 1 < ring.length; k += 2) { x += ring[k]; y += ring[k + 1]; out.push(vec(x / sc, y / sc)); }
    return out;
  }
  function napDat() {
    fetch(goc.getAttribute('data-dat') || 'assets/data/dia-cau-dat-lien.json').then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (d) {
      var sc = d.scale || 10;
      DAT = d.rings.map(function (ring) { return giaiNen(ring, sc); });
      goc.classList.add('dctt-san-sang');
      doKhung(); veThe();
      if (giam) ve(0); else { moDau = { t0: 0 }; tuQuay = false; batTat(); }
    }).catch(function () { goc.classList.add('dctt-loi'); });
  }
  window.addEventListener('resize', function () { doKhung(); if (DAT.length) ve(performance.now()); });
  document.addEventListener('visibilitychange', function () { batTat(); });
  new MutationObserver(function () { veThe(); if (DAT.length && (giam || !chay)) ve(0); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  doKhung(); veThe();
  var daNap = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      hien = es[0].isIntersecting;
      if (hien && !daNap) { daNap = true; napDat(); } else batTat();
    }).observe(san);
  } else { hien = true; daNap = true; napDat(); }
})();
