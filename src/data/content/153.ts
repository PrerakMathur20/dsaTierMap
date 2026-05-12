import type { ProblemContent } from '../types';

export const content153: ProblemContent = {
  statement: `Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.`,

  examples: [
    {
      input: 'nums = [1,2,3,4,5,6,7], k = 3',
      output: '[5,6,7,1,2,3,4]',
      explanation: 'Rotate right by 3: [7,1,2,3,4,5,6] -> [6,7,1,2,3,4,5] -> [5,6,7,1,2,3,4].',
    },
    {
      input: 'nums = [-1,-100,3,99], k = 2',
      output: '[3,99,-1,-100]',
      explanation: 'Rotate right by 2 positions.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^5',
    '-2^31 <= nums[i] <= 2^31 - 1',
    '0 <= k <= 10^5',
  ],

  hints: [
    'k might be larger than n, use k % n.',
    'Brute force: rotate one step k times.',
    'Extra array: copy to rotated position.',
    'Reverse trick: reverse all, reverse first k, reverse rest.',
    'Cyclic replacements also work.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Rotate one position at a time.',
      timeComplexity: 'O(n * k)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple but slow for large k.',
    },
    {
      name: 'Optimized',
      summary: 'Three reverses trick.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal in-place solution.',
    },
    {
      name: 'Best',
      summary: 'Same reverse approach. Clean implementation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def rotate(nums: list[int], k: int) -> None:
    n = len(nums)
    k = k % n  # Handle k > n

    def reverse(start, end):
        while start < end:
            nums[start], nums[end] = nums[end], nums[start]
            start += 1
            end -= 1

    # Three reverses
    reverse(0, n - 1)     # Reverse entire array
    reverse(0, k - 1)     # Reverse first k elements
    reverse(k, n - 1)     # Reverse remaining elements`,
      explanation: `Three reverses trick.

For rotating right by k:
1. Reverse entire array
2. Reverse first k elements
3. Reverse remaining n-k elements

Example: [1,2,3,4,5,6,7], k=3
- Original: [1,2,3,4,5,6,7]
- Reverse all: [7,6,5,4,3,2,1]
- Reverse [0,2]: [5,6,7,4,3,2,1]
- Reverse [3,6]: [5,6,7,1,2,3,4]

Why it works:
- Reverse all puts last k at front (reversed)
- Reverse first k corrects their order
- Reverse rest corrects their order

Time: O(n), Space: O(1)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def rotate(nums: list[int], k: int) -> None:
    n = len(nums)
    k = k % n

    # Extra array approach
    rotated = [0] * n
    for i in range(n):
        rotated[(i + k) % n] = nums[i]

    # Copy back
    nums[:] = rotated

# Alternative: cyclic replacements
def rotate(nums: list[int], k: int) -> None:
    n = len(nums)
    k = k % n
    count = 0  # Elements placed

    start = 0
    while count < n:
        current = start
        prev = nums[start]

        while True:
            next_idx = (current + k) % n
            nums[next_idx], prev = prev, nums[next_idx]
            current = next_idx
            count += 1

            if start == current:
                break

        start += 1`,
      explanation: `Extra array and cyclic replacement approaches.

Extra array:
- Position i goes to (i + k) % n
- Copy back to original array
- Simple but uses O(n) space

Cyclic replacements:
- Move elements in cycles
- Each element visits its destination
- GCD(n, k) cycles needed
- O(1) space but more complex

The reverse approach is cleaner.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

void rotate(vector<int>& nums, int k) {
    int n = nums.size();
    k %= n;
    reverse(nums.begin(), nums.end());
    reverse(nums.begin(), nums.begin() + k);
    reverse(nums.begin() + k, nums.end());
}`,
      explanation: `Three reverses trick for in-place rotation.

1. Reverse entire array.
2. Reverse first k elements.
3. Reverse remaining n-k elements.

Example: [1,2,3,4,5,6,7], k=3
- Reverse all:   [7,6,5,4,3,2,1]
- Reverse [0,2]: [5,6,7,4,3,2,1]
- Reverse [3,6]: [5,6,7,1,2,3,4]

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public void rotate(int[] nums, int k) {
        int n = nums.length;
        k = k % n;

        reverse(nums, 0, n - 1);
        reverse(nums, 0, k - 1);
        reverse(nums, k, n - 1);
    }

    private void reverse(int[] nums, int start, int end) {
        while (start < end) {
            int temp = nums[start];
            nums[start] = nums[end];
            nums[end] = temp;
            start++;
            end--;
        }
    }
}`,
      explanation: `Java implementation.

The reverse trick is a classic technique:
- Simple and elegant
- O(1) space
- Easy to remember

This problem tests:
- In-place array manipulation
- Modular arithmetic
- Algorithm design patterns

The reverse approach shows that
sometimes counter-intuitive methods
give the cleanest solution.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [1,2,3,4,5,6,7], k = 3. k % 7 = 3.',
      state: { array: '[1,2,3,4,5,6,7]' },
    },
    {
      step: 2,
      description: 'Reverse entire array [0,6].',
      state: { array: '[7,6,5,4,3,2,1]' },
    },
    {
      step: 3,
      description: 'Reverse first k=3 elements [0,2].',
      state: { array: '[5,6,7,4,3,2,1]' },
    },
    {
      step: 4,
      description: 'Reverse remaining [3,6].',
      state: { array: '[5,6,7,1,2,3,4]' },
    },
  ],
};
