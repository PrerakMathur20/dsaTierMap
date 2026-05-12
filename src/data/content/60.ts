import type { ProblemContent } from '../types';

export const content60: ProblemContent = {
  statement: `You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.`,

  examples: [
    {
      input: 'prices = [7,1,5,3,6,4]',
      output: '5',
      explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.',
    },
    {
      input: 'prices = [7,6,4,3,1]',
      output: '0',
      explanation: 'Prices only decrease, no profitable transaction possible.',
    },
  ],

  constraints: [
    '1 <= prices.length <= 10^5',
    '0 <= prices[i] <= 10^4',
  ],

  hints: [
    'Track minimum price seen so far.',
    'At each day, calculate potential profit: current price - min price so far.',
    'Track maximum profit across all days.',
    'One pass through the array suffices.',
    'This is different from Kadane\'s but similarly elegant.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all pairs of buy/sell days.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Works but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Track min price so far and max profit. Update both in one pass.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Simple and elegant.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Can also view as max subarray of price differences.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for single transaction.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maxProfit(prices: list[int]) -> int:
    min_price = float('inf')
    max_profit = 0

    for price in prices:
        min_price = min(min_price, price)
        max_profit = max(max_profit, price - min_price)

    return max_profit`,
      explanation: `Track minimum price seen so far, compute max profit at each step.

Key insight: To maximize profit selling on day i, we should have bought at the minimum price on days 0 to i-1.

Algorithm:
1. Track min_price seen so far
2. At each day, potential profit = current price - min_price
3. Track maximum profit across all days

Why this works:
- For each potential sell day, we compute the best possible profit
- The best buy day is always the minimum before the current day
- We implicitly consider all valid (buy, sell) pairs

Time: O(n) - single pass
Space: O(1) - two variables`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX;
    int maxProfit = 0;

    for (int price : prices) {
        minPrice = min(minPrice, price);
        maxProfit = max(maxProfit, price - minPrice);
    }

    return maxProfit;
}`,
      explanation: `C++ implementation.

Alternative view using price differences:
- Convert prices to daily changes: diff[i] = prices[i] - prices[i-1]
- Problem becomes: find max subarray sum in diff array
- This connects to Kadane's algorithm

Example: [7,1,5,3,6,4]
Differences: [-6,4,-2,3,-2]
Max subarray: [4,-2,3] = 5 (buy at 1, sell at 6)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE;
    int maxProfit = 0;

    for (int price : prices) {
        if (price < minPrice) {
            minPrice = price;
        } else {
            maxProfit = Math.max(maxProfit, price - minPrice);
        }
    }

    return maxProfit;
}`,
      explanation: `Java version with if-else for clarity.

Stock trading series:
1. Best Time to Buy and Sell Stock (this problem): 1 transaction
2. Best Time II: Unlimited transactions
3. Best Time III: At most 2 transactions
4. Best Time IV: At most k transactions
5. Best Time with Cooldown: Unlimited with 1-day cooldown
6. Best Time with Fee: Unlimited with transaction fee

Each builds on this foundation.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'prices = [7,1,5,3,6,4]. min_price = inf, max_profit = 0.',
      state: { min_price: 'inf', max_profit: '0' },
    },
    {
      step: 2,
      description: 'price = 7: min_price = 7. profit = 7-7 = 0.',
      state: { price: '7', min_price: '7', max_profit: '0' },
    },
    {
      step: 3,
      description: 'price = 1: min_price = 1. profit = 1-1 = 0.',
      state: { price: '1', min_price: '1', max_profit: '0' },
    },
    {
      step: 4,
      description: 'price = 5: profit = 5-1 = 4. max_profit = 4.',
      state: { price: '5', min_price: '1', max_profit: '4' },
    },
    {
      step: 5,
      description: 'price = 3: profit = 3-1 = 2. max_profit stays 4.',
      state: { price: '3', max_profit: '4' },
    },
    {
      step: 6,
      description: 'price = 6: profit = 6-1 = 5. max_profit = 5.',
      state: { price: '6', max_profit: '5' },
    },
    {
      step: 7,
      description: 'price = 4: profit = 4-1 = 3. max_profit stays 5. Return 5.',
      state: { result: '5' },
    },
  ],
};
