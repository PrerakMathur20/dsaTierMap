import type { ProblemContent } from '../types';

export const content155: ProblemContent = {
  statement: `Given an array of positive integers nums and a target sum target, find a contiguous subarray whose sum equals target. Return the starting and ending positions (1-indexed). If no such subarray exists, return [-1].`,

  examples: [
    {
      input: 'nums = [1,2,3,7,5], target = 12',
      output: '[2,4]',
      explanation: 'Sum of elements from index 2 to 4 is 2+3+7 = 12.',
    },
    {
      input: 'nums = [1,2,3,4,5,6,7,8,9,10], target = 15',
      output: '[1,5]',
      explanation: 'Sum of elements from index 1 to 5 is 1+2+3+4+5 = 15.',
    },
    {
      input: 'nums = [1,2,3], target = 10',
      output: '[-1]',
      explanation: 'No subarray sums to 10.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^5',
    '1 <= nums[i] <= 10^4',
    '1 <= target <= 10^9',
    'All elements are positive',
  ],

  hints: [
    'Positive integers: window sum is monotonic.',
    'Use two pointers (sliding window).',
    'If sum < target, expand right.',
    'If sum > target, shrink left.',
    'If sum == target, found it!',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all subarrays.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Two pointers / sliding window.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal for positive integers.',
    },
    {
      name: 'Best',
      summary: 'Same two pointer approach.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def subarraySum(nums: list[int], target: int) -> list[int]:
    left = 0
    current_sum = 0

    for right in range(len(nums)):
        current_sum += nums[right]

        # Shrink window if sum too large
        while current_sum > target and left <= right:
            current_sum -= nums[left]
            left += 1

        # Check if found
        if current_sum == target:
            return [left + 1, right + 1]  # 1-indexed

    return [-1]`,
      explanation: `Two pointers / sliding window.

Since all elements are positive:
- Adding element increases sum
- Removing element decreases sum
- Sum is monotonic in window size

Algorithm:
1. Expand right pointer, add to sum
2. While sum > target, shrink from left
3. If sum == target, return indices

Why this works:
- If sum < target, need more elements (expand)
- If sum > target, need fewer elements (shrink)
- Positive elements ensure no "skipping" needed

Example: [1,2,3,7,5], target=12
- [1]: sum=1 < 12
- [1,2]: sum=3 < 12
- [1,2,3]: sum=6 < 12
- [1,2,3,7]: sum=13 > 12, shrink: [2,3,7]: sum=12 == target!
- Return [2,4] (1-indexed)

Time: O(n), Space: O(1)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def subarraySum(nums: list[int], target: int) -> list[int]:
    n = len(nums)

    for i in range(n):
        current_sum = 0
        for j in range(i, n):
            current_sum += nums[j]

            if current_sum == target:
                return [i + 1, j + 1]

            if current_sum > target:
                break  # Optimization: stop early

    return [-1]`,
      explanation: `Brute force with early termination.

Try all starting positions.
For each start, expand until sum >= target.
Early break when sum exceeds target (since all positive).

Time: O(n²) worst case
Space: O(1)

Note: The early break makes it faster in practice
but worst case is still quadratic.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

vector<int> subarraySum(vector<int>& nums, int target) {
    int left = 0;
    long long currentSum = 0;

    for (int right = 0; right < (int)nums.size(); right++) {
        currentSum += nums[right];

        while (currentSum > target && left <= right) {
            currentSum -= nums[left++];
        }

        if (currentSum == target) {
            return {left + 1, right + 1};  // 1-indexed
        }
    }

    return {-1};
}`,
      explanation: `Sliding window / two-pointer approach.

Since all elements are positive, the window sum is monotonically non-decreasing as we expand right and non-increasing as we shrink left. Expand right to add elements, shrink left when sum exceeds target.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int[] subarraySum(int[] nums, int target) {
        int left = 0;
        int currentSum = 0;

        for (int right = 0; right < nums.length; right++) {
            currentSum += nums[right];

            while (currentSum > target && left <= right) {
                currentSum -= nums[left];
                left++;
            }

            if (currentSum == target) {
                return new int[]{left + 1, right + 1};
            }
        }

        return new int[]{-1};
    }
}`,
      explanation: `Java implementation.

Important: This only works for positive integers!

For arrays with negative numbers, use:
- Prefix sum with hash map
- Check if (current_sum - target) seen before

The positive-only constraint enables the
simpler two-pointer approach because:
- Window sum is strictly increasing with expansion
- Window sum is strictly decreasing with shrinking

This is a GfG classic problem that tests
understanding of when sliding window applies.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [1,2,3,7,5], target = 12. left=0, sum=0.',
      state: { left: '0', right: '-', sum: '0' },
    },
    {
      step: 2,
      description: 'right=0,1,2,3: sum=1,3,6,13. sum > 12, shrink.',
      state: { window: '[0,3]', sum: '13' },
    },
    {
      step: 3,
      description: 'Remove nums[0]=1. left=1, sum=12.',
      state: { window: '[1,3]', sum: '12' },
    },
    {
      step: 4,
      description: 'sum == target. Return [2,4] (1-indexed).',
      state: { result: '[2,4]' },
    },
  ],
};
