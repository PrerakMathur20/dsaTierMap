import type { ProblemContent } from '../types';

export const content151: ProblemContent = {
  statement: `You are given a 0-indexed binary string s of length n. You can apply two types of operations any number of times: Choose an index i and invert all characters from index 0 to index i (inclusive), with a cost of i + 1. Choose an index i and invert all characters from index i to index n - 1 (inclusive), with a cost of n - i. Return the minimum cost to make all characters of the string equal.`,

  examples: [
    {
      input: 's = "0011"',
      output: '2',
      explanation: 'Apply second operation with i=2 (cost 2). "0011" -> "0000".',
    },
    {
      input: 's = "010101"',
      output: '9',
      explanation: 'Multiple operations needed to make all equal.',
    },
  ],

  constraints: [
    '1 <= s.length == n <= 10^5',
    's[i] is either \'0\' or \'1\'',
  ],

  hints: [
    'At each transition (01 or 10), we must flip something.',
    'For transition at position i, can flip left or right side.',
    'Cost to flip left prefix: i+1. Cost to flip right suffix: n-i.',
    'Greedily choose cheaper flip at each transition.',
    'Sum of minimum costs at each transition point.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all operation sequences.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Exponential, too slow.',
    },
    {
      name: 'Optimized',
      summary: 'Greedy: handle each transition independently.',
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
      code: `def minimumCost(s: str) -> int:
    n = len(s)
    cost = 0

    for i in range(1, n):
        if s[i] != s[i - 1]:
            # Transition found at position i
            # Can flip [0, i-1] with cost i
            # Or flip [i, n-1] with cost n - i
            cost += min(i, n - i)

    return cost`,
      explanation: `Greedy approach handling transitions.

Key insight: Each transition (01 or 10) must be resolved.

For transition between position i-1 and i:
- Option 1: Flip prefix [0, i-1] -> cost = i
- Option 2: Flip suffix [i, n-1] -> cost = n - i
- Choose minimum

Why this is correct:
- Each flip toggles all bits in a range
- Multiple flips on same range cancel out
- Each transition can be handled independently
- Optimal is to handle each with minimum cost

Example: "0011" (n=4)
- Transition at i=2: s[1]='0', s[2]='1'
- min(2, 4-2) = min(2, 2) = 2
- Total cost: 2

Example: "010101" (n=6)
- Transitions at i=1,2,3,4,5
- Costs: min(1,5), min(2,4), min(3,3), min(4,2), min(5,1)
- = 1 + 2 + 3 + 2 + 1 = 9

Time: O(n), Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def minimumCost(s: str) -> int:
    # Alternative understanding:
    # Think of string as segments of same character
    # Need to merge all segments into one

    n = len(s)
    cost = 0

    # At each boundary between different chars,
    # we must flip to merge segments
    for i in range(n - 1):
        if s[i] != s[i + 1]:
            # Cost to flip left part or right part
            left_cost = i + 1
            right_cost = n - i - 1
            cost += min(left_cost, right_cost)

    return cost`,
      explanation: `Same algorithm, different indexing.

Viewing the problem as merging segments:
- "0011" = [00, 11] = 2 segments
- Need to convert to 1 segment
- At each boundary, flip cheaper side

The cost formula:
- Flip [0, i]: costs i + 1
- Flip [i+1, n-1]: costs n - (i+1) = n - i - 1

This matches the problem's operation costs.

Note: Both approaches are equivalent,
just using slightly different indices.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

long long minimumCost(string s) {
    int n = s.size();
    long long cost = 0;
    for (int i = 1; i < n; i++) {
        if (s[i] != s[i-1]) {
            cost += min(i, n - i);
        }
    }
    return cost;
}`,
      explanation: `Greedy approach handling transitions.

For each transition between s[i-1] and s[i], we must flip either the left prefix or the right suffix. The costs are i (flip [0,i-1]) and n-i (flip [i,n-1]). Greedily pick the minimum at each transition.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public long minimumCost(String s) {
        int n = s.length();
        long cost = 0;

        for (int i = 1; i < n; i++) {
            if (s.charAt(i) != s.charAt(i - 1)) {
                cost += Math.min(i, n - i);
            }
        }

        return cost;
    }
}`,
      explanation: `Java implementation.

Note: Return type is long because:
- n can be up to 10^5
- Each transition cost up to n/2
- Total can exceed int range

This problem teaches:
- Greedy decisions at transition points
- Symmetry in flip operations
- Linear scan with local decisions

The key insight is that transitions
can be handled independently without
affecting each other's optimal choice.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "0011", n = 4. Find transitions.',
      state: { transitions: 'at index 2 (0->1)' },
    },
    {
      step: 2,
      description: 'Transition at i=2: min(2, 4-2) = min(2, 2) = 2.',
      state: { cost: '2' },
    },
    {
      step: 3,
      description: 'No more transitions. Total cost = 2.',
      state: { result: '2' },
    },
  ],
};
