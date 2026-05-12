import type { ProblemContent } from '../types';

export const content108: ProblemContent = {
  statement: `Evaluate the value of an arithmetic expression in Reverse Polish Notation. Valid operators are +, -, *, and /. Each operand may be an integer or another expression. Note that division between two integers should truncate toward zero. It is guaranteed that the given RPN expression is always valid.`,

  examples: [
    {
      input: 'tokens = ["2","1","+","3","*"]',
      output: '9',
      explanation: '((2 + 1) * 3) = 9',
    },
    {
      input: 'tokens = ["4","13","5","/","+"]',
      output: '6',
      explanation: '(4 + (13 / 5)) = 4 + 2 = 6',
    },
    {
      input: 'tokens = ["10","6","9","3","+","-11","*","/","*","17","+","5","+"]',
      output: '22',
      explanation: 'Complex expression evaluates to 22.',
    },
  ],

  constraints: [
    '1 <= tokens.length <= 10^4',
    'tokens[i] is either an operator or an integer in range [-200, 200]',
  ],

  hints: [
    'Use stack to hold operands.',
    'Push numbers onto stack.',
    'For operators, pop two operands, compute, push result.',
    'Order matters for subtraction and division.',
    'Division truncates toward zero (use int() in Python).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Convert to infix, then evaluate.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Unnecessarily complex.',
    },
    {
      name: 'Optimized',
      summary: 'Direct stack-based evaluation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal and straightforward.',
    },
    {
      name: 'Best',
      summary: 'Same stack approach. RPN is designed for stack evaluation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def evalRPN(tokens: list[str]) -> int:
    stack = []
    operators = {'+', '-', '*', '/'}

    for token in tokens:
        if token in operators:
            b = stack.pop()  # Second operand (popped first)
            a = stack.pop()  # First operand

            if token == '+':
                stack.append(a + b)
            elif token == '-':
                stack.append(a - b)
            elif token == '*':
                stack.append(a * b)
            else:  # '/'
                # Truncate toward zero
                stack.append(int(a / b))
        else:
            stack.append(int(token))

    return stack[0]`,
      explanation: `Stack-based RPN evaluation.

Reverse Polish Notation (RPN):
- Operands come before operator
- No parentheses needed
- Designed for stack-based evaluation

Algorithm:
- Number: push to stack
- Operator: pop two, compute, push result

Note: Order matters!
- First popped (b) is second operand
- Second popped (a) is first operand
- For "3 4 -": a=3, b=4, result = 3-4 = -1

Division truncation:
- Python's // floors, not truncates
- int(a/b) truncates toward zero
- -7 // 2 = -4, but int(-7/2) = -3

Time: O(n) - single pass
Space: O(n) - stack size`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int evalRPN(vector<string>& tokens) {
    stack<int> st;

    for (const string& token : tokens) {
        if (token == "+" || token == "-" ||
            token == "*" || token == "/") {

            int b = st.top(); st.pop();
            int a = st.top(); st.pop();

            if (token == "+") st.push(a + b);
            else if (token == "-") st.push(a - b);
            else if (token == "*") st.push(a * b);
            else st.push(a / b);  // C++ division truncates
        } else {
            st.push(stoi(token));
        }
    }

    return st.top();
}`,
      explanation: `C++ implementation.

C++ integer division automatically truncates toward zero.
-7 / 2 = -3 in C++ (correct behavior for this problem).

stoi() converts string to integer.

Why RPN?
- Used in HP calculators
- Used in PostScript
- Stack machines use RPN internally
- Simple to evaluate (no precedence rules)

Converting infix to RPN uses Shunting Yard algorithm.
But this problem just asks to evaluate given RPN.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int evalRPN(String[] tokens) {
    Deque<Integer> stack = new ArrayDeque<>();
    Set<String> operators = Set.of("+", "-", "*", "/");

    for (String token : tokens) {
        if (operators.contains(token)) {
            int b = stack.pop();
            int a = stack.pop();

            switch (token) {
                case "+": stack.push(a + b); break;
                case "-": stack.push(a - b); break;
                case "*": stack.push(a * b); break;
                case "/": stack.push(a / b); break;
            }
        } else {
            stack.push(Integer.parseInt(token));
        }
    }

    return stack.peek();
}`,
      explanation: `Java implementation with switch statement.

Java integer division also truncates toward zero.

Alternative: Use lambda/functional approach
Map<String, BiFunction<Integer, Integer, Integer>> ops = Map.of(
    "+", (a,b) -> a+b,
    "-", (a,b) -> a-b,
    "*", (a,b) -> a*b,
    "/", (a,b) -> a/b
);
stack.push(ops.get(token).apply(a, b));

This is cleaner but less common in interviews.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'tokens = ["2","1","+","3","*"]. Process "2".',
      state: { token: '"2"', stack: '[2]' },
    },
    {
      step: 2,
      description: 'Process "1". Push to stack.',
      state: { token: '"1"', stack: '[2, 1]' },
    },
    {
      step: 3,
      description: 'Process "+". Pop b=1, a=2. Push 2+1=3.',
      state: { token: '"+"', stack: '[3]' },
    },
    {
      step: 4,
      description: 'Process "3". Push to stack.',
      state: { token: '"3"', stack: '[3, 3]' },
    },
    {
      step: 5,
      description: 'Process "*". Pop b=3, a=3. Push 3*3=9.',
      state: { token: '"*"', stack: '[9]' },
    },
    {
      step: 6,
      description: 'Done. Return stack[0] = 9.',
      state: { result: '9' },
    },
  ],
};
