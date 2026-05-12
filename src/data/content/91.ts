import type { ProblemContent } from '../types';

export const content91: ProblemContent = {
  statement: `You are given the root of a binary tree containing digits from 0 to 9 only. Each root-to-leaf path in the tree represents a number. For example, the root-to-leaf path 1 -> 2 -> 3 represents the number 123. Return the total sum of all root-to-leaf numbers. A leaf node is a node with no children.`,

  examples: [
    {
      input: 'root = [1,2,3]',
      output: '25',
      explanation: 'Path 1->2 = 12, path 1->3 = 13. Sum = 12 + 13 = 25.',
    },
    {
      input: 'root = [4,9,0,5,1]',
      output: '1026',
      explanation: 'Path 4->9->5 = 495, 4->9->1 = 491, 4->0 = 40. Sum = 1026.',
    },
  ],

  constraints: [
    'The number of nodes in the tree is in the range [1, 1000]',
    '0 <= Node.val <= 9',
    'The depth of the tree will not exceed 10',
  ],

  hints: [
    'Use DFS to traverse root to leaf.',
    'Build number as you go: num = num * 10 + node.val.',
    'When reaching leaf, add the complete number to sum.',
    'Pass current number as parameter in recursion.',
    'Can also use BFS with queue storing (node, number) pairs.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Collect all paths as strings, convert to numbers, sum.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n * h)',
      whenToUse: 'Works but wasteful with string storage.',
    },
    {
      name: 'Optimized',
      summary: 'DFS building number incrementally.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      whenToUse: 'Optimal approach.',
    },
    {
      name: 'Best',
      summary: 'Same incremental approach. Morris traversal possible for O(1) space.',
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

def sumNumbers(root: TreeNode) -> int:
    def dfs(node, current_num):
        if not node:
            return 0

        current_num = current_num * 10 + node.val

        # Leaf node - return the number
        if not node.left and not node.right:
            return current_num

        # Internal node - sum of left and right subtrees
        return dfs(node.left, current_num) + dfs(node.right, current_num)

    return dfs(root, 0)`,
      explanation: `DFS with incremental number building.

Building the number:
- current_num starts at 0
- At each node: current_num = current_num * 10 + node.val
- Example: path 1->2->3 builds: 0->1->12->123

At leaf: return the complete number
At internal node: return sum of subtrees

Why this works:
- Each path contributes one number
- DFS naturally explores all root-to-leaf paths
- Numbers are built correctly by passing current_num down

Time: O(n) - visit each node once
Space: O(h) - recursion depth (h = tree height)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int sumNumbers(TreeNode* root) {
    return dfs(root, 0);
}

int dfs(TreeNode* node, int currentNum) {
    if (!node) return 0;

    currentNum = currentNum * 10 + node->val;

    if (!node->left && !node->right) {
        return currentNum;
    }

    return dfs(node->left, currentNum) + dfs(node->right, currentNum);
}`,
      explanation: `C++ implementation, clean and simple.

The key formula: num = num * 10 + digit
- Same as converting string "123" to integer
- "1" -> 1
- "12" -> 1*10 + 2 = 12
- "123" -> 12*10 + 3 = 123

Alternative: Iterative BFS
- Queue stores (node, accumulated_number)
- Process level by level
- At each leaf, add to total sum

Both approaches have same complexity.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int sumNumbers(TreeNode root) {
    return dfs(root, 0);
}

private int dfs(TreeNode node, int currentNum) {
    if (node == null) return 0;

    currentNum = currentNum * 10 + node.val;

    if (node.left == null && node.right == null) {
        return currentNum;
    }

    return dfs(node.left, currentNum) + dfs(node.right, currentNum);
}`,
      explanation: `Java implementation.

Edge cases handled:
- Single node (leaf at root): return root.val
- Deep tree: constraints say depth <= 10, max number < 10^10 (fits in long, int works here)

Pattern recognition:
- This is a "root-to-leaf" problem
- No backtracking needed - we pass value, not mutate
- Sum naturally accumulates through returns

Similar problems:
- Binary Tree Paths (collect path strings)
- Path Sum (check if sum equals target)
- Smallest String Starting From Leaf (build string)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: 4->(9->(5,1), 0). DFS from root 4.',
      state: { node: '4', currentNum: '0' },
    },
    {
      step: 2,
      description: 'At 4: currentNum = 0*10 + 4 = 4. Not leaf, recurse.',
      state: { node: '4', currentNum: '4' },
    },
    {
      step: 3,
      description: 'At 9: currentNum = 4*10 + 9 = 49. Not leaf, recurse.',
      state: { node: '9', currentNum: '49' },
    },
    {
      step: 4,
      description: 'At 5 (leaf): currentNum = 49*10 + 5 = 495. Return 495.',
      state: { node: '5', return: '495' },
    },
    {
      step: 5,
      description: 'At 1 (leaf): currentNum = 49*10 + 1 = 491. Return 491.',
      state: { node: '1', return: '491' },
    },
    {
      step: 6,
      description: 'At 0 (leaf): currentNum = 4*10 + 0 = 40. Return 40. Total = 495+491+40=1026.',
      state: { result: '1026' },
    },
  ],
};
