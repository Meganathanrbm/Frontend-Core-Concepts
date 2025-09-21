var longestPalindrome = function (s) {
  let max = s[0];
  let i = 0;
  let j = 1;
  while (i < s.length) {
    if (j >= s.length) {
      i++;
      j = i + 1;
    }
    let curr = s.slice(i, j + 1);
    console.log(curr);
    if (curr[0] == curr[curr.length - 1] && isPalindrom(curr)) {
      if (curr.length > max.length) {
        max = curr;
      }
    }
    j++;
  }
  return max;
};

const isPalindrom = (s) => {
  return s.split("").reverse().join("") === s;
};
let s = "cbbd";

console.log(longestPalindrome(s));
