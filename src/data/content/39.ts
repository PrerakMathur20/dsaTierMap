import type { ProblemContent } from '../types';

export const content39: ProblemContent = {
  statement: `There is an m x n rectangular island that borders both the Pacific Ocean and Atlantic Ocean. The Pacific Ocean touches the island's left and top edges, and the Atlantic Ocean touches the island's right and bottom edges. The island receives a lot of rain, and water can flow to neighboring cells directly north, south, east, and west if the neighboring cell's height is less than or equal to the current cell's height. Return a 2D list of grid coordinates where water can flow to both the Pacific and Atlantic oceans.`,

  examples: [
    {
      input: `heights = [
  [1,2,2,3,5],
  [3,2,3,4,4],
  [2,4,5,3,1],
  [6,7,1,4,5],
  [5,1,1,2,4]
]`,
      output: '[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]',
      explanation: 'These cells can reach both oceans. For example, (2,2) with height 5 can flow down to Pacific (via left/top) and down to Atlantic (via right/bottom).',
    },
    {
      input: 'heights = [[1]]',
      output: '[[0,0]]',
      explanation: 'Single cell touches both oceans.',
    },
  ],

  constraints: [
    'm == heights.length',
    'n == heights[r].length',
    '1 <= m, n <= 200',
    '0 <= heights[r][c] <= 10^5',
  ],

  hints: [
    'Instead of checking where water from each cell can flow, think in reverse.',
    'Start DFS/BFS from ocean borders and mark cells that can reach each ocean.',
    'Water flows FROM a cell TO the ocean, but we search FROM ocean TO cells (going uphill).',
    'For Pacific: start from top row and left column.',
    'For Atlantic: start from bottom row and right column.',
    'Answer is intersection of cells reachable from both oceans.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'DFS from every cell to check if it can reach both oceans.',
      timeComplexity: 'O((m * n)^2)',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Works but inefficient.',
    },
    {
      name: 'Optimized',
      summary: 'Reverse thinking: DFS/BFS from ocean borders going uphill. Find intersection.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Optimal solution. Classic "reverse flow" technique.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Multi-source DFS from each ocean, then intersect reachable sets.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Standard solution for flow/reachability problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def pacificAtlantic(heights: list[list[int]]) -> list[list[int]]:
    if not heights:
        return []

    rows, cols = len(heights), len(heights[0])
    pacific = set()
    atlantic = set()

    def dfs(r: int, c: int, reachable: set, prev_height: int) -> None:
        if (r < 0 or r >= rows or c < 0 or c >= cols or
            (r, c) in reachable or heights[r][c] < prev_height):
            return

        reachable.add((r, c))

        dfs(r + 1, c, reachable, heights[r][c])
        dfs(r - 1, c, reachable, heights[r][c])
        dfs(r, c + 1, reachable, heights[r][c])
        dfs(r, c - 1, reachable, heights[r][c])

    # DFS from Pacific borders (top row and left column)
    for c in range(cols):
        dfs(0, c, pacific, 0)  # Top row
    for r in range(rows):
        dfs(r, 0, pacific, 0)  # Left column

    # DFS from Atlantic borders (bottom row and right column)
    for c in range(cols):
        dfs(rows - 1, c, atlantic, 0)  # Bottom row
    for r in range(rows):
        dfs(r, cols - 1, atlantic, 0)  # Right column

    # Return intersection
    return [[r, c] for r, c in pacific & atlantic]`,
      explanation: `Reverse flow approach:

Instead of asking "can water from (r,c) reach both oceans?", we ask "can both oceans reach (r,c)?"

We search in reverse direction:
- Normal: water flows from high to low (downhill)
- Reversed: we search from low to high (uphill from ocean)

Algorithm:
1. DFS from all Pacific border cells, marking reachable cells (going uphill)
2. DFS from all Atlantic border cells, marking reachable cells
3. Answer = cells in both sets

Why this works:
- If ocean can reach cell X going uphill, then water from X can reach ocean going downhill
- Cells in both sets can reach both oceans

Time: O(m*n) - each cell visited at most twice (once per ocean)
Space: O(m*n) - two visited sets`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {
    int rows = heights.size(), cols = heights[0].size();
    vector<vector<bool>> pacific(rows, vector<bool>(cols, false));
    vector<vector<bool>> atlantic(rows, vector<bool>(cols, false));

    function<void(int, int, vector<vector<bool>>&)> dfs =
        [&](int r, int c, vector<vector<bool>>& reachable) {
        reachable[r][c] = true;

        int dirs[4][2] = {{1,0}, {-1,0}, {0,1}, {0,-1}};
        for (auto& dir : dirs) {
            int nr = r + dir[0], nc = c + dir[1];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
                !reachable[nr][nc] && heights[nr][nc] >= heights[r][c]) {
                dfs(nr, nc, reachable);
            }
        }
    };

    // DFS from Pacific borders
    for (int c = 0; c < cols; c++) dfs(0, c, pacific);
    for (int r = 0; r < rows; r++) dfs(r, 0, pacific);

    // DFS from Atlantic borders
    for (int c = 0; c < cols; c++) dfs(rows - 1, c, atlantic);
    for (int r = 0; r < rows; r++) dfs(r, cols - 1, atlantic);

    // Find intersection
    vector<vector<int>> result;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.push_back({r, c});
            }
        }
    }

    return result;
}`,
      explanation: `C++ implementation using 2D boolean arrays for reachability.

Key condition: heights[nr][nc] >= heights[r][c]
- We can go to a neighbor if it's >= current height
- This is the REVERSE of water flow (uphill instead of downhill)

Memory optimization: Could use bit manipulation to store both Pacific and Atlantic reachability in same array, but clarity is preferred.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public List<List<Integer>> pacificAtlantic(int[][] heights) {
    int rows = heights.length, cols = heights[0].length;
    boolean[][] pacific = new boolean[rows][cols];
    boolean[][] atlantic = new boolean[rows][cols];

    // DFS from Pacific borders
    for (int c = 0; c < cols; c++) dfs(heights, 0, c, pacific, 0);
    for (int r = 0; r < rows; r++) dfs(heights, r, 0, pacific, 0);

    // DFS from Atlantic borders
    for (int c = 0; c < cols; c++) dfs(heights, rows - 1, c, atlantic, 0);
    for (int r = 0; r < rows; r++) dfs(heights, r, cols - 1, atlantic, 0);

    // Find intersection
    List<List<Integer>> result = new ArrayList<>();
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.add(Arrays.asList(r, c));
            }
        }
    }

    return result;
}

private void dfs(int[][] heights, int r, int c, boolean[][] reachable, int prevHeight) {
    int rows = heights.length, cols = heights[0].length;

    if (r < 0 || r >= rows || c < 0 || c >= cols ||
        reachable[r][c] || heights[r][c] < prevHeight) {
        return;
    }

    reachable[r][c] = true;

    dfs(heights, r + 1, c, reachable, heights[r][c]);
    dfs(heights, r - 1, c, reachable, heights[r][c]);
    dfs(heights, r, c + 1, reachable, heights[r][c]);
    dfs(heights, r, c - 1, reachable, heights[r][c]);
}`,
      explanation: `Java version with helper DFS method.

This "reverse flow" pattern appears in many problems:
1. Start from destinations instead of sources
2. Reverse the search direction/condition
3. Often converts O(n^2) to O(n) by avoiding redundant work

Similar problems:
- Surrounded Regions (flood fill from borders)
- Walls and Gates (BFS from gates)
- Trapping Rain Water II (multi-source BFS)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: '3x3 grid. Pacific touches top and left. Atlantic touches bottom and right.',
      state: { grid: '[[1,2,3],[4,5,6],[7,8,9]]' },
    },
    {
      step: 2,
      description: 'DFS from Pacific border (top row: 0,0 0,1 0,2 and left col: 1,0 2,0).',
      state: { pacific: 'starting from borders' },
    },
    {
      step: 3,
      description: 'Pacific can reach cells going uphill. Mark reachable cells.',
      state: { pacific_reachable: 'all cells (heights increase right/down)' },
    },
    {
      step: 4,
      description: 'DFS from Atlantic border (bottom row and right col).',
      state: { atlantic: 'starting from borders' },
    },
    {
      step: 5,
      description: 'Atlantic reachable cells marked.',
      state: { atlantic_reachable: 'all cells' },
    },
    {
      step: 6,
      description: 'Intersection = cells in both. Return all cells in this grid.',
      state: { result: '[[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]]' },
    },
  ],
};
