import type { ProblemContent } from '../types';

export const content100: ProblemContent = {
  statement: `Given the head of a singly linked list, return true if it is a palindrome or false otherwise.`,

  examples: [
    {
      input: 'head = [1,2,2,1]',
      output: 'true',
      explanation: 'List reads same forwards and backwards.',
    },
    {
      input: 'head = [1,2]',
      output: 'false',
      explanation: '1,2 is not the same as 2,1.',
    },
  ],

  constraints: [
    'The number of nodes in the list is in the range [1, 10^5]',
    '0 <= Node.val <= 9',
  ],

  hints: [
    'Find middle of list using slow/fast pointers.',
    'Reverse second half of list.',
    'Compare first half with reversed second half.',
    'Optionally restore the list after comparison.',
    'Can also use stack or recursion (but more space).',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Copy to array, check if array is palindrome.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but uses extra space.',
    },
    {
      name: 'Optimized',
      summary: 'Find middle, reverse second half, compare.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal in-place solution.',
    },
    {
      name: 'Best',
      summary: 'Same approach. Can restore list if needed.',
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

def isPalindrome(head: ListNode) -> bool:
    if not head or not head.next:
        return True

    # Find middle (slow will be at middle)
    slow = fast = head
    while fast.next and fast.next.next:
        slow = slow.next
        fast = fast.next.next

    # Reverse second half
    second_half = reverseList(slow.next)

    # Compare first half with reversed second half
    first_half = head
    while second_half:
        if first_half.val != second_half.val:
            return False
        first_half = first_half.next
        second_half = second_half.next

    return True

def reverseList(head):
    prev = None
    while head:
        next_node = head.next
        head.next = prev
        prev = head
        head = next_node
    return prev`,
      explanation: `Three-step in-place algorithm.

Step 1: Find middle using slow/fast pointers
- slow moves 1 step, fast moves 2 steps
- When fast reaches end, slow is at middle
- For even length: slow is at end of first half
- For odd length: slow is at middle element

Step 2: Reverse second half
- Reverse from slow.next onwards
- Uses standard iterative reversal

Step 3: Compare halves
- First half: from head
- Second half: reversed portion
- Compare node by node

Example: [1,2,2,1]
After finding middle: slow at first 2
After reverse: 1->2->1  (second half reversed: 1->2 becomes 2->1... wait)

Let me reconsider:
1->2->2->1
slow at first 2, second_half starts at second 2
Reverse 2->1 becomes 1->2? No, reverse 2->1 gives 1->2
Compare: 1==1, 2==2. True!

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def isPalindrome(head: ListNode) -> bool:
    values = []

    while head:
        values.append(head.val)
        head = head.next

    return values == values[::-1]`,
      explanation: `Array-based approach.

Simple and clean:
1. Collect all values in array
2. Check if array equals its reverse

Python's list slicing makes this elegant:
- values[::-1] creates reversed copy
- values == values[::-1] checks palindrome

Trade-off:
- Very readable
- O(n) extra space
- Two passes through data (copy + compare)

For interviews, mention both approaches:
- This for simplicity
- In-place for optimal space`,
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
        ListNode* next = head->next;
        head->next = prev;
        prev = head;
        head = next;
    }
    return prev;
}

bool isPalindrome(ListNode* head) {
    if (!head || !head->next) return true;

    // Find middle
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast->next && fast->next->next) {
        slow = slow->next;
        fast = fast->next->next;
    }

    // Reverse second half
    ListNode* secondHalf = reverseList(slow->next);

    // Compare
    ListNode* first = head;
    ListNode* second = secondHalf;
    while (second) {
        if (first->val != second->val) return false;
        first = first->next;
        second = second->next;
    }

    return true;
}`,
      explanation: `Three-step in-place algorithm.

1. Find middle using slow/fast pointers.
2. Reverse the second half starting from slow->next.
3. Compare the two halves node by node.

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public boolean isPalindrome(ListNode head) {
    if (head == null || head.next == null) return true;

    // Find middle
    ListNode slow = head, fast = head;
    while (fast.next != null && fast.next.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    // Reverse second half
    ListNode secondHalf = reverse(slow.next);

    // Compare
    ListNode firstHalf = head;
    while (secondHalf != null) {
        if (firstHalf.val != secondHalf.val) {
            return false;
        }
        firstHalf = firstHalf.next;
        secondHalf = secondHalf.next;
    }

    return true;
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
      explanation: `Java implementation.

This problem combines three fundamental techniques:
1. Finding middle (slow/fast pointers)
2. Reversing linked list
3. Comparing two lists

Note on restoring the list:
If needed, reverse second half again after comparison:
- slow.next = reverse(secondHalfHead)
- This restores original structure

Interview tip:
- Ask if modifying the list is OK
- If not, either restore or use O(n) space approach

Time: O(n) - each step is linear
Space: O(1) - only pointers`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'List: 1->2->2->1. Find middle with slow/fast.',
      state: { slow: '1', fast: '1' },
    },
    {
      step: 2,
      description: 'Move: slow=2 (first), fast=2 (second). fast.next.next=null, stop.',
      state: { slow: '2 (first)', fast: '2 (second)' },
    },
    {
      step: 3,
      description: 'Reverse second half (2->1 becomes 1->2).',
      state: { secondHalf: '1->2' },
    },
    {
      step: 4,
      description: 'Compare: firstHalf=1, secondHalf=1. Equal.',
      state: { firstHalf: '1', secondHalf: '1' },
    },
    {
      step: 5,
      description: 'Compare: firstHalf=2, secondHalf=2. Equal.',
      state: { firstHalf: '2', secondHalf: '2' },
    },
    {
      step: 6,
      description: 'secondHalf is null. All matched. Return true.',
      state: { result: 'true' },
    },
  ],
};
