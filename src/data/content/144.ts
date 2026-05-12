import type { ProblemContent } from '../types';

export const content144: ProblemContent = {
  statement: `There are n children standing in a line. Each child is assigned a rating value given in the integer array ratings. You are giving candies to these children subjected to the following requirements: Each child must have at least one candy. Children with a higher rating get more candies than their neighbors. Return the minimum number of candies you need to have to distribute the candies to the children.`,

  examples: [
    {
      input: 'ratings = [1,0,2]',
      output: '5',
      explanation: 'Candies: [2,1,2]. Child 0 > child 1, child 2 > child 1.',
    },
    {
      input: 'ratings = [1,2,2]',
      output: '4',
      explanation: 'Candies: [1,2,1]. Child 1 > child 0, child 2 = child 1 so no constraint.',
    },
  ],

  constraints: [
    'n == ratings.length',
    '1 <= n <= 2 * 10^4',
    '0 <= ratings[i] <= 2 * 10^4',
  ],

  hints: [
    'Two passes: left-to-right and right-to-left.',
    'Left pass: if rating[i] > rating[i-1], give more candy.',
    'Right pass: if rating[i] > rating[i+1], ensure more candy.',
    'Take max of both passes for each child.',
    'Or use O(1) space with peaks and valleys.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Iterate until no changes needed.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Two passes: left-to-right, right-to-left.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
    {
      name: 'Best',
      summary: 'Single pass tracking slopes.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal space.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def candy(ratings: list[int]) -> int:
    n = len(ratings)
    candies = [1] * n

    # Left to right: handle increasing sequences
    for i in range(1, n):
        if ratings[i] > ratings[i - 1]:
            candies[i] = candies[i - 1] + 1

    # Right to left: handle decreasing sequences
    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1]:
            candies[i] = max(candies[i], candies[i + 1] + 1)

    return sum(candies)`,
      explanation: `Two-pass greedy solution.

Pass 1 (left to right):
- If rating increases, give one more candy
- Ensures left neighbor constraint

Pass 2 (right to left):
- If rating decreases (from right), might need more
- Take max to satisfy both constraints

Why max in pass 2?
- Pass 1 set candy based on left neighbor
- Pass 2 needs to satisfy right neighbor
- But can't reduce (would violate pass 1)
- So take max of both requirements

Example: [1,0,2]
- Pass 1: [1,1,2] (0>1 false, 2>0 true)
- Pass 2: [2,1,2] (1>0 true, need max(1,2)=2)
- Sum: 5

Time: O(n), Space: O(n)`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def candy(ratings: list[int]) -> int:
    n = len(ratings)
    if n <= 1:
        return n

    candies = 0
    up = 0
    down = 0
    old_slope = 0

    for i in range(1, n):
        if ratings[i] > ratings[i - 1]:
            new_slope = 1
        elif ratings[i] < ratings[i - 1]:
            new_slope = -1
        else:
            new_slope = 0

        if (old_slope > 0 and new_slope == 0) or (old_slope < 0 and new_slope >= 0):
            # End of a peak/valley
            candies += count(up) + count(down) + max(up, down)
            up = 0
            down = 0

        if new_slope > 0:
            up += 1
        elif new_slope < 0:
            down += 1
        else:
            candies += 1

        old_slope = new_slope

    candies += count(up) + count(down) + max(up, down) + 1
    return candies

def count(n):
    return n * (n + 1) // 2`,
      explanation: `O(1) space solution using slope tracking.

Idea: Process peaks and valleys.

Track:
- up: length of increasing run
- down: length of decreasing run
- old_slope: previous direction

At transition points:
- Calculate candies for the peak (up + down + max)
- Reset counters

Arithmetic series formula:
- Increasing run of length n: 1+2+...+n = n(n+1)/2
- Decreasing run same

The peak gets max(up, down) + 1 candies
to satisfy both directions.

More complex but O(1) space.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int candy(vector<int>& ratings) {
    int n = ratings.size();
    vector<int> candies(n, 1);

    // Left to right
    for (int i = 1; i < n; i++) {
        if (ratings[i] > ratings[i - 1])
            candies[i] = candies[i - 1] + 1;
    }

    // Right to left
    for (int i = n - 2; i >= 0; i--) {
        if (ratings[i] > ratings[i + 1])
            candies[i] = max(candies[i], candies[i + 1] + 1);
    }

    return accumulate(candies.begin(), candies.end(), 0);
}`,
      explanation: `Two-pass greedy.

Left pass ensures each child with a higher rating than their left neighbor gets more candy. Right pass does the same for the right neighbor. Taking the max at each position satisfies both constraints simultaneously.

Time: O(n)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int candy(int[] ratings) {
        int n = ratings.length;
        int[] candies = new int[n];
        Arrays.fill(candies, 1);

        // Left to right
        for (int i = 1; i < n; i++) {
            if (ratings[i] > ratings[i - 1]) {
                candies[i] = candies[i - 1] + 1;
            }
        }

        // Right to left
        for (int i = n - 2; i >= 0; i--) {
            if (ratings[i] > ratings[i + 1]) {
                candies[i] = Math.max(candies[i], candies[i + 1] + 1);
            }
        }

        int sum = 0;
        for (int c : candies) {
            sum += c;
        }
        return sum;
    }
}`,
      explanation: `Java two-pass implementation.

This problem demonstrates:
- Bidirectional greedy approach
- Satisfying multiple constraints
- Minimum resource allocation

Key insight: Process constraints independently,
then combine using max.

Similar pattern appears in:
- Trapping Rain Water (bidirectional)
- Product of Array Except Self
- Problems with neighbor dependencies`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'ratings = [1,0,2]. Initialize candies = [1,1,1].',
      state: { candies: '[1,1,1]' },
    },
    {
      step: 2,
      description: 'Left pass: i=1: 0>1? No. i=2: 2>0? Yes, candies[2]=2.',
      state: { candies: '[1,1,2]' },
    },
    {
      step: 3,
      description: 'Right pass: i=1: 0>2? No. i=0: 1>0? Yes, need max(1,2)=2.',
      state: { candies: '[2,1,2]' },
    },
    {
      step: 4,
      description: 'Sum = 2+1+2 = 5.',
      state: { result: '5' },
    },
  ],
};
