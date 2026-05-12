import type { ProblemContent } from '../types';

export const content129: ProblemContent = {
  statement: `Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree. According to the definition of LCA: "The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself)."`,

  examples: [
    {
      input: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1',
      output: '3',
      explanation: 'LCA of nodes 5 and 1 is 3.',
    },
    {
      input: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4',
      output: '5',
      explanation: 'LCA of nodes 5 and 4 is 5, since a node can be a descendant of itself.',
    },
    {
      input: 'root = [1,2], p = 1, q = 2',
      output: '1',
      explanation: 'LCA of nodes 1 and 2 is 1.',
    },
  ],

  constraints: [
    'Number of nodes in the tree is in the range [2, 10^5]',
    '-10^9 <= Node.val <= 10^9',
    'All Node.val are unique',
    'p != q',
    'p and q will exist in the tree',
  ],

  hints: [
    'If current node is p or q, it could be the LCA.',
    'Recursively search left and right subtrees.',
    'If both subtrees return non-null, current node is LCA.',
    'If only one subtree returns non-null, propagate that result.',
    'Base case: null node returns null.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Store paths from root to both nodes, find divergence.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Conceptually clear but needs extra space.',
    },
    {
      name: 'Optimized',
      summary: 'Recursive DFS with elegant return logic.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      whenToUse: 'Optimal for single query.',
    },
    {
      name: 'Best',
      summary: 'Same recursive approach. Single traversal.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      whenToUse: 'Standard interview solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class TreeNode:
    def __init__(self, x):
        self.val = x
        self.left = None
        self.right = None

def lowestCommonAncestor(root: TreeNode, p: TreeNode, q: TreeNode) -> TreeNode:
    # Base case: null or found p or q
    if not root or root == p or root == q:
        return root

    # Search in left and right subtrees
    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)

    # If both subtrees found something, root is LCA
    if left and right:
        return root

    # Otherwise, return whichever is non-null
    return left if left else right`,
      explanation: `Elegant recursive solution.

Key insight: Post-order traversal with smart return values.

Return logic:
1. If node is null: return null
2. If node is p or q: return node (found target)
3. Recurse on left and right
4. If both return non-null: current node is LCA
5. If only one non-null: propagate that up

Why this works:
- If p and q are in different subtrees, their paths
  converge at the current node (LCA)
- If one is ancestor of other, the ancestor is returned
  first and propagated up

Example: root=3, p=5, q=1
- At node 3: left returns 5, right returns 1
- Both non-null, so 3 is LCA

Example: root=3, p=5, q=4
- At node 5: is p, so return 5
- Node 4 is in subtree of 5, but 5 already returned
- 5 propagates up as LCA

Time: O(n) - visit each node once
Space: O(h) - recursion stack`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def lowestCommonAncestor(root: TreeNode, p: TreeNode, q: TreeNode) -> TreeNode:
    def findPath(root, target, path):
        if not root:
            return False

        path.append(root)

        if root == target:
            return True

        if findPath(root.left, target, path) or findPath(root.right, target, path):
            return True

        path.pop()
        return False

    # Find paths from root to p and q
    path_p, path_q = [], []
    findPath(root, p, path_p)
    findPath(root, q, path_q)

    # Find last common node in both paths
    lca = None
    for i in range(min(len(path_p), len(path_q))):
        if path_p[i] == path_q[i]:
            lca = path_p[i]
        else:
            break

    return lca`,
      explanation: `Path comparison approach.

Algorithm:
1. Find path from root to p (store in list)
2. Find path from root to q (store in list)
3. Compare paths, find last common node

This is more intuitive but:
- Requires two tree traversals
- Uses O(h) extra space for paths

The recursive solution is preferred as it:
- Does single traversal
- Has elegant logic
- Same time complexity`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left, *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;

    TreeNode* left  = lowestCommonAncestor(root->left,  p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);

    if (left && right) return root;
    return left ? left : right;
}`,
      explanation: `Recursive post-order traversal.

If the current node is null, p, or q, return it.
Recurse on both subtrees. If both return non-null, p and q are in different subtrees so the current node is the LCA. Otherwise propagate the non-null result upward.

Time: O(n)
Space: O(h) for recursion stack`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) {
            return root;
        }

        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);

        if (left != null && right != null) {
            return root;
        }

        return left != null ? left : right;
    }
}`,
      explanation: `Java implementation.

This problem is a classic for interviews because:
1. Tests tree traversal understanding
2. Tests recursive thinking
3. Has elegant solution

Common variations:
- LCA in BST (use BST property)
- LCA with parent pointers
- LCA for multiple nodes
- LCA queries with preprocessing

The key insight is that LCA is where paths from
root to p and q diverge - captured elegantly by
the "both non-null" condition.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: [3,5,1,6,2,0,8], p=5, q=1. Start at root 3.',
      state: { node: '3', action: 'Recurse left and right' },
    },
    {
      step: 2,
      description: 'At node 5: equals p, return 5.',
      state: { left: '5 returned' },
    },
    {
      step: 3,
      description: 'At node 1: equals q, return 1.',
      state: { right: '1 returned' },
    },
    {
      step: 4,
      description: 'Back at node 3: left=5, right=1. Both non-null!',
      state: { result: '3 is LCA' },
    },
  ],
};
