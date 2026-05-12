import type { ProblemContent } from '../types';

export const content150: ProblemContent = {
  statement: `Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement the LRUCache class: LRUCache(int capacity) Initialize the LRU cache with positive size capacity. int get(int key) Return the value of the key if the key exists, otherwise return -1. void put(int key, int value) Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key. The functions get and put must each run in O(1) average time complexity.`,

  examples: [
    {
      input: '["LRUCache","put","put","get","put","get","put","get","get","get"]\n[[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]',
      output: '[null,null,null,1,null,-1,null,-1,3,4]',
      explanation: 'Cache operations with capacity 2. Eviction occurs when full.',
    },
  ],

  constraints: [
    '1 <= capacity <= 3000',
    '0 <= key <= 10^4',
    '0 <= value <= 10^5',
    'At most 2 * 10^5 calls will be made to get and put',
  ],

  hints: [
    'Need O(1) lookup: use hash map.',
    'Need O(1) remove/add at ends: use doubly linked list.',
    'HashMap maps key to node in linked list.',
    'Most recently used at head, least at tail.',
    'On access: move node to head. On evict: remove tail.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Array with timestamp, O(n) eviction.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(capacity)',
      whenToUse: 'Doesn\'t meet O(1) requirement.',
    },
    {
      name: 'Optimized',
      summary: 'HashMap + Doubly Linked List.',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(capacity)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Use OrderedDict (Python) or LinkedHashMap (Java).',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(capacity)',
      whenToUse: 'Language built-in solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class Node:
    def __init__(self, key=0, val=0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = {}  # key -> Node

        # Dummy head and tail for easier manipulation
        self.head = Node()
        self.tail = Node()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node):
        """Remove node from linked list."""
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_to_head(self, node):
        """Add node right after head (most recently used)."""
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1

        node = self.cache[key]
        # Move to head (mark as recently used)
        self._remove(node)
        self._add_to_head(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            # Update existing
            node = self.cache[key]
            node.val = value
            self._remove(node)
            self._add_to_head(node)
        else:
            # Add new
            node = Node(key, value)
            self.cache[key] = node
            self._add_to_head(node)

            if len(self.cache) > self.capacity:
                # Evict least recently used (tail.prev)
                lru = self.tail.prev
                self._remove(lru)
                del self.cache[lru.key]`,
      explanation: `HashMap + Doubly Linked List implementation.

Data Structures:
- HashMap: key -> Node (O(1) lookup)
- Doubly Linked List: tracks access order
  - Head: most recently used
  - Tail: least recently used

Operations:
- get(key): lookup in map, move node to head
- put(key, val): add/update node, move to head
  - If over capacity, remove tail.prev

Dummy head/tail simplify edge cases:
- No null checks for first/last element
- Consistent insertion/removal logic

Why doubly linked?
- Need to remove from middle in O(1)
- Need both prev and next pointers

Time: O(1) for both operations
Space: O(capacity)`,
    },
    {
      approach: 'Best',
      language: 'Python',
      code: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1

        # Move to end (most recently used)
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)

        self.cache[key] = value

        if len(self.cache) > self.capacity:
            # Remove first item (least recently used)
            self.cache.popitem(last=False)`,
      explanation: `OrderedDict built-in solution.

Python's OrderedDict maintains insertion order
and provides move_to_end() method.

- move_to_end(key): moves key to end (MRU)
- popitem(last=False): removes first item (LRU)

This is cleaner but:
- May not be accepted in interviews
- Shows you know the data structure exists
- Interviewers often want manual implementation

Java equivalent: LinkedHashMap with accessOrder=true`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

class LRUCache {
    struct Node {
        int key, val;
        Node* prev, *next;
        Node(int k, int v) : key(k), val(v), prev(nullptr), next(nullptr) {}
    };

    int capacity;
    unordered_map<int, Node*> cache;
    Node* head, *tail;

    void remove(Node* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }

    void addToHead(Node* node) {
        node->next = head->next;
        node->prev = head;
        head->next->prev = node;
        head->next = node;
    }

public:
    LRUCache(int cap) : capacity(cap) {
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head->next = tail;
        tail->prev = head;
    }

    int get(int key) {
        if (!cache.count(key)) return -1;
        Node* node = cache[key];
        remove(node);
        addToHead(node);
        return node->val;
    }

    void put(int key, int value) {
        if (cache.count(key)) {
            Node* node = cache[key];
            node->val = value;
            remove(node);
            addToHead(node);
        } else {
            if ((int)cache.size() >= capacity) {
                Node* lru = tail->prev;
                remove(lru);
                cache.erase(lru->key);
                delete lru;
            }
            Node* node = new Node(key, value);
            cache[key] = node;
            addToHead(node);
        }
    }
};`,
      explanation: `HashMap + doubly linked list for O(1) get and put.

Head->next is MRU, tail->prev is LRU. Dummy head and tail nodes simplify boundary conditions.

get: look up node, move to head, return value.
put: if exists update and move to head; else evict LRU if at capacity, then insert at head.

Time: O(1) per operation
Space: O(capacity)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class LRUCache {
    class Node {
        int key, val;
        Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }

    private int capacity;
    private Map<Integer, Node> cache;
    private Node head, tail;

    public LRUCache(int capacity) {
        this.capacity = capacity;
        cache = new HashMap<>();
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void addToHead(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }

    public int get(int key) {
        if (!cache.containsKey(key)) return -1;

        Node node = cache.get(key);
        remove(node);
        addToHead(node);
        return node.val;
    }

    public void put(int key, int value) {
        if (cache.containsKey(key)) {
            Node node = cache.get(key);
            node.val = value;
            remove(node);
            addToHead(node);
        } else {
            Node node = new Node(key, value);
            cache.put(key, node);
            addToHead(node);

            if (cache.size() > capacity) {
                Node lru = tail.prev;
                remove(lru);
                cache.remove(lru.key);
            }
        }
    }
}`,
      explanation: `Java implementation.

This is a classic system design building block:
- Used in operating systems for page replacement
- Used in databases for buffer management
- Used in web browsers for caching

The combination of HashMap + Doubly Linked List
is a fundamental pattern for ordered caches.

Follow-up variations:
- LFU Cache (frequency-based)
- Time-based expiration
- Thread-safe implementation`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'LRUCache(2). put(1,1). put(2,2).',
      state: { cache: '{1:1, 2:2}', order: '[2,1] (2 is MRU)' },
    },
    {
      step: 2,
      description: 'get(1) = 1. Move 1 to head.',
      state: { cache: '{1:1, 2:2}', order: '[1,2] (1 is now MRU)' },
    },
    {
      step: 3,
      description: 'put(3,3). Capacity exceeded. Evict LRU (2).',
      state: { cache: '{1:1, 3:3}', order: '[3,1]' },
    },
    {
      step: 4,
      description: 'get(2) = -1 (evicted). put(4,4). Evict LRU (1).',
      state: { cache: '{3:3, 4:4}', order: '[4,3]' },
    },
    {
      step: 5,
      description: 'get(1)=-1, get(3)=3, get(4)=4.',
      state: { results: '[-1, 3, 4]' },
    },
  ],
};
