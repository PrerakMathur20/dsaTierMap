import type { ProblemContent } from '../types';

export const content164: ProblemContent = {
  statement: `You are given two jugs with capacities x liters and y liters. You have an infinite supply of water. Determine whether it is possible to measure exactly z liters using these two jugs. The allowed operations are: Fill any jug completely with water. Empty any jug. Pour water from one jug into another until the receiving jug is full or the transferring jug is empty.`,

  examples: [
    {
      input: 'x = 3, y = 5, z = 4',
      output: 'true',
      explanation: 'Fill 5L jug, pour into 3L until full (leaving 2L), empty 3L, pour 2L into 3L, fill 5L, pour into 3L (which has 2L) leaving 4L.',
    },
    {
      input: 'x = 2, y = 6, z = 5',
      output: 'false',
      explanation: 'Can only measure multiples of gcd(2,6)=2.',
    },
    {
      input: 'x = 1, y = 2, z = 3',
      output: 'true',
      explanation: 'Fill both jugs: 1 + 2 = 3.',
    },
  ],

  constraints: [
    '1 <= x, y, z <= 10^6',
  ],

  hints: [
    'Think in terms of GCD.',
    'Can measure any multiple of gcd(x, y).',
    'Bezout\'s identity: ax + by = gcd(x,y).',
    'z must be multiple of gcd(x, y).',
    'Also z <= x + y (can\'t exceed total capacity).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'BFS on all possible states (a, b).',
      timeComplexity: 'O(x * y)',
      spaceComplexity: 'O(x * y)',
      whenToUse: 'For small values or path finding.',
    },
    {
      name: 'Optimized',
      summary: 'Math: z divisible by gcd(x, y).',
      timeComplexity: 'O(log(min(x,y)))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same GCD approach.',
      timeComplexity: 'O(log(min(x,y)))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from math import gcd

def canMeasureWater(x: int, y: int, z: int) -> bool:
    # Can't measure more than total capacity
    if z > x + y:
        return False

    # z must be a multiple of gcd(x, y)
    return z % gcd(x, y) == 0`,
      explanation: `Mathematical solution using GCD.

Bezout's identity states:
For any integers x, y, there exist integers a, b such that:
ax + by = gcd(x, y)

This means we can measure any multiple of gcd(x, y).

Operations translate to:
- Fill x jug: +x liters
- Empty x jug: -x liters
- Same for y jug

Net result is always of form ax + by = k * gcd(x, y).

Conditions for measuring z:
1. z <= x + y (can't exceed total capacity)
2. z % gcd(x, y) == 0 (must be achievable)

Example: x=3, y=5, z=4
- gcd(3, 5) = 1
- 4 % 1 = 0 ✓
- 4 <= 3 + 5 = 8 ✓
- Possible!

Time: O(log(min(x,y))) for GCD
Space: O(1)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `from collections import deque

def canMeasureWater(x: int, y: int, z: int) -> bool:
    if z > x + y:
        return False

    visited = set()
    queue = deque([(0, 0)])
    visited.add((0, 0))

    while queue:
        a, b = queue.popleft()

        if a == z or b == z or a + b == z:
            return True

        # Generate all possible next states
        states = [
            (x, b),      # Fill jug 1
            (a, y),      # Fill jug 2
            (0, b),      # Empty jug 1
            (a, 0),      # Empty jug 2
            # Pour jug 1 -> jug 2
            (a - min(a, y - b), b + min(a, y - b)),
            # Pour jug 2 -> jug 1
            (a + min(b, x - a), b - min(b, x - a)),
        ]

        for state in states:
            if state not in visited:
                visited.add(state)
                queue.append(state)

    return False`,
      explanation: `BFS approach exploring all states.

State: (amount in jug 1, amount in jug 2)

Operations:
1. Fill jug 1 to capacity
2. Fill jug 2 to capacity
3. Empty jug 1
4. Empty jug 2
5. Pour jug 1 into jug 2
6. Pour jug 2 into jug 1

BFS finds if target z is reachable.
Also useful when we need the actual sequence of operations.

Time: O(x * y) states
Space: O(x * y) for visited set

This is too slow for large values but demonstrates
the problem as graph traversal.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

bool canMeasureWater(int x, int y, int z) {
    if (z > x + y) return false;
    return z % __gcd(x, y) == 0;
}`,
      explanation: `Mathematical solution using GCD (Bezout's identity).

Any amount measurable with jugs x and y is a multiple of gcd(x, y). Also, z cannot exceed x + y (total capacity). Two conditions: z <= x + y AND z % gcd(x, y) == 0.

Time: O(log(min(x,y)))
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public boolean canMeasureWater(int x, int y, int z) {
        if (z > x + y) {
            return false;
        }
        return z % gcd(x, y) == 0;
    }

    private int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }
}`,
      explanation: `Java implementation.

This is the classic "Die Hard 3" puzzle:
- Bruce Willis and Samuel L. Jackson
- 3-gallon and 5-gallon jugs
- Need exactly 4 gallons

The mathematical insight (Bezout's identity)
transforms an exploration problem into a
simple GCD computation.

This problem teaches:
- Recognizing mathematical structure
- Number theory in algorithm design
- When to use BFS vs. math`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'x=3, y=5, z=4. Check z <= x+y: 4 <= 8. OK.',
      state: { check: 'capacity OK' },
    },
    {
      step: 2,
      description: 'Compute gcd(3, 5) = 1.',
      state: { gcd: '1' },
    },
    {
      step: 3,
      description: 'Check z % gcd: 4 % 1 = 0. OK!',
      state: { divisible: 'true' },
    },
    {
      step: 4,
      description: 'Return true.',
      state: { result: 'true' },
    },
  ],
};
