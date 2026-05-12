import type { ProblemContent } from '../types';

export const content107: ProblemContent = {
  statement: `Design a stack that supports push, pop, top, and retrieving the minimum element in constant time. Implement the MinStack class: MinStack() initializes the stack object. void push(int val) pushes the element val onto the stack. void pop() removes the element on the top of the stack. int top() gets the top element of the stack. int getMin() retrieves the minimum element in the stack. You must implement a solution with O(1) time complexity for each function.`,

  examples: [
    {
      input: '["MinStack","push","push","push","getMin","pop","top","getMin"]\\n[[],[-2],[0],[-3],[],[],[],[]]',
      output: '[null,null,null,null,-3,null,0,-2]',
      explanation: 'Track minimum as stack changes.',
    },
  ],

  constraints: [
    '-2^31 <= val <= 2^31 - 1',
    'Methods pop, top and getMin will always be called on non-empty stacks',
    'At most 3 * 10^4 calls will be made to push, pop, top, and getMin',
  ],

  hints: [
    'Track minimum at each stack state.',
    'Use auxiliary stack to store minimum at each level.',
    'When pushing, store min(val, current_min).',
    'When popping, pop from both stacks.',
    'Alternative: store (val, min_at_this_level) pairs.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Scan entire stack for minimum on each getMin call.',
      timeComplexity: 'O(n) for getMin',
      spaceComplexity: 'O(n)',
      whenToUse: 'Doesn\'t meet O(1) requirement.',
    },
    {
      name: 'Optimized',
      summary: 'Two stacks: main stack and min stack.',
      timeComplexity: 'O(1) all operations',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Single stack storing (value, min) pairs.',
      timeComplexity: 'O(1) all operations',
      spaceComplexity: 'O(n)',
      whenToUse: 'Alternative with same complexity.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, val: int) -> None:
        self.stack.append(val)
        # Push minimum so far
        if not self.min_stack or val <= self.min_stack[-1]:
            self.min_stack.append(val)

    def pop(self) -> None:
        val = self.stack.pop()
        # If popped value was the minimum, pop from min_stack too
        if val == self.min_stack[-1]:
            self.min_stack.pop()

    def top(self) -> int:
        return self.stack[-1]

    def getMin(self) -> int:
        return self.min_stack[-1]`,
      explanation: `Two-stack approach with optimization.

main stack: stores all values
min_stack: stores running minimum

Optimization: Only push to min_stack when value <= current min.
- Saves space when there are many large values
- Must use <= not < to handle duplicates

Push:
- Always push to main stack
- Push to min_stack only if new min (or equal)

Pop:
- Pop from main stack
- If popped value equals min_stack top, pop from min_stack

Why this works:
- min_stack[i] = minimum of stack[0:i+1]
- When we pop, if it was the minimum, next minimum is min_stack[-1]

Time: O(1) all operations
Space: O(n) worst case for both stacks`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `class MinStack:
    def __init__(self):
        self.stack = []  # stores (value, min_at_this_point)

    def push(self, val: int) -> None:
        current_min = min(val, self.stack[-1][1]) if self.stack else val
        self.stack.append((val, current_min))

    def pop(self) -> None:
        self.stack.pop()

    def top(self) -> int:
        return self.stack[-1][0]

    def getMin(self) -> int:
        return self.stack[-1][1]`,
      explanation: `Single stack with (value, min) pairs.

Each element stores:
- val: the actual value
- min_at_this_point: minimum of all values below and including this

Push: Calculate new min = min(val, previous min)
Pop: Just pop, min info is embedded
Top: Return value part of tuple
GetMin: Return min part of tuple

This approach:
- Simpler logic (no syncing two stacks)
- Same space (storing min with each element)
- More memory per element but fewer edge cases

Both approaches are valid in interviews.
Choose based on what feels more natural to you.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

class MinStack {
    stack<int> st;
    stack<int> minSt;

public:
    void push(int val) {
        st.push(val);
        if (minSt.empty() || val <= minSt.top()) {
            minSt.push(val);
        }
    }

    void pop() {
        if (st.top() == minSt.top()) minSt.pop();
        st.pop();
    }

    int top() { return st.top(); }

    int getMin() { return minSt.top(); }
};`,
      explanation: `Two-stack approach: main stack for values, auxiliary stack for running minimums.

Push to minSt only when new value <= current min (handles duplicates).
Pop from minSt only when the popped value equals its top.

Time: O(1) for all operations
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class MinStack {
    private Deque<Integer> stack;
    private Deque<Integer> minStack;

    public MinStack() {
        stack = new ArrayDeque<>();
        minStack = new ArrayDeque<>();
    }

    public void push(int val) {
        stack.push(val);
        if (minStack.isEmpty() || val <= minStack.peek()) {
            minStack.push(val);
        }
    }

    public void pop() {
        int val = stack.pop();
        if (val == minStack.peek()) {
            minStack.pop();
        }
    }

    public int top() {
        return stack.peek();
    }

    public int getMin() {
        return minStack.peek();
    }
}`,
      explanation: `Java implementation with two Deques.

Key insight: The minimum can only change when:
1. We push a new minimum
2. We pop the current minimum

By tracking minimums in a separate stack, we always have
the current minimum at the top of min_stack.

This pattern (auxiliary data structure to track property)
appears in many problems:
- MaxStack (track maximum)
- Stack with increment operation
- All nearest smaller/greater values`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'push(-2). stack=[-2], min_stack=[-2].',
      state: { stack: '[-2]', minStack: '[-2]' },
    },
    {
      step: 2,
      description: 'push(0). 0 > -2, no push to min_stack. stack=[-2,0].',
      state: { stack: '[-2,0]', minStack: '[-2]' },
    },
    {
      step: 3,
      description: 'push(-3). -3 <= -2, push to min_stack.',
      state: { stack: '[-2,0,-3]', minStack: '[-2,-3]' },
    },
    {
      step: 4,
      description: 'getMin(). Return min_stack top = -3.',
      state: { result: '-3' },
    },
    {
      step: 5,
      description: 'pop(). Pop -3. -3 == min_stack top, pop from min_stack too.',
      state: { stack: '[-2,0]', minStack: '[-2]' },
    },
    {
      step: 6,
      description: 'top() = 0. getMin() = -2.',
      state: { top: '0', min: '-2' },
    },
  ],
};
