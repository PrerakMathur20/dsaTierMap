import type { ProblemContent } from '../types';

export const content41: ProblemContent = {
  statement: `You are given a network of n nodes, labeled from 1 to n. You are also given times, a list of travel times as directed edges times[i] = (ui, vi, wi), where ui is the source node, vi is the target node, and wi is the time it takes for a signal to travel from source to target. Send a signal from a given node k. Return the minimum time it takes for all the n nodes to receive the signal. If it is impossible for all nodes to receive the signal, return -1.`,

  examples: [
    {
      input: 'times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2',
      output: '2',
      explanation: 'Signal from node 2: reaches 1 and 3 at time 1, reaches 4 (via 3) at time 2.',
    },
    {
      input: 'times = [[1,2,1]], n = 2, k = 2',
      output: '-1',
      explanation: 'Node 2 can only send to nothing (edge goes 1->2, not 2->1). Node 1 never receives signal.',
    },
    {
      input: 'times = [[1,2,1]], n = 2, k = 1',
      output: '1',
      explanation: 'Signal reaches node 2 at time 1.',
    },
  ],

  constraints: [
    '1 <= k <= n <= 100',
    '1 <= times.length <= 6000',
    'times[i].length == 3',
    '1 <= ui, vi <= n',
    'ui != vi',
    '0 <= wi <= 100',
    'All the pairs (ui, vi) are unique',
  ],

  hints: [
    'This is a single-source shortest path problem.',
    'Use Dijkstra\'s algorithm to find shortest time to reach each node from k.',
    'The answer is the maximum of all shortest times.',
    'If any node is unreachable (infinite distance), return -1.',
    'Dijkstra uses a min-heap to always process the node with smallest current distance.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Bellman-Ford algorithm.',
      timeComplexity: 'O(V * E)',
      spaceComplexity: 'O(V)',
      whenToUse: 'Works with negative edges (not needed here).',
    },
    {
      name: 'Optimized',
      summary: 'Dijkstra\'s algorithm with min-heap.',
      timeComplexity: 'O(E log V)',
      spaceComplexity: 'O(V + E)',
      whenToUse: 'Optimal for non-negative edge weights.',
    },
    {
      name: 'Best',
      summary: 'Dijkstra\'s is optimal for this problem. Can also use BFS if all weights were 1.',
      timeComplexity: 'O(E log V)',
      spaceComplexity: 'O(V + E)',
      whenToUse: 'Standard shortest path with non-negative weights.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `import heapq
from collections import defaultdict

def networkDelayTime(times: list[list[int]], n: int, k: int) -> int:
    # Build adjacency list
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))

    # Dijkstra's algorithm
    dist = {k: 0}
    heap = [(0, k)]  # (distance, node)

    while heap:
        d, node = heapq.heappop(heap)

        # Skip if we've already found a shorter path
        if d > dist.get(node, float('inf')):
            continue

        for neighbor, weight in graph[node]:
            new_dist = d + weight

            if new_dist < dist.get(neighbor, float('inf')):
                dist[neighbor] = new_dist
                heapq.heappush(heap, (new_dist, neighbor))

    # Check if all nodes are reachable
    if len(dist) < n:
        return -1

    return max(dist.values())`,
      explanation: `Dijkstra's algorithm finds shortest paths from source k to all nodes.

Algorithm:
1. Initialize distance to source as 0, others as infinity
2. Use min-heap to always process node with smallest distance
3. For each node, relax edges to neighbors
4. Skip nodes we've already processed with shorter distance

Key insight: The answer is max(all distances) because:
- Signal reaches node i at time dist[i]
- All nodes receive signal when the farthest node receives it
- So we need max distance

