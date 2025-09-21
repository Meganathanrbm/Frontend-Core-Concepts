function threeSum(arr, target) {
  arr = arr.sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i <= arr.length; i++) {
    for (let j = i + 1; j <= arr.length; j++) {
      let mp = new Map();
      for (let k = j + 1; k <= arr.length; k++) {
        const sum = Number(arr[i]) + Number(arr[j]) + Number(arr[k]);
        if (mp.has(arr[k])) {
          result.push([arr[i], arr[j], arr[k], mp.get(arr[k])]);
        } else {
          mp.set(target - sum, arr[k]);
        }
      }
    }
  }
  console.log(result);
  return Array.from(new Set(result.map(JSON.stringify)), JSON.parse);
}

function fourSum(arr, target) {
  arr = arr.sort((a, b) => a - b);
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    // skip
    if (i > 0 && arr[i] == arr[i - 1]) continue;

    for (let j = i + 1; j < arr.length; j++) {
      // skip
      if (j != i + 1 && arr[j] == arr[j - 1]) continue;

      let k = j + 1;
      let l = arr.length - 1;
      while (k < l) {
        const sum = arr[i] + arr[j] + arr[k] + arr[l];
        if (sum == target) {
          result.push([arr[i], arr[j], arr[k], arr[l]]);
          k++, l--;
          // skip the k if
          while (k < l && nums[k] == nums[k - 1]) k++;
          // skip the l if
          while (k < l && nums[l] == nums[l + 1]) l--;
        } else if (sum < target) {
          k++;
        } else {
          l--;
        }
      }
    }
  }
  console.log(result);
}
const nums = [1, 0, -1, 0, -2, 2];
// threeSum(nums, 8);
fourSum(nums, 0);
