import type { ProblemContent } from '../types';

export const content65: ProblemContent = {
  statement: `Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature. If there is no future day for which this is possible, keep answer[i] == 0 instead.`,

  examples: [
    {
      input: 'temperatures = [73,74,75,71,69,72,76,73]',
      output: '[1,1,4,2,1,1,0,0]',
      explanation: 'Day 0: wait 1 day for 74. Day 2: wait 4 days for 76. Last two days have no warmer future.',
    },
    {
      input: 'temperatures = [30,40,50,60]',
      output: '[1,1,1,0]',
      explanation: 'Each day finds the next day warmer, except the last.',
    },
    {
      input: 'temperatures = [30,60,90]',
      output: '[1,1,0]',
      explanation: 'Same pattern.',
    },
  ],

  constraints: [
    '1 <= temperatures.length <= 10^5',
    '30 <= temperatures[i] <= 100',
  ],

  hints: [
    'Monotonic decreasing stack: keep indices of decreasing temperatures.',
    'When you see a warmer temperature, pop all cooler days from stack.',
    'The popped days have found their "next warmer day".',
    'Difference in indices gives the number of days to wait.',
    'Process array from left to right.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each day, scan forward to find warmer day.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Too slow for large inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Monotonic decreasing stack of indices. When warmer temp found, pop and calculate distances.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution. Classic monotonic stack problem.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Each element pushed and popped at most once.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard monotonic stack pattern.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def dailyTemperatures(temperatures: list[int]) -> list[int]:
    n = len(temperatures)
    answer = [0] * n
    stack = []  # Stack of indices, temperatures decreasing

    for i, temp in enumerate(temperatures):
        # Pop all days with lower temperature
        while stack and temperatures[stack[-1]] < temp:
            prev_idx = stack.pop()
            answer[prev_idx] = i - prev_idx

        stack.append(i)

    return answer`,
      explanation: `Monotonic decreasing stack stores indices of unresolved days.

Key insight: We maintain a stack where temperatures are decreasing from bottom to top. When we see a warmer temperature, we've found the answer for all stack elements that are cooler.

Process:
1. For each day i with temperature temp
2. Pop all days from stack with temperature < temp
3. For each popped day j, answer[j] = i - j (days until warmer)
4. Push current day onto stack

Why this works:
- Stack keeps track of days waiting for a warmer day
- Decreasing order means each day is only resolved once
- Days left in stack at the end have no warmer future day (answer stays 0)

Time: O(n) - each index pushed and popped at most once
Space: O(n) - stack size`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<int> dailyTemperatures(vector<int>& temperatures) {
    int n = temperatures.size();
    vector<int> answer(n, 0);
    stack<int> st;  // Stack of indices

    for (int i = 0; i < n; i++) {
        while (!st.empty() && temperatures[st.top()] < temperatures[i]) {
            int prevIdx = st.top();
            st.pop();
            answer[prevIdx] = i - prevIdx;
        }
        st.push(i);
    }

    return answer;
}`,
      explanation: `C++ implementation using STL stack.

Monotonic stack properties:
- Elements maintain a specific order (increasing or decreasing)
- Used for "next greater/smaller element" problems
- O(n) time because each element enters and exits stack once

Visualization for [73,74,75,71,69,72,76,73]:
- i=0: stack=[0]
- i=1: 74>73, pop 0, answer[0]=1. stack=[1]
- i=2: 75>74, pop 1, answer[1]=1. stack=[2]
- i=3: 71<75, push. stack=[2,3]
- i=4: 69<71, push. stack=[2,3,4]
- i=5: 72>69>71, pop 4,3. answer[4]=1, answer[3]=2. stack=[2,5]
- i=6: 76>72>75, pop 5,2. answer[5]=1, answer[2]=4. stack=[6]
- i=7: 73<76, push. stack=[6,7]
- End: indices 6,7 remain with answer=0`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[] dailyTemperatures(int[] temperatures) {
    int n = temperatures.length;
    int[] answer = new int[n];
    Deque<Integer> stack = new ArrayDeque<>();

    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && temperatures[stack.peek()] < temperatures[i]) {
            int prevIdx = stack.pop();
            answer[prevIdx] = i - prevIdx;
        }
        stack.push(i);
    }

    return answer;
}`,
      explanation: `Java version using Deque as stack.

Monotonic stack pattern variations:
1. Next Greater Element: decreasing stack (this problem)
2. Next Smaller Element: increasing stack
3. Previous Greater/Smaller: same concept, process differently

Common applications:
- Stock span problem
- Largest rectangle in histogram
- Trapping rain water
- Sum of subarray minimums`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'temperatures = [73,74,75,71,69,72,76,73]. answer = [0,0,0,0,0,0,0,0]. stack = [].',
      state: { stack: '[]', answer: '[0,0,0,0,0,0,0,0]' },
    },
    {
      step: 2,
      description: 'i=0 (73): stack empty, push 0. stack = [0].',
      state: { i: '0', stack: '[0]' },
    },
    {
      step: 3,
      description: 'i=1 (74): 74 > temps[0]=73. Pop 0, answer[0]=1-0=1. Push 1.',
      state: { i: '1', answer_0: '1', stack: '[1]' },
    },
    {
      step: 4,
      description: 'i=2 (75): 75 > temps[1]=74. Pop 1, answer[1]=1. Push 2. stack=[2].',
      state: { i: '2', answer_1: '1', stack: '[2]' },
    },
    {
      step: 5,
      description: 'i=3,4: 71<75, 69<71. Push both. stack=[2,3,4].',
      state: { stack: '[2,3,4]' },
    },
    {
      step: 6,
      description: 'i=5 (72): Pop 4 (69<72), answer[4]=1. Pop 3 (71<72), answer[3]=2. Push 5.',
      state: { i: '5', answer: '[1,1,0,2,1,0,0,0]', stack: '[2,5]' },
    },
    {
      step: 7,
      description: 'i=6 (76): Pop 5,2. answer[5]=1, answer[2]=4. Final answer=[1,1,4,2,1,1,0,0].',
      state: { result: '[1,1,4,2,1,1,0,0]' },
    },
  ],
};
