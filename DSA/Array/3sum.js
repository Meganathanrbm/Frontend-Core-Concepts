function threeSum(arr) {
  arr = arr.sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i <= arr.length; i++) {
    let mp = new Map();
    for (let j = i + 1; j <= arr.length; j++) {
      const sum = Number(arr[i]) + Number(arr[j]);
      if (mp.has(arr[j])) {
        result.push([arr[i], arr[j], mp.get(arr[j])]);
      } else {
        mp.set(-sum, arr[j]);
      }
    }
  }
  console.log(result);
  const results = Array.from(new Set(result.map(JSON.stringify)), JSON.parse);
  console.log(results);
}

function sum3(nums) {
  // 2 pointer j & k and for loop i
  nums = nums.sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i <= nums.length; i++) {
    // skip if current and previous are same
    if (i > 0 && nums[i] == nums[i - 1]) continue;
    let j = i + 1;
    let k = nums.length - 1;
    while (j < k) {
      const sum = nums[i] + nums[j] + nums[k];
      if (sum == 0) {
        result.push([nums[i], nums[j], nums[k]]);
        j++;
        k--;
        // skip if current and previous are same
        while (j < k && nums[j] == nums[j - 1]) continue;
        // skip if current and next are same for k bcz it from last
        while (j < k && nums[k] == nums[k + 1]) continue;
      } else if (sum < 0) {
        j++;
      } else {
        k--;
      }
    }
  }
  return result;
}
const nums = [2, -3, 0, -2, -5, -5, -4, 1, 2, -2, 2, 0, 2, -4, 5, 5, -10];
// threeSum(nums);
sum3(nums);
