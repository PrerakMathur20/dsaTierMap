import type { ProblemContent } from '../types';

export const content13: ProblemContent = {
  statement: `Given a 2D matrix, handle multiple queries of the form: find the sum of elements inside a rectangle defined by its upper-left corner (row1, col1) and lower-right corner (row2, col2). Implement a class that preprocesses the matrix and answers sum queries efficiently.`,

  examples: [
    {
      input: 'matrix = [[3,0,1,4,2],[5,6,3,2,1],[1,2,0,1,5],[4,1,0,1,7],[1,0,3,0,5]], sumRegion(2,1,4,3)',
      output: '8',
      explanation: 'Sum of elements in the rectangle from (2,1) to (4,3) is 2+0+1+1+0+1+0+3+0 = 8.',
    },
    {
      input: 'sumRegion(1,1,2,2)',
      output: '11',
      explanation: 'Sum of 6+3+2+0 = 11.',
    },
  ],

  constraints: [
    'm == matrix.length',
    'n == matrix[i].length',
    '1 <= m, n <= 200',
    '-10^4 <= matrix[i][j] <= 10^4',
    '0 <= row1 <= row2 < m',
    '0 <= col1 <= col2 < n',
    'At most 10^4 calls to sumRegion',
  ],

  hints: [
    'Precompute something to avoid recalculating sums for each query.',
    'A 2D prefix sum can represent the sum of all elements from (0,0) to (i,j).',
    'Use inclusion-exclusion to get any rectangular region from the prefix sums.',
    'sum(r1,c1,r2,c2) = prefix[r2][c2] - prefix[r1-1][c2] - prefix[r2][c1-1] + prefix[r1-1][c1-1].',
    'Add padding (extra row and column of zeros) to simplify boundary handling.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each query, iterate through all elements in the rectangle and sum them.',
      timeComplexity: 'O(m * n) per query',
      spaceComplexity: 'O(1)',
      whenToUse: 'Only for very few queries.',
    },
    {
      name: 'Optimized',
      summary: 'Precompute 2D prefix sums. Each query uses inclusion-exclusion with 4 prefix values.',
      timeComplexity: 'O(m * n) preprocessing, O(1) per query',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Optimal for multiple queries. Standard 2D prefix sum technique.',
    },
    {
      name: 'Best',
      summary: 'Same 2D prefix sum approach. This is the standard optimal solution.',
      timeComplexity: 'O(m * n) preprocessing, O(1) per query',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Always use for range sum queries on static 2D arrays.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class NumMatrix:
    def __init__(self, matrix: list[list[int]]):
        if not matrix or not matrix[0]:
            self.prefix = []
            return

        m, n = len(matrix), len(matrix[0])
        # Create prefix sum with padding
        self.prefix = [[0] * (n + 1) for _ in range(m + 1)]

        for i in range(1, m + 1):
            for j in range(1, n + 1):
                self.prefix[i][j] = (
                    matrix[i-1][j-1]
                    + self.prefix[i-1][j]
                    + self.prefix[i][j-1]
                    - self.prefix[i-1][j-1]
                )

    def sumRegion(self, row1: int, col1: int, row2: int, col2: int) -> int:
        # Adjust indices for padding
        r1, c1, r2, c2 = row1 + 1, col1 + 1, row2 + 1, col2 + 1

        return (
            self.prefix[r2][c2]
            - self.prefix[r1-1][c2]
            - self.prefix[r2][c1-1]
            + self.prefix[r1-1][c1-1]
        )`,
      explanation: `We build a 2D prefix sum array where prefix[i][j] = sum of all elements in matrix[0..i-1][0..j-1].

The prefix array has an extra row and column of zeros (padding) to handle edge cases without special conditions.

Building the prefix sum:
prefix[i][j] = matrix[i-1][j-1] + prefix[i-1][j] + prefix[i][j-1] - prefix[i-1][j-1]

The subtraction prevents double-counting the overlap region.

For queries, we use inclusion-exclusion:
- Start with the full rectangle from (0,0) to (r2,c2)
- Subtract the region above: (0,0) to (r1-1,c2)
- Subtract the region to the left: (0,0) to (r2,c1-1)
- Add back the overlap that was subtracted twice: (0,0) to (r1-1,c1-1)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class NumMatrix {
private:
    vector<vector<int>> prefix;

public:
    NumMatrix(vector<vector<int>>& matrix) {
        if (matrix.empty() || matrix[0].empty()) return;

        int m = matrix.size(), n = matrix[0].size();
        prefix.assign(m + 1, vector<int>(n + 1, 0));

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                prefix[i][j] = matrix[i-1][j-1]
                    + prefix[i-1][j]
                    + prefix[i][j-1]
                    - prefix[i-1][j-1];
            }
        }
    }

    int sumRegion(int row1, int col1, int row2, int col2) {
        int r1 = row1 + 1, c1 = col1 + 1;
        int r2 = row2 + 1, c2 = col2 + 1;

        return prefix[r2][c2]
            - prefix[r1-1][c2]
            - prefix[r2][c1-1]
            + prefix[r1-1][c1-1];
    }
};`,
      explanation: `C++ implementation with 1-indexed prefix array (0th row and column are padding).

