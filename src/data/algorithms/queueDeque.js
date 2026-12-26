export const queueDequeAlgorithms = {
  'circular-queue': {
    id: 'circular-queue',
    name: 'Circular Queue',
    shortDescription:
      'Implements a fixed-capacity FIFO queue in a ring buffer so enqueue and dequeue reuse freed slots in O(1) time.',
    difficulty: 'Easy',
    categories: ['queue-deque'],
    versionNote: '',
    introduction: {
      summary:
        'In a naive array-based queue, dequeuing from the front leaves wasted space that cannot be reused unless elements are shifted. A circular queue wraps front and rear indices around using modulo arithmetic so all slots stay usable.',
      whatItDoes:
        'Stores elements in a fixed-size array with front, rear, and count trackers, advancing both pointers modulo capacity to achieve constant-time FIFO operations.',
      whenToUse:
        'Use this for bounded buffers, streaming audio/network queues, CPU round-robin scheduling, and embedded systems where memory is fixed.',
    },
    pseudocode: `DATA STRUCTURE CircularQueue(capacity):
    data = array of size capacity
    front = 0
    rear = -1
    count = 0

    METHOD enqueue(value):
        IF count == capacity:
            RETURN false (queue is full)
        rear = (rear + 1) MOD capacity
        data[rear] = value
        count = count + 1
        RETURN true

    METHOD dequeue():
        IF count == 0:
            RETURN error (queue is empty)
        value = data[front]
        front = (front + 1) MOD capacity
        count = count - 1
        RETURN value

    METHOD peek():
        IF count == 0:
            RETURN error (queue is empty)
        RETURN data[front]`,
    cppCode: `#include <iostream>
#include <stdexcept>
#include <vector>

using namespace std;

class CircularQueue {
private:
    vector<int> data;
    int capacity;
    int frontIdx;
    int rearIdx;
    int count;

public:
    explicit CircularQueue(int cap)
        : data(cap, 0), capacity(cap), frontIdx(0), rearIdx(-1), count(0) {}

    bool isEmpty() const { return count == 0; }
    bool isFull() const { return count == capacity; }

    bool enqueue(int value) {
        if (isFull()) return false;
        rearIdx = (rearIdx + 1) % capacity;
        data[rearIdx] = value;
        ++count;
        return true;
    }

    int dequeue() {
        if (isEmpty()) {
            throw runtime_error("Queue is empty");
        }
        int value = data[frontIdx];
        frontIdx = (frontIdx + 1) % capacity;
        --count;
        return value;
    }

    int peek() const {
        if (isEmpty()) {
            throw runtime_error("Queue is empty");
        }
        return data[frontIdx];
    }
};

int main() {
    CircularQueue q(4);
    q.enqueue(10);
    q.enqueue(20);
    q.enqueue(30);
    q.enqueue(40);
    cout << "Dequeued: " << q.dequeue() << "\\n"; // 10
    q.enqueue(50); // Wraps around to index 0
    cout << "Front element: " << q.peek() << "\\n"; // 20
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(1)',
      worstTime: 'O(1)',
      space: 'O(k)',
      explanation:
        'Enqueue, dequeue, and peek only update indices and read or write a single array slot. Memory usage is fixed at O(k), where k is the queue capacity.',
    },
    example: {
      input: 'capacity = 4; enqueue(10, 20, 30, 40), dequeue(), enqueue(50), peek()',
      table: {
        headers: ['Operation', 'Buffer [0,1,2,3]', 'front', 'rear', 'count', 'Return'],
        rows: [
          ['enqueue(10)', '[10, -, -, -]', '0', '0', '1', 'true'],
          ['enqueue(20)', '[10, 20, -, -]', '0', '1', '2', 'true'],
          ['enqueue(30)', '[10, 20, 30, -]', '0', '2', '3', 'true'],
          ['enqueue(40)', '[10, 20, 30, 40]', '0', '3', '4', 'true'],
          ['dequeue()', '[-, 20, 30, 40]', '1', '3', '3', '10'],
          ['enqueue(50)', '[50, 20, 30, 40]', '1', '0', '4', 'true'],
          ['peek()', '[50, 20, 30, 40]', '1', '0', '4', '20'],
        ],
      },
      output: 'Dequeued: 10, Front element after wrap-around enqueue: 20',
    },
  },

  bfs: {
    id: 'bfs',
    name: 'Breadth-First Search (BFS)',
    shortDescription:
      'Explores a graph level by level from a start vertex using a FIFO queue to find shortest unweighted paths.',
    difficulty: 'Easy',
    categories: ['queue-deque', 'graphs'],
    versionNote: 'Adjacency List Graph BFS',
    introduction: {
      summary:
        'Breadth-First Search (BFS) systematically visits all vertices at distance 1 from the source, then distance 2, and so on. Because a queue processes vertices in strict arrival order, the first time BFS reaches any vertex is guaranteed to be via a shortest path in an unweighted graph.',
      whatItDoes:
        'Maintains a queue of frontier vertices and a distance array, marking each newly discovered neighbor before enqueueing it so no vertex is visited twice.',
      whenToUse:
        'Use BFS to compute shortest paths in unweighted graphs, check connectivity, test bipartiteness, or explore state spaces by minimum move count.',
    },
    pseudocode: `FUNCTION bfs(adjList, start):
    n = number of vertices in adjList
    create distance array of size n filled with -1
    create empty queue Q
    create empty list order

    distance[start] = 0
    enqueue start into Q

    WHILE Q is not empty:
        current = dequeue from Q
        append current to order

        FOR EACH neighbor IN adjList[current]:
            IF distance[neighbor] == -1:
                distance[neighbor] = distance[current] + 1
                enqueue neighbor into Q

    RETURN order, distance`,
    cppCode: `#include <iostream>
#include <queue>
#include <utility>
#include <vector>

using namespace std;

pair<vector<int>, vector<int>> bfs(const vector<vector<int>>& adj, int start) {
    int n = static_cast<int>(adj.size());
    vector<int> distance(n, -1);
    vector<int> order;
    queue<int> q;

    distance[start] = 0;
    q.push(start);

    while (!q.empty()) {
        int current = q.front();
        q.pop();
        order.push_back(current);

        for (int neighbor : adj[current]) {
            if (distance[neighbor] == -1) {
                distance[neighbor] = distance[current] + 1;
                q.push(neighbor);
            }
        }
    }

    return {order, distance};
}

int main() {
    vector<vector<int>> adj = {
        {1, 2},    // 0
        {0, 3, 4}, // 1
        {0, 4},    // 2
        {1, 5},    // 3
        {1, 2, 5}, // 4
        {3, 4}     // 5
    };

    pair<vector<int>, vector<int>> res = bfs(adj, 0);
    const vector<int>& order = res.first;
    const vector<int>& dist = res.second;

    cout << "Traversal Order: ";
    for (int v : order) cout << v << " ";
    cout << "\\nDistances from 0: ";
    for (int d : dist) cout << d << " ";
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(V + E)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'Each reachable vertex is enqueued and dequeued once, and each adjacency list edge is inspected at most once (twice in undirected graphs). The queue and distance array require O(V) auxiliary space.',
    },
    example: {
      input: 'start = 0; edges: 0-1, 0-2, 1-3, 1-4, 2-4, 3-5, 4-5',
      table: {
        headers: ['Dequeued', 'Newly Discovered', 'Queue After Step', 'Distances [0..5]'],
        rows: [
          ['init', '0', '[0]', '[0, -1, -1, -1, -1, -1]'],
          ['0', '1, 2', '[1, 2]', '[0, 1, 1, -1, -1, -1]'],
          ['1', '3, 4', '[2, 3, 4]', '[0, 1, 1, 2, 2, -1]'],
          ['2', 'none', '[3, 4]', '[0, 1, 1, 2, 2, -1]'],
          ['3', '5', '[4, 5]', '[0, 1, 1, 2, 2, 3]'],
          ['4', 'none', '[5]', '[0, 1, 1, 2, 2, 3]'],
          ['5', 'none', '[]', '[0, 1, 1, 2, 2, 3]'],
        ],
      },
      output: 'Order: [0, 1, 2, 3, 4, 5], Distances: [0, 1, 1, 2, 2, 3]',
    },
  },

  'level-order-traversal': {
    id: 'level-order-traversal',
    name: 'Level Order Traversal',
    shortDescription:
      'Visits a binary tree row by row from top to bottom and left to right using a queue.',
    difficulty: 'Easy',
    categories: ['queue-deque', 'trees'],
    versionNote: '',
    introduction: {
      summary:
        'Level Order Traversal is Breadth-First Search applied to a tree, grouping nodes by their depth from the root. Capturing the current queue size before each inner loop cleanly separates one level from the next.',
      whatItDoes:
        'Starts with the root in a queue and repeatedly processes all nodes currently belonging to one depth while enqueueing their left and right children for the next depth.',
      whenToUse:
        'Use this to print a tree by depth, compute minimum depth, find level averages, or connect nodes across the same row.',
    },
    pseudocode: `FUNCTION levelOrder(root):
    IF root is null:
        RETURN empty list

    create empty list levels
    create empty queue Q
    enqueue root into Q

    WHILE Q is not empty:
        levelSize = number of nodes currently in Q
        create empty list currentLevel

        REPEAT levelSize times:
            node = dequeue from Q
            append node.value to currentLevel
            IF node.left is not null:
                enqueue node.left into Q
            IF node.right is not null:
                enqueue node.right into Q

        append currentLevel to levels

    RETURN levels`,
    cppCode: `#include <iostream>
#include <queue>
#include <vector>

using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    explicit TreeNode(int v) : val(v), left(nullptr), right(nullptr) {}
};

vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> levels;
    if (root == nullptr) return levels;

    queue<TreeNode*> q;
    q.push(root);

    while (!q.empty()) {
        int levelSize = static_cast<int>(q.size());
        vector<int> currentLevel;
        currentLevel.reserve(levelSize);

        for (int i = 0; i < levelSize; ++i) {
            TreeNode* node = q.front();
            q.pop();
            currentLevel.push_back(node->val);

            if (node->left != nullptr) q.push(node->left);
            if (node->right != nullptr) q.push(node->right);
        }

        levels.push_back(currentLevel);
    }

    return levels;
}

int main() {
    TreeNode* root = new TreeNode(1);
    root->left = new TreeNode(2);
    root->right = new TreeNode(3);
    root->left->left = new TreeNode(4);
    root->left->right = new TreeNode(5);
    root->right->right = new TreeNode(6);

    vector<vector<int>> result = levelOrder(root);
    for (size_t d = 0; d < result.size(); ++d) {
        cout << "Level " << d << ": ";
        for (int v : result[d]) cout << v << " ";
        cout << "\\n";
    }

    // Clean up allocated nodes
    delete root->right->right;
    delete root->left->right;
    delete root->left->left;
    delete root->right;
    delete root->left;
    delete root;
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(w)',
      explanation:
        'Every tree node is enqueued and dequeued once, giving O(n) total time. Auxiliary space depends on the maximum width w of the tree (up to n/2 nodes on the bottom level of a complete binary tree, so O(n) worst case).',
    },
    example: {
      input: 'Binary tree: 1 → (2, 3), 2 → (4, 5), 3 → (null, 6)',
      table: {
        headers: ['Level', 'Queue Size', 'Popped Nodes', 'Enqueued Children', 'Queue After'],
        rows: [
          ['0', '1', '[1]', '2, 3', '[2, 3]'],
          ['1', '2', '[2, 3]', '4, 5, 6', '[4, 5, 6]'],
          ['2', '3', '[4, 5, 6]', 'none', '[]'],
        ],
      },
      output: '[[1], [2, 3], [4, 5, 6]]',
    },
  },

  'sliding-window-maximum': {
    id: 'sliding-window-maximum',
    name: 'Sliding Window Maximum',
    shortDescription:
      'Reports the maximum value inside every contiguous subarray of length k in linear O(n) time.',
    difficulty: 'Hard',
    categories: ['queue-deque'],
    versionNote: '',
    introduction: {
      summary:
        'Scanning each window of size k takes O(nk) time, and a heap takes O(n log k). Using a decreasing monotonic deque discards smaller elements that can never win while expiring out-of-window indices from the front in O(1) amortized time.',
      whatItDoes:
        'Stores array indices in a deque whose values strictly decrease from front to back; the front index always points to the maximum element of the active window.',
      whenToUse:
        'Use this for real-time peak detection, rolling max statistics, signal smoothing, and dynamic programming transitions over fixed-width windows.',
    },
    pseudocode: `FUNCTION maxSlidingWindow(nums, k):
    n = length of nums
    create empty deque D of indices
    create empty list result

    FOR i FROM 0 TO n - 1:
        // Remove indices that slid outside [i - k + 1, i]
        WHILE D is not empty AND front of D <= i - k:
            pop front from D

        // Maintain strictly decreasing values from front to back
        WHILE D is not empty AND nums[back of D] <= nums[i]:
            pop back from D

        push i to back of D

        IF i >= k - 1:
            append nums[front of D] to result

    RETURN result`,
    cppCode: `#include <deque>
#include <iostream>
#include <vector>

using namespace std;

vector<int> maxSlidingWindow(const vector<int>& nums, int k) {
    int n = static_cast<int>(nums.size());
    if (n == 0 || k <= 0 || k > n) return {};

    deque<int> dq; // Stores indices; nums[dq] is strictly decreasing front->back
    vector<int> result;
    result.reserve(n - k + 1);

    for (int i = 0; i < n; ++i) {
        if (!dq.empty() && dq.front() <= i - k) {
            dq.pop_front();
        }
        while (!dq.empty() && nums[dq.back()] <= nums[i]) {
            dq.pop_back();
        }
        dq.push_back(i);

        if (i >= k - 1) {
            result.push_back(nums[dq.front()]);
        }
    }

    return result;
}

int main() {
    vector<int> nums = {1, 3, -1, -3, 5, 3, 6, 7};
    int k = 3;
    vector<int> ans = maxSlidingWindow(nums, k);

    cout << "Sliding Window Maximums: ";
    for (int x : ans) cout << x << " ";
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(k)',
      explanation:
        'Each index is pushed to the back of the deque once and popped at most once (from either the front or the back), yielding O(n) total time. The deque holds at most k indices at any moment.',
    },
    example: {
      input: 'nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3',
      table: {
        headers: ['i', 'nums[i]', 'Evicted / Popped', 'Deque (idx:val)', 'Window Max'],
        rows: [
          ['0', '1', 'none', '[0:1]', '—'],
          ['1', '3', 'pop back 0', '[1:3]', '—'],
          ['2', '-1', 'none', '[1:3, 2:-1]', '3'],
          ['3', '-3', 'none', '[1:3, 2:-1, 3:-3]', '3'],
          ['4', '5', 'evict 1; pop back 3, 2', '[4:5]', '5'],
          ['5', '3', 'none', '[4:5, 5:3]', '5'],
          ['6', '6', 'pop back 5, 4', '[6:6]', '6'],
          ['7', '7', 'pop back 6', '[7:7]', '7'],
        ],
      },
      output: '[3, 3, 5, 5, 6, 7]',
    },
  },

  'sliding-window-minimum': {
    id: 'sliding-window-minimum',
    name: 'Sliding Window Minimum',
    shortDescription:
      'Reports the minimum value inside every contiguous subarray of length k in linear O(n) time.',
    difficulty: 'Medium',
    categories: ['queue-deque'],
    versionNote: '',
    introduction: {
      summary:
        'The Sliding Window Minimum mirrors Sliding Window Maximum by reversing the monotonic ordering of the deque. Keeping candidate indices in increasing value order ensures the smallest active element always sits at the front.',
      whatItDoes:
        'Drops expired indices from the front and pops any back indices whose values are greater than or equal to the current value before reading the front once the window fills.',
      whenToUse:
        'Use this for rolling minimum price tracking, bottleneck bandwidth calculations, and windowed DP optimizations where minimum costs are needed.',
    },
    pseudocode: `FUNCTION minSlidingWindow(nums, k):
    n = length of nums
    create empty deque D of indices
    create empty list result

    FOR i FROM 0 TO n - 1:
        // Remove indices that slid outside [i - k + 1, i]
        WHILE D is not empty AND front of D <= i - k:
            pop front from D

        // Maintain strictly increasing values from front to back
        WHILE D is not empty AND nums[back of D] >= nums[i]:
            pop back from D

        push i to back of D

        IF i >= k - 1:
            append nums[front of D] to result

    RETURN result`,
    cppCode: `#include <deque>
#include <iostream>
#include <vector>

using namespace std;

vector<int> minSlidingWindow(const vector<int>& nums, int k) {
    int n = static_cast<int>(nums.size());
    if (n == 0 || k <= 0 || k > n) return {};

    deque<int> dq; // Stores indices; nums[dq] is strictly increasing front->back
    vector<int> result;
    result.reserve(n - k + 1);

    for (int i = 0; i < n; ++i) {
        if (!dq.empty() && dq.front() <= i - k) {
            dq.pop_front();
        }
        while (!dq.empty() && nums[dq.back()] >= nums[i]) {
            dq.pop_back();
        }
        dq.push_back(i);

        if (i >= k - 1) {
            result.push_back(nums[dq.front()]);
        }
    }

    return result;
}

int main() {
    vector<int> nums = {4, 2, 12, 3, 5, 1, 6};
    int k = 3;
    vector<int> ans = minSlidingWindow(nums, k);

    cout << "Sliding Window Minimums: ";
    for (int x : ans) cout << x << " ";
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(k)',
      explanation:
        'Each element index enters the deque once and leaves it at most once, keeping overall runtime strictly O(n). The deque never contains more than k elements.',
    },
    example: {
      input: 'nums = [4, 2, 12, 3, 5, 1, 6], k = 3',
      table: {
        headers: ['i', 'nums[i]', 'Evicted / Popped', 'Deque (idx:val)', 'Window Min'],
        rows: [
          ['0', '4', 'none', '[0:4]', '—'],
          ['1', '2', 'pop back 0', '[1:2]', '—'],
          ['2', '12', 'none', '[1:2, 2:12]', '2'],
          ['3', '3', 'pop back 2', '[1:2, 3:3]', '2'],
          ['4', '5', 'evict 1', '[3:3, 4:5]', '3'],
          ['5', '1', 'pop back 4, 3', '[5:1]', '1'],
          ['6', '6', 'none', '[5:1, 6:6]', '1'],
        ],
      },
      output: '[2, 2, 3, 1, 1]',
    },
  },

  'monotonic-deque': {
    id: 'monotonic-deque',
    name: 'Monotonic Deque',
    shortDescription:
      'A double-ended queue template that supports O(1) amortized extrema queries over a moving index range.',
    difficulty: 'Medium',
    categories: ['queue-deque'],
    versionNote: 'Decreasing Monotonic Deque Template',
    introduction: {
      summary:
        'A monotonic deque generalizes a monotonic stack by allowing expired elements to be removed from the front as well as dominated elements from the back. This makes it ideal whenever candidates enter on the right and expire on the left in FIFO order.',
      whatItDoes:
        'Maintains indices with strictly decreasing values from front to back while evicting any front index whose distance exceeds the active range.',
      whenToUse:
        'Use this reusable template for sliding window extrema, shortest subarray with sum at least K, and constrained subsequence DP.',
    },
    pseudocode: `DATA STRUCTURE DecreasingMonotonicDeque(values):
    deque D = empty deque of indices

    METHOD pushIndex(i, windowStart):
        // 1. Evict stale indices from the front
        WHILE D is not empty AND front of D < windowStart:
            pop front from D

        // 2. Pop dominated indices from the back
        WHILE D is not empty AND values[back of D] <= values[i]:
            pop back from D

        // 3. Insert the new candidate index at the back
        push i to back of D

    METHOD getMaxIndex():
        RETURN front of D`,
    cppCode: `#include <deque>
#include <iostream>
#include <vector>

using namespace std;

class DecreasingMonotonicDeque {
private:
    const vector<int>& values;
    deque<int> dq; // Stores indices with strictly decreasing values front->back

public:
    explicit DecreasingMonotonicDeque(const vector<int>& arr) : values(arr) {}

    void pushIndex(int i, int windowStart) {
        while (!dq.empty() && dq.front() < windowStart) {
            dq.pop_front();
        }
        while (!dq.empty() && values[dq.back()] <= values[i]) {
            dq.pop_back();
        }
        dq.push_back(i);
    }

    int getMaxIndex() const {
        return dq.front();
    }

    int getMaxValue() const {
        return values[dq.front()];
    }
};

int main() {
    vector<int> nums = {2, 1, 5, 6, 2, 3};
    int k = 3;
    DecreasingMonotonicDeque md(nums);

    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        int windowStart = i - k + 1;
        md.pushIndex(i, windowStart);
        cout << "After i=" << i << " (val=" << nums[i]
             << "), front max=" << md.getMaxValue() << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(1) amortized per push',
      averageTime: 'O(1) amortized per push',
      worstTime: 'O(n) total over n pushes',
      space: 'O(k)',
      explanation:
        'Each index is inserted once and popped at most once across the full sequence, giving O(1) amortized time per operation (though a single push can pop several older entries). Space is bounded by the window size k.',
    },
    example: {
      input: 'nums = [2, 1, 5, 6, 2, 3], windowSize = 3',
      table: {
        headers: ['i', 'nums[i]', 'windowStart', 'Deque (idx:val)', 'Front Max'],
        rows: [
          ['0', '2', '-2', '[0:2]', '2'],
          ['1', '1', '-1', '[0:2, 1:1]', '2'],
          ['2', '5', '0', '[2:5]', '5'],
          ['3', '6', '1', '[3:6]', '6'],
          ['4', '2', '2', '[3:6, 4:2]', '6'],
          ['5', '3', '3', '[3:6, 5:3]', '6'],
        ],
      },
      output: 'Front max sequence: [2, 2, 5, 6, 6, 6] (full k=3 windows: [5, 6, 6, 6])',
    },
  },

  'zero-one-bfs': {
    id: 'zero-one-bfs',
    name: '0-1 BFS',
    shortDescription:
      'Finds shortest paths in graphs whose edge weights are strictly 0 or 1 in linear O(V + E) time using a deque.',
    difficulty: 'Hard',
    categories: ['queue-deque'],
    versionNote: '',
    introduction: {
      summary:
        'When a graph has edge weights limited to 0 and 1, running Dijkstra’s algorithm wastes an extra log V factor on a priority queue. 0-1 BFS preserves sorted distance order inside a plain deque by pushing 0-weight relaxations to the front and 1-weight relaxations to the back.',
      whatItDoes:
        'Maintains vertices ordered by non-decreasing tentative distance inside a deque, relaxing edges with weight 0 to the front and weight 1 to the back.',
      whenToUse:
        'Use this on grids or graphs with free (cost 0) and unit-cost (cost 1) transitions, such as minimum-direction-change or minimum-edge-reversal shortest paths.',
    },
    pseudocode: `FUNCTION zeroOneBFS(adj, start):
    n = number of vertices in adj
    create distance array of size n filled with INFINITY
    create empty deque D

    distance[start] = 0
    push start to front of D

    WHILE D is not empty:
        u = pop front from D
        FOR EACH (v, weight) IN adj[u]:
            IF distance[u] + weight < distance[v]:
                distance[v] = distance[u] + weight
                IF weight == 0:
                    push v to front of D
                ELSE:
                    push v to back of D

    RETURN distance`,
    cppCode: `#include <deque>
#include <iostream>
#include <limits>
#include <utility>
#include <vector>

using namespace std;

vector<int> zeroOneBFS(const vector<vector<pair<int, int>>>& adj, int start) {
    const int INF = numeric_limits<int>::max() / 2;
    int n = static_cast<int>(adj.size());
    vector<int> dist(n, INF);
    deque<int> dq;

    dist[start] = 0;
    dq.push_front(start);

    while (!dq.empty()) {
        int u = dq.front();
        dq.pop_front();

        for (const pair<int, int>& edge : adj[u]) {
            int v = edge.first;
            int weight = edge.second;
            if (dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                if (weight == 0) {
                    dq.push_front(v);
                } else {
                    dq.push_back(v);
                }
            }
        }
    }

    return dist;
}

int main() {
    // Directed graph with edge weights in {0, 1}
    vector<vector<pair<int, int>>> adj(5);
    adj[0].push_back({1, 1});
    adj[0].push_back({2, 0});
    adj[2].push_back({3, 0});
    adj[3].push_back({1, 0});
    adj[1].push_back({4, 1});
    adj[2].push_back({4, 1});

    vector<int> dist = zeroOneBFS(adj, 0);
    cout << "Shortest distances from 0: ";
    for (int d : dist) cout << d << " ";
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(V + E)',
      averageTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'At any time the deque holds vertices with distances differing by at most 1. Each vertex can be pushed at most twice (once via a 1-edge and once improved via a 0-edge), keeping total work O(V + E) and deque memory O(V).',
    },
    example: {
      input: 'start = 0; edges (u→v, w): (0→1,1), (0→2,0), (2→3,0), (3→1,0), (1→4,1), (2→4,1)',
      table: {
        headers: ['Pop Front', 'Relaxations', 'Deque After', 'dist [0..4]'],
        rows: [
          ['init', 'dist[0]=0', '[0]', '[0, ∞, ∞, ∞, ∞]'],
          ['0', '(1,w=1) back, (2,w=0) front', '[2, 1]', '[0, 1, 0, ∞, ∞]'],
          ['2', '(3,w=0) front, (4,w=1) back', '[3, 1, 4]', '[0, 1, 0, 0, 1]'],
          ['3', '(1,w=0) improved→0, front', '[1, 1, 4]', '[0, 0, 0, 0, 1]'],
          ['1', 'no improvement (0+1 < 1 false)', '[1, 4]', '[0, 0, 0, 0, 1]'],
          ['1', 'no improvement', '[4]', '[0, 0, 0, 0, 1]'],
          ['4', 'no outgoing edges', '[]', '[0, 0, 0, 0, 1]'],
        ],
      },
      output: 'dist = [0, 0, 0, 0, 1]',
    },
  },

  'multi-source-bfs': {
    id: 'multi-source-bfs',
    name: 'Multi-Source BFS',
    shortDescription:
      'Computes the shortest distance from every grid cell to the nearest source simultaneously using one shared queue.',
    difficulty: 'Medium',
    categories: ['queue-deque'],
    versionNote: 'Shortest Distance from Multiple Sources on Grid',
    introduction: {
      summary:
        'Running a separate BFS from every source cell on a grid can be far too slow when many sources exist. Multi-Source BFS enqueues all source cells at distance 0 before starting, expanding all wavefronts simultaneously so every cell is reached first by its closest source.',
      whatItDoes:
        'Initializes a queue with all cells marked as 1 (sources) at distance 0, then relaxes 4-directional neighbors layer by layer to fill in shortest distances.',
      whenToUse:
        'Use this for nearest-exit/hospital/gate problems, rotting oranges simulations, spreading fire or flood models, and Manhattan distance maps on grids.',
    },
    pseudocode: `FUNCTION multiSourceBFS(grid):
    rows = number of rows in grid
    cols = number of columns in grid
    create dist grid of size rows × cols filled with -1
    create empty queue Q

    // Enqueue every source simultaneously at distance 0
    FOR r FROM 0 TO rows - 1:
        FOR c FROM 0 TO cols - 1:
            IF grid[r][c] == 1:
                dist[r][c] = 0
                enqueue (r, c) into Q

    directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]

    WHILE Q is not empty:
        (r, c) = dequeue from Q
        FOR EACH (dr, dc) IN directions:
            nr = r + dr
            nc = c + dc
            IF nr and nc are inside bounds AND dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                enqueue (nr, nc) into Q

    RETURN dist`,
    cppCode: `#include <array>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>

using namespace std;

vector<vector<int>> multiSourceBFS(const vector<vector<int>>& grid) {
    int rows = static_cast<int>(grid.size());
    int cols = rows > 0 ? static_cast<int>(grid[0].size()) : 0;

    vector<vector<int>> dist(rows, vector<int>(cols, -1));
    queue<pair<int, int>> q;

    // Seed the queue with all sources at distance 0
    for (int r = 0; r < rows; ++r) {
        for (int c = 0; c < cols; ++c) {
            if (grid[r][c] == 1) {
                dist[r][c] = 0;
                q.push({r, c});
            }
        }
    }

    const array<pair<int, int>, 4> dirs = {{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}};

    while (!q.empty()) {
        pair<int, int> cell = q.front();
        q.pop();
        int r = cell.first;
        int c = cell.second;

        for (const pair<int, int>& d : dirs) {
            int nr = r + d.first;
            int nc = c + d.second;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && dist[nr][nc] == -1) {
                dist[nr][nc] = dist[r][c] + 1;
                q.push({nr, nc});
            }
        }
    }

    return dist;
}

