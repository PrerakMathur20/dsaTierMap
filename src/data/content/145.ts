import type { ProblemContent } from '../types';

export const content145: ProblemContent = {
  statement: `You are given a string s. We want to partition the string into as many parts as possible so that each letter appears in at most one part. Note that the partition is done so that after concatenating all the parts in order, the resultant string should be s. Return a list of integers representing the size of these parts.`,

  examples: [
    {
      input: 's = "ababcbacadefegdehijhklij"',
      output: '[9,7,8]',
      explanation: 'Partition: "ababcbaca", "defegde", "hijhklij". Each letter max in one part.',
    },
    {
      input: 's = "eccbbbbdec"',
      output: '[10]',
      explanation: 'All characters interconnected, can\'t partition.',
    },
  ],

  constraints: [
    '1 <= s.length <= 500',
    's consists of lowercase English letters',
  ],

  hints: [
    'Find last occurrence of each character.',
    'Extend current partition to include all last occurrences.',
    'When current index equals partition end, close it.',
    'Track partition start and end indices.',
    'Greedy: extend as needed, close when possible.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all partitions, validate each.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Exponential, too slow.',
    },
    {
      name: 'Optimized',
      summary: 'Greedy: track last occurrence, extend partition.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same greedy approach. Two passes.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def partitionLabels(s: str) -> list[int]:
    # Find last occurrence of each character
    last = {char: i for i, char in enumerate(s)}

    result = []
    start = 0
    end = 0

    for i, char in enumerate(s):
        # Extend partition to include this char's last occurrence
        end = max(end, last[char])

        # If current index is the end, close partition
        if i == end:
            result.append(end - start + 1)
            start = i + 1

    return result`,
      explanation: `Greedy partition with last occurrence tracking.

Step 1: Find last occurrence of each character.

Step 2: Iterate through string:
- For each char, partition must extend to its last occurrence
- When current index equals partition end, close it
- Start new partition from next index

Key insight:
- If char 'a' appears at index 0 and last at index 8
- Partition containing index 0 must extend to at least 8
- While extending, might find other chars needing extension

Example: "ababcbacadefegdehijhklij"
- last = {'a':8, 'b':5, 'c':7, 'd':14, ...}
- i=0: 'a', end=8
- i=1: 'b', end=max(8,5)=8
- ...
- i=8: 'a', end=8, i==end! Partition [0,8], size 9
- Continue for rest...

Time: O(n), Space: O(26) = O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def partitionLabels(s: str) -> list[int]:
    # Alternative using interval merging concept
    # Find [first, last] interval for each unique char
    intervals = {}

    for i, char in enumerate(s):
        if char not in intervals:
            intervals[char] = [i, i]
        else:
            intervals[char][1] = i

    # Sort intervals by start (already in order by first appearance)
    # Merge overlapping intervals
    sorted_intervals = sorted(intervals.values())

    result = []
    start, end = sorted_intervals[0]

    for interval in sorted_intervals[1:]:
        if interval[0] <= end:
            # Overlapping, merge
            end = max(end, interval[1])
        else:
            # Non-overlapping, close current partition
            result.append(end - start + 1)
            start, end = interval

    result.append(end - start + 1)
    return result`,
      explanation: `Interval merging perspective.

Each character defines an interval: [first_occurrence, last_occurrence].

The problem becomes: merge overlapping intervals
and return their sizes.

Two chars must be in same partition if their
intervals overlap.

This shows connection to interval problems.
The direct greedy is simpler but this gives
insight into the problem structure.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

vector<int> partitionLabels(string s) {
    int last[26] = {};
    for (int i = 0; i < (int)s.size(); i++)
        last[s[i] - 'a'] = i;

    vector<int> result;
    int start = 0, end = 0;

    for (int i = 0; i < (int)s.size(); i++) {
        end = max(end, last[s[i] - 'a']);
        if (i == end) {
            result.push_back(end - start + 1);
            start = i + 1;
        }
    }
    return result;
}`,
      explanation: `Greedy with last occurrence map.

Record the last index of each character. Iterate, extending the current partition's end to include each character's last occurrence. When the current index equals the partition end, close the partition.

Time: O(n)
Space: O(1) (26-char array)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public List<Integer> partitionLabels(String s) {
        // Find last occurrence
        int[] last = new int[26];
        for (int i = 0; i < s.length(); i++) {
            last[s.charAt(i) - 'a'] = i;
        }

        List<Integer> result = new ArrayList<>();
        int start = 0;
        int end = 0;

        for (int i = 0; i < s.length(); i++) {
            end = Math.max(end, last[s.charAt(i) - 'a']);

            if (i == end) {
                result.add(end - start + 1);
                start = i + 1;
            }
        }

        return result;
    }
}`,
      explanation: `Java implementation with array for last occurrence.

Using int[26] is slightly more efficient than HashMap
for single lowercase letters.

This problem demonstrates:
- Greedy interval extension
- Two-pointer/two-pass technique
- String partitioning

Similar problems:
- Merge Intervals
- Meeting Rooms
- Substring problems with character constraints`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "ababcbacadefegdehijhklij". Find last occurrences.',
      state: { last: 'a:8, b:5, c:7, d:14, e:15, f:11, g:13, h:19, i:22, j:23, k:20, l:21' },
    },
    {
      step: 2,
      description: 'i=0 (a): end=8. i=1 (b): end=8. ... i=8 (a): end=8, i==end!',
      state: { partition1: 'size 9 (indices 0-8)' },
    },
    {
      step: 3,
      description: 'start=9. i=9 (d): end=14. ... i=15 (e): end=15, i==end!',
      state: { partition2: 'size 7 (indices 9-15)' },
    },
    {
      step: 4,
      description: 'start=16. i=16 (h): end=19. ... i=23 (j): end=23, i==end!',
      state: { partition3: 'size 8 (indices 16-23)' },
    },
    {
      step: 5,
      description: 'Result: [9, 7, 8].',
      state: { result: '[9, 7, 8]' },
    },
  ],
};
