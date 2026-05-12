import type { ProblemContent } from '../types';

export const content71: ProblemContent = {
  statement: `Given an array of integers arr, find the sum of min(b), where b ranges over every (contiguous) subarray of arr. Since the answer may be large, return the answer modulo 10^9 + 7.`,

  examples: [
    {
      input: 'arr = [3,1,2,4]',
      output: '17',
      explanation: 'Subarrays: [3]→3, [1]→1, [2]→2, [4]→4, [3,1]→1, [1,2]→1, [2,4]→2, [3,1,2]→1, [1,2,4]→1, [3,1,2,4]→1. Sum = 17.',
    },
    {
      input: 'arr = [11,81,94,43,3]',
      output: '444',
      explanation: 'Sum of minimums of all subarrays.',
    },
  ],

  constraints: [
    '1 <= arr.length <= 3 * 10^4',
    '1 <= arr[i] <= 3 * 10^4',
  ],

  hints: [
    'For each element, count how many subarrays have it as the minimum.',
    'Use monotonic stack to find: left[i] = distance to previous smaller element.',
    'right[i] = distance to next smaller or equal element.',
    'Contribution of arr[i] = arr[i] * left[i] * right[i].',
    'Handle duplicates carefully: use strictly less on one side, less-or-equal on other.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Enumerate all subarrays, find min of each.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Too slow for large inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Monotonic stack to find span where each element is minimum. Contribution = value × left × right.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Key is handling duplicates to avoid double counting.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution for sum of subarray mins/maxs.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def sumSubarrayMins(arr: list[int]) -> int:
    MOD = 10**9 + 7
    n = len(arr)

    # left[i] = number of subarrays ending at i where arr[i] is min
    # right[i] = number of subarrays starting at i where arr[i] is min
    left = [0] * n
    right = [0] * n

    stack = []

    # Previous less element (strictly less)
    for i in range(n):
        while stack and arr[stack[-1]] >= arr[i]:
            stack.pop()
        left[i] = i - stack[-1] if stack else i + 1
        stack.append(i)

    stack.clear()

    # Next less element (strictly less to handle duplicates)
    for i in range(n - 1, -1, -1):
        while stack and arr[stack[-1]] > arr[i]:
            stack.pop()
        right[i] = stack[-1] - i if stack else n - i
        stack.append(i)

    # Sum contributions
    result = 0
    for i in range(n):
        result = (result + arr[i] * left[i] * right[i]) % MOD

    return result`,
      explanation: `For each element, count subarrays where it's the minimum.

Key insight: arr[i] is minimum in subarrays from index (i - left[i] + 1) to (i + right[i] - 1).

left[i] = number of consecutive elements to the left (including i) where arr[i] is minimum
right[i] = number of consecutive elements to the right (including i) where arr[i] is minimum

Number of subarrays = left[i] × right[i]
- Can choose start from left[i] positions
- Can choose end from right[i] positions

Handling duplicates:
- Use >= for left search (previous strictly smaller)
- Use > for right search (next smaller or equal)
- This ensures each subarray is counted exactly once

Time: O(n)
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int sumSubarrayMins(vector<int>& arr) {
    const int MOD = 1e9 + 7;
    int n = arr.size();
    vector<int> left(n), right(n);
    stack<int> st;

    // Previous less element
    for (int i = 0; i < n; i++) {
        while (!st.empty() && arr[st.top()] >= arr[i]) {
            st.pop();
        }
        left[i] = st.empty() ? i + 1 : i - st.top();
        st.push(i);
    }

    while (!st.empty()) st.pop();

    // Next less element
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && arr[st.top()] > arr[i]) {
            st.pop();
        }
        right[i] = st.empty() ? n - i : st.top() - i;
        st.push(i);
    }

    long long result = 0;
    for (int i = 0; i < n; i++) {
        result = (result + (long long)arr[i] * left[i] * right[i]) % MOD;
    }

    return result;
}`,
      explanation: `C++ implementation with explicit modulo handling.

Why different comparisons for left and right?
- For duplicates like [1, 1], we need to assign each subarray to exactly one element
- Using >= left and > right means: leftmost duplicate "owns" subarrays
- Using > left and >= right means: rightmost duplicate "owns" subarrays
- Either works as long as consistent

Alternative: Single pass approach possible but more complex.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int sumSubarrayMins(int[] arr) {
    int MOD = 1_000_000_007;
    int n = arr.length;
    int[] left = new int[n];
    int[] right = new int[n];
    Deque<Integer> stack = new ArrayDeque<>();

    // Previous less element
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && arr[stack.peek()] >= arr[i]) {
            stack.pop();
        }
        left[i] = stack.isEmpty() ? i + 1 : i - stack.peek();
        stack.push(i);
    }

    stack.clear();

    // Next less element
    for (int i = n - 1; i >= 0; i--) {
        while (!stack.isEmpty() && arr[stack.peek()] > arr[i]) {
            stack.pop();
        }
        right[i] = stack.isEmpty() ? n - i : stack.peek() - i;
        stack.push(i);
    }

    long result = 0;
    for (int i = 0; i < n; i++) {
        result = (result + (long) arr[i] * left[i] * right[i]) % MOD;
    }

    return (int) result;
}`,
      explanation: `Java version with long for intermediate calculations.

Example: arr = [3, 1, 2, 4]
- left:  [1, 2, 1, 1] (distances to prev smaller)
- right: [1, 3, 2, 1] (distances to next smaller)

Contributions:
- 3: 3 × 1 × 1 = 3
- 1: 1 × 2 × 3 = 6
- 2: 2 × 1 × 2 = 4
- 4: 4 × 1 × 1 = 4

Total = 3 + 6 + 4 + 4 = 17 ✓

This pattern (counting contribution of each element) applies to:
- Sum of Subarray Maximums
- Sum of Subarray Ranges
- Stock span problems`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'arr = [3,1,2,4]. Compute left distances.',
      state: { arr: '[3,1,2,4]' },
    },
    {
      step: 2,
      description: 'i=0: stack empty, left[0]=1. i=1: 3>=1, pop, left[1]=2.',
      state: { left: '[1,2,_,_]' },
    },
    {
      step: 3,
      description: 'i=2: 1<2, left[2]=2-1=1. i=3: 2<4, left[3]=3-2=1.',
      state: { left: '[1,2,1,1]' },
    },
    {
      step: 4,
      description: 'Compute right distances (reverse iteration).',
      state: { computing: 'right' },
    },
    {
      step: 5,
      description: 'i=3: right[3]=1. i=2: 4>2, pop, right[2]=2. i=1: right[1]=3. i=0: right[0]=1.',
      state: { right: '[1,3,2,1]' },
    },
    {
      step: 6,
      description: 'Sum: 3×1×1 + 1×2×3 + 2×1×2 + 4×1×1 = 3+6+4+4 = 17.',
      state: { result: '17' },
    },
  ],
};
