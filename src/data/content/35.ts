import type { ProblemContent } from '../types';

export const content35: ProblemContent = {
  statement: `Given a non-empty 2D array grid of 0's and 1's, find the maximum area of an island. An island is a group of 1's (representing land) connected 4-directionally (horizontal or vertical). You may assume all four edges of the grid are surrounded by water.`,

  examples: [
    {
      input: `grid = [
  [0,0,1,0,0,0,0,1,0,0,0,0,0],
  [0,0,0,0,0,0,0,1,1,1,0,0,0],
  [0,1,1,0,1,0,0,0,0,0,0,0,0],
  [0,1,0,0,1,1,0,0,1,0,1,0,0],
  [0,1,0,0,1,1,0,0,1,1,1,0,0],
  [0,0,0,0,0,0,0,0,0,0,1,0,0],
  [0,0,0,0,0,0,0,1,1,1,0,0,0],
  [0,0,0,0,0,0,0,1,1,0,0,0,0]
]`,
      output: '6',
      explanation: 'The largest island has 6 cells (bottom right area with connected 1s).',
    },
    {
      input: 'grid = [[0,0,0,0,0,0,0,0]]',
      output: '0',
      explanation: 'No islands exist.',
    },
  ],

  constraints: [
    'm == grid.length',
    'n == grid[i].length',
    '1 <= m, n <= 50',
    'grid[i][j] is either 0 or 1',
  ],

  hints: [
    'Similar to Number of Islands, but track the size of each island.',
    'DFS/BFS returns the count of cells in the current island.',
    'Keep track of the maximum size seen so far.',
    'Mark visited cells to avoid double counting.',
    'Each cell contributes 1 to its island size.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'No better brute force exists; DFS/BFS is required.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'DFS/BFS is the standard approach.',
    },
    {
      name: 'Optimized',
      summary: 'DFS from each land cell, counting cells visited. Track maximum area across all islands.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Standard solution. Direct extension of Number of Islands.',
    },
    {
      name: 'Best',
      summary: 'Same DFS approach. Can optimize space by modifying input grid instead of using visited set.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n) recursion stack',
      whenToUse: 'Optimal for this problem.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maxAreaOfIsland(grid: list[list[int]]) -> int:
    if not grid:
        return 0

    rows, cols = len(grid), len(grid[0])
    max_area = 0

    def dfs(r: int, c: int) -> int:
        # Check bounds and if current cell is land
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != 1:
            return 0

        # Mark as visited
        grid[r][c] = 0

        # Count this cell + all connected cells
        return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                max_area = max(max_area, dfs(r, c))

    return max_area`,
      explanation: `Similar to Number of Islands, but DFS now returns the area (count of cells) instead of just marking visited.

Key difference: DFS returns an integer representing the size of the connected component.

The recursive formula:
- Base case: out of bounds or water -> return 0
- Recursive case: return 1 (current cell) + sum of all 4 directions

We track max_area across all DFS calls.

Time: O(m*n) - each cell visited at most once
Space: O(m*n) - recursion stack in worst case`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int maxAreaOfIsland(vector<vector<int>>& grid) {
    int rows = grid.size(), cols = grid[0].size();
    int maxArea = 0;

    function<int(int, int)> dfs = [&](int r, int c) -> int {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != 1)
            return 0;

        grid[r][c] = 0;  // Mark visited

        return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1);
    };

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 1) {
                maxArea = max(maxArea, dfs(r, c));
            }
        }
    }

    return maxArea;
}`,
      explanation: `C++ implementation using lambda function.

The pattern for grid DFS problems:
1. Check bounds first
2. Check if cell is valid (land, unvisited, etc.)
3. Mark visited
4. Recurse in all directions
5. Return appropriate value (count, boolean, etc.)

This problem modifies the input. If you can't modify, use a visited set:
unordered_set<int> visited;
// Use r * cols + c as unique key`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int maxAreaOfIsland(int[][] grid) {
    int rows = grid.length, cols = grid[0].length;
    int maxArea = 0;

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 1) {
                maxArea = Math.max(maxArea, dfs(grid, r, c));
            }
        }
    }

    return maxArea;
}

private int dfs(int[][] grid, int r, int c) {
    int rows = grid.length, cols = grid[0].length;

    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != 1)
        return 0;

    grid[r][c] = 0;

    return 1 + dfs(grid, r + 1, c) + dfs(grid, r - 1, c)
             + dfs(grid, r, c + 1) + dfs(grid, r, c - 1);
}`,
      explanation: `Java version with helper method.

Alternative: Iterative BFS approach
- Use a queue to store cells to visit
- For each cell, add to area count and enqueue neighbors
- Continue until queue is empty

Both approaches have the same complexity. DFS is generally cleaner for this type of problem.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Small grid example: [[1,1,0],[1,0,0],[0,0,1]]. max_area = 0.',
      state: { grid: '3x3', max_area: '0' },
    },
    {
      step: 2,
      description: 'Found 1 at (0,0). Start DFS.',
      state: { position: '(0,0)', action: 'start DFS' },
    },
    {
      step: 3,
      description: 'DFS: (0,0)=1, explores right (0,1)=1, explores down (1,0)=1. Total = 3.',
      state: { dfs_result: '3', cells: '(0,0),(0,1),(1,0)' },
    },
    {
      step: 4,
      description: 'max_area = max(0, 3) = 3.',
      state: { max_area: '3' },
    },
    {
      step: 5,
      description: 'Continue scanning. Found 1 at (2,2). DFS returns 1 (isolated cell).',
      state: { position: '(2,2)', dfs_result: '1' },
    },
    {
      step: 6,
      description: 'max_area = max(3, 1) = 3. Return 3.',
      state: { result: '3' },
    },
  ],
};
