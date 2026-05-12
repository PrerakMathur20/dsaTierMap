import type { ProblemContent } from '../types';

export const content105: ProblemContent = {
  statement: `Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement the LRUCache class: LRUCache(int capacity) Initialize the LRU cache with positive size capacity. int get(int key) Return the value of the key if the key exists, otherwise return -1. void put(int key, int value) Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key.`,

  examples: [
    {
      input: '["LRUCache","put","put","get","put","get","put","get","get","get"]\\n[[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]',
      output: '[null,null,null,1,null,-1,null,-1,3,4]',
      explanation: 'Cache operations with capacity 2.',
    },
  ],

  constraints: [
    '1 <= capacity <= 3000',
    '0 <= key <= 10^4',
    '0 <= value <= 10^5',
    'At most 2 * 10^5 calls will be made to get and put',
  ],

  hints: [
    'Use hash map for O(1) key lookup.',
    'Use doubly linked list for O(1) ordering.',
    'Most recently used at head, least recently at tail.',
    'On access: move node to head.',
    'On eviction: remove from tail.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Array with linear search and shifting.',
      timeComplexity: 'O(n) per operation',
      spaceComplexity: 'O(capacity)',
      whenToUse: 'Too slow for practical use.',
    },
    {
      name: 'Optimized',
      summary: 'Hash map + doubly linked list for O(1) operations.',
      timeComplexity: 'O(1) per operation',
      spaceComplexity: 'O(capacity)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'OrderedDict in Python, LinkedHashMap in Java.',
      timeComplexity: 'O(1) per operation',
      spaceComplexity: 'O(capacity)',
      whenToUse: 'Using built-in data structures.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class ListNode:
    def __init__(self, key=0, val=0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = {}  # key -> node

        # Dummy head and tail for easier manipulation
        self.head = ListNode()
        self.tail = ListNode()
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
        self._remove(node)
        self._add_to_head(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            node = self.cache[key]
            node.val = value
            self._remove(node)
            self._add_to_head(node)
        else:
            if len(self.cache) >= self.capacity:
                # Evict LRU (node before tail)
                lru = self.tail.prev
                self._remove(lru)
                del self.cache[lru.key]

            node = ListNode(key, value)
            self.cache[key] = node
            self._add_to_head(node)`,
      explanation: `Hash map + doubly linked list implementation.

Data structures:
- cache: hash map from key to list node
- Doubly linked list: maintains access order
  - head.next = most recently used
  - tail.prev = least recently used

Operations:
- get(key):
  1. Look up in hash map: O(1)
  2. Move to head (remove + add): O(1)
  3. Return value

- put(key, value):
  1. If exists: update value, move to head
  2. If new and at capacity: evict LRU (tail.prev)
  3. Create node, add to head and map

Why doubly linked list?
- Need O(1) removal from middle
- Need O(1) add to front
- Singly linked can't remove node without traversal

Dummy head/tail simplifies edge cases:
- No null checks for first/last node
- Uniform insert/remove logic`,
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
      explanation: `Using Python's OrderedDict.

OrderedDict maintains insertion order and provides:
- move_to_end(key): Move key to end (or beginning)
- popitem(last=False): Remove first (oldest) item

This is essentially what we built manually!

Operations:
- get: lookup + move_to_end
- put: update + move_to_end, evict if needed

Why show both implementations?
- In interviews, often asked to implement from scratch
- Understanding the underlying structure is important
- But knowing library solutions shows practical knowledge

In production, use built-in solutions when available.`,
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
      explanation: `Hash map + doubly linked list for O(1) get and put.

Doubly linked list maintains access order: head->next is MRU, tail->prev is LRU.
Dummy head and tail simplify insertions and deletions.

get: look up in map, move node to head.
put: if exists update and move to head; else evict LRU if at capacity, create new node.

Time: O(1) per operation
Space: O(capacity)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class LRUCache {
    private int capacity;
    private Map<Integer, Node> cache;
    private Node head, tail;

    class Node {
        int key, val;
        Node prev, next;

        Node(int key, int val) {
            this.key = key;
            this.val = val;
        }
    }

    public LRUCache(int capacity) {
        this.capacity = capacity;
        this.cache = new HashMap<>();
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
            if (cache.size() >= capacity) {
                Node lru = tail.prev;
                remove(lru);
                cache.remove(lru.key);
            }
            Node node = new Node(key, value);
            cache.put(key, node);
            addToHead(node);
        }
    }
}`,
      explanation: `Java implementation with inner Node class.

Java also has LinkedHashMap with accessOrder=true:
Map<Integer, Integer> cache = new LinkedHashMap<>(capacity, 0.75f, true);

But implementing from scratch is common in interviews.

Key design decisions:
1. Store key in node (needed for eviction)
2. Dummy head/tail (simplifies null handling)
3. Map stores nodes, not just values (for O(1) removal)

This is a classic system design data structure:
- Used in caching layers
- Operating system page replacement
- Database buffer management`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'LRUCache(2). put(1,1). Cache: {1:1}. List: [1].',
      state: { cache: '{1:1}', order: '[1]' },
    },
    {
      step: 2,
      description: 'put(2,2). Cache: {1:1, 2:2}. List: [2,1] (2 is MRU).',
      state: { cache: '{1:1, 2:2}', order: '[2,1]' },
    },
    {
      step: 3,
      description: 'get(1). Returns 1. Move 1 to front. List: [1,2].',
      state: { result: '1', order: '[1,2]' },
    },
    {
      step: 4,
      description: 'put(3,3). At capacity, evict LRU (2). Cache: {1:1, 3:3}.',
      state: { cache: '{1:1, 3:3}', evicted: '2' },
    },
    {
      step: 5,
      description: 'get(2). Returns -1 (evicted).',
      state: { result: '-1' },
    },
    {
      step: 6,
      description: 'put(4,4). Evict 1. get(1)=-1, get(3)=3, get(4)=4.',
      state: { cache: '{3:3, 4:4}', results: '[-1, 3, 4]' },
    },
  ],
};
