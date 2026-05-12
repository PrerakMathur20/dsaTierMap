import type { ProblemContent } from '../types';

export const content133: ProblemContent = {
  statement: `Given a non-empty array of integers nums, every element appears twice except for one. Find that single one. You must implement a solution with a linear runtime complexity and use only constant extra space.`,

  examples: [
    {
      input: 'nums = [2,2,1]',
      output: '1',
      explanation: '1 appears once, 2 appears twice.',
    },
    {
      input: 'nums = [4,1,2,1,2]',
      output: '4',
      explanation: '4 appears once, others appear twice.',
    },
    {
      input: 'nums = [1]',
      output: '1',
      explanation: 'Single element array.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 3 * 10^4',
    '-3 * 10^4 <= nums[i] <= 3 * 10^4',
    'Each element appears twice except for one element which appears once',
  ],

  hints: [
    'XOR of two same numbers is 0.',
    'XOR of any number with 0 is the number itself.',
    'XOR is commutative and associative.',
    'XOR all elements: pairs cancel out!',
    'Result is the single number.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Use hash set to track seen elements.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but uses extra space.',
    },
    {
      name: 'Optimized',
      summary: 'XOR all elements together.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'XOR approach. Elegant bit manipulation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def singleNumber(nums: list[int]) -> int:
    result = 0
    for num in nums:
        result ^= num
    return result

# One-liner using reduce
from functools import reduce
def singleNumber(nums: list[int]) -> int:
    return reduce(lambda x, y: x ^ y, nums)`,
      explanation: `XOR all elements.

XOR properties:
- a ^ a = 0 (same numbers cancel)
- a ^ 0 = a (identity)
- a ^ b ^ c = a ^ (b ^ c) (associative)
- a ^ b = b ^ a (commutative)

Example: [4,1,2,1,2]
4 ^ 1 ^ 2 ^ 1 ^ 2
= 4 ^ (1 ^ 1) ^ (2 ^ 2)  (reorder)
= 4 ^ 0 ^ 0
= 4

Why it works:
- All pairs XOR to 0
- 0 XOR single_number = single_number

This is one of the most elegant bit manipulation
solutions in algorithms.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def singleNumber(nums: list[int]) -> int:
    seen = set()

    for num in nums:
        if num in seen:
            seen.remove(num)
        else:
            seen.add(num)

    return seen.pop()

# Alternative: Math approach
def singleNumber(nums: list[int]) -> int:
    # 2 * (sum of unique) - sum of all = single number
    return 2 * sum(set(nums)) - sum(nums)`,
      explanation: `Hash set approach.

For each number:
- If seen before, remove it
- If new, add it
- At end, only single number remains

Math approach:
- Let single = x, others = a, b, c, ...
- sum(nums) = x + 2a + 2b + 2c + ...
- sum(set) = x + a + b + c + ...
- 2*sum(set) - sum(nums) = x

Both use O(n) space, not meeting constraint.
The XOR approach is the intended solution.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int singleNumber(vector<int>& nums) {
    int result = 0;
    for (int num : nums) result ^= num;
    return result;
}`,
      explanation: `XOR all elements together.

XOR properties: a^a=0 (pairs cancel), a^0=a (identity).
All duplicate pairs cancel out, leaving only the single number.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int singleNumber(int[] nums) {
        int result = 0;
        for (int num : nums) {
            result ^= num;
        }
        return result;
    }
}`,
      explanation: `Java implementation.

This problem teaches XOR fundamentals:
- Bit-by-bit operation
- Self-inverse property (a ^ a = 0)
- Identity element (a ^ 0 = a)

XOR is used in many algorithms:
- Finding duplicates
- Swapping without temp variable
- Error detection (parity)
- Cryptography (one-time pad)

The key insight is that XOR naturally
"cancels out" duplicate elements.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [4,1,2,1,2]. Start with result = 0.',
      state: { result: '0 (binary: 0000)' },
    },
    {
      step: 2,
      description: '0 ^ 4 = 4.',
      state: { result: '4 (binary: 0100)' },
    },
    {
      step: 3,
      description: '4 ^ 1 = 5.',
      state: { result: '5 (binary: 0101)' },
    },
    {
      step: 4,
      description: '5 ^ 2 = 7.',
      state: { result: '7 (binary: 0111)' },
    },
    {
      step: 5,
      description: '7 ^ 1 = 6.',
      state: { result: '6 (binary: 0110)' },
    },
    {
      step: 6,
      description: '6 ^ 2 = 4. Final answer!',
      state: { result: '4 (binary: 0100)' },
    },
  ],
};
