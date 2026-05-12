import type { ProblemContent } from '../types';

export const content70: ProblemContent = {
  statement: `We are given an array asteroids of integers representing asteroids in a row. For each asteroid, the absolute value represents its size, and the sign represents its direction (positive meaning right, negative meaning left). Each asteroid moves at the same speed. Find out the state of the asteroids after all collisions. If two asteroids meet, the smaller one will explode. If both are the same size, both will explode. Two asteroids moving in the same direction will never meet.`,

  examples: [
    {
      input: 'asteroids = [5,10,-5]',
      output: '[5,10]',
      explanation: '10 and -5 collide, 10 survives. 5 and 10 never collide (both moving right).',
    },
    {
      input: 'asteroids = [8,-8]',
      output: '[]',
      explanation: '8 and -8 collide and both explode.',
    },
    {
      input: 'asteroids = [10,2,-5]',
      output: '[10]',
      explanation: '2 and -5 collide, -5 survives. 10 and -5 collide, 10 survives.',
    },
  ],

  constraints: [
    '2 <= asteroids.length <= 10^4',
    '-1000 <= asteroids[i] <= 1000',
    'asteroids[i] != 0',
  ],

  hints: [
    'Use a stack to simulate the asteroid collisions.',
    'Collision happens only when: stack top is positive AND current is negative.',
    'Process collisions until stack is empty, same direction, or current asteroid survives.',
    'Negative asteroids on left never collide with positive on right.',
    'Think about all cases: both directions, size comparisons.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Simulate step by step, O(n^2) in worst case.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Conceptually simple but inefficient.',
    },
    {
      name: 'Optimized',
      summary: 'Stack simulation. Each asteroid pushed once, popped at most once.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same stack approach. Carefully handle all collision cases.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution for collision simulation.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def asteroidCollision(asteroids: list[int]) -> list[int]:
    stack = []

    for asteroid in asteroids:
        alive = True

        # Collision only when stack top is moving right (+) and current is moving left (-)
        while alive and stack and stack[-1] > 0 and asteroid < 0:
            # Compare sizes (absolute values)
            if stack[-1] < -asteroid:
                stack.pop()  # Stack top explodes, continue checking
            elif stack[-1] == -asteroid:
                stack.pop()  # Both explode
                alive = False
            else:
                alive = False  # Current asteroid explodes

        if alive:
            stack.append(asteroid)

    return stack`,
      explanation: `Stack simulation with careful collision handling.

Collision condition: stack[-1] > 0 AND asteroid < 0
- Both positive: same direction, no collision
- Both negative: same direction, no collision
- Stack negative, current positive: moving apart, no collision
- Stack positive, current negative: COLLISION!

When collision occurs:
1. stack[-1] < |asteroid|: stack top explodes, check next
2. stack[-1] == |asteroid|: both explode, stop
3. stack[-1] > |asteroid|: current explodes, stop

The 'alive' flag tracks if current asteroid survives.

Time: O(n) - each asteroid pushed once, popped at most once
Space: O(n) for stack`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `vector<int> asteroidCollision(vector<int>& asteroids) {
    vector<int> stack;

    for (int asteroid : asteroids) {
        bool alive = true;

        while (alive && !stack.empty() && stack.back() > 0 && asteroid < 0) {
            if (stack.back() < -asteroid) {
                stack.pop_back();
            } else if (stack.back() == -asteroid) {
                stack.pop_back();
                alive = false;
            } else {
                alive = false;
            }
        }

        if (alive) {
            stack.push_back(asteroid);
        }
    }

    return stack;
}`,
      explanation: `C++ implementation using vector as stack.

Key insight: We only need to check collisions when adding a left-moving asteroid (-) to a stack with right-moving asteroid (+) on top.

The while loop handles chain reactions:
- A powerful left-moving asteroid can destroy multiple right-moving asteroids
- Loop continues until: stack empty, no collision condition, or current destroyed

Example: [10, 2, -5]
- 10: stack = [10]
- 2: no collision (both +), stack = [10, 2]
- -5: collision with 2, 2 < 5, pop. stack = [10]
- -5: collision with 10, 5 < 10, -5 destroyed
- Result: [10]`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int[] asteroidCollision(int[] asteroids) {
    Deque<Integer> stack = new ArrayDeque<>();

    for (int asteroid : asteroids) {
        boolean alive = true;

        while (alive && !stack.isEmpty() && stack.peek() > 0 && asteroid < 0) {
            int top = stack.peek();

            if (top < -asteroid) {
                stack.pop();
            } else if (top == -asteroid) {
                stack.pop();
                alive = false;
            } else {
                alive = false;
            }
        }

        if (alive) {
            stack.push(asteroid);
        }
    }

    int[] result = new int[stack.size()];
    for (int i = result.length - 1; i >= 0; i--) {
        result[i] = stack.pop();
    }

    return result;
}`,
      explanation: `Java version with ArrayDeque.

Note: ArrayDeque.push() adds to front, so we need to reverse when building result array. Alternatively, use addLast/removeLast for vector-like behavior.

Edge cases:
- All same direction: no collisions
- Alternating: multiple collisions
- All equal size opposites: all explode
- Decreasing magnitude left-movers: chain reaction

This problem tests understanding of:
1. When collisions happen (direction check)
2. How to resolve collisions (size comparison)
3. Chain reactions (while loop, not just if)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'asteroids = [5, 10, -5]. stack = [].',
      state: { stack: '[]' },
    },
    {
      step: 2,
      description: 'asteroid = 5: No collision condition. Push. stack = [5].',
      state: { asteroid: '5', stack: '[5]' },
    },
    {
      step: 3,
      description: 'asteroid = 10: 5 > 0, 10 > 0, same direction. Push. stack = [5, 10].',
      state: { asteroid: '10', stack: '[5,10]' },
    },
    {
      step: 4,
      description: 'asteroid = -5: 10 > 0, -5 < 0. Collision! 10 > |-5| = 5. -5 explodes.',
      state: { asteroid: '-5', collision: '10 vs -5', result: '10 wins' },
    },
    {
      step: 5,
      description: 'alive = false, don\'t push -5. stack = [5, 10].',
      state: { stack: '[5,10]' },
    },
    {
      step: 6,
      description: 'Return [5, 10].',
      state: { result: '[5,10]' },
    },
  ],
};
