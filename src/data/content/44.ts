import type { ProblemContent } from '../types';

export const content44: ProblemContent = {
  statement: `Given an undirected tree consisting of n vertices numbered from 0 to n-1, which has some apples in their vertices. You spend 1 second to walk over one edge of the tree. Return the minimum time in seconds you have to spend to collect all apples in the tree, starting at vertex 0 and coming back to this vertex. The edges of the undirected tree are given in the array edges, where edges[i] = [ai, bi] means that exists an edge connecting vertices ai and bi. Additionally, there is a boolean array hasApple, where hasApple[i] = true means that vertex i has an apple; otherwise, it does not have any apple.`,

  examples: [
    {
      input: 'n = 7, edges = [[0,1],[0,2],[1,4],[1,5],[2,3],[2,6]], hasApple = [false,false,true,false,true,true,false]',
      output: '8',
      explanation: 'Visit 1->4 (apple), 1->5 (apple), 2->3 no apple but 2->6 no apple. Actually path: 0->1->4->1->5->1->0->2->3->2->0 = need to visit subtrees with apples.',
    },
    {
      input: 'n = 7, edges = [[0,1],[0,2],[1,4],[1,5],[2,3],[2,6]], hasApple = [false,false,true,false,false,true,false]',
      output: '6',
      explanation: 'Need to visit node 2 (has apple) and node 5 (has apple). Path: 0->1->5->1->0->2->0 = 6 edges.',
    },
    {
      input: 'n = 7, edges = [[0,1],[0,2],[1,4],[1,5],[2,3],[2,6]], hasApple = [false,false,false,false,false,false,false]',
      output: '0',
      explanation: 'No apples, no need to move.',
    },
  ],

  constraints: [
    '1 <= n <= 10^5',
    'edges.length == n - 1',
    'edges[i].length == 2',
    '0 <= ai < bi <= n - 1',
    'hasApple.length == n',
  ],

  hints: [
    'DFS from root (node 0). For each subtree, check if it contains any apples.',
    'If a subtree has apples, we must traverse the edge to/from it (costs 2 seconds).',
    'If a subtree has no apples, we don\'t need to visit it at all.',
    'The answer is 2 * (number of edges we need to traverse).',
    'Post-order DFS: process children first, then decide if current edge is needed.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Find all paths to apples and sum them up.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Inefficient due to overlapping paths.',
    },
    {
      name: 'Optimized',
      summary: 'DFS from root. Count edges to subtrees that contain apples. Each needed edge costs 2 (go and return).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution. Single DFS traversal.',
    },
    {
      name: 'Best',
      summary: 'Same DFS approach. Each edge is counted at most once.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard tree DP / post-order DFS.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def minTime(n: int, edges: list[list[int]], hasApple: list[bool]) -> int:
    # Build adjacency list
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)

    def dfs(node: int, parent: int) -> int:
        total_time = 0

        for child in graph[node]:
            if child != parent:
                child_time = dfs(child, node)

                # If child subtree has apples (child_time > 0 or child has apple)
                if child_time > 0 or hasApple[child]:
                    total_time += child_time + 2  # Add 2 for edge to/from child

        return total_time

    return dfs(0, -1)`,
      explanation: `Post-order DFS: process children before deciding about current node.

Key insight: We need to traverse an edge if and only if:
1. The child subtree contains at least one apple, OR
2. The child itself has an apple

For each needed edge, we spend 2 seconds (go there and come back).

Algorithm:
1. DFS from root (node 0)
2. For each child, recursively compute time for its subtree
3. If child subtree has apples (child_time > 0) or child has apple, add child_time + 2
4. Return total time for this subtree

Why child_time > 0 indicates apples:
- child_time > 0 means we spent time in child's subtree
- We only spend time if there are apples

Time: O(n) - visit each node once
Space: O(n) - recursion stack + adjacency list`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int minTime(int n, vector<vector<int>>& edges, vector<bool>& hasApple) {
    vector<vector<int>> graph(n);
    for (auto& e : edges) {
        graph[e[0]].push_back(e[1]);
        graph[e[1]].push_back(e[0]);
    }

    function<int(int, int)> dfs = [&](int node, int parent) -> int {
        int totalTime = 0;

        for (int child : graph[node]) {
            if (child != parent) {
                int childTime = dfs(child, node);

                if (childTime > 0 || hasApple[child]) {
                    totalTime += childTime + 2;
                }
            }
        }

        return totalTime;
    };

    return dfs(0, -1);
}`,
      explanation: `C++ implementation with lambda DFS.

Understanding the recursion:
- At leaf node: return 0 (no children to visit)
- At internal node: sum up time for all children that need visiting

The +2 represents:
- 1 second to go from current node to child
- 1 second to return from child to current node

We only add this cost if the child (or its subtree) has apples.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int minTime(int n, int[][] edges, List<Boolean> hasApple) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        graph.add(new ArrayList<>());
    }

    for (int[] edge : edges) {
        graph.get(edge[0]).add(edge[1]);
        graph.get(edge[1]).add(edge[0]);
    }

    return dfs(0, -1, graph, hasApple);
}

private int dfs(int node, int parent, List<List<Integer>> graph, List<Boolean> hasApple) {
    int totalTime = 0;

    for (int child : graph.get(node)) {
        if (child != parent) {
            int childTime = dfs(child, node, graph, hasApple);

            if (childTime > 0 || hasApple.get(child)) {
                totalTime += childTime + 2;
            }
        }
    }

    return totalTime;
}`,
      explanation: `Java version with separate DFS method.

Edge cases:
1. No apples: return 0 (no traversal needed)
2. Apple only at root: return 0 (already there)
3. All nodes have apples: traverse entire tree

This pattern (tree DP with post-order traversal) appears in many problems:
- Diameter of tree
- Maximum path sum in tree
- House Robber III
- Binary tree cameras

Key: Compute information about subtrees before making decisions at current node.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Tree: 0->[1,2], 1->[4,5], 2->[3,6]. Apples at 2,4,5.',
      state: { graph: '0:[1,2], 1:[4,5], 2:[3,6]', apples: '[F,F,T,F,T,T,F]' },
    },
    {
      step: 2,
      description: 'DFS(0,-1). Check children 1 and 2.',
      state: { node: '0', children: '[1,2]' },
    },
    {
      step: 3,
      description: 'DFS(1,0). Check children 4 and 5. DFS(4,1)=0 but hasApple[4]=T. DFS(5,1)=0 but hasApple[5]=T.',
      state: { node: '1', childTime4: '0', childTime5: '0' },
    },
    {
      step: 4,
      description: 'Node 1: needs edges to 4 and 5. totalTime = (0+2) + (0+2) = 4. Return 4.',
      state: { node: '1', return: '4' },
    },
    {
      step: 5,
      description: 'DFS(2,0). Children 3 and 6 have no apples. But hasApple[2]=T.',
      state: { node: '2', childTime3: '0', childTime6: '0' },
    },
    {
      step: 6,
      description: 'Node 2: no children need visiting. Return 0. But parent (0) sees hasApple[2]=T.',
      state: { node: '2', return: '0' },
    },
    {
      step: 7,
      description: 'Node 0: child 1 returns 4 (>0), add 4+2=6. Child 2 returns 0 but hasApple[2]=T, add 0+2=2.',
      state: { node: '0', totalTime: '6 + 2 = 8' },
    },
    {
      step: 8,
      description: 'Return 8.',
      state: { result: '8' },
    },
  ],
};
