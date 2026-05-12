import type { ProblemContent } from '../types';

export const content82: ProblemContent = {
  statement: `Given an array of intervals intervals where intervals[i] = [starti, endi], return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.`,

  examples: [
    {
      input: 'intervals = [[1,2],[2,3],[3,4],[1,3]]',
      output: '1',
      explanation: 'Remove [1,3] then the rest are non-overlapping.',
    },
    {
      input: 'intervals = [[1,2],[1,2],[1,2]]',
      output: '2',
      explanation: 'Remove two [1,2] intervals to keep one.',
    },
    {
      input: 'intervals = [[1,2],[2,3]]',
      output: '0',
      explanation: 'No overlapping intervals.',
    },
  ],

  constraints: [
    '1 <= intervals.length <= 10^5',
    'intervals[i].length == 2',
    '-5 * 10^4 <= starti < endi <= 5 * 10^4',
  ],

  hints: [
    'This is equivalent to finding maximum non-overlapping intervals.',
    'Sort by end time for greedy approach.',
    'Greedily select intervals that end earliest.',
    'Earlier end = more room for future intervals.',
    'Answer = total intervals - max non-overlapping.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all subsets, check which are non-overlapping.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Exponential, only for very small n.',
    },
    {
      name: 'Optimized',
      summary: 'Sort by end time, greedily select non-overlapping.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal greedy approach.',
    },
    {
      name: 'Best',
      summary: 'Same greedy approach. Classic interval scheduling problem.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def eraseOverlapIntervals(intervals: list[list[int]]) -> int:
    if not intervals:
        return 0

    # Sort by end time
    intervals.sort(key=lambda x: x[1])

    count = 1  # Count of non-overlapping intervals
    end = intervals[0][1]  # End of last selected interval

    for i in range(1, len(intervals)):
        if intervals[i][0] >= end:
            # Non-overlapping, select this interval
            count += 1
            end = intervals[i][1]
        # Else: overlapping, skip (implicitly removed)

    return len(intervals) - count`,
      explanation: `Greedy interval scheduling.

Key insight: Sort by END time, not start time.

Why end time? Consider intervals:
[1,10], [2,3], [3,4]

Sort by start: [1,10],[2,3],[3,4] -> pick [1,10], miss 2 intervals
Sort by end: [2,3],[3,4],[1,10] -> pick [2,3],[3,4], keep 2

Selecting interval with earliest end time leaves maximum room
for subsequent intervals.

Greedy proof:
- If optimal doesn't pick earliest-ending interval A
- It picks some B with end_B > end_A
- Replacing B with A can only help (more room for others)

Time: O(n log n) for sorting
Space: O(1) extra (O(log n) for sort)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int eraseOverlapIntervals(vector<vector<int>>& intervals) {
    if (intervals.empty()) return 0;

    // Sort by end time
    sort(intervals.begin(), intervals.end(),
         [](const auto& a, const auto& b) { return a[1] < b[1]; });

    int count = 1;
    int end = intervals[0][1];

    for (int i = 1; i < intervals.size(); i++) {
        if (intervals[i][0] >= end) {
            count++;
            end = intervals[i][1];
        }
    }

    return intervals.size() - count;
}`,
      explanation: `C++ implementation with lambda comparator.

This is the classic "Activity Selection Problem":
- Given activities with start/end times
- Select maximum non-conflicting activities
- Greedy by earliest end time is optimal

Equivalence:
- Remove minimum = Keep maximum non-overlapping
- Answer = n - (max non-overlapping)

Note: [1,2] and [2,3] are NOT overlapping (touching is OK).
The condition is: next.start >= current.end`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int eraseOverlapIntervals(int[][] intervals) {
    if (intervals.length == 0) return 0;

    // Sort by end time
    Arrays.sort(intervals, (a, b) -> a[1] - b[1]);

    int count = 1;
    int end = intervals[0][1];

    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] >= end) {
            count++;
            end = intervals[i][1];
        }
    }

    return intervals.length - count;
}`,
      explanation: `Java implementation.

Alternative: Sort by start, process differently
- When overlap found, keep the one with smaller end
- This also works but slightly more complex logic

Common mistake: Sorting by start time and thinking it works.
Counter-example: [[1,100],[2,3],[3,4]]
- Sort by start: [1,100] selected, removes [2,3],[3,4] -> remove 2
- Sort by end: [2,3],[3,4] selected -> remove 1

Always sort by END for activity selection / interval scheduling.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'intervals = [[1,2],[2,3],[3,4],[1,3]]. Sort by end time.',
      state: { sorted: '[[1,2],[2,3],[1,3],[3,4]]' },
    },
    {
      step: 2,
      description: 'Select [1,2]. count=1, end=2.',
      state: { selected: '[[1,2]]', count: '1', end: '2' },
    },
    {
      step: 3,
      description: '[2,3].start=2 >= 2=end. Select. count=2, end=3.',
      state: { selected: '[[1,2],[2,3]]', count: '2', end: '3' },
    },
    {
      step: 4,
      description: '[1,3].start=1 < 3=end. Skip (remove).',
      state: { selected: '[[1,2],[2,3]]', skipped: '[1,3]' },
    },
    {
      step: 5,
      description: '[3,4].start=3 >= 3=end. Select. count=3.',
      state: { selected: '[[1,2],[2,3],[3,4]]', count: '3' },
    },
    {
      step: 6,
      description: 'Return 4 - 3 = 1 (removed [1,3]).',
      state: { result: '1' },
    },
  ],
};
