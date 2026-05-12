import type { ProblemContent } from '../types';

export const content10: ProblemContent = {
  statement: `Given a binary array nums, return the maximum length of a contiguous subarray with an equal number of 0's and 1's.`,

  examples: [
    {
      input: 'nums = [0,1]',
      output: '2',
      explanation: '[0,1] is the longest subarray with equal 0s and 1s.',
    },
    {
      input: 'nums = [0,1,0]',
      output: '2',
      explanation: '[0,1] or [1,0] are both valid. The entire array has 2 zeros and 1 one, so it is not balanced.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^5',
    'nums[i] is either 0 or 1',
  ],

  hints: [
    'Transform the problem: treat 0 as -1. Now we need to find the longest subarray with sum 0.',
    'Use prefix sums. A subarray (i, j] has sum 0 if prefix[i] = prefix[j].',
    'For each prefix sum, record the FIRST index where it occurs. The longest subarray between two equal prefix sums wins.',
    'Use a hash map to store the first occurrence of each prefix sum.',
    'Initialize with {0: -1} to handle subarrays starting from index 0.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all subarrays, count 0s and 1s, compare counts.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Only for small inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Transform 0 to -1, then find the longest subarray with sum 0 using prefix sums. Two positions with the same prefix sum indicate a zero-sum subarray between them.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution. Classic prefix sum transformation.',
    },
    {
      name: 'Best',
      summary: 'Same approach. The transformation from "equal 0s and 1s" to "sum equals 0" is the key insight.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard for binary array equal count problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def findMaxLength(nums: list[int]) -> int:
    prefix_sum = 0
    first_occurrence = {0: -1}  # prefix_sum -> first index
    max_length = 0

    for i, num in enumerate(nums):
        # Treat 0 as -1
        prefix_sum += 1 if num == 1 else -1

        if prefix_sum in first_occurrence:
            # Found a subarray with sum 0
            length = i - first_occurrence[prefix_sum]
            max_length = max(max_length, length)
        else:
            # Record first occurrence
            first_occurrence[prefix_sum] = i

    return max_length`,
      explanation: `Key insight: if we treat 0 as -1, then equal numbers of 0s and 1s means the sum is 0.

If prefix_sum at index j equals prefix_sum at index i, then the subarray (i, j] has sum 0, meaning equal 0s and 1s.

We store the FIRST occurrence of each prefix sum because we want the LONGEST subarray. If we see the same prefix sum again later, the distance is maximized.

Initialize with {0: -1} to handle the case where a subarray starting from index 0 is balanced.

For each position:
1. Update prefix sum (+1 for 1, -1 for 0)
2. If this prefix sum was seen before, calculate the length between first occurrence and current position
3. If not seen, record this as the first occurrence`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int findMaxLength(vector<int>& nums) {
    int prefixSum = 0;
    unordered_map<int, int> firstOccurrence;
    firstOccurrence[0] = -1;
    int maxLength = 0;

    for (int i = 0; i < nums.size(); i++) {
        // Treat 0 as -1
        prefixSum += (nums[i] == 1) ? 1 : -1;

        if (firstOccurrence.count(prefixSum)) {
            int length = i - firstOccurrence[prefixSum];
            maxLength = max(maxLength, length);
        } else {
            firstOccurrence[prefixSum] = i;
        }
    }

    return maxLength;
}`,
      explanation: `C++ implementation storing the first index where each prefix sum is seen.

The ternary operator converts 0 to -1 inline. We only store the first occurrence, so subsequent occurrences compute distances from that first index.

The initialization firstOccurrence[0] = -1 means "we had prefix sum 0 just before index 0", which handles balanced subarrays starting at the beginning.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int findMaxLength(int[] nums) {
    int prefixSum = 0;
    Map<Integer, Integer> firstOccurrence = new HashMap<>();
    firstOccurrence.put(0, -1);
    int maxLength = 0;

    for (int i = 0; i < nums.length; i++) {
        // Treat 0 as -1
        prefixSum += (nums[i] == 1) ? 1 : -1;

        if (firstOccurrence.containsKey(prefixSum)) {
            int length = i - firstOccurrence.get(prefixSum);
            maxLength = Math.max(maxLength, length);
        } else {
            firstOccurrence.put(prefixSum, i);
        }
    }

    return maxLength;
}`,
      explanation: `Java version using HashMap.

We use containsKey() to check for existence and only add new entries when the prefix sum hasn't been seen. This ensures we always have the smallest (first) index for each prefix sum.

The result is the maximum distance between any two positions with the same prefix sum.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Initialize with nums = [0,1,0]. prefix_sum = 0, first_occurrence = {0:-1}, max = 0.',
      state: { i: '-', prefix_sum: '0', first_occ: '{0:-1}', max: '0' },
    },
    {
      step: 2,
      description: 'i = 0, nums[0] = 0. prefix_sum = 0 + (-1) = -1. -1 not in map. Store {-1:0}.',
      state: { i: '0', prefix_sum: '-1', first_occ: '{0:-1,-1:0}', max: '0' },
    },
    {
      step: 3,
      description: 'i = 1, nums[1] = 1. prefix_sum = -1 + 1 = 0. 0 IS in map at index -1. Length = 1 - (-1) = 2. max = 2.',
      state: { i: '1', prefix_sum: '0', first_occ: '{0:-1,-1:0}', max: '2' },
    },
    {
      step: 4,
      description: 'i = 2, nums[2] = 0. prefix_sum = 0 + (-1) = -1. -1 IS in map at index 0. Length = 2 - 0 = 2. max stays 2.',
      state: { i: '2', prefix_sum: '-1', first_occ: '{0:-1,-1:0}', max: '2' },
    },
    {
      step: 5,
      description: 'End. Max length = 2. Valid subarrays: [0,1] from index 0-1 and [1,0] from index 1-2.',
      state: { i: 'done', prefix_sum: '-1', first_occ: '{0:-1,-1:0}', max: '2' },
    },
  ],
};
