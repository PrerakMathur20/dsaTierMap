import type { ProblemContent } from '../types';

export const content47: ProblemContent = {
  statement: `You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. All houses at this place are arranged in a circle. That means the first house is the neighbor of the last one. Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.`,

  examples: [
    {
      input: 'nums = [2,3,2]',
      output: '3',
      explanation: 'Cannot rob both house 0 and house 2 (they are adjacent in circle). Rob house 1 = 3.',
    },
    {
      input: 'nums = [1,2,3,1]',
      output: '4',
      explanation: 'Rob house 0 (1) and house 2 (3). Total = 4. Cannot rob house 3 since it\'s adjacent to house 0.',
    },
    {
      input: 'nums = [1,2,3]',
      output: '3',
      explanation: 'Rob house 1 (2) or house 2 (3). Best is house 2 = 3.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 100',
    '0 <= nums[i] <= 1000',
  ],

  hints: [
    'The circular constraint means house 0 and house n-1 cannot both be robbed.',
    'Break into two cases: rob houses [0, n-2] or rob houses [1, n-1].',
    'Each case is now a linear House Robber problem.',
    'Answer = max of the two cases.',
    'Edge case: single house, just return nums[0].',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all valid subsets.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Too slow.',
    },
    {
      name: 'Optimized',
      summary: 'Split into two House Robber I problems: [0, n-2] and [1, n-1]. Take max.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Reduces to linear case.',
    },
    {
      name: 'Best',
      summary: 'Same approach. The key insight is breaking circularity into two linear cases.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for circular DP problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def rob(nums: list[int]) -> int:
    if len(nums) == 1:
        return nums[0]

    def robLinear(houses: list[int]) -> int:
        prev2, prev1 = 0, 0

        for num in houses:
            current = max(prev1, prev2 + num)
            prev2 = prev1
            prev1 = current

        return prev1

    # Case 1: Rob houses [0, n-2] (exclude last house)
    # Case 2: Rob houses [1, n-1] (exclude first house)
    return max(robLinear(nums[:-1]), robLinear(nums[1:]))`,
      explanation: `Key insight: In a circle, house 0 and house n-1 are adjacent. So we can't rob both.

Split into two mutually exclusive cases:
1. Rob from houses [0, n-2]: might include house 0, definitely excludes house n-1
2. Rob from houses [1, n-1]: definitely excludes house 0, might include house n-1

Each case is now a linear House Robber problem. Answer = max of both.

Why this covers all possibilities:
- If optimal includes neither house 0 nor n-1: covered by both cases
- If optimal includes house 0: covered by case 1
- If optimal includes house n-1: covered by case 2
- Can't include both (adjacent in circle)

Time: O(n) - two passes through array
Space: O(1) - reusing House Robber I solution`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int rob(vector<int>& nums) {
    int n = nums.size();
    if (n == 1) return nums[0];

    auto robLinear = [](vector<int>& nums, int start, int end) -> int {
        int prev2 = 0, prev1 = 0;

        for (int i = start; i <= end; i++) {
            int current = max(prev1, prev2 + nums[i]);
            prev2 = prev1;
            prev1 = current;
        }

        return prev1;
    };

    // Case 1: [0, n-2], Case 2: [1, n-1]
    return max(robLinear(nums, 0, n - 2), robLinear(nums, 1, n - 1));
}`,
      explanation: `C++ implementation using indices instead of slicing.

Using start/end indices avoids creating new arrays, making it more memory efficient.

The circular to linear reduction is a common technique:
- Identify the constraint that makes it circular
- Split into cases that remove the circular dependency
- Solve each case independently
- Combine results`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int rob(int[] nums) {
    int n = nums.length;
    if (n == 1) return nums[0];

    return Math.max(robLinear(nums, 0, n - 2), robLinear(nums, 1, n - 1));
}

private int robLinear(int[] nums, int start, int end) {
    int prev2 = 0, prev1 = 0;

    for (int i = start; i <= end; i++) {
        int current = Math.max(prev1, prev2 + nums[i]);
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      explanation: `Java version with helper method.

Edge cases:
- Single house: return nums[0]
- Two houses: can only rob one, return max(nums[0], nums[1])

The helper handles length-1 arrays correctly:
- [0, -1] range: returns 0 (empty range)
- This won't happen due to our n == 1 check

Similar circular DP problems:
- Pizza with 3n slices
- Paint House II (circular street)
- Maximum sum circular subarray`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [1,2,3,1]. Split into [1,2,3] and [2,3,1].',
      state: { case1: '[1,2,3]', case2: '[2,3,1]' },
    },
    {
      step: 2,
      description: 'Case 1: [1,2,3]. Linear House Robber.',
      state: { nums: '[1,2,3]' },
    },
    {
      step: 3,
      description: 'num=1: curr=max(0,0+1)=1. num=2: curr=max(1,0+2)=2. num=3: curr=max(2,1+3)=4.',
      state: { case1_result: '4' },
    },
    {
      step: 4,
      description: 'Case 2: [2,3,1]. Linear House Robber.',
      state: { nums: '[2,3,1]' },
    },
    {
      step: 5,
      description: 'num=2: curr=2. num=3: curr=max(2,0+3)=3. num=1: curr=max(3,2+1)=3.',
      state: { case2_result: '3' },
    },
    {
      step: 6,
      description: 'Return max(4, 3) = 4.',
      state: { result: '4' },
    },
  ],
};
