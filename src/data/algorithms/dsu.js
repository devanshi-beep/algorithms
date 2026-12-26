export const dsuAlgorithms = {
  'dsu-find': {
    id: 'dsu-find',
    name: 'DSU Find',
    shortDescription: 'Follows parent pointers from an element up to its set representative (root) without modifying links.',
    difficulty: 'Easy',
    categories: ['dsu'],
    versionNote: 'Basic Iterative/Recursive Find',
    introduction: {
      summary:
        'A Disjoint Set Union (DSU) represents each group as a rooted tree stored in a parent array where every root points to itself. The basic Find operation climbs parent pointers until it reaches that self-loop root, identifying which set an element belongs to.',
      whatItDoes:
        'Returns the unique representative (root) of the disjoint set containing a given element.',
      whenToUse:
        'Use as the foundational query to test whether two elements belong to the same group before adding optimizations like path compression.',
    },
    pseudocode: `PROCEDURE findRecursive(parent, x):
    IF parent[x] == x:
        RETURN x
    RETURN findRecursive(parent, parent[x])

PROCEDURE findIterative(parent, x):
    WHILE parent[x] != x:
        x = parent[x]
    RETURN x`,
    cppCode: `#include <iostream>
#include <numeric>
#include <vector>

class BasicDSU {
private:
    std::vector<int> parent;

public:
    explicit BasicDSU(int n) : parent(n) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    // Directly sets parent[child] = root to demonstrate a skewed chain.
    void setParent(int child, int par) {
        parent[child] = par;
    }

    // Basic recursive Find without path compression.
    int findRecursive(int x) const {
        if (parent[x] == x) {
            return x;
        }
        return findRecursive(parent[x]);
    }

    // Basic iterative Find without path compression (O(1) extra space).
    int findIterative(int x) const {
        while (parent[x] != x) {
            x = parent[x];
        }
        return x;
    }

    void printParents() const {
        std::cout << "parent = [";
        for (size_t i = 0; i < parent.size(); ++i) {
            if (i > 0) std::cout << ", ";
            std::cout << parent[i];
        }
        std::cout << "]\\n";
    }
};

int main() {
    BasicDSU dsu(4);
    // Build chain: 0 -> 1 -> 2 -> 3
    dsu.setParent(0, 1);
    dsu.setParent(1, 2);
    dsu.setParent(2, 3);

    dsu.printParents();
    std::cout << "findRecursive(0) = " << dsu.findRecursive(0) << "\\n";
    std::cout << "findIterative(0) = " << dsu.findIterative(0) << "\\n";
    dsu.printParents(); // Unchanged without path compression
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(H)',
      worstTime: 'O(n)',
      space: 'O(1) iterative / O(H) recursive',
      explanation:
        'Without balancing or path compression, repeated unions can form a skewed chain of height H = n - 1, making Find linear in the worst case. If the element is already a root, Find finishes in O(1).',
    },
    example: {
      input: 'parent = [1, 2, 3, 3] representing chain 0 -> 1 -> 2 -> 3. Call find(0).',
      table: {
        headers: ['Step', 'Current x', 'parent[x]', 'Is Root?', 'Next Action'],
        rows: [
          ['1', '0', '1', 'No', 'Move to x = 1'],
          ['2', '1', '2', 'No', 'Move to x = 2'],
          ['3', '2', '3', 'No', 'Move to x = 3'],
          ['4', '3', '3', 'Yes', 'Return root 3'],
        ],
      },
      output: 'find(0) = 3; parent remains [1, 2, 3, 3] (no compression performed).',
    },
  },

  'dsu-union': {
    id: 'dsu-union',
    name: 'DSU Union',
    shortDescription: 'Merges two disjoint sets by finding their roots and linking one root under the other.',
    difficulty: 'Easy',
    categories: ['dsu'],
    versionNote: 'Basic Union Operation',
    introduction: {
      summary:
        'The Union operation merges the sets containing elements x and y. It first calls Find on both elements to locate their roots; if the roots differ, it attaches one root as the child of the other so both trees become a single set.',
      whatItDoes:
        'Combines two separate sets into one and returns whether an actual merge took place.',
      whenToUse:
        'Use to dynamically group elements together as equivalence relations or undirected edges arrive (ideally paired with union by rank/size and path compression).',
    },
    pseudocode: `PROCEDURE unionSets(parent, x, y):
    rootX = find(parent, x)
    rootY = find(parent, y)

    IF rootX == rootY:
        RETURN FALSE    // Already in the same set

    parent[rootY] = rootX
    RETURN TRUE`,
    cppCode: `#include <iostream>
#include <numeric>
#include <utility>
#include <vector>

class BasicDSU {
private:
    std::vector<int> parent;

public:
    explicit BasicDSU(int n) : parent(n) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) const {
        while (parent[x] != x) {
            x = parent[x];
        }
        return x;
    }

    // Attaches rootY directly under rootX without balancing heuristics.
    bool unite(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);
        if (rootX == rootY) {
            return false;
        }
        parent[rootY] = rootX;
        return true;
    }

    void printParents() const {
        std::cout << "[";
        for (size_t i = 0; i < parent.size(); ++i) {
            if (i > 0) std::cout << ", ";
            std::cout << parent[i];
        }
        std::cout << "]";
    }
};

