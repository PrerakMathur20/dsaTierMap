import type { ProblemContent } from '../types';

export const content114: ProblemContent = {
  statement: `Design your implementation of the circular queue. The circular queue is a linear data structure in which the operations are performed based on FIFO principle, and the last position is connected back to the first position to make a circle. Implement the MyCircularQueue class with: MyCircularQueue(k) Initializes the object with the size of the queue to be k. boolean enQueue(int value) Inserts an element into the circular queue. Return true if the operation is successful. boolean deQueue() Deletes an element from the circular queue. Return true if the operation is successful. int Front() Gets the front item from the queue. If the queue is empty, return -1. int Rear() Gets the last item from the queue. If the queue is empty, return -1. boolean isEmpty() Checks whether the circular queue is empty or not. boolean isFull() Checks whether the circular queue is full or not.`,

  examples: [
    {
      input: '["MyCircularQueue","enQueue","enQueue","enQueue","enQueue","Rear","isFull","deQueue","enQueue","Rear"]\\n[[3],[1],[2],[3],[4],[],[],[],[4],[]]',
      output: '[null,true,true,true,false,3,true,true,true,4]',
      explanation: 'Circular queue with capacity 3.',
    },
  ],

  constraints: [
    '1 <= k <= 1000',
    '0 <= value <= 1000',
    'At most 3000 calls will be made to the operations',
  ],

  hints: [
    'Use fixed-size array with head and tail pointers.',
    'Modulo operation for circular indexing.',
    'Track count to distinguish empty from full.',
    'Or use (tail + 1) % k == head as full condition with k+1 size.',
    'Head points to front, tail points to next empty slot.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Dynamic array with shifting elements.',
      timeComplexity: 'O(n) for dequeue',
      spaceComplexity: 'O(n)',
      whenToUse: 'Defeats purpose of circular queue.',
    },
    {
      name: 'Optimized',
      summary: 'Fixed array with head/tail pointers and count.',
      timeComplexity: 'O(1) all operations',
      spaceComplexity: 'O(k)',
      whenToUse: 'Optimal implementation.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Circular indexing with modulo.',
      timeComplexity: 'O(1) all operations',
      spaceComplexity: 'O(k)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class MyCircularQueue:
    def __init__(self, k: int):
        self.queue = [0] * k
        self.head = 0
        self.tail = 0
        self.size = 0
        self.capacity = k

    def enQueue(self, value: int) -> bool:
        if self.isFull():
            return False

        self.queue[self.tail] = value
        self.tail = (self.tail + 1) % self.capacity
        self.size += 1
        return True

    def deQueue(self) -> bool:
        if self.isEmpty():
            return False

        self.head = (self.head + 1) % self.capacity
        self.size -= 1
        return True

    def Front(self) -> int:
        return -1 if self.isEmpty() else self.queue[self.head]

    def Rear(self) -> int:
        if self.isEmpty():
            return -1
        return self.queue[(self.tail - 1 + self.capacity) % self.capacity]

    def isEmpty(self) -> bool:
        return self.size == 0

    def isFull(self) -> bool:
        return self.size == self.capacity`,
      explanation: `Circular queue with count-based tracking.

Array layout:
[_, _, _, _, _]
 ^head    ^tail

Pointers:
- head: index of front element
- tail: index of next empty slot
- size: number of elements

Circular indexing:
- tail = (tail + 1) % capacity
- Wraps around when reaching end

Rear calculation:
- (tail - 1 + capacity) % capacity
- Adding capacity handles negative wrap

Why track size?
- Distinguishes empty (size=0) from full (size=capacity)
- Alternative: use capacity+1 array, waste one slot

Time: O(1) all operations
Space: O(k) fixed`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class MyCircularQueue {
    vector<int> queue;
    int head, tail, size, capacity;

public:
    MyCircularQueue(int k) : queue(k), head(0), tail(0), size(0), capacity(k) {}

    bool enQueue(int value) {
        if (isFull()) return false;
        queue[tail] = value;
        tail = (tail + 1) % capacity;
        size++;
        return true;
    }

    bool deQueue() {
        if (isEmpty()) return false;
        head = (head + 1) % capacity;
        size--;
        return true;
    }

    int Front() {
        return isEmpty() ? -1 : queue[head];
    }

    int Rear() {
        return isEmpty() ? -1 : queue[(tail - 1 + capacity) % capacity];
    }

    bool isEmpty() {
        return size == 0;
    }

    bool isFull() {
        return size == capacity;
    }
};`,
      explanation: `C++ implementation with initializer list.

Circular queues are fundamental in systems programming:
- OS scheduler ready queues
- Network packet buffers
- Audio/video streaming buffers
- Producer-consumer problems

Advantages over linked list queue:
- Better cache locality
- No allocation per operation
- Fixed memory footprint

Trade-off: Fixed capacity
- Must know max size in advance
- Can't grow dynamically`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class MyCircularQueue {
    private int[] queue;
    private int head, tail, size, capacity;

    public MyCircularQueue(int k) {
        queue = new int[k];
        head = 0;
        tail = 0;
        size = 0;
        capacity = k;
    }

    public boolean enQueue(int value) {
        if (isFull()) return false;
        queue[tail] = value;
        tail = (tail + 1) % capacity;
        size++;
        return true;
    }

    public boolean deQueue() {
        if (isEmpty()) return false;
        head = (head + 1) % capacity;
        size--;
        return true;
    }

    public int Front() {
        return isEmpty() ? -1 : queue[head];
    }

    public int Rear() {
        return isEmpty() ? -1 : queue[(tail - 1 + capacity) % capacity];
    }

    public boolean isEmpty() {
        return size == 0;
    }

    public boolean isFull() {
        return size == capacity;
    }
}`,
      explanation: `Java implementation.

Alternative design without size variable:
- Use array of size k+1
- Empty: head == tail
- Full: (tail + 1) % (k+1) == head
- Wastes one slot but saves size tracking

Interview variations:
- Thread-safe circular queue (use locks or CAS)
- Circular deque (operations at both ends)
- Priority circular queue

The modulo pattern (idx + 1) % capacity is key to
understanding circular data structures.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'MyCircularQueue(3). enQueue(1).',
      state: { queue: '[1,_,_]', head: '0', tail: '1', size: '1' },
    },
    {
      step: 2,
      description: 'enQueue(2), enQueue(3). Queue full.',
      state: { queue: '[1,2,3]', head: '0', tail: '0', size: '3' },
    },
    {
      step: 3,
      description: 'enQueue(4). Full, return false.',
      state: { result: 'false' },
    },
    {
      step: 4,
      description: 'Rear(). (tail-1+3)%3 = 2. Return queue[2]=3.',
      state: { result: '3' },
    },
    {
      step: 5,
      description: 'deQueue(). head = (0+1)%3 = 1. size=2.',
      state: { queue: '[_,2,3]', head: '1', tail: '0' },
    },
    {
      step: 6,
      description: 'enQueue(4). queue[0]=4. tail=1. Rear()=4.',
      state: { queue: '[4,2,3]', head: '1', tail: '1', rear: '4' },
    },
  ],
};
