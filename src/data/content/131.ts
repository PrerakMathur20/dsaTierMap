import type { ProblemContent } from '../types';

export const content131: ProblemContent = {
  statement: `Given the level order traversal of a Binary Search Tree (BST), construct the BST and return its root. The level order traversal follows the standard BFS order: visiting nodes level by level from left to right.`,

  examples: [
    {
      input: 'levelOrder = [7,4,12,3,6,8,1,5,10]',
      output: '[7,4,12,3,6,8,null,1,null,5,null,null,10]',
      explanation: 'Construct BST maintaining level order positions.',
    },
    {
      input: 'levelOrder = [1,2,3]',
      output: 'null or exception',
      explanation: 'Invalid BST level order (2 > 1 but placed as left child).',
    },
  ],

  constraints: [
    '1 <= levelOrder.length <= 10^4',
    '-10^4 <= levelOrder[i] <= 10^4',
    'All values are unique',
    'Level order represents a valid BST',
  ],

  hints: [
    'First element is always the root.',
    'For each node, determine valid range for children.',
    'Use queue with (node, min, max) tuples.',
    'Process level order, attach nodes respecting BST property.',
    'Alternative: Insert each element into BST.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Insert each element one by one into BST.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but not optimal.',
    },
    {
      name: 'Optimized',
      summary: 'Queue-based construction with range tracking.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal O(n) solution.',
    },
    {
      name: 'Best',
      summary: 'Same queue approach with bounds checking.',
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

from collections import deque

def bstFromLevelOrder(levelOrder: list[int]) -> TreeNode:
    if not levelOrder:
        return None

    root = TreeNode(levelOrder[0])
    # Queue entries: (parent_node, is_left_child, min_bound, max_bound)
    queue = deque()
    queue.append((root, True, float('-inf'), root.val))   # left child slot
    queue.append((root, False, root.val, float('inf')))   # right child slot

    idx = 1
    while idx < len(levelOrder) and queue:
        val = levelOrder[idx]

        # Find first slot that can accept this value
        while queue:
            parent, is_left, min_bound, max_bound = queue[0]

            if min_bound < val < max_bound:
                # Value fits in this slot
                queue.popleft()
                node = TreeNode(val)

                if is_left:
                    parent.left = node
                else:
                    parent.right = node

                # Add slots for this node's children
                queue.append((node, True, min_bound, val))
                queue.append((node, False, val, max_bound))

                idx += 1
                break
            else:
                # Value doesn't fit, skip this slot
                queue.popleft()

    return root`,
      explanation: `Queue-based O(n) construction.

Key insight: Track valid value ranges for each position.

Algorithm:
1. Create root from first element
2. Queue stores potential child positions with bounds:
   (parent, is_left, min_bound, max_bound)
3. For each value in level order:
   - Find first queue slot where value fits
   - Create node, attach to parent
   - Add this node's child slots to queue

Why ranges?
- BST property: left < parent < right
- Left child range: (parent's_min, parent's_val)
- Right child range: (parent's_val, parent's_max)

Example: [7,4,12,3,6]
- Root 7: slots [(7,L,-inf,7), (7,R,7,inf)]
- Value 4: fits in left slot. New slots for 4
- Value 12: fits in right slot. New slots for 12
- And so on...

Time: O(n) - each element processed once
Space: O(n) - queue size`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def bstFromLevelOrder(levelOrder: list[int]) -> TreeNode:
    if not levelOrder:
        return None

    def insert(root, val):
        if not root:
            return TreeNode(val)

        if val < root.val:
            root.left = insert(root.left, val)
        else:
            root.right = insert(root.right, val)

        return root

    root = None
    for val in levelOrder:
        root = insert(root, val)

    return root`,
      explanation: `Simple insertion approach.

Insert each element into BST one by one.

Why O(n²)?
- Each insertion is O(h)
- For skewed tree, h = O(n)
- Total: O(n * n) = O(n²)

For balanced input: O(n log n)

This approach is simple and often acceptable
but doesn't leverage the level order property.

Note: This builds a valid BST but may not
preserve the exact structure implied by the
level order (if input allows multiple valid BSTs).`,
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

TreeNode* bstFromLevelOrder(vector<int>& levelOrder) {
    if (levelOrder.empty()) return nullptr;

    TreeNode* root = new TreeNode(levelOrder[0]);
    // queue stores: (parent, isLeft, minBound, maxBound)
    queue<tuple<TreeNode*, bool, int, int>> q;
    q.push({root, true,  INT_MIN, levelOrder[0]});
    q.push({root, false, levelOrder[0], INT_MAX});

    int idx = 1;
    while (idx < (int)levelOrder.size() && !q.empty()) {
        int val = levelOrder[idx];
        while (!q.empty()) {
            auto [parent, isLeft, lo, hi] = q.front();
            if (val > lo && val < hi) {
                q.pop();
                TreeNode* node = new TreeNode(val);
                if (isLeft) parent->left = node;
                else parent->right = node;
                q.push({node, true,  lo,  val});
                q.push({node, false, val, hi});
                idx++;
                break;
            } else {
                q.pop();
            }
        }
    }
    return root;
}`,
      explanation: `Queue-based O(n) BST construction from level order.

Each queue entry represents a potential child slot with its valid value range. For each value in level order, find the first slot it fits into, create the node, and enqueue two child slots with narrowed ranges.

Time: O(n)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public TreeNode bstFromLevelOrder(int[] levelOrder) {
        if (levelOrder == null || levelOrder.length == 0) {
            return null;
        }

        TreeNode root = new TreeNode(levelOrder[0]);
        Queue<int[]> queue = new LinkedList<>();
        // [parent_index, is_left (0/1), min, max]
        queue.offer(new int[]{0, 1, Integer.MIN_VALUE, levelOrder[0]});
        queue.offer(new int[]{0, 0, levelOrder[0], Integer.MAX_VALUE});

        TreeNode[] nodes = new TreeNode[levelOrder.length];
        nodes[0] = root;

        int idx = 1;
        while (idx < levelOrder.length && !queue.isEmpty()) {
            int val = levelOrder[idx];

            while (!queue.isEmpty()) {
                int[] slot = queue.peek();
                int parentIdx = slot[0];
                boolean isLeft = slot[1] == 1;
                int minBound = slot[2];
                int maxBound = slot[3];

                if (val > minBound && val < maxBound) {
                    queue.poll();
                    TreeNode node = new TreeNode(val);
                    nodes[idx] = node;

                    if (isLeft) {
                        nodes[parentIdx].left = node;
                    } else {
                        nodes[parentIdx].right = node;
                    }

                    queue.offer(new int[]{idx, 1, minBound, val});
                    queue.offer(new int[]{idx, 0, val, maxBound});
                    idx++;
                    break;
                } else {
                    queue.poll();
                }
            }
        }

        return root;
    }
}`,
      explanation: `Java implementation.

Key differences from Python:
- Use int[] for slot data
- Track node indices instead of references
- Handle integer bounds carefully

This problem teaches:
- BST construction techniques
- Level order processing
- Range tracking for BST validity

Related problems:
- Construct BST from preorder
- Construct BST from postorder
- Verify BST from traversal`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'levelOrder = [7,4,12]. Create root 7.',
      state: { root: '7', queue: '[(7,L,-inf,7), (7,R,7,inf)]' },
    },
    {
      step: 2,
      description: 'Process 4. Fits in left slot (-inf,7). Attach to 7.left.',
      state: { tree: '7->4', queue: '[(7,R,7,inf), (4,L,-inf,4), (4,R,4,7)]' },
    },
    {
      step: 3,
      description: 'Process 12. Check (7,R,7,inf). 12 fits! Attach to 7.right.',
      state: { tree: '7->4,12', queue: '[(4,L,-inf,4), (4,R,4,7), (12,L,7,12), (12,R,12,inf)]' },
    },
    {
      step: 4,
      description: 'Continue with remaining elements...',
      state: { result: 'Valid BST constructed' },
    },
  ],
};
