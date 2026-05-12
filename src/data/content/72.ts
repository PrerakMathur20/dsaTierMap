import type { ProblemContent } from '../types';

export const content72: ProblemContent = {
  statement: `Given an integer array nums and an integer k, return the kth largest element in the array. Note that it is the kth largest element in the sorted order, not the kth distinct element.`,

  examples: [
    {
      input: 'nums = [3,2,1,5,6,4], k = 2',
      output: '5',
      explanation: 'Sorted: [1,2,3,4,5,6]. 2nd largest is 5.',
    },
    {
      input: 'nums = [3,2,3,1,2,4,5,5,6], k = 4',
      output: '4',
      explanation: 'Sorted: [1,2,2,3,3,4,5,5,6]. 4th largest is 4.',
    },
  ],

  constraints: [
    '1 <= k <= nums.length <= 10^5',
    '-10^4 <= nums[i] <= 10^4',
  ],

  hints: [
    'Min-heap of size k: maintain k largest elements, return the smallest of them.',
    'Quickselect: O(n) average, O(n^2) worst case.',
    'Max-heap: heapify all, pop k-1 times, return top.',
    'For interviews, min-heap of size k is often preferred (clear, O(n log k)).',
    'Sorting works but is O(n log n) instead of O(n log k).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Sort the array and return nums[n-k].',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1) to O(n)',
      whenToUse: 'Simple but not optimal.',
    },
    {
      name: 'Optimized',
      summary: 'Min-heap of size k. Keep only k largest elements.',
      timeComplexity: 'O(n log k)',
      spaceComplexity: 'O(k)',
      whenToUse: 'Good balance of simplicity and efficiency.',
    },
    {
      name: 'Best',
      summary: 'Quickselect algorithm. O(n) average time.',
      timeComplexity: 'O(n) average, O(n^2) worst',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal average case. Randomized pivot avoids worst case.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `import heapq

def findKthLargest(nums: list[int], k: int) -> int:
    # Min-heap of size k
    heap = []

    for num in nums:
        heapq.heappush(heap, num)

        if len(heap) > k:
            heapq.heappop(heap)  # Remove smallest

    return heap[0]  # Smallest of k largest = kth largest`,
      explanation: `Min-heap approach: maintain k largest elements.

Key insight: In a min-heap of size k, the root is the smallest element. If we keep only the k largest elements, the root is the kth largest.

Algorithm:
1. Push each element to the heap
2. If heap size exceeds k, pop the minimum
3. After processing all elements, heap contains k largest
4. Return heap root (smallest of k largest = kth largest)

Why min-heap and not max-heap?
- Min-heap lets us efficiently remove the smallest
- We want to keep large elements, remove small ones

Time: O(n log k) - n insertions, each O(log k)
Space: O(k) for the heap`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `import random

def findKthLargest(nums: list[int], k: int) -> int:
    k = len(nums) - k  # Convert to kth smallest (0-indexed)

    def quickselect(left: int, right: int) -> int:
        # Randomized pivot to avoid worst case
        pivot_idx = random.randint(left, right)
        nums[pivot_idx], nums[right] = nums[right], nums[pivot_idx]

        pivot = nums[right]
        store_idx = left

        for i in range(left, right):
            if nums[i] < pivot:
                nums[i], nums[store_idx] = nums[store_idx], nums[i]
                store_idx += 1

        nums[store_idx], nums[right] = nums[right], nums[store_idx]

        if store_idx == k:
            return nums[store_idx]
        elif store_idx < k:
            return quickselect(store_idx + 1, right)
        else:
            return quickselect(left, store_idx - 1)

    return quickselect(0, len(nums) - 1)`,
      explanation: `Quickselect: partition-based selection algorithm.

Key insight: Partition places pivot in its final sorted position. If pivot's position is k, we're done. Otherwise, recurse on the correct half.

Unlike quicksort, we only recurse on ONE side, giving O(n) average.

Algorithm:
1. Pick random pivot (for O(n) average)
2. Partition: elements < pivot go left, >= go right
3. If pivot is at position k, return it
4. If k < pivot position, recurse left
5. If k > pivot position, recurse right

Time: O(n) average (geometric series: n + n/2 + n/4 + ... = 2n)
Space: O(1) in-place (or O(log n) for recursion stack)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int findKthLargest(vector<int>& nums, int k) {
    // Min-heap of size k
    priority_queue<int, vector<int>, greater<int>> heap;

    for (int num : nums) {
        heap.push(num);
        if ((int)heap.size() > k) {
            heap.pop();
        }
    }

    return heap.top();
}`,
      explanation: `Min-heap approach: maintain the k largest elements.

Use a min-heap (priority_queue with greater<int>) of size k.
Push each element; if heap exceeds k, pop the minimum.
After processing all elements, the top of the heap is the kth largest.

Time: O(n log k)
Space: O(k)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int findKthLargest(int[] nums, int k) {
    // Min-heap of size k
    PriorityQueue<Integer> heap = new PriorityQueue<>();

    for (int num : nums) {
        heap.offer(num);

        if (heap.size() > k) {
            heap.poll();
        }
    }

    return heap.peek();
}`,
      explanation: `Java PriorityQueue is a min-heap by default.

Alternative: Use max-heap, heapify all elements, pop k-1 times
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
// Add all, pop k-1 times, return top

This takes O(n + k log n) which is worse than O(n log k) when k << n.

For this problem, min-heap of size k is usually the best practical choice:
- Simple to implement
- O(n log k) is excellent for small k
- Consistent performance (no worst case like quickselect)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [3,2,1,5,6,4], k = 2. heap = [].',
      state: { heap: '[]', k: '2' },
    },
    {
      step: 2,
      description: 'Push 3, 2. heap = [2, 3] (min-heap).',
      state: { heap: '[2,3]' },
    },
    {
      step: 3,
      description: 'Push 1. Size > k, pop min (1). heap = [2, 3].',
      state: { heap: '[2,3]' },
    },
    {
      step: 4,
      description: 'Push 5. Size > k, pop min (2). heap = [3, 5].',
      state: { heap: '[3,5]' },
    },
    {
      step: 5,
      description: 'Push 6. Size > k, pop min (3). heap = [5, 6].',
      state: { heap: '[5,6]' },
    },
    {
      step: 6,
      description: 'Push 4. Size > k, pop min (4). heap = [5, 6]. Return heap[0] = 5.',
      state: { heap: '[5,6]', result: '5' },
    },
  ],
};
