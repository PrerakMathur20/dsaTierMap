import type { ProblemContent } from '../types';

export const content132: ProblemContent = {
  statement: `Given a string that represents a ternary expression (e.g., "a?b:c" or "a?b?c:d:e"), convert it to a binary tree and return the root. In a ternary expression, '?' means the condition is true (go left), and ':' means the condition is false (go right). The expression is guaranteed to be valid.`,

  examples: [
    {
      input: '"a?b:c"',
      output: '[a,b,c]',
      explanation: 'a is root, b is left child (true branch), c is right child (false branch).',
    },
    {
      input: '"a?b?c:d:e"',
      output: '[a,b,e,c,d]',
      explanation: 'Nested ternary: if a then (if b then c else d) else e.',
    },
    {
      input: '"a?b:c?d:e"',
      output: '[a,b,c,null,null,d,e]',
      explanation: 'a ? b : (c ? d : e). Right branch has nested ternary.',
    },
  ],

  constraints: [
    '1 <= expression.length <= 10^4',
    'Expression contains only lowercase letters, ? and :',
    'Expression is a valid ternary expression',
    'Each character (except ? and :) appears at most once',
  ],

  hints: [
    'Process expression left to right.',
    'Use stack to track parent nodes.',
    'When see ?, next char is left child.',
    'When see :, pop until find node needing right child.',
    'Track whether each node needs left or right child.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Recursive parsing with substring.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Intuitive but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Stack-based single pass.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same stack approach, clean implementation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class TreeNode:
    def __init__(self, val='', left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def str2tree(expression: str) -> TreeNode:
    if not expression:
        return None

    # Stack stores (node, needs_right_child)
    stack = []
    i = 0

    while i < len(expression):
        char = expression[i]

        if char == '?':
            # Next character is left child
            i += 1
            left_child = TreeNode(expression[i])
            stack[-1][0].left = left_child
            stack.append([left_child, True])  # This node might need right child

        elif char == ':':
            # Pop until we find node needing right child
            while stack and not stack[-1][1]:
                stack.pop()

            # Next character is right child of stack top
            i += 1
            right_child = TreeNode(expression[i])
            stack[-1][0].right = right_child
            stack[-1][1] = False  # Right child assigned
            stack.append([right_child, True])

        else:
            # Regular character - potential root or child
            if not stack:
                root = TreeNode(char)
                stack.append([root, True])

        i += 1

    # Root is at bottom of stack
    return stack[0][0] if stack else None`,
      explanation: `Stack-based O(n) construction.

Ternary syntax: condition ? true_branch : false_branch

Stack tracks nodes that may still need children.
- Each entry: [node, needs_right_child]

Processing rules:
1. See '?': next char becomes left child
2. See ':': find ancestor needing right child,
   next char becomes its right child
3. Regular char at start: becomes root

Why pop on ':'?
- ':' completes the true branch
- Need to find which node's false branch this is
- Pop nodes that already have both children

Example: "a?b?c:d:e"
- 'a': root, stack = [(a,True)]
- '?': 'b' is a.left, stack = [(a,T), (b,T)]
- '?': 'c' is b.left, stack = [(a,T), (b,T), (c,T)]
- ':': pop c (needs right but we're at :),
      'd' is b.right, stack = [(a,T), (b,F), (d,T)]
- ':': pop d, pop b (has right),
      'e' is a.right

Time: O(n), Space: O(n)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def str2tree(expression: str) -> TreeNode:
    if not expression:
        return None

    def parse(s, start, end):
        if start > end:
            return None

        # First character is current node
        root = TreeNode(s[start])

        # Find matching ? and :
        if start + 1 <= end and s[start + 1] == '?':
            # Find the matching : for this ?
            count = 0
            colon_pos = -1

            for i in range(start + 2, end + 1):
                if s[i] == '?':
                    count += 1
                elif s[i] == ':':
                    if count == 0:
                        colon_pos = i
                        break
                    count -= 1

            # Parse left (true) and right (false) branches
            root.left = parse(s, start + 2, colon_pos - 1)
            root.right = parse(s, colon_pos + 1, end)

        return root

    return parse(expression, 0, len(expression) - 1)`,
      explanation: `Recursive parsing approach.

For each node:
1. First char is node value
2. If followed by '?', find matching ':'
3. Recursively parse true branch (between ? and :)
4. Recursively parse false branch (after :)

Finding matching ':':
- Track nested ? count
- Increment on '?', decrement on ':'
- Matching ':' is when count = 0

Why O(n²)?
- Each call scans to find ':'
- In worst case, many nested levels

This approach is more intuitive for understanding
the ternary structure.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

struct TreeNode {
    char val;
    TreeNode* left, *right;
    TreeNode(char c) : val(c), left(nullptr), right(nullptr) {}
};

TreeNode* str2tree(string expression) {
    if (expression.empty()) return nullptr;

    // stack stores (node, needsRight)
    stack<pair<TreeNode*, bool>> st;
    int i = 0;

    while (i < (int)expression.size()) {
        char c = expression[i];
        if (c == '?') {
            i++;
            TreeNode* child = new TreeNode(expression[i]);
            st.top().first->left = child;
            st.push({child, true});
        } else if (c == ':') {
            while (!st.empty() && !st.top().second) st.pop();
            i++;
            TreeNode* child = new TreeNode(expression[i]);
            st.top().first->right = child;
            st.top().second = false;
            st.push({child, true});
        } else {
            if (st.empty()) st.push({new TreeNode(c), true});
        }
        i++;
    }

    while (st.size() > 1) st.pop();
    return st.top().first;
}`,
      explanation: `Stack-based single-pass construction.

Process the expression left to right. '?' means the next character is the left child. ':' means find the nearest ancestor still needing a right child and attach the next character as its right child. Track per-node whether a right child slot is still open.

Time: O(n)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public TreeNode str2tree(String expression) {
        if (expression == null || expression.isEmpty()) {
            return null;
        }

        Deque<Object[]> stack = new ArrayDeque<>();
        int i = 0;

        while (i < expression.length()) {
            char c = expression.charAt(i);

            if (c == '?') {
                i++;
                TreeNode leftChild = new TreeNode(expression.charAt(i));
                ((TreeNode) stack.peek()[0]).left = leftChild;
                stack.push(new Object[]{leftChild, true});

            } else if (c == ':') {
                while (!stack.isEmpty() && !(boolean) stack.peek()[1]) {
                    stack.pop();
                }

                i++;
                TreeNode rightChild = new TreeNode(expression.charAt(i));
                Object[] top = stack.peek();
                ((TreeNode) top[0]).right = rightChild;
                top[1] = false;
                stack.push(new Object[]{rightChild, true});

            } else {
                if (stack.isEmpty()) {
                    TreeNode root = new TreeNode(c);
                    stack.push(new Object[]{root, true});
                }
            }
            i++;
        }

        // Return root (bottom of stack)
        while (stack.size() > 1) {
            stack.pop();
        }
        return (TreeNode) stack.peek()[0];
    }
}`,
      explanation: `Java implementation.

This problem models expression parsing:
- Ternary operator has well-defined precedence
- Right-associative: a?b:c?d:e = a?b:(c?d:e)

Similar parsing techniques apply to:
- Arithmetic expression trees
- Boolean expression parsing
- Configuration language parsing

The stack approach handles nesting naturally
without explicit recursion.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'expression = "a?b:c". Process "a".',
      state: { stack: '[(a, True)]', tree: 'a' },
    },
    {
      step: 2,
      description: 'See "?", next is "b". b becomes a.left.',
      state: { stack: '[(a,T), (b,T)]', tree: 'a->b' },
    },
    {
      step: 3,
      description: 'See ":", pop until find node needing right. "c" becomes a.right.',
      state: { stack: '[(a,F), (c,T)]', tree: 'a->b,c' },
    },
    {
      step: 4,
      description: 'Done. Return root a.',
      state: { result: '[a,b,c]' },
    },
  ],
};
