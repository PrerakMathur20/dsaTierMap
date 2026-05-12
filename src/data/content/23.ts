import type { ProblemContent } from '../types';

export const content23: ProblemContent = {
  statement: `Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Return the number of unique elements k. The first k elements of nums should contain the unique elements in their original order. It does not matter what you leave beyond the first k elements.`,

  examples: [
    {
      input: 'nums = [1,1,2]',
      output: '2, nums = [1,2,_]',
      explanation: 'Return k = 2. The first two elements are 1 and 2.',
    },
    {
      input: 'nums = [0,0,1,1,1,2,2,3,3,4]',
      output: '5, nums = [0,1,2,3,4,_,_,_,_,_]',
      explanation: 'Return k = 5. The first five elements are 0, 1, 2, 3, 4.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 3 * 10^4',
    '-100 <= nums[i] <= 100',
    'nums is sorted in non-decreasing order',
  ],

  hints: [
    'Use two pointers: one for the position to write, one to scan through the array.',
    'The write pointer marks where the next unique element should go.',
    'When you find a new unique element, write it at the write pointer position.',
    'Since the array is sorted, duplicates are always adjacent.',
    'Compare each element with the previous unique element (at write pointer - 1).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Use extra space to store unique elements, then copy back.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Not in-place, violates the problem requirements.',
    },
    {
      name: 'Optimized',
      summary: 'Two pointers: slow (write position) and fast (scanner). Copy unique elements to the slow pointer position.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal in-place solution.',
    },
    {
      name: 'Best',
      summary: 'Same two-pointer approach. This is the standard solution for removing duplicates in-place.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard pattern for in-place array deduplication.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def removeDuplicates(nums: list[int]) -> int:
    if not nums:
        return 0

    # slow points to the last unique element
    slow = 0

    for fast in range(1, len(nums)):
        if nums[fast] != nums[slow]:
            slow += 1
            nums[slow] = nums[fast]

    return slow + 1`,
      explanation: `Two-pointer technique where:
- slow: index of the last unique element found
- fast: current element being examined

Since the array is sorted, duplicates are adjacent. We only need to compare each element with the last unique element (nums[slow]).

When nums[fast] differs from nums[slow]:
1. Increment slow (move to next write position)
2. Copy nums[fast] to nums[slow]

At the end, slow points to the last unique element, so the count is slow + 1.

Note: we start fast at 1 because the first element is always unique.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int removeDuplicates(vector<int>& nums) {
    if (nums.empty()) return 0;

    int slow = 0;

    for (int fast = 1; fast < nums.size(); fast++) {
        if (nums[fast] != nums[slow]) {
            slow++;
            nums[slow] = nums[fast];
        }
    }

    return slow + 1;
}`,
      explanation: `C++ implementation of the two-pointer approach.

The algorithm maintains the invariant: nums[0..slow] contains all unique elements seen so far.

For each new element at fast:
- If it's different from the last unique (nums[slow]), it's a new unique element
- Write it to the next position (slow + 1) and update slow

Time: O(n) - single pass through the array
Space: O(1) - only two pointers used`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int removeDuplicates(int[] nums) {
    if (nums.length == 0) return 0;

    int slow = 0;

    for (int fast = 1; fast < nums.length; fast++) {
        if (nums[fast] != nums[slow]) {
            slow++;
            nums[slow] = nums[fast];
        }
    }

    return slow + 1;
}`,
      explanation: `Java version with the same logic.

This pattern generalizes to "remove duplicates allowing k occurrences":
- Compare nums[fast] with nums[slow - k + 1]
- For k = 1 (this problem), compare with nums[slow]
- For k = 2, compare with nums[slow - 1]

The returned value is the new length of the array with unique elements.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [0,0,1,1,1,2,2,3,3,4]. slow = 0, fast starts at 1.',
      state: { array: '[0,0,1,1,1,2,2,3,3,4]', slow: '0', fast: '1' },
    },
    {
      step: 2,
      description: 'fast = 1: nums[1]=0 == nums[slow]=0. Skip (duplicate).',
      state: { array: '[0,0,1,1,1,2,2,3,3,4]', slow: '0', fast: '1' },
    },
    {
      step: 3,
      description: 'fast = 2: nums[2]=1 != nums[slow]=0. slow = 1, nums[1] = 1.',
      state: { array: '[0,1,1,1,1,2,2,3,3,4]', slow: '1', fast: '2' },
    },
    {
      step: 4,
      description: 'fast = 3,4: nums[3]=1, nums[4]=1 == nums[slow]=1. Skip.',
      state: { array: '[0,1,1,1,1,2,2,3,3,4]', slow: '1', fast: '4' },
    },
    {
      step: 5,
      description: 'fast = 5: nums[5]=2 != nums[slow]=1. slow = 2, nums[2] = 2.',
      state: { array: '[0,1,2,1,1,2,2,3,3,4]', slow: '2', fast: '5' },
    },
    {
      step: 6,
      description: 'fast = 6: skip. fast = 7: nums[7]=3 != nums[slow]=2. slow = 3, nums[3] = 3.',
      state: { array: '[0,1,2,3,1,2,2,3,3,4]', slow: '3', fast: '7' },
    },
    {
      step: 7,
      description: 'fast = 8: skip. fast = 9: nums[9]=4 != nums[slow]=3. slow = 4, nums[4] = 4.',
      state: { array: '[0,1,2,3,4,2,2,3,3,4]', slow: '4', fast: '9' },
    },
    {
      step: 8,
      description: 'Done. Return slow + 1 = 5. First 5 elements [0,1,2,3,4] are unique.',
      state: { result: '5', unique: '[0,1,2,3,4]' },
    },
  ],
};
