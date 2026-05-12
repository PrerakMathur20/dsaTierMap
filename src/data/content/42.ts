import type { ProblemContent } from '../types';

export const content42: ProblemContent = {
  statement: `There are n cities connected by some flights. You are given an array flights where flights[i] = [fromi, toi, pricei] indicates a flight from city fromi to city toi with cost pricei. You are also given three integers src, dst, and k, representing the source city, destination city, and maximum number of stops allowed. Return the cheapest price from src to dst with at most k stops. If there is no such route, return -1.`,

  examples: [
    {
      input: 'n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1',
      output: '700',
      explanation: 'Path 0 -> 1 -> 3 costs 100 + 600 = 700 with 1 stop. Path 0 -> 1 -> 2 -> 3 costs 400 but has 2 stops.',
    },
    {
      input: 'n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 1',
      output: '200',
      explanation: 'Path 0 -> 1 -> 2 costs 200 with 1 stop. Direct flight 0 -> 2 costs 500.',
    },
    {
      input: 'n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 0',
      output: '500',
      explanation: 'With 0 stops allowed, must take direct flight 0 -> 2.',
    },
  ],

  constraints: [
    '1 <= n <= 100',
    '0 <= flights.length <= (n * (n - 1) / 2)',
    'flights[i].length == 3',
    '0 <= fromi, toi < n',
    'fromi != toi',
    '1 <= pricei <= 10^4',
    '0 <= src, dst, k < n',
    'src != dst',
  ],

  hints: [
    'This is shortest path with a constraint (at most k stops).',
    'Standard Dijkstra doesn\'t work directly because shorter path might use more stops.',
    'Modified BFS/Bellman-Ford: process level by level (each level = one more stop).',
    'Track minimum cost to reach each city at each number of stops.',
    'Or use Dijkstra with state (city, stops_remaining).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all paths with at most k+1 edges.',
      timeComplexity: 'O(n^k)',
      spaceComplexity: 'O(k)',
      whenToUse: 'Exponential, not practical.',
    },
    {
      name: 'Optimized',
      summary: 'Bellman-Ford style: relax all edges k+1 times. Track costs at each iteration.',
      timeComplexity: 'O(k * E)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple and efficient for this problem.',
    },
    {
      name: 'Best',
      summary: 'Modified Dijkstra or BFS with state (node, stops). Both work well.',
      timeComplexity: 'O(E * k) or O(E * k * log(n*k))',
      spaceComplexity: 'O(n * k)',
      whenToUse: 'Dijkstra with stops as state dimension.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def findCheapestPrice(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    # Bellman-Ford with k+1 iterations
    prices = [float('inf')] * n
    prices[src] = 0

    for _ in range(k + 1):
        # Use a copy to ensure we only use paths from previous iteration
        temp = prices.copy()

        for u, v, price in flights:
            if prices[u] != float('inf'):
                temp[v] = min(temp[v], prices[u] + price)

        prices = temp

    return prices[dst] if prices[dst] != float('inf') else -1`,
      explanation: `Modified Bellman-Ford algorithm:

Key insight: At most k stops means at most k+1 edges.

Standard Bellman-Ford relaxes all edges V-1 times. Here we only need k+1 iterations.

Why we need temp array:
- Without it, we might use a path updated in the CURRENT iteration
- This could allow more than k+1 edges in a single "round"
- temp ensures we only extend paths from the PREVIOUS iteration

Example: If k=1, we do 2 iterations:
- Iteration 1: Find all cities reachable with 1 edge
- Iteration 2: Find all cities reachable with 2 edges (1 stop)

Time: O((k+1) * E) = O(k * E)
Space: O(n) for prices array`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {
    vector<int> prices(n, INT_MAX);
    prices[src] = 0;

    for (int i = 0; i <= k; i++) {
        vector<int> temp = prices;

        for (auto& flight : flights) {
            int u = flight[0], v = flight[1], price = flight[2];

            if (prices[u] != INT_MAX) {
                temp[v] = min(temp[v], prices[u] + price);
            }
        }

        prices = temp;
    }

    return prices[dst] == INT_MAX ? -1 : prices[dst];
}`,
      explanation: `C++ Bellman-Ford implementation.

Why standard Dijkstra fails:
- Dijkstra always takes the shortest path
- But shortest might use too many stops
- A longer path with fewer stops might be needed

Example:
- Path A: cost 100, 5 stops
- Path B: cost 150, 1 stop
- If k=2, Path B is valid but Dijkstra would choose A first

The Bellman-Ford approach naturally handles this by processing level-by-level.`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
    Map<Integer, List<int[]>> graph = new HashMap<>();
    for (int[] f : flights) {
        graph.computeIfAbsent(f[0], x -> new ArrayList<>()).add(new int[]{f[1], f[2]});
    }

    // BFS with state: (cost, node, stops)
    // Use PriorityQueue for best-first, or regular Queue for BFS
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.offer(new int[]{0, src, 0});

    // dist[node] = minimum stops to reach with any cost we've seen
    // We need to track by stops because cheaper path might need more stops
    Map<Integer, Integer> visited = new HashMap<>();

    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int cost = curr[0], node = curr[1], stops = curr[2];

        if (node == dst) return cost;
        if (stops > k) continue;

        // Skip if we've visited this node with fewer or equal stops
        if (visited.containsKey(node) && visited.get(node) <= stops) continue;
        visited.put(node, stops);

        if (!graph.containsKey(node)) continue;

        for (int[] next : graph.get(node)) {
            pq.offer(new int[]{cost + next[1], next[0], stops + 1});
        }
    }

    return -1;
}`,
      explanation: `Modified Dijkstra with stops tracking.

State: (cost, node, stops_used)
- We process states in order of increasing cost
- For each node, we track minimum stops we've used to reach it
- Skip if we've reached this node with fewer stops (that state will find better paths)

Key difference from standard Dijkstra:
- We can visit the same node multiple times with different stop counts
- A more expensive path with fewer stops might lead to the answer

This approach is more complex but can be faster when k is large relative to graph size.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'n=4, src=0, dst=3, k=1. prices = [0, inf, inf, inf].',
      state: { iteration: '0', prices: '[0,inf,inf,inf]' },
    },
    {
      step: 2,
      description: 'Iteration 1: Relax all edges. 0->1 (100), 0->2 would need 2 edges.',
      state: { iteration: '1', temp: '[0,100,inf,inf]' },
    },
    {
      step: 3,
      description: 'After iteration 1: Can reach node 1 with cost 100.',
      state: { prices: '[0,100,inf,inf]' },
    },
    {
      step: 4,
      description: 'Iteration 2: Relax edges. 1->3 (600), 1->2 (100).',
      state: { iteration: '2', temp: '[0,100,200,700]' },
    },
    {
      step: 5,
      description: 'After iteration 2: prices[3] = 700 (path 0->1->3).',
      state: { prices: '[0,100,200,700]' },
    },
    {
      step: 6,
      description: 'k+1=2 iterations done. Return prices[3] = 700.',
      state: { result: '700' },
    },
  ],
};
