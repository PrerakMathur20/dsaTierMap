import type { ProblemContent } from '../types';

export const content118: ProblemContent = {
  statement: `Given a string s, return the longest palindromic substring in s. However, solve this using a more efficient string matching approach rather than expanding around centers.`,

  examples: [
    {
      input: 's = "babad"',
      output: '"bab"',
      explanation: '"aba" is also valid.',
    },
    {
      input: 's = "cbbd"',
      output: '"bb"',
      explanation: 'Longest palindrome is "bb".',
    },
  ],

  constraints: [
    '1 <= s.length <= 1000',
    's consist of only digits and English letters',
  ],

  hints: [
    'Manacher\'s algorithm achieves O(n) time.',
    'Transform string with separators to handle even/odd lengths.',
    'Use previously computed palindrome info to skip redundant checks.',
    'Track center and right boundary of known palindrome.',
    'Mirror property reduces comparisons.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all substrings for palindrome.',
      timeComplexity: 'O(n³)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Very slow.',
    },
    {
      name: 'Optimized',
      summary: 'Expand around center for each position.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Good practical solution.',
    },
    {
      name: 'Best',
      summary: 'Manacher\'s algorithm with O(n) time.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal but complex.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def longestPalindrome(s: str) -> str:
    def expand(left, right):
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        return left + 1, right - 1

    start, end = 0, 0

    for i in range(len(s)):
        # Odd length palindrome
        l1, r1 = expand(i, i)

        # Even length palindrome
        l2, r2 = expand(i, i + 1)

        if r1 - l1 > end - start:
            start, end = l1, r1
        if r2 - l2 > end - start:
            start, end = l2, r2

    return s[start:end + 1]`,
      explanation: `Expand around center approach.

For each position i:
- Try as center of odd-length palindrome (i, i)
- Try as left center of even-length palindrome (i, i+1)

expand(left, right):
- Expand while characters match
- Return boundaries of palindrome

Track best palindrome found.

Time: O(n²) - n centers, up to n expansion each
Space: O(1) - only tracking indices

This is the most practical solution for interviews.
Manacher's is optimal but rarely expected.`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def longestPalindrome(s: str) -> str:
    # Transform: "abc" -> "#a#b#c#"
    t = '#' + '#'.join(s) + '#'
    n = len(t)
    p = [0] * n  # Palindrome radius at each position

    center = 0  # Center of rightmost known palindrome
    right = 0   # Right boundary

    for i in range(n):
        # Mirror position
        mirror = 2 * center - i

        if i < right:
            p[i] = min(right - i, p[mirror])

        # Try to expand
        while i - p[i] - 1 >= 0 and i + p[i] + 1 < n and \\
              t[i - p[i] - 1] == t[i + p[i] + 1]:
            p[i] += 1

        # Update center and right if expanded past right
        if i + p[i] > right:
            center = i
            right = i + p[i]

    # Find maximum palindrome
    max_len = max(p)
    center_idx = p.index(max_len)

    # Convert back to original indices
    start = (center_idx - max_len) // 2
    return s[start:start + max_len]`,
      explanation: `Manacher's Algorithm - O(n) time.

Transform string:
- Insert '#' between chars and at ends
- "abc" -> "#a#b#c#"
- This handles both odd and even palindromes uniformly

p[i] = radius of palindrome centered at i in transformed string

Key insight: Use previously computed palindromes.

If i is within known palindrome (i < right):
- Mirror i around center to get mirror position
- p[i] >= min(p[mirror], right - i) initially

Then try expanding from that point.

Update center and right when we find a palindrome
extending beyond current right.

Time: O(n) - each position expanded at most once
Space: O(n) - for transformed string and p array

This is the optimal algorithm but complex to implement
and explain. Expand around center is preferred in interviews.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

string longestPalindrome(string s) {
    int n = s.size(), start = 0, maxLen = 1;

    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }
        // palindrome is s[l+1 .. r-1]
        if (r - l - 1 > maxLen) {
            maxLen = r - l - 1;
            start = l + 1;
        }
    };

    for (int i = 0; i < n; i++) {
        expand(i, i);       // odd length
        expand(i, i + 1);   // even length
    }

    return s.substr(start, maxLen);
}`,
      explanation: `Expand around center approach.

For each index, expand as the center of an odd-length palindrome, and as the left-center of an even-length palindrome. Track the longest palindrome found.

Time: O(n^2)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public String longestPalindrome(String s) {
    int start = 0, end = 0;

    for (int i = 0; i < s.length(); i++) {
        int len1 = expandAroundCenter(s, i, i);     // Odd
        int len2 = expandAroundCenter(s, i, i + 1); // Even
        int len = Math.max(len1, len2);

        if (len > end - start) {
            start = i - (len - 1) / 2;
            end = i + len / 2;
        }
    }

    return s.substring(start, end + 1);
}

private int expandAroundCenter(String s, int left, int right) {
    while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
        left--;
        right++;
    }
    return right - left - 1;  // Length of palindrome
}`,
      explanation: `Java implementation of expand around center.

Returns length instead of indices, then calculates indices from center.

Index calculation:
- Center is at i (odd) or between i and i+1 (even)
- start = i - (len - 1) / 2
- end = i + len / 2

For odd length 5 centered at i=2:
- start = 2 - 2 = 0
- end = 2 + 2 = 4

This is the recommended approach for interviews:
- Easy to explain
- Easy to implement correctly
- O(n²) is usually acceptable

Manacher's is "nice to know" but rarely required.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "babad". Try center at i=0 (\'b\').',
      state: { center: '0', odd: 'b (len 1)', even: 'none' },
    },
    {
      step: 2,
      description: 'i=1 (\'a\'). Expand (1,1): b!=b, len=1. Expand (1,2): a!=b, len=0.',
      state: { center: '1', best: 'b' },
    },
    {
      step: 3,
      description: 'i=2 (\'b\'). Expand (2,2): a==a, b!=d, len=3 "aba".',
      state: { center: '2', palindrome: 'aba', best: 'aba' },
    },
    {
      step: 4,
      description: 'i=3 (\'a\'). Expand: len=1.',
      state: { center: '3', best: 'aba' },
    },
    {
      step: 5,
      description: 'i=4 (\'d\'). Expand: len=1. Done. Return "bab" or "aba".',
      state: { result: '"bab"' },
    },
  ],
};