Time: O(E log V) - each edge relaxed once, heap operations are O(log V)
Space: O(V + E) - graph + heap + distances`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int networkDelayTime(vector<vector<int>>& times, int n, int k) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto& t : times) {
        graph[t[0]].push_back({t[1], t[2]});
    }

    vector<int> dist(n + 1, INT_MAX);
    dist[k] = 0;

    // Min-heap: (distance, node)
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    pq.push({0, k});

    while (!pq.empty()) {
        auto [d, node] = pq.top();
        pq.pop();

        if (d > dist[node]) continue;

        for (auto& [neighbor, weight] : graph[node]) {
            int newDist = d + weight;
            if (newDist < dist[neighbor]) {
                dist[neighbor] = newDist;
                pq.push({newDist, neighbor});
            }
        }
    }

    int maxDist = 0;
    for (int i = 1; i <= n; i++) {
        if (dist[i] == INT_MAX) return -1;
        maxDist = max(maxDist, dist[i]);
    }

    return maxDist;
}`,
      explanation: `C++ implementation using priority_queue.

Note: C++ priority_queue is max-heap by default. We use greater<> to make it min-heap.

The "lazy deletion" technique:
- We might push the same node multiple times with different distances
- We skip processing if current distance is worse than recorded distance
- This avoids expensive decrease-key operation

Dijkstra's guarantees:
- When we pop a node, its distance is final (optimal)
- We never need to update a processed node`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int networkDelayTime(int[][] times, int n, int k) {
    Map<Integer, List<int[]>> graph = new HashMap<>();
    for (int[] t : times) {
        graph.computeIfAbsent(t[0], x -> new ArrayList<>()).add(new int[]{t[1], t[2]});
    }

    int[] dist = new int[n + 1];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[k] = 0;

    // Min-heap: [distance, node]
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.offer(new int[]{0, k});

    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int d = curr[0], node = curr[1];

        if (d > dist[node]) continue;

        if (!graph.containsKey(node)) continue;

        for (int[] edge : graph.get(node)) {
            int neighbor = edge[0], weight = edge[1];
            int newDist = d + weight;

            if (newDist < dist[neighbor]) {
                dist[neighbor] = newDist;
                pq.offer(new int[]{newDist, neighbor});
            }
        }
    }

    int maxDist = 0;
    for (int i = 1; i <= n; i++) {
        if (dist[i] == Integer.MAX_VALUE) return -1;
        maxDist = Math.max(maxDist, dist[i]);
    }

    return maxDist;
}`,
      explanation: `Java version with PriorityQueue.

Dijkstra vs BFS:
- BFS: All edges weight 1, O(V + E)
- Dijkstra: Weighted edges, O(E log V)
- Bellman-Ford: Negative edges allowed, O(V * E)
- Floyd-Warshall: All pairs shortest path, O(V^3)

For this problem, Dijkstra is optimal since we have:
- Non-negative weights
- Single source
- Need shortest paths to all nodes`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'times=[[2,1,1],[2,3,1],[3,4,1]], n=4, k=2. Build graph from node 2.',
      state: { graph: '2:[(1,1),(3,1)], 3:[(4,1)]', dist: '{2:0}' },
    },
    {
      step: 2,
      description: 'Pop (0,2). Process neighbors. Push (1,1) and (1,3).',
      state: { heap: '[(1,1),(1,3)]', dist: '{2:0,1:1,3:1}' },
    },
    {
      step: 3,
      description: 'Pop (1,1). Node 1 has no outgoing edges.',
      state: { heap: '[(1,3)]', dist: '{2:0,1:1,3:1}' },
    },
    {
      step: 4,
      description: 'Pop (1,3). Process neighbor 4. Push (2,4).',
      state: { heap: '[(2,4)]', dist: '{2:0,1:1,3:1,4:2}' },
    },
    {
      step: 5,
      description: 'Pop (2,4). Node 4 has no outgoing edges. Heap empty.',
      state: { heap: '[]', dist: '{2:0,1:1,3:1,4:2}' },
    },
    {
      step: 6,
      description: 'All 4 nodes reachable. max(0,1,1,2) = 2. Return 2.',
      state: { result: '2' },
    },
  ],
};
