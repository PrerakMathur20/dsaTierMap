import type { ProblemContent } from '../types';

export const content53: ProblemContent = {
  statement: `Given a string s, return the longest palindromic substring in s.`,

  examples: [
    {
      input: 's = "babad"',
      output: '"bab" or "aba"',
      explanation: 'Both "bab" and "aba" are valid answers.',
    },
    {
      input: 's = "cbbd"',
      output: '"bb"',
      explanation: 'The longest palindromic substring is "bb".',
    },
  ],

  constraints: [
    '1 <= s.length <= 1000',
    's consist of only digits and English letters',
  ],

  hints: [
    'Expand around center: for each position, try expanding outward.',
    'There are 2n-1 possible centers (n single chars + n-1 pairs for even-length palindromes).',
    'DP approach: dp[i][j] = true if s[i..j] is palindrome.',
    'dp[i][j] = (s[i] == s[j]) and (j-i < 3 or dp[i+1][j-1])',
    'Manacher\'s algorithm gives O(n) but is complex.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all substrings for palindrome property.',
      timeComplexity: 'O(n^3)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Too slow.',
    },
    {
      name: 'Optimized',
      summary: 'Expand around center from each position. O(n^2) time, O(1) space.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple and efficient. Preferred for interviews.',
    },
    {
      name: 'Best',
      summary: 'Manacher\'s algorithm.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Rarely needed in interviews, but optimal.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def longestPalindrome(s: str) -> str:
    def expandAroundCenter(left: int, right: int) -> str:
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        return s[left + 1:right]

    result = ""

    for i in range(len(s)):
        # Odd length palindrome (single center)
        odd = expandAroundCenter(i, i)
        if len(odd) > len(result):
            result = odd

        # Even length palindrome (two centers)
        even = expandAroundCenter(i, i + 1)
        if len(even) > len(result):
            result = even

    return result`,
      explanation: `Expand around center approach.

Key insight: Every palindrome has a center. We try each possible center and expand outward.

Two types of centers:
1. Single character (odd-length palindromes): n centers
2. Between two characters (even-length palindromes): n-1 centers

For each center, expand while characters match.

Why O(n^2)?
- n centers to try
- Each expansion is at most O(n)
- But total work across all expansions is bounded by O(n^2)

Space: O(1) extra (excluding output string)

This is the preferred interview solution: simple, efficient, easy to explain.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `string longestPalindrome(string s) {
    int n = s.size();
    int start = 0, maxLen = 1;

    auto expand = [&](int left, int right) {
        while (left >= 0 && right < n && s[left] == s[right]) {
            left--;
            right++;
        }
        return right - left - 1;  // Length of palindrome
    };

    for (int i = 0; i < n; i++) {
        int oddLen = expand(i, i);
        int evenLen = expand(i, i + 1);

        int len = max(oddLen, evenLen);
        if (len > maxLen) {
            maxLen = len;
            start = i - (len - 1) / 2;
        }
    }

    return s.substr(start, maxLen);
}`,
      explanation: `C++ version tracking start index and length.

The formula start = i - (len - 1) / 2 works for both odd and even lengths:
- Odd (len=5, i=2): start = 2 - (5-1)/2 = 2 - 2 = 0. Palindrome is s[0..4]
- Even (len=4, i=1): start = 1 - (4-1)/2 = 1 - 1 = 0. Palindrome is s[0..3]

Alternative: DP approach with O(n^2) time and space
- dp[i][j] = true if s[i..j] is palindrome
- Fills in order of substring length`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public String longestPalindrome(String s) {
    int n = s.length();
    int start = 0, maxLen = 1;

    for (int i = 0; i < n; i++) {
        // Odd length
        int len1 = expand(s, i, i);
        // Even length
        int len2 = expand(s, i, i + 1);

        int len = Math.max(len1, len2);
        if (len > maxLen) {
            maxLen = len;
            start = i - (len - 1) / 2;
        }
    }

    return s.substring(start, start + maxLen);
}

private int expand(String s, int left, int right) {
    while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
        left--;
        right++;
    }
    return right - left - 1;
}`,
      explanation: `Java version with helper method.

Why expand around center works:
- Any palindrome has a "center" (middle char or gap between two chars)
- If we know the center, we can find the palindrome by expanding
- We try all possible centers

Comparison of approaches:
- Expand around center: O(n^2) time, O(1) space - best for interviews
- DP: O(n^2) time, O(n^2) space - useful if you need all palindrome info
- Manacher's: O(n) time, O(n) space - complex, rarely asked`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "babad". result = "".',
      state: { s: 'babad', result: '""' },
    },
    {
      step: 2,
      description: 'i=0: odd expand(0,0)="b". even expand(0,1): b!=a, length 0.',
      state: { i: '0', odd: 'b', even: '""', result: 'b' },
    },
    {
      step: 3,
      description: 'i=1: odd expand(1,1)="a", expands to "bab" (len 3). even expand(1,2): a!=b.',
      state: { i: '1', odd: 'bab', result: 'bab' },
    },
    {
      step: 4,
      description: 'i=2: odd expand(2,2)="b", expands to "aba" (len 3). Same length as "bab".',
      state: { i: '2', odd: 'aba', result: 'bab (unchanged)' },
    },
    {
      step: 5,
      description: 'i=3: odd "a" (len 1). i=4: odd "d" (len 1). No improvements.',
      state: { result: 'bab' },
    },
    {
      step: 6,
      description: 'Return "bab" (or "aba" both valid).',
      state: { result: 'bab' },
    },
  ],
};
