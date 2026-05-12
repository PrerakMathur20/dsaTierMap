import type { ProblemContent } from '../types';

export const content20: ProblemContent = {
  statement: `Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.`,

  examples: [
    {
      input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
      output: '6',
      explanation: 'The elevation map traps 6 units of water. Water fills the gaps between taller bars.',
    },
    {
      input: 'height = [4,2,0,3,2,5]',
      output: '9',
      explanation: 'Water is trapped between the bar of height 4 and the bar of height 5.',
    },
  ],

  constraints: [
    'n == height.length',
    '1 <= n <= 2 * 10^4',
    '0 <= height[i] <= 10^5',
  ],

  hints: [
    'Water at any position depends on the minimum of (max height to the left, max height to the right) minus the current height.',
    'Can you precompute the max height to the left and right for each position?',
    'Alternative: use two pointers. The water level is determined by the shorter side.',
    'With two pointers, if left_max < right_max, we know the water at left position is determined by left_max.',
    'Move the pointer on the shorter side inward, updating the max as you go.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each position, find max height to left and right, compute water. Repeat for all positions.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Only for understanding the problem.',
    },
    {
      name: 'Optimized',
      summary: 'Precompute left_max and right_max arrays. Water at position i = min(left_max[i], right_max[i]) - height[i].',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Good solution, easy to understand.',
    },
    {
      name: 'Best',
      summary: 'Two pointers from both ends. Track left_max and right_max. Move the pointer on the smaller side, calculating water as you go.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal. Same time complexity but constant space.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def trap(height: list[int]) -> int:
    n = len(height)
    if n == 0:
        return 0

    # Precompute max heights
    left_max = [0] * n
    right_max = [0] * n

    left_max[0] = height[0]
    for i in range(1, n):
        left_max[i] = max(left_max[i - 1], height[i])

    right_max[n - 1] = height[n - 1]
    for i in range(n - 2, -1, -1):
        right_max[i] = max(right_max[i + 1], height[i])

    # Calculate trapped water
    water = 0
    for i in range(n):
        water += min(left_max[i], right_max[i]) - height[i]

    return water`,
      explanation: `Water at position i is bounded by the shorter of the tallest bars on either side.

First pass: compute left_max[i] = max height from index 0 to i.
Second pass: compute right_max[i] = max height from index i to n-1.

For each position, water trapped = min(left_max[i], right_max[i]) - height[i].

If this value is negative (current bar is taller than one of the bounds), no water is trapped there (but it won't be negative because left_max[i] >= height[i] always).`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def trap(height: list[int]) -> int:
    if not height:
        return 0

    left, right = 0, len(height) - 1
    left_max, right_max = height[left], height[right]
    water = 0

    while left < right:
        if left_max < right_max:
            left += 1
            left_max = max(left_max, height[left])
            water += left_max - height[left]
        else:
            right -= 1
            right_max = max(right_max, height[right])
            water += right_max - height[right]

    return water`,
      explanation: `The two-pointer approach uses a key insight: if left_max < right_max, then the water at the left position is determined solely by left_max (because there exists a taller bar on the right).

We maintain two pointers and track the maximum height seen from each side.

At each step:
1. If left_max < right_max, water at left is bounded by left_max. Move left pointer.
2. Otherwise, water at right is bounded by right_max. Move right pointer.

After moving, update the max and add the water (which is max - current height).

This works because we always process the side with the smaller max first, ensuring the water calculation is correct.`,
    },
    {
      approach: 'Best',
      language: 'C++',
      code: `int trap(vector<int>& height) {
    if (height.empty()) return 0;

    int left = 0, right = height.size() - 1;
    int leftMax = height[left], rightMax = height[right];
    int water = 0;

    while (left < right) {
        if (leftMax < rightMax) {
            left++;
            leftMax = max(leftMax, height[left]);
            water += leftMax - height[left];
        } else {
            right--;
            rightMax = max(rightMax, height[right]);
            water += rightMax - height[right];
        }
    }

    return water;
}`,
      explanation: `C++ two-pointer solution with O(1) space.

The algorithm processes each element exactly once. At any point, either we move left forward or right backward.

The water added is always non-negative because leftMax >= height[left] (we just took the max) and similarly for right.`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public int trap(int[] height) {
    if (height.length == 0) return 0;

    int left = 0, right = height.length - 1;
    int leftMax = height[left], rightMax = height[right];
    int water = 0;

    while (left < right) {
        if (leftMax < rightMax) {
            left++;
            leftMax = Math.max(leftMax, height[left]);
            water += leftMax - height[left];
        } else {
            right--;
            rightMax = Math.max(rightMax, height[right]);
            water += rightMax - height[right];
        }
    }

    return water;
}`,
      explanation: `Java implementation of the two-pointer approach.

The key invariant: when we process position left, we know there exists some position to the right with height >= rightMax. Similarly for position right.

So if leftMax < rightMax, the water at left is definitely bounded by leftMax, not by any bar to the right (since rightMax is already taller than leftMax).`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'height = [4,2,0,3,2,5]. left = 0, right = 5. left_max = 4, right_max = 5. water = 0.',
      state: { left: '0', right: '5', left_max: '4', right_max: '5', water: '0' },
    },
    {
      step: 2,
      description: 'left_max(4) < right_max(5). Move left. left = 1, height[1] = 2. left_max = max(4,2) = 4. water += 4 - 2 = 2.',
      state: { left: '1', right: '5', left_max: '4', right_max: '5', water: '2' },
    },
    {
      step: 3,
      description: 'left_max(4) < right_max(5). Move left. left = 2, height[2] = 0. left_max = 4. water += 4 - 0 = 4. Total = 6.',
      state: { left: '2', right: '5', left_max: '4', right_max: '5', water: '6' },
    },
    {
      step: 4,
      description: 'left_max(4) < right_max(5). Move left. left = 3, height[3] = 3. left_max = 4. water += 4 - 3 = 1. Total = 7.',
      state: { left: '3', right: '5', left_max: '4', right_max: '5', water: '7' },
    },
    {
      step: 5,
      description: 'left_max(4) < right_max(5). Move left. left = 4, height[4] = 2. left_max = 4. water += 4 - 2 = 2. Total = 9.',
      state: { left: '4', right: '5', left_max: '4', right_max: '5', water: '9' },
    },
    {
      step: 6,
      description: 'left = 4, right = 5. left < right is false after next move. Done. Total water = 9.',
      state: { left: '4', right: '5', water: '9' },
    },
  ],
};
