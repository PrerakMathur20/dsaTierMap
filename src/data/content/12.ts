import type { ProblemContent } from '../types';

export const content12: ProblemContent = {
  statement: `Given an integer array nums and an integer k, return the number of non-empty subarrays that have a sum divisible by k.`,

  examples: [
    {
      input: 'nums = [4,5,0,-2,-3,1], k = 5',
      output: '7',
      explanation: 'There are 7 subarrays with sum divisible by 5: [4,5,0,-2,-3,1], [5], [5,0], [5,0,-2,-3], [0], [0,-2,-3], [-2,-3].',
    },
    {
      input: 'nums = [5], k = 9',
      output: '0',
      explanation: 'No subarray sum is divisible by 9.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 3 * 10^4',
    '-10^4 <= nums[i] <= 10^4',
    '2 <= k <= 10^4',
  ],

  hints: [
    'Similar to "Subarray Sum Equals K" but we care about divisibility, not exact sum.',
    'If prefix[j] % k == prefix[i] % k, then (prefix[j] - prefix[i]) % k == 0.',
    'Count how many times each remainder has been seen.',
    'Be careful with negative remainders - in many languages, -1 % 5 = -1, not 4.',
    'Normalize negative remainders: remainder = ((prefix % k) + k) % k.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all subarrays and count those with sum divisible by k.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Only for small inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Use prefix sums with remainder counting. Two positions with the same remainder (mod k) indicate a subarray divisible by k.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
      whenToUse: 'Optimal solution. Key insight: handle negative remainders correctly.',
    },
    {
      name: 'Best',
      summary: 'Same approach with proper negative remainder handling.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
      whenToUse: 'Standard solution for divisibility problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def subarraysDivByK(nums: list[int], k: int) -> int:
    count = 0
    prefix_sum = 0
    remainder_count = {0: 1}  # remainder -> frequency

    for num in nums:
        prefix_sum += num
        # Handle negative remainders
        remainder = prefix_sum % k

        # Count subarrays ending here with sum divisible by k
        if remainder in remainder_count:
            count += remainder_count[remainder]

        # Record this remainder
        remainder_count[remainder] = remainder_count.get(remainder, 0) + 1

    return count`,
      explanation: `The key insight: if two prefix sums have the same remainder when divided by k, the subarray between them has a sum divisible by k.

In Python, the modulo operator handles negative numbers correctly for our purpose (e.g., -1 % 5 = 4), so we don't need extra handling.

We count pairs of positions with the same remainder. If a remainder has been seen n times before, adding the current position creates n new valid subarrays.

Initialize with {0: 1} to count subarrays starting from index 0 that are themselves divisible by k.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int subarraysDivByK(vector<int>& nums, int k) {
    int count = 0;
    int prefixSum = 0;
    unordered_map<int, int> remainderCount;
    remainderCount[0] = 1;

    for (int num : nums) {
        prefixSum += num;
        // Handle negative remainders: ((a % k) + k) % k
        int remainder = ((prefixSum % k) + k) % k;

        if (remainderCount.count(remainder)) {
            count += remainderCount[remainder];
        }

        remainderCount[remainder]++;
    }

    return count;
}`,
      explanation: `C++ requires explicit handling of negative remainders because -7 % 5 = -2 in C++, not 3.

The formula ((a % k) + k) % k normalizes any remainder to the range [0, k-1].

For each position, we add the count of previous positions with the same remainder (each creates one valid subarray ending here).`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int subarraysDivByK(int[] nums, int k) {
    int count = 0;
    int prefixSum = 0;
    Map<Integer, Integer> remainderCount = new HashMap<>();
    remainderCount.put(0, 1);

    for (int num : nums) {
        prefixSum += num;
        // Handle negative remainders
        int remainder = ((prefixSum % k) + k) % k;

        if (remainderCount.containsKey(remainder)) {
            count += remainderCount.get(remainder);
        }

        remainderCount.put(remainder, remainderCount.getOrDefault(remainder, 0) + 1);
    }

    return count;
}`,
      explanation: `Java also requires negative remainder handling since -7 % 5 = -2.

The algorithm counts combinations: if we've seen a remainder r times before, and we see it again, that's r new valid subarrays.

Total count follows the formula: for each remainder r, if it appears n times, it contributes n*(n-1)/2 pairs. But we compute this incrementally by adding the previous count each time.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [4,5,0,-2,-3,1], k = 5. prefix = 0, count = 0, remainders = {0:1}.',
      state: { i: '-', prefix: '0', remainder: '-', count: '0', map: '{0:1}' },
    },
    {
      step: 2,
      description: 'num = 4. prefix = 4. remainder = 4 % 5 = 4. 4 not in map. count = 0.',
      state: { i: '0', prefix: '4', remainder: '4', count: '0', map: '{0:1,4:1}' },
    },
    {
      step: 3,
      description: 'num = 5. prefix = 9. remainder = 9 % 5 = 4. 4 in map with count 1. count = 1. (subarray [5])',
      state: { i: '1', prefix: '9', remainder: '4', count: '1', map: '{0:1,4:2}' },
    },
    {
      step: 4,
      description: 'num = 0. prefix = 9. remainder = 4. 4 in map with count 2. count = 3. ([5,0], [0])',
      state: { i: '2', prefix: '9', remainder: '4', count: '3', map: '{0:1,4:3}' },
    },
    {
      step: 5,
      description: 'num = -2. prefix = 7. remainder = 2. 2 not in map. count = 3.',
      state: { i: '3', prefix: '7', remainder: '2', count: '3', map: '{0:1,4:3,2:1}' },
    },
    {
      step: 6,
      description: 'num = -3. prefix = 4. remainder = 4. 4 in map with count 3. count = 6. Three more subarrays.',
      state: { i: '4', prefix: '4', remainder: '4', count: '6', map: '{0:1,4:4,2:1}' },
    },
    {
      step: 7,
      description: 'num = 1. prefix = 5. remainder = 0. 0 in map with count 1. count = 7. (entire array)',
      state: { i: '5', prefix: '5', remainder: '0', count: '7', map: '{0:2,4:4,2:1}' },
    },
  ],
};
