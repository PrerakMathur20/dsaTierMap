import type { ProblemContent } from '../types';

export const content130: ProblemContent = {
  statement: `You are given an integer array nums with no duplicates. A maximum binary tree can be built recursively from nums using the following algorithm: Create a root node whose value is the maximum value in nums. Recursively build the left subtree on the subarray prefix to the left of the maximum value. Recursively build the right subtree on the subarray suffix to the right of the maximum value. Return the maximum binary tree built from nums.`,

  examples: [
    {
      input: 'nums = [3,2,1,6,0,5]',
      output: '[6,3,5,null,2,0,null,null,1]',
      explanation: 'Max is 6 (root). Left subarray [3,2,1], right subarray [0,5].',
    },
    {
      input: 'nums = [3,2,1]',
      output: '[3,null,2,null,1]',
      explanation: 'Max is 3, then 2, then 1. All on right side.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 1000',
    '0 <= nums[i] <= 1000',
    'All integers in nums are unique',
  ],

  hints: [
    'Find maximum element in current range.',
    'That becomes root of current subtree.',
    'Recursively build left from [start, maxIdx-1].',
    'Recursively build right from [maxIdx+1, end].',
    'Monotonic stack can optimize to O(n).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Direct recursion finding max each time.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple and clear solution.',
    },
    {
      name: 'Optimized',
      summary: 'Monotonic stack for O(n) construction.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Monotonic stack approach.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Advanced technique.',
    },
  ],

  solutions: [
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def constructMaximumBinaryTree(nums: list[int]) -> TreeNode:
    def build(left, right):
        if left > right:
            return None

        # Find index of maximum in range
        max_idx = left
        for i in range(left + 1, right + 1):
            if nums[i] > nums[max_idx]:
                max_idx = i

        # Create node and recurse
        root = TreeNode(nums[max_idx])
        root.left = build(left, max_idx - 1)
        root.right = build(max_idx + 1, right)

        return root

    return build(0, len(nums) - 1)`,
      explanation: `Direct recursive construction.

Algorithm:
1. For current range [left, right]:
   - Find index of maximum element
   - Create node with that value
   - Recurse on left subarray for left child
   - Recurse on right subarray for right child

Why O(n²)?
- Each level finds max in its range: O(n) total per level
- Tree height can be O(n) in worst case (sorted array)
- Total: O(n) * O(n) = O(n²)

Best case (balanced): O(n log n)
- Each level processes n elements total
- Height is O(log n)

This solution is simple and often sufficient
for interview purposes.`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def constructMaximumBinaryTree(nums: list[int]) -> TreeNode:
    stack = []  # Monotonic decreasing stack of nodes

    for num in nums:
        node = TreeNode(num)

        # Pop smaller elements, they become left child of current
        while stack and stack[-1].val < num:
            node.left = stack.pop()

        # Current becomes right child of stack top
        if stack:
            stack[-1].right = node

        stack.append(node)

    # Root is the bottom of stack (largest element)
    return stack[0] if stack else None`,
      explanation: `Monotonic stack O(n) solution.

Key insight: Maintain decreasing stack of nodes.

For each new element:
1. Pop all smaller elements from stack
   - They become left subtree of current node
   - (Rightmost popped becomes direct left child)
2. Current becomes right child of stack top
   - (If stack not empty)
3. Push current to stack

Why this works:
- Stack maintains potential right spine of tree
- Smaller elements to the left go into left subtrees
- Larger elements absorb smaller ones

Example: [3,2,1,6,0,5]
- Process 3: stack = [3]
- Process 2: stack = [3,2], 2 is right child of 3
- Process 1: stack = [3,2,1], 1 is right child of 2
- Process 6: pop all (smaller), 3 becomes left of 6
  stack = [6]
- Process 0: stack = [6,0], 0 is right child of 6
- Process 5: pop 0, 0 becomes left of 5
  stack = [6,5], 5 is right child of 6

Time: O(n) - each element pushed/popped once
Space: O(n) - stack size`,
    },
    {
      approach: 'Brute Force',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left, *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

TreeNode* build(vector<int>& nums, int l, int r) {
    if (l > r) return nullptr;
    int maxIdx = l;
    for (int i = l + 1; i <= r; i++)
        if (nums[i] > nums[maxIdx]) maxIdx = i;
    TreeNode* root = new TreeNode(nums[maxIdx]);
    root->left  = build(nums, l, maxIdx - 1);
    root->right = build(nums, maxIdx + 1, r);
    return root;
}

TreeNode* constructMaximumBinaryTree(vector<int>& nums) {
    return build(nums, 0, (int)nums.size() - 1);
}`,
      explanation: `Direct recursive construction.

Find the maximum element in the current range, make it the root, then recursively build left and right subtrees from the subarrays on either side.

Time: O(n^2) worst case (sorted input), O(n log n) average
Space: O(n) recursion stack`,
    },
    {
      approach: 'Brute Force',
      language: 'Java',
      code: `class Solution {
    public TreeNode constructMaximumBinaryTree(int[] nums) {
        return build(nums, 0, nums.length - 1);
    }

    private TreeNode build(int[] nums, int left, int right) {
        if (left > right) {
            return null;
        }

        // Find max index
        int maxIdx = left;
        for (int i = left + 1; i <= right; i++) {
            if (nums[i] > nums[maxIdx]) {
                maxIdx = i;
            }
        }

        TreeNode root = new TreeNode(nums[maxIdx]);
        root.left = build(nums, left, maxIdx - 1);
        root.right = build(nums, maxIdx + 1, right);

        return root;
    }
}`,
      explanation: `Java implementation of recursive approach.

This construction creates a Cartesian Tree:
- Heap property: parent > children
- BST property by index: left indices < root < right indices

Cartesian trees are useful for:
- Range Minimum/Maximum Queries
- Treaps (randomized BST)
- Suffix trees construction

The problem teaches divide-and-conquer on arrays
with tree structure output.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [3,2,1,6,0,5]. Find max in [0,5]: idx=3, val=6.',
      state: { root: '6', leftRange: '[0,2]', rightRange: '[4,5]' },
    },
    {
      step: 2,
      description: 'Build left [3,2,1]. Max at idx=0, val=3.',
      state: { node: '3', leftRange: 'empty', rightRange: '[1,2]' },
    },
    {
      step: 3,
      description: 'Build [2,1]. Max at idx=1, val=2. Then [1].',
      state: { subtree: '3 -> null, 2 -> null, 1' },
    },
    {
      step: 4,
      description: 'Build right [0,5]. Max at idx=5, val=5.',
      state: { node: '5', leftRange: '[4,4]', rightRange: 'empty' },
    },
    {
      step: 5,
      description: 'Final tree rooted at 6.',
      state: { result: '[6,3,5,null,2,0,null,null,1]' },
    },
  ],
};
