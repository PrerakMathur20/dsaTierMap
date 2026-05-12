import type { ProblemContent } from '../types';

export const content95: ProblemContent = {
  statement: `Given the root of a binary tree, return the length of the longest path, where each node in the path has the same value. This path may or may not pass through the root. The length of the path between two nodes is represented by the number of edges between them.`,

  examples: [
    {
      input: 'root = [5,4,5,1,1,null,5]',
      output: '2',
      explanation: 'Longest path of same value: 5->5->5 (right side), has 2 edges.',
    },
    {
      input: 'root = [1,4,5,4,4,null,5]',
      output: '2',
      explanation: 'Longest path of same value: 4->4->4 (left side), has 2 edges.',
    },
  ],

  constraints: [
    'The number of nodes in the tree is in the range [0, 10^4]',
    '-1000 <= Node.val <= 1000',
    'The depth of the tree will not exceed 1000',
  ],

  hints: [
    'Similar to diameter of binary tree.',
    'At each node, extend path only if child has same value.',
    'Track global max for paths bending at current node.',
    'Return single-direction length to parent.',
    'If child value differs, contribution is 0.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each node, find longest univalue path through it.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Redundant computation at each node.',
    },
    {
      name: 'Optimized',
      summary: 'DFS: return length if same value, track global max.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      whenToUse: 'Optimal single-pass approach.',
    },
    {
      name: 'Best',
      summary: 'Same DFS approach. Similar pattern to diameter/max path sum.',
      timeComplexity: 'O(n)',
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

def longestUnivaluePath(root: TreeNode) -> int:
    longest = 0

    def dfs(node):
        nonlocal longest

        if not node:
            return 0

        left_len = dfs(node.left)
        right_len = dfs(node.right)

        # Extend left path only if child has same value
        left_path = left_len + 1 if node.left and node.left.val == node.val else 0
        right_path = right_len + 1 if node.right and node.right.val == node.val else 0

        # Path through this node (bending)
        longest = max(longest, left_path + right_path)

        # Return longest single-direction path to parent
        return max(left_path, right_path)

    dfs(root)
    return longest`,
      explanation: `DFS with conditional path extension.

Key difference from diameter: Only extend if values match.

At each node:
1. Get length of univalue paths from children
2. If child value == node value, extend path (+1)
3. Else, path contribution from that direction is 0

left_path = path length going left (if values match)
right_path = path length going right (if values match)

Bending path through node: left_path + right_path
- Update global longest

Single-direction to parent: max(left_path, right_path)
- Return this so parent can potentially extend

Example:
    5
   / \\
  4   5
       \\
        5

At bottom 5: returns 1 (one edge to parent)
At middle 5: left=0 (4≠5), right=1+1=2. longest=2. Return 2.
At root 5: right=2+1=3? No - we count edges, right_path=2+1=3 edges?
Wait, let me reconsider...

Actually the return is the length of path, and we add 1 for the edge.

Time: O(n)
Space: O(h)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class Solution {
    int longest = 0;

public:
    int longestUnivaluePath(TreeNode* root) {
        dfs(root);
        return longest;
    }

private:
    int dfs(TreeNode* node) {
        if (!node) return 0;

        int leftLen = dfs(node->left);
        int rightLen = dfs(node->right);

        int leftPath = 0, rightPath = 0;

        if (node->left && node->left->val == node->val) {
            leftPath = leftLen + 1;
        }
        if (node->right && node->right->val == node->val) {
            rightPath = rightLen + 1;
        }

        longest = max(longest, leftPath + rightPath);

        return max(leftPath, rightPath);
    }
};`,
      explanation: `C++ implementation.

Understanding the +1:
- dfs() returns: number of EDGES in univalue path ending at node
- When child has same value, we add 1 for the edge to child
- leftLen is edges in child's subtree
- leftLen + 1 includes edge from node to child

Example walkthrough for [5,4,5,1,1,5]:
       5
      / \\
     4   5
    / \\   \\
   1   1   5

At 5 (bottom right): leaf, returns 0
At 5 (middle right): rightLen=0, rightPath=0+1=1, returns 1
At 5 (root): leftPath=0 (4≠5), rightPath=1+1=2
longest = 0+2 = 2

The answer is 2 edges: 5->5->5`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    private int longest = 0;

    public int longestUnivaluePath(TreeNode root) {
        dfs(root);
        return longest;
    }

    private int dfs(TreeNode node) {
        if (node == null) return 0;

        int leftLen = dfs(node.left);
        int rightLen = dfs(node.right);

        int leftPath = 0, rightPath = 0;

        if (node.left != null && node.left.val == node.val) {
            leftPath = leftLen + 1;
        }
        if (node.right != null && node.right.val == node.val) {
            rightPath = rightLen + 1;
        }

        longest = Math.max(longest, leftPath + rightPath);

        return Math.max(leftPath, rightPath);
    }
}`,
      explanation: `Java implementation.

This problem demonstrates the "extend or reset" pattern:
- If condition met (same value): extend previous result
- If condition not met: reset to 0

Comparison with similar problems:
1. Diameter: Always extend (count all edges)
2. Max Path Sum: Extend if positive (ignore negative subtrees)
3. Longest Univalue: Extend if same value (value matching)

All three follow the same structure:
- DFS returns single-direction metric
- Update global for bending/crossing path
- Apply problem-specific extension condition`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: 5->(4->(1,1), 5->5). Find longest univalue path.',
      state: { longest: '0' },
    },
    {
      step: 2,
      description: 'At leaf 1 (left-left): returns 0.',
      state: { node: '1', return: '0' },
    },
    {
      step: 3,
      description: 'At leaf 1 (left-right): returns 0.',
      state: { node: '1', return: '0' },
    },
    {
      step: 4,
      description: 'At 4: children are 1,1. 1≠4, so leftPath=0, rightPath=0. Returns 0.',
      state: { node: '4', return: '0' },
    },
    {
      step: 5,
      description: 'At leaf 5 (right-right): returns 0.',
      state: { node: '5', return: '0' },
    },
    {
      step: 6,
      description: 'At 5 (right): rightLen=0, 5==5, rightPath=1. longest=1. Returns 1.',
      state: { node: '5(right)', longest: '1', return: '1' },
    },
    {
      step: 7,
      description: 'At root 5: left=4≠5, leftPath=0. right=5==5, rightPath=1+1=2. longest=2.',
      state: { longest: '2', result: '2' },
    },
  ],
};