int main() {
    BasicDSU dsu(5);
    std::vector<std::pair<int, int>> ops = {{0, 1}, {2, 3}, {1, 3}, {0, 2}};

    for (const auto& op : ops) {
        int x = op.first;
        int y = op.second;
        bool merged = dsu.unite(x, y);
        std::cout << "union(" << x << ", " << y << ") -> merged="
                  << (merged ? "true" : "false") << ", parent=";
        dsu.printParents();
        std::cout << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(H)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Union itself performs just two Find calls and a single pointer update. Without rank/size heuristics or path compression, tree height H can grow up to n - 1, giving O(n) worst-case time per operation while storing n parent entries.',
    },
    example: {
      input: 'n = 5, initial parent = [0, 1, 2, 3, 4]. Operations: (0,1), (2,3), (1,3), (0,2).',
      table: {
        headers: ['Operation', 'rootX, rootY', 'Merged?', 'Link Update', 'parent Array'],
        rows: [
          ['union(0, 1)', '0, 1', 'true', 'parent[1] = 0', '[0, 0, 2, 3, 4]'],
          ['union(2, 3)', '2, 3', 'true', 'parent[3] = 2', '[0, 0, 2, 2, 4]'],
          ['union(1, 3)', '0, 2', 'true', 'parent[2] = 0', '[0, 0, 0, 2, 4]'],
          ['union(0, 2)', '0, 0', 'false', 'None (same set)', '[0, 0, 0, 2, 4]'],
        ],
      },
      output: 'Final parent = [0, 0, 0, 2, 4] (sets {0,1,2,3} and {4}).',
    },
  },

  'path-compression': {
    id: 'path-compression',
    name: 'Path Compression',
    shortDescription: 'Flattens a DSU tree during Find by pointing every visited node directly to the root.',
    difficulty: 'Easy',
    categories: ['dsu'],
    versionNote: '',
    introduction: {
      summary:
        'Path compression is a simple yet powerful optimization applied during Find. As the search returns from the root, every node along the traversed path has its parent pointer rewritten directly to the root, drastically shrinking future lookup chains.',
      whatItDoes:
        'Finds the set root while rewiring every visited node along the path to point straight to that root.',
      whenToUse:
        'Use in virtually every DSU implementation—especially alongside union by rank or size—to make repeated queries effectively constant time.',
    },
    pseudocode: `PROCEDURE find(parent, x):
    IF parent[x] != x:
        parent[x] = find(parent, parent[x])
    RETURN parent[x]`,
    cppCode: `#include <iostream>
#include <numeric>
#include <vector>

class CompressedDSU {
private:
    std::vector<int> parent;

public:
    explicit CompressedDSU(int n) : parent(n) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    void setParent(int child, int par) {
        parent[child] = par;
    }

    // Flattens every node on the path directly to the root during unwinding.
    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    void printParents(const char* label) const {
        std::cout << label << " = [";
        for (size_t i = 0; i < parent.size(); ++i) {
            if (i > 0) std::cout << ", ";
            std::cout << parent[i];
        }
        std::cout << "]\\n";
    }
};

int main() {
    CompressedDSU dsu(4);
    // Skewed chain: 0 -> 1 -> 2 -> 3
    dsu.setParent(0, 1);
    dsu.setParent(1, 2);
    dsu.setParent(2, 3);

    dsu.printParents("Before find(0)");
    std::cout << "First find(0) = " << dsu.find(0) << "\\n";
    dsu.printParents("After first find(0)");
    std::cout << "Second find(0) = " << dsu.find(0) << " (direct jump to root)\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(alpha(n)) amortized with rank/size',
      worstTime: 'O(log n) amortized alone',
      space: 'O(H) recursion stack (O(1) iterative two-pass)',
      explanation:
        'Combined with union by rank or size, path compression achieves O(alpha(n)) amortized time per operation (inverse Ackermann, <= 4 for all practical n). Alone without rank/size, amortized cost is O(log n) per operation.',
    },
    example: {
      input: 'Chain 0 -> 1 -> 2 -> 3 with parent = [1, 2, 3, 3]. Call find(0) twice.',
      table: {
        headers: ['Call / Step', 'Node x', 'Old parent[x]', 'New parent[x]', 'parent Array'],
        rows: [
          ['1st find(0) descend', '0 -> 1 -> 2 -> 3', '—', 'Root found: 3', '[1, 2, 3, 3]'],
          ['Unwind at 2', '2', '3', '3', '[1, 2, 3, 3]'],
          ['Unwind at 1', '1', '2', '3', '[1, 3, 3, 3]'],
          ['Unwind at 0', '0', '1', '3', '[3, 3, 3, 3]'],
          ['2nd find(0)', '0', '3', '3 (1 jump!)', '[3, 3, 3, 3]'],
        ],
      },
      output: 'Both calls return 3; after the first call, parent becomes [3, 3, 3, 3].',
    },
  },

  'union-by-rank': {
    id: 'union-by-rank',
    name: 'Union by Rank',
    shortDescription: 'Always attaches the shallower tree under the root of the taller tree to keep height logarithmic.',
    difficulty: 'Easy',
    categories: ['dsu'],
    versionNote: '',
    introduction: {
      summary:
        'Union by rank stores an upper bound on each tree’s height called its rank. When merging two distinct roots, the root with smaller rank becomes a child of the root with larger rank, and the winning root’s rank increases by 1 only when both ranks were equal.',
      whatItDoes:
        'Keeps DSU trees balanced by bounding maximum tree height to at most floor(log2(n)).',
      whenToUse:
        'Use whenever building a DSU—especially combined with path compression—to guarantee fast worst-case tree height without needing exact component counts.',
    },
    pseudocode: `INITIALIZE parent[i] = i and rank[i] = 0 for all i in 0..n-1

PROCEDURE find(x):
    IF parent[x] != x:
        parent[x] = find(parent[x])
    RETURN parent[x]

PROCEDURE unionByRank(x, y):
    rootX = find(x)
    rootY = find(y)
    IF rootX == rootY:
        RETURN FALSE

    IF rank[rootX] < rank[rootY]:
        parent[rootX] = rootY
    ELSE IF rank[rootX] > rank[rootY]:
        parent[rootY] = rootX
    ELSE:
        parent[rootY] = rootX
        rank[rootX] = rank[rootX] + 1
    RETURN TRUE`,
    cppCode: `#include <iostream>
#include <numeric>
#include <string>
#include <utility>
#include <vector>

class UnionByRankDSU {
private:
    std::vector<int> parent;
    std::vector<int> rank;

public:
    explicit UnionByRankDSU(int n) : parent(n), rank(n, 0) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    bool unite(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);
        if (rootX == rootY) {
            return false;
        }
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            ++rank[rootX];
        }
        return true;
    }

    void printState(const char* op) const {
        std::cout << op << " -> parent=[";
        for (size_t i = 0; i < parent.size(); ++i) {
            if (i > 0) std::cout << ",";
            std::cout << parent[i];
        }
        std::cout << "], rank=[";
        for (size_t i = 0; i < rank.size(); ++i) {
            if (i > 0) std::cout << ",";
            std::cout << rank[i];
        }
        std::cout << "]\\n";
    }
};

