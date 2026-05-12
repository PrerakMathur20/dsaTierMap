import type { ProblemContent } from '../types';

export const content94: ProblemContent = {
  statement: `You are given the root of a binary tree where each node has a value in the range [0, 25] representing the letters 'a' to 'z'. Return the lexicographically smallest string that starts at a leaf of this tree and ends at the root. A string is lexicographically smaller if, at the first position where they differ, that string has a letter that appears earlier in the alphabet.`,

  examples: [
    {
      input: 'root = [0,1,2,3,4,3,4]',
      output: '"dba"',
      explanation: 'Paths: 3->1->0="dba", 4->1->0="eba", 3->2->0="dca", 4->2->0="eca". "dba" is smallest.',
    },
    {
      input: 'root = [25,1,3,1,3,0,2]',
      output: '"adz"',
      explanation: 'The lexicographically smallest path.',
    },
    {
      input: 'root = [2,2,1,null,1,0,null,0]',
      output: '"abc"',
      explanation: 'Path 0->1->2 from leaf to root = "abc".',
    },
  ],

  constraints: [
    'The number of nodes in the tree is in the range [1, 8500]',
    '0 <= Node.val <= 25',
  ],

  hints: [
    'String starts at LEAF and ends at ROOT (reversed direction).',
    'Build path from root to leaf, then reverse.',
    'Compare strings at leaves, keep smallest.',
    'Can\'t optimize early - must check full paths.',
    'Be careful with string comparison direction.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Generate all paths, reverse, compare.',
      timeComplexity: 'O(n * h)',
      spaceComplexity: 'O(n * h)',
      whenToUse: 'Stores all paths unnecessarily.',
    },
    {
      name: 'Optimized',
      summary: 'DFS with path building, compare at leaves.',
      timeComplexity: 'O(n * h)',
      spaceComplexity: 'O(h)',
      whenToUse: 'Optimal approach.',
    },
    {
      name: 'Best',
      summary: 'Same DFS. O(n * h) due to string comparison at leaves.',
      timeComplexity: 'O(n * h)',
      spaceComplexity: 'O(h)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def smallestFromLeaf(root: TreeNode) -> str:
    smallest = None

    def dfs(node, path):
        nonlocal smallest

        if not node:
            return

        # Add current node's character to path
        path.append(chr(ord('a') + node.val))

        if not node.left and not node.right:
            # Leaf: create string (leaf to root = reverse path)
            current = ''.join(reversed(path))
            if smallest is None or current < smallest:
                smallest = current
        else:
            dfs(node.left, path)
            dfs(node.right, path)

        path.pop()  # Backtrack

    dfs(root, [])
    return smallest`,
      explanation: `DFS with path building and comparison at leaves.

Key insight: String goes leaf->root, so we reverse the path.
- Path built root->leaf: ['a', 'b', 'd']
- Reversed for comparison: "dba"

Why can't we prune early?
Consider paths "ab..." and "ac...":
- Even if 'b' < 'c', path might be "abz" vs "aca"
- Must compare FULL reversed strings

Algorithm:
1. Build path from root to current node
2. At leaf, reverse path to get leaf-to-root string
3. Compare with smallest, update if smaller
4. Backtrack when returning

Time: O(n * h)
- Visit n nodes
- At each leaf, create/compare O(h) string
- Up to n/2 leaves in worst case

Space: O(h) for path and recursion`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class Solution {
    string smallest = "";

public:
    string smallestFromLeaf(TreeNode* root) {
        string path;
        dfs(root, path);
        return smallest;
    }

private:
    void dfs(TreeNode* node, string& path) {
        if (!node) return;

        path.push_back('a' + node->val);

        if (!node->left && !node->right) {
            string current = path;
            reverse(current.begin(), current.end());

            if (smallest.empty() || current < smallest) {
                smallest = current;
            }
        } else {
            dfs(node->left, path);
            dfs(node->right, path);
        }

        path.pop_back();  // Backtrack
    }
};`,
      explanation: `C++ implementation with string reversal.

String comparison in C++ uses lexicographic order by default.
"abc" < "abd" returns true.

Important: Initialize smallest to "" and check empty().
- Empty string is "smaller" than any string in some contexts
- We want to set smallest to first leaf path, then compare

Alternative: Keep path reversed during traversal
- More complex logic
- Similar performance

The backtracking pattern:
- push_back() when entering
- pop_back() when leaving
- Same as array-based path building`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    private String smallest = null;

    public String smallestFromLeaf(TreeNode root) {
        dfs(root, new StringBuilder());
        return smallest;
    }

    private void dfs(TreeNode node, StringBuilder path) {
        if (node == null) return;

        path.append((char)('a' + node.val));

        if (node.left == null && node.right == null) {
            String current = path.reverse().toString();
            path.reverse();  // Restore for backtracking

            if (smallest == null || current.compareTo(smallest) < 0) {
                smallest = current;
            }
        } else {
            dfs(node.left, path);
            dfs(node.right, path);
        }

        path.deleteCharAt(path.length() - 1);  // Backtrack
    }
}`,
      explanation: `Java implementation with StringBuilder.

Gotcha: StringBuilder.reverse() modifies in place!
- Must reverse back after comparison to continue DFS correctly

Alternative approach:
- Build path reversed from the start
- Insert at beginning instead of appending
- Avoids reverse operation but O(n) per insert

compareTo() for string comparison:
- Returns negative if this < other
- Returns 0 if equal
- Returns positive if this > other

Edge case: Single node tree
- Path is just one character
- That's the answer`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: 0->(1->(3,4), 2->(3,4)). Values are letters: 0=a, 1=b, etc.',
      state: { smallest: 'null' },
    },
    {
      step: 2,
      description: 'DFS path: [a]. Go to node 1.',
      state: { path: '[a]' },
    },
    {
      step: 3,
      description: 'Path: [a,b]. Go to leaf 3 (d).',
      state: { path: '[a,b]' },
    },
    {
      step: 4,
      description: 'Leaf 3: path=[a,b,d]. Reversed="dba". smallest="dba".',
      state: { path: '[a,b,d]', smallest: '"dba"' },
    },
    {
      step: 5,
      description: 'Backtrack to node 1. Visit leaf 4. path=[a,b,e]. Reversed="eba" > "dba".',
      state: { smallest: '"dba"' },
    },
    {
      step: 6,
      description: 'Continue DFS. Check all leaves. "dba" is smallest.',
      state: { result: '"dba"' },
    },
  ],
};
