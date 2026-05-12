import type { ProblemContent } from '../types';

export const content38: ProblemContent = {
  statement: `There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai. Return the ordering of courses you should take to finish all courses. If there are many valid answers, return any of them. If it is impossible to finish all courses, return an empty array.`,

  examples: [
    {
      input: 'numCourses = 2, prerequisites = [[1,0]]',
      output: '[0,1]',
      explanation: 'Must take course 0 before course 1.',
    },
    {
      input: 'numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]',
      output: '[0,2,1,3] or [0,1,2,3]',
      explanation: 'Multiple valid orderings exist. Any topological order works.',
    },
    {
      input: 'numCourses = 1, prerequisites = []',
      output: '[0]',
      explanation: 'Only one course with no prerequisites.',
    },
  ],

  constraints: [
    '1 <= numCourses <= 2000',
    '0 <= prerequisites.length <= numCourses * (numCourses - 1)',
    'prerequisites[i].length == 2',
    '0 <= ai, bi < numCourses',
    'ai != bi',
    'All the pairs [ai, bi] are distinct',
  ],

  hints: [
    'This is topological sort - find an ordering where all prerequisites come before dependent courses.',
    'DFS approach: Post-order traversal gives reverse topological order.',
    'BFS approach (Kahn\'s): Process nodes with no remaining prerequisites.',
    'If a cycle exists, topological sort is impossible - return empty array.',
    'Both approaches give O(V + E) time complexity.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all permutations and check validity.',
      timeComplexity: 'O(n!)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Not practical.',
    },
    {
      name: 'Optimized',
      summary: 'Topological sort using DFS (post-order) or BFS (Kahn\'s algorithm).',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V + E)',
      whenToUse: 'Standard approach for ordering with dependencies.',
    },
    {
      name: 'Best',
      summary: 'Same complexity for both methods. Kahn\'s is often preferred as it naturally produces the order.',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V + E)',
      whenToUse: 'Kahn\'s for straightforward ordering, DFS when you need to detect cycles first.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import deque

def findOrder(numCourses: int, prerequisites: list[list[int]]) -> list[int]:
    # Build graph and indegree array
    graph = [[] for _ in range(numCourses)]
    indegree = [0] * numCourses

    for course, prereq in prerequisites:
        graph[prereq].append(course)
        indegree[course] += 1

    # Start with courses that have no prerequisites
    queue = deque()
    for i in range(numCourses):
        if indegree[i] == 0:
            queue.append(i)

    order = []

    while queue:
        course = queue.popleft()
        order.append(course)

        for next_course in graph[course]:
            indegree[next_course] -= 1
            if indegree[next_course] == 0:
                queue.append(next_course)

    # If we couldn't process all courses, there's a cycle
    return order if len(order) == numCourses else []`,
      explanation: `Kahn's Algorithm for topological sort:

1. Build adjacency list and indegree array
2. Add all nodes with indegree 0 to queue (no prerequisites)
3. Process queue:
   - Add course to result order
   - Decrease indegree of dependent courses
   - If indegree becomes 0, add to queue
4. If result has all courses, return it; otherwise return []

Why this works:
- A course can only be taken when all prerequisites are done
- Indegree tracks how many prerequisites remain
- When indegree = 0, all prerequisites are satisfied

Time: O(V + E) - process each node and edge once
Space: O(V + E) - graph storage + queue`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> graph(numCourses);
    vector<int> state(numCourses, 0);  // 0=unvisited, 1=visiting, 2=visited
    vector<int> order;

    // Build graph
    for (auto& prereq : prerequisites) {
        graph[prereq[1]].push_back(prereq[0]);
    }

    // DFS function
    function<bool(int)> dfs = [&](int node) -> bool {
        if (state[node] == 1) return false;  // Cycle
        if (state[node] == 2) return true;   // Already processed

        state[node] = 1;

        for (int next : graph[node]) {
            if (!dfs(next)) return false;
        }

        state[node] = 2;
        order.push_back(node);  // Post-order: add after processing all dependents
        return true;
    };

    // Process all nodes
    for (int i = 0; i < numCourses; i++) {
        if (!dfs(i)) return {};
    }

    // Reverse for correct order (post-order gives reverse topological order)
    reverse(order.begin(), order.end());
    return order;
}`,
      explanation: `DFS approach using post-order traversal:

Key insight: In DFS, when we finish processing a node (all its descendants are done), we add it to the result.

This gives REVERSE topological order because:
- A node is added only after all nodes it points to are added
- So dependents come before prerequisites in the list
- Reversing gives correct order

The three-state marking detects cycles:
- If we see a node with state=1 (visiting), we've found a back edge`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[] findOrder(int numCourses, int[][] prerequisites) {
    List<List<Integer>> graph = new ArrayList<>();
    int[] indegree = new int[numCourses];

    for (int i = 0; i < numCourses; i++) {
        graph.add(new ArrayList<>());
    }

    for (int[] prereq : prerequisites) {
        graph.get(prereq[1]).add(prereq[0]);
        indegree[prereq[0]]++;
    }

    Queue<Integer> queue = new LinkedList<>();
    for (int i = 0; i < numCourses; i++) {
        if (indegree[i] == 0) {
            queue.offer(i);
        }
    }

    int[] order = new int[numCourses];
    int index = 0;

    while (!queue.isEmpty()) {
        int course = queue.poll();
        order[index++] = course;

        for (int next : graph.get(course)) {
            indegree[next]--;
            if (indegree[next] == 0) {
                queue.offer(next);
            }
        }
    }

    return index == numCourses ? order : new int[0];
}`,
      explanation: `Java implementation of Kahn's algorithm.

Topological sort applications:
- Build systems (compile dependencies)
- Task scheduling with dependencies
- Course prerequisites
- Package managers (npm, pip dependencies)

Note: Multiple valid orderings may exist. Both DFS and BFS may produce different valid results depending on traversal order.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'numCourses=4, prereqs=[[1,0],[2,0],[3,1],[3,2]]. Build graph and indegrees.',
      state: { graph: '0:[1,2], 1:[3], 2:[3]', indegree: '[0,1,1,2]' },
    },
    {
      step: 2,
      description: 'Course 0 has indegree 0. Add to queue.',
      state: { queue: '[0]', order: '[]' },
    },
    {
      step: 3,
      description: 'Process 0. Add to order. Decrease indegree of 1,2.',
      state: { queue: '[1,2]', order: '[0]', indegree: '[0,0,0,2]' },
    },
    {
      step: 4,
      description: 'Process 1. Add to order. Decrease indegree of 3.',
      state: { queue: '[2]', order: '[0,1]', indegree: '[0,0,0,1]' },
    },
    {
      step: 5,
      description: 'Process 2. Decrease indegree of 3 to 0. Add 3 to queue.',
      state: { queue: '[3]', order: '[0,1,2]', indegree: '[0,0,0,0]' },
    },
    {
      step: 6,
      description: 'Process 3. Order complete. Return [0,1,2,3].',
      state: { result: '[0,1,2,3]' },
    },
  ],
};
