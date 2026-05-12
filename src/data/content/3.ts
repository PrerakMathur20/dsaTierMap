import type { ProblemContent } from '../types';

export const content3: ProblemContent = {
  statement: `Given two strings s and t, find the minimum length substring of s that contains all characters of t (including duplicates). If no such substring exists, return an empty string. If there are multiple substrings of the same minimum length, return any one of them.`,

  examples: [
    {
      input: 's = "ADOBECODEBANC", t = "ABC"',
      output: '"BANC"',
      explanation: 'The minimum window substring "BANC" contains A, B, and C from string t. It has length 4, which is the smallest possible.',
    },
    {
      input: 's = "a", t = "a"',
      output: '"a"',
      explanation: 'The entire string s is the minimum window.',
    },
    {
      input: 's = "a", t = "aa"',
      output: '""',
      explanation: 'String t requires two A\'s but s only has one. No valid window exists.',
    },
  ],

  constraints: [
    '1 <= s.length, t.length <= 10^5',
    's and t consist of uppercase and lowercase English letters',
  ],

  hints: [
    'This is a classic sliding window problem. What do you need to track to know if your current window is valid?',
    'Count the frequency of each character in t. Your window is valid when it contains at least that many of each character.',
    'Instead of comparing full frequency maps each time, track how many characters have been "satisfied" (count in window >= count needed).',
    'Use two pointers: expand right to find a valid window, then shrink left to minimize it while maintaining validity.',
    'Optimization: only update "satisfied count" when a character goes from unsatisfied to satisfied (or vice versa), not on every character add/remove.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all substrings of s and verify if each contains all characters of t. Return the shortest valid one.',
      timeComplexity: 'O(n^2 * m) where n = len(s), m = len(t)',
      spaceComplexity: 'O(m)',
      whenToUse: 'Only for very small inputs. Not practical.',
    },
    {
      name: 'Optimized',
      summary: 'Sliding window with two frequency maps. Track how many unique characters are fully satisfied. Expand right to find valid windows, shrink left to minimize them.',
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(m)',
      whenToUse: 'Optimal solution. Each character in s is visited at most twice.',
    },
    {
      name: 'Best',
      summary: 'Same as Optimized but with a filtered list optimization. If s is much longer than t, pre-filter s to only include characters that appear in t, reducing the search space.',
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(n + m)',
      whenToUse: 'Useful when s has many characters not in t. Otherwise, same as Optimized.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def minWindow(s: str, t: str) -> str:
    if not t or not s:
        return ""

    # Count characters needed from t
    need = {}
    for c in t:
        need[c] = need.get(c, 0) + 1

    # Track current window character counts
    window = {}
    have = 0  # Number of unique chars with required count
    required = len(need)  # Number of unique chars in t

    left = 0
    result = (-1, -1)  # (start, end) of minimum window
    min_len = float('inf')

    for right in range(len(s)):
        char = s[right]

        # Add character to window
        window[char] = window.get(char, 0) + 1

        # Check if this character is now satisfied
        if char in need and window[char] == need[char]:
            have += 1

        # Try to shrink the window while valid
        while have == required:
            # Update result if this window is smaller
            if (right - left + 1) < min_len:
                min_len = right - left + 1
                result = (left, right)

            # Shrink from left
            left_char = s[left]
            window[left_char] -= 1
            if left_char in need and window[left_char] < need[left_char]:
                have -= 1
            left += 1

    return "" if min_len == float('inf') else s[result[0]:result[1]+1]`,
      explanation: `We use two hash maps: 'need' stores required counts from t, 'window' stores current counts in our window.

The variable 'have' tracks how many unique characters have met their required count. When have equals required (total unique characters in t), the window is valid.

The outer loop expands the window by adding s[right]. When a character reaches its required count, we increment 'have'.

The inner while loop shrinks the window while it remains valid, updating our best result each time. When removing a character causes its count to drop below required, we decrement 'have'.

Key insight: we only increment/decrement 'have' at the boundary (when count equals or drops below required), not on every operation. This avoids expensive map comparisons.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `string minWindow(string s, string t) {
    if (t.empty() || s.empty()) return "";

    unordered_map<char, int> need, window;
    for (char c : t) {
        need[c]++;
    }

    int have = 0;
    int required = need.size();
    int left = 0;
    int minLen = INT_MAX;
    int resultStart = 0;

    for (int right = 0; right < s.size(); right++) {
        char c = s[right];
        window[c]++;

        // Check if character is now satisfied
        if (need.count(c) && window[c] == need[c]) {
            have++;
        }

        // Shrink while valid
        while (have == required) {
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                resultStart = left;
            }

            char leftChar = s[left];
            window[leftChar]--;
            if (need.count(leftChar) && window[leftChar] < need[leftChar]) {
                have--;
            }
            left++;
        }
    }

    return minLen == INT_MAX ? "" : s.substr(resultStart, minLen);
}`,
      explanation: `C++ implementation using unordered_maps for O(1) average operations.

We store the starting index and length of the best window found, then use substr() at the end to extract the result.

The logic mirrors the Python solution: expand right, update have when a character becomes satisfied, shrink left while valid, update best result.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public String minWindow(String s, String t) {
    if (t.isEmpty() || s.isEmpty()) return "";

    Map<Character, Integer> need = new HashMap<>();
    for (char c : t.toCharArray()) {
        need.put(c, need.getOrDefault(c, 0) + 1);
    }

    Map<Character, Integer> window = new HashMap<>();
    int have = 0;
    int required = need.size();
    int left = 0;
    int minLen = Integer.MAX_VALUE;
    int resultStart = 0;

    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        window.put(c, window.getOrDefault(c, 0) + 1);

        // Check if character is now satisfied
        if (need.containsKey(c) && window.get(c).equals(need.get(c))) {
            have++;
        }

        // Shrink while valid
        while (have == required) {
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                resultStart = left;
            }

            char leftChar = s.charAt(left);
            window.put(leftChar, window.get(leftChar) - 1);
            if (need.containsKey(leftChar) &&
                window.get(leftChar) < need.get(leftChar)) {
                have--;
            }
            left++;
        }
    }

    return minLen == Integer.MAX_VALUE ? "" : s.substring(resultStart, resultStart + minLen);
}`,
      explanation: `Java version using HashMaps. Note the use of .equals() for Integer comparison instead of == to avoid autoboxing issues.

getOrDefault() simplifies handling missing keys. The substring() method is used to extract the final result.

Important: when comparing Integer objects, use .equals() because == compares references, which can fail for values outside the cached range (-128 to 127).`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Initialize with s = "ADOBECODEBANC", t = "ABC". need = {A:1, B:1, C:1}, required = 3.',
      state: { left: '0', right: '-', have: '0', window: '{}', result: 'none' },
    },
    {
      step: 2,
      description: 'right = 0, char = "A". window = {A:1}. A satisfied (1 == 1), have = 1.',
      state: { left: '0', right: '0', have: '1', window: '{A:1}', result: 'none' },
    },
    {
      step: 3,
      description: 'right = 1-4, chars "DOBE". Window grows. At right = 3, B satisfied (have = 2). At right = 5, C satisfied (have = 3). Window = "ADOBEC".',
      state: { left: '0', right: '5', have: '3', window: '{A:1,D:1,O:1,B:1,E:1,C:1}', result: '"ADOBEC" (len 6)' },
    },
    {
      step: 4,
      description: 'Window valid (have == 3). Shrink left. Remove A: window[A] = 0 < need[A], have = 2. Stop shrinking. left = 1.',
      state: { left: '1', right: '5', have: '2', window: '{A:0,D:1,O:1,B:1,E:1,C:1}', result: '"ADOBEC" (len 6)' },
    },
    {
      step: 5,
      description: 'Continue expanding. right = 6-9, chars "ODEB". At right = 9 (char A), A satisfied again, have = 3. Window = "DOBECODEBA".',
      state: { left: '1', right: '9', have: '3', window: '{D:2,O:2,B:2,E:2,C:1,A:1}', result: '"ADOBEC" (len 6)' },
    },
    {
      step: 6,
      description: 'Shrink: remove D, O, B, E, C. When C removed (right = 5), have drops. But we found "CODEBA" (len 6), same as best.',
      state: { left: '5', right: '9', have: '2', window: '{C:0,O:1,D:1,E:1,B:1,A:1}', result: '"ADOBEC" (len 6)' },
    },
    {
      step: 7,
      description: 'right = 10, char = "N". No change to have. right = 11, char = "C". C satisfied, have = 3. Window valid.',
      state: { left: '5', right: '11', have: '3', window: '{...C:1}', result: '"ADOBEC" (len 6)' },
    },
    {
      step: 8,
      description: 'Shrink from left = 5. Remove chars until have < 3. At left = 9 ("B"), we have window "BANC" (len 4). Best so far!',
      state: { left: '9', right: '12', have: '3', window: '{B:1,A:1,N:1,C:1}', result: '"BANC" (len 4)' },
    },
    {
      step: 9,
      description: 'Continue shrinking. Remove B: have = 2. Can\'t shrink more. right reaches end. Final answer: "BANC".',
      state: { left: '10', right: '12', have: '2', window: '{A:1,N:1,C:1}', result: '"BANC" (len 4)' },
    },
  ],
};
