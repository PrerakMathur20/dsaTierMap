import type { ProblemContent } from '../types';

export const content2: ProblemContent = {
  statement: `Given a string s and an integer k, find the length of the longest substring that contains at most k distinct characters after replacing at most k characters. You can replace any character with any other uppercase English letter.`,

  examples: [
    {
      input: 's = "ABAB", k = 2',
      output: '4',
      explanation: 'Replace both A\'s with B\'s (or vice versa). The entire string becomes "BBBB" or "AAAA", which has length 4.',
    },
    {
      input: 's = "AABABBA", k = 1',
      output: '4',
      explanation: 'Replace the one B at index 3 with A to get "AAAABBA", giving us "AAAA" with length 4. Alternatively, replace the A at index 0 to get "BABABBA" and the substring "BABB" -> "BBBB" works too.',
    },
  ],

  constraints: [
    '1 <= s.length <= 10^5',
    's consists of only uppercase English letters',
    '0 <= k <= s.length',
  ],

  hints: [
    'Think about what makes a valid window. If we have a window of length L, how many replacements do we need to make it all one character?',
    'If the most frequent character in the window appears F times, then we need (window_length - F) replacements to make all characters the same.',
    'A window is valid if (window_length - max_frequency) <= k. How can we efficiently track the max frequency?',
    'Use a frequency map for characters in the current window. When expanding, you only need to update max_frequency if the new character has a higher count.',
    'Key insight: when shrinking the window, you do not need to update max_frequency downward. A "stale" max_frequency only makes the window shrink unnecessarily, but never affects correctness.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each starting position, try all ending positions. For each substring, count character frequencies and check if (length - max_freq) <= k.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(26) = O(1)',
      whenToUse: 'Only for small inputs or understanding the problem.',
    },
    {
      name: 'Optimized',
      summary: 'Sliding window with a frequency map. Track the maximum frequency character count. Shrink the window when (window_length - max_freq) > k. The max_freq is only updated when we find a higher frequency (never decreased when shrinking).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(26) = O(1)',
      whenToUse: 'This is the optimal approach. The trick of not updating max_freq downward is key to achieving O(n) time.',
    },
    {
      name: 'Best',
      summary: 'Same as Optimized. The "stale max_freq" technique means we only ever increase our window size when we find a better answer, making this elegant and efficient.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(26) = O(1)',
      whenToUse: 'Standard optimal solution for this problem.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def characterReplacement(s: str, k: int) -> int:
    count = {}  # char -> frequency in window
    left = 0
    max_freq = 0
    max_length = 0

    for right in range(len(s)):
        # Add character to window
        count[s[right]] = count.get(s[right], 0) + 1

        # Update max frequency (only increases, never decreases)
        max_freq = max(max_freq, count[s[right]])

        # Window is invalid if we need more than k replacements
        # (window_length - max_freq) > k means too many chars to replace
        while (right - left + 1) - max_freq > k:
            count[s[left]] -= 1
            left += 1

        max_length = max(max_length, right - left + 1)

    return max_length`,
      explanation: `We maintain a sliding window and track character frequencies within it.

The key insight is the validity condition: a window is valid if (window_length - max_freq) <= k. This is because we can replace all non-majority characters with the majority character using at most k replacements.

When we add a new character, we update max_freq only if this character now has the highest count. We never decrease max_freq when shrinking the window.

This "stale max_freq" is safe because:
1. If max_freq is stale (too high), the window appears more valid than it is
2. This only causes us to shrink the window less than necessary
3. We can only find a longer valid window if we get a new max_freq anyway

The result is clean O(n) code without needing to recompute max frequency after each shrink.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int characterReplacement(string s, int k) {
    vector<int> count(26, 0);
    int left = 0;
    int maxFreq = 0;
    int maxLength = 0;

    for (int right = 0; right < s.size(); right++) {
        // Add character to window
        count[s[right] - 'A']++;

        // Update max frequency
        maxFreq = max(maxFreq, count[s[right] - 'A']);

        // Shrink if window needs more than k replacements
        while ((right - left + 1) - maxFreq > k) {
            count[s[left] - 'A']--;
            left++;
        }

        maxLength = max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
      explanation: `C++ version using a fixed-size array of 26 integers for character counts (since input is only uppercase letters).

We convert characters to indices using (s[right] - 'A'), giving values 0-25 for A-Z.

The logic is identical: expand right, update max frequency, shrink left if needed, track maximum window size.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int characterReplacement(String s, int k) {
    int[] count = new int[26];
    int left = 0;
    int maxFreq = 0;
    int maxLength = 0;

    for (int right = 0; right < s.length(); right++) {
        // Add character to window
        count[s.charAt(right) - 'A']++;

        // Update max frequency
        maxFreq = Math.max(maxFreq, count[s.charAt(right) - 'A']);

        // Shrink if window needs more than k replacements
        while ((right - left + 1) - maxFreq > k) {
            count[s.charAt(left) - 'A']--;
            left++;
        }

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
      explanation: `Java implementation using an int array of size 26.

We use s.charAt(index) - 'A' to convert characters to array indices.

The invariant maintained: after each iteration, the window [left, right] is valid (needs at most k replacements) and maxLength tracks the longest valid window seen so far.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Initialize with s = "AABABBA", k = 1. Set left = 0, max_freq = 0, max_length = 0.',
      state: { left: '0', right: '-', max_freq: '0', max_length: '0', count: '{}', window: '-' },
    },
    {
      step: 2,
      description: 'right = 0, char = "A". count[A] = 1. max_freq = 1. Window "A" needs 0 replacements. Valid.',
      state: { left: '0', right: '0', max_freq: '1', max_length: '1', count: '{A:1}', window: '"A"' },
    },
    {
      step: 3,
      description: 'right = 1, char = "A". count[A] = 2. max_freq = 2. Window "AA" needs 0 replacements. Valid.',
      state: { left: '0', right: '1', max_freq: '2', max_length: '2', count: '{A:2}', window: '"AA"' },
    },
    {
      step: 4,
      description: 'right = 2, char = "B". count[B] = 1. max_freq stays 2. Window "AAB" needs 1 replacement. Valid (1 <= k).',
      state: { left: '0', right: '2', max_freq: '2', max_length: '3', count: '{A:2,B:1}', window: '"AAB"' },
    },
    {
      step: 5,
      description: 'right = 3, char = "A". count[A] = 3. max_freq = 3. Window "AABA" needs 1 replacement. Valid.',
      state: { left: '0', right: '3', max_freq: '3', max_length: '4', count: '{A:3,B:1}', window: '"AABA"' },
    },
    {
      step: 6,
      description: 'right = 4, char = "B". count[B] = 2. max_freq stays 3. Window "AABAB" length 5, needs 5-3=2 replacements. Invalid (2 > k=1). Shrink.',
      state: { left: '0', right: '4', max_freq: '3', max_length: '4', count: '{A:3,B:2}', window: '"AABAB" (invalid)' },
    },
    {
      step: 7,
      description: 'Shrink: remove s[0]="A", count[A]=2, left=1. Window "ABAB" length 4, needs 4-3=1 replacement. Valid now.',
      state: { left: '1', right: '4', max_freq: '3', max_length: '4', count: '{A:2,B:2}', window: '"ABAB"' },
    },
    {
      step: 8,
      description: 'right = 5, char = "B". count[B] = 3. max_freq = 3. Window "ABABB" length 5, needs 5-3=2. Invalid. Shrink.',
      state: { left: '1', right: '5', max_freq: '3', max_length: '4', count: '{A:2,B:3}', window: '"ABABB" (invalid)' },
    },
    {
      step: 9,
      description: 'Shrink: remove s[1]="A", count[A]=1, left=2. Window "BABB" length 4, needs 4-3=1. Valid.',
      state: { left: '2', right: '5', max_freq: '3', max_length: '4', count: '{A:1,B:3}', window: '"BABB"' },
    },
    {
      step: 10,
      description: 'right = 6, char = "A". count[A] = 2. max_freq stays 3. Window "BABBA" length 5, needs 5-3=2. Invalid. Shrink to get "ABBA". Final answer: 4.',
      state: { left: '3', right: '6', max_freq: '3', max_length: '4', count: '{A:2,B:2}', window: '"ABBA"' },
    },
  ],
};
