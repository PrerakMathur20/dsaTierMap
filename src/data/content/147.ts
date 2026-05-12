import type { ProblemContent } from '../types';

export const content147: ProblemContent = {
  statement: `A company is planning to interview 2n people. Given the array costs where costs[i] = [aCosti, bCosti], the cost of flying the ith person to city A is aCosti, and the cost of flying the ith person to city B is bCosti. Return the minimum cost to fly every person to a city such that exactly n people arrive in each city.`,

  examples: [
    {
      input: 'costs = [[10,20],[30,200],[400,50],[30,20]]',
      output: '110',
      explanation: 'Send persons 0,1 to A, persons 2,3 to B. Cost: 10+30+50+20=110.',
    },
    {
      input: 'costs = [[259,770],[448,54],[926,667],[184,139],[840,118],[577,469]]',
      output: '1859',
      explanation: 'Optimal assignment minimizes total cost.',
    },
    {
      input: 'costs = [[515,563],[451,713],[537,709],[343,819],[855,779],[457,60],[650,359],[631,42]]',
      output: '3086',
      explanation: 'Balance assignment to minimize total.',
    },
  ],

  constraints: [
    '2 * n == costs.length',
    '2 <= costs.length <= 100',
    'costs.length is even',
    '1 <= aCosti, bCosti <= 1000',
  ],

  hints: [
    'If everyone goes to A, what\'s the cost?',
    'Moving one person from A to B costs (bCost - aCost).',
    'Sort by (aCost - bCost) = savings from going to A.',
    'Send first n to A (biggest savings), rest to B.',
    'Greedy based on relative cost difference.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all combinations of n people to A.',
      timeComplexity: 'O(C(2n,n))',
      spaceComplexity: 'O(n)',
      whenToUse: 'Exponential, too slow.',
    },
    {
      name: 'Optimized',
      summary: 'Greedy: sort by cost difference.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same greedy approach. Clean implementation.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def twoCitySchedCost(costs: list[list[int]]) -> int:
    # Sort by (aCost - bCost)
    # Negative means A is cheaper, positive means B is cheaper
    costs.sort(key=lambda x: x[0] - x[1])

    total = 0
    n = len(costs) // 2

    # First n people go to A (they save most by going to A)
    for i in range(n):
        total += costs[i][0]  # City A

    # Last n people go to B
    for i in range(n, 2 * n):
        total += costs[i][1]  # City B

    return total`,
      explanation: `Greedy by cost difference.

Key insight: Sort by relative advantage.

For person i:
- aCost - bCost = how much cheaper A is
- If negative, A is cheaper
- If positive, B is cheaper

Sort by (aCost - bCost) ascending:
- First half: people who benefit most from A
- Second half: people who benefit most from B

Send first n to A, last n to B.

Example: [[10,20],[30,200],[400,50],[30,20]]
Differences: [-10, -170, 350, 10]
Sorted by diff: [[30,200],[10,20],[30,20],[400,50]]
First 2 to A: 30 + 10 = 40
Last 2 to B: 20 + 50 = 70
Total: 110

Time: O(n log n) for sorting
Space: O(1) or O(n) depending on sort implementation`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def twoCitySchedCost(costs: list[list[int]]) -> int:
    # Alternative perspective: start with everyone to A
    total = sum(c[0] for c in costs)

    # Calculate refund for switching to B
    refunds = [c[1] - c[0] for c in costs]  # Negative = save by switching

    # Sort and take n best switches
    refunds.sort()

    # Apply n best refunds (most negative = most savings)
    n = len(costs) // 2
    total += sum(refunds[:n])

    return total`,
      explanation: `Alternative: switch perspective.

Start by sending everyone to city A.
Total cost = sum of all aCosts.

Now select n people to switch to B:
- Switching person i: cost changes by (bCost - aCost)
- Negative change = savings

Sort the changes, take n smallest (most negative).
Apply those switches.

This shows the problem is really about:
"Which n people should go to B to minimize total?"

Both approaches give same answer but
different intuition.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int twoCitySchedCost(vector<vector<int>>& costs) {
    // Sort by (aCost - bCost): most advantageous for A first
    sort(costs.begin(), costs.end(), [](const vector<int>& a, const vector<int>& b) {
        return (a[0] - a[1]) < (b[0] - b[1]);
    });

    int total = 0;
    int n = costs.size() / 2;

    for (int i = 0; i < n; i++)     total += costs[i][0];  // city A
    for (int i = n; i < 2*n; i++)   total += costs[i][1];  // city B

    return total;
}`,
      explanation: `Greedy by cost difference.

Sort by (aCost - bCost). The first n people (most advantage going to A) go to A; the rest go to B. This minimizes total cost.

Time: O(n log n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int twoCitySchedCost(int[][] costs) {
        // Sort by cost difference
        Arrays.sort(costs, (a, b) -> (a[0] - a[1]) - (b[0] - b[1]));

        int total = 0;
        int n = costs.length / 2;

        for (int i = 0; i < n; i++) {
            total += costs[i][0];  // City A
        }

        for (int i = n; i < 2 * n; i++) {
            total += costs[i][1];  // City B
        }

        return total;
    }
}`,
      explanation: `Java implementation.

This problem demonstrates:
- Greedy selection based on relative costs
- Sorting by "opportunity cost"
- Assignment problems

The key insight: absolute costs don't matter,
only relative costs (differences) do.

Similar problems:
- Assign tasks to workers
- Load balancing
- Resource allocation with constraints

This is a special case of the Assignment Problem,
which in general requires Hungarian algorithm
but here greedy works due to the simple structure.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'costs = [[10,20],[30,200],[400,50],[30,20]]. Calculate differences.',
      state: { differences: '[-10, -170, 350, 10]' },
    },
    {
      step: 2,
      description: 'Sort by difference: [[30,200],[10,20],[30,20],[400,50]].',
      state: { sorted: 'diff order: -170, -10, 10, 350' },
    },
    {
      step: 3,
      description: 'First n=2 to city A: costs[0][0]=30, costs[1][0]=10.',
      state: { cityA: '[30, 10]', costA: '40' },
    },
    {
      step: 4,
      description: 'Last n=2 to city B: costs[2][1]=20, costs[3][1]=50.',
      state: { cityB: '[20, 50]', costB: '70' },
    },
    {
      step: 5,
      description: 'Total = 40 + 70 = 110.',
      state: { result: '110' },
    },
  ],
};
