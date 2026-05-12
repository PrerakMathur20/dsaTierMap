import type { ProblemContent } from '../types';

export const content160: ProblemContent = {
  statement: `Implement multiplication of two numbers using Russian Peasant method (also known as Egyptian multiplication or binary multiplication). This method only uses addition, doubling, and halving operations.`,

  examples: [
    {
      input: 'a = 18, b = 1',
      output: '18',
      explanation: '18 * 1 = 18.',
    },
    {
      input: 'a = 20, b = 12',
      output: '240',
      explanation: '20 * 12 = 240 using doubling and halving.',
    },
  ],

  constraints: [
    '0 <= a, b <= 10^9',
    'Use only addition, doubling (<<1), and halving (>>1)',
  ],

  hints: [
    'a * b = a * (b/2) * 2 when b is even.',
    'a * b = a + a * (b-1) when b is odd.',
    'Equivalent to binary multiplication.',
    'Double a, halve b, add a when b is odd.',
    'Continue until b becomes 0.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Add a, b times.',
      timeComplexity: 'O(b)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Linear in b, too slow.',
    },
    {
      name: 'Optimized',
      summary: 'Russian Peasant / binary multiplication.',
      timeComplexity: 'O(log b)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Uses bit operations.',
      timeComplexity: 'O(log b)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def russianPeasant(a: int, b: int) -> int:
    result = 0

    while b > 0:
        # If b is odd, add a to result
        if b & 1:  # Or: if b % 2 == 1
            result += a

        # Double a, halve b
        a <<= 1   # Or: a *= 2
        b >>= 1   # Or: b //= 2

    return result`,
      explanation: `Russian Peasant multiplication.

Based on the identity:
- a * b = a * (b/2) * 2,     if b is even
- a * b = a + a * (b-1),     if b is odd

Algorithm:
1. While b > 0:
   - If b is odd, add current a to result
   - Double a (shift left)
   - Halve b (shift right)

Example: 20 * 12
- b=12 (even): a=40, b=6
- b=6 (even): a=80, b=3
- b=3 (odd): result+=80, a=160, b=1
- b=1 (odd): result+=160, a=320, b=0
- Total: 80 + 160 = 240

Why it works:
- This is binary multiplication
- 12 = 1100 in binary = 8 + 4
- 20 * 12 = 20 * 4 + 20 * 8 = 80 + 160 = 240

Time: O(log b)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def russianPeasant(a: int, b: int) -> int:
    # Recursive version
    if b == 0:
        return 0
    if b == 1:
        return a

    if b & 1:  # b is odd
        return a + russianPeasant(a << 1, b >> 1)
    else:      # b is even
        return russianPeasant(a << 1, b >> 1)

# Without bit operations
def russianPeasantAlt(a: int, b: int) -> int:
    result = 0

    while b > 0:
        if b % 2 == 1:
            result = result + a

        a = a + a  # Double using addition
        b = b // 2

    return result`,
      explanation: `Recursive and addition-only versions.

Recursive version directly shows the recurrence:
- a * 0 = 0
- a * 1 = a
- a * b = a + (2a) * (b/2)    if odd
- a * b = (2a) * (b/2)        if even

Addition-only version:
- Double a using a + a (no multiplication)
- Halve b using integer division

This shows multiplication can be done with
only addition and bit shifts (or divisions/multiplications by 2).`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

long long russianPeasant(long long a, long long b) {
    long long result = 0;
    while (b > 0) {
        if (b & 1) result += a;
        a <<= 1;
        b >>= 1;
    }
    return result;
}`,
      explanation: `Russian Peasant (binary) multiplication.

While b > 0: if the lowest bit of b is 1, add current a to result. Then double a (left shift) and halve b (right shift). This accumulates a * (each set bit of b), which equals a * b.

Time: O(log b)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public long russianPeasant(long a, long b) {
        long result = 0;

        while (b > 0) {
            if ((b & 1) == 1) {
                result += a;
            }
            a <<= 1;
            b >>= 1;
        }

        return result;
    }
}`,
      explanation: `Java implementation.

This algorithm is historically significant:
- Used by ancient Egyptians
- Basis of how CPUs multiply
- Shows multiplication = repeated addition

The connection to binary representation:
a * b = a * (b_n * 2^n + ... + b_1 * 2 + b_0)
      = sum of a * 2^i where b_i = 1

Each iteration:
- Check if lowest bit of b is 1
- If yes, add current "power" of a
- Double a (next power of 2)
- Halve b (remove lowest bit)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'a = 20, b = 12. result = 0. 12 = 1100 in binary.',
      state: { a: '20', b: '12', result: '0' },
    },
    {
      step: 2,
      description: 'b=12 (even): a=40, b=6.',
      state: { a: '40', b: '6', result: '0' },
    },
    {
      step: 3,
      description: 'b=6 (even): a=80, b=3.',
      state: { a: '80', b: '3', result: '0' },
    },
    {
      step: 4,
      description: 'b=3 (odd): result+=80. a=160, b=1.',
      state: { a: '160', b: '1', result: '80' },
    },
    {
      step: 5,
      description: 'b=1 (odd): result+=160. a=320, b=0. Done!',
      state: { result: '240' },
    },
  ],
};
