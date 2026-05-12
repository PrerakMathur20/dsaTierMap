import type { ProblemContent } from '../types';

export const content87: ProblemContent = {
  statement: `Given the root of a binary tree, return all root-to-leaf paths in any order. A leaf is a node with no children.`,

  examples: [
    {
      input: 'root = [1,2,3,null,5]',
      output: '["1->2->5","1->3"]',
      explanation: 'Two paths from root to leaves: 1->2->5 and 1->3.',
    },
    {
      input: 'root = [1]',
      output: '["1"]',
      explanation: 'Single node is both root and leaf.',
    },
  ],

  constraints: [
    'The number of nodes in the tree is in the range [1, 100]',
    '-100 <= Node.val <= 100',
  ],

  hints: [
    'Use DFS to traverse from root to leaves.',
    'Build path string as you traverse.',
    'When you reach a leaf, add the complete path.',
    'Backtrack by removing last node when going up.',
    'Can use either recursion or iteration with explicit stack.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'DFS with string concatenation at each step.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n²)',
      whenToUse: 'Simple but string concat is expensive.',
    },
    {
      name: 'Optimized',
      summary: 'DFS with path array, join at leaf.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Efficient path building.',
    },
    {
      name: 'Best',
      summary: 'Same DFS approach. O(n) is optimal for visiting all nodes.',
      timeComplexity: 'O(n)',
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

def binaryTreePaths(root: TreeNode) -> list[str]:
    result = []

    def dfs(node, path):
        if not node:
            return

        path.append(str(node.val))

        if not node.left and not node.right:
            # Leaf node - add path to result
            result.append('->'.join(path))
        else:
            dfs(node.left, path)
            dfs(node.right, path)

        path.pop()  # Backtrack

    dfs(root, [])
    return result`,
      explanation: `DFS with backtracking.

Algorithm:
1. Add current node to path
2. If leaf: convert path to string, add to result
3. Else: recurse on children
4. Backtrack: remove current node from path

Why use list + join instead of string concat?
- String concatenation creates new string each time: O(n) per node
- List append + join: O(1) append, O(n) join at leaf only

Time: O(n) to visit all nodes
Space: O(h) for recursion stack, O(n) for output`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<string> binaryTreePaths(TreeNode* root) {
    vector<string> result;

    function<void(TreeNode*, string)> dfs = [&](TreeNode* node, string path) {
        if (!node) return;

        path += to_string(node->val);

        if (!node->left && !node->right) {
            result.push_back(path);
        } else {
            path += "->";
            dfs(node->left, path);
            dfs(node->right, path);
        }
    };

    dfs(root, "");
    return result;
}`,
      explanation: `C++ implementation passing string by value.

Passing string by value creates automatic backtracking:
- Each recursive call gets its own copy
- Modifications don't affect parent's string
- No explicit pop needed

Trade-off:
- Cleaner code
- More memory usage (string copies)
- For small trees, this is fine

The path string is built incrementally:
"1" -> "1->2" -> "1->2->5" (leaf, save)
Return to "1->2", then to "1"
"1" -> "1->3" (leaf, save)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public List<String> binaryTreePaths(TreeNode root) {
    List<String> result = new ArrayList<>();
    if (root != null) {
        dfs(root, new StringBuilder(), result);
    }
    return result;
}

private void dfs(TreeNode node, StringBuilder path, List<String> result) {
    int len = path.length();

    if (len > 0) {
        path.append("->");
    }
    path.append(node.val);

    if (node.left == null && node.right == null) {
        result.add(path.toString());
    } else {
        if (node.left != null) {
            dfs(node.left, path, result);
        }
        if (node.right != null) {
            dfs(node.right, path, result);
        }
    }

    path.setLength(len);  // Backtrack
}`,
      explanation: `Java implementation with StringBuilder for efficiency.

StringBuilder is mutable, so explicit backtracking is needed:
- Save length before modification
- After recursion, reset to saved length

Why StringBuilder over String?
- String is immutable in Java
- Each + creates new String object
- StringBuilder modifies in place

setLength(len) effectively "removes" everything added.

This pattern (save state, recurse, restore) is fundamental to:
- Path problems
- Combination/permutation generation
- Backtracking algorithms`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: 1 -> 2 -> 5, 1 -> 3. Start DFS at root 1.',
      state: { path: '[]', node: '1' },
    },
    {
      step: 2,
      description: 'Add 1 to path. Not leaf. Go left to 2.',
      state: { path: '["1"]', node: '2' },
    },
    {
      step: 3,
      description: 'Add 2 to path. Not leaf (has right child 5). Go right to 5.',
      state: { path: '["1","2"]', node: '5' },
    },
    {
      step: 4,
      description: 'Add 5 to path. Leaf! Add "1->2->5" to result.',
      state: { path: '["1","2","5"]', result: '["1->2->5"]' },
    },
    {
      step: 5,
      description: 'Backtrack: remove 5, remove 2. At node 1, go right to 3.',
      state: { path: '["1"]', node: '3' },
    },
    {
      step: 6,
      description: 'Add 3 to path. Leaf! Add "1->3". Done.',
      state: { path: '["1","3"]', result: '["1->2->5","1->3"]' },
    },
  ],
};
