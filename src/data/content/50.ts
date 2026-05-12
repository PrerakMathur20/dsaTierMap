import type { ProblemContent } from '../types';

export const content50: ProblemContent = {
  statement: `Given an integer array nums, return the length of the longest strictly increasing subsequence.`,

  examples: [
    {
      input: 'nums = [10,9,2,5,3,7,101,18]',
      output: '4',
      explanation: 'The longest increasing subsequence is [2,3,7,101] or [2,5,7,101], length = 4.',
    },
    {
      input: 'nums = [0,1,0,3,2,3]',
      output: '4',
      explanation: 'LIS is [0,1,2,3].',
    },
    {
      input: 'nums = [7,7,7,7,7,7,7]',
      output: '1',
      explanation: 'All elements are equal, so LIS has length 1.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 2500',
    '-10^4 <= nums[i] <= 10^4',
  ],

  hints: [
    'DP approach: dp[i] = length of LIS ending at index i.',
    'For each i, check all j < i where nums[j] < nums[i].',
    'dp[i] = max(dp[j] + 1) for all valid j.',
    'O(n^2) DP works but O(n log n) with binary search is optimal.',
    'Binary search approach: maintain a "tails" array representing smallest ending element for each length.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all subsequences.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Not practical.',
    },
    {
      name: 'Optimized',
      summary: 'DP: dp[i] = max(dp[j] + 1) for all j < i where nums[j] < nums[i].',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Good for interviews, easy to implement.',
    },
    {
      name: 'Best',
      summary: 'Binary search with patience sorting. Maintain array of smallest tails for each LIS length.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def lengthOfLIS(nums: list[int]) -> int:
    n = len(nums)
    dp = [1] * n  # dp[i] = LIS length ending at i

    for i in range(1, n):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)

    return max(dp)`,
      explanation: `O(n^2) DP solution.

dp[i] = length of longest increasing subsequence ending at index i.

For each index i:
- Look at all previous indices j
- If nums[j] < nums[i], we can extend the LIS ending at j
- dp[i] = max(dp[i], dp[j] + 1)

Base case: dp[i] = 1 (element itself is a subsequence of length 1)

Answer: max(dp) since LIS can end at any index.

Time: O(n^2) - nested loops
Space: O(n) - dp array`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `import bisect

def lengthOfLIS(nums: list[int]) -> int:
    tails = []  # tails[i] = smallest ending element for LIS of length i+1

    for num in nums:
        pos = bisect.bisect_left(tails, num)

        if pos == len(tails):
            tails.append(num)  # Extend LIS
        else:
            tails[pos] = num  # Replace to keep smallest tail

    return len(tails)`,
      explanation: `O(n log n) binary search solution.

Key insight: Maintain array 'tails' where tails[i] = smallest ending element of any LIS with length i+1.

For each number:
1. Binary search for where it would fit in tails
2. If it's larger than all elements, append (extends longest LIS)
3. Otherwise, replace the first element >= num (keeps smallest possible tail)

Why this works:
- tails is always sorted (invariant)
- Replacing keeps smallest ending values, maximizing future extension possibilities
- Length of tails = length of LIS

Note: tails doesn't contain an actual LIS, just tracks smallest endings.

Time: O(n log n) - n elements, binary search each
Space: O(n) - tails array`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int lengthOfLIS(vector<int>& nums) {
    int n = nums.size();
    vector<int> dp(n, 1);

    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                dp[i] = max(dp[i], dp[j] + 1);
            }
        }
    }

    return *max_element(dp.begin(), dp.end());
}`,
      explanation: `O(n^2) DP solution.

dp[i] = length of longest increasing subsequence ending at index i.

For each i, look at all j < i where nums[j] < nums[i] and update dp[i] = max(dp[i], dp[j] + 1).

Base case: dp[i] = 1 (element itself).

Return max(dp).

Time: O(n^2)
Space: O(n)`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public int lengthOfLIS(int[] nums) {
    int[] tails = new int[nums.length];
    int size = 0;

    for (int num : nums) {
        int left = 0, right = size;

        // Binary search for insertion point
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (tails[mid] < num) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        tails[left] = num;

        if (left == size) {
            size++;
        }
    }

    return size;
}`,
      explanation: `Java implementation with manual binary search.

The binary search finds the leftmost position where tails[pos] >= num.

If pos == size: num is larger than all tails, extend LIS
Otherwise: replace tails[pos] with num (smaller tail for that length)

This algorithm is known as "Patience Sorting":
- Imagine dealing cards into piles
- Place each card on leftmost pile with top card >= current
- Or start new pile if none qualify
- Number of piles = LIS length`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [10,9,2,5,3,7,101,18]. tails = [].',
      state: { tails: '[]' },
    },
    {
      step: 2,
      description: 'num=10: tails empty, append. tails=[10].',
      state: { num: '10', tails: '[10]' },
    },
    {
      step: 3,
      description: 'num=9: 9 < 10, replace. tails=[9].',
      state: { num: '9', tails: '[9]' },
    },
    {
      step: 4,
      description: 'num=2: 2 < 9, replace. tails=[2].',
      state: { num: '2', tails: '[2]' },
    },
    {
      step: 5,
      description: 'num=5: 5 > 2, append. tails=[2,5].',
      state: { num: '5', tails: '[2,5]' },
    },
    {
      step: 6,
      description: 'num=3: bisect_left([2,5], 3)=1. Replace tails[1]. tails=[2,3].',
      state: { num: '3', tails: '[2,3]' },
    },
    {
      step: 7,
      description: 'num=7: 7 > 3, append. tails=[2,3,7].',
      state: { num: '7', tails: '[2,3,7]' },
    },
    {
      step: 8,
      description: 'num=101: append. tails=[2,3,7,101]. num=18: replace 101. tails=[2,3,7,18]. Length=4.',
      state: { tails: '[2,3,7,18]', result: '4' },
    },
  ],
};
