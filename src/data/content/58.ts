import type { ProblemContent } from '../types';

export const content58: ProblemContent = {
  statement: `Given an m x n binary matrix filled with 0's and 1's, find the largest square containing only 1's and return its area.`,

  examples: [
    {
      input: `matrix = [
  ["1","0","1","0","0"],
  ["1","0","1","1","1"],
  ["1","1","1","1","1"],
  ["1","0","0","1","0"]
]`,
      output: '4',
      explanation: 'The largest square of 1s has side length 2, area = 4.',
    },
    {
      input: 'matrix = [["0","1"],["1","0"]]',
      output: '1',
      explanation: 'Largest square has side 1.',
    },
    {
      input: 'matrix = [["0"]]',
      output: '0',
      explanation: 'No 1s in matrix.',
    },
  ],

  constraints: [
    'm == matrix.length',
    'n == matrix[i].length',
    '1 <= m, n <= 300',
    'matrix[i][j] is \'0\' or \'1\'',
  ],

  hints: [
    'dp[i][j] = side length of largest square with bottom-right corner at (i, j).',
    'If matrix[i][j] == "1": dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])',
    'The min of three neighbors limits the square size.',
    'Track maximum side length, return maxSide^2.',
    'Can optimize to O(n) space.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each cell, try expanding squares.',
      timeComplexity: 'O((m * n)^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Works but slow.',
    },
    {
      name: 'Optimized',
      summary: 'DP: dp[i][j] = 1 + min(left, above, diagonal) if cell is 1.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n) or O(n)',
      whenToUse: 'Standard solution.',
    },
    {
      name: 'Best',
      summary: 'Same DP with space optimization to O(n).',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal for this problem.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maximalSquare(matrix: list[list[str]]) -> int:
    if not matrix:
        return 0

    m, n = len(matrix), len(matrix[0])
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    max_side = 0

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if matrix[i - 1][j - 1] == '1':
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
                max_side = max(max_side, dp[i][j])

    return max_side * max_side`,
      explanation: `DP where dp[i][j] = side length of largest square with bottom-right at (i-1, j-1).

Why min of three neighbors?
- For a square of side k to have bottom-right at (i,j):
  - Need square of side k-1 ending at (i-1,j) (above)
  - Need square of side k-1 ending at (i,j-1) (left)
  - Need square of side k-1 ending at (i-1,j-1) (diagonal)
- The smallest of these limits our square size

Using (m+1) x (n+1) grid with 0-indexing simplifies boundary handling.

Time: O(m * n)
Space: O(m * n)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int maximalSquare(vector<vector<char>>& matrix) {
    int m = matrix.size(), n = matrix[0].size();
    vector<int> dp(n + 1, 0);
    int maxSide = 0, prev = 0;

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            int temp = dp[j];

            if (matrix[i - 1][j - 1] == '1') {
                dp[j] = 1 + min({dp[j - 1], dp[j], prev});
                maxSide = max(maxSide, dp[j]);
            } else {
                dp[j] = 0;
            }

            prev = temp;
        }
        prev = 0;  // Reset for next row
    }

    return maxSide * maxSide;
}`,
      explanation: `Space-optimized version using 1D array.

Need to save dp[i-1][j-1] (diagonal) before it gets overwritten.
- prev stores dp[j] from previous iteration (which is dp[i-1][j-1])
- dp[j] before update is dp[i-1][j] (above)
- dp[j-1] is dp[i][j-1] (left)

Reset prev to 0 at row start because there's no diagonal from first column.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int maximalSquare(char[][] matrix) {
    int m = matrix.length, n = matrix[0].length;
    int[][] dp = new int[m + 1][n + 1];
    int maxSide = 0;

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (matrix[i - 1][j - 1] == '1') {
                dp[i][j] = 1 + Math.min(
                    dp[i - 1][j - 1],
                    Math.min(dp[i - 1][j], dp[i][j - 1])
                );
                maxSide = Math.max(maxSide, dp[i][j]);
            }
        }
    }

    return maxSide * maxSide;
}`,
      explanation: `Java 2D DP implementation.

Visualization of why min(left, above, diagonal):

  1 1 1
  1 1 1
  1 1 ?

For cell ?, if we have 2x2 squares ending at all three neighbors,
we can extend to a 3x3 square. But if any neighbor has smaller
square, that limits our result.

Related problem: Maximal Rectangle (use histogram approach, harder)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Small example: matrix = [["1","1"],["1","1"]]. dp is 3x3 zeros.',
      state: { matrix: '2x2 all 1s' },
    },
    {
      step: 2,
      description: 'dp[1][1]: matrix[0][0]="1". dp[1][1] = 1 + min(0,0,0) = 1. maxSide = 1.',
      state: { dp_1_1: '1', maxSide: '1' },
    },
    {
      step: 3,
      description: 'dp[1][2]: matrix[0][1]="1". dp[1][2] = 1 + min(0,1,0) = 1.',
      state: { dp_1_2: '1' },
    },
    {
      step: 4,
      description: 'dp[2][1]: matrix[1][0]="1". dp[2][1] = 1 + min(1,0,0) = 1.',
      state: { dp_2_1: '1' },
    },
    {
      step: 5,
      description: 'dp[2][2]: matrix[1][1]="1". dp[2][2] = 1 + min(1,1,1) = 2. maxSide = 2.',
      state: { dp_2_2: '2', maxSide: '2' },
    },
    {
      step: 6,
      description: 'Return 2^2 = 4.',
      state: { result: '4' },
    },
  ],
};
