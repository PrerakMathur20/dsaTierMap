import type { ProblemContent } from '../types';

export const content7: ProblemContent = {
  statement: `You are visiting a farm with rows of fruit trees. Each tree produces one type of fruit (represented by an integer). You have two baskets, and each basket can only hold one type of fruit. However, each basket can hold unlimited amounts of that fruit type. Starting from any tree, collect fruits into your baskets. Once you start, you must move right one tree at a time and collect fruit from each tree. If a tree's fruit cannot fit into either basket (both baskets hold different types), you must stop. Return the maximum number of fruits you can collect.`,

  examples: [
    {
      input: 'fruits = [1,2,1]',
      output: '3',
      explanation: 'Start at tree 0, collect all fruits. Types are 1 and 2, which fit in two baskets.',
    },
    {
      input: 'fruits = [0,1,2,2]',
      output: '3',
      explanation: 'Start at tree 1, collect fruits [1,2,2]. Cannot start at tree 0 because [0,1,2,...] would need 3 baskets.',
    },
    {
      input: 'fruits = [1,2,3,2,2]',
      output: '4',
      explanation: 'Start at tree 1, collect [2,3,2,2]. Types are 2 and 3.',
    },
  ],

  constraints: [
    '1 <= fruits.length <= 10^5',
    '0 <= fruits[i] < fruits.length',
  ],

  hints: [
    'Rephrase the problem: find the longest contiguous subarray containing at most 2 distinct values.',
    'This is a sliding window problem with a constraint on the number of distinct elements.',
    'Use a hash map to track the count of each fruit type in the current window.',
    'When you have more than 2 distinct types, shrink the window from the left until you have at most 2.',
    'Track the maximum window size seen while maintaining the constraint.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each starting position, expand the window until more than 2 types are found. Track the maximum length.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Only for understanding. Too slow for large inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Sliding window with a hash map. Expand right, shrink left when more than 2 types exist. The map tracks fruit counts in the current window.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) - at most 3 entries in the map at any time',
      whenToUse: 'Optimal solution. Same pattern as "longest substring with k distinct characters".',
    },
    {
      name: 'Best',
      summary: 'Same sliding window approach. This problem is equivalent to "longest substring with at most K distinct characters" where K = 2.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard template for "at most K distinct" problems.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def totalFruit(fruits: list[int]) -> int:
    count = {}  # fruit_type -> count in window
    left = 0
    max_fruits = 0

    for right in range(len(fruits)):
        # Add fruit to window
        fruit = fruits[right]
        count[fruit] = count.get(fruit, 0) + 1

        # Shrink window while we have more than 2 types
        while len(count) > 2:
            left_fruit = fruits[left]
            count[left_fruit] -= 1
            if count[left_fruit] == 0:
                del count[left_fruit]
            left += 1

        # Update maximum
        max_fruits = max(max_fruits, right - left + 1)

    return max_fruits`,
      explanation: `We maintain a sliding window where the hash map 'count' tracks how many of each fruit type are in the current window.

For each new fruit at position 'right':
1. Add it to the count
2. While we have more than 2 distinct types, shrink from the left
3. When shrinking, decrement the count and remove the type entirely if count reaches 0
4. Update the maximum window size

The key insight: len(count) gives us the number of distinct fruit types currently in the window. We only delete from count when a type's count reaches 0.

Each fruit is added once and removed at most once, giving O(n) time.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int totalFruit(vector<int>& fruits) {
    unordered_map<int, int> count;
    int left = 0;
    int maxFruits = 0;

    for (int right = 0; right < fruits.size(); right++) {
        // Add fruit to window
        count[fruits[right]]++;

        // Shrink while more than 2 types
        while (count.size() > 2) {
            count[fruits[left]]--;
            if (count[fruits[left]] == 0) {
                count.erase(fruits[left]);
            }
            left++;
        }

        // Update maximum
        maxFruits = max(maxFruits, right - left + 1);
    }

    return maxFruits;
}`,
      explanation: `C++ version using unordered_map for O(1) average operations.

We use count.size() to check the number of distinct types and count.erase() to remove a type when its count reaches 0.

The invariant: after each iteration, the window [left, right] contains at most 2 distinct fruit types.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int totalFruit(int[] fruits) {
    Map<Integer, Integer> count = new HashMap<>();
    int left = 0;
    int maxFruits = 0;

    for (int right = 0; right < fruits.length; right++) {
        // Add fruit to window
        count.put(fruits[right], count.getOrDefault(fruits[right], 0) + 1);

        // Shrink while more than 2 types
        while (count.size() > 2) {
            int leftFruit = fruits[left];
            count.put(leftFruit, count.get(leftFruit) - 1);
            if (count.get(leftFruit) == 0) {
                count.remove(leftFruit);
            }
            left++;
        }

        // Update maximum
        maxFruits = Math.max(maxFruits, right - left + 1);
    }

    return maxFruits;
}`,
      explanation: `Java implementation using HashMap.

We use getOrDefault for clean handling of new fruit types, and remove() when a type's count reaches 0.

The map.size() method gives the current number of distinct types, which we keep at most 2.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Initialize with fruits = [1,2,3,2,2]. left = 0, max = 0, count = {}.',
      state: { left: '0', right: '-', count: '{}', max: '0', window: '[]' },
    },
    {
      step: 2,
      description: 'right = 0, fruit = 1. count = {1:1}. 1 type, valid. max = 1.',
      state: { left: '0', right: '0', count: '{1:1}', max: '1', window: '[1]' },
    },
    {
      step: 3,
      description: 'right = 1, fruit = 2. count = {1:1, 2:1}. 2 types, valid. max = 2.',
      state: { left: '0', right: '1', count: '{1:1,2:1}', max: '2', window: '[1,2]' },
    },
    {
      step: 4,
      description: 'right = 2, fruit = 3. count = {1:1, 2:1, 3:1}. 3 types! Need to shrink.',
      state: { left: '0', right: '2', count: '{1:1,2:1,3:1}', max: '2', window: '[1,2,3] (invalid)' },
    },
    {
      step: 5,
      description: 'Shrink: remove fruits[0]=1. count = {2:1, 3:1}. 2 types, valid. max = 2.',
      state: { left: '1', right: '2', count: '{2:1,3:1}', max: '2', window: '[2,3]' },
    },
    {
      step: 6,
      description: 'right = 3, fruit = 2. count = {2:2, 3:1}. 2 types, valid. max = 3.',
      state: { left: '1', right: '3', count: '{2:2,3:1}', max: '3', window: '[2,3,2]' },
    },
    {
      step: 7,
      description: 'right = 4, fruit = 2. count = {2:3, 3:1}. 2 types, valid. max = 4.',
      state: { left: '1', right: '4', count: '{2:3,3:1}', max: '4', window: '[2,3,2,2]' },
    },
    {
      step: 8,
      description: 'End of array. Maximum fruits collected = 4 (types 2 and 3).',
      state: { left: '1', right: '4', count: '{2:3,3:1}', max: '4', window: '[2,3,2,2]' },
    },
  ],
};
