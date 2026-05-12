import type { ProblemContent } from '../types';

export const content69: ProblemContent = {
  statement: `Given a rows x cols binary matrix filled with 0's and 1's, find the largest rectangle containing only 1's and return its area.`,

  examples: [
    {
      input: `matrix = [
  ["1","0","1","0","0"],
  ["1","0","1","1","1"],
  ["1","1","1","1","1"],
  ["1","0","0","1","0"]
]`,
      output: '6',
      explanation: 'The maximal rectangle has area 6 (3 columns × 2 rows in the middle-right area).',
    },
    {
      input: 'matrix = [["0"]]',
      output: '0',
      explanation: 'No 1s in the matrix.',
    },
    {
      input: 'matrix = [["1"]]',
      output: '1',
      explanation: 'Single cell with 1.',
    },
  ],

  constraints: [
    'rows == matrix.length',
    'cols == matrix[i].length',
    '1 <= rows, cols <= 200',
    'matrix[i][j] is \'0\' or \'1\'',
  ],

  hints: [
    'Build on "Largest Rectangle in Histogram" solution.',
    'For each row, compute histogram heights (consecutive 1s above including current row).',
    'Apply histogram algorithm to each row\'s heights.',
    'heights[j] = heights[j] + 1 if matrix[i][j] == "1", else 0.',
    'Max area across all rows is the answer.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all possible rectangles.',
      timeComplexity: 'O((mn)^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Not practical.',
    },
    {
      name: 'Optimized',
      summary: 'Row by row, build histogram and apply largest rectangle in histogram algorithm.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution. Reduces 2D problem to 1D.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Each row processed with monotonic stack in O(n).',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution combining histogram technique with row-by-row processing.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maximalRectangle(matrix: list[list[str]]) -> int:
    if not matrix or not matrix[0]:
        return 0

    cols = len(matrix[0])
    heights = [0] * cols
    max_area = 0

    for row in matrix:
        # Update heights for current row
        for j in range(cols):
            if row[j] == '1':
                heights[j] += 1
            else:
                heights[j] = 0

        # Apply largest rectangle in histogram
        max_area = max(max_area, largestRectangleArea(heights))

    return max_area

def largestRectangleArea(heights: list[int]) -> int:
    stack = []
    max_area = 0
    heights = heights + [0]  # Sentinel

    for i, h in enumerate(heights):
        while stack and heights[stack[-1]] > h:
            height = heights[stack.pop()]
            width = i if not stack else i - stack[-1] - 1
            max_area = max(max_area, height * width)
        stack.append(i)

    return max_area`,
      explanation: `Reduce 2D problem to series of 1D histogram problems.

Key insight: Treat each row as the base of a histogram where heights are the number of consecutive 1s above (including current row).

For each row:
1. Update heights: heights[j] += 1 if cell is '1', else reset to 0
2. Find largest rectangle in this histogram
3. Track maximum across all rows

Example:
Row 0: [1,0,1,0,0] -> heights = [1,0,1,0,0]
Row 1: [1,0,1,1,1] -> heights = [2,0,2,1,1]
Row 2: [1,1,1,1,1] -> heights = [3,1,3,2,2]
Row 3: [1,0,0,1,0] -> heights = [4,0,0,3,0]

Largest rectangle found in row 2's histogram: area = 6.

Time: O(m * n) - each row processed in O(n)
Space: O(n) for heights array and stack`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int maximalRectangle(vector<vector<char>>& matrix) {
    if (matrix.empty() || matrix[0].empty()) return 0;

    int rows = matrix.size(), cols = matrix[0].size();
    vector<int> heights(cols, 0);
    int maxArea = 0;

    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            heights[j] = (matrix[i][j] == '1') ? heights[j] + 1 : 0;
        }
        maxArea = max(maxArea, largestRectangleArea(heights));
    }

    return maxArea;
}

int largestRectangleArea(vector<int> heights) {
    heights.push_back(0);
    stack<int> st;
    int maxArea = 0;

    for (int i = 0; i < heights.size(); i++) {
        while (!st.empty() && heights[st.top()] > heights[i]) {
            int h = heights[st.top()];
            st.pop();
            int w = st.empty() ? i : i - st.top() - 1;
            maxArea = max(maxArea, h * w);
        }
        st.push(i);
    }

    return maxArea;
}`,
      explanation: `C++ implementation with helper function.

The histogram approach converts:
- 2D rectangle finding (hard)
- Into m × 1D histogram problems (solved)

This technique of reducing dimensionality is powerful:
- Process row by row
- Maintain state that builds on previous rows
- Apply 1D algorithm at each step`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int maximalRectangle(char[][] matrix) {
    if (matrix.length == 0 || matrix[0].length == 0) return 0;

    int rows = matrix.length, cols = matrix[0].length;
    int[] heights = new int[cols];
    int maxArea = 0;

    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            heights[j] = (matrix[i][j] == '1') ? heights[j] + 1 : 0;
        }
        maxArea = Math.max(maxArea, largestRectangleArea(heights));
    }

    return maxArea;
}

private int largestRectangleArea(int[] heights) {
    Deque<Integer> stack = new ArrayDeque<>();
    int maxArea = 0;

    for (int i = 0; i <= heights.length; i++) {
        int h = (i == heights.length) ? 0 : heights[i];

        while (!stack.isEmpty() && heights[stack.peek()] > h) {
            int height = heights[stack.pop()];
            int width = stack.isEmpty() ? i : i - stack.peek() - 1;
            maxArea = Math.max(maxArea, height * width);
        }
        stack.push(i);
    }

    return maxArea;
}`,
      explanation: `Java version handling sentinel inline.

This problem combines two techniques:
1. Building histograms row by row (DP-like accumulation)
2. Monotonic stack for largest rectangle in histogram

Understanding the histogram building:
- heights[j] represents "bars" extending upward
- Reset to 0 when we hit a '0' (breaks the bar)
- This naturally handles the "containing only 1's" constraint

Related problem: Maximal Square uses different DP but similar row-by-row thinking.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Matrix 4x5. heights = [0,0,0,0,0].',
      state: { heights: '[0,0,0,0,0]' },
    },
    {
      step: 2,
      description: 'Row 0: ["1","0","1","0","0"]. heights = [1,0,1,0,0]. Histogram max = 1.',
      state: { row: '0', heights: '[1,0,1,0,0]', maxArea: '1' },
    },
    {
      step: 3,
      description: 'Row 1: ["1","0","1","1","1"]. heights = [2,0,2,1,1]. Histogram max = 3.',
      state: { row: '1', heights: '[2,0,2,1,1]', maxArea: '3' },
    },
    {
      step: 4,
      description: 'Row 2: ["1","1","1","1","1"]. heights = [3,1,3,2,2]. Histogram max = 6 (width 3, height 2).',
      state: { row: '2', heights: '[3,1,3,2,2]', maxArea: '6' },
    },
    {
      step: 5,
      description: 'Row 3: ["1","0","0","1","0"]. heights = [4,0,0,3,0]. Histogram max = 4.',
      state: { row: '3', heights: '[4,0,0,3,0]', maxArea: '6' },
    },
    {
      step: 6,
      description: 'Final maxArea = 6.',
      state: { result: '6' },
    },
  ],
};
