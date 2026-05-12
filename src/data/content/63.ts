import type { ProblemContent } from '../types';

export const content63: ProblemContent = {
  statement: `You are given an integer array prices where prices[i] is the price of a given stock on the ith day, and an integer k. Find the maximum profit you can achieve. You may complete at most k transactions.`,

  examples: [
    {
      input: 'k = 2, prices = [2,4,1]',
      output: '2',
      explanation: 'Buy day 1 (price=2), sell day 2 (price=4). Profit = 2.',
    },
    {
      input: 'k = 2, prices = [3,2,6,5,0,3]',
      output: '7',
      explanation: 'Buy day 2 (price=2), sell day 3 (price=6). Buy day 5 (price=0), sell day 6 (price=3). Total = 4+3 = 7.',
    },
  ],

  constraints: [
    '1 <= k <= 100',
    '1 <= prices.length <= 1000',
    '0 <= prices[i] <= 1000',
  ],

  hints: [
    'Generalize Stock III to k transactions.',
    'dp[i][j] = max profit with at most i transactions on first j days.',
    'Or use buy[i], sell[i] arrays for i-th transaction.',
    'Optimization: if k >= n/2, unlimited transactions (Stock II).',
    'State machine with 2k states.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all combinations of k transactions.',
      timeComplexity: 'O(n^(2k))',
      spaceComplexity: 'O(k)',
      whenToUse: 'Not practical.',
    },
    {
      name: 'Optimized',
      summary: 'DP with states: buy[i] and sell[i] for each transaction i.',
      timeComplexity: 'O(n * k)',
      spaceComplexity: 'O(k)',
      whenToUse: 'Standard solution.',
    },
    {
      name: 'Best',
      summary: 'Same DP. If k >= n/2, reduce to Stock II (unlimited).',
      timeComplexity: 'O(n * k) or O(n) if k large',
      spaceComplexity: 'O(k)',
      whenToUse: 'Handles large k efficiently.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maxProfit(k: int, prices: list[int]) -> int:
    n = len(prices)

    # If k >= n/2, we can do unlimited transactions
    if k >= n // 2:
        return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, n))

    # buy[i] = max profit after i-th buy
    # sell[i] = max profit after i-th sell
    buy = [float('-inf')] * (k + 1)
    sell = [0] * (k + 1)

    for price in prices:
        for i in range(1, k + 1):
            buy[i] = max(buy[i], sell[i - 1] - price)
            sell[i] = max(sell[i], buy[i] + price)

    return sell[k]`,
      explanation: `Generalized state machine for k transactions.

States:
- buy[i]: Max profit after i-th buy
- sell[i]: Max profit after i-th sell

Transitions:
- buy[i] = max(buy[i], sell[i-1] - price): Either keep, or buy after (i-1)th sell
- sell[i] = max(sell[i], buy[i] + price): Either keep, or sell after i-th buy

Optimization for large k:
- With n days, max useful transactions is n/2 (buy-sell pairs)
- If k >= n/2, problem reduces to Stock II (unlimited)

Time: O(n * k), or O(n) if k >= n/2
Space: O(k)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int maxProfit(int k, vector<int>& prices) {
    int n = prices.size();

    // Quick path for unlimited transactions
    if (k >= n / 2) {
        int profit = 0;
        for (int i = 1; i < n; i++) {
            profit += max(0, prices[i] - prices[i - 1]);
        }
        return profit;
    }

    vector<int> buy(k + 1, INT_MIN);
    vector<int> sell(k + 1, 0);

    for (int price : prices) {
        for (int i = 1; i <= k; i++) {
            buy[i] = max(buy[i], sell[i - 1] - price);
            sell[i] = max(sell[i], buy[i] + price);
        }
    }

    return sell[k];
}`,
      explanation: `C++ implementation with large-k optimization.

Understanding the DP:
- sell[0] = 0 (no transactions, no profit)
- buy[1] tracks best time for first buy
- sell[1] tracks best profit after first sell
- buy[2] tracks best position for second buy (building on sell[1])
- And so on...

The inner loop order (1 to k) is important:
- buy[i] depends on sell[i-1] from previous iteration
- sell[i] depends on buy[i] from current iteration
- This correctly models sequential transactions`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int maxProfit(int k, int[] prices) {
    int n = prices.length;

    // Quick path for unlimited transactions
    if (k >= n / 2) {
        int profit = 0;
        for (int i = 1; i < n; i++) {
            profit += Math.max(0, prices[i] - prices[i - 1]);
        }
        return profit;
    }

    int[] buy = new int[k + 1];
    int[] sell = new int[k + 1];
    Arrays.fill(buy, Integer.MIN_VALUE);

    for (int price : prices) {
        for (int i = 1; i <= k; i++) {
            buy[i] = Math.max(buy[i], sell[i - 1] - price);
            sell[i] = Math.max(sell[i], buy[i] + price);
        }
    }

    return sell[k];
}`,
      explanation: `Java version.

This is the most general stock trading DP:
- Stock I: k = 1
- Stock II: k = infinity (use greedy)
- Stock III: k = 2

The state machine pattern handles all cases elegantly.

Memory optimization:
If needed, can reduce to O(1) extra space for fixed k by unrolling the loop (like Stock III), but O(k) is usually acceptable.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'k=2, prices=[3,2,6,5,0,3]. buy=[-inf,-inf,-inf], sell=[0,0,0].',
      state: { buy: '[-inf,-inf,-inf]', sell: '[0,0,0]' },
    },
    {
      step: 2,
      description: 'price=3: buy[1]=max(-inf,0-3)=-3. sell[1]=max(0,-3+3)=0. buy[2]=-3. sell[2]=0.',
      state: { price: '3', buy: '[-inf,-3,-3]', sell: '[0,0,0]' },
    },
    {
      step: 3,
      description: 'price=2: buy[1]=max(-3,0-2)=-2. buy[2]=max(-3,0-2)=-2.',
      state: { price: '2', buy: '[-inf,-2,-2]' },
    },
    {
      step: 4,
      description: 'price=6: sell[1]=max(0,-2+6)=4. sell[2]=max(0,-2+6)=4.',
      state: { price: '6', sell: '[0,4,4]' },
    },
    {
      step: 5,
      description: 'price=0: buy[2]=max(-2,4-0)=4. (Can buy 2nd stock with 4 profit from 1st)',
      state: { price: '0', buy: '[-inf,-2,4]' },
    },
    {
      step: 6,
      description: 'price=3: sell[2]=max(4,4+3)=7. Return 7.',
      state: { price: '3', sell: '[0,4,7]', result: '7' },
    },
  ],
};
