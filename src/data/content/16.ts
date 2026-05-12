import type { ProblemContent } from '../types';

export const content16: ProblemContent = {
  statement: `Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number. Return the indices of the two numbers (1-indexed) as an integer array of length 2. You may not use the same element twice. The solution must use only constant extra space.`,

  examples: [
    {
      input: 'numbers = [2,7,11,15], target = 9',
      output: '[1,2]',
      explanation: 'numbers[1] + numbers[2] = 2 + 7 = 9. Return [1, 2].',
    },
    {
      input: 'numbers = [2,3,4], target = 6',
      output: '[1,3]',
      explanation: 'numbers[1] + numbers[3] = 2 + 4 = 6. Return [1, 3].',
    },
    {
      input: 'numbers = [-1,0], target = -1',
      output: '[1,2]',
      explanation: '-1 + 0 = -1.',
    },
  ],

  constraints: [
    '2 <= numbers.length <= 3 * 10^4',
    '-1000 <= numbers[i] <= 1000',
    'numbers is sorted in non-decreasing order',
    '-1000 <= target <= 1000',
    'There is exactly one solution',
  ],

  hints: [
    'The array is sorted. How can you use this property?',
    'Use two pointers: one at the beginning, one at the end.',
    'If the sum is too small, move the left pointer right to increase the sum.',
    'If the sum is too big, move the right pointer left to decrease the sum.',
    'Since there is exactly one solution, the pointers will meet at the answer.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all pairs of indices.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Not recommended, ignores the sorted property.',
    },
    {
      name: 'Optimized',
      summary: 'Two pointers from both ends. Adjust based on whether the current sum is less than or greater than target.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution for sorted arrays. Classic two-pointer technique.',
    },
    {
      name: 'Best',
      summary: 'Same two-pointer approach. Alternative: binary search for complement, but two pointers is simpler.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for two-sum in sorted arrays.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def twoSum(numbers: list[int], target: int) -> list[int]:
    left, right = 0, len(numbers) - 1

    while left < right:
        current_sum = numbers[left] + numbers[right]

        if current_sum == target:
            return [left + 1, right + 1]  # 1-indexed
        elif current_sum < target:
            left += 1  # Need larger sum
        else:
            right -= 1  # Need smaller sum

    return []  # Should not reach here if solution exists`,
      explanation: `Two pointers work because the array is sorted.

Start with the smallest (left) and largest (right) elements. Their sum is our first guess.

If sum < target: we need a larger sum. Moving left pointer right increases the smaller number, increasing the sum.

If sum > target: we need a smaller sum. Moving right pointer left decreases the larger number, decreasing the sum.

If sum == target: we found our answer.

This works because we never need to revisit a position. Once we move past an element, it cannot be part of the solution with our current other pointer.

Note: return 1-indexed values as required by the problem.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<int> twoSum(vector<int>& numbers, int target) {
    int left = 0, right = numbers.size() - 1;

    while (left < right) {
        int sum = numbers[left] + numbers[right];

        if (sum == target) {
            return {left + 1, right + 1};  // 1-indexed
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    return {};  // Should not reach here
}`,
      explanation: `C++ implementation with the same two-pointer logic.

The sorted property guarantees that:
- Moving left pointer right will never decrease the sum
- Moving right pointer left will never increase the sum

This monotonic property ensures we will find the solution in one pass.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[] twoSum(int[] numbers, int target) {
    int left = 0, right = numbers.length - 1;

    while (left < right) {
        int sum = numbers[left] + numbers[right];

        if (sum == target) {
            return new int[]{left + 1, right + 1};  // 1-indexed
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    return new int[]{};  // Should not reach here
}`,
      explanation: `Java version of the two-pointer approach.

The algorithm is optimal because:
1. O(1) space - only two pointers
2. O(n) time - each element is visited at most once
3. Guaranteed to find the solution if it exists

The problem states exactly one solution exists, so we don't need to handle no-solution cases.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'numbers = [2,7,11,15], target = 9. left = 0, right = 3.',
      state: { left: '0', right: '3', sum: '-' },
    },
    {
      step: 2,
      description: 'sum = numbers[0] + numbers[3] = 2 + 15 = 17 > 9. Move right to 2.',
      state: { left: '0', right: '2', sum: '17 > target' },
    },
    {
      step: 3,
      description: 'sum = numbers[0] + numbers[2] = 2 + 11 = 13 > 9. Move right to 1.',
      state: { left: '0', right: '1', sum: '13 > target' },
    },
    {
      step: 4,
      description: 'sum = numbers[0] + numbers[1] = 2 + 7 = 9 == target. Found!',
      state: { left: '0', right: '1', sum: '9 == target' },
    },
    {
      step: 5,
      description: 'Return [left+1, right+1] = [1, 2] (1-indexed).',
      state: { result: '[1, 2]' },
    },
  ],
};
