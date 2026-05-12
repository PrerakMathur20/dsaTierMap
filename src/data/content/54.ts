import type { ProblemContent } from '../types';

export const content54: ProblemContent = {
  statement: `You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1. You may assume that you have an infinite number of each kind of coin.`,

  examples: [
    {
      input: 'coins = [1,2,5], amount = 11',
      output: '3',
      explanation: '11 = 5 + 5 + 1, using 3 coins.',
    },
    {
      input: 'coins = [2], amount = 3',
      output: '-1',
      explanation: 'Cannot make 3 with only coins of 2.',
    },
    {
      input: 'coins = [1], amount = 0',
      output: '0',
      explanation: 'Amount 0 requires 0 coins.',
    },
  ],

  constraints: [
    '1 <= coins.length <= 12',
    '1 <= coins[i] <= 2^31 - 1',
    '0 <= amount <= 10^4',
  ],

  hints: [
    'DP: dp[i] = minimum coins to make amount i.',
    'For each amount, try using each coin and take minimum.',
    'dp[i] = min(dp[i - coin] + 1) for all coins where coin <= i.',
    'Initialize dp[0] = 0, others to infinity.',
    'This is unbounded knapsack variant.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all combinations recursively.',
      timeComplexity: 'O(amount^coins)',
      spaceComplexity: 'O(amount)',
      whenToUse: 'Too slow.',
    },
    {
      name: 'Optimized',
      summary: 'DP: dp[i] = min coins to make amount i. Try each coin for each amount.',
      timeComplexity: 'O(amount * coins)',
      spaceComplexity: 'O(amount)',
      whenToUse: 'Standard solution. Classic DP.',
    },
    {
      name: 'Best',
      summary: 'Same DP approach is optimal for this problem.',
      timeComplexity: 'O(amount * coins)',
      spaceComplexity: 'O(amount)',
      whenToUse: 'BFS can also work but DP is cleaner.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def coinChange(coins: list[int], amount: int) -> int:
    # dp[i] = minimum coins to make amount i
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0  # Base case: 0 coins for amount 0

    for i in range(1, amount + 1):
        for coin in coins:
            if coin <= i and dp[i - coin] != float('inf'):
                dp[i] = min(dp[i], dp[i - coin] + 1)

    return dp[amount] if dp[amount] != float('inf') else -1`,
      explanation: `Bottom-up DP for Coin Change.

State: dp[i] = minimum number of coins to make amount i

Transition: For each amount i, try using each coin:
- If we use this coin, we need 1 + dp[i - coin] coins
- dp[i] = min over all coins of (dp[i - coin] + 1)

Base case: dp[0] = 0 (no coins needed for amount 0)
Initial values: infinity (unreachable until proven otherwise)

This is unbounded knapsack: each coin can be used multiple times.

Time: O(amount * |coins|)
Space: O(amount)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, INT_MAX);
    dp[0] = 0;

    for (int i = 1; i <= amount; i++) {
        for (int coin : coins) {
            if (coin <= i && dp[i - coin] != INT_MAX) {
                dp[i] = min(dp[i], dp[i - coin] + 1);
            }
        }
    }

    return dp[amount] == INT_MAX ? -1 : dp[amount];
}`,
      explanation: `C++ implementation.

Alternative: BFS approach
- Start from amount, try subtracting each coin
- First time we reach 0 is the minimum number of coins
- BFS naturally finds shortest path (minimum coins)

DP is more efficient in practice because:
- BFS can have many nodes at each level
- DP computes each subproblem exactly once`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);  // Use amount+1 as "infinity"
    dp[0] = 0;

    for (int i = 1; i <= amount; i++) {
        for (int coin : coins) {
            if (coin <= i) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }

    return dp[amount] > amount ? -1 : dp[amount];
}`,
      explanation: `Java version using amount+1 as infinity.

Why amount+1 as infinity?
- Maximum possible coins is 'amount' (using all 1-cent coins)
- So any value > amount means unreachable
- This avoids INT_MAX overflow issues when adding 1

Coin Change variations:
- Coin Change 2: Count number of ways (not minimum coins)
- Coin Change with limited supply
- Minimum coins with specific coin usage constraints

This is a fundamental DP problem that demonstrates the unbounded knapsack pattern.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'coins = [1,2,5], amount = 11. dp = [0, inf, inf, ..., inf] (12 elements).',
      state: { dp: '[0, inf, inf, ...]' },
    },
    {
      step: 2,
      description: 'i=1: coin 1 works. dp[1] = dp[0] + 1 = 1.',
      state: { i: '1', dp_1: '1' },
    },
    {
      step: 3,
      description: 'i=2: coin 1 -> dp[1]+1=2. coin 2 -> dp[0]+1=1. dp[2] = 1.',
      state: { i: '2', dp_2: '1' },
    },
    {
      step: 4,
      description: 'i=5: coin 5 -> dp[0]+1=1. dp[5] = 1.',
      state: { i: '5', dp_5: '1' },
    },
    {
      step: 5,
      description: 'i=10: coin 5 -> dp[5]+1=2. dp[10] = 2.',
      state: { i: '10', dp_10: '2' },
    },
    {
      step: 6,
      description: 'i=11: coin 1 -> dp[10]+1=3. coin 5 -> dp[6]+1=3. dp[11] = 3.',
      state: { i: '11', dp_11: '3', result: '3' },
    },
  ],
};
