import type { ProblemContent } from '../types';

export const content78: ProblemContent = {
  statement: `Given the root of a binary search tree, and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.`,

  examples: [
    {
      input: 'root = [3,1,4,null,2], k = 1',
      output: '1',
      explanation: 'Inorder traversal: [1,2,3,4]. 1st smallest is 1.',
    },
    {
      input: 'root = [5,3,6,2,4,null,null,1], k = 3',
      output: '3',
      explanation: 'Inorder traversal: [1,2,3,4,5,6]. 3rd smallest is 3.',
    },
  ],

  constraints: [
    'The number of nodes in the tree is n',
    '1 <= k <= n <= 10^4',
    '0 <= Node.val <= 10^4',
  ],

  hints: [
    'BST inorder traversal gives sorted order.',
    'Do inorder traversal and stop at kth element.',
    'No need to traverse entire tree - stop early.',
    'Iterative approach with stack avoids recursion overhead.',
    'Follow-up: Augment nodes with subtree size for O(log n) queries.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Full inorder traversal, store in array, return k-1 index.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but wastes space.',
    },
    {
      name: 'Optimized',
      summary: 'Inorder traversal stopping at kth element.',
      timeComplexity: 'O(H + k) where H is height',
      spaceComplexity: 'O(H)',
      whenToUse: 'Optimal for single query.',
    },
    {
      name: 'Best',
      summary: 'Augment tree with subtree sizes for O(H) queries. Useful for frequent queries.',
      timeComplexity: 'O(H) per query after O(n) preprocessing',
      spaceComplexity: 'O(n)',
      whenToUse: 'When tree is queried multiple times.',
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

def kthSmallest(root: TreeNode, k: int) -> int:
    stack = []
    current = root

    while stack or current:
        # Go to leftmost node
        while current:
            stack.append(current)
            current = current.left

        # Process node
        current = stack.pop()
        k -= 1

        if k == 0:
            return current.val

        # Move to right subtree
        current = current.right

    return -1  # Should never reach here if k is valid`,
      explanation: `Iterative inorder traversal stopping at kth element.

BST property: inorder traversal visits nodes in sorted order.

Algorithm:
1. Go to leftmost node (smallest)
2. Pop from stack (visit node)
3. Decrement k
4. If k == 0, found kth smallest
5. Move to right subtree and repeat

Why iterative over recursive?
- Can stop immediately when k == 0
- Avoids recursion overhead
- More control over traversal

Time: O(H + k) - go down to leftmost (H), then visit k nodes
Space: O(H) for stack`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int kthSmallest(TreeNode* root, int k) {
    stack<TreeNode*> st;
    TreeNode* current = root;

    while (!st.empty() || current) {
        while (current) {
            st.push(current);
            current = current->left;
        }

        current = st.top();
        st.pop();
        k--;

        if (k == 0) {
            return current->val;
        }

        current = current->right;
    }

    return -1;
}`,
      explanation: `C++ implementation of iterative inorder.

The stack simulates the call stack of recursive inorder:
- Push nodes while going left
- Pop to visit
- Move right after visiting

For a balanced BST with n nodes:
- H = O(log n)
- Time = O(log n + k)

For a skewed BST:
- H = O(n)
- Worst case O(n)`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public int kthSmallest(TreeNode root, int k) {
    Deque<TreeNode> stack = new ArrayDeque<>();
    TreeNode current = root;

    while (!stack.isEmpty() || current != null) {
        while (current != null) {
            stack.push(current);
            current = current.left;
        }

        current = stack.pop();
        k--;

        if (k == 0) {
            return current.val;
        }

        current = current.right;
    }

    return -1;
}`,
      explanation: `Java version with ArrayDeque.

Follow-up: Frequent queries + tree modifications

Augment each node with subtree size:
- If k <= left_size, answer is in left subtree
- If k == left_size + 1, answer is current node
- Else, answer is (k - left_size - 1)th in right subtree

This gives O(H) per query after O(n) preprocessing.

For frequent modifications, use order-statistic tree (Red-Black Tree with size augmentation).`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: [3,1,4,null,2], k = 1. Find 1st smallest.',
      state: { tree: '3(1(.,2),4)', k: '1' },
    },
    {
      step: 2,
      description: 'current = 3. Go left: push 3, push 1. current = null.',
      state: { stack: '[3,1]', current: 'null' },
    },
    {
      step: 3,
      description: 'Pop 1. k = 1-1 = 0. k == 0! Return 1.',
      state: { popped: '1', k: '0', result: '1' },
    },
  ],
};
