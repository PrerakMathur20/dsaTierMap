import type { ProblemContent } from '../types';

export const content55: ProblemContent = {
  statement: `Given an integer array nums, return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal, or false otherwise.`,

  examples: [
    {
      input: 'nums = [1,5,11,5]',
      output: 'true',
      explanation: 'The array can be partitioned as [1, 5, 5] and [11]. Both sums equal 11.',
    },
    {
      input: 'nums = [1,2,3,5]',
      output: 'false',
      explanation: 'The array cannot be partitioned into equal sum subsets.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 200',
    '1 <= nums[i] <= 100',
  ],

  hints: [
    'If total sum is odd, partitioning is impossible.',
    'Problem reduces to: can we find a subset with sum = total/2?',
    'This is the classic 0/1 Knapsack / Subset Sum problem.',
    'dp[i] = true if we can form sum i using some subset.',
    'For each number, update dp from right to left to avoid using same number twice.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all 2^n subsets.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Not practical for n up to 200.',
    },
    {
      name: 'Optimized',
      summary: '0/1 Knapsack DP: can we reach sum total/2 using subset of numbers?',
      timeComplexity: 'O(n * sum)',
      spaceComplexity: 'O(sum)',
      whenToUse: 'Standard solution. Classic subset sum.',
    },
    {
      name: 'Best',
      summary: 'Same DP approach with bitset optimization possible for even faster performance.',
      timeComplexity: 'O(n * sum)',
      spaceComplexity: 'O(sum)',
      whenToUse: 'Optimal for this problem.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def canPartition(nums: list[int]) -> bool:
    total = sum(nums)

    # If odd sum, can't partition equally
    if total % 2 != 0:
        return False

    target = total // 2

    # dp[i] = true if we can form sum i
    dp = [False] * (target + 1)
    dp[0] = True  # Sum 0 is always achievable (empty subset)

    for num in nums:
        # Traverse right to left to avoid using same num twice
        for i in range(target, num - 1, -1):
            dp[i] = dp[i] or dp[i - num]

    return dp[target]`,
      explanation: `0/1 Knapsack reduction to Subset Sum.

Key insight: Equal partition exists iff we can find subset with sum = total/2.

State: dp[i] = true if sum i is achievable using some subset

Transition: For each num, for each possible sum i (from target down to num):
- dp[i] = dp[i] OR dp[i - num]
- Either we already achieved sum i, OR we can achieve it by adding current num

Why iterate right to left?
- If we go left to right, we might use same num multiple times
- Example: num=3, if dp[3] becomes true, then dp[6] would also become true (using 3 twice)
- Right to left ensures each num is considered only once

Time: O(n * sum)
Space: O(sum)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `bool canPartition(vector<int>& nums) {
    int total = accumulate(nums.begin(), nums.end(), 0);

    if (total % 2 != 0) return false;

    int target = total / 2;
    vector<bool> dp(target + 1, false);
    dp[0] = true;

    for (int num : nums) {
        for (int i = target; i >= num; i--) {
            dp[i] = dp[i] || dp[i - num];
        }
    }

    return dp[target];
}`,
      explanation: `C++ implementation with accumulate.

Optimization: Can use bitset for faster operations:
bitset<20001> dp;
dp[0] = 1;
for (int num : nums) {
    dp |= (dp << num);
}
return dp[target];

This uses bit manipulation for O(n * sum / 64) time due to word-level parallelism.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public boolean canPartition(int[] nums) {
    int total = 0;
    for (int num : nums) total += num;

    if (total % 2 != 0) return false;

    int target = total / 2;
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;

    for (int num : nums) {
        for (int i = target; i >= num; i--) {
            dp[i] = dp[i] || dp[i - num];
        }
    }

    return dp[target];
}`,
      explanation: `Java version.

This problem is the foundation for many subset-based problems:
- Partition to K Equal Sum Subsets
- Target Sum (count ways to reach target with +/-)
- Last Stone Weight II

The 0/1 Knapsack pattern:
- Each item can be used at most once
- Iterate items in outer loop
- Iterate capacity/sum right to left in inner loop`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [1,5,11,5]. total = 22, target = 11. dp = [T,F,F,...,F] (12 elements).',
      state: { total: '22', target: '11', dp: '[T,F,F,F,F,F,F,F,F,F,F,F]' },
    },
    {
      step: 2,
      description: 'num = 1: Update right to left. dp[1] = dp[1] OR dp[0] = F OR T = T.',
      state: { num: '1', dp: '[T,T,F,F,F,F,F,F,F,F,F,F]' },
    },
    {
      step: 3,
      description: 'num = 5: dp[6] = dp[1] = T. dp[5] = dp[0] = T.',
      state: { num: '5', dp: '[T,T,F,F,F,T,T,F,F,F,F,F]' },
    },
    {
      step: 4,
      description: 'num = 11: dp[11] = dp[0] = T. Found target!',
      state: { num: '11', dp_11: 'T' },
    },
    {
      step: 5,
      description: 'dp[11] = true. Return true.',
      state: { result: 'true' },
    },
  ],
};
