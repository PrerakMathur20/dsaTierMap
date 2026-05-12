import type { ProblemContent } from '../types';

export const content139: ProblemContent = {
  statement: `Given two integers a and b, return the sum of the two integers without using the operators + and -.`,

  examples: [
    {
      input: 'a = 1, b = 2',
      output: '3',
      explanation: '1 + 2 = 3.',
    },
    {
      input: 'a = 2, b = 3',
      output: '5',
      explanation: '2 + 3 = 5.',
    },
  ],

  constraints: [
    '-1000 <= a, b <= 1000',
  ],

  hints: [
    'Think about how binary addition works.',
    'XOR gives sum without carry: 1^1=0, 1^0=1, 0^0=0.',
    'AND gives carry positions: 1&1=1 (carry needed).',
    'Carry needs to be shifted left.',
    'Repeat until no more carry.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Bit-by-bit addition simulation.',
      timeComplexity: 'O(32)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Full adder simulation.',
    },
    {
      name: 'Optimized',
      summary: 'XOR for sum, AND+shift for carry, iterate.',
      timeComplexity: 'O(32)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Handles negatives carefully.',
      timeComplexity: 'O(32)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def getSum(a: int, b: int) -> int:
    # Mask to handle negative numbers in Python
    MASK = 0xFFFFFFFF  # 32-bit mask
    MAX_INT = 0x7FFFFFFF  # Max positive int

    while b != 0:
        # Calculate carry (positions where both bits are 1)
        carry = (a & b) & MASK

        # Calculate sum without carry (XOR)
        a = (a ^ b) & MASK

        # Shift carry left for next iteration
        b = (carry << 1) & MASK

    # Handle negative result
    if a > MAX_INT:
        a = ~(a ^ MASK)  # Convert to negative

    return a`,
      explanation: `Bit manipulation addition.

Binary addition for each bit position:
- 0 + 0 = 0 (no carry)
- 0 + 1 = 1 (no carry)
- 1 + 0 = 1 (no carry)
- 1 + 1 = 0 (carry 1)

XOR gives sum without carry:
- a ^ b handles the 0+1 and 1+0 cases

AND gives carry positions:
- a & b identifies where both bits are 1

Algorithm:
1. sum_without_carry = a ^ b
2. carry = (a & b) << 1
3. Repeat with new a=sum, b=carry
4. Stop when carry = 0

Python complications:
- Integers are arbitrary precision
- Need to mask to simulate 32-bit
- Need special handling for negative results

Example: a=2 (10), b=3 (11)
- sum = 10 ^ 11 = 01, carry = (10 & 11) << 1 = 10 << 1 = 100
- a=01, b=100
- sum = 01 ^ 100 = 101, carry = (01 & 100) << 1 = 0
- b=0, return 101 = 5`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int getSum(int a, int b) {
        while (b != 0) {
            int carry = a & b;
            a = a ^ b;
            b = carry << 1;
        }
        return a;
    }

    // Recursive version
    public int getSumRecursive(int a, int b) {
        if (b == 0) return a;
        return getSumRecursive(a ^ b, (a & b) << 1);
    }
}`,
      explanation: `Java implementation (simpler than Python).

Java uses fixed 32-bit integers, so:
- Two's complement handles negatives automatically
- No need for masking
- Much cleaner code

The recursive version shows the mathematical relationship:
sum(a, b) = sum(a XOR b, (a AND b) << 1)

This mirrors how hardware adders work:
- Half adder: produces sum and carry for 2 bits
- Full adder: uses half adders + handles carry-in
- Ripple carry adder: chains full adders

This problem demonstrates fundamental computer
architecture concepts.`,
    },
    {
      approach: 'Brute Force',
      language: 'C++',
      code: `class Solution {
public:
    int getSum(int a, int b) {
        while (b != 0) {
            unsigned int carry = a & b;
            a = a ^ b;
            b = carry << 1;
        }
        return a;
    }
};`,
      explanation: `C++ implementation.

Note: Use unsigned int for carry to handle
left shift of negative numbers (undefined behavior
for signed integers in C++).

This approach is used in:
- Hardware ALU design
- Embedded systems without + operator
- Understanding computer fundamentals

Related operations using bit manipulation:
- Subtraction: a - b = a + (~b + 1)
- Multiplication: shift and add
- Division: shift and subtract`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'a = 2 (10), b = 3 (11). Find sum without + operator.',
      state: { a: '10', b: '11' },
    },
    {
      step: 2,
      description: 'sum = 2^3 = 01, carry = (2&3)<<1 = 10<<1 = 100.',
      state: { a: '01', b: '100' },
    },
    {
      step: 3,
      description: 'sum = 1^4 = 101, carry = (1&4)<<1 = 0.',
      state: { a: '101', b: '0' },
    },
    {
      step: 4,
      description: 'b = 0, exit loop. Return a = 5.',
      state: { result: '5' },
    },
  ],
};
