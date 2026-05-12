import type { ProblemContent } from '../types';

export const content8: ProblemContent = {
  statement: `Given a binary array nums and an integer k, return the maximum number of consecutive 1's in the array if you can flip at most k 0's to 1's.`,

  examples: [
    {
      input: 'nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2',
      output: '6',
      explanation: 'Flip the 0\'s at indices 5 and 10. The array becomes [1,1,1,0,0,1,1,1,1,1,1]. The longest consecutive 1\'s is 6 (indices 5-10).',
    },
    {
      input: 'nums = [0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], k = 3',
      output: '10',
      explanation: 'Flip 0\'s at indices 4, 5, and 9. Longest consecutive 1\'s is 10.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^5',
    'nums[i] is either 0 or 1',
    '0 <= k <= nums.length',
  ],

  hints: [
    'Think of this as finding the longest subarray with at most k zeros.',
    'Use a sliding window approach. What condition makes the window invalid?',
    'The window is invalid when it contains more than k zeros.',
    'Track the count of zeros in the current window. Shrink when zero count exceeds k.',
    'The window represents a valid segment where all 0s can be flipped. The answer is the maximum window size.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each starting position, extend the window while counting zeros. Stop when more than k zeros are seen.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Only for understanding the problem.',
    },
    {
      name: 'Optimized',
      summary: 'Sliding window tracking zero count. Expand right, shrink left when zeros exceed k. The window always contains at most k zeros.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Simple and efficient.',
    },
    {
      name: 'Best',
      summary: 'Same sliding window, but we can avoid explicit shrinking: when zeros > k, just move left by 1 (same as right movement). This keeps the window size from decreasing, only increasing or staying same.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Slightly cleaner code with same complexity.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def longestOnes(nums: list[int], k: int) -> int:
    left = 0
    zeros = 0
    max_length = 0

    for right in range(len(nums)):
        # Add element to window
        if nums[right] == 0:
            zeros += 1

        # Shrink window while too many zeros
        while zeros > k:
            if nums[left] == 0:
                zeros -= 1
            left += 1

        # Update maximum
        max_length = max(max_length, right - left + 1)

    return max_length`,
      explanation: `We maintain a sliding window that contains at most k zeros (the zeros we'd flip to 1s).

For each position 'right':
1. If nums[right] is 0, increment our zero count
2. While we have more than k zeros, shrink from the left (decrementing zero count if we remove a 0)
3. The current window [left, right] represents a valid segment where flipping at most k zeros gives all 1s
4. Track the maximum window size

The window represents "what if we flipped all the zeros in this range?" If there are at most k zeros, it's a valid flip operation.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int longestOnes(vector<int>& nums, int k) {
    int left = 0;
    int zeros = 0;
    int maxLength = 0;

    for (int right = 0; right < nums.size(); right++) {
        // Add element to window
        if (nums[right] == 0) {
            zeros++;
        }

        // Shrink while too many zeros
        while (zeros > k) {
            if (nums[left] == 0) {
                zeros--;
            }
            left++;
        }

        // Update maximum
        maxLength = max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
      explanation: `C++ implementation with the same logic.

The zeros variable tracks how many 0s are in the current window [left, right].

The invariant: after the while loop, zeros <= k, so the window is always valid.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int longestOnes(int[] nums, int k) {
    int left = 0;
    int zeros = 0;
    int maxLength = 0;

    for (int right = 0; right < nums.length; right++) {
        // Add element to window
        if (nums[right] == 0) {
            zeros++;
        }

        // Shrink while too many zeros
        while (zeros > k) {
            if (nums[left] == 0) {
                zeros--;
            }
            left++;
        }

        // Update maximum
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
      explanation: `Java version with identical logic.

The time complexity is O(n) because each element is added to the window once (when right reaches it) and removed at most once (when left passes it).`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def longestOnes(nums: list[int], k: int) -> int:
    left = 0
    zeros = 0

    for right in range(len(nums)):
        if nums[right] == 0:
            zeros += 1

        # Instead of shrinking to valid, just move left by 1 if invalid
        if zeros > k:
            if nums[left] == 0:
                zeros -= 1
            left += 1

    # Window size at end is the maximum
    return len(nums) - left`,
      explanation: `This version uses an elegant observation: we only care about the MAXIMUM window size.

Instead of shrinking the window until it becomes valid, we just move left by 1 whenever we move right by 1 and the window is invalid. This keeps the window size constant when invalid, and allows it to grow when valid.

The result is that the window size never decreases. It only increases when we add a 1 or when zeros <= k.

At the end, the window size (len(nums) - left) represents the maximum valid window we ever achieved.

This avoids the inner while loop, though the complexity is the same.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Initialize with nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2. left = 0, zeros = 0, max = 0.',
      state: { left: '0', right: '-', zeros: '0', max: '0', window: '[]' },
    },
    {
      step: 2,
      description: 'right = 0,1,2: all 1s. zeros = 0. Window = [1,1,1], max = 3.',
      state: { left: '0', right: '2', zeros: '0', max: '3', window: '[1,1,1]' },
    },
    {
      step: 3,
      description: 'right = 3: nums[3] = 0. zeros = 1. Window = [1,1,1,0], max = 4.',
      state: { left: '0', right: '3', zeros: '1', max: '4', window: '[1,1,1,0]' },
    },
    {
      step: 4,
      description: 'right = 4: nums[4] = 0. zeros = 2. Window = [1,1,1,0,0], max = 5.',
      state: { left: '0', right: '4', zeros: '2', max: '5', window: '[1,1,1,0,0]' },
    },
    {
      step: 5,
      description: 'right = 5: nums[5] = 0. zeros = 3 > k. Shrink! Remove nums[0]=1, left=1. Still 3 zeros.',
      state: { left: '1', right: '5', zeros: '3', max: '5', window: '[1,1,0,0,0] (invalid)' },
    },
    {
      step: 6,
      description: 'Continue shrinking. Remove nums[1]=1, left=2. Still 3 zeros. Remove nums[2]=1, left=3. Still 3.',
      state: { left: '3', right: '5', zeros: '3', max: '5', window: '[0,0,0] (invalid)' },
    },
    {
      step: 7,
      description: 'Remove nums[3]=0, left=4. zeros = 2. Valid! Window = [0,0], max = 5.',
      state: { left: '4', right: '5', zeros: '2', max: '5', window: '[0,0]' },
    },
    {
      step: 8,
      description: 'right = 6,7,8,9: all 1s. Window grows to [0,0,1,1,1,1]. max = 6.',
      state: { left: '4', right: '9', zeros: '2', max: '6', window: '[0,0,1,1,1,1]' },
    },
    {
      step: 9,
      description: 'right = 10: nums[10] = 0. zeros = 3 > k. Shrink: remove 0 at left=4. zeros = 2. Window = [0,1,1,1,1,0], max = 6.',
      state: { left: '5', right: '10', zeros: '2', max: '6', window: '[0,1,1,1,1,0]' },
    },
    {
      step: 10,
      description: 'End of array. Answer = 6 (achieved by flipping zeros at indices 4 and 5, or 5 and 10).',
      state: { left: '5', right: '10', zeros: '2', max: '6', window: '[0,1,1,1,1,0]' },
    },
  ],
};
