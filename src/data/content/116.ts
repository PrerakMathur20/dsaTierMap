import type { ProblemContent } from '../types';

export const content116: ProblemContent = {
  statement: `Design a data structure that supports adding new words and finding if a string matches any previously added string. Implement the WordDictionary class: WordDictionary() Initializes the object. void addWord(word) Adds word to the data structure, it can be matched later. bool search(word) Returns true if there is any string in the data structure that matches word or false otherwise. word may contain dots '.' where dots can be matched with any letter.`,

  examples: [
    {
      input: '["WordDictionary","addWord","addWord","addWord","search","search","search","search"]\\n[[],["bad"],["dad"],["mad"],["pad"],["bad"],[".ad"],["b.."]]',
      output: '[null,null,null,null,false,true,true,true]',
      explanation: 'Wildcard search with . matching any character.',
    },
  ],

  constraints: [
    '1 <= word.length <= 25',
    'word in addWord consists of lowercase English letters',
    'word in search consists of . or lowercase English letters',
    'There will be at most 2 dots in word for search queries',
    'At most 10^4 calls will be made to addWord and search',
  ],

  hints: [
    'Use Trie for efficient prefix matching.',
    'For \'.\', try all possible children recursively.',
    'DFS/backtracking for wildcard positions.',
    'Without wildcards, trie search is straightforward.',
    'Memoization possible but usually not needed.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Store words in list, regex match each.',
      timeComplexity: 'O(n*m) per search',
      spaceComplexity: 'O(n*m)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Trie with recursive wildcard handling.',
      timeComplexity: 'O(m) to O(26^d * m)',
      spaceComplexity: 'O(n*m)',
      whenToUse: 'Efficient for most queries.',
    },
    {
      name: 'Best',
      summary: 'Same trie with DFS. Performance depends on dots.',
      timeComplexity: 'O(m) without dots, O(26^d * m) with d dots',
      spaceComplexity: 'O(n*m)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class WordDictionary:
    def __init__(self):
        self.root = TrieNode()

    def addWord(self, word: str) -> None:
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True

    def search(self, word: str) -> bool:
        def dfs(node, index):
            if index == len(word):
                return node.is_end

            char = word[index]

            if char == '.':
                # Try all children
                for child in node.children.values():
                    if dfs(child, index + 1):
                        return True
                return False
            else:
                if char not in node.children:
                    return False
                return dfs(node.children[char], index + 1)

        return dfs(self.root, 0)`,
      explanation: `Trie with recursive wildcard search.

addWord: Standard trie insertion.

search: DFS with backtracking for '.'

When encountering '.':
- Could match ANY letter
- Try all existing children
- If any path succeeds, return true

When encountering regular letter:
- Must match exactly
- Continue to that child or fail

Complexity analysis:
- No dots: O(m) - single path
- d dots: O(26^d * m) worst case - branches at each dot
- With constraint "at most 2 dots": O(26^2 * m) = O(m)

The problem guarantees limited dots, making it efficient.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class WordDictionary {
    struct TrieNode {
        TrieNode* children[26] = {nullptr};
        bool isEnd = false;
    };

    TrieNode* root;

    bool dfs(TrieNode* node, const string& word, int idx) {
        if (idx == word.size()) {
            return node->isEnd;
        }

        char c = word[idx];

        if (c == '.') {
            for (int i = 0; i < 26; i++) {
                if (node->children[i] && dfs(node->children[i], word, idx + 1)) {
                    return true;
                }
            }
            return false;
        } else {
            int i = c - 'a';
            if (!node->children[i]) return false;
            return dfs(node->children[i], word, idx + 1);
        }
    }

public:
    WordDictionary() : root(new TrieNode()) {}

    void addWord(string word) {
        TrieNode* node = root;
        for (char c : word) {
            int idx = c - 'a';
            if (!node->children[idx]) {
                node->children[idx] = new TrieNode();
            }
            node = node->children[idx];
        }
        node->isEnd = true;
    }

    bool search(string word) {
        return dfs(root, word, 0);
    }
};`,
      explanation: `C++ implementation with array children.

For '.', iterate through all 26 possible children.
Short-circuit: return true immediately when match found.

This pattern (trie + wildcard DFS) is used in:
- Regex matching on prefix trees
- Fuzzy search
- Pattern matching with wildcards

Optimization ideas:
- Early termination if no children at all
- Memoization (rarely helps for random queries)
- Group words by length (if dots are common)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class WordDictionary {
    private TrieNode root;

    class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd = false;
    }

    public WordDictionary() {
        root = new TrieNode();
    }

    public void addWord(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) {
                node.children[idx] = new TrieNode();
            }
            node = node.children[idx];
        }
        node.isEnd = true;
    }

    public boolean search(String word) {
        return dfs(root, word, 0);
    }

    private boolean dfs(TrieNode node, String word, int idx) {
        if (idx == word.length()) {
            return node.isEnd;
        }

        char c = word.charAt(idx);

        if (c == '.') {
            for (TrieNode child : node.children) {
                if (child != null && dfs(child, word, idx + 1)) {
                    return true;
                }
            }
            return false;
        } else {
            int i = c - 'a';
            if (node.children[i] == null) return false;
            return dfs(node.children[i], word, idx + 1);
        }
    }
}`,
      explanation: `Java implementation.

Real-world applications:
- Search engines with wildcards
- File system path matching (glob patterns)
- Database LIKE queries

The key insight is that '.' creates branching:
- Without '.': single traversal path
- With '.': DFS explores multiple paths

This is a good example of how data structure choice
(trie) enables efficient operations (prefix matching)
that would be expensive with simpler structures (list).`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'addWord("bad"), addWord("dad"), addWord("mad").',
      state: { trie: 'root->{b,d,m}->a->d*' },
    },
    {
      step: 2,
      description: 'search("pad"). No \'p\' child at root. Return false.',
      state: { result: 'false' },
    },
    {
      step: 3,
      description: 'search("bad"). b->a->d, is_end=true. Return true.',
      state: { result: 'true' },
    },
    {
      step: 4,
      description: 'search(".ad"). \'.\' matches {b,d,m}. Try b->a->d. Found!',
      state: { result: 'true', path: 'b->a->d' },
    },
    {
      step: 5,
      description: 'search("b.."). b->.->. Try b->a->{d}. Found bad!',
      state: { result: 'true', path: 'b->a->d' },
    },
  ],
};
