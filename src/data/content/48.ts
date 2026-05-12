import type { ProblemContent } from '../types';

export const content48: ProblemContent = {
  statement: `Given an integer array nums, find the subarray with the largest sum, and return its sum.`,

  examples: [
    {
      input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
      output: '6',
      explanation: 'The subarray [4,-1,2,1] has the largest sum = 6.',
    },
    {
      input: 'nums = [1]',
      output: '1',
      explanation: 'Single element is the max subarray.',
    },
    {
      input: 'nums = [5,4,-1,7,8]',
      output: '23',
      explanation: 'The entire array is the max subarray.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^5',
    '-10^4 <= nums[i] <= 10^4',
  ],

  hints: [
    'Kadane\'s algorithm: track current sum and max sum.',
    'At each position, decide: extend previous subarray or start new one?',
    'currentSum = max(nums[i], currentSum + nums[i])',
    'If currentSum becomes negative, starting fresh is better.',
    'Track global maximum throughout.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all subarrays, compute sum of each.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Works but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Kadane\'s algorithm: linear scan tracking current and max sum.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Classic algorithm.',
    },
    {
      name: 'Best',
      summary: 'Kadane\'s is optimal. Divide and conquer also gives O(n log n).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for max subarray.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maxSubArray(nums: list[int]) -> int:
    max_sum = nums[0]
    current_sum = nums[0]

    for i in range(1, len(nums)):
        # Either extend previous subarray or start new one
        current_sum = max(nums[i], current_sum + nums[i])
        max_sum = max(max_sum, current_sum)

    return max_sum`,
      explanation: `Kadane's Algorithm - elegant O(n) solution.

Key insight: At each position i, we have two choices:
1. Extend the subarray ending at i-1 by including nums[i]
2. Start a fresh subarray at i

We choose whichever gives larger sum:
currentSum = max(nums[i], currentSum + nums[i])

Equivalently: if currentSum becomes negative, reset it:
if currentSum < 0: currentSum = 0
currentSum += nums[i]

We track the global maximum throughout.

Time: O(n) - single pass
Space: O(1) - two variables`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int maxSubArray(vector<int>& nums) {
    int maxSum = nums[0];
    int currentSum = nums[0];

    for (int i = 1; i < nums.size(); i++) {
        currentSum = max(nums[i], currentSum + nums[i]);
        maxSum = max(maxSum, currentSum);
    }

    return maxSum;
}`,
      explanation: `C++ Kadane's implementation.

Alternative formulation (cleaner for some):

int maxSum = INT_MIN;
int currentSum = 0;

for (int num : nums) {
    currentSum += num;
    maxSum = max(maxSum, currentSum);
    if (currentSum < 0) currentSum = 0;
}

Both are equivalent. The key is resetting when sum becomes negative.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int maxSubArray(int[] nums) {
    int maxSum = nums[0];
    int currentSum = nums[0];

    for (int i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}`,
      explanation: `Java version.

Why Kadane's works:
- A subarray with negative prefix is never optimal
- If sum becomes negative, better to start fresh
- We implicitly try all possible subarrays by tracking the best ending at each position

Variations:
- Maximum Circular Subarray (see problem 918)
- Maximum Product Subarray (different recurrence)
- K-Concatenation Maximum Sum`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [-2,1,-3,4,-1,2,1,-5,4]. maxSum = -2, currSum = -2.',
      state: { maxSum: '-2', currSum: '-2', i: '0' },
    },
    {
      step: 2,
      description: 'i=1: currSum = max(1, -2+1) = max(1,-1) = 1. maxSum = max(-2,1) = 1.',
      state: { maxSum: '1', currSum: '1' },
    },
    {
      step: 3,
      description: 'i=2: currSum = max(-3, 1-3) = max(-3,-2) = -2. maxSum = 1.',
      state: { maxSum: '1', currSum: '-2' },
    },
    {
      step: 4,
      description: 'i=3: currSum = max(4, -2+4) = max(4,2) = 4. maxSum = 4.',
      state: { maxSum: '4', currSum: '4' },
    },
    {
      step: 5,
      description: 'i=4: currSum = max(-1, 4-1) = 3. i=5: currSum = max(2, 3+2) = 5. maxSum = 5.',
      state: { maxSum: '5', currSum: '5' },
    },
    {
      step: 6,
      description: 'i=6: currSum = max(1, 5+1) = 6. maxSum = 6.',
      state: { maxSum: '6', currSum: '6' },
    },
    {
      step: 7,
      description: 'i=7: currSum = max(-5, 6-5) = 1. i=8: currSum = max(4, 1+4) = 5. maxSum remains 6.',
      state: { maxSum: '6', currSum: '5', result: '6' },
    },
  ],
};
