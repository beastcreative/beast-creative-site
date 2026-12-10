// rec.mjs — record a scripted visit to a live site as an MP4 for case studies.
// Zero-dependency headless Chrome over CDP (Page.startScreencast), frames encoded with ffmpeg.
// Same CDP harness as tools/shot.mjs. Node 24+, Chrome and ffmpeg installed.
//
// Usage:
//   node tools/rec.mjs <url> <out.mp4> <WxH> <desktop|mobile> "<plan>" [hideCss]
// Plan: steps separated by ";"
//   wait:MS                 pause
//   scroll:Y:MS             smooth scroll to Y px over MS
//   scrollby:DY:MS          smooth scroll by DY px over MS
//   to:SELECTOR:MS[:OFF]    smooth scroll so SELECTOR's top sits OFF px (default 120) below the top
//   totext:TEXT:MS[:OFF]    smooth scroll to the first h1/h2/h3 containing TEXT
//   click:SELECTOR          click the first match (also works for text: click:text=Breakfast)
//   press:SELECTOR          real mouse click at the element's center (press:text=Label works too)
//   js:CODE                 run CODE in the page
// hideCss: extra CSS injected on every page (cookie banners etc.). The Usercentrics banner is hidden by default.
// Example:
//   node tools/rec.mjs https://example.com/ out.mp4 1440x900 desktop "wait:1500;scroll:2400:9000;wait:800"
// Frames are written to a temp dir and encoded at 30fps H.264 (yuv420p, +faststart), no audio.
// Output width: 1280 desktop / 560 mobile (env OUTW), quality CRF 30 (env CRF). Aim for about 1MB per clip.

import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [, , url, outPath, viewport = '1440x900', mode = 'desktop', plan = 'wait:3000', extraCss = ''] = process.argv;
if (!url || !outPath) { console.error('usage: node tools/rec.mjs <url> <out.mp4> <WxH> <desktop|mobile> "<plan>" [hideCss]'); process.exit(2); }
const [w, h] = viewport.split('x').map(Number);
const mobile = mode === 'mobile';
const CHROME = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9600 + (process.pid % 300);
const profile = mkdtempSync(join(tmpdir(), 'rec-profile-'));
const frames = mkdtempSync(join(tmpdir(), 'rec-frames-'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const HIDE = `#usercentrics-root,#usercentrics-cmp-ui,aside#usercentrics-cmp-ui{display:none!important}html,body{overflow:auto!important}${extraCss}`;

function cdp(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let id = 0;
    const pending = new Map();
    const handlers = new Set();
    ws.addEventListener('open', () => resolve(api));
    ws.addEventListener('error', () => reject(new Error('ws error')));
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id); pending.delete(msg.id);
        msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      } else if (msg.method) { for (const hnd of handlers) hnd(msg); }
    });
    const api = {
      send: (method, params = {}) => new Promise((res, rej) => { const _id = ++id; pending.set(_id, { res, rej }); ws.send(JSON.stringify({ id: _id, method, params })); }),
      on: (hnd) => handlers.add(hnd),
      close: () => ws.close(),
    };
  });
}

async function pageTarget() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const t = list.find((x) => x.type === 'page' && x.webSocketDebuggerUrl);
      if (t) return t.webSocketDebuggerUrl;
    } catch { /* not up yet */ }
    await sleep(200);
  }
  throw new Error('Chrome did not expose a page target');
}

// Smooth scroll inside the page; resolves when done.
const scrollJs = (target, ms) => `new Promise((done) => {
  const from = scrollY, to = ${target}, t0 = performance.now(), d = ${ms};
  const ease = (t) => t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;
  const step = (now) => { const p = Math.min(1, (now - t0) / d); scrollTo({ top: from + (to - from) * ease(p), behavior: 'instant' }); p < 1 ? requestAnimationFrame(step) : done(true); };
  requestAnimationFrame(step);
})`;

const chrome = spawn(CHROME, [
  '--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-first-run', '--no-default-browser-check',
  '--hide-scrollbars', '--force-color-profile=srgb', '--mute-audio', '--autoplay-policy=no-user-gesture-required',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });

