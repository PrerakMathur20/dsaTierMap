import type { ProblemContent } from '../types';

export const content104: ProblemContent = {
  statement: `A linked list of length n is given such that each node contains an additional random pointer, which could point to any node in the list, or null. Construct a deep copy of the list. The deep copy should consist of exactly n brand new nodes, where each new node has its value set to the value of its corresponding original node. Both the next and random pointer of the new nodes should point to new nodes in the copied list such that the pointers in the original list and copied list represent the same list state.`,

  examples: [
    {
      input: 'head = [[7,null],[13,0],[11,4],[10,2],[1,0]]',
      output: '[[7,null],[13,0],[11,4],[10,2],[1,0]]',
      explanation: 'Create deep copy with same structure.',
    },
    {
      input: 'head = [[1,1],[2,1]]',
      output: '[[1,1],[2,1]]',
      explanation: 'Both nodes point to node at index 1.',
    },
  ],

  constraints: [
    '0 <= n <= 1000',
    '-10^4 <= Node.val <= 10^4',
    'random is null or pointing to a node in the linked list',
  ],

  hints: [
    'Use hash map to map original nodes to copies.',
    'First pass: create all copy nodes.',
    'Second pass: set next and random pointers.',
    'Alternative: interleave copies with originals.',
    'The interleaving approach uses O(1) extra space.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Two passes with hash map: create nodes, then link.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple and clear approach.',
    },
    {
      name: 'Optimized',
      summary: 'Interleave copies between original nodes.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'When O(1) extra space is required.',
    },
    {
      name: 'Best',
      summary: 'Hash map with single pass using recursion/getOrCreate.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Cleaner single-pass with hash map.',
    },
  ],

  solutions: [
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `class Node:
    def __init__(self, x: int, next=None, random=None):
        self.val = x
        self.next = next
        self.random = random

def copyRandomList(head: Node) -> Node:
    if not head:
        return None

    # Map from original node to copy
    old_to_new = {}

    # First pass: create all copy nodes
    current = head
    while current:
        old_to_new[current] = Node(current.val)
        current = current.next

    # Second pass: set next and random pointers
    current = head
    while current:
        copy = old_to_new[current]
        copy.next = old_to_new.get(current.next)
        copy.random = old_to_new.get(current.random)
        current = current.next

    return old_to_new[head]`,
      explanation: `Two-pass approach with hash map.

Pass 1: Create copies
- Traverse original list
- Create copy node for each
- Store mapping: original -> copy

Pass 2: Set pointers
- For each original node's copy:
  - copy.next = map[original.next]
  - copy.random = map[original.random]

Why hash map?
- Random pointers can point anywhere
- Can't copy linearly because random might point backward
- Map lets us find copy of any original node in O(1)

Using .get() handles null pointers (returns None).

Time: O(n) - two passes
Space: O(n) - hash map`,
    },
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def copyRandomList(head: Node) -> Node:
    if not head:
        return None

    # Step 1: Create interleaved copies
    # A -> A' -> B -> B' -> C -> C'
    current = head
    while current:
        copy = Node(current.val, current.next)
        current.next = copy
        current = copy.next

    # Step 2: Set random pointers for copies
    current = head
    while current:
        if current.random:
            current.next.random = current.random.next
        current = current.next.next

    # Step 3: Separate the two lists
    dummy = Node(0)
    copy_current = dummy
    current = head

    while current:
        copy = current.next
        current.next = copy.next  # Restore original
        copy_current.next = copy
        copy_current = copy
        current = current.next

    return dummy.next`,
      explanation: `Interleaving approach for O(1) extra space.

Step 1: Create interleaved list
Original: A -> B -> C
Interleaved: A -> A' -> B -> B' -> C -> C'

Step 2: Set random pointers
If A.random = C, then A'.random = C'
A'.random = A.random.next (C' is right after C)

Step 3: Separate lists
Extract copies while restoring original list

Why O(1) space?
- No hash map needed
- Copies are embedded in original list
- Position encodes the mapping

This is clever but harder to implement correctly.
The hash map approach is preferred in interviews
unless space is explicitly constrained.`,
    },
    {
      approach: 'Brute Force',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node* random;
    Node(int x) : val(x), next(nullptr), random(nullptr) {}
};

Node* copyRandomList(Node* head) {
    if (!head) return nullptr;

    unordered_map<Node*, Node*> mp;

    // First pass: create copies
    Node* cur = head;
    while (cur) {
        mp[cur] = new Node(cur->val);
        cur = cur->next;
    }

    // Second pass: set next and random
    cur = head;
    while (cur) {
        if (cur->next)   mp[cur]->next   = mp[cur->next];
        if (cur->random) mp[cur]->random = mp[cur->random];
        cur = cur->next;
    }

    return mp[head];
}`,
      explanation: `Two-pass hash map approach.

First pass creates a copy node for every original node.
Second pass wires up next and random pointers using the map.

The map enables O(1) lookup of any node's copy regardless of traversal order.

Time: O(n)
Space: O(n)`,
    },
    {
      approach: 'Best',
      language: 'Java',
      code: `public Node copyRandomList(Node head) {
    if (head == null) return null;

    Map<Node, Node> map = new HashMap<>();

    // Create copy with getOrCreate pattern
    return copyNode(head, map);
}

private Node copyNode(Node node, Map<Node, Node> map) {
    if (node == null) return null;

    if (map.containsKey(node)) {
        return map.get(node);
    }

    Node copy = new Node(node.val);
    map.put(node, copy);  // Add to map before recursing (handles cycles)

    copy.next = copyNode(node.next, map);
    copy.random = copyNode(node.random, map);

    return copy;
}`,
      explanation: `Recursive approach with memoization.

The copyNode function:
1. If node is null, return null
2. If already copied, return existing copy
3. Create copy, add to map BEFORE recursing
4. Recursively set next and random
5. Return copy

Why add to map before recursing?
- Random pointers can create "cycles" in traversal
- Adding first prevents infinite recursion

This is essentially DFS traversal of the graph
formed by next and random pointers.

Each node is visited once (memoization).

Time: O(n)
Space: O(n) - hash map + recursion stack`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'List: 7->[13,0]->[11,4]. First pass: create copies.',
      state: { map: '{7:7\', 13:13\', 11:11\'}' },
    },
    {
      step: 2,
      description: 'Second pass: set next pointers for copies.',
      state: { copies: '7\'->13\'->11\'' },
    },
    {
      step: 3,
      description: 'Node 7: random=null. 7\'.random=null.',
      state: { node: '7\'', random: 'null' },
    },
    {
      step: 4,
      description: 'Node 13: random points to 7. 13\'.random=7\'.',
      state: { node: '13\'', random: '7\'' },
    },
    {
      step: 5,
      description: 'Node 11: random points to node at index 4 (if exists).',
      state: { node: '11\'', random: 'set correctly' },
    },
    {
      step: 6,
      description: 'Return head of copy list.',
      state: { result: 'Deep copy with same structure' },
    },
  ],
};
