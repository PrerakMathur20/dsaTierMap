import type { ProblemContent } from '../types';

export const content120: ProblemContent = {
  statement: `In English, we have a concept called root, which can be followed by some other word to form another longer word - let's call this word successor. For example, when the root "an" is followed by the successor word "other", we can form a new word "another". Given a dictionary consisting of many roots and a sentence consisting of words separated by spaces, replace all the successors in the sentence with the root forming it. If a successor can be replaced by more than one root, replace it with the root that has the shortest length. Return the sentence after the replacement.`,

  examples: [
    {
      input: 'dictionary = ["cat","bat","rat"], sentence = "the cattle was rattled by the battery"',
      output: '"the cat was rat by the bat"',
      explanation: 'cattle->cat, rattled->rat, battery->bat.',
    },
    {
      input: 'dictionary = ["a","b","c"], sentence = "aadsfasf absbs bbab cadsfabd"',
      output: '"a]a b c"',
      explanation: 'Each word replaced by shortest matching root.',
    },
  ],

  constraints: [
    '1 <= dictionary.length <= 1000',
    '1 <= dictionary[i].length <= 100',
    'dictionary[i] consists of only lower-case letters',
    '1 <= sentence.length <= 10^6',
    'sentence consists of only lower-case letters and spaces',
    'The number of words in sentence is in the range [1, 1000]',
    'Each word in sentence is separated by a single space',
  ],

  hints: [
    'Build trie from dictionary roots.',
    'For each word, find shortest matching prefix in trie.',
    'If no root matches, keep original word.',
    'Trie naturally gives shortest prefix first.',
    'Split sentence into words, process each, rejoin.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'For each word, check all prefixes against dictionary.',
      timeComplexity: 'O(n * m²)',
      spaceComplexity: 'O(d * k)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Trie for efficient prefix matching.',
      timeComplexity: 'O(n * m)',
      spaceComplexity: 'O(d * k)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same trie approach. O(m) per word lookup.',
      timeComplexity: 'O(n * m)',
      spaceComplexity: 'O(d * k)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

def replaceWords(dictionary: list[str], sentence: str) -> str:
    # Build trie from dictionary
    root = TrieNode()
    for word in dictionary:
        node = root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True

    def find_root(word):
        node = root
        for i, char in enumerate(word):
            if char not in node.children:
                return word  # No matching root
            node = node.children[char]
            if node.is_end:
                return word[:i + 1]  # Found shortest root
        return word  # No root (word is shorter than any root)

    words = sentence.split()
    return ' '.join(find_root(word) for word in words)`,
      explanation: `Trie-based root replacement.

Build trie:
- Insert all dictionary roots
- Mark end of each root

find_root(word):
- Walk trie character by character
- If we hit is_end=True, return prefix (shortest root)
- If trie path ends, return original word

Why trie gives shortest root?
- We traverse from beginning of word
- First is_end we hit is the shortest matching root
- No need to explicitly compare lengths

Example: "cattle" with roots ["cat", "cattle"]
Trie: c->a->t* (end) ->t->l->e* (end)
At position 2 (after "cat"), is_end=True
Return "cat" (shortest)

Time: O(n * m) where n is total chars, m is max word length
Space: O(d * k) where d is dict size, k is avg root length`,
    },
    {
      approach: 'Brute Force',
      language: 'Python',
      code: `def replaceWords(dictionary: list[str], sentence: str) -> str:
    dict_set = set(dictionary)

    def find_root(word):
        for i in range(1, len(word) + 1):
            prefix = word[:i]
            if prefix in dict_set:
                return prefix
        return word

    words = sentence.split()
    return ' '.join(find_root(word) for word in words)`,
      explanation: `Hash set approach - simpler but potentially slower.

For each word, check all prefixes from shortest to longest.
Return first prefix found in dictionary (shortest).

Time: O(n * m²) worst case
- For each word of length m
- Check up to m prefixes
- Each hash lookup is O(m) for string hashing

Space: O(d * k) for dictionary set

This works well in practice but trie is more efficient
for large dictionaries or long words.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `#include <bits/stdc++.h>
using namespace std;

struct TrieNode {
    TrieNode* ch[26] = {};
    string word;
};

void insert(TrieNode* root, const string& w) {
    TrieNode* node = root;
    for (char c : w) {
        int i = c - 'a';
        if (!node->ch[i]) node->ch[i] = new TrieNode();
        node = node->ch[i];
    }
    if (node->word.empty()) node->word = w; // keep shortest
}

string findRoot(TrieNode* root, const string& w) {
    TrieNode* node = root;
    for (char c : w) {
        int i = c - 'a';
        if (!node->ch[i]) return w;
        node = node->ch[i];
        if (!node->word.empty()) return node->word;
    }
    return w;
}

string replaceWords(vector<string>& dictionary, string sentence) {
    TrieNode* root = new TrieNode();
    for (auto& w : dictionary) insert(root, w);

    istringstream iss(sentence);
    string word, result;
    while (iss >> word) {
        if (!result.empty()) result += ' ';
        result += findRoot(root, word);
    }
    return result;
}`,
      explanation: `Trie-based root replacement.

Build a trie from the dictionary. For each word in the sentence, traverse the trie. The first node marked as a word end is the shortest matching root. If no root matches, keep the original word.

Time: O(n * m) where n is total characters, m is max word length
Space: O(d * k) for the trie`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    class TrieNode {
        TrieNode[] children = new TrieNode[26];
        String word = null;  // Store the root word here
    }

    public String replaceWords(List<String> dictionary, String sentence) {
        TrieNode root = new TrieNode();

        // Build trie
        for (String word : dictionary) {
            TrieNode node = root;
            for (char c : word.toCharArray()) {
                int idx = c - 'a';
                if (node.children[idx] == null) {
                    node.children[idx] = new TrieNode();
                }
                node = node.children[idx];
            }
            if (node.word == null) {  // Keep shortest
                node.word = word;
            }
        }

        StringBuilder result = new StringBuilder();
        String[] words = sentence.split(" ");

        for (int i = 0; i < words.length; i++) {
            if (i > 0) result.append(" ");
            result.append(findRoot(root, words[i]));
        }

        return result.toString();
    }

    private String findRoot(TrieNode root, String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) {
                return word;
            }
            node = node.children[idx];
            if (node.word != null) {
                return node.word;
            }
        }
        return word;
    }
}`,
      explanation: `Java implementation storing word at trie node.

