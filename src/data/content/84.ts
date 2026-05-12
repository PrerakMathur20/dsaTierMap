import type { ProblemContent } from '../types';

export const content84: ProblemContent = {
  statement: `There are some spherical balloons taped onto a flat wall that represents the XY-plane. The balloons are represented as a 2D integer array points where points[i] = [xstart, xend] denotes a balloon whose horizontal diameter stretches between xstart and xend. You do not know the exact y-coordinates of the balloons. Arrows can be shot up directly vertically (in the positive y direction) from different points along the x-axis. A balloon with xstart and xend is burst by an arrow shot at x if xstart <= x <= xend. There is no limit to the number of arrows that can be shot. A shot arrow keeps traveling up infinitely, bursting any balloons in its path. Given the array points, return the minimum number of arrows that must be shot to burst all balloons.`,

  examples: [
    {
      input: 'points = [[10,16],[2,8],[1,6],[7,12]]',
      output: '2',
      explanation: 'Shoot at x=6 (bursts [2,8] and [1,6]) and x=11 (bursts [10,16] and [7,12]).',
    },
    {
      input: 'points = [[1,2],[3,4],[5,6],[7,8]]',
      output: '4',
      explanation: 'No overlaps. Need one arrow per balloon.',
    },
    {
      input: 'points = [[1,2],[2,3],[3,4],[4,5]]',
      output: '2',
      explanation: 'Shoot at x=2 (bursts [1,2],[2,3]) and x=4 (bursts [3,4],[4,5]).',
    },
  ],

  constraints: [
    '1 <= points.length <= 10^5',
    'points[i].length == 2',
    '-2^31 <= xstart < xend <= 2^31 - 1',
  ],

  hints: [
    'This is similar to non-overlapping intervals.',
    'Sort balloons by end position.',
    'Shoot arrow at rightmost position of first balloon.',
    'Skip all balloons that this arrow bursts.',
    'Count arrows needed.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all possible arrow positions.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Inefficient.',
    },
    {
      name: 'Optimized',
      summary: 'Sort by end, greedily shoot at each group\'s end.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal greedy solution.',
    },
    {
      name: 'Best',
      summary: 'Same greedy approach. Count non-overlapping groups.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def findMinArrowShots(points: list[list[int]]) -> int:
    if not points:
        return 0

    # Sort by end position
    points.sort(key=lambda x: x[1])

    arrows = 1
    arrow_pos = points[0][1]  # Shoot at end of first balloon

    for i in range(1, len(points)):
        if points[i][0] > arrow_pos:
            # Current balloon not hit, need new arrow
            arrows += 1
            arrow_pos = points[i][1]
        # Else: current balloon is hit by existing arrow

    return arrows`,
      explanation: `Greedy approach - shoot at balloon ends.

Key insight: Sort by END position.

Algorithm:
1. Sort balloons by end position
2. Shoot arrow at end of first balloon
3. For each balloon:
   - If start > arrow position: balloon not hit, new arrow needed
   - Shoot at this balloon's end
4. Count total arrows

Why shoot at end (rightmost point)?
- Maximizes chance of hitting subsequent balloons
- A balloon starting before/at arrow_pos is guaranteed hit

This is equivalent to counting "groups" of overlapping balloons.
Each group needs exactly one arrow.

Time: O(n log n) for sorting
Space: O(1) extra`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int findMinArrowShots(vector<vector<int>>& points) {
    if (points.empty()) return 0;

    // Sort by end position (be careful with int overflow)
    sort(points.begin(), points.end(),
         [](const auto& a, const auto& b) { return a[1] < b[1]; });

    int arrows = 1;
    int arrowPos = points[0][1];

    for (int i = 1; i < points.size(); i++) {
        if (points[i][0] > arrowPos) {
            arrows++;
            arrowPos = points[i][1];
        }
    }

    return arrows;
}`,
      explanation: `C++ implementation.

Important: Use < comparison in sort, not subtraction.
- Points can be INT_MIN to INT_MAX
- a[1] - b[1] can overflow!
- Always use a[1] < b[1] for comparison

This problem is equivalent to:
"Find minimum number of points to cover all intervals"

Connection to other problems:
- Non-overlapping intervals: count max non-overlapping
- This problem: count groups (1 group = 1 arrow)
- Both use sort-by-end greedy strategy`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int findMinArrowShots(int[][] points) {
    if (points.length == 0) return 0;

    // Sort by end position (handle int overflow)
    Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1]));

    int arrows = 1;
    int arrowPos = points[0][1];

    for (int i = 1; i < points.length; i++) {
        if (points[i][0] > arrowPos) {
            arrows++;
            arrowPos = points[i][1];
        }
    }

    return arrows;
}`,
      explanation: `Java implementation with Integer.compare.

Note: Arrays.sort with (a, b) -> a[1] - b[1] can overflow!
Use Integer.compare(a[1], b[1]) instead.

Why this greedy is optimal:
- Each arrow bursts a maximal set of overlapping balloons
- Shooting at end of "leftmost-ending" balloon maximizes coverage
- Any other strategy uses >= arrows

Edge cases:
- Single balloon: 1 arrow
- All overlapping: 1 arrow
- No overlapping: n arrows
- Touching at point (e.g., [1,2],[2,3]): same arrow works`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'points = [[10,16],[2,8],[1,6],[7,12]]. Sort by end.',
      state: { sorted: '[[1,6],[2,8],[7,12],[10,16]]' },
    },
    {
      step: 2,
      description: 'Shoot at x=6 (end of [1,6]). arrows=1.',
      state: { arrowPos: '6', arrows: '1' },
    },
    {
      step: 3,
      description: '[2,8]: start=2 <= 6. Hit by arrow at 6.',
      state: { hit: '[2,8]', arrows: '1' },
    },
    {
      step: 4,
      description: '[7,12]: start=7 > 6. Need new arrow at 12. arrows=2.',
      state: { arrowPos: '12', arrows: '2' },
    },
    {
      step: 5,
      description: '[10,16]: start=10 <= 12. Hit by arrow at 12.',
      state: { hit: '[10,16]', arrows: '2' },
    },
    {
      step: 6,
      description: 'Done. Return 2 arrows.',
      state: { result: '2' },
    },
  ],
};
