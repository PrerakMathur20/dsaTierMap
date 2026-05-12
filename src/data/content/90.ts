import type { ProblemContent } from '../types';

export const content90: ProblemContent = {
  statement: `Given the root of a binary tree and an integer targetSum, return the number of paths where the sum of the values along the path equals targetSum. The path does not need to start or end at the root or a leaf, but it must go downwards (i.e., traveling only from parent nodes to child nodes).`,

  examples: [
    {
      input: 'root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8',
      output: '3',
      explanation: 'Paths: 5->3, 5->2->1, -3->11. Each sums to 8.',
    },
    {
      input: 'root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22',
      output: '3',
      explanation: 'Three paths sum to 22.',
    },
  ],

  constraints: [
    'The number of nodes in the tree is in the range [0, 1000]',
    '-10^9 <= Node.val <= 10^9',
    '-1000 <= targetSum <= 1000',
  ],

  hints: [
    'Path can start/end anywhere, but must go downward.',
    'Use prefix sum technique from array problems.',
    'At each node, check how many prefix sums equal currentSum - targetSum.',
    'Use hash map to store prefix sum frequencies.',
    'Remember to backtrack (remove from map) when returning.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try every node as start, DFS to count valid paths.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but quadratic.',
    },
    {
      name: 'Optimized',
      summary: 'Prefix sum with hash map for O(1) lookup.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution using prefix sum technique.',
    },
    {
      name: 'Best',
      summary: 'Same prefix sum approach. Key insight from subarray sum.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import defaultdict

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def pathSum(root: TreeNode, targetSum: int) -> int:
    prefix_sums = defaultdict(int)
    prefix_sums[0] = 1  # Empty prefix

    def dfs(node, current_sum):
        if not node:
            return 0

        current_sum += node.val
        # Count paths ending at this node
        count = prefix_sums[current_sum - targetSum]

        # Add current sum to map
        prefix_sums[current_sum] += 1

        # Recurse
        count += dfs(node.left, current_sum)
        count += dfs(node.right, current_sum)

        # Backtrack - remove current sum from map
        prefix_sums[current_sum] -= 1

        return count

    return dfs(root, 0)`,
      explanation: `Prefix sum technique adapted for trees.

Key insight from array problem "Subarray Sum Equals K":
- If prefixSum[j] - prefixSum[i] = target, then sum(i+1 to j) = target
- We need count of i where prefixSum[i] = prefixSum[j] - target

For trees:
- current_sum is prefix sum from root to current node
- We look for how many ancestors have prefix sum = current_sum - targetSum
- That many paths END at current node with sum = targetSum

Why prefix_sums[0] = 1?
- Handles case where path starts from root
- If current_sum = targetSum, we need prefixSum[i] = 0

Backtracking is crucial:
- Remove current_sum when leaving node
- Prefix sums only count ANCESTORS, not other branches

Time: O(n) - visit each node once
Space: O(n) - recursion + hash map`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def pathSum(root: TreeNode, targetSum: int) -> int:
    def countPaths(node, remaining):
        """Count paths starting from this node."""
        if not node:
            return 0

        count = 1 if node.val == remaining else 0
        count += countPaths(node.left, remaining - node.val)
        count += countPaths(node.right, remaining - node.val)
        return count

    def dfs(node):
        """Try each node as path start."""
        if not node:
            return 0

        # Paths starting from this node + paths from children
        return (countPaths(node, targetSum) +
                dfs(node.left) +
                dfs(node.right))

    return dfs(root)`,
      explanation: `Brute force: try every node as starting point.

Two nested traversals:
1. Outer DFS: try each node as path start
2. Inner countPaths: count valid paths starting from that node

countPaths:
- Start with remaining = targetSum
- Subtract node value at each step
- Count when remaining becomes 0

Time: O(n²) worst case
- For each node (n), traverse its subtree (up to n)
- Balanced tree: O(n log n)
- Skewed tree: O(n²)

Space: O(n) for recursion stack

This approach is more intuitive but less efficient.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

int pathSum(TreeNode* root, int targetSum) {
    unordered_map<long long, int> prefixSums;
    prefixSums[0] = 1;

    function<int(TreeNode*, long long)> dfs = [&](TreeNode* node, long long curSum) -> int {
        if (!node) return 0;
        curSum += node->val;
        int count = prefixSums.count(curSum - targetSum) ? prefixSums[curSum - targetSum] : 0;
        prefixSums[curSum]++;
        count += dfs(node->left, curSum);
        count += dfs(node->right, curSum);
        prefixSums[curSum]--;
        return count;
    };

    return dfs(root, 0);
}`,
      explanation: `Prefix sum technique adapted to trees.

At each node, currentSum is the prefix sum from root to here.
If (currentSum - targetSum) exists in the map, those many paths end here with the target sum.

Use a lambda with reference capture for clean recursion. Backtrack by decrementing the map entry when returning.

Time: O(n)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int pathSum(TreeNode root, int targetSum) {
    Map<Long, Integer> prefixSums = new HashMap<>();
    prefixSums.put(0L, 1);
    return dfs(root, 0L, targetSum, prefixSums);
}

private int dfs(TreeNode node, long currentSum, int target,
                Map<Long, Integer> prefixSums) {
    if (node == null) return 0;

    currentSum += node.val;

    // Count paths ending here
    int count = prefixSums.getOrDefault(currentSum - target, 0);

    // Add current sum to map
    prefixSums.merge(currentSum, 1, Integer::sum);

    // Recurse
    count += dfs(node.left, currentSum, target, prefixSums);
    count += dfs(node.right, currentSum, target, prefixSums);

    // Backtrack
    prefixSums.merge(currentSum, -1, Integer::sum);

    return count;
}`,
      explanation: `Java implementation with long to avoid overflow.

Note: Use long for currentSum!
- Node values can be up to 10^9
- Path could have 1000 nodes
- Sum can exceed int range

The merge() method is elegant for incrementing:
- merge(key, 1, Integer::sum) adds 1 to value
- merge(key, -1, Integer::sum) subtracts 1

This problem combines:
1. Tree traversal (DFS)
2. Prefix sum technique (from array problems)
3. Hash map for O(1) frequency lookup
4. Backtracking (restore state when returning)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: 10->(5->3, -3->11), targetSum=8. prefix_sums={0:1}.',
      state: { prefixSums: '{0:1}', currentSum: '0' },
    },
    {
      step: 2,
      description: 'At node 10. currentSum=10. Check 10-8=2 in map: 0. Add {10:1}.',
      state: { prefixSums: '{0:1, 10:1}', count: '0' },
    },
    {
      step: 3,
      description: 'At node 5. currentSum=15. Check 15-8=7: 0. Add {15:1}.',
      state: { prefixSums: '{0:1, 10:1, 15:1}', count: '0' },
    },
    {
      step: 4,
      description: 'At node 3. currentSum=18. Check 18-8=10: 1! Found path 5->3.',
      state: { count: '1', path: '5->3' },
    },
    {
      step: 5,
      description: 'Continue DFS. Find 5->2->1 (sum 8) and -3->11 (sum 8).',
      state: { totalCount: '3' },
    },
    {
      step: 6,
      description: 'Backtrack at each node, removing from prefix_sums map.',
      state: { result: '3' },
    },
  ],
};
