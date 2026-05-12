import type { ProblemContent } from '../types';

export const content111: ProblemContent = {
  statement: `Given a string s representing a valid expression, implement a basic calculator to evaluate it, and return the result of the evaluation. Note: You are not allowed to use any built-in function which evaluates strings as mathematical expressions, such as eval(). The expression contains +, -, (, ), and non-negative integers.`,

  examples: [
    {
      input: 's = "1 + 1"',
      output: '2',
      explanation: 'Simple addition.',
    },
    {
      input: 's = " 2-1 + 2 "',
      output: '3',
      explanation: '2 - 1 + 2 = 3',
    },
    {
      input: 's = "(1+(4+5+2)-3)+(6+8)"',
      output: '23',
      explanation: 'Nested parentheses evaluation.',
    },
  ],

  constraints: [
    '1 <= s.length <= 3 * 10^5',
    's consists of digits, +, -, (, ), and spaces',
    's represents a valid expression',
    'All integers are non-negative and fit in 32-bit integer',
  ],

  hints: [
    'Use stack to handle parentheses.',
    'Track current result and sign.',
    'On \'(\': push current state and reset.',
    'On \')\': pop previous state and combine.',
    'Sign handling: multiply number by sign.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Convert to postfix, then evaluate.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'More complex than needed.',
    },
    {
      name: 'Optimized',
      summary: 'Stack to store state when entering parentheses.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal approach for + - only.',
    },
    {
      name: 'Best',
      summary: 'Same stack approach. Clean state management.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def calculate(s: str) -> int:
    stack = []
    result = 0
    num = 0
    sign = 1  # 1 for positive, -1 for negative

    for char in s:
        if char.isdigit():
            num = num * 10 + int(char)
        elif char == '+':
            result += sign * num
            num = 0
            sign = 1
        elif char == '-':
            result += sign * num
            num = 0
            sign = -1
        elif char == '(':
            # Save current state
            stack.append(result)
            stack.append(sign)
            # Reset for new sub-expression
            result = 0
            sign = 1
        elif char == ')':
            # Complete current sub-expression
            result += sign * num
            num = 0
            # Combine with previous state
            result *= stack.pop()  # sign before '('
            result += stack.pop()  # result before '('

    # Don't forget the last number
    result += sign * num
    return result`,
      explanation: `Stack-based calculator with sign tracking.

Key variables:
- result: current running result
- num: current number being built
- sign: sign for next number (+1 or -1)
- stack: saves (result, sign) when entering '('

Processing:
- Digit: build number
- +: add num to result, reset, set sign=+1
- -: add num to result, reset, set sign=-1
- (: save state, reset
- ): complete sub-expression, combine with saved state

On ')':
- result += sign * num (complete inner)
- pop sign, multiply result (apply sign before '(')
- pop previous result, add

Example: "(1+2)"
'(': push (0, 1), reset
'1': num=1
'+': result=1, sign=1
'2': num=2
')': result=1+1*2=3, pop 1 and 0 -> result=0+1*3=3

Time: O(n)
Space: O(n) for stack in worst case`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int calculate(string s) {
    stack<int> nums, ops;
    int result = 0, num = 0, sign = 1;

    for (char c : s) {
        if (isdigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '+' || c == '-') {
            result += sign * num;
            num = 0;
            sign = (c == '+') ? 1 : -1;
        } else if (c == '(') {
            nums.push(result);
            ops.push(sign);
            result = 0;
            sign = 1;
        } else if (c == ')') {
            result += sign * num;
            num = 0;
            result = nums.top() + ops.top() * result;
            nums.pop();
            ops.pop();
        }
    }

    return result + sign * num;
}`,
      explanation: `C++ implementation with separate stacks.

Using two stacks for clarity:
- nums: stores previous results
- ops: stores signs before '('

The formula on ')':
result = previous_result + previous_sign * current_result

This properly handles:
- Nested parentheses: each level saved independently
- Negative sub-expressions: -(1+2) = -3

Alternative: Single stack storing pairs
More memory efficient but slightly less readable.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int calculate(String s) {
    Deque<Integer> stack = new ArrayDeque<>();
    int result = 0, num = 0, sign = 1;

    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);

        if (Character.isDigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '+') {
            result += sign * num;
            num = 0;
            sign = 1;
        } else if (c == '-') {
            result += sign * num;
            num = 0;
            sign = -1;
        } else if (c == '(') {
            stack.push(result);
            stack.push(sign);
            result = 0;
            sign = 1;
        } else if (c == ')') {
            result += sign * num;
            num = 0;
            result = stack.pop() * result + stack.pop();
        }
    }

    return result + sign * num;
}`,
      explanation: `Java implementation.

This is Basic Calculator I (handles parentheses, no * /).
Compare with Basic Calculator II (handles * /, no parentheses).

For Basic Calculator III (both):
- Combine approaches
- Use recursion for parentheses
- Or enhanced stack handling

The key difference:
- BC I: stack for nesting state
- BC II: stack for precedence (defer +-)
- BC III: both techniques`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "(1+2)". result=0, sign=1.',
      state: { result: '0', sign: '1' },
    },
    {
      step: 2,
      description: '\'(\': push (0, 1). Reset result=0, sign=1.',
      state: { stack: '[0, 1]', result: '0' },
    },
    {
      step: 3,
      description: '\'1\': num=1. \'+\': result=0+1*1=1, sign=1.',
      state: { result: '1', sign: '1' },
    },
    {
      step: 4,
      description: '\'2\': num=2. \')\': result=1+1*2=3.',
      state: { result: '3' },
    },
    {
      step: 5,
      description: 'Pop: result = 0 + 1 * 3 = 3.',
      state: { stack: '[]', result: '3' },
    },
  ],
};
