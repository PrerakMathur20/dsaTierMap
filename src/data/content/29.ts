import type { ProblemContent } from '../types';

export const content29: ProblemContent = {
  statement: `Koko loves to eat bananas. There are n piles of bananas, where the i-th pile has piles[i] bananas. The guards have gone and will come back in h hours. Koko can decide her bananas-per-hour eating speed k. Each hour, she chooses a pile and eats k bananas from it. If the pile has fewer than k bananas, she eats all of them and will not eat any more during that hour. Return the minimum integer k such that she can eat all the bananas within h hours.`,

  examples: [
    {
      input: 'piles = [3,6,7,11], h = 8',
      output: '4',
      explanation: 'At speed 4: pile 3 takes 1 hour, pile 6 takes 2 hours, pile 7 takes 2 hours, pile 11 takes 3 hours. Total = 8 hours.',
    },
    {
      input: 'piles = [30,11,23,4,20], h = 5',
      output: '30',
      explanation: 'With 5 piles and only 5 hours, Koko must eat at least one pile per hour. Speed 30 works.',
    },
    {
      input: 'piles = [30,11,23,4,20], h = 6',
      output: '23',
      explanation: 'With one extra hour, she can split one pile. Speed 23 is sufficient.',
    },
  ],

  constraints: [
    '1 <= piles.length <= 10^4',
    'piles.length <= h <= 10^9',
    '1 <= piles[i] <= 10^9',
  ],

  hints: [
    'Binary search on the answer (speed k). The minimum speed is 1, maximum is max(piles).',
    'For a given speed k, calculate how many hours Koko needs to eat all bananas.',
    'Hours for one pile = ceil(pile / k) = (pile + k - 1) / k.',
    'If total hours <= h, the speed is sufficient. Try to find a smaller speed.',
    'If total hours > h, the speed is too slow. Try a larger speed.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all speeds from 1 to max(piles) and check each.',
      timeComplexity: 'O(max(piles) * n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Too slow for large inputs.',
    },
    {
      name: 'Optimized',
      summary: 'Binary search on the speed. For each candidate speed, calculate total hours needed in O(n).',
      timeComplexity: 'O(n * log(max(piles)))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Classic "binary search on answer" pattern.',
    },
    {
      name: 'Best',
      summary: 'Same binary search on answer approach. This pattern applies to many optimization problems.',
      timeComplexity: 'O(n * log(max(piles)))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard "binary search on answer" template.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def minEatingSpeed(piles: list[int], h: int) -> int:
    def canFinish(speed: int) -> bool:
        hours = 0
        for pile in piles:
            hours += (pile + speed - 1) // speed  # ceil division
        return hours <= h

    left, right = 1, max(piles)

    while left < right:
        mid = left + (right - left) // 2

        if canFinish(mid):
            right = mid  # Try smaller speed
        else:
            left = mid + 1  # Need larger speed

    return left`,
      explanation: `Binary search on the answer (eating speed).

Search space: [1, max(piles)]. Speed 1 is minimum, max(piles) guarantees finishing in n hours.

canFinish(speed) checks if Koko can eat all bananas within h hours at the given speed:
- For each pile, hours needed = ceil(pile / speed) = (pile + speed - 1) // speed
- Sum up hours for all piles and check if <= h

Binary search logic:
- If canFinish(mid) is True, we might be able to do better with a smaller speed: right = mid
- If canFinish(mid) is False, we need a larger speed: left = mid + 1

The loop finds the minimum speed where canFinish returns True.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int minEatingSpeed(vector<int>& piles, int h) {
    auto canFinish = [&](int speed) -> bool {
        long long hours = 0;
        for (int pile : piles) {
            hours += (pile + speed - 1) / speed;
        }
        return hours <= h;
    };

    int left = 1, right = *max_element(piles.begin(), piles.end());

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (canFinish(mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}`,
      explanation: `C++ implementation using a lambda for the feasibility check.

Note: we use long long for hours to avoid overflow when summing many large piles.

max_element finds the maximum pile size, which is our upper bound for the search.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int minEatingSpeed(int[] piles, int h) {
    int left = 1;
    int right = 0;
    for (int pile : piles) {
        right = Math.max(right, pile);
    }

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (canFinish(piles, mid, h)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}

private boolean canFinish(int[] piles, int speed, int h) {
    long hours = 0;
    for (int pile : piles) {
        hours += (pile + speed - 1) / speed;
    }
    return hours <= h;
}`,
      explanation: `Java version with a separate helper method.

The "binary search on answer" pattern:
1. Define the search space for the answer [min_possible, max_possible]
2. Define a feasibility function that checks if a candidate answer works
3. Binary search to find the minimum (or maximum) feasible answer

This pattern applies to many optimization problems where the answer space is monotonic.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'piles = [3,6,7,11], h = 8. left = 1, right = 11 (max pile).',
      state: { left: '1', right: '11', h: '8' },
    },
    {
      step: 2,
      description: 'mid = 6. Hours at speed 6: ceil(3/6)+ceil(6/6)+ceil(7/6)+ceil(11/6) = 1+1+2+2 = 6 <= 8. Can finish! right = 6.',
      state: { left: '1', right: '6', mid: '6', hours: '6', canFinish: 'true' },
    },
    {
      step: 3,
      description: 'mid = 3. Hours at speed 3: 1+2+3+4 = 10 > 8. Cannot finish! left = 4.',
      state: { left: '4', right: '6', mid: '3', hours: '10', canFinish: 'false' },
    },
    {
      step: 4,
      description: 'mid = 5. Hours: 1+2+2+3 = 8 <= 8. Can finish! right = 5.',
      state: { left: '4', right: '5', mid: '5', hours: '8', canFinish: 'true' },
    },
    {
      step: 5,
      description: 'mid = 4. Hours: 1+2+2+3 = 8 <= 8. Can finish! right = 4. Now left == right.',
      state: { left: '4', right: '4', mid: '4', hours: '8', canFinish: 'true' },
    },
    {
      step: 6,
      description: 'Return left = 4. Minimum eating speed is 4.',
      state: { result: '4' },
    },
  ],
};
