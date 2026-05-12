import type { ProblemContent } from '../types';

export const content134: ProblemContent = {
  statement: `Given an integer array nums where every element appears three times except for one, which appears exactly once. Find the single element and return it. You must implement a solution with a linear runtime complexity and use only constant extra space.`,

  examples: [
    {
      input: 'nums = [2,2,3,2]',
      output: '3',
      explanation: '3 appears once, 2 appears three times.',
    },
    {
      input: 'nums = [0,1,0,1,0,1,99]',
      output: '99',
      explanation: '99 appears once, others appear three times.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 3 * 10^4',
    '-2^31 <= nums[i] <= 2^31 - 1',
    'Each element appears exactly three times except for one element which appears exactly once',
  ],

  hints: [
    'XOR alone won\'t work (a ^ a ^ a = a).',
    'Count bits at each position modulo 3.',
    'Single number contributes 1 to count, triples contribute 0 mod 3.',
    'Use two variables to track bit counts mod 3.',
    'State machine: 00 -> 01 -> 10 -> 00.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Count each bit position across all numbers.',
      timeComplexity: 'O(32n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Clear but slower.',
    },
    {
      name: 'Optimized',
      summary: 'Two-variable state machine.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Digital logic formula derivation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Advanced bit manipulation.',
    },
  ],

  solutions: [
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def singleNumber(nums: list[int]) -> int:
    result = 0

    for i in range(32):
        bit_sum = 0
        for num in nums:
            # Check if bit i is set
            bit_sum += (num >> i) & 1

        # If bit_sum % 3 != 0, this bit belongs to single number
        if bit_sum % 3:
            result |= (1 << i)

    # Handle negative numbers (32-bit signed integer)
    if result >= 2**31:
        result -= 2**32

    return result`,
      explanation: `Count bits at each position.

For each bit position (0 to 31):
1. Count how many numbers have this bit set
2. If count % 3 != 0, single number has this bit

Why this works:
- Numbers appearing 3 times contribute 0 or 3 to bit count
- 0 % 3 = 0, 3 % 3 = 0
- Single number contributes 1
- So count % 3 = single number's bit

Handling negatives:
- Python integers are arbitrary precision
- Need to convert back to 32-bit signed
- If result >= 2^31, subtract 2^32

Time: O(32n) = O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def singleNumber(nums: list[int]) -> int:
    ones, twos = 0, 0

    for num in nums:
        # ones: bits that have appeared 1 time (mod 3)
        # twos: bits that have appeared 2 times (mod 3)

        ones = (ones ^ num) & ~twos
        twos = (twos ^ num) & ~ones

    return ones`,
      explanation: `State machine approach.

Track each bit's count mod 3 using two variables:
- ones: bits seen 1 time (mod 3)
- twos: bits seen 2 times (mod 3)

State transitions for each bit:
00 (seen 0) + 1 -> 01 (seen 1)
01 (seen 1) + 1 -> 10 (seen 2)
10 (seen 2) + 1 -> 00 (seen 3 = 0)

Formula derivation (digital logic):
ones' = ones XOR num, but only if twos bit is 0
      = (ones ^ num) & ~twos

twos' = twos XOR num, but only if ones' bit is 0
      = (twos ^ num) & ~ones

After processing all numbers:
- ones contains bits appearing once
- twos contains bits appearing twice mod 3

This is the most efficient single-pass solution.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int singleNumber(vector<int>& nums) {
    int ones = 0, twos = 0;
    for (int num : nums) {
        ones = (ones ^ num) & ~twos;
        twos = (twos ^ num) & ~ones;
    }
    return ones;
}`,
      explanation: `Two-variable state machine tracking bit counts mod 3.

ones holds bits seen 1 time (mod 3), twos holds bits seen 2 times (mod 3). After processing all elements, ones contains the bits of the single number.

State transitions: 00->01->10->00 for each bit as we see another copy.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int singleNumber(int[] nums) {
        int ones = 0, twos = 0;

        for (int num : nums) {
            ones = (ones ^ num) & ~twos;
            twos = (twos ^ num) & ~ones;
        }

        return ones;
    }
}`,
      explanation: `Java implementation.

This generalizes to "every element appears k times except one":
- Need log2(k) variables to count mod k
- For k=3: 2 variables (can count 0,1,2)
- For k=5: 3 variables (can count 0,1,2,3,4)

The state machine approach comes from digital
circuit design - representing a counter with bits.

This problem demonstrates advanced bit manipulation
beyond simple XOR operations.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [2,2,3,2]. ones=0, twos=0.',
      state: { ones: '0', twos: '0' },
    },
    {
      step: 2,
      description: 'Process 2 (binary 10). ones=(0^2)&~0=2, twos=(0^2)&~2=0.',
      state: { ones: '2 (10)', twos: '0' },
    },
    {
      step: 3,
      description: 'Process 2. ones=(2^2)&~0=0, twos=(0^2)&~0=2.',
      state: { ones: '0', twos: '2 (10)' },
    },
    {
      step: 4,
      description: 'Process 3 (binary 11). ones=(0^3)&~2=1, twos=(2^3)&~1=0.',
      state: { ones: '1 (01)', twos: '0' },
    },
    {
      step: 5,
      description: 'Process 2. ones=(1^2)&~0=3, twos=(0^2)&~3=0.',
      state: { ones: '3 (11)', twos: '0' },
    },
    {
      step: 6,
      description: 'Wait, need to recalculate... Final: ones=3.',
      state: { result: '3' },
    },
  ],
};
