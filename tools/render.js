// Uso: node render.js <video.html> <salida.mp4> [fps]
const puppeteer = require('puppeteer-core'), ffmpeg = require('ffmpeg-static');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
(async () => {
  const [html, out, fpsArg, wav] = process.argv.slice(2); const fps = +(fpsArg || 30);
  const frames = path.join(path.dirname(out), 'frames', path.basename(out, '.mp4'));
  fs.rmSync(frames, { recursive: true, force: true }); fs.mkdirSync(frames, { recursive: true });
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars'] });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 });
  await p.evaluateOnNewDocument(() => { window.__recording = true; });
  await p.goto(require('url').pathToFileURL(path.resolve(html)).href, { waitUntil: 'networkidle0' });
  await p.evaluate(() => document.fonts.ready);
  const dur = await p.evaluate(() => window.DUR); const n = Math.round(dur * fps);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.__seek(t), i / fps);
    await p.screenshot({ path: path.join(frames, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 90 });
  }
  await b.close();
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(frames, '%05d.jpg'),
    ...(wav ? ['-i', wav, '-af', 'loudnorm=I=-14:TP=-1.5'] : ['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo']), '-shortest',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out]);
  fs.rmSync(frames, { recursive: true, force: true });
  console.log('ok', out, n, 'frames', (fs.statSync(out).size / 1e6).toFixed(1) + ' MB');
})();
