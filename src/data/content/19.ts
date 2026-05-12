import type { ProblemContent } from '../types';

export const content19: ProblemContent = {
  statement: `Given n non-negative integers representing the heights of vertical lines drawn at positions 0, 1, 2, ..., n-1, find two lines that together with the x-axis form a container that holds the most water. Return the maximum amount of water the container can store. Note that the container cannot be tilted.`,

  examples: [
    {
      input: 'height = [1,8,6,2,5,4,8,3,7]',
      output: '49',
      explanation: 'Lines at indices 1 (height 8) and 8 (height 7) form a container. Area = min(8,7) * (8-1) = 7 * 7 = 49.',
    },
    {
      input: 'height = [1,1]',
      output: '1',
      explanation: 'Area = min(1,1) * (1-0) = 1.',
    },
  ],

  constraints: [
    'n == height.length',
    '2 <= n <= 10^5',
    '0 <= height[i] <= 10^4',
  ],

  hints: [
    'The area is determined by the shorter line and the distance between lines.',
    'Start with the widest container (first and last lines).',
    'To potentially find a larger container, you must find a taller line.',
    'Move the pointer pointing to the shorter line inward. Why? The shorter line limits the area.',
    'Moving the taller line can only decrease or maintain the area (width decreases, height is still limited by the shorter line).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all pairs of lines and compute the area for each.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Only for understanding the problem.',
    },
    {
      name: 'Optimized',
      summary: 'Two pointers from both ends. Always move the pointer at the shorter line inward, since the shorter line is the limiting factor.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Greedy choice to move the shorter line is provably correct.',
    },
    {
      name: 'Best',
      summary: 'Same two-pointer approach. This greedy strategy is optimal.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for container with most water.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maxArea(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    max_water = 0

    while left < right:
        # Calculate current area
        width = right - left
        h = min(height[left], height[right])
        max_water = max(max_water, width * h)

        # Move the pointer at the shorter line
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1

    return max_water`,
      explanation: `The key insight: area = min(height[left], height[right]) * (right - left).

Starting with the widest possible container (left = 0, right = n-1), we try to find containers with larger area.

Why move the shorter line? The current area is limited by the shorter line. If we move the taller line:
- Width decreases by 1
- Height is still limited by the shorter line (or becomes even smaller)
- Area cannot increase

But if we move the shorter line:
- Width decreases by 1
- Height might increase (we might find a taller line)
- Area might increase

So moving the shorter line is the only chance to find a larger area.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int maxArea(vector<int>& height) {
    int left = 0, right = height.size() - 1;
    int maxWater = 0;

    while (left < right) {
        int width = right - left;
        int h = min(height[left], height[right]);
        maxWater = max(maxWater, width * h);

        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }

    return maxWater;
}`,
      explanation: `C++ implementation of the two-pointer approach.

The algorithm visits each position at most once: either left moves past it or right moves past it. This gives O(n) time.

The greedy choice is provably optimal: we never skip a potential maximum because moving the taller line cannot improve the result.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int maxArea(int[] height) {
    int left = 0, right = height.length - 1;
    int maxWater = 0;

    while (left < right) {
        int width = right - left;
        int h = Math.min(height[left], height[right]);
        maxWater = Math.max(maxWater, width * h);

        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }

    return maxWater;
}`,
      explanation: `Java version with the same logic.

Proof of correctness: assume the optimal solution uses lines at indices i and j (i < j). Our algorithm will consider this pair because:
- If left reaches i before right passes j, we'll compute area(i, j)
- If right reaches j before left passes i, we'll compute area(i, j)
- We never move both pointers past i and j without computing their area`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'height = [1,8,6,2,5,4,8,3,7]. left = 0, right = 8. Area = min(1,7) * 8 = 8.',
      state: { left: '0', right: '8', area: '8', max: '8' },
    },
    {
      step: 2,
      description: 'height[0]=1 < height[8]=7. Move left. left = 1, right = 8. Area = min(8,7) * 7 = 49.',
      state: { left: '1', right: '8', area: '49', max: '49' },
    },
    {
      step: 3,
      description: 'height[1]=8 > height[8]=7. Move right. left = 1, right = 7. Area = min(8,3) * 6 = 18.',
      state: { left: '1', right: '7', area: '18', max: '49' },
    },
    {
      step: 4,
      description: 'height[1]=8 > height[7]=3. Move right. left = 1, right = 6. Area = min(8,8) * 5 = 40.',
      state: { left: '1', right: '6', area: '40', max: '49' },
    },
    {
      step: 5,
      description: 'height[1]=8 == height[6]=8. Move left. Continue checking... All remaining areas < 49.',
      state: { left: '2', right: '6', max: '49' },
    },
    {
      step: 6,
      description: 'Pointers meet. Maximum area found = 49.',
      state: { result: '49' },
    },
  ],
};
