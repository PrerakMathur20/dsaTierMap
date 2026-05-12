import type { ProblemContent } from '../types';

export const content27: ProblemContent = {
  statement: `Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value. If target is not found, return [-1, -1]. You must write an algorithm with O(log n) runtime complexity.`,

  examples: [
    {
      input: 'nums = [5,7,7,8,8,10], target = 8',
      output: '[3,4]',
      explanation: 'Target 8 appears at indices 3 and 4.',
    },
    {
      input: 'nums = [5,7,7,8,8,10], target = 6',
      output: '[-1,-1]',
      explanation: 'Target 6 is not in the array.',
    },
    {
      input: 'nums = [], target = 0',
      output: '[-1,-1]',
      explanation: 'Empty array.',
    },
  ],

  constraints: [
    '0 <= nums.length <= 10^5',
    '-10^9 <= nums[i] <= 10^9',
    'nums is a non-decreasing array',
    '-10^9 <= target <= 10^9',
  ],

  hints: [
    'Run binary search twice: once to find the leftmost occurrence, once for the rightmost.',
    'For leftmost: when nums[mid] == target, keep searching left (right = mid - 1).',
    'For rightmost: when nums[mid] == target, keep searching right (left = mid + 1).',
    'Alternatively, find the leftmost position where target could be inserted, and check if it is actually target.',
    'This is essentially finding lower_bound and upper_bound.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Linear scan to find first and last occurrence.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Not acceptable when O(log n) is required.',
    },
    {
      name: 'Optimized',
      summary: 'Two binary searches: one for leftmost occurrence, one for rightmost occurrence.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Standard approach for finding range of a value.',
    },
    {
      name: 'Best',
      summary: 'Same two binary search approach. This is equivalent to finding lower_bound and upper_bound.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for range queries in sorted arrays.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def searchRange(nums: list[int], target: int) -> list[int]:
    def findLeft(nums, target):
        left, right = 0, len(nums) - 1
        result = -1

        while left <= right:
            mid = left + (right - left) // 2

            if nums[mid] == target:
                result = mid
                right = mid - 1  # Keep searching left
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1

        return result

    def findRight(nums, target):
        left, right = 0, len(nums) - 1
        result = -1

        while left <= right:
            mid = left + (right - left) // 2

            if nums[mid] == target:
                result = mid
                left = mid + 1  # Keep searching right
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1

        return result

    return [findLeft(nums, target), findRight(nums, target)]`,
      explanation: `We perform two separate binary searches with slightly different behaviors when finding the target.

findLeft: when nums[mid] == target, we record mid as a potential answer but keep searching left (right = mid - 1) to find an earlier occurrence.

findRight: when nums[mid] == target, we record mid as a potential answer but keep searching right (left = mid + 1) to find a later occurrence.

Both functions return -1 if target is never found.

The key insight is that even after finding target, we continue searching in the appropriate direction to find the boundary.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<int> searchRange(vector<int>& nums, int target) {
    auto findLeft = [&]() -> int {
        int left = 0, right = nums.size() - 1, result = -1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) {
                result = mid;
                right = mid - 1;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return result;
    };

    auto findRight = [&]() -> int {
        int left = 0, right = nums.size() - 1, result = -1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) {
                result = mid;
                left = mid + 1;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return result;
    };

    return {findLeft(), findRight()};
}`,
      explanation: `C++ implementation using lambda functions for the two searches.

This is equivalent to using std::lower_bound and std::upper_bound:
- lower_bound finds the first element >= target
- upper_bound finds the first element > target
- The range is [lower_bound, upper_bound - 1]

But implementing manually gives more control and understanding.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[] searchRange(int[] nums, int target) {
    return new int[]{findLeft(nums, target), findRight(nums, target)};
}

private int findLeft(int[] nums, int target) {
    int left = 0, right = nums.length - 1, result = -1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] == target) {
            result = mid;
            right = mid - 1;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return result;
}

private int findRight(int[] nums, int target) {
    int left = 0, right = nums.length - 1, result = -1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] == target) {
            result = mid;
            left = mid + 1;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return result;
}`,
      explanation: `Java version with helper methods.

Time complexity: O(log n) for each binary search, O(log n) total.

The algorithm handles edge cases:
- Empty array: both searches return -1
- Single occurrence: both searches return the same index
- Target not found: both return -1`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [5,7,7,8,8,10], target = 8. Find left boundary first.',
      state: { array: '[5,7,7,8,8,10]', target: '8', search: 'left' },
    },
    {
      step: 2,
      description: 'findLeft: left=0, right=5. mid=2, nums[2]=7 < 8. left = 3.',
      state: { left: '3', right: '5', mid: '2' },
    },
    {
      step: 3,
      description: 'mid=4, nums[4]=8 == 8. result = 4. Keep searching left: right = 3.',
      state: { left: '3', right: '3', result: '4' },
    },
    {
      step: 4,
      description: 'mid=3, nums[3]=8 == 8. result = 3. right = 2. left > right, stop.',
      state: { left: '3', right: '2', result: '3' },
    },
    {
      step: 5,
      description: 'findRight: similar process. Found result = 4.',
      state: { search: 'right', result: '4' },
    },
    {
      step: 6,
      description: 'Return [3, 4].',
      state: { result: '[3, 4]' },
    },
  ],
};
