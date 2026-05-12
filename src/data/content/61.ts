import type { ProblemContent } from '../types';

export const content61: ProblemContent = {
  statement: `You are given an integer array prices where prices[i] is the price of a given stock on the ith day. On each day, you may decide to buy and/or sell the stock. You can only hold at most one share of the stock at any time. However, you can buy it then immediately sell it on the same day. Find and return the maximum profit you can achieve.`,

  examples: [
    {
      input: 'prices = [7,1,5,3,6,4]',
      output: '7',
      explanation: 'Buy day 2, sell day 3 (profit 4). Buy day 4, sell day 5 (profit 3). Total = 7.',
    },
    {
      input: 'prices = [1,2,3,4,5]',
      output: '4',
      explanation: 'Buy day 1, sell day 5 (profit 4). Or equivalently, buy/sell each consecutive day.',
    },
    {
      input: 'prices = [7,6,4,3,1]',
      output: '0',
      explanation: 'No profitable transaction possible.',
    },
  ],

  constraints: [
    '1 <= prices.length <= 3 * 10^4',
    '0 <= prices[i] <= 10^4',
  ],

  hints: [
    'With unlimited transactions, capture every upward movement.',
    'If price[i] > price[i-1], that profit is achievable.',
    'Sum all positive differences.',
    'Greedy approach works perfectly here.',
    'Equivalent to buying before every increase and selling after.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all possible transaction sequences.',
      timeComplexity: 'O(n^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Not practical.',
    },
    {
      name: 'Optimized',
      summary: 'Greedy: sum all positive price differences.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Simple greedy.',
    },
    {
      name: 'Best',
      summary: 'Same greedy approach. DP also works but greedy is simpler.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Captures all profitable segments.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maxProfit(prices: list[int]) -> int:
    profit = 0

    for i in range(1, len(prices)):
        if prices[i] > prices[i - 1]:
            profit += prices[i] - prices[i - 1]

    return profit`,
      explanation: `Greedy approach: capture every upward movement.

Key insight: With unlimited transactions, we can capture every price increase.

If prices go: 1 -> 5 -> 3 -> 8
- We can buy at 1, sell at 5 (profit 4)
- Buy at 3, sell at 8 (profit 5)
- Total: 9

This is equivalent to summing all positive differences:
- (5-1) + (8-3) = 4 + 5 = 9

Why greedy works:
- No cost for transaction, no limit on count
- Every profit opportunity should be taken
- Missing any positive difference means leaving money on table

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int maxProfit(vector<int>& prices) {
    int profit = 0;

    for (int i = 1; i < prices.size(); i++) {
        if (prices[i] > prices[i - 1]) {
            profit += prices[i] - prices[i - 1];
        }
    }

    return profit;
}`,
      explanation: `C++ implementation.

Alternative DP formulation:
- hold[i] = max profit on day i if holding stock
- cash[i] = max profit on day i if not holding stock

Transitions:
- hold[i] = max(hold[i-1], cash[i-1] - prices[i])
- cash[i] = max(cash[i-1], hold[i-1] + prices[i])

This DP framework generalizes to all stock problems.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int maxProfit(int[] prices) {
    int profit = 0;

    for (int i = 1; i < prices.length; i++) {
        profit += Math.max(0, prices[i] - prices[i - 1]);
    }

    return profit;
}`,
      explanation: `Java version using Math.max for cleaner code.

The expression max(0, prices[i] - prices[i-1]):
- If prices[i] > prices[i-1]: add the profit
- If prices[i] <= prices[i-1]: add 0 (no loss)

This is equivalent to the if-statement version but more concise.

Comparison with Stock I:
- Stock I: One transaction, track min price
- Stock II: Unlimited, sum positive differences

The greedy solution is actually the limiting case of DP with unlimited transactions.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'prices = [7,1,5,3,6,4]. profit = 0.',
      state: { profit: '0' },
    },
    {
      step: 2,
      description: 'i=1: 1 < 7. No profit.',
      state: { diff: '-6', profit: '0' },
    },
    {
      step: 3,
      description: 'i=2: 5 > 1. profit += 4.',
      state: { diff: '+4', profit: '4' },
    },
    {
      step: 4,
      description: 'i=3: 3 < 5. No profit.',
      state: { diff: '-2', profit: '4' },
    },
    {
      step: 5,
      description: 'i=4: 6 > 3. profit += 3.',
      state: { diff: '+3', profit: '7' },
    },
    {
      step: 6,
      description: 'i=5: 4 < 6. No profit. Return 7.',
      state: { diff: '-2', profit: '7', result: '7' },
    },
  ],
};
