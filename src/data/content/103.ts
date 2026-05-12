import type { ProblemContent } from '../types';

export const content103: ProblemContent = {
  statement: `Given the head of a linked list, return the list after sorting it in ascending order. Follow up: Can you sort the linked list in O(n log n) time and O(1) memory?`,

  examples: [
    {
      input: 'head = [4,2,1,3]',
      output: '[1,2,3,4]',
      explanation: 'Sort the linked list.',
    },
    {
      input: 'head = [-1,5,3,4,0]',
      output: '[-1,0,3,4,5]',
      explanation: 'Sort including negative numbers.',
    },
    {
      input: 'head = []',
      output: '[]',
      explanation: 'Empty list stays empty.',
    },
  ],

  constraints: [
    'The number of nodes in the list is in the range [0, 5 * 10^4]',
    '-10^5 <= Node.val <= 10^5',
  ],

  hints: [
    'Merge sort is ideal for linked lists.',
    'Find middle, split list in half.',
    'Recursively sort each half.',
    'Merge two sorted halves.',
    'No random access needed unlike quicksort.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Convert to array, sort, rebuild list.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but not in-place.',
    },
    {
      name: 'Optimized',
      summary: 'Merge sort with recursive split and merge.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(log n)',
      whenToUse: 'Standard merge sort for linked lists.',
    },
    {
      name: 'Best',
      summary: 'Bottom-up merge sort for O(1) space.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'When O(1) space is required.',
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
    # Base case: empty or single node
    if not head or not head.next:
        return head

    # Find middle and split
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    mid = slow.next
    slow.next = None  # Cut the list

    # Recursively sort both halves
    left = sortList(head)
    right = sortList(mid)

    # Merge sorted halves
    return merge(left, right)

def merge(l1: ListNode, l2: ListNode) -> ListNode:
    dummy = ListNode(0)
    current = dummy

    while l1 and l2:
        if l1.val <= l2.val:
            current.next = l1
            l1 = l1.next
        else:
            current.next = l2
            l2 = l2.next
        current = current.next

    current.next = l1 if l1 else l2
    return dummy.next`,
      explanation: `Top-down merge sort for linked lists.

Why merge sort for linked lists?
- No random access needed (unlike quicksort)
- Split at middle is O(n) regardless
- Merge is O(n) and doesn't need extra array

Algorithm:
1. Base case: 0 or 1 nodes - already sorted
2. Find middle using slow/fast pointers
3. Split list at middle
4. Recursively sort both halves
5. Merge sorted halves

Note on finding middle:
- fast = head.next (not head)
- This ensures left half gets the middle for odd length
- Makes split cleaner

Time: O(n log n)
- log n levels of recursion
- O(n) work per level (split + merge)

Space: O(log n) - recursion stack`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def sortList(head: ListNode) -> ListNode:
    if not head or not head.next:
        return head

    # Count nodes
    length = 0
    node = head
    while node:
        length += 1
        node = node.next

    dummy = ListNode(0, head)
    size = 1  # Current merge size

    while size < length:
        tail = dummy
        current = dummy.next

        while current:
            left = current
            right = split(left, size)
            current = split(right, size)
            tail = merge_and_attach(left, right, tail)

        size *= 2

    return dummy.next

def split(head, n):
    """Split list after n nodes, return head of second part."""
    for _ in range(n - 1):
        if not head:
            break
        head = head.next

    if not head:
        return None

    second = head.next
    head.next = None
    return second

def merge_and_attach(l1, l2, tail):
    """Merge l1 and l2, attach to tail, return new tail."""
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next

    tail.next = l1 if l1 else l2

    while tail.next:
        tail = tail.next

    return tail`,
      explanation: `Bottom-up merge sort for O(1) space.

Instead of recursion, merge iteratively:
- Start with size 1: merge pairs of single nodes
- Double size: merge pairs of 2-node lists
- Continue until size >= length

Each round:
1. Split list into chunks of size 'size'
2. Merge adjacent pairs
3. Attach to result

Helper functions:
- split(head, n): Split after n nodes
- merge_and_attach: Merge and attach to tail

This avoids recursion stack by iterating.

Time: O(n log n) - same as top-down
Space: O(1) - only pointers`,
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

    // Find middle and split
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

Find the middle with slow/fast pointers, split into two halves, recursively sort each, then merge.

Merge sort is ideal for linked lists because splitting and merging don't require random access.

Time: O(n log n)
Space: O(log n) for recursion stack`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public ListNode sortList(ListNode head) {
    if (head == null || head.next == null) return head;

    // Find middle
    ListNode slow = head, fast = head.next;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    ListNode mid = slow.next;
    slow.next = null;

    // Sort halves
    ListNode left = sortList(head);
    ListNode right = sortList(mid);

    // Merge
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
}`,
      explanation: `Java implementation of merge sort.

Merge sort is preferred over quicksort for linked lists:
1. Quicksort needs random access for efficient pivot selection
2. Merge is O(1) extra space for linked lists
3. No need to swap elements

The merge operation reuses existing nodes:
- No new nodes created
- Just relinking existing nodes

This is why linked list sort can be "in-place"
(O(1) extra space for bottom-up version).

For arrays, merge sort needs O(n) auxiliary space,
but for linked lists, we just change pointers.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'List: 4->2->1->3. Find middle and split.',
      state: { left: '4->2', right: '1->3' },
    },
    {
      step: 2,
      description: 'Sort left [4,2]. Split into [4] and [2].',
      state: { sortingLeft: '[4] and [2]' },
    },
    {
      step: 3,
      description: 'Merge [4] and [2]. Result: 2->4.',
      state: { leftSorted: '2->4' },
    },
    {
      step: 4,
      description: 'Sort right [1,3]. Split into [1] and [3].',
      state: { sortingRight: '[1] and [3]' },
    },
    {
      step: 5,
      description: 'Merge [1] and [3]. Result: 1->3.',
      state: { rightSorted: '1->3' },
    },
    {
      step: 6,
      description: 'Merge [2,4] and [1,3]. Result: 1->2->3->4.',
      state: { result: '1->2->3->4' },
    },
  ],
};
