import type { ProblemContent } from '../types';

export const content34: ProblemContent = {
  statement: `Given an m x n 2D binary grid which represents a map of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are surrounded by water.`,

  examples: [
    {
      input: `grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]`,
      output: '1',
      explanation: 'All the 1s are connected, forming one island.',
    },
    {
      input: `grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]`,
      output: '3',
      explanation: 'There are three separate groups of connected 1s.',
    },
  ],

  constraints: [
    'm == grid.length',
    'n == grid[i].length',
    '1 <= m, n <= 300',
    'grid[i][j] is \'0\' or \'1\'',
  ],

  hints: [
    'Iterate through the grid and start a search (DFS/BFS) from each unvisited land cell.',
    'When you find a "1", increment island count and explore all connected "1"s.',
    'Mark visited cells to avoid counting them again (either modify grid or use a visited set).',
    'DFS is often simpler to implement; BFS works equally well.',
    'Each DFS/BFS call explores one complete island.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'No real brute force exists; DFS/BFS is the natural approach.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'This is already the standard approach.',
    },
    {
      name: 'Optimized',
      summary: 'DFS/BFS from each unvisited land cell. Mark cells as visited by changing "1" to "0" or using a visited set.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n) for recursion stack / queue',
      whenToUse: 'Standard solution for connected components problems.',
    },
    {
      name: 'Best',
      summary: 'Union-Find can also solve this, but DFS/BFS is simpler and equally efficient for this problem.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'DFS is preferred for simplicity. Union-Find is useful when you need to answer dynamic connectivity queries.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def numIslands(grid: list[list[str]]) -> int:
    if not grid:
        return 0

    rows, cols = len(grid), len(grid[0])
    islands = 0

    def dfs(r: int, c: int) -> None:
        # Check bounds and if current cell is land
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != '1':
            return

        # Mark as visited by sinking the island
        grid[r][c] = '0'

        # Explore all 4 directions
        dfs(r + 1, c)
        dfs(r - 1, c)
        dfs(r, c + 1)
        dfs(r, c - 1)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                islands += 1
                dfs(r, c)  # Sink the entire island

    return islands`,
      explanation: `We iterate through every cell. When we find an unvisited land cell ('1'), we've found a new island.

We then use DFS to "sink" the entire island by marking all connected '1's as '0'. This prevents counting the same island multiple times.

The DFS explores all 4 directions (up, down, left, right) and stops when:
1. Out of bounds
2. Hit water ('0')
3. Already visited (also '0')

Time: O(m*n) - we visit each cell at most twice (once in the main loop, once in DFS)
Space: O(m*n) - worst case recursion depth when the entire grid is one island`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int numIslands(vector<vector<char>>& grid) {
    if (grid.empty()) return 0;

    int rows = grid.size(), cols = grid[0].size();
    int islands = 0;

    function<void(int, int)> dfs = [&](int r, int c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1')
            return;

        grid[r][c] = '0';  // Mark visited

        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    };

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == '1') {
                islands++;
                dfs(r, c);
            }
        }
    }

    return islands;
}`,
      explanation: `C++ implementation using a lambda function for DFS.

The key insight is that we modify the input grid to track visited cells. If you can't modify the input, use a separate visited set.

Alternative: BFS approach using a queue:
- When finding '1', add to queue and mark visited
- Process queue, adding all unvisited neighboring '1's
- Both have the same time/space complexity`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int numIslands(char[][] grid) {
    if (grid == null || grid.length == 0) return 0;

    int rows = grid.length, cols = grid[0].length;
    int islands = 0;

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == '1') {
                islands++;
                dfs(grid, r, c);
            }
        }
    }

    return islands;
}

private void dfs(char[][] grid, int r, int c) {
    int rows = grid.length, cols = grid[0].length;

    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1')
        return;

    grid[r][c] = '0';

    dfs(grid, r + 1, c);
    dfs(grid, r - 1, c);
    dfs(grid, r, c + 1);
    dfs(grid, r, c - 1);
}`,
      explanation: `Java version with a separate DFS helper method.

This problem is the foundation for many grid-based graph problems:
- Max Area of Island (return max size instead of count)
- Surrounded Regions (flood fill from borders)
- Pacific Atlantic Water Flow (DFS from oceans)

The pattern: iterate grid, DFS/BFS from starting points, track visited state.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Grid with 3 islands. Start scanning from (0,0).',
      state: { grid: '3x5 with islands at top-left, middle, bottom-right', islands: '0' },
    },
    {
      step: 2,
      description: 'Found "1" at (0,0). Increment islands=1. Start DFS.',
      state: { position: '(0,0)', islands: '1', action: 'start DFS' },
    },
    {
      step: 3,
      description: 'DFS sinks (0,0), (0,1), (1,0), (1,1). All connected 1s become 0s.',
      state: { sunk: '(0,0),(0,1),(1,0),(1,1)', islands: '1' },
    },
    {
      step: 4,
      description: 'Continue scanning. Found "1" at (2,2). Increment islands=2. DFS sinks it.',
      state: { position: '(2,2)', islands: '2', sunk: '(2,2)' },
    },
    {
      step: 5,
      description: 'Found "1" at (3,3). Increment islands=3. DFS sinks (3,3) and (3,4).',
      state: { position: '(3,3)', islands: '3', sunk: '(3,3),(3,4)' },
    },
    {
      step: 6,
      description: 'Scan complete. Return islands = 3.',
      state: { result: '3' },
    },
  ],
};
