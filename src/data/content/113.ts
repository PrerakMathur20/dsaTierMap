import type { ProblemContent } from '../types';

export const content113: ProblemContent = {
  statement: `Given a stream of integers and a window size, calculate the moving average of all integers in the sliding window. Implement the MovingAverage class: MovingAverage(int size) Initializes the object with the size of the window size. double next(int val) Returns the moving average of the last size values of the stream.`,

  examples: [
    {
      input: '["MovingAverage","next","next","next","next"]\\n[[3],[1],[10],[3],[5]]',
      output: '[null,1.0,5.5,4.66667,6.0]',
      explanation: 'Window size 3. Averages: [1]/1=1, [1,10]/2=5.5, [1,10,3]/3=4.67, [10,3,5]/3=6.',
    },
  ],

  constraints: [
    '1 <= size <= 1000',
    '-10^5 <= val <= 10^5',
    'At most 10^4 calls will be made to next',
  ],

  hints: [
    'Use queue (FIFO) to maintain the window.',
    'Keep running sum to avoid recalculating.',
    'When window is full, remove oldest (dequeue).',
    'Circular array/deque works well.',
    'Track count separately for partial windows.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Store all values, sum last k on each call.',
      timeComplexity: 'O(size) per next()',
      spaceComplexity: 'O(n)',
      whenToUse: 'Inefficient, recalculates sum.',
    },
    {
      name: 'Optimized',
      summary: 'Queue + running sum for O(1) average.',
      timeComplexity: 'O(1) per next()',
      spaceComplexity: 'O(size)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Circular array avoids deque overhead.',
      timeComplexity: 'O(1) per next()',
      spaceComplexity: 'O(size)',
      whenToUse: 'Slightly more efficient.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import deque

class MovingAverage:
    def __init__(self, size: int):
        self.size = size
        self.queue = deque()
        self.sum = 0

    def next(self, val: int) -> float:
        # Add new value
        self.queue.append(val)
        self.sum += val

        # Remove oldest if window exceeded
        if len(self.queue) > self.size:
            self.sum -= self.queue.popleft()

        return self.sum / len(self.queue)`,
      explanation: `Queue-based sliding window with running sum.

Data structures:
- queue: stores values in window (FIFO)
- sum: running sum of window values
- size: maximum window size

next() operation:
1. Add new value to queue and sum
2. If window too large, remove oldest from both
3. Return average = sum / current_window_size

Why queue (deque)?
- FIFO: first in, first out
- O(1) append and popleft
- Naturally models sliding window

Why running sum?
- Avoid O(size) summation each call
- Update incrementally: add new, subtract old

Time: O(1) per next()
Space: O(size) for the queue`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `class MovingAverage:
    def __init__(self, size: int):
        self.size = size
        self.queue = [0] * size
        self.head = 0
        self.count = 0
        self.sum = 0

    def next(self, val: int) -> float:
        # Subtract value being overwritten
        self.sum -= self.queue[self.head]

        # Add new value
        self.queue[self.head] = val
        self.sum += val

        # Move head circularly
        self.head = (self.head + 1) % self.size

        # Track actual count (for partial windows)
        self.count = min(self.count + 1, self.size)

        return self.sum / self.count`,
      explanation: `Circular array implementation.

Instead of dynamically growing/shrinking queue,
use fixed-size array with circular indexing.

head: index where next value goes (overwrites oldest)

On each next():
1. Subtract value at head (about to be overwritten)
2. Write new value at head
3. Add new value to sum
4. Advance head circularly: (head + 1) % size
5. Update count (capped at size)

Benefits:
- No memory allocation after construction
- Better cache locality
- Simpler memory management

This is how circular buffers work in real systems
(audio processing, network buffers, etc.).`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

class MovingAverage {
    int size;
    queue<int> q;
    double sum = 0;

public:
    MovingAverage(int sz) : size(sz) {}

    double next(int val) {
        q.push(val);
        sum += val;
        if ((int)q.size() > size) {
            sum -= q.front();
            q.pop();
        }
        return sum / q.size();
    }
};`,
      explanation: `Queue + running sum for O(1) sliding window average.

Append new value and add to sum. If window exceeds size, remove the oldest element from both the queue and sum. Return sum divided by current window size.

Time: O(1) per next()
Space: O(size)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class MovingAverage {
    private int size;
    private Deque<Integer> queue;
    private double sum;

    public MovingAverage(int size) {
        this.size = size;
        this.queue = new ArrayDeque<>();
        this.sum = 0;
    }

    public double next(int val) {
        queue.addLast(val);
        sum += val;

        if (queue.size() > size) {
            sum -= queue.removeFirst();
        }

        return sum / queue.size();
    }
}`,
      explanation: `Java implementation with ArrayDeque.

ArrayDeque is preferred over LinkedList:
- Better cache performance
- Less memory overhead
- O(1) operations at both ends

Using double for sum:
- Avoids integer overflow for large sums
- Direct division without casting

This is a common design pattern for streaming data:
- Maintain sliding window
- Track aggregate statistics
- Update incrementally

Similar patterns:
- Sliding window maximum (use monotonic deque)
- Sliding window median (use two heaps)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'MovingAverage(3). next(1).',
      state: { queue: '[1]', sum: '1', avg: '1.0' },
    },
    {
      step: 2,
      description: 'next(10). Window [1, 10].',
      state: { queue: '[1, 10]', sum: '11', avg: '5.5' },
    },
    {
      step: 3,
      description: 'next(3). Window [1, 10, 3]. Full.',
      state: { queue: '[1, 10, 3]', sum: '14', avg: '4.67' },
    },
    {
      step: 4,
      description: 'next(5). Remove 1, add 5. Window [10, 3, 5].',
      state: { queue: '[10, 3, 5]', sum: '18', avg: '6.0' },
    },
  ],
};
