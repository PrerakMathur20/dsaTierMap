import type { ProblemContent } from '../types';

export const content25: ProblemContent = {
  statement: `Given a sorted array that has been rotated at some unknown pivot, and a target value, return the index of target if it is in the array, or -1 if it is not. You must write an algorithm with O(log n) runtime complexity. The array was originally sorted in ascending order before being rotated.`,

  examples: [
    {
      input: 'nums = [4,5,6,7,0,1,2], target = 0',
      output: '4',
      explanation: 'The array was [0,1,2,4,5,6,7] rotated at index 4. Target 0 is at index 4.',
    },
    {
      input: 'nums = [4,5,6,7,0,1,2], target = 3',
      output: '-1',
      explanation: 'Target 3 is not in the array.',
    },
    {
      input: 'nums = [1], target = 0',
      output: '-1',
      explanation: 'Single element array, target not found.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 5000',
    '-10^4 <= nums[i] <= 10^4',
    'All values of nums are unique',
    'nums was sorted in ascending order before rotation',
    '-10^4 <= target <= 10^4',
  ],

  hints: [
    'In a rotated sorted array, one half is always sorted. Which half?',
    'Compare nums[mid] with nums[left]. If nums[mid] >= nums[left], the left half is sorted.',
    'Once you identify the sorted half, check if the target lies within it.',
    'If target is in the sorted half, search there. Otherwise, search the other half.',
    'This is still binary search - we just need extra logic to decide which half to search.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Linear search through the array.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Not acceptable for this problem - must be O(log n).',
    },
    {
      name: 'Optimized',
      summary: 'Modified binary search. At each step, determine which half is sorted and whether the target lies in that half. Narrow down accordingly.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Standard pattern for rotated array problems.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Alternative: find the rotation point first, then binary search the appropriate half. But single-pass is cleaner.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard interview solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1

    while left <= right:
        mid = (left + right) // 2

        if nums[mid] == target:
            return mid

        # Determine which half is sorted
        if nums[left] <= nums[mid]:
            # Left half is sorted
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:
            # Right half is sorted
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                right = mid - 1

    return -1`,
      explanation: `The key insight: in a rotated sorted array, at least one half is always properly sorted.

For each iteration:
1. If nums[mid] equals target, return mid
2. Determine which half is sorted by comparing nums[left] with nums[mid]
3. If left half is sorted (nums[left] <= nums[mid]):
   - Check if target is in range [nums[left], nums[mid])
   - If yes, search left half; otherwise, search right half
4. If right half is sorted:
   - Check if target is in range (nums[mid], nums[right]]
   - If yes, search right half; otherwise, search left half

We use <= for nums[left] <= nums[mid] to handle the case where left == mid (small arrays).`,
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
        }

        // Determine which half is sorted
        if (nums[left] <= nums[mid]) {
            // Left half is sorted
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half is sorted
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }

    return -1;
}`,
      explanation: `C++ implementation using left + (right - left) / 2 to avoid integer overflow.

The logic is identical: identify the sorted half, check if target is in that half, and narrow the search accordingly.

Each iteration eliminates half the remaining elements, giving O(log n) time.`,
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
        }

        // Determine which half is sorted
        if (nums[left] <= nums[mid]) {
            // Left half is sorted
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half is sorted
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }

    return -1;
}`,
      explanation: `Java version with the same modified binary search logic.

Important boundary checks:
- nums[left] <= target < nums[mid] for left sorted half
- nums[mid] < target <= nums[right] for right sorted half

These strict inequalities ensure we don't include the mid element in the range check (we already checked if nums[mid] == target).`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [4,5,6,7,0,1,2], target = 0. left = 0, right = 6.',
      state: { left: '0', right: '6', target: '0' },
    },
    {
      step: 2,
      description: 'mid = 3, nums[3] = 7. Not target. nums[0]=4 <= nums[3]=7, so left half [4,5,6,7] is sorted.',
      state: { left: '0', right: '6', mid: '3', sorted: 'left half [4,5,6,7]' },
    },
    {
      step: 3,
      description: 'Is target 0 in [4,7)? No (0 < 4). Search right half: left = 4.',
      state: { left: '4', right: '6', mid: '-' },
    },
    {
      step: 4,
      description: 'mid = 5, nums[5] = 1. Not target. nums[4]=0 <= nums[5]=1, so left half [0,1] is sorted.',
      state: { left: '4', right: '6', mid: '5', sorted: 'left half [0,1]' },
    },
    {
      step: 5,
      description: 'Is target 0 in [0,1)? Yes! Search left half: right = 4.',
      state: { left: '4', right: '4', mid: '-' },
    },
    {
      step: 6,
      description: 'mid = 4, nums[4] = 0. Found target! Return 4.',
      state: { left: '4', right: '4', mid: '4', result: '4' },
    },
  ],
};
