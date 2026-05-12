import type { ProblemContent } from '../types';

export const content93: ProblemContent = {
  statement: `Given the root of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root. The length of a path between two nodes is represented by the number of edges between them.`,

  examples: [
    {
      input: 'root = [1,2,3,4,5]',
      output: '3',
      explanation: 'Longest path: 4->2->1->3 or 5->2->1->3, both have 3 edges.',
    },
    {
      input: 'root = [1,2]',
      output: '1',
      explanation: 'Path 1->2 has 1 edge.',
    },
  ],

  constraints: [
    'The number of nodes in the tree is in the range [1, 10^4]',
    '-100 <= Node.val <= 100',
  ],

  hints: [
    'Diameter through a node = left_depth + right_depth.',
    'Use DFS to compute depth of each subtree.',
    'Track global max diameter while computing depths.',
    'Return depth to parent, update diameter locally.',
    'Very similar to binary tree maximum path sum.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each node, compute depths of both subtrees.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but redundant computation.',
    },
    {
      name: 'Optimized',
      summary: 'Single DFS: compute depth, track diameter globally.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      whenToUse: 'Optimal single-pass approach.',
    },
    {
      name: 'Best',
      summary: 'Same DFS approach. Classic tree DP problem.',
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

def diameterOfBinaryTree(root: TreeNode) -> int:
    diameter = 0

    def depth(node):
        nonlocal diameter

        if not node:
            return 0

        left_depth = depth(node.left)
        right_depth = depth(node.right)

        # Diameter through this node
        diameter = max(diameter, left_depth + right_depth)

        # Return depth (number of edges to deepest leaf)
        return 1 + max(left_depth, right_depth)

    depth(root)
    return diameter`,
      explanation: `DFS computing depth while tracking diameter.

Key insight: Diameter through node = left_depth + right_depth

depth() function:
- Returns: number of edges from node to deepest leaf
- Side effect: updates global diameter

Why left_depth + right_depth?
- Path goes: deepest leaf in left -> node -> deepest leaf in right
- Number of edges = left_depth + right_depth

Why return 1 + max(left_depth, right_depth)?
- Depth to parent = 1 edge + depth of deeper subtree
- Parent only uses ONE path, not both

Example:
      1
     / \\
    2   3
   / \\
  4   5

At node 2: left_depth=1, right_depth=1
Diameter through 2 = 1+1=2 (path 4->2->5)
Return to parent: 1+max(1,1)=2

Time: O(n) - visit each node once
Space: O(h) - recursion stack`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class Solution {
    int diameter = 0;

public:
    int diameterOfBinaryTree(TreeNode* root) {
        depth(root);
        return diameter;
    }

private:
    int depth(TreeNode* node) {
        if (!node) return 0;

        int leftDepth = depth(node->left);
        int rightDepth = depth(node->right);

        diameter = max(diameter, leftDepth + rightDepth);

        return 1 + max(leftDepth, rightDepth);
    }
};`,
      explanation: `C++ implementation with class member.

This is the "edges" version of the problem.
Note: Some variations ask for "nodes" instead of "edges".
For nodes: diameter = leftDepth + rightDepth + 1

The pattern is identical to Maximum Path Sum:
- DFS returns contribution to parent (depth / gain)
- Update global for path through current node (diameter / sum)

Difference from Max Path Sum:
- Diameter counts edges, not values
- No negative handling needed (depths are always >= 0)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    private int diameter = 0;

    public int diameterOfBinaryTree(TreeNode root) {
        depth(root);
        return diameter;
    }

    private int depth(TreeNode node) {
        if (node == null) return 0;

        int leftDepth = depth(node.left);
        int rightDepth = depth(node.right);

        // Update diameter if path through this node is longer
        diameter = Math.max(diameter, leftDepth + rightDepth);

        // Return depth to parent
        return 1 + Math.max(leftDepth, rightDepth);
    }
}`,
      explanation: `Java implementation.

Edge cases:
- Single node: diameter = 0 (no edges)
- Linear tree (skewed): diameter = n-1
- Balanced tree: diameter ≈ 2 * log(n)

Common mistakes:
1. Returning diameter instead of depth from recursive call
2. Not tracking global max (diameter might not pass through root)
3. Confusing edges vs nodes

This problem illustrates a common tree pattern:
- Return: best "single-branch" metric (depth)
- Update global: best "cross-branch" metric (diameter)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: 1->(2->(4,5), 3). DFS from leaves.',
      state: { diameter: '0' },
    },
    {
      step: 2,
      description: 'At 4 (leaf): left=0, right=0. diameter=max(0,0+0)=0. Return 1.',
      state: { node: '4', return: '1' },
    },
    {
      step: 3,
      description: 'At 5 (leaf): diameter stays 0. Return 1.',
      state: { node: '5', return: '1' },
    },
    {
      step: 4,
      description: 'At 2: left=1, right=1. diameter=max(0,1+1)=2. Return 1+max(1,1)=2.',
      state: { node: '2', diameter: '2', return: '2' },
    },
    {
      step: 5,
      description: 'At 3 (leaf): Return 1.',
      state: { node: '3', return: '1' },
    },
    {
      step: 6,
      description: 'At 1: left=2, right=1. diameter=max(2,2+1)=3. Return 1+max(2,1)=3.',
      state: { diameter: '3', result: '3' },
    },
  ],
};