The padding eliminates boundary checks: we can always safely access prefix[i-1][j] even when i = 1.

Time complexity: O(mn) for constructor, O(1) for each sumRegion call.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class NumMatrix {
    private int[][] prefix;

    public NumMatrix(int[][] matrix) {
        if (matrix.length == 0 || matrix[0].length == 0) {
            prefix = new int[0][0];
            return;
        }

        int m = matrix.length, n = matrix[0].length;
        prefix = new int[m + 1][n + 1];

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                prefix[i][j] = matrix[i-1][j-1]
                    + prefix[i-1][j]
                    + prefix[i][j-1]
                    - prefix[i-1][j-1];
            }
        }
    }

    public int sumRegion(int row1, int col1, int row2, int col2) {
        int r1 = row1 + 1, c1 = col1 + 1;
        int r2 = row2 + 1, c2 = col2 + 1;

        return prefix[r2][c2]
            - prefix[r1-1][c2]
            - prefix[r2][c1-1]
            + prefix[r1-1][c1-1];
    }
}`,
      explanation: `Java implementation follows the same pattern.

The inclusion-exclusion principle for 2D:
- prefix[r2][c2] gives sum of rectangle (0,0) to (r2-1, c2-1)
- Subtract rows above: prefix[r1-1][c2]
- Subtract columns to left: prefix[r2][c1-1]
- Add back double-subtracted corner: prefix[r1-1][c1-1]`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Matrix 3x3: [[1,2,3],[4,5,6],[7,8,9]]. Build prefix with padding.',
      state: { matrix: '[[1,2,3],[4,5,6],[7,8,9]]', prefix: 'computing...' },
    },
    {
      step: 2,
      description: 'prefix[1][1] = 1, prefix[1][2] = 1+2 = 3, prefix[1][3] = 3+3 = 6.',
      state: { row1: '[0,1,3,6]', prefix: '[[0,0,0,0],[0,1,3,6],...]' },
    },
    {
      step: 3,
      description: 'prefix[2][1] = 4+1 = 5, prefix[2][2] = 5+1+3-1+5 = 12, prefix[2][3] = 6+5+12-3+6 = 21.',
      state: { row2: '[0,5,12,21]', prefix: '[[0,0,0,0],[0,1,3,6],[0,5,12,21],...]' },
    },
    {
      step: 4,
      description: 'Final prefix: [[0,0,0,0],[0,1,3,6],[0,5,12,21],[0,12,27,45]].',
      state: { prefix: '[[0,0,0,0],[0,1,3,6],[0,5,12,21],[0,12,27,45]]' },
    },
    {
      step: 5,
      description: 'Query sumRegion(1,1,2,2): sum of [[5,6],[8,9]]. Expected: 28.',
      state: { r1: '2', c1: '2', r2: '3', c2: '3' },
    },
    {
      step: 6,
      description: 'prefix[3][3] - prefix[1][3] - prefix[3][1] + prefix[1][1] = 45 - 6 - 12 + 1 = 28.',
      state: { calc: '45 - 6 - 12 + 1', result: '28' },
    },
  ],
};
