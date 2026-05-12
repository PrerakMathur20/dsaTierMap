import type { ProblemContent } from '../types';

export const content74: ProblemContent = {
  statement: `Given an array of points where points[i] = [xi, yi] represents a point on the X-Y plane and an integer k, return the k closest points to the origin (0, 0). The distance between two points on the X-Y plane is the Euclidean distance (sqrt((x1-x2)^2 + (y1-y2)^2)). You may return the answer in any order.`,

  examples: [
    {
      input: 'points = [[1,3],[-2,2]], k = 1',
      output: '[[-2,2]]',
      explanation: 'Distance of (1,3) = sqrt(10). Distance of (-2,2) = sqrt(8). Closer is (-2,2).',
    },
    {
      input: 'points = [[3,3],[5,-1],[-2,4]], k = 2',
      output: '[[3,3],[-2,4]]',
      explanation: 'Distances: 18, 26, 20. Two closest are (3,3) and (-2,4).',
    },
  ],

  constraints: [
    '1 <= k <= points.length <= 10^4',
    '-10^4 <= xi, yi <= 10^4',
  ],

  hints: [
    'Use squared distance to avoid sqrt (preserves ordering).',
    'Max-heap of size k: keep k smallest distances.',
    'Quickselect also works with O(n) average.',
    'Sort all points by distance is O(n log n).',
    'Max-heap gives O(n log k).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Sort all points by distance, return first k.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1) to O(n)',
      whenToUse: 'Simple but not optimal.',
    },
    {
      name: 'Optimized',
      summary: 'Max-heap of size k. Keep k closest (smallest distances).',
      timeComplexity: 'O(n log k)',
      spaceComplexity: 'O(k)',
      whenToUse: 'Good for small k.',
    },
    {
      name: 'Best',
      summary: 'Quickselect partitions points so first k are closest.',
      timeComplexity: 'O(n) average',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal average case.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `import heapq

def kClosest(points: list[list[int]], k: int) -> list[list[int]]:
    # Max-heap of size k (use negative distance for max-heap behavior)
    heap = []

    for x, y in points:
        dist = -(x * x + y * y)  # Negative for max-heap

        if len(heap) < k:
            heapq.heappush(heap, (dist, [x, y]))
        elif dist > heap[0][0]:  # Closer than farthest in heap
            heapq.heapreplace(heap, (dist, [x, y]))

    return [point for dist, point in heap]`,
      explanation: `Max-heap approach for k closest points.

Why max-heap (not min-heap)?
- We want k CLOSEST (smallest distances)
- Max-heap lets us track the FARTHEST among current k
- If new point is closer than farthest, replace farthest

Using negative distance:
- Python heapq is min-heap
- Negate distance to simulate max-heap
- Larger negative = smaller positive = closer

Algorithm:
1. For first k points, just add to heap
2. For remaining points, if closer than farthest (heap top), replace
3. Heap always contains k closest seen so far

Time: O(n log k)
Space: O(k)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {
    // Max-heap by distance
    auto cmp = [](vector<int>& a, vector<int>& b) {
        return a[0]*a[0] + a[1]*a[1] < b[0]*b[0] + b[1]*b[1];
    };

    priority_queue<vector<int>, vector<vector<int>>, decltype(cmp)> pq(cmp);

    for (auto& p : points) {
        pq.push(p);

        if (pq.size() > k) {
            pq.pop();  // Remove farthest
        }
    }

    vector<vector<int>> result;
    while (!pq.empty()) {
        result.push_back(pq.top());
        pq.pop();
    }

    return result;
}`,
      explanation: `C++ implementation with custom comparator.

The comparator defines "less than" for the heap. Using < comparison makes it a max-heap (largest on top).

By popping when size > k, we remove the point with maximum distance, keeping only k closest.

Note: We use x*x + y*y instead of sqrt(x*x + y*y) because:
- sqrt is expensive
- Squared distance preserves ordering
- d1 < d2 iff d1^2 < d2^2 (for positive distances)`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public int[][] kClosest(int[][] points, int k) {
    // Quickselect approach
    int left = 0, right = points.length - 1;

    while (left < right) {
        int pivotIdx = partition(points, left, right);

        if (pivotIdx == k) {
            break;
        } else if (pivotIdx < k) {
            left = pivotIdx + 1;
        } else {
            right = pivotIdx - 1;
        }
    }

    return Arrays.copyOfRange(points, 0, k);
}

private int partition(int[][] points, int left, int right) {
    int pivotDist = dist(points[right]);
    int i = left;

    for (int j = left; j < right; j++) {
        if (dist(points[j]) < pivotDist) {
            swap(points, i, j);
            i++;
        }
    }

    swap(points, i, right);
    return i;
}

private int dist(int[] point) {
    return point[0] * point[0] + point[1] * point[1];
}

private void swap(int[][] points, int i, int j) {
    int[] temp = points[i];
    points[i] = points[j];
    points[j] = temp;
}`,
      explanation: `Quickselect for O(n) average.

Algorithm:
1. Partition points around a pivot distance
2. If pivot position == k, first k elements are the k closest
3. Otherwise, recurse on the appropriate half

After quickselect terminates:
- points[0..k-1] are the k closest (not necessarily sorted)
- This is exactly what we need

Time: O(n) average, O(n^2) worst
Space: O(1) in-place

For consistent performance, randomize the pivot selection.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'points = [[1,3],[-2,2]], k = 1. Max-heap for k closest.',
      state: { points: '[[1,3],[-2,2]]', k: '1' },
    },
    {
      step: 2,
      description: 'Point [1,3]: dist = 1+9 = 10. heap size < k, push. heap = [(-10, [1,3])].',
      state: { heap: '[(-10, [1,3])]' },
    },
    {
      step: 3,
      description: 'Point [-2,2]: dist = 4+4 = 8. -8 > -10? Yes (closer). Replace.',
      state: { comparison: '-8 > -10 (8 < 10)' },
    },
    {
      step: 4,
      description: 'heap = [(-8, [-2,2])]. Contains 1 closest point.',
      state: { heap: '[(-8, [-2,2])]' },
    },
    {
      step: 5,
      description: 'Return [[-2,2]].',
      state: { result: '[[-2,2]]' },
    },
  ],
};
