import type { ProblemContent } from '../types';

export const content148: ProblemContent = {
  statement: `Given the head of a linked list, return the list after sorting it in ascending order. Follow up: Can you sort the linked list in O(n log n) time and O(1) memory (i.e. constant space)?`,

  examples: [
    {
      input: 'head = [4,2,1,3]',
      output: '[1,2,3,4]',
      explanation: 'Sorted linked list.',
    },
    {
      input: 'head = [-1,5,3,4,0]',
      output: '[-1,0,3,4,5]',
      explanation: 'Sorted linked list with negative values.',
    },
    {
      input: 'head = []',
      output: '[]',
      explanation: 'Empty list.',
    },
  ],

  constraints: [
    'Number of nodes in the list is in range [0, 5 * 10^4]',
    '-10^5 <= Node.val <= 10^5',
  ],

  hints: [
    'Merge sort is natural for linked lists.',
    'Use slow/fast pointers to find middle.',
    'Split list, recursively sort halves.',
    'Merge two sorted lists.',
    'For O(1) space, use bottom-up merge sort.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Convert to array, sort, rebuild list.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but uses extra space.',
    },
    {
      name: 'Optimized',
      summary: 'Top-down merge sort (recursive).',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(log n)',
      whenToUse: 'Standard solution.',
    },
    {
      name: 'Best',
      summary: 'Bottom-up merge sort (iterative).',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal constant space.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def sortList(head: ListNode) -> ListNode:
    # Base case
    if not head or not head.next:
        return head

    # Find middle using slow/fast pointers
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    # Split the list
    mid = slow.next
    slow.next = None

    # Recursively sort both halves
    left = sortList(head)
    right = sortList(mid)

    # Merge sorted halves
    return merge(left, right)

def merge(l1: ListNode, l2: ListNode) -> ListNode:
    dummy = ListNode(0)
    curr = dummy

    while l1 and l2:
        if l1.val <= l2.val:
            curr.next = l1
            l1 = l1.next
        else:
            curr.next = l2
            l2 = l2.next
        curr = curr.next

    curr.next = l1 if l1 else l2
    return dummy.next`,
      explanation: `Top-down merge sort.

Steps:
1. Base case: 0 or 1 node is already sorted
2. Find middle using slow/fast pointers
3. Split list at middle
4. Recursively sort both halves
5. Merge two sorted lists

Finding middle:
- slow moves 1 step, fast moves 2 steps
- When fast reaches end, slow is at middle
- Initialize fast=head.next to get left-middle for even length

Why merge sort for linked lists?
- No random access penalty (unlike quicksort)
- Merge is efficient with linked lists
- Natural recursive structure

Time: O(n log n)
Space: O(log n) for recursion stack`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def sortList(head: ListNode) -> ListNode:
    if not head or not head.next:
        return head

    # Get length
    length = 0
    curr = head
    while curr:
        length += 1
        curr = curr.next

    dummy = ListNode(0, head)
    size = 1  # Start with sublists of size 1

    while size < length:
        prev, curr = dummy, dummy.next

        while curr:
            # Get left sublist of size 'size'
            left = curr
            right = split(left, size)
            curr = split(right, size)

            # Merge and connect
            prev = mergeAndConnect(prev, left, right)

        size *= 2

    return dummy.next

def split(head, size):
    """Split off 'size' nodes and return the rest."""
    for _ in range(size - 1):
        if not head:
            break
        head = head.next

    if not head:
        return None

    rest = head.next
    head.next = None
    return rest

def mergeAndConnect(prev, l1, l2):
    """Merge l1 and l2, connect to prev, return new tail."""
    curr = prev

    while l1 and l2:
        if l1.val <= l2.val:
            curr.next = l1
            l1 = l1.next
        else:
            curr.next = l2
            l2 = l2.next
        curr = curr.next

    curr.next = l1 if l1 else l2

    while curr.next:
        curr = curr.next

    return curr`,
      explanation: `Bottom-up merge sort for O(1) space.

Instead of recursion (top-down), we:
1. Start with sublists of size 1
2. Merge adjacent pairs
3. Double the size, repeat

Process for size=1:
- Merge pairs: [4,2,1,3] -> [2,4], [1,3] -> [2,4,1,3]

Process for size=2:
- Merge pairs: [2,4,1,3] -> [1,2,3,4]

No recursion stack needed.

This is the optimal O(1) space solution
required by the follow-up question.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

ListNode* merge(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* cur = &dummy;
    while (l1 && l2) {
        if (l1->val <= l2->val) { cur->next = l1; l1 = l1->next; }
        else                    { cur->next = l2; l2 = l2->next; }
        cur = cur->next;
    }
    cur->next = l1 ? l1 : l2;
    return dummy.next;
}

ListNode* sortList(ListNode* head) {
    if (!head || !head->next) return head;

    ListNode* slow = head, *fast = head->next;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }

    ListNode* mid = slow->next;
    slow->next = nullptr;

    return merge(sortList(head), sortList(mid));
}`,
      explanation: `Top-down merge sort for linked lists.

Find the middle with slow/fast pointers, split, recursively sort both halves, then merge.

Time: O(n log n)
Space: O(log n) for recursion`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    public ListNode sortList(ListNode head) {
        if (head == null || head.next == null) {
            return head;
        }

        // Find middle
        ListNode slow = head, fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        ListNode mid = slow.next;
        slow.next = null;

        // Sort and merge
        ListNode left = sortList(head);
        ListNode right = sortList(mid);

        return merge(left, right);
    }

    private ListNode merge(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode curr = dummy;

        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) {
                curr.next = l1;
                l1 = l1.next;
            } else {
                curr.next = l2;
                l2 = l2.next;
            }
            curr = curr.next;
        }

        curr.next = (l1 != null) ? l1 : l2;
        return dummy.next;
    }
}`,
      explanation: `Java top-down merge sort.

This problem combines:
- Finding middle of linked list
- Merge two sorted lists
- Divide and conquer pattern

Common in interviews because it tests:
- Linked list manipulation
- Sorting algorithm knowledge
- Recursion understanding

The merge step reuses nodes (no new allocation),
making it efficient for linked lists.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'head = [4,2,1,3]. Find middle using slow/fast.',
      state: { slow: '2', fast: '3', middle: 'after 2' },
    },
    {
      step: 2,
      description: 'Split: left = [4,2], right = [1,3].',
      state: { left: '[4,2]', right: '[1,3]' },
    },
    {
      step: 3,
      description: 'Sort left [4,2]: split to [4] and [2], merge to [2,4].',
      state: { sortedLeft: '[2,4]' },
    },
    {
      step: 4,
      description: 'Sort right [1,3]: split to [1] and [3], merge to [1,3].',
      state: { sortedRight: '[1,3]' },
    },
    {
      step: 5,
      description: 'Merge [2,4] and [1,3]: [1,2,3,4].',
      state: { result: '[1,2,3,4]' },
    },
  ],
};
