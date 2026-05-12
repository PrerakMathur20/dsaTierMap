import type { ProblemContent } from '../types';

export const content106: ProblemContent = {
  statement: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if: Open brackets must be closed by the same type of brackets. Open brackets must be closed in the correct order. Every close bracket has a corresponding open bracket of the same type.`,

  examples: [
    {
      input: 's = "()"',
      output: 'true',
      explanation: 'Matching pair.',
    },
    {
      input: 's = "()[]{}"',
      output: 'true',
      explanation: 'All brackets match.',
    },
    {
      input: 's = "(]"',
      output: 'false',
      explanation: 'Mismatched types.',
    },
  ],

  constraints: [
    '1 <= s.length <= 10^4',
    's consists of parentheses only \'()[]{}\'',
  ],

  hints: [
    'Use stack to track open brackets.',
    'Push open brackets onto stack.',
    'For close brackets, check if stack top matches.',
    'At end, stack should be empty.',
    'Use hash map for bracket matching.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Repeatedly remove matching pairs until empty.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Stack-based matching in single pass.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same stack approach. Clean with hash map for matching.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def isValid(s: str) -> bool:
    stack = []
    matching = {')': '(', '}': '{', ']': '['}

    for char in s:
        if char in matching:
            # Close bracket: check if matches top of stack
            if not stack or stack[-1] != matching[char]:
                return False
            stack.pop()
        else:
            # Open bracket: push to stack
            stack.append(char)

    return len(stack) == 0`,
      explanation: `Stack-based bracket matching.

Logic:
- Open bracket: push to stack (waiting for match)
- Close bracket: must match most recent open (stack top)

Hash map stores: close bracket -> expected open bracket

Validation:
1. Close bracket with empty stack: False (no open to match)
2. Close bracket doesn't match top: False (wrong type)
3. End with non-empty stack: False (unmatched opens)
4. Otherwise: True

Example: "([)]"
- '(': push -> ['(']
- '[': push -> ['(', '[']
- ')': top is '[', expected '(' -> False!

Time: O(n) - single pass
Space: O(n) - stack in worst case`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `bool isValid(string s) {
    stack<char> st;
    unordered_map<char, char> matching = {
        {')', '('},
        {'}', '{'},
        {']', '['}
    };

    for (char c : s) {
        if (matching.count(c)) {
            if (st.empty() || st.top() != matching[c]) {
                return false;
            }
            st.pop();
        } else {
            st.push(c);
        }
    }

    return st.empty();
}`,
      explanation: `C++ implementation with STL stack and unordered_map.

Why this problem is important:
- Classic stack application
- Foundation for expression parsing
- Similar pattern used in compilers

Extensions of this problem:
1. Minimum removals to make valid
2. Longest valid parentheses substring
3. Generate all valid combinations
4. Score of parentheses

Stack is the go-to data structure when you need LIFO
(Last In, First Out) behavior - most recent item matters.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    Map<Character, Character> matching = Map.of(
        ')', '(',
        '}', '{',
        ']', '['
    );

    for (char c : s.toCharArray()) {
        if (matching.containsKey(c)) {
            if (stack.isEmpty() || stack.peek() != matching.get(c)) {
                return false;
            }
            stack.pop();
        } else {
            stack.push(c);
        }
    }

    return stack.isEmpty();
}`,
      explanation: `Java implementation using Deque as stack.

Note: Deque (ArrayDeque) is preferred over Stack class in Java.
- Stack extends Vector (synchronized, slower)
- ArrayDeque is faster for single-threaded use

Map.of() creates immutable map (Java 9+).

Alternative without hash map:
if (c == ')' && (stack.isEmpty() || stack.pop() != '('))
    return false;
// ... similar for other brackets

Hash map is cleaner and more maintainable.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "([])". Process \'(\'.',
      state: { char: '(', stack: '[(]' },
    },
    {
      step: 2,
      description: 'Process \'[\'. Open bracket, push.',
      state: { char: '[', stack: '[(, []' },
    },
    {
      step: 3,
      description: 'Process \']\'. Close bracket. Top is \'[\', matches!',
      state: { char: ']', stack: '[(]', action: 'pop' },
    },
    {
      step: 4,
      description: 'Process \')\'. Close bracket. Top is \'(\', matches!',
      state: { char: ')', stack: '[]', action: 'pop' },
    },
    {
      step: 5,
      description: 'End of string. Stack is empty.',
      state: { stack: '[]', result: 'true' },
    },
  ],
};
