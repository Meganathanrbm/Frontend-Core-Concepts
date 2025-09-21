function throtle(fn, delay) {
  let prev = 0;
  return function (...args) {
    let now = Date().now();
    if (now - prev >= delay) {
      fn.apply(this, args);
      prev = now;
    }
  };
}

// Debounce ensures a function is executed only after a specified delay has passed since the last time it was called.
// If the function keeps getting triggered during that delay, the timer resets.

function debounce(fn, delay) {
  let start;
  return function (...args) {
    clearTimeout(start);
    start = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
