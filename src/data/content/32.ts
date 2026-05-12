import type { ProblemContent } from '../types';

export const content32: ProblemContent = {
  statement: `A peak element is an element that is strictly greater than its neighbors. Given a 0-indexed integer array nums, find a peak element and return its index. If the array contains multiple peaks, return the index to any of the peaks. You may imagine that nums[-1] = nums[n] = -infinity. You must write an algorithm that runs in O(log n) time.`,

  examples: [
    {
      input: 'nums = [1,2,3,1]',
      output: '2',
      explanation: '3 is a peak element. nums[2] = 3 > nums[1] = 2 and nums[2] = 3 > nums[3] = 1.',
    },
    {
      input: 'nums = [1,2,1,3,5,6,4]',
      output: '5',
      explanation: 'Index 1 (value 2) or index 5 (value 6) are both valid peak elements. Return either.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 1000',
    '-2^31 <= nums[i] <= 2^31 - 1',
    'nums[i] != nums[i + 1] for all valid i',
  ],

  hints: [
    'Binary search can find a peak even though the array is not sorted.',
    'The key insight: if nums[mid] < nums[mid+1], there must be a peak on the right.',
    'Why? Either the array keeps increasing to the end (peak at last element), or it decreases at some point (peak there).',
    'Similarly, if nums[mid] < nums[mid-1], there must be a peak on the left.',
    'Always move toward the larger neighbor - you are guaranteed to find a peak.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Linear scan to find any element greater than both neighbors.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Not acceptable when O(log n) is required.',
    },
    {
      name: 'Optimized',
      summary: 'Binary search: always move toward the larger neighbor. A peak must exist in that direction.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Works because we are guaranteed to find a peak by following the upward slope.',
    },
    {
      name: 'Best',
      summary: 'Same binary search approach. The key is understanding why moving toward the larger element guarantees finding a peak.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for peak finding problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def findPeakElement(nums: list[int]) -> int:
    left, right = 0, len(nums) - 1

    while left < right:
        mid = left + (right - left) // 2

        if nums[mid] < nums[mid + 1]:
            # Rising slope, peak must be on the right
            left = mid + 1
        else:
            # Falling slope, peak is at mid or to the left
            right = mid

    return left`,
      explanation: `Binary search that follows the upward slope.

Key insight: since nums[-1] and nums[n] are considered -infinity, a peak MUST exist.

At each step:
- If nums[mid] < nums[mid+1]: we're on a rising slope. A peak must be to the right (either the slope continues to the end, making the last element a peak, or it drops somewhere, creating a peak).
- If nums[mid] > nums[mid+1]: we're on a falling slope. The peak is either at mid or to its left.

Why this works:
- We're essentially doing "hill climbing" via binary search
- By always moving toward the higher neighbor, we're guaranteed to reach a local maximum
- The loop ends when left == right, which must be a peak

Note: we use left < right (not <=) and right = mid (not mid - 1) because mid could be the peak.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int findPeakElement(vector<int>& nums) {
    int left = 0, right = nums.size() - 1;

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] < nums[mid + 1]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    return left;
}`,
      explanation: `C++ implementation of the binary search approach.

The beauty of this solution:
1. We don't need to check if mid is a peak explicitly
2. The comparison nums[mid] < nums[mid+1] is always valid because when left == right - 1, either we move left up or right down, and the loop exits
3. When the loop exits, left == right, and that index is guaranteed to be a peak

This works even with negative numbers and varying array contents, as long as adjacent elements are different.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int findPeakElement(int[] nums) {
    int left = 0, right = nums.length - 1;

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] < nums[mid + 1]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    return left;
}`,
      explanation: `Java version with the same logic.

Common pitfall: using left <= right with right = mid - 1. This can skip over the peak.

With our approach (left < right, right = mid):
- If nums[mid] < nums[mid+1], peak is definitely not at mid, so left = mid + 1 is safe
- If nums[mid] > nums[mid+1], peak could be at mid, so right = mid keeps it in range

This is a variant of binary search where we're not looking for a specific value, but rather a specific property (being a local maximum).`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [1,2,1,3,5,6,4]. left = 0, right = 6.',
      state: { left: '0', right: '6', array: '[1,2,1,3,5,6,4]' },
    },
    {
      step: 2,
      description: 'mid = 3. nums[3]=3 < nums[4]=5. Rising slope. left = 4.',
      state: { left: '4', right: '6', mid: '3', comparison: '3 < 5' },
    },
    {
      step: 3,
      description: 'mid = 5. nums[5]=6 > nums[6]=4. Falling slope. right = 5.',
      state: { left: '4', right: '5', mid: '5', comparison: '6 > 4' },
    },
    {
      step: 4,
      description: 'mid = 4. nums[4]=5 < nums[5]=6. Rising slope. left = 5.',
      state: { left: '5', right: '5', mid: '4', comparison: '5 < 6' },
    },
    {
      step: 5,
      description: 'left == right = 5. Return 5. nums[5] = 6 is a peak.',
      state: { result: '5', peak: '6' },
    },
  ],
};
