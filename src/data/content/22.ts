import type { ProblemContent } from '../types';

export const content22: ProblemContent = {
  statement: `Given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red, white, and blue. The integers 0, 1, and 2 represent red, white, and blue respectively. You must solve this problem without using the library sort function.`,

  examples: [
    {
      input: 'nums = [2,0,2,1,1,0]',
      output: '[0,0,1,1,2,2]',
      explanation: 'After sorting: all 0s (red) first, then 1s (white), then 2s (blue).',
    },
    {
      input: 'nums = [2,0,1]',
      output: '[0,1,2]',
      explanation: 'One of each color, sorted.',
    },
  ],

  constraints: [
    'n == nums.length',
    '1 <= n <= 300',
    'nums[i] is 0, 1, or 2',
  ],

  hints: [
    'This is known as the Dutch National Flag problem.',
    'Use three pointers: low (boundary for 0s), mid (current element), high (boundary for 2s).',
    'Elements before low are all 0s, elements after high are all 2s.',
    'Process elements with mid pointer, swapping to the appropriate region.',
    'Only increment mid when the current element is 1 or after swapping with low.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Count occurrences of 0, 1, 2, then overwrite the array.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple two-pass solution.',
    },
    {
      name: 'Optimized',
      summary: 'Dutch National Flag algorithm with three pointers. Single pass, in-place partitioning.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal one-pass solution. Classic three-way partitioning.',
    },
    {
      name: 'Best',
      summary: 'Same Dutch National Flag approach. This is the standard optimal algorithm.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard for three-way partitioning problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def sortColors(nums: list[int]) -> None:
    low, mid, high = 0, 0, len(nums) - 1

    while mid <= high:
        if nums[mid] == 0:
            # Swap with low region, expand low region
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            # Already in correct position, just move mid
            mid += 1
        else:  # nums[mid] == 2
            # Swap with high region, shrink high region
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
            # Don't increment mid, need to check swapped element`,
      explanation: `Dutch National Flag algorithm partitions the array into three regions:
- [0, low): all 0s (red)
- [low, mid): all 1s (white)
- [mid, high]: unprocessed
- (high, n): all 2s (blue)

For each element at mid:
- If 0: swap with low, increment both (the swapped element from low is either 0 or 1, both safe)
- If 1: leave it, just increment mid
- If 2: swap with high, decrement high (don't increment mid because the swapped element is unknown)

Why not increment mid after swapping with high? The element swapped from high could be 0, 1, or 2, so we need to process it.

Why increment mid after swapping with low? Elements before mid have already been processed, so the swapped element is either 0 or 1.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `void sortColors(vector<int>& nums) {
    int low = 0, mid = 0, high = nums.size() - 1;

    while (mid <= high) {
        if (nums[mid] == 0) {
            swap(nums[low], nums[mid]);
            low++;
            mid++;
        } else if (nums[mid] == 1) {
            mid++;
        } else {  // nums[mid] == 2
            swap(nums[mid], nums[high]);
            high--;
            // Don't increment mid
        }
    }
}`,
      explanation: `C++ implementation using std::swap for clarity.

Invariants maintained:
- All elements in [0, low) are 0
- All elements in [low, mid) are 1
- All elements in (high, n-1] are 2
- Elements in [mid, high] are unprocessed

The loop terminates when mid > high, meaning all elements have been processed.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;

    while (mid <= high) {
        if (nums[mid] == 0) {
            // Swap with low
            int temp = nums[low];
            nums[low] = nums[mid];
            nums[mid] = temp;
            low++;
            mid++;
        } else if (nums[mid] == 1) {
            mid++;
        } else {  // nums[mid] == 2
            // Swap with high
            int temp = nums[mid];
            nums[mid] = nums[high];
            nums[high] = temp;
            high--;
            // Don't increment mid
        }
    }
}`,
      explanation: `Java version with explicit swap logic.

The algorithm makes at most n swaps and processes each element at most twice (once at its original position, once after being swapped).

This is a classic example of in-place partitioning and is used as a subroutine in quicksort variants.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [2,0,2,1,1,0]. low = 0, mid = 0, high = 5.',
      state: { array: '[2,0,2,1,1,0]', low: '0', mid: '0', high: '5' },
    },
    {
      step: 2,
      description: 'nums[mid=0] = 2. Swap with high. nums = [0,0,2,1,1,2]. high = 4. mid stays 0.',
      state: { array: '[0,0,2,1,1,2]', low: '0', mid: '0', high: '4' },
    },
    {
      step: 3,
      description: 'nums[mid=0] = 0. Swap with low (same position). low = 1, mid = 1.',
      state: { array: '[0,0,2,1,1,2]', low: '1', mid: '1', high: '4' },
    },
    {
      step: 4,
      description: 'nums[mid=1] = 0. Swap with low. low = 2, mid = 2.',
      state: { array: '[0,0,2,1,1,2]', low: '2', mid: '2', high: '4' },
    },
    {
      step: 5,
      description: 'nums[mid=2] = 2. Swap with high. nums = [0,0,1,1,2,2]. high = 3. mid stays 2.',
      state: { array: '[0,0,1,1,2,2]', low: '2', mid: '2', high: '3' },
    },
    {
      step: 6,
      description: 'nums[mid=2] = 1. Just increment mid. mid = 3.',
      state: { array: '[0,0,1,1,2,2]', low: '2', mid: '3', high: '3' },
    },
    {
      step: 7,
      description: 'nums[mid=3] = 1. Just increment mid. mid = 4. Now mid > high, done!',
      state: { array: '[0,0,1,1,2,2]', low: '2', mid: '4', high: '3' },
    },
  ],
};
