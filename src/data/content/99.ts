import type { ProblemContent } from '../types';

export const content99: ProblemContent = {
  statement: `Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer.`,

  examples: [
    {
      input: 'head = [3,2,0,-4], pos = 1',
      output: 'Node with value 2',
      explanation: 'Tail connects to node at index 1. Cycle starts at node 2.',
    },
    {
      input: 'head = [1,2], pos = 0',
      output: 'Node with value 1',
      explanation: 'Tail connects to node at index 0.',
    },
    {
      input: 'head = [1], pos = -1',
      output: 'null',
      explanation: 'No cycle.',
    },
  ],

  constraints: [
    'The number of nodes in the list is in the range [0, 10^4]',
    '-10^5 <= Node.val <= 10^5',
    'pos is -1 or a valid index in the linked-list',
  ],

  hints: [
    'First detect if cycle exists using Floyd\'s algorithm.',
    'If cycle exists, reset one pointer to head.',
    'Move both pointers one step at a time.',
    'They will meet at the cycle start.',
    'Mathematical proof: distance from head to cycle start = distance from meeting point to cycle start.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Use hash set to detect first repeated node.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but uses extra space.',
    },
    {
      name: 'Optimized',
      summary: 'Floyd\'s algorithm with two phases.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal O(1) space solution.',
    },
    {
      name: 'Best',
      summary: 'Same Floyd\'s algorithm. Mathematical elegance.',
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
    def __init__(self, x):
        self.val = x
        self.next = None

def detectCycle(head: ListNode) -> ListNode:
    if not head or not head.next:
        return None

    # Phase 1: Detect cycle using slow/fast pointers
    slow = fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

        if slow == fast:
            # Cycle detected
            break
    else:
        # No cycle
        return None

    # Phase 2: Find cycle start
    slow = head
    while slow != fast:
        slow = slow.next
        fast = fast.next

    return slow`,
      explanation: `Floyd's Cycle Detection Algorithm.

Phase 1: Detect cycle
- slow moves 1 step, fast moves 2 steps
- If they meet, cycle exists
- If fast reaches null, no cycle

Phase 2: Find cycle start
- Reset slow to head
- Move both at same speed (1 step)
- They meet at cycle start

Mathematical proof:
Let:
- F = distance from head to cycle start
- C = cycle length
- x = distance from cycle start to meeting point

When they meet:
- slow traveled: F + x
- fast traveled: F + x + kC (k complete cycles)
- fast = 2 * slow: F + x + kC = 2(F + x)
- Simplify: kC = F + x
- Therefore: F = kC - x

After phase 1, fast is at meeting point (x from cycle start).
Moving F steps from meeting point = kC - x steps = back to cycle start.
Moving F steps from head = reach cycle start.
So they meet at cycle start!

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def detectCycle(head: ListNode) -> ListNode:
    seen = set()
    current = head

    while current:
        if current in seen:
            return current  # First repeated node = cycle start
        seen.add(current)
        current = current.next

    return None`,
      explanation: `Hash set approach.

Track visited nodes in a set.
First node we see twice is the cycle start.

Why this works:
- We traverse from head
- The cycle start is the first node we can reach twice
- Once we enter cycle, we keep seeing same nodes

This is simpler to understand but uses O(n) space.
Floyd's algorithm is preferred when space is a concern.

Note: We store node objects, not values.
Multiple nodes might have same value.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

ListNode* detectCycle(ListNode* head) {
    if (!head || !head->next) return nullptr;

    ListNode* slow = head;
    ListNode* fast = head;

    // Phase 1: detect cycle
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            // Phase 2: find start
            slow = head;
            while (slow != fast) {
                slow = slow->next;
                fast = fast->next;
            }
            return slow;
        }
    }

    return nullptr;
}`,
      explanation: `Floyd's cycle detection algorithm.

Phase 1: slow moves 1 step, fast moves 2. If they meet, a cycle exists.
Phase 2: Reset slow to head, move both 1 step at a time. They meet at the cycle start (mathematical proof via distance equations).

Time: O(n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public ListNode detectCycle(ListNode head) {
    if (head == null || head.next == null) return null;

    ListNode slow = head, fast = head;

    // Phase 1: Find meeting point
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow == fast) {
            // Phase 2: Find cycle start
            slow = head;
            while (slow != fast) {
                slow = slow.next;
                fast = fast.next;
            }
            return slow;
        }
    }

    return null;  // No cycle
}`,
      explanation: `Java implementation combining both phases.

This is one of the most elegant algorithms in CS:
- Uses only two pointers
- O(n) time, O(1) space
- Mathematically proven correct

Applications:
- Finding duplicate in array (treat indices as pointers)
- Detecting infinite loops in state machines
- Finding start of repeated pattern

Related problems:
- Linked List Cycle (just detect, not find start)
- Find the Duplicate Number (array version)
- Happy Number (cycle in transformation)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'List: 3->2->0->-4->2 (cycle). slow=fast=3.',
      state: { slow: '3', fast: '3' },
    },
    {
      step: 2,
      description: 'slow=2, fast=0.',
      state: { slow: '2', fast: '0' },
    },
    {
      step: 3,
      description: 'slow=0, fast=2.',
      state: { slow: '0', fast: '2' },
    },
    {
      step: 4,
      description: 'slow=-4, fast=-4. They meet! Cycle detected.',
      state: { meetingPoint: '-4' },
    },
    {
      step: 5,
      description: 'Phase 2: Reset slow=head=3. Move both one step.',
      state: { slow: '3', fast: '-4' },
    },
    {
      step: 6,
      description: 'slow=2, fast=2. They meet at cycle start!',
      state: { result: 'Node 2' },
    },
  ],
};
