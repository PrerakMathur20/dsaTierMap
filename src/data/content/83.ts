import type { ProblemContent } from '../types';

export const content83: ProblemContent = {
  statement: `Given an array of meeting time intervals intervals where intervals[i] = [starti, endi], return the minimum number of conference rooms required to hold all meetings.`,

  examples: [
    {
      input: 'intervals = [[0,30],[5,10],[15,20]]',
      output: '2',
      explanation: 'Meeting [0,30] needs one room. [5,10] and [15,20] overlap with [0,30] but not each other, so need 2 rooms.',
    },
    {
      input: 'intervals = [[7,10],[2,4]]',
      output: '1',
      explanation: 'The meetings don\'t overlap, one room is enough.',
    },
  ],

  constraints: [
    '1 <= intervals.length <= 10^4',
    '0 <= starti < endi <= 10^6',
  ],

  hints: [
    'Think of this as tracking concurrent meetings at any point.',
    'At each start time, need +1 room. At each end time, free -1 room.',
    'Use sweep line algorithm with sorted events.',
    'Or use min-heap to track earliest ending meeting.',
    'Peak concurrency = minimum rooms needed.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each time point, count overlapping meetings.',
      timeComplexity: 'O(n * max_time)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Only if time range is small.',
    },
    {
      name: 'Optimized',
      summary: 'Sweep line: sort events by time, track concurrent meetings.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Clean and intuitive approach.',
    },
    {
      name: 'Best',
      summary: 'Min-heap of end times. Sort by start, track active meetings.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Heap approach, also optimal.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def minMeetingRooms(intervals: list[list[int]]) -> int:
    events = []

    for start, end in intervals:
        events.append((start, 1))   # Meeting starts: +1 room
        events.append((end, -1))    # Meeting ends: -1 room

    # Sort by time. If same time, end (-1) before start (+1)
    events.sort(key=lambda x: (x[0], x[1]))

    rooms = 0
    max_rooms = 0

    for time, delta in events:
        rooms += delta
        max_rooms = max(max_rooms, rooms)

    return max_rooms`,
      explanation: `Sweep line algorithm.

Key insight: Track events at each time point.
- Meeting start: need +1 room
- Meeting end: free -1 room
- Maximum concurrent meetings = minimum rooms

Why sort end before start at same time?
- If meeting ends at time T and another starts at T
- They can use the same room
- So process end (-1) before start (+1)

Example: [[0,10],[10,20]]
- Events: (0,+1), (10,-1), (10,+1), (20,-1)
- At t=10: process -1 then +1, max stays at 1

Time: O(n log n) for sorting
Space: O(n) for events array`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `import heapq

def minMeetingRooms(intervals: list[list[int]]) -> int:
    if not intervals:
        return 0

    # Sort by start time
    intervals.sort(key=lambda x: x[0])

    # Min-heap of end times (tracks when rooms become free)
    heap = []

    for start, end in intervals:
        # If earliest ending meeting is done, reuse that room
        if heap and heap[0] <= start:
            heapq.heappop(heap)

        # Allocate room for current meeting
        heapq.heappush(heap, end)

    # Heap size = number of rooms in use
    return len(heap)`,
      explanation: `Min-heap approach.

Heap contains end times of ongoing meetings.
- heap[0] = earliest ending meeting

For each meeting (sorted by start):
1. If earliest ending meeting is done (end <= start), reuse room
2. Allocate room for current meeting (push end time)

Heap size represents active rooms at any time.
Final heap size = maximum rooms ever needed.

Why this works:
- Sorted by start ensures we process chronologically
- Heap efficiently finds earliest ending meeting
- Reusing rooms when possible minimizes total

Time: O(n log n) - sorting + heap operations
Space: O(n) for heap`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int minMeetingRooms(vector<vector<int>>& intervals) {
    vector<pair<int,int>> events;

    for (auto& iv : intervals) {
        events.push_back({iv[0], 1});   // start
        events.push_back({iv[1], -1});  // end
    }

    // Sort by time; end (-1) before start (+1) at same time
    sort(events.begin(), events.end(), [](auto& a, auto& b) {
        return a.first == b.first ? a.second < b.second : a.first < b.first;
    });

    int rooms = 0, maxRooms = 0;
    for (auto& [time, delta] : events) {
        rooms += delta;
        maxRooms = max(maxRooms, rooms);
    }

    return maxRooms;
}`,
      explanation: `Sweep line algorithm.

Create +1 events at meeting starts and -1 events at ends.
Sort events by time (ties: end before start so same-time transitions reuse rooms).
Track running sum of concurrent meetings; the peak is the answer.

Time: O(n log n)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int minMeetingRooms(int[][] intervals) {
    int n = intervals.length;
    int[] starts = new int[n];
    int[] ends = new int[n];

    for (int i = 0; i < n; i++) {
        starts[i] = intervals[i][0];
        ends[i] = intervals[i][1];
    }

    Arrays.sort(starts);
    Arrays.sort(ends);

    int rooms = 0, endPtr = 0;

    for (int i = 0; i < n; i++) {
        if (starts[i] < ends[endPtr]) {
            // Meeting starts before earliest ends - need new room
            rooms++;
        } else {
            // Can reuse a room
            endPtr++;
        }
    }

    return rooms;
}`,
      explanation: `Two-pointer approach with separate arrays.

Sort start times and end times separately.

For each start time:
- If start < earliest end: need new room (overlap)
- Else: reuse room (meeting ended), advance endPtr

This implicitly tracks room reuse without explicit assignment.

Why separate sorting works:
- We only care about COUNTS, not which meeting uses which room
- At any start time, we check if ANY room is free
- The earliest ending meeting represents the first free room

This is equivalent to sweep line but more space-efficient
for languages where creating tuples is expensive.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'intervals = [[0,30],[5,10],[15,20]]. Create events.',
      state: { events: '[(0,+1),(5,+1),(10,-1),(15,+1),(20,-1),(30,-1)]' },
    },
    {
      step: 2,
      description: 'Sort events. Process (0,+1). rooms=1, max=1.',
      state: { rooms: '1', maxRooms: '1' },
    },
    {
      step: 3,
      description: 'Process (5,+1). rooms=2, max=2.',
      state: { rooms: '2', maxRooms: '2' },
    },
    {
      step: 4,
      description: 'Process (10,-1). rooms=1.',
      state: { rooms: '1', maxRooms: '2' },
    },
    {
      step: 5,
      description: 'Process (15,+1). rooms=2.',
      state: { rooms: '2', maxRooms: '2' },
    },
    {
      step: 6,
      description: 'Process (20,-1). rooms=1. Process (30,-1). rooms=0.',
      state: { rooms: '0', maxRooms: '2', result: '2' },
    },
  ],
};
