import type { ProblemContent } from '../types';

export const content24: ProblemContent = {
  statement: `Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return -1. You must write an algorithm with O(log n) runtime complexity.`,

  examples: [
    {
      input: 'nums = [-1,0,3,5,9,12], target = 9',
      output: '4',
      explanation: '9 exists in nums at index 4.',
    },
    {
      input: 'nums = [-1,0,3,5,9,12], target = 2',
      output: '-1',
      explanation: '2 does not exist in nums.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^4',
    '-10^4 < nums[i], target < 10^4',
    'All integers in nums are unique',
    'nums is sorted in ascending order',
  ],

  hints: [
    'Use binary search since the array is sorted.',
    'Compare the middle element with the target.',
    'If equal, return the index. If target is smaller, search left half. If larger, search right half.',
    'Be careful with the mid calculation to avoid integer overflow: use left + (right - left) / 2.',
    'Use inclusive bounds [left, right] and terminate when left > right.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Linear search through the array.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Not acceptable when O(log n) is required.',
    },
    {
      name: 'Optimized',
      summary: 'Binary search: repeatedly divide the search space in half based on comparison with the middle element.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard for searching in sorted arrays.',
    },
    {
      name: 'Best',
      summary: 'Same binary search. This is the fundamental algorithm for sorted array search.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Always use for searching in sorted arrays.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1

    while left <= right:
        mid = left + (right - left) // 2

        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1`,
      explanation: `Classic binary search with inclusive bounds [left, right].

At each step:
1. Calculate mid (using left + (right - left) // 2 to avoid overflow in other languages)
2. If nums[mid] equals target, return mid
3. If nums[mid] < target, target must be in right half: left = mid + 1
4. If nums[mid] > target, target must be in left half: right = mid - 1

The loop terminates when left > right, meaning the search space is empty and target was not found.

Why mid + 1 and mid - 1? We've already checked mid, so we can exclude it from the next search.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int search(vector<int>& nums, int target) {
    int left = 0, right = nums.size() - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}`,
      explanation: `C++ implementation. The mid calculation left + (right - left) / 2 prevents integer overflow that could occur with (left + right) / 2 when left and right are large.

Each iteration eliminates half of the remaining elements, giving O(log n) iterations.

The search space shrinks from n to n/2 to n/4 ... to 1, taking log2(n) steps.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}`,
      explanation: `Java version of binary search.

Key invariant: if target exists in nums, it is in the range [left, right].

When we update left = mid + 1, we're saying "target is not at mid or to its left."
When we update right = mid - 1, we're saying "target is not at mid or to its right."

If left > right, the invariant would require target to be in an empty range, so it doesn't exist.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [-1,0,3,5,9,12], target = 9. left = 0, right = 5.',
      state: { left: '0', right: '5', search: '[-1,0,3,5,9,12]' },
    },
    {
      step: 2,
      description: 'mid = 2. nums[2] = 3 < 9. Search right half: left = 3.',
      state: { left: '3', right: '5', mid: '2', compare: '3 < 9' },
    },
    {
      step: 3,
      description: 'mid = 4. nums[4] = 9 == 9. Found! Return 4.',
      state: { left: '3', right: '5', mid: '4', compare: '9 == 9', result: '4' },
    },
  ],
};
