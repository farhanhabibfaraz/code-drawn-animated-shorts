// STEP 5, Frame-exact render: headless Chromium draws each frame, ffmpeg encodes.
// Usage: node pipeline/render.js <buildDir> <worker> <workers> [fps]
// make.sh launches one worker per CPU and concatenates the segments.
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path');
const dir = path.resolve(process.argv[2]), k = +process.argv[3] || 0, K = +process.argv[4] || 1, FPS = +process.argv[5] || 30;
const DUR = +(process.env.MAX_SECONDS || JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json'))).duration);
const N = Math.ceil(DUR * FPS), a = Math.floor(N * k / K), b = Math.floor(N * (k + 1) / K);
(async () => {
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('PAGE ERROR', e.message));
  await p.goto('file://' + path.join(dir, 'index.html')); await p.evaluate(() => window.READY);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS), path.join(dir, `seg_${k}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = a; f < b; f++) {
    await p.evaluate(t => renderFrame(t), f / FPS);
    const buf = await p.screenshot({ type: 'jpeg', quality: 96 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if ((f - a) % 300 === 0) console.log(`worker ${k}: ${f - a}/${b - a}`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await br.close(); console.log(`worker ${k}: done`);
})();
