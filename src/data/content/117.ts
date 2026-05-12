import type { ProblemContent } from '../types';

export const content117: ProblemContent = {
  statement: `Given an m x n board of characters and a list of strings words, return all words on the board. Each word must be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once in a word.`,

  examples: [
    {
      input: 'board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]',
      output: '["eat","oath"]',
      explanation: 'Found "eat" and "oath" on the board.',
    },
    {
      input: 'board = [["a","b"],["c","d"]], words = ["abcb"]',
      output: '[]',
      explanation: 'Can\'t reuse cells, so "abcb" not possible.',
    },
  ],

  constraints: [
    'm == board.length',
    'n == board[i].length',
    '1 <= m, n <= 12',
    'board[i][j] is a lowercase English letter',
    '1 <= words.length <= 3 * 10^4',
    '1 <= words[i].length <= 10',
    'words[i] consists of lowercase English letters',
    'All strings in words are unique',
  ],

  hints: [
    'Build trie from words list.',
    'DFS from each cell using trie for pruning.',
    'Trie avoids redundant prefix checking.',
    'Mark visited cells during DFS.',
    'Remove found words from trie to avoid duplicates.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each word, search board with DFS.',
      timeComplexity: 'O(w * m * n * 4^L)',
      spaceComplexity: 'O(L)',
      whenToUse: 'Doesn\'t leverage common prefixes.',
    },
    {
      name: 'Optimized',
      summary: 'Build trie, single DFS traversal searches all words.',
      timeComplexity: 'O(m * n * 4^L)',
      spaceComplexity: 'O(w * L)',
      whenToUse: 'Optimal for multiple words.',
    },
    {
      name: 'Best',
      summary: 'Same trie approach with pruning optimizations.',
      timeComplexity: 'O(m * n * 4^L)',
      spaceComplexity: 'O(w * L)',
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
        self.word = None  # Store complete word at end

class Solution:
    def findWords(self, board: list[list[str]], words: list[str]) -> list[str]:
        # Build trie
        root = TrieNode()
        for word in words:
            node = root
            for char in word:
                if char not in node.children:
                    node.children[char] = TrieNode()
                node = node.children[char]
            node.word = word

        result = []
        rows, cols = len(board), len(board[0])

        def dfs(r, c, node):
            char = board[r][c]

            if char not in node.children:
                return

            next_node = node.children[char]

            if next_node.word:
                result.append(next_node.word)
                next_node.word = None  # Avoid duplicates

            # Mark visited
            board[r][c] = '#'

            # Explore neighbors
            for dr, dc in [(0, 1), (0, -1), (1, 0), (-1, 0)]:
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] != '#':
                    dfs(nr, nc, next_node)

            # Restore
            board[r][c] = char

            # Pruning: remove leaf nodes
            if not next_node.children:
                del node.children[char]

        for r in range(rows):
            for c in range(cols):
                dfs(r, c, root)

        return result`,
      explanation: `Trie + DFS for efficient word search.

Build phase:
- Insert all words into trie
- Store complete word at end node (not just is_end flag)

Search phase:
- DFS from each cell
- Follow trie simultaneously
- If no trie path, prune search
- When word found, add to result and clear to avoid duplicates

Optimizations:
1. Store word at node: no need to track path
2. Clear word when found: prevents duplicates
3. Remove empty nodes: prunes trie during search

Why trie is crucial:
- Multiple words may share prefixes
- Single DFS can find all words
- Trie prunes invalid paths early

Time: O(m * n * 4^L) where L is max word length
Space: O(w * L) for trie`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class TrieNode {
public:
    TrieNode* children[26] = {nullptr};
    string* word = nullptr;
};

class Solution {
    vector<string> result;
    int rows, cols;

    void dfs(vector<vector<char>>& board, int r, int c, TrieNode* node) {
        char ch = board[r][c];
        if (ch == '#' || !node->children[ch - 'a']) return;

        TrieNode* next = node->children[ch - 'a'];

        if (next->word) {
            result.push_back(*next->word);
            next->word = nullptr;
        }

        board[r][c] = '#';

        int dirs[] = {0, 1, 0, -1, 0};
        for (int i = 0; i < 4; i++) {
            int nr = r + dirs[i], nc = c + dirs[i + 1];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                dfs(board, nr, nc, next);
            }
        }

        board[r][c] = ch;
    }

public:
    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
        TrieNode* root = new TrieNode();

        for (string& word : words) {
            TrieNode* node = root;
            for (char c : word) {
                if (!node->children[c - 'a']) {
                    node->children[c - 'a'] = new TrieNode();
                }
                node = node->children[c - 'a'];
            }
            node->word = &word;
        }

        rows = board.size();
        cols = board[0].size();

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                dfs(board, r, c, root);
            }
        }

        return result;
    }
};`,
      explanation: `C++ implementation.

Direction array trick:
dirs[] = {0, 1, 0, -1, 0}
dirs[i], dirs[i+1] gives (dr, dc):
(0,1), (1,0), (0,-1), (-1,0)

Storing pointer to word:
- Avoids string copying
- Easy duplicate prevention (set to nullptr)

This is a hard problem combining:
1. Trie construction
2. DFS/backtracking
3. Board traversal
4. Multiple optimizations`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    class TrieNode {
        TrieNode[] children = new TrieNode[26];
        String word = null;
    }

    private List<String> result = new ArrayList<>();
    private char[][] board;
    private int rows, cols;

    public List<String> findWords(char[][] board, String[] words) {
        this.board = board;
        this.rows = board.length;
        this.cols = board[0].length;

        // Build trie
        TrieNode root = new TrieNode();
        for (String word : words) {
            TrieNode node = root;
            for (char c : word.toCharArray()) {
                int idx = c - 'a';
                if (node.children[idx] == null) {
                    node.children[idx] = new TrieNode();
                }
                node = node.children[idx];
            }
            node.word = word;
        }

        // DFS from each cell
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                dfs(r, c, root);
            }
        }

        return result;
    }

    private void dfs(int r, int c, TrieNode node) {
        char ch = board[r][c];
        if (ch == '#' || node.children[ch - 'a'] == null) return;

        TrieNode next = node.children[ch - 'a'];

        if (next.word != null) {
            result.add(next.word);
            next.word = null;
        }

        board[r][c] = '#';

        int[] dr = {0, 0, 1, -1};
        int[] dc = {1, -1, 0, 0};
        for (int i = 0; i < 4; i++) {
            int nr = r + dr[i], nc = c + dc[i];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                dfs(nr, nc, next);
            }
        }

        board[r][c] = ch;
    }
}`,
      explanation: `Java implementation.