int main() {
    UnionByRankDSU dsu(5);
    std::vector<std::pair<int, int>> ops = {{0, 1}, {2, 3}, {0, 2}, {4, 1}};
    for (const auto& op : ops) {
        int x = op.first;
        int y = op.second;
        dsu.unite(x, y);
        std::string label = "union(" + std::to_string(x) + "," + std::to_string(y) + ")";
        dsu.printState(label.c_str());
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(alpha(n)) amortized (with path compression)',
      worstTime: 'O(log n) alone / O(alpha(n)) amortized with compression',
      space: 'O(n)',
      explanation:
        'A tree of rank r contains at least 2^r nodes, so rank never exceeds floor(log2(n)). Paired with path compression, each operation runs in amortized O(alpha(n)) time using two arrays of size n.',
    },
    example: {
      input: 'n = 5, parent = [0,1,2,3,4], rank = [0,0,0,0,0]. Unions: (0,1), (2,3), (0,2), (4,1).',
      table: {
        headers: ['Operation', 'Roots (Rank)', 'Attachment', 'parent', 'rank'],
        rows: [
          ['union(0, 1)', '0(0), 1(0)', 'parent[1]=0, rank[0]+=1', '[0,0,2,3,4]', '[1,0,0,0,0]'],
          ['union(2, 3)', '2(0), 3(0)', 'parent[3]=2, rank[2]+=1', '[0,0,2,2,4]', '[1,0,1,0,0]'],
          ['union(0, 2)', '0(1), 2(1)', 'parent[2]=0, rank[0]+=1', '[0,0,0,2,4]', '[2,0,1,0,0]'],
          ['union(4, 1)', '4(0), 0(2)', 'parent[4]=0 (rank unchanged)', '[0,0,0,2,0]', '[2,0,1,0,0]'],
        ],
      },
      output: 'All 5 nodes form one balanced tree rooted at 0 with rank 2.',
    },
  },

  'union-by-size': {
    id: 'union-by-size',
    name: 'Union by Size',
    shortDescription: 'Always attaches the smaller component under the larger component while tracking exact set sizes.',
    difficulty: 'Easy',
    categories: ['dsu'],
    versionNote: '',
    introduction: {
      summary:
        'Union by size tracks the number of elements in each rooted tree at its root node. When merging two distinct sets, the root of the smaller tree becomes a child of the root of the larger tree, and the larger root’s size grows by the smaller tree’s size.',
      whatItDoes:
        'Balances DSU trees to logarithmic height while maintaining exact component sizes in O(1) per root query.',
      whenToUse:
        'Use whenever you need balanced DSU performance AND want to query component sizes directly (for example, largest island, group size checks, or merging sets).',
    },
    pseudocode: `INITIALIZE parent[i] = i and size[i] = 1 for all i in 0..n-1

PROCEDURE find(x):
    IF parent[x] != x:
        parent[x] = find(parent[x])
    RETURN parent[x]

PROCEDURE unionBySize(x, y):
    rootX = find(x)
    rootY = find(y)
    IF rootX == rootY:
        RETURN FALSE

    IF size[rootX] < size[rootY]:
        swap(rootX, rootY)

    parent[rootY] = rootX
    size[rootX] = size[rootX] + size[rootY]
    RETURN TRUE`,
    cppCode: `#include <iostream>
#include <numeric>
#include <utility>
#include <vector>

class UnionBySizeDSU {
private:
    std::vector<int> parent;
    std::vector<int> sz;

public:
    explicit UnionBySizeDSU(int n) : parent(n), sz(n, 1) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    bool unite(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);
        if (rootX == rootY) {
            return false;
        }
        // Always attach the smaller tree under the larger tree.
        if (sz[rootX] < sz[rootY]) {
            std::swap(rootX, rootY);
        }
        parent[rootY] = rootX;
        sz[rootX] += sz[rootY];
        return true;
    }

    int componentSize(int x) {
        return sz[find(x)];
    }
};

int main() {
    UnionBySizeDSU dsu(6);
    std::vector<std::pair<int, int>> ops = {{0, 1}, {1, 2}, {3, 4}, {4, 2}};

    for (const auto& op : ops) {
        int x = op.first;
        int y = op.second;
        dsu.unite(x, y);
        std::cout << "union(" << x << ", " << y << ") -> root=" << dsu.find(x)
                  << ", size=" << dsu.componentSize(x) << "\\n";
    }
    std::cout << "componentSize(5) = " << dsu.componentSize(5) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(alpha(n)) amortized (with path compression)',
      worstTime: 'O(log n) alone / O(alpha(n)) amortized with compression',
      space: 'O(n)',
      explanation:
        'Each time a node moves to a new parent, its component size at least doubles, so tree depth never exceeds floor(log2(n)). Combined with path compression, amortized time per operation is O(alpha(n)).',
    },
    example: {
      input: 'n = 6, initial size = [1,1,1,1,1,1]. Unions: (0,1), (1,2), (3,4), (4,2).',
      table: {
        headers: ['Operation', 'Roots (Size)', 'Attachment', 'New Root Size', 'Components'],
        rows: [
          ['union(0, 1)', '0(1), 1(1)', 'parent[1] = 0', 'size[0] = 2', '{0,1}, {2}, {3}, {4}, {5}'],
          ['union(1, 2)', '0(2), 2(1)', 'parent[2] = 0', 'size[0] = 3', '{0,1,2}, {3}, {4}, {5}'],
          ['union(3, 4)', '3(1), 4(1)', 'parent[4] = 3', 'size[3] = 2', '{0,1,2}, {3,4}, {5}'],
          ['union(4, 2)', '3(2), 0(3)', 'parent[3] = 0', 'size[0] = 5', '{0,1,2,3,4}, {5}'],
        ],
      },
      output: 'Component containing 0..4 has root 0 and size 5; node 5 remains isolated with size 1.',
    },
  },

  'cycle-detection-dsu': {
    id: 'cycle-detection-dsu',
    name: 'Cycle Detection using DSU',
    shortDescription: 'Detects cycles in an undirected graph by checking if an edge connects two vertices already in the same set.',
    difficulty: 'Medium',
    categories: ['dsu'],
    versionNote: '',
    introduction: {
      summary:
        'In an undirected graph processed edge by edge, adding an edge (u, v) whose endpoints already share the same DSU root creates a second path between them—forming a cycle. Otherwise, uniting their sets merges two previously disconnected components without introducing a cycle.',
      whatItDoes:
        'Determines whether an undirected graph contains any cycle while scanning its edge list once.',
      whenToUse:
        'Use when processing undirected graphs provided as edge lists, finding redundant connections, or validating whether a graph is a tree/forest (not suitable for directed graphs).',
    },
    pseudocode: `PROCEDURE hasCycle(numVertices, edges):
    initialize DSU with numVertices singleton sets

    FOR each undirected edge (u, v) in edges:
        rootU = find(u)
        rootV = find(v)
        IF rootU == rootV:
            RETURN TRUE     // Edge (u, v) closes a cycle
        union(rootU, rootV)

    RETURN FALSE`,
    cppCode: `#include <iostream>
#include <numeric>
#include <utility>
#include <vector>

class DSU {
private:
    std::vector<int> parent;
    std::vector<int> rank;

public:
    explicit DSU(int n) : parent(n), rank(n, 0) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    // Returns false if x and y were already connected (cycle detected).
    bool unite(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);
        if (rootX == rootY) {
            return false;
        }
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            ++rank[rootX];
        }
        return true;
    }
};

