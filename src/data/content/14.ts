import type { ProblemContent } from '../types';

export const content14: ProblemContent = {
  statement: `Given an array of integers nums and an integer k, return the number of nice subarrays. A subarray is nice if it contains exactly k odd numbers.`,

  examples: [
    {
      input: 'nums = [1,1,2,1,1], k = 3',
      output: '2',
      explanation: 'The subarrays with exactly 3 odd numbers are [1,1,2,1] and [1,2,1,1].',
    },
    {
      input: 'nums = [2,4,6], k = 1',
      output: '0',
      explanation: 'No odd numbers exist, so no nice subarray.',
    },
    {
      input: 'nums = [2,2,2,1,2,2,1,2,2,2], k = 2',
      output: '16',
      explanation: 'Multiple subarrays contain exactly 2 odd numbers.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 50000',
    '1 <= nums[i] <= 10^5',
    '1 <= k <= nums.length',
  ],

  hints: [
    'Transform the problem: treat each element as 1 if odd, 0 if even.',
    'Now we need to count subarrays with sum exactly equal to k.',
    'This is the classic "Subarray Sum Equals K" problem!',
    'Use prefix sums and a hash map to count subarrays efficiently.',
    'Alternative: use "at most k" technique: count(exactly k) = count(at most k) - count(at most k-1).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all subarrays and count odd numbers in each.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Only for small inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Transform to 0/1 array (even/odd). Use prefix sum with hash map to count subarrays with sum exactly k.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution using the "Subarray Sum Equals K" pattern.',
    },
    {
      name: 'Best',
      summary: 'Same transformation. Alternative sliding window with "at most k" technique also works.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) or O(1) for sliding window',
      whenToUse: 'Prefix sum approach is cleaner for "exactly k" problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def numberOfSubarrays(nums: list[int], k: int) -> int:
    count = 0
    prefix_odd = 0  # Count of odd numbers so far
    prefix_count = {0: 1}  # prefix_odd -> frequency

    for num in nums:
        # Add 1 if odd, 0 if even
        prefix_odd += num % 2

        # Check for subarrays with exactly k odd numbers
        if prefix_odd - k in prefix_count:
            count += prefix_count[prefix_odd - k]

        # Record current prefix
        prefix_count[prefix_odd] = prefix_count.get(prefix_odd, 0) + 1

    return count`,
      explanation: `We transform the problem: instead of tracking actual values, track the count of odd numbers.

For each element, prefix_odd increases by 1 if the element is odd (num % 2 == 1), otherwise stays the same.

Now it's exactly the "Subarray Sum Equals K" problem where we count subarrays with sum = k.

If prefix_odd at position j minus prefix_odd at position i equals k, then the subarray (i, j] contains exactly k odd numbers.

We use a hash map to count how many times each prefix_odd value has occurred.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int numberOfSubarrays(vector<int>& nums, int k) {
    int count = 0;
    int prefixOdd = 0;
    unordered_map<int, int> prefixCount;
    prefixCount[0] = 1;

    for (int num : nums) {
        prefixOdd += num % 2;

        if (prefixCount.count(prefixOdd - k)) {
            count += prefixCount[prefixOdd - k];
        }

        prefixCount[prefixOdd]++;
    }

    return count;
}`,
      explanation: `C++ implementation of the prefix sum approach.

The transformation num % 2 converts each number to 1 (odd) or 0 (even).

Since we're only counting odd numbers, prefix values range from 0 to n, making the approach efficient.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int numberOfSubarrays(int[] nums, int k) {
    int count = 0;
    int prefixOdd = 0;
    Map<Integer, Integer> prefixCount = new HashMap<>();
    prefixCount.put(0, 1);

    for (int num : nums) {
        prefixOdd += num % 2;

        if (prefixCount.containsKey(prefixOdd - k)) {
            count += prefixCount.get(prefixOdd - k);
        }

        prefixCount.put(prefixOdd, prefixCount.getOrDefault(prefixOdd, 0) + 1);
    }

    return count;
}`,
      explanation: `Java version using HashMap.

The algorithm is identical: transform to binary (odd/even), then use the standard prefix sum pattern for "count subarrays with sum k".`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def numberOfSubarrays(nums: list[int], k: int) -> int:
    def atMost(k: int) -> int:
        if k < 0:
            return 0
        count = 0
        left = 0
        odd_count = 0

        for right in range(len(nums)):
            odd_count += nums[right] % 2

            while odd_count > k:
                odd_count -= nums[left] % 2
                left += 1

            count += right - left + 1

        return count

    return atMost(k) - atMost(k - 1)`,
      explanation: `Alternative approach using the "at most k" technique.

The number of subarrays with exactly k odd numbers equals:
(subarrays with at most k odd numbers) - (subarrays with at most k-1 odd numbers)

The atMost function uses sliding window: for each right endpoint, count all valid left endpoints (all positions from left to right form valid subarrays).

This approach uses O(1) extra space but requires two passes.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [1,1,2,1,1], k = 3. Transform: [1,1,0,1,1]. Find subarrays with sum 3.',
      state: { transformed: '[1,1,0,1,1]', prefix_odd: '0', count: '0', map: '{0:1}' },
    },
    {
      step: 2,
      description: 'num = 1 (odd). prefix_odd = 1. Check 1-3 = -2: not in map. count = 0.',
      state: { i: '0', prefix_odd: '1', count: '0', map: '{0:1,1:1}' },
    },
    {
      step: 3,
      description: 'num = 1 (odd). prefix_odd = 2. Check 2-3 = -1: not in map. count = 0.',
      state: { i: '1', prefix_odd: '2', count: '0', map: '{0:1,1:1,2:1}' },
    },
    {
      step: 4,
      description: 'num = 2 (even). prefix_odd = 2. Check 2-3 = -1: not in map. count = 0.',
      state: { i: '2', prefix_odd: '2', count: '0', map: '{0:1,1:1,2:2}' },
    },
    {
      step: 5,
      description: 'num = 1 (odd). prefix_odd = 3. Check 3-3 = 0: in map with count 1! count = 1. Subarray [1,1,2,1].',
      state: { i: '3', prefix_odd: '3', count: '1', map: '{0:1,1:1,2:2,3:1}' },
    },
    {
      step: 6,
      description: 'num = 1 (odd). prefix_odd = 4. Check 4-3 = 1: in map with count 1! count = 2. Subarray [1,2,1,1].',
      state: { i: '4', prefix_odd: '4', count: '2', map: '{0:1,1:1,2:2,3:1,4:1}' },
    },
  ],
};
