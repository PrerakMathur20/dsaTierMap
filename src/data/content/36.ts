import type { ProblemContent } from '../types';

export const content36: ProblemContent = {
  statement: `You are given an m x n grid where each cell can have one of three values: 0 (empty cell), 1 (fresh orange), or 2 (rotten orange). Every minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten. Return the minimum number of minutes that must elapse until no cell has a fresh orange. If this is impossible, return -1.`,

  examples: [
    {
      input: 'grid = [[2,1,1],[1,1,0],[0,1,1]]',
      output: '4',
      explanation: 'Minute 1: oranges at (0,1) and (1,0) rot. Minute 2: (0,2) and (1,1) rot. Minute 3: (2,1) rots. Minute 4: (2,2) rots.',
    },
    {
      input: 'grid = [[2,1,1],[0,1,1],[1,0,1]]',
      output: '-1',
      explanation: 'The orange at bottom-left (2,0) can never be reached.',
    },
    {
      input: 'grid = [[0,2]]',
      output: '0',
      explanation: 'No fresh oranges exist, so 0 minutes needed.',
    },
  ],

  constraints: [
    'm == grid.length',
    'n == grid[i].length',
    '1 <= m, n <= 10',
    'grid[i][j] is 0, 1, or 2',
  ],

  hints: [
    'This is a multi-source BFS problem. Start BFS from ALL rotten oranges simultaneously.',
    'Each BFS level represents one minute passing.',
    'Count fresh oranges initially. Decrement as they rot.',
    'If fresh count > 0 after BFS completes, return -1.',
    'Track time by processing level-by-level (not cell-by-cell).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Simulate minute by minute, scanning entire grid each time.',
      timeComplexity: 'O((m * n)^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Works but inefficient for large grids.',
    },
    {
      name: 'Optimized',
      summary: 'Multi-source BFS starting from all rotten oranges. Process level by level to track time.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Optimal solution. Standard approach for "spreading" problems.',
    },
    {
      name: 'Best',
      summary: 'Same BFS approach. This is the canonical solution for this problem type.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Multi-source BFS is the pattern for simultaneous spreading from multiple sources.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import deque

def orangesRotting(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0

    # Initialize: find all rotten oranges and count fresh ones
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    # Edge case: no fresh oranges
    if fresh == 0:
        return 0

    directions = [(1, 0), (-1, 0), (0, 1), (0, -1)]
    minutes = 0

    # BFS level by level
    while queue and fresh > 0:
        minutes += 1

        # Process all oranges that rot in this minute
        for _ in range(len(queue)):
            r, c = queue.popleft()

            for dr, dc in directions:
                nr, nc = r + dr, c + dc

                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2  # Rot the orange
                    fresh -= 1
                    queue.append((nr, nc))

    return minutes if fresh == 0 else -1`,
      explanation: `Multi-source BFS: we start from ALL rotten oranges at once.

Key insight: BFS naturally explores in "waves". Each wave = one minute = one level of BFS.

Algorithm:
1. Find all initially rotten oranges (add to queue) and count fresh ones
2. BFS level-by-level (process all current queue items before moving to next level)
3. For each rotten orange, rot all adjacent fresh oranges
4. After BFS, if any fresh oranges remain, return -1

The "level-by-level" processing is crucial:
- We process len(queue) items before incrementing minutes
- This ensures all oranges that rot at minute X are processed together

Time: O(m*n) - each cell visited at most once
Space: O(m*n) - queue can hold all cells in worst case`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int orangesRotting(vector<vector<int>>& grid) {
    int rows = grid.size(), cols = grid[0].size();
    queue<pair<int, int>> q;
    int fresh = 0;

    // Initialize
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 2) {
                q.push({r, c});
            } else if (grid[r][c] == 1) {
                fresh++;
            }
        }
    }

    if (fresh == 0) return 0;

    int directions[4][2] = {{1,0}, {-1,0}, {0,1}, {0,-1}};
    int minutes = 0;

    while (!q.empty() && fresh > 0) {
        minutes++;
        int size = q.size();

        for (int i = 0; i < size; i++) {
            auto [r, c] = q.front();
            q.pop();

            for (auto& dir : directions) {
                int nr = r + dir[0], nc = c + dir[1];

                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    q.push({nr, nc});
                }
            }
        }
    }

    return fresh == 0 ? minutes : -1;
}`,
      explanation: `C++ implementation with structured bindings.

The pattern for "minimum time to spread" problems:
1. Multi-source BFS (start from all sources)
2. Level-by-level processing (each level = one time unit)
3. Track what needs to be reached (fresh count)
4. Return -1 if unreachable items remain

Similar problems:
- Walls and Gates (multi-source BFS from gates)
- 01 Matrix (multi-source BFS from 0s)
- Shortest Path in Binary Matrix`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int orangesRotting(int[][] grid) {
    int rows = grid.length, cols = grid[0].length;
    Queue<int[]> queue = new LinkedList<>();
    int fresh = 0;

    // Initialize
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 2) {
                queue.offer(new int[]{r, c});
            } else if (grid[r][c] == 1) {
                fresh++;
            }
        }
    }

    if (fresh == 0) return 0;

    int[][] directions = {{1,0}, {-1,0}, {0,1}, {0,-1}};
    int minutes = 0;

    while (!queue.isEmpty() && fresh > 0) {
        minutes++;
        int size = queue.size();

        for (int i = 0; i < size; i++) {
            int[] cell = queue.poll();
            int r = cell[0], c = cell[1];

            for (int[] dir : directions) {
                int nr = r + dir[0], nc = c + dir[1];

                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    queue.offer(new int[]{nr, nc});
                }
            }
        }
    }

    return fresh == 0 ? minutes : -1;
}`,
      explanation: `Java version using LinkedList as queue.

Important edge cases:
1. No fresh oranges initially -> return 0
2. Fresh oranges unreachable (isolated) -> return -1
3. All oranges already rotten -> return 0

Why BFS and not DFS?
- BFS naturally explores in waves (perfect for time-based spreading)
- DFS would require additional tracking to determine time
- Multi-source BFS is the standard pattern for this problem type`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'grid = [[2,1,1],[1,1,0],[0,1,1]]. Rotten at (0,0). Fresh count = 6.',
      state: { queue: '[(0,0)]', fresh: '6', minutes: '0' },
    },
    {
      step: 2,
      description: 'Minute 1: Process (0,0). Rot (0,1) and (1,0).',
      state: { queue: '[(0,1),(1,0)]', fresh: '4', minutes: '1' },
    },
    {
      step: 3,
      description: 'Minute 2: Process (0,1) and (1,0). Rot (0,2) and (1,1).',
      state: { queue: '[(0,2),(1,1)]', fresh: '2', minutes: '2' },
    },
    {
      step: 4,
      description: 'Minute 3: Process (0,2) and (1,1). Rot (2,1).',
      state: { queue: '[(2,1)]', fresh: '1', minutes: '3' },
    },
    {
      step: 5,
      description: 'Minute 4: Process (2,1). Rot (2,2).',
      state: { queue: '[(2,2)]', fresh: '0', minutes: '4' },
    },
    {
      step: 6,
      description: 'fresh == 0, return minutes = 4.',
      state: { result: '4' },
    },
  ],
};
