import type { ProblemContent } from '../types';

export const content62: ProblemContent = {
  statement: `You are given an array prices where prices[i] is the price of a given stock on the ith day. Find the maximum profit you can achieve. You may complete at most two transactions. Note: You may not engage in multiple transactions simultaneously (i.e., you must sell the stock before you buy again).`,

  examples: [
    {
      input: 'prices = [3,3,5,0,0,3,1,4]',
      output: '6',
      explanation: 'Buy day 4 (price=0), sell day 6 (price=3), profit=3. Buy day 7 (price=1), sell day 8 (price=4), profit=3. Total=6.',
    },
    {
      input: 'prices = [1,2,3,4,5]',
      output: '4',
      explanation: 'Buy day 1, sell day 5. One transaction gives max profit.',
    },
    {
      input: 'prices = [7,6,4,3,1]',
      output: '0',
      explanation: 'No profitable transactions.',
    },
  ],

  constraints: [
    '1 <= prices.length <= 10^5',
    '0 <= prices[i] <= 10^5',
  ],

  hints: [
    'Think of it as two separate Stock I problems: before and after a split point.',
    'Or track states: no transaction, after 1st buy, after 1st sell, after 2nd buy, after 2nd sell.',
    'DP with states: buy1, sell1, buy2, sell2.',
    'buy1 = max(buy1, -price), sell1 = max(sell1, buy1 + price)',
    'buy2 = max(buy2, sell1 - price), sell2 = max(sell2, buy2 + price)',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all pairs of transactions.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Possible but slow.',
    },
    {
      name: 'Optimized',
      summary: 'State machine DP: track buy1, sell1, buy2, sell2 profits.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same state machine approach. Can also precompute left/right max profits.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for at most 2 transactions.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maxProfit(prices: list[int]) -> int:
    buy1 = float('-inf')   # Max profit after 1st buy
    sell1 = 0               # Max profit after 1st sell
    buy2 = float('-inf')   # Max profit after 2nd buy
    sell2 = 0               # Max profit after 2nd sell

    for price in prices:
        buy1 = max(buy1, -price)            # Buy 1st stock
        sell1 = max(sell1, buy1 + price)    # Sell 1st stock
        buy2 = max(buy2, sell1 - price)     # Buy 2nd stock (using profit from 1st)
        sell2 = max(sell2, buy2 + price)    # Sell 2nd stock

    return sell2`,
      explanation: `State machine DP tracking four states.

States:
- buy1: Best balance after first buy (negative = spent money)
- sell1: Best balance after first sell
- buy2: Best balance after second buy (starts from sell1 profit)
- sell2: Best balance after second sell

Transitions (for each price):
- buy1: either keep previous buy1, or buy today at -price
- sell1: either keep previous sell1, or sell today at buy1 + price
- buy2: either keep previous buy2, or buy today at sell1 - price
- sell2: either keep previous sell2, or sell today at buy2 + price

The key insight: buy2 builds on sell1's profit, allowing two sequential transactions.

Why sell2 is the answer:
- Covers 0, 1, or 2 transactions (if less profitable, won't be updated)

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int maxProfit(vector<int>& prices) {
    int buy1 = INT_MIN, sell1 = 0;
    int buy2 = INT_MIN, sell2 = 0;

    for (int price : prices) {
        buy1 = max(buy1, -price);
        sell1 = max(sell1, buy1 + price);
        buy2 = max(buy2, sell1 - price);
        sell2 = max(sell2, buy2 + price);
    }

    return sell2;
}`,
      explanation: `C++ implementation with state machine.

Understanding why we can process all states in same iteration:
- buy1 uses -price (independent)
- sell1 uses buy1 (just updated, but OK because we maximize)
- buy2 uses sell1 (just updated, same day sell1 then buy2 is allowed)
- sell2 uses buy2 (same reasoning)

Alternative approach - split array:
- left[i] = max profit from one transaction in prices[0..i]
- right[i] = max profit from one transaction in prices[i..n-1]
- Answer = max(left[i] + right[i+1]) for all i

This takes O(n) time and O(n) space.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int maxProfit(int[] prices) {
    int buy1 = Integer.MIN_VALUE, sell1 = 0;
    int buy2 = Integer.MIN_VALUE, sell2 = 0;

    for (int price : prices) {
        buy1 = Math.max(buy1, -price);
        sell1 = Math.max(sell1, buy1 + price);
        buy2 = Math.max(buy2, sell1 - price);
        sell2 = Math.max(sell2, buy2 + price);
    }

    return sell2;
}`,
      explanation: `Java version.

This state machine generalizes to k transactions:
- Keep arrays buy[k], sell[k]
- For each price, update all states

Stock III (k=2) is a special case of Stock IV (general k).

The state machine approach is powerful and extends to:
- Stock IV: At most k transactions
- Stock with Cooldown: Add "rest" state
- Stock with Fee: Subtract fee when selling`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'prices = [3,3,5,0,0,3,1,4]. Initialize: buy1=-inf, sell1=0, buy2=-inf, sell2=0.',
      state: { buy1: '-inf', sell1: '0', buy2: '-inf', sell2: '0' },
    },
    {
      step: 2,
      description: 'price=3: buy1=max(-inf,-3)=-3. sell1=max(0,-3+3)=0. buy2=max(-inf,0-3)=-3. sell2=0.',
      state: { price: '3', buy1: '-3', sell1: '0', buy2: '-3', sell2: '0' },
    },
    {
      step: 3,
      description: 'price=5: sell1=max(0,-3+5)=2. buy2=max(-3,2-5)=-3. sell2=max(0,-3+5)=2.',
      state: { price: '5', sell1: '2', sell2: '2' },
    },
    {
      step: 4,
      description: 'price=0: buy1=max(-3,0)=0. buy2=max(-3,2-0)=2.',
      state: { price: '0', buy1: '0', buy2: '2' },
    },
    {
      step: 5,
      description: 'price=3: sell1=max(2,0+3)=3. sell2=max(2,2+3)=5.',
      state: { price: '3', sell1: '3', sell2: '5' },
    },
    {
      step: 6,
      description: 'price=1: buy2=max(2,3-1)=2. price=4: sell2=max(5,2+4)=6. Return 6.',
      state: { result: '6' },
    },
  ],
};
