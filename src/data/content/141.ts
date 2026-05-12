import type { ProblemContent } from '../types';

export const content141: ProblemContent = {
  statement: `You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise.`,

  examples: [
    {
      input: 'nums = [2,3,1,1,4]',
      output: 'true',
      explanation: 'Jump 1 step from index 0 to 1, then 3 steps to last index.',
    },
    {
      input: 'nums = [3,2,1,0,4]',
      output: 'false',
      explanation: 'Always arrive at index 3, but its max jump length is 0.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^4',
    '0 <= nums[i] <= 10^5',
  ],

  hints: [
    'Track the farthest index you can reach.',
    'If current index > farthest, you\'re stuck.',
    'Update farthest = max(farthest, i + nums[i]).',
    'If farthest >= last index, return true.',
    'Greedy: always extend reach as far as possible.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'DFS/BFS trying all possible jumps.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Exponential, too slow.',
    },
    {
      name: 'Optimized',
      summary: 'Greedy: track maximum reachable index.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same greedy approach. One pass.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def canJump(nums: list[int]) -> bool:
    max_reach = 0

    for i in range(len(nums)):
        # If we can't reach current position, fail
        if i > max_reach:
            return False

        # Update maximum reachable position
        max_reach = max(max_reach, i + nums[i])

        # Early termination: can reach end
        if max_reach >= len(nums) - 1:
            return True

    return True`,
      explanation: `Greedy approach tracking reachability.

Key insight: Track the farthest index reachable.

For each position i:
1. Check if we can reach i (i <= max_reach)
2. If yes, update max_reach from this position
3. If max_reach >= last index, we can reach end

Why greedy works:
- We don't care about the path, just reachability
- If we can reach position i, we can reach all j < i
- Extending max_reach greedily ensures we find
  the farthest possible reach

Example: [2,3,1,1,4]
- i=0: max_reach = max(0, 0+2) = 2
- i=1: max_reach = max(2, 1+3) = 4 >= 4, return true!

Time: O(n), Space: O(1)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def canJump(nums: list[int]) -> bool:
    n = len(nums)

    # DP: can[i] = can we reach index i?
    can = [False] * n
    can[0] = True

    for i in range(n):
        if not can[i]:
            continue

        # Mark all reachable positions from i
        for j in range(1, nums[i] + 1):
            if i + j < n:
                can[i + j] = True

    return can[n - 1]

# With memoization
def canJump(nums: list[int]) -> bool:
    memo = {}

    def dfs(i):
        if i >= len(nums) - 1:
            return True
        if i in memo:
            return memo[i]

        for jump in range(1, nums[i] + 1):
            if dfs(i + jump):
                memo[i] = True
                return True

        memo[i] = False
        return False

    return dfs(0)`,
      explanation: `DP and DFS approaches.

DP approach:
- can[i] = true if index i is reachable
- For each reachable i, mark i+1 to i+nums[i]
- Time: O(n²) due to nested marking

DFS with memoization:
- Try all jumps from current position
- Memoize results to avoid recomputation
- Time: O(n²) in worst case

Both are slower than greedy but useful
for understanding the problem structure.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

bool canJump(vector<int>& nums) {
    int maxReach = 0;
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        if (i > maxReach) return false;
        maxReach = max(maxReach, i + nums[i]);
        if (maxReach >= n - 1) return true;
    }
    return true;
}`,
      explanation: `Greedy: track maximum reachable index.

For each position, if it's beyond our current reach we're stuck (return false). Otherwise update maxReach. If maxReach reaches the last index, return true.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public boolean canJump(int[] nums) {
        int maxReach = 0;

        for (int i = 0; i < nums.length; i++) {
            if (i > maxReach) {
                return false;
            }
            maxReach = Math.max(maxReach, i + nums[i]);
        }

        return true;
    }

    // Alternative: work backwards
    public boolean canJump2(int[] nums) {
        int lastGood = nums.length - 1;

        for (int i = nums.length - 2; i >= 0; i--) {
            if (i + nums[i] >= lastGood) {
                lastGood = i;
            }
        }

        return lastGood == 0;
    }
}`,
      explanation: `Java implementation with backward variant.

Backward approach:
- Start from end, track "last good index"
- Index i is "good" if it can reach a good index
- Finally check if index 0 is good

Both directions work with same complexity.
Forward is more intuitive for this problem.

This problem is foundational for:
- Jump Game II (minimum jumps)
- Reachability problems
- Greedy algorithm practice`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [2,3,1,1,4]. Start at index 0, max_reach = 0.',
      state: { i: '0', maxReach: '0' },
    },
    {
      step: 2,
      description: 'i=0: 0 <= 0, max_reach = max(0, 0+2) = 2.',
      state: { i: '0', maxReach: '2' },
    },
    {
      step: 3,
      description: 'i=1: 1 <= 2, max_reach = max(2, 1+3) = 4.',
      state: { i: '1', maxReach: '4' },
    },
    {
      step: 4,
      description: 'max_reach=4 >= len-1=4. Return true!',
      state: { result: 'true' },
    },
  ],
};
