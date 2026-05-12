import type { ProblemContent } from '../types';

export const content143: ProblemContent = {
  statement: `There are n gas stations along a circular route, where the amount of gas at the ith station is gas[i]. You have a car with an unlimited gas tank and it costs cost[i] of gas to travel from the ith station to its next station (i + 1). You begin the journey with an empty tank at one of the gas stations. Given two integer arrays gas and cost, return the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return -1. If there exists a solution, it is guaranteed to be unique.`,

  examples: [
    {
      input: 'gas = [1,2,3,4,5], cost = [3,4,5,1,2]',
      output: '3',
      explanation: 'Start at station 3. Tank: 0+4-1=3, 3+5-2=6, 6+1-3=4, 4+2-4=2, 2+3-5=0.',
    },
    {
      input: 'gas = [2,3,4], cost = [3,4,3]',
      output: '-1',
      explanation: 'Total gas (9) < total cost (10). Impossible.',
    },
  ],

  constraints: [
    'n == gas.length == cost.length',
    '1 <= n <= 10^5',
    '0 <= gas[i], cost[i] <= 10^4',
  ],

  hints: [
    'If total gas < total cost, impossible.',
    'If total gas >= total cost, solution exists.',
    'If you run out at station i, start after i can\'t be 0..i-1.',
    'Greedy: track current tank, reset start when negative.',
    'Single pass finds the unique starting point.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try each station as starting point.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Greedy: reset start when tank goes negative.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same greedy approach. One pass.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def canCompleteCircuit(gas: list[int], cost: list[int]) -> int:
    total_tank = 0
    current_tank = 0
    start = 0

    for i in range(len(gas)):
        diff = gas[i] - cost[i]
        total_tank += diff
        current_tank += diff

        # Can't reach station i+1 from current start
        if current_tank < 0:
            # Try starting from i+1
            start = i + 1
            current_tank = 0

    # If total gas >= total cost, start position is valid
    return start if total_tank >= 0 else -1`,
      explanation: `Greedy with start reset.

Key insights:
1. If sum(gas) < sum(cost), no solution exists
2. If sum(gas) >= sum(cost), exactly one solution exists
3. If starting from A, you run out at B, then
   no station between A and B can be the answer

Algorithm:
- Track total_tank (global feasibility)
- Track current_tank (from current start)
- When current_tank < 0, reset start to i+1
- Finally check if total_tank >= 0

Why resetting works:
- If we can't reach i+1 starting from start
- Then we can't reach i+1 from any j in [start, i]
- Because at j, tank would be even less
- So start must be after i

Example: gas=[1,2,3,4,5], cost=[3,4,5,1,2]
- diff = [-2,-2,-2,3,3]
- i=0: current=-2<0, start=1, current=0
- i=1: current=-2<0, start=2, current=0
- i=2: current=-2<0, start=3, current=0
- i=3: current=3
- i=4: current=6
- total=0>=0, return start=3`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def canCompleteCircuit(gas: list[int], cost: list[int]) -> int:
    n = len(gas)

    for start in range(n):
        tank = 0
        success = True

        for i in range(n):
            idx = (start + i) % n
            tank += gas[idx] - cost[idx]

            if tank < 0:
                success = False
                break

        if success:
            return start

    return -1`,
      explanation: `Try each starting point.

For each start:
- Simulate the journey
- Track tank level
- If tank goes negative, this start fails
- If complete circuit, return start

Time: O(n²) - n starts, n stations each
Space: O(1)

The greedy solution is much faster but
this helps understand the problem.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
    int totalTank = 0, currentTank = 0, start = 0;

    for (int i = 0; i < (int)gas.size(); i++) {
        int diff = gas[i] - cost[i];
        totalTank += diff;
        currentTank += diff;
        if (currentTank < 0) {
            start = i + 1;
            currentTank = 0;
        }
    }

    return totalTank >= 0 ? start : -1;
}`,
      explanation: `Greedy with start reset.

If total gas >= total cost a solution exists. Track current tank from the current start candidate; when it goes negative, no station from the current start to i can work, so try i+1.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        int totalTank = 0;
        int currentTank = 0;
        int start = 0;

        for (int i = 0; i < gas.length; i++) {
            int diff = gas[i] - cost[i];
            totalTank += diff;
            currentTank += diff;

            if (currentTank < 0) {
                start = i + 1;
                currentTank = 0;
            }
        }

        return totalTank >= 0 ? start : -1;
    }
}`,
      explanation: `Java implementation.

The uniqueness guarantee simplifies the problem:
- If solution exists, it's unique
- Our greedy finds it in one pass

Without uniqueness, we'd need to verify:
- The found start actually completes the circuit
- But the math guarantees it works

This problem teaches:
- Circular array traversal
- Greedy with global/local tracking
- Prefix sum insights (cumulative tank)

Real applications:
- Resource allocation with cyclic dependencies
- Circular buffer management`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'gas=[1,2,3,4,5], cost=[3,4,5,1,2]. diff=[-2,-2,-2,3,3].',
      state: { start: '0', totalTank: '0', currentTank: '0' },
    },
    {
      step: 2,
      description: 'i=0: total=-2, current=-2<0, reset start=1.',
      state: { start: '1', totalTank: '-2', currentTank: '0' },
    },
    {
      step: 3,
      description: 'i=1: total=-4, current=-2<0, reset start=2.',
      state: { start: '2', totalTank: '-4', currentTank: '0' },
    },
    {
      step: 4,
      description: 'i=2: total=-6, current=-2<0, reset start=3.',
      state: { start: '3', totalTank: '-6', currentTank: '0' },
    },
    {
      step: 5,
      description: 'i=3,4: total=-3, then 0. current=3, then 6.',
      state: { start: '3', totalTank: '0', currentTank: '6' },
    },
    {
      step: 6,
      description: 'totalTank=0>=0, return start=3.',
      state: { result: '3' },
    },
  ],
};
