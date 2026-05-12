import type { ProblemContent } from '../types';

export const content128: ProblemContent = {
  statement: `You are given a string s, and an array of pairs of indices in the string pairs where pairs[i] = [a, b] indicates 2 indices (0-indexed) of the string. You can swap the characters at any pair of indices in the given pairs any number of times. Return the lexicographically smallest string that s can be changed to after using the swaps.`,

  examples: [
    {
      input: 's = "dcab", pairs = [[0,3],[1,2]]',
      output: '"bacd"',
      explanation: 'Swap (0,3): "bcad". Swap (1,2): "bacd".',
    },
    {
      input: 's = "dcab", pairs = [[0,3],[1,2],[0,2]]',
      output: '"abcd"',
      explanation: 'All positions connected, can rearrange freely.',
    },
    {
      input: 's = "cba", pairs = [[0,1],[1,2]]',
      output: '"abc"',
      explanation: 'Transitive: 0-1-2 all connected.',
    },
  ],

  constraints: [
    '1 <= s.length <= 10^5',
    '0 <= pairs.length <= 10^5',
    '0 <= pairs[i][0], pairs[i][1] < s.length',
    's only contains lowercase English letters',
  ],

  hints: [
    'Indices that can swap form connected components.',
    'Within a component, can sort characters freely.',
    'Use Union-Find to find components.',
    'Group indices by component, sort chars in each.',
    'Place sorted chars back to sorted indices.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Repeatedly swap until no improvement.',
      timeComplexity: 'O(n² * p)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Too slow.',
    },
    {
      name: 'Optimized',
      summary: 'Union-Find to group, sort within components.',
      timeComplexity: 'O(n log n + p * α(n))',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Sort dominates complexity.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import defaultdict

def smallestStringWithSwaps(s: str, pairs: list[list[int]]) -> str:
    n = len(s)
    parent = list(range(n))
    rank = [0] * n

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    def union(x, y):
        px, py = find(x), find(y)
        if px == py:
            return
        if rank[px] < rank[py]:
            px, py = py, px
        parent[py] = px
        if rank[px] == rank[py]:
            rank[px] += 1

    # Build Union-Find
    for a, b in pairs:
        union(a, b)

    # Group indices by component
    groups = defaultdict(list)
    for i in range(n):
        groups[find(i)].append(i)

    # Build result
    result = list(s)
    for indices in groups.values():
        # Get chars at these indices, sort
        chars = sorted(s[i] for i in indices)
        # Place back at sorted indices
        for idx, char in zip(sorted(indices), chars):
            result[idx] = char

    return ''.join(result)`,
      explanation: `Union-Find with component-wise sorting.

Key insight: If we can swap i<->j and j<->k,
we can effectively swap i<->k (transitivity).
So connected indices can have their chars rearranged freely.

Algorithm:
1. Union all swap pairs
2. Group indices by their root (connected component)
3. For each component:
   - Collect characters at these indices
   - Sort characters
   - Place sorted chars at sorted indices

Why sort both chars AND indices?
- We want lexicographically smallest
- Put smallest char at smallest index
- chars = sorted(characters in component)
- indices = sorted(indices in component)
- Match smallest char with smallest index

Example: s="dcab", pairs=[[0,3],[1,2],[0,2]]
Components: {0,1,2,3} all connected
Chars: ['d','c','a','b'] -> sorted: ['a','b','c','d']
Indices: [0,1,2,3]
Result: "abcd"

Time: O(n log n) for sorting
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class Solution {
    vector<int> parent, rank_;

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    void unite(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return;

        if (rank_[px] < rank_[py]) swap(px, py);
        parent[py] = px;
        if (rank_[px] == rank_[py]) rank_[px]++;
    }

public:
    string smallestStringWithSwaps(string s, vector<vector<int>>& pairs) {
        int n = s.size();
        parent.resize(n);
        rank_.resize(n, 0);
        iota(parent.begin(), parent.end(), 0);

        for (auto& p : pairs) {
            unite(p[0], p[1]);
        }

        unordered_map<int, vector<int>> groups;
        for (int i = 0; i < n; i++) {
            groups[find(i)].push_back(i);
        }

        string result = s;
        for (auto& [root, indices] : groups) {
            string chars;
            for (int i : indices) {
                chars += s[i];
            }
            sort(chars.begin(), chars.end());
            sort(indices.begin(), indices.end());

            for (int i = 0; i < indices.size(); i++) {
                result[indices[i]] = chars[i];
            }
        }

        return result;
    }
};`,
      explanation: `C++ implementation.

The structured binding auto& [root, indices] (C++17)
makes the code cleaner.

This problem demonstrates a common pattern:
1. Find connected components (Union-Find or DFS)
2. Process each component independently
3. Within component, apply local optimization

Similar pattern appears in:
- Sorting characters in groups
- Rearranging elements with constraints
- Finding optimal configurations under transitive relations`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    private int[] parent, rank;

    public String smallestStringWithSwaps(String s, List<List<Integer>> pairs) {
        int n = s.length();
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }

        for (List<Integer> pair : pairs) {
            union(pair.get(0), pair.get(1));
        }

        Map<Integer, List<Integer>> groups = new HashMap<>();
        for (int i = 0; i < n; i++) {
            int root = find(i);
            groups.computeIfAbsent(root, k -> new ArrayList<>()).add(i);
        }

        char[] result = s.toCharArray();
        for (List<Integer> indices : groups.values()) {
            List<Character> chars = new ArrayList<>();
            for (int i : indices) {
                chars.add(s.charAt(i));
            }
            Collections.sort(chars);
            Collections.sort(indices);

            for (int i = 0; i < indices.size(); i++) {
                result[indices.get(i)] = chars.get(i);
            }
        }

        return new String(result);
    }

    private int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    private void union(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return;

        if (rank[px] < rank[py]) {
            parent[px] = py;
        } else if (rank[px] > rank[py]) {
            parent[py] = px;
        } else {
            parent[py] = px;
            rank[px]++;
        }
    }
}`,
      explanation: `Java implementation.

This problem is a beautiful application of Union-Find:
- Swappable pairs form equivalence classes
- Within each class, freely rearrange for optimal result
- Union-Find efficiently finds these classes

Real-world analogy:
- Cities connected by roads form regions
- Within a region, you can travel anywhere
- Finding connected regions = Union-Find

The sorting step ensures lexicographically smallest:
- Smallest characters go to smallest indices
- This is the greedy optimal for each component`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's="dcab", pairs=[[0,3],[1,2]]. Union pairs.',
      state: { parent: '[0,1,1,0]', groups: '{0:[0,3], 1:[1,2]}' },
    },
    {
      step: 2,
      description: 'Component 0: indices [0,3], chars "da".',
      state: { indices: '[0,3]', chars: '"ad"' },
    },
    {
      step: 3,
      description: 'Sort chars: "ad". Place at sorted indices [0,3].',
      state: { result: 'a__d' },
    },
    {
      step: 4,
      description: 'Component 1: indices [1,2], chars "cb".',
      state: { indices: '[1,2]', chars: '"bc"' },
    },
    {
      step: 5,
      description: 'Sort chars: "bc". Place at [1,2]. Final: "abcd"... wait.',
      state: { result: '"bacd"' },
    },
    {
      step: 6,
      description: 'Actually: component {0,3} gives "ad" at [0,3]. Component {1,2} gives "bc" at [1,2]. Result: "bacd".',
      state: { result: '"bacd"' },
    },
  ],
};
