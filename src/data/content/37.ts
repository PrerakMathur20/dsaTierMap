import type { ProblemContent } from '../types';

export const content37: ProblemContent = {
  statement: `There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai. Return true if you can finish all courses, or false otherwise.`,

  examples: [
    {
      input: 'numCourses = 2, prerequisites = [[1,0]]',
      output: 'true',
      explanation: 'Take course 0 first, then course 1. No cycle exists.',
    },
    {
      input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]',
      output: 'false',
      explanation: 'Course 1 requires 0, and course 0 requires 1. This is a cycle - impossible to complete.',
    },
  ],

  constraints: [
    '1 <= numCourses <= 2000',
    '0 <= prerequisites.length <= 5000',
    'prerequisites[i].length == 2',
    '0 <= ai, bi < numCourses',
    'All the pairs prerequisites[i] are unique',
  ],

  hints: [
    'This is a cycle detection problem in a directed graph.',
    'Build an adjacency list from prerequisites.',
    'Use DFS with three states: unvisited, visiting (in current path), visited (fully processed).',
    'A cycle exists if we reach a node that is currently being visited.',
    'Alternatively, use Kahn\'s algorithm (BFS topological sort) - if we can\'t process all nodes, there\'s a cycle.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all possible orderings. Exponential time.',
      timeComplexity: 'O(n!)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Not practical.',
    },
    {
      name: 'Optimized',
      summary: 'DFS with three-color marking to detect cycles. Or use Kahn\'s algorithm (BFS topological sort).',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V + E)',
      whenToUse: 'Standard approach for cycle detection in directed graphs.',
    },
    {
      name: 'Best',
      summary: 'Both DFS and BFS (Kahn\'s) are optimal. DFS is often more intuitive; Kahn\'s naturally produces topological order.',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V + E)',
      whenToUse: 'Use DFS for cycle detection, Kahn\'s when you also need the topological order.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:
    # Build adjacency list
    graph = [[] for _ in range(numCourses)]
    for course, prereq in prerequisites:
        graph[prereq].append(course)

    # 0 = unvisited, 1 = visiting, 2 = visited
    state = [0] * numCourses

    def hasCycle(node: int) -> bool:
        if state[node] == 1:  # Currently visiting - cycle found!
            return True
        if state[node] == 2:  # Already processed - no cycle through here
            return False

        state[node] = 1  # Mark as visiting

        for neighbor in graph[node]:
            if hasCycle(neighbor):
                return True

        state[node] = 2  # Mark as visited
        return False

    # Check each node (graph may be disconnected)
    for course in range(numCourses):
        if hasCycle(course):
            return False

    return True`,
      explanation: `DFS cycle detection using three states:
- 0 (unvisited): Haven't seen this node yet
- 1 (visiting): Currently in our DFS path
- 2 (visited): Fully processed, no cycle through this node

If we reach a node with state 1, we've found a back edge (cycle).

Why three states instead of two?
- With just visited/unvisited, we can't distinguish between:
  - A node in our current path (cycle!)
  - A node we processed in a different path (safe)

Time: O(V + E) - each node and edge visited once
Space: O(V + E) - adjacency list + recursion stack`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> graph(numCourses);
    vector<int> indegree(numCourses, 0);

    // Build graph and count indegrees
    for (auto& prereq : prerequisites) {
        graph[prereq[1]].push_back(prereq[0]);
        indegree[prereq[0]]++;
    }

    // Kahn's algorithm: start with nodes having no prerequisites
    queue<int> q;
    for (int i = 0; i < numCourses; i++) {
        if (indegree[i] == 0) {
            q.push(i);
        }
    }

    int processed = 0;

    while (!q.empty()) {
        int course = q.front();
        q.pop();
        processed++;

        for (int next : graph[course]) {
            indegree[next]--;
            if (indegree[next] == 0) {
                q.push(next);
            }
        }
    }

    return processed == numCourses;
}`,
      explanation: `Kahn's Algorithm (BFS Topological Sort):

1. Calculate indegree (number of prerequisites) for each course
2. Add all courses with indegree 0 to queue (no prerequisites)
3. Process queue:
   - Take a course (it can be completed)
   - Reduce indegree of dependent courses
   - If any course reaches indegree 0, add to queue
4. If we processed all courses, no cycle exists

Why it works:
- In a DAG, there's always at least one node with indegree 0
- If we can't find any, there must be a cycle
- If we process fewer than numCourses, some courses are in a cycle`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public boolean canFinish(int numCourses, int[][] prerequisites) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) {
        graph.add(new ArrayList<>());
    }

    for (int[] prereq : prerequisites) {
        graph.get(prereq[1]).add(prereq[0]);
    }

    int[] state = new int[numCourses]; // 0=unvisited, 1=visiting, 2=visited

    for (int course = 0; course < numCourses; course++) {
        if (hasCycle(graph, course, state)) {
            return false;
        }
    }

    return true;
}

private boolean hasCycle(List<List<Integer>> graph, int node, int[] state) {
    if (state[node] == 1) return true;   // Cycle detected
    if (state[node] == 2) return false;  // Already processed

    state[node] = 1;

    for (int neighbor : graph.get(node)) {
        if (hasCycle(graph, neighbor, state)) {
            return true;
        }
    }

    state[node] = 2;
    return false;
}`,
      explanation: `Java DFS implementation.

Key insight: This is essentially asking "Is the graph a DAG (Directed Acyclic Graph)?"

A course schedule is valid if and only if the prerequisite graph has no cycles.

Related problems:
- Course Schedule II: Return the actual order (topological sort)
- Alien Dictionary: Build graph from words, then topological sort
- Parallel Courses: Minimum semesters = longest path in DAG`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'numCourses=4, prereqs=[[1,0],[2,1],[3,2]]. Build graph: 0->1->2->3.',
      state: { graph: '0:[1], 1:[2], 2:[3], 3:[]' },
    },
    {
      step: 2,
      description: 'DFS from course 0. state[0] = visiting.',
      state: { current: '0', state: '[1,0,0,0]' },
    },
    {
      step: 3,
      description: 'Visit neighbor 1. state[1] = visiting.',
      state: { current: '1', state: '[1,1,0,0]' },
    },
    {
      step: 4,
      description: 'Visit 2, then 3. No neighbors from 3. Backtrack marking visited.',
      state: { current: '3', state: '[1,1,1,1] -> [2,2,2,2]' },
    },
    {
      step: 5,
      description: 'All courses processed with no cycle. Return true.',
      state: { result: 'true' },
    },
  ],
};