let exitCode = 0;
try {
  const client = await cdp(await pageTarget());
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
  if (mobile) await client.send('Emulation.setTouchEmulationEnabled', { enabled: true });
  await client.send('Page.addScriptToEvaluateOnNewDocument', {
    source: `(() => { const add = () => { const s = document.createElement('style'); s.textContent = ${JSON.stringify(HIDE)}; document.documentElement.appendChild(s); }; document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', add) : add(); })();`,
  });

  const loaded = new Promise((res) => { client.on((m) => { if (m.method === 'Page.loadEventFired') res(); }); });
  await client.send('Page.navigate', { url });
  await Promise.race([loaded, sleep(20000)]);
  await sleep(1500);

  // Collect frames with their timestamps.
  const shots = [];
  let recording = true;
  client.on(async (m) => {
    if (m.method !== 'Page.screencastFrame') return;
    const { data, metadata, sessionId } = m.params;
    if (recording) shots.push({ t: metadata.timestamp, data });
    client.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  await client.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: w * (mobile ? 2 : 1), maxHeight: h * (mobile ? 2 : 1), everyNthFrame: 1 });

  const ev = (expression) => client.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  for (const raw of plan.split(';').map((s) => s.trim()).filter(Boolean)) {
    const [cmd, ...rest] = raw.split(':');
    const arg = rest.join(':');
    if (cmd === 'wait') await sleep(Number(arg));
    else if (cmd === 'scroll') { const [y, ms] = rest.map(Number); await ev(scrollJs(y, ms)); }
    else if (cmd === 'scrollby') { const [dy, ms] = rest.map(Number); await ev(scrollJs(`scrollY + ${dy}`, ms)); }
    else if (cmd === 'to') {
      const [sel, ms, off = '120'] = rest;
      await ev(scrollJs(`(document.querySelector(${JSON.stringify(sel)})?.getBoundingClientRect().top ?? 0) + scrollY - ${Number(off)}`, Number(ms)));
    } else if (cmd === 'totext') {
      // Smooth scroll so the first heading containing TEXT sits OFF px below the top.
      const [text, ms, off = '120'] = rest;
      await ev(scrollJs(`(([...document.querySelectorAll('h1,h2,h3')].find((h) => h.textContent.includes(${JSON.stringify(text)}))?.getBoundingClientRect().top ?? 0) + scrollY - ${Number(off)})`, Number(ms)));
    } else if (cmd === 'click') {
      const find = arg.startsWith('text=')
        ? `[...document.querySelectorAll('a,button,label,li,span')].find((e) => e.textContent.trim() === ${JSON.stringify(arg.slice(5))} && e.offsetParent)`
        : `document.querySelector(${JSON.stringify(arg)})`;
      const r = await ev(`(() => { const el = ${find}; if (!el) return false; el.click(); return true; })()`);
      if (!r.result.value) console.error('click: no match for', arg);
    } else if (cmd === 'press') {
      // A real mouse click at the element's center (for widgets that ignore el.click()).
      const find = arg.startsWith('text=')
        ? `[...document.querySelectorAll('a,button,label,span')].filter((e) => e.textContent.trim() === ${JSON.stringify(arg.slice(5))} && e.offsetParent && e.getBoundingClientRect().width).pop()`
        : `document.querySelector(${JSON.stringify(arg)})`;
      const r = await ev(`(() => { const el = ${find}; if (!el) return null; const b = el.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; })()`);
      const pt = r.result.value;
      if (!pt) { console.error('press: no match for', arg); continue; }
      const [x, y] = pt;
      await client.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      await sleep(250);
      await client.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
      await sleep(60);
      await client.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
    } else if (cmd === 'js') await ev(arg);
    else console.error('unknown step', raw);
  }
  recording = false;
  await client.send('Page.stopScreencast');
  client.close();

  if (shots.length < 2) throw new Error('no frames captured');
  // Concat list with real per-frame durations, then a constant 30fps encode.
  let list = '';
  shots.forEach((s, i) => {
    const f = join(frames, `f${String(i).padStart(5, '0')}.jpg`);
    writeFileSync(f, Buffer.from(s.data, 'base64'));
    const dur = i < shots.length - 1 ? Math.max(0.001, shots[i + 1].t - s.t) : 0.5;
    list += `file '${f}'\nduration ${dur.toFixed(4)}\n`;
  });
  list += `file '${join(frames, `f${String(shots.length - 1).padStart(5, '0')}.jpg`)}'\n`;
  writeFileSync(join(frames, 'list.txt'), list);
  const outW = Number(process.env.OUTW) || (mobile ? 560 : 1280);
  const ff = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', join(frames, 'list.txt'),
    '-vf', `fps=30,scale=${outW}:-2:flags=lanczos`, '-c:v', 'libx264', '-preset', 'slow', '-crf', process.env.CRF || (mobile ? '30' : '30'),
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', outPath], { stdio: 'inherit' });
  if (ff.status !== 0) throw new Error('ffmpeg failed');
  const secs = shots[shots.length - 1].t - shots[0].t;
  console.log(JSON.stringify({ out: outPath, frames: shots.length, seconds: Number(secs.toFixed(1)) }));
} catch (err) {
  exitCode = 1;
  console.log(JSON.stringify({ out: outPath, error: String(err && err.message || err) }));
} finally {
  chrome.kill('SIGKILL');
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
  try { rmSync(frames, { recursive: true, force: true }); } catch { /* ignore */ }
  process.exit(exitCode);
}
