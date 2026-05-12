import type { ProblemContent } from '../types';

export const content56: ProblemContent = {
  statement: `A robot is located at the top-left corner of an m x n grid. The robot can only move either down or right at any point in time. The robot is trying to reach the bottom-right corner of the grid. How many possible unique paths are there?`,

  examples: [
    {
      input: 'm = 3, n = 7',
      output: '28',
      explanation: 'There are 28 unique paths from top-left to bottom-right.',
    },
    {
      input: 'm = 3, n = 2',
      output: '3',
      explanation: 'Three paths: Right->Down->Down, Down->Right->Down, Down->Down->Right.',
    },
  ],

  constraints: [
    '1 <= m, n <= 100',
  ],

  hints: [
    'dp[i][j] = number of ways to reach cell (i, j).',
    'dp[i][j] = dp[i-1][j] + dp[i][j-1]',
    'Base case: dp[0][j] = dp[i][0] = 1 (only one way to reach first row/column).',
    'Can optimize to O(n) space.',
    'Math solution: C(m+n-2, m-1) using combinations.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Recursive enumeration of all paths.',
      timeComplexity: 'O(2^(m+n))',
      spaceComplexity: 'O(m + n)',
      whenToUse: 'Too slow.',
    },
    {
      name: 'Optimized',
      summary: 'DP: dp[i][j] = dp[i-1][j] + dp[i][j-1].',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n) or O(n)',
      whenToUse: 'Standard DP solution.',
    },
    {
      name: 'Best',
      summary: 'Math: C(m+n-2, m-1) = (m+n-2)! / ((m-1)! * (n-1)!)',
      timeComplexity: 'O(min(m, n))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal. Uses combinatorics.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def uniquePaths(m: int, n: int) -> int:
    # Use 1D array (space optimization)
    dp = [1] * n  # First row: all 1s

    for i in range(1, m):
        for j in range(1, n):
            dp[j] += dp[j - 1]  # dp[j] = above + left

    return dp[n - 1]`,
      explanation: `Space-optimized DP.

Recurrence: ways[i][j] = ways[i-1][j] + ways[i][j-1]
- Can only come from above or left

Base case: First row and column are all 1s (only one way to reach each)

Space optimization:
- We only need the previous row to compute current row
- Actually, we can do it in-place: dp[j] = dp[j] (above) + dp[j-1] (left)

Time: O(m * n)
Space: O(n)`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def uniquePaths(m: int, n: int) -> int:
    # Math: C(m+n-2, m-1) = (m+n-2)! / ((m-1)! * (n-1)!)
    # To reach (m-1, n-1), we need m-1 downs and n-1 rights
    # Total moves = m+n-2, choose m-1 of them to be downs

    # Compute C(m+n-2, min(m-1, n-1)) to minimize iterations
    k = min(m - 1, n - 1)
    total = m + n - 2

    result = 1
    for i in range(k):
        result = result * (total - i) // (i + 1)

    return result`,
      explanation: `Mathematical solution using combinations.

To go from (0,0) to (m-1, n-1):
- We need exactly m-1 moves down and n-1 moves right
- Total moves = (m-1) + (n-1) = m+n-2
- We choose which m-1 of them are "down" moves

Answer = C(m+n-2, m-1) = C(m+n-2, n-1)

Computing C(n, k):
- Use the formula C(n,k) = n!/(k!(n-k)!)
- Compute iteratively to avoid overflow: C(n,k) = (n*(n-1)*...*(n-k+1)) / (k!)

Time: O(min(m, n))
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int uniquePaths(int m, int n) {
    vector<int> dp(n, 1);

    for (int i = 1; i < m; i++) {
        for (int j = 1; j < n; j++) {
            dp[j] += dp[j - 1];
        }
    }

    return dp[n - 1];
}`,
      explanation: `Space-optimized DP using a 1D array.

dp[j] represents ways to reach column j in the current row.
Initially all 1s (first row has exactly one path each).

For each subsequent row, dp[j] += dp[j-1] combines ways from above and left.

Time: O(m * n)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int uniquePaths(int m, int n) {
    int[] dp = new int[n];
    Arrays.fill(dp, 1);

    for (int i = 1; i < m; i++) {
        for (int j = 1; j < n; j++) {
            dp[j] += dp[j - 1];
        }
    }

    return dp[n - 1];
}`,
      explanation: `Java implementation with 1D DP.

Understanding the optimization:
- 2D: dp[i][j] = dp[i-1][j] + dp[i][j-1]
- 1D: when processing row i, dp[j] initially holds dp[i-1][j] (above)
- After dp[j] += dp[j-1], it becomes dp[i-1][j] + dp[i][j-1]

This pattern applies to many grid DP problems:
- Minimum Path Sum
- Unique Paths II (with obstacles)
- Triangle`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'm = 3, n = 3. dp = [1, 1, 1].',
      state: { dp: '[1,1,1]', row: '0' },
    },
    {
      step: 2,
      description: 'Row 1: j=1: dp[1] = 1+1 = 2. j=2: dp[2] = 1+2 = 3.',
      state: { dp: '[1,2,3]', row: '1' },
    },
    {
      step: 3,
      description: 'Row 2: j=1: dp[1] = 2+1 = 3. j=2: dp[2] = 3+3 = 6.',
      state: { dp: '[1,3,6]', row: '2' },
    },
    {
      step: 4,
      description: 'Return dp[2] = 6.',
      state: { result: '6' },
    },
  ],
};
