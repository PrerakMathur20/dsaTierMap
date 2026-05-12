import type { ProblemContent } from '../types';

export const content33: ProblemContent = {
  statement: `Given an integer array nums and an integer k, split nums into k non-empty subarrays such that the largest sum among these k subarrays is minimized. Return the minimized largest sum.`,

  examples: [
    {
      input: 'nums = [7,2,5,10,8], k = 2',
      output: '18',
      explanation: 'Split into [7,2,5] and [10,8]. Sums are 14 and 18. The largest is 18, which is the minimum possible.',
    },
    {
      input: 'nums = [1,2,3,4,5], k = 2',
      output: '9',
      explanation: 'Split into [1,2,3,4] and [5] gives sums 10, 5. Or [1,2,3] and [4,5] gives 6, 9. The optimal is [1,2,3,4] and [5] with max sum 10? Actually [1,2,3] and [4,5] has max 9.',
    },
    {
      input: 'nums = [1,4,4], k = 3',
      output: '4',
      explanation: 'Split into [1], [4], [4]. Each person paints one board. Maximum is 4.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 1000',
    '0 <= nums[i] <= 10^6',
    '1 <= k <= min(50, nums.length)',
  ],

  hints: [
    'Binary search on the answer! The answer is between max(nums) and sum(nums).',
    'For a given maximum subarray sum, can we split into at most k subarrays?',
    'Greedy check: fill each subarray until adding another element would exceed the limit.',
    'If we can split with k or fewer subarrays, the max sum is achievable. Try smaller.',
    'If we need more than k subarrays, the max sum is too small. Try larger.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all ways to place k-1 dividers among n-1 positions.',
      timeComplexity: 'O(C(n-1, k-1) * n)',
      spaceComplexity: 'O(k)',
      whenToUse: 'Too slow for large inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Binary search on the maximum sum. For each candidate, greedily check if we can split into k or fewer subarrays.',
      timeComplexity: 'O(n * log(sum(nums)))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal for this problem. Classic "binary search on answer" pattern.',
    },
    {
      name: 'Best',
      summary: 'Same binary search approach. Also solvable with DP but binary search is simpler and often faster.',
      timeComplexity: 'O(n * log(sum(nums)))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for minimizing maximum partition sum.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def splitArray(nums: list[int], k: int) -> int:
    def canSplit(maxSum: int) -> bool:
        subarrays = 1
        currentSum = 0

        for num in nums:
            if currentSum + num > maxSum:
                subarrays += 1
                currentSum = num
            else:
                currentSum += num

        return subarrays <= k

    left = max(nums)  # At minimum, must fit the largest element
    right = sum(nums)  # At maximum, everything in one subarray

    while left < right:
        mid = left + (right - left) // 2

        if canSplit(mid):
            right = mid  # Try smaller max sum
        else:
            left = mid + 1  # Need larger max sum

    return left`,
      explanation: `Binary search on the answer (maximum subarray sum).

Search space:
- Minimum: max(nums) - each subarray must be able to hold the largest element
- Maximum: sum(nums) - put everything in one subarray (k=1 case)

canSplit(maxSum) checks if we can split nums into k or fewer subarrays where each subarray sum <= maxSum:
- Greedily add elements to current subarray until adding one more would exceed maxSum
- When exceeding, start a new subarray
- Return True if total subarrays <= k

Binary search logic:
- If canSplit(mid) returns True, we might do better with smaller maxSum: right = mid
- If canSplit(mid) returns False, we need larger maxSum: left = mid + 1

The answer is monotonic: if maxSum works, any larger value also works.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int splitArray(vector<int>& nums, int k) {
    auto canSplit = [&](long long maxSum) -> bool {
        int subarrays = 1;
        long long currentSum = 0;

        for (int num : nums) {
            if (currentSum + num > maxSum) {
                subarrays++;
                currentSum = num;
            } else {
                currentSum += num;
            }
        }

        return subarrays <= k;
    };

    long long left = *max_element(nums.begin(), nums.end());
    long long right = accumulate(nums.begin(), nums.end(), 0LL);

    while (left < right) {
        long long mid = left + (right - left) / 2;

        if (canSplit(mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}`,
      explanation: `C++ implementation using long long to avoid overflow.

Note the use of 0LL in accumulate to ensure we're summing into a long long.

The greedy strategy in canSplit is optimal because:
1. We must include all elements in some subarray
2. Adding more elements to current subarray (when possible) never hurts
3. Starting a new subarray uses up one of our k slots
4. So we should delay starting new subarrays as long as possible`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int splitArray(int[] nums, int k) {
    long left = 0, right = 0;

    for (int num : nums) {
        left = Math.max(left, num);
        right += num;
    }

    while (left < right) {
        long mid = left + (right - left) / 2;

        if (canSplit(nums, mid, k)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return (int) left;
}

private boolean canSplit(int[] nums, long maxSum, int k) {
    int subarrays = 1;
    long currentSum = 0;

    for (int num : nums) {
        if (currentSum + num > maxSum) {
            subarrays++;
            currentSum = num;
        } else {
            currentSum += num;
        }
    }

    return subarrays <= k;
}`,
      explanation: `Java version computing bounds in a single loop.

This problem is also known as "Painter's Partition" or "Book Allocation":
- Painter's Partition: k painters, minimize max time to paint all boards
- Book Allocation: k students, minimize max pages any student reads

All follow the same pattern: binary search on the answer with greedy feasibility check.

Time complexity: O(n * log(sum(nums) - max(nums))) which simplifies to O(n * log(sum)).`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [7,2,5,10,8], k = 2. left = 10 (max), right = 32 (sum).',
      state: { left: '10', right: '32', k: '2' },
    },
    {
      step: 2,
      description: 'mid = 21. Check canSplit(21): [7,2,5]=14, [10,8]=18. 2 subarrays <= 2. Works! right = 21.',
      state: { left: '10', right: '21', mid: '21', subarrays: '2', canSplit: 'true' },
    },
    {
      step: 3,
      description: 'mid = 15. Check: [7,2,5]=14, [10]=10, [8]=8. 3 subarrays > 2. Fail! left = 16.',
      state: { left: '16', right: '21', mid: '15', subarrays: '3', canSplit: 'false' },
    },
    {
      step: 4,
      description: 'mid = 18. Check: [7,2,5]=14, [10,8]=18. 2 subarrays <= 2. Works! right = 18.',
      state: { left: '16', right: '18', mid: '18', subarrays: '2', canSplit: 'true' },
    },
    {
      step: 5,
      description: 'mid = 17. Check: [7,2,5]=14, [10]=10, [8]=8. 3 subarrays > 2. Fail! left = 18.',
      state: { left: '18', right: '18', mid: '17', subarrays: '3', canSplit: 'false' },
    },
    {
      step: 6,
      description: 'left == right = 18. Return 18.',
      state: { result: '18' },
    },
  ],
};
