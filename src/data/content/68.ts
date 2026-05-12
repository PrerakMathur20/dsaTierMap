import type { ProblemContent } from '../types';

export const content68: ProblemContent = {
  statement: `Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.`,

  examples: [
    {
      input: 'heights = [2,1,5,6,2,3]',
      output: '10',
      explanation: 'The largest rectangle has area 10 (height 5, width 2 covering bars at indices 2 and 3).',
    },
    {
      input: 'heights = [2,4]',
      output: '4',
      explanation: 'Rectangle of height 2, width 2 gives area 4. Or height 4, width 1.',
    },
  ],

  constraints: [
    '1 <= heights.length <= 10^5',
    '0 <= heights[i] <= 10^4',
  ],

  hints: [
    'For each bar, find how far it can extend left and right.',
    'Use monotonic increasing stack to track indices.',
    'When we see a shorter bar, calculate area for all taller bars in stack.',
    'Width = currentIndex - stackTop - 1 (or use sentinel values).',
    'Add height 0 at end to force processing of remaining stack.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each bar, expand left and right to find max width.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Monotonic increasing stack. When bar decreases, calculate areas for taller bars.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution. Classic hard monotonic stack problem.',
    },
    {
      name: 'Best',
      summary: 'Same approach with sentinel values to simplify edge cases.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Cleaner implementation with sentinels.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def largestRectangleArea(heights: list[int]) -> int:
    stack = []  # Stack of indices
    max_area = 0
    heights.append(0)  # Sentinel to force processing at end

    for i, h in enumerate(heights):
        start = i

        while stack and heights[stack[-1]] > h:
            idx = stack.pop()
            height = heights[idx]
            width = i - stack[-1] - 1 if stack else i
            max_area = max(max_area, height * width)

        stack.append(i)

    heights.pop()  # Remove sentinel
    return max_area`,
      explanation: `Monotonic increasing stack for largest rectangle.

Key insight: For each bar, we want to know:
- How far left can it extend? (first shorter bar to left)
- How far right can it extend? (first shorter bar to right)

Stack maintains indices of bars in increasing height order.

When we see a shorter bar h at index i:
- All taller bars in stack can't extend further right
- Pop them and calculate their rectangle area
- Width = i - previousStackTop - 1 (between boundaries)

Sentinel (height 0 at end):
- Forces all remaining bars to be processed
- Simplifies code by avoiding post-loop handling

Time: O(n) - each bar pushed and popped once
Space: O(n) for stack`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int largestRectangleArea(vector<int>& heights) {
    heights.push_back(0);  // Sentinel
    stack<int> st;
    int maxArea = 0;

    for (int i = 0; i < heights.size(); i++) {
        while (!st.empty() && heights[st.top()] > heights[i]) {
            int h = heights[st.top()];
            st.pop();
            int width = st.empty() ? i : i - st.top() - 1;
            maxArea = max(maxArea, h * width);
        }
        st.push(i);
    }

    heights.pop_back();  // Remove sentinel
    return maxArea;
}`,
      explanation: `C++ implementation with sentinel.

Understanding width calculation:
- When we pop index idx, bar heights[idx] can extend from:
  - Left boundary: stack.top() after pop (or 0 if stack empty)
  - Right boundary: current index i
- Width = i - stack.top() - 1 (exclusive boundaries)
- If stack empty, width = i (extends to beginning)

Example: [2,1,5,6,2,3,0]
- i=1 (h=1): 2>1, pop. width=1, area=2. Push 1.
- i=4 (h=2): 6>2, pop. width=1, area=6. 5>2, pop. width=2, area=10. Push 4.
- i=6 (h=0): 3>0, pop. area=3*1. 2>0, pop. area=2*4. 1>0, pop. area=1*6.

Max area = 10.`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public int largestRectangleArea(int[] heights) {
    int n = heights.length;
    int[] left = new int[n];   // Index of first smaller bar to the left
    int[] right = new int[n];  // Index of first smaller bar to the right

    Deque<Integer> stack = new ArrayDeque<>();

    // Fill left boundaries
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && heights[stack.peek()] >= heights[i]) {
            stack.pop();
        }
        left[i] = stack.isEmpty() ? -1 : stack.peek();
        stack.push(i);
    }

    stack.clear();

    // Fill right boundaries
    for (int i = n - 1; i >= 0; i--) {
        while (!stack.isEmpty() && heights[stack.peek()] >= heights[i]) {
            stack.pop();
        }
        right[i] = stack.isEmpty() ? n : stack.peek();
        stack.push(i);
    }

    // Calculate max area
    int maxArea = 0;
    for (int i = 0; i < n; i++) {
        int width = right[i] - left[i] - 1;
        maxArea = Math.max(maxArea, heights[i] * width);
    }

    return maxArea;
}`,
      explanation: `Alternative: Two-pass approach computing boundaries explicitly.

This version is clearer about what we're computing:
1. First pass: for each bar, find first smaller bar to the left
2. Second pass: find first smaller bar to the right
3. Area for bar i = heights[i] * (right[i] - left[i] - 1)

Both approaches are O(n), but single-pass with sentinel is more elegant once understood.

This problem is foundational for:
- Maximal Rectangle (2D version)
- Trapping Rain Water (related concept)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'heights = [2,1,5,6,2,3] + [0]. stack = [], maxArea = 0.',
      state: { heights: '[2,1,5,6,2,3,0]', stack: '[]', maxArea: '0' },
    },
    {
      step: 2,
      description: 'i=0 (h=2): push 0. stack = [0].',
      state: { i: '0', stack: '[0]' },
    },
    {
      step: 3,
      description: 'i=1 (h=1): 2>1, pop 0. width=1, area=2. maxArea=2. Push 1.',
      state: { i: '1', maxArea: '2', stack: '[1]' },
    },
    {
      step: 4,
      description: 'i=2,3: 5>1, 6>5. Push both. stack = [1,2,3].',
      state: { stack: '[1,2,3]' },
    },
    {
      step: 5,
      description: 'i=4 (h=2): 6>2, pop 3. width=4-2-1=1, area=6. 5>2, pop 2. width=4-1-1=2, area=10. maxArea=10.',
      state: { i: '4', maxArea: '10', stack: '[1,4]' },
    },
    {
      step: 6,
      description: 'i=5 (h=3): 2<3, push 5. stack=[1,4,5].',
      state: { stack: '[1,4,5]' },
    },
    {
      step: 7,
      description: 'i=6 (h=0): Pop 5,4,1. Areas: 3, 2*4=8, 1*6=6. maxArea stays 10.',
      state: { result: '10' },
    },
  ],
};
