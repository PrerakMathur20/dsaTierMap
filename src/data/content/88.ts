import type { ProblemContent } from '../types';

export const content88: ProblemContent = {
  statement: `Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such that adding up all the values along the path equals targetSum. A leaf is a node with no children.`,

  examples: [
    {
      input: 'root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22',
      output: 'true',
      explanation: 'Path 5->4->11->2 sums to 22.',
    },
    {
      input: 'root = [1,2,3], targetSum = 5',
      output: 'false',
      explanation: 'Paths are 1->2=3 and 1->3=4. Neither equals 5.',
    },
    {
      input: 'root = [], targetSum = 0',
      output: 'false',
      explanation: 'Empty tree has no root-to-leaf path.',
    },
  ],

  constraints: [
    'The number of nodes in the tree is in the range [0, 5000]',
    '-1000 <= Node.val <= 1000',
    '-1000 <= targetSum <= 1000',
  ],

  hints: [
    'Use DFS, subtracting node values from targetSum.',
    'At leaf, check if remaining sum equals node value.',
    'Return true if any path satisfies the condition.',
    'Can also pass running sum and compare at leaf.',
    'Empty tree edge case: return false.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Generate all paths, check each sum.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n²)',
      whenToUse: 'Inefficient for this problem.',
    },
    {
      name: 'Optimized',
      summary: 'DFS with remaining sum, check at leaf.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      whenToUse: 'Optimal DFS approach.',
    },
    {
      name: 'Best',
      summary: 'Same DFS. Early termination when path found.',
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

def hasPathSum(root: TreeNode, targetSum: int) -> bool:
    if not root:
        return False

    # Subtract current value
    targetSum -= root.val

    # Check if leaf with exact sum
    if not root.left and not root.right:
        return targetSum == 0

    # Recurse on children
    return hasPathSum(root.left, targetSum) or hasPathSum(root.right, targetSum)`,
      explanation: `DFS with subtraction approach.

Algorithm:
1. Subtract current node value from targetSum
2. If leaf: check if targetSum == 0 (exact match)
3. Else: recurse on children, return true if either succeeds

Why subtract instead of add?
- Equivalent mathematically
- Subtract: compare with 0 at leaf
- Add: compare with original targetSum at leaf
- Subtraction slightly cleaner

Key insight: We only check at LEAF nodes.
- A non-leaf with sum==0 doesn't count
- Must traverse to leaf to verify path

Time: O(n) worst case, visits all nodes
Space: O(h) for recursion stack`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `bool hasPathSum(TreeNode* root, int targetSum) {
    if (!root) return false;

    targetSum -= root->val;

    // Leaf check
    if (!root->left && !root->right) {
        return targetSum == 0;
    }

    return hasPathSum(root->left, targetSum) ||
           hasPathSum(root->right, targetSum);
}`,
      explanation: `C++ implementation, same logic.

The || operator provides short-circuit evaluation:
- If left subtree returns true, right is not checked
- Provides early termination optimization

Alternative iterative approach:
- Use stack of (node, remaining_sum) pairs
- Process like DFS
- Check leaf condition when popping

The recursive solution is cleaner for tree problems.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public boolean hasPathSum(TreeNode root, int targetSum) {
    if (root == null) return false;

    targetSum -= root.val;

    if (root.left == null && root.right == null) {
        return targetSum == 0;
    }

    return hasPathSum(root.left, targetSum) ||
           hasPathSum(root.right, targetSum);
}`,
      explanation: `Java implementation.

Edge cases:
1. Empty tree: return false (no paths exist)
2. Single node: return node.val == targetSum
3. Negative values: algorithm handles naturally
4. targetSum = 0: still need valid path to leaf

Common mistake:
- Checking sum == 0 at any node, not just leaves
- [1,2] with targetSum=1 should return false
  (1 is not a leaf, 1->2=3 ≠ 1)

This is Path Sum I. Variations:
- Path Sum II: find all paths (collect paths)
- Path Sum III: any path, not just root-to-leaf (prefix sum)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: 5->4->11->2, targetSum=22. Start at root 5.',
      state: { node: '5', targetSum: '22' },
    },
    {
      step: 2,
      description: 'targetSum = 22 - 5 = 17. Not leaf. Try left child 4.',
      state: { node: '4', targetSum: '17' },
    },
    {
      step: 3,
      description: 'targetSum = 17 - 4 = 13. Not leaf. Try left child 11.',
      state: { node: '11', targetSum: '13' },
    },
    {
      step: 4,
      description: 'targetSum = 13 - 11 = 2. Not leaf. Try left child 7.',
      state: { node: '7', targetSum: '2' },
    },
    {
      step: 5,
      description: 'targetSum = 2 - 7 = -5. Leaf! -5 ≠ 0. Return false.',
      state: { node: '7 (leaf)', result: 'false' },
    },
    {
      step: 6,
      description: 'Try right child 2. targetSum = 2 - 2 = 0. Leaf! 0 == 0. Return true!',
      state: { node: '2 (leaf)', result: 'true' },
    },
  ],
};
