import type { ProblemContent } from '../types';

export const content158: ProblemContent = {
  statement: `You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night. Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.`,

  examples: [
    {
      input: 'nums = [1,2,3,1]',
      output: '4',
      explanation: 'Rob house 1 (1) + house 3 (3) = 4.',
    },
    {
      input: 'nums = [2,7,9,3,1]',
      output: '12',
      explanation: 'Rob house 1 (2) + house 3 (9) + house 5 (1) = 12.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 100',
    '0 <= nums[i] <= 400',
  ],

  hints: [
    'For each house, decide: rob or skip.',
    'If rob house i: can\'t rob house i-1.',
    'dp[i] = max money robbing houses [0..i].',
    'dp[i] = max(dp[i-1], dp[i-2] + nums[i]).',
    'Can optimize to O(1) space.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all subsets without adjacent.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Exponential, too slow.',
    },
    {
      name: 'Optimized',
      summary: 'DP: dp[i] = max(skip, rob).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard DP solution.',
    },
    {
      name: 'Best',
      summary: 'Space-optimized DP with two variables.',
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
    if not nums:
        return 0
    if len(nums) == 1:
        return nums[0]

    prev2 = 0  # dp[i-2]
    prev1 = 0  # dp[i-1]

    for num in nums:
        current = max(prev1, prev2 + num)
        prev2 = prev1
        prev1 = current

    return prev1`,
      explanation: `Space-optimized DP.

At each house i, two choices:
1. Skip: take dp[i-1] (best without this house)
2. Rob: take dp[i-2] + nums[i] (must skip previous)

Recurrence: dp[i] = max(dp[i-1], dp[i-2] + nums[i])

Space optimization:
- Only need previous two values
- Use two variables instead of array

Example: [2,7,9,3,1]
- prev2=0, prev1=0
- num=2: current=max(0,0+2)=2, prev2=0, prev1=2
- num=7: current=max(2,0+7)=7, prev2=2, prev1=7
- num=9: current=max(7,2+9)=11, prev2=7, prev1=11
- num=3: current=max(11,7+3)=11, prev2=11, prev1=11
- num=1: current=max(11,11+1)=12, prev1=12

Time: O(n), Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def rob(nums: list[int]) -> int:
    if not nums:
        return 0

    n = len(nums)
    if n == 1:
        return nums[0]

    dp = [0] * n
    dp[0] = nums[0]
    dp[1] = max(nums[0], nums[1])

    for i in range(2, n):
        dp[i] = max(dp[i-1], dp[i-2] + nums[i])

    return dp[n-1]`,
      explanation: `Standard DP with array.

dp[i] = maximum money from houses [0..i]

Base cases:
- dp[0] = nums[0] (only option is rob house 0)
- dp[1] = max(nums[0], nums[1]) (rob one of first two)

Recurrence:
dp[i] = max(
  dp[i-1],           # Skip house i
  dp[i-2] + nums[i]  # Rob house i
)

This version is clearer for understanding
but uses O(n) space.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int rob(vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int num : nums) {
        int current = max(prev1, prev2 + num);
        prev2 = prev1;
        prev1 = current;
    }
    return prev1;
}`,
      explanation: `Space-optimized DP.

At each house, either skip it (take prev1) or rob it (take prev2 + num). Only the previous two dp values are needed.

Recurrence: dp[i] = max(dp[i-1], dp[i-2] + nums[i])

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `class Solution {
    public int rob(int[] nums) {
        if (nums.length == 0) return 0;
        if (nums.length == 1) return nums[0];

        int prev2 = 0;
        int prev1 = 0;

        for (int num : nums) {
            int current = Math.max(prev1, prev2 + num);
            prev2 = prev1;
            prev1 = current;
        }

        return prev1;
    }
}`,
      explanation: `Java implementation.

This is a classic DP problem that teaches:
- State definition
- Recurrence relation
- Space optimization

Variations:
- House Robber II: circular street
- House Robber III: binary tree of houses

The key insight is that the constraint
(no adjacent) creates a simple recurrence
with only two previous states needed.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [2,7,9,3,1]. Initialize prev2=0, prev1=0.',
      state: { prev2: '0', prev1: '0' },
    },
    {
      step: 2,
      description: 'num=2: current=max(0,0+2)=2.',
      state: { prev2: '0', prev1: '2' },
    },
    {
      step: 3,
      description: 'num=7: current=max(2,0+7)=7.',
      state: { prev2: '2', prev1: '7' },
    },
    {
      step: 4,
      description: 'num=9: current=max(7,2+9)=11.',
      state: { prev2: '7', prev1: '11' },
    },
    {
      step: 5,
      description: 'num=3: current=max(11,7+3)=11. num=1: current=max(11,11+1)=12.',
      state: { result: '12' },
    },
  ],
};
