import type { ProblemContent } from '../types';

export const content1: ProblemContent = {
  statement: `Given a string, find the length of the longest substring that contains no duplicate characters. A substring is a contiguous sequence of characters within the string.`,

  examples: [
    {
      input: 's = "abcabcbb"',
      output: '3',
      explanation: 'The longest substring without repeating characters is "abc", which has length 3. Note that "bca" and "cab" are also valid answers.',
    },
    {
      input: 's = "bbbbb"',
      output: '1',
      explanation: 'Every character is the same, so the longest substring without duplicates is just "b" with length 1.',
    },
    {
      input: 's = "pwwkew"',
      output: '3',
      explanation: 'The answer is "wke" with length 3. Note that "pwke" is a subsequence, not a substring, so it does not count.',
    },
  ],

  constraints: [
    '0 <= s.length <= 5 * 10^4',
    's consists of English letters, digits, symbols and spaces',
  ],

  hints: [
    'Think about what information you need to track as you scan through the string. How do you know if a character is a duplicate?',
    'A Set or HashMap can help you track which characters are currently in your window. What should trigger the window to shrink?',
    'When you encounter a duplicate, you need to shrink the window from the left until the duplicate is removed. Can you do this efficiently?',
    'Instead of shrinking one character at a time, can you jump directly to the position after the previous occurrence of the duplicate character?',
    'Use a HashMap to store each character and its most recent index. When you find a duplicate, move the left pointer to max(left, lastIndex + 1).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check every possible substring and verify if it contains all unique characters. For each starting position, extend the substring until a duplicate is found.',
      timeComplexity: 'O(n^3)',
      spaceComplexity: 'O(min(n, m)) where m is the character set size',
      whenToUse: 'Only for understanding the problem. Too slow for any practical input.',
    },
    {
      name: 'Optimized',
      summary: 'Use a sliding window with a HashSet. Expand the right pointer to include new characters. When a duplicate is found, shrink from the left by removing characters one by one until the duplicate is gone.',
      timeComplexity: 'O(2n) = O(n)',
      spaceComplexity: 'O(min(n, m)) where m is the character set size',
      whenToUse: 'Good general solution. Each character is visited at most twice (once by right pointer, once by left pointer).',
    },
    {
      name: 'Best',
      summary: 'Use a sliding window with a HashMap that stores each character\'s most recent index. When a duplicate is found, jump the left pointer directly to one position after the previous occurrence, skipping unnecessary iterations.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(min(n, m)) where m is the character set size',
      whenToUse: 'Optimal solution. Each character is processed exactly once. The left pointer only moves forward, never backwards.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def lengthOfLongestSubstring(s: str) -> int:
    char_set = set()
    left = 0
    max_length = 0

    for right in range(len(s)):
        # Shrink window until duplicate is removed
        while s[right] in char_set:
            char_set.remove(s[left])
            left += 1

        # Add current character and update max
        char_set.add(s[right])
        max_length = max(max_length, right - left + 1)

    return max_length`,
      explanation: `We maintain a sliding window [left, right] containing only unique characters.

The outer loop expands the window by moving 'right' forward one position at a time.

Before adding s[right] to our set, we check if it already exists. If it does, we have a duplicate. The while loop shrinks the window from the left, removing characters from the set until the duplicate is gone.

After handling any duplicates, we safely add s[right] to the set and update our maximum length.

The key insight is that both pointers only move forward, so each character is added and removed from the set at most once, giving us O(n) time.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int lengthOfLongestSubstring(string s) {
    unordered_set<char> charSet;
    int left = 0;
    int maxLength = 0;

    for (int right = 0; right < s.size(); right++) {
        // Shrink window until duplicate is removed
        while (charSet.count(s[right])) {
            charSet.erase(s[left]);
            left++;
        }

        // Add current character and update max
        charSet.insert(s[right]);
        maxLength = max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
      explanation: `Same logic as the Python solution using an unordered_set for O(1) lookups.

We use charSet.count(s[right]) to check for duplicates (returns 1 if present, 0 if not).

The window [left, right] always contains unique characters. When we find a duplicate at position right, we shrink from the left until that character is removed.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int lengthOfLongestSubstring(String s) {
    Set<Character> charSet = new HashSet<>();
    int left = 0;
    int maxLength = 0;

    for (int right = 0; right < s.length(); right++) {
        // Shrink window until duplicate is removed
        while (charSet.contains(s.charAt(right))) {
            charSet.remove(s.charAt(left));
            left++;
        }

        // Add current character and update max
        charSet.add(s.charAt(right));
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
      explanation: `Java implementation using HashSet for character tracking.

Note that we use s.charAt(index) to access characters since Java Strings are not directly indexable with brackets.

The algorithm maintains the invariant that charSet contains exactly the characters in s[left..right] after each iteration.`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def lengthOfLongestSubstring(s: str) -> int:
    char_index = {}  # char -> most recent index
    left = 0
    max_length = 0

    for right in range(len(s)):
        # If char seen before and within current window, jump left pointer
        if s[right] in char_index and char_index[s[right]] >= left:
            left = char_index[s[right]] + 1

        # Update character's most recent position
        char_index[s[right]] = right
        max_length = max(max_length, right - left + 1)

    return max_length`,
      explanation: `Instead of removing characters one by one, we store each character's most recent index in a HashMap.

When we encounter s[right], we check if it was seen before AND if its previous position is within our current window (>= left). If both conditions are true, we jump left directly to one position after the previous occurrence.

The condition 'char_index[s[right]] >= left' is crucial. Without it, we might incorrectly shrink the window for a character that's no longer in our current window (was already excluded by a previous jump).

This eliminates the inner while loop entirely, making the solution cleaner and faster in practice.`,
    },
    {
      approach: 'Best',
      language: 'C++',
      code: `int lengthOfLongestSubstring(string s) {
    unordered_map<char, int> charIndex;
    int left = 0;
    int maxLength = 0;

    for (int right = 0; right < s.size(); right++) {
        // If char seen and within window, jump left pointer
        if (charIndex.count(s[right]) && charIndex[s[right]] >= left) {
            left = charIndex[s[right]] + 1;
        }

        // Update character's position
        charIndex[s[right]] = right;
        maxLength = max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
      explanation: `C++ version using unordered_map for O(1) average lookups and updates.

We first check if the character exists in our map using count(), then verify it's within our current window before jumping the left pointer.`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> charIndex = new HashMap<>();
    int left = 0;
    int maxLength = 0;

    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);

        // If char seen and within window, jump left pointer
        if (charIndex.containsKey(c) && charIndex.get(c) >= left) {
            left = charIndex.get(c) + 1;
        }

        // Update character's position
        charIndex.put(c, right);
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
      explanation: `Java version using HashMap. We extract the character to a variable 'c' to avoid repeated charAt() calls.

The HashMap stores Character to Integer mappings, automatically handling the boxing/unboxing of char to Character.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Initialize with s = "abcabcbb". Set left = 0, max_length = 0, char_index = {}.',
      state: { left: '0', right: '-', max_length: '0', char_index: '{}', window: '-' },
    },
    {
      step: 2,
      description: 'right = 0, s[0] = "a". Not in char_index. Add a -> 0. Window is "a", length 1.',
      state: { left: '0', right: '0', max_length: '1', char_index: '{a:0}', window: '"a"' },
    },
    {
      step: 3,
      description: 'right = 1, s[1] = "b". Not in char_index. Add b -> 1. Window is "ab", length 2.',
      state: { left: '0', right: '1', max_length: '2', char_index: '{a:0,b:1}', window: '"ab"' },
    },
    {
      step: 4,
      description: 'right = 2, s[2] = "c". Not in char_index. Add c -> 2. Window is "abc", length 3.',
      state: { left: '0', right: '2', max_length: '3', char_index: '{a:0,b:1,c:2}', window: '"abc"' },
    },
    {
      step: 5,
      description: 'right = 3, s[3] = "a". Found in char_index at index 0, which is >= left (0). Jump left to 0 + 1 = 1. Update a -> 3. Window is "bca", length 3.',
      state: { left: '1', right: '3', max_length: '3', char_index: '{a:3,b:1,c:2}', window: '"bca"' },
    },
    {
      step: 6,
      description: 'right = 4, s[4] = "b". Found at index 1, which is >= left (1). Jump left to 1 + 1 = 2. Update b -> 4. Window is "cab", length 3.',
      state: { left: '2', right: '4', max_length: '3', char_index: '{a:3,b:4,c:2}', window: '"cab"' },
    },
    {
      step: 7,
      description: 'right = 5, s[5] = "c". Found at index 2, which is >= left (2). Jump left to 2 + 1 = 3. Update c -> 5. Window is "abc", length 3.',
      state: { left: '3', right: '5', max_length: '3', char_index: '{a:3,b:4,c:5}', window: '"abc"' },
    },
    {
      step: 8,
      description: 'right = 6, s[6] = "b". Found at index 4, which is >= left (3). Jump left to 4 + 1 = 5. Update b -> 6. Window is "cb", length 2.',
      state: { left: '5', right: '6', max_length: '3', char_index: '{a:3,b:6,c:5}', window: '"cb"' },
    },
    {
      step: 9,
      description: 'right = 7, s[7] = "b". Found at index 6, which is >= left (5). Jump left to 6 + 1 = 7. Update b -> 7. Window is "b", length 1. Final answer: 3.',
      state: { left: '7', right: '7', max_length: '3', char_index: '{a:3,b:7,c:5}', window: '"b"' },
    },
  ],
};
