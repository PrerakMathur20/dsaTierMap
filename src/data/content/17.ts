import type { ProblemContent } from '../types';

export const content17: ProblemContent = {
  statement: `Given an integer array nums, return all triplets [nums[i], nums[j], nums[k]] such that i, j, k are distinct indices, and nums[i] + nums[j] + nums[k] = 0. The solution set must not contain duplicate triplets.`,

  examples: [
    {
      input: 'nums = [-1,0,1,2,-1,-4]',
      output: '[[-1,-1,2],[-1,0,1]]',
      explanation: 'The distinct triplets that sum to 0 are [-1,-1,2] and [-1,0,1]. Note that the order of output does not matter.',
    },
    {
      input: 'nums = [0,1,1]',
      output: '[]',
      explanation: 'No triplet sums to 0.',
    },
    {
      input: 'nums = [0,0,0]',
      output: '[[0,0,0]]',
      explanation: 'The only triplet sums to 0.',
    },
  ],

  constraints: [
    '3 <= nums.length <= 3000',
    '-10^5 <= nums[i] <= 10^5',
  ],

  hints: [
    'Sorting the array helps with both finding triplets and avoiding duplicates.',
    'For each element nums[i], the problem becomes finding two numbers that sum to -nums[i].',
    'Use two pointers on the sorted array to find pairs that sum to a target in O(n) time.',
    'To avoid duplicates, skip elements that are the same as the previous one (for all three positions).',
    'If nums[i] > 0 after sorting, no triplet starting with it can sum to 0 (since all remaining elements are also positive).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all triplets using three nested loops. Use a set to avoid duplicates.',
      timeComplexity: 'O(n^3)',
      spaceComplexity: 'O(n) for duplicate checking',
      whenToUse: 'Only for very small inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Sort the array. For each element, use two pointers to find pairs that complete the triplet. Skip duplicates at each level.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1) excluding output',
      whenToUse: 'Optimal solution. Reduces the inner search from O(n^2) to O(n) using two pointers.',
    },
    {
      name: 'Best',
      summary: 'Same two-pointer approach. Alternative: use a hash set for the inner search, but two pointers is cleaner for handling duplicates.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard interview solution for 3Sum.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def threeSum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    result = []

    for i in range(len(nums) - 2):
        # Skip duplicates for first element
        if i > 0 and nums[i] == nums[i - 1]:
            continue

        # Early termination: if smallest is positive, no solution
        if nums[i] > 0:
            break

        # Two pointers for remaining sum
        left, right = i + 1, len(nums) - 1
        target = -nums[i]

        while left < right:
            current_sum = nums[left] + nums[right]

            if current_sum == target:
                result.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                # Skip duplicates for second and third elements
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
                while left < right and nums[right] == nums[right + 1]:
                    right -= 1
            elif current_sum < target:
                left += 1
            else:
                right -= 1

    return result`,
      explanation: `We sort the array first, then fix one element and use two pointers for the other two.

For each index i:
1. Skip if it is a duplicate of the previous element (avoids duplicate triplets)
2. If nums[i] > 0, break early (all remaining elements are positive, sum can not be 0)
3. Use two pointers (left and right) to find pairs summing to -nums[i]

The two-pointer logic:
- If sum equals target, we found a triplet. Move both pointers and skip duplicates.
- If sum is too small, move left pointer right to increase the sum.
- If sum is too big, move right pointer left to decrease the sum.

Duplicate handling is crucial: we skip at i level, left level, and right level.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> result;

    for (int i = 0; i < nums.size() - 2; i++) {
        // Skip duplicates
        if (i > 0 && nums[i] == nums[i - 1]) continue;

        // Early termination
        if (nums[i] > 0) break;

        int left = i + 1, right = nums.size() - 1;
        int target = -nums[i];

        while (left < right) {
            int sum = nums[left] + nums[right];

            if (sum == target) {
                result.push_back({nums[i], nums[left], nums[right]});
                left++;
                right--;
                // Skip duplicates
                while (left < right && nums[left] == nums[left - 1]) left++;
                while (left < right && nums[right] == nums[right + 1]) right--;
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
}`,
      explanation: `C++ implementation with the same logic.

We use initializer list {nums[i], nums[left], nums[right]} to create vectors inline.

The sorting step takes O(n log n), and the two-pointer search for each element takes O(n), giving O(n^2) overall.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();

    for (int i = 0; i < nums.length - 2; i++) {
        // Skip duplicates
        if (i > 0 && nums[i] == nums[i - 1]) continue;

        // Early termination
        if (nums[i] > 0) break;

        int left = i + 1, right = nums.length - 1;
        int target = -nums[i];

        while (left < right) {
            int sum = nums[left] + nums[right];

            if (sum == target) {
                result.add(Arrays.asList(nums[i], nums[left], nums[right]));
                left++;
                right--;
                // Skip duplicates
                while (left < right && nums[left] == nums[left - 1]) left++;
                while (left < right && nums[right] == nums[right + 1]) right--;
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
}`,
      explanation: `Java version using Arrays.asList() to create fixed-size lists for triplets.

The algorithm ensures no duplicate triplets by:
1. Sorting the array so duplicates are adjacent
2. Skipping duplicate values at each of the three positions

The outer loop runs n-2 times, and the inner two-pointer search runs at most n times each, giving O(n^2) total.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Input: nums = [-1,0,1,2,-1,-4]. Sort: [-4,-1,-1,0,1,2].',
      state: { sorted: '[-4,-1,-1,0,1,2]', result: '[]' },
    },
    {
      step: 2,
      description: 'i = 0, nums[i] = -4. target = 4. left = 1, right = 5. Sum = -1 + 2 = 1 < 4. Move left.',
      state: { i: '0', target: '4', left: '1', right: '5', sum: '1' },
    },
    {
      step: 3,
      description: 'Continue: sums 0, 1, 2, 3 all < 4. No triplet with -4.',
      state: { i: '0', result: '[]' },
    },
    {
      step: 4,
      description: 'i = 1, nums[i] = -1. target = 1. left = 2, right = 5. Sum = -1 + 2 = 1 == 1. Found! Add [-1,-1,2].',
      state: { i: '1', target: '1', triplet: '[-1,-1,2]', result: '[[-1,-1,2]]' },
    },
    {
      step: 5,
      description: 'Move pointers: left = 3, right = 4. Sum = 0 + 1 = 1 == 1. Found! Add [-1,0,1].',
      state: { i: '1', triplet: '[-1,0,1]', result: '[[-1,-1,2],[-1,0,1]]' },
    },
    {
      step: 6,
      description: 'i = 2, nums[i] = -1. Skip (duplicate of previous -1).',
      state: { i: '2', action: 'skip duplicate' },
    },
    {
      step: 7,
      description: 'i = 3, nums[i] = 0. target = 0. left = 4, right = 5. Sum = 1 + 2 = 3 > 0. No valid pairs.',
      state: { i: '3', target: '0', result: '[[-1,-1,2],[-1,0,1]]' },
    },
    {
      step: 8,
      description: 'i = 4, nums[i] = 1 > 0. Break early. Final result: [[-1,-1,2],[-1,0,1]].',
      state: { result: '[[-1,-1,2],[-1,0,1]]' },
    },
  ],
};
