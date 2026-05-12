import type { ProblemContent } from '../types';

export const content49: ProblemContent = {
  statement: `Given an integer array nums, find a subarray that has the largest product, and return the product.`,

  examples: [
    {
      input: 'nums = [2,3,-2,4]',
      output: '6',
      explanation: '[2,3] has the largest product = 6.',
    },
    {
      input: 'nums = [-2,0,-1]',
      output: '0',
      explanation: 'Cannot get positive product. Maximum is 0.',
    },
  ],

  constraints: [
    '1 <= nums.length <= 2 * 10^4',
    '-10 <= nums[i] <= 10',
    'The product of any prefix or suffix is guaranteed to fit in a 32-bit integer',
  ],

  hints: [
    'Unlike max sum, negative numbers can flip to become maximum (negative * negative = positive).',
    'Track both maximum AND minimum product ending at each position.',
    'When we see a negative number, max and min swap roles.',
    'maxProd[i] = max(nums[i], maxProd[i-1]*nums[i], minProd[i-1]*nums[i])',
    'minProd[i] = min(nums[i], maxProd[i-1]*nums[i], minProd[i-1]*nums[i])',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all subarrays, compute product of each.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Works but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Track max and min product ending at each position. Min can become max when multiplied by negative.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution. Modified Kadane\'s for products.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Key insight: need to track min because of negative numbers.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maxProduct(nums: list[int]) -> int:
    result = nums[0]
    max_prod = nums[0]
    min_prod = nums[0]

    for i in range(1, len(nums)):
        num = nums[i]

        # When multiplying by negative, max and min swap
        if num < 0:
            max_prod, min_prod = min_prod, max_prod

        max_prod = max(num, max_prod * num)
        min_prod = min(num, min_prod * num)

        result = max(result, max_prod)

    return result`,
      explanation: `Modified Kadane's algorithm tracking both max and min.

Why track minimum?
- A very negative number * another negative = large positive
- Example: min_prod = -10, num = -5 -> product = 50

At each step:
1. If num is negative, swap max_prod and min_prod (their roles reverse)
2. max_prod = max(start fresh at num, extend previous max)
3. min_prod = min(start fresh at num, extend previous min)
4. Update global result

The swap handles the sign flip elegantly.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `int maxProduct(vector<int>& nums) {
    int result = nums[0];
    int maxProd = nums[0];
    int minProd = nums[0];

    for (int i = 1; i < nums.size(); i++) {
        int num = nums[i];

        if (num < 0) {
            swap(maxProd, minProd);
        }

        maxProd = max(num, maxProd * num);
        minProd = min(num, minProd * num);

        result = max(result, maxProd);
    }

    return result;
}`,
      explanation: `C++ implementation using swap for negative numbers.

Alternative without swap:

int tempMax = max({num, maxProd * num, minProd * num});
int tempMin = min({num, maxProd * num, minProd * num});
maxProd = tempMax;
minProd = tempMin;

This explicitly computes all three possibilities. The swap version is more elegant but both work.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public int maxProduct(int[] nums) {
    int result = nums[0];
    int maxProd = nums[0];
    int minProd = nums[0];

    for (int i = 1; i < nums.length; i++) {
        int num = nums[i];

        if (num < 0) {
            int temp = maxProd;
            maxProd = minProd;
            minProd = temp;
        }

        maxProd = Math.max(num, maxProd * num);
        minProd = Math.min(num, minProd * num);

        result = Math.max(result, maxProd);
    }

    return result;
}`,
      explanation: `Java version with manual swap.

Special cases to consider:
1. Array with zeros: 0 resets both max and min to 0
2. All negatives: best is single largest (least negative)
3. Even number of negatives: entire array could be max

The algorithm handles all cases:
- Zero: max(0, 0*anything) = 0 (fresh start)
- Single negative: result tracks individual elements
- Even negatives: products accumulate correctly

This is a great example of extending a classic algorithm (Kadane's) to handle a twist (negatives can become positives).`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'nums = [2,3,-2,4]. result=2, maxProd=2, minProd=2.',
      state: { result: '2', maxProd: '2', minProd: '2' },
    },
    {
      step: 2,
      description: 'num=3 (positive). maxProd=max(3, 2*3)=6. minProd=min(3, 2*3)=3. result=6.',
      state: { result: '6', maxProd: '6', minProd: '3' },
    },
    {
      step: 3,
      description: 'num=-2 (negative). Swap: maxProd=3, minProd=6. Then: maxProd=max(-2, 3*-2)=-2. minProd=min(-2, 6*-2)=-12.',
      state: { result: '6', maxProd: '-2', minProd: '-12' },
    },
    {
      step: 4,
      description: 'num=4 (positive). maxProd=max(4, -2*4)=4. minProd=min(4, -12*4)=-48. result stays 6.',
      state: { result: '6', maxProd: '4', minProd: '-48' },
    },
    {
      step: 5,
      description: 'Final result = 6 from subarray [2,3].',
      state: { result: '6' },
    },
  ],
};
