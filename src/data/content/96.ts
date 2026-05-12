import type { ProblemContent } from '../types';

export const content96: ProblemContent = {
  statement: `Given the head of a singly linked list, reverse the list, and return the reversed list.`,

  examples: [
    {
      input: 'head = [1,2,3,4,5]',
      output: '[5,4,3,2,1]',
      explanation: 'Reverse the links between all nodes.',
    },
    {
      input: 'head = [1,2]',
      output: '[2,1]',
      explanation: 'Two nodes swap positions.',
    },
    {
      input: 'head = []',
      output: '[]',
      explanation: 'Empty list stays empty.',
    },
  ],

  constraints: [
    'The number of nodes in the list is in the range [0, 5000]',
    '-5000 <= Node.val <= 5000',
  ],

  hints: [
    'Use three pointers: prev, current, next.',
    'Save next, point current to prev, move forward.',
    'Iterative approach uses O(1) space.',
    'Recursive approach is elegant but uses O(n) stack space.',
    'Handle edge case of empty or single node list.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Store values in array, create new reversed list.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Wastes space unnecessarily.',
    },
    {
      name: 'Optimized',
      summary: 'Iterative in-place reversal with three pointers.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal iterative approach.',
    },
    {
      name: 'Best',
      summary: 'Recursive approach - elegant but uses stack space.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'When code clarity is prioritized.',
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

def reverseList(head: ListNode) -> ListNode:
    prev = None
    current = head

    while current:
        next_node = current.next  # Save next
        current.next = prev       # Reverse link
        prev = current            # Move prev forward
        current = next_node       # Move current forward

    return prev`,
      explanation: `Iterative three-pointer reversal.

Pointers:
- prev: previously processed node (starts None)
- current: node being processed
- next_node: saved reference to next node

Each iteration:
1. Save current.next (will be overwritten)
2. Point current.next to prev (reverse)
3. Move prev to current
4. Move current to saved next

Example: 1 -> 2 -> 3

Initial: prev=None, curr=1
Step 1: next=2, 1.next=None, prev=1, curr=2
Step 2: next=3, 2.next=1, prev=2, curr=3
Step 3: next=None, 3.next=2, prev=3, curr=None

Result: 3 -> 2 -> 1

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def reverseList(head: ListNode) -> ListNode:
    # Base case: empty list or single node
    if not head or not head.next:
        return head

    # Reverse the rest of the list
    new_head = reverseList(head.next)

    # Reverse the link
    head.next.next = head
    head.next = None

    return new_head`,
      explanation: `Recursive approach.

Base case: Empty or single node - return as is.

Recursive step:
1. Reverse the rest of the list (head.next onwards)
2. head.next is now the LAST node of reversed list
3. Point head.next.next to head (reverse the link)
4. Point head.next to None (head is now last)

Example: 1 -> 2 -> 3

Call stack:
reverseList(1) -> reverseList(2) -> reverseList(3)

Unwinding:
reverseList(3): returns 3 (base case)
reverseList(2): 2.next.next = 2 -> 3.next = 2
                2.next = None -> 2 is last
                return 3
reverseList(1): 1.next.next = 1 -> 2.next = 1
                1.next = None -> 1 is last
                return 3

Result: 3 -> 2 -> 1

Time: O(n)
Space: O(n) - call stack`,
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

ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* cur = head;

    while (cur) {
        ListNode* nextNode = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nextNode;
    }

    return prev;
}`,
      explanation: `Iterative in-place reversal with three pointers.

prev starts at nullptr (new tail). For each node, save next, redirect pointer to prev, advance both.

After the loop, prev is the new head.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode current = head;

    while (current != null) {
        ListNode nextNode = current.next;
        current.next = prev;
        prev = current;
        current = nextNode;
    }

    return prev;
}`,
      explanation: `Java iterative implementation.

This is one of the most fundamental linked list operations.
It appears as a subroutine in many problems:
- Reverse Linked List II (reverse portion)
- Palindrome Linked List (reverse second half)
- Reorder List (reverse and merge)
- Reverse Nodes in k-Group

Key insight: We only need O(1) extra pointers.
The nodes themselves are reused, just relinked.

Common mistakes:
1. Forgetting to save next before overwriting
2. Returning head instead of prev
3. Not handling empty list`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'List: 1->2->3. prev=null, curr=1.',
      state: { prev: 'null', curr: '1', list: '1->2->3' },
    },
    {
      step: 2,
      description: 'Save next=2. Set 1.next=null. Move prev=1, curr=2.',
      state: { prev: '1', curr: '2', list: 'null<-1  2->3' },
    },
    {
      step: 3,
      description: 'Save next=3. Set 2.next=1. Move prev=2, curr=3.',
      state: { prev: '2', curr: '3', list: 'null<-1<-2  3' },
    },
    {
      step: 4,
      description: 'Save next=null. Set 3.next=2. Move prev=3, curr=null.',
      state: { prev: '3', curr: 'null', list: 'null<-1<-2<-3' },
    },
    {
      step: 5,
      description: 'curr is null. Return prev=3. Reversed: 3->2->1.',
      state: { result: '3->2->1' },
    },
  ],
};
