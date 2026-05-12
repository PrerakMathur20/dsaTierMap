import type { ProblemContent } from '../types';

export const content138: ProblemContent = {
  statement: `Reverse bits of a given 32 bits unsigned integer.`,

  examples: [
    {
      input: 'n = 00000010100101000001111010011100',
      output: '964176192 (00111001011110000010100101000000)',
      explanation: 'Input is 43261596, output is 964176192.',
    },
    {
      input: 'n = 11111111111111111111111111111101',
      output: '3221225471 (10111111111111111111111111111111)',
      explanation: 'Input is 4294967293, output is 3221225471.',
    },
  ],

  constraints: [
    'The input must be a binary string of length 32',
  ],

  hints: [
    'Extract each bit and place in reversed position.',
    'Use bit shift and OR to build result.',
    'Extract bit i, place at position 31-i.',
    'Can also use divide and conquer approach.',
    'For repeated calls, consider memoization by bytes.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Process each of 32 bits.',
      timeComplexity: 'O(32)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple and clear.',
    },
    {
      name: 'Optimized',
      summary: 'Divide and conquer with bit masks.',
      timeComplexity: 'O(log 32)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Faster with fewer operations.',
    },
    {
      name: 'Best',
      summary: 'Byte lookup table for repeated calls.',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(256)',
      whenToUse: 'When called multiple times.',
    },
  ],

  solutions: [
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def reverseBits(n: int) -> int:
    result = 0

    for i in range(32):
        # Extract rightmost bit of n
        bit = n & 1
        # Place it at position (31 - i) in result
        result |= bit << (31 - i)
        # Shift n right
        n >>= 1

    return result

# Alternative: build from left
def reverseBits(n: int) -> int:
    result = 0

    for _ in range(32):
        result = (result << 1) | (n & 1)
        n >>= 1

    return result`,
      explanation: `Bit-by-bit reversal.

Method 1: Direct placement
- Extract bit at position i from right
- Place at position (31-i) from right
- Bit 0 goes to position 31, etc.

Method 2: Build from left
- Shift result left, add rightmost bit of n
- Shift n right
- After 32 iterations, bits are reversed

Example: n = 1011 (4-bit for simplicity)
Build: result=0
- result=(0<<1)|1=1, n=101
- result=(1<<1)|1=3, n=10
- result=(3<<1)|0=6, n=1
- result=(6<<1)|1=13 = 1101

Original 1011 reversed is 1101. Correct!

Time: O(32) = O(1)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def reverseBits(n: int) -> int:
    # Swap adjacent bits
    n = ((n & 0x55555555) << 1) | ((n >> 1) & 0x55555555)
    # Swap adjacent 2-bit groups
    n = ((n & 0x33333333) << 2) | ((n >> 2) & 0x33333333)
    # Swap adjacent 4-bit groups (nibbles)
    n = ((n & 0x0f0f0f0f) << 4) | ((n >> 4) & 0x0f0f0f0f)
    # Swap adjacent bytes
    n = ((n & 0x00ff00ff) << 8) | ((n >> 8) & 0x00ff00ff)
    # Swap adjacent 2-byte groups (16-bit halves)
    n = (n << 16) | (n >> 16)

    return n & 0xFFFFFFFF  # Ensure 32-bit unsigned`,
      explanation: `Divide and conquer approach.

Idea: Swap progressively larger groups.

Masks (in binary):
- 0x55555555 = 01010101... (odd bits)
- 0x33333333 = 00110011... (pairs)
- 0x0f0f0f0f = 00001111... (nibbles)
- 0x00ff00ff = 0000000011111111... (bytes)

Steps:
1. Swap bits 0,1; 2,3; 4,5; etc.
2. Swap bits 0-1 with 2-3; 4-5 with 6-7; etc.
3. Swap nibbles
4. Swap bytes
5. Swap 16-bit halves

Each step doubles the group size.
5 steps handle 32 bits.

This is faster in practice (fewer ops)
though both are O(1).`,
    },
    {
      approach: 'Brute Force',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

uint32_t reverseBits(uint32_t n) {
    uint32_t result = 0;
    for (int i = 0; i < 32; i++) {
        result = (result << 1) | (n & 1);
        n >>= 1;
    }
    return result;
}`,
      explanation: `Bit-by-bit reversal.

Repeatedly take the lowest bit of n and append it to result by shifting result left. After 32 iterations, bits are fully reversed.

Time: O(32) = O(1)
Space: O(1)`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public class Solution {
    public int reverseBits(int n) {
        int result = 0;

        for (int i = 0; i < 32; i++) {
            result = (result << 1) | (n & 1);
            n >>= 1;
        }

        return result;
    }

    // Using Integer built-in
    public int reverseBits2(int n) {
        return Integer.reverse(n);
    }

    // Lookup table for repeated calls
    private final int[] cache = new int[256];
    private boolean initialized = false;

    public int reverseBits3(int n) {
        if (!initialized) {
            for (int i = 0; i < 256; i++) {
                cache[i] = reverseByte(i);
            }
            initialized = true;
        }

        return (cache[n & 0xff] << 24) |
               (cache[(n >> 8) & 0xff] << 16) |
               (cache[(n >> 16) & 0xff] << 8) |
               (cache[(n >> 24) & 0xff]);
    }

    private int reverseByte(int b) {
        int result = 0;
        for (int i = 0; i < 8; i++) {
            result = (result << 1) | (b & 1);
            b >>= 1;
        }
        return result;
    }
}`,
      explanation: `Java implementation with lookup table.

For repeated calls:
- Precompute reverse of each byte (0-255)
- Reverse 32-bit int by reversing and reordering 4 bytes

Byte reversal:
- Split n into 4 bytes
- Reverse each byte using lookup
- Reassemble in reverse order

Why reverse order matters:
- Original: [B3][B2][B1][B0]
- After byte reversal: [B3'][B2'][B1'][B0']
- Final: [B0'][B1'][B2'][B3']

This achieves O(1) after O(256) preprocessing.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'n = 13 (1101 in 4-bit). Reverse bits.',
      state: { n: '1101', result: '0' },
    },
    {
      step: 2,
      description: 'Iter 1: result = (0<<1)|1 = 1. n = 110.',
      state: { n: '110', result: '1' },
    },
    {
      step: 3,
      description: 'Iter 2: result = (1<<1)|0 = 2. n = 11.',
      state: { n: '11', result: '10' },
    },
    {
      step: 4,
      description: 'Iter 3: result = (2<<1)|1 = 5. n = 1.',
      state: { n: '1', result: '101' },
    },
    {
      step: 5,
      description: 'Iter 4: result = (5<<1)|1 = 11. n = 0.',
      state: { n: '0', result: '1011' },
    },
    {
      step: 6,
      description: '1101 reversed is 1011 = 11. Verified!',
      state: { original: '13', reversed: '11' },
    },
  ],
};
