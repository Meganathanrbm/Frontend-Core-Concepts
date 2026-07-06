function sum1(a, b, c) {
  return a + b + c;
}

console.log(sum1(1, 2, 3));

function sum2(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}
console.log(sum2(1)(2)(3));
// transform normal fun into carried fn
function carriedFn(fun) {
  return function carried(...arg) {
    // check if the original function length is greater then argumebt
    if (arg.length >= fun.length) {
      return fun(...arg);
    } else {
      return function (...next) {
        // pass olg arg and new arg
        return carried(...arg, ...next);
      };
    }
  };
}
// infinite carrying
function add(a) {
  return function (b) {
    if (b) return add(a + b);
    return a;
  };
}

const newSum = carriedFn(sum1);
console.log("carrying");
console.log(newSum(1)(2)(3));

function contentUpdate(id) {
  return function (content) {
    document.getElementById(id).textContent = content;
  };
}

const el = contentUpdate("curr");
el("change contented using currying funciton");

function evaluate(operation) {
  return function (a) {
    return function (b) {
      switch (operation) {
        case "add":
          return a + b;
        case "sub":
          return a - b;
        case "mul":
          return a * b;
        case "div":
          return a / b;
        default:
          return "invalide operation";
      }
    };
  };
}

const sum = evaluate("add");
// console.log(sum(4)(2));
const sub = evaluate("sub");
// console.log(sub(4)(2));
