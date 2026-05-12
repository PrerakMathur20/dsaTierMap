import type { ProblemContent } from '../types';

export const content135: ProblemContent = {
  statement: `Given an integer array nums, in which exactly two elements appear only once and all the other elements appear exactly twice. Find the two elements that appear only once. You can return the answer in any order. You must write an algorithm that runs in linear runtime complexity and uses only constant extra space.`,

  examples: [
    {
      input: 'nums = [1,2,1,3,2,5]',
      output: '[3,5]',
      explanation: '[5,3] is also valid. 3 and 5 appear once.',
    },
    {
      input: 'nums = [-1,0]',
      output: '[-1,0]',
      explanation: 'Both appear once.',
    },
    {
      input: 'nums = [0,1]',
      output: '[0,1]',
      explanation: 'Both appear once.',
    },
  ],

  constraints: [
    '2 <= nums.length <= 3 * 10^4',
    '-2^31 <= nums[i] <= 2^31 - 1',
    'Each integer appears exactly twice except for two integers which appear exactly once',
  ],

  hints: [
    'XOR all elements gives xor = a ^ b.',
    'a and b differ in at least one bit.',
    'Find any differing bit (e.g., rightmost set bit).',
    'Partition numbers by that bit: a in one group, b in other.',
    'XOR each group separately to get a and b.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Hash map to count frequencies.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but uses extra space.',
    },
    {
      name: 'Optimized',
      summary: 'XOR then partition by differing bit.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same approach with clean bit extraction.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def singleNumber(nums: list[int]) -> list[int]:
    # Step 1: XOR all numbers
    xor_all = 0
    for num in nums:
        xor_all ^= num
    # xor_all = a ^ b

    # Step 2: Find rightmost set bit (a and b differ here)
    diff_bit = xor_all & (-xor_all)  # Isolate rightmost 1

    # Step 3: Partition and XOR
    a, b = 0, 0
    for num in nums:
        if num & diff_bit:
            a ^= num  # Group with this bit set
        else:
            b ^= num  # Group without this bit

    return [a, b]`,
      explanation: `XOR with bit partitioning.

Step 1: XOR all elements
- Pairs cancel: a^a = 0
- Result: xor_all = a ^ b (the two singles)

Step 2: Find differing bit
- Since a != b, at least one bit differs
- xor_all & (-xor_all) gets rightmost set bit
- This bit is 1 in one of a,b and 0 in other

Step 3: Partition by that bit
- Numbers with bit=1: includes one of a,b, plus pairs
- Numbers with bit=0: includes other of a,b, plus pairs
- XOR each group: pairs cancel, single remains

Example: [1,2,1,3,2,5]
- XOR all: 1^2^1^3^2^5 = 3^5 = 6 (binary 110)
- Rightmost bit: 6 & -6 = 2 (binary 010)
- Group 1 (bit 2 set): 2, 3, 2 -> XOR = 3
- Group 2 (bit 2 not set): 1, 1, 5 -> XOR = 5

Time: O(n), Space: O(1)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `from collections import Counter

def singleNumber(nums: list[int]) -> list[int]:
    count = Counter(nums)
    return [num for num, cnt in count.items() if cnt == 1]`,
      explanation: `Hash map counting.

Count frequency of each number.
Return those with count = 1.

Simple but uses O(n) space.
The bit manipulation approach is the
intended constant-space solution.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

vector<int> singleNumber(vector<int>& nums) {
    // Step 1: XOR all to get a^b
    int xorAll = 0;
    for (int num : nums) xorAll ^= num;

    // Step 2: Find rightmost differing bit
    int diffBit = xorAll & (-xorAll);

    // Step 3: Partition and XOR separately
    int a = 0, b = 0;
    for (int num : nums) {
        if (num & diffBit) a ^= num;
        else               b ^= num;
    }
    return {a, b};
}`,
      explanation: `XOR with bit partitioning.

XOR all elements to get a^b. Find a differing bit (rightmost set bit of a^b). Partition all numbers by that bit; pairs cancel within each group, leaving one of the two singles in each group.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int[] singleNumber(int[] nums) {
        // XOR all numbers
        int xorAll = 0;
        for (int num : nums) {
            xorAll ^= num;
        }

        // Find rightmost set bit
        // Handle Integer.MIN_VALUE edge case
        int diffBit = xorAll & (-xorAll);

        // Partition and XOR
        int a = 0, b = 0;
        for (int num : nums) {
            if ((num & diffBit) != 0) {
                a ^= num;
            } else {
                b ^= num;
            }
        }

        return new int[]{a, b};
    }
}`,
      explanation: `Java implementation.

Key trick: x & (-x) isolates rightmost set bit.

Why? In two's complement:
- -x = ~x + 1
- ~x flips all bits
- +1 flips back all bits to the right of
  rightmost 0, plus that 0 to 1
- ANDing keeps only the rightmost 1

Example: x = 6 (0110)
- -x = 1010 (in 4-bit two's complement)
- x & -x = 0010

This problem extends Single Number elegantly:
- One single: just XOR
- Two singles: XOR + partition
- Three singles: Would need different approach`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [1,2,1,3,2,5]. XOR all elements.',
      state: { xorAll: '1^2^1^3^2^5 = 6 (binary 110)' },
    },
    {
      step: 2,
      description: 'Find rightmost set bit: 6 & -6 = 2.',
      state: { diffBit: '2 (binary 010)' },
    },
    {
      step: 3,
      description: 'Partition: bit 2 set vs not set.',
      state: { group1: '[2,3,2]', group2: '[1,1,5]' },
    },
    {
      step: 4,
      description: 'XOR group1: 2^3^2 = 3.',
      state: { a: '3' },
    },
    {
      step: 5,
      description: 'XOR group2: 1^1^5 = 5.',
      state: { b: '5', result: '[3,5]' },
    },
  ],
};
