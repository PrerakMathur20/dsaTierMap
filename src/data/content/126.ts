import type { ProblemContent } from '../types';

export const content126: ProblemContent = {
  statement: `There are n people in a social group labeled from 0 to n - 1. You are given an array logs where logs[i] = [timestampi, xi, yi] indicates that xi and yi will be friends at the time timestampi. Friendship is symmetric. That means if a is friends with b, then b is friends with a. Also, person a is acquainted with a person b if a is friends with b, or a is a friend of someone acquainted with b. Return the earliest time for which every person became acquainted with every other person. If there is no such earliest time, return -1.`,

  examples: [
    {
      input: 'logs = [[20190101,0,1],[20190104,3,4],[20190107,2,3],[20190211,1,5],[20190224,2,4],[20190301,0,3],[20190312,1,2],[20190922,4,5]], n = 6',
      output: '20190301',
      explanation: 'At time 20190301, everyone is acquainted.',
    },
    {
      input: 'logs = [[0,2,0],[1,0,1],[3,0,3],[4,1,2],[7,3,1]], n = 4',
      output: '3',
      explanation: 'At time 3, all 4 people are connected.',
    },
  ],

  constraints: [
    '2 <= n <= 100',
    '1 <= logs.length <= 10^4',
    'logs[i].length == 3',
    '0 <= timestampi <= 10^9',
    '0 <= xi, yi <= n - 1',
    'xi != yi',
    'All timestamps are unique',
    'All pairs (xi, yi) are unique',
  ],

  hints: [
    'Sort logs by timestamp.',
    'Process friendships in chronological order.',
    'Use Union-Find to track components.',
    'When components reduce to 1, everyone is connected.',
    'Return timestamp when this happens.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'After each log, check if all connected via BFS.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Union-Find tracking component count.',
      timeComplexity: 'O(m log m + m * α(n))',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same Union-Find approach. Clean implementation.',
      timeComplexity: 'O(m log m)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def earliestAcq(logs: list[list[int]], n: int) -> int:
    parent = list(range(n))
    rank = [0] * n
    components = n

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    def union(x, y):
        nonlocal components
        px, py = find(x), find(y)
        if px == py:
            return False

        if rank[px] < rank[py]:
            px, py = py, px
        parent[py] = px
        if rank[px] == rank[py]:
            rank[px] += 1

        components -= 1
        return True

    # Sort by timestamp
    logs.sort(key=lambda x: x[0])

    for timestamp, x, y in logs:
        union(x, y)
        if components == 1:
            return timestamp

    return -1`,
      explanation: `Union-Find with component counting.

Key insight: Everyone is acquainted when there's exactly
1 connected component.

Algorithm:
1. Sort logs by timestamp (chronological order)
2. Process each friendship:
   - Union the two people
   - If union successful, decrement component count
3. When components == 1, return current timestamp
4. If never reaches 1, return -1

Why sort first?
- We want the EARLIEST time everyone is connected
- Must process in chronological order

Tracking components:
- Start with n components (each person alone)
- Each successful union reduces by 1
- Stop when components == 1

Time: O(m log m) for sort, O(m * α(n)) for unions
Space: O(n) for Union-Find`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class Solution {
    vector<int> parent, rank_;
    int components;

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    bool unite(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return false;

        if (rank_[px] < rank_[py]) swap(px, py);
        parent[py] = px;
        if (rank_[px] == rank_[py]) rank_[px]++;

        components--;
        return true;
    }

public:
    int earliestAcq(vector<vector<int>>& logs, int n) {
        parent.resize(n);
        rank_.resize(n, 0);
        iota(parent.begin(), parent.end(), 0);
        components = n;

        sort(logs.begin(), logs.end());

        for (auto& log : logs) {
            unite(log[1], log[2]);
            if (components == 1) {
                return log[0];
            }
        }

        return -1;
    }
};`,
      explanation: `C++ implementation.

Default sort on vector<vector<int>> sorts by first element
(timestamp), which is exactly what we need.

This problem models real scenarios:
- Social network growth
- Communication network establishment
- Disease spread tracking

The "earliest time everyone connected" pattern
appears in network analysis and epidemiology.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    private int[] parent, rank;
    private int components;

    public int earliestAcq(int[][] logs, int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }
        components = n;

        // Sort by timestamp
        Arrays.sort(logs, (a, b) -> a[0] - b[0]);

        for (int[] log : logs) {
            union(log[1], log[2]);
            if (components == 1) {
                return log[0];
            }
        }

        return -1;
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
        components--;
    }
}`,
      explanation: `Java implementation.

The component counting technique is useful for:
- Number of connected components
- When all nodes become connected
- Minimum spanning tree (Kruskal's)

This problem demonstrates Union-Find's strength:
- Efficient incremental connectivity updates
- Easy component counting
- Works well with chronological processing

The -1 return handles the case where the logs
don't contain enough edges to connect everyone.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'n=4, sorted logs: [[0,2,0],[1,0,1],[3,0,3],[4,1,2],...]. components=4.',
      state: { parent: '[0,1,2,3]', components: '4' },
    },
    {
      step: 2,
      description: 'Time 0: Union(2,0). components=3.',
      state: { parent: '[0,1,0,3]', components: '3' },
    },
    {
      step: 3,
      description: 'Time 1: Union(0,1). components=2.',
      state: { parent: '[0,0,0,3]', components: '2' },
    },
    {
      step: 4,
      description: 'Time 3: Union(0,3). components=1. Return 3!',
      state: { parent: '[0,0,0,0]', components: '1', result: '3' },
    },
  ],
};
