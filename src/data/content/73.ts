import type { ProblemContent } from '../types';

export const content73: ProblemContent = {
  statement: `Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.`,

  examples: [
    {
      input: 'nums = [1,1,1,2,2,3], k = 2',
      output: '[1,2]',
      explanation: '1 appears 3 times, 2 appears 2 times. Top 2 frequent.',
    },
    {
      input: 'nums = [1], k = 1',
      output: '[1]',
      explanation: 'Only one element.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^5',
    '-10^4 <= nums[i] <= 10^4',
    'k is in the range [1, the number of unique elements in the array]',
    'It is guaranteed that the answer is unique',
  ],

  hints: [
    'Count frequency of each element using hashmap.',
    'Use min-heap of size k to track k most frequent.',
    'Bucket sort by frequency gives O(n) solution.',
    'Quickselect on frequencies also gives O(n) average.',
    'Heap approach is O(n log k), simple and practical.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Count frequencies, sort by frequency, take top k.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but not optimal.',
    },
    {
      name: 'Optimized',
      summary: 'Count frequencies, use min-heap of size k.',
      timeComplexity: 'O(n log k)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Good for large n, small k.',
    },
    {
      name: 'Best',
      summary: 'Bucket sort by frequency. Frequency range is [1, n], so O(n) buckets.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal when we can use bucket sort.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `import heapq
from collections import Counter

def topKFrequent(nums: list[int], k: int) -> list[int]:
    # Count frequencies
    count = Counter(nums)

    # Min-heap of size k: (frequency, element)
    heap = []

    for num, freq in count.items():
        heapq.heappush(heap, (freq, num))

        if len(heap) > k:
            heapq.heappop(heap)

    return [num for freq, num in heap]`,
      explanation: `Min-heap approach for top k frequent.

Algorithm:
1. Count frequency of each element using Counter
2. Use min-heap keyed by frequency
3. Maintain heap size k (pop smallest frequency if too big)
4. Heap contains k elements with highest frequencies

Why min-heap by frequency?
- We want to keep high-frequency elements
- Pop low-frequency elements when heap exceeds k
- Smallest frequency in heap = kth most frequent

Time: O(n log k)
- Counting: O(n)
- Heap operations: O(unique elements × log k)

Space: O(n) for counter, O(k) for heap`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `from collections import Counter

def topKFrequent(nums: list[int], k: int) -> list[int]:
    count = Counter(nums)
    n = len(nums)

    # Buckets: bucket[i] = list of elements with frequency i
    buckets = [[] for _ in range(n + 1)]

    for num, freq in count.items():
        buckets[freq].append(num)

    # Collect k elements from highest frequency buckets
    result = []
    for freq in range(n, 0, -1):
        for num in buckets[freq]:
            result.append(num)
            if len(result) == k:
                return result

    return result`,
      explanation: `Bucket sort by frequency - O(n) solution.

Key insight: Frequency is bounded by n (at most n occurrences).

Algorithm:
1. Count frequencies
2. Create n+1 buckets (bucket[i] = elements with frequency i)
3. Iterate from highest frequency bucket down
4. Collect elements until we have k

Why O(n)?
- Counting: O(n)
- Bucket filling: O(unique elements)
- Collecting: O(k)
- Total: O(n)

This is optimal and avoids heap overhead.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

vector<int> topKFrequent(vector<int>& nums, int k) {
    unordered_map<int, int> count;
    for (int num : nums) count[num]++;

    // Min-heap by frequency: (freq, num)
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> heap;

    for (auto& [num, freq] : count) {
        heap.push({freq, num});
        if ((int)heap.size() > k) heap.pop();
    }

    vector<int> result;
    while (!heap.empty()) {
        result.push_back(heap.top().second);
        heap.pop();
    }
    return result;
}`,
      explanation: `Min-heap approach to track top k frequent elements.

Count frequencies with an unordered_map.
Maintain a min-heap of size k keyed by frequency.
When heap exceeds k, pop the lowest-frequency element.
The remaining k elements are the most frequent.

Time: O(n log k)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> count = new HashMap<>();
    for (int num : nums) {
        count.put(num, count.getOrDefault(num, 0) + 1);
    }

    // Min-heap by frequency
    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[1] - b[1]);

    for (Map.Entry<Integer, Integer> entry : count.entrySet()) {
        heap.offer(new int[]{entry.getKey(), entry.getValue()});

        if (heap.size() > k) {
            heap.poll();
        }
    }

    int[] result = new int[k];
    for (int i = 0; i < k; i++) {
        result[i] = heap.poll()[0];
    }

    return result;
}`,
      explanation: `Java implementation with custom comparator.

The heap stores [element, frequency] pairs, sorted by frequency (min-heap).

Alternative: Use quickselect on the frequency values for O(n) average. But bucket sort is simpler and guaranteed O(n).

This problem pattern:
1. Count/group items (hashmap)
2. Find top-k by some metric (heap or bucket sort)

Similar problems:
- Top K Frequent Words
- K Closest Points to Origin
- Sort Characters By Frequency`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [1,1,1,2,2,3], k = 2. count = {1:3, 2:2, 3:1}.',
      state: { count: '{1:3, 2:2, 3:1}' },
    },
    {
      step: 2,
      description: 'Push (3,1) to heap. heap = [(3,1)].',
      state: { heap: '[(3,1)]' },
    },
    {
      step: 3,
      description: 'Push (2,2). heap = [(2,2), (3,1)].',
      state: { heap: '[(2,2), (3,1)]' },
    },
    {
      step: 4,
      description: 'Push (1,3). Size > k. Pop (1,3)? No, min is (2,2). Actually (1,3) stays.',
      state: { heap: 'min by freq: pop (1,3)' },
    },
    {
      step: 5,
      description: 'Actually: push (1,3), heap=[(1,3),(2,2),(3,1)]. Pop min freq (1,3). heap=[(2,2),(3,1)].',
      state: { heap: '[(2,2), (3,1)]' },
    },
    {
      step: 6,
      description: 'Return elements: [2, 1]. (Order may vary)',
      state: { result: '[1, 2]' },
    },
  ],
};