This is Word Search II, harder than Word Search I:
- Word Search I: find ONE word
- Word Search II: find ALL words from list

The trie makes this efficient:
- Without trie: O(w * m * n * 4^L) - separate DFS per word
- With trie: O(m * n * 4^L) - single DFS finds all

Key insight: Trie shares prefixes.
Words like "apple" and "apply" share "appl" in trie.
One DFS path checks both simultaneously.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Build trie from ["oath","eat"]. oath and eat inserted.',
      state: { trie: 'root->{o->a->t->h*, e->a->t*}' },
    },
    {
      step: 2,
      description: 'DFS from (0,0)=\'o\'. Trie has \'o\'. Continue.',
      state: { pos: '(0,0)', char: 'o' },
    },
    {
      step: 3,
      description: 'From \'o\', explore neighbors. Find \'a\' at (0,1). Trie has o->a.',
      state: { path: 'o->a' },
    },
    {
      step: 4,
      description: 'Continue: a->t at (1,1), t->h at (2,1). Found "oath"!',
      state: { found: 'oath', result: '["oath"]' },
    },
    {
      step: 5,
      description: 'Continue DFS. Find "eat" starting from (1,2).',
      state: { path: 'e(1,2)->a(0,2)->t(1,1)', result: '["oath","eat"]' },
    },
  ],
};
