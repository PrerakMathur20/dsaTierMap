import type { ProblemContent } from '../types';

export const content121: ProblemContent = {
  statement: `You have a graph of n nodes. You are given an integer n and an array edges where edges[i] = [ai, bi] indicates that there is an edge between ai and bi in the graph. Return the number of connected components in the graph.`,

  examples: [
    {
      input: 'n = 5, edges = [[0,1],[1,2],[3,4]]',
      output: '2',
      explanation: 'Components: {0,1,2} and {3,4}.',
    },
    {
      input: 'n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]',
      output: '1',
      explanation: 'All nodes connected.',
    },
  ],

  constraints: [
    '1 <= n <= 2000',
    '1 <= edges.length <= 5000',
    'edges[i].length == 2',
    '0 <= ai <= bi < n',
    'ai != bi',
    'No repeated edges',
  ],

  hints: [
    'Use Union-Find to track connected components.',
    'Initially, each node is its own component.',
    'For each edge, union the two nodes.',
    'Count remaining unique parents.',
    'DFS/BFS also works but Union-Find is elegant.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'DFS/BFS from each unvisited node.',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      whenToUse: 'Simple graph traversal.',
    },
    {
      name: 'Optimized',
      summary: 'Union-Find with path compression.',
      timeComplexity: 'O(E * α(V))',
      spaceComplexity: 'O(V)',
      whenToUse: 'Optimal for dynamic connectivity.',
    },
    {
      name: 'Best',
      summary: 'Union-Find with union by rank.',
      timeComplexity: 'O(E * α(V)) ≈ O(E)',
      spaceComplexity: 'O(V)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def countComponents(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))  # parent[i] = i initially
    rank = [0] * n

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])  # Path compression
        return parent[x]

    def union(x, y):
        px, py = find(x), find(y)
        if px == py:
            return False  # Already connected

        # Union by rank
        if rank[px] < rank[py]:
            px, py = py, px
        parent[py] = px
        if rank[px] == rank[py]:
            rank[px] += 1
        return True

    components = n
    for a, b in edges:
        if union(a, b):
            components -= 1

    return components`,
      explanation: `Union-Find (Disjoint Set Union) data structure.

Initialization:
- Each node is its own parent (separate component)
- components = n

find(x): Find root of x's component
- With path compression: flatten tree on the way up
- Makes future finds O(1) amortized

union(x, y): Merge two components
- Find roots of both
- If same root, already connected
- Otherwise, make one root point to the other
- Union by rank: attach smaller tree under larger
- Return true if merged (reduces component count)

For each edge:
- Try to union the endpoints
- If successful, decrement component count

Time: O(E * α(V)) where α is inverse Ackermann (~constant)
Space: O(V) for parent and rank arrays`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `from collections import defaultdict

def countComponents(n: int, edges: list[list[int]]) -> int:
    # Build adjacency list
    graph = defaultdict(list)
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)

    visited = set()
    components = 0

    def dfs(node):
        visited.add(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                dfs(neighbor)

    for i in range(n):
        if i not in visited:
            dfs(i)
            components += 1

    return components`,
      explanation: `DFS approach.

Build adjacency list from edges.

For each unvisited node:
- Start DFS, marking all reachable nodes as visited
- Increment component count

This finds connected components via graph traversal.

Time: O(V + E) - visit each node and edge once
Space: O(V + E) for adjacency list and visited set

Both approaches work. Union-Find is preferred when:
- Processing edges dynamically (streaming)
- Need to query connectivity between updates
- Building graph upfront is expensive`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int countComponents(int n, vector<vector<int>>& edges) {
    vector<int> parent(n), rank(n, 0);
    iota(parent.begin(), parent.end(), 0);

    function<int(int)> find = [&](int x) -> int {
        if (parent[x] != x) parent[x] = find(parent[x]);
        return parent[x];
    };

    auto unite = [&](int x, int y) -> bool {
        int px = find(x), py = find(y);
        if (px == py) return false;
        if (rank[px] < rank[py]) swap(px, py);
        parent[py] = px;
        if (rank[px] == rank[py]) rank[px]++;
        return true;
    };

    int components = n;
    for (auto& e : edges) {
        if (unite(e[0], e[1])) components--;
    }
    return components;
}`,
      explanation: `Union-Find with path compression and union by rank.

Each node starts as its own component. For each edge, union the endpoints; if they were in different components, decrement the count. Path compression and rank keep operations nearly O(1).

Time: O(E * α(V))
Space: O(V)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    private int[] parent, rank;

    public int countComponents(int n, int[][] edges) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }

        int components = n;
        for (int[] edge : edges) {
            if (union(edge[0], edge[1])) {
                components--;
            }
        }
        return components;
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
      explanation: `Java implementation of Union-Find.

This is a foundational data structure that appears in:
- Kruskal's MST algorithm
- Network connectivity
- Image segmentation
- Detecting cycles in undirected graphs

Optimizations explained:
1. Path compression in find():
   - After finding root, make all nodes on path point directly to root
   - Flattens tree, speeds up future finds

2. Union by rank:
   - Track tree height (rank)
   - Attach shorter tree to taller
   - Keeps trees balanced

Together, these achieve nearly O(1) per operation.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'n=5, edges=[[0,1],[1,2],[3,4]]. Init: parent=[0,1,2,3,4], components=5.',
      state: { parent: '[0,1,2,3,4]', components: '5' },
    },
    {
      step: 2,
      description: 'Union(0,1). find(0)=0, find(1)=1. Different. Merge.',
      state: { parent: '[0,0,2,3,4]', components: '4' },
    },
    {
      step: 3,
      description: 'Union(1,2). find(1)=0, find(2)=2. Merge.',
      state: { parent: '[0,0,0,3,4]', components: '3' },
    },
    {
      step: 4,
      description: 'Union(3,4). find(3)=3, find(4)=4. Merge.',
      state: { parent: '[0,0,0,3,3]', components: '2' },
    },
    {
      step: 5,
      description: 'Done. Return 2 components: {0,1,2} and {3,4}.',
      state: { result: '2' },
    },
  ],
};
