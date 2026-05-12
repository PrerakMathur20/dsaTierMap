import type { ProblemContent } from '../types';

export const content51: ProblemContent = {
  statement: `Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0. A subsequence is a sequence derived from another sequence by deleting some or no elements without changing the order of the remaining elements.`,

  examples: [
    {
      input: 'text1 = "abcde", text2 = "ace"',
      output: '3',
      explanation: 'The longest common subsequence is "ace", length = 3.',
    },
    {
      input: 'text1 = "abc", text2 = "abc"',
      output: '3',
      explanation: 'The entire string is common.',
    },
    {
      input: 'text1 = "abc", text2 = "def"',
      output: '0',
      explanation: 'No common subsequence.',
    },
  ],

  constraints: [
    '1 <= text1.length, text2.length <= 1000',
    'text1 and text2 consist of only lowercase English characters',
  ],

  hints: [
    'Classic 2D DP problem.',
    'dp[i][j] = LCS length of text1[0..i-1] and text2[0..j-1].',
    'If text1[i-1] == text2[j-1]: dp[i][j] = dp[i-1][j-1] + 1',
    'Else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])',
    'Can optimize to O(min(m,n)) space.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Generate all subsequences and find common ones.',
      timeComplexity: 'O(2^n * 2^m)',
      spaceComplexity: 'O(n + m)',
      whenToUse: 'Not practical.',
    },
    {
      name: 'Optimized',
      summary: '2D DP: dp[i][j] = LCS of first i chars of text1 and first j chars of text2.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Standard solution.',
    },
    {
      name: 'Best',
      summary: 'Space-optimized to O(min(m, n)) using rolling array.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(min(m, n))',
      whenToUse: 'When memory is constrained.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def longestCommonSubsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)

    # dp[i][j] = LCS of text1[0..i-1] and text2[0..j-1]
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    return dp[m][n]`,
      explanation: `Classic 2D DP for LCS.

State: dp[i][j] = LCS length of text1[0..i-1] and text2[0..j-1]

Recurrence:
- If text1[i-1] == text2[j-1]: characters match, extend LCS by 1
  dp[i][j] = dp[i-1][j-1] + 1
- Else: characters don't match, take best of excluding either character
  dp[i][j] = max(dp[i-1][j], dp[i][j-1])

Base case: dp[0][j] = dp[i][0] = 0 (empty string has LCS 0)

Time: O(m * n)
Space: O(m * n)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int longestCommonSubsequence(string text1, string text2) {
    int m = text1.size(), n = text2.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1[i - 1] == text2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }

    return dp[m][n];
}`,
      explanation: `C++ implementation.

To reconstruct the actual LCS:
1. Start from dp[m][n]
2. If chars match, include char and move diagonally
3. If not, move in direction of larger value
4. Continue until reaching (0,0)

LCS applications:
- Diff tools (file comparison)
- DNA sequence alignment
- Version control (merge conflicts)`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public int longestCommonSubsequence(String text1, String text2) {
    // Use shorter string for space optimization
    if (text1.length() < text2.length()) {
        String temp = text1;
        text1 = text2;
        text2 = temp;
    }

    int m = text1.length(), n = text2.length();
    int[] prev = new int[n + 1];
    int[] curr = new int[n + 1];

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                curr[j] = prev[j - 1] + 1;
            } else {
                curr[j] = Math.max(prev[j], curr[j - 1]);
            }
        }

        int[] temp = prev;
        prev = curr;
        curr = temp;
    }

    return prev[n];
}`,
      explanation: `Space-optimized version using two 1D arrays.

Observation: dp[i][j] only depends on:
- dp[i-1][j-1] (diagonal)
- dp[i-1][j] (above)
- dp[i][j-1] (left)

So we only need the previous row and current row.

By always using the shorter string as the inner dimension, we minimize space to O(min(m, n)).

Time: O(m * n)
Space: O(min(m, n))`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'text1 = "abcde", text2 = "ace". Create 6x4 dp table.',
      state: { dp: '6x4 zeros' },
    },
    {
      step: 2,
      description: 'i=1, j=1: text1[0]="a" == text2[0]="a". dp[1][1] = dp[0][0] + 1 = 1.',
      state: { i: '1', j: '1', dp_1_1: '1' },
    },
    {
      step: 3,
      description: 'i=1, j=2: "a" != "c". dp[1][2] = max(dp[0][2], dp[1][1]) = 1.',
      state: { i: '1', j: '2', dp_1_2: '1' },
    },
    {
      step: 4,
      description: 'Continue filling. At i=3, j=2: text1[2]="c" == text2[1]="c". dp[3][2] = dp[2][1] + 1 = 2.',
      state: { dp_3_2: '2' },
    },
    {
      step: 5,
      description: 'At i=5, j=3: text1[4]="e" == text2[2]="e". dp[5][3] = dp[4][2] + 1 = 3.',
      state: { dp_5_3: '3' },
    },
    {
      step: 6,
      description: 'Return dp[5][3] = 3. LCS is "ace".',
      state: { result: '3' },
    },
  ],
};
