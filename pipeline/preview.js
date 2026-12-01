// STEP 4, Stills for checking a storyboard before the full render.
// Usage: node pipeline/preview.js <buildDir> 3 10.5 22 ...   -> <buildDir>/preview/f_<t>.jpg + contact sheet
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs'); const { execFileSync } = require('child_process');
const dir = path.resolve(process.argv[2]); const ts = process.argv.slice(3).map(Number);
(async () => {
  const out = path.join(dir, 'preview'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + path.join(dir, 'index.html')); await p.evaluate(() => window.READY);
  let list = ts;
  if (!list.length) { const d = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json'))).duration; list = Array.from({ length: 16 }, (_, i) => +(d * (i + .5) / 16).toFixed(2)); }
  const files = [];
  for (const t of list) { await p.evaluate(t => renderFrame(t), t); const f = path.join(out, `f_${String(t.toFixed(2)).padStart(7, '0')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); files.push(f); }
  await b.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-pattern_type', 'glob', '-i', path.join(out, 'f_*.jpg'), '-vf', `scale=270:480,tile=${Math.min(8, files.length)}x${Math.ceil(files.length / 8)}:padding=6`, '-frames:v', '1', path.join(out, 'sheet.jpg')]);
  console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no errors', '\ncontact sheet:', path.join(out, 'sheet.jpg'));
})();
