/* Chân trời sự kiện (Event Horizon) cho trang 404 – jemappellehuong.com, 16/12/2026.
 * Một lỗ đen nhỏ trôi trên nền sao, bẻ cong dòng chữ «404 · lạc ngoài vũ trụ» phía sau nó như thấu kính hấp dẫn.
 * Phỏng ý tưởng hiệu ứng «Event Horizon» (HTML-in-Canvas) chị gửi, nhưng không cần HTML-in-Canvas: chữ được vẽ vào
 * một canvas 2D làm kết cấu, WebGL bẻ cong kết cấu ấy, nên chạy trên mọi trình duyệt có WebGL (Safari, Firefox, điện thoại).
 * Chữ thật của trang (thẻ .card) vẫn là HTML thường nằm trên cùng: đọc được, trình đọc màn hình đọc được.
 * Chỉ chạy ở ba giao diện đêm (vu-tru, sen-dem, mekong khi tối). Giảm chuyển động: vẽ một khung đứng yên.
 * Không có WebGL: để nguyên nền CSS. Thẻ ẩn: dừng vẽ. */
(function () {
  'use strict';
  var root = document.documentElement;
  function laDem() {
    return /^(vu-tru|sen-dem|mekong)$/.test(root.getAttribute('data-bang-mau') || '') && root.getAttribute('data-theme') === 'dark';
  }
  if (!laDem()) return;
  var giam = false;
  try { giam = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var cv = document.createElement('canvas');
  cv.className = 'ctsk'; cv.setAttribute('aria-hidden', 'true');
  var gl = cv.getContext('webgl', { antialias: false, premultipliedAlpha: false, alpha: false });
  if (!gl) return;
  document.body.insertBefore(cv, document.body.firstChild);
  root.classList.add('co-ctsk');

  /* chữ nền: vẽ lặp nhiều dòng lên canvas 2D, đổi theo ngôn ngữ */
  var chu = document.createElement('canvas');
  function veChu(w, h) {
    chu.width = w; chu.height = h;
    var x = chu.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, w, h);
    var vi = root.getAttribute('lang') === 'vi';
    var dong = vi ? ['404 · LẠC NGOÀI VŨ TRỤ', 'TRẠM HƯƠNG MẤT TÍN HIỆU', 'QUAY VỀ BẾN PHÙ SA'] :
      ['404 · LOST IN SPACE', 'HƯƠNG STATION · SIGNAL LOST', 'RETURN TO THE MEKONG LANDING'];
    var co = Math.max(20, Math.round(Math.min(w, h) / 13));
    x.font = '800 ' + co + 'px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
    x.textBaseline = 'middle';
    var buoc = co * 1.55, i = 0;
    for (var y = buoc / 2; y < h + buoc; y += buoc, i++) {
      var s = dong[i % dong.length] + '   ·   ';
      var rong = x.measureText(s).width, lech = (i % 2) * rong * 0.37;
      x.fillStyle = i % 3 === 0 ? 'rgba(255,187,74,.30)' : i % 3 === 1 ? 'rgba(127,209,219,.24)' : 'rgba(255,143,179,.22)';
      for (var px = -lech; px < w; px += rong) x.fillText(s, px, y);
    }
  }

  var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = [
    'precision highp float;',
    'uniform vec2 uRes;uniform vec2 uC;uniform float uR;uniform float uT;uniform sampler2D uTex;',
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'vec3 sao(vec2 p){vec2 g=floor(p/3.);float n=h(g);float s=step(.985,n)*(.35+.65*h(g+7.));',
    '  return vec3(s)*vec3(.85,.9,1.);}',
    'void main(){',
    '  vec2 p=gl_FragCoord.xy;vec2 q=p-uC;float r=length(q);',
    // tia sáng đi qua gần lỗ đen bị kéo về phía tâm: lấy mẫu ở chỗ lệch ra ngoài
    '  float rs=uR;float lech=rs*rs*1.6/max(r,1.);',
    '  vec2 src=p-normalize(q)*lech;',
    '  vec2 uv=vec2(src.x/uRes.x,1.-src.y/uRes.y);',
    '  vec3 col=vec3(.012,.02,.045)+sao(src)*.9;',
    '  vec3 t=texture2D(uTex,clamp(uv,0.,1.)).rgb;col+=t*.75;',
    // vòng photon và đĩa bồi tụ (elip, quay chậm)
    '  float vong=exp(-pow((r-rs*1.5)/(rs*.07),2.))*1.1;',
    '  vec2 e=q/vec2(1.,.28);float re=length(e);float goc=atan(e.y,e.x);',
    '  float dia=smoothstep(rs*2.6,rs*1.6,re)*smoothstep(rs*1.15,rs*1.55,re);',
    '  float van=.55+.45*sin(goc*7.-uT*1.3+re*.05);',
    '  float sang=1.+.6*sin(goc+.6);',
    '  vec3 mauDia=mix(vec3(1.,.55,.2),vec3(1.,.88,.6),van)*dia*van*sang*.9;',
    '  float truoc=step(0.,q.y);',
    '  col+=mauDia*(truoc*.55+.45);',
    '  col+=vec3(1.,.8,.55)*vong;',
    // trong chân trời: tối hẳn, viền mềm
    '  col*=smoothstep(rs*.96,rs*1.04,r);',
    '  gl_FragColor=vec4(col,1.);',
    '}'
  ].join('\n');

  function sh(k, s) { var o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; }
  var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) { cv.remove(); root.classList.remove('co-ctsk'); return; }
  var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); root.classList.remove('co-ctsk'); return; }
  gl.useProgram(pr);
  var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var la = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
  var U = {}; ['uRes', 'uC', 'uR', 'uT', 'uTex'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
  var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(U.uTex, 0);

  var W = 0, H = 0, dpr = 1, ban = null, goc = { x: 0.8, y: 0.3 }, muc = { x: 0.8, y: 0.3 }, rLo = 60;
  /* chỗ đặt lỗ đen: khoảng trống bên phải thẻ chữ nếu đủ rộng, không thì phía trên thẻ (điện thoại) */
  function choDat() {
    var c = document.querySelector('.card'), r = c ? c.getBoundingClientRect() : { left: innerWidth, right: innerWidth, top: innerHeight, bottom: innerHeight };
    rLo = Math.max(34, Math.min(innerWidth, innerHeight) * 0.085);
    var phai = innerWidth - r.right;
    if (phai > rLo * 5) { goc.x = (r.right + phai / 2) / innerWidth; goc.y = Math.min(0.42, (r.top + r.height * 0.35) / innerHeight); }
    else if (r.top > rLo * 4.5) { goc.x = 0.5; goc.y = (r.top / 2) / innerHeight; }
    else { goc.x = 0.5; goc.y = (r.bottom + 95) / innerHeight; if (goc.y > 0.92) goc.y = 0.12; }
  }
  function coGiay() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = Math.max(1, Math.round(innerWidth * dpr)); H = Math.max(1, Math.round(innerHeight * dpr));
    cv.width = W; cv.height = H; gl.viewport(0, 0, W, H);
    veChu(W, H);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, chu);
    gl.uniform2f(U.uRes, W, H);
    choDat(); muc.x = goc.x; muc.y = goc.y;
  }
  function ve(t) {
    var s = t / 1000;
    // lỗ đen trôi chậm theo đường số 8; con trỏ kéo nhẹ về phía nó
    var gx = goc.x + Math.sin(s * 0.11) * 0.03, gy = goc.y + Math.sin(s * 0.22) * 0.025;
    if (ban) { gx += (ban.x - gx) * 0.12; gy += (ban.y - gy) * 0.12; }
    muc.x += (gx - muc.x) * 0.04; muc.y += (gy - muc.y) * 0.04;
    var r = rLo * dpr;
    gl.uniform2f(U.uC, muc.x * W, (1 - muc.y) * H);
    gl.uniform1f(U.uR, r);
    gl.uniform1f(U.uT, s);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  var raf = 0;
  function vong(t) { ve(t); raf = requestAnimationFrame(vong); }
  function batDau() { if (!raf && !giam && !document.hidden) raf = requestAnimationFrame(vong); }
  function dung() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  coGiay(); ve(performance.now());
  batDau();
  var hen = 0;
  addEventListener('resize', function () { clearTimeout(hen); hen = setTimeout(function () { coGiay(); ve(performance.now()); }, 150); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) dung(); else batDau(); });
  addEventListener('pointermove', function (e) { ban = { x: e.clientX / innerWidth, y: e.clientY / innerHeight }; }, { passive: true });
  // đổi ngôn ngữ: vẽ lại chữ nền
  new MutationObserver(function () { coGiay(); ve(performance.now()); }).observe(root, { attributes: true, attributeFilter: ['lang'] });
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); dung(); cv.remove(); root.classList.remove('co-ctsk'); });
})();
