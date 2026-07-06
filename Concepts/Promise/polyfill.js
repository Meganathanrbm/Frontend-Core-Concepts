function add(a) {
  return function (b) {
    if (b) return add(a + b);
    return a;
  };
}

const newSum = function (a) {
  return function (b) {
    if (b) return newSum(a + b);
    return a;
  };
};

const sum = add(1)(2)(4);
console.log(sum());

const nsum = newSum(1)(2)(3)();
console.log(nsum);

Function.prototype.myBind = function (context = {}, ...arg) {
  context.fn = this;
  return function (...newArg) {
    return context.fn(...arg, ...newArg);
  };
};

Array.prototype.myFilter = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    let filterCondition = cb(this[i], i, this);
    if (filterCondition) result.push(this[i]);
  }
  return result;
};
Array.prototype.myReduce = function (cb, acc) {
  let initial = acc;
  for (let i = 0; i < this.length; i++) {
    initial = cb(this[i], initial);
  }
  return initial;
};

let b = [1, 2, 3, 6, 7];
const total = b.myReduce((curr, acc) => curr + acc, 0);
console.log(total);
