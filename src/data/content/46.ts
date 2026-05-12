import type { ProblemContent } from '../types';

export const content46: ProblemContent = {
  statement: `You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. The only constraint stopping you from robbing each of them is that adjacent houses have security systems connected, and it will automatically contact the police if two adjacent houses were broken into on the same night. Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.`,

  examples: [
    {
      input: 'nums = [1,2,3,1]',
      output: '4',
      explanation: 'Rob house 0 (1) and house 2 (3). Total = 1 + 3 = 4.',
    },
    {
      input: 'nums = [2,7,9,3,1]',
      output: '12',
      explanation: 'Rob house 0 (2), house 2 (9), house 4 (1). Total = 2 + 9 + 1 = 12.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 100',
    '0 <= nums[i] <= 400',
  ],

  hints: [
    'For each house, you have two choices: rob it or skip it.',
    'If you rob house i, you can\'t rob house i-1.',
    'dp[i] = max money robbing from houses 0 to i.',
    'dp[i] = max(dp[i-1], dp[i-2] + nums[i])',
    'Can optimize to O(1) space like climbing stairs.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all subsets of non-adjacent houses.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Too slow.',
    },
    {
      name: 'Optimized',
      summary: 'DP: dp[i] = max(skip house i, rob house i) = max(dp[i-1], dp[i-2] + nums[i]).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard DP solution.',
    },
    {
      name: 'Best',
      summary: 'Space-optimized: only need last two dp values.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
  ],

  solutions: [
    {
      approach: 'Best',
      language: 'Python',
      code: `def rob(nums: list[int]) -> int:
    if len(nums) == 1:
        return nums[0]

    prev2, prev1 = 0, 0  # dp[i-2], dp[i-1]

    for num in nums:
        current = max(prev1, prev2 + num)
        prev2 = prev1
        prev1 = current

    return prev1`,
      explanation: `Space-optimized DP.

At each house i, we have two choices:
1. Skip house i: max money = dp[i-1]
2. Rob house i: max money = dp[i-2] + nums[i] (can't rob i-1)

Recurrence: dp[i] = max(dp[i-1], dp[i-2] + nums[i])

We only need last two values, so O(1) space suffices.

Alternative interpretation:
- prev1 = max money if we consider up to previous house
- prev2 = max money if we consider up to two houses back
- current = max(don't rob current, rob current)

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int rob(vector<int>& nums) {
    int n = nums.size();
    if (n == 1) return nums[0];

    int prev2 = 0, prev1 = 0;

    for (int num : nums) {
        int current = max(prev1, prev2 + num);
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      explanation: `C++ implementation.

Let's trace through [2,7,9,3,1]:
- num=2: curr=max(0, 0+2)=2, prev2=0, prev1=2
- num=7: curr=max(2, 0+7)=7, prev2=2, prev1=7
- num=9: curr=max(7, 2+9)=11, prev2=7, prev1=11
- num=3: curr=max(11, 7+3)=11, prev2=11, prev1=11
- num=1: curr=max(11, 11+1)=12, prev2=11, prev1=12

Result: 12`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int rob(int[] nums) {
    if (nums.length == 1) return nums[0];

    int prev2 = 0, prev1 = 0;

    for (int num : nums) {
        int current = Math.max(prev1, prev2 + num);
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      explanation: `Java version.

This problem demonstrates the "include/exclude" DP pattern:
- At each step, decide whether to include current element
- If include, can't use adjacent elements
- Recurrence captures both choices with max()

Related problems:
- House Robber II (circular array)
- House Robber III (binary tree)
- Delete and Earn
- Maximum sum of non-adjacent elements`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [2,7,9,3,1]. prev2 = 0, prev1 = 0.',
      state: { prev2: '0', prev1: '0' },
    },
    {
      step: 2,
      description: 'num = 2: current = max(0, 0+2) = 2.',
      state: { num: '2', prev2: '0', prev1: '2' },
    },
    {
      step: 3,
      description: 'num = 7: current = max(2, 0+7) = 7. Rob house 1 only so far.',
      state: { num: '7', prev2: '2', prev1: '7' },
    },
    {
      step: 4,
      description: 'num = 9: current = max(7, 2+9) = 11. Rob houses 0 and 2.',
      state: { num: '9', prev2: '7', prev1: '11' },
    },
    {
      step: 5,
      description: 'num = 3: current = max(11, 7+3) = 11. Still houses 0 and 2.',
      state: { num: '3', prev2: '11', prev1: '11' },
    },
    {
      step: 6,
      description: 'num = 1: current = max(11, 11+1) = 12. Rob houses 0, 2, 4.',
      state: { num: '1', prev2: '11', prev1: '12', result: '12' },
    },
  ],
};
