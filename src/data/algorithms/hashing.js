export const hashingAlgorithms = {
  'frequency-counting': {
    id: 'frequency-counting',
    name: 'Frequency Counting',
    shortDescription: 'Count how many times each distinct element appears using a hash map.',
    difficulty: 'Easy',
    categories: ['hashing'],
    versionNote: '',
    introduction: {
      summary:
        'Frequency counting scans a collection once and records the number of occurrences of each unique element in a hash map. Each distinct key maps directly to its running tally, turning repeated scans into a single linear pass.',
      whatItDoes:
        'It builds a dictionary mapping each distinct value from the input to the total number of times that value appears.',
      whenToUse:
        'Use it for anagram checks, finding duplicates, majority or mode queries, character histograms, and preprocessing arrays for fast count lookups.',
    },
    pseudocode: `FUNCTION countFrequencies(items):
    create empty hash map frequency

    FOR EACH value IN items:
        IF value is already in frequency:
            frequency[value] = frequency[value] + 1
        ELSE:
            frequency[value] = 1

    RETURN frequency`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <unordered_map>
#include <vector>

using namespace std;

// Counts how many times each integer appears in the array.
unordered_map<int, int> countFrequencies(const vector<int>& items) {
    unordered_map<int, int> frequency;
    frequency.reserve(items.size());

    for (int value : items) {
        frequency[value] += 1;
    }

    return frequency;
}

int main() {
    vector<int> items = {4, 2, 4, 3, 2, 4};
    unordered_map<int, int> freq = countFrequencies(items);

    // Sort keys solely for deterministic display output.
    vector<int> keys;
    keys.reserve(freq.size());
    for (const auto& entry : freq) {
        keys.push_back(entry.first);
    }
    sort(keys.begin(), keys.end());

    cout << "Frequencies:\\n";
    for (int key : keys) {
        cout << key << " -> " << freq[key] << "\\n";
    }

    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n^2)',
      space: 'O(k)',
      explanation:
        'Each of the n elements triggers one average O(1) hash map update. Extra space is O(k), where k is the number of distinct elements (at most n). Worst-case time degrades to O(n^2) only under extreme hash collisions.',
    },
    example: {
      input: 'items = [4, 2, 4, 3, 2, 4]',
      table: {
        headers: ['Step', 'Value', 'Action', 'Frequency Map'],
        rows: [
          ['1', '4', 'Insert 4 with count 1', '{4: 1}'],
          ['2', '2', 'Insert 2 with count 1', '{4: 1, 2: 1}'],
          ['3', '4', 'Increment count of 4', '{4: 2, 2: 1}'],
          ['4', '3', 'Insert 3 with count 1', '{4: 2, 2: 1, 3: 1}'],
          ['5', '2', 'Increment count of 2', '{4: 2, 2: 2, 3: 1}'],
          ['6', '4', 'Increment count of 4', '{4: 3, 2: 2, 3: 1}'],
        ],
      },
      output: '2 -> 2, 3 -> 1, 4 -> 3',
    },
  },

  'separate-chaining': {
    id: 'separate-chaining',
    name: 'Separate Chaining',
    shortDescription: 'Resolve hash collisions by storing a linked list of entries at each bucket.',
    difficulty: 'Easy',
    categories: ['hashing'],
    versionNote: '',
    introduction: {
      summary:
        'Separate chaining implements a hash table as an array of buckets, where each bucket holds a linked list (chain) of all keys that hash to that index. When two keys collide, the new key is simply appended to that bucket list instead of probing other slots.',
      whatItDoes:
        'It supports insert, search, and delete operations while handling an unlimited number of keys per bucket using linked chains.',
      whenToUse:
        'Use it when the number of keys is unpredictable, deletions are frequent, or the load factor may grow beyond 1 without resizing immediately.',
    },
    pseudocode: `STRUCT HashTable:
    capacity
    buckets: array of capacity empty linked lists

FUNCTION hashIndex(key, capacity):
    RETURN ((key MOD capacity) + capacity) MOD capacity

FUNCTION insert(table, key):
    index = hashIndex(key, table.capacity)
    IF key is not already in table.buckets[index]:
        append key to table.buckets[index]

FUNCTION search(table, key):
    index = hashIndex(key, table.capacity)
    RETURN whether key appears in table.buckets[index]

FUNCTION remove(table, key):
    index = hashIndex(key, table.capacity)
    remove key from table.buckets[index] if present`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <list>
#include <vector>

using namespace std;

class SeparateChainingHashTable {
private:
    int capacity;
    vector<list<int>> buckets;

    int hashIndex(int key) const {
        return ((key % capacity) + capacity) % capacity;
    }

public:
    explicit SeparateChainingHashTable(int size) : capacity(size), buckets(size) {}

    void insert(int key) {
        int idx = hashIndex(key);
        auto& chain = buckets[idx];
        if (find(chain.begin(), chain.end(), key) == chain.end()) {
            chain.push_back(key);
        }
    }

    bool search(int key) const {
        int idx = hashIndex(key);
        const auto& chain = buckets[idx];
        return find(chain.begin(), chain.end(), key) != chain.end();
    }

    bool remove(int key) {
        int idx = hashIndex(key);
        auto& chain = buckets[idx];
        auto it = find(chain.begin(), chain.end(), key);
        if (it == chain.end()) {
            return false;
        }
        chain.erase(it);
        return true;
    }

    void print() const {
        for (int i = 0; i < capacity; ++i) {
            cout << "Bucket " << i << ": ";
            if (buckets[i].empty()) {
                cout << "empty";
            } else {
                bool first = true;
                for (int key : buckets[i]) {
                    if (!first) cout << " -> ";
                    cout << key;
                    first = false;
                }
            }
            cout << "\\n";
        }
    }
};

int main() {
    SeparateChainingHashTable table(5);
    vector<int> keys = {12, 7, 17, 4, 9};

    for (int key : keys) {
        table.insert(key);
    }

    cout << "After insertions:\\n";
    table.print();
    cout << "Search 17: " << (table.search(17) ? "Found" : "Not Found") << "\\n";

    table.remove(7);
    cout << "After removing 7:\\n";
    table.print();

    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(1 + alpha)',
      worstTime: 'O(n)',
      space: 'O(n + m)',
      explanation:
        'With load factor alpha = n / m (n keys across m buckets), uniform hashing yields O(1 + alpha) average lookup, insertion, and deletion. If all keys collide into one bucket, traversal takes O(n).',
    },
    example: {
      input: 'capacity = 5, insert [12, 7, 17, 4, 9], search 17, remove 7',
      table: {
        headers: ['Operation', 'h(key) = key % 5', 'Bucket State'],
        rows: [
          ['insert(12)', '2', 'Bucket 2: 12'],
          ['insert(7)', '2', 'Bucket 2: 12 -> 7'],
          ['insert(17)', '2', 'Bucket 2: 12 -> 7 -> 17'],
          ['insert(4)', '4', 'Bucket 4: 4'],
          ['insert(9)', '4', 'Bucket 4: 4 -> 9'],
          ['search(17)', '2', 'Scanned 12 -> 7 -> 17 (Found)'],
          ['remove(7)', '2', 'Bucket 2: 12 -> 17'],
        ],
      },
      output: 'Buckets: 0: empty, 1: empty, 2: 12 -> 17, 3: empty, 4: 4 -> 9 | search(17) = Found',
    },
  },

  'linear-probing': {
    id: 'linear-probing',
    name: 'Linear Probing',
    shortDescription: 'Open addressing strategy that checks consecutive slots on a collision.',
    difficulty: 'Easy',
    categories: ['hashing'],
    versionNote: '',
    introduction: {
      summary:
        'Linear probing stores all keys directly inside a single fixed-size array with no linked lists. When a collision occurs at index h(key), it checks the next slot sequentially modulo the table size until an empty slot is found.',
      whatItDoes:
        'It maps colliding keys to the nearest open consecutive position and uses tombstone markers so deletions do not break future searches.',
      whenToUse:
        'Use it when cache locality and low memory overhead matter and the load factor stays comfortably below 0.7.',
    },
    pseudocode: `CONSTANTS EMPTY, OCCUPIED, DELETED

FUNCTION hashIndex(key, capacity):
    RETURN ((key MOD capacity) + capacity) MOD capacity

FUNCTION insert(table, key):
    start = hashIndex(key, table.capacity)
    firstDeleted = -1

    FOR step FROM 0 TO table.capacity - 1:
        idx = (start + step) MOD table.capacity
        IF table.state[idx] == OCCUPIED AND table.keys[idx] == key:
            RETURN true
        IF table.state[idx] == DELETED AND firstDeleted == -1:
            firstDeleted = idx
        IF table.state[idx] == EMPTY:
            target = firstDeleted IF firstDeleted != -1 ELSE idx
            table.keys[target] = key
            table.state[target] = OCCUPIED
            RETURN true

    IF firstDeleted != -1:
        table.keys[firstDeleted] = key
        table.state[firstDeleted] = OCCUPIED
        RETURN true
    RETURN false  // table is full

FUNCTION search(table, key):
    start = hashIndex(key, table.capacity)
    FOR step FROM 0 TO table.capacity - 1:
        idx = (start + step) MOD table.capacity
        IF table.state[idx] == EMPTY:
            RETURN -1
        IF table.state[idx] == OCCUPIED AND table.keys[idx] == key:
            RETURN idx
    RETURN -1

FUNCTION remove(table, key):
    idx = search(table, key)
    IF idx == -1:
        RETURN false
    table.state[idx] = DELETED
    RETURN true`,
    cppCode: `#include <iostream>
#include <vector>

using namespace std;

class LinearProbingHashTable {
private:
    enum State { EMPTY, OCCUPIED, DELETED };

    int capacity;
    vector<int> keys;
    vector<State> states;

    int hashIndex(int key) const {
        return ((key % capacity) + capacity) % capacity;
    }

public:
    explicit LinearProbingHashTable(int size)
        : capacity(size), keys(size, 0), states(size, EMPTY) {}

    bool insert(int key) {
        int start = hashIndex(key);
        int firstDeleted = -1;

        for (int step = 0; step < capacity; ++step) {
            int idx = (start + step) % capacity;
            if (states[idx] == OCCUPIED && keys[idx] == key) {
                return true;  // key already exists
            }
            if (states[idx] == DELETED && firstDeleted == -1) {
                firstDeleted = idx;
            }
            if (states[idx] == EMPTY) {
                int target = (firstDeleted != -1) ? firstDeleted : idx;
                keys[target] = key;
                states[target] = OCCUPIED;
                return true;
            }
        }

        if (firstDeleted != -1) {
            keys[firstDeleted] = key;
            states[firstDeleted] = OCCUPIED;
            return true;
        }
        return false;  // table is full
    }

    int search(int key) const {
        int start = hashIndex(key);
        for (int step = 0; step < capacity; ++step) {
            int idx = (start + step) % capacity;
            if (states[idx] == EMPTY) {
                return -1;
            }
            if (states[idx] == OCCUPIED && keys[idx] == key) {
                return idx;
            }
        }
        return -1;
    }

    bool remove(int key) {
        int idx = search(key);
        if (idx == -1) {
            return false;
        }
        states[idx] = DELETED;
        return true;
    }

    void print() const {
        for (int i = 0; i < capacity; ++i) {
            cout << "[" << i << "]: ";
            if (states[i] == EMPTY) {
                cout << "EMPTY";
            } else if (states[i] == DELETED) {
                cout << "DELETED";
            } else {
                cout << keys[i];
            }
            cout << "\\n";
        }
    }
};

int main() {
    LinearProbingHashTable table(7);
    vector<int> values = {10, 17, 24, 5, 12};

    for (int v : values) {
        table.insert(v);
    }

    cout << "Table after insertions:\\n";
    table.print();
    cout << "Search 24 -> index " << table.search(24) << "\\n";

    table.remove(17);
    cout << "After removing 17, search 24 -> index " << table.search(24) << "\\n";

    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(1 / (1 - alpha))',
      worstTime: 'O(n)',
      space: 'O(m)',
      explanation:
        'Memory is strictly O(m) for a table of size m. At moderate load factor alpha, probing is very fast and cache-friendly, but primary clustering causes probe chains to lengthen sharply as alpha approaches 1.',
    },
    example: {
      input: 'capacity = 7, insert [10, 17, 24, 5, 12]',
      table: {
        headers: ['Key', 'h(key) = key % 7', 'Probe Sequence', 'Placed Slot'],
        rows: [
          ['10', '3', '3 (empty)', '3'],
          ['17', '3', '3 (occ), 4 (empty)', '4'],
          ['24', '3', '3 (occ), 4 (occ), 5 (empty)', '5'],
          ['5', '5', '5 (occ), 6 (empty)', '6'],
          ['12', '5', '5 (occ), 6 (occ), 0 (empty)', '0'],
        ],
      },
      output: '[0]: 12, [1]: EMPTY, [2]: EMPTY, [3]: 10, [4]: 17, [5]: 24, [6]: 5',
    },
  },

  'quadratic-probing': {
    id: 'quadratic-probing',
    name: 'Quadratic Probing',
    shortDescription: 'Open addressing that jumps by squared offsets to reduce primary clustering.',
    difficulty: 'Medium',
    categories: ['hashing'],
    versionNote: '',
    introduction: {
      summary:
        'Quadratic probing resolves collisions by adding squared step offsets (i^2) to the base hash index: (h(key) + i^2) mod m. Compared to linear probing, it spreads colliding keys farther apart and avoids long contiguous clusters.',
      whatItDoes:
        'It places colliding entries using a quadratic probe sequence and preserves search chains across deletions via tombstones.',
      whenToUse:
        'Use it in open-addressed tables with a prime capacity and load factor at most 0.5, which mathematically guarantees an open slot will always be found.',
    },
    pseudocode: `CONSTANTS EMPTY, OCCUPIED, DELETED

FUNCTION hashIndex(key, capacity):
    RETURN ((key MOD capacity) + capacity) MOD capacity

FUNCTION insert(table, key):
    start = hashIndex(key, table.capacity)
    firstDeleted = -1

    FOR step FROM 0 TO table.capacity - 1:
        idx = (start + step * step) MOD table.capacity
        IF table.state[idx] == OCCUPIED AND table.keys[idx] == key:
            RETURN true
        IF table.state[idx] == DELETED AND firstDeleted == -1:
            firstDeleted = idx
        IF table.state[idx] == EMPTY:
            target = firstDeleted IF firstDeleted != -1 ELSE idx
            table.keys[target] = key
            table.state[target] = OCCUPIED
            RETURN true

    IF firstDeleted != -1:
        table.keys[firstDeleted] = key
        table.state[firstDeleted] = OCCUPIED
        RETURN true
    RETURN false

FUNCTION search(table, key):
    start = hashIndex(key, table.capacity)
    FOR step FROM 0 TO table.capacity - 1:
        idx = (start + step * step) MOD table.capacity
        IF table.state[idx] == EMPTY:
            RETURN -1
        IF table.state[idx] == OCCUPIED AND table.keys[idx] == key:
            RETURN idx
    RETURN -1`,
    cppCode: `#include <iostream>
#include <vector>

using namespace std;

class QuadraticProbingHashTable {
private:
    enum State { EMPTY, OCCUPIED, DELETED };

    int capacity;
    vector<int> keys;
    vector<State> states;

    int hashIndex(int key) const {
        return ((key % capacity) + capacity) % capacity;
    }

public:
    // Prime capacity with load factor <= 0.5 guarantees insertion finds a slot.
    explicit QuadraticProbingHashTable(int size)
        : capacity(size), keys(size, 0), states(size, EMPTY) {}

    bool insert(int key) {
        int start = hashIndex(key);
        int firstDeleted = -1;

        for (int step = 0; step < capacity; ++step) {
            int idx = (start + step * step) % capacity;
            if (states[idx] == OCCUPIED && keys[idx] == key) {
                return true;
            }
            if (states[idx] == DELETED && firstDeleted == -1) {
                firstDeleted = idx;
            }
            if (states[idx] == EMPTY) {
                int target = (firstDeleted != -1) ? firstDeleted : idx;
                keys[target] = key;
                states[target] = OCCUPIED;
                return true;
            }
        }

        if (firstDeleted != -1) {
            keys[firstDeleted] = key;
            states[firstDeleted] = OCCUPIED;
            return true;
        }
        return false;
    }

    int search(int key) const {
        int start = hashIndex(key);
        for (int step = 0; step < capacity; ++step) {
            int idx = (start + step * step) % capacity;
            if (states[idx] == EMPTY) {
                return -1;
            }
            if (states[idx] == OCCUPIED && keys[idx] == key) {
                return idx;
            }
        }
        return -1;
    }

    bool remove(int key) {
        int idx = search(key);
        if (idx == -1) {
            return false;
        }
        states[idx] = DELETED;
        return true;
    }

    void print() const {
        for (int i = 0; i < capacity; ++i) {
            cout << "[" << i << "]: ";
            if (states[i] == EMPTY) {
                cout << "EMPTY";
            } else if (states[i] == DELETED) {
                cout << "DELETED";
            } else {
                cout << keys[i];
            }
            cout << "\\n";
        }
    }
};

int main() {
    QuadraticProbingHashTable table(7);
    vector<int> values = {10, 17, 24, 31};

    for (int v : values) {
        table.insert(v);
    }

    cout << "Table after insertions:\\n";
    table.print();
    cout << "Search 31 -> index " << table.search(31) << "\\n";

    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(1 / (1 - alpha))',
      worstTime: 'O(m)',
      space: 'O(m)',
      explanation:
        'Quadratic probing uses O(m) array storage and achieves near-constant average probes at low load factors. It eliminates primary clustering, though keys with the same initial hash still follow identical probe sequences (secondary clustering).',
    },
    example: {
      input: 'capacity = 7, insert [10, 17, 24, 31]',
      table: {
        headers: ['Key', 'h(key) = key % 7', 'Probe Checks (h + i^2) % 7', 'Placed Slot'],
        rows: [
          ['10', '3', 'i=0: 3 (empty)', '3'],
          ['17', '3', 'i=0: 3 (occ), i=1: 4 (empty)', '4'],
          ['24', '3', 'i=0: 3 (occ), i=1: 4 (occ), i=2: (3+4)%7=0 (empty)', '0'],
          ['31', '3', 'i=0: 3, i=1: 4, i=2: 0, i=3: (3+9)%7=5 (empty)', '5'],
        ],
      },
      output: '[0]: 24, [1]: EMPTY, [2]: EMPTY, [3]: 10, [4]: 17, [5]: 31, [6]: EMPTY',
    },
  },

  'double-hashing': {
    id: 'double-hashing',
    name: 'Double Hashing',
    shortDescription: 'Open addressing using a second hash function as the key-specific probe step.',
    difficulty: 'Medium',
    categories: ['hashing'],
    versionNote: '',
    introduction: {
      summary:
        'Double hashing computes both the starting slot and the step size using two independent hash functions: (h1(key) + i * h2(key)) mod m. Because keys that share h1(key) usually have different h2(key) values, it eliminates both primary and secondary clustering.',
      whatItDoes:
        'It distributes colliding keys across distinct probe trajectories using a guaranteed nonzero step size.',
      whenToUse:
        'Use it when you want near-ideal open-addressing distribution even at higher load factors (around 0.7 to 0.8) with a prime table size m.',
    },
    pseudocode: `CONSTANTS EMPTY, OCCUPIED, DELETED

FUNCTION h1(key, m):
    RETURN ((key MOD m) + m) MOD m

FUNCTION h2(key, primeR):
    // primeR is a prime strictly smaller than m so step is in [1, primeR]
    RETURN primeR - (((key MOD primeR) + primeR) MOD primeR)

FUNCTION insert(table, key):
    start = h1(key, table.capacity)
    stepSize = h2(key, table.primeR)
    firstDeleted = -1

    FOR i FROM 0 TO table.capacity - 1:
        idx = (start + i * stepSize) MOD table.capacity
        IF table.state[idx] == OCCUPIED AND table.keys[idx] == key:
            RETURN true
        IF table.state[idx] == DELETED AND firstDeleted == -1:
            firstDeleted = idx
        IF table.state[idx] == EMPTY:
            target = firstDeleted IF firstDeleted != -1 ELSE idx
            table.keys[target] = key
            table.state[target] = OCCUPIED
            RETURN true

    IF firstDeleted != -1:
        table.keys[firstDeleted] = key
        table.state[firstDeleted] = OCCUPIED
        RETURN true
    RETURN false

FUNCTION search(table, key):
    start = h1(key, table.capacity)
    stepSize = h2(key, table.primeR)
    FOR i FROM 0 TO table.capacity - 1:
        idx = (start + i * stepSize) MOD table.capacity
        IF table.state[idx] == EMPTY:
            RETURN -1
        IF table.state[idx] == OCCUPIED AND table.keys[idx] == key:
            RETURN idx
    RETURN -1`,
    cppCode: `#include <iostream>
#include <vector>

using namespace std;

class DoubleHashingTable {
private:
    enum State { EMPTY, OCCUPIED, DELETED };

    int capacity;  // prime table size
    int primeR;    // prime strictly smaller than capacity
    vector<int> keys;
    vector<State> states;

    int h1(int key) const {
        return ((key % capacity) + capacity) % capacity;
    }

    int h2(int key) const {
        int r = ((key % primeR) + primeR) % primeR;
        return primeR - r;  // always in [1, primeR], coprime to prime capacity
    }

public:
    DoubleHashingTable(int size, int smallerPrime)
        : capacity(size), primeR(smallerPrime), keys(size, 0), states(size, EMPTY) {}

    bool insert(int key) {
        int start = h1(key);
        int stepSize = h2(key);
        int firstDeleted = -1;

        for (int i = 0; i < capacity; ++i) {
            int idx = (start + i * stepSize) % capacity;
            if (states[idx] == OCCUPIED && keys[idx] == key) {
                return true;
            }
            if (states[idx] == DELETED && firstDeleted == -1) {
                firstDeleted = idx;
            }
            if (states[idx] == EMPTY) {
                int target = (firstDeleted != -1) ? firstDeleted : idx;
                keys[target] = key;
                states[target] = OCCUPIED;
                return true;
            }
        }

        if (firstDeleted != -1) {
            keys[firstDeleted] = key;
            states[firstDeleted] = OCCUPIED;
            return true;
        }
        return false;
    }

    int search(int key) const {
        int start = h1(key);
        int stepSize = h2(key);
        for (int i = 0; i < capacity; ++i) {
            int idx = (start + i * stepSize) % capacity;
            if (states[idx] == EMPTY) {
                return -1;
            }
            if (states[idx] == OCCUPIED && keys[idx] == key) {
                return idx;
            }
        }
        return -1;
    }

    bool remove(int key) {
        int idx = search(key);
        if (idx == -1) {
            return false;
        }
        states[idx] = DELETED;
        return true;
    }

    void print() const {
        for (int i = 0; i < capacity; ++i) {
            cout << "[" << i << "]: ";
            if (states[i] == EMPTY) {
                cout << "EMPTY";
            } else if (states[i] == DELETED) {
                cout << "DELETED";
            } else {
                cout << keys[i];
            }
            cout << "\\n";
        }
    }
};

int main() {
    DoubleHashingTable table(7, 5);
    vector<int> values = {10, 17, 24, 31};

    for (int v : values) {
        table.insert(v);
    }

    cout << "Table after insertions:\\n";
    table.print();
    cout << "Search 24 -> index " << table.search(24) << "\\n";

    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(1 / (1 - alpha))',
      worstTime: 'O(m)',
      space: 'O(m)',
      explanation:
        'Using a prime capacity m and nonzero step h2(key) coprime to m visits every slot in the table. It closely approximates uniform hashing, yielding very short average probe chains in O(m) space.',
    },
    example: {
      input: 'm = 7, primeR = 5, insert [10, 17, 24, 31]',
      table: {
        headers: ['Key', 'h1 = k % 7', 'h2 = 5 - (k % 5)', 'Probe Checks', 'Placed Slot'],
        rows: [
          ['10', '3', '5', 'i=0: 3 (empty)', '3'],
          ['17', '3', '3', 'i=0: 3 (occ), i=1: (3+3)%7=6', '6'],
          ['24', '3', '1', 'i=0: 3 (occ), i=1: (3+1)%7=4', '4'],
          ['31', '3', '4', 'i=0: 3 (occ), i=1: (3+4)%7=0', '0'],
        ],
      },
      output: '[0]: 31, [1]: EMPTY, [2]: EMPTY, [3]: 10, [4]: 24, [5]: EMPTY, [6]: 17',
    },
  },

  'two-sum-hashing': {
    id: 'two-sum-hashing',
    name: 'Two Sum (Hashing)',
    shortDescription: 'Find two indices whose values sum to a target in a single linear pass.',
    difficulty: 'Easy',
    categories: ['hashing'],
    versionNote: '',
    introduction: {
      summary:
        'Instead of checking every pair of elements with nested loops, Two Sum stores each visited number and its index inside a hash map. For the current value x, it checks immediately whether the complement (target - x) has already been seen.',
      whatItDoes:
        'It returns the pair of distinct indices whose elements add up to the target value, or an empty result if no such pair exists.',
      whenToUse:
        'Use it whenever you need to locate matching pairs in an unsorted array without spending O(n log n) time sorting or losing original indices.',
    },
    pseudocode: `FUNCTION twoSum(nums, target):
    create empty hash map seenIndex

    FOR i FROM 0 TO length(nums) - 1:
        complement = target - nums[i]
        IF complement is in seenIndex:
            RETURN [seenIndex[complement], i]
        seenIndex[nums[i]] = i

    RETURN []  // no valid pair found`,
    cppCode: `#include <iostream>
#include <unordered_map>
#include <vector>

using namespace std;

// Returns indices {j, i} such that nums[j] + nums[i] == target, or {} if none.
vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seenIndex;
    seenIndex.reserve(nums.size());

    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        int complement = target - nums[i];
        auto it = seenIndex.find(complement);
        if (it != seenIndex.end()) {
            return {it->second, i};
        }
        seenIndex[nums[i]] = i;
    }

    return {};
}

int main() {
    vector<int> nums = {3, 5, 2, 8, 11};
    int target = 10;

    vector<int> result = twoSum(nums, target);
    if (!result.empty()) {
        cout << "Indices: [" << result[0] << ", " << result[1] << "]"
             << " (values " << nums[result[0]] << " + " << nums[result[1]]
             << " = " << target << ")\\n";
    } else {
        cout << "No pair found\\n";
    }

    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(n)',
      worstTime: 'O(n^2)',
      space: 'O(n)',
      explanation:
        'Each element performs one hash lookup and at most one insertion in O(1) average time. In the worst case, the map stores all n elements before returning, requiring O(n) extra space.',
    },
    example: {
      input: 'nums = [3, 5, 2, 8, 11], target = 10',
      table: {
        headers: ['Index i', 'nums[i]', 'Complement (10 - nums[i])', 'Found in Map?', 'Map After Step'],
        rows: [
          ['0', '3', '7', 'No', '{3: 0}'],
          ['1', '5', '5', 'No', '{3: 0, 5: 1}'],
          ['2', '2', '8', 'No', '{3: 0, 5: 1, 2: 2}'],
          ['3', '8', '2', 'Yes (index 2)', 'Return [2, 3]'],
        ],
      },
      output: '[2, 3] (values 2 + 8 = 10)',
    },
  },

  'prefix-sum-hashmap': {
    id: 'prefix-sum-hashmap',
    name: 'Prefix Sum + Hash Map',
    shortDescription: 'Count contiguous subarrays summing to K in linear time, even with negatives.',
    difficulty: 'Medium',
    categories: ['hashing'],
    versionNote: 'Count Subarrays with Sum K',
    introduction: {
      summary:
        'If the running prefix sum at index j is P[j], then any subarray ending at j sums to k exactly when an earlier prefix had sum P[j] - k. Storing how many times each prefix sum has occurred in a hash map lets us count all matching subarrays in one pass.',
      whatItDoes:
        'It counts the total number of contiguous subarrays whose elements sum to k, correctly handling zeros and negative numbers where sliding windows fail.',
      whenToUse:
        'Use it for exact-sum subarray counts, longest zero-sum subarray, or divisible-by-k subarray problems whenever negative values are possible.',
    },
    pseudocode: `FUNCTION countSubarraysWithSum(nums, k):
    create hash map prefixCount initialized with {0: 1}
    runningSum = 0
    totalCount = 0

    FOR EACH value IN nums:
        runningSum = runningSum + value
        needed = runningSum - k
        IF needed is in prefixCount:
            totalCount = totalCount + prefixCount[needed]
        prefixCount[runningSum] = prefixCount.get(runningSum, 0) + 1

    RETURN totalCount`,
    cppCode: `#include <iostream>
#include <unordered_map>
#include <vector>

using namespace std;

// Counts contiguous subarrays whose elements sum exactly to k.
int countSubarraysWithSum(const vector<int>& nums, int k) {
    unordered_map<long long, int> prefixCount;
    prefixCount[0] = 1;  // empty prefix before index 0

    long long runningSum = 0;
    int totalCount = 0;

    for (int value : nums) {
        runningSum += value;
        long long needed = runningSum - k;
        auto it = prefixCount.find(needed);
        if (it != prefixCount.end()) {
            totalCount += it->second;
        }
        prefixCount[runningSum] += 1;
    }

    return totalCount;
}

int main() {
    vector<int> nums = {1, 2, 3, -2, 2};
    int k = 3;

    int count = countSubarraysWithSum(nums, k);
    cout << "Subarrays summing to " << k << ": " << count << "\\n";

    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n^2)',
      space: 'O(n)',
      explanation:
        'We scan the array once, performing one hash lookup and one hash update per element in O(1) average time. In the worst case, all n prefix sums are distinct, taking O(n) space.',
    },
    example: {
      input: 'nums = [1, 2, 3, -2, 2], k = 3',
      table: {
        headers: ['Value', 'Running Sum', 'Needed (Sum - 3)', 'Added Count', 'Total', 'Prefix Map'],
        rows: [
          ['init', '0', '-', '-', '0', '{0: 1}'],
          ['1', '1', '-2', '0', '0', '{0: 1, 1: 1}'],
          ['2', '3', '0', '1', '1', '{0: 1, 1: 1, 3: 1}'],
          ['3', '6', '3', '1', '2', '{0: 1, 1: 1, 3: 1, 6: 1}'],
          ['-2', '4', '1', '1', '3', '{0: 1, 1: 1, 3: 1, 4: 1, 6: 1}'],
          ['2', '6', '3', '1', '4', '{0: 1, 1: 1, 3: 1, 4: 1, 6: 2}'],
        ],
      },
      output: '4 (subarrays: [1, 2], [3], [2, 3, -2], [3, -2, 2])',
    },
  },

  'sliding-window-hashmap': {
    id: 'sliding-window-hashmap',
    name: 'Sliding Window + Hash Map',
    shortDescription: 'Maintain a duplicate-free character window by jumping directly past repeats.',
    difficulty: 'Medium',
    categories: ['hashing'],
    versionNote: 'Longest Substring Without Repeating Characters',
    introduction: {
      summary:
        'This pattern pairs a variable-size sliding window [left, right] with a hash map that records the most recent index of each character. When the right pointer encounters a character already inside the current window, the left pointer jumps directly past its previous position.',
      whatItDoes:
        'It computes the length (and starting position) of the longest contiguous substring containing all distinct characters in a single pass.',
      whenToUse:
        'Use it for substring and subarray problems that enforce uniqueness or character-frequency constraints over a contiguous window.',
    },
    pseudocode: `FUNCTION longestUniqueSubstring(text):
    create empty hash map lastSeen
    left = 0
    bestLength = 0

    FOR right FROM 0 TO length(text) - 1:
        ch = text[right]
        IF ch is in lastSeen AND lastSeen[ch] >= left:
            left = lastSeen[ch] + 1
        lastSeen[ch] = right
        bestLength = max(bestLength, right - left + 1)

    RETURN bestLength`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>

using namespace std;

// Returns length of the longest substring without repeating characters.
int longestUniqueSubstring(const string& text) {
    unordered_map<char, int> lastSeen;
    int left = 0;
    int bestLength = 0;

    for (int right = 0; right < static_cast<int>(text.size()); ++right) {
        char ch = text[right];
        auto it = lastSeen.find(ch);
        if (it != lastSeen.end() && it->second >= left) {
            left = it->second + 1;  // jump past the previous occurrence
        }
        lastSeen[ch] = right;
        bestLength = max(bestLength, right - left + 1);
    }

    return bestLength;
}

int main() {
    string text = "abcbda";
    int length = longestUniqueSubstring(text);
    cout << "Input: \\"" << text << "\\"\\n";
    cout << "Longest unique substring length: " << length << "\\n";

    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(min(n, sigma))',
      explanation:
        'The right pointer visits each of the n characters once, and the left pointer only moves forward. The hash map stores at most one entry per distinct character, bounded by the alphabet size sigma and string length n.',
    },
    example: {
      input: 'text = "abcbda"',
      table: {
        headers: ['right', 'Char', 'left Before -> After', 'Window', 'Window Len', 'Best'],
        rows: [
          ['0', 'a', '0 -> 0', '"a"', '1', '1'],
          ['1', 'b', '0 -> 0', '"ab"', '2', '2'],
          ['2', 'c', '0 -> 0', '"abc"', '3', '3'],
          ['3', 'b', '0 -> 2 (dup at 1)', '"cb"', '2', '3'],
          ['4', 'd', '2 -> 2', '"cbd"', '3', '3'],
          ['5', 'a', '2 -> 2 (0 < left, stale)', '"cbda"', '4', '4'],
        ],
      },
      output: '4 (substring "cbda")',
    },
  },
};