Optimization: Store actual word at node instead of is_end flag.
- Avoids reconstructing the root string
- if (node.word == null) ensures we keep shortest if duplicates

Using StringBuilder for result:
- More efficient than string concatenation
- Especially for long sentences

This is a practical application of trie:
- Autocomplete
- Spell correction
- Text preprocessing

Real-world use: Stemming in NLP
(reducing words to their root form)`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'dict = ["cat","bat","rat"]. Build trie.',
      state: { trie: 'root->{c->a->t*, b->a->t*, r->a->t*}' },
    },
    {
      step: 2,
      description: 'sentence = "the cattle was rattled...". Process "the".',
      state: { word: 'the', trie_path: 't not in root', result: 'the' },
    },
    {
      step: 3,
      description: 'Process "cattle". c->a->t, is_end=true!',
      state: { word: 'cattle', root: 'cat', result: 'the cat' },
    },
    {
      step: 4,
      description: 'Process "was". w not in root.',
      state: { word: 'was', result: 'the cat was' },
    },
    {
      step: 5,
      description: 'Process "rattled". r->a->t, is_end=true!',
      state: { word: 'rattled', root: 'rat', result: 'the cat was rat' },
    },
    {
      step: 6,
      description: 'Continue. Final: "the cat was rat by the bat".',
      state: { result: '"the cat was rat by the bat"' },
    },
  ],
};
