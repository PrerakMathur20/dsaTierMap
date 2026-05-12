import type { ProblemContent } from '../types';

export const content59: ProblemContent = {
  statement: `A message containing letters from A-Z can be encoded into numbers using the mapping: 'A' -> "1", 'B' -> "2", ..., 'Z' -> "26". To decode an encoded message, all the digits must be grouped then mapped back into letters. Given a string s containing only digits, return the number of ways to decode it.`,

  examples: [
    {
      input: 's = "12"',
      output: '2',
      explanation: '"12" could be decoded as "AB" (1 2) or "L" (12).',
    },
    {
      input: 's = "226"',
      output: '3',
      explanation: '"226" could be decoded as "BZ" (2 26), "VF" (22 6), or "BBF" (2 2 6).',
    },
    {
      input: 's = "06"',
      output: '0',
      explanation: '"06" cannot be decoded. "6" is valid but not "06".',
    },
  ],

  constraints: [
    '1 <= s.length <= 100',
    's contains only digits and may contain leading zero(s)',
  ],

  hints: [
    'Similar to climbing stairs but with validity constraints.',
    'dp[i] = number of ways to decode s[0..i-1].',
    'Can use single digit (if valid) or two digits (if valid 10-26).',
    'dp[i] = dp[i-1] (if s[i-1] valid) + dp[i-2] (if s[i-2..i-1] valid)',
    'Handle leading zeros carefully - "0" alone is invalid.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Recursively try all valid groupings.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Too slow.',
    },
    {
      name: 'Optimized',
      summary: 'DP: dp[i] counts ways considering validity of 1-digit and 2-digit numbers.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) or O(1)',
      whenToUse: 'Standard solution.',
    },
    {
      name: 'Best',
      summary: 'Space-optimized DP using only two variables.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def numDecodings(s: str) -> int:
    if not s or s[0] == '0':
        return 0

    n = len(s)
    prev2, prev1 = 1, 1  # dp[0], dp[1]

    for i in range(2, n + 1):
        current = 0

        # Single digit decode
        if s[i - 1] != '0':
            current += prev1

        # Two digit decode
        two_digit = int(s[i - 2:i])
        if 10 <= two_digit <= 26:
            current += prev2

        prev2, prev1 = prev1, current

    return prev1`,
      explanation: `DP similar to climbing stairs but with validity checks.

dp[i] = ways to decode s[0..i-1]

Transitions:
1. Use s[i-1] as single digit: valid if s[i-1] != '0'
   - Add dp[i-1] ways
2. Use s[i-2..i-1] as two digits: valid if 10 <= value <= 26
   - Add dp[i-2] ways

Why 10 <= two_digit?
- "01" to "09" are invalid (leading zero)
- "10" to "26" are valid

Space optimized to O(1) since we only need last two values.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int numDecodings(string s) {
    if (s.empty() || s[0] == '0') return 0;

    int n = s.size();
    int prev2 = 1, prev1 = 1;

    for (int i = 2; i <= n; i++) {
        int current = 0;

        // Single digit
        if (s[i - 1] != '0') {
            current += prev1;
        }

        // Two digits
        int twoDigit = stoi(s.substr(i - 2, 2));
        if (twoDigit >= 10 && twoDigit <= 26) {
            current += prev2;
        }

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      explanation: `C++ implementation.

Edge cases:
- Empty string: return 0
- Leading zero "0...": return 0
- Contains "00": return 0 (can't decode)
- "10", "20": only one way (as two digits)
- "30"-"99" except valid: only one way (separate digits if valid)

The algorithm naturally handles these through the validity checks.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int numDecodings(String s) {
    if (s == null || s.isEmpty() || s.charAt(0) == '0') {
        return 0;
    }

    int n = s.length();
    int prev2 = 1, prev1 = 1;

    for (int i = 2; i <= n; i++) {
        int current = 0;

        // Single digit
        if (s.charAt(i - 1) != '0') {
            current += prev1;
        }

        // Two digits
        int twoDigit = Integer.parseInt(s.substring(i - 2, i));
        if (twoDigit >= 10 && twoDigit <= 26) {
            current += prev2;
        }

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      explanation: `Java version.

This problem is often compared to Climbing Stairs:
- Climbing Stairs: always can take 1 or 2 steps
- Decode Ways: can take 1 step if valid, 2 steps if valid

The validity constraints make this problem trickier:
- '0' alone is invalid
- Leading zeros in two-digit numbers are invalid
- Only 10-26 are valid two-digit codes

Follow-up: Decode Ways II with '*' as wildcard (harder).`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "226". prev2 = 1, prev1 = 1.',
      state: { s: '226', prev2: '1', prev1: '1' },
    },
    {
      step: 2,
      description: 'i=2: Single digit s[1]="2" valid. Two digit "22" (10-26) valid. current = 1+1 = 2.',
      state: { i: '2', current: '2', prev2: '1', prev1: '2' },
    },
    {
      step: 3,
      description: 'i=3: Single digit s[2]="6" valid (+prev1=2). Two digit "26" valid (+prev2=1). current = 3.',
      state: { i: '3', current: '3' },
    },
    {
      step: 4,
      description: 'Return 3. Decodings: "BBF"(2,2,6), "BZ"(2,26), "VF"(22,6).',
      state: { result: '3' },
    },
  ],
};