bool hasCycle(int n, const std::vector<std::pair<int, int>>& edges) {
    DSU dsu(n);
    for (const auto& edge : edges) {
        int u = edge.first;
        int v = edge.second;
        if (!dsu.unite(u, v)) {
            std::cout << "Cycle detected at edge (" << u << ", " << v << ")\\n";
            return true;
        }
        std::cout << "Added edge (" << u << ", " << v << ") - no cycle yet\\n";
    }
    return false;
}

int main() {
    std::vector<std::pair<int, int>> edges = {{0, 1}, {1, 2}, {2, 3}, {3, 0}};
    bool cycle = hasCycle(4, edges);
    std::cout << "Graph contains cycle: " << (cycle ? "true" : "false") << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(E * alpha(V))',
      worstTime: 'O(E * alpha(V))',
      space: 'O(V)',
      explanation:
        'Each of the E undirected edges performs one union check (two finds and at most one merge) in amortized O(alpha(V)) time. Unlike DFS, no adjacency list is needed—only the DSU arrays of size V.',
    },
    example: {
      input: 'V = 4 vertices (0..3), undirected edges = [(0,1), (1,2), (2,3), (3,0)].',
      table: {
        headers: ['Edge', 'find(u), find(v)', 'Same Root?', 'Action'],
        rows: [
          ['(0, 1)', '0, 1', 'No', 'Union sets -> {0,1}, {2}, {3}'],
          ['(1, 2)', '0, 2', 'No', 'Union sets -> {0,1,2}, {3}'],
          ['(2, 3)', '0, 3', 'No', 'Union sets -> {0,1,2,3}'],
          ['(3, 0)', '0, 0', 'Yes', 'Cycle detected! Return true'],
        ],
      },
      output: 'Cycle detected at edge (3, 0). Graph contains cycle: true.',
    },
  },

  'connected-components-dsu': {
    id: 'connected-components-dsu',
    name: 'Connected Components (DSU)',
    shortDescription: 'Counts connected components in an undirected graph by decrementing a counter on every successful union.',
    difficulty: 'Easy',
    categories: ['dsu'],
    versionNote: '',
    introduction: {
      summary:
        'Initially, an edgeless graph of V vertices has V isolated connected components. Processing each edge via DSU merges two distinct components whenever its endpoints have different roots, decrementing the live component count by 1 without ever needing to build an adjacency list.',
      whatItDoes:
        'Tracks the exact number of connected components in an undirected graph as edges are added dynamically.',
      whenToUse:
        'Use for online connectivity queries, counting islands or friend circles, or finding the minimum edges needed to connect a network.',
    },
    pseudocode: `PROCEDURE countComponents(numVertices, edges):
    initialize DSU with numVertices singleton sets
    components = numVertices

    FOR each undirected edge (u, v) in edges:
        IF union(u, v) merges two distinct sets:
            components = components - 1

    RETURN components`,
    cppCode: `#include <iostream>
#include <numeric>
#include <utility>
#include <vector>

class ComponentDSU {
private:
    std::vector<int> parent;
    std::vector<int> sz;
    int components;

public:
    explicit ComponentDSU(int n) : parent(n), sz(n, 1), components(n) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    bool unite(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);
        if (rootX == rootY) {
            return false;
        }
        if (sz[rootX] < sz[rootY]) {
            std::swap(rootX, rootY);
        }
        parent[rootY] = rootX;
        sz[rootX] += sz[rootY];
        --components;
        return true;
    }

    int count() const {
        return components;
    }
};

int main() {
    int n = 6;
    std::vector<std::pair<int, int>> edges = {{0, 1}, {1, 2}, {3, 4}, {0, 2}};

    ComponentDSU dsu(n);
    std::cout << "Initial components: " << dsu.count() << "\\n";
    for (const auto& edge : edges) {
        int u = edge.first;
        int v = edge.second;
        bool merged = dsu.unite(u, v);
        std::cout << "edge(" << u << ", " << v << ") merged="
                  << (merged ? "true" : "false")
                  << " -> components = " << dsu.count() << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(V + E * alpha(V))',
      averageTime: 'O(V + E * alpha(V))',
      worstTime: 'O(V + E * alpha(V))',
      space: 'O(V)',
      explanation:
        'Initializing the DSU takes O(V), and each of the E edges triggers one union taking amortized O(alpha(V)) time. The component counter is returned in O(1) at any step.',
    },
    example: {
      input: 'V = 6 vertices (0..5), edges = [(0,1), (1,2), (3,4), (0,2)].',
      table: {
        headers: ['Step / Edge', 'Merged?', 'Components Count', 'Component Groups'],
        rows: [
          ['Initial', '—', '6', '{0}, {1}, {2}, {3}, {4}, {5}'],
          ['(0, 1)', 'true', '5', '{0,1}, {2}, {3}, {4}, {5}'],
          ['(1, 2)', 'true', '4', '{0,1,2}, {3}, {4}, {5}'],
          ['(3, 4)', 'true', '3', '{0,1,2}, {3,4}, {5}'],
          ['(0, 2)', 'false', '3', '{0,1,2}, {3,4}, {5}'],
        ],
      },
      output: 'Final number of connected components = 3.',
    },
  },
};
