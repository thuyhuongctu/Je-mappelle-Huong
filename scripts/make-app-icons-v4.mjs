#!/usr/bin/env node
/* Sinh bộ biểu tượng cài app bản v4 (15/12/2026): nền đất nung sáng, chân dung Hương cắt rời có viền kem mảnh (tách nền từ
   assets/img/huong_clay_portrait.webp, 760 px, lưu thành huong_clay_portrait-tach-nen.webp),
   dòng «Je m'appelle Hương» màu kem nằm MỘT dòng bên dưới. Cùng kiểu với biểu tượng app M-AIDA.

   Dựng bằng Chromium (Playwright) như mọi ảnh logo khác của kho, không sửa tay tệp ảnh.
     node scripts/make-app-icons-v4.mjs            ghi ra .icon-preview/ để xem trước
     node scripts/make-app-icons-v4.mjs --apply    ghi vào icons/ (tệp -v4; các bản cũ giữ nguyên)

   Hai dạng:
     any       192, 512 và apple-touch-icon 180. Kín khung, không có kênh trong suốt (iOS ghép nền đen nếu có).
     maskable  192, 512. Android cắt tròn hoặc bo góc tới 20 % mỗi bên, nên chân dung và dòng tên nằm gọn trong
               vòng an toàn bán kính 40 % quanh tâm; script tự kiểm điều này và dừng nếu chữ lọt ra ngoài. */
import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const GOC = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const u = p => pathToFileURL(path.join(GOC, p)).href;
const VN = 'U+0102-0103,U+0110-0111,U+01A0-01A1,U+01AF-01B0,U+0300-0323,U+1EA0-1EF9';
const HTML = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:LoraI;font-style:italic;font-weight:400;src:url('${u('assets/fonts/lora-400i-latin.woff2')}') format('woff2')}
@font-face{font-family:LoraI;font-style:italic;font-weight:400;src:url('${u('assets/fonts/lora-400i-vietnamese.woff2')}') format('woff2');unicode-range:${VN}}
@font-face{font-family:LoraB;font-weight:600;src:url('${u('assets/fonts/lora-600-latin.woff2')}') format('woff2')}
@font-face{font-family:LoraB;font-weight:600;src:url('${u('assets/fonts/lora-600-vietnamese.woff2')}') format('woff2');unicode-range:${VN}}
html,body{margin:0}
.i{width:512px;height:512px;position:relative;overflow:hidden;
  background:radial-gradient(circle at 50% 40%,rgba(255,232,206,.22) 0%,rgba(255,232,206,.08) 30%,transparent 52%),
             radial-gradient(120% 100% at 50% 30%,#e09a7b 0%,#d08363 48%,#b86e50 100%)}
.nguoi{position:absolute;left:50%;transform:translateX(-50%);background:url('${u('assets/img/huong_clay_portrait-tach-nen.webp')}') center top/100% no-repeat;
  filter:drop-shadow(2px 0 0 #fff6e8) drop-shadow(-2px 0 0 #fff6e8) drop-shadow(0 2px 0 #fff6e8) drop-shadow(0 -2px 0 #fff6e8) drop-shadow(0 0 .6px #fff6e8) drop-shadow(0 8px 10px rgba(60,25,15,.3));
  -webkit-mask-image:linear-gradient(#000 0 93%,transparent 100%);mask-image:linear-gradient(#000 0 93%,transparent 100%)}
.ten{position:absolute;left:0;right:0;text-align:center;white-space:nowrap;font-family:LoraI,serif;font-style:italic;letter-spacing:.2px;
  color:#fffaf0;text-shadow:0 1px 0 rgba(88,40,24,.55),0 2px 3px rgba(60,25,15,.45)}
.ten b{font-family:LoraB,serif;font-style:normal;font-weight:600}
.any .nguoi{width:372px;height:372px;top:44px}.any .ten{top:412px;font-size:47px}
.maskable .nguoi{width:290px;height:290px;top:64px}.maskable .ten{top:352px;font-size:31.5px}
</style><body></body>`;
const RA = [['icon-192-v4.png', 192, 'any'], ['icon-512-v4.png', 512, 'any'], ['apple-touch-icon-v4.png', 180, 'any'],
            ['icon-maskable-192-v4.png', 192, 'maskable'], ['icon-maskable-512-v4.png', 512, 'maskable']];
const apDung = process.argv.includes('--apply'); const thuMuc = path.join(GOC, apDung ? 'icons' : '.icon-preview'); fs.mkdirSync(thuMuc, { recursive: true });
const tam = path.join(GOC, '.icon-preview'); fs.mkdirSync(tam, { recursive: true }); const tep = path.join(tam, 'mau-v4.html'); fs.writeFileSync(tep, HTML);
const b = await chromium.launch(); let loi = 0;
for (const [ten, canh, dang] of RA){
  const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: canh / 512 });
  await p.goto(pathToFileURL(tep).href);
  await p.evaluate(d => { document.body.innerHTML = `<div class="i ${d}"><div class="nguoi"></div><div class="ten">Je m'appelle <b>Hương</b></div></div>`; }, dang);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  const k = await p.evaluate(() => { const t = document.querySelector('.ten'), g = document.createRange(); g.selectNodeContents(t); const q = g.getBoundingClientRect(), n = document.querySelector('.nguoi').getBoundingClientRect();
    return { chu: [q.left, q.right, q.top, q.bottom], dong: q.height, nguoi: [n.left, n.right, n.top, n.bottom], phong: [...document.fonts].filter(f => f.status === 'loaded').length }; });
  const trongVong = (x, y) => Math.hypot(x - 256, y - 256) <= 205;
  const dat = k.dong < 70 && k.phong >= 2 && (dang === 'any' ? k.chu[0] >= 24 && k.chu[1] <= 488
    : [[k.chu[0], k.chu[2]], [k.chu[1], k.chu[2]], [k.chu[0], k.chu[3]], [k.chu[1], k.chu[3]]].every(([x, y]) => trongVong(x, y)));
  if (!dat) loi++;
  await p.screenshot({ path: path.join(thuMuc, ten), omitBackground: false }); await p.close();
  console.log((dat ? 'ĐẠT  ' : 'HỎNG ') + ten.padEnd(28), canh + '×' + canh, dang.padEnd(8), 'chữ một dòng, x ' + Math.round(k.chu[0]) + '–' + Math.round(k.chu[1]) + ', y ' + Math.round(k.chu[2]) + '–' + Math.round(k.chu[3]));
}
await b.close(); fs.rmSync(tep);
console.log(loi ? loi + ' tệp hỏng' : 'xong, ghi vào ' + path.relative(GOC, thuMuc) + '/'); process.exit(loi ? 1 : 0);
