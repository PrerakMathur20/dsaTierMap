import type { ProblemContent } from '../types';

export const content92: ProblemContent = {
  statement: `A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. A node can only appear in the sequence at most once. Note that the path does not need to pass through the root. The path sum of a path is the sum of the node's values in the path. Given the root of a binary tree, return the maximum path sum of any non-empty path.`,

  examples: [
    {
      input: 'root = [1,2,3]',
      output: '6',
      explanation: 'Path 2->1->3 has sum 2+1+3=6.',
    },
    {
      input: 'root = [-10,9,20,null,null,15,7]',
      output: '42',
      explanation: 'Path 15->20->7 has sum 42.',
    },
  ],

  constraints: [
    'The number of nodes in the tree is in the range [1, 3 * 10^4]',
    '-1000 <= Node.val <= 1000',
  ],

  hints: [
    'At each node, consider: use it as "turn point" or pass through.',
    'If turn point: left_gain + node.val + right_gain (path bends here).',
    'If pass through: max(left_gain, right_gain) + node.val (continues up).',
    'Track global max for turn point paths.',
    'Return pass-through value to parent.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check all possible paths.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Exponentially many paths to check.',
    },
    {
      name: 'Optimized',
      summary: 'DFS returning max single path, tracking global max.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      whenToUse: 'Optimal single-pass solution.',
    },
    {
      name: 'Best',
      summary: 'Same DFS approach. Return vs update global is key insight.',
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

def maxPathSum(root: TreeNode) -> int:
    max_sum = float('-inf')

    def dfs(node):
        nonlocal max_sum

        if not node:
            return 0

        # Max gain from left/right subtrees (ignore negative gains)
        left_gain = max(dfs(node.left), 0)
        right_gain = max(dfs(node.right), 0)

        # Path through this node as "turn point"
        path_sum = node.val + left_gain + right_gain
        max_sum = max(max_sum, path_sum)

        # Return max gain if continuing path to parent
        return node.val + max(left_gain, right_gain)

    dfs(root)
    return max_sum`,
      explanation: `Key insight: Two types of paths at each node.

1. "Turn point" path: goes up from left, through node, down to right
   - Sum = left_gain + node.val + right_gain
   - This path ENDS here (can't continue to parent)
   - Update global max_sum

2. "Pass through" path: continues to parent
   - Sum = node.val + max(left_gain, right_gain)
   - Can only use ONE child's path (no branching)
   - Return this to parent

Why max(gain, 0)?
- If subtree contributes negative, don't include it
- Example: node=5, left=-3. Better to ignore left.

Global vs Return:
- Update global for "turn point" (bent path)
- Return "pass through" (straight path) to parent

Time: O(n) - visit each node once
Space: O(h) - recursion stack`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class Solution {
    int maxSum = INT_MIN;

public:
    int maxPathSum(TreeNode* root) {
        dfs(root);
        return maxSum;
    }

private:
    int dfs(TreeNode* node) {
        if (!node) return 0;

        int leftGain = max(dfs(node->left), 0);
        int rightGain = max(dfs(node->right), 0);

        // Update global max with path through this node
        maxSum = max(maxSum, node->val + leftGain + rightGain);

        // Return max single path to parent
        return node->val + max(leftGain, rightGain);
    }
};`,
      explanation: `C++ implementation with class member for global max.

Visualization of path types:
        1
       / \\
      2   3

Turn point at 1: 2->1->3 (sum=6)
Pass through at 1: max(2,3)+1 = 4 (returned to parent)

Why this is tricky:
- Answer might not include root
- Answer might be a single node (if all negative neighbors)
- Must track global separately from return value

Common mistake: Returning the turn point sum.
- If we return left + node + right, parent gets wrong value
- Parent can only use ONE path from child, not bent path`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    private int maxSum = Integer.MIN_VALUE;

    public int maxPathSum(TreeNode root) {
        dfs(root);
        return maxSum;
    }

    private int dfs(TreeNode node) {
        if (node == null) return 0;

        int leftGain = Math.max(dfs(node.left), 0);
        int rightGain = Math.max(dfs(node.right), 0);

        // Path with bend at this node
        int pathSum = node.val + leftGain + rightGain;
        maxSum = Math.max(maxSum, pathSum);

        // Straight path to return to parent
        return node.val + Math.max(leftGain, rightGain);
    }
}`,
      explanation: `Java implementation.

Edge cases:
- All negative values: return largest (least negative)
- Single node: return node.val
- Linear tree: same logic applies

This problem pattern appears in:
- Diameter of Binary Tree (count edges instead of sum)
- Longest Univalue Path
- House Robber III (with state)

The key pattern:
1. DFS returns "best contribution to parent"
2. Global tracks "best answer seen so far"
3. At each node, compute both and update accordingly`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: -10->(9, 20->(15,7)). DFS from leaves.',
      state: { maxSum: '-inf' },
    },
    {
      step: 2,
      description: 'At 9 (leaf): leftGain=0, rightGain=0. pathSum=9. Return 9.',
      state: { maxSum: '9', return: '9' },
    },
    {
      step: 3,
      description: 'At 15 (leaf): pathSum=15. Return 15.',
      state: { maxSum: '15', return: '15' },
    },
    {
      step: 4,
      description: 'At 7 (leaf): pathSum=7. Return 7.',
      state: { maxSum: '15', return: '7' },
    },
    {
      step: 5,
      description: 'At 20: left=15, right=7. pathSum=20+15+7=42. Return 20+15=35.',
      state: { maxSum: '42', return: '35' },
    },
    {
      step: 6,
      description: 'At -10: left=max(9,0)=9, right=max(35,0)=35. pathSum=-10+9+35=34. max stays 42.',
      state: { maxSum: '42', result: '42' },
    },
  ],
};
