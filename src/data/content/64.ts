import type { ProblemContent } from '../types';

export const content64: ProblemContent = {
  statement: `You are given an array prices where prices[i] is the price of a given stock on the ith day. Find the maximum profit you can achieve. You may complete as many transactions as you like with the following restrictions: After you sell your stock, you cannot buy stock on the next day (i.e., cooldown one day).`,

  examples: [
    {
      input: 'prices = [1,2,3,0,2]',
      output: '3',
      explanation: 'Buy day 1, sell day 3 (profit 2). Cooldown day 4. Buy day 4, sell day 5 (profit 2). Total = 3.',
    },
    {
      input: 'prices = [1]',
      output: '0',
      explanation: 'Cannot complete any transaction with just one price.',
    },
  ],

  constraints: [
    '1 <= prices.length <= 5000',
    '0 <= prices[i] <= 1000',
  ],

  hints: [
    'State machine with three states: hold, sold, rest.',
    'hold[i] = max profit holding stock on day i',
    'sold[i] = max profit just sold on day i',
    'rest[i] = max profit resting (not holding, didn\'t sell yesterday)',
    'Transitions model the cooldown constraint.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all valid transaction sequences.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Not practical.',
    },
    {
      name: 'Optimized',
      summary: 'State machine DP with hold, sold, rest states.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same state machine. Three states capture all legal transitions.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution for cooldown constraint.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maxProfit(prices: list[int]) -> int:
    if len(prices) < 2:
        return 0

    # State machine: hold, sold, rest
    hold = float('-inf')  # Holding stock
    sold = 0               # Just sold
    rest = 0               # Resting (cooldown or never bought)

    for price in prices:
        prev_sold = sold

        # Can sell if holding
        sold = hold + price

        # Can hold if was holding OR buy from rest state
        hold = max(hold, rest - price)

        # Can rest if was resting OR cooling down from sold
        rest = max(rest, prev_sold)

    # Max profit is either just sold or resting
    return max(sold, rest)`,
      explanation: `State machine with cooldown modeled explicitly.

Three states:
- hold: Currently holding a stock
- sold: Just sold a stock today (must cooldown tomorrow)
- rest: Not holding, either cooled down or never bought

Transitions:
- sold = hold + price (sell what we're holding)
- hold = max(hold, rest - price) (keep holding, or buy from rest)
- rest = max(rest, prev_sold) (keep resting, or cooldown from sold)

Why can't buy from sold?
- If we just sold, we must rest one day before buying
- Hence buy only from rest state

prev_sold is needed because:
- rest update uses sold from previous day
- But sold is already updated in current iteration

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int maxProfit(vector<int>& prices) {
    if (prices.size() < 2) return 0;

    int hold = INT_MIN;
    int sold = 0;
    int rest = 0;

    for (int price : prices) {
        int prevSold = sold;

        sold = hold + price;
        hold = max(hold, rest - price);
        rest = max(rest, prevSold);
    }

    return max(sold, rest);
}`,
      explanation: `C++ implementation.

State transition diagram:

    rest ──buy──> hold
      ^            |
      |            sell
    cooldown       |
      |            v
    rest <────── sold

From rest: can stay in rest or buy
From hold: can stay in hold or sell
From sold: must go to rest (cooldown)

This models the constraint: after selling, must wait one day before buying.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int maxProfit(int[] prices) {
    if (prices.length < 2) return 0;

    int hold = Integer.MIN_VALUE;
    int sold = 0;
    int rest = 0;

    for (int price : prices) {
        int prevSold = sold;

        sold = hold + price;
        hold = Math.max(hold, rest - price);
        rest = Math.max(rest, prevSold);
    }

    return Math.max(sold, rest);
}`,
      explanation: `Java version.

Alternative DP formulation:
- buy[i] = max profit ending with a buy on or before day i
- sell[i] = max profit ending with a sell on or before day i

Transitions:
- buy[i] = max(buy[i-1], sell[i-2] - prices[i])
- sell[i] = max(sell[i-1], buy[i-1] + prices[i])

sell[i-2] enforces the one-day cooldown after selling.

Both formulations are equivalent; state machine is often clearer.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'prices = [1,2,3,0,2]. hold=-inf, sold=0, rest=0.',
      state: { hold: '-inf', sold: '0', rest: '0' },
    },
    {
      step: 2,
      description: 'price=1: sold=-inf+1=-inf (invalid). hold=max(-inf,0-1)=-1. rest=max(0,0)=0.',
      state: { price: '1', hold: '-1', sold: '-inf', rest: '0' },
    },
    {
      step: 3,
      description: 'price=2: sold=-1+2=1. hold=max(-1,0-2)=-1. rest=max(0,-inf)=0.',
      state: { price: '2', hold: '-1', sold: '1', rest: '0' },
    },
    {
      step: 4,
      description: 'price=3: sold=-1+3=2. hold=max(-1,0-3)=-1. rest=max(0,1)=1.',
      state: { price: '3', hold: '-1', sold: '2', rest: '1' },
    },
    {
      step: 5,
      description: 'price=0: sold=-1+0=-1. hold=max(-1,1-0)=1. rest=max(1,2)=2.',
      state: { price: '0', hold: '1', sold: '-1', rest: '2' },
    },
    {
      step: 6,
      description: 'price=2: sold=1+2=3. hold=max(1,2-2)=1. rest=max(2,-1)=2. Return max(3,2)=3.',
      state: { price: '2', sold: '3', rest: '2', result: '3' },
    },
  ],
};
