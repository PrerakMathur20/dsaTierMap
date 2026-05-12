import type { ProblemContent } from '../types';

export const content6: ProblemContent = {
  statement: `Given two strings s1 and s2, return true if s2 contains a permutation of s1, otherwise return false. In other words, return true if one of s1's permutations is a substring of s2.`,

  examples: [
    {
      input: 's1 = "ab", s2 = "eidbaooo"',
      output: 'true',
      explanation: 's2 contains the permutation "ba" of s1.',
    },
    {
      input: 's1 = "ab", s2 = "eidboaoo"',
      output: 'false',
      explanation: 'No permutation of "ab" exists as a contiguous substring in s2.',
    },
  ],

  constraints: [
    '1 <= s1.length, s2.length <= 10^4',
    's1 and s2 consist of lowercase English letters',
  ],

  hints: [
    'A permutation has the same character frequencies as the original string, just in different order.',
    'You need to find a substring of s2 with the same length as s1 and the same character frequencies.',
    'Use a fixed-size sliding window of length s1.length over s2.',
    'Instead of comparing full frequency arrays for each window, track how many characters match as you slide.',
    'When a character enters the window, check if it now matches the required count. When it leaves, check if it becomes unmatched.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Generate all permutations of s1 and check if any is a substring of s2.',
      timeComplexity: 'O(n! * m) where n = len(s1), m = len(s2)',
      spaceComplexity: 'O(n!)',
      whenToUse: 'Not practical. Only for understanding.',
    },
    {
      name: 'Optimized',
      summary: 'Fixed-size sliding window with character frequency comparison. Use a count of matched characters to avoid comparing full arrays each time.',
      timeComplexity: 'O(n + m) where n = len(s1), m = len(s2)',
      spaceComplexity: 'O(26) = O(1)',
      whenToUse: 'Optimal solution. Each character is processed once.',
    },
    {
      name: 'Best',
      summary: 'Same as Optimized. The key optimization is tracking the "match count" that updates incrementally rather than recomputing from scratch.',
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard approach for anagram/permutation substring problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def checkInclusion(s1: str, s2: str) -> bool:
    if len(s1) > len(s2):
        return False

    # Count characters in s1
    s1_count = [0] * 26
    s2_count = [0] * 26

    for c in s1:
        s1_count[ord(c) - ord('a')] += 1

    # Initialize window with first len(s1) - 1 characters
    window_size = len(s1)

    for i in range(len(s2)):
        # Add character entering window
        s2_count[ord(s2[i]) - ord('a')] += 1

        # Remove character leaving window (if window is full)
        if i >= window_size:
            s2_count[ord(s2[i - window_size]) - ord('a')] -= 1

        # Check if counts match (window is full)
        if i >= window_size - 1 and s1_count == s2_count:
            return True

    return False`,
      explanation: `We use a fixed-size sliding window of length len(s1).

First, count character frequencies in s1. Then slide a window of the same size across s2, maintaining character counts.

For each position i:
1. Add s2[i] to the window count
2. If the window is too big (i >= window_size), remove the leftmost character
3. If the window is exactly the right size, compare frequency arrays

The comparison s1_count == s2_count in Python compares all 26 elements, but this is still O(1) since array size is constant.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `bool checkInclusion(string s1, string s2) {
    if (s1.length() > s2.length()) return false;

    vector<int> s1Count(26, 0), s2Count(26, 0);

    // Count s1 characters
    for (char c : s1) {
        s1Count[c - 'a']++;
    }

    int windowSize = s1.length();

    for (int i = 0; i < s2.length(); i++) {
        // Add character to window
        s2Count[s2[i] - 'a']++;

        // Remove character leaving window
        if (i >= windowSize) {
            s2Count[s2[i - windowSize] - 'a']--;
        }

        // Check if counts match
        if (i >= windowSize - 1 && s1Count == s2Count) {
            return true;
        }
    }

    return false;
}`,
      explanation: `C++ allows direct vector comparison with ==, which compares element by element.

We use vectors of size 26 initialized to 0 for character counts.

The window always has exactly windowSize characters once i >= windowSize - 1.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public boolean checkInclusion(String s1, String s2) {
    if (s1.length() > s2.length()) return false;

    int[] s1Count = new int[26];
    int[] s2Count = new int[26];

    // Count s1 characters
    for (char c : s1.toCharArray()) {
        s1Count[c - 'a']++;
    }

    int windowSize = s1.length();

    for (int i = 0; i < s2.length(); i++) {
        // Add character to window
        s2Count[s2.charAt(i) - 'a']++;

        // Remove character leaving window
        if (i >= windowSize) {
            s2Count[s2.charAt(i - windowSize) - 'a']--;
        }

        // Check if counts match
        if (i >= windowSize - 1 && Arrays.equals(s1Count, s2Count)) {
            return true;
        }
    }

    return false;
}`,
      explanation: `Java requires Arrays.equals() for array comparison (== would compare references).

The algorithm maintains the invariant that s2Count contains counts for exactly the last windowSize characters once the window is fully formed.`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def checkInclusion(s1: str, s2: str) -> bool:
    if len(s1) > len(s2):
        return False

    s1_count = [0] * 26
    s2_count = [0] * 26

    for c in s1:
        s1_count[ord(c) - ord('a')] += 1

    window_size = len(s1)
    matches = 0  # Count of positions where s1_count[i] == s2_count[i]

    # Initialize matches count
    for i in range(26):
        if s1_count[i] == s2_count[i]:
            matches += 1

    for i in range(len(s2)):
        idx = ord(s2[i]) - ord('a')

        # Before adding: check if this position was matching
        if s1_count[idx] == s2_count[idx]:
            matches -= 1
        s2_count[idx] += 1
        if s1_count[idx] == s2_count[idx]:
            matches += 1

        # Remove character if window is full
        if i >= window_size:
            idx = ord(s2[i - window_size]) - ord('a')
            if s1_count[idx] == s2_count[idx]:
                matches -= 1
            s2_count[idx] -= 1
            if s1_count[idx] == s2_count[idx]:
                matches += 1

        # All 26 positions match
        if matches == 26:
            return True

    return False`,
      explanation: `This optimization tracks how many of the 26 character positions have matching counts.

Initially, all positions where both counts are 0 are "matching" (most of them).

When adding/removing a character:
1. If the position was matching, decrement matches
2. Update the count
3. If the position is now matching, increment matches

When matches == 26, all positions match, meaning the arrays are equal.

This avoids comparing all 26 elements each iteration, though the theoretical complexity is the same.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Initialize with s1 = "ab", s2 = "eidbaooo". s1_count = [1,1,0,...], window_size = 2.',
      state: { i: '-', s2_count: '[0,0,...]', window: '-', matches: '24 (most zeros match)' },
    },
    {
      step: 2,
      description: 'i = 0, add "e". s2_count[4] = 1. Position 4 was matching (0==0), now not matching. Window = "e" (not full).',
      state: { i: '0', s2_count: '[0,0,0,0,1,...]', window: '"e"', matches: '23' },
    },
    {
      step: 3,
      description: 'i = 1, add "i". s2_count[8] = 1. Window = "ei" (full). Check: matches != 26.',
      state: { i: '1', s2_count: '[0,0,0,0,1,0,0,0,1,...]', window: '"ei"', matches: '22' },
    },
    {
      step: 4,
      description: 'i = 2, add "d", remove "e". s2_count[3] = 1, s2_count[4] = 0. Window = "id". matches != 26.',
      state: { i: '2', s2_count: '[0,0,0,1,0,0,0,0,1,...]', window: '"id"', matches: '23' },
    },
    {
      step: 5,
      description: 'i = 3, add "b", remove "i". s2_count[1] = 1, s2_count[8] = 0. Window = "db". Position 1 now matches!',
      state: { i: '3', s2_count: '[0,1,0,1,...]', window: '"db"', matches: '24' },
    },
    {
      step: 6,
      description: 'i = 4, add "a", remove "d". s2_count[0] = 1, s2_count[3] = 0. Window = "ba". Position 0 now matches! matches = 26!',
      state: { i: '4', s2_count: '[1,1,0,0,...]', window: '"ba"', matches: '26' },
    },
    {
      step: 7,
      description: 'matches == 26 means s1_count == s2_count. "ba" is a permutation of "ab". Return true.',
      state: { i: '4', s2_count: '[1,1,0,...]', window: '"ba"', matches: '26 (MATCH!)' },
    },
  ],
};
