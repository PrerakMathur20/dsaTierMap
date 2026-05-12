import type { ProblemContent } from '../types';

export const content4: ProblemContent = {
  statement: `Given an array of positive integers nums and a positive integer target, find the minimal length of a contiguous subarray whose sum is greater than or equal to target. If no such subarray exists, return 0.`,

  examples: [
    {
      input: 'target = 7, nums = [2,3,1,2,4,3]',
      output: '2',
      explanation: 'The subarray [4,3] has sum 7 which meets the target, and has the minimal length of 2.',
    },
    {
      input: 'target = 4, nums = [1,4,4]',
      output: '1',
      explanation: 'The element [4] alone meets the target.',
    },
    {
      input: 'target = 11, nums = [1,1,1,1,1,1,1,1]',
      output: '0',
      explanation: 'The total sum is 8 which is less than 11. No valid subarray exists.',
    },
  ],

  constraints: [
    '1 <= target <= 10^9',
    '1 <= nums.length <= 10^5',
    '1 <= nums[i] <= 10^4',
  ],

  hints: [
    'Since all numbers are positive, as you expand the window, the sum only increases. As you shrink it, the sum only decreases.',
    'Use a sliding window approach. When should you expand? When should you shrink?',
    'Expand the window until the sum reaches or exceeds target. Then shrink from the left to find the minimum length.',
    'When shrinking, keep track of the minimum length window that still meets the target.',
    'The key insight: once sum >= target, shrinking is always beneficial (we want minimum length). Shrink until sum < target, then expand again.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all possible subarrays. For each starting index, sum elements until the sum reaches the target, then record the length.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple to implement but too slow for large inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Sliding window approach. Maintain a running sum. Expand right to increase sum, shrink left when sum >= target to minimize length.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal for this problem. Works because all numbers are positive.',
    },
    {
      name: 'Best',
      summary: 'Same sliding window approach. Can also solve with binary search + prefix sums in O(n log n), but sliding window is simpler and faster.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'The sliding window approach is optimal when all elements are positive.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def minSubArrayLen(target: int, nums: list[int]) -> int:
    left = 0
    current_sum = 0
    min_length = float('inf')

    for right in range(len(nums)):
        # Expand window by adding nums[right]
        current_sum += nums[right]

        # Shrink window while sum meets target
        while current_sum >= target:
            min_length = min(min_length, right - left + 1)
            current_sum -= nums[left]
            left += 1

    return 0 if min_length == float('inf') else min_length`,
      explanation: `We maintain a sliding window with running sum.

The outer loop expands the window by adding nums[right] to current_sum.

The inner while loop shrinks the window as long as the sum meets the target. Before shrinking, we update min_length since this is a valid window.

Key insight: because all numbers are positive, shrinking always decreases the sum. So once sum drops below target, we must expand again.

Each element is added once (when right moves) and removed once (when left moves), giving O(n) time.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int minSubArrayLen(int target, vector<int>& nums) {
    int left = 0;
    int currentSum = 0;
    int minLength = INT_MAX;

    for (int right = 0; right < nums.size(); right++) {
        // Expand window
        currentSum += nums[right];

        // Shrink while sum meets target
        while (currentSum >= target) {
            minLength = min(minLength, right - left + 1);
            currentSum -= nums[left];
            left++;
        }
    }

    return minLength == INT_MAX ? 0 : minLength;
}`,
      explanation: `C++ implementation with the same logic.

We use INT_MAX to represent "no valid window found" and check for this at the end.

The while loop inside ensures we find the minimum length window for each valid right endpoint.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int minSubArrayLen(int target, int[] nums) {
    int left = 0;
    int currentSum = 0;
    int minLength = Integer.MAX_VALUE;

    for (int right = 0; right < nums.length; right++) {
        // Expand window
        currentSum += nums[right];

        // Shrink while sum meets target
        while (currentSum >= target) {
            minLength = Math.min(minLength, right - left + 1);
            currentSum -= nums[left];
            left++;
        }
    }

    return minLength == Integer.MAX_VALUE ? 0 : minLength;
}`,
      explanation: `Java version using Integer.MAX_VALUE for the initial minimum length.

The algorithm maintains the invariant that [left, right] is always a valid index range, and currentSum equals the sum of nums[left..right] after adding and before potential shrinking.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Initialize with target = 7, nums = [2,3,1,2,4,3]. left = 0, sum = 0, min_length = infinity.',
      state: { left: '0', right: '-', sum: '0', min_length: 'inf', window: '[]' },
    },
    {
      step: 2,
      description: 'right = 0, add nums[0] = 2. sum = 2 < 7. No shrink.',
      state: { left: '0', right: '0', sum: '2', min_length: 'inf', window: '[2]' },
    },
    {
      step: 3,
      description: 'right = 1, add nums[1] = 3. sum = 5 < 7. No shrink.',
      state: { left: '0', right: '1', sum: '5', min_length: 'inf', window: '[2,3]' },
    },
    {
      step: 4,
      description: 'right = 2, add nums[2] = 1. sum = 6 < 7. No shrink.',
      state: { left: '0', right: '2', sum: '6', min_length: 'inf', window: '[2,3,1]' },
    },
    {
      step: 5,
      description: 'right = 3, add nums[3] = 2. sum = 8 >= 7. Valid! min_length = 4. Shrink: remove 2, sum = 6. Stop.',
      state: { left: '1', right: '3', sum: '6', min_length: '4', window: '[3,1,2]' },
    },
    {
      step: 6,
      description: 'right = 4, add nums[4] = 4. sum = 10 >= 7. min_length = 4. Shrink: remove 3, sum = 7 >= 7. min_length = 3. Shrink: remove 1, sum = 6. Stop.',
      state: { left: '3', right: '4', sum: '6', min_length: '3', window: '[2,4]' },
    },
    {
      step: 7,
      description: 'right = 5, add nums[5] = 3. sum = 9 >= 7. min_length = 3. Shrink: remove 2, sum = 7 >= 7. min_length = 2. Shrink: remove 4, sum = 3. Stop.',
      state: { left: '5', right: '5', sum: '3', min_length: '2', window: '[3]' },
    },
    {
      step: 8,
      description: 'End of array. min_length = 2 (achieved by [4,3]). Return 2.',
      state: { left: '5', right: '5', sum: '3', min_length: '2', window: '[3]' },
    },
  ],
};
