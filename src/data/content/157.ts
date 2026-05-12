import type { ProblemContent } from '../types';

export const content157: ProblemContent = {
  statement: `Given an array of boards of length n and k painters, where each painter takes 1 unit of time to paint 1 unit of board, find the minimum time to paint all boards such that any painter can only paint contiguous sections of boards. Each board must be painted by exactly one painter.`,

  examples: [
    {
      input: 'boards = [10, 20, 30, 40], k = 2',
      output: '60',
      explanation: 'Painter 1: [10,20,30]=60, Painter 2: [40]=40. Max is 60.',
    },
    {
      input: 'boards = [10, 10, 10, 10], k = 2',
      output: '20',
      explanation: 'Each painter paints 2 boards: 10+10=20 each.',
    },
  ],

  constraints: [
    '1 <= k <= n <= 10^5',
    '1 <= boards[i] <= 10^5',
  ],

  hints: [
    'Binary search on the answer (maximum time).',
    'For a given time limit, check if k painters suffice.',
    'Greedy: assign boards until painter\'s time exceeds limit.',
    'If more than k painters needed, limit is too small.',
    'Search range: [max(boards), sum(boards)].',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all partitions into k groups.',
      timeComplexity: 'O(n^k)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Exponential, too slow.',
    },
    {
      name: 'Optimized',
      summary: 'Binary search on answer.',
      timeComplexity: 'O(n log(sum))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same binary search approach.',
      timeComplexity: 'O(n log(sum))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def minTime(boards: list[int], k: int) -> int:
    def canPaint(max_time):
        """Check if k painters can finish within max_time."""
        painters_needed = 1
        current_sum = 0

        for board in boards:
            if current_sum + board <= max_time:
                current_sum += board
            else:
                painters_needed += 1
                current_sum = board

        return painters_needed <= k

    # Binary search on answer
    left = max(boards)    # At least the largest board
    right = sum(boards)   # At most all boards by 1 painter

    while left < right:
        mid = (left + right) // 2

        if canPaint(mid):
            right = mid     # Try smaller time
        else:
            left = mid + 1  # Need more time

    return left`,
      explanation: `Binary search on the answer.

Key insight: If we can finish in time T, we can
finish in any time > T. Search for minimum T.

canPaint(max_time):
- Greedily assign boards to painters
- Each painter takes boards until exceeds max_time
- Return True if k painters suffice

Search range:
- Minimum: max(boards) - single board must fit
- Maximum: sum(boards) - one painter does all

Example: boards=[10,20,30,40], k=2
- min=40, max=100
- mid=70: canPaint? 10+20+30=60, 40 -> 2 painters. Yes!
- mid=55: canPaint? 10+20=30, 30 alone=30, 40 alone -> 3 painters. No!
- Continue to find 60

Time: O(n log(sum))
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def minTime(boards: list[int], k: int) -> int:
    # DP approach for comparison
    n = len(boards)

    # prefix[i] = sum of first i boards
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + boards[i]

    # dp[i][j] = min time to paint first i boards with j painters
    dp = [[float('inf')] * (k + 1) for _ in range(n + 1)]
    dp[0][0] = 0

    for i in range(1, n + 1):
        for j in range(1, min(i, k) + 1):
            # Try all partition points
            for p in range(j - 1, i):
                # Painter j takes boards [p, i-1]
                time_j = prefix[i] - prefix[p]
                dp[i][j] = min(dp[i][j], max(dp[p][j-1], time_j))

    return dp[n][k]`,
      explanation: `DP approach (slower but instructive).

dp[i][j] = minimum maximum time to paint first i boards with j painters

For each state:
- Try all ways to partition last painter's work
- Take max of previous painters' time and current painter's time
- Minimize over all partitions

Time: O(n² * k)
Space: O(n * k)

The binary search is much faster for large inputs
but DP shows the structure of the problem.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

bool canPaint(vector<int>& boards, int k, long long maxTime) {
    int painters = 1;
    long long current = 0;
    for (int b : boards) {
        if (current + b <= maxTime) {
            current += b;
        } else {
            painters++;
            current = b;
        }
    }
    return painters <= k;
}

int minTime(vector<int>& boards, int k) {
    long long left = *max_element(boards.begin(), boards.end());
    long long right = accumulate(boards.begin(), boards.end(), 0LL);

    while (left < right) {
        long long mid = left + (right - left) / 2;
        if (canPaint(boards, k, mid)) right = mid;
        else left = mid + 1;
    }

    return (int)left;
}`,
      explanation: `Binary search on the answer.

Search range: [max(boards), sum(boards)]. For each candidate maximum time, greedily assign boards to painters. If the number of painters needed exceeds k, increase the time limit.

Time: O(n log(sum))
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int minTime(int[] boards, int k) {
        int left = 0, right = 0;

        for (int board : boards) {
            left = Math.max(left, board);
            right += board;
        }

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (canPaint(boards, k, mid)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }

    private boolean canPaint(int[] boards, int k, int maxTime) {
        int painters = 1;
        int currentSum = 0;

        for (int board : boards) {
            if (currentSum + board <= maxTime) {
                currentSum += board;
            } else {
                painters++;
                currentSum = board;
            }
        }

        return painters <= k;
    }
}`,
      explanation: `Java implementation.

This is the "Painter's Partition" problem, a classic
binary search on answer problem.

Similar problems:
- Split Array Largest Sum
- Capacity To Ship Packages
- Book Allocation Problem

All follow the pattern:
- Minimize the maximum of partitions
- Binary search on answer
- Greedy verification`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'boards = [10,20,30,40], k = 2. Binary search [40, 100].',
      state: { left: '40', right: '100' },
    },
    {
      step: 2,
      description: 'mid = 70. canPaint(70)? 10+20+30=60, 40 -> 2 painters. Yes!',
      state: { left: '40', right: '70' },
    },
    {
      step: 3,
      description: 'mid = 55. canPaint(55)? 10+20=30, 30, 40 -> 3 painters. No!',
      state: { left: '56', right: '70' },
    },
    {
      step: 4,
      description: 'mid = 63. canPaint(63)? 10+20+30=60, 40 -> 2 painters. Yes!',
      state: { left: '56', right: '63' },
    },
    {
      step: 5,
      description: 'Continue until left=right=60.',
      state: { result: '60' },
    },
  ],
};
