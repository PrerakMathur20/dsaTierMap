import type { ProblemContent } from '../types';

export const content137: ProblemContent = {
  statement: `Given an integer n, return an array ans of length n + 1 such that for each i (0 <= i <= n), ans[i] is the number of 1's in the binary representation of i.`,

  examples: [
    {
      input: 'n = 2',
      output: '[0,1,1]',
      explanation: '0 -> 0, 1 -> 1, 2 -> 10. Counts: [0,1,1].',
    },
    {
      input: 'n = 5',
      output: '[0,1,1,2,1,2]',
      explanation: '0,1,2,3,4,5 in binary: 0,1,10,11,100,101.',
    },
  ],

  constraints: [
    '0 <= n <= 10^5',
  ],

  hints: [
    'Can solve each number independently in O(log n).',
    'But there\'s a pattern: dp[i] relates to smaller numbers.',
    'dp[i] = dp[i >> 1] + (i & 1).',
    'Or: dp[i] = dp[i & (i-1)] + 1.',
    'Build answer for all numbers in O(n).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Count bits for each number independently.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple but not optimal.',
    },
    {
      name: 'Optimized',
      summary: 'DP using dp[i] = dp[i >> 1] + (i & 1).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'DP using dp[i] = dp[i & (i-1)] + 1.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Alternative DP approach.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def countBits(n: int) -> list[int]:
    dp = [0] * (n + 1)

    for i in range(1, n + 1):
        # i >> 1 removes last bit
        # i & 1 is the last bit (0 or 1)
        dp[i] = dp[i >> 1] + (i & 1)

    return dp`,
      explanation: `DP with right shift recurrence.

Key insight: Number of 1s in i relates to i/2.

i >> 1 = i // 2 (right shift = integer division)
This just removes the last bit.

So: bits(i) = bits(i >> 1) + last_bit
            = dp[i >> 1] + (i & 1)

Example:
- i=5 (101): dp[5] = dp[2] + 1 = 1 + 1 = 2
- i=6 (110): dp[6] = dp[3] + 0 = 2 + 0 = 2

Why this works:
- i >> 1 has same bits as i except last
- Last bit of i is (i & 1)
- Total = previous count + last bit

Time: O(n), Space: O(1) extra (output doesn't count)`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def countBits(n: int) -> list[int]:
    dp = [0] * (n + 1)

    for i in range(1, n + 1):
        # i & (i-1) clears the rightmost 1
        dp[i] = dp[i & (i - 1)] + 1

    return dp

# Using built-in for each number
def countBits(n: int) -> list[int]:
    return [bin(i).count('1') for i in range(n + 1)]`,
      explanation: `DP with Kernighan recurrence.

i & (i-1) clears the rightmost set bit.
So: bits(i) = bits(i with one less 1) + 1
           = dp[i & (i-1)] + 1

Example:
- i=5 (101): i&(i-1)=4 (100), dp[5]=dp[4]+1=1+1=2
- i=6 (110): i&(i-1)=4 (100), dp[6]=dp[4]+1=1+1=2

Both DP approaches achieve O(n) time:
- Right shift: relates i to i/2
- Kernighan: relates i to i with one less bit

Choose based on intuition preference.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

vector<int> countBits(int n) {
    vector<int> dp(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        dp[i] = dp[i >> 1] + (i & 1);
    }
    return dp;
}`,
      explanation: `DP with right-shift recurrence.

dp[i] = dp[i/2] + (last bit of i).
Right-shifting removes the last bit, so dp[i>>1] has the same count minus that bit. Add (i&1) for the last bit.

Time: O(n)
Space: O(1) extra (output array not counted)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int[] countBits(int n) {
        int[] dp = new int[n + 1];

        for (int i = 1; i <= n; i++) {
            dp[i] = dp[i >> 1] + (i & 1);
        }

        return dp;
    }

    // Alternative: offset approach
    public int[] countBits2(int n) {
        int[] dp = new int[n + 1];
        int offset = 1;

        for (int i = 1; i <= n; i++) {
            if (offset * 2 == i) {
                offset = i;
            }
            dp[i] = 1 + dp[i - offset];
        }

        return dp;
    }
}`,
      explanation: `Java implementation with offset variant.

Offset approach:
- offset = highest power of 2 <= i
- dp[i] = 1 + dp[i - offset]
- i - offset removes the leading 1

Example: i = 5 (101), offset = 4 (100)
- dp[5] = 1 + dp[5-4] = 1 + dp[1] = 1 + 1 = 2

All three DP approaches work:
1. Right shift: dp[i>>1] + (i&1)
2. Kernighan: dp[i&(i-1)] + 1
3. Offset: 1 + dp[i - offset]

This problem shows how bit patterns enable
efficient DP solutions.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'n = 5. Initialize dp = [0,0,0,0,0,0].',
      state: { dp: '[0,0,0,0,0,0]' },
    },
    {
      step: 2,
      description: 'i=1: dp[1] = dp[0] + 1 = 0 + 1 = 1.',
      state: { dp: '[0,1,0,0,0,0]' },
    },
    {
      step: 3,
      description: 'i=2: dp[2] = dp[1] + 0 = 1 + 0 = 1.',
      state: { dp: '[0,1,1,0,0,0]' },
    },
    {
      step: 4,
      description: 'i=3: dp[3] = dp[1] + 1 = 1 + 1 = 2.',
      state: { dp: '[0,1,1,2,0,0]' },
    },
    {
      step: 5,
      description: 'i=4: dp[4] = dp[2] + 0 = 1 + 0 = 1.',
      state: { dp: '[0,1,1,2,1,0]' },
    },
    {
      step: 6,
      description: 'i=5: dp[5] = dp[2] + 1 = 1 + 1 = 2.',
      state: { dp: '[0,1,1,2,1,2]' },
    },
  ],
};
