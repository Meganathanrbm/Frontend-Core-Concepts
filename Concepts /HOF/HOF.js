const radius = [3, 1, 2, 4];

const area = (r) => Math.PI * r * r;
const cirm = (r) => 2 * Math.PI * r;
const di = (r) => 2 * r;

const calculate = function (radius, logic) {
  const output = [];
  for (let i = 0; i < radius.length; i++) {
    output.push(logic(radius[i]));
  }
  return output;
};

console.log(calculate(radius, area));
console.log(calculate(radius, cirm));
console.log(calculate(radius, di));

Array.prototype.mpMap = function (cb) {
  const output = [];
  for (let i = 0; i < this.length; i++) {
    output.push(cb(this[i]), i, this);
  }
  return output;
};

console.log(radius.mpMap(area));
