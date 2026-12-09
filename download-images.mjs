// يحمّل صور موقعك القديم إلى مجلد images/ مرة واحدة.
// التشغيل (يتطلب Node 18 أو أحدث):  node download-images.mjs
import { mkdir, writeFile } from 'node:fs/promises';

const BASE = 'https://files.cdn-files-a.com/uploads/12759917/';
const FILES = {
  'logo.png':        '6b15038dc84db.png',
  'logo-footer.png': 'filter_nobg_6b153b0300e92.png',
  'hero.jpg':        '6b15027acb28a.jpg',
  'about.jpg':       '6b1537ba3ff29.jpg',
  'work1.png':       '6b1538f12f248.png',
  'work2.jpg':       '6b15204b2aa4b.jpg',
  'work3.jpg':       '6b151e6bbeee0.jpg',
  'work4.png':       '6b151c710ed61.png',
  'work5.jpg':       '6b150b0006309.jpg',
  'work6.png':       '6b1508846a069.png',
};
const SIZES = ['1600', '1200', '800']; // يجرّب الأكبر أولاً

await mkdir('images', { recursive: true });
let failed = 0;
for (const [local, remote] of Object.entries(FILES)) {
  let ok = false;
  for (const s of SIZES) {
    try {
      const r = await fetch(`${BASE}${s}_${remote}`);
      if (!r.ok) continue;
      await writeFile(`images/${local}`, Buffer.from(await r.arrayBuffer()));
      console.log('✔', local, `(${s})`);
      ok = true;
      break;
    } catch {}
  }
  if (!ok) { failed++; console.log('✘ فشل:', local, '— حمّلها يدوياً من الموقع القديم'); }
}
console.log(failed ? `\nتعذّر تحميل ${failed} صورة.` : '\nتم تحميل كل الصور. ارفع المجلد إلى Vercel.');
