return { compile, execute, run, debug, tokenize, PyError, formatValue, pyRepr };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = PyMini;
// The page also starts this file as a worker, a second thread that runs programs (src/run.js).
if (typeof WorkerGlobalScope !== 'undefined') self.onmessage = e => self.postMessage(PyMini.run(...e.data));
