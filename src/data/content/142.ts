import type { ProblemContent } from '../types';

export const content142: ProblemContent = {
  statement: `You are given a 0-indexed array of integers nums of length n. You are initially positioned at nums[0]. Each element nums[i] represents the maximum length of a forward jump from index i. Return the minimum number of jumps to reach nums[n - 1]. The test cases are generated such that you can reach nums[n - 1].`,

  examples: [
    {
      input: 'nums = [2,3,1,1,4]',
      output: '2',
      explanation: 'Jump 1 step from index 0 to 1, then 3 steps to last index.',
    },
    {
      input: 'nums = [2,3,0,1,4]',
      output: '2',
      explanation: 'Same path works: 0 -> 1 -> 4.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^4',
    '0 <= nums[i] <= 1000',
    'It\'s guaranteed that you can reach nums[n - 1]',
  ],

  hints: [
    'Greedy: at each "level", find farthest reachable.',
    'Think of it as BFS levels.',
    'Current level ends when we reach currentEnd.',
    'New level starts, update currentEnd to farthest.',
    'Count level transitions (jumps).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'BFS to find shortest path.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Correct but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Implicit BFS with greedy level tracking.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same greedy approach. Clean implementation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def jump(nums: list[int]) -> int:
    if len(nums) <= 1:
        return 0

    jumps = 0
    current_end = 0    # End of current jump range
    farthest = 0       # Farthest we can reach

    for i in range(len(nums) - 1):  # Don't need to jump from last
        farthest = max(farthest, i + nums[i])

        # Reached end of current jump range
        if i == current_end:
            jumps += 1
            current_end = farthest

            # Early termination
            if current_end >= len(nums) - 1:
                break

    return jumps`,
      explanation: `Greedy with implicit BFS.

Think of indices reachable in k jumps as "level k".
- Level 0: index 0
- Level 1: indices reachable in 1 jump from index 0
- Level 2: indices reachable in 1 more jump from level 1

Track two pointers:
- current_end: end of current level
- farthest: farthest reachable from current level

When i reaches current_end:
- We've explored entire current level
- Must jump to next level
- New level extends to farthest

Example: [2,3,1,1,4]
- i=0: farthest=2, i==current_end=0, jump! current_end=2
- i=1: farthest=4, continue
- i=2: i==current_end=2, jump! current_end=4 >= len-1
- Return 2 jumps

Time: O(n), Space: O(1)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `from collections import deque

def jump(nums: list[int]) -> int:
    if len(nums) <= 1:
        return 0

    n = len(nums)
    visited = [False] * n
    queue = deque([(0, 0)])  # (index, jumps)
    visited[0] = True

    while queue:
        idx, jumps = queue.popleft()

        for j in range(1, nums[idx] + 1):
            next_idx = idx + j

            if next_idx >= n - 1:
                return jumps + 1

            if not visited[next_idx]:
                visited[next_idx] = True
                queue.append((next_idx, jumps + 1))

    return -1  # Should not reach if guaranteed`,
      explanation: `BFS approach.

Standard shortest path BFS:
- Start from index 0
- Each state: (current_index, num_jumps)
- Explore all reachable indices
- Return when reaching last index

Time: O(n²) because each index can reach O(n) others
Space: O(n) for visited and queue

The greedy solution is faster because it
implicitly processes levels without storing
all indices.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int jump(vector<int>& nums) {
    int n = nums.size();
    if (n <= 1) return 0;

    int jumps = 0, currentEnd = 0, farthest = 0;

    for (int i = 0; i < n - 1; i++) {
        farthest = max(farthest, i + nums[i]);
        if (i == currentEnd) {
            jumps++;
            currentEnd = farthest;
            if (currentEnd >= n - 1) break;
        }
    }
    return jumps;
}`,
      explanation: `Greedy implicit BFS.

Track the farthest reachable index and the end of the current "BFS level". When we reach currentEnd, we must jump, incrementing the jump count and extending the level to farthest.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int jump(int[] nums) {
        if (nums.length <= 1) return 0;

        int jumps = 0;
        int currentEnd = 0;
        int farthest = 0;

        for (int i = 0; i < nums.length - 1; i++) {
            farthest = Math.max(farthest, i + nums[i]);

            if (i == currentEnd) {
                jumps++;
                currentEnd = farthest;

                if (currentEnd >= nums.length - 1) break;
            }
        }

        return jumps;
    }
}`,
      explanation: `Java implementation.

Why iterate to nums.length - 1 (exclusive)?
- We don't need to jump FROM the last index
- If we're AT the last index, we're done
- Including last index could add extra jump

The greedy choice is always correct because:
- We want minimum jumps
- At each level, reaching farthest gives best
  options for next level
- This is BFS in disguise (shortest path)

This problem demonstrates that BFS-style
problems can sometimes be solved greedily
with O(1) space.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [2,3,1,1,4]. jumps=0, currentEnd=0, farthest=0.',
      state: { i: '0', jumps: '0', currentEnd: '0', farthest: '0' },
    },
    {
      step: 2,
      description: 'i=0: farthest = max(0, 0+2) = 2. i==currentEnd, jump!',
      state: { jumps: '1', currentEnd: '2', farthest: '2' },
    },
    {
      step: 3,
      description: 'i=1: farthest = max(2, 1+3) = 4.',
      state: { i: '1', farthest: '4' },
    },
    {
      step: 4,
      description: 'i=2: farthest stays 4. i==currentEnd=2, jump!',
      state: { jumps: '2', currentEnd: '4' },
    },
    {
      step: 5,
      description: 'currentEnd=4 >= len-1=4. Return 2.',
      state: { result: '2' },
    },
  ],
};
