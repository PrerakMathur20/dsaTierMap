import type { ProblemContent } from '../types';

export const content123: ProblemContent = {
  statement: `Given a 2D grid map of '1's (land) and '0's (water), count the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are surrounded by water. Solve this using Union-Find instead of DFS/BFS.`,

  examples: [
    {
      input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]',
      output: '1',
      explanation: 'One connected island.',
    },
    {
      input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]',
      output: '3',
      explanation: 'Three separate islands.',
    },
  ],

  constraints: [
    'm == grid.length',
    'n == grid[i].length',
    '1 <= m, n <= 300',
    'grid[i][j] is \'0\' or \'1\'',
  ],

  hints: [
    'Flatten 2D coordinates to 1D index: i*cols + j.',
    'Initially, each land cell is its own island.',
    'For each land cell, union with adjacent land cells.',
    'Count unique roots among land cells.',
    'Union-Find is good alternative to DFS for this problem.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'DFS/BFS from each unvisited land cell.',
      timeComplexity: 'O(m*n)',
      spaceComplexity: 'O(m*n)',
      whenToUse: 'Standard graph traversal approach.',
    },
    {
      name: 'Optimized',
      summary: 'Union-Find with 2D to 1D mapping.',
      timeComplexity: 'O(m*n * α(m*n))',
      spaceComplexity: 'O(m*n)',
      whenToUse: 'When Union-Find is preferred or required.',
    },
    {
      name: 'Best',
      summary: 'Both approaches are O(m*n). Union-Find useful for dynamic updates.',
      timeComplexity: 'O(m*n)',
      spaceComplexity: 'O(m*n)',
      whenToUse: 'Choose based on follow-up requirements.',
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
    parent = {}
    rank = {}

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    def union(x, y):
        px, py = find(x), find(y)
        if px == py:
            return

        if rank[px] < rank[py]:
            px, py = py, px
        parent[py] = px
        if rank[px] == rank[py]:
            rank[px] += 1

    # Initialize: each land cell is its own component
    for i in range(rows):
        for j in range(cols):
            if grid[i][j] == '1':
                idx = i * cols + j
                parent[idx] = idx
                rank[idx] = 0

    # Union adjacent land cells
    directions = [(0, 1), (1, 0)]  # Only right and down to avoid duplicates
    for i in range(rows):
        for j in range(cols):
            if grid[i][j] == '1':
                idx = i * cols + j
                for di, dj in directions:
                    ni, nj = i + di, j + dj
                    if 0 <= ni < rows and 0 <= nj < cols and grid[ni][nj] == '1':
                        union(idx, ni * cols + nj)

    # Count unique roots
    return len(set(find(idx) for idx in parent))`,
      explanation: `Union-Find approach for Number of Islands.

2D to 1D mapping: cell (i, j) -> index i * cols + j

Initialization:
- For each land cell, create its own component
- Use dict instead of array (sparse representation)

Union phase:
- For each land cell, union with adjacent land cells
- Only check right and down to avoid duplicate unions

Count phase:
- Find root of each land cell
- Count unique roots = number of islands

Why Union-Find for this problem?
- Same complexity as DFS
- Better for dynamic updates (adding/removing land)
- Demonstrates versatility of Union-Find

Time: O(m*n * α(m*n)) ≈ O(m*n)
Space: O(m*n) for parent/rank of land cells`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class Solution {
    vector<int> parent, rank_;

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    void unite(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return;

        if (rank_[px] < rank_[py]) swap(px, py);
        parent[py] = px;
        if (rank_[px] == rank_[py]) rank_[px]++;
    }

public:
    int numIslands(vector<vector<char>>& grid) {
        int rows = grid.size(), cols = grid[0].size();
        int total = rows * cols;

        parent.resize(total);
        rank_.resize(total, 0);
        iota(parent.begin(), parent.end(), 0);

        int count = 0;
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (grid[i][j] == '1') count++;
            }
        }

        int dirs[] = {0, 1, 0};
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (grid[i][j] == '1') {
                    int idx = i * cols + j;
                    for (int d = 0; d < 2; d++) {
                        int ni = i + dirs[d], nj = j + dirs[d + 1];
                        if (ni < rows && nj < cols && grid[ni][nj] == '1') {
                            int nidx = ni * cols + nj;
                            if (find(idx) != find(nidx)) {
                                unite(idx, nidx);
                                count--;
                            }
                        }
                    }
                }
            }
        }

        return count;
    }
};`,
      explanation: `C++ implementation with count tracking.

Alternative counting method:
- Start with count = number of land cells
- Each successful union decreases count by 1
- Final count = number of islands

iota() initializes parent[i] = i.

This avoids the final "count unique roots" pass.

Comparison with DFS:
- DFS: simpler, fewer data structures
- Union-Find: better for streaming/dynamic scenarios
- Same asymptotic complexity`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    private int[] parent, rank;
    private int count;

    public int numIslands(char[][] grid) {
        int rows = grid.length, cols = grid[0].length;
        parent = new int[rows * cols];
        rank = new int[rows * cols];
        count = 0;

        // Initialize
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (grid[i][j] == '1') {
                    int idx = i * cols + j;
                    parent[idx] = idx;
                    count++;
                }
            }
        }

        // Union adjacent land cells
        int[][] dirs = {{0, 1}, {1, 0}};
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (grid[i][j] == '1') {
                    int idx = i * cols + j;
                    for (int[] d : dirs) {
                        int ni = i + d[0], nj = j + d[1];
                        if (ni < rows && nj < cols && grid[ni][nj] == '1') {
                            union(idx, ni * cols + nj);
                        }
                    }
                }
            }
        }

        return count;
    }

    private int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    private void union(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return;

        if (rank[px] < rank[py]) {
            parent[px] = py;
        } else if (rank[px] > rank[py]) {
            parent[py] = px;
        } else {
            parent[py] = px;
            rank[px]++;
        }
        count--;
    }
}`,
      explanation: `Java implementation with instance variable count.

Track count as instance variable:
- Increment for each land cell in initialization
- Decrement for each successful union
- Return count directly

This is cleaner than post-processing to count roots.

When to prefer Union-Find over DFS:
1. Need to answer connectivity queries later
2. Dynamic graph (edges added/removed)
3. Already have Union-Find infrastructure
4. Problem explicitly asks for Union-Find`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Grid: [["1","1"],["0","1"]]. Init land cells.',
      state: { parent: '{0:0, 1:1, 3:3}', count: '3' },
    },
    {
      step: 2,
      description: 'Cell (0,0)=1. Check right (0,1)=1. Union(0,1).',
      state: { parent: '{0:0, 1:0, 3:3}', count: '2' },
    },
    {
      step: 3,
      description: 'Cell (0,0). Check down (1,0)=0. Skip.',
      state: { parent: '{0:0, 1:0, 3:3}', count: '2' },
    },
    {
      step: 4,
      description: 'Cell (0,1)=1. Check right: out of bounds. Check down (1,1)=1. Union(1,3).',
      state: { parent: '{0:0, 1:0, 3:0}', count: '1' },
    },
    {
      step: 5,
      description: 'Done. Return count = 1.',
      state: { result: '1' },
    },
  ],
};
