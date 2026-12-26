export const graphsAlgorithms = {
  dfs: {
    id: 'dfs',
    name: 'Depth-First Search (DFS)',
    shortDescription:
      'Explores a graph as deep as possible along each branch before backtracking.',
    difficulty: 'Easy',
    categories: ['graphs'],
    versionNote: 'Recursive Adjacency List DFS',
    introduction: {
      summary:
        'Depth-First Search (DFS) is a fundamental graph traversal algorithm that starts at a source vertex and follows outgoing edges as far as possible before backtracking to explore remaining branches. Using a visited array ensures every vertex and edge is examined at most once, even in cyclic graphs.',
      whatItDoes:
        'Visits every vertex reachable from a starting node in depth-first order using the call stack.',
      whenToUse:
        'Use DFS for reachability checks, path finding, cycle detection, topological sorting, finding connected components, and structural analyses like bridges and SCCs.',
    },
    pseudocode: `DFS(graph, node, visited, order):
    mark node as visited
    append node to order

    for each neighbor in graph[node]:
        if neighbor is not visited:
            DFS(graph, neighbor, visited, order)

RUN_DFS(graph, start):
    n = number of vertices in graph
    create boolean array visited[0..n-1] filled with false
    create empty list order
    DFS(graph, start, visited, order)
    return order`,
    cppCode: `#include <iostream>
#include <vector>

using namespace std;

// Recursive helper that visits a node and explores all unvisited neighbors.
void dfsHelper(int node, const vector<vector<int>>& adj,
               vector<bool>& visited, vector<int>& order) {
    visited[node] = true;
    order.push_back(node);

    for (int neighbor : adj[node]) {
        if (!visited[neighbor]) {
            dfsHelper(neighbor, adj, visited, order);
        }
    }
}

// Performs Depth-First Search starting from the given source vertex.
vector<int> dfs(const vector<vector<int>>& adj, int start) {
    int n = static_cast<int>(adj.size());
    vector<bool> visited(n, false);
    vector<int> order;
    dfsHelper(start, adj, visited, order);
    return order;
}

int main() {
    int n = 6;
    vector<vector<int>> adj(n);
    vector<pair<int, int>> edges = {
        {0, 1}, {0, 2}, {1, 3}, {1, 4}, {2, 5}
    };

    for (const auto& edge : edges) {
        adj[edge.first].push_back(edge.second);
        adj[edge.second].push_back(edge.first);
    }

    vector<int> order = dfs(adj, 0);
    cout << "DFS traversal from 0: ";
    for (int v : order) {
        cout << v << ' ';
    }
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(V + E)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'Each reachable vertex is visited once and every incident edge is inspected once (twice in undirected graphs), taking O(V + E) time. The visited array and recursion call stack require O(V) space in the worst case.',
    },
    example: {
      input:
        'Undirected graph with V = 6, edges = [(0,1), (0,2), (1,3), (1,4), (2,5)], start = 0',
      table: {
        headers: ['Step', 'Visiting', 'Unvisited Neighbors', 'Order So Far'],
        rows: [
          ['1', '0', '1, 2', '[0]'],
          ['2', '1', '3, 4', '[0, 1]'],
          ['3', '3', 'none (backtrack to 1)', '[0, 1, 3]'],
          ['4', '4', 'none (backtrack to 0)', '[0, 1, 3, 4]'],
          ['5', '2', '5', '[0, 1, 3, 4, 2]'],
          ['6', '5', 'none (done)', '[0, 1, 3, 4, 2, 5]'],
        ],
      },
      output: 'DFS traversal from 0: 0 1 3 4 2 5',
    },
  },

  'connected-components': {
    id: 'connected-components',
    name: 'Connected Components',
    shortDescription:
      'Partitions an undirected graph into maximal groups of mutually reachable vertices.',
    difficulty: 'Easy',
    categories: ['graphs'],
    versionNote: '',
    introduction: {
      summary:
        'A connected component in an undirected graph is a maximal subset of vertices where a path exists between every pair of vertices in the subset. By iterating over all vertices and launching a DFS from each unvisited vertex, we can discover, count, and label every component cleanly.',
      whatItDoes:
        'Finds the total number of connected components and groups each vertex with its component.',
      whenToUse:
        'Use this when you need to count isolated clusters, verify whether an undirected graph is fully connected, or precompute static reachability labels.',
    },
    pseudocode: `EXPLORE(graph, node, visited, component):
    mark node as visited
    append node to component

    for each neighbor in graph[node]:
        if neighbor is not visited:
            EXPLORE(graph, neighbor, visited, component)

CONNECTED_COMPONENTS(graph):
    n = number of vertices in graph
    create boolean array visited[0..n-1] filled with false
    create empty list components

    for vertex from 0 to n - 1:
        if vertex is not visited:
            create empty list component
            EXPLORE(graph, vertex, visited, component)
            append component to components

    return components`,
    cppCode: `#include <iostream>
#include <vector>

using namespace std;

// Collects all vertices belonging to the current connected component.
void explore(int node, const vector<vector<int>>& adj,
             vector<bool>& visited, vector<int>& component) {
    visited[node] = true;
    component.push_back(node);

    for (int neighbor : adj[node]) {
        if (!visited[neighbor]) {
            explore(neighbor, adj, visited, component);
        }
    }
}

// Finds all connected components in an undirected graph.
vector<vector<int>> findConnectedComponents(const vector<vector<int>>& adj) {
    int n = static_cast<int>(adj.size());
    vector<bool> visited(n, false);
    vector<vector<int>> components;

    for (int v = 0; v < n; ++v) {
        if (!visited[v]) {
            vector<int> component;
            explore(v, adj, visited, component);
            components.push_back(move(component));
        }
    }
    return components;
}

int main() {
    int n = 7;
    vector<vector<int>> adj(n);
    vector<pair<int, int>> edges = {
        {0, 1}, {1, 2}, {3, 4}
    };

    for (const auto& edge : edges) {
        adj[edge.first].push_back(edge.second);
        adj[edge.second].push_back(edge.first);
    }

    auto components = findConnectedComponents(adj);
    cout << "Total components: " << components.size() << "\\n";
    for (size_t i = 0; i < components.size(); ++i) {
        cout << "Component " << i << ": ";
        for (int v : components[i]) {
            cout << v << ' ';
        }
        cout << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(V + E)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'The outer loop inspects each vertex once, and DFS visits every vertex and undirected edge once across all components. Storage for visited flags, recursion depth, and component lists totals O(V) auxiliary space.',
    },
    example: {
      input:
        'Undirected graph with V = 7 (vertices 0..6), edges = [(0,1), (1,2), (3,4)]',
      table: {
        headers: ['Outer Loop Vertex', 'Already Visited?', 'DFS Discovers', 'Component ID'],
        rows: [
          ['0', 'No', '{0, 1, 2}', '0'],
          ['1', 'Yes', '—', '—'],
          ['2', 'Yes', '—', '—'],
          ['3', 'No', '{3, 4}', '1'],
          ['4', 'Yes', '—', '—'],
          ['5', 'No', '{5}', '2'],
          ['6', 'No', '{6}', '3'],
        ],
      },
      output: 'Total components: 4 → {0, 1, 2}, {3, 4}, {5}, {6}',
    },
  },

  'cycle-detection-graph': {
    id: 'cycle-detection-graph',
    name: 'Cycle Detection in Graphs',
    shortDescription:
      'Detects whether an undirected graph contains a cycle using DFS parent tracking.',
    difficulty: 'Medium',
    categories: ['graphs'],
    versionNote: 'Undirected Graph Cycle Detection via DFS',
    introduction: {
      summary:
        'In an undirected graph, every DFS step traverses an edge back to the parent vertex, which is not a cycle. A cycle exists if and only if DFS encounters an already-visited neighbor that is different from the current vertex’s immediate parent.',
      whatItDoes:
        'Checks all connected components of an undirected graph and returns true if any cycle exists.',
      whenToUse:
        'Use this to validate whether an undirected graph is a tree or forest, detect redundant connections, or prevent infinite loops before running tree-only algorithms.',
    },
    pseudocode: `HAS_CYCLE_DFS(graph, node, parent, visited):
    mark node as visited

    for each neighbor in graph[node]:
        if neighbor is not visited:
            if HAS_CYCLE_DFS(graph, neighbor, node, visited):
                return true
        else if neighbor != parent:
            return true

    return false

HAS_CYCLE(graph):
    n = number of vertices in graph
    create boolean array visited[0..n-1] filled with false

    for vertex from 0 to n - 1:
        if vertex is not visited:
            if HAS_CYCLE_DFS(graph, vertex, -1, visited):
                return true

    return false`,
    cppCode: `#include <iostream>
#include <vector>

using namespace std;

// Returns true if a back edge to a non-parent visited vertex is found.
bool hasCycleDfs(int node, int parent, const vector<vector<int>>& adj,
                 vector<bool>& visited) {
    visited[node] = true;

    for (int neighbor : adj[node]) {
        if (!visited[neighbor]) {
            if (hasCycleDfs(neighbor, node, adj, visited)) {
                return true;
            }
        } else if (neighbor != parent) {
            return true;
        }
    }
    return false;
}

// Checks every component of an undirected graph for cycles.
bool hasCycle(const vector<vector<int>>& adj) {
    int n = static_cast<int>(adj.size());
    vector<bool> visited(n, false);

    for (int v = 0; v < n; ++v) {
        if (!visited[v]) {
            if (hasCycleDfs(v, -1, adj, visited)) {
                return true;
            }
        }
    }
    return false;
}

int main() {
    int n = 5;
    vector<vector<int>> adj(n);
    vector<pair<int, int>> edges = {
        {0, 1}, {1, 2}, {2, 3}, {3, 4}, {4, 1}
    };

    for (const auto& edge : edges) {
        adj[edge.first].push_back(edge.second);
        adj[edge.second].push_back(edge.first);
    }

    cout << "Contains cycle: " << (hasCycle(adj) ? "Yes" : "No") << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'A cycle can be spotted immediately on the first few edges in the best case, while an acyclic graph forces a full traversal of all vertices and edges in O(V + E). The visited array and recursion stack take O(V) space.',
    },
    example: {
      input:
        'Undirected graph with V = 5, edges = [(0,1), (1,2), (2,3), (3,4), (4,1)]',
      table: {
        headers: ['Current Node', 'Parent', 'Neighbor Checked', 'Action'],
        rows: [
          ['0', '-1', '1', 'Unvisited → recurse into 1'],
          ['1', '0', '2', 'Unvisited → recurse into 2'],
          ['2', '1', '3', 'Unvisited → recurse into 3'],
          ['3', '2', '4', 'Unvisited → recurse into 4'],
          ['4', '3', '3', 'Visited and equals parent → ignore'],
          ['4', '3', '1', 'Visited and 1 != parent (3) → cycle found!'],
        ],
      },
      output: 'Contains cycle: Yes (cycle: 1 - 2 - 3 - 4 - 1)',
    },
  },

  dijkstra: {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    shortDescription:
      'Finds shortest paths from a single source in graphs with non-negative edge weights.',
    difficulty: 'Medium',
    categories: ['graphs'],
    versionNote: 'Min-Priority Queue Version',
    introduction: {
      summary:
        "Dijkstra's algorithm greedily settles vertices in increasing order of their tentative distance from a source vertex. Because all edge weights are non-negative, the first time a vertex is popped from the min-priority queue with its smallest distance, that distance is guaranteed to be optimal.",
      whatItDoes:
        'Computes the shortest-path distance from a source vertex to every other vertex in a non-negatively weighted graph.',
      whenToUse:
        'Use it for routing, navigation, and network latency problems whenever all edge weights are zero or positive. Avoid it if negative edges exist.',
    },
    pseudocode: `DIJKSTRA(graph, source):
    n = number of vertices in graph
    create array dist[0..n-1] filled with INFINITY
    dist[source] = 0
    create empty min-priority queue pq
    push (0, source) into pq

    while pq is not empty:
        (currentDist, u) = pop smallest distance pair from pq
        if currentDist > dist[u]:
            continue   // stale queue entry

        for each (v, weight) in graph[u]:
            newDist = dist[u] + weight
            if newDist < dist[v]:
                dist[v] = newDist
                push (newDist, v) into pq

    return dist`,
    cppCode: `#include <functional>
#include <iostream>
#include <limits>
#include <queue>
#include <utility>
#include <vector>

using namespace std;

// Computes single-source shortest paths using a min-priority queue.
// Requires all edge weights to be non-negative.
vector<long long> dijkstra(int source,
                           const vector<vector<pair<int, int>>>& adj) {
    const long long INF = numeric_limits<long long>::max() / 4;
    int n = static_cast<int>(adj.size());
    vector<long long> dist(n, INF);

    using State = pair<long long, int>; // (distance, vertex)
    priority_queue<State, vector<State>, greater<State>> pq;

    dist[source] = 0;
    pq.push({0, source});

    while (!pq.empty()) {
        long long currentDist = pq.top().first;
        int u = pq.top().second;
        pq.pop();

        // Skip outdated entries superseded by a shorter path.
        if (currentDist > dist[u]) {
            continue;
        }

        for (const auto& edge : adj[u]) {
            int v = edge.first;
            int weight = edge.second;
            long long newDist = dist[u] + weight;
            if (newDist < dist[v]) {
                dist[v] = newDist;
                pq.push({newDist, v});
            }
        }
    }
    return dist;
}

int main() {
    int n = 5;
    vector<vector<pair<int, int>>> adj(n);
    adj[0].push_back({1, 4});
    adj[0].push_back({2, 1});
    adj[2].push_back({1, 2});
    adj[1].push_back({3, 1});
    adj[2].push_back({3, 5});
    adj[3].push_back({4, 3});

    vector<long long> dist = dijkstra(0, adj);
    cout << "Shortest distances from 0:\\n";
    for (int i = 0; i < n; ++i) {
        cout << "  0 -> " << i << " = " << dist[i] << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O((V + E) log V)',
      averageTime: 'O((V + E) log V)',
      worstTime: 'O((V + E) log V)',
      space: 'O(V + E)',
      explanation:
        'Each edge relaxation may push a new entry into the binary min-heap, leading to at most O(E) heap pushes and O(log V) work per operation. Storing the adjacency list, distance array, and heap entries takes O(V + E) space.',
    },
    example: {
      input:
        'Directed graph V = 5, edges = [0→1(4), 0→2(1), 2→1(2), 1→3(1), 2→3(5), 3→4(3)], source = 0',
      table: {
        headers: ['Popped (dist, u)', 'Status', 'Relaxations Performed', 'dist Array'],
        rows: [
          ['(0, 0)', 'Settled', '0→1 (4), 0→2 (1)', '[0, 4, 1, ∞, ∞]'],
          ['(1, 2)', 'Settled', '2→1 (3 < 4), 2→3 (6)', '[0, 3, 1, 6, ∞]'],
          ['(3, 1)', 'Settled', '1→3 (4 < 6)', '[0, 3, 1, 4, ∞]'],
          ['(4, 1)', 'Stale (skip)', '—', '[0, 3, 1, 4, ∞]'],
          ['(4, 3)', 'Settled', '3→4 (7)', '[0, 3, 1, 4, 7]'],
          ['(6, 3)', 'Stale (skip)', '—', '[0, 3, 1, 4, 7]'],
          ['(7, 4)', 'Settled', 'none', '[0, 3, 1, 4, 7]'],
        ],
      },
      output: 'dist = [0, 3, 1, 4, 7]',
    },
  },

  'bellman-ford': {
    id: 'bellman-ford',
    name: 'Bellman-Ford Algorithm',
    shortDescription:
      'Computes single-source shortest paths with negative weights and detects negative cycles.',
    difficulty: 'Medium',
    categories: ['graphs'],
    versionNote: '',
    introduction: {
      summary:
        'Bellman-Ford relaxes every edge in the graph repeatedly for V - 1 full passes. Because any simple shortest path contains at most V - 1 edges, all reachable shortest distances converge after V - 1 rounds—unless a negative-weight cycle is reachable, which a final extra pass detects.',
      whatItDoes:
        'Finds shortest paths from a source vertex even with negative edge weights, and reports if a reachable negative cycle exists.',
      whenToUse:
        'Use Bellman-Ford when edges can have negative weights, such as currency arbitrage detection, difference-constraint systems, or distance-vector routing.',
    },
    pseudocode: `BELLMAN_FORD(n, edges, source):
    create array dist[0..n-1] filled with INFINITY
    dist[source] = 0

    repeat n - 1 times:
        updated = false
        for each edge (u, v, weight) in edges:
            if dist[u] != INFINITY and dist[u] + weight < dist[v]:
                dist[v] = dist[u] + weight
                updated = true
        if not updated:
            break

    hasNegativeCycle = false
    for each edge (u, v, weight) in edges:
        if dist[u] != INFINITY and dist[u] + weight < dist[v]:
            hasNegativeCycle = true
            break

    return (hasNegativeCycle, dist)`,
    cppCode: `#include <iostream>
#include <limits>
#include <vector>

using namespace std;

struct Edge {
    int u;
    int v;
    int weight;
};

struct BellmanFordResult {
    bool hasNegativeCycle;
    vector<long long> dist;
};

// Relaxes all edges up to n - 1 times and checks for reachable negative cycles.
BellmanFordResult bellmanFord(int n, const vector<Edge>& edges, int source) {
    const long long INF = numeric_limits<long long>::max() / 4;
    vector<long long> dist(n, INF);
    dist[source] = 0;

    for (int i = 0; i < n - 1; ++i) {
        bool updated = false;
        for (const Edge& e : edges) {
            if (dist[e.u] != INF && dist[e.u] + e.weight < dist[e.v]) {
                dist[e.v] = dist[e.u] + e.weight;
                updated = true;
            }
        }
        if (!updated) {
            break; // Early exit when distances have converged.
        }
    }

    // One more relaxation pass detects any reachable negative-weight cycle.
    bool hasNegCycle = false;
    for (const Edge& e : edges) {
        if (dist[e.u] != INF && dist[e.u] + e.weight < dist[e.v]) {
            hasNegCycle = true;
            break;
        }
    }

    return {hasNegCycle, dist};
}

int main() {
    int n = 4;
    vector<Edge> edges = {
        {0, 1, 4}, {0, 2, 5}, {1, 2, -3}, {2, 3, 2}
    };

    BellmanFordResult res = bellmanFord(n, edges, 0);
    if (res.hasNegativeCycle) {
        cout << "Reachable negative cycle detected!\\n";
    } else {
        cout << "Shortest distances from 0:\\n";
        for (int i = 0; i < n; ++i) {
            cout << "  0 -> " << i << " = " << res.dist[i] << "\\n";
        }
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(E)',
      averageTime: 'O(V · E)',
      worstTime: 'O(V · E)',
      space: 'O(V)',
      explanation:
        'With early stopping, if no edge relaxes on the first pass (or edges are ordered optimally) it can finish in O(E) time. In general and in the worst case, up to V - 1 passes scan all E edges for O(V · E) time using O(V) extra space for distances.',
    },
    example: {
      input:
        'Directed graph V = 4, edges = [0→1(4), 0→2(5), 1→2(-3), 2→3(2)], source = 0',
      table: {
        headers: ['Pass', 'Edge Relaxed', 'Update?', 'dist Array'],
        rows: [
          ['Init', '—', 'Set dist[0] = 0', '[0, ∞, ∞, ∞]'],
          ['1', '0→1 (4)', 'dist[1] = 4', '[0, 4, ∞, ∞]'],
          ['1', '0→2 (5)', 'dist[2] = 5', '[0, 4, 5, ∞]'],
          ['1', '1→2 (-3)', 'dist[2] = 4 + (-3) = 1', '[0, 4, 1, ∞]'],
          ['1', '2→3 (2)', 'dist[3] = 1 + 2 = 3', '[0, 4, 1, 3]'],
          ['2', 'All edges', 'No updates → early stop', '[0, 4, 1, 3]'],
          ['Check', 'All edges', 'No relaxation → no negative cycle', '[0, 4, 1, 3]'],
        ],
      },
      output: 'hasNegativeCycle = false, dist = [0, 4, 1, 3]',
    },
  },

  'floyd-warshall': {
    id: 'floyd-warshall',
    name: 'Floyd-Warshall Algorithm',
    shortDescription:
      'Computes shortest paths between every pair of vertices using dynamic programming.',
    difficulty: 'Medium',
    categories: ['graphs'],
    versionNote: '',
    introduction: {
      summary:
        'Floyd-Warshall is a concise dynamic programming algorithm that considers each vertex k as a possible intermediate stop between every pair (i, j). After processing all k from 0 to V - 1, the distance matrix holds the shortest path between every pair of vertices, and negative diagonal entries reveal negative cycles.',
      whatItDoes:
        'Calculates all-pairs shortest-path distances in a weighted directed or undirected graph.',
      whenToUse:
        'Use Floyd-Warshall on small or dense graphs (typically V ≤ 400–500) when you need distances between all vertex pairs or want transitive closure.',
    },
    pseudocode: `FLOYD_WARSHALL(n, adjMatrix):
    copy adjMatrix into dist[0..n-1][0..n-1]
    set dist[i][i] = 0 for every vertex i

    for k from 0 to n - 1:
        for i from 0 to n - 1:
            if dist[i][k] == INFINITY:
                continue
            for j from 0 to n - 1:
                if dist[k][j] == INFINITY:
                    continue
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]

    return dist   // negative cycle exists if any dist[i][i] < 0`,
    cppCode: `#include <iostream>
#include <limits>
#include <vector>

using namespace std;

const long long INF = numeric_limits<long long>::max() / 4;

// Computes all-pairs shortest paths in-place on the distance matrix.
// Returns true if a negative-weight cycle exists anywhere in the graph.
bool floydWarshall(vector<vector<long long>>& dist) {
    int n = static_cast<int>(dist.size());

    for (int k = 0; k < n; ++k) {
        for (int i = 0; i < n; ++i) {
            if (dist[i][k] == INF) continue;
            for (int j = 0; j < n; ++j) {
                if (dist[k][j] == INF) continue;
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }

    for (int i = 0; i < n; ++i) {
        if (dist[i][i] < 0) return true;
    }
    return false;
}

int main() {
    int n = 4;
    vector<vector<long long>> dist(n, vector<long long>(n, INF));
    for (int i = 0; i < n; ++i) dist[i][i] = 0;

    dist[0][1] = 3;
    dist[0][3] = 7;
    dist[1][0] = 8;
    dist[1][2] = 2;
    dist[2][0] = 5;
    dist[2][3] = 1;
    dist[3][0] = 2;

    bool hasNegCycle = floydWarshall(dist);
    cout << "Negative cycle: " << (hasNegCycle ? "Yes" : "No") << "\\n";
    cout << "All-pairs shortest distances:\\n";
    for (int i = 0; i < n; ++i) {
        for (int j = 0; j < n; ++j) {
            if (dist[i][j] == INF) cout << "INF ";
            else cout << dist[i][j] << " ";
        }
        cout << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(V³)',
      averageTime: 'O(V³)',
      worstTime: 'O(V³)',
      space: 'O(V²)',
      explanation:
        'Three nested loops each run across all V vertices, yielding O(V³) time regardless of edge density. Storing the all-pairs distance matrix requires O(V²) space.',
    },
    example: {
      input:
        'Directed graph V = 4, edges = [0→1(3), 0→3(7), 1→0(8), 1→2(2), 2→0(5), 2→3(1), 3→0(2)]',
      table: {
        headers: ['Intermediate k', 'Key Improvements', 'Matrix Rows [0 | 1 | 2 | 3]'],
        rows: [
          ['Init', 'Direct edges only', '[0,3,∞,7] | [8,0,2,∞] | [5,∞,0,1] | [2,∞,∞,0]'],
          ['k = 0', '1→3=15, 2→1=8, 3→1=5', '[0,3,∞,7] | [8,0,2,15] | [5,8,0,1] | [2,5,∞,0]'],
          ['k = 1', '0→2=5, 3→2=7', '[0,3,5,7] | [8,0,2,15] | [5,8,0,1] | [2,5,7,0]'],
          ['k = 2', '0→3=6, 1→0=7, 1→3=3', '[0,3,5,6] | [7,0,2,3] | [5,8,0,1] | [2,5,7,0]'],
          ['k = 3', '1→0=5, 2→0=3, 2→1=6', '[0,3,5,6] | [5,0,2,3] | [3,6,0,1] | [2,5,7,0]'],
        ],
      },
      output: 'Rows: [0,3,5,6], [5,0,2,3], [3,6,0,1], [2,5,7,0] (no negative cycle)',
    },
  },

  'prims-algorithm': {
    id: 'prims-algorithm',
    name: "Prim's Algorithm",
    shortDescription:
      'Grows a Minimum Spanning Tree outward from a start vertex by greedily picking the cheapest cut edge.',
    difficulty: 'Medium',
    categories: ['graphs'],
    versionNote: 'Min-Priority Queue Version',
    introduction: {
      summary:
        "Prim's algorithm constructs a Minimum Spanning Tree (MST) by starting from a single vertex and repeatedly adding the lowest-weight edge that connects a vertex inside the growing tree to a vertex outside it. A min-priority queue efficiently tracks candidate edges across the cut.",
      whatItDoes:
        'Connects all vertices of a weighted undirected graph with the minimum possible total edge weight and no cycles.',
      whenToUse:
        'Use Prim’s algorithm for network cabling, clustering, or road-design MST problems—especially on dense graphs where growing from one vertex is natural.',
    },
    pseudocode: `PRIMS_MST(graph, start):
    n = number of vertices in graph
    create boolean array inMST[0..n-1] filled with false
    create empty min-priority queue pq   // stores (weight, vertex, parent)
    push (0, start, -1) into pq

    totalWeight = 0
    create empty list mstEdges

    while pq is not empty:
        (weight, u, parent) = pop smallest weight entry from pq
        if inMST[u] is true:
            continue

        mark inMST[u] = true
        totalWeight = totalWeight + weight
        if parent != -1:
            append (parent, u, weight) to mstEdges

        for each (v, edgeWeight) in graph[u]:
            if inMST[v] is false:
                push (edgeWeight, v, u) into pq

    return (totalWeight, mstEdges)`,
    cppCode: `#include <functional>
#include <iostream>
#include <queue>
#include <tuple>
#include <utility>
#include <vector>

using namespace std;

struct MstEdge {
    int u;
    int v;
    int weight;
};

struct MstResult {
    long long totalWeight;
    vector<MstEdge> edges;
    bool isConnected;
};

// Builds a Minimum Spanning Tree starting from vertex start using a min-heap.
MstResult primMST(const vector<vector<pair<int, int>>>& adj, int start = 0) {
    int n = static_cast<int>(adj.size());
    vector<bool> inMST(n, false);

    using Entry = tuple<int, int, int>; // (weight, vertex, parent)
    priority_queue<Entry, vector<Entry>, greater<Entry>> pq;

    pq.push({0, start, -1});
    long long totalWeight = 0;
    int visitedCount = 0;
    vector<MstEdge> mstEdges;

    while (!pq.empty()) {
        int w = get<0>(pq.top());
        int u = get<1>(pq.top());
        int parent = get<2>(pq.top());
        pq.pop();

        if (inMST[u]) continue;

        inMST[u] = true;
        ++visitedCount;
        totalWeight += w;

        if (parent != -1) {
            mstEdges.push_back({parent, u, w});
        }

        for (const auto& edge : adj[u]) {
            int v = edge.first;
            int edgeWeight = edge.second;
            if (!inMST[v]) {
                pq.push({edgeWeight, v, u});
            }
        }
    }

    return {totalWeight, mstEdges, visitedCount == n};
}

int main() {
    int n = 5;
    vector<vector<pair<int, int>>> adj(n);
    vector<tuple<int, int, int>> inputEdges = {
        {0, 1, 2}, {0, 3, 6}, {1, 2, 3}, {1, 3, 8},
        {1, 4, 5}, {2, 4, 7}, {3, 4, 9}
    };

    for (const auto& edge : inputEdges) {
        int u = get<0>(edge);
        int v = get<1>(edge);
        int w = get<2>(edge);
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }

    MstResult res = primMST(adj, 0);
    cout << "MST total weight: " << res.totalWeight << "\\n";
    for (const MstEdge& e : res.edges) {
        cout << "  " << e.u << " - " << e.v << " (w=" << e.weight << ")\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O((V + E) log V)',
      averageTime: 'O((V + E) log V)',
      worstTime: 'O((V + E) log V)',
      space: 'O(V + E)',
      explanation:
        'Each edge may be pushed onto the min-priority queue once per endpoint, giving at most O(E) pushes and pops at O(log V) cost each. Storing the adjacency list, visited flags, and heap requires O(V + E) space.',
    },
    example: {
      input:
        'Undirected graph V = 5, edges = [(0,1,2), (0,3,6), (1,2,3), (1,3,8), (1,4,5), (2,4,7), (3,4,9)], start = 0',
      table: {
        headers: ['Step', 'Popped (w, u, parent)', 'Added Edge', 'Total Weight'],
        rows: [
          ['1', '(0, 0, -1)', 'Start at 0', '0'],
          ['2', '(2, 1, 0)', '0 - 1 (2)', '2'],
          ['3', '(3, 2, 1)', '1 - 2 (3)', '5'],
          ['4', '(5, 4, 1)', '1 - 4 (5)', '10'],
          ['5', '(6, 3, 0)', '0 - 3 (6)', '16'],
          ['6', '(7,4,2), (8,3,1), (9,3,4)', 'All already in MST (skip)', '16'],
        ],
      },
      output: 'MST total weight = 16, edges = [(0,1,2), (1,2,3), (1,4,5), (0,3,6)]',
    },
  },

  'kruskals-algorithm': {
    id: 'kruskals-algorithm',
    name: "Kruskal's Algorithm",
    shortDescription:
      'Builds a Minimum Spanning Tree by sorting edges by weight and merging components with DSU.',
    difficulty: 'Medium',
    categories: ['graphs', 'dsu'],
    versionNote: '',
    introduction: {
      summary:
        "Kruskal's algorithm finds a Minimum Spanning Tree (or Minimum Spanning Forest if the graph is disconnected) by processing all edges in non-decreasing order of weight. Using a Disjoint Set Union (Union-Find) structure, it adds each edge only when its endpoints belong to different components, preventing cycles.",
      whatItDoes:
        'Selects the cheapest set of edges that connects every vertex in an undirected weighted graph without forming cycles.',
      whenToUse:
        'Use Kruskal’s algorithm when your graph is given as an edge list, is sparse, or needs a minimum spanning forest across multiple components.',
    },
    pseudocode: `KRUSKAL_MST(n, edges):
    sort edges in ascending order of weight
    initialize Disjoint Set Union dsu for vertices 0..n-1
    totalWeight = 0
    create empty list mstEdges

    for each edge (u, v, weight) in edges:
        if dsu.find(u) != dsu.find(v):
            dsu.unite(u, v)
            totalWeight = totalWeight + weight
            append (u, v, weight) to mstEdges
            if size of mstEdges == n - 1:
                break

    return (totalWeight, mstEdges)`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

using namespace std;

struct Edge {
    int u;
    int v;
    int weight;
};

// Disjoint Set Union with path compression and union by rank.
struct DSU {
    vector<int> parent;
    vector<int> rank;

    explicit DSU(int n) : parent(n), rank(n, 0) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    bool unite(int a, int b) {
        int ra = find(a);
        int rb = find(b);
        if (ra == rb) return false;

        if (rank[ra] < rank[rb]) swap(ra, rb);
        parent[rb] = ra;
        if (rank[ra] == rank[rb]) ++rank[ra];
        return true;
    }
};

// Computes MST total weight and selected edges using Kruskal's algorithm.
pair<long long, vector<Edge>> kruskalMST(int n, vector<Edge> edges) {
    sort(edges.begin(), edges.end(),
         [](const Edge& a, const Edge& b) { return a.weight < b.weight; });

    DSU dsu(n);
    long long totalWeight = 0;
    vector<Edge> mstEdges;

    for (const Edge& e : edges) {
        if (dsu.unite(e.u, e.v)) {
            totalWeight += e.weight;
            mstEdges.push_back(e);
            if (static_cast<int>(mstEdges.size()) == n - 1) {
                break;
            }
        }
    }

    return {totalWeight, mstEdges};
}

int main() {
    int n = 5;
    vector<Edge> edges = {
        {0, 1, 2}, {0, 3, 6}, {1, 2, 3}, {1, 3, 8},
        {1, 4, 5}, {2, 4, 7}, {3, 4, 9}
    };

    auto res = kruskalMST(n, edges);
    cout << "MST total weight: " << res.first << "\\n";
    for (const Edge& e : res.second) {
        cout << "  " << e.u << " - " << e.v << " (w=" << e.weight << ")\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(E log E)',
      averageTime: 'O(E log E)',
      worstTime: 'O(E log E)',
      space: 'O(V + E)',
      explanation:
        'Sorting the edges dominates at O(E log E) time (equivalently O(E log V) since E ≤ V²). The DSU operations run in nearly constant amortized O(α(V)) time each, and storing the DSU arrays and edge list takes O(V + E) space.',
    },
    example: {
      input:
        'Undirected graph V = 5, sorted edges = [(0,1,2), (1,2,3), (1,4,5), (0,3,6), (2,4,7), (1,3,8), (3,4,9)]',
      table: {
        headers: ['Edge (u, v, w)', 'Same Component?', 'Action', 'MST Count / Weight'],
        rows: [
          ['(0, 1, 2)', 'No', 'Add edge, union(0, 1)', '1 / 2'],
          ['(1, 2, 3)', 'No', 'Add edge, union(1, 2)', '2 / 5'],
          ['(1, 4, 5)', 'No', 'Add edge, union(1, 4)', '3 / 10'],
          ['(0, 3, 6)', 'No', 'Add edge, union(0, 3) → V-1 reached', '4 / 16'],
        ],
      },
      output: 'MST total weight = 16, edges = [(0,1,2), (1,2,3), (1,4,5), (0,3,6)]',
    },
  },

  'topological-sort': {
    id: 'topological-sort',
    name: 'Topological Sort',
    shortDescription:
      'Orders vertices of a DAG so every directed edge points from an earlier vertex to a later one.',
    difficulty: 'Medium',
    categories: ['graphs'],
    versionNote: 'DFS Finish-Time Stack Version',
    introduction: {
      summary:
        'A topological ordering arranges the vertices of a Directed Acyclic Graph (DAG) linearly so that for every directed edge u → v, vertex u appears before v. In the DFS approach, each vertex is pushed onto a stack only after all of its descendants finish; reversing that stack yields a valid order.',
      whatItDoes:
        'Produces a linear dependency order for all vertices in a directed acyclic graph.',
      whenToUse:
        'Use topological sorting for build systems, task scheduling with prerequisites, course planning, and dynamic programming over DAGs. (If cycles might exist, validate with a 3-color DFS or Kahn’s algorithm.)',
    },
    pseudocode: `DFS_TOPO(graph, node, visited, finishOrder):
    mark node as visited

    for each neighbor in graph[node]:
        if neighbor is not visited:
            DFS_TOPO(graph, neighbor, visited, finishOrder)

    append node to finishOrder   // record after all descendants finish

TOPOLOGICAL_SORT(graph):
    n = number of vertices in graph
    create boolean array visited[0..n-1] filled with false
    create empty list finishOrder

    for vertex from 0 to n - 1:
        if vertex is not visited:
            DFS_TOPO(graph, vertex, visited, finishOrder)

    reverse finishOrder
    return finishOrder`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

using namespace std;

// Appends a vertex after all vertices reachable from it have finished.
void topoDfs(int node, const vector<vector<int>>& adj,
             vector<bool>& visited, vector<int>& finishOrder) {
    visited[node] = true;

    for (int neighbor : adj[node]) {
        if (!visited[neighbor]) {
            topoDfs(neighbor, adj, visited, finishOrder);
        }
    }
    finishOrder.push_back(node);
}

// Returns a topological order assuming the input directed graph is a DAG.
vector<int> topologicalSort(const vector<vector<int>>& adj) {
    int n = static_cast<int>(adj.size());
    vector<bool> visited(n, false);
    vector<int> finishOrder;
    finishOrder.reserve(n);

    for (int v = 0; v < n; ++v) {
        if (!visited[v]) {
            topoDfs(v, adj, visited, finishOrder);
        }
    }

    reverse(finishOrder.begin(), finishOrder.end());
    return finishOrder;
}

int main() {
    int n = 6;
    vector<vector<int>> adj(n);
    vector<pair<int, int>> edges = {
        {5, 2}, {5, 0}, {4, 0}, {4, 1}, {2, 3}, {3, 1}
    };

    for (const auto& edge : edges) {
        adj[edge.first].push_back(edge.second);
    }

    vector<int> order = topologicalSort(adj);
    cout << "Topological order: ";
    for (int v : order) {
        cout << v << ' ';
    }
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(V + E)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'DFS visits every vertex and directed edge once, and reversing the finish-time list takes O(V), giving O(V + E) total time. The visited array, finish list, and recursion stack require O(V) space.',
    },
    example: {
      input:
        'DAG V = 6, edges = [5→2, 5→0, 4→0, 4→1, 2→3, 3→1]',
      table: {
        headers: ['Outer Start', 'DFS Visits & Backtracks', 'Pushed on Finish'],
        rows: [
          ['0', '0 has no outgoing edges', '[0]'],
          ['1', '1 has no outgoing edges', '[0, 1]'],
          ['2', '2 → 3 → (1 visited)', '[0, 1, 3, 2]'],
          ['3', 'Already visited', '[0, 1, 3, 2]'],
          ['4', '4 → (0, 1 visited)', '[0, 1, 3, 2, 4]'],
          ['5', '5 → (2, 0 visited)', '[0, 1, 3, 2, 4, 5]'],
        ],
      },
      output: 'Reversed finish order: [5, 4, 2, 3, 1, 0]',
    },
  },

  'kahns-algorithm': {
    id: 'kahns-algorithm',
    name: "Kahn's Algorithm",
    shortDescription:
      'Produces a topological sort iteratively with BFS by repeatedly removing zero-in-degree vertices.',
    difficulty: 'Medium',
    categories: ['graphs'],
    versionNote: 'BFS In-Degree Topological Sort',
    introduction: {
      summary:
        "Kahn's algorithm computes a topological ordering without recursion by tracking each vertex's in-degree (number of incoming edges). Vertices with in-degree 0 have no remaining prerequisites, so they are processed via a queue while decrementing their neighbors' in-degrees.",
      whatItDoes:
        'Returns a valid topological ordering of a DAG, or detects that a directed cycle makes topological sorting impossible.',
      whenToUse:
        'Use Kahn’s algorithm when you want an iterative topological sort, built-in cycle detection, or lexicographically smallest ordering (by swapping the queue for a min-heap).',
    },
    pseudocode: `KAHNS_ALGORITHM(graph):
    n = number of vertices in graph
    create array inDegree[0..n-1] filled with 0

    for u from 0 to n - 1:
        for each v in graph[u]:
            inDegree[v] = inDegree[v] + 1

    create empty queue q
    for v from 0 to n - 1:
        if inDegree[v] == 0:
            enqueue v into q

    create empty list order
    while q is not empty:
        u = dequeue from q
        append u to order
        for each v in graph[u]:
            inDegree[v] = inDegree[v] - 1
            if inDegree[v] == 0:
                enqueue v into q

    if size of order != n:
        return EMPTY   // graph contains a directed cycle
    return order`,
    cppCode: `#include <iostream>
#include <queue>
#include <vector>

using namespace std;

// Returns a topological order of a DAG, or an empty vector if a cycle exists.
vector<int> kahnTopologicalSort(const vector<vector<int>>& adj) {
    int n = static_cast<int>(adj.size());
    vector<int> inDegree(n, 0);

    for (int u = 0; u < n; ++u) {
        for (int v : adj[u]) {
            ++inDegree[v];
        }
    }

    queue<int> q;
    for (int v = 0; v < n; ++v) {
        if (inDegree[v] == 0) {
            q.push(v);
        }
    }

    vector<int> order;
    order.reserve(n);

    while (!q.empty()) {
        int u = q.front();
        q.pop();
        order.push_back(u);

        for (int v : adj[u]) {
            if (--inDegree[v] == 0) {
                q.push(v);
            }
        }
    }

    if (static_cast<int>(order.size()) != n) {
        return {}; // Directed cycle detected.
    }
    return order;
}

int main() {
    int n = 6;
    vector<vector<int>> adj(n);
    vector<pair<int, int>> edges = {
        {5, 2}, {5, 0}, {4, 0}, {4, 1}, {2, 3}, {3, 1}
    };

    for (const auto& edge : edges) {
        adj[edge.first].push_back(edge.second);
    }

    vector<int> order = kahnTopologicalSort(adj);
    if (order.empty()) {
        cout << "Cycle detected; no topological order exists.\\n";
    } else {
        cout << "Topological order: ";
        for (int v : order) {
            cout << v << ' ';
        }
        cout << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(V + E)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'Computing in-degrees scans every edge once, and each vertex is enqueued and dequeued at most once while decrementing each outgoing edge once, yielding O(V + E) time. The in-degree array, queue, and result list take O(V) auxiliary space.',
    },
    example: {
      input:
        'DAG V = 6, edges = [5→2, 5→0, 4→0, 4→1, 2→3, 3→1] (initial inDegree = [2, 2, 1, 1, 0, 0])',
      table: {
        headers: ['Dequeued u', 'Decremented Neighbors', 'Newly Zero (Enqueued)', 'Order So Far'],
        rows: [
          ['4', '0 (2→1), 1 (2→1)', 'none', '[4]'],
          ['5', '2 (1→0), 0 (1→0)', '2, 0', '[4, 5]'],
          ['2', '3 (1→0)', '3', '[4, 5, 2]'],
          ['0', 'none', 'none', '[4, 5, 2, 0]'],
          ['3', '1 (1→0)', '1', '[4, 5, 2, 0, 3]'],
          ['1', 'none', 'none', '[4, 5, 2, 0, 3, 1]'],
        ],
      },
      output: 'Topological order: [4, 5, 2, 0, 3, 1] (size 6 == V, no cycle)',
    },
  },

  'kosarajus-algorithm': {
    id: 'kosarajus-algorithm',
    name: "Kosaraju's Algorithm",
    shortDescription:
      'Finds all Strongly Connected Components in a directed graph using two DFS passes.',
    difficulty: 'Hard',
    categories: ['graphs'],
    versionNote: '',
    introduction: {
      summary:
        "A Strongly Connected Component (SCC) is a maximal subset of vertices in a directed graph where every vertex can reach every other vertex. Kosaraju's algorithm runs a first DFS to record vertices by finish time, reverses every edge to form the transpose graph, and runs a second DFS in reverse finish order to isolate each SCC.",
      whatItDoes:
        'Decomposes any directed graph into its disjoint strongly connected components.',
      whenToUse:
        'Use Kosaraju’s algorithm when you want an easy-to-reason-about SCC decomposition for 2-SAT solvers, condensation DAG construction, or reachability compression.',
    },
    pseudocode: `FILL_ORDER(graph, node, visited, stack):
    mark node as visited
    for each neighbor in graph[node]:
        if neighbor is not visited:
            FILL_ORDER(graph, neighbor, visited, stack)
    push node onto stack

COLLECT_SCC(transpose, node, visited, component):
    mark node as visited
    append node to component
    for each neighbor in transpose[node]:
        if neighbor is not visited:
            COLLECT_SCC(transpose, neighbor, visited, component)

KOSARAJU(graph):
    n = number of vertices in graph
    create boolean array visited[0..n-1] filled with false
    create empty stack

    for v from 0 to n - 1:
        if v is not visited:
            FILL_ORDER(graph, v, visited, stack)

    build transpose graph by reversing every edge (u -> v) into (v -> u)
    reset all entries of visited to false
    create empty list sccs

    while stack is not empty:
        v = pop from stack
        if v is not visited:
            create empty list component
            COLLECT_SCC(transpose, v, visited, component)
            append component to sccs

    return sccs`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <stack>
#include <vector>

using namespace std;

// Pass 1: pushes vertices onto the stack in increasing order of finish time.
void fillOrder(int node, const vector<vector<int>>& adj,
               vector<bool>& visited, stack<int>& finishStack) {
    visited[node] = true;
    for (int neighbor : adj[node]) {
        if (!visited[neighbor]) {
            fillOrder(neighbor, adj, visited, finishStack);
        }
    }
    finishStack.push(node);
}

// Pass 2: collects all vertices reachable from node in the transpose graph.
void collectScc(int node, const vector<vector<int>>& transpose,
                vector<bool>& visited, vector<int>& component) {
    visited[node] = true;
    component.push_back(node);
    for (int neighbor : transpose[node]) {
        if (!visited[neighbor]) {
            collectScc(neighbor, transpose, visited, component);
        }
    }
}

// Finds all Strongly Connected Components using Kosaraju's two-pass algorithm.
vector<vector<int>> kosarajuSCC(const vector<vector<int>>& adj) {
    int n = static_cast<int>(adj.size());
    vector<bool> visited(n, false);
    stack<int> finishStack;

    for (int v = 0; v < n; ++v) {
        if (!visited[v]) {
            fillOrder(v, adj, visited, finishStack);
        }
    }

    // Build the transpose (reversed) graph.
    vector<vector<int>> transpose(n);
    for (int u = 0; u < n; ++u) {
        for (int v : adj[u]) {
            transpose[v].push_back(u);
        }
    }

    fill(visited.begin(), visited.end(), false);
    vector<vector<int>> sccs;

    while (!finishStack.empty()) {
        int v = finishStack.top();
        finishStack.pop();
        if (!visited[v]) {
            vector<int> component;
            collectScc(v, transpose, visited, component);
            sccs.push_back(move(component));
        }
    }
    return sccs;
}

int main() {
    int n = 5;
    vector<vector<int>> adj(n);
    vector<pair<int, int>> edges = {
        {0, 2}, {2, 1}, {1, 0}, {0, 3}, {3, 4}
    };

    for (const auto& edge : edges) {
        adj[edge.first].push_back(edge.second);
    }

    auto sccs = kosarajuSCC(adj);
    cout << "Strongly Connected Components (" << sccs.size() << "):\\n";
    for (const auto& comp : sccs) {
        cout << "  { ";
        for (int v : comp) cout << v << ' ';
        cout << "}\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(V + E)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V + E)',
      explanation:
        'Pass 1, building the transpose graph, and Pass 2 each visit every vertex and edge once, giving O(V + E) total time. Storing the transposed adjacency list uses O(V + E) space alongside O(V) for visited flags and the stack.',
    },
    example: {
      input:
        'Directed graph V = 5, edges = [0→2, 2→1, 1→0, 0→3, 3→4]',
      table: {
        headers: ['Phase', 'Action', 'Result'],
        rows: [
          ['Pass 1 (Original)', 'DFS from 0: 0→2→1 finishes 1,2; then 0→3→4 finishes 4,3,0', 'Stack bottom→top: [1, 2, 4, 3, 0]'],
          ['Transpose', 'Reverse every edge', '2→0, 1→2, 0→1, 3→0, 4→3'],
          ['Pass 2: Pop 0', 'DFS on transpose reaches 0 → 1 → 2', 'SCC 1: {0, 1, 2}'],
          ['Pass 2: Pop 3', 'DFS on transpose reaches 3 (0 visited)', 'SCC 2: {3}'],
          ['Pass 2: Pop 4', 'DFS on transpose reaches 4 (3 visited)', 'SCC 3: {4}'],
          ['Pass 2: Pop 2, 1', 'Already visited', 'Skip'],
        ],
      },
      output: 'SCCs: {0, 1, 2}, {3}, {4}',
    },
  },

  'tarjans-algorithm': {
    id: 'tarjans-algorithm',
    name: "Tarjan's Algorithm",
    shortDescription:
      'Finds all Strongly Connected Components in a single DFS pass using low-link values.',
    difficulty: 'Hard',
    categories: ['graphs'],
    versionNote: 'Strongly Connected Components',
    introduction: {
      summary:
        "Tarjan's algorithm finds every Strongly Connected Component (SCC) in a single DFS pass without constructing a transpose graph. It assigns each vertex a discovery timestamp and tracks a low-link value—the smallest discovery time reachable via tree edges and back edges to vertices still on the active DFS stack.",
      whatItDoes:
        'Identifies and outputs all strongly connected components of a directed graph in one linear traversal.',
      whenToUse:
        'Use Tarjan’s algorithm when you want faster constant factors and less memory than Kosaraju’s (no reversed graph), especially for SCC condensation and 2-SAT.',
    },
    pseudocode: `TARJAN_DFS(u):
    disc[u] = timer
    low[u] = timer
    timer = timer + 1
    push u onto activeStack
    inStack[u] = true

    for each v in graph[u]:
        if disc[v] == -1:
            TARJAN_DFS(v)
            low[u] = min(low[u], low[v])
        else if inStack[v] is true:
            low[u] = min(low[u], disc[v])

    if low[u] == disc[u]:
        create empty list component
        repeat:
            w = pop from activeStack
            inStack[w] = false
            append w to component
        until w == u
        append component to sccs

TARJAN_SCC(graph):
    n = number of vertices in graph
    initialize disc[0..n-1] = -1, low[0..n-1] = 0, inStack[0..n-1] = false
    timer = 0, empty activeStack, empty list sccs

    for v from 0 to n - 1:
        if disc[v] == -1:
            TARJAN_DFS(v)

    return sccs`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <stack>
#include <vector>

using namespace std;

class TarjanSCC {
public:
    vector<vector<int>> findSCCs(const vector<vector<int>>& adj) {
        int n = static_cast<int>(adj.size());
        disc.assign(n, -1);
        low.assign(n, 0);
        inStack.assign(n, false);
        timer = 0;
        sccs.clear();
        while (!active.empty()) active.pop();

        for (int v = 0; v < n; ++v) {
            if (disc[v] == -1) {
                dfs(v, adj);
            }
        }
        return sccs;
    }

private:
    vector<int> disc;
    vector<int> low;
    vector<bool> inStack;
    stack<int> active;
    vector<vector<int>> sccs;
    int timer = 0;

    void dfs(int u, const vector<vector<int>>& adj) {
        disc[u] = low[u] = timer++;
        active.push(u);
        inStack[u] = true;

        for (int v : adj[u]) {
            if (disc[v] == -1) {
                dfs(v, adj);
                low[u] = min(low[u], low[v]);
            } else if (inStack[v]) {
                // Only back/cross edges to vertices currently on the stack matter.
                low[u] = min(low[u], disc[v]);
            }
        }

        // u is the root of an SCC; pop the entire component off the stack.
        if (low[u] == disc[u]) {
            vector<int> component;
            while (true) {
                int w = active.top();
                active.pop();
                inStack[w] = false;
                component.push_back(w);
                if (w == u) break;
            }
            sccs.push_back(move(component));
        }
    }
};

int main() {
    int n = 5;
    vector<vector<int>> adj(n);
    vector<pair<int, int>> edges = {
        {0, 2}, {2, 1}, {1, 0}, {0, 3}, {3, 4}
    };

    for (const auto& edge : edges) {
        adj[edge.first].push_back(edge.second);
    }

    TarjanSCC solver;
    auto sccs = solver.findSCCs(adj);
    cout << "Strongly Connected Components (" << sccs.size() << "):\\n";
    for (const auto& comp : sccs) {
        cout << "  { ";
        for (int v : comp) cout << v << ' ';
        cout << "}\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(V + E)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'A single DFS visits each vertex and directed edge once, and every vertex is pushed onto and popped from the active stack exactly once, giving O(V + E) time. Auxiliary arrays and stacks require only O(V) space—no transpose graph is needed.',
    },
    example: {
      input:
        'Directed graph V = 5, edges = [0→2, 2→1, 1→0, 0→3, 3→4]',
      table: {
        headers: ['Step / Event', 'disc / low', 'Active Stack', 'Popped SCC'],
        rows: [
          ['Enter 0 → 2 → 1', '0:(0,0), 2:(1,1), 1:(2,2)', '[0, 2, 1]', '—'],
          ['Edge 1→0 (inStack)', 'low[1]=0 → low[2]=0 → low[0]=0', '[0, 2, 1]', '—'],
          ['From 0, enter 3 → 4', '3:(3,3), 4:(4,4)', '[0, 2, 1, 3, 4]', '—'],
          ['Finish 4 (low==disc)', '4:(4,4)', '[0, 2, 1, 3]', '{4}'],
          ['Finish 3 (low==disc)', '3:(3,3)', '[0, 2, 1]', '{3}'],
          ['Finish 0 (low==disc)', '0:(0,0)', '[]', '{1, 2, 0}'],
        ],
      },
      output: 'SCCs: {4}, {3}, {1, 2, 0}',
    },
  },

  bridges: {
    id: 'bridges',
    name: 'Bridges in a Graph',
    shortDescription:
      'Finds critical undirected edges whose removal increases the number of connected components.',
    difficulty: 'Hard',
    categories: ['graphs'],
    versionNote: 'Tarjan Discovery/Low-Link Algorithm',
    introduction: {
      summary:
        'A bridge (or cut edge) in an undirected graph is an edge whose removal disconnects part of the graph. Using Tarjan’s discovery and low-link timestamps during DFS, a tree edge (u, v) is a bridge if and only if no back edge from the subtree of v reaches u or any ancestor of u—that is, low[v] > disc[u].',
      whatItDoes:
        'Identifies every single-point-of-failure edge in an undirected graph.',
      whenToUse:
        'Use bridge detection to audit network reliability, identify critical roads or links, or build bridge-tree decompositions of biconnected components.',
    },
    pseudocode: `BRIDGE_DFS(u, parent):
    disc[u] = timer
    low[u] = timer
    timer = timer + 1
    skippedParent = false

    for each v in graph[u]:
        if v == parent and not skippedParent:
            skippedParent = true   // ignore only one edge back to parent (handles multi-edges)
            continue

        if disc[v] == -1:
            BRIDGE_DFS(v, u)
            low[u] = min(low[u], low[v])
            if low[v] > disc[u]:
                append (u, v) to bridges
        else:
            low[u] = min(low[u], disc[v])

FIND_BRIDGES(graph):
    n = number of vertices in graph
    initialize disc[0..n-1] = -1, low[0..n-1] = 0
    timer = 0, empty list bridges

    for v from 0 to n - 1:
        if disc[v] == -1:
            BRIDGE_DFS(v, -1)

    return bridges`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>

using namespace std;

class BridgeFinder {
public:
    vector<pair<int, int>> findBridges(const vector<vector<int>>& adj) {
        int n = static_cast<int>(adj.size());
        disc.assign(n, -1);
        low.assign(n, 0);
        timer = 0;
        bridges.clear();

        for (int v = 0; v < n; ++v) {
            if (disc[v] == -1) {
                dfs(v, -1, adj);
            }
        }
        return bridges;
    }

private:
    vector<int> disc;
    vector<int> low;
    vector<pair<int, int>> bridges;
    int timer = 0;

    void dfs(int u, int parent, const vector<vector<int>>& adj) {
        disc[u] = low[u] = timer++;
        bool skippedParent = false;

        for (int v : adj[u]) {
            if (v == parent && !skippedParent) {
                skippedParent = true; // Skip only one copy of the parent edge.
                continue;
            }
            if (disc[v] == -1) {
                dfs(v, u, adj);
                low[u] = min(low[u], low[v]);
                if (low[v] > disc[u]) {
                    bridges.push_back({u, v});
                }
            } else {
                low[u] = min(low[u], disc[v]);
            }
        }
    }
};

int main() {
    int n = 5;
    vector<vector<int>> adj(n);
    vector<pair<int, int>> edges = {
        {0, 1}, {1, 2}, {2, 0}, {1, 3}, {3, 4}
    };

    for (const auto& edge : edges) {
        adj[edge.first].push_back(edge.second);
        adj[edge.second].push_back(edge.first);
    }

    BridgeFinder finder;
    auto bridges = finder.findBridges(adj);
    cout << "Bridges found (" << bridges.size() << "):\\n";
    for (const auto& b : bridges) {
        cout << "  " << b.first << " - " << b.second << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(V + E)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'A single DFS inspects every vertex and undirected edge once, evaluating the low-link condition in O(1) per tree edge. Discovery, low-link arrays, and the recursion stack use O(V) auxiliary space.',
    },
    example: {
      input:
        'Undirected graph V = 5, edges = [(0,1), (1,2), (2,0), (1,3), (3,4)]',
      table: {
        headers: ['Tree Edge (u, v)', 'disc[u]', 'low[v]', 'low[v] > disc[u]?'],
        rows: [
          ['(2, 0) back edge', '—', 'low[2] = min(2, 0) = 0', 'Updates low[2]'],
          ['(1, 2)', '1', '0', 'No (0 ≤ 1)'],
          ['(3, 4)', '3', '4', 'Yes → Bridge (3, 4)'],
          ['(1, 3)', '1', '3', 'Yes → Bridge (1, 3)'],
          ['(0, 1)', '0', '0', 'No (0 ≤ 0)'],
        ],
      },
      output: 'Bridges: (3, 4), (1, 3)',
    },
  },

  'articulation-points': {
    id: 'articulation-points',
    name: 'Articulation Points',
    shortDescription:
      'Finds critical undirected vertices whose removal disconnects the graph.',
    difficulty: 'Hard',
    categories: ['graphs'],
    versionNote: 'Tarjan Discovery/Low-Link Algorithm',
    introduction: {
      summary:
        'An articulation point (or cut vertex) is a vertex whose removal increases the number of connected components in an undirected graph. Using Tarjan’s discovery and low-link timestamps, a DFS root is an articulation point if it has more than one DFS tree child, while a non-root vertex u is one if any child v has low[v] >= disc[u].',
      whatItDoes:
        'Identifies every single-point-of-failure vertex in an undirected graph without duplicates.',
      whenToUse:
        'Use articulation point detection to evaluate fault tolerance in communication networks, power grids, and road hubs, or to construct block-cut trees.',
    },
    pseudocode: `AP_DFS(u, parent):
    disc[u] = timer
    low[u] = timer
    timer = timer + 1
    treeChildren = 0

    for each v in graph[u]:
        if v == parent:
            continue

        if disc[v] == -1:
            treeChildren = treeChildren + 1
            AP_DFS(v, u)
            low[u] = min(low[u], low[v])
            if parent != -1 and low[v] >= disc[u]:
                mark isAP[u] = true
        else:
            low[u] = min(low[u], disc[v])

    if parent == -1 and treeChildren > 1:
        mark isAP[u] = true

FIND_ARTICULATION_POINTS(graph):
    n = number of vertices in graph
    initialize disc[0..n-1] = -1, low[0..n-1] = 0, isAP[0..n-1] = false
    timer = 0

    for v from 0 to n - 1:
        if disc[v] == -1:
            AP_DFS(v, -1)

    return all vertices v where isAP[v] is true`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

using namespace std;

class ArticulationPointFinder {
public:
    vector<int> findArticulationPoints(const vector<vector<int>>& adj) {
        int n = static_cast<int>(adj.size());
        disc.assign(n, -1);
        low.assign(n, 0);
        isAP.assign(n, false);
        timer = 0;

        for (int v = 0; v < n; ++v) {
            if (disc[v] == -1) {
                dfs(v, -1, adj);
            }
        }

        vector<int> result;
        for (int v = 0; v < n; ++v) {
            if (isAP[v]) result.push_back(v);
        }
        return result;
    }

private:
    vector<int> disc;
    vector<int> low;
    vector<bool> isAP;
    int timer = 0;

    void dfs(int u, int parent, const vector<vector<int>>& adj) {
        disc[u] = low[u] = timer++;
        int treeChildren = 0;

        for (int v : adj[u]) {
            if (v == parent) continue;

            if (disc[v] == -1) {
                ++treeChildren;
                dfs(v, u, adj);
                low[u] = min(low[u], low[v]);

                // Non-root u disconnects subtree v if v cannot reach above u.
                if (parent != -1 && low[v] >= disc[u]) {
                    isAP[u] = true;
                }
            } else {
                low[u] = min(low[u], disc[v]);
            }
        }

        // Root is an articulation point only if it has at least two DFS children.
        if (parent == -1 && treeChildren > 1) {
            isAP[u] = true;
        }
    }
};

int main() {
    int n = 5;
    vector<vector<int>> adj(n);
    vector<pair<int, int>> edges = {
        {0, 1}, {1, 2}, {2, 0}, {1, 3}, {3, 4}
    };

    for (const auto& edge : edges) {
        adj[edge.first].push_back(edge.second);
        adj[edge.second].push_back(edge.first);
    }

    ArticulationPointFinder finder;
    vector<int> points = finder.findArticulationPoints(adj);
    cout << "Articulation points: ";
    for (int v : points) {
        cout << v << ' ';
    }
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(V + E)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'A single DFS traverses every vertex and undirected edge once, checking the cut-vertex condition in constant time per child. The discovery, low-link, and boolean marker arrays along with the call stack take O(V) space.',
    },
    example: {
      input:
        'Undirected graph V = 5, edges = [(0,1), (1,2), (2,0), (1,3), (3,4)]',
      table: {
        headers: ['Vertex u', 'Role', 'Check Performed', 'Articulation Point?'],
        rows: [
          ['0', 'DFS Root', 'treeChildren = 1 (not > 1)', 'No'],
          ['1', 'Non-root', 'Child 3: low[3] = 3 >= disc[1] = 1', 'Yes'],
          ['2', 'Non-root', 'No DFS tree children', 'No'],
          ['3', 'Non-root', 'Child 4: low[4] = 4 >= disc[3] = 3', 'Yes'],
          ['4', 'Non-root', 'No DFS tree children', 'No'],
        ],
      },
      output: 'Articulation points: [1, 3]',
    },
  },

  'bipartite-check': {
    id: 'bipartite-check',
    name: 'Bipartite Graph Check',
    shortDescription:
      'Checks if a graph can be two-colored so no adjacent vertices share the same color.',
    difficulty: 'Easy',
    categories: ['graphs'],
    versionNote: 'BFS Two-Coloring',
    introduction: {
      summary:
        'A graph is bipartite if its vertices can be split into two disjoint sets such that every edge connects a vertex in one set to a vertex in the other—equivalently, it contains no odd-length cycles. Running BFS to alternate between colors 0 and 1 across every component detects any coloring conflict immediately.',
      whatItDoes:
        'Determines whether an undirected graph is two-colorable and assigns a valid 0/1 coloring when possible.',
      whenToUse:
        'Use this for scheduling conflicts, matching problems (jobs to workers, students to teams), and detecting odd cycles in undirected graphs.',
    },
    pseudocode: `IS_BIPARTITE(graph):
    n = number of vertices in graph
    create array color[0..n-1] filled with -1   // -1 means uncolored

    for start from 0 to n - 1:
        if color[start] != -1:
            continue

        color[start] = 0
        create empty queue q
        enqueue start into q

        while q is not empty:
            u = dequeue from q
            for each v in graph[u]:
                if color[v] == -1:
                    color[v] = 1 - color[u]
                    enqueue v into q
                else if color[v] == color[u]:
                    return false   // odd cycle conflict found

    return true`,
    cppCode: `#include <iostream>
#include <queue>
#include <vector>

using namespace std;

// Checks if an undirected graph is bipartite using BFS two-coloring.
// On success, fills color[v] with 0 or 1 for every vertex.
bool isBipartite(const vector<vector<int>>& adj, vector<int>& color) {
    int n = static_cast<int>(adj.size());
    color.assign(n, -1);

    for (int start = 0; start < n; ++start) {
        if (color[start] != -1) continue;

        color[start] = 0;
        queue<int> q;
        q.push(start);

        while (!q.empty()) {
            int u = q.front();
            q.pop();

            for (int v : adj[u]) {
                if (color[v] == -1) {
                    color[v] = 1 - color[u];
                    q.push(v);
                } else if (color[v] == color[u]) {
                    return false; // Adjacent vertices share the same color.
                }
            }
        }
    }
    return true;
}

int main() {
    int n = 4;
    vector<vector<int>> adj(n);
    vector<pair<int, int>> edges = {
        {0, 1}, {1, 2}, {2, 3}, {3, 0}
    };

    for (const auto& edge : edges) {
        adj[edge.first].push_back(edge.second);
        adj[edge.second].push_back(edge.first);
    }

    vector<int> color;
    if (isBipartite(adj, color)) {
        cout << "Graph is bipartite. Colors: ";
        for (int c : color) cout << c << ' ';
        cout << "\\n";
    } else {
        cout << "Graph is NOT bipartite.\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'A conflict on an early triangle can terminate immediately, while checking the whole graph visits every vertex and edge once across all components in O(V + E) time. The color array and BFS queue use O(V) space.',
    },
    example: {
      input:
        'Undirected 4-cycle: V = 4, edges = [(0,1), (1,2), (2,3), (3,0)]',
      table: {
        headers: ['Dequeued u (color)', 'Neighbors Checked', 'Action', 'color Array'],
        rows: [
          ['Init', '—', 'Set color[0] = 0, enqueue 0', '[0, -1, -1, -1]'],
          ['0 (0)', '1, 3', 'Color 1 and 3 as 1, enqueue both', '[0, 1, -1, 1]'],
          ['1 (1)', '0 (0), 2 (-1)', '0 OK; color 2 as 0, enqueue 2', '[0, 1, 0, 1]'],
          ['3 (1)', '2 (0), 0 (0)', 'Both opposite color → OK', '[0, 1, 0, 1]'],
          ['2 (0)', '1 (1), 3 (1)', 'Both opposite color → OK', '[0, 1, 0, 1]'],
        ],
      },
      output: 'Graph is bipartite. Colors: [0, 1, 0, 1]',
    },
  },

  'grid-bfs': {
    id: 'grid-bfs',
    name: 'Grid BFS (Shortest Path)',
    shortDescription:
      'Finds the shortest path in an unweighted 2D grid using 4-directional breadth-first search.',
    difficulty: 'Easy',
    categories: ['graphs'],
    versionNote: '',
    introduction: {
      summary:
        'A 2D grid acts as an implicit graph where each passable cell is a vertex connected to its four orthogonal neighbors (up, down, left, right). Because every move has equal cost 1, BFS expands cells in exact order of step distance and guarantees the shortest path to the target upon first arrival.',
      whatItDoes:
        'Computes the minimum number of moves from a start cell to a target cell while avoiding blocked obstacles.',
      whenToUse:
        'Use Grid BFS for mazes, robot navigation, flood-fill distance maps, and any unweighted grid problem asking for the minimum number of steps.',
    },
    pseudocode: `GRID_BFS(grid, startRow, startCol, targetRow, targetCol):
    rows = number of rows, cols = number of columns
    create dist[0..rows-1][0..cols-1] filled with -1
    directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]

    dist[startRow][startCol] = 0
    create empty queue q
    enqueue (startRow, startCol) into q

    while q is not empty:
        (r, c) = dequeue from q
        if r == targetRow and c == targetCol:
            return dist[r][c]

        for each (dr, dc) in directions:
            nr = r + dr
            nc = c + dc
            if nr in [0..rows-1] and nc in [0..cols-1]
               and grid[nr][nc] != '#' and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                enqueue (nr, nc) into q

    return -1   // target unreachable`,
    cppCode: `#include <iostream>
#include <queue>
#include <string>
#include <utility>
#include <vector>

using namespace std;

// Returns the shortest 4-directional distance from start to target, or -1 if unreachable.
int gridBFS(const vector<string>& grid, pair<int, int> start, pair<int, int> target) {
    int rows = static_cast<int>(grid.size());
    int cols = static_cast<int>(grid[0].size());

    if (grid[start.first][start.second] == '#' ||
        grid[target.first][target.second] == '#') {
        return -1;
    }

    const int dr[4] = {-1, 1, 0, 0};
    const int dc[4] = {0, 0, -1, 1};

    vector<vector<int>> dist(rows, vector<int>(cols, -1));
    queue<pair<int, int>> q;

    dist[start.first][start.second] = 0;
    q.push(start);

    while (!q.empty()) {
        int r = q.front().first;
        int c = q.front().second;
        q.pop();

        if (r == target.first && c == target.second) {
            return dist[r][c];
        }

        for (int d = 0; d < 4; ++d) {
            int nr = r + dr[d];
            int nc = c + dc[d];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
                grid[nr][nc] != '#' && dist[nr][nc] == -1) {
                dist[nr][nc] = dist[r][c] + 1;
                q.push({nr, nc});
            }
        }
    }
    return -1;
}

int main() {
    vector<string> grid = {
        "S.#.",
        "..#.",
        "#...",
        ".#.T"
    };

    int steps = gridBFS(grid, {0, 0}, {3, 3});
    cout << "Shortest steps from S to T: " << steps << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(R · C)',
      worstTime: 'O(R · C)',
      space: 'O(R · C)',
      explanation:
        'Each cell in the R × C grid is enqueued at most once and checks at most 4 constant-time neighbors, resulting in O(R · C) worst-case time (O(1) if start equals target). The distance matrix and queue require O(R · C) space.',
    },
    example: {
      input:
        '4×4 grid: ["S.#.", "..#.", "#...", ".#.T"], start = (0,0), target = (3,3)',
      table: {
        headers: ['Distance Layer', 'Cells Discovered', 'Notes'],
        rows: [
          ['0', '(0,0)', 'Start cell S'],
          ['1', '(1,0), (0,1)', 'Down and right from S'],
          ['2', '(1,1)', '(0,2) is wall #, (2,0) is wall #'],
          ['3', '(2,1)', 'Only open neighbor of (1,1)'],
          ['4', '(2,2)', 'Moves right around wall column'],
          ['5', '(2,3), (3,2)', 'Adjacent to target'],
          ['6', '(3,3)', 'Reached target T! Return 6'],
        ],
      },
      output: 'Shortest steps from S to T: 6',
    },
  },

  'grid-dfs': {
    id: 'grid-dfs',
    name: 'Grid DFS (Number of Islands)',
    shortDescription:
      'Explores connected regions in a 2D grid using 4-directional recursive DFS.',
    difficulty: 'Easy',
    categories: ['graphs'],
    versionNote: '',
    introduction: {
      summary:
        'Grid DFS treats cells of a 2D matrix as graph vertices connected to their four orthogonal neighbors. By scanning the grid and launching a recursive DFS from every unvisited land cell, it marks entire connected regions (islands) so each one is counted exactly once.',
      whatItDoes:
        'Counts the number of 4-directionally connected components of land cells in a binary grid.',
      whenToUse:
        'Use Grid DFS for island counting, flood fill, region-area measurement, and boundary exploration when shortest path distance is not required.',
    },
    pseudocode: `FLOOD_DFS(grid, r, c, visited):
    if r or c is out of bounds:
        return
    if grid[r][c] != '1' or visited[r][c] is true:
        return

    mark visited[r][c] = true
    FLOOD_DFS(grid, r - 1, c, visited)
    FLOOD_DFS(grid, r + 1, c, visited)
    FLOOD_DFS(grid, r, c - 1, visited)
    FLOOD_DFS(grid, r, c + 1, visited)

COUNT_ISLANDS(grid):
    rows = number of rows, cols = number of columns
    create visited[0..rows-1][0..cols-1] filled with false
    islands = 0

    for r from 0 to rows - 1:
        for c from 0 to cols - 1:
            if grid[r][c] == '1' and visited[r][c] is false:
                islands = islands + 1
                FLOOD_DFS(grid, r, c, visited)

    return islands`,
    cppCode: `#include <iostream>
#include <string>
#include <vector>

using namespace std;

// Marks every land cell connected (4-directionally) to (r, c) as visited.
void floodDfs(int r, int c, const vector<string>& grid,
              vector<vector<bool>>& visited) {
    int rows = static_cast<int>(grid.size());
    int cols = static_cast<int>(grid[0].size());

    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (grid[r][c] != '1' || visited[r][c]) return;

    visited[r][c] = true;

    const int dr[4] = {-1, 1, 0, 0};
    const int dc[4] = {0, 0, -1, 1};
    for (int d = 0; d < 4; ++d) {
        floodDfs(r + dr[d], c + dc[d], grid, visited);
    }
}

// Counts the number of 4-directionally connected islands ('1' regions).
int countIslands(const vector<string>& grid) {
    if (grid.empty() || grid[0].empty()) return 0;

    int rows = static_cast<int>(grid.size());
    int cols = static_cast<int>(grid[0].size());
    vector<vector<bool>> visited(rows, vector<bool>(cols, false));

    int islands = 0;
    for (int r = 0; r < rows; ++r) {
        for (int c = 0; c < cols; ++c) {
            if (grid[r][c] == '1' && !visited[r][c]) {
                ++islands;
                floodDfs(r, c, grid, visited);
            }
        }
    }
    return islands;
}

int main() {
    vector<string> grid = {
        "11000",
        "11000",
        "00100",
        "00011"
    };

    cout << "Number of islands: " << countIslands(grid) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(R · C)',
      averageTime: 'O(R · C)',
      worstTime: 'O(R · C)',
      space: 'O(R · C)',
      explanation:
        'The nested loops inspect every cell once, and DFS visits each land cell at most once with 4 neighbor checks, yielding O(R · C) time. The visited matrix and worst-case recursion depth (a grid filled with land) both require O(R · C) space.',
    },
    example: {
      input:
        '4×5 grid: ["11000", "11000", "00100", "00011"]',
      table: {
        headers: ['Trigger Cell', 'Cells Flooded by DFS', 'Island Count'],
        rows: [
          ['(0, 0)', '(0,0), (1,0), (1,1), (0,1)', '1'],
          ['(2, 2)', '(2,2) (diagonal cells do not connect)', '2'],
          ['(3, 3)', '(3,3), (3,4)', '3'],
        ],
      },
      output: 'Number of islands: 3',
    },
  },
};
