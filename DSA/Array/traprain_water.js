var trap = function (height) {
  let lMax = 0;
  let rMax = height.length - 1;
  let left = 0;
  let right = height.length - 1;
  let count = 0;
  while (left < right) {
    if (height[left] < height[right]) {
      if (height[lMax] < height[left]) {
        lMax = left++;
      } else {
        count += height[lMax] - height[left++];
      }
    } else {
      if (height[rMax] < height[right]) {
        rMax = right--;
      } else {
        count += height[rMax] - height[right--];
      }
    }
  }
  return count;
};

const height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1];

console.log(trap(height));
