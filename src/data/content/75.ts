import type { ProblemContent } from '../types';

export const content75: ProblemContent = {
  statement: `You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.`,

  examples: [
    {
      input: 'lists = [[1,4,5],[1,3,4],[2,6]]',
      output: '[1,1,2,3,4,4,5,6]',
      explanation: 'Merge all sorted lists into one sorted list.',
    },
    {
      input: 'lists = []',
      output: '[]',
      explanation: 'Empty input.',
    },
    {
      input: 'lists = [[]]',
      output: '[]',
      explanation: 'Single empty list.',
    },
  ],

  constraints: [
    'k == lists.length',
    '0 <= k <= 10^4',
    '0 <= lists[i].length <= 500',
    '-10^4 <= lists[i][j] <= 10^4',
    'lists[i] is sorted in ascending order',
    'The sum of lists[i].length will not exceed 10^4',
  ],

  hints: [
    'Use min-heap to always get the smallest element among all list heads.',
    'Push all list heads initially, then repeatedly pop smallest and push its next.',
    'Divide and conquer: merge pairs of lists, reducing k by half each round.',
    'Both approaches are O(N log k) where N is total elements.',
    'Min-heap is straightforward; divide-and-conquer reuses merge two lists.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Collect all values, sort, create new list.',
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      whenToUse: 'Simple but doesn\'t leverage sorted property.',
    },
    {
      name: 'Optimized',
      summary: 'Min-heap of size k. Always pop minimum, push next element from that list.',
      timeComplexity: 'O(N log k)',
      spaceComplexity: 'O(k)',
      whenToUse: 'Efficient when k is much smaller than N.',
    },
    {
      name: 'Best',
      summary: 'Divide and conquer: pair up lists and merge, reducing k by half each round.',
      timeComplexity: 'O(N log k)',
      spaceComplexity: 'O(1) or O(log k) for recursion',
      whenToUse: 'Elegant, reuses merge two sorted lists.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `import heapq
from typing import Optional

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def mergeKLists(lists: list[Optional[ListNode]]) -> Optional[ListNode]:
    # Min-heap: (value, index, node) - index breaks ties
    heap = []

    for i, node in enumerate(lists):
        if node:
            heapq.heappush(heap, (node.val, i, node))

    dummy = ListNode()
    current = dummy

    while heap:
        val, i, node = heapq.heappop(heap)

        current.next = node
        current = current.next

        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))

    return dummy.next`,
      explanation: `Min-heap approach for k-way merge.

Heap stores (value, list_index, node):
- value: for comparison
- list_index: tie-breaker (nodes aren't comparable)
- node: actual node to add to result

Algorithm:
1. Initialize heap with head of each non-empty list
2. Pop minimum, add to result
3. If popped node has next, push it to heap
4. Repeat until heap empty

Why O(N log k)?
- Total N pop/push operations
- Each operation is O(log k) where k is max heap size
- Total: O(N log k)

Space: O(k) for heap`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `def mergeKLists(lists: list[Optional[ListNode]]) -> Optional[ListNode]:
    if not lists:
        return None

    def mergeTwoLists(l1, l2):
        dummy = ListNode()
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
        return dummy.next

    # Divide and conquer
    while len(lists) > 1:
        merged = []

        for i in range(0, len(lists), 2):
            l1 = lists[i]
            l2 = lists[i + 1] if i + 1 < len(lists) else None
            merged.append(mergeTwoLists(l1, l2))

        lists = merged

    return lists[0]`,
      explanation: `Divide and conquer approach.

Algorithm:
1. Pair up lists and merge each pair
2. After one round, k lists become k/2 lists
3. Repeat until one list remains

Why O(N log k)?
- log k rounds of merging
- Each round processes all N elements once
- Total: O(N log k)

This reuses the "merge two sorted lists" algorithm.

Visualization for 4 lists [A, B, C, D]:
Round 1: merge(A,B)=AB, merge(C,D)=CD
Round 2: merge(AB,CD)=ABCD

Space: O(1) extra if we don't count the result list (we reuse nodes).`,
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

ListNode* mergeKLists(vector<ListNode*>& lists) {
    // Min-heap: (value, node)
    auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };
    priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> heap(cmp);

    for (ListNode* node : lists) {
        if (node) heap.push(node);
    }

    ListNode dummy(0);
    ListNode* cur = &dummy;

    while (!heap.empty()) {
        ListNode* node = heap.top(); heap.pop();
        cur->next = node;
        cur = cur->next;
        if (node->next) heap.push(node->next);
    }

    return dummy.next;
}`,
      explanation: `Min-heap k-way merge.

Initialize heap with heads of all non-null lists.
Repeatedly pop the minimum node, append to result, and push its next node.

Time: O(N log k) where N is total elements, k is number of lists
Space: O(k) for the heap`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public ListNode mergeKLists(ListNode[] lists) {
    if (lists == null || lists.length == 0) return null;

    PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> a.val - b.val);

    for (ListNode node : lists) {
        if (node != null) {
            heap.offer(node);
        }
    }

    ListNode dummy = new ListNode(0);
    ListNode current = dummy;

    while (!heap.isEmpty()) {
        ListNode node = heap.poll();
        current.next = node;
        current = current.next;

        if (node.next != null) {
            heap.offer(node.next);
        }
    }

    return dummy.next;
}`,
      explanation: `Java implementation with PriorityQueue.

The comparator (a, b) -> a.val - b.val creates a min-heap by node value.

Key points:
- Filter out null lists during initialization
- Always check node.next before pushing
- Use dummy head to simplify result construction

This is a common interview problem that tests:
1. Heap usage
2. Linked list manipulation
3. Handling edge cases (empty lists)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'lists = [[1,4,5],[1,3,4],[2,6]]. Initialize heap with heads.',
      state: { heap: '[(1,0,n1), (1,1,n2), (2,2,n3)]' },
    },
    {
      step: 2,
      description: 'Pop (1,0,n1). Result: 1. Push n1.next (4).',
      state: { result: '1', heap: '[(1,1,n2), (2,2,n3), (4,0,...)]' },
    },
    {
      step: 3,
      description: 'Pop (1,1,n2). Result: 1->1. Push n2.next (3).',
      state: { result: '1->1', heap: '[(2,2,n3), (3,1,...), (4,0,...)]' },
    },
    {
      step: 4,
      description: 'Pop (2,2,n3). Result: 1->1->2. Push (6).',
      state: { result: '1->1->2' },
    },
    {
      step: 5,
      description: 'Continue: pop 3, 4, 4, 5, 6.',
      state: { result: '1->1->2->3->4->4->5->6' },
    },
    {
      step: 6,
      description: 'Heap empty. Return merged list.',
      state: { result: '[1,1,2,3,4,4,5,6]' },
    },
  ],
};
