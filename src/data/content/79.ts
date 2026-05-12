import type { ProblemContent } from '../types';

export const content79: ProblemContent = {
  statement: `Suppose LeetCode will start its IPO soon. In order to sell a good price of its shares to Venture Capital, LeetCode would like to work on some projects to increase its capital before the IPO. Since it has limited resources, it can only finish at most k distinct projects before the IPO. Help LeetCode design the best way to maximize its total capital after finishing at most k distinct projects. You are given n projects where the ith project has a pure profit profits[i] and a minimum capital of capital[i] is needed to start it. Initially, you have w capital. When you finish a project, you will obtain its pure profit and the profit will be added to your total capital. Pick a list of at most k distinct projects from given projects to maximize your final capital, and return the final maximized capital.`,

  examples: [
    {
      input: 'k = 2, w = 0, profits = [1,2,3], capital = [0,1,1]',
      output: '4',
      explanation: 'Start with w=0. Do project 0 (profit 1). w=1. Do project 2 (profit 3). w=4.',
    },
    {
      input: 'k = 3, w = 0, profits = [1,2,3], capital = [0,1,2]',
      output: '6',
      explanation: 'Do all three projects in order: 0→1→2. Final capital = 1+2+3 = 6.',
    },
  ],

  constraints: [
    '1 <= k <= 10^5',
    '0 <= w <= 10^9',
    'n == profits.length',
    'n == capital.length',
    '1 <= n <= 10^5',
    '0 <= profits[i] <= 10^4',
    '0 <= capital[i] <= 10^9',
  ],

  hints: [
    'Greedy: always pick the most profitable affordable project.',
    'Use min-heap for projects sorted by capital requirement.',
    'Use max-heap for affordable projects sorted by profit.',
    'Move projects from capital-heap to profit-heap as capital increases.',
    'Repeat k times: pick max profit affordable project.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Each round, scan all projects for best affordable one.',
      timeComplexity: 'O(k * n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Two heaps: min-heap by capital, max-heap by profit for affordable projects.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution using dual heap strategy.',
    },
    {
      name: 'Best',
      summary: 'Same two-heap approach. Elegant greedy with efficient data structures.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `import heapq

def findMaximizedCapital(k: int, w: int, profits: list[int], capital: list[int]) -> int:
    n = len(profits)

    # Min-heap of (capital_required, profit)
    projects = [(capital[i], profits[i]) for i in range(n)]
    heapq.heapify(projects)

    # Max-heap of profits for affordable projects
    available = []

    for _ in range(k):
        # Move all affordable projects to available heap
        while projects and projects[0][0] <= w:
            cap, profit = heapq.heappop(projects)
            heapq.heappush(available, -profit)  # Max-heap via negation

        if not available:
            break  # No affordable projects

        # Pick most profitable affordable project
        w += -heapq.heappop(available)

    return w`,
      explanation: `Two-heap greedy approach.

Data structures:
- projects: min-heap by capital requirement (not yet affordable)
- available: max-heap by profit (affordable projects)

Algorithm:
1. As capital w increases, move affordable projects to available heap
2. Pick the most profitable from available heap
3. Add profit to w
4. Repeat k times

Why greedy works:
- More capital = more options
- Picking highest profit maximizes future capital
- Never regret picking a high-profit project

Time: O(n log n)
- Each project pushed/popped from each heap once
- k iterations with O(log n) operations

Space: O(n) for heaps`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int findMaximizedCapital(int k, int w, vector<int>& profits, vector<int>& capital) {
    int n = profits.size();

    // Pair projects as (capital, profit)
    vector<pair<int, int>> projects(n);
    for (int i = 0; i < n; i++) {
        projects[i] = {capital[i], profits[i]};
    }

    // Sort by capital requirement
    sort(projects.begin(), projects.end());

    // Max-heap of profits for affordable projects
    priority_queue<int> available;
    int i = 0;

    for (int j = 0; j < k; j++) {
        // Move affordable projects to available
        while (i < n && projects[i].first <= w) {
            available.push(projects[i].second);
            i++;
        }

        if (available.empty()) break;

        w += available.top();
        available.pop();
    }

    return w;
}`,
      explanation: `C++ implementation with sorting instead of min-heap.

Optimization: Sort projects by capital instead of using min-heap.
- Use index i to track next project to consider
- Simpler and slightly faster in practice

The two-heap pattern:
1. One heap for "waiting" items (sorted by enabling condition)
2. One heap for "active" items (sorted by selection criterion)

This pattern appears in:
- Meeting rooms (by start time / by end time)
- Task scheduling (by deadline / by duration)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int findMaximizedCapital(int k, int w, int[] profits, int[] capital) {
    int n = profits.length;

    // Array of (capital, profit) pairs
    int[][] projects = new int[n][2];
    for (int i = 0; i < n; i++) {
        projects[i][0] = capital[i];
        projects[i][1] = profits[i];
    }

    // Sort by capital
    Arrays.sort(projects, (a, b) -> a[0] - b[0]);

    // Max-heap of profits
    PriorityQueue<Integer> available = new PriorityQueue<>(Collections.reverseOrder());
    int i = 0;

    for (int j = 0; j < k; j++) {
        while (i < n && projects[i][0] <= w) {
            available.offer(projects[i][1]);
            i++;
        }

        if (available.isEmpty()) break;

        w += available.poll();
    }

    return w;
}`,
      explanation: `Java version with sorted array.

Edge cases:
- No affordable projects: return initial capital
- Fewer than k projects affordable: do as many as possible
- All projects affordable from start: just pick k highest profits

This problem tests:
1. Greedy thinking (always pick best current option)
2. Two-heap / sort + heap technique
3. Understanding when greedy is optimal`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'k=2, w=0, profits=[1,2,3], capital=[0,1,1]. Projects: [(0,1),(1,2),(1,3)].',
      state: { w: '0', projects: '[(0,1),(1,2),(1,3)]' },
    },
    {
      step: 2,
      description: 'Round 1: capital=0 affordable. Move (0,1) to available. available=[1].',
      state: { available: '[1]', w: '0' },
    },
    {
      step: 3,
      description: 'Pick profit 1. w = 0 + 1 = 1.',
      state: { w: '1', available: '[]' },
    },
    {
      step: 4,
      description: 'Round 2: w=1, move (1,2) and (1,3) to available. available=[3,2].',
      state: { available: '[3,2]', w: '1' },
    },
    {
      step: 5,
      description: 'Pick profit 3. w = 1 + 3 = 4.',
      state: { w: '4' },
    },
    {
      step: 6,
      description: 'k=2 rounds done. Return w = 4.',
      state: { result: '4' },
    },
  ],
};
