import type { ProblemContent } from '../types';

export const content156: ProblemContent = {
  statement: `We are given an array asteroids of integers representing asteroids in a row. For each asteroid, the absolute value represents its size, and the sign represents its direction (positive meaning right, negative meaning left). Each asteroid moves at the same speed. Find out the state of the asteroids after all collisions. If two asteroids meet, the smaller one will explode. If both are the same size, both will explode. Two asteroids moving in the same direction will never meet.`,

  examples: [
    {
      input: 'asteroids = [5,10,-5]',
      output: '[5,10]',
      explanation: '10 and -5 collide, 10 survives. 5 and 10 never collide.',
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
    'Use stack to track asteroids moving right.',
    'When see asteroid moving left, check collisions.',
    'Collision: right-moving (stack top) meets left-moving.',
    'Compare sizes, destroy smaller or both if equal.',
    'Left asteroid survives if no right-moving left.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Simulate step by step.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Intuitive but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Stack-based collision simulation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same stack approach. Clean implementation.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def asteroidCollision(asteroids: list[int]) -> list[int]:
    stack = []

    for asteroid in asteroids:
        # Check for collisions with left-moving asteroid
        while stack and asteroid < 0 < stack[-1]:
            # Collision between stack top (right) and current (left)
            if stack[-1] < -asteroid:
                # Stack top destroyed, continue checking
                stack.pop()
                continue
            elif stack[-1] == -asteroid:
                # Both destroyed
                stack.pop()
            # else: current asteroid destroyed
            break
        else:
            # No collision or all right-movers destroyed
            stack.append(asteroid)

    return stack`,
      explanation: `Stack-based collision simulation.

Collision happens when:
- Stack has right-moving asteroid (positive)
- Current asteroid is left-moving (negative)
- They meet: stack[-1] > 0 and asteroid < 0

Resolution:
- If |stack top| < |current|: stack top explodes, continue
- If |stack top| = |current|: both explode, break
- If |stack top| > |current|: current explodes, break

The while-else construct:
- Loop completes normally -> append asteroid
- break -> asteroid was destroyed

Example: [5, 10, -5]
- 5: stack = [5]
- 10: stack = [10] (no collision with 5)
- -5: collision! 10 > 5, -5 destroyed
- Result: [5, 10]

Time: O(n) - each asteroid pushed/popped once
Space: O(n) - stack size`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def asteroidCollision(asteroids: list[int]) -> list[int]:
    stack = []

    for asteroid in asteroids:
        alive = True

        while alive and stack and asteroid < 0 < stack[-1]:
            if stack[-1] < -asteroid:
                stack.pop()
            elif stack[-1] == -asteroid:
                stack.pop()
                alive = False
            else:
                alive = False

        if alive:
            stack.append(asteroid)

    return stack`,
      explanation: `Alternative with explicit alive flag.

Same logic but more explicit:
- alive tracks if current asteroid survives
- Set alive=False when destroyed
- Only append if still alive

This version may be clearer for some readers.

Both versions handle all cases:
1. Right-moving: just push
2. Left-moving, stack empty: push
3. Left-moving, stack has left: push (no collision)
4. Left-moving, stack has right: collision logic`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

vector<int> asteroidCollision(vector<int>& asteroids) {
    vector<int> stack;

    for (int asteroid : asteroids) {
        bool alive = true;

        while (alive && !stack.empty() && asteroid < 0 && stack.back() > 0) {
            if (stack.back() < -asteroid) {
                stack.pop_back();
            } else if (stack.back() == -asteroid) {
                stack.pop_back();
                alive = false;
            } else {
                alive = false;
            }
        }

        if (alive) stack.push_back(asteroid);
    }

    return stack;
}`,
      explanation: `Stack-based collision simulation.

Collision only occurs when a right-moving asteroid (positive, on stack) meets a left-moving one (negative, current). Compare sizes: destroy the smaller one, or both if equal. Use an alive flag to track if the current asteroid survives.

Time: O(n) — each asteroid pushed/popped at most once
Space: O(n)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int[] asteroidCollision(int[] asteroids) {
        Deque<Integer> stack = new ArrayDeque<>();

        for (int asteroid : asteroids) {
            boolean alive = true;

            while (alive && !stack.isEmpty() &&
                   asteroid < 0 && stack.peek() > 0) {
                if (stack.peek() < -asteroid) {
                    stack.pop();
                } else if (stack.peek() == -asteroid) {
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
    }
}`,
      explanation: `Java implementation.

Note the result array construction:
- Stack has asteroids in reverse order
- Pop into array from end to start

This problem combines:
- Stack for matching (like parentheses)
- Simulation of physical process
- Multiple condition handling

Common in interviews for testing:
- Stack understanding
- Edge case handling
- Clear code organization`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'asteroids = [10, 2, -5]. Process 10.',
      state: { stack: '[10]' },
    },
    {
      step: 2,
      description: 'Process 2. No collision with 10.',
      state: { stack: '[10, 2]' },
    },
    {
      step: 3,
      description: 'Process -5. Collision with 2! |-5|=5 > 2, 2 destroyed.',
      state: { stack: '[10]' },
    },
    {
      step: 4,
      description: 'Continue collision check. 10 > 5, -5 destroyed.',
      state: { stack: '[10]' },
    },
    {
      step: 5,
      description: 'Result: [10].',
      state: { result: '[10]' },
    },
  ],
};
