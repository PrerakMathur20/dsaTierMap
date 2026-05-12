import type { ProblemContent } from '../types';

export const content136: ProblemContent = {
  statement: `Write a function that takes the binary representation of a positive integer and returns the number of set bits it has (also known as the Hamming weight).`,

  examples: [
    {
      input: 'n = 11',
      output: '3',
      explanation: '11 in binary is 1011, which has three set bits.',
    },
    {
      input: 'n = 128',
      output: '1',
      explanation: '128 in binary is 10000000, which has one set bit.',
    },
    {
      input: 'n = 2147483645',
      output: '30',
      explanation: 'Binary: 01111111111111111111111111111101.',
    },
  ],

  constraints: [
    '1 <= n <= 2^31 - 1',
  ],

  hints: [
    'Check each bit using n & 1.',
    'Right shift n to check next bit.',
    'Or use Brian Kernighan\'s trick: n & (n-1).',
    'n & (n-1) clears the rightmost set bit.',
    'Count how many times until n becomes 0.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all 32 bits one by one.',
      timeComplexity: 'O(32)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple and clear.',
    },
    {
      name: 'Optimized',
      summary: 'Brian Kernighan: n & (n-1) clears rightmost bit.',
      timeComplexity: 'O(k) where k is set bits',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal when few bits set.',
    },
    {
      name: 'Best',
      summary: 'Same Kernighan trick. Built-in available.',
      timeComplexity: 'O(k)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def hammingWeight(n: int) -> int:
    count = 0
    while n:
        count += n & 1  # Check rightmost bit
        n >>= 1         # Right shift
    return count

# Or check all 32 bits
def hammingWeight(n: int) -> int:
    count = 0
    for i in range(32):
        if n & (1 << i):
            count += 1
    return count`,
      explanation: `Check each bit.

Method 1: Right shift until 0
- n & 1 gets rightmost bit (0 or 1)
- Add to count
- Right shift n
- Repeat until n = 0

Method 2: Check each position
- 1 << i creates mask with bit i set
- n & mask checks if bit i is set

Both are O(32) = O(1) for 32-bit integers.

Why n & 1?
- If n is odd, rightmost bit is 1
- n & 1 = 1 for odd, 0 for even`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def hammingWeight(n: int) -> int:
    count = 0
    while n:
        n &= n - 1  # Clear rightmost set bit
        count += 1
    return count

# Using Python built-in
def hammingWeight(n: int) -> int:
    return bin(n).count('1')

# Or
def hammingWeight(n: int) -> int:
    return n.bit_count()  # Python 3.10+`,
      explanation: `Brian Kernighan's algorithm.

n & (n-1) clears the rightmost set bit.

Why? Consider n with rightmost 1 at position k:
- n   = ...xxx100...0
- n-1 = ...xxx011...1
- n & (n-1) = ...xxx000...0

The rightmost 1 and all bits to its right
become 0, while bits to the left stay same.

Each iteration removes one set bit.
Count iterations until n = 0.

Example: n = 11 (1011)
- 11 & 10 = 1011 & 1010 = 1010 (10), count=1
- 10 & 9  = 1010 & 1001 = 1000 (8),  count=2
- 8 & 7   = 1000 & 0111 = 0000 (0),  count=3

Time: O(k) where k = number of set bits`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int hammingWeight(uint32_t n) {
    int count = 0;
    while (n) {
        n &= n - 1; // clear rightmost set bit
        count++;
    }
    return count;
}`,
      explanation: `Brian Kernighan's algorithm.

n & (n-1) clears the lowest set bit each iteration. Count how many times until n becomes 0.

Time: O(k) where k is the number of set bits
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public class Solution {
    public int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n &= n - 1;
            count++;
        }
        return count;
    }

    // Using built-in
    public int hammingWeight2(int n) {
        return Integer.bitCount(n);
    }
}`,
      explanation: `Java implementation.

Note: In Java, use n != 0 not n > 0.
Because n could be negative (sign bit set)
in languages with signed integers.

Integer.bitCount() is the built-in method.
It uses a clever parallel bit-counting algorithm
that runs in O(1) time.

This problem is foundational for:
- Hamming distance calculation
- Population count operations
- Efficient bit manipulation`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'n = 11 (binary 1011). Use Kernighan\'s trick.',
      state: { n: '1011', count: '0' },
    },
    {
      step: 2,
      description: 'n & (n-1) = 1011 & 1010 = 1010.',
      state: { n: '1010', count: '1' },
    },
    {
      step: 3,
      description: 'n & (n-1) = 1010 & 1001 = 1000.',
      state: { n: '1000', count: '2' },
    },
    {
      step: 4,
      description: 'n & (n-1) = 1000 & 0111 = 0000.',
      state: { n: '0', count: '3' },
    },
    {
      step: 5,
      description: 'n = 0, exit loop. Return 3.',
      state: { result: '3' },
    },
  ],
};
