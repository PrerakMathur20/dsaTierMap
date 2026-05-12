import type { ProblemContent } from '../types';

export const content9: ProblemContent = {
  statement: `Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals k. A subarray is a contiguous non-empty sequence of elements within the array.`,

  examples: [
    {
      input: 'nums = [1,1,1], k = 2',
      output: '2',
      explanation: 'The subarrays [1,1] starting at index 0 and [1,1] starting at index 1 both sum to 2.',
    },
    {
      input: 'nums = [1,2,3], k = 3',
      output: '2',
      explanation: 'The subarrays [1,2] and [3] both sum to 3.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 2 * 10^4',
    '-1000 <= nums[i] <= 1000',
    '-10^7 <= k <= 10^7',
  ],

  hints: [
    'A brute force approach would check all subarrays in O(n^2). Can we do better?',
    'Use prefix sums. If prefix[j] - prefix[i] = k, then the subarray (i, j] sums to k.',
    'Rearranging: prefix[j] - k = prefix[i]. For each j, count how many previous prefix sums equal prefix[j] - k.',
    'Use a hash map to store the frequency of each prefix sum seen so far.',
    'Initialize the map with {0: 1} to handle subarrays starting from index 0.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all possible subarrays by computing the sum for each pair of indices (i, j).',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Only for small inputs or understanding.',
    },
    {
      name: 'Optimized',
      summary: 'Use prefix sums with a hash map. For each position, count how many previous positions have a prefix sum equal to (current prefix sum - k).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution. Standard pattern for subarray sum problems.',
    },
    {
      name: 'Best',
      summary: 'Same as Optimized. The prefix sum + hash map technique is the standard optimal approach.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Use this for any "count/find subarrays with sum = target" problem.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def subarraySum(nums: list[int], k: int) -> int:
    count = 0
    prefix_sum = 0
    prefix_count = {0: 1}  # prefix_sum -> frequency

    for num in nums:
        prefix_sum += num

        # Check if there's a prefix that gives sum k
        if prefix_sum - k in prefix_count:
            count += prefix_count[prefix_sum - k]

        # Add current prefix to map
        prefix_count[prefix_sum] = prefix_count.get(prefix_sum, 0) + 1

    return count`,
      explanation: `The key insight: if prefix_sum[j] - prefix_sum[i] = k, then the subarray from i+1 to j has sum k.

Rearranging: prefix_sum[i] = prefix_sum[j] - k

So for each position j, we want to count how many previous positions i have prefix_sum[i] = prefix_sum[j] - k.

We use a hash map to store the frequency of each prefix sum. We initialize with {0: 1} to handle the case where a subarray starting from index 0 sums to k (prefix_sum - k = 0).

For each element:
1. Update the running prefix sum
2. Check how many previous prefixes would give us sum k (add to count)
3. Record the current prefix sum in our map

Important: we check BEFORE adding to the map to avoid using the current position as both start and end.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int subarraySum(vector<int>& nums, int k) {
    int count = 0;
    int prefixSum = 0;
    unordered_map<int, int> prefixCount;
    prefixCount[0] = 1;  // Base case

    for (int num : nums) {
        prefixSum += num;

        // Check for valid subarrays ending here
        if (prefixCount.count(prefixSum - k)) {
            count += prefixCount[prefixSum - k];
        }

        // Record current prefix sum
        prefixCount[prefixSum]++;
    }

    return count;
}`,
      explanation: `C++ implementation using unordered_map.

We use count() to check if a key exists, then access directly with []. The increment prefixCount[prefixSum]++ handles both existing and new keys correctly (default value is 0).

The order of operations is crucial: check for matches first, then add the current prefix. This ensures we don't count the current position as both endpoints.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int subarraySum(int[] nums, int k) {
    int count = 0;
    int prefixSum = 0;
    Map<Integer, Integer> prefixCount = new HashMap<>();
    prefixCount.put(0, 1);  // Base case

    for (int num : nums) {
        prefixSum += num;

        // Check for valid subarrays ending here
        if (prefixCount.containsKey(prefixSum - k)) {
            count += prefixCount.get(prefixSum - k);
        }

        // Record current prefix sum
        prefixCount.put(prefixSum, prefixCount.getOrDefault(prefixSum, 0) + 1);
    }

    return count;
}`,
      explanation: `Java version using HashMap.

getOrDefault() is used when updating the count to handle new prefix sums elegantly.

The algorithm processes each element exactly once, giving O(n) time. Space is O(n) in the worst case when all prefix sums are distinct.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Initialize with nums = [1,2,3], k = 3. prefix_sum = 0, count = 0, prefix_count = {0:1}.',
      state: { index: '-', prefix_sum: '0', count: '0', prefix_count: '{0:1}' },
    },
    {
      step: 2,
      description: 'num = 1. prefix_sum = 1. Check: 1 - 3 = -2 not in map. Add 1 to map.',
      state: { index: '0', prefix_sum: '1', count: '0', prefix_count: '{0:1,1:1}' },
    },
    {
      step: 3,
      description: 'num = 2. prefix_sum = 3. Check: 3 - 3 = 0 IS in map with count 1. count += 1 = 1. (Subarray [1,2])',
      state: { index: '1', prefix_sum: '3', count: '1', prefix_count: '{0:1,1:1,3:1}' },
    },
    {
      step: 4,
      description: 'num = 3. prefix_sum = 6. Check: 6 - 3 = 3 IS in map with count 1. count += 1 = 2. (Subarray [3])',
      state: { index: '2', prefix_sum: '6', count: '2', prefix_count: '{0:1,1:1,3:1,6:1}' },
    },
    {
      step: 5,
      description: 'End. Total count = 2. Subarrays: [1,2] (sum 3) and [3] (sum 3).',
      state: { index: 'done', prefix_sum: '6', count: '2', prefix_count: '{0:1,1:1,3:1,6:1}' },
    },
  ],
};
