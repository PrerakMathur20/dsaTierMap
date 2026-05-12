import type { ProblemContent } from '../types';

export const content31: ProblemContent = {
  statement: `Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log(m+n)).`,

  examples: [
    {
      input: 'nums1 = [1,3], nums2 = [2]',
      output: '2.0',
      explanation: 'Merged array = [1,2,3]. Median is 2.',
    },
    {
      input: 'nums1 = [1,2], nums2 = [3,4]',
      output: '2.5',
      explanation: 'Merged array = [1,2,3,4]. Median is (2+3)/2 = 2.5.',
    },
  ],

  constraints: [
    'nums1.length == m',
    'nums2.length == n',
    '0 <= m <= 1000',
    '0 <= n <= 1000',
    '1 <= m + n <= 2000',
    '-10^6 <= nums1[i], nums2[i] <= 10^6',
  ],

  hints: [
    'Think about what "median" means: it divides the combined array into two equal halves.',
    'We need to find a partition where left half has (m+n+1)/2 elements.',
    'Binary search on the smaller array to find how many elements it contributes to the left half.',
    'If nums1 contributes i elements, nums2 contributes (m+n+1)/2 - i elements.',
    'Valid partition: max of left elements <= min of right elements.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Merge the two arrays and find the median.',
      timeComplexity: 'O(m + n)',
      spaceComplexity: 'O(m + n)',
      whenToUse: 'Simple but doesn\'t meet O(log(m+n)) requirement.',
    },
    {
      name: 'Optimized',
      summary: 'Binary search on the smaller array. Find partition where left half elements are all <= right half elements.',
      timeComplexity: 'O(log(min(m, n)))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. One of the harder binary search problems.',
    },
    {
      name: 'Best',
      summary: 'Same partition-based binary search. This is the standard optimal approach.',
      timeComplexity: 'O(log(min(m, n)))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Required for O(log(m+n)) complexity.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def findMedianSortedArrays(nums1: list[int], nums2: list[int]) -> float:
    # Ensure nums1 is the smaller array
    if len(nums1) > len(nums2):
        nums1, nums2 = nums2, nums1

    m, n = len(nums1), len(nums2)
    half = (m + n + 1) // 2

    left, right = 0, m

    while left <= right:
        i = (left + right) // 2  # Partition in nums1
        j = half - i             # Partition in nums2

        # Elements at partition boundaries
        nums1_left = float('-inf') if i == 0 else nums1[i - 1]
        nums1_right = float('inf') if i == m else nums1[i]
        nums2_left = float('-inf') if j == 0 else nums2[j - 1]
        nums2_right = float('inf') if j == n else nums2[j]

        # Check if valid partition
        if nums1_left <= nums2_right and nums2_left <= nums1_right:
            # Found correct partition
            if (m + n) % 2 == 1:
                return max(nums1_left, nums2_left)
            else:
                return (max(nums1_left, nums2_left) + min(nums1_right, nums2_right)) / 2
        elif nums1_left > nums2_right:
            # nums1 partition too far right
            right = i - 1
        else:
            # nums1 partition too far left
            left = i + 1

    return 0.0`,
      explanation: `The key insight: median divides the combined array into two equal halves. We find a partition such that all left elements <= all right elements.

We binary search on the smaller array (nums1) to find how many elements (i) it contributes to the left half. nums2 must then contribute (half - i) elements.

At each partition:
- nums1_left, nums2_left are the largest elements in the left half
- nums1_right, nums2_right are the smallest elements in the right half

Valid partition condition: nums1_left <= nums2_right AND nums2_left <= nums1_right

If nums1_left > nums2_right: too many elements from nums1, move partition left.
If nums2_left > nums1_right: too few elements from nums1, move partition right.

For the median:
- Odd total: median is max(nums1_left, nums2_left)
- Even total: median is average of max(left elements) and min(right elements)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
    if (nums1.size() > nums2.size()) {
        swap(nums1, nums2);
    }

    int m = nums1.size(), n = nums2.size();
    int half = (m + n + 1) / 2;
    int left = 0, right = m;

    while (left <= right) {
        int i = (left + right) / 2;
        int j = half - i;

        int nums1Left = (i == 0) ? INT_MIN : nums1[i - 1];
        int nums1Right = (i == m) ? INT_MAX : nums1[i];
        int nums2Left = (j == 0) ? INT_MIN : nums2[j - 1];
        int nums2Right = (j == n) ? INT_MAX : nums2[j];

        if (nums1Left <= nums2Right && nums2Left <= nums1Right) {
            if ((m + n) % 2 == 1) {
                return max(nums1Left, nums2Left);
            } else {
                return (max(nums1Left, nums2Left) + min(nums1Right, nums2Right)) / 2.0;
            }
        } else if (nums1Left > nums2Right) {
            right = i - 1;
        } else {
            left = i + 1;
        }
    }

    return 0.0;
}`,
      explanation: `C++ implementation using INT_MIN/INT_MAX for boundary cases.

We always binary search on the smaller array to ensure j = half - i is always valid (0 <= j <= n).

Division by 2.0 ensures floating-point result for even total length.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public double findMedianSortedArrays(int[] nums1, int[] nums2) {
    if (nums1.length > nums2.length) {
        int[] temp = nums1;
        nums1 = nums2;
        nums2 = temp;
    }

    int m = nums1.length, n = nums2.length;
    int half = (m + n + 1) / 2;
    int left = 0, right = m;

    while (left <= right) {
        int i = (left + right) / 2;
        int j = half - i;

        int nums1Left = (i == 0) ? Integer.MIN_VALUE : nums1[i - 1];
        int nums1Right = (i == m) ? Integer.MAX_VALUE : nums1[i];
        int nums2Left = (j == 0) ? Integer.MIN_VALUE : nums2[j - 1];
        int nums2Right = (j == n) ? Integer.MAX_VALUE : nums2[j];

        if (nums1Left <= nums2Right && nums2Left <= nums1Right) {
            if ((m + n) % 2 == 1) {
                return Math.max(nums1Left, nums2Left);
            } else {
                return (Math.max(nums1Left, nums2Left) + Math.min(nums1Right, nums2Right)) / 2.0;
            }
        } else if (nums1Left > nums2Right) {
            right = i - 1;
        } else {
            left = i + 1;
        }
    }

    return 0.0;
}`,
      explanation: `Java version with manual array swap.

Time complexity: O(log(min(m, n))) because we binary search on the smaller array.

This problem is considered one of the harder binary search problems. The key is understanding the partition concept and handling edge cases with infinity values.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums1 = [1,3], nums2 = [2]. m=2, n=1. half = (2+1+1)/2 = 2. Searching [0,2].',
      state: { m: '2', n: '1', half: '2', left: '0', right: '2' },
    },
    {
      step: 2,
      description: 'i = 1, j = 1. nums1_left=1, nums1_right=3, nums2_left=2, nums2_right=inf.',
      state: { i: '1', j: '1', n1L: '1', n1R: '3', n2L: '2', n2R: 'inf' },
    },
    {
      step: 3,
      description: 'Check: 1 <= inf? Yes. 2 <= 3? Yes. Valid partition!',
      state: { check1: '1 <= inf', check2: '2 <= 3', valid: 'true' },
    },
    {
      step: 4,
      description: 'Total = 3 (odd). Median = max(1, 2) = 2.0.',
      state: { total: '3 (odd)', median: 'max(1,2) = 2.0' },
    },
  ],
};
