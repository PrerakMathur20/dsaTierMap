import type { ProblemContent } from '../types';

export const content127: ProblemContent = {
  statement: `Given n nodes labeled from 0 to n - 1 and a list of undirected edges (each edge is a pair of nodes), write a function to check whether these edges make up a valid tree. A valid tree has n nodes and n-1 edges, is connected, and has no cycles.`,

  examples: [
    {
      input: 'n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]',
      output: 'true',
      explanation: 'Valid tree: connected, n-1 edges, no cycles.',
    },
    {
      input: 'n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]',
      output: 'false',
      explanation: 'Has cycle: 1-2-3-1.',
    },
  ],

  constraints: [
    '1 <= n <= 2000',
    '0 <= edges.length <= 5000',
    'edges[i].length == 2',
    '0 <= ai, bi < n',
    'ai != bi',
    'No duplicate edges',
  ],

  hints: [
    'Tree properties: connected and n-1 edges.',
    'Or equivalently: connected and no cycles.',
    'Check edge count first (must be n-1).',
    'Then verify connectivity (single component).',
    'Union-Find detects cycles: union fails if already connected.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'DFS to check connectivity and detect cycles.',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V + E)',
      whenToUse: 'Standard graph traversal.',
    },
    {
      name: 'Optimized',
      summary: 'Check edges = n-1, then Union-Find for connectivity.',
      timeComplexity: 'O(E * α(V))',
      spaceComplexity: 'O(V)',
      whenToUse: 'Elegant Union-Find solution.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Both O(V+E) effectively.',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def validTree(n: int, edges: list[list[int]]) -> bool:
    # Tree must have exactly n-1 edges
    if len(edges) != n - 1:
        return False

    parent = list(range(n))
    rank = [0] * n

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    def union(x, y):
        px, py = find(x), find(y)
        if px == py:
            return False  # Cycle detected

        if rank[px] < rank[py]:
            px, py = py, px
        parent[py] = px
        if rank[px] == rank[py]:
            rank[px] += 1
        return True

    # All unions must succeed (no cycles)
    for a, b in edges:
        if not union(a, b):
            return False

    return True`,
      explanation: `Union-Find for tree validation.

Tree properties:
1. Exactly n-1 edges
2. Connected (single component)
3. No cycles

Our approach:
1. Check edge count = n-1 (necessary condition)
2. Process all edges with Union-Find
3. If any union fails, there's a cycle -> not a tree
4. With n-1 edges and no cycles, must be connected

Why n-1 edges + no cycles => connected?
- n nodes need n-1 edges minimum to be connected
- More than n-1 edges in connected graph => cycle
- Exactly n-1 edges + no cycles => tree (connected acyclic)

The edge count check is crucial:
- Fewer edges: disconnected
- More edges: definitely has cycle

Time: O(E * α(V)) ≈ O(E)
Space: O(V)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `from collections import defaultdict

def validTree(n: int, edges: list[list[int]]) -> bool:
    if len(edges) != n - 1:
        return False

    # Build adjacency list
    graph = defaultdict(list)
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)

    # BFS to check connectivity
    visited = {0}
    queue = [0]

    while queue:
        node = queue.pop(0)
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return len(visited) == n`,
      explanation: `BFS approach.

Steps:
1. Check edge count = n-1
2. Build graph
3. BFS from node 0
4. Check if all n nodes visited

If n-1 edges and all nodes reachable from 0:
- It's a tree!

Why not check for cycles explicitly?
- n-1 edges + connected => no cycles
- Having a cycle would require >= n edges

This is simpler conceptually but Union-Find
is often preferred for this type of problem.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

bool validTree(int n, vector<vector<int>>& edges) {
    if ((int)edges.size() != n - 1) return false;

    vector<int> parent(n), rank(n, 0);
    iota(parent.begin(), parent.end(), 0);

    function<int(int)> find = [&](int x) -> int {
        if (parent[x] != x) parent[x] = find(parent[x]);
        return parent[x];
    };

    for (auto& e : edges) {
        int px = find(e[0]), py = find(e[1]);
        if (px == py) return false; // cycle
        if (rank[px] < rank[py]) swap(px, py);
        parent[py] = px;
        if (rank[px] == rank[py]) rank[px]++;
    }
    return true;
}`,
      explanation: `Union-Find for tree validation.

A valid tree has exactly n-1 edges and no cycles.

First check edge count. Then process each edge: if both endpoints are already in the same component, there is a cycle. With n-1 edges and no cycles, the graph is guaranteed to be connected.

Time: O(E * α(V))
Space: O(V)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    private int[] parent, rank;

    public boolean validTree(int n, int[][] edges) {
        if (edges.length != n - 1) return false;

        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }

        for (int[] edge : edges) {
            if (!union(edge[0], edge[1])) {
                return false;
            }
        }

        return true;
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
      explanation: `Java Union-Find implementation.

This problem is foundational for understanding:
- Tree properties (n-1 edges, connected, acyclic)
- Union-Find for cycle detection
- Graph theory basics

The boolean return from union() is key:
- Returns false if already in same component
- This means adding this edge creates a cycle

Equivalent formulation:
- Graph with n nodes and n-1 edges is a tree IFF connected
- Graph with n nodes and n-1 edges is a tree IFF acyclic`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'n=5, edges=[[0,1],[0,2],[0,3],[1,4]]. Check: 4 edges = 5-1. OK.',
      state: { edgeCount: '4', expected: '4' },
    },
    {
      step: 2,
      description: 'Union(0,1). Success.',
      state: { parent: '[0,0,2,3,4]' },
    },
    {
      step: 3,
      description: 'Union(0,2). Success.',
      state: { parent: '[0,0,0,3,4]' },
    },
    {
      step: 4,
      description: 'Union(0,3). Success.',
      state: { parent: '[0,0,0,0,4]' },
    },
    {
      step: 5,
      description: 'Union(1,4). find(1)=0, find(4)=4. Different. Success.',
      state: { parent: '[0,0,0,0,0]', result: 'true' },
    },
  ],
};
