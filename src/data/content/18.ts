import type { ProblemContent } from '../types';

export const content18: ProblemContent = {
  statement: `Given an array nums of n integers and an integer target, find all unique quadruplets [nums[a], nums[b], nums[c], nums[d]] such that a, b, c, d are distinct indices and nums[a] + nums[b] + nums[c] + nums[d] = target. Return the list of all such quadruplets. The solution set must not contain duplicate quadruplets.`,

  examples: [
    {
      input: 'nums = [1,0,-1,0,-2,2], target = 0',
      output: '[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]',
      explanation: 'Three unique quadruplets sum to 0.',
    },
    {
      input: 'nums = [2,2,2,2,2], target = 8',
      output: '[[2,2,2,2]]',
      explanation: 'Only one unique quadruplet exists.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 200',
    '-10^9 <= nums[i] <= 10^9',
    '-10^9 <= target <= 10^9',
  ],

  hints: [
    'This is an extension of 3Sum. Fix two numbers, then use two pointers for the remaining two.',
    'Sort the array first to enable two-pointer technique and duplicate skipping.',
    'Skip duplicates at all four positions to avoid duplicate quadruplets.',
    'Use early termination: if the smallest possible sum exceeds target, break.',
    'Be careful with overflow when dealing with large numbers.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Four nested loops checking all combinations.',
      timeComplexity: 'O(n^4)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Never practical.',
    },
    {
      name: 'Optimized',
      summary: 'Sort array. Fix first two elements with nested loops, use two pointers for the last two. Skip duplicates at each level.',
      timeComplexity: 'O(n^3)',
      spaceComplexity: 'O(1) excluding output',
      whenToUse: 'Optimal solution. Generalizes the 3Sum approach.',
    },
    {
      name: 'Best',
      summary: 'Same approach with additional pruning (early termination when minimum sum exceeds target).',
      timeComplexity: 'O(n^3)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for k-Sum problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def fourSum(nums: list[int], target: int) -> list[list[int]]:
    nums.sort()
    result = []
    n = len(nums)

    for i in range(n - 3):
        # Skip duplicates for first element
        if i > 0 and nums[i] == nums[i - 1]:
            continue

        # Early termination
        if nums[i] + nums[i+1] + nums[i+2] + nums[i+3] > target:
            break
        if nums[i] + nums[n-3] + nums[n-2] + nums[n-1] < target:
            continue

        for j in range(i + 1, n - 2):
            # Skip duplicates for second element
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue

            # Early termination for inner loop
            if nums[i] + nums[j] + nums[j+1] + nums[j+2] > target:
                break
            if nums[i] + nums[j] + nums[n-2] + nums[n-1] < target:
                continue

            # Two pointers for remaining two elements
            left, right = j + 1, n - 1
            while left < right:
                total = nums[i] + nums[j] + nums[left] + nums[right]

                if total == target:
                    result.append([nums[i], nums[j], nums[left], nums[right]])
                    left += 1
                    right -= 1
                    # Skip duplicates
                    while left < right and nums[left] == nums[left - 1]:
                        left += 1
                    while left < right and nums[right] == nums[right + 1]:
                        right -= 1
                elif total < target:
                    left += 1
                else:
                    right -= 1

    return result`,
      explanation: `This extends the 3Sum approach by adding another outer loop.

Structure:
1. First loop (i): fixes the first element
2. Second loop (j): fixes the second element
3. Two pointers (left, right): find pairs that complete the quadruplet

Duplicate handling:
- Skip when nums[i] equals previous value
- Skip when nums[j] equals previous value (but j > i + 1)
- Skip duplicates after finding a match in the two-pointer section

Early termination optimizations:
- If minimum possible sum (4 smallest from current position) exceeds target, break
- If maximum possible sum (current + 3 largest) is less than target, continue to next iteration`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<vector<int>> fourSum(vector<int>& nums, int target) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> result;
    int n = nums.size();

    for (int i = 0; i < n - 3; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;

        for (int j = i + 1; j < n - 2; j++) {
            if (j > i + 1 && nums[j] == nums[j - 1]) continue;

            int left = j + 1, right = n - 1;
            // Use long long to avoid overflow
            long long remaining = (long long)target - nums[i] - nums[j];

            while (left < right) {
                long long sum = nums[left] + nums[right];

                if (sum == remaining) {
                    result.push_back({nums[i], nums[j], nums[left], nums[right]});
                    left++;
                    right--;
                    while (left < right && nums[left] == nums[left - 1]) left++;
                    while (left < right && nums[right] == nums[right + 1]) right--;
                } else if (sum < remaining) {
                    left++;
                } else {
                    right--;
                }
            }
        }
    }

    return result;
}`,
      explanation: `C++ implementation with overflow handling using long long.

Since nums[i] can be up to 10^9 and we're summing four numbers, the sum can exceed int range. We compute 'remaining = target - nums[i] - nums[j]' and compare with the two-pointer sum.

The algorithm is O(n^3): O(n) for i, O(n) for j, O(n) for the two-pointer search.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public List<List<Integer>> fourSum(int[] nums, int target) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();
    int n = nums.length;

    for (int i = 0; i < n - 3; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;

        for (int j = i + 1; j < n - 2; j++) {
            if (j > i + 1 && nums[j] == nums[j - 1]) continue;

            int left = j + 1, right = n - 1;
            long remaining = (long) target - nums[i] - nums[j];

            while (left < right) {
                long sum = nums[left] + nums[right];

                if (sum == remaining) {
                    result.add(Arrays.asList(nums[i], nums[j], nums[left], nums[right]));
                    left++;
                    right--;
                    while (left < right && nums[left] == nums[left - 1]) left++;
                    while (left < right && nums[right] == nums[right + 1]) right--;
                } else if (sum < remaining) {
                    left++;
                } else {
                    right--;
                }
            }
        }
    }

    return result;
}`,
      explanation: `Java version using long to handle potential overflow.

The pattern generalizes to k-Sum:
- k-2 nested loops to fix the first k-2 elements
- Two pointers for the last two elements
- Skip duplicates at every level

This gives O(n^(k-1)) for k-Sum in general.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [1,0,-1,0,-2,2], target = 0. Sort: [-2,-1,0,0,1,2].',
      state: { sorted: '[-2,-1,0,0,1,2]', result: '[]' },
    },
    {
      step: 2,
      description: 'i = 0 (nums[i] = -2), j = 1 (nums[j] = -1). remaining = 0 - (-2) - (-1) = 3. left = 2, right = 5.',
      state: { i: '0', j: '1', remaining: '3', left: '2', right: '5' },
    },
    {
      step: 3,
      description: 'sum = 0 + 2 = 2 < 3. Move left. sum = 0 + 2 = 2 < 3. Move left. sum = 1 + 2 = 3 == 3. Found [-2,-1,1,2]!',
      state: { quadruplet: '[-2,-1,1,2]', result: '[[-2,-1,1,2]]' },
    },
    {
      step: 4,
      description: 'i = 0, j = 2 (nums[j] = 0). remaining = 2. Two pointers find [0,2]. Found [-2,0,0,2]!',
      state: { i: '0', j: '2', quadruplet: '[-2,0,0,2]', result: '[[-2,-1,1,2],[-2,0,0,2]]' },
    },
    {
      step: 5,
      description: 'i = 1 (nums[i] = -1), j = 2 (nums[j] = 0). remaining = 1. Two pointers find [0,1]. Found [-1,0,0,1]!',
      state: { i: '1', j: '2', quadruplet: '[-1,0,0,1]', result: '[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]' },
    },
    {
      step: 6,
      description: 'Continue searching... no more unique quadruplets. Final result has 3 quadruplets.',
      state: { result: '[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]' },
    },
  ],
};
