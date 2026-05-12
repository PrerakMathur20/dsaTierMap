import type { ProblemContent } from '../types';

export const content162: ProblemContent = {
  statement: `Given n friends, each one can remain single or can be paired up with some other friend. Each friend can be paired only once. Find the total number of ways in which friends can remain single or can be paired up.`,

  examples: [
    {
      input: 'n = 3',
      output: '4',
      explanation: '{1}, {2}, {3}; {1}, {2,3}; {2}, {1,3}; {3}, {1,2}.',
    },
    {
      input: 'n = 4',
      output: '10',
      explanation: '10 ways to pair or keep single 4 friends.',
    },
    {
      input: 'n = 2',
      output: '2',
      explanation: 'Both single {1},{2} or paired {1,2}.',
    },
  ],

  constraints: [
    '1 <= n <= 10^6',
  ],

  hints: [
    'Think about the nth person\'s choices.',
    'Option 1: nth person stays single.',
    'Option 2: nth person pairs with one of n-1 others.',
    'f(n) = f(n-1) + (n-1) * f(n-2).',
    'Similar to counting permutations with constraints.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Enumerate all possible pairings.',
      timeComplexity: 'O(n!!)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Exponential, too slow.',
    },
    {
      name: 'Optimized',
      summary: 'DP with recurrence relation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
    {
      name: 'Best',
      summary: 'Space-optimized DP.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def countFriendsPairings(n: int) -> int:
    if n <= 2:
        return n

    # dp[i] = number of ways for i friends
    dp = [0] * (n + 1)
    dp[1] = 1
    dp[2] = 2

    for i in range(3, n + 1):
        dp[i] = dp[i-1] + (i-1) * dp[i-2]

    return dp[n]`,
      explanation: `DP with recurrence relation.

For person n, two choices:
1. Stay single: remaining n-1 friends have dp[n-1] ways
2. Pair with someone: (n-1) choices for partner,
   remaining n-2 friends have dp[n-2] ways

Recurrence: dp[n] = dp[n-1] + (n-1) * dp[n-2]

Base cases:
- dp[1] = 1 (just stay single)
- dp[2] = 2 (both single or paired)

Example for n=3:
- dp[3] = dp[2] + 2 * dp[1] = 2 + 2*1 = 4

Example for n=4:
- dp[4] = dp[3] + 3 * dp[2] = 4 + 3*2 = 10

Time: O(n), Space: O(n)`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def countFriendsPairings(n: int) -> int:
    if n <= 2:
        return n

    prev2 = 1  # dp[i-2]
    prev1 = 2  # dp[i-1]

    for i in range(3, n + 1):
        current = prev1 + (i - 1) * prev2
        prev2 = prev1
        prev1 = current

    return prev1

# With modulo for large n
def countFriendsPairingsMod(n: int, mod: int = 10**9 + 7) -> int:
    if n <= 2:
        return n

    prev2, prev1 = 1, 2

    for i in range(3, n + 1):
        current = (prev1 + (i - 1) * prev2) % mod
        prev2 = prev1
        prev1 = current

    return prev1`,
      explanation: `Space-optimized DP.

Only need previous two values:
- prev2 = dp[i-2]
- prev1 = dp[i-1]

Update for each i from 3 to n.

For large n, use modulo arithmetic to
prevent overflow.

This recurrence is similar to:
- Fibonacci (but with coefficient)
- Counting derangements
- Stirling numbers`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

long long countFriendsPairings(int n) {
    if (n <= 2) return n;

    long long prev2 = 1, prev1 = 2;
    const long long MOD = 1e9 + 7;

    for (int i = 3; i <= n; i++) {
        long long current = (prev1 + (long long)(i - 1) * prev2) % MOD;
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      explanation: `Space-optimized DP with recurrence.

f(n) = f(n-1) + (n-1) * f(n-2)

Person n either stays single (f(n-1) ways) or pairs with one of the n-1 others ((n-1) * f(n-2) ways). Only two previous values needed.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int countFriendsPairings(int n) {
        if (n <= 2) return n;

        long[] dp = new long[n + 1];
        dp[1] = 1;
        dp[2] = 2;

        long mod = 1000000007;

        for (int i = 3; i <= n; i++) {
            dp[i] = (dp[i-1] + (i-1) * dp[i-2]) % mod;
        }

        return (int) dp[n];
    }
}`,
      explanation: `Java implementation with modulo.

This problem counts "telephone number" T(n):
- Also known as involution numbers
- Counts permutations that are their own inverse
- Has formula involving sum of binomial coefficients

Applications:
- Counting involutions in group theory
- Matching problems
- Seating arrangements with pair constraints`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'n = 4. Initialize dp[1]=1, dp[2]=2.',
      state: { 'dp[1]': '1', 'dp[2]': '2' },
    },
    {
      step: 2,
      description: 'i=3: dp[3] = dp[2] + 2*dp[1] = 2 + 2*1 = 4.',
      state: { 'dp[3]': '4' },
    },
    {
      step: 3,
      description: 'i=4: dp[4] = dp[3] + 3*dp[2] = 4 + 3*2 = 10.',
      state: { 'dp[4]': '10' },
    },
    {
      step: 4,
      description: 'Return dp[4] = 10.',
      state: { result: '10' },
    },
  ],
};
