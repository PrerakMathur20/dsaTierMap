import type { ProblemContent } from '../types';

export const content152: ProblemContent = {
  statement: `Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1.`,

  examples: [
    {
      input: 's = "leetcode"',
      output: '0',
      explanation: 'l is the first unique character.',
    },
    {
      input: 's = "loveleetcode"',
      output: '2',
      explanation: 'v is the first unique character (index 2).',
    },
    {
      input: 's = "aabb"',
      output: '-1',
      explanation: 'No unique character.',
    },
  ],

  constraints: [
    '1 <= s.length <= 10^5',
    's consists of only lowercase English letters',
  ],

  hints: [
    'Count frequency of each character.',
    'Iterate again to find first with count 1.',
    'Two passes: count then find.',
    'Can use array of size 26 for counts.',
    'Alternative: use hash map.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each character, check if it repeats.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Two passes with frequency count.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Constant space (26 letters).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import Counter

def firstUniqChar(s: str) -> int:
    # Count frequency of each character
    count = Counter(s)

    # Find first character with count 1
    for i, char in enumerate(s):
        if count[char] == 1:
            return i

    return -1`,
      explanation: `Two-pass solution with Counter.

Pass 1: Count frequency of each character.
Pass 2: Find first character with count = 1.

Counter is a specialized dictionary for counting.
Counter("leetcode") = {'l':1, 'e':3, 't':1, 'c':1, 'o':1, 'd':1}

Time: O(n) - two passes through string
Space: O(1) - at most 26 lowercase letters

Alternative with array:
count = [0] * 26
for char in s:
    count[ord(char) - ord('a')] += 1`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def firstUniqChar(s: str) -> int:
    # Using array for O(1) space (constant 26)
    count = [0] * 26

    for char in s:
        count[ord(char) - ord('a')] += 1

    for i, char in enumerate(s):
        if count[ord(char) - ord('a')] == 1:
            return i

    return -1

# Alternative: single pass with LinkedHashMap concept
def firstUniqChar(s: str) -> int:
    # Track first occurrence and count
    seen = {}
    for i, char in enumerate(s):
        if char in seen:
            seen[char] = (-1, seen[char][1] + 1)  # Mark as duplicate
        else:
            seen[char] = (i, 1)  # First occurrence

    min_idx = float('inf')
    for char, (idx, count) in seen.items():
        if count == 1:
            min_idx = min(min_idx, idx)

    return min_idx if min_idx != float('inf') else -1`,
      explanation: `Array-based and single-pass alternatives.

Array approach:
- Explicitly use array of size 26
- Index with ord(char) - ord('a')
- Makes O(1) space explicit

Single-pass approach:
- Track both first index and count
- At end, find minimum index with count 1
- Still O(n) but different structure

The two-pass solution is simpler and
preferred for interviews.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int firstUniqChar(string s) {
    int count[26] = {};
    for (char c : s) count[c - 'a']++;
    for (int i = 0; i < (int)s.size(); i++)
        if (count[s[i] - 'a'] == 1) return i;
    return -1;
}`,
      explanation: `Two-pass solution with frequency array.

First pass counts character frequencies using an int[26] array. Second pass finds the first character whose count is exactly 1.

Time: O(n)
Space: O(1) — fixed array of 26 letters`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int firstUniqChar(String s) {
        int[] count = new int[26];

        // Count frequencies
        for (int i = 0; i < s.length(); i++) {
            count[s.charAt(i) - 'a']++;
        }

        // Find first unique
        for (int i = 0; i < s.length(); i++) {
            if (count[s.charAt(i) - 'a'] == 1) {
                return i;
            }
        }

        return -1;
    }
}`,
      explanation: `Java implementation with array.

Using int[26] is more efficient than HashMap
for the fixed alphabet case.

This problem is a common interview question:
- Simple but tests basic coding skills
- Frequency counting pattern
- First occurrence pattern

Variations:
- First unique in a stream
- First k unique characters
- First unique in a data stream`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "loveleetcode". Count frequencies.',
      state: { count: 'l:2, o:2, v:1, e:4, t:1, c:1, d:1' },
    },
    {
      step: 2,
      description: 'Check index 0: l has count 2. Not unique.',
      state: { i: '0', char: 'l', unique: 'false' },
    },
    {
      step: 3,
      description: 'Check index 1: o has count 2. Not unique.',
      state: { i: '1', char: 'o', unique: 'false' },
    },
    {
      step: 4,
      description: 'Check index 2: v has count 1. Unique!',
      state: { i: '2', char: 'v', unique: 'true' },
    },
    {
      step: 5,
      description: 'Return index 2.',
      state: { result: '2' },
    },
  ],
};
