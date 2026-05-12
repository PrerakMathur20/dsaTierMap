import type { ProblemContent } from '../types';

export const content11: ProblemContent = {
  statement: `Given an integer array nums and an integer k, return true if nums has a good subarray. A good subarray is a subarray of length at least 2 whose sum is a multiple of k. Note that sum = 0 is always a multiple of any k.`,

  examples: [
    {
      input: 'nums = [23,2,4,6,7], k = 6',
      output: 'true',
      explanation: '[2,4] is a good subarray. Sum is 6, which is a multiple of 6.',
    },
    {
      input: 'nums = [23,2,6,4,7], k = 6',
      output: 'true',
      explanation: '[23,2,6,4,7] sums to 42 = 7 * 6.',
    },
    {
      input: 'nums = [23,2,6,4,7], k = 13',
      output: 'false',
      explanation: 'No subarray of length >= 2 has sum divisible by 13.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^5',
    '0 <= nums[i] <= 10^9',
    '0 <= k <= 2^31 - 1',
  ],

  hints: [
    'If prefix[j] mod k = prefix[i] mod k, then (prefix[j] - prefix[i]) mod k = 0.',
    'Use a hash map to store prefix sum remainders and their earliest index.',
    'When you find the same remainder again, check if the subarray length is at least 2.',
    'Handle k = 0 specially: need a subarray with sum 0.',
    'Initialize with {0: -1} to handle subarrays starting from index 0.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all subarrays of length >= 2 and verify if sum is divisible by k.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Only for small inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Use prefix sum remainders. If two positions have the same remainder (mod k) and are at least 2 apart, we found a valid subarray.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(min(n, k))',
      whenToUse: 'Optimal solution. Requires careful handling of edge cases.',
    },
    {
      name: 'Best',
      summary: 'Same prefix sum approach with proper edge case handling for k = 0 and negative remainders.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(min(n, k))',
      whenToUse: 'Standard solution for "sum divisible by k" problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def checkSubarraySum(nums: list[int], k: int) -> bool:
    # Map remainder to first index where it occurs
    remainder_index = {0: -1}
    prefix_sum = 0

    for i, num in enumerate(nums):
        prefix_sum += num

        # Get remainder (handle k = 0)
        remainder = prefix_sum % k if k != 0 else prefix_sum

        if remainder in remainder_index:
            # Check if subarray has length >= 2
            if i - remainder_index[remainder] >= 2:
                return True
        else:
            remainder_index[remainder] = i

    return False`,
      explanation: `The key math: if prefix[j] % k = prefix[i] % k, then (prefix[j] - prefix[i]) % k = 0.

We store the FIRST index for each remainder because we want to maximize the subarray length. If we see the same remainder again and the indices are at least 2 apart, we found a valid subarray.

Initialize with {0: -1} meaning "remainder 0 was seen at virtual index -1". This handles cases where a prefix sum itself is divisible by k.

Special case: if k = 0, we need sum to be exactly 0, so we use the actual prefix sum instead of remainder.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `bool checkSubarraySum(vector<int>& nums, int k) {
    unordered_map<int, int> remainderIndex;
    remainderIndex[0] = -1;
    long long prefixSum = 0;

    for (int i = 0; i < nums.size(); i++) {
        prefixSum += nums[i];

        int remainder = (k == 0) ? prefixSum : prefixSum % k;

        if (remainderIndex.count(remainder)) {
            if (i - remainderIndex[remainder] >= 2) {
                return true;
            }
        } else {
            remainderIndex[remainder] = i;
        }
    }

    return false;
}`,
      explanation: `C++ version using long long for prefix sum to handle large values.

We only store the first occurrence of each remainder. Later occurrences check the distance to that first index.

The condition i - remainderIndex[remainder] >= 2 ensures the subarray has at least 2 elements.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public boolean checkSubarraySum(int[] nums, int k) {
    Map<Integer, Integer> remainderIndex = new HashMap<>();
    remainderIndex.put(0, -1);
    long prefixSum = 0;

    for (int i = 0; i < nums.length; i++) {
        prefixSum += nums[i];

        int remainder = (k == 0) ? (int) prefixSum : (int) (prefixSum % k);

        if (remainderIndex.containsKey(remainder)) {
            if (i - remainderIndex.get(remainder) >= 2) {
                return true;
            }
        } else {
            remainderIndex.put(remainder, i);
        }
    }

    return false;
}`,
      explanation: `Java implementation using long for prefix sum to avoid overflow.

Note: in Java, the modulo of negative numbers can be negative. However, since all nums[i] >= 0, the prefix sum is always non-negative, so this is not an issue here.

We cast back to int when storing remainders since they are in range [0, k-1].`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Initialize with nums = [23,2,4,6,7], k = 6. remainder_index = {0:-1}, prefix = 0.',
      state: { i: '-', prefix: '0', remainder: '-', map: '{0:-1}' },
    },
    {
      step: 2,
      description: 'i = 0, num = 23. prefix = 23. remainder = 23 % 6 = 5. 5 not in map. Store {5:0}.',
      state: { i: '0', prefix: '23', remainder: '5', map: '{0:-1,5:0}' },
    },
    {
      step: 3,
      description: 'i = 1, num = 2. prefix = 25. remainder = 25 % 6 = 1. 1 not in map. Store {1:1}.',
      state: { i: '1', prefix: '25', remainder: '1', map: '{0:-1,5:0,1:1}' },
    },
    {
      step: 4,
      description: 'i = 2, num = 4. prefix = 29. remainder = 29 % 6 = 5. 5 IS in map at index 0. Length = 2 - 0 = 2 >= 2. Return true!',
      state: { i: '2', prefix: '29', remainder: '5', map: '{0:-1,5:0,1:1}' },
    },
    {
      step: 5,
      description: 'Found! Subarray from index 1 to 2 is [2,4] with sum 6, divisible by 6.',
      state: { result: 'true', subarray: '[2,4]', sum: '6' },
    },
  ],
};
