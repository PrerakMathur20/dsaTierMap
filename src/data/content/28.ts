import type { ProblemContent } from '../types';

export const content28: ProblemContent = {
  statement: `You are given an m x n integer matrix with the following properties: each row is sorted in non-decreasing order, and the first integer of each row is greater than the last integer of the previous row. Given an integer target, return true if target is in the matrix, or false otherwise. You must write a solution in O(log(m * n)) time complexity.`,

  examples: [
    {
      input: 'matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3',
      output: 'true',
      explanation: '3 is found at row 0, column 1.',
    },
    {
      input: 'matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13',
      output: 'false',
      explanation: '13 is not in the matrix.',
    },
  ],

  constraints: [
    'm == matrix.length',
    'n == matrix[i].length',
    '1 <= m, n <= 100',
    '-10^4 <= matrix[i][j], target <= 10^4',
  ],

  hints: [
    'The entire matrix can be viewed as a single sorted array of m*n elements.',
    'Use binary search on this virtual 1D array.',
    'Convert 1D index to 2D: row = index / n, col = index % n.',
    'Alternatively, binary search to find the row, then binary search within the row.',
    'Both approaches give O(log(m*n)) = O(log m + log n) complexity.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Linear search through all elements.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Not acceptable for this problem.',
    },
    {
      name: 'Optimized',
      summary: 'Treat the 2D matrix as a 1D sorted array and perform binary search. Convert indices as needed.',
      timeComplexity: 'O(log(m * n))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Clean single binary search.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Alternatively, two binary searches (find row, then search row) also works.',
      timeComplexity: 'O(log(m * n))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for searching in row-column sorted matrices.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def searchMatrix(matrix: list[list[int]], target: int) -> bool:
    if not matrix or not matrix[0]:
        return False

    m, n = len(matrix), len(matrix[0])
    left, right = 0, m * n - 1

    while left <= right:
        mid = left + (right - left) // 2

        # Convert 1D index to 2D coordinates
        row = mid // n
        col = mid % n
        value = matrix[row][col]

        if value == target:
            return True
        elif value < target:
            left = mid + 1
        else:
            right = mid - 1

    return False`,
      explanation: `We treat the 2D matrix as a virtual 1D sorted array with indices 0 to m*n-1.

Index conversion:
- 1D index mid maps to row = mid // n, col = mid % n
- This works because each row has n elements

The rest is standard binary search:
- If value equals target, return True
- If value is less than target, search right half
- If value is greater than target, search left half

This approach is clean because we don't need to think about row boundaries during the search.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `bool searchMatrix(vector<vector<int>>& matrix, int target) {
    if (matrix.empty() || matrix[0].empty()) return false;

    int m = matrix.size(), n = matrix[0].size();
    int left = 0, right = m * n - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        int row = mid / n;
        int col = mid % n;
        int value = matrix[row][col];

        if (value == target) {
            return true;
        } else if (value < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return false;
}`,
      explanation: `C++ implementation treating the matrix as a 1D array.

The conversion mid / n and mid % n works for any matrix dimensions. For a 3x4 matrix:
- Index 0 -> row 0, col 0
- Index 3 -> row 0, col 3
- Index 4 -> row 1, col 0
- Index 11 -> row 2, col 3`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public boolean searchMatrix(int[][] matrix, int target) {
    if (matrix.length == 0 || matrix[0].length == 0) return false;

    int m = matrix.length, n = matrix[0].length;
    int left = 0, right = m * n - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        int row = mid / n;
        int col = mid % n;
        int value = matrix[row][col];

        if (value == target) {
            return true;
        } else if (value < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return false;
}`,
      explanation: `Java version with the same logic.

Time: O(log(m*n)) which equals O(log m + log n)
Space: O(1)

This approach works because the problem guarantees that the first element of each row is greater than the last element of the previous row, making the entire matrix a sorted sequence when read row by row.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3. m=3, n=4. left=0, right=11.',
      state: { left: '0', right: '11', total: '12 elements' },
    },
    {
      step: 2,
      description: 'mid = 5. row = 5/4 = 1, col = 5%4 = 1. matrix[1][1] = 11 > 3. right = 4.',
      state: { left: '0', right: '4', mid: '5', value: '11' },
    },
    {
      step: 3,
      description: 'mid = 2. row = 0, col = 2. matrix[0][2] = 5 > 3. right = 1.',
      state: { left: '0', right: '1', mid: '2', value: '5' },
    },
    {
      step: 4,
      description: 'mid = 0. row = 0, col = 0. matrix[0][0] = 1 < 3. left = 1.',
      state: { left: '1', right: '1', mid: '0', value: '1' },
    },
    {
      step: 5,
      description: 'mid = 1. row = 0, col = 1. matrix[0][1] = 3 == 3. Found! Return true.',
      state: { left: '1', right: '1', mid: '1', value: '3', result: 'true' },
    },
  ],
};
