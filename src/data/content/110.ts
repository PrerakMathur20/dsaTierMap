import type { ProblemContent } from '../types';

export const content110: ProblemContent = {
  statement: `Implement a first in first out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (push, peek, pop, and empty). Implement the MyQueue class: void push(int x) Pushes element x to the back of the queue. int pop() Removes the element from the front of the queue and returns it. int peek() Returns the element at the front of the queue. boolean empty() Returns true if the queue is empty, false otherwise.`,

  examples: [
    {
      input: '["MyQueue","push","push","peek","pop","empty"]\\n[[],[1],[2],[],[],[]]',
      output: '[null,null,null,1,1,false]',
      explanation: 'Queue operations using two stacks.',
    },
  ],

  constraints: [
    '1 <= x <= 9',
    'At most 100 calls will be made to push, pop, peek, and empty',
    'All calls to pop and peek are valid',
  ],

  hints: [
    'Use two stacks: input and output.',
    'Push always goes to input stack.',
    'For pop/peek: if output empty, transfer all from input.',
    'Transfer reverses order, giving FIFO behavior.',
    'Amortized O(1) per operation.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Transfer between stacks for every operation.',
      timeComplexity: 'O(n) per operation',
      spaceComplexity: 'O(n)',
      whenToUse: 'Inefficient.',
    },
    {
      name: 'Optimized',
      summary: 'Lazy transfer: only move when output stack is empty.',
      timeComplexity: 'O(1) amortized',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal approach.',
    },
    {
      name: 'Best',
      summary: 'Same lazy transfer approach. Achieves amortized O(1).',
      timeComplexity: 'O(1) amortized',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class MyQueue:
    def __init__(self):
        self.input_stack = []   # For push
        self.output_stack = []  # For pop/peek

    def push(self, x: int) -> None:
        self.input_stack.append(x)

    def pop(self) -> int:
        self._transfer_if_needed()
        return self.output_stack.pop()

    def peek(self) -> int:
        self._transfer_if_needed()
        return self.output_stack[-1]

    def empty(self) -> bool:
        return not self.input_stack and not self.output_stack

    def _transfer_if_needed(self) -> None:
        if not self.output_stack:
            while self.input_stack:
                self.output_stack.append(self.input_stack.pop())`,
      explanation: `Two-stack queue with lazy transfer.

Two stacks:
- input_stack: receives all pushes
- output_stack: serves pop and peek

Key insight: Transferring from input to output REVERSES order.
- Stack is LIFO: last in, first out
- Queue is FIFO: first in, first out
- Double reversal = original order

Lazy transfer:
- Only transfer when output_stack is empty
- Each element is moved at most once
- Amortized O(1) per operation

Example:
push(1), push(2), push(3): input=[1,2,3], output=[]
pop(): transfer -> output=[3,2,1], return 1
pop(): return 2 (no transfer needed)
push(4): input=[4], output=[3]
pop(): return 3
pop(): transfer -> output=[4], return 4`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class MyQueue {
    stack<int> input, output;

    void transfer() {
        if (output.empty()) {
            while (!input.empty()) {
                output.push(input.top());
                input.pop();
            }
        }
    }

public:
    void push(int x) {
        input.push(x);
    }

    int pop() {
        transfer();
        int val = output.top();
        output.pop();
        return val;
    }

    int peek() {
        transfer();
        return output.top();
    }

    bool empty() {
        return input.empty() && output.empty();
    }
};`,
      explanation: `C++ implementation.

Amortized analysis:
- Each element is pushed to input once: O(1)
- Each element is transferred to output at most once: O(1)
- Each element is popped from output once: O(1)
- Total: O(1) amortized per operation

Worst case single operation:
- pop() when output is empty: O(n) to transfer
- But this is rare and amortized away

This demonstrates:
- Using one data structure to simulate another
- Amortized analysis
- Lazy evaluation technique`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class MyQueue {
    private Deque<Integer> input = new ArrayDeque<>();
    private Deque<Integer> output = new ArrayDeque<>();

    public void push(int x) {
        input.push(x);
    }

    public int pop() {
        peek();  // Ensures output has elements
        return output.pop();
    }

    public int peek() {
        if (output.isEmpty()) {
            while (!input.isEmpty()) {
                output.push(input.pop());
            }
        }
        return output.peek();
    }

    public boolean empty() {
        return input.isEmpty() && output.isEmpty();
    }
}`,
      explanation: `Java implementation - clean version.

Note: pop() calls peek() to ensure transfer happens.
This avoids code duplication.

Related problem: Implement Stack using Queues
- Two queues approach
- Or single queue with rotation

Interview follow-up questions:
- What's the amortized complexity?
- What if we needed worst-case O(1)?
  (Would need different data structure)
- Real-world applications?
  (Message queues, BFS, scheduling)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'push(1), push(2). input=[1,2], output=[].',
      state: { input: '[1, 2]', output: '[]' },
    },
    {
      step: 2,
      description: 'peek(). output empty, transfer. output=[2,1].',
      state: { input: '[]', output: '[2, 1]' },
    },
    {
      step: 3,
      description: 'peek() returns output[-1] = 1 (queue front).',
      state: { result: '1' },
    },
    {
      step: 4,
      description: 'pop(). Returns output.pop() = 1.',
      state: { output: '[2]', returned: '1' },
    },
    {
      step: 5,
      description: 'empty(). input=[], output=[2]. Not empty.',
      state: { result: 'false' },
    },
  ],
};
