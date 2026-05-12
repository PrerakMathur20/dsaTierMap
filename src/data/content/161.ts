import type { ProblemContent } from '../types';

export const content161: ProblemContent = {
  statement: `Convert an infix expression (e.g., "A+B*C") to postfix notation (e.g., "ABC*+"). Handle operators +, -, *, /, ^ (exponentiation), and parentheses. Follow standard operator precedence: ^ highest, then * and /, then + and -. ^ is right-associative; others are left-associative.`,

  examples: [
    {
      input: '"A+B*C"',
      output: '"ABC*+"',
      explanation: '* has higher precedence than +.',
    },
    {
      input: '"(A+B)*C"',
      output: '"AB+C*"',
      explanation: 'Parentheses override precedence.',
    },
    {
      input: '"A^B^C"',
      output: '"ABC^^"',
      explanation: '^ is right-associative: A^(B^C).',
    },
  ],

  constraints: [
    'Expression contains single-letter operands A-Z',
    'Operators: +, -, *, /, ^',
    'Parentheses are balanced',
    '1 <= expression.length <= 100',
  ],

  hints: [
    'Use stack for operators.',
    'Operands go directly to output.',
    'For operator: pop higher/equal precedence first.',
    '( pushes to stack, ) pops until (.',
    'Right-associative: pop only strictly higher.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Build expression tree, then postorder.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'More complex.',
    },
    {
      name: 'Optimized',
      summary: 'Shunting Yard algorithm with stack.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
    {
      name: 'Best',
      summary: 'Same Shunting Yard algorithm.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Classic algorithm.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def infixToPostfix(exp: str) -> str:
    def precedence(op):
        if op == '^':
            return 3
        elif op in '*/':
            return 2
        elif op in '+-':
            return 1
        return 0

    def isRightAssociative(op):
        return op == '^'

    result = []
    stack = []

    for char in exp:
        if char.isalnum():
            # Operand: add to output
            result.append(char)
        elif char == '(':
            # Left paren: push to stack
            stack.append(char)
        elif char == ')':
            # Right paren: pop until left paren
            while stack and stack[-1] != '(':
                result.append(stack.pop())
            stack.pop()  # Remove '('
        else:
            # Operator
            while (stack and stack[-1] != '(' and
                   (precedence(stack[-1]) > precedence(char) or
                    (precedence(stack[-1]) == precedence(char) and
                     not isRightAssociative(char)))):
                result.append(stack.pop())
            stack.append(char)

    # Pop remaining operators
    while stack:
        result.append(stack.pop())

    return ''.join(result)`,
      explanation: `Shunting Yard algorithm (Dijkstra).

Rules for each token:
1. Operand: output directly
2. '(': push to stack
3. ')': pop and output until '('
4. Operator:
   - Pop operators with higher precedence
   - Pop equal precedence if left-associative
   - Push current operator

Precedence:
- ^ : 3 (highest, right-associative)
- * / : 2
- + - : 1

Example: A+B*C
- A: output "A"
- +: push, stack=[+]
- B: output "AB"
- *: * > +, push, stack=[+,*]
- C: output "ABC"
- End: pop all, output "ABC*+"

Time: O(n), Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def infixToPostfix(exp: str) -> str:
    # Using dictionary for cleaner code
    prec = {'^': 3, '*': 2, '/': 2, '+': 1, '-': 1}
    right_assoc = {'^'}

    result = []
    stack = []

    for char in exp:
        if char.isalnum():
            result.append(char)
        elif char == '(':
            stack.append(char)
        elif char == ')':
            while stack and stack[-1] != '(':
                result.append(stack.pop())
            stack.pop()
        else:  # Operator
            while stack and stack[-1] in prec:
                if (prec[stack[-1]] > prec[char] or
                    (prec[stack[-1]] == prec[char] and char not in right_assoc)):
                    result.append(stack.pop())
                else:
                    break
            stack.append(char)

    while stack:
        result.append(stack.pop())

    return ''.join(result)`,
      explanation: `Cleaner version with dictionaries.

Using dictionary for precedence makes code
more maintainable and readable.

The condition for popping:
- stack top has strictly higher precedence, OR
- stack top has equal precedence AND current is left-associative

This handles both precedence and associativity correctly.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int prec(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

string infixToPostfix(string exp) {
    string result;
    stack<char> st;

    for (char c : exp) {
        if (isalnum(c)) {
            result += c;
        } else if (c == '(') {
            st.push(c);
        } else if (c == ')') {
            while (!st.empty() && st.top() != '(') {
                result += st.top();
                st.pop();
            }
            st.pop();  // remove '('
        } else {
            // operator: pop higher or equal precedence (except ^ which is right-assoc)
            while (!st.empty() && st.top() != '(' &&
                   (prec(st.top()) > prec(c) ||
                    (prec(st.top()) == prec(c) && c != '^'))) {
                result += st.top();
                st.pop();
            }
            st.push(c);
        }
    }

    while (!st.empty()) {
        result += st.top();
        st.pop();
    }

    return result;
}`,
      explanation: `Shunting Yard algorithm.

Operands go directly to output. '(' pushes to stack. ')' pops until '('. For operators, pop while stack top has strictly higher precedence, or equal precedence for left-associative operators (everything except '^'). Then push current operator. Flush remaining stack at end.

Time: O(n)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public String infixToPostfix(String exp) {
        StringBuilder result = new StringBuilder();
        Deque<Character> stack = new ArrayDeque<>();

        for (char c : exp.toCharArray()) {
            if (Character.isLetterOrDigit(c)) {
                result.append(c);
            } else if (c == '(') {
                stack.push(c);
            } else if (c == ')') {
                while (!stack.isEmpty() && stack.peek() != '(') {
                    result.append(stack.pop());
                }
                stack.pop();
            } else {
                while (!stack.isEmpty() && stack.peek() != '(' &&
                       shouldPop(stack.peek(), c)) {
                    result.append(stack.pop());
                }
                stack.push(c);
            }
        }

        while (!stack.isEmpty()) {
            result.append(stack.pop());
        }

        return result.toString();
    }

    private int prec(char op) {
        if (op == '^') return 3;
        if (op == '*' || op == '/') return 2;
        if (op == '+' || op == '-') return 1;
        return 0;
    }

    private boolean shouldPop(char top, char curr) {
        if (prec(top) > prec(curr)) return true;
        if (prec(top) == prec(curr) && curr != '^') return true;
        return false;
    }
}`,
      explanation: `Java implementation.

This is a fundamental algorithm in:
- Compiler design
- Expression evaluation
- Calculator implementation

Related algorithms:
- Postfix to Infix
- Expression tree construction
- Reverse Polish Notation evaluation`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'exp = "A+B*C". Process A.',
      state: { output: '"A"', stack: '[]' },
    },
    {
      step: 2,
      description: 'Process +. Stack empty, push.',
      state: { output: '"A"', stack: '[+]' },
    },
    {
      step: 3,
      description: 'Process B.',
      state: { output: '"AB"', stack: '[+]' },
    },
    {
      step: 4,
      description: 'Process *. prec(*) > prec(+), push.',
      state: { output: '"AB"', stack: '[+, *]' },
    },
    {
      step: 5,
      description: 'Process C. Pop all remaining.',
      state: { output: '"ABC*+"', stack: '[]' },
    },
  ],
};
