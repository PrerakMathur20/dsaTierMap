import type { ProblemContent } from '../types';

export const content52: ProblemContent = {
  statement: `Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2. You have three operations: Insert a character, Delete a character, Replace a character.`,

  examples: [
    {
      input: 'word1 = "horse", word2 = "ros"',
      output: '3',
      explanation: 'horse -> rorse (replace h with r) -> rose (remove r) -> ros (remove e).',
    },
    {
      input: 'word1 = "intention", word2 = "execution"',
      output: '5',
      explanation: 'intention -> inention -> enention -> exention -> exection -> execution.',
    },
  ],

  constraints: [
    '0 <= word1.length, word2.length <= 500',
    'word1 and word2 consist of lowercase English letters',
  ],

  hints: [
    'Classic 2D DP. dp[i][j] = edit distance of word1[0..i-1] and word2[0..j-1].',
    'If chars match: dp[i][j] = dp[i-1][j-1]',
    'If don\'t match: dp[i][j] = 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])',
    'The three options are: replace, delete from word1, insert into word1.',
    'Base cases: dp[i][0] = i (delete all), dp[0][j] = j (insert all).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all possible sequences of operations.',
      timeComplexity: 'O(3^max(m,n))',
      spaceComplexity: 'O(m + n)',
      whenToUse: 'Not practical.',
    },
    {
      name: 'Optimized',
      summary: '2D DP with three transition options: insert, delete, replace.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      whenToUse: 'Standard solution. Known as Levenshtein distance.',
    },
    {
      name: 'Best',
      summary: 'Space-optimized to O(min(m, n)).',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(min(m, n))',
      whenToUse: 'When memory is constrained.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def minDistance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)

    # dp[i][j] = min operations to convert word1[0..i-1] to word2[0..j-1]
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    # Base cases
    for i in range(m + 1):
        dp[i][0] = i  # Delete all characters from word1
    for j in range(n + 1):
        dp[0][j] = j  # Insert all characters of word2

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]  # No operation needed
            else:
                dp[i][j] = 1 + min(
                    dp[i - 1][j - 1],  # Replace
                    dp[i - 1][j],      # Delete from word1
                    dp[i][j - 1]       # Insert into word1
                )

    return dp[m][n]`,
      explanation: `Classic Edit Distance (Levenshtein Distance) DP.

State: dp[i][j] = min operations to convert word1[0..i-1] to word2[0..j-1]

If characters match (word1[i-1] == word2[j-1]):
- No operation needed: dp[i][j] = dp[i-1][j-1]

If characters don't match, we have three choices:
1. Replace word1[i-1] with word2[j-1]: dp[i-1][j-1] + 1
2. Delete word1[i-1]: dp[i-1][j] + 1
3. Insert word2[j-1] into word1: dp[i][j-1] + 1

Base cases:
- dp[i][0] = i: need i deletions to convert word1[0..i-1] to ""
- dp[0][j] = j: need j insertions to convert "" to word2[0..j-1]

Time: O(m * n)
Space: O(m * n)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int minDistance(string word1, string word2) {
    int m = word1.size(), n = word2.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1));

    // Base cases
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (word1[i - 1] == word2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + min({
                    dp[i - 1][j - 1],  // Replace
                    dp[i - 1][j],      // Delete
                    dp[i][j - 1]       // Insert
                });
            }
        }
    }

    return dp[m][n];
}`,
      explanation: `C++ implementation using min with initializer list.

Understanding the transitions visually:

dp[i-1][j-1]  dp[i-1][j]
      \\          |
       \\replace  |delete
        \\        |
dp[i][j-1] -- dp[i][j]
   insert

Each arrow represents an operation that transforms the partial strings.

Applications of edit distance:
- Spell checkers
- DNA sequence alignment
- Plagiarism detection
- Fuzzy string matching`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public int minDistance(String word1, String word2) {
    int m = word1.length(), n = word2.length();

    // Use two rows for space optimization
    int[] prev = new int[n + 1];
    int[] curr = new int[n + 1];

    // Base case: dp[0][j] = j
    for (int j = 0; j <= n; j++) {
        prev[j] = j;
    }

    for (int i = 1; i <= m; i++) {
        curr[0] = i;  // Base case: dp[i][0] = i

        for (int j = 1; j <= n; j++) {
            if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                curr[j] = prev[j - 1];
            } else {
                curr[j] = 1 + Math.min(
                    prev[j - 1],
                    Math.min(prev[j], curr[j - 1])
                );
            }
        }

        int[] temp = prev;
        prev = curr;
        curr = temp;
    }

    return prev[n];
}`,
      explanation: `Space-optimized version using rolling arrays.

Similar to LCS, we only need the previous row and current row.

Key: Remember to set curr[0] = i for each row (base case dp[i][0] = i).

This reduces space from O(m*n) to O(n), or O(min(m,n)) if we swap strings to use the shorter one for columns.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'word1 = "horse", word2 = "ros". Create 6x4 dp table with base cases.',
      state: { dp_row0: '[0,1,2,3]', dp_col0: '[0,1,2,3,4,5]' },
    },
    {
      step: 2,
      description: 'i=1, j=1: "h" != "r". dp[1][1] = 1 + min(dp[0][0], dp[0][1], dp[1][0]) = 1 + min(0,1,1) = 1.',
      state: { dp_1_1: '1' },
    },
    {
      step: 3,
      description: 'i=2, j=1: "o" != "r". dp[2][1] = 1 + min(1,1,2) = 2.',
      state: { dp_2_1: '2' },
    },
    {
      step: 4,
      description: 'i=2, j=2: "o" == "o". dp[2][2] = dp[1][1] = 1.',
      state: { dp_2_2: '1' },
    },
    {
      step: 5,
      description: 'Continue filling... Final dp[5][3] = 3.',
      state: { result: '3' },
    },
    {
      step: 6,
      description: 'Operations: horse -> rorse (replace) -> rose (delete) -> ros (delete).',
      state: { operations: 'replace h->r, delete r, delete e' },
    },
  ],
};
