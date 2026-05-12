import type { ProblemContent } from '../types';

export const content45: ProblemContent = {
  statement: `You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?`,

  examples: [
    {
      input: 'n = 2',
      output: '2',
      explanation: 'Two ways: (1+1) or (2).',
    },
    {
      input: 'n = 3',
      output: '3',
      explanation: 'Three ways: (1+1+1), (1+2), (2+1).',
    },
  ],

  constraints: [
    '1 <= n <= 45',
  ],

  hints: [
    'To reach step n, you came from either step n-1 or step n-2.',
    'ways(n) = ways(n-1) + ways(n-2)',
    'This is exactly the Fibonacci sequence!',
    'Base cases: ways(1) = 1, ways(2) = 2.',
    'Can optimize space to O(1) by only keeping last two values.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Recursion without memoization.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Too slow, repeated subproblems.',
    },
    {
      name: 'Optimized',
      summary: 'DP with memoization or bottom-up tabulation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard DP approach.',
    },
    {
      name: 'Best',
      summary: 'Space-optimized DP: only keep last two values.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Same as Fibonacci.',
    },
  ],

  solutions: [
    {
      approach: 'Best',
      language: 'Python',
      code: `def climbStairs(n: int) -> int:
    if n <= 2:
        return n

    prev2, prev1 = 1, 2  # ways(1), ways(2)

    for i in range(3, n + 1):
        current = prev1 + prev2
        prev2 = prev1
        prev1 = current

    return prev1`,
      explanation: `Space-optimized Fibonacci.

Recurrence: ways(n) = ways(n-1) + ways(n-2)
- To reach step n, either came from step n-1 (1 step) or n-2 (2 steps)

Base cases:
- ways(1) = 1: only one way (take 1 step)
- ways(2) = 2: two ways (1+1 or 2)

We only need the last two values, so no need for full array.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int climbStairs(int n) {
    if (n <= 2) return n;

    int prev2 = 1, prev1 = 2;

    for (int i = 3; i <= n; i++) {
        int current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      explanation: `C++ implementation with O(1) space.

Alternative: Matrix exponentiation for O(log n) time, but overkill for n <= 45.

The Fibonacci sequence:
1, 1, 2, 3, 5, 8, 13, 21, 34, 55, ...

Climbing stairs (starting from n=1):
1, 2, 3, 5, 8, 13, 21, 34, 55, ...

They're the same sequence, just offset by one position!`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int climbStairs(int n) {
    if (n <= 2) return n;

    int prev2 = 1, prev1 = 2;

    for (int i = 3; i <= n; i++) {
        int current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      explanation: `Java version.

This problem introduces the fundamental DP pattern:
1. Define state: ways[i] = number of ways to reach step i
2. Find recurrence: ways[i] = ways[i-1] + ways[i-2]
3. Identify base cases: ways[1] = 1, ways[2] = 2
4. Optimize space if possible

This pattern applies to many DP problems with different recurrences.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'n = 5. Initialize prev2 = 1, prev1 = 2.',
      state: { prev2: '1', prev1: '2', i: '3' },
    },
    {
      step: 2,
      description: 'i = 3: current = 2 + 1 = 3. Update: prev2 = 2, prev1 = 3.',
      state: { prev2: '2', prev1: '3', i: '4' },
    },
    {
      step: 3,
      description: 'i = 4: current = 3 + 2 = 5. Update: prev2 = 3, prev1 = 5.',
      state: { prev2: '3', prev1: '5', i: '5' },
    },
    {
      step: 4,
      description: 'i = 5: current = 5 + 3 = 8. Update: prev2 = 5, prev1 = 8.',
      state: { prev2: '5', prev1: '8' },
    },
    {
      step: 5,
      description: 'Return prev1 = 8. There are 8 ways to climb 5 stairs.',
      state: { result: '8' },
    },
  ],
};
