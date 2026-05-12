import type { ProblemContent } from '../types';

export const content76: ProblemContent = {
  statement: `The median is the middle value in an ordered integer list. If the size of the list is even, there is no middle value, and the median is the mean of the two middle values. Implement the MedianFinder class: MedianFinder() initializes the MedianFinder object. void addNum(int num) adds the integer num from the data stream to the data structure. double findMedian() returns the median of all elements so far.`,

  examples: [
    {
      input: '["MedianFinder", "addNum", "addNum", "findMedian", "addNum", "findMedian"]\\n[[], [1], [2], [], [3], []]',
      output: '[null, null, null, 1.5, null, 2.0]',
      explanation: 'After adding 1,2: median = 1.5. After adding 3: median = 2.0.',
    },
  ],

  constraints: [
    '-10^5 <= num <= 10^5',
    'There will be at least one element before calling findMedian',
    'At most 5 * 10^4 calls will be made to addNum and findMedian',
  ],

  hints: [
    'Use two heaps: max-heap for lower half, min-heap for upper half.',
    'Keep them balanced: sizes differ by at most 1.',
    'Median is either max of lower half or average of both tops.',
    'Add to one heap, balance if needed.',
    'This gives O(log n) add and O(1) find median.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Keep sorted array, insert at correct position.',
      timeComplexity: 'O(n) per add',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Two heaps: max-heap for left half, min-heap for right half.',
      timeComplexity: 'O(log n) add, O(1) findMedian',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution for streaming median.',
    },
    {
      name: 'Best',
      summary: 'Same two-heap approach. Self-balancing BST also works but more complex.',
      timeComplexity: 'O(log n) add, O(1) findMedian',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `import heapq

class MedianFinder:
    def __init__(self):
        self.small = []  # Max-heap (negated values) for smaller half
        self.large = []  # Min-heap for larger half

    def addNum(self, num: int) -> None:
        # Always add to small (max-heap) first
        heapq.heappush(self.small, -num)

        # Ensure small's max <= large's min
        if self.large and -self.small[0] > self.large[0]:
            heapq.heappush(self.large, -heapq.heappop(self.small))

        # Balance sizes: small can have at most 1 more than large
        if len(self.small) > len(self.large) + 1:
            heapq.heappush(self.large, -heapq.heappop(self.small))
        elif len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self) -> float:
        if len(self.small) > len(self.large):
            return -self.small[0]
        return (-self.small[0] + self.large[0]) / 2`,
      explanation: `Two-heap approach for streaming median.

Data structure:
- small: max-heap of smaller half (use negation for max-heap)
- large: min-heap of larger half

Invariants:
1. All elements in small <= all elements in large
2. |small| == |large| or |small| == |large| + 1

addNum:
1. Add to small (max-heap)
2. If small's max > large's min, move to large
3. Balance sizes

findMedian:
- If small is larger: median = top of small
- If equal sizes: median = average of both tops

Time: O(log n) for add (heap operations)
Space: O(n) for storing all elements`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class MedianFinder {
private:
    priority_queue<int> small;  // Max-heap for smaller half
    priority_queue<int, vector<int>, greater<int>> large;  // Min-heap for larger half

public:
    void addNum(int num) {
        small.push(num);

        // Ensure small's max <= large's min
        large.push(small.top());
        small.pop();

        // Balance: small should have >= elements than large
        if (small.size() < large.size()) {
            small.push(large.top());
            large.pop();
        }
    }

    double findMedian() {
        if (small.size() > large.size()) {
            return small.top();
        }
        return (small.top() + large.top()) / 2.0;
    }
};`,
      explanation: `C++ implementation with explicit max and min heaps.

Alternative addNum logic (cleaner):
1. Push to small
2. Move small's max to large (ensures ordering)
3. If large got too big, move back to small

This guarantees:
- Every element goes through small first
- small.top() <= large.top() always
- Sizes stay balanced

Why this simpler approach works:
- New element goes to small
- small's max moves to large (might be the new element)
- If large is bigger, its min moves to small

Net effect: element ends up in correct half.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class MedianFinder {
    private PriorityQueue<Integer> small;  // Max-heap
    private PriorityQueue<Integer> large;  // Min-heap

    public MedianFinder() {
        small = new PriorityQueue<>(Collections.reverseOrder());
        large = new PriorityQueue<>();
    }

    public void addNum(int num) {
        small.offer(num);
        large.offer(small.poll());

        if (small.size() < large.size()) {
            small.offer(large.poll());
        }
    }

    public double findMedian() {
        if (small.size() > large.size()) {
            return small.peek();
        }
        return (small.peek() + large.peek()) / 2.0;
    }
}`,
      explanation: `Java implementation with Collections.reverseOrder().

This two-heap technique is used for:
- Streaming median
- Sliding window median (with lazy deletion)
- Online statistics problems

Follow-up optimizations:
- If elements are in range [0, 100], use counting sort with prefix sums
- For very large streams, use sampling or approximate algorithms`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'addNum(1). small = [1], large = []. Median = 1.',
      state: { small: '[1]', large: '[]', median: '1' },
    },
    {
      step: 2,
      description: 'addNum(2). small = [1]. Push 1 to large, small becomes []. large = [1]. Then push 2 to small.',
      state: { add: '2', small: '[2]', large: '[1]' },
    },
    {
      step: 3,
      description: 'Wait, let me retrace. addNum(2): push to small [2,1]. large.push(small.top()=2). small=[1], large=[2]. Balanced.',
      state: { small: '[1]', large: '[2]', median: '(1+2)/2=1.5' },
    },
    {
      step: 4,
      description: 'addNum(3). Push 3 to small [3,1]. Move max(3) to large [2,3]. small=[1], large=[2,3]. Rebalance: move 2 to small.',
      state: { small: '[2,1]', large: '[3]', median: '2' },
    },
    {
      step: 5,
      description: 'findMedian: small.size() > large.size(). Return small.top() = 2.',
      state: { result: '2.0' },
    },
  ],
};
