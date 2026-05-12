import type { ProblemContent } from '../types';

export const content112: ProblemContent = {
  statement: `Given an encoded string, return its decoded string. The encoding rule is: k[encoded_string], where the encoded_string inside the square brackets is being repeated exactly k times. Note that k is guaranteed to be a positive integer. You may assume that the input string is always valid; there are no extra white spaces, square brackets are well-formed, etc.`,

  examples: [
    {
      input: 's = "3[a]2[bc]"',
      output: '"aaabcbc"',
      explanation: '"a" repeated 3 times + "bc" repeated 2 times.',
    },
    {
      input: 's = "3[a2[c]]"',
      output: '"accaccacc"',
      explanation: 'Inner: 2[c]="cc". Outer: 3[acc]="accaccacc".',
    },
    {
      input: 's = "2[abc]3[cd]ef"',
      output: '"abcabccdcdcdef"',
      explanation: 'Decode each part and concatenate.',
    },
  ],

  constraints: [
    '1 <= s.length <= 30',
    's consists of lowercase English letters, digits, and square brackets',
    's is guaranteed to be a valid input',
    'All integers are in the range [1, 300]',
  ],

  hints: [
    'Use stack to handle nested brackets.',
    'Stack stores (current_string, repeat_count) pairs.',
    'On \'[\': push current state and reset.',
    'On \']\': pop, repeat current string, append to previous.',
    'Handle multi-digit numbers.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Recursively find and expand innermost brackets.',
      timeComplexity: 'O(n * max_k)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Intuitive but can be slow with deep nesting.',
    },
    {
      name: 'Optimized',
      summary: 'Stack-based iterative approach.',
      timeComplexity: 'O(n * max_k)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Cleaner and handles nesting well.',
    },
    {
      name: 'Best',
      summary: 'Same stack approach. Single pass, clear logic.',
      timeComplexity: 'O(n * max_k)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def decodeString(s: str) -> str:
    stack = []
    current_str = ""
    current_num = 0

    for char in s:
        if char.isdigit():
            current_num = current_num * 10 + int(char)
        elif char == '[':
            # Save current state and reset
            stack.append((current_str, current_num))
            current_str = ""
            current_num = 0
        elif char == ']':
            # Pop previous state, repeat and append
            prev_str, num = stack.pop()
            current_str = prev_str + current_str * num
        else:
            # Regular character
            current_str += char

    return current_str`,
      explanation: `Stack-based string decoding.

Stack stores (string_so_far, repeat_count) when we enter '['.

Processing:
- Digit: build multi-digit number
- '[': save state (current_str, current_num), reset
- ']': pop state, repeat current_str, prepend prev_str
- Letter: append to current_str

Example: "3[a2[c]]"
'3': current_num=3
'[': push ("", 3), reset
'a': current_str="a"
'2': current_num=2
'[': push ("a", 2), reset
'c': current_str="c"
']': pop ("a", 2), current_str = "a" + "c"*2 = "acc"
']': pop ("", 3), current_str = "" + "acc"*3 = "accaccacc"

Time: O(n * max_k) where max_k is maximum repeat count
Space: O(n) for stack and output string`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `string decodeString(string s) {
    stack<pair<string, int>> st;
    string current = "";
    int num = 0;

    for (char c : s) {
        if (isdigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '[') {
            st.push({current, num});
            current = "";
            num = 0;
        } else if (c == ']') {
            auto [prev, count] = st.top();
            st.pop();
            string repeated = "";
            for (int i = 0; i < count; i++) {
                repeated += current;
            }
            current = prev + repeated;
        } else {
            current += c;
        }
    }

    return current;
}`,
      explanation: `C++ implementation with pair in stack.

C++17 structured bindings: auto [prev, count] = st.top();

The nesting is handled naturally:
- Each '[' creates a new context
- Each ']' completes that context
- Stack depth = nesting level

This pattern (stack for nested structures) is common:
- HTML/XML parsing
- Expression evaluation
- Nested function calls`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public String decodeString(String s) {
    Deque<StringBuilder> strStack = new ArrayDeque<>();
    Deque<Integer> numStack = new ArrayDeque<>();
    StringBuilder current = new StringBuilder();
    int num = 0;

    for (char c : s.toCharArray()) {
        if (Character.isDigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '[') {
            strStack.push(current);
            numStack.push(num);
            current = new StringBuilder();
            num = 0;
        } else if (c == ']') {
            StringBuilder prev = strStack.pop();
            int count = numStack.pop();
            for (int i = 0; i < count; i++) {
                prev.append(current);
            }
            current = prev;
        } else {
            current.append(c);
        }
    }

    return current.toString();
}`,
      explanation: `Java implementation with StringBuilder.

Using two stacks for clarity:
- strStack: previous string contexts
- numStack: repeat counts

StringBuilder is more efficient than String concatenation.

Alternative: Recursive approach
- Find matching brackets
- Recursively decode inner string
- Repeat and return

The iterative stack approach is preferred:
- Clearer flow
- Easy to trace
- No risk of stack overflow for deep nesting`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "2[a3[b]]". Process \'2\'.',
      state: { num: '2', current: '""' },
    },
    {
      step: 2,
      description: '\'[\': push ("", 2). Reset.',
      state: { stack: '[("", 2)]', current: '""', num: '0' },
    },
    {
      step: 3,
      description: '\'a\': current="a". \'3\': num=3.',
      state: { current: '"a"', num: '3' },
    },
    {
      step: 4,
      description: '\'[\': push ("a", 3). Reset.',
      state: { stack: '[("", 2), ("a", 3)]', current: '""' },
    },
    {
      step: 5,
      description: '\'b\': current="b". \']\': pop ("a", 3). current = "a" + "b"*3 = "abbb".',
      state: { stack: '[("", 2)]', current: '"abbb"' },
    },
    {
      step: 6,
      description: '\']\': pop ("", 2). current = "" + "abbb"*2 = "abbbabbb".',
      state: { result: '"abbbabbb"' },
    },
  ],
};
