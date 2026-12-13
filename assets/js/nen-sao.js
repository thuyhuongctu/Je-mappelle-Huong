/* ============================================================================
   nen-sao.js — nền sao cho giao diện «Vũ trụ» trên mọi trang (13/12/2026)
   ----------------------------------------------------------------------------
   Chị chọn Vũ trụ làm giao diện mặc định toàn web; Aqua 2027 và Đất sét vẫn là
   lựa chọn trong menu «···». Cảnh 3D WebGL chỉ ở trang chủ và Atlas sao (trang
   Công bố); các trang khác dùng lớp sao này: canvas 2D, ba tầng xa gần trôi
   chậm theo cuộn (thị sai), sao lấp lánh, thỉnh thoảng một sao băng.

   Nhẹ cho điện thoại: tối đa 30 khung/giây, mật độ sao theo diện tích màn hình
   (tối đa 220), độ phân giải điểm ảnh tối đa 1,5; tab ẩn thì ngừng vẽ.
   Giảm chuyển động: vẽ một khung đứng yên. Tiết kiệm dữ liệu: không vẽ, chỉ còn
   nền tinh vân bằng CSS (assets/css/bang-mau.css).
   Tự bật, tắt theo <html data-bang-mau="vu-tru" data-theme="dark">.
   ========================================================================== */
(function () {
  'use strict';
  if (window.nenSao) return;
  var root = document.documentElement;
  var tietKiem = !!(navigator.connection && navigator.connection.saveData);
  var mqGiam = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var cv = null, g = null, sao = [], bang = null, raf = 0, truoc = 0, W = 0, H = 0, dpr = 1, dangChay = false;

  function canVe() {
    return !tietKiem && root.getAttribute('data-bang-mau') === 'vu-tru' && root.getAttribute('data-theme') !== 'light';
  }

  function taoSao() {
    var n = Math.max(70, Math.min(220, Math.round(W * H / 6000)));
    sao = [];
    for (var i = 0; i < n; i++) {
      var tang = i % 3;                       // 0 xa, 1 giữa, 2 gần
      sao.push({
        x: Math.random() * W, y: Math.random() * H,
        r: (tang === 2 ? 1.25 : tang === 1 ? 0.9 : 0.6) * (0.7 + Math.random() * 0.6),
        tang: tang, pha: Math.random() * 6.283, nhip: 0.6 + Math.random() * 1.6,
        mau: Math.random() < 0.12 ? '255,210,122' : Math.random() < 0.18 ? '185,236,236' : '244,239,230'
      });
    }
  }

  function doCo() {
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    taoSao();
  }

  function ve(t) {
    g.clearRect(0, 0, W, H);
    var cuon = window.scrollY || 0, dong = !mqGiam.matches;
    for (var i = 0; i < sao.length; i++) {
      var s = sao[i];
      var y = s.y - cuon * (0.03 + s.tang * 0.05);   // thị sai: tầng gần trôi nhanh hơn
      y = ((y % H) + H) % H;
      var a = dong ? 0.55 + 0.45 * Math.sin(t / 1000 * s.nhip + s.pha) : 0.8;
      g.fillStyle = 'rgba(' + s.mau + ',' + (a * (0.45 + s.tang * 0.25)).toFixed(3) + ')';
      if (s.r > 1.1) { g.beginPath(); g.arc(s.x, y, s.r, 0, 6.283); g.fill(); }
      else g.fillRect(s.x, y, s.r * 1.6, s.r * 1.6);
    }
    if (dong) veSaoBang(t);
  }

  function veSaoBang(t) {
    if (!bang && Math.random() < 0.0016) {      // trung bình khoảng 20 giây một lần ở 30 khung/giây
      bang = { x: Math.random() * W * 0.8 + W * 0.1, y: Math.random() * H * 0.4, bd: t, goc: 0.5 + Math.random() * 0.4 };
    }
    if (!bang) return;
    var k = (t - bang.bd) / 900;
    if (k > 1) { bang = null; return; }
    var dai = 140, x = bang.x + Math.cos(bang.goc) * k * 260, y = bang.y + Math.sin(bang.goc) * k * 260;
    var gr = g.createLinearGradient(x, y, x - Math.cos(bang.goc) * dai, y - Math.sin(bang.goc) * dai);
    gr.addColorStop(0, 'rgba(255,240,210,' + (0.8 * (1 - k)).toFixed(3) + ')');
    gr.addColorStop(1, 'rgba(255,240,210,0)');
    g.strokeStyle = gr; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(bang.goc) * dai, y - Math.sin(bang.goc) * dai); g.stroke();
  }

  function vong(t) {
    raf = 0;
    if (!dangChay || document.hidden) return;
    if (t - truoc >= 33) { truoc = t; ve(t); }
    raf = requestAnimationFrame(vong);
  }

  function bat() {
    if (!canVe()) { tat(); return; }
    if (!cv) {
      cv = document.createElement('canvas');
      cv.id = 'nen-sao'; cv.setAttribute('aria-hidden', 'true');
      g = cv.getContext('2d');
      if (!g) { cv = null; return; }
      document.body.insertBefore(cv, document.body.firstChild);
      doCo();
    }
    cv.hidden = false;
    if (mqGiam.matches) { dangChay = false; ve(0); return; }
    dangChay = true;
    if (!raf) raf = requestAnimationFrame(vong);
  }

  function tat() {
    dangChay = false;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (cv) cv.hidden = true;
  }

  function capNhat() { if (canVe()) bat(); else tat(); }

  window.addEventListener('resize', function () { if (cv && !cv.hidden) { doCo(); if (!dangChay) ve(0); } });
  window.addEventListener('scroll', function () { if (cv && !cv.hidden && !dangChay) ve(0); }, { passive: true });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && dangChay && !raf) raf = requestAnimationFrame(vong); });
  if (mqGiam.addEventListener) mqGiam.addEventListener('change', capNhat);
  new MutationObserver(capNhat).observe(root, { attributes: true, attributeFilter: ['data-bang-mau', 'data-theme'] });

  window.nenSao = { bat: bat, tat: tat, capNhat: capNhat, thongSo: function () { return { soSao: sao.length, dangChay: dangChay, hien: !!(cv && !cv.hidden) }; } };
  if (document.body) capNhat(); else document.addEventListener('DOMContentLoaded', capNhat);
})();
