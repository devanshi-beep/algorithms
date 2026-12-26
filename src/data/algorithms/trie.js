export const trieAlgorithms = {
  'trie-insertion': {
    id: 'trie-insertion',
    name: 'Trie Insertion',
    shortDescription: 'Inserts a string character by character into a prefix tree, creating nodes along missing paths.',
    difficulty: 'Easy',
    categories: ['trie'],
    versionNote: '',
    introduction: {
      summary:
        'A Trie (prefix tree) stores strings by sharing common prefixes along root-to-node paths. Insertion walks down the tree one character at a time, allocating new child nodes only when a branch does not already exist, and marks the final node as the end of a valid word.',
      whatItDoes:
        'Adds a new string to the trie while reusing existing prefix nodes and flagging the terminal node as a word boundary.',
      whenToUse:
        'Use when building a dictionary that needs fast word lookup, autocomplete, spell-checking, or prefix queries over many strings with overlapping prefixes.',
    },
    pseudocode: `CREATE node structure with:
    children map/array of size ALPHABET_SIZE initialized to NULL
    isEndOfWord flag initialized to FALSE

PROCEDURE insert(root, word):
    current = root

    FOR each character ch in word:
        IF current has no child for ch:
            current.child[ch] = create new node()
        current = current.child[ch]

    current.isEndOfWord = TRUE`,
    cppCode: `#include <array>
#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct TrieNode {
    std::array<std::unique_ptr<TrieNode>, 26> children{};
    bool isEndOfWord = false;
};

class Trie {
private:
    std::unique_ptr<TrieNode> root;
    int nodeCount = 1; // Counts the root node

public:
    Trie() : root(std::make_unique<TrieNode>()) {}

    // Inserts a lowercase English word into the trie.
    void insert(const std::string& word) {
        TrieNode* current = root.get();
        for (char ch : word) {
            int idx = ch - 'a';
            if (!current->children[idx]) {
                current->children[idx] = std::make_unique<TrieNode>();
                ++nodeCount;
            }
            current = current->children[idx].get();
        }
        current->isEndOfWord = true;
    }

    int totalNodes() const {
        return nodeCount;
    }

    // Helper to display all words stored in the trie in alphabetical order.
    void collectWords(const TrieNode* node, std::string& path, std::vector<std::string>& out) const {
        if (node->isEndOfWord) {
            out.push_back(path);
        }
        for (int i = 0; i < 26; ++i) {
            if (node->children[i]) {
                path.push_back(static_cast<char>('a' + i));
                collectWords(node->children[i].get(), path, out);
                path.pop_back();
            }
        }
    }

    std::vector<std::string> getAllWords() const {
        std::vector<std::string> words;
        std::string path;
        collectWords(root.get(), path, words);
        return words;
    }
};

int main() {
    Trie trie;
    std::vector<std::string> words = {"cat", "car", "dog"};

    for (const std::string& word : words) {
        trie.insert(word);
        std::cout << "Inserted: " << word << " (total nodes: " << trie.totalNodes() << ")\\n";
    }

    std::cout << "Stored words:";
    for (const std::string& word : trie.getAllWords()) {
        std::cout << " " << word;
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(L)',
      averageTime: 'O(L)',
      worstTime: 'O(L)',
      space: 'O(L * A) per new word',
      explanation:
        'Each insertion processes the L characters of the word once, doing constant work per character with an array-backed node. In the worst case where no prefix is shared, L new nodes are allocated, each storing A child pointers (A = alphabet size).',
    },
    example: {
      input: 'Insert words ["cat", "car", "dog"] into an empty trie (root = node 0).',
      table: {
        headers: ['Word', 'Path Traversed', 'New Nodes Created', 'Terminal Flag Set', 'Total Nodes'],
        rows: [
          ['"cat"', '0 -> c(1) -> a(2) -> t(3)', '1(c), 2(a), 3(t)', 'node 3 = true', '4'],
          ['"car"', '0 -> c(1) -> a(2) -> r(4)', '4(r)', 'node 4 = true', '5'],
          ['"dog"', '0 -> d(5) -> o(6) -> g(7)', '5(d), 6(o), 7(g)', 'node 7 = true', '8'],
        ],
      },
      output: 'Trie contains 3 words ("car", "cat", "dog") across 8 total nodes (root + 7 character nodes).',
    },
  },

  'trie-search': {
    id: 'trie-search',
    name: 'Trie Search',
    shortDescription: 'Checks whether an exact word exists in a trie by following character edges and checking the end marker.',
    difficulty: 'Easy',
    categories: ['trie'],
    versionNote: '',
    introduction: {
      summary:
        'Exact word search in a trie starts at the root and follows the child edge matching each character of the query string. Reaching the end of the query is not enough on its own—the final node must also have its end-of-word marker set to distinguish a complete word from a mere prefix.',
      whatItDoes:
        'Returns true if the exact query string was inserted into the trie as a complete word, and false otherwise.',
      whenToUse:
        'Use when performing repeated dictionary lookups where lookup time should depend only on query length rather than the total number of stored words.',
    },
    pseudocode: `PROCEDURE search(root, word):
    current = root

    FOR each character ch in word:
        IF current has no child for ch:
            RETURN FALSE
        current = current.child[ch]

    RETURN current.isEndOfWord`,
    cppCode: `#include <array>
#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct TrieNode {
    std::array<std::unique_ptr<TrieNode>, 26> children{};
    bool isEndOfWord = false;
};

class Trie {
private:
    std::unique_ptr<TrieNode> root;

public:
    Trie() : root(std::make_unique<TrieNode>()) {}

    void insert(const std::string& word) {
        TrieNode* current = root.get();
        for (char ch : word) {
            int idx = ch - 'a';
            if (!current->children[idx]) {
                current->children[idx] = std::make_unique<TrieNode>();
            }
            current = current->children[idx].get();
        }
        current->isEndOfWord = true;
    }

    // Returns true only if the exact word exists and is marked as a word end.
    bool search(const std::string& word) const {
        const TrieNode* current = root.get();
        for (char ch : word) {
            int idx = ch - 'a';
            if (!current->children[idx]) {
                return false;
            }
            current = current->children[idx].get();
        }
        return current->isEndOfWord;
    }
};

int main() {
    Trie trie;
    for (const std::string& word : {"cat", "car", "cart", "dog"}) {
        trie.insert(word);
    }

    std::vector<std::string> queries = {"car", "ca", "bat", "cart"};
    for (const std::string& q : queries) {
        std::cout << "search(\\"" << q << "\\") = "
                  << (trie.search(q) ? "true" : "false") << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(L)',
      worstTime: 'O(L)',
      space: 'O(1)',
      explanation:
        'A mismatch at the first character exits immediately in O(1), while successful or deep-mismatch lookups scan up to L characters (query length). Search traverses iteratively without allocating extra memory.',
    },
    example: {
      input: 'Dictionary = ["cat", "car", "cart", "dog"]. Queries: "car", "ca", "bat", "cart".',
      table: {
        headers: ['Query', 'Path Followed', 'Stopped Because', 'isEndOfWord', 'Result'],
        rows: [
          ['"car"', 'root -> c -> a -> r', 'Reached end of query', 'true', 'true'],
          ['"ca"', 'root -> c -> a', 'Reached end of query', 'false', 'false'],
          ['"bat"', 'root (no edge "b")', 'Missing child edge', 'N/A', 'false'],
          ['"cart"', 'root -> c -> a -> r -> t', 'Reached end of query', 'true', 'true'],
        ],
      },
      output: 'search("car") = true, search("ca") = false, search("bat") = false, search("cart") = true.',
    },
  },

  'prefix-search': {
    id: 'prefix-search',
    name: 'Prefix Search (Autocomplete)',
    shortDescription: 'Checks whether any word starts with a given prefix and collects all matching words via subtree DFS.',
    difficulty: 'Easy',
    categories: ['trie'],
    versionNote: '',
    introduction: {
      summary:
        'Prefix search leverages the defining property of a trie: every word sharing a prefix lies in the exact same subtree. After stepping through the characters of the prefix to locate that subtree root, a depth-first traversal enumerates all complete words beneath it in lexicographical order.',
      whatItDoes:
        'Determines if a prefix exists in the trie and returns every stored word that begins with that prefix.',
      whenToUse:
        'Use for autocomplete suggestions, command-line tab completion, IP prefix matching, or any query filtering strings by starting characters.',
    },
    pseudocode: `PROCEDURE startsWith(root, prefix):
    node = findPrefixNode(root, prefix)
    RETURN node is not NULL

PROCEDURE findPrefixNode(root, prefix):
    current = root
    FOR each character ch in prefix:
        IF current has no child for ch:
            RETURN NULL
        current = current.child[ch]
    RETURN current

PROCEDURE collectWords(node, path, results):
    IF node.isEndOfWord is TRUE:
        append path to results
    FOR each character ch in sorted alphabet order:
        IF node.child[ch] exists:
            append ch to path
            collectWords(node.child[ch], path, results)
            remove last character from path

PROCEDURE wordsWithPrefix(root, prefix):
    node = findPrefixNode(root, prefix)
    IF node is NULL:
        RETURN empty list
    results = empty list
    path = prefix
    collectWords(node, path, results)
    RETURN results`,
    cppCode: `#include <array>
#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct TrieNode {
    std::array<std::unique_ptr<TrieNode>, 26> children{};
    bool isEndOfWord = false;
};

class Trie {
private:
    std::unique_ptr<TrieNode> root;

    const TrieNode* findPrefixNode(const std::string& prefix) const {
        const TrieNode* current = root.get();
        for (char ch : prefix) {
            int idx = ch - 'a';
            if (!current->children[idx]) {
                return nullptr;
            }
            current = current->children[idx].get();
        }
        return current;
    }

    void collectWords(const TrieNode* node, std::string& path,
                      std::vector<std::string>& results) const {
        if (node->isEndOfWord) {
            results.push_back(path);
        }
        for (int i = 0; i < 26; ++i) {
            if (node->children[i]) {
                path.push_back(static_cast<char>('a' + i));
                collectWords(node->children[i].get(), path, results);
                path.pop_back();
            }
        }
    }

public:
    Trie() : root(std::make_unique<TrieNode>()) {}

    void insert(const std::string& word) {
        TrieNode* current = root.get();
        for (char ch : word) {
            int idx = ch - 'a';
            if (!current->children[idx]) {
                current->children[idx] = std::make_unique<TrieNode>();
            }
            current = current->children[idx].get();
        }
        current->isEndOfWord = true;
    }

    bool startsWith(const std::string& prefix) const {
        return findPrefixNode(prefix) != nullptr;
    }

    std::vector<std::string> wordsWithPrefix(const std::string& prefix) const {
        const TrieNode* node = findPrefixNode(prefix);
        if (!node) {
            return {};
        }
        std::vector<std::string> results;
        std::string path = prefix;
        collectWords(node, path, results);
        return results;
    }
};

int main() {
    Trie trie;
    for (const std::string& word : {"app", "apple", "apply", "apt", "bat"}) {
        trie.insert(word);
    }

    for (const std::string& prefix : {"app", "apx"}) {
        std::cout << "startsWith(\\"" << prefix << "\\") = "
                  << (trie.startsWith(prefix) ? "true" : "false") << " -> [";
        auto matches = trie.wordsWithPrefix(prefix);
        for (size_t i = 0; i < matches.size(); ++i) {
            if (i > 0) std::cout << ", ";
            std::cout << matches[i];
        }
        std::cout << "]\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(P)',
      averageTime: 'O(P + K)',
      worstTime: 'O(P + S)',
      space: 'O(H + K)',
      explanation:
        'Finding the prefix node takes O(P) time where P is the prefix length. Checking existence alone stops there; collecting matches visits the subtree, taking O(K) proportional to total characters in matching words (at most the remaining trie size S), with recursion stack depth H.',
    },
    example: {
      input: 'Dictionary = ["app", "apple", "apply", "apt", "bat"]. Prefix queries: "app" and "apx".',
      table: {
        headers: ['Step', 'Action', 'Current Path', 'Note'],
        rows: [
          ['1', 'Traverse prefix "app"', 'root -> a -> p -> p', 'Node exists; isEnd = true -> record "app"'],
          ['2', 'DFS child "l" -> "e"', 'apple', 'isEnd = true -> record "apple"'],
          ['3', 'Backtrack, DFS child "y"', 'apply', 'isEnd = true -> record "apply"'],
          ['4', 'Traverse prefix "apx"', 'root -> a -> p (no "x")', 'Missing edge -> returns empty list'],
        ],
      },
      output: 'startsWith("app") = true -> ["app", "apple", "apply"]; startsWith("apx") = false -> [].',
    },
  },

  'trie-longest-common-prefix': {
    id: 'trie-longest-common-prefix',
    name: 'Longest Common Prefix (Trie)',
    shortDescription: 'Finds the longest prefix shared by all strings by walking the trie until branching or a word end occurs.',
    difficulty: 'Easy',
    categories: ['trie'],
    versionNote: 'Trie-Based Longest Common Prefix',
    introduction: {
      summary:
        'After inserting all strings into a trie, their shared prefix forms a single unbranched chain descending from the root. Walking downward as long as the current node has exactly one child and is not the end of any word recovers the longest common prefix cleanly.',
      whatItDoes:
        'Computes the longest starting substring shared by every string in a collection using a trie.',
      whenToUse:
        'Use when the strings are already stored in a trie or when you frequently insert/update words and want to inspect their shared prefix structure.',
    },
    pseudocode: `PROCEDURE longestCommonPrefix(words):
    IF words is empty:
        RETURN ""

    root = create empty Trie node
    FOR each word in words:
        IF word is empty:
            RETURN ""
        insert(root, word)

    prefix = ""
    current = root

    WHILE current has exactly 1 child AND current.isEndOfWord is FALSE:
        ch = the single child character of current
        append ch to prefix
        current = current.child[ch]

    RETURN prefix`,
    cppCode: `#include <array>
#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct TrieNode {
    std::array<std::unique_ptr<TrieNode>, 26> children{};
    int childCount = 0;
    bool isEndOfWord = false;
};

std::string longestCommonPrefix(const std::vector<std::string>& words) {
    if (words.empty()) {
        return "";
    }

    auto root = std::make_unique<TrieNode>();
    for (const std::string& word : words) {
        if (word.empty()) {
            return "";
        }
        TrieNode* current = root.get();
        for (char ch : word) {
            int idx = ch - 'a';
            if (!current->children[idx]) {
                current->children[idx] = std::make_unique<TrieNode>();
                ++current->childCount;
            }
            current = current->children[idx].get();
        }
        current->isEndOfWord = true;
    }

    std::string prefix;
    const TrieNode* current = root.get();

    // Stop as soon as a branch splits or a shorter word terminates.
    while (current->childCount == 1 && !current->isEndOfWord) {
        for (int i = 0; i < 26; ++i) {
            if (current->children[i]) {
                prefix.push_back(static_cast<char>('a' + i));
                current = current->children[i].get();
                break;
            }
        }
    }

    return prefix;
}

int main() {
    std::vector<std::string> words = {"flower", "flow", "flight"};
    std::cout << "Longest Common Prefix: \\"" << longestCommonPrefix(words) << "\\"\\n";

    std::vector<std::string> words2 = {"inter", "internet", "interval"};
    std::cout << "Longest Common Prefix: \\"" << longestCommonPrefix(words2) << "\\"\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(S)',
      averageTime: 'O(S)',
      worstTime: 'O(S)',
      space: 'O(S * A)',
      explanation:
        'Building the trie inserts every character across all strings once, where S is the sum of all string lengths. Walking down the unbranched chain takes at most O(min length), which is dominated by O(S).',
    },
    example: {
      input: 'words = ["flower", "flow", "flight"]',
      table: {
        headers: ['Current Node', 'childCount', 'isEndOfWord', 'Action', 'Prefix So Far'],
        rows: [
          ['root', '1 ("f")', 'false', 'Advance along "f"', '"f"'],
          ['node "f"', '1 ("l")', 'false', 'Advance along "l"', '"fl"'],
          ['node "l"', '2 ("o", "i")', 'false', 'Branch detected -> STOP', '"fl"'],
        ],
      },
      output: 'Longest Common Prefix: "fl".',
    },
  },

  'bitwise-trie': {
    id: 'bitwise-trie',
    name: 'Bitwise Trie',
    shortDescription: 'Stores fixed-width binary representations of integers from most significant bit to least significant bit.',
    difficulty: 'Medium',
    categories: ['trie'],
    versionNote: '',
    introduction: {
      summary:
        'A Bitwise Trie is a binary trie where every node has at most two children labeled 0 and 1. Non-negative integers are inserted from the most significant bit down to bit 0, giving every stored number the exact same depth and enabling fast prefix and bitwise queries.',
      whatItDoes:
        'Stores integers as fixed-length bit paths so exact membership, prefix masks, and greedy XOR queries can run in time proportional to bit width.',
      whenToUse:
        'Use when solving problems involving XOR maximization/minimization, counting pairs with XOR under a threshold, or binary prefix matching.',
    },
    pseudocode: `CONST MAX_BIT = fixed highest bit index (e.g., 30 for 32-bit signed integers)

CREATE node structure with:
    child[0], child[1] initialized to NULL
    count initialized to 0

PROCEDURE insert(root, num):
    current = root
    FOR bit FROM MAX_BIT DOWN TO 0:
        b = (num shifted right by bit) AND 1
        IF current.child[b] is NULL:
            current.child[b] = create new node()
        current = current.child[b]
        current.count = current.count + 1

PROCEDURE search(root, num):
    current = root
    FOR bit FROM MAX_BIT DOWN TO 0:
        b = (num shifted right by bit) AND 1
        IF current.child[b] is NULL OR current.child[b].count == 0:
            RETURN FALSE
        current = current.child[b]
    RETURN TRUE`,
    cppCode: `#include <array>
#include <iostream>
#include <memory>
#include <vector>

struct BitNode {
    std::array<std::unique_ptr<BitNode>, 2> children{};
    int count = 0; // Number of inserted values passing through this node
};

class BitwiseTrie {
private:
    std::unique_ptr<BitNode> root;
    int maxBit;

public:
    explicit BitwiseTrie(int bits = 31)
        : root(std::make_unique<BitNode>()), maxBit(bits - 1) {}

    void insert(int num) {
        BitNode* current = root.get();
        for (int bit = maxBit; bit >= 0; --bit) {
            int b = (num >> bit) & 1;
            if (!current->children[b]) {
                current->children[b] = std::make_unique<BitNode>();
            }
            current = current->children[b].get();
            ++current->count;
        }
    }

    bool search(int num) const {
        const BitNode* current = root.get();
        for (int bit = maxBit; bit >= 0; --bit) {
            int b = (num >> bit) & 1;
            if (!current->children[b] || current->children[b]->count == 0) {
                return false;
            }
            current = current->children[b].get();
        }
        return true;
    }

    // Removes one occurrence of num if it exists in the trie.
    bool erase(int num) {
        if (!search(num)) {
            return false;
        }
        BitNode* current = root.get();
        for (int bit = maxBit; bit >= 0; --bit) {
            int b = (num >> bit) & 1;
            current = current->children[b].get();
            --current->count;
        }
        return true;
    }
};

int main() {
    // Use 4-bit width (bits 3..0) to match small demo values.
    BitwiseTrie trie(4);
    for (int x : {5, 3, 6}) {
        trie.insert(x);
    }

    std::cout << "search(5) = " << (trie.search(5) ? "true" : "false") << "\\n";
    std::cout << "search(4) = " << (trie.search(4) ? "true" : "false") << "\\n";
    trie.erase(5);
    std::cout << "after erase(5), search(5) = " << (trie.search(5) ? "true" : "false") << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(B)',
      averageTime: 'O(B)',
      worstTime: 'O(B)',
      space: 'O(N * B)',
      explanation:
        'Each insert, search, or erase traverses from the most significant bit down to bit 0 across a fixed width B (e.g., 31 for non-negative 32-bit ints), which is O(1) for constant word size. Each of the N numbers creates at most B nodes with 2 pointers each.',
    },
    example: {
      input: '4-bit Bitwise Trie. Insert [5 (0101), 3 (0011), 6 (0110)], then search 5 (0101) and 4 (0100).',
      table: {
        headers: ['Operation', 'Binary (MSB -> LSB)', 'Path Taken', 'Outcome'],
        rows: [
          ['insert(5)', '0101', 'root -> 0 -> 1 -> 0 -> 1', 'Created 4 new nodes'],
          ['insert(3)', '0011', 'root -> 0 -> 0 -> 1 -> 1', 'Reused 0; created 3 nodes'],
          ['insert(6)', '0110', 'root -> 0 -> 1 -> 1 -> 0', 'Reused 0->1; created 2 nodes'],
          ['search(5)', '0101', 'root -> 0 -> 1 -> 0 -> 1', 'true (count > 0)'],
          ['search(4)', '0100', 'root -> 0 -> 1 -> 0 -> [no 0]', 'false (missing bit 0)'],
        ],
      },
      output: 'search(5) = true, search(4) = false.',
    },
  },

  'maximum-xor': {
    id: 'maximum-xor',
    name: 'Maximum XOR of Two Numbers',
    shortDescription: 'Greedily picks opposite bits in a bitwise trie to find the maximum XOR value between any two elements.',
    difficulty: 'Hard',
    categories: ['trie'],
    versionNote: 'Maximum XOR of Two Numbers using Bitwise Trie',
    introduction: {
      summary:
        'Because higher-order bits always outweigh the sum of all lower-order bits combined, maximizing XOR with a number x means greedily matching the opposite bit (1 - b) at every position from MSB to LSB. A bitwise trie lets us perform this greedy choice per bit in constant time per level.',
      whatItDoes:
        'Finds the pair of numbers in an array whose bitwise XOR is maximized without checking all O(n^2) pairs.',
      whenToUse:
        'Use when finding the maximum pairwise XOR in an array, querying the max XOR of a number against a dynamic set, or solving subarray max-XOR via prefix XORs.',
    },
    pseudocode: `PROCEDURE insert(root, num, MAX_BIT):
    current = root
    FOR bit FROM MAX_BIT DOWN TO 0:
        b = (num shifted right by bit) AND 1
        IF current.child[b] is NULL:
            current.child[b] = create new node()
        current = current.child[b]

PROCEDURE queryMaxXor(root, num, MAX_BIT):
    current = root
    xorValue = 0
    FOR bit FROM MAX_BIT DOWN TO 0:
        b = (num shifted right by bit) AND 1
        wanted = 1 - b
        IF current.child[wanted] exists:
            xorValue = xorValue OR (1 shifted left by bit)
            current = current.child[wanted]
        ELSE:
            current = current.child[b]
    RETURN xorValue

PROCEDURE findMaximumXOR(nums, MAX_BIT):
    IF size of nums < 2:
        RETURN 0
    root = create empty BitNode
    insert(root, nums[0], MAX_BIT)
    best = 0
    FOR i FROM 1 TO size of nums - 1:
        best = max(best, queryMaxXor(root, nums[i], MAX_BIT))
        insert(root, nums[i], MAX_BIT)
    RETURN best`,
    cppCode: `#include <algorithm>
#include <array>
#include <iostream>
#include <memory>
#include <vector>

struct BitNode {
    std::array<std::unique_ptr<BitNode>, 2> children{};
};

class MaxXorTrie {
private:
    std::unique_ptr<BitNode> root;
    int maxBit;

public:
    explicit MaxXorTrie(int bits = 31)
        : root(std::make_unique<BitNode>()), maxBit(bits - 1) {}

    void insert(int num) {
        BitNode* current = root.get();
        for (int bit = maxBit; bit >= 0; --bit) {
            int b = (num >> bit) & 1;
            if (!current->children[b]) {
                current->children[b] = std::make_unique<BitNode>();
            }
            current = current->children[b].get();
        }
    }

    // Greedily follows the opposite bit from MSB to LSB to maximize XOR.
    int maxXorWith(int num) const {
        const BitNode* current = root.get();
        int xorValue = 0;
        for (int bit = maxBit; bit >= 0; --bit) {
            int b = (num >> bit) & 1;
            int wanted = 1 - b;
            if (current->children[wanted]) {
                xorValue |= (1 << bit);
                current = current->children[wanted].get();
            } else {
                current = current->children[b].get();
            }
        }
        return xorValue;
    }
};

int findMaximumXOR(const std::vector<int>& nums) {
    if (nums.size() < 2) {
        return 0;
    }
    int maxVal = *std::max_element(nums.begin(), nums.end());
    int bits = 1;
    while ((1LL << bits) <= maxVal) {
        ++bits;
    }

    MaxXorTrie trie(bits);
    trie.insert(nums[0]);
    int best = 0;

    for (size_t i = 1; i < nums.size(); ++i) {
        best = std::max(best, trie.maxXorWith(nums[i]));
        trie.insert(nums[i]);
    }
    return best;
}

int main() {
    std::vector<int> nums = {3, 10, 5, 25, 2, 8};
    std::cout << "Maximum XOR = " << findMaximumXOR(nums) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(N * B)',
      averageTime: 'O(N * B)',
      worstTime: 'O(N * B)',
      space: 'O(N * B)',
      explanation:
        'Each of the N numbers is queried and inserted across B bit levels (at most 31 for non-negative 32-bit integers). This avoids the O(N^2) brute-force pair scan while storing at most O(N * B) binary trie nodes.',
    },
    example: {
      input: 'nums = [3, 10, 5, 25, 2, 8] (5-bit binary representation, bits 4..0).',
      table: {
        headers: ['Value (Binary)', 'Best Match in Trie', 'Pair XOR (Binary)', 'Pair XOR', 'Running Max'],
        rows: [
          ['3 (00011)', 'None (first insert)', '—', '—', '0'],
          ['10 (01010)', '3 (00011)', '01001', '9', '9'],
          ['5 (00101)', '10 (01010)', '01111', '15', '15'],
          ['25 (11001)', '5 (00101)', '11100', '28', '28'],
          ['2 (00010)', '25 (11001)', '11011', '27', '28'],
          ['8 (01000)', '25 (11001)', '10001', '17', '28'],
        ],
      },
      output: 'Maximum XOR = 28 (from pair 25 ^ 5).',
    },
  },
};
