// The built site on a port of its own, and a real browser without a window to look at it: Chrome or Edge, driven over its DevTools
// protocol. test_site.js uses both, and art.js the browser, to make bitmaps of its drawings.
const { spawn } = require('child_process'), fs = require('fs'), http = require('http'), os = require('os'), path = require('path');
const sleep = ms => new Promise(r => setTimeout(r, ms)), J = JSON.stringify;

function serve(root = path.join(__dirname, '..')) {
  const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', svg: 'image/svg+xml; charset=utf-8', webp: 'image/webp' };
  return new Promise(ok => {
    const s = http.createServer((q, r) => {
      const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
      fs.readFile(f, (e, d) => {
        r.writeHead(e ? 404 : 200, { 'content-type': TYPE[f.split('.').pop()] || 'text/plain; charset=utf-8' });
        r.end(e ? 'not found' : d);
      });
    });
    s.listen(0, '127.0.0.1', 1000, () => ok({ url: `http://127.0.0.1:${s.address().port}/`, close() { s.closeAllConnections(); s.close(); } }));
  });
}
// profile: the name of a folder for the browser's files, which never holds anything.
async function launch(profile = 'ifelse-quest-check') {
  const places = [process.env.CHROME, process.env.ProgramFiles + '/Google/Chrome/Application/chrome.exe', process.env['ProgramFiles(x86)'] + '/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
  const exe = places.find(p => p && fs.existsSync(p));
  if (!exe) throw new Error('no Chrome or Edge found: put its path in the environment variable CHROME');
  const p = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${path.join(os.tmpdir(), profile)}`, '--no-first-run',
    '--no-default-browser-check', '--disable-extensions', '--disable-sync', '--disable-background-networking', '--disable-component-update', '--mute-audio',
    '--disable-gpu', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const port = await new Promise((ok, no) => {
    let s = '';
    p.stderr.on('data', d => { s += d; const m = /ws:\/\/127\.0\.0\.1:(\d+)\//.exec(s); if (m) ok(m[1]); });
    p.on('exit', () => no(new Error('the browser closed (is another check running?): ' + s)));
    setTimeout(() => no(new Error('the browser does not answer: ' + s)), 20000);
  });
  const top = await connect((await (await fetch(`http://127.0.0.1:${port}/json/version`)).json()).webSocketDebuggerUrl, true);
  return {
    async page(w, h, mobile) { // in a context of its own: nothing is shared with the other pages
      const { browserContextId } = await top.send('Target.createBrowserContext');
      const { targetId } = await top.send('Target.createTarget', { url: 'about:blank', browserContextId });
      const P = await connect(`ws://127.0.0.1:${port}/devtools/page/${targetId}`);
      P.close = async () => { P.ws.close(); await top.send('Target.disposeBrowserContext', { browserContextId }).catch(() => {}); }; // or it goes on running
      await P.size(w, h, mobile);
      return P;
    },
    async close() { await Promise.race([top.send('Browser.close').catch(() => {}), sleep(1500)]); top.ws.close(); },
  };
}
async function connect(url, bare) {
  const ws = new WebSocket(url), wait = new Map(), errors = [];
  let id = 0;
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id) { const w = wait.get(m.id); wait.delete(m.id); if (m.error) w.no(new Error(m.error.message)); else w.ok(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') errors.push('exception: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
    else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push('console: ' + m.params.args.map(a => a.value ?? a.description).join(' '));
    else if (m.method === 'Log.entryAdded' && m.params.entry.source === 'network' && m.params.entry.level === 'error' && !/BLOCKED_BY_CLIENT/.test(m.params.entry.text)) errors.push(`not loaded: ${m.params.entry.url} ${m.params.entry.text}`); // (blocked: by a test)
  };
  const send = (method, params = {}) => new Promise((ok, no) => { wait.set(++id, { ok, no }); ws.send(J({ id, method, params })); });
  if (!bare) { await send('Runtime.enable'); await send('Page.enable'); await send('Log.enable'); }
  const P = {
    ws, send, errors,
    async size(width, height, mobile = false) {
      P.w = width; P.h = height;
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
      await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
    },
    async eval(expr) {
      const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true, replMode: true });
      if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text) + '\n  in ' + expr.slice(0, 300));
      return r.result.value;
    },
    async until(expr, ms = 30000) {
      for (const t0 = Date.now(); ; await sleep(40)) {
        let v = null, err = null;
        try { v = await P.eval(expr); } catch (e) { err = e; } // the page may still be loading
        if (v) return v;
        if (Date.now() - t0 > ms) throw err || new Error('waited too long for: ' + expr);
      }
    },
    async nav(u) { await send('Page.navigate', { url: u }); await sleep(60); await P.until("document.readyState === 'complete' && typeof S !== 'undefined' && !!S"); },
    async click(sel) { // a real click in the middle of an element, once it stands still (the page may be scrolling)
      const b = await P.eval(`await (async () => { const e = document.querySelector(${J(sel)}); if (!e) return null; e.scrollIntoView({ block: 'nearest' });
        for (let i = 0, old = [], r; ; i++) {
          r = e.getBoundingClientRect();
          const y = r.y + r.height / 2, still = r.x === old[0] && r.y === old[1];
          if (i > 90 || still && y > 0 && y < innerHeight) return [r.x + r.width / 2, y, r.width];
          if (still) e.scrollIntoView({ block: 'nearest' }); // the page has scrolled somewhere else meanwhile
          old = [r.x, r.y]; await new Promise(f => setTimeout(f, 30));
        } })()`);
      if (!b || !b[2]) throw new Error((b ? 'nothing to see of ' : 'no element ') + sel);
      for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: b[0], y: b[1], button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1 });
    },
    type: text => send('Input.insertText', { text }),
    async key(key, vk, modifiers = 0) { // 2: Ctrl, 8: Shift
      for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key, code: key, modifiers, windowsVirtualKeyCode: vk, ...(type === 'keyDown' && key === 'Enter' && !modifiers ? { text: '\r' } : {}) });
    },
  };
  return P;
}

module.exports = { serve, launch, sleep };