int main() {
    vector<vector<int>> grid = {
        {1, 0, 0, 0},
        {0, 0, 0, 0},
        {0, 0, 0, 1}
    };

    vector<vector<int>> dist = multiSourceBFS(grid);
    cout << "Shortest distances to nearest source:\\n";
    for (const auto& row : dist) {
        for (int d : row) cout << d << " ";
        cout << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(R × C)',
      averageTime: 'O(R × C)',
      worstTime: 'O(R × C)',
      space: 'O(R × C)',
      explanation:
        'Each cell in the R × C grid is enqueued and processed at most once with 4 constant-time neighbor checks. The distance grid and queue each require O(R × C) memory.',
    },
    example: {
      input: '3×4 grid with sources (1) at (0,0) and (2,3)',
      table: {
        headers: ['Wave (dist)', 'Processed Cells', 'Newly Assigned Cells'],
        rows: [
          ['0 (init)', '—', '(0,0), (2,3)'],
          ['1', '(0,0), (2,3)', '(1,0), (0,1), (1,3), (2,2)'],
          ['2', '(1,0), (0,1), (1,3), (2,2)', '(2,0), (1,1), (0,2), (0,3), (1,2), (2,1)'],
          ['done', 'remaining wave 2 cells', 'none (all cells visited)'],
        ],
      },
      output: '[[0, 1, 2, 2], [1, 2, 2, 1], [2, 2, 1, 0]]',
    },
  },
};
