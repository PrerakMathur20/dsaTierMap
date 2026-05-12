import type { ProblemContent } from '../types';

export const content86: ProblemContent = {
  statement: `A city's skyline is the outer contour of the silhouette formed by all the buildings when viewed from a distance. Given the locations and heights of all the buildings, return the skyline formed by these buildings. The geometric information of each building is given in the array buildings where buildings[i] = [lefti, righti, heighti]: lefti is the x coordinate of the left edge of the ith building, righti is the x coordinate of the right edge, heighti is the height. You may assume all buildings are perfect rectangles grounded on an absolutely flat surface at height 0. The skyline should be represented as a list of "key points" sorted by their x-coordinate, where each key point is the left endpoint of some horizontal segment in the skyline.`,

  examples: [
    {
      input: 'buildings = [[2,9,10],[3,7,15],[5,12,12],[15,20,10],[19,24,8]]',
      output: '[[2,10],[3,15],[7,12],[12,0],[15,10],[20,8],[24,0]]',
      explanation: 'Key points where skyline height changes.',
    },
    {
      input: 'buildings = [[0,2,3],[2,5,3]]',
      output: '[[0,3],[5,0]]',
      explanation: 'Adjacent buildings of same height merge into one segment.',
    },
  ],

  constraints: [
    '1 <= buildings.length <= 10^4',
    '0 <= lefti < righti <= 2^31 - 1',
    '1 <= heighti <= 2^31 - 1',
    'buildings is sorted by lefti in non-decreasing order',
  ],

  hints: [
    'Use sweep line algorithm with events.',
    'Events: building start (add height) and end (remove height).',
    'Track active building heights with max-heap or sorted structure.',
    'Output key point when max height changes.',
    'Handle buildings with same x-coordinate carefully.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each x coordinate, find max height.',
      timeComplexity: 'O(n * max_x)',
      spaceComplexity: 'O(max_x)',
      whenToUse: 'Only if coordinate range is small.',
    },
    {
      name: 'Optimized',
      summary: 'Sweep line with heap/multiset for active heights.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Divide and conquer - merge skylines recursively.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Alternative elegant approach.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `import heapq
from collections import defaultdict

def getSkyline(buildings: list[list[int]]) -> list[list[int]]:
    # Create events: (x, type, height)
    # type: -height for start (negative for max-heap sorting), height for end
    events = []

    for left, right, height in buildings:
        events.append((left, -height, right))  # Start event
        events.append((right, 0, 0))           # End event (height 0 for sorting)

    # Sort: by x, then by height (starts before ends at same x)
    events.sort()

    result = []
    # Max-heap of (-height, end_x) for active buildings
    # Use end_x to lazily remove expired buildings
    heap = [(0, float('inf'))]  # Ground level

    for x, neg_height, end in events:
        # Lazy removal of expired buildings
        while heap[0][1] <= x:
            heapq.heappop(heap)

        if neg_height < 0:
            # Start event: add building to heap
            heapq.heappush(heap, (neg_height, end))

        # Current max height
        max_height = -heap[0][0]

        # Add to result if height changed
        if not result or result[-1][1] != max_height:
            result.append([x, max_height])

    return result`,
      explanation: `Sweep line with lazy removal heap.

Events:
- Building start at x: add height to active set
- Building end at x: remove height from active set

Sorting events:
- By x coordinate
- At same x: starts before ends (negative height trick)

Why negative height for starts?
- When sorted, -15 < -10, so taller buildings processed first
- This ensures we see the tallest height first at each x

Lazy removal:
- Instead of explicitly removing ended buildings
- Check if heap top has expired (end <= x) and pop
- Much simpler than maintaining exact heap state

Key point: Output when max height changes.

Time: O(n log n) - sorting and heap operations
Space: O(n) for events and heap`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<vector<int>> getSkyline(vector<vector<int>>& buildings) {
    vector<pair<int, int>> events;

    for (auto& b : buildings) {
        events.push_back({b[0], -b[2]});  // Start: negative height
        events.push_back({b[1], b[2]});   // End: positive height
    }

    sort(events.begin(), events.end());

    vector<vector<int>> result;
    multiset<int> heights = {0};  // Active heights, with ground level

    for (auto& [x, h] : events) {
        if (h < 0) {
            // Start event: add height
            heights.insert(-h);
        } else {
            // End event: remove height
            heights.erase(heights.find(h));
        }

        int maxH = *heights.rbegin();

        if (result.empty() || result.back()[1] != maxH) {
            result.push_back({x, maxH});
        }
    }

    return result;
}`,
      explanation: `C++ with multiset for O(log n) insert/delete.

multiset advantages:
- Sorted, so *rbegin() gives max in O(1)
- insert() and erase() in O(log n)
- Handles duplicate heights naturally

Event encoding:
- Start: negative height (processed first at same x)
- End: positive height

Process flow:
1. At start event: insert height into active set
2. At end event: remove ONE instance of height
3. Check if max height changed

Using heights.erase(heights.find(h)):
- find() gets iterator to ONE occurrence
- erase(iterator) removes that one
- This handles duplicate heights correctly`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def getSkyline(buildings: list[list[int]]) -> list[list[int]]:
    def merge(left, right):
        result = []
        h1, h2 = 0, 0  # Current heights in left and right
        i, j = 0, 0

        while i < len(left) and j < len(right):
            if left[i][0] < right[j][0]:
                x, h1 = left[i][0], left[i][1]
                i += 1
            elif left[i][0] > right[j][0]:
                x, h2 = right[j][0], right[j][1]
                j += 1
            else:
                x, h1, h2 = left[i][0], left[i][1], right[j][1]
                i += 1
                j += 1

            max_h = max(h1, h2)
            if not result or result[-1][1] != max_h:
                result.append([x, max_h])

        result.extend(left[i:])
        result.extend(right[j:])
        return result

    def divide(buildings):
        if len(buildings) == 0:
            return []
        if len(buildings) == 1:
            l, r, h = buildings[0]
            return [[l, h], [r, 0]]

        mid = len(buildings) // 2
        left = divide(buildings[:mid])
        right = divide(buildings[mid:])
        return merge(left, right)

    return divide(buildings)`,
      explanation: `Divide and conquer approach.

Base case: Single building -> [[left, h], [right, 0]]

Merge two skylines:
- Similar to merge sort merge
- Track current height in each skyline (h1, h2)
- At each x, output max(h1, h2) if different from last

Why this works:
- Each sub-skyline is correct for its buildings
- Merging takes max height at each x
- Combined skyline is correct

Merge process:
1. Two pointers on left and right skylines
2. Process x coordinates in order
3. Update h1 or h2 based on which skyline the point belongs to
4. Output [x, max(h1, h2)] if height changed

Time: O(n log n) - divide and conquer
Space: O(n) for recursion and result

This is more elegant but heap approach is more practical.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'buildings = [[2,9,10],[3,7,15]]. Create events.',
      state: { events: '[(2,-10,9), (3,-15,7), (7,0,0), (9,0,0)]' },
    },
    {
      step: 2,
      description: 'Sort events. Process x=2: add height 10. max=10.',
      state: { x: '2', heap: '[-10]', result: '[[2,10]]' },
    },
    {
      step: 3,
      description: 'Process x=3: add height 15. max=15. Output [3,15].',
      state: { x: '3', heap: '[-15,-10]', result: '[[2,10],[3,15]]' },
    },
    {
      step: 4,
      description: 'Process x=7: height 15 building ends. Lazy remove. max=10.',
      state: { x: '7', result: '[[2,10],[3,15],[7,10]]' },
    },
    {
      step: 5,
      description: 'Process x=9: height 10 building ends. max=0.',
      state: { x: '9', result: '[[2,10],[3,15],[7,10],[9,0]]' },
    },
  ],
};
