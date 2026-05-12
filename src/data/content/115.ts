import type { ProblemContent } from '../types';

export const content115: ProblemContent = {
  statement: `A trie (pronounced as "try") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings. There are various applications of this data structure, such as autocomplete and spellchecker. Implement the Trie class: Trie() Initializes the trie object. void insert(String word) Inserts the string word into the trie. boolean search(String word) Returns true if the string word is in the trie (i.e., was inserted before), and false otherwise. boolean startsWith(String prefix) Returns true if there is a previously inserted string word that has the prefix prefix, and false otherwise.`,

  examples: [
    {
      input: '["Trie","insert","search","search","startsWith","insert","search"]\\n[[],["apple"],["apple"],["app"],["app"],["app"],["app"]]',
      output: '[null,null,true,false,true,null,true]',
      explanation: 'Trie operations for prefix matching.',
    },
  ],

  constraints: [
    '1 <= word.length, prefix.length <= 2000',
    'word and prefix consist only of lowercase English letters',
    'At most 3 * 10^4 calls will be made to insert, search, and startsWith',
  ],

  hints: [
    'Each node has up to 26 children (one per letter).',
    'Mark nodes where words end.',
    'Insert: traverse/create nodes for each character.',
    'Search: traverse and check if end-of-word marked.',
    'StartsWith: traverse and check if path exists.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Store words in list, linear search.',
      timeComplexity: 'O(n*m) per operation',
      spaceComplexity: 'O(n*m)',
      whenToUse: 'Doesn\'t leverage prefix structure.',
    },
    {
      name: 'Optimized',
      summary: 'Trie with array/hash map for children.',
      timeComplexity: 'O(m) per operation',
      spaceComplexity: 'O(n*m)',
      whenToUse: 'Optimal for prefix operations.',
    },
    {
      name: 'Best',
      summary: 'Same trie structure. Hash map for sparse alphabets.',
      timeComplexity: 'O(m) per operation',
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
        self.children = {}  # char -> TrieNode
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True

    def search(self, word: str) -> bool:
        node = self._traverse(word)
        return node is not None and node.is_end

    def startsWith(self, prefix: str) -> bool:
        return self._traverse(prefix) is not None

    def _traverse(self, s: str) -> TrieNode:
        node = self.root
        for char in s:
            if char not in node.children:
                return None
            node = node.children[char]
        return node`,
      explanation: `Trie implementation with hash map children.

TrieNode:
- children: map from character to child node
- is_end: marks if a word ends here

Insert:
- For each character, create node if doesn't exist
- Move to child node
- Mark last node as end of word

Search:
- Traverse following characters
- Return true only if path exists AND is_end

StartsWith:
- Traverse following characters
- Return true if path exists (regardless of is_end)

Helper _traverse:
- Common traversal logic
- Returns final node or None

Time: O(m) where m is word/prefix length
Space: O(n*m) for all inserted words`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class Trie {
    struct TrieNode {
        TrieNode* children[26] = {nullptr};
        bool isEnd = false;
    };

    TrieNode* root;

public:
    Trie() : root(new TrieNode()) {}

    void insert(string word) {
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
        TrieNode* node = traverse(word);
        return node && node->isEnd;
    }

    bool startsWith(string prefix) {
        return traverse(prefix) != nullptr;
    }

private:
    TrieNode* traverse(const string& s) {
        TrieNode* node = root;
        for (char c : s) {
            int idx = c - 'a';
            if (!node->children[idx]) return nullptr;
            node = node->children[idx];
        }
        return node;
    }
};`,
      explanation: `C++ implementation with array children.

Array vs Hash map:
- Array: O(1) lookup, uses 26 pointers per node
- Hash map: saves space for sparse nodes

For lowercase English letters, array is often preferred:
- Fixed alphabet size (26)
- Faster access
- Predictable memory

Trade-off:
- Dense trie (many branches): array wins
- Sparse trie (few branches): hash map wins`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Trie {
    private TrieNode root;

    class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd = false;
    }

    public Trie() {
        root = new TrieNode();
    }

    public void insert(String word) {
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
        TrieNode node = traverse(word);
        return node != null && node.isEnd;
    }

    public boolean startsWith(String prefix) {
        return traverse(prefix) != null;
    }

    private TrieNode traverse(String s) {
        TrieNode node = root;
        for (char c : s.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) return null;
            node = node.children[idx];
        }
        return node;
    }
}`,
      explanation: `Java implementation.

Trie applications:
- Autocomplete systems
- Spell checkers
- IP routing tables
- Phone number lookups
- Word games (Scrabble, Boggle)

Extensions:
- Delete word from trie
- Count words with prefix
- Find all words with prefix (autocomplete)
- Wildcard search (. matches any)

Tries vs Hash Set:
- Trie: O(m) per operation, supports prefix queries
- Hash Set: O(m) per operation, no prefix support
- Trie uses more memory but enables prefix operations`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'insert("apple"). Create nodes: a->p->p->l->e, mark e as end.',
      state: { trie: 'root->a->p->p->l->e*' },
    },
    {
      step: 2,
      description: 'search("apple"). Traverse a->p->p->l->e. is_end=true. Return true.',
      state: { result: 'true' },
    },
    {
      step: 3,
      description: 'search("app"). Traverse a->p->p. is_end=false. Return false.',
      state: { result: 'false' },
    },
    {
      step: 4,
      description: 'startsWith("app"). Traverse a->p->p. Path exists. Return true.',
      state: { result: 'true' },
    },
    {
      step: 5,
      description: 'insert("app"). Mark node at p (after second p) as end.',
      state: { trie: 'root->a->p->p*->l->e*' },
    },
    {
      step: 6,
      description: 'search("app"). Traverse a->p->p. is_end=true now. Return true.',
      state: { result: 'true' },
    },
  ],
};
