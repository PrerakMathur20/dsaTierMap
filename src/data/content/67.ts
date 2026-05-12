import type { ProblemContent } from '../types';

export const content67: ProblemContent = {
  statement: `Given a circular integer array nums (i.e., the next element of nums[nums.length - 1] is nums[0]), return the next greater number for every element in nums. The next greater number of a number x is the first greater number to its traversing-order next in the array, which means you could search circularly to find its next greater number. If it doesn't exist, return -1 for this number.`,

  examples: [
    {
      input: 'nums = [1,2,1]',
      output: '[2,-1,2]',
      explanation: 'First 1\'s next greater is 2. 2 has no greater (even circularly). Second 1\'s next greater is 2 (wrapping around).',
    },
    {
      input: 'nums = [1,2,3,4,3]',
      output: '[2,3,4,-1,4]',
      explanation: '4 has no next greater. Last 3\'s next greater is 4 (circular wrap).',
    },
  ],

  constraints: [
    '1 <= nums.length <= 10^4',
    '-10^9 <= nums[i] <= 10^9',
  ],

  hints: [
    'Process the array twice to simulate circular behavior.',
    'Use modulo to wrap around: i % n.',
    'Second pass resolves elements that need to wrap around.',
    'Monotonic decreasing stack of indices.',
    'Only update result in first pass to avoid duplicate updates.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each element, scan up to n elements circularly.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Process array twice with monotonic stack. Second pass handles circular wrap.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Two passes with modulo indexing.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard technique for circular arrays.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def nextGreaterElements(nums: list[int]) -> list[int]:
    n = len(nums)
    result = [-1] * n
    stack = []  # Stack of indices

    # Process array twice
    for i in range(2 * n):
        idx = i % n

        while stack and nums[stack[-1]] < nums[idx]:
            result[stack.pop()] = nums[idx]

        # Only push indices in first pass
        if i < n:
            stack.append(idx)

    return result`,
      explanation: `Handle circular array by processing twice.

Key insight: Processing 2n elements ensures every element gets a chance to find its next greater, even if it needs to wrap around.

Why push only in first pass?
- Second pass is only for resolving, not adding new problems
- If we push in second pass, we'd have duplicates and wrong results

Algorithm:
1. Loop i from 0 to 2n-1
2. Use i % n for actual index
3. Pop elements smaller than current (they found their answer)
4. Only push to stack when i < n

Elements remaining in stack after 2n iterations:
- They're the maximum (or tied for max)
- No next greater exists, result stays -1

Time: O(n) - each index pushed and popped at most once
Space: O(n) for stack and result`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<int> nextGreaterElements(vector<int>& nums) {
    int n = nums.size();
    vector<int> result(n, -1);
    stack<int> st;  // Stack of indices

    for (int i = 0; i < 2 * n; i++) {
        int idx = i % n;

        while (!st.empty() && nums[st.top()] < nums[idx]) {
            result[st.top()] = nums[idx];
            st.pop();
        }

        if (i < n) {
            st.push(idx);
        }
    }

    return result;
}`,
      explanation: `C++ implementation with 2n iterations.

Why 2n works:
- First n elements: build initial stack, resolve some
- Second n elements: resolve remaining (circular wrap)

Example: [1,2,1]
- i=0: push 0. stack=[0]
- i=1: nums[1]=2 > nums[0]=1. Pop 0, result[0]=2. Push 1. stack=[1]
- i=2: 1 < 2, push 2. stack=[1,2]
- i=3 (idx=0): 1 < 2, no pop
- i=4 (idx=1): 2 == 2, no pop
- i=5 (idx=2): nums[2]=1 < 2 (1 at stack top), no pop... wait, 1 at idx=2
  Actually: nums[stack[-1]=2] = nums[2] = 1 < nums[idx=2] = 1? No, equal.

Let me reconsider: for i=3 (idx=0), nums[idx]=1
- nums[stack[-1]=2]=1, 1 < 1? No.

For i=4 (idx=1), nums[idx]=2
- nums[stack[-1]=2]=1, 1 < 2? Yes! Pop 2, result[2]=2.

Final result: [2,-1,2]`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[] nextGreaterElements(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    Arrays.fill(result, -1);
    Deque<Integer> stack = new ArrayDeque<>();

    for (int i = 0; i < 2 * n; i++) {
        int idx = i % n;

        while (!stack.isEmpty() && nums[stack.peek()] < nums[idx]) {
            result[stack.pop()] = nums[idx];
        }

        if (i < n) {
            stack.push(idx);
        }
    }

    return result;
}`,
      explanation: `Java version using ArrayDeque.

The "process twice" technique is common for circular arrays:
- Circular subarray sum: Kadane on 2n array
- Circular next greater: monotonic stack on 2n
- Circular linked list problems: fast/slow pointers

Alternative approach (more space):
- Concatenate array: newArr = nums + nums
- Process newArr normally
- Take first n results

The modulo approach is more space-efficient.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [1,2,1], n=3. result = [-1,-1,-1]. Process 0 to 5.',
      state: { result: '[-1,-1,-1]', stack: '[]' },
    },
    {
      step: 2,
      description: 'i=0: push 0. stack=[0].',
      state: { i: '0', stack: '[0]' },
    },
    {
      step: 3,
      description: 'i=1: nums[1]=2 > nums[0]=1. Pop 0, result[0]=2. Push 1.',
      state: { i: '1', result: '[2,-1,-1]', stack: '[1]' },
    },
    {
      step: 4,
      description: 'i=2: nums[2]=1 < nums[1]=2. Push 2.',
      state: { i: '2', stack: '[1,2]' },
    },
    {
      step: 5,
      description: 'i=3 (idx=0): nums[0]=1 < nums[2]=1? No. Don\'t push (i>=n).',
      state: { i: '3', stack: '[1,2]' },
    },
    {
      step: 6,
      description: 'i=4 (idx=1): nums[1]=2 > nums[2]=1. Pop 2, result[2]=2.',
      state: { i: '4', result: '[2,-1,2]', stack: '[1]' },
    },
    {
      step: 7,
      description: 'i=5: 1 < 2. No change. Stack=[1] remains, result[1]=-1. Final: [2,-1,2].',
      state: { result: '[2,-1,2]' },
    },
  ],
};
