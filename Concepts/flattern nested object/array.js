const array = [1, 2, 3, [4, 5, 6, [7, 8, [10, 11]]], 9, [12, 13]];

Array.prototype.myflat = function (depth) {
  const parenentArray = this;
  const result = [];
  function flaten(arr, depth) {
    for (let i = 0; i < arr.length; i++) {
      if (Array.isArray(arr[i]) && depth > 0) {
        flaten(arr[i], depth - 1);
      } else {
        result.push(arr[i]);
      }
    }
    return;
  }
  flaten(parenentArray, depth);
  return result;
};

console.log(array.myflat(5));
console.log(array.flat(5));
