import type { ProblemContent } from '../types';

export const content146: ProblemContent = {
  statement: `You are given an array of people, people, which are the attributes of some people in a queue (not necessarily in order). Each people[i] = [hi, ki] represents the ith person of height hi with exactly ki other people in front who have a height greater than or equal to hi. Reconstruct and return the queue that is represented by the input array people. The returned queue should be formatted as an array queue, where queue[j] = [hj, kj] is the attributes of the jth person in the queue.`,

  examples: [
    {
      input: 'people = [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]',
      output: '[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]',
      explanation: 'Each person has exactly k people taller or equal in front.',
    },
    {
      input: 'people = [[6,0],[5,0],[4,0],[3,2],[2,2],[1,4]]',
      output: '[[4,0],[5,0],[2,2],[3,2],[1,4],[6,0]]',
      explanation: 'Reconstructed queue satisfies all constraints.',
    },
  ],

  constraints: [
    '1 <= people.length <= 2000',
    '0 <= hi <= 10^6',
    '0 <= ki < people.length',
    'It is guaranteed that the queue can be reconstructed',
  ],

  hints: [
    'Process people in specific order.',
    'Taller people first, then by k value.',
    'Insert at index k (k people already in front).',
    'Previously inserted (taller) people don\'t affect k.',
    'Greedy insertion builds correct queue.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all permutations, validate each.',
      timeComplexity: 'O(n! * n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Exponential, too slow.',
    },
    {
      name: 'Optimized',
      summary: 'Sort by height desc, insert at position k.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Greedy insertion.',
    },
    {
      name: 'Best',
      summary: 'Same approach. O(n²) for insertion.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def reconstructQueue(people: list[list[int]]) -> list[list[int]]:
    # Sort by height descending, then by k ascending
    people.sort(key=lambda x: (-x[0], x[1]))

    result = []
    for person in people:
        # Insert at position k
        result.insert(person[1], person)

    return result`,
      explanation: `Greedy insertion by height.

Key insight: Process tallest first.

Sort order: height descending, then k ascending
- Tallest people first
- Among same height, smaller k first

Insert each person at index k:
- k = number of people taller/equal in front
- Previously inserted people are all taller/equal
- So inserting at index k is correct!

Why it works:
- When inserting person with height h
- All people in result have height >= h
- So person's k directly gives insertion position
- Shorter people inserted later don't affect taller ones

Example: [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]
Sorted: [[7,0],[7,1],[6,1],[5,0],[5,2],[4,4]]
- Insert [7,0] at 0: [[7,0]]
- Insert [7,1] at 1: [[7,0],[7,1]]
- Insert [6,1] at 1: [[7,0],[6,1],[7,1]]
- Insert [5,0] at 0: [[5,0],[7,0],[6,1],[7,1]]
- Insert [5,2] at 2: [[5,0],[7,0],[5,2],[6,1],[7,1]]
- Insert [4,4] at 4: [[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]

Time: O(n² ) due to insert operations
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def reconstructQueue(people: list[list[int]]) -> list[list[int]]:
    # Alternative: process by height ascending
    people.sort(key=lambda x: (x[0], -x[1]))

    n = len(people)
    result = [None] * n

    for h, k in people:
        # Find k-th empty slot
        count = 0
        for i in range(n):
            if result[i] is None:
                if count == k:
                    result[i] = [h, k]
                    break
                count += 1

    return result`,
      explanation: `Alternative: process shortest first.

Process by height ascending (opposite direction).

For each person:
- k = number of empty slots to skip
- Place in the (k+1)th empty slot

Why this works:
- Shorter people see all taller people
- When placing short person, taller ones are placed
- Empty slots represent "taller or equal" positions
- Skip k empty slots, then place

Less elegant than descending approach but
shows the duality of the problem.

Time: O(n²) for finding empty slots
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> reconstructQueue(vector<vector<int>>& people) {
    // Sort by height descending, then k ascending
    sort(people.begin(), people.end(), [](const vector<int>& a, const vector<int>& b) {
        return a[0] != b[0] ? a[0] > b[0] : a[1] < b[1];
    });

    vector<vector<int>> result;
    for (auto& p : people) {
        result.insert(result.begin() + p[1], p);
    }
    return result;
}`,
      explanation: `Sort tallest first, then insert at position k.

Sort by height descending (break ties by k ascending). When inserting each person at index k, all previously placed people are taller or equal, so inserting at position k satisfies the constraint exactly.

Time: O(n^2) for insertions
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int[][] reconstructQueue(int[][] people) {
        // Sort by height descending, k ascending
        Arrays.sort(people, (a, b) -> {
            if (a[0] != b[0]) return b[0] - a[0];
            return a[1] - b[1];
        });

        List<int[]> result = new ArrayList<>();

        for (int[] person : people) {
            result.add(person[1], person);
        }

        return result.toArray(new int[people.length][]);
    }
}`,
      explanation: `Java implementation.

Using ArrayList for O(n) amortized insertion.
(Though worst case is still O(n) per insert.)

This problem demonstrates:
- Custom sorting with multiple keys
- Greedy ordering for constraint satisfaction
- The insight that processing order matters

Key insight: When constraints involve relative
positions, process items that "block" others first.

Similar pattern:
- Task scheduling problems
- Dependency resolution`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'people = [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]. Sort by (-h, k).',
      state: { sorted: '[[7,0],[7,1],[6,1],[5,0],[5,2],[4,4]]' },
    },
    {
      step: 2,
      description: 'Insert [7,0] at index 0.',
      state: { result: '[[7,0]]' },
    },
    {
      step: 3,
      description: 'Insert [7,1] at index 1.',
      state: { result: '[[7,0],[7,1]]' },
    },
    {
      step: 4,
      description: 'Insert [6,1] at index 1.',
      state: { result: '[[7,0],[6,1],[7,1]]' },
    },
    {
      step: 5,
      description: 'Insert [5,0] at index 0.',
      state: { result: '[[5,0],[7,0],[6,1],[7,1]]' },
    },
    {
      step: 6,
      description: 'Insert [5,2] at index 2, [4,4] at index 4.',
      state: { result: '[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]' },
    },
  ],
};
