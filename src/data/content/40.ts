import type { ProblemContent } from '../types';

export const content40: ProblemContent = {
  statement: `A transformation sequence from word beginWord to word endWord using a dictionary wordList is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that: every adjacent pair of words differs by a single letter, every si is in wordList (beginWord may not be in wordList), and sk == endWord. Given two words beginWord and endWord, and a dictionary wordList, return the number of words in the shortest transformation sequence from beginWord to endWord, or 0 if no such sequence exists.`,

  examples: [
    {
      input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
      output: '5',
      explanation: 'Shortest transformation: "hit" -> "hot" -> "dot" -> "dog" -> "cog". Length = 5 words.',
    },
    {
      input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]',
      output: '0',
      explanation: 'endWord "cog" is not in wordList, so no valid transformation exists.',
    },
  ],

  constraints: [
    '1 <= beginWord.length <= 10',
    'endWord.length == beginWord.length',
    '1 <= wordList.length <= 5000',
    'wordList[i].length == beginWord.length',
    'beginWord, endWord, and wordList[i] consist of lowercase English letters',
    'beginWord != endWord',
    'All the words in wordList are unique',
  ],

  hints: [
    'This is a shortest path problem - use BFS.',
    'Each word is a node, edges connect words that differ by one letter.',
    'Building explicit graph is expensive. Instead, generate neighbors on the fly.',
    'For each word, try changing each position to a-z and check if it\'s in wordList.',
    'Use a set for O(1) lookup in wordList. Remove visited words to avoid cycles.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Build full graph, then BFS/Dijkstra.',
      timeComplexity: 'O(n^2 * m) for graph building',
      spaceComplexity: 'O(n^2)',
      whenToUse: 'Works but graph construction is expensive.',
    },
    {
      name: 'Optimized',
      summary: 'BFS without explicit graph. Generate neighbors by trying all single-letter changes.',
      timeComplexity: 'O(n * m * 26) = O(n * m)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard approach. Efficient neighbor generation.',
    },
    {
      name: 'Best',
      summary: 'Bidirectional BFS - search from both ends, meet in middle.',
      timeComplexity: 'O(n * m) but much faster in practice',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal when both start and end are known.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import deque

def ladderLength(beginWord: str, endWord: str, wordList: list[str]) -> int:
    wordSet = set(wordList)

    if endWord not in wordSet:
        return 0

    queue = deque([(beginWord, 1)])  # (word, length)

    while queue:
        word, length = queue.popleft()

        if word == endWord:
            return length

        # Try changing each position
        for i in range(len(word)):
            for c in 'abcdefghijklmnopqrstuvwxyz':
                newWord = word[:i] + c + word[i+1:]

                if newWord in wordSet:
                    wordSet.remove(newWord)  # Mark as visited
                    queue.append((newWord, length + 1))

    return 0`,
      explanation: `BFS to find shortest path in implicit graph.

Key insight: Instead of building the graph, generate neighbors on-the-fly:
- For each position in the word
- Try all 26 letters
- Check if resulting word is in wordSet

We remove words from wordSet instead of using a separate visited set:
- Saves space
- Prevents revisiting (BFS guarantees shortest path to each word)

Time: O(n * m * 26) where n = wordList size, m = word length
- For each word in BFS, we try m positions × 26 letters
- Each check is O(m) for string hashing

Space: O(n) for the set and queue`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
    unordered_set<string> wordSet(wordList.begin(), wordList.end());

    if (wordSet.find(endWord) == wordSet.end()) return 0;

    queue<pair<string, int>> q;
    q.push({beginWord, 1});

    while (!q.empty()) {
        auto [word, length] = q.front();
        q.pop();

        if (word == endWord) return length;

        for (int i = 0; i < word.size(); i++) {
            char original = word[i];

            for (char c = 'a'; c <= 'z'; c++) {
                word[i] = c;

                if (wordSet.count(word)) {
                    wordSet.erase(word);
                    q.push({word, length + 1});
                }
            }

            word[i] = original;  // Restore
        }
    }

    return 0;
}`,
      explanation: `C++ implementation modifying string in place.

Optimization: Modify string in place instead of creating new strings:
- Change character at position i
- Check if word exists
- Restore original character

This reduces string allocation overhead.

Alternative: Pattern-based approach
- For "hot", create patterns: "*ot", "h*t", "ho*"
- Build map from pattern to list of words
- Neighbors share at least one pattern`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public int ladderLength(String beginWord, String endWord, List<String> wordList) {
    Set<String> wordSet = new HashSet<>(wordList);
    if (!wordSet.contains(endWord)) return 0;

    // Bidirectional BFS
    Set<String> beginSet = new HashSet<>();
    Set<String> endSet = new HashSet<>();
    beginSet.add(beginWord);
    endSet.add(endWord);

    int length = 1;

    while (!beginSet.isEmpty() && !endSet.isEmpty()) {
        // Always expand the smaller set
        if (beginSet.size() > endSet.size()) {
            Set<String> temp = beginSet;
            beginSet = endSet;
            endSet = temp;
        }

        Set<String> nextSet = new HashSet<>();

        for (String word : beginSet) {
            char[] chars = word.toCharArray();

            for (int i = 0; i < chars.length; i++) {
                char original = chars[i];

                for (char c = 'a'; c <= 'z'; c++) {
                    chars[i] = c;
                    String newWord = new String(chars);

                    if (endSet.contains(newWord)) {
                        return length + 1;  // Found connection!
                    }

                    if (wordSet.contains(newWord)) {
                        nextSet.add(newWord);
                        wordSet.remove(newWord);
                    }
                }

                chars[i] = original;
            }
        }

        beginSet = nextSet;
        length++;
    }

    return 0;
}`,
      explanation: `Bidirectional BFS - search from both ends simultaneously.

Why it's faster:
- Regular BFS: explores b^d nodes (b=branching factor, d=depth)
- Bidirectional: explores 2 * b^(d/2) nodes
- For b=10, d=6: 10^6 vs 2*10^3 = 1000x speedup

Algorithm:
1. Maintain two sets: beginSet and endSet
2. Always expand the smaller set (optimization)
3. For each word, generate neighbors
4. If neighbor is in OTHER set, paths meet! Return length
5. Otherwise add to next level

The key insight: when the two searches meet, we've found the shortest path.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'beginWord="hit", endWord="cog", wordSet={hot,dot,dog,lot,log,cog}.',
      state: { queue: '[(hit,1)]', wordSet: '{hot,dot,dog,lot,log,cog}' },
    },
    {
      step: 2,
      description: 'Process "hit". Try all changes. "hot" is in set. Add (hot,2).',
      state: { queue: '[(hot,2)]', wordSet: '{dot,dog,lot,log,cog}' },
    },
    {
      step: 3,
      description: 'Process "hot". Neighbors: "dot", "lot". Add both with length 3.',
      state: { queue: '[(dot,3),(lot,3)]', wordSet: '{dog,log,cog}' },
    },
    {
      step: 4,
      description: 'Process "dot". Neighbor "dog". Add (dog,4).',
      state: { queue: '[(lot,3),(dog,4)]', wordSet: '{log,cog}' },
    },
    {
      step: 5,
      description: 'Process "lot". Neighbor "log". Process "dog". Neighbor "cog".',
      state: { queue: '[(log,4),(cog,5)]' },
    },
    {
      step: 6,
      description: 'Process "cog". word == endWord. Return length = 5.',
      state: { result: '5' },
    },
  ],
};
