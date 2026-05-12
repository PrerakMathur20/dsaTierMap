import type { ProblemContent } from '../types';

export const content81: ProblemContent = {
  statement: `You are given an array of non-overlapping intervals intervals where intervals[i] = [starti, endi] represent the start and the end of the ith interval and intervals is sorted in ascending order by starti. You are also given an interval newInterval = [start, end] that represents the start and end of another interval. Insert newInterval into intervals such that intervals is still sorted in ascending order by starti and intervals still does not have any overlapping intervals (merge overlapping intervals if necessary). Return intervals after the insertion.`,

  examples: [
    {
      input: 'intervals = [[1,3],[6,9]], newInterval = [2,5]',
      output: '[[1,5],[6,9]]',
      explanation: 'newInterval [2,5] overlaps with [1,3]. Merge to [1,5].',
    },
    {
      input: 'intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]',
      output: '[[1,2],[3,10],[12,16]]',
      explanation: '[4,8] overlaps with [3,5], [6,7], [8,10]. All merge to [3,10].',
    },
  ],

  constraints: [
    '0 <= intervals.length <= 10^4',
    'intervals[i].length == 2',
    '0 <= starti <= endi <= 10^5',
    'intervals is sorted by starti in ascending order',
    'newInterval.length == 2',
    '0 <= start <= end <= 10^5',
  ],

  hints: [
    'Three phases: intervals before newInterval, merged interval, intervals after.',
    'Before: intervals ending before newInterval starts.',
    'Merge: intervals overlapping with newInterval.',
    'After: intervals starting after merged interval ends.',
    'No sorting needed - input is already sorted.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Add newInterval, then run merge intervals algorithm.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but ignores sorted property.',
    },
    {
      name: 'Optimized',
      summary: 'Three-phase linear scan: before, merge, after.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution leveraging sorted input.',
    },
    {
      name: 'Best',
      summary: 'Same three-phase approach. Can use binary search for first overlap.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Linear time due to output size.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def insert(intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
    result = []
    i = 0
    n = len(intervals)

    # Phase 1: Add all intervals ending before newInterval starts
    while i < n and intervals[i][1] < newInterval[0]:
        result.append(intervals[i])
        i += 1

    # Phase 2: Merge all overlapping intervals with newInterval
    while i < n and intervals[i][0] <= newInterval[1]:
        newInterval[0] = min(newInterval[0], intervals[i][0])
        newInterval[1] = max(newInterval[1], intervals[i][1])
        i += 1

    result.append(newInterval)

    # Phase 3: Add all remaining intervals
    while i < n:
        result.append(intervals[i])
        i += 1

    return result`,
      explanation: `Three-phase linear scan.

Phase 1: intervals completely before newInterval
- Condition: interval.end < newInterval.start
- These don't overlap, add directly

Phase 2: intervals overlapping with newInterval
- Condition: interval.start <= newInterval.end
- Merge by expanding newInterval:
  - newInterval.start = min(both starts)
  - newInterval.end = max(both ends)

Phase 3: intervals completely after merged interval
- All remaining intervals
- They don't overlap, add directly

Why phase conditions work:
- Phase 1 ends when interval.end >= newInterval.start (might overlap)
- Phase 2 handles overlaps: interval.start <= newInterval.end
- Phase 3: remaining intervals start after newInterval ends

Time: O(n) - single pass
Space: O(n) for result`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {
    vector<vector<int>> result;
    int i = 0, n = intervals.size();

    // Add intervals before newInterval
    while (i < n && intervals[i][1] < newInterval[0]) {
        result.push_back(intervals[i]);
        i++;
    }

    // Merge overlapping intervals
    while (i < n && intervals[i][0] <= newInterval[1]) {
        newInterval[0] = min(newInterval[0], intervals[i][0]);
        newInterval[1] = max(newInterval[1], intervals[i][1]);
        i++;
    }
    result.push_back(newInterval);

    // Add intervals after
    while (i < n) {
        result.push_back(intervals[i]);
        i++;
    }

    return result;
}`,
      explanation: `C++ implementation of three-phase approach.

Key insight: The three phases partition the intervals:
1. [start, end] where end < newInterval.start
2. [start, end] where start <= newInterval.end AND end >= newInterval.start
3. [start, end] where start > newInterval.end

The merged interval spans all of phase 2.

Edge cases:
- Empty intervals: just return [newInterval]
- newInterval before all: add first, then all others
- newInterval after all: add all, then newInterval
- newInterval contains all: return [expanded newInterval]`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[][] insert(int[][] intervals, int[] newInterval) {
    List<int[]> result = new ArrayList<>();
    int i = 0, n = intervals.length;

    // Before
    while (i < n && intervals[i][1] < newInterval[0]) {
        result.add(intervals[i]);
        i++;
    }

    // Merge
    while (i < n && intervals[i][0] <= newInterval[1]) {
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
        i++;
    }
    result.add(newInterval);

    // After
    while (i < n) {
        result.add(intervals[i]);
        i++;
    }

    return result.toArray(new int[result.size()][]);
}`,
      explanation: `Java implementation.

Alternative approach using binary search:
1. Binary search to find first interval that might overlap
2. Binary search to find last interval that might overlap
3. Merge all intervals in that range

This is still O(n) due to copying to result, but reduces comparisons.

This problem tests:
1. Understanding interval overlaps
2. Clean loop conditions
3. Handling edge cases at boundaries`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'intervals = [[1,3],[6,9]], newInterval = [2,5].',
      state: { i: '0', newInterval: '[2,5]' },
    },
    {
      step: 2,
      description: 'Phase 1: [1,3].end=3 >= 2=newInterval.start. Phase 1 done.',
      state: { result: '[]', i: '0' },
    },
    {
      step: 3,
      description: 'Phase 2: [1,3].start=1 <= 5=newInterval.end. Merge.',
      state: { newInterval: '[min(2,1), max(5,3)] = [1,5]', i: '1' },
    },
    {
      step: 4,
      description: '[6,9].start=6 > 5=newInterval.end. Phase 2 done. Add [1,5].',
      state: { result: '[[1,5]]', i: '1' },
    },
    {
      step: 5,
      description: 'Phase 3: Add remaining [6,9].',
      state: { result: '[[1,5],[6,9]]' },
    },
  ],
};
