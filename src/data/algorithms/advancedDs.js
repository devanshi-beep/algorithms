export const advancedDsAlgorithms = {
  'fenwick-tree': {
    id: 'fenwick-tree',
    name: 'Fenwick Tree (BIT)',
    shortDescription: 'Compact 1-indexed binary indexed tree supporting point updates and prefix/range sums in logarithmic time.',
    difficulty: 'Medium',
    categories: ['advanced-ds'],
    versionNote: 'Binary Indexed Tree for Prefix Sums',
    introduction: {
      summary:
        'A Fenwick Tree (Binary Indexed Tree) stores partial sums in a flat 1-indexed array where index i covers the last (i & -i) elements ending at i—the value of its lowest set bit. Both point updates and prefix sum queries jump across power-of-two ranges using simple bitwise arithmetic.',
      whatItDoes:
        'Maintains a dynamic array of numbers supporting point additions and prefix/range sum queries in O(log n) time with only n + 1 array slots.',
      whenToUse:
        'Use when you need fast point updates and prefix/range sums (or frequency/inversion counting) with minimal memory and simpler code than a segment tree.',
    },
    pseudocode: `// 1-indexed Fenwick Tree of size n initialized to 0

PROCEDURE add(index, delta):
    WHILE index <= n:
        bit[index] = bit[index] + delta
        index = index + (index AND -index)    // Move to next responsible range

PROCEDURE prefixSum(index):
    total = 0
    WHILE index > 0:
        total = total + bit[index]
        index = index - (index AND -index)    // Strip lowest set bit
    RETURN total

PROCEDURE rangeSum(left, right):
    RETURN prefixSum(right) - prefixSum(left - 1)`,
    cppCode: `#include <iostream>
#include <vector>

class FenwickTree {
private:
    int n;
    std::vector<long long> bit; // 1-indexed

public:
    explicit FenwickTree(int size) : n(size), bit(size + 1, 0) {}

    // Adds delta to position idx (1-indexed).
    void add(int idx, long long delta) {
        for (; idx <= n; idx += idx & -idx) {
            bit[idx] += delta;
        }
    }

    // Returns sum of elements in [1, idx].
    long long prefixSum(int idx) const {
        long long total = 0;
        for (; idx > 0; idx -= idx & -idx) {
            total += bit[idx];
        }
        return total;
    }

    // Returns sum of elements in [left, right].
    long long rangeSum(int left, int right) const {
        return prefixSum(right) - prefixSum(left - 1);
    }
};

int main() {
    std::vector<long long> arr = {3, 2, -1, 6, 5, 4}; // 1-indexed values
    FenwickTree ft(static_cast<int>(arr.size()));
    for (int i = 0; i < static_cast<int>(arr.size()); ++i) {
        ft.add(i + 1, arr[i]);
    }

    std::cout << "prefixSum(5) = " << ft.prefixSum(5) << "\\n";
    std::cout << "rangeSum(2, 5) = " << ft.rangeSum(2, 5) << "\\n";
    ft.add(3, 4); // Change index 3 from -1 to 3
    std::cout << "after add(3, 4), prefixSum(5) = " << ft.prefixSum(5) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(log n)',
      worstTime: 'O(log n)',
      space: 'O(n)',
      explanation:
        'Each step flips or clears a bit in the binary representation of index, visiting at most floor(log2(n)) + 1 positions. Storage is a single 1-indexed array of size n + 1.',
    },
    example: {
      input: '1-indexed array A = [3, 2, -1, 6, 5, 4]. Query prefixSum(5), rangeSum(2,5), then add(3, +4).',
      table: {
        headers: ['BIT Index', 'Binary', 'Lowest Bit (i & -i)', 'Range Covered', 'Initial bit[i]'],
        rows: [
          ['1', '001', '1', '[1..1]', '3'],
          ['2', '010', '2', '[1..2]', '5'],
          ['3', '011', '1', '[3..3]', '-1'],
          ['4', '100', '4', '[1..4]', '10'],
          ['5', '101', '1', '[5..5]', '5'],
          ['6', '110', '2', '[5..6]', '9'],
        ],
      },
      output: 'prefixSum(5) = bit[5]+bit[4] = 5+10 = 15; rangeSum(2,5) = 15-3 = 12; after add(3,+4), prefixSum(5) = 19.',
    },
  },

  'segment-tree': {
    id: 'segment-tree',
    name: 'Segment Tree',
    shortDescription: 'Binary tree over array intervals supporting O(log n) range sum queries and point updates.',
    difficulty: 'Medium',
    categories: ['advanced-ds'],
    versionNote: 'Range Sum Query & Point Update',
    introduction: {
      summary:
        'A Segment Tree recursively splits an array into halves until each leaf stores a single element, while every internal node aggregates its two children. Any contiguous query range decomposes into at most O(log n) precomputed tree nodes, enabling fast queries and updates for any associative operation.',
      whatItDoes:
        'Answers range sum queries and handles point assignments in logarithmic time over a mutable array.',
      whenToUse:
        'Use when you need dynamic range queries (sum, min, max, gcd, xor) combined with updates, especially for non-invertible operations where a Fenwick tree falls short.',
    },
    pseudocode: `PROCEDURE build(node, start, end, arr):
    IF start == end:
        tree[node] = arr[start]
        RETURN
    mid = (start + end) / 2
    build(2 * node, start, mid, arr)
    build(2 * node + 1, mid + 1, end, arr)
    tree[node] = tree[2 * node] + tree[2 * node + 1]

PROCEDURE update(node, start, end, idx, newVal):
    IF start == end:
        tree[node] = newVal
        RETURN
    mid = (start + end) / 2
    IF idx <= mid:
        update(2 * node, start, mid, idx, newVal)
    ELSE:
        update(2 * node + 1, mid + 1, end, idx, newVal)
    tree[node] = tree[2 * node] + tree[2 * node + 1]

PROCEDURE query(node, start, end, left, right):
    IF right < start OR end < left:
        RETURN 0                         // Completely outside
    IF left <= start AND end <= right:
        RETURN tree[node]                // Completely inside
    mid = (start + end) / 2
    RETURN query(2 * node, start, mid, left, right)
         + query(2 * node + 1, mid + 1, end, left, right)`,
    cppCode: `#include <iostream>
#include <vector>

class SegmentTree {
private:
    int n;
    std::vector<long long> tree;

    void build(int node, int start, int end, const std::vector<long long>& arr) {
        if (start == end) {
            tree[node] = arr[start];
            return;
        }
        int mid = start + (end - start) / 2;
        build(2 * node, start, mid, arr);
        build(2 * node + 1, mid + 1, end, arr);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    void update(int node, int start, int end, int idx, long long newVal) {
        if (start == end) {
            tree[node] = newVal;
            return;
        }
        int mid = start + (end - start) / 2;
        if (idx <= mid) {
            update(2 * node, start, mid, idx, newVal);
        } else {
            update(2 * node + 1, mid + 1, end, idx, newVal);
        }
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    long long query(int node, int start, int end, int left, int right) const {
        if (right < start || end < left) {
            return 0;
        }
        if (left <= start && end <= right) {
            return tree[node];
        }
        int mid = start + (end - start) / 2;
        return query(2 * node, start, mid, left, right)
             + query(2 * node + 1, mid + 1, end, left, right);
    }

public:
    explicit SegmentTree(const std::vector<long long>& arr)
        : n(static_cast<int>(arr.size())), tree(4 * n, 0) {
        if (n > 0) {
            build(1, 0, n - 1, arr);
        }
    }

    void update(int idx, long long newVal) {
        update(1, 0, n - 1, idx, newVal);
    }

    long long query(int left, int right) const {
        return query(1, 0, n - 1, left, right);
    }
};

int main() {
    std::vector<long long> arr = {1, 3, 5, 7, 9, 11};
    SegmentTree st(arr);

    std::cout << "sum(1, 3) = " << st.query(1, 3) << "\\n";
    st.update(1, 10); // arr becomes {1, 10, 5, 7, 9, 11}
    std::cout << "after update(1, 10), sum(1, 3) = " << st.query(1, 3) << "\\n";
    std::cout << "sum(0, 5) = " << st.query(0, 5) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(log n) query/update (O(n) build)',
      averageTime: 'O(log n) query/update (O(n) build)',
      worstTime: 'O(log n) query/update (O(n) build)',
      space: 'O(n) (4n array allocation)',
      explanation:
        'Building visits all ~2n nodes once in O(n). Point updates walk a single root-to-leaf path of height O(log n), and range queries visit at most 4 nodes per level, giving O(log n) time.',
    },
    example: {
      input: 'arr = [1, 3, 5, 7, 9, 11] (0-indexed). Query sum(1, 3), update arr[1] = 10, re-query sum(1, 3).',
      table: {
        headers: ['Operation', 'Nodes Visited / Updated', 'Contribution', 'Result'],
        rows: [
          ['build', 'Leaves [1,3,5,7,9,11] -> root [0..5]', 'tree[1]=36, tree[2]=9, tree[3]=27', 'Built'],
          ['query(1, 3)', 'node 9 [1..1], node 5 [2..2], node 12 [3..3]', '3 + 5 + 7', '15'],
          ['update(1, 10)', 'nodes 9 -> 4 -> 2 -> 1', '10, 11, 16, 43 (+7 along path)', 'Updated'],
          ['query(1, 3)', 'node 9 [1..1], node 5 [2..2], node 12 [3..3]', '10 + 5 + 7', '22'],
        ],
      },
      output: 'sum(1, 3) = 15; after update(1, 10), sum(1, 3) = 22 and sum(0, 5) = 43.',
    },
  },

  'lazy-propagation': {
    id: 'lazy-propagation',
    name: 'Lazy Propagation',
    shortDescription: 'Defers range updates in a segment tree using pending tags so both range adds and range sums run in O(log n).',
    difficulty: 'Hard',
    categories: ['advanced-ds'],
    versionNote: 'Segment Tree Range Add & Range Sum',
    introduction: {
      summary:
        'Updating every leaf inside a large range would take O(n) time in a plain segment tree. Lazy propagation attaches a pending delta tag to fully covered internal nodes, updating their aggregate immediately and pushing the delta down to children only when a later query or update actually enters them.',
      whatItDoes:
        'Supports both range additions and range sum queries in O(log n) time by deferring work to child nodes until needed.',
      whenToUse:
        'Use whenever a problem interleaves range updates (add/assign/flip over [l, r]) with range aggregate queries.',
    },
    pseudocode: `PROCEDURE push(node, start, end):
    IF lazy[node] != 0 AND start != end:
        mid = (start + end) / 2
        leftChild = 2 * node
        rightChild = 2 * node + 1

        tree[leftChild] += lazy[node] * (mid - start + 1)
        lazy[leftChild] += lazy[node]

        tree[rightChild] += lazy[node] * (end - mid)
        lazy[rightChild] += lazy[node]

        lazy[node] = 0

PROCEDURE rangeAdd(node, start, end, left, right, delta):
    IF right < start OR end < left:
        RETURN
    IF left <= start AND end <= right:
        tree[node] += delta * (end - start + 1)
        lazy[node] += delta
        RETURN
    push(node, start, end)
    mid = (start + end) / 2
    rangeAdd(2 * node, start, mid, left, right, delta)
    rangeAdd(2 * node + 1, mid + 1, end, left, right, delta)
    tree[node] = tree[2 * node] + tree[2 * node + 1]

PROCEDURE rangeSum(node, start, end, left, right):
    IF right < start OR end < left:
        RETURN 0
    IF left <= start AND end <= right:
        RETURN tree[node]
    push(node, start, end)
    mid = (start + end) / 2
    RETURN rangeSum(2 * node, start, mid, left, right)
         + rangeSum(2 * node + 1, mid + 1, end, left, right)`,
    cppCode: `#include <iostream>
#include <vector>

class LazySegmentTree {
private:
    int n;
    std::vector<long long> tree;
    std::vector<long long> lazy;

    void build(int node, int start, int end, const std::vector<long long>& arr) {
        if (start == end) {
            tree[node] = arr[start];
            return;
        }
        int mid = start + (end - start) / 2;
        build(2 * node, start, mid, arr);
        build(2 * node + 1, mid + 1, end, arr);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    // Pushes pending addition from node down to its two children.
    void push(int node, int start, int end) {
        if (lazy[node] == 0 || start == end) {
            return;
        }
        int mid = start + (end - start) / 2;
        long long val = lazy[node];

        tree[2 * node] += val * (mid - start + 1);
        lazy[2 * node] += val;

        tree[2 * node + 1] += val * (end - mid);
        lazy[2 * node + 1] += val;

        lazy[node] = 0;
    }

    void rangeAdd(int node, int start, int end, int left, int right, long long delta) {
        if (right < start || end < left) {
            return;
        }
        if (left <= start && end <= right) {
            tree[node] += delta * (end - start + 1);
            lazy[node] += delta;
            return;
        }
        push(node, start, end);
        int mid = start + (end - start) / 2;
        rangeAdd(2 * node, start, mid, left, right, delta);
        rangeAdd(2 * node + 1, mid + 1, end, left, right, delta);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    long long rangeSum(int node, int start, int end, int left, int right) {
        if (right < start || end < left) {
            return 0;
        }
        if (left <= start && end <= right) {
            return tree[node];
        }
        push(node, start, end);
        int mid = start + (end - start) / 2;
        return rangeSum(2 * node, start, mid, left, right)
             + rangeSum(2 * node + 1, mid + 1, end, left, right);
    }

public:
    explicit LazySegmentTree(const std::vector<long long>& arr)
        : n(static_cast<int>(arr.size())), tree(4 * n, 0), lazy(4 * n, 0) {
        if (n > 0) {
            build(1, 0, n - 1, arr);
        }
    }

    void add(int left, int right, long long delta) {
        rangeAdd(1, 0, n - 1, left, right, delta);
    }

    long long sum(int left, int right) {
        return rangeSum(1, 0, n - 1, left, right);
    }
};

int main() {
    std::vector<long long> arr = {1, 2, 3, 4};
    LazySegmentTree st(arr);

    st.add(0, 2, 5); // Array logically becomes {6, 7, 8, 4}
    std::cout << "sum(1, 2) = " << st.sum(1, 2) << "\\n";
    std::cout << "sum(0, 3) = " << st.sum(0, 3) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(log n) update/query (O(n) build)',
      averageTime: 'O(log n) update/query (O(n) build)',
      worstTime: 'O(log n) update/query (O(n) build)',
      space: 'O(n) (two 4n arrays)',
      explanation:
        'Because updates stop at completely covered nodes and push only affects two children in O(1), both rangeAdd and rangeSum touch at most O(log n) nodes per call. Both tree and lazy arrays use O(n) space.',
    },
    example: {
      input: 'arr = [1, 2, 3, 4]. Operations: rangeAdd(0, 2, +5), then rangeSum(1, 2).',
      table: {
        headers: ['Step', 'Node [Range]', 'tree[node]', 'lazy[node]', 'Explanation'],
        rows: [
          ['build', '1[0..3], 2[0..1], 3[2..3]', '10, 3, 7', '0, 0, 0', 'Leaves are [1, 2, 3, 4]'],
          ['add(0,2,+5)', '2[0..1] covered', '3 -> 13', '0 -> 5', 'Deferred to children 4 & 5'],
          ['add(0,2,+5)', '6[2..2] covered', '3 -> 8', '0 -> 5', 'tree[3] becomes 8+4=12, tree[1]=25'],
          ['sum(1,2) push', 'Push node 2 -> 4, 5', '4:1->6, 5:2->7', 'lazy[2]=0, lazy[4,5]=5', 'Child 5 returns 7'],
          ['sum(1,2) combine', '5[1..1] + 6[2..2]', '7 + 8 = 15', '—', 'Matches [6, 7, 8, 4][1..2]'],
        ],
      },
      output: 'sum(1, 2) = 15, sum(0, 3) = 25.',
    },
  },

  'sparse-table': {
    id: 'sparse-table',
    name: 'Sparse Table',
    shortDescription: 'Precomputes answers for all power-of-two subarrays to answer idempotent static range queries in O(1).',
    difficulty: 'Medium',
    categories: ['advanced-ds'],
    versionNote: 'Idempotent Static Table Build & Query',
    introduction: {
      summary:
        'A Sparse Table precomputes the result of an associative operation over every subarray of length 2^k starting at index i. When the operation is idempotent (applying it twice to overlapping elements does not change the answer, such as min, max, or gcd), any query range [l, r] is answered in O(1) by combining two overlapping power-of-two blocks.',
      whatItDoes:
        'Preprocesses an immutable array so static idempotent range queries run in constant time.',
      whenToUse:
        'Use when the array never changes after preprocessing and you must answer a large volume of min, max, gcd, bitwise AND, or bitwise OR range queries in O(1).',
    },
    pseudocode: `// Example using an idempotent associative function op(a, b) such as min, max, or gcd
PROCEDURE build(arr, n):
    logTable[1] = 0
    FOR i FROM 2 TO n:
        logTable[i] = logTable[i / 2] + 1

    FOR i FROM 0 TO n - 1:
        st[0][i] = arr[i]

    FOR k FROM 1 TO logTable[n]:
        half = 2^(k - 1)
        FOR i FROM 0 TO n - 2^k:
            st[k][i] = op(st[k - 1][i], st[k - 1][i + half])

PROCEDURE queryIdempotent(left, right):
    k = logTable[right - left + 1]
    RETURN op(st[k][left], st[k][right - 2^k + 1])`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

template <typename T, typename Op>
class SparseTable {
private:
    int n;
    Op op;
    std::vector<int> lg;
    std::vector<std::vector<T>> st;

public:
    SparseTable(const std::vector<T>& arr, Op combine)
        : n(static_cast<int>(arr.size())), op(combine), lg(n + 1, 0) {
        for (int i = 2; i <= n; ++i) {
            lg[i] = lg[i / 2] + 1;
        }
        int levels = n > 0 ? lg[n] + 1 : 0;
        st.assign(levels, std::vector<T>(n));

        for (int i = 0; i < n; ++i) {
            st[0][i] = arr[i];
        }
        for (int k = 1; k < levels; ++k) {
            int half = 1 << (k - 1);
            int limit = n - (1 << k);
            for (int i = 0; i <= limit; ++i) {
                st[k][i] = op(st[k - 1][i], st[k - 1][i + half]);
            }
        }
    }

    // O(1) query for idempotent operations (min, max, gcd, &, |).
    T query(int left, int right) const {
        int k = lg[right - left + 1];
        return op(st[k][left], st[k][right - (1 << k) + 1]);
    }
};

int main() {
    std::vector<int> arr = {4, 2, 3, 7, 1, 5};
    auto minOp = [](int a, int b) { return std::min(a, b); };
    SparseTable<int, decltype(minOp)> table(arr, minOp);

    std::cout << "min(1, 4) = " << table.query(1, 4) << "\\n";
    std::cout << "min(2, 4) = " << table.query(2, 4) << "\\n";
    std::cout << "min(0, 2) = " << table.query(0, 2) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1) query (O(n log n) build)',
      averageTime: 'O(1) query (O(n log n) build)',
      worstTime: 'O(1) query (O(n log n) build)',
      space: 'O(n log n)',
      explanation:
        'There are floor(log2(n)) + 1 table levels, each filled in O(n), giving O(n log n) build time and space. For idempotent operations, two overlapping blocks of length 2^k cover [l, r] in O(1).',
    },
    example: {
      input: 'arr = [4, 2, 3, 7, 1, 5] with op = min. Queries: [1, 4] and [2, 4].',
      table: {
        headers: ['Level k (Len)', 'i = 0', 'i = 1', 'i = 2', 'i = 3', 'i = 4', 'i = 5'],
        rows: [
          ['k = 0 (len 1)', '4', '2', '3', '7', '1', '5'],
          ['k = 1 (len 2)', '2', '2', '3', '1', '1', '—'],
          ['k = 2 (len 4)', '2', '1', '1', '—', '—', '—'],
        ],
      },
      output: 'query(1,4): k=2, min(st[2][1], st[2][1]) = 1; query(2,4): k=1, min(st[1][2], st[1][3]) = min(3,1) = 1.',
    },
  },

  'range-minimum-query': {
    id: 'range-minimum-query',
    name: 'Range Minimum Query (RMQ)',
    shortDescription: 'Answers static subarray minimum queries in O(1) using a min-configured sparse table.',
    difficulty: 'Medium',
    categories: ['advanced-ds'],
    versionNote: 'Sparse Table RMQ',
    introduction: {
      summary:
        'Range Minimum Query asks for the smallest value inside any contiguous subarray [l, r]. Because min(a, b) is idempotent, overlapping two precomputed power-of-two blocks inside a sparse table finds the exact minimum in constant time without updating anything.',
      whatItDoes:
        'Preprocesses a static array in O(n log n) time to return the minimum value in any range [l, r] in O(1).',
      whenToUse:
        'Use for read-only arrays with many minimum queries, such as Lowest Common Ancestor via Euler tour, LCP queries on suffix arrays, or sliding-window analysis.',
    },
    pseudocode: `PROCEDURE buildRMQ(arr, n):
    logTable[1] = 0
    FOR i FROM 2 TO n:
        logTable[i] = logTable[i / 2] + 1

    FOR i FROM 0 TO n - 1:
        st[0][i] = arr[i]

    FOR k FROM 1 TO logTable[n]:
        FOR i FROM 0 TO n - 2^k:
            st[k][i] = min(st[k - 1][i], st[k - 1][i + 2^(k - 1)])

PROCEDURE queryMin(left, right):
    k = logTable[right - left + 1]
    RETURN min(st[k][left], st[k][right - 2^k + 1])`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

class RMQMin {
private:
    int n;
    std::vector<int> lg;
    std::vector<std::vector<int>> st;

public:
    explicit RMQMin(const std::vector<int>& arr)
        : n(static_cast<int>(arr.size())), lg(n + 1, 0) {
        for (int i = 2; i <= n; ++i) {
            lg[i] = lg[i / 2] + 1;
        }
        int levels = n > 0 ? lg[n] + 1 : 0;
        st.assign(levels, std::vector<int>(n));

        for (int i = 0; i < n; ++i) {
            st[0][i] = arr[i];
        }
        for (int k = 1; k < levels; ++k) {
            int half = 1 << (k - 1);
            int limit = n - (1 << k);
            for (int i = 0; i <= limit; ++i) {
                st[k][i] = std::min(st[k - 1][i], st[k - 1][i + half]);
            }
        }
    }

    int query(int left, int right) const {
        int k = lg[right - left + 1];
        return std::min(st[k][left], st[k][right - (1 << k) + 1]);
    }
};

int main() {
    std::vector<int> arr = {7, 2, 3, 0, 5, 10, 3, 12};
    RMQMin rmq(arr);

    std::cout << "RMQ(0, 2) = " << rmq.query(0, 2) << "\\n";
    std::cout << "RMQ(4, 7) = " << rmq.query(4, 7) << "\\n";
    std::cout << "RMQ(2, 5) = " << rmq.query(2, 5) << "\\n";
    std::cout << "RMQ(5, 7) = " << rmq.query(5, 7) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1) query (O(n log n) build)',
      averageTime: 'O(1) query (O(n log n) build)',
      worstTime: 'O(1) query (O(n log n) build)',
      space: 'O(n log n)',
      explanation:
        'Preprocessing builds floor(log2(n)) + 1 rows of length up to n, taking O(n log n) time and memory. Every query computes one floor-log lookup and one min comparison in O(1).',
    },
    example: {
      input: 'arr = [7, 2, 3, 0, 5, 10, 3, 12]. Queries: (0,2), (4,7), (2,5), (5,7).',
      table: {
        headers: ['Query [l, r]', 'Length', 'k = floor(log2 len)', 'Blocks Compared', 'Result'],
        rows: [
          ['[0, 2]', '3', '1 (block 2)', 'st[1][0]=2, st[1][1]=2', '2'],
          ['[4, 7]', '4', '2 (block 4)', 'st[2][4]=3, st[2][4]=3', '3'],
          ['[2, 5]', '4', '2 (block 4)', 'st[2][2]=0, st[2][2]=0', '0'],
          ['[5, 7]', '3', '1 (block 2)', 'st[1][5]=3, st[1][6]=3', '3'],
        ],
      },
      output: 'RMQ(0,2) = 2, RMQ(4,7) = 3, RMQ(2,5) = 0, RMQ(5,7) = 3.',
    },
  },

  'range-maximum-query': {
    id: 'range-maximum-query',
    name: 'Range Maximum Query (RMQ)',
    shortDescription: 'Answers static subarray maximum queries in O(1) using a max-configured sparse table.',
    difficulty: 'Medium',
    categories: ['advanced-ds'],
    versionNote: 'Sparse Table RMQ (Max)',
    introduction: {
      summary:
        'The max variant of Range Minimum Query replaces min with max inside a sparse table. Because max(a, b) is also idempotent, any subarray [l, r] is fully covered by two overlapping blocks of length 2^k, returning the maximum value in strict constant time.',
      whatItDoes:
        'Preprocesses an immutable array so any subarray maximum query returns in O(1) time.',
      whenToUse:
        'Use when answering many peak/maximum queries over a fixed array without updates (switch to a segment tree if elements must be modified).',
    },
    pseudocode: `PROCEDURE buildMaxRMQ(arr, n):
    logTable[1] = 0
    FOR i FROM 2 TO n:
        logTable[i] = logTable[i / 2] + 1

    FOR i FROM 0 TO n - 1:
        st[0][i] = arr[i]

    FOR k FROM 1 TO logTable[n]:
        FOR i FROM 0 TO n - 2^k:
            st[k][i] = max(st[k - 1][i], st[k - 1][i + 2^(k - 1)])

PROCEDURE queryMax(left, right):
    k = logTable[right - left + 1]
    RETURN max(st[k][left], st[k][right - 2^k + 1])`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

class RMQMax {
private:
    int n;
    std::vector<int> lg;
    std::vector<std::vector<int>> st;

public:
    explicit RMQMax(const std::vector<int>& arr)
        : n(static_cast<int>(arr.size())), lg(n + 1, 0) {
        for (int i = 2; i <= n; ++i) {
            lg[i] = lg[i / 2] + 1;
        }
        int levels = n > 0 ? lg[n] + 1 : 0;
        st.assign(levels, std::vector<int>(n));

        for (int i = 0; i < n; ++i) {
            st[0][i] = arr[i];
        }
        for (int k = 1; k < levels; ++k) {
            int half = 1 << (k - 1);
            int limit = n - (1 << k);
            for (int i = 0; i <= limit; ++i) {
                st[k][i] = std::max(st[k - 1][i], st[k - 1][i + half]);
            }
        }
    }

    int query(int left, int right) const {
        int k = lg[right - left + 1];
        return std::max(st[k][left], st[k][right - (1 << k) + 1]);
    }
};

int main() {
    std::vector<int> arr = {2, 9, 4, 7, 1, 8, 3, 6};
    RMQMax rmq(arr);

    std::cout << "Max(0, 2) = " << rmq.query(0, 2) << "\\n";
    std::cout << "Max(2, 4) = " << rmq.query(2, 4) << "\\n";
    std::cout << "Max(4, 7) = " << rmq.query(4, 7) << "\\n";
    std::cout << "Max(6, 7) = " << rmq.query(6, 7) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1) query (O(n log n) build)',
      averageTime: 'O(1) query (O(n log n) build)',
      worstTime: 'O(1) query (O(n log n) build)',
      space: 'O(n log n)',
      explanation:
        'Building fills O(n log n) entries by combining adjacent blocks of length 2^(k-1). Each query performs two table reads and one max comparison in O(1) time.',
    },
    example: {
      input: 'arr = [2, 9, 4, 7, 1, 8, 3, 6]. Queries: (0,2), (2,4), (4,7), (6,7).',
      table: {
        headers: ['Query [l, r]', 'Length', 'k = floor(log2 len)', 'Blocks Compared', 'Result'],
        rows: [
          ['[0, 2]', '3', '1 (block 2)', 'st[1][0]=9, st[1][1]=9', '9'],
          ['[2, 4]', '3', '1 (block 2)', 'st[1][2]=7, st[1][3]=7', '7'],
          ['[4, 7]', '4', '2 (block 4)', 'st[2][4]=8, st[2][4]=8', '8'],
          ['[6, 7]', '2', '1 (block 2)', 'st[1][6]=6, st[1][6]=6', '6'],
        ],
      },
      output: 'Max(0,2) = 9, Max(2,4) = 7, Max(4,7) = 8, Max(6,7) = 6.',
    },
  },

  'suffix-array': {
    id: 'suffix-array',
    name: 'Suffix Array',
    shortDescription: 'Stores starting indices of all suffixes sorted lexicographically via prefix doubling.',
    difficulty: 'Hard',
    categories: ['advanced-ds'],
    versionNote: 'Prefix Doubling O(n log^2 n) / O(n log n) Explanation',
    introduction: {
      summary:
        'A Suffix Array lists the starting indices of every suffix of a string in sorted lexicographical order. Prefix doubling constructs it by sorting suffixes first by length 1, then repeatedly pairing each suffix’s rank with the rank k positions ahead (k = 1, 2, 4, ...). Using comparison sort gives O(n log^2 n) time, while replacing the sort step with two passes of counting (radix) sort reduces construction to O(n log n).',
      whatItDoes:
        'Produces the sorted permutation of all suffix start indices in a string using compact array storage.',
      whenToUse:
        'Use for fast substring search via binary search, counting distinct substrings (with Kasai’s LCP array), finding longest repeated substrings, and text compression.',
    },
    pseudocode: `PROCEDURE buildSuffixArray(s):
    n = length of s
    sa = [0, 1, ..., n - 1]
    rank[i] = integer code of s[i] for i in 0..n-1
    k = 1

    WHILE k < n:
        // Compare suffixes i and j using pair (rank[i], rank[i + k])
        // Use -1 when index + k >= n (shorter suffix comes first)
        sort sa by pair (rank[i], (i + k < n ? rank[i + k] : -1))

        // Note: Replacing comparison sort with 2-pass radix sort yields O(n log n)
        tempRank[sa[0]] = 0
        FOR i FROM 1 TO n - 1:
            sameFirst  = (rank[sa[i]] == rank[sa[i - 1]])
            secondCurr = (sa[i] + k < n ? rank[sa[i] + k] : -1)
            secondPrev = (sa[i - 1] + k < n ? rank[sa[i - 1] + k] : -1)
            tempRank[sa[i]] = tempRank[sa[i - 1]] + (sameFirst AND secondCurr == secondPrev ? 0 : 1)

        rank = tempRank
        IF rank[sa[n - 1]] == n - 1:
            BREAK       // All ranks are unique; sorting is complete
        k = k * 2

    RETURN sa`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>

// Builds the suffix array using prefix doubling with std::sort: O(n log^2 n).
// Replacing std::sort with two passes of counting (radix) sort over ranks
// reduces each doubling round to O(n), achieving O(n log n) total time.
std::vector<int> buildSuffixArray(const std::string& s) {
    int n = static_cast<int>(s.size());
    std::vector<int> sa(n);
    std::vector<int> rank(n);
    std::vector<int> tempRank(n);

    std::iota(sa.begin(), sa.end(), 0);
    for (int i = 0; i < n; ++i) {
        rank[i] = static_cast<unsigned char>(s[i]);
    }

    for (int k = 1; k < n; k *= 2) {
        auto cmp = [&](int a, int b) {
            if (rank[a] != rank[b]) {
                return rank[a] < rank[b];
            }
            int ra = (a + k < n) ? rank[a + k] : -1;
            int rb = (b + k < n) ? rank[b + k] : -1;
            return ra < rb;
        };

        std::sort(sa.begin(), sa.end(), cmp);

        tempRank[sa[0]] = 0;
        for (int i = 1; i < n; ++i) {
            bool same = !cmp(sa[i - 1], sa[i]) && !cmp(sa[i], sa[i - 1]);
            tempRank[sa[i]] = tempRank[sa[i - 1]] + (same ? 0 : 1);
        }
        rank.swap(tempRank);

        // Stop early once every suffix has a unique rank.
        if (rank[sa[n - 1]] == n - 1) {
            break;
        }
    }
    return sa;
}

int main() {
    std::string s = "banana";
    std::vector<int> sa = buildSuffixArray(s);

    std::cout << "SA = [";
    for (size_t i = 0; i < sa.size(); ++i) {
        if (i > 0) std::cout << ", ";
        std::cout << sa[i];
    }
    std::cout << "]\\n";

    std::cout << "Sorted suffixes:\\n";
    for (int idx : sa) {
        std::cout << "  " << idx << ": " << s.substr(idx) << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(n log n)',
      averageTime: 'O(n log^2 n) with comparison sort / O(n log n) with radix sort',
      worstTime: 'O(n log^2 n) with comparison sort / O(n log n) with radix sort',
      space: 'O(n)',
      explanation:
        'Prefix doubling executes at most ceil(log2(n)) rounds. Sorting pairs with std::sort takes O(n log n) per round (O(n log^2 n) total), whereas two passes of counting sort over bounded integer ranks take O(n) per round (O(n log n) total). Only linear arrays of size n are stored.',
    },
    example: {
      input: 's = "banana" (n = 6). Initial ranks: a=0, b=1, n=2 -> [1, 0, 2, 0, 2, 0].',
      table: {
        headers: ['Round k', 'Sort Keys (r[i], r[i+k])', 'Order sa', 'Updated Ranks'],
        rows: [
          ['k = 1', '0:(1,0) 1:(0,2) 2:(2,0) 3:(0,2) 4:(2,0) 5:(0,-1)', '[5, 1, 3, 0, 2, 4]', 'r[5]=0, r[1]=r[3]=1, r[0]=2, r[2]=r[4]=3'],
          ['k = 2', '0:(2,3) 1:(1,1) 2:(3,3) 3:(1,0) 4:(3,-1) 5:(0,-1)', '[5, 3, 1, 0, 4, 2]', '0, 1, 2, 3, 4, 5 (all unique -> stop)'],
        ],
      },
      output: 'SA = [5, 3, 1, 0, 4, 2] ("a", "ana", "anana", "banana", "na", "nana").',
    },
  },

  'lru-cache': {
    id: 'lru-cache',
    name: 'LRU Cache',
    shortDescription: 'Evicts the least recently used entry in O(1) by combining a doubly linked list with a hash map.',
    difficulty: 'Medium',
    categories: ['advanced-ds'],
    versionNote: 'Doubly Linked List + Hash Map',
    introduction: {
      summary:
        'An LRU (Least Recently Used) cache maintains entries in recency order using a doubly linked list—most recently used at the front, least recently used at the back. A hash map stores each key’s list node pointer so get, update, insert, and eviction all run in O(1) time.',
      whatItDoes:
        'Caches up to capacity key-value pairs, promoting accessed items to most recent and evicting the oldest unused item when full.',
      whenToUse:
        'Use for bounded memory caches in databases, operating system page replacement, web servers, or memoization layers where recent items are likely to be reused.',
    },
    pseudocode: `STATE:
    capacity
    dll = doubly linked list storing (key, value) from MRU (front) to LRU (back)
    map = hash map from key -> iterator/pointer to node in dll

PROCEDURE get(key):
    IF key is not in map:
        RETURN -1
    move map[key] node to front of dll
    RETURN value stored in map[key]

PROCEDURE put(key, value):
    IF key is in map:
        update value in map[key]
        move map[key] node to front of dll
        RETURN

    IF size of dll == capacity:
        evictedKey = key of back node in dll
        remove back node from dll
        erase evictedKey from map

    insert (key, value) at front of dll
    map[key] = iterator/pointer to new front node`,
    cppCode: `#include <iostream>
#include <list>
#include <unordered_map>
#include <utility>

class LRUCache {
private:
    int capacity;
    // Front = most recently used (MRU), Back = least recently used (LRU).
    std::list<std::pair<int, int>> dll;
    std::unordered_map<int, std::list<std::pair<int, int>>::iterator> pos;

public:
    explicit LRUCache(int cap) : capacity(cap) {}

    int get(int key) {
        auto it = pos.find(key);
        if (it == pos.end()) {
            return -1;
        }
        // Splice existing node to the front in O(1) without reallocating.
        dll.splice(dll.begin(), dll, it->second);
        return it->second->second;
    }

    void put(int key, int value) {
        if (capacity <= 0) {
            return;
        }
        auto it = pos.find(key);
        if (it != pos.end()) {
            it->second->second = value;
            dll.splice(dll.begin(), dll, it->second);
            return;
        }
        if (static_cast<int>(dll.size()) == capacity) {
            int lruKey = dll.back().first;
            dll.pop_back();
            pos.erase(lruKey);
        }
        dll.emplace_front(key, value);
        pos[key] = dll.begin();
    }
};

int main() {
    LRUCache cache(2);
    cache.put(1, 10);
    cache.put(2, 20);
    std::cout << "get(1) = " << cache.get(1) << "\\n";
    cache.put(3, 30); // Evicts key 2
    std::cout << "get(2) = " << cache.get(2) << "\\n";
    cache.put(4, 40); // Evicts key 1
    std::cout << "get(3) = " << cache.get(3) << "\\n";
    std::cout << "get(4) = " << cache.get(4) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(1)',
      worstTime: 'O(n) rare hash collision',
      space: 'O(capacity)',
      explanation:
        'Hash map lookups take O(1) on average, and moving, inserting, or deleting a node in a doubly linked list (std::list::splice) takes strict O(1). Both structures store at most capacity entries.',
    },
    example: {
      input: 'Capacity = 2. Ops: put(1,10), put(2,20), get(1), put(3,30), get(2), put(4,40), get(3).',
      table: {
        headers: ['Operation', 'Return', 'Evicted', 'Cache State (MRU -> LRU)'],
        rows: [
          ['put(1, 10)', '—', '—', '[1:10]'],
          ['put(2, 20)', '—', '—', '[2:20, 1:10]'],
          ['get(1)', '10', '—', '[1:10, 2:20]'],
          ['put(3, 30)', '—', 'key 2', '[3:30, 1:10]'],
          ['get(2)', '-1', '—', '[3:30, 1:10]'],
          ['put(4, 40)', '—', 'key 1', '[4:40, 3:30]'],
          ['get(3)', '30', '—', '[3:30, 4:40]'],
        ],
      },
      output: 'get(1) = 10, get(2) = -1, get(3) = 30, get(4) = 40.',
    },
  },
};
