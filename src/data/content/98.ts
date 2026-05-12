import type { ProblemContent } from '../types';

export const content98: ProblemContent = {
  statement: `Given the head of a linked list, remove the nth node from the end of the list and return its head.`,

  examples: [
    {
      input: 'head = [1,2,3,4,5], n = 2',
      output: '[1,2,3,5]',
      explanation: 'Remove 4, which is 2nd from end.',
    },
    {
      input: 'head = [1], n = 1',
      output: '[]',
      explanation: 'Remove only node.',
    },
    {
      input: 'head = [1,2], n = 1',
      output: '[1]',
      explanation: 'Remove last node.',
    },
  ],

  constraints: [
    'The number of nodes in the list is sz',
    '1 <= sz <= 30',
    '0 <= Node.val <= 100',
    '1 <= n <= sz',
  ],

  hints: [
    'Use two pointers with n gap between them.',
    'When fast reaches end, slow is at node before target.',
    'Use dummy node to handle removing first node.',
    'Alternative: two passes - count length, then remove.',
    'One-pass solution is more elegant.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Two passes: count length, then find (len-n)th node.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Simple two-pass approach.',
    },
    {
      name: 'Optimized',
      summary: 'One pass with two pointers, n nodes apart.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal one-pass solution.',
    },
    {
      name: 'Best',
      summary: 'Same two-pointer approach. One pass is optimal.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Standard solution.',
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

def removeNthFromEnd(head: ListNode, n: int) -> ListNode:
    dummy = ListNode(0, head)
    slow = fast = dummy

    # Move fast n+1 steps ahead
    for _ in range(n + 1):
        fast = fast.next

    # Move both until fast reaches end
    while fast:
        slow = slow.next
        fast = fast.next

    # Remove the node
    slow.next = slow.next.next

    return dummy.next`,
      explanation: `Two-pointer technique with dummy node.

Setup:
- dummy points to head (handles removing first node)
- slow and fast both start at dummy

Phase 1: Move fast n+1 steps ahead
- Creates gap of n+1 between slow and fast
- When fast is at end (null), slow is BEFORE target

Phase 2: Move both until fast reaches null
- Maintain the gap
- slow ends up at node BEFORE the one to remove

Remove: slow.next = slow.next.next

Why n+1 gap instead of n?
- We need slow at node BEFORE target to delete
- If gap is n, slow would be AT target (can't delete easily)

Time: O(n) - one pass
Space: O(1) - only pointers`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def removeNthFromEnd(head: ListNode, n: int) -> ListNode:
    # First pass: count length
    length = 0
    current = head
    while current:
        length += 1
        current = current.next

    # Handle removing first node
    if n == length:
        return head.next

    # Second pass: find (length - n - 1)th node
    current = head
    for _ in range(length - n - 1):
        current = current.next

    # Remove next node
    current.next = current.next.next

    return head`,
      explanation: `Two-pass approach.

Pass 1: Count total length

Pass 2: Navigate to node at position (length - n - 1)
- This is the node BEFORE the one to remove

Special case: If n == length, removing first node
- Just return head.next

The one-pass solution is preferred because:
- Single traversal
- More elegant
- Same time complexity but fewer operations

However, two-pass is sometimes easier to understand
and debug.`,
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

ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0, head);
    ListNode* slow = &dummy;
    ListNode* fast = &dummy;

    // Move fast n+1 steps ahead
    for (int i = 0; i <= n; i++) {
        fast = fast->next;
    }

    // Move both until fast is null
    while (fast) {
        slow = slow->next;
        fast = fast->next;
    }

    // Remove target node
    slow->next = slow->next->next;
    return dummy.next;
}`,
      explanation: `Two-pointer one-pass solution.

Move fast n+1 steps ahead to create a gap. Then move both pointers until fast is null. Slow is now just before the node to remove.

Dummy head handles removing the first node uniformly.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0, head);
    ListNode slow = dummy, fast = dummy;

    // Move fast n+1 steps ahead
    for (int i = 0; i <= n; i++) {
        fast = fast.next;
    }

    // Move both until fast is null
    while (fast != null) {
        slow = slow.next;
        fast = fast.next;
    }

    // Remove the node
    slow.next = slow.next.next;

    return dummy.next;
}`,
      explanation: `Java implementation.

The dummy node pattern is crucial here:
- Without it, removing first node requires special handling
- With dummy, all cases are uniform

Example: [1,2,3,4,5], n=2 (remove 4)

After moving fast n+1=3 steps:
dummy -> 1 -> 2 -> 3 -> 4 -> 5
slow                    fast

After moving both:
dummy -> 1 -> 2 -> 3 -> 4 -> 5 -> null
                   slow           fast

slow.next = 4, remove it: slow.next = 5

This technique (two pointers with gap) also appears in:
- Finding middle of linked list
- Detecting cycle start
- Finding kth element from end`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'List: 1->2->3->4->5, n=2. Add dummy. slow=fast=dummy.',
      state: { list: 'dummy->1->2->3->4->5' },
    },
    {
      step: 2,
      description: 'Move fast n+1=3 steps: dummy->1->2->3.',
      state: { slow: 'dummy', fast: '3' },
    },
    {
      step: 3,
      description: 'Move both: slow=1, fast=4.',
      state: { slow: '1', fast: '4' },
    },
    {
      step: 4,
      description: 'Move both: slow=2, fast=5.',
      state: { slow: '2', fast: '5' },
    },
    {
      step: 5,
      description: 'Move both: slow=3, fast=null. Stop.',
      state: { slow: '3', fast: 'null' },
    },
    {
      step: 6,
      description: 'slow.next is 4 (target). Set slow.next = 5. Return dummy.next.',
      state: { result: '1->2->3->5' },
    },
  ],
};
