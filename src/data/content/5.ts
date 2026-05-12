import type { ProblemContent } from '../types';

export const content5: ProblemContent = {
  statement: `Given an array of integers nums and an integer k, there is a sliding window of size k moving from the left to the right of the array. You can only see the k numbers in each window position. Return the maximum value in each window.`,

  examples: [
    {
      input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3',
      output: '[3,3,5,5,6,7]',
      explanation: 'Window [1,3,-1] max is 3. Window [3,-1,-3] max is 3. Window [-1,-3,5] max is 5. Window [-3,5,3] max is 5. Window [5,3,6] max is 6. Window [3,6,7] max is 7.',
    },
    {
      input: 'nums = [1], k = 1',
      output: '[1]',
      explanation: 'Single element window, maximum is that element.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^5',
    '-10^4 <= nums[i] <= 10^4',
    '1 <= k <= nums.length',
  ],

  hints: [
    'The brute force approach checks all k elements for each window. Can we do better?',
    'Notice that when a larger element enters the window, all smaller elements to its left become irrelevant for finding the maximum.',
    'Consider using a data structure that maintains elements in decreasing order. Elements smaller than a new element can be removed.',
    'A monotonic decreasing deque works well here. The front always has the current maximum.',
    'Store indices in the deque (not values) so you can easily check if an element has left the window.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each window position, iterate through all k elements to find the maximum.',
      timeComplexity: 'O(n * k)',
      spaceComplexity: 'O(1) excluding output',
      whenToUse: 'Only for small k values or understanding the problem.',
    },
    {
      name: 'Optimized',
      summary: 'Use a monotonic decreasing deque to maintain potential maximum candidates. Remove elements from the back that are smaller than the current element, and from the front if they are outside the window.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
      whenToUse: 'Optimal solution. Each element is pushed and popped at most once.',
    },
    {
      name: 'Best',
      summary: 'The monotonic deque approach is optimal. Alternative: use a max-heap with lazy deletion, but the deque is cleaner and more efficient.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
      whenToUse: 'Standard optimal approach for sliding window maximum/minimum problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import deque

def maxSlidingWindow(nums: list[int], k: int) -> list[int]:
    result = []
    dq = deque()  # stores indices, values in decreasing order

    for i in range(len(nums)):
        # Remove elements outside the window from front
        if dq and dq[0] < i - k + 1:
            dq.popleft()

        # Remove smaller elements from back (they can't be max)
        while dq and nums[dq[-1]] < nums[i]:
            dq.pop()

        # Add current index
        dq.append(i)

        # Add to result once we have a full window
        if i >= k - 1:
            result.append(nums[dq[0]])

    return result`,
      explanation: `We maintain a monotonic decreasing deque storing indices. The front always contains the index of the maximum element in the current window.

For each new element at index i:
1. Remove the front element if it's outside the window (index < i - k + 1)
2. Remove elements from the back that are smaller than nums[i] - they can never be the maximum while nums[i] is in the window
3. Add the current index to the back
4. Once we've seen at least k elements (i >= k - 1), the front of the deque is the maximum

Why this works: If nums[i] is larger than nums[j] where j < i, then nums[j] can never be the maximum for any future window containing both elements. So we remove j from consideration.

The deque is always sorted in decreasing order of values (by their indices).`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<int> maxSlidingWindow(vector<int>& nums, int k) {
    vector<int> result;
    deque<int> dq;  // stores indices

    for (int i = 0; i < nums.size(); i++) {
        // Remove elements outside the window
        if (!dq.empty() && dq.front() < i - k + 1) {
            dq.pop_front();
        }

        // Remove smaller elements from back
        while (!dq.empty() && nums[dq.back()] < nums[i]) {
            dq.pop_back();
        }

        // Add current index
        dq.push_back(i);

        // Record maximum for full windows
        if (i >= k - 1) {
            result.push_back(nums[dq.front()]);
        }
    }

    return result;
}`,
      explanation: `C++ implementation using std::deque for O(1) operations on both ends.

We use indices rather than values because:
1. We need to check if the front element is still within the window
2. Values could be duplicated, making index-based removal cleaner

The monotonic property ensures that dq.front() is always the maximum element's index.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[] maxSlidingWindow(int[] nums, int k) {
    int n = nums.length;
    int[] result = new int[n - k + 1];
    Deque<Integer> dq = new ArrayDeque<>();

    for (int i = 0; i < n; i++) {
        // Remove elements outside the window
        if (!dq.isEmpty() && dq.peekFirst() < i - k + 1) {
            dq.pollFirst();
        }

        // Remove smaller elements from back
        while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) {
            dq.pollLast();
        }

        // Add current index
        dq.offerLast(i);

        // Record maximum for full windows
        if (i >= k - 1) {
            result[i - k + 1] = nums[dq.peekFirst()];
        }
    }

    return result;
}`,
      explanation: `Java version using ArrayDeque which provides O(1) operations at both ends.

We pre-allocate the result array since we know it will have exactly (n - k + 1) elements.

Methods used: peekFirst()/pollFirst() for front access, peekLast()/pollLast()/offerLast() for back access.

The index math i - k + 1 gives the starting position of the current window, which is also the result array index.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Initialize with nums = [1,3,-1,-3,5,3,6,7], k = 3. Empty deque, empty result.',
      state: { i: '-', deque: '[]', window: '-', result: '[]' },
    },
    {
      step: 2,
      description: 'i = 0, nums[0] = 1. Deque empty, add index 0. Deque = [0]. Window not full yet.',
      state: { i: '0', deque: '[0]', window: '[1]', result: '[]' },
    },
    {
      step: 3,
      description: 'i = 1, nums[1] = 3. 3 > nums[0]=1, so pop 0 from back. Add 1. Deque = [1]. Window not full.',
      state: { i: '1', deque: '[1]', window: '[1,3]', result: '[]' },
    },
    {
      step: 4,
      description: 'i = 2, nums[2] = -1. -1 < nums[1]=3, just add 2. Deque = [1,2]. First full window. Max = nums[1] = 3.',
      state: { i: '2', deque: '[1,2]', window: '[1,3,-1]', result: '[3]' },
    },
    {
      step: 5,
      description: 'i = 3, nums[3] = -3. -3 < nums[2]=-1, add 3. Deque = [1,2,3]. Index 1 still in window. Max = 3.',
      state: { i: '3', deque: '[1,2,3]', window: '[3,-1,-3]', result: '[3,3]' },
    },
    {
      step: 6,
      description: 'i = 4, nums[4] = 5. Pop all smaller: 3, 2, 1. Add 4. Deque = [4]. Max = nums[4] = 5.',
      state: { i: '4', deque: '[4]', window: '[-1,-3,5]', result: '[3,3,5]' },
    },
    {
      step: 7,
      description: 'i = 5, nums[5] = 3. 3 < nums[4]=5, add 5. Deque = [4,5]. Max = nums[4] = 5.',
      state: { i: '5', deque: '[4,5]', window: '[-3,5,3]', result: '[3,3,5,5]' },
    },
    {
      step: 8,
      description: 'i = 6, nums[6] = 6. 6 > nums[5]=3, pop 5. 6 > nums[4]=5, pop 4. Add 6. Deque = [6]. Max = 6.',
      state: { i: '6', deque: '[6]', window: '[5,3,6]', result: '[3,3,5,5,6]' },
    },
    {
      step: 9,
      description: 'i = 7, nums[7] = 7. 7 > nums[6]=6, pop 6. Add 7. Deque = [7]. Max = 7. Final result: [3,3,5,5,6,7].',
      state: { i: '7', deque: '[7]', window: '[3,6,7]', result: '[3,3,5,5,6,7]' },
    },
  ],
};
