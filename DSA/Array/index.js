var maxProfit = function (prices) {
  let left = 0;
  let right = 1;
  let profit = 0;
  while (right < prices.length) {
    const total = prices[right] - prices[left];
    profit = Math.max(profit, total);
    if (prices[right] < prices[left]) left = right;
    right++;
  }
  return profit;
};

let prices = [7, 1, 5, 3, 6, 4];

console.log(maxProfit(prices));
