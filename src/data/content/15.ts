import type { ProblemContent } from '../types';

export const content15: ProblemContent = {
  statement: `Given an array of positive integers arr and a target sum S, find the number of subarrays whose sum equals S. This is similar to "Subarray Sum Equals K" but uses 1-indexed arrays in some competitive programming contexts.`,

  examples: [
    {
      input: 'arr = [10, 2, -2, -20, 10], S = -10',
      output: '3',
      explanation: 'Subarrays with sum -10: [10, 2, -2, -20], [-20, 10], [2, -2, -20, 10].',
    },
    {
      input: 'arr = [1, 4, 20, 3, 10, 5], S = 33',
      output: '1',
      explanation: 'Only subarray [20, 3, 10] sums to 33.',
    },
  ],

  constraints: [
    '1 <= arr.length <= 10^5',
    '-10^4 <= arr[i] <= 10^4',
    '-10^8 <= S <= 10^8',
  ],

  hints: [
    'This is exactly the same as "Subarray Sum Equals K" (LC 560).',
    'Use prefix sums with a hash map.',
    'prefix[j] - prefix[i] = S means subarray (i, j] has sum S.',
    'Count how many previous prefix sums equal (current prefix - S).',
    'Initialize with {0: 1} to handle subarrays starting from index 0.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all subarrays and compute their sums.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Only for understanding or small inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Prefix sum with hash map. For each position, count previous prefixes that would give sum S.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution. This is the standard approach for subarray sum counting.',
    },
    {
      name: 'Best',
      summary: 'Same prefix sum approach. This is identical to LC 560 "Subarray Sum Equals K".',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Always use for counting subarrays with a specific sum.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def subarraySum(arr: list[int], S: int) -> int:
    count = 0
    prefix_sum = 0
    prefix_count = {0: 1}

    for num in arr:
        prefix_sum += num

        # If (prefix_sum - S) was seen before, those positions
        # mark the start of subarrays ending here with sum S
        if prefix_sum - S in prefix_count:
            count += prefix_count[prefix_sum - S]

        prefix_count[prefix_sum] = prefix_count.get(prefix_sum, 0) + 1

    return count`,
      explanation: `This is exactly the same algorithm as LeetCode 560 "Subarray Sum Equals K".

The key insight: if prefix_sum[j] - prefix_sum[i] = S, then the subarray from index i+1 to j has sum S.

Rearranging: prefix_sum[i] = prefix_sum[j] - S

So for each j, we count how many i values have prefix_sum[i] = prefix_sum[j] - S.

We use a hash map to track the frequency of each prefix sum seen so far.

Initialize {0: 1} to handle subarrays starting from index 0 (where prefix_sum itself equals S).`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int subarraySum(vector<int>& arr, int S) {
    int count = 0;
    long long prefixSum = 0;
    unordered_map<long long, int> prefixCount;
    prefixCount[0] = 1;

    for (int num : arr) {
        prefixSum += num;

        if (prefixCount.count(prefixSum - S)) {
            count += prefixCount[prefixSum - S];
        }

        prefixCount[prefixSum]++;
    }

    return count;
}`,
      explanation: `C++ implementation using long long to handle potential overflow with large sums.

The algorithm is identical: for each position, check how many previous positions have prefix sum equal to (current prefix - S).

Each such position marks the start of a valid subarray ending at the current position.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int subarraySum(int[] arr, int S) {
    int count = 0;
    long prefixSum = 0;
    Map<Long, Integer> prefixCount = new HashMap<>();
    prefixCount.put(0L, 1);

    for (int num : arr) {
        prefixSum += num;

        if (prefixCount.containsKey(prefixSum - S)) {
            count += prefixCount.get(prefixSum - S);
        }

        prefixCount.put(prefixSum, prefixCount.getOrDefault(prefixSum, 0) + 1);
    }

    return count;
}`,
      explanation: `Java version using long to handle large prefix sums safely.

Note: when working with Long keys in HashMap, use 0L (long literal) for initialization to ensure type consistency.

The time complexity is O(n) since each element is processed once, and hash map operations are O(1) average.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'arr = [1, 4, 20, 3, 10, 5], S = 33. prefix = 0, count = 0, map = {0:1}.',
      state: { i: '-', prefix: '0', count: '0', map: '{0:1}' },
    },
    {
      step: 2,
      description: 'num = 1. prefix = 1. Check 1-33 = -32: not in map.',
      state: { i: '0', prefix: '1', count: '0', map: '{0:1,1:1}' },
    },
    {
      step: 3,
      description: 'num = 4. prefix = 5. Check 5-33 = -28: not in map.',
      state: { i: '1', prefix: '5', count: '0', map: '{0:1,1:1,5:1}' },
    },
    {
      step: 4,
      description: 'num = 20. prefix = 25. Check 25-33 = -8: not in map.',
      state: { i: '2', prefix: '25', count: '0', map: '{0:1,1:1,5:1,25:1}' },
    },
    {
      step: 5,
      description: 'num = 3. prefix = 28. Check 28-33 = -5: not in map.',
      state: { i: '3', prefix: '28', count: '0', map: '{0:1,1:1,5:1,25:1,28:1}' },
    },
    {
      step: 6,
      description: 'num = 10. prefix = 38. Check 38-33 = 5: IN map with count 1! count = 1. Subarray [20,3,10].',
      state: { i: '4', prefix: '38', count: '1', map: '{0:1,1:1,5:1,25:1,28:1,38:1}' },
    },
    {
      step: 7,
      description: 'num = 5. prefix = 43. Check 43-33 = 10: not in map. Final count = 1.',
      state: { i: '5', prefix: '43', count: '1', map: '{...43:1}' },
    },
  ],
};
