import type { ProblemContent } from '../types';

export const content26: ProblemContent = {
  statement: `Given a sorted rotated array of unique elements, find the minimum element. The array was originally sorted in ascending order, then rotated between 1 and n times. For example, [0,1,2,4,5,6,7] might become [4,5,6,7,0,1,2] after rotating 4 times.`,

  examples: [
    {
      input: 'nums = [3,4,5,1,2]',
      output: '1',
      explanation: 'The original array was [1,2,3,4,5] rotated 3 times.',
    },
    {
      input: 'nums = [4,5,6,7,0,1,2]',
      output: '0',
      explanation: 'The original array was [0,1,2,4,5,6,7] rotated 4 times.',
    },
    {
      input: 'nums = [11,13,15,17]',
      output: '11',
      explanation: 'Not rotated (or rotated n times). Minimum is at index 0.',
    },
  ],

  constraints: [
    'n == nums.length',
    '1 <= n <= 5000',
    '-5000 <= nums[i] <= 5000',
    'All values are unique',
    'nums was sorted and rotated between 1 and n times',
  ],

  hints: [
    'The minimum element is the only element smaller than its predecessor.',
    'Use binary search. Compare the middle element with the rightmost element.',
    'If nums[mid] > nums[right], the minimum is in the right half.',
    'If nums[mid] <= nums[right], the minimum is in the left half (including mid).',
    'The search space shrinks until left == right, which points to the minimum.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Linear scan to find the minimum.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple but doesn\'t use the sorted property.',
    },
    {
      name: 'Optimized',
      summary: 'Binary search comparing mid with right boundary. The unsorted half contains the minimum.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution for rotated sorted arrays.',
    },
    {
      name: 'Best',
      summary: 'Same binary search approach. This finds the rotation point efficiently.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard approach for finding minimum in rotated sorted array.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def findMin(nums: list[int]) -> int:
    left, right = 0, len(nums) - 1

    while left < right:
        mid = left + (right - left) // 2

        if nums[mid] > nums[right]:
            # Minimum is in right half (not including mid)
            left = mid + 1
        else:
            # Minimum is in left half (including mid)
            right = mid

    return nums[left]`,
      explanation: `Key insight: in a rotated sorted array, comparing nums[mid] with nums[right] tells us which half contains the minimum.

If nums[mid] > nums[right]: the array is "broken" between mid and right, so the minimum is in (mid, right].

If nums[mid] <= nums[right]: the right half is properly sorted, so the minimum is in [left, mid].

We use right = mid (not mid - 1) because mid itself could be the minimum.

The loop terminates when left == right, pointing to the minimum element.

Note: we compare with nums[right], not nums[left], because it correctly handles the non-rotated case.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int findMin(vector<int>& nums) {
    int left = 0, right = nums.size() - 1;

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] > nums[right]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    return nums[left];
}`,
      explanation: `C++ implementation of the binary search.

The algorithm works by identifying which half of the array is properly sorted:
- If the left half is unsorted (nums[mid] > nums[right]), minimum is in the right half
- If the right half is sorted, minimum could be mid or in the left half

This is similar to finding the "pivot" or rotation point in the array.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int findMin(int[] nums) {
    int left = 0, right = nums.length - 1;

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] > nums[right]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    return nums[left];
}`,
      explanation: `Java version with the same logic.

Edge cases handled:
- Array not rotated: nums[mid] <= nums[right] always, we keep shrinking from right until left == 0
- Array rotated once: minimum is at index n-1, found when left meets right there
- Single element: left == right immediately, return nums[0]`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [4,5,6,7,0,1,2]. left = 0, right = 6.',
      state: { left: '0', right: '6', array: '[4,5,6,7,0,1,2]' },
    },
    {
      step: 2,
      description: 'mid = 3. nums[3]=7 > nums[6]=2. Minimum in right half. left = 4.',
      state: { left: '4', right: '6', mid: '3', compare: '7 > 2' },
    },
    {
      step: 3,
      description: 'mid = 5. nums[5]=1 <= nums[6]=2. Minimum in left half (including mid). right = 5.',
      state: { left: '4', right: '5', mid: '5', compare: '1 <= 2' },
    },
    {
      step: 4,
      description: 'mid = 4. nums[4]=0 <= nums[5]=1. right = 4. Now left == right.',
      state: { left: '4', right: '4', mid: '4', compare: '0 <= 1' },
    },
    {
      step: 5,
      description: 'left == right = 4. Return nums[4] = 0.',
      state: { result: '0' },
    },
  ],
};
