const { useEffect, useRef } = require("react");

function throttle(fn, delay) {
  let prev = 0; // Stores the timestamp of the last executed call
  let timer; // Stores a pending timeout for trailing calls

  return function (...args) {
    const now = Date.now(); // Current timestamp in ms
    const context = this; // Preserve 'this' for proper binding

    // If enough time has passed since the last execution
    if (now - prev >= delay) {
      fn.apply(context, args); // Run the function immediately
      prev = now; // Update last executed time
    } else {
      // If not enough time has passed, schedule a trailing call
      clearTimeout(timer); // Reset any existing timer to avoid duplicates
      timer = setTimeout(() => {
        fn.apply(context, args); // Execute function after remaining delay
        prev = Date.now(); // Update last executed time when trailing fires
      }, delay - (now - prev)); // Wait for the "remaining" time
    }
  };
}

// A function we want to throttle
function handleScroll() {
  console.log("Scroll position:", window.scrollY);
}

// Wrap it with throttle so it only fires once every 200ms
const throttledScroll = throttle(handleScroll, 200);

// Attach to event listener
window.addEventListener("scroll", throttledScroll);

// Debounce ensures a function is executed only after a specified delay has passed since the last time it was called.
// If the function keeps getting triggered during that delay, the timer resets.

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    const context = this; // preserve "this"
    clearTimeout(timer); // clear any existing timer
    timer = setTimeout(() => {
      fn.apply(context, args); // run after delay
    }, delay);
  };
}

// value based

function useThrotle(value, delay) {
  const [throtleValue, setThrotleValue] = useState(value);
  const lastCall = useRef(0);

  useEffect(() => {
    const timmer = setTimeout(() => {
      const now = Date.now();
      if (now - lastCall.current >= delay) {
        setThrotleValue(value);
        lastCall.current = now;
      }
    }, delay - (Date.now() - lastCall.current));

    return () => clearTimeout(timmer);
  }, [value, delay]);
  return throtleValue;
}

function useDebounce(value, delay) {
  const [debounceValue, setDebounceValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, value]);

  return debounceValue;
}
