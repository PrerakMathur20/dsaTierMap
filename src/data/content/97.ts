import type { ProblemContent } from '../types';

export const content97: ProblemContent = {
  statement: `You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.`,

  examples: [
    {
      input: 'list1 = [1,2,4], list2 = [1,3,4]',
      output: '[1,1,2,3,4,4]',
      explanation: 'Merge maintaining sorted order.',
    },
    {
      input: 'list1 = [], list2 = []',
      output: '[]',
      explanation: 'Both empty lists.',
    },
    {
      input: 'list1 = [], list2 = [0]',
      output: '[0]',
      explanation: 'One empty list.',
    },
  ],

  constraints: [
    'The number of nodes in both lists is in the range [0, 50]',
    '-100 <= Node.val <= 100',
    'Both list1 and list2 are sorted in non-decreasing order',
  ],

  hints: [
    'Use dummy head to simplify edge cases.',
    'Compare heads, append smaller to result.',
    'Advance pointer of list that provided the node.',
    'Append remaining list when one is exhausted.',
    'Both iterative and recursive solutions work.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Collect all values, sort, create new list.',
      timeComplexity: 'O((m+n) log(m+n))',
      spaceComplexity: 'O(m+n)',
      whenToUse: 'Doesn\'t leverage sorted property.',
    },
    {
      name: 'Optimized',
      summary: 'Two pointers with dummy head, merge in-place.',
      timeComplexity: 'O(m+n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal iterative approach.',
    },
    {
      name: 'Best',
      summary: 'Recursive approach - elegant, same complexity.',
      timeComplexity: 'O(m+n)',
      spaceComplexity: 'O(m+n)',
      whenToUse: 'When recursion stack is acceptable.',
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

def mergeTwoLists(list1: ListNode, list2: ListNode) -> ListNode:
    dummy = ListNode(0)
    current = dummy

    while list1 and list2:
        if list1.val <= list2.val:
            current.next = list1
            list1 = list1.next
        else:
            current.next = list2
            list2 = list2.next
        current = current.next

    # Append remaining list
    current.next = list1 if list1 else list2

    return dummy.next`,
      explanation: `Iterative merge with dummy head.

Dummy head technique:
- Create fake node at start
- Simplifies edge cases (no special handling for first node)
- Return dummy.next as actual result

Algorithm:
1. Compare heads of both lists
2. Append smaller to result, advance that list
3. Move result pointer forward
4. When one list exhausted, append entire remaining list

Why O(1) space?
- We reuse existing nodes, just relink them
- dummy is only extra node

Time: O(m + n) - visit each node once
Space: O(1) - only pointers, no new nodes`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def mergeTwoLists(list1: ListNode, list2: ListNode) -> ListNode:
    # Base cases
    if not list1:
        return list2
    if not list2:
        return list1

    # Recursive merge
    if list1.val <= list2.val:
        list1.next = mergeTwoLists(list1.next, list2)
        return list1
    else:
        list2.next = mergeTwoLists(list1, list2.next)
        return list2`,
      explanation: `Recursive merge - elegant but uses stack space.

Base cases:
- If list1 empty, return list2 (entire list)
- If list2 empty, return list1

Recursive case:
- If list1.val smaller: list1 is head of merged list
  - list1.next = merge(rest of list1, list2)
  - Return list1
- Else: list2 is head
  - list2.next = merge(list1, rest of list2)
  - Return list2

Each call makes progress by advancing one list.

Time: O(m + n)
Space: O(m + n) - recursion depth

This recursive version is cleaner but iterative is preferred
when stack space is a concern.`,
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

ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
    ListNode dummy(0);
    ListNode* cur = &dummy;

    while (list1 && list2) {
        if (list1->val <= list2->val) {
            cur->next = list1;
            list1 = list1->next;
        } else {
            cur->next = list2;
            list2 = list2->next;
        }
        cur = cur->next;
    }

    cur->next = list1 ? list1 : list2;
    return dummy.next;
}`,
      explanation: `Iterative merge with dummy head node.

Compare heads of both lists, append the smaller one to the result, advance that pointer. When one list is exhausted, append the remaining list.

Dummy head avoids special-casing the first node.

Time: O(m + n)
Space: O(1)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    ListNode dummy = new ListNode(0);
    ListNode current = dummy;

    while (list1 != null && list2 != null) {
        if (list1.val <= list2.val) {
            current.next = list1;
            list1 = list1.next;
        } else {
            current.next = list2;
            list2 = list2.next;
        }
        current = current.next;
    }

    current.next = (list1 != null) ? list1 : list2;

    return dummy.next;
}`,
      explanation: `Java iterative implementation.

This is a building block for "Merge K Sorted Lists":
- Use this to merge pairs
- Divide and conquer: merge pairs, reduce k by half
- Or use min-heap with this logic

Key properties:
- Stable merge (preserves order of equal elements)
- In-place (reuses nodes)
- Handles empty lists naturally

Common follow-ups:
- Merge K sorted lists
- Sort a linked list (merge sort uses this)
- Intersection of two lists`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'list1=[1,2,4], list2=[1,3,4]. dummy->null, curr=dummy.',
      state: { list1: '1->2->4', list2: '1->3->4' },
    },
    {
      step: 2,
      description: '1<=1. Append list1(1). curr->1. list1 advances to 2.',
      state: { merged: 'dummy->1', list1: '2->4', list2: '1->3->4' },
    },
    {
      step: 3,
      description: '2>1. Append list2(1). curr->1. list2 advances to 3.',
      state: { merged: 'dummy->1->1', list1: '2->4', list2: '3->4' },
    },
    {
      step: 4,
      description: '2<=3. Append list1(2). list1 advances to 4.',
      state: { merged: 'dummy->1->1->2', list1: '4', list2: '3->4' },
    },
    {
      step: 5,
      description: '4>3. Append list2(3). 4<=4. Append list1(4). list1=null.',
      state: { merged: 'dummy->1->1->2->3->4' },
    },
    {
      step: 6,
      description: 'list1 empty. Append remaining list2(4). Return dummy.next.',
      state: { result: '1->1->2->3->4->4' },
    },
  ],
};
