const { performance } = require("node:perf_hooks");

function benchmark(label, fn, ...args) {
    const start = performance.now();
    const result = fn(...args);
    const end = performance.now();
    console.log(`${label} ${(end - start).toFixed(4)} ms`);
    return result;
}

module.exports = benchmark;