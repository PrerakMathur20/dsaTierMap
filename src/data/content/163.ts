import type { ProblemContent } from '../types';

export const content163: ProblemContent = {
  statement: `Given arrival and departure times of all trains at a railway station, find the minimum number of platforms required at the station so that no train has to wait. All times are given in 24-hour format.`,

  examples: [
    {
      input: 'arrivals = [900, 940, 950, 1100, 1500, 1800], departures = [910, 1200, 1120, 1130, 1900, 2000]',
      output: '3',
      explanation: 'At time 1100, trains arrived at 900, 940, 950 overlap with train at 1100.',
    },
    {
      input: 'arrivals = [900, 1100, 1235], departures = [1000, 1200, 1240]',
      output: '1',
      explanation: 'No overlap, one platform suffices.',
    },
  ],

  constraints: [
    '1 <= n <= 1000',
    '0 <= arrivals[i], departures[i] <= 2359',
    'arrivals[i] <= departures[i]',
  ],

  hints: [
    'Sort both arrivals and departures.',
    'Use two pointers to simulate events.',
    'Arrival: need one more platform.',
    'Departure: free one platform.',
    'Track maximum platforms needed.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check each time point for overlaps.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Sort and two-pointer sweep.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same two-pointer approach.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def findPlatforms(arrivals: list[int], departures: list[int]) -> int:
    arrivals.sort()
    departures.sort()

    platforms = 0
    max_platforms = 0
    i = 0  # Arrival pointer
    j = 0  # Departure pointer

    while i < len(arrivals):
        if arrivals[i] <= departures[j]:
            # Train arrives before/when another departs
            platforms += 1
            max_platforms = max(max_platforms, platforms)
            i += 1
        else:
            # Train departs
            platforms -= 1
            j += 1

    return max_platforms`,
      explanation: `Two-pointer sweep line algorithm.

Sort both arrays independently.
Use two pointers to process events chronologically.

At each step:
- If next event is arrival (arr[i] <= dep[j]):
  - Need one more platform
  - Increment arrival pointer
- Else (next is departure):
  - Free one platform
  - Increment departure pointer

Why arr[i] <= dep[j] (not <)?
- If arrival equals departure, count as new platform needed
- Train leaving and arriving at same time use different platforms

Example:
arrivals = [900, 940, 950, 1100]
departures = [910, 1120, 1130, 1200]

Sorted same. Sweep:
- 900 <= 910: platforms=1, i=1
- 940 <= 910? No, 910 < 940: platforms=0, j=1
- Actually 940 <= 1120: platforms=1, i=2
...

Time: O(n log n), Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def findPlatforms(arrivals: list[int], departures: list[int]) -> int:
    # Alternative: event-based approach
    events = []

    for arr in arrivals:
        events.append((arr, 1))   # +1 for arrival

    for dep in departures:
        events.append((dep + 0.5, -1))  # -1 for departure (slightly after)

    events.sort()

    platforms = 0
    max_platforms = 0

    for time, delta in events:
        platforms += delta
        max_platforms = max(max_platforms, platforms)

    return max_platforms`,
      explanation: `Event-based sweep line.

Create events:
- Arrival: +1 at time arr
- Departure: -1 at time dep + epsilon

Sort events by time.
Process in order, tracking current platforms.

Adding small epsilon ensures:
- Arrival before departure at same time
- Matches problem semantics

Both approaches are equivalent but
event-based generalizes better to
other interval problems.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int findPlatforms(vector<int>& arrivals, vector<int>& departures) {
    sort(arrivals.begin(), arrivals.end());
    sort(departures.begin(), departures.end());

    int platforms = 0, maxPlatforms = 0;
    int i = 0, j = 0;
    int n = arrivals.size();

    while (i < n) {
        if (arrivals[i] <= departures[j]) {
            platforms++;
            maxPlatforms = max(maxPlatforms, platforms);
            i++;
        } else {
            platforms--;
            j++;
        }
    }

    return maxPlatforms;
}`,
      explanation: `Sort and two-pointer sweep line.

Sort both arrays. Use two pointers: when the next event is an arrival (arr[i] <= dep[j]), increment platform count; otherwise a departure frees one platform. Track the maximum platforms needed at any point.

Time: O(n log n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int findPlatforms(int[] arrivals, int[] departures) {
        Arrays.sort(arrivals);
        Arrays.sort(departures);

        int platforms = 0;
        int maxPlatforms = 0;
        int i = 0, j = 0;

        while (i < arrivals.length) {
            if (arrivals[i] <= departures[j]) {
                platforms++;
                maxPlatforms = Math.max(maxPlatforms, platforms);
                i++;
            } else {
                platforms--;
                j++;
            }
        }

        return maxPlatforms;
    }
}`,
      explanation: `Java implementation.

This is the classic "Meeting Rooms II" problem:
- How many meeting rooms needed?
- Same algorithm applies

Related problems:
- Maximum overlapping intervals
- Car pooling
- Resource allocation

The key insight is that sorting lets us
process events efficiently in time order.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'arrivals = [900,940,950,1100], departures = [910,1120,1130,1200]. Both sorted.',
      state: { i: '0', j: '0', platforms: '0' },
    },
    {
      step: 2,
      description: '900 <= 910: arrival. platforms=1.',
      state: { i: '1', j: '0', platforms: '1', max: '1' },
    },
    {
      step: 3,
      description: '940 > 910: departure. platforms=0.',
      state: { i: '1', j: '1', platforms: '0' },
    },
    {
      step: 4,
      description: '940 <= 1120: arrival. platforms=1. Continue...',
      state: { platforms: 'varies', max: '3' },
    },
  ],
};
