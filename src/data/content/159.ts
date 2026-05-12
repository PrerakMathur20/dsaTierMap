import type { ProblemContent } from '../types';

export const content159: ProblemContent = {
  statement: `Given an array of integers representing the number of pages in n books and m students, allocate books such that: Each student gets at least one book. Each book is allocated to exactly one student. Book allocation is contiguous. Allocate books such that the maximum number of pages allocated to a student is minimum. If allocation is not possible, return -1.`,

  examples: [
    {
      input: 'books = [12, 34, 67, 90], m = 2',
      output: '113',
      explanation: 'Student 1: [12,34,67]=113. Student 2: [90]=90. Max is 113.',
    },
    {
      input: 'books = [10, 20, 30, 40], m = 2',
      output: '60',
      explanation: 'Student 1: [10,20,30]=60. Student 2: [40]=40. Max is 60.',
    },
    {
      input: 'books = [10, 20, 30], m = 4',
      output: '-1',
      explanation: 'Not enough books for 4 students.',
    },
  ],

  constraints: [
    '1 <= n <= 10^5',
    '1 <= books[i] <= 10^5',
    '1 <= m <= n',
  ],

  hints: [
    'Same pattern as Painter\'s Partition.',
    'Binary search on the maximum pages.',
    'Check if m students can read within limit.',
    'Greedy allocation: give books until exceeds limit.',
    'Search range: [max(books), sum(books)].',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Try all ways to partition into m groups.',
      timeComplexity: 'O(n^m)',
      spaceComplexity: 'O(m)',
      whenToUse: 'Exponential, too slow.',
    },
    {
      name: 'Optimized',
      summary: 'Binary search on answer.',
      timeComplexity: 'O(n log(sum))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same binary search approach.',
      timeComplexity: 'O(n log(sum))',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def findPages(books: list[int], m: int) -> int:
    n = len(books)

    # Can't allocate if fewer books than students
    if n < m:
        return -1

    def canAllocate(max_pages):
        """Check if m students can read all books within max_pages each."""
        students_needed = 1
        current_pages = 0

        for pages in books:
            if current_pages + pages <= max_pages:
                current_pages += pages
            else:
                students_needed += 1
                current_pages = pages

        return students_needed <= m

    # Binary search on answer
    left = max(books)     # At least the largest book
    right = sum(books)    # At most all books to 1 student

    while left < right:
        mid = (left + right) // 2

        if canAllocate(mid):
            right = mid      # Try smaller limit
        else:
            left = mid + 1   # Need larger limit

    return left`,
      explanation: `Binary search on the answer.

Identical to Painter's Partition problem!

canAllocate(max_pages):
- Greedily assign books to students
- Each student takes books until exceeds limit
- Check if m students suffice

Search range:
- Minimum: max(books) - largest book must fit
- Maximum: sum(books) - one student reads all

Example: books=[12,34,67,90], m=2
- min=90, max=203
- mid=146: canAllocate? 12+34+67=113, 90 -> 2 students. Yes!
- mid=118: canAllocate? 12+34+67=113, 90 -> 2 students. Yes!
- Continue to find 113

Time: O(n log(sum))
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

bool canAllocate(vector<int>& books, int m, long long maxPages) {
    int students = 1;
    long long current = 0;
    for (int p : books) {
        if (current + p <= maxPages) {
            current += p;
        } else {
            students++;
            current = p;
        }
    }
    return students <= m;
}

int findPages(vector<int>& books, int m) {
    int n = books.size();
    if (n < m) return -1;

    long long left = *max_element(books.begin(), books.end());
    long long right = accumulate(books.begin(), books.end(), 0LL);

    while (left < right) {
        long long mid = left + (right - left) / 2;
        if (canAllocate(books, m, mid)) right = mid;
        else left = mid + 1;
    }

    return (int)left;
}`,
      explanation: `Binary search on the answer.

Same pattern as Painter's Partition. Binary search on maximum pages per student in [max(books), sum(books)]. Greedy check: assign books until limit is exceeded, then start new student.

Time: O(n log(sum))
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public int findPages(int[] books, int m) {
        int n = books.length;
        if (n < m) return -1;

        int left = 0, right = 0;
        for (int book : books) {
            left = Math.max(left, book);
            right += book;
        }

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (canAllocate(books, m, mid)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }

    private boolean canAllocate(int[] books, int m, int maxPages) {
        int students = 1;
        int currentPages = 0;

        for (int pages : books) {
            if (currentPages + pages <= maxPages) {
                currentPages += pages;
            } else {
                students++;
                currentPages = pages;
            }
        }

        return students <= m;
    }
}`,
      explanation: `Java implementation.

This problem is essentially:
- Minimize the maximum sum of m partitions
- Each partition must be contiguous

Same pattern appears in:
- Painter's Partition
- Split Array Largest Sum
- Capacity To Ship Packages

All use binary search on answer with
greedy verification.`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def findPages(books: list[int], m: int) -> int:
    n = len(books)
    if n < m:
        return -1

    # prefix[i] = sum of first i books
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + books[i]

    # dp[i][j] = min max pages when allocating first i books to j students
    dp = [[float('inf')] * (m + 1) for _ in range(n + 1)]
    dp[0][0] = 0

    for i in range(1, n + 1):
        for j in range(1, min(i, m) + 1):
            for k in range(j - 1, i):
                pages_j = prefix[i] - prefix[k]
                dp[i][j] = min(dp[i][j], max(dp[k][j-1], pages_j))

    return dp[n][m]`,
      explanation: `DP approach (O(n²m) time).

dp[i][j] = minimum maximum pages when first i books
           allocated to j students

For each state, try all ways to assign last student's
books, taking min of max.

This shows the problem structure but is slower
than binary search for large inputs.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'books = [12,34,67,90], m = 2. Binary search [90, 203].',
      state: { left: '90', right: '203' },
    },
    {
      step: 2,
      description: 'mid = 146. canAllocate? 12+34+67=113 <= 146, 90 -> 2 students. Yes!',
      state: { left: '90', right: '146' },
    },
    {
      step: 3,
      description: 'mid = 118. canAllocate? 12+34+67=113, 90 -> 2 students. Yes!',
      state: { left: '90', right: '118' },
    },
    {
      step: 4,
      description: 'Continue narrowing to find minimum = 113.',
      state: { result: '113' },
    },
  ],
};
