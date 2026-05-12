import type { ProblemContent } from '../types';

export const content102: ProblemContent = {
  statement: `You are given the head of a singly linked-list. The list can be represented as: L0 → L1 → … → Ln - 1 → Ln. Reorder the list to be on the following form: L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → …. You may not modify values in the list's nodes. Only nodes themselves may be changed.`,

  examples: [
    {
      input: 'head = [1,2,3,4]',
      output: '[1,4,2,3]',
      explanation: 'Interleave first half with reversed second half.',
    },
    {
      input: 'head = [1,2,3,4,5]',
      output: '[1,5,2,4,3]',
      explanation: 'Middle element stays in place for odd length.',
    },
  ],

  constraints: [
    'The number of nodes in the list is in the range [1, 5 * 10^4]',
    '1 <= Node.val <= 1000',
  ],

  hints: [
    'Find middle of list using slow/fast pointers.',
    'Reverse second half of the list.',
    'Merge two halves by alternating nodes.',
    'Combines three fundamental linked list operations.',
    'Be careful with odd vs even length lists.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Store in array, reorder using indices.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but not in-place.',
    },
    {
      name: 'Optimized',
      summary: 'Find middle, reverse second half, merge alternating.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal in-place solution.',
    },
    {
      name: 'Best',
      summary: 'Same three-step approach. Elegant combination of techniques.',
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

def reorderList(head: ListNode) -> None:
    if not head or not head.next:
        return

    # Step 1: Find middle
    slow = fast = head
    while fast.next and fast.next.next:
        slow = slow.next
        fast = fast.next.next

    # Step 2: Reverse second half
    second = slow.next
    slow.next = None  # Cut the list
    prev = None
    while second:
        next_node = second.next
        second.next = prev
        prev = second
        second = next_node
    second = prev  # New head of reversed second half

    # Step 3: Merge alternating
    first = head
    while second:
        tmp1, tmp2 = first.next, second.next
        first.next = second
        second.next = tmp1
        first, second = tmp1, tmp2`,
      explanation: `Three-step in-place reordering.

Step 1: Find middle
- slow/fast pointer technique
- After loop, slow is at end of first half
- slow.next is start of second half

Step 2: Reverse second half
- Cut list at middle: slow.next = None
- Reverse from slow.next to end
- prev becomes head of reversed second half

Step 3: Merge alternating
- Take one from first half, one from second half
- first.next = second (link first to second)
- second.next = tmp1 (link second to next first)
- Advance both pointers

Example: [1,2,3,4,5]
After find middle: [1,2,3] and [4,5]
After reverse: [1,2,3] and [5,4]
Merge: 1->5->2->4->3

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def reorderList(head: ListNode) -> None:
    if not head:
        return

    # Store nodes in array
    nodes = []
    current = head
    while current:
        nodes.append(current)
        current = current.next

    # Reorder using two pointers
    left, right = 0, len(nodes) - 1

    while left < right:
        nodes[left].next = nodes[right]
        left += 1

        if left == right:
            break

        nodes[right].next = nodes[left]
        right -= 1

    nodes[left].next = None  # Terminate list`,
      explanation: `Array-based approach.

Store all nodes in array for random access.
Use two pointers from both ends.

Reordering pattern:
- nodes[0] -> nodes[n-1] -> nodes[1] -> nodes[n-2] -> ...

Two-pointer merge:
- left advances forward
- right advances backward
- Alternate linking: left->right, right->left

Termination:
- When left meets right (odd length) or crosses (even length)
- Set final next to None

This is cleaner but uses O(n) space.`,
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
    while (head) {
        ListNode* nxt = head->next;
        head->next = prev;
        prev = head;
        head = nxt;
    }
    return prev;
}

void reorderList(ListNode* head) {
    if (!head || !head->next) return;

    // Find middle
    ListNode* slow = head, *fast = head;
    while (fast->next && fast->next->next) {
        slow = slow->next;
        fast = fast->next->next;
    }

    // Reverse second half
    ListNode* second = reverseList(slow->next);
    slow->next = nullptr;

    // Merge alternating
    ListNode* first = head;
    while (second) {
        ListNode* tmp1 = first->next, *tmp2 = second->next;
        first->next = second;
        second->next = tmp1;
        first = tmp1;
        second = tmp2;
    }
}`,
      explanation: `Three-step in-place reorder.

1. Find middle with slow/fast pointers.
2. Reverse the second half.
3. Interleave nodes from both halves.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public void reorderList(ListNode head) {
    if (head == null || head.next == null) return;

    // Find middle
    ListNode slow = head, fast = head;
    while (fast.next != null && fast.next.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    // Reverse second half
    ListNode second = reverse(slow.next);
    slow.next = null;

    // Merge
    ListNode first = head;
    while (second != null) {
        ListNode tmp1 = first.next, tmp2 = second.next;
        first.next = second;
        second.next = tmp1;
        first = tmp1;
        second = tmp2;
    }
}

private ListNode reverse(ListNode head) {
    ListNode prev = null;
    while (head != null) {
        ListNode next = head.next;
        head.next = prev;
        prev = head;
        head = next;
    }
    return prev;
}`,
      explanation: `Java implementation with helper function.

This problem is a great interview question because it combines
three fundamental linked list operations:
1. Finding middle (slow/fast pointers)
2. Reversing a list
3. Merging two lists

Each operation is O(n) and O(1) space.
Combined: O(n) time, O(1) space.

Edge cases:
- Empty list: return
- Single node: return
- Two nodes: swap (handled naturally)
- Odd length: middle stays in place
- Even length: clean interleaving`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'List: 1->2->3->4->5. Find middle with slow/fast.',
      state: { slow: '3', fast: '5' },
    },
    {
      step: 2,
      description: 'Split: first=[1,2,3], second=[4,5]. Cut at slow.',
      state: { first: '1->2->3', second: '4->5' },
    },
    {
      step: 3,
      description: 'Reverse second half: 4->5 becomes 5->4.',
      state: { first: '1->2->3', second: '5->4' },
    },
    {
      step: 4,
      description: 'Merge: 1.next=5, 5.next=2.',
      state: { progress: '1->5->2', first: '3', second: '4' },
    },
    {
      step: 5,
      description: 'Continue: 2.next=4, 4.next=3.',
      state: { progress: '1->5->2->4->3' },
    },
    {
      step: 6,
      description: 'second=null. Done.',
      state: { result: '1->5->2->4->3' },
    },
  ],
};
