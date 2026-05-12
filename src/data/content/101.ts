import type { ProblemContent } from '../types';

export const content101: ProblemContent = {
  statement: `Given the head of a linked list, reverse the nodes of the list k at a time, and return the modified list. k is a positive integer and is less than or equal to the length of the linked list. If the number of nodes is not a multiple of k then left-out nodes, in the end, should remain as it is. You may not alter the values in the list's nodes, only nodes themselves may be changed.`,

  examples: [
    {
      input: 'head = [1,2,3,4,5], k = 2',
      output: '[2,1,4,3,5]',
      explanation: 'Reverse pairs: [1,2]->[2,1], [3,4]->[4,3], 5 remains.',
    },
    {
      input: 'head = [1,2,3,4,5], k = 3',
      output: '[3,2,1,4,5]',
      explanation: 'Reverse first 3: [1,2,3]->[3,2,1], [4,5] remains (less than k).',
    },
  ],

  constraints: [
    'The number of nodes in the list is n',
    '1 <= k <= n <= 5000',
    '0 <= Node.val <= 1000',
  ],

  hints: [
    'First count if there are k nodes to reverse.',
    'Reverse k nodes using standard reversal technique.',
    'Connect reversed group to previous group and next group.',
    'Use recursion or iteration with careful pointer management.',
    'Track group head and tail for connections.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Convert to array, reverse groups, rebuild list.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but not in-place.',
    },
    {
      name: 'Optimized',
      summary: 'Iterative reversal with careful pointer tracking.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal iterative approach.',
    },
    {
      name: 'Best',
      summary: 'Recursive approach - elegant, same time complexity.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n/k)',
      whenToUse: 'Clean recursive solution.',
    },
  ],

  solutions: [
    {
      approach: 'Best',
      language: 'Python',
      code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverseKGroup(head: ListNode, k: int) -> ListNode:
    # Count k nodes
    count = 0
    node = head
    while node and count < k:
        node = node.next
        count += 1

    # If less than k nodes, don't reverse
    if count < k:
        return head

    # Reverse k nodes
    prev, current = None, head
    for _ in range(k):
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node

    # head is now tail of reversed group
    # Connect to recursively processed rest
    head.next = reverseKGroup(current, k)

    # prev is new head of this group
    return prev`,
      explanation: `Recursive approach with three phases.

Phase 1: Count k nodes
- If less than k remaining, return head unchanged
- This handles the "leftover" case

Phase 2: Reverse exactly k nodes
- Standard iterative reversal
- After reversal:
  - prev points to new head (was kth node)
  - head points to new tail (was 1st node)
  - current points to (k+1)th node

Phase 3: Connect and recurse
- head.next = reverseKGroup(current, k)
- Recursively process remaining list
- Connect this group's tail to next group's head

Example: [1,2,3,4,5], k=2
Reverse [1,2]: prev=2, head=1, current=3
head.next = reverseKGroup(3, 2)
  Reverse [3,4]: prev=4, head=3, current=5
  head.next = reverseKGroup(5, 2)
    count=1 < 2, return 5
  Return 4 (3->5)
Return 2 (1->4->3->5)

Final: 2->1->4->3->5

Time: O(n) - each node visited twice (count + reverse)
Space: O(n/k) - recursion depth`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def reverseKGroup(head: ListNode, k: int) -> ListNode:
    dummy = ListNode(0, head)
    group_prev = dummy

    while True:
        # Check if k nodes exist
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if not kth:
                return dummy.next

        group_next = kth.next

        # Reverse the group
        prev, current = kth.next, group_prev.next
        while current != group_next:
            next_node = current.next
            current.next = prev
            prev = current
            current = next_node

        # Connect with previous part
        tmp = group_prev.next  # Original first (now last)
        group_prev.next = kth  # Connect to new first (was kth)
        group_prev = tmp       # Move group_prev to end of reversed group

    return dummy.next`,
      explanation: `Iterative approach with pointer tracking.

Key pointers:
- group_prev: node before current group
- kth: kth node of current group (will be new first)
- group_next: node after current group

Steps per group:
1. Find kth node (if doesn't exist, done)
2. Save group_next = kth.next
3. Reverse nodes from group_prev.next to kth
4. Update connections:
   - group_prev.next = kth (new head of group)
   - Old first node is now last (becomes new group_prev)

This is trickier but uses O(1) space.

The iterative solution requires careful bookkeeping
but avoids recursion overhead.`,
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

ListNode* reverseKGroup(ListNode* head, int k) {
    // Count available nodes
    int count = 0;
    ListNode* node = head;
    while (node && count < k) { node = node->next; count++; }
    if (count < k) return head;

    // Reverse k nodes
    ListNode* prev = nullptr;
    ListNode* cur = head;
    for (int i = 0; i < k; i++) {
        ListNode* nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }

    // head is now the tail of reversed group
    head->next = reverseKGroup(cur, k);
    return prev;
}`,
      explanation: `Recursive approach: count k nodes, reverse them, then recursively process the rest.

After reversing k nodes, head (originally first) is now the tail. Connect it to the result of recursing on the remainder.

If fewer than k nodes remain, return them unchanged.

Time: O(n)
Space: O(n/k) for recursion`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public ListNode reverseKGroup(ListNode head, int k) {
    // Count total nodes
    int count = 0;
    ListNode node = head;
    while (node != null) {
        count++;
        node = node.next;
    }

    ListNode dummy = new ListNode(0, head);
    ListNode groupPrev = dummy;

    while (count >= k) {
        // Reverse k nodes
        ListNode prev = null, current = groupPrev.next;
        for (int i = 0; i < k; i++) {
            ListNode next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }

        // Connect: groupPrev -> reversed group -> rest
        ListNode tail = groupPrev.next;  // Old head, now tail
        groupPrev.next = prev;           // Connect to new head
        tail.next = current;             // Connect tail to rest
        groupPrev = tail;                // Move to next group

        count -= k;
    }

    return dummy.next;
}`,
      explanation: `Java iterative with pre-counted length.

Pre-counting simplifies the main loop:
- Know exactly how many complete groups exist
- No need to check k nodes each iteration

After reversing k nodes:
- prev: new head of group
- current: first node of next group
- tail (saved groupPrev.next): new tail of group

Connection sequence:
1. groupPrev.next = prev (link to new head)
2. tail.next = current (link tail to rest)
3. groupPrev = tail (advance for next iteration)

This is a hard problem combining:
- Linked list reversal
- Careful pointer management
- Group processing`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'List: 1->2->3->4->5, k=2. Check: 2 nodes exist.',
      state: { group: '[1,2]', rest: '3->4->5' },
    },
    {
      step: 2,
      description: 'Reverse [1,2]: prev=2, head=1 (now tail), current=3.',
      state: { reversed: '2->1', current: '3' },
    },
    {
      step: 3,
      description: 'head.next = reverseKGroup(3, 2). Process [3,4].',
      state: { processing: '[3,4]' },
    },
    {
      step: 4,
      description: 'Reverse [3,4]: prev=4, head=3 (now tail), current=5.',
      state: { reversed: '4->3', current: '5' },
    },
    {
      step: 5,
      description: 'head.next = reverseKGroup(5, 2). count=1 < 2, return 5.',
      state: { leftover: '5' },
    },
    {
      step: 6,
      description: 'Connect: 3->5, return 4. Then 1->4, return 2.',
      state: { result: '2->1->4->3->5' },
    },
  ],
};
