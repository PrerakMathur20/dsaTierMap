import type { ProblemContent } from '../types';

export const content140: ProblemContent = {
  statement: `Given two integers left and right that represent the range [left, right], return the bitwise AND of all numbers in this range, inclusive.`,

  examples: [
    {
      input: 'left = 5, right = 7',
      output: '4',
      explanation: '5 AND 6 AND 7 = 101 AND 110 AND 111 = 100 = 4.',
    },
    {
      input: 'left = 0, right = 0',
      output: '0',
      explanation: '0 AND 0 = 0.',
    },
    {
      input: 'left = 1, right = 2147483647',
      output: '0',
      explanation: 'Range includes numbers with all bit patterns.',
    },
  ],

  constraints: [
    '0 <= left <= right <= 2^31 - 1',
  ],

  hints: [
    'AND of consecutive numbers quickly becomes 0 in lower bits.',
    'Any bit that changes in the range will AND to 0.',
    'Find common prefix of left and right.',
    'Bits after first differing position all become 0.',
    'Count shifts needed until left == right.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'AND all numbers in range.',
      timeComplexity: 'O(right - left)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Too slow for large ranges.',
    },
    {
      name: 'Optimized',
      summary: 'Find common prefix by right-shifting.',
      timeComplexity: 'O(32)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Brian Kernighan: clear rightmost bits of right.',
      timeComplexity: 'O(32)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Alternative approach.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def rangeBitwiseAnd(left: int, right: int) -> int:
    shift = 0

    # Find common prefix by shifting both until equal
    while left != right:
        left >>= 1
        right >>= 1
        shift += 1

    # Shift back to restore the common prefix
    return left << shift`,
      explanation: `Common prefix approach.

Key insight: AND of range keeps only common prefix.

Why? Consider range [5, 7]:
- 5 = 101
- 6 = 110
- 7 = 111

In any range from left to right:
- If left != right, at some point we transition
  from ...0xxx to ...1000
- This means the AND has 0 in all those positions

So the answer is the common prefix of left and right,
padded with zeros.

Algorithm:
1. Right-shift both until they're equal
2. Count number of shifts
3. Left-shift back to pad with zeros

Example: left=5 (101), right=7 (111)
- 5 >> 1 = 2, 7 >> 1 = 3, shift = 1
- 2 >> 1 = 1, 3 >> 1 = 1, shift = 2
- left == right == 1
- Return 1 << 2 = 4 (100)

Time: O(32) = O(1)`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def rangeBitwiseAnd(left: int, right: int) -> int:
    # Keep clearing rightmost bit of right until right <= left
    while right > left:
        right &= right - 1

    return right`,
      explanation: `Brian Kernighan's approach.

right & (right - 1) clears the rightmost set bit.

Idea:
- Keep clearing rightmost bit of right
- Until right <= left
- The remaining bits are the common prefix

Why this works:
- Any bit set in right but not in left
  means the range includes the transition point
- At transition, that bit ANDs to 0
- Clearing such bits eventually gives common prefix

Example: left=5, right=7
- 7 > 5: 7 & 6 = 111 & 110 = 110 = 6
- 6 > 5: 6 & 5 = 110 & 101 = 100 = 4
- 4 <= 5: return 4

This often requires fewer iterations than
the shift approach when numbers differ mainly
in lower bits.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int rangeBitwiseAnd(int left, int right) {
    int shift = 0;
    while (left != right) {
        left >>= 1;
        right >>= 1;
        shift++;
    }
    return left << shift;
}`,
      explanation: `Find common prefix by right-shifting.

AND of a range keeps only bits shared by all numbers in the range. Any bit that changes within the range will become 0. Shift both left and right until equal (common prefix found), then shift back.

Time: O(32) = O(1)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int rangeBitwiseAnd(int left, int right) {
        int shift = 0;

        while (left != right) {
            left >>= 1;
            right >>= 1;
            shift++;
        }

        return left << shift;
    }

    // Kernighan's approach
    public int rangeBitwiseAnd2(int left, int right) {
        while (right > left) {
            right &= right - 1;
        }
        return right;
    }
}`,
      explanation: `Java implementation.

This problem teaches:
- Bitwise AND properties
- Common prefix concept
- Range operations

Applications:
- IP address subnet masking
- Finding common bits in sets
- Range query optimization

The key insight is recognizing that consecutive
numbers differ in lower bits, so AND naturally
zeros out non-common bits.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'left = 5 (101), right = 7 (111). Find common prefix.',
      state: { left: '101', right: '111', shift: '0' },
    },
    {
      step: 2,
      description: 'Shift: left = 10, right = 11. Still not equal.',
      state: { left: '10', right: '11', shift: '1' },
    },
    {
      step: 3,
      description: 'Shift: left = 1, right = 1. Equal!',
      state: { left: '1', right: '1', shift: '2' },
    },
    {
      step: 4,
      description: 'Return left << shift = 1 << 2 = 4 (100).',
      state: { result: '4' },
    },
  ],
};
