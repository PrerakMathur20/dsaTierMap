import type { ProblemContent } from '../types';

export const content89: ProblemContent = {
  statement: `Given the root of a binary tree and an integer targetSum, return all root-to-leaf paths where the sum of the node values in the path equals targetSum. Each path should be returned as a list of the node values, not node references. A root-to-leaf path is a path starting from the root and ending at any leaf node.`,

  examples: [
    {
      input: 'root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22',
      output: '[[5,4,11,2],[5,8,4,5]]',
      explanation: 'Two paths sum to 22: 5+4+11+2=22 and 5+8+4+5=22.',
    },
    {
      input: 'root = [1,2,3], targetSum = 5',
      output: '[]',
      explanation: 'No path sums to 5.',
    },
    {
      input: 'root = [1,2], targetSum = 0',
      output: '[]',
      explanation: 'Path 1->2 = 3 ≠ 0.',
    },
  ],

  constraints: [
    'The number of nodes in the tree is in the range [0, 5000]',
    '-1000 <= Node.val <= 1000',
    '-1000 <= targetSum <= 1000',
  ],

  hints: [
    'Use DFS with backtracking to explore all paths.',
    'Maintain current path as you traverse.',
    'At leaf, if sum matches, add copy of path to result.',
    'Remember to backtrack (remove node) when returning.',
    'Deep copy path when adding to result.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Generate all paths, filter by sum.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n²)',
      whenToUse: 'Inefficient two-pass approach.',
    },
    {
      name: 'Optimized',
      summary: 'DFS with path tracking and backtracking.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal single-pass approach.',
    },
    {
      name: 'Best',
      summary: 'Same DFS backtracking. O(n²) due to path copying at leaves.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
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

def pathSum(root: TreeNode, targetSum: int) -> list[list[int]]:
    result = []

    def dfs(node, remaining, path):
        if not node:
            return

        path.append(node.val)
        remaining -= node.val

        if not node.left and not node.right and remaining == 0:
            result.append(path.copy())  # Deep copy!
        else:
            dfs(node.left, remaining, path)
            dfs(node.right, remaining, path)

        path.pop()  # Backtrack

    dfs(root, targetSum, [])
    return result`,
      explanation: `DFS with backtracking to find all valid paths.

Algorithm:
1. Add node to path, subtract from remaining sum
2. At leaf with remaining == 0: add path COPY to result
3. Recurse on children
4. Backtrack: remove node from path

Why path.copy()?
- path is a mutable list shared across calls
- Without copy, all results point to same (empty) list
- Must snapshot current state

Why O(n²) time?
- Visit n nodes: O(n)
- At each leaf, potentially copy O(n) path
- In worst case (complete tree), O(n/2) leaves, O(log n) path each
- Still O(n²) in skewed tree case

Space: O(n) for path + recursion stack`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<vector<int>> pathSum(TreeNode* root, int targetSum) {
    vector<vector<int>> result;
    vector<int> path;

    function<void(TreeNode*, int)> dfs = [&](TreeNode* node, int remaining) {
        if (!node) return;

        path.push_back(node->val);
        remaining -= node->val;

        if (!node->left && !node->right && remaining == 0) {
            result.push_back(path);  // Copy happens automatically
        } else {
            dfs(node->left, remaining);
            dfs(node->right, remaining);
        }

        path.pop_back();  // Backtrack
    };

    dfs(root, targetSum);
    return result;
}`,
      explanation: `C++ implementation with lambda and captures.

In C++, push_back(path) creates a copy automatically.

Using captures [&]:
- result and path are captured by reference
- Modified in nested function, visible outside

The backtracking pattern:
1. Make choice (add to path)
2. Explore (recurse)
3. Undo choice (remove from path)

This is the foundation for:
- Combination sum
- Permutations
- Sudoku solver
- N-queens`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public List<List<Integer>> pathSum(TreeNode root, int targetSum) {
    List<List<Integer>> result = new ArrayList<>();
    dfs(root, targetSum, new ArrayList<>(), result);
    return result;
}

private void dfs(TreeNode node, int remaining, List<Integer> path,
                 List<List<Integer>> result) {
    if (node == null) return;

    path.add(node.val);
    remaining -= node.val;

    if (node.left == null && node.right == null && remaining == 0) {
        result.add(new ArrayList<>(path));  // Deep copy
    } else {
        dfs(node.left, remaining, path, result);
        dfs(node.right, remaining, path, result);
    }

    path.remove(path.size() - 1);  // Backtrack
}`,
      explanation: `Java implementation with explicit deep copy.

new ArrayList<>(path) creates a new list with same elements.

In Java, remove(path.size() - 1) removes last element.

Comparison with Path Sum I:
- Path Sum I: return boolean, early termination possible
- Path Sum II: collect ALL paths, must explore entire tree

Common mistakes:
1. Forgetting to copy path before adding to result
2. Not backtracking (path keeps growing)
3. Checking sum at non-leaf nodes`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: 5->(4->11->(7,2), 8->4->5), targetSum=22.',
      state: { path: '[]', remaining: '22' },
    },
    {
      step: 2,
      description: 'Visit 5. path=[5], remaining=17.',
      state: { path: '[5]', remaining: '17' },
    },
    {
      step: 3,
      description: 'Visit 4. path=[5,4], remaining=13.',
      state: { path: '[5,4]', remaining: '13' },
    },
    {
      step: 4,
      description: 'Visit 11. path=[5,4,11], remaining=2.',
      state: { path: '[5,4,11]', remaining: '2' },
    },
    {
      step: 5,
      description: 'Visit 2 (leaf). remaining=0! Add [5,4,11,2] to result.',
      state: { path: '[5,4,11,2]', result: '[[5,4,11,2]]' },
    },
    {
      step: 6,
      description: 'Backtrack, explore other branches. Find [5,8,4,5].',
      state: { result: '[[5,4,11,2],[5,8,4,5]]' },
    },
  ],
};
