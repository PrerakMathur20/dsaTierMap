import type { ProblemContent } from '../types';

export const content109: ProblemContent = {
  statement: `Given a string s which represents an expression, evaluate this expression and return its value. The integer division should truncate toward zero. You may assume that the given expression is always valid. Note: You are not allowed to use any built-in function which evaluates strings as mathematical expressions, such as eval().`,

  examples: [
    {
      input: 's = "3+2*2"',
      output: '7',
      explanation: '3 + (2*2) = 3 + 4 = 7',
    },
    {
      input: 's = " 3/2 "',
      output: '1',
      explanation: '3/2 = 1 (truncate toward zero)',
    },
    {
      input: 's = " 3+5 / 2 "',
      output: '5',
      explanation: '3 + (5/2) = 3 + 2 = 5',
    },
  ],

  constraints: [
    '1 <= s.length <= 3 * 10^5',
    's consists of integers and operators (+, -, *, /) separated by some number of spaces',
    's represents a valid expression',
    'All integers are non-negative and fit in 32-bit integer',
  ],

  hints: [
    'Handle operator precedence: * and / before + and -.',
    'Process * and / immediately, defer + and -.',
    'Use stack: push numbers for + and -, compute for * and /.',
    'Track previous operator and current number.',
    'At end, sum all numbers in stack.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Parse to tree, evaluate respecting precedence.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Overkill for this problem.',
    },
    {
      name: 'Optimized',
      summary: 'Stack with deferred addition, immediate multiplication.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal approach.',
    },
    {
      name: 'Best',
      summary: 'Same stack-based approach. Handles precedence elegantly.',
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
    num = 0
    prev_op = '+'  # Treat as if expression starts with +

    for i, char in enumerate(s):
        if char.isdigit():
            num = num * 10 + int(char)

        if char in '+-*/' or i == len(s) - 1:
            if prev_op == '+':
                stack.append(num)
            elif prev_op == '-':
                stack.append(-num)
            elif prev_op == '*':
                stack.append(stack.pop() * num)
            elif prev_op == '/':
                # Truncate toward zero
                stack.append(int(stack.pop() / num))

            prev_op = char
            num = 0

    return sum(stack)`,
      explanation: `Stack-based expression evaluation.

Key insight: Handle * and / immediately, defer + and -.

Algorithm:
- Build number digit by digit
- When we see an operator (or end), process PREVIOUS operator
- + : push number
- - : push -number (makes final sum easy)
- * : pop, multiply, push result
- / : pop, divide, push result

Why process previous operator?
- When we see +, we don't know if next is * (higher precedence)
- When we see *, we know to multiply with previous number

Example: "3+2*2"
- '3': num=3
- '+': prev_op='+', push 3. prev_op='+', num=0
- '2': num=2
- '*': prev_op='+', push 2. prev_op='*', num=0
- '2': num=2
- end: prev_op='*', pop 2, push 2*2=4
- stack = [3, 4], sum = 7

Time: O(n)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int calculate(string s) {
    stack<long> st;
    long num = 0;
    char prevOp = '+';

    for (int i = 0; i < s.size(); i++) {
        char c = s[i];

        if (isdigit(c)) {
            num = num * 10 + (c - '0');
        }

        if ((!isdigit(c) && c != ' ') || i == s.size() - 1) {
            if (prevOp == '+') st.push(num);
            else if (prevOp == '-') st.push(-num);
            else if (prevOp == '*') {
                long top = st.top(); st.pop();
                st.push(top * num);
            }
            else if (prevOp == '/') {
                long top = st.top(); st.pop();
                st.push(top / num);
            }

            prevOp = c;
            num = 0;
        }
    }

    long result = 0;
    while (!st.empty()) {
        result += st.top();
        st.pop();
    }
    return result;
}`,
      explanation: `C++ implementation handling spaces.

Condition: (!isdigit(c) && c != ' ')
- Process when we see operator
- Skip spaces
- Also process at last character

Using long to avoid overflow during intermediate calculations.

This is Basic Calculator II. Variations:
- Basic Calculator I: handles parentheses, no * /
- Basic Calculator III: handles both
- Basic Calculator IV: variables

For parentheses, use recursion or additional stack.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int calculate(String s) {
    Deque<Integer> stack = new ArrayDeque<>();
    int num = 0;
    char prevOp = '+';

    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);

        if (Character.isDigit(c)) {
            num = num * 10 + (c - '0');
        }

        if ((!Character.isDigit(c) && c != ' ') || i == s.length() - 1) {
            switch (prevOp) {
                case '+': stack.push(num); break;
                case '-': stack.push(-num); break;
                case '*': stack.push(stack.pop() * num); break;
                case '/': stack.push(stack.pop() / num); break;
            }
            prevOp = c;
            num = 0;
        }
    }

    int result = 0;
    while (!stack.isEmpty()) {
        result += stack.pop();
    }
    return result;
}`,
      explanation: `Java implementation.

The beauty of this approach:
1. Single pass through string
2. Stack naturally handles precedence
3. Negation trick simplifies final sum

For expression with parentheses:
- When see '(': recursively evaluate inside
- Or use two stacks: one for numbers, one for operators

This problem tests:
1. String parsing
2. Stack usage
3. Operator precedence handling`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "3+2*2". prev_op=\'+\'. Process \'3\'.',
      state: { num: '3', prevOp: '\'+\'' },
    },
    {
      step: 2,
      description: 'See \'+\'. prev_op=\'+\', push 3. Update prev_op=\'+\'.',
      state: { stack: '[3]', prevOp: '\'+\'', num: '0' },
    },
    {
      step: 3,
      description: 'Process \'2\'. num=2.',
      state: { num: '2' },
    },
    {
      step: 4,
      description: 'See \'*\'. prev_op=\'+\', push 2. Update prev_op=\'*\'.',
      state: { stack: '[3, 2]', prevOp: '\'*\'' },
    },
    {
      step: 5,
      description: 'Process \'2\'. num=2. At end: prev_op=\'*\', pop 2, push 2*2=4.',
      state: { stack: '[3, 4]' },
    },
    {
      step: 6,
      description: 'Sum stack: 3 + 4 = 7.',
      state: { result: '7' },
    },
  ],
};
