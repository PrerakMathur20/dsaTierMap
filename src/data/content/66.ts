import type { ProblemContent } from '../types';

export const content66: ProblemContent = {
  statement: `The next greater element of some element x in an array is the first greater element that is to the right of x in the same array. You are given two distinct 0-indexed integer arrays nums1 and nums2, where nums1 is a subset of nums2. For each 0 <= i < nums1.length, find the index j such that nums1[i] == nums2[j] and determine the next greater element of nums2[j] in nums2. If there is no next greater element, then the answer for this query is -1. Return an array ans of length nums1.length such that ans[i] is the next greater element as described above.`,

  examples: [
    {
      input: 'nums1 = [4,1,2], nums2 = [1,3,4,2]',
      output: '[-1,3,-1]',
      explanation: '4 has no greater element to its right. 1\'s next greater is 3. 2 has no greater element.',
    },
    {
      input: 'nums1 = [2,4], nums2 = [1,2,3,4]',
      output: '[3,-1]',
      explanation: '2\'s next greater is 3. 4 has no greater element.',
    },
  ],

  constraints: [
    '1 <= nums1.length <= nums2.length <= 1000',
    '0 <= nums1[i], nums2[i] <= 10^4',
    'All integers in nums1 and nums2 are unique',
    'All the integers of nums1 also appear in nums2',
  ],

  hints: [
    'First, compute next greater element for every element in nums2.',
    'Use monotonic decreasing stack on nums2.',
    'Store results in a hashmap: element -> next greater.',
    'Then look up each element of nums1 in the hashmap.',
    'Two-pass approach: build map, then query.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each element in nums1, find it in nums2 and scan right.',
      timeComplexity: 'O(n * m)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Monotonic stack on nums2 to precompute all next greater elements. Store in hashmap.',
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(m)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Precompute once, query in O(1).',
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(m)',
      whenToUse: 'Standard two-phase approach.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def nextGreaterElement(nums1: list[int], nums2: list[int]) -> list[int]:
    # Build map of element -> next greater element in nums2
    next_greater = {}
    stack = []  # Monotonic decreasing stack

    for num in nums2:
        while stack and stack[-1] < num:
            next_greater[stack.pop()] = num
        stack.append(num)

    # Elements left in stack have no next greater (-1)
    # They won't be in the map, so default to -1

    return [next_greater.get(num, -1) for num in nums1]`,
      explanation: `Two-phase approach:

Phase 1: Build next greater map for nums2
- Use monotonic decreasing stack
- When we see a larger element, all smaller elements in stack have found their answer
- Store: popped element -> current element

Phase 2: Query for each element in nums1
- Look up in the map, default to -1 if not found

Why elements left in stack get -1:
- They have no greater element to their right
- Not added to map, so get() returns -1

Time: O(n + m) where n = len(nums1), m = len(nums2)
Space: O(m) for hashmap and stack`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {
    unordered_map<int, int> nextGreater;
    stack<int> st;

    for (int num : nums2) {
        while (!st.empty() && st.top() < num) {
            nextGreater[st.top()] = num;
            st.pop();
        }
        st.push(num);
    }

    vector<int> result;
    for (int num : nums1) {
        result.push_back(nextGreater.count(num) ? nextGreater[num] : -1);
    }

    return result;
}`,
      explanation: `C++ implementation with unordered_map.

Stack stores the actual values (not indices) because:
- We need to map value -> next greater value
- All values are unique, so no collision

Alternative: Could store indices and use nums2[stack.top()] for comparison, then map nums2[idx] -> nums2[i] when popping.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[] nextGreaterElement(int[] nums1, int[] nums2) {
    Map<Integer, Integer> nextGreater = new HashMap<>();
    Deque<Integer> stack = new ArrayDeque<>();

    for (int num : nums2) {
        while (!stack.isEmpty() && stack.peek() < num) {
            nextGreater.put(stack.pop(), num);
        }
        stack.push(num);
    }

    int[] result = new int[nums1.length];
    for (int i = 0; i < nums1.length; i++) {
        result[i] = nextGreater.getOrDefault(nums1[i], -1);
    }

    return result;
}`,
      explanation: `Java version using HashMap and ArrayDeque.

This problem is the "template" for next greater element:
1. Process array with monotonic decreasing stack
2. When current > stack top, pop and record the relationship
3. Elements left in stack have no next greater

Variations:
- Next Greater Element II: Circular array
- Next Greater Element III: Find next permutation
- Daily Temperatures: Return index difference instead of value`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums1 = [4,1,2], nums2 = [1,3,4,2]. stack = [], nextGreater = {}.',
      state: { stack: '[]', map: '{}' },
    },
    {
      step: 2,
      description: 'num = 1: stack empty, push. stack = [1].',
      state: { num: '1', stack: '[1]' },
    },
    {
      step: 3,
      description: 'num = 3: 3 > 1, pop 1, map[1]=3. Push 3. stack = [3].',
      state: { num: '3', map: '{1:3}', stack: '[3]' },
    },
    {
      step: 4,
      description: 'num = 4: 4 > 3, pop 3, map[3]=4. Push 4. stack = [4].',
      state: { num: '4', map: '{1:3,3:4}', stack: '[4]' },
    },
    {
      step: 5,
      description: 'num = 2: 2 < 4, push. stack = [4,2]. No more elements.',
      state: { num: '2', stack: '[4,2]', map: '{1:3,3:4}' },
    },
    {
      step: 6,
      description: 'Query nums1: 4->map.get(4,-1)=-1. 1->map.get(1,-1)=3. 2->-1.',
      state: { result: '[-1,3,-1]' },
    },
  ],
};
