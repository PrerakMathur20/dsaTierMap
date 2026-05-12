import type { ProblemContent } from '../types';

export const content125: ProblemContent = {
  statement: `You are given an array of variable pairs equations and an array of real numbers values, where equations[i] = [Ai, Bi] and values[i] represent the equation Ai / Bi = values[i]. Each Ai or Bi is a string that represents a single variable. You are also given some queries, where queries[j] = [Cj, Dj] represents the jth query where you must find the answer for Cj / Dj = ?. Return the answers to all queries. If a single answer cannot be determined, return -1.0.`,

  examples: [
    {
      input: 'equations = [["a","b"],["b","c"]], values = [2.0,3.0], queries = [["a","c"],["b","a"],["a","e"],["a","a"],["x","x"]]',
      output: '[6.0,0.5,-1.0,1.0,-1.0]',
      explanation: 'a/b=2, b/c=3. So a/c=6, b/a=0.5, a/a=1. e and x unknown.',
    },
  ],

  constraints: [
    '1 <= equations.length <= 20',
    'equations[i].length == 2',
    '1 <= Ai.length, Bi.length <= 5',
    'values.length == equations.length',
    '0.0 < values[i] <= 20.0',
    '1 <= queries.length <= 20',
    'queries[i].length == 2',
    '1 <= Cj.length, Dj.length <= 5',
    'Ai, Bi, Cj, Dj consist of lowercase letters and digits',
  ],

  hints: [
    'Build weighted graph: a/b=k means edge a->b with weight k.',
    'Also add b->a with weight 1/k.',
    'For query a/c, find path from a to c, multiply weights.',
    'BFS/DFS to find path and compute product.',
    'Union-Find with weights also works.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Floyd-Warshall to precompute all pairs.',
      timeComplexity: 'O(n³)',
      spaceComplexity: 'O(n²)',
      whenToUse: 'When many queries expected.',
    },
    {
      name: 'Optimized',
      summary: 'BFS/DFS for each query.',
      timeComplexity: 'O(q * (V + E))',
      spaceComplexity: 'O(V + E)',
      whenToUse: 'Good for fewer queries.',
    },
    {
      name: 'Best',
      summary: 'Union-Find with weights for O(1) queries after build.',
      timeComplexity: 'O(E * α(V)) build, O(α(V)) per query',
      spaceComplexity: 'O(V)',
      whenToUse: 'Best for many queries.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import defaultdict, deque

def calcEquation(equations: list[list[str]], values: list[float],
                 queries: list[list[str]]) -> list[float]:
    # Build weighted graph
    graph = defaultdict(list)

    for (a, b), val in zip(equations, values):
        graph[a].append((b, val))      # a/b = val
        graph[b].append((a, 1.0 / val)) # b/a = 1/val

    def bfs(start, end):
        if start not in graph or end not in graph:
            return -1.0

        if start == end:
            return 1.0

        visited = {start}
        queue = deque([(start, 1.0)])

        while queue:
            node, product = queue.popleft()

            for neighbor, weight in graph[node]:
                if neighbor == end:
                    return product * weight

                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append((neighbor, product * weight))

        return -1.0

    return [bfs(c, d) for c, d in queries]`,
      explanation: `BFS on weighted graph.

Graph construction:
- For equation a/b = k:
  - Add edge a -> b with weight k
  - Add edge b -> a with weight 1/k

Query evaluation (BFS):
- Start from source with product = 1.0
- At each step, multiply by edge weight
- If reach destination, return accumulated product
- If can't reach, return -1.0

Example: a/b=2, b/c=3
Graph: a->(b,2), b->(a,0.5), b->(c,3), c->(b,0.33)
Query a/c: a --(2)--> b --(3)--> c = 2*3 = 6

Why this works:
a/c = (a/b) * (b/c) = 2 * 3 = 6

Time: O(q * (V + E)) for q queries
Space: O(V + E) for graph`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def calcEquation(equations: list[list[str]], values: list[float],
                 queries: list[list[str]]) -> list[float]:
    parent = {}
    weight = {}  # weight[x] = x / parent[x]

    def find(x):
        if x not in parent:
            parent[x] = x
            weight[x] = 1.0
            return x

        if parent[x] != x:
            root = find(parent[x])
            weight[x] *= weight[parent[x]]  # x/root = (x/parent) * (parent/root)
            parent[x] = root

        return parent[x]

    def union(x, y, val):  # x / y = val
        px, py = find(x), find(y)
        if px == py:
            return

        # px / py = (x / weight[x]) / (y / weight[y]) * (x/y)
        # = val * weight[y] / weight[x]
        parent[px] = py
        weight[px] = val * weight[y] / weight[x]

    # Build Union-Find
    for (a, b), val in zip(equations, values):
        union(a, b, val)

    # Answer queries
    result = []
    for c, d in queries:
        if c not in parent or d not in parent:
            result.append(-1.0)
        elif find(c) != find(d):
            result.append(-1.0)
        else:
            # c/d = (c/root) / (d/root) = weight[c] / weight[d]
            result.append(weight[c] / weight[d])

    return result`,
      explanation: `Union-Find with weights.

weight[x] = x / root(x)
- After path compression, weight represents ratio to root

find(x) with weight update:
- x/root = (x/parent) * (parent/root)
- Update weight[x] during path compression

union(x, y, val) where x/y = val:
- Need to connect roots px and py
- px/py = (x/weight[x]) / (y/weight[y]) * val
- Set parent[px] = py with appropriate weight

Query c/d:
- If same component: c/d = weight[c] / weight[d]
- If different components: -1.0

This gives O(α(V)) per query after building.

More complex than BFS but faster for many queries.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

vector<double> calcEquation(vector<vector<string>>& equations,
                             vector<double>& values,
                             vector<vector<string>>& queries) {
    unordered_map<string, vector<pair<string,double>>> graph;

    for (int i = 0; i < (int)equations.size(); i++) {
        auto& a = equations[i][0], &b = equations[i][1];
        graph[a].push_back({b, values[i]});
        graph[b].push_back({a, 1.0 / values[i]});
    }

    auto bfs = [&](const string& src, const string& dst) -> double {
        if (!graph.count(src) || !graph.count(dst)) return -1.0;
        if (src == dst) return 1.0;
        unordered_set<string> visited;
        queue<pair<string,double>> q;
        q.push({src, 1.0});
        visited.insert(src);
        while (!q.empty()) {
            auto [node, prod] = q.front(); q.pop();
            for (auto& [nb, w] : graph[node]) {
                if (nb == dst) return prod * w;
                if (!visited.count(nb)) {
                    visited.insert(nb);
                    q.push({nb, prod * w});
                }
            }
        }
        return -1.0;
    };

    vector<double> res;
    for (auto& qr : queries) res.push_back(bfs(qr[0], qr[1]));
    return res;
}`,
      explanation: `BFS on weighted graph.

Build a graph where a/b = k adds edge a->b (weight k) and b->a (weight 1/k).
For each query, BFS from source multiplying edge weights. The accumulated product when reaching the destination is the answer.

Time: O(q * (V + E))
Space: O(V + E)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public double[] calcEquation(List<List<String>> equations, double[] values,
                                  List<List<String>> queries) {
        Map<String, Map<String, Double>> graph = new HashMap<>();

        // Build graph
        for (int i = 0; i < equations.size(); i++) {
            String a = equations.get(i).get(0);
            String b = equations.get(i).get(1);
            double val = values[i];

            graph.computeIfAbsent(a, k -> new HashMap<>()).put(b, val);
            graph.computeIfAbsent(b, k -> new HashMap<>()).put(a, 1.0 / val);
        }

        double[] result = new double[queries.size()];
        for (int i = 0; i < queries.size(); i++) {
            String c = queries.get(i).get(0);
            String d = queries.get(i).get(1);
            result[i] = bfs(graph, c, d);
        }

        return result;
    }

    private double bfs(Map<String, Map<String, Double>> graph, String start, String end) {
        if (!graph.containsKey(start) || !graph.containsKey(end)) {
            return -1.0;
        }
        if (start.equals(end)) return 1.0;

        Set<String> visited = new HashSet<>();
        Queue<Pair<String, Double>> queue = new LinkedList<>();
        queue.offer(new Pair<>(start, 1.0));
        visited.add(start);

        while (!queue.isEmpty()) {
            Pair<String, Double> curr = queue.poll();
            String node = curr.getKey();
            double product = curr.getValue();

            for (Map.Entry<String, Double> entry : graph.get(node).entrySet()) {
                String neighbor = entry.getKey();
                double weight = entry.getValue();

                if (neighbor.equals(end)) {
                    return product * weight;
                }

                if (!visited.contains(neighbor)) {
                    visited.add(neighbor);
                    queue.offer(new Pair<>(neighbor, product * weight));
                }
            }
        }

        return -1.0;
    }
}`,
      explanation: `Java BFS implementation.

Using Pair<String, Double> to store (node, accumulated_product).

This problem appears in:
- Currency exchange rate calculations
- Unit conversion systems
- Chemical formula balancing

Key insight: Division forms a graph where
a/b = (a/x) * (x/b) for any intermediate x.

This is essentially finding a path and multiplying
edge weights along the way.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'equations = [["a","b"],["b","c"]], values = [2.0,3.0]. Build graph.',
      state: { graph: 'a->(b,2), b->(a,0.5), b->(c,3), c->(b,0.33)' },
    },
    {
      step: 2,
      description: 'Query a/c. BFS from a. a->(b,2).',
      state: { queue: '[(b, 2.0)]', visited: '{a, b}' },
    },
    {
      step: 3,
      description: 'Process b. b->(c,3). c is target!',
      state: { result: '2.0 * 3.0 = 6.0' },
    },
    {
      step: 4,
      description: 'Query b/a. BFS. b->(a,0.5). Found!',
      state: { result: '0.5' },
    },
    {
      step: 5,
      description: 'Query a/e. e not in graph. Return -1.0.',
      state: { result: '-1.0' },
    },
  ],
};
