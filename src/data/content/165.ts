import type { ProblemContent } from '../types';

export const content165: ProblemContent = {
  statement: `You are given an n x n board representing a Snakes and Ladders game. The board is numbered from 1 to n² in a Boustrophedon style starting from the bottom left. On each move, you roll a die (1 to 6) and move that many squares forward. If you land on a snake or ladder (board[r][c] != -1), you move to the destination. Return the minimum number of dice rolls to reach square n². If it's impossible, return -1.`,

  examples: [
    {
      input: 'board = [[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,35,-1,-1,13,-1],[-1,-1,-1,-1,-1,-1],[-1,15,-1,-1,-1,-1]]',
      output: '4',
      explanation: 'Roll to 2, take ladder to 15. Roll to 17, take snake to 13. Roll to 14, take ladder to 35. Roll to 36. Total: 4 rolls.',
    },
    {
      input: 'board = [[-1,-1],[-1,3]]',
      output: '1',
      explanation: 'Start at 1, roll to 2, take ladder to 3 (n²=4). Wait, need to reach 4. Roll 1-6 from 1, if 3 goes to where?...',
    },
  ],

  constraints: [
    'n == board.length == board[i].length',
    '2 <= n <= 20',
    'board[i][j] is either -1 or in range [1, n²]',
    'Squares 1 and n² do not have snakes or ladders',
  ],

  hints: [
    'Model as shortest path problem.',
    'BFS from square 1 to square n².',
    'Each state: current square number.',
    'From each square, can reach 1-6 squares ahead.',
    'Apply snake/ladder immediately on landing.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'DFS with memoization.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n²)',
      whenToUse: 'Works but BFS is cleaner.',
    },
    {
      name: 'Optimized',
      summary: 'BFS for shortest path.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n²)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same BFS approach.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n²)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import deque

def snakesAndLadders(board: list[list[int]]) -> int:
    n = len(board)
    target = n * n

    def getCoord(num):
        """Convert square number to board coordinates."""
        num -= 1  # 0-indexed
        row = n - 1 - num // n
        col = num % n if (n - 1 - row) % 2 == 0 else n - 1 - num % n
        return row, col

    visited = set([1])
    queue = deque([(1, 0)])  # (square, rolls)

    while queue:
        curr, rolls = queue.popleft()

        for dice in range(1, 7):
            next_sq = curr + dice

            if next_sq > target:
                continue

            r, c = getCoord(next_sq)
            if board[r][c] != -1:
                next_sq = board[r][c]

            if next_sq == target:
                return rolls + 1

            if next_sq not in visited:
                visited.add(next_sq)
                queue.append((next_sq, rolls + 1))

    return -1`,
      explanation: `BFS for minimum dice rolls.

Key challenges:
1. Convert square number to board coordinates
2. Handle Boustrophedon numbering (zigzag)
3. Apply snakes/ladders immediately

Coordinate conversion:
- Row from bottom: (num-1) // n
- Column depends on row parity (zigzag)

BFS:
- Start at square 1
- For each die roll (1-6), compute next square
- Apply snake/ladder if present
- Track minimum rolls to each square

Why BFS works:
- Unweighted graph (each roll = 1 edge)
- BFS finds shortest path in unweighted graphs

Time: O(n²) - each square visited once
Space: O(n²) - visited set and queue`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def snakesAndLadders(board: list[list[int]]) -> int:
    n = len(board)
    target = n * n

    # Flatten board to 1D array (easier indexing)
    flat = [0]  # 0-indexed, flat[1] = square 1
    for row in range(n - 1, -1, -1):
        if (n - 1 - row) % 2 == 0:
            flat.extend(board[row])
        else:
            flat.extend(reversed(board[row]))

    visited = [False] * (target + 1)
    visited[1] = True
    queue = deque([(1, 0)])

    while queue:
        curr, rolls = queue.popleft()

        for dice in range(1, 7):
            next_sq = curr + dice

            if next_sq > target:
                continue

            if flat[next_sq] != -1:
                next_sq = flat[next_sq]

            if next_sq == target:
                return rolls + 1

            if not visited[next_sq]:
                visited[next_sq] = True
                queue.append((next_sq, rolls + 1))

    return -1`,
      explanation: `Alternative with flattened board.

Pre-process board into 1D array:
- Easier to work with
- Handles zigzag numbering once

flat[i] = destination if snake/ladder at square i,
          or -1 if no snake/ladder.

Same BFS logic but simpler indexing.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int snakesAndLadders(vector<vector<int>>& board) {
    int n = board.size();
    int target = n * n;

    // Flatten the board into 1-indexed array
    vector<int> flat(target + 1);
    int idx = 1;
    bool leftToRight = true;
    for (int row = n - 1; row >= 0; row--) {
        if (leftToRight) {
            for (int col = 0; col < n; col++) flat[idx++] = board[row][col];
        } else {
            for (int col = n - 1; col >= 0; col--) flat[idx++] = board[row][col];
        }
        leftToRight = !leftToRight;
    }

    vector<bool> visited(target + 1, false);
    queue<pair<int,int>> q;
    q.push({1, 0});
    visited[1] = true;

    while (!q.empty()) {
        auto [sq, rolls] = q.front(); q.pop();

        for (int dice = 1; dice <= 6; dice++) {
            int next = sq + dice;
            if (next > target) continue;
            if (flat[next] != -1) next = flat[next];
            if (next == target) return rolls + 1;
            if (!visited[next]) {
                visited[next] = true;
                q.push({next, rolls + 1});
            }
        }
    }

    return -1;
}`,
      explanation: `BFS for minimum dice rolls.

Flatten the Boustrophedon board into a 1D array (alternating direction per row from bottom). BFS from square 1: for each die roll (1-6), compute next square, apply snake/ladder if present, and enqueue if unvisited.

Time: O(n²)
Space: O(n²)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int snakesAndLadders(int[][] board) {
        int n = board.length;
        int target = n * n;

        int[] flat = new int[target + 1];
        int idx = 1;
        boolean leftToRight = true;

        for (int row = n - 1; row >= 0; row--) {
            if (leftToRight) {
                for (int col = 0; col < n; col++) {
                    flat[idx++] = board[row][col];
                }
            } else {
                for (int col = n - 1; col >= 0; col--) {
                    flat[idx++] = board[row][col];
                }
            }
            leftToRight = !leftToRight;
        }

        boolean[] visited = new boolean[target + 1];
        Queue<int[]> queue = new LinkedList<>();
        queue.offer(new int[]{1, 0});
        visited[1] = true;

        while (!queue.isEmpty()) {
            int[] curr = queue.poll();
            int sq = curr[0], rolls = curr[1];

            for (int dice = 1; dice <= 6; dice++) {
                int next = sq + dice;
                if (next > target) continue;

                if (flat[next] != -1) {
                    next = flat[next];
                }

                if (next == target) {
                    return rolls + 1;
                }

                if (!visited[next]) {
                    visited[next] = true;
                    queue.offer(new int[]{next, rolls + 1});
                }
            }
        }

        return -1;
    }
}`,
      explanation: `Java implementation.

This problem combines:
- BFS for shortest path
- 2D to 1D coordinate mapping
- Teleportation (snakes/ladders)

Common interview variations:
- Print the actual path
- Count total ways to reach end
- Handle different die sizes

The Boustrophedon numbering adds complexity
but the core is standard BFS.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: '6x6 board. Start at square 1. Target = 36.',
      state: { position: '1', rolls: '0' },
    },
    {
      step: 2,
      description: 'Roll to 2. Ladder at 2 -> 15. Position = 15.',
      state: { position: '15', rolls: '1' },
    },
    {
      step: 3,
      description: 'From 15, roll to get to higher squares. BFS explores all.',
      state: { exploring: 'squares 16-21' },
    },
    {
      step: 4,
      description: 'Eventually reach 36 in minimum rolls.',
      state: { result: '4 rolls (example path)' },
    },
  ],
};
