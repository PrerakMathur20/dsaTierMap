import type { ProblemContent } from '../types';

export const content122: ProblemContent = {
  statement: `In this problem, a tree is an undirected graph that is connected and has no cycles. You are given a graph that started as a tree with n nodes labeled from 1 to n, with one additional edge added. The added edge has two different vertices chosen from 1 to n, and was not an edge that already existed. The graph is represented as an array edges of length n where edges[i] = [ai, bi] indicates that there is an edge between nodes ai and bi in the graph. Return an edge that can be removed so that the resulting graph is a tree of n nodes. If there are multiple answers, return the answer that occurs last in the input.`,

  examples: [
    {
      input: 'edges = [[1,2],[1,3],[2,3]]',
      output: '[2,3]',
      explanation: 'Removing [2,3] makes it a valid tree.',
    },
    {
      input: 'edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]',
      output: '[1,4]',
      explanation: 'Removing [1,4] breaks the cycle.',
    },
  ],

  constraints: [
    'n == edges.length',
    '3 <= n <= 1000',
    'edges[i].length == 2',
    '1 <= ai < bi <= n',
    'ai != bi',
    'No repeated edges',
    'Given graph is connected',
  ],

  hints: [
    'An edge creates a cycle if both endpoints are already connected.',
    'Use Union-Find to detect when an edge connects already-connected nodes.',
    'That edge is the redundant one.',
    'Process edges in order, return the one that causes a cycle.',
    'First redundant edge (in input order) is the answer.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try removing each edge, check if still a tree.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Union-Find to detect cycle-forming edge.',
      timeComplexity: 'O(n * α(n))',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same Union-Find approach. Clean implementation.',
      timeComplexity: 'O(n * α(n)) ≈ O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def findRedundantConnection(edges: list[list[int]]) -> list[int]:
    n = len(edges)
    parent = list(range(n + 1))  # 1-indexed
    rank = [0] * (n + 1)

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    def union(x, y):
        px, py = find(x), find(y)
        if px == py:
            return False  # Already connected - found cycle!

        if rank[px] < rank[py]:
            px, py = py, px
        parent[py] = px
        if rank[px] == rank[py]:
            rank[px] += 1
        return True

    for a, b in edges:
        if not union(a, b):
            return [a, b]  # This edge creates a cycle

    return []  # Should never reach here`,
      explanation: `Union-Find to detect redundant edge.

Key insight: An edge creates a cycle if both endpoints
are already in the same component.

Process edges in order:
- For each edge [a, b]:
  - If find(a) == find(b): they're already connected
  - This edge is redundant (creates cycle)
  - Return it

Why "last in input" is handled:
- We return the FIRST edge that fails union
- But the graph started as a tree + 1 edge
- The cycle-forming edge is the last one that completes the cycle
- Processing in order gives us the correct answer

Example: [[1,2],[1,3],[2,3]]
- Union(1,2): ok, parent[2]=1
- Union(1,3): ok, parent[3]=1
- Union(2,3): find(2)=1, find(3)=1, same! Return [2,3]

Time: O(n * α(n)) ≈ O(n)
Space: O(n)`,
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

    bool unite(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return false;

        if (rank_[px] < rank_[py]) swap(px, py);
        parent[py] = px;
        if (rank_[px] == rank_[py]) rank_[px]++;
        return true;
    }

public:
    vector<int> findRedundantConnection(vector<vector<int>>& edges) {
        int n = edges.size();
        parent.resize(n + 1);
        rank_.resize(n + 1, 0);

        for (int i = 0; i <= n; i++) {
            parent[i] = i;
        }

        for (auto& edge : edges) {
            if (!unite(edge[0], edge[1])) {
                return edge;
            }
        }

        return {};
    }
};`,
      explanation: `C++ implementation.

Note: Using rank_ because rank is a keyword in some contexts.

This problem demonstrates why Union-Find is powerful:
- Efficiently answers "are these connected?"
- Efficiently merges components
- Detects cycles in undirected graphs

Related problems:
- Redundant Connection II (directed graph)
- Graph Valid Tree
- Accounts Merge`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    private int[] parent, rank;

    public int[] findRedundantConnection(int[][] edges) {
        int n = edges.length;
        parent = new int[n + 1];
        rank = new int[n + 1];

        for (int i = 0; i <= n; i++) {
            parent[i] = i;
        }

        for (int[] edge : edges) {
            if (!union(edge[0], edge[1])) {
                return edge;
            }
        }

        return new int[0];
    }

    private int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    private boolean union(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return false;

        if (rank[px] < rank[py]) {
            parent[px] = py;
        } else if (rank[px] > rank[py]) {
            parent[py] = px;
        } else {
            parent[py] = px;
            rank[px]++;
        }
        return true;
    }
}`,
      explanation: `Java implementation.

Edge case handling:
- Nodes are 1-indexed, so arrays are size n+1
- Problem guarantees exactly one redundant edge
- Return first edge that fails to union

This is a classic application of Union-Find:
finding the edge that creates a cycle.

The constraint "return the one that occurs last in input"
is automatically satisfied because we process in order
and return the first cycle-creating edge found.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]. Init parent=[0,1,2,3,4,5].',
      state: { parent: '[0,1,2,3,4,5]' },
    },
    {
      step: 2,
      description: 'Union(1,2). Success.',
      state: { parent: '[0,1,1,3,4,5]' },
    },
    {
      step: 3,
      description: 'Union(2,3). find(2)=1, find(3)=3. Merge.',
      state: { parent: '[0,1,1,1,4,5]' },
    },
    {
      step: 4,
      description: 'Union(3,4). find(3)=1, find(4)=4. Merge.',
      state: { parent: '[0,1,1,1,1,5]' },
    },
    {
      step: 5,
      description: 'Union(1,4). find(1)=1, find(4)=1. Same! Cycle found!',
      state: { result: '[1,4]' },
    },
  ],
};
