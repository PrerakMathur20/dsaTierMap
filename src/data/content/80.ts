import type { ProblemContent } from '../types';

export const content80: ProblemContent = {
  statement: `Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.`,

  examples: [
    {
      input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]',
      output: '[[1,6],[8,10],[15,18]]',
      explanation: '[1,3] and [2,6] overlap, merge to [1,6].',
    },
    {
      input: 'intervals = [[1,4],[4,5]]',
      output: '[[1,5]]',
      explanation: '[1,4] and [4,5] touch at 4, considered overlapping.',
    },
  ],

  constraints: [
    '1 <= intervals.length <= 10^4',
    'intervals[i].length == 2',
    '0 <= starti <= endi <= 10^4',
  ],

  hints: [
    'Sort intervals by start time.',
    'Two intervals overlap if first.end >= second.start.',
    'When merging, take max of both end times.',
    'Process intervals one by one, extending or adding.',
    'Sorting ensures we only compare adjacent intervals.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Compare every pair, merge overlapping ones.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Conceptually simple but inefficient.',
    },
    {
      name: 'Optimized',
      summary: 'Sort by start, then linear scan merging overlaps.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard optimal approach.',
    },
    {
      name: 'Best',
      summary: 'Same sorting approach. Sorting dominates complexity.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Cannot do better than O(n log n) due to sorting.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    if not intervals:
        return []

    # Sort by start time
    intervals.sort(key=lambda x: x[0])

    result = [intervals[0]]

    for i in range(1, len(intervals)):
        current = intervals[i]
        last = result[-1]

        if current[0] <= last[1]:
            # Overlapping - merge by extending end
            last[1] = max(last[1], current[1])
        else:
            # Non-overlapping - add new interval
            result.append(current)

    return result`,
      explanation: `Sort and merge approach.

Key insight: After sorting by start time, we only need to compare
each interval with the last merged interval.

Overlap condition: current.start <= last.end
- If true: extend last.end = max(last.end, current.end)
- If false: add current as new interval

Why max(last.end, current.end)?
- current might be fully contained in last
- Example: [1,10] and [2,5] -> [1,10], not [1,5]

Time: O(n log n) for sorting
Space: O(n) for result (O(log n) for sort in Python)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    if (intervals.empty()) return {};

    sort(intervals.begin(), intervals.end());

    vector<vector<int>> result;
    result.push_back(intervals[0]);

    for (int i = 1; i < intervals.size(); i++) {
        if (intervals[i][0] <= result.back()[1]) {
            // Merge
            result.back()[1] = max(result.back()[1], intervals[i][1]);
        } else {
            // Add new
            result.push_back(intervals[i]);
        }
    }

    return result;
}`,
      explanation: `C++ implementation using vector.

Default sort compares vectors lexicographically,
which sorts by first element, then second - exactly what we need.

Common variations:
1. Sort by end time instead - doesn't work well for merge
2. In-place merge - possible but tricky with deletions
3. Count of merged intervals - just return result.size()

This is a fundamental interval problem that appears in:
- Calendar scheduling
- Time range consolidation
- Memory allocation`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[][] merge(int[][] intervals) {
    if (intervals.length == 0) return new int[0][];

    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

    List<int[]> result = new ArrayList<>();
    result.add(intervals[0]);

    for (int i = 1; i < intervals.length; i++) {
        int[] last = result.get(result.size() - 1);
        int[] current = intervals[i];

        if (current[0] <= last[1]) {
            last[1] = Math.max(last[1], current[1]);
        } else {
            result.add(current);
        }
    }

    return result.toArray(new int[result.size()][]);
}`,
      explanation: `Java implementation with ArrayList.

Edge cases to consider:
- Empty input: return empty array
- Single interval: return as is
- All overlapping: return single merged interval
- No overlapping: return all original intervals

Pattern recognition:
- Sort + linear scan is common for interval problems
- Always think about what to sort by (start vs end)
- Consider whether touching endpoints count as overlap`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'intervals = [[1,3],[2,6],[8,10],[15,18]]. Sort (already sorted).',
      state: { intervals: '[[1,3],[2,6],[8,10],[15,18]]' },
    },
    {
      step: 2,
      description: 'Start with [1,3] in result.',
      state: { result: '[[1,3]]' },
    },
    {
      step: 3,
      description: 'Process [2,6]. 2 <= 3? Yes. Merge: [1, max(3,6)] = [1,6].',
      state: { result: '[[1,6]]' },
    },
    {
      step: 4,
      description: 'Process [8,10]. 8 <= 6? No. Add [8,10].',
      state: { result: '[[1,6],[8,10]]' },
    },
    {
      step: 5,
      description: 'Process [15,18]. 15 <= 10? No. Add [15,18].',
      state: { result: '[[1,6],[8,10],[15,18]]' },
    },
  ],
};
