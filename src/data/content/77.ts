import type { ProblemContent } from '../types';

export const content77: ProblemContent = {
  statement: `Given a characters array tasks, representing the tasks a CPU needs to do, where each letter represents a different task. Tasks could be done in any order. Each task is done in one unit of time. For each unit of time, the CPU could complete either one task or just be idle. However, there is a non-negative integer n that represents the cooldown period between two same tasks. Return the minimum number of units of time that the CPU will take to finish all the given tasks.`,

  examples: [
    {
      input: 'tasks = ["A","A","A","B","B","B"], n = 2',
      output: '8',
      explanation: 'A -> B -> idle -> A -> B -> idle -> A -> B. Total = 8 units.',
    },
    {
      input: 'tasks = ["A","A","A","B","B","B"], n = 0',
      output: '6',
      explanation: 'No cooldown needed. Just do all 6 tasks.',
    },
    {
      input: 'tasks = ["A","A","A","A","A","A","B","C","D","E","F","G"], n = 2',
      output: '16',
      explanation: 'A is most frequent (6). Pattern: A-X-X repeated with some idles.',
    },
  ],

  constraints: [
    '1 <= tasks.length <= 10^4',
    'tasks[i] is an uppercase English letter',
    '0 <= n <= 100',
  ],

  hints: [
    'The most frequent task determines the minimum time (creates "slots").',
    'Formula: (maxFreq - 1) * (n + 1) + countOfMaxFreq',
    'Other tasks fill in the "idle" slots.',
    'Answer is max(formula result, total tasks).',
    'Greedy/heap approach also works but formula is simpler.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Simulate CPU scheduling.',
      timeComplexity: 'O(total_time)',
      spaceComplexity: 'O(26)',
      whenToUse: 'Intuitive but can be slow.',
    },
    {
      name: 'Optimized',
      summary: 'Mathematical formula based on most frequent task.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(26) = O(1)',
      whenToUse: 'Optimal and elegant.',
    },
    {
      name: 'Best',
      summary: 'Same formula approach. Heap/greedy simulation also O(n log 26) = O(n).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Formula is preferred for simplicity.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import Counter

def leastInterval(tasks: list[str], n: int) -> int:
    freq = Counter(tasks)
    max_freq = max(freq.values())
    count_max_freq = sum(1 for f in freq.values() if f == max_freq)

    # Formula: (max_freq - 1) * (n + 1) + count_max_freq
    result = (max_freq - 1) * (n + 1) + count_max_freq

    # At minimum, we need to do all tasks
    return max(result, len(tasks))`,
      explanation: `Mathematical approach based on most frequent task.

Intuition: The most frequent task creates a "skeleton" schedule.

If A appears max_freq times with cooldown n:
A _ _ A _ _ A _ _ A
|--n+1--|--n+1--|

The pattern creates (max_freq - 1) blocks of (n + 1) slots.

Formula breakdown:
- (max_freq - 1) * (n + 1): slots in complete blocks
- count_max_freq: tasks with max frequency in the last incomplete block

Example: [A,A,A,B,B,B], n=2
- max_freq = 3, count_max_freq = 2 (A and B both have freq 3)
- result = (3-1)*(2+1) + 2 = 6 + 2 = 8

Why max(result, len(tasks))?
- If n is small, we might have more tasks than formula suggests
- Can't do fewer tasks than we have

Time: O(n)
Space: O(26) = O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int leastInterval(vector<char>& tasks, int n) {
    vector<int> freq(26, 0);
    for (char t : tasks) {
        freq[t - 'A']++;
    }

    int maxFreq = *max_element(freq.begin(), freq.end());
    int countMaxFreq = count(freq.begin(), freq.end(), maxFreq);

    int result = (maxFreq - 1) * (n + 1) + countMaxFreq;
    return max(result, (int)tasks.size());
}`,
      explanation: `C++ implementation using array for frequency counting.

Visualization for [A,A,A,B,B,B], n=2:

Block 1: A B _  (3 slots)
Block 2: A B _  (3 slots)
Block 3: A B    (final, only tasks with max_freq)

Total = 2 complete blocks + final = 2*3 + 2 = 8

If we had [A,A,A,B,B,B,C,C,C,D,D,D], n=2:
Each block can fit more tasks, no idles needed.
Answer = max(formula, 12) = 12.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int leastInterval(char[] tasks, int n) {
    int[] freq = new int[26];
    for (char t : tasks) {
        freq[t - 'A']++;
    }

    int maxFreq = 0;
    for (int f : freq) {
        maxFreq = Math.max(maxFreq, f);
    }

    int countMaxFreq = 0;
    for (int f : freq) {
        if (f == maxFreq) countMaxFreq++;
    }

    int result = (maxFreq - 1) * (n + 1) + countMaxFreq;
    return Math.max(result, tasks.length);
}`,
      explanation: `Java version with explicit loops.

Alternative: Greedy with max-heap
1. Use max-heap of frequencies
2. Each round, pick up to (n+1) tasks with highest frequencies
3. Decrease frequencies, re-add to heap if > 0
4. Count total time units

This simulates the actual scheduling but gives same result as formula.

The formula approach is preferred because:
- O(1) time after counting (vs O(total_time) for simulation)
- Simpler to implement
- Easier to verify correctness`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'tasks = ["A","A","A","B","B","B"], n = 2. Count frequencies.',
      state: { freq: '{A:3, B:3}' },
    },
    {
      step: 2,
      description: 'max_freq = 3, count_max_freq = 2 (both A and B).',
      state: { max_freq: '3', count_max_freq: '2' },
    },
    {
      step: 3,
      description: 'Formula: (3-1) * (2+1) + 2 = 2 * 3 + 2 = 8.',
      state: { formula: '(3-1)*(2+1)+2 = 8' },
    },
    {
      step: 4,
      description: 'max(8, 6) = 8. Return 8.',
      state: { result: '8' },
    },
    {
      step: 5,
      description: 'Schedule: A-B-idle-A-B-idle-A-B.',
      state: { schedule: 'A B _ A B _ A B', length: '8' },
    },
  ],
};
