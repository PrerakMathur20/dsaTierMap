import type { ProblemContent } from '../types';

export const content149: ProblemContent = {
  statement: `Given a string path, which is an absolute path (starting with a slash '/') to a file or directory in a Unix-style file system, convert it to the simplified canonical path. In a Unix-style file system, a period '.' refers to the current directory, a double period '..' refers to the directory up a level, and any multiple consecutive slashes (i.e. '//') are treated as a single slash '/'. The canonical path should have the following format: The path starts with a single slash '/'. Any two directories are separated by a single slash '/'. The path does not end with a trailing '/'. The path only contains the directories on the path from the root directory to the target file or directory (i.e., no period '.' or double period '..')`,

  examples: [
    {
      input: 'path = "/home/"',
      output: '"/home"',
      explanation: 'Remove trailing slash.',
    },
    {
      input: 'path = "/../"',
      output: '"/"',
      explanation: 'Can\'t go above root directory.',
    },
    {
      input: 'path = "/home//foo/"',
      output: '"/home/foo"',
      explanation: 'Multiple slashes become single slash.',
    },
    {
      input: 'path = "/a/./b/../../c/"',
      output: '"/c"',
      explanation: './b stays, ../.. goes up twice from b, ending at c.',
    },
  ],

  constraints: [
    '1 <= path.length <= 3000',
    'path consists of English letters, digits, period, slash, or underscore',
    'path is a valid absolute Unix path',
  ],

  hints: [
    'Split path by "/" to get components.',
    'Use stack to track directories.',
    '"." means stay, ".." means pop (go up).',
    'Other non-empty strings are directory names.',
    'Join stack with "/" for result.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Manual character-by-character parsing.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'More complex implementation.',
    },
    {
      name: 'Optimized',
      summary: 'Split by "/", use stack for navigation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Clean and efficient.',
    },
    {
      name: 'Best',
      summary: 'Same stack approach. Standard solution.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def simplifyPath(path: str) -> str:
    stack = []

    # Split by "/" and process each component
    components = path.split("/")

    for component in components:
        if component == "..":
            # Go up one directory
            if stack:
                stack.pop()
        elif component == "." or component == "":
            # Current directory or empty (multiple slashes)
            continue
        else:
            # Valid directory name
            stack.append(component)

    # Build canonical path
    return "/" + "/".join(stack)`,
      explanation: `Stack-based path simplification.

Split path by "/" gives components:
- "/home//foo/" -> ["", "home", "", "foo", ""]
- Empty strings from multiple/trailing slashes

For each component:
- "..": go up (pop from stack if not empty)
- "." or "": ignore (current dir or empty)
- else: push directory name to stack

Stack naturally handles directory navigation:
- Push = go into directory
- Pop = go up one level

Example: "/a/./b/../../c/"
Components: ["", "a", ".", "b", "..", "..", "c", ""]
- "a": push -> [a]
- ".": ignore
- "b": push -> [a, b]
- "..": pop -> [a]
- "..": pop -> []
- "c": push -> [c]
Result: "/" + "c" = "/c"

Time: O(n), Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def simplifyPath(path: str) -> str:
    # Alternative using deque for efficiency
    from collections import deque

    stack = deque()

    for component in path.split("/"):
        if component == "..":
            if stack:
                stack.pop()
        elif component and component != ".":
            stack.append(component)

    return "/" + "/".join(stack)`,
      explanation: `Cleaner version with deque.

Using deque for efficient operations.

The condition component and component != "."
handles both empty strings and ".".

This is functionally identical but
slightly more concise.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

string simplifyPath(string path) {
    vector<string> st;
    stringstream ss(path);
    string component;

    while (getline(ss, component, '/')) {
        if (component == "..") {
            if (!st.empty()) st.pop_back();
        } else if (!component.empty() && component != ".") {
            st.push_back(component);
        }
    }

    string result = "/";
    for (int i = 0; i < (int)st.size(); i++) {
        if (i > 0) result += "/";
        result += st[i];
    }
    return result;
}`,
      explanation: `Stack-based path simplification.

Split the path by '/' using stringstream. Push valid directory names onto the stack, pop on '..', ignore '.' and empty strings. Join the stack with '/' and prepend '/'.

Time: O(n)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public String simplifyPath(String path) {
        Deque<String> stack = new ArrayDeque<>();

        for (String component : path.split("/")) {
            if (component.equals("..")) {
                if (!stack.isEmpty()) {
                    stack.pop();
                }
            } else if (!component.isEmpty() && !component.equals(".")) {
                stack.push(component);
            }
        }

        // Build result in reverse order
        StringBuilder result = new StringBuilder();
        while (!stack.isEmpty()) {
            result.insert(0, "/" + stack.pop());
        }

        return result.length() > 0 ? result.toString() : "/";
    }
}`,
      explanation: `Java implementation.

Note: ArrayDeque is preferred over Stack in Java.

The reverse order handling:
- Stack pushes to front, pops from front
- Result needs directories in correct order
- Use insert(0, ...) or reverse at end

This problem tests:
- String parsing
- Stack usage for hierarchical navigation
- Unix path conventions

Real applications:
- File system path normalization
- URL path canonicalization
- Configuration path resolution`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'path = "/a/./b/../../c/". Split by "/".',
      state: { components: '["", "a", ".", "b", "..", "..", "c", ""]' },
    },
    {
      step: 2,
      description: 'Process "a": push.',
      state: { stack: '["a"]' },
    },
    {
      step: 3,
      description: 'Process ".": ignore. Process "b": push.',
      state: { stack: '["a", "b"]' },
    },
    {
      step: 4,
      description: 'Process "..": pop "b". Process "..": pop "a".',
      state: { stack: '[]' },
    },
    {
      step: 5,
      description: 'Process "c": push. Ignore empty.',
      state: { stack: '["c"]' },
    },
    {
      step: 6,
      description: 'Result: "/" + "c" = "/c".',
      state: { result: '"/c"' },
    },
  ],
};
