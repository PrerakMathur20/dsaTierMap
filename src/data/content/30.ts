import type { ProblemContent } from '../types';

export const content30: ProblemContent = {
  statement: `A conveyor belt has packages that must be shipped within d days. The i-th package has weight weights[i]. Each day, we load packages onto the ship in order. We may not load more weight than the ship's capacity. Return the minimum capacity of the ship that will allow all packages to be shipped within d days.`,

  examples: [
    {
      input: 'weights = [1,2,3,4,5,6,7,8,9,10], d = 5',
      output: '15',
      explanation: 'Ship capacity 15: Day 1: 1,2,3,4,5 (15). Day 2: 6,7 (13). Day 3: 8 (8). Day 4: 9 (9). Day 5: 10 (10).',
    },
    {
      input: 'weights = [3,2,2,4,1,4], d = 3',
      output: '6',
      explanation: 'Day 1: 3,2 (5). Day 2: 2,4 (6). Day 3: 1,4 (5).',
    },
    {
      input: 'weights = [1,2,3,1,1], d = 4',
      output: '3',
      explanation: 'Day 1: 1,2 (3). Day 2: 3 (3). Day 3: 1 (1). Day 4: 1 (1).',
    },
  ],

  constraints: [
    '1 <= d <= weights.length <= 5 * 10^4',
    '1 <= weights[i] <= 500',
  ],

  hints: [
    'Binary search on the ship capacity. Minimum capacity is max(weights), maximum is sum(weights).',
    'For a given capacity, simulate shipping: greedily fill each day until adding another package would exceed capacity.',
    'Count how many days are needed. If days <= d, the capacity is sufficient.',
    'Find the minimum capacity where days needed <= d.',
    'This is similar to "Koko Eating Bananas" - binary search on answer.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all capacities from max(weights) to sum(weights).',
      timeComplexity: 'O((sum - max) * n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Too slow for large inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Binary search on capacity. For each capacity, simulate shipping in O(n) to count days needed.',
      timeComplexity: 'O(n * log(sum(weights)))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Same "binary search on answer" pattern.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Greedy simulation determines if a capacity works.',
      timeComplexity: 'O(n * log(sum(weights)))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for capacity/partitioning problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def shipWithinDays(weights: list[int], d: int) -> int:
    def canShip(capacity: int) -> bool:
        days = 1
        current_load = 0

        for weight in weights:
            if current_load + weight > capacity:
                days += 1
                current_load = 0
            current_load += weight

        return days <= d

    left = max(weights)  # Must fit largest package
    right = sum(weights)  # Ship everything in one day

    while left < right:
        mid = left + (right - left) // 2

        if canShip(mid):
            right = mid
        else:
            left = mid + 1

    return left`,
      explanation: `Binary search on ship capacity.

Search space:
- Minimum: max(weights) - ship must be able to carry the heaviest package
- Maximum: sum(weights) - ship everything in one day

canShip(capacity) simulates the shipping process:
- Start with day 1, empty load
- For each package, if adding it exceeds capacity, start a new day
- Return True if total days <= d

Binary search finds the minimum capacity where canShip returns True.

This is a "binary search on answer" problem where the answer space is monotonic: if capacity c works, any capacity > c also works.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int shipWithinDays(vector<int>& weights, int d) {
    auto canShip = [&](int capacity) -> bool {
        int days = 1, currentLoad = 0;

        for (int weight : weights) {
            if (currentLoad + weight > capacity) {
                days++;
                currentLoad = 0;
            }
            currentLoad += weight;
        }

        return days <= d;
    };

    int left = *max_element(weights.begin(), weights.end());
    int right = accumulate(weights.begin(), weights.end(), 0);

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (canShip(mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}`,
      explanation: `C++ implementation using STL algorithms.

max_element finds the heaviest package (lower bound).
accumulate computes sum of all weights (upper bound).

The greedy simulation in canShip works because we must ship packages in order - we can't skip a package to optimize loading.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int shipWithinDays(int[] weights, int d) {
    int left = 0, right = 0;

    for (int w : weights) {
        left = Math.max(left, w);
        right += w;
    }

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (canShip(weights, mid, d)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}

private boolean canShip(int[] weights, int capacity, int d) {
    int days = 1, currentLoad = 0;

    for (int weight : weights) {
        if (currentLoad + weight > capacity) {
            days++;
            currentLoad = 0;
        }
        currentLoad += weight;
    }

    return days <= d;
}`,
      explanation: `Java version computing bounds in a single loop.

The simulation is greedy: always add the next package to the current day if possible, otherwise start a new day.

This greedy approach is optimal because:
1. Packages must be shipped in order
2. Starting a new day earlier doesn't help - it can only increase total days
3. So we pack as much as possible each day`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'weights = [1,2,3,4,5,6,7,8,9,10], d = 5. left = 10 (max), right = 55 (sum).',
      state: { left: '10', right: '55', d: '5' },
    },
    {
      step: 2,
      description: 'mid = 32. Simulate: [1-10 all fit in 1 day]. Days = 1 <= 5. right = 32.',
      state: { left: '10', right: '32', mid: '32', days: '1' },
    },
    {
      step: 3,
      description: 'mid = 21. Days: [1,2,3,4,5,6]=21, [7,8]=15, [9,10]=19. Days = 3 <= 5. right = 21.',
      state: { left: '10', right: '21', mid: '21', days: '3' },
    },
    {
      step: 4,
      description: 'mid = 15. Days: [1,2,3,4,5]=15, [6,7]=13, [8]=8, [9]=9, [10]=10. Days = 5 <= 5. right = 15.',
      state: { left: '10', right: '15', mid: '15', days: '5' },
    },
    {
      step: 5,
      description: 'mid = 12. Days: [1,2,3,4]=10, [5,6]=11, [7]=7, [8]=8, [9]=9, [10]=10. Days = 6 > 5. left = 13.',
      state: { left: '13', right: '15', mid: '12', days: '6' },
    },
    {
      step: 6,
      description: 'mid = 14. Days: [1,2,3,4]=10, [5,6]=11, [7]=7, [8]=8, [9]=9, [10]=10. Days = 6 > 5. left = 15.',
      state: { left: '15', right: '15', mid: '14', days: '6' },
    },
    {
      step: 7,
      description: 'left == right = 15. Return 15.',
      state: { result: '15' },
    },
  ],
};
