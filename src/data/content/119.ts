import type { ProblemContent } from '../types';

export const content119: ProblemContent = {
  statement: `Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words. Note that the same word in the dictionary may be reused multiple times in the segmentation.`,

  examples: [
    {
      input: 's = "leetcode", wordDict = ["leet","code"]',
      output: 'true',
      explanation: 'Return true because "leetcode" = "leet" + "code".',
    },
    {
      input: 's = "applepenapple", wordDict = ["apple","pen"]',
      output: 'true',
      explanation: '"apple" + "pen" + "apple". Reusing "apple" is allowed.',
    },
    {
      input: 's = "catsandog", wordDict = ["cats","dog","sand","and","cat"]',
      output: 'false',
      explanation: 'Cannot segment into dictionary words.',
    },
  ],

  constraints: [
    '1 <= s.length <= 300',
    '1 <= wordDict.length <= 1000',
    '1 <= wordDict[i].length <= 20',
    's and wordDict[i] consist of only lowercase English letters',
    'All strings in wordDict are unique',
  ],

  hints: [
    'Use dynamic programming.',
    'dp[i] = can s[0:i] be segmented?',
    'For each position, try all words ending there.',
    'Trie can optimize word lookup.',
    'BFS approach also works.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Recursive backtracking trying all splits.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Exponential, too slow.',
    },
    {
      name: 'Optimized',
      summary: 'DP with hash set for word lookup.',
      timeComplexity: 'O(n² * m)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard DP solution.',
    },
    {
      name: 'Best',
      summary: 'DP with Trie for efficient prefix matching.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n + dict_size)',
      whenToUse: 'Optimal for large dictionaries.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def wordBreak(s: str, wordDict: list[str]) -> bool:
    word_set = set(wordDict)
    n = len(s)

    # dp[i] = True if s[0:i] can be segmented
    dp = [False] * (n + 1)
    dp[0] = True  # Empty string can be segmented

    for i in range(1, n + 1):
        for j in range(i):
            if dp[j] and s[j:i] in word_set:
                dp[i] = True
                break

    return dp[n]`,
      explanation: `Dynamic Programming with hash set.

State: dp[i] = can s[0:i] be segmented into dictionary words?

Transition: dp[i] = True if:
- There exists j where dp[j] = True AND s[j:i] is in dictionary

Base case: dp[0] = True (empty string)

For each position i, try all possible last words s[j:i].

Example: "leetcode", dict = {"leet", "code"}
dp[0] = True (empty)
dp[4] = dp[0] && "leet" in dict = True
dp[8] = dp[4] && "code" in dict = True

Time: O(n² * m) where m is average word length for hashing
Space: O(n) for dp array`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

def wordBreak(s: str, wordDict: list[str]) -> bool:
    # Build trie
    root = TrieNode()
    for word in wordDict:
        node = root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True

    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True

    for i in range(n):
        if not dp[i]:
            continue

        # Walk trie from position i
        node = root
        for j in range(i, n):
            char = s[j]
            if char not in node.children:
                break
            node = node.children[char]
            if node.is_end:
                dp[j + 1] = True

    return dp[n]`,
      explanation: `DP with Trie optimization.

Trie benefits:
- Early termination when no words with current prefix
- Efficiently checks all words starting at position i
- Avoids creating many substrings

For each valid starting position i:
- Walk trie character by character
- When we hit a word end, mark that position as reachable
- Stop early if trie path doesn't exist

Time: O(n²) - for each position, walk up to n chars
Space: O(n + dict_size) for dp and trie

For very large dictionaries, trie approach is faster
because it avoids hash computations for many substrings.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

bool wordBreak(string s, vector<string>& wordDict) {
    unordered_set<string> wordSet(wordDict.begin(), wordDict.end());
    int n = s.size();
    vector<bool> dp(n + 1, false);
    dp[0] = true;

    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) {
            if (dp[j] && wordSet.count(s.substr(j, i - j))) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[n];
}`,
      explanation: `DP with hash set for word lookup.

dp[i] = true if s[0..i) can be segmented using dictionary words.
For each end position i, try all start positions j where dp[j] is true and s[j..i) is in the set.

Time: O(n^2 * m) where m is average word length for hashing
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public boolean wordBreak(String s, List<String> wordDict) {
    Set<String> wordSet = new HashSet<>(wordDict);
    int n = s.length();

    boolean[] dp = new boolean[n + 1];
    dp[0] = true;

    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) {
            if (dp[j] && wordSet.contains(s.substring(j, i))) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[n];
}`,
      explanation: `Java implementation.

Optimization: limit j based on max word length
int maxLen = wordDict.stream().mapToInt(String::length).max().orElse(0);
for (int j = Math.max(0, i - maxLen); j < i; j++)

This reduces inner loop iterations.

This is a classic DP problem that combines:
- String manipulation
- Set membership testing
- Bottom-up DP

Follow-up: Word Break II
- Return all possible segmentations
- Use DP to check feasibility first
- Then backtrack to collect all solutions`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "leetcode", dict = {"leet","code"}. dp[0]=True.',
      state: { dp: '[T,F,F,F,F,F,F,F,F]' },
    },
    {
      step: 2,
      description: 'i=1: Check s[0:1]="l". Not in dict.',
      state: { dp: '[T,F,F,F,F,F,F,F,F]' },
    },
    {
      step: 3,
      description: 'i=4: Check s[0:4]="leet". In dict! dp[4]=True.',
      state: { dp: '[T,F,F,F,T,F,F,F,F]' },
    },
    {
      step: 4,
      description: 'i=5,6,7: No valid word ending there from valid start.',
      state: { dp: '[T,F,F,F,T,F,F,F,F]' },
    },
    {
      step: 5,
      description: 'i=8: dp[4]=True, s[4:8]="code" in dict. dp[8]=True.',
      state: { dp: '[T,F,F,F,T,F,F,F,T]' },
    },
    {
      step: 6,
      description: 'Return dp[8] = True.',
      state: { result: 'true' },
    },
  ],
};
