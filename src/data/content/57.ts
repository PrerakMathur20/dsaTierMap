import type { ProblemContent } from '../types';

export const content57: ProblemContent = {
  statement: `Given an m x n grid filled with non-negative numbers, find a path from top left to bottom right, which minimizes the sum of all numbers along its path. You can only move either down or right at any point in time.`,

  examples: [
    {
      input: 'grid = [[1,3,1],[1,5,1],[4,2,1]]',
      output: '7',
      explanation: 'Path 1→3→1→1→1 minimizes sum = 7.',
    },
    {
      input: 'grid = [[1,2,3],[4,5,6]]',
      output: '12',
      explanation: 'Path 1→2→3→6 = 12.',
    },
  ],

  constraints: [
    'm == grid.length',
    'n == grid[i].length',
    '1 <= m, n <= 200',
    '0 <= grid[i][j] <= 200',
  ],

  hints: [
    'dp[i][j] = minimum path sum to reach (i, j).',
    'dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])',
    'Base cases: first row and column have only one path each.',
    'Can modify grid in-place or use O(n) space.',
    'Similar to Unique Paths but with weighted edges.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all paths recursively.',
      timeComplexity: 'O(2^(m+n))',
      spaceComplexity: 'O(m + n)',
      whenToUse: 'Too slow.',
    },
    {
      name: 'Optimized',
      summary: 'DP: dp[i][j] = grid[i][j] + min(above, left).',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(1) if modifying grid, else O(n)',
      whenToUse: 'Standard solution.',
    },
    {
      name: 'Best',
      summary: 'Same DP with space optimization.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(1) or O(n)',
      whenToUse: 'Optimal for this problem.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def minPathSum(grid: list[list[int]]) -> int:
    m, n = len(grid), len(grid[0])

    # Use 1D DP array
    dp = [0] * n
    dp[0] = grid[0][0]

    # First row: can only come from left
    for j in range(1, n):
        dp[j] = dp[j - 1] + grid[0][j]

    # Remaining rows
    for i in range(1, m):
        dp[0] += grid[i][0]  # First column: can only come from above

        for j in range(1, n):
            dp[j] = grid[i][j] + min(dp[j], dp[j - 1])

    return dp[n - 1]`,
      explanation: `Space-optimized DP.

Recurrence: dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])

Base cases:
- dp[0][0] = grid[0][0]
- First row: dp[0][j] = dp[0][j-1] + grid[0][j]
- First column: dp[i][0] = dp[i-1][0] + grid[i][0]

Space optimization:
- dp[j] represents current row
- Before update, dp[j] holds value from previous row (above)
- dp[j-1] holds value from current row (left)

Time: O(m * n)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int minPathSum(vector<vector<int>>& grid) {
    int m = grid.size(), n = grid[0].size();

    // Modify grid in-place (O(1) extra space)
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 && j == 0) continue;
            else if (i == 0) grid[i][j] += grid[i][j - 1];
            else if (j == 0) grid[i][j] += grid[i - 1][j];
            else grid[i][j] += min(grid[i - 1][j], grid[i][j - 1]);
        }
    }

    return grid[m - 1][n - 1];
}`,
      explanation: `In-place modification for O(1) extra space.

We can modify the input grid directly since we only need each cell's value once.

After processing:
- grid[i][j] = minimum path sum to reach (i, j)

Note: This modifies the input. If that's not allowed, use a separate DP array.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int minPathSum(int[][] grid) {
    int m = grid.length, n = grid[0].length;
    int[] dp = new int[n];

    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 && j == 0) {
                dp[j] = grid[i][j];
            } else if (i == 0) {
                dp[j] = dp[j - 1] + grid[i][j];
            } else if (j == 0) {
                dp[j] = dp[j] + grid[i][j];
            } else {
                dp[j] = grid[i][j] + Math.min(dp[j], dp[j - 1]);
            }
        }
    }

    return dp[n - 1];
}`,
      explanation: `Java version with explicit case handling.

Grid DP problems follow a common pattern:
1. Define state: dp[i][j] = optimal value at (i, j)
2. Find recurrence: depends on adjacent cells
3. Handle boundaries (first row/column)
4. Optimize space if possible

Similar problems:
- Unique Paths
- Dungeon Game (minimum health)
- Cherry Pickup`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'grid = [[1,3,1],[1,5,1],[4,2,1]]. Initialize dp from first row: [1,4,5].',
      state: { dp: '[1,4,5]', row: '0' },
    },
    {
      step: 2,
      description: 'Row 1: dp[0] = 1+1 = 2. dp[1] = 5 + min(4,2) = 7. dp[2] = 1 + min(5,7) = 6.',
      state: { dp: '[2,7,6]', row: '1' },
    },
    {
      step: 3,
      description: 'Row 2: dp[0] = 2+4 = 6. dp[1] = 2 + min(7,6) = 8. dp[2] = 1 + min(6,8) = 7.',
      state: { dp: '[6,8,7]', row: '2' },
    },
    {
      step: 4,
      description: 'Return dp[2] = 7. Path: 1→3→1→1→1.',
      state: { result: '7' },
    },
  ],
};
