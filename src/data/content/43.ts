import type { ProblemContent } from '../types';

export const content43: ProblemContent = {
  statement: `You are given an m x n integer matrix heights representing the height of each cell. You want to travel from the top-left cell (0, 0) to the bottom-right cell (m-1, n-1). You can move up, down, left, or right. The effort of a path is the maximum absolute difference in heights between two consecutive cells of the path. Return the minimum effort required to travel from the top-left to the bottom-right cell.`,

  examples: [
    {
      input: 'heights = [[1,2,2],[3,8,2],[5,3,5]]',
      output: '2',
      explanation: 'Path [1,2,2,2,5] has max difference 2 (between 3 and 5 at end). Path [1,3,5,3,5] has max diff 2.',
    },
    {
      input: 'heights = [[1,2,3],[3,8,4],[5,3,5]]',
      output: '1',
      explanation: 'Path [1,2,3,4,5] has consecutive differences of 1.',
    },
    {
      input: 'heights = [[1,2,1,1,1],[1,2,1,2,1],[1,2,1,2,1],[1,2,1,2,1],[1,1,1,2,1]]',
      output: '0',
      explanation: 'Path exists using only cells with value 1.',
    },
  ],

  constraints: [
    'rows == heights.length',
    'columns == heights[i].length',
    '1 <= rows, columns <= 100',
    '1 <= heights[i][j] <= 10^6',
  ],

  hints: [
    'This is a shortest path problem where "distance" is the max edge weight on the path.',
    'Modified Dijkstra: track minimum "max effort" to reach each cell.',
    'When relaxing an edge, new effort = max(current effort, edge weight).',
    'Alternative: Binary search on answer + BFS/DFS to check if path exists.',
    'Union-Find with sorted edges also works (like Kruskal\'s MST).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all paths, track minimum of maximum efforts.',
      timeComplexity: 'O(4^(m*n))',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Not practical.',
    },
    {
      name: 'Optimized',
      summary: 'Modified Dijkstra: minimize maximum edge weight on path.',
      timeComplexity: 'O(m * n * log(m * n))',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Optimal solution using Dijkstra variant.',
    },
    {
      name: 'Best',
      summary: 'Binary search + BFS/DFS or Union-Find with sorted edges. Similar complexity.',
      timeComplexity: 'O(m * n * log(max_height))',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Binary search is intuitive; Union-Find is elegant.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `import heapq

def minimumEffortPath(heights: list[list[int]]) -> int:
    rows, cols = len(heights), len(heights[0])

    # effort[r][c] = minimum effort to reach (r, c)
    effort = [[float('inf')] * cols for _ in range(rows)]
    effort[0][0] = 0

    # Min-heap: (effort, row, col)
    heap = [(0, 0, 0)]
    directions = [(0, 1), (0, -1), (1, 0), (-1, 0)]

    while heap:
        curr_effort, r, c = heapq.heappop(heap)

        # Skip if we've found a better path
        if curr_effort > effort[r][c]:
            continue

        # Reached destination
        if r == rows - 1 and c == cols - 1:
            return curr_effort

        for dr, dc in directions:
            nr, nc = r + dr, c + dc

            if 0 <= nr < rows and 0 <= nc < cols:
                # Effort to reach neighbor = max(current effort, edge weight)
                edge = abs(heights[nr][nc] - heights[r][c])
                new_effort = max(curr_effort, edge)

                if new_effort < effort[nr][nc]:
                    effort[nr][nc] = new_effort
                    heapq.heappush(heap, (new_effort, nr, nc))

    return effort[rows - 1][cols - 1]`,
      explanation: `Modified Dijkstra for "minimax" path problem.

Key difference from standard Dijkstra:
- Standard: new_dist = curr_dist + edge_weight
- This problem: new_effort = max(curr_effort, edge_weight)

We're minimizing the maximum edge weight along the path.

Why Dijkstra works here:
- Effort values are monotonically non-decreasing (max can only increase)
- When we pop a cell, its effort is optimal (no better path exists)
- Greedy choice: always expand the path with minimum current effort

Time: O(m*n * log(m*n)) - each cell processed once, heap ops are log(m*n)
Space: O(m*n) for effort array and heap`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int minimumEffortPath(vector<vector<int>>& heights) {
    int rows = heights.size(), cols = heights[0].size();
    vector<vector<int>> effort(rows, vector<int>(cols, INT_MAX));
    effort[0][0] = 0;

    // Min-heap: (effort, row, col)
    priority_queue<tuple<int,int,int>, vector<tuple<int,int,int>>, greater<>> pq;
    pq.push({0, 0, 0});

    int dirs[4][2] = {{0,1}, {0,-1}, {1,0}, {-1,0}};

    while (!pq.empty()) {
        auto [currEffort, r, c] = pq.top();
        pq.pop();

        if (currEffort > effort[r][c]) continue;

        if (r == rows - 1 && c == cols - 1) return currEffort;

        for (auto& dir : dirs) {
            int nr = r + dir[0], nc = c + dir[1];

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                int edge = abs(heights[nr][nc] - heights[r][c]);
                int newEffort = max(currEffort, edge);

                if (newEffort < effort[nr][nc]) {
                    effort[nr][nc] = newEffort;
                    pq.push({newEffort, nr, nc});
                }
            }
        }
    }

    return effort[rows - 1][cols - 1];
}`,
      explanation: `C++ implementation using tuple for heap entries.

Alternative approach - Binary Search + BFS:
1. Binary search on the answer (effort value)
2. For each candidate effort, BFS to check if path exists using only edges <= effort
3. Find minimum effort where path exists

This works because:
- If effort X works, any effort > X also works (monotonic)
- Binary search finds the minimum working effort`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public int minimumEffortPath(int[][] heights) {
    int rows = heights.length, cols = heights[0].length;

    // Binary search on effort
    int left = 0, right = 1_000_000;

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (canReach(heights, mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}

private boolean canReach(int[][] heights, int maxEffort) {
    int rows = heights.length, cols = heights[0].length;
    boolean[][] visited = new boolean[rows][cols];

    Queue<int[]> queue = new LinkedList<>();
    queue.offer(new int[]{0, 0});
    visited[0][0] = true;

    int[][] dirs = {{0,1}, {0,-1}, {1,0}, {-1,0}};

    while (!queue.isEmpty()) {
        int[] curr = queue.poll();
        int r = curr[0], c = curr[1];

        if (r == rows - 1 && c == cols - 1) return true;

        for (int[] dir : dirs) {
            int nr = r + dir[0], nc = c + dir[1];

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc]) {
                int effort = Math.abs(heights[nr][nc] - heights[r][c]);

                if (effort <= maxEffort) {
                    visited[nr][nc] = true;
                    queue.offer(new int[]{nr, nc});
                }
            }
        }
    }

    return false;
}`,
      explanation: `Binary search + BFS approach.

Algorithm:
1. Binary search on effort from 0 to max possible (10^6)
2. For each candidate effort, use BFS to check if (0,0) can reach (m-1,n-1)
3. Only traverse edges with absolute difference <= candidate effort

Time: O(m*n * log(max_height))
- Binary search: O(log(max_height)) iterations
- Each BFS: O(m*n)

This approach is intuitive:
- "Can I reach destination if max allowed effort is X?"
- Find minimum X where answer is yes`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'heights = [[1,2,2],[3,8,2],[5,3,5]]. Start at (0,0) with effort 0.',
      state: { heap: '[(0,0,0)]', effort: '[[0,inf,inf],[inf,inf,inf],[inf,inf,inf]]' },
    },
    {
      step: 2,
      description: 'Pop (0,0,0). Neighbors: (0,1) edge=1, (1,0) edge=2.',
      state: { heap: '[(1,0,1),(2,1,0)]', effort: '[[0,1,inf],[2,inf,inf],[inf,inf,inf]]' },
    },
    {
      step: 3,
      description: 'Pop (1,0,1). At (0,1). Neighbors: (0,2) edge=0, (1,1) edge=6.',
      state: { heap: '[(1,0,2),(2,1,0),(6,1,1)]', effort: '[[0,1,1],[2,6,inf],[inf,inf,inf]]' },
    },
    {
      step: 4,
      description: 'Pop (1,0,2). At (0,2). Neighbor (1,2) edge=0. new_effort=max(1,0)=1.',
      state: { heap: '[(1,1,2),(2,1,0),(6,1,1)]', effort: '[[0,1,1],[2,6,1],[inf,inf,inf]]' },
    },
    {
      step: 5,
      description: 'Pop (1,1,2). At (1,2). Neighbor (2,2) edge=3. new_effort=max(1,3)=3.',
      state: { heap: '[(2,1,0),(3,2,2),(6,1,1)]', effort: '[[0,1,1],[2,6,1],[inf,inf,3]]' },
    },
    {
      step: 6,
      description: 'Eventually reach (2,2) with effort 2. Return 2.',
      state: { result: '2' },
    },
  ],
};
