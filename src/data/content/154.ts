import type { ProblemContent } from '../types';

export const content154: ProblemContent = {
  statement: `Given an unsorted integer array nums, return the smallest missing positive integer. You must implement an algorithm that runs in O(n) time and uses O(1) auxiliary space.`,

  examples: [
    {
      input: 'nums = [1,2,0]',
      output: '3',
      explanation: '1 and 2 are present, 3 is missing.',
    },
    {
      input: 'nums = [3,4,-1,1]',
      output: '2',
      explanation: '1 is present, 2 is missing.',
    },
    {
      input: 'nums = [7,8,9,11,12]',
      output: '1',
      explanation: '1 is the smallest positive integer.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^5',
    '-2^31 <= nums[i] <= 2^31 - 1',
  ],

  hints: [
    'Answer is in range [1, n+1].',
    'Use array indices as hash keys.',
    'Place number i at index i-1 if possible.',
    'After rearranging, find first mismatch.',
    'Index i should have value i+1.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try 1, 2, 3, ... until missing.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Doesn\'t meet O(n) requirement.',
    },
    {
      name: 'Optimized',
      summary: 'Cyclic sort: place i at index i-1.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same cyclic sort. In-place modification.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def firstMissingPositive(nums: list[int]) -> int:
    n = len(nums)

    # Cyclic sort: place num at index num-1
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            # Swap nums[i] to its correct position
            correct = nums[i] - 1
            nums[i], nums[correct] = nums[correct], nums[i]

    # Find first position where nums[i] != i+1
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1

    # All 1 to n present, return n+1
    return n + 1`,
      explanation: `Cyclic sort approach.

Key insight: Answer is in [1, n+1].
- If array has n elements, smallest missing positive
  is at most n+1 (if array is [1,2,...,n])

Algorithm:
1. Place each valid number at its "home" position
   - Number i should be at index i-1
   - Only process numbers in range [1, n]
2. Scan array for first mismatch
   - If nums[i] != i+1, return i+1
3. If all match, return n+1

Why while loop terminates:
- Each swap places one number at correct position
- Numbers only swap if not at correct position
- At most n swaps total

Example: [3,4,-1,1]
- i=0: nums[0]=3, swap with nums[2] -> [-1,4,3,1]
- i=0: nums[0]=-1, skip (not in [1,n])
- i=1: nums[1]=4, swap with nums[3] -> [-1,1,3,4]
- i=1: nums[1]=1, swap with nums[0] -> [1,-1,3,4]
- i=1: nums[1]=-1, skip
- i=2,3: already correct
- Scan: nums[1]=-1 != 2, return 2

Time: O(n), Space: O(1)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def firstMissingPositive(nums: list[int]) -> int:
    # Using set (O(n) space)
    num_set = set(nums)

    i = 1
    while i in num_set:
        i += 1

    return i

# Alternative: marking approach
def firstMissingPositive(nums: list[int]) -> int:
    n = len(nums)

    # Replace non-positive and > n with n+1
    for i in range(n):
        if nums[i] <= 0 or nums[i] > n:
            nums[i] = n + 1

    # Mark presence by negating
    for i in range(n):
        num = abs(nums[i])
        if num <= n:
            nums[num - 1] = -abs(nums[num - 1])

    # Find first positive
    for i in range(n):
        if nums[i] > 0:
            return i + 1

    return n + 1`,
      explanation: `Set-based and marking approaches.

Set approach:
- O(n) space but simple
- Check 1, 2, 3, ... until missing

Marking approach (O(1) space):
1. Replace invalid values with n+1
2. For each valid value v, negate nums[v-1]
3. Find first positive index

Marking uses sign bit as a "seen" flag.
- Negative at index i means i+1 is present
- First positive index + 1 is answer

Both are valid but cyclic sort is more elegant.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();

    // Cyclic sort: place number i at index i-1
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }

    // Find first index where value doesn't match
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }

    return n + 1;
}`,
      explanation: `Cyclic sort approach.

Place each value v at index v-1 (swap into correct position). After the pass, scan for the first index where nums[i] != i+1. That index+1 is the answer. If all match, return n+1.

Time: O(n) — each element moved at most once
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int firstMissingPositive(int[] nums) {
        int n = nums.length;

        // Cyclic sort
        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 && nums[i] <= n &&
                   nums[nums[i] - 1] != nums[i]) {
                int correct = nums[i] - 1;
                int temp = nums[i];
                nums[i] = nums[correct];
                nums[correct] = temp;
            }
        }

        // Find mismatch
        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }

        return n + 1;
    }
}`,
      explanation: `Java implementation.

This is a classic "use array as hash table" problem.

Key techniques:
- Cyclic sort: place values at index = value - 1
- Index marking: use sign or other flag
- Both achieve O(1) space

This problem appears frequently because:
- Tests array manipulation skills
- Requires clever space optimization
- Has elegant cyclic sort solution`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [3,4,-1,1]. Start cyclic sort.',
      state: { array: '[3,4,-1,1]' },
    },
    {
      step: 2,
      description: 'i=0: 3 should be at index 2. Swap.',
      state: { array: '[-1,4,3,1]' },
    },
    {
      step: 3,
      description: 'i=0: -1 invalid. i=1: 4 at index 3. Swap.',
      state: { array: '[-1,1,3,4]' },
    },
    {
      step: 4,
      description: 'i=1: 1 at index 0. Swap.',
      state: { array: '[1,-1,3,4]' },
    },
    {
      step: 5,
      description: 'Scan: index 1 has -1, not 2. Return 2.',
      state: { result: '2' },
    },
  ],
};
