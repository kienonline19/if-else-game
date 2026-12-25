// ===================== Running programs =====================
// Programs run on a second thread, so that the page keeps moving while a heavy test runs: js/pymini.js started as a worker
// (its last lines, src/pyend.js, are the worker's side). Where the browser does not allow a worker, as on a page opened
// from a folder, programs run on the page's own thread.
// The judge counts steps, and those are the same on every device: a program may take 12 million. That is a second to a few
// seconds on a desktop computer. The clock (PY_MS, in milliseconds) is only a safety net. On the second thread, where no
// page waits for it, it is long enough for a slow phone to get the same verdict as a fast computer.
const PY_MS = { worker: 40000, page: 10000 };
// pyW: the worker. pyOff: this browser runs programs on the page's thread. pyJob: the run that is going on. pyLine: the
// runs wait for each other here. pyTurn counts how often the player left a level: what was waiting then is dropped.
let pyW = null, pyOff = typeof Worker === 'undefined', pyJob = null, pyLine = Promise.resolve(), pyTurn = 0;
function pyStart() {
  if (pyW || pyOff) return;
  let w;
  try { w = new Worker(ASSETS.pymini); } catch (e) { pyOff = true; return; }
  pyW = w;
  w.onmessage = e => { if (pyJob && pyJob.w === w) pyJob.end(e.data); };
  w.onerror = e => { // it did not load, or it broke
    e.preventDefault();
    if (pyW !== w) return;
    pyKill(); pyOff = true;
    if (pyJob) pyJob.end({ again: true });
  };
}
function pyKill() { if (pyW) pyW.terminate(); pyW = null; }
// The player leaves the level: what runs or waits does not matter any more.
function pyStop() {
  pyTurn++;
  if (!pyJob) return;
  pyKill(); pyJob.end(null);
  pyStart(); // ready for the next level
}
// Run a program (its text) on an input, after the runs that are already waiting. ms: give it no more time than that.
// The result is what PyMini.run gives, or null when pyStop ended it.
function pyRun(src, input, ms) {
  const turn = pyTurn, run = pyLine.then(() => turn === pyTurn ? pyOne(src, input, ms) : null);
  pyLine = run.catch(() => {});
  return run;
}
async function pyOne(src, input, ms) {
  pyStart();
  if (pyW) {
    const w = pyW, maxMs = ms || PY_MS.worker, t0 = performance.now();
    const r = await new Promise(ok => {
      const end = x => { clearTimeout(timer); pyJob = null; ok(x); };
      // One single step can take forever, like a power with a billion digits. Only ending the thread stops that.
      const timer = setTimeout(() => { pyKill(); end({ status: 'tle', stdout: '', stderr: '', error: null, steps: 0, ms: performance.now() - t0 }); }, maxMs + 4000);
      pyJob = { w, end };
      w.postMessage([src, input, { maxMs }]);
    });
    // A worker has room for about half as many nested calls as the page. A program that ran out of it runs again here.
    if (!r || !r.deep && !r.again) return r;
  }
  return PyMini.run(src, input, { maxMs: ms || PY_MS.page });
}
