import type { ProblemContent } from '../types';

export const content85: ProblemContent = {
  statement: `You are given two lists of closed intervals, firstList and secondList, where firstList[i] = [starti, endi] and secondList[j] = [startj, endj]. Each list of intervals is pairwise disjoint and in sorted order. Return the intersection of these two interval lists. A closed interval [a, b] (with a <= b) denotes the set of real numbers x with a <= x <= b. The intersection of two closed intervals is a set of real numbers that are either empty or represented as a closed interval.`,

  examples: [
    {
      input: 'firstList = [[0,2],[5,10],[13,23],[24,25]], secondList = [[1,5],[8,12],[15,24],[25,26]]',
      output: '[[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]',
      explanation: 'Find overlapping regions between the two lists.',
    },
    {
      input: 'firstList = [[1,3],[5,9]], secondList = []',
      output: '[]',
      explanation: 'Empty list has no intersections.',
    },
  ],

  constraints: [
    '0 <= firstList.length, secondList.length <= 1000',
    'firstList.length + secondList.length >= 1',
    '0 <= starti < endi <= 10^9',
    'endi < starti+1',
    '0 <= startj < endj <= 10^9',
    'endj < startj+1',
  ],

  hints: [
    'Use two pointers, one for each list.',
    'Two intervals intersect if max(starts) <= min(ends).',
    'After checking, advance the pointer with smaller end.',
    'The interval with smaller end can\'t intersect with future intervals of other list.',
    'Linear time solution.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check every pair of intervals.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(min(m, n))',
      whenToUse: 'Simple but doesn\'t leverage sorted property.',
    },
    {
      name: 'Optimized',
      summary: 'Two pointers with intersection check.',
      timeComplexity: 'O(m + n)',
      spaceComplexity: 'O(1) extra',
      whenToUse: 'Optimal solution using sorted property.',
    },
    {
      name: 'Best',
      summary: 'Same two-pointer approach. Linear time.',
      timeComplexity: 'O(m + n)',
      spaceComplexity: 'O(1) extra',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def intervalIntersection(firstList: list[list[int]], secondList: list[list[int]]) -> list[list[int]]:
    result = []
    i, j = 0, 0

    while i < len(firstList) and j < len(secondList):
        a_start, a_end = firstList[i]
        b_start, b_end = secondList[j]

        # Check for intersection
        start = max(a_start, b_start)
        end = min(a_end, b_end)

        if start <= end:
            result.append([start, end])

        # Advance pointer with smaller end
        if a_end < b_end:
            i += 1
        else:
            j += 1

    return result`,
      explanation: `Two-pointer approach for sorted interval lists.

Intersection of [a_start, a_end] and [b_start, b_end]:
- Intersection start = max(a_start, b_start)
- Intersection end = min(a_end, b_end)
- Valid intersection if start <= end

Which pointer to advance?
- Advance the one with smaller END
- Why? That interval can't intersect with any future interval
  from the other list (lists are sorted)

Example:
A: [0,2]  B: [1,5]
Intersection: [max(0,1), min(2,5)] = [1,2]
Advance A (end 2 < end 5)

Time: O(m + n) - each pointer advances at most m+n times
Space: O(1) extra (O(min(m,n)) for output)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<vector<int>> intervalIntersection(vector<vector<int>>& firstList,
                                             vector<vector<int>>& secondList) {
    vector<vector<int>> result;
    int i = 0, j = 0;

    while (i < firstList.size() && j < secondList.size()) {
        int start = max(firstList[i][0], secondList[j][0]);
        int end = min(firstList[i][1], secondList[j][1]);

        if (start <= end) {
            result.push_back({start, end});
        }

        if (firstList[i][1] < secondList[j][1]) {
            i++;
        } else {
            j++;
        }
    }

    return result;
}`,
      explanation: `C++ implementation of two-pointer intersection.

Why this works:
1. Both lists are sorted by start time
2. Within each list, intervals don't overlap
3. The interval that ends first can be "discarded"
   - It won't intersect with later intervals from other list

Visual example:
firstList:  [0,2]     [5,10]
secondList:    [1,5]        [8,12]

Step 1: [0,2] ∩ [1,5] = [1,2], advance first (2 < 5)
Step 2: [5,10] ∩ [1,5] = [5,5], advance second (5 < 10)
Step 3: [5,10] ∩ [8,12] = [8,10], advance first (10 < 12)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[][] intervalIntersection(int[][] firstList, int[][] secondList) {
    List<int[]> result = new ArrayList<>();
    int i = 0, j = 0;

    while (i < firstList.length && j < secondList.length) {
        int start = Math.max(firstList[i][0], secondList[j][0]);
        int end = Math.min(firstList[i][1], secondList[j][1]);

        if (start <= end) {
            result.add(new int[]{start, end});
        }

        if (firstList[i][1] < secondList[j][1]) {
            i++;
        } else {
            j++;
        }
    }

    return result.toArray(new int[result.size()][]);
}`,
      explanation: `Java implementation.

Edge cases:
- Empty list: return empty (no intersections)
- No overlaps: return empty
- Complete overlap: return the contained intervals
- Single-point intersections (e.g., [1,2] ∩ [2,3] = [2,2])

This pattern is useful for:
- Finding common free time slots
- Merging calendar availability
- Computing set intersections on ranges

Time complexity is optimal because:
- Each interval is processed at most once
- We make progress every iteration`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'firstList=[[0,2],[5,10]], secondList=[[1,5],[8,12]]. i=0, j=0.',
      state: { i: '0', j: '0' },
    },
    {
      step: 2,
      description: '[0,2] ∩ [1,5]: start=max(0,1)=1, end=min(2,5)=2. Add [1,2].',
      state: { result: '[[1,2]]', intersection: '[1,2]' },
    },
    {
      step: 3,
      description: '2 < 5, advance i. i=1.',
      state: { i: '1', j: '0' },
    },
    {
      step: 4,
      description: '[5,10] ∩ [1,5]: start=5, end=5. Add [5,5].',
      state: { result: '[[1,2],[5,5]]' },
    },
    {
      step: 5,
      description: '5 < 10, advance j. j=1.',
      state: { i: '1', j: '1' },
    },
    {
      step: 6,
      description: '[5,10] ∩ [8,12]: start=8, end=10. Add [8,10]. Advance i.',
      state: { result: '[[1,2],[5,5],[8,10]]' },
    },
  ],
};
