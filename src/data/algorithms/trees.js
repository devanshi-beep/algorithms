export const treesAlgorithms = {
  'inorder-traversal': {
    id: 'inorder-traversal',
    name: 'Inorder Traversal',
    shortDescription: 'Visit a binary tree recursively in Left -> Root -> Right order.',
    difficulty: 'Easy',
    categories: ['trees'],
    versionNote: 'Recursive Version',
    introduction: {
      summary:
        'Inorder traversal explores the entire left subtree first, processes the current node next, and then explores the entire right subtree. Because it follows the tree structure recursively, it uses the call stack to remember pending ancestors.',
      whatItDoes:
        'It produces a linear sequence of all node values in Left -> Root -> Right order.',
      whenToUse:
        'Use it whenever you need sorted output from a Binary Search Tree or want to reconstruct expressions in infix notation.',
    },
    pseudocode: `FUNCTION inorder(node, result):
    IF node is null:
        RETURN
    inorder(node.left, result)
    append node.value to result
    inorder(node.right, result)`,
    cppCode: `#include <iostream>
#include <vector>

using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    explicit Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

void inorder(Node* node, vector<int>& result) {
    if (node == nullptr) {
        return;
    }
    inorder(node->left, result);
    result.push_back(node->val);
    inorder(node->right, result);
}

void deleteTree(Node* node) {
    if (node == nullptr) return;
    deleteTree(node->left);
    deleteTree(node->right);
    delete node;
}

int main() {
    //       1
    //      / \\
    //     2   3
    //    / \\   \\
    //   4   5   6
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(3);
    root->left->left = new Node(4);
    root->left->right = new Node(5);
    root->right->right = new Node(6);

    vector<int> result;
    inorder(root, result);

    cout << "Inorder traversal: ";
    for (int v : result) {
        cout << v << " ";
    }
    cout << "\\n";

    deleteTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'Every node is visited exactly once, giving O(n) time regardless of shape. The recursion call stack holds at most h frames, where h is the height of the tree (O(log n) when balanced, O(n) when skewed).',
    },
    example: {
      input: 'Tree: root=1, 1.left=2 (4, 5), 1.right=3 (null, 6)',
      table: {
        headers: ['Step', 'Current Node', 'Action', 'Output So Far'],
        rows: [
          ['1', '4', 'Left null, visit 4, right null', '[4]'],
          ['2', '2', 'Left done, visit 2, go right', '[4, 2]'],
          ['3', '5', 'Left null, visit 5, right null', '[4, 2, 5]'],
          ['4', '1', 'Left done, visit 1, go right', '[4, 2, 5, 1]'],
          ['5', '3', 'Left null, visit 3, go right', '[4, 2, 5, 1, 3]'],
          ['6', '6', 'Left null, visit 6, right null', '[4, 2, 5, 1, 3, 6]'],
        ],
      },
      output: '[4, 2, 5, 1, 3, 6]',
    },
  },

  'preorder-traversal': {
    id: 'preorder-traversal',
    name: 'Preorder Traversal',
    shortDescription: 'Visit a binary tree recursively in Root -> Left -> Right order.',
    difficulty: 'Easy',
    categories: ['trees'],
    versionNote: 'Recursive Version',
    introduction: {
      summary:
        'Preorder traversal processes the current node before recursing into its left child and then its right child. Because every parent appears before its descendants, it captures top-down structure naturally.',
      whatItDoes:
        'It visits all nodes of a binary tree in Root -> Left -> Right order.',
      whenToUse:
        'Use it for cloning trees, serializing tree structure, creating directory listings, or generating prefix expressions.',
    },
    pseudocode: `FUNCTION preorder(node, result):
    IF node is null:
        RETURN
    append node.value to result
    preorder(node.left, result)
    preorder(node.right, result)`,
    cppCode: `#include <iostream>
#include <vector>

using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    explicit Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

void preorder(Node* node, vector<int>& result) {
    if (node == nullptr) {
        return;
    }
    result.push_back(node->val);
    preorder(node->left, result);
    preorder(node->right, result);
}

void deleteTree(Node* node) {
    if (node == nullptr) return;
    deleteTree(node->left);
    deleteTree(node->right);
    delete node;
}

int main() {
    //       1
    //      / \\
    //     2   3
    //    / \\   \\
    //   4   5   6
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(3);
    root->left->left = new Node(4);
    root->left->right = new Node(5);
    root->right->right = new Node(6);

    vector<int> result;
    preorder(root, result);

    cout << "Preorder traversal: ";
    for (int v : result) {
        cout << v << " ";
    }
    cout << "\\n";

    deleteTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'Each node is visited once for O(n) total time. Space is used by the recursion stack, bounded by the tree height h.',
    },
    example: {
      input: 'Tree: root=1, 1.left=2 (4, 5), 1.right=3 (null, 6)',
      table: {
        headers: ['Step', 'Current Node', 'Action', 'Output So Far'],
        rows: [
          ['1', '1', 'Visit 1, go left', '[1]'],
          ['2', '2', 'Visit 2, go left', '[1, 2]'],
          ['3', '4', 'Visit 4, both children null', '[1, 2, 4]'],
          ['4', '5', 'Visit 5, both children null', '[1, 2, 4, 5]'],
          ['5', '3', 'Visit 3, left null, go right', '[1, 2, 4, 5, 3]'],
          ['6', '6', 'Visit 6, both children null', '[1, 2, 4, 5, 3, 6]'],
        ],
      },
      output: '[1, 2, 4, 5, 3, 6]',
    },
  },

  'postorder-traversal': {
    id: 'postorder-traversal',
    name: 'Postorder Traversal',
    shortDescription: 'Visit a binary tree recursively in Left -> Right -> Root order.',
    difficulty: 'Easy',
    categories: ['trees'],
    versionNote: 'Recursive Version',
    introduction: {
      summary:
        'Postorder traversal finishes both the left and right subtrees before processing the parent node. This bottom-up visiting order guarantees that a node is handled only after all of its descendants are complete.',
      whatItDoes:
        'It produces a linear sequence of all node values in Left -> Right -> Root order.',
      whenToUse:
        'Use it to safely free/delete a tree from leaves upward, compute subtree properties like height or size, or evaluate postfix expressions.',
    },
    pseudocode: `FUNCTION postorder(node, result):
    IF node is null:
        RETURN
    postorder(node.left, result)
    postorder(node.right, result)
    append node.value to result`,
    cppCode: `#include <iostream>
#include <vector>

using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    explicit Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

void postorder(Node* node, vector<int>& result) {
    if (node == nullptr) {
        return;
    }
    postorder(node->left, result);
    postorder(node->right, result);
    result.push_back(node->val);
}

void deleteTree(Node* node) {
    if (node == nullptr) return;
    deleteTree(node->left);
    deleteTree(node->right);
    delete node;
}

int main() {
    //       1
    //      / \\
    //     2   3
    //    / \\   \\
    //   4   5   6
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(3);
    root->left->left = new Node(4);
    root->left->right = new Node(5);
    root->right->right = new Node(6);

    vector<int> result;
    postorder(root, result);

    cout << "Postorder traversal: ";
    for (int v : result) {
        cout << v << " ";
    }
    cout << "\\n";

    deleteTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'Every node is processed once in O(n) total time. The call stack reaches depth h, where h is the tree height.',
    },
    example: {
      input: 'Tree: root=1, 1.left=2 (4, 5), 1.right=3 (null, 6)',
      table: {
        headers: ['Step', 'Current Node', 'Action', 'Output So Far'],
        rows: [
          ['1', '4', 'Both children null, visit 4', '[4]'],
          ['2', '5', 'Both children null, visit 5', '[4, 5]'],
          ['3', '2', 'Left & right done, visit 2', '[4, 5, 2]'],
          ['4', '6', 'Both children null, visit 6', '[4, 5, 2, 6]'],
          ['5', '3', 'Left null & right done, visit 3', '[4, 5, 2, 6, 3]'],
          ['6', '1', 'Left & right done, visit 1', '[4, 5, 2, 6, 3, 1]'],
        ],
      },
      output: '[4, 5, 2, 6, 3, 1]',
    },
  },

  'iterative-traversals': {
    id: 'iterative-traversals',
    name: 'Iterative Tree Traversals',
    shortDescription: 'Perform inorder, preorder, and postorder DFS using an explicit stack.',
    difficulty: 'Medium',
    categories: ['trees'],
    versionNote: 'Stack-based Inorder, Preorder & Postorder',
    introduction: {
      summary:
        'Recursive depth-first traversals rely implicitly on the program call stack. Replacing recursion with an explicit stack gives you identical visit orders while preventing stack overflow on very deep or skewed trees.',
      whatItDoes:
        'It implements inorder, preorder, and single-stack postorder traversals using only an explicit stack and pointers.',
      whenToUse:
        'Use it when trees may be deep enough to overflow the system call stack, or when implementing pauseable tree iterators.',
    },
    pseudocode: `FUNCTION iterativeInorder(root):
    create empty stack st, empty list result
    current = root
    WHILE current is not null OR st is not empty:
        WHILE current is not null:
            push current onto st
            current = current.left
        current = pop from st
        append current.value to result
        current = current.right
    RETURN result

FUNCTION iterativePreorder(root):
    IF root is null:
        RETURN []
    create stack st containing root, empty list result
    WHILE st is not empty:
        node = pop from st
        append node.value to result
        IF node.right is not null:
            push node.right onto st
        IF node.left is not null:
            push node.left onto st
    RETURN result

FUNCTION iterativePostorder(root):
    create empty stack st, empty list result
    current = root
    lastVisited = null
    WHILE current is not null OR st is not empty:
        IF current is not null:
            push current onto st
            current = current.left
        ELSE:
            peekNode = top of st
            IF peekNode.right is not null AND peekNode.right != lastVisited:
                current = peekNode.right
            ELSE:
                append peekNode.value to result
                lastVisited = pop from st
    RETURN result`,
    cppCode: `#include <iostream>
#include <stack>
#include <vector>

using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    explicit Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

vector<int> iterativeInorder(Node* root) {
    vector<int> result;
    stack<Node*> st;
    Node* current = root;

    while (current != nullptr || !st.empty()) {
        while (current != nullptr) {
            st.push(current);
            current = current->left;
        }
        current = st.top();
        st.pop();
        result.push_back(current->val);
        current = current->right;
    }
    return result;
}

vector<int> iterativePreorder(Node* root) {
    vector<int> result;
    if (root == nullptr) return result;

    stack<Node*> st;
    st.push(root);

    while (!st.empty()) {
        Node* node = st.top();
        st.pop();
        result.push_back(node->val);

        // Push right before left so left is popped and visited first.
        if (node->right != nullptr) st.push(node->right);
        if (node->left != nullptr) st.push(node->left);
    }
    return result;
}

vector<int> iterativePostorder(Node* root) {
    vector<int> result;
    stack<Node*> st;
    Node* current = root;
    Node* lastVisited = nullptr;

    while (current != nullptr || !st.empty()) {
        if (current != nullptr) {
            st.push(current);
            current = current->left;
        } else {
            Node* peekNode = st.top();
            if (peekNode->right != nullptr && peekNode->right != lastVisited) {
                current = peekNode->right;
            } else {
                result.push_back(peekNode->val);
                lastVisited = peekNode;
                st.pop();
            }
        }
    }
    return result;
}

void printVec(const string& label, const vector<int>& vals) {
    cout << label << ": ";
    for (int v : vals) cout << v << " ";
    cout << "\\n";
}

void deleteTree(Node* node) {
    if (node == nullptr) return;
    deleteTree(node->left);
    deleteTree(node->right);
    delete node;
}

int main() {
    //       1
    //      / \\
    //     2   3
    //    / \\   \\
    //   4   5   6
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(3);
    root->left->left = new Node(4);
    root->left->right = new Node(5);
    root->right->right = new Node(6);

    printVec("Inorder  ", iterativeInorder(root));
    printVec("Preorder ", iterativePreorder(root));
    printVec("Postorder", iterativePostorder(root));

    deleteTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'Each node is pushed and popped from the explicit stack a constant number of times, yielding O(n) time. Peak stack size is bounded by the tree height h for all three single-stack traversals.',
    },
    example: {
      input: 'Tree: root=1, 1.left=2 (4, 5), 1.right=3 (null, 6) [tracing Inorder]',
      table: {
        headers: ['Step', 'Stack (bottom -> top)', 'Popped / Visited', 'Inorder Output'],
        rows: [
          ['1', '[1, 2, 4]', '-', '[]'],
          ['2', '[1, 2]', '4 (go right: null)', '[4]'],
          ['3', '[1]', '2 (go right: 5)', '[4, 2]'],
          ['4', '[1, 5]', '-', '[4, 2]'],
          ['5', '[1]', '5 (go right: null)', '[4, 2, 5]'],
          ['6', '[]', '1 (go right: 3)', '[4, 2, 5, 1]'],
          ['7', '[3] -> []', '3 (go right: 6)', '[4, 2, 5, 1, 3]'],
          ['8', '[6] -> []', '6 (done)', '[4, 2, 5, 1, 3, 6]'],
        ],
      },
      output: 'Inorder: [4, 2, 5, 1, 3, 6] | Preorder: [1, 2, 4, 5, 3, 6] | Postorder: [4, 5, 2, 6, 3, 1]',
    },
  },

  'morris-traversal': {
    id: 'morris-traversal',
    name: 'Morris Traversal',
    shortDescription: 'Traverse a binary tree inorder using O(1) extra space via temporary threads.',
    difficulty: 'Hard',
    categories: ['trees'],
    versionNote: 'Inorder Morris Traversal',
    introduction: {
      summary:
        'Morris traversal achieves inorder traversal without recursion or an explicit stack by temporarily linking each node inorder predecessor back to the current node. Once the left subtree finishes, it follows that thread back, removes it to restore the original tree, and continues right.',
      whatItDoes:
        'It emits all node values in inorder sequence while using strictly constant O(1) auxiliary memory.',
      whenToUse:
        'Use it when memory is tightly constrained and you are allowed to temporarily mutate (and restore) tree child pointers during the read pass.',
    },
    pseudocode: `FUNCTION morrisInorder(root):
    create empty list result
    current = root

    WHILE current is not null:
        IF current.left is null:
            append current.value to result
            current = current.right
        ELSE:
            predecessor = current.left
            WHILE predecessor.right is not null AND predecessor.right != current:
                predecessor = predecessor.right

            IF predecessor.right is null:
                predecessor.right = current   // create temporary thread
                current = current.left
            ELSE:
                predecessor.right = null      // remove temporary thread
                append current.value to result
                current = current.right

    RETURN result`,
    cppCode: `#include <iostream>
#include <vector>

using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    explicit Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

// Inorder traversal in O(1) extra space; temporarily threads and restores pointers.
vector<int> morrisInorder(Node* root) {
    vector<int> result;
    Node* current = root;

    while (current != nullptr) {
        if (current->left == nullptr) {
            result.push_back(current->val);
            current = current->right;
        } else {
            Node* predecessor = current->left;
            while (predecessor->right != nullptr && predecessor->right != current) {
                predecessor = predecessor->right;
            }

            if (predecessor->right == nullptr) {
                predecessor->right = current;  // create thread back to current
                current = current->left;
            } else {
                predecessor->right = nullptr;  // restore original tree link
                result.push_back(current->val);
                current = current->right;
            }
        }
    }

    return result;
}

void deleteTree(Node* node) {
    if (node == nullptr) return;
    deleteTree(node->left);
    deleteTree(node->right);
    delete node;
}

int main() {
    //       1
    //      / \\
    //     2   3
    //    / \\   \\
    //   4   5   6
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(3);
    root->left->left = new Node(4);
    root->left->right = new Node(5);
    root->right->right = new Node(6);

    vector<int> result = morrisInorder(root);
    cout << "Morris inorder: ";
    for (int v : result) {
        cout << v << " ";
    }
    cout << "\\n";

    deleteTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'Although an inner loop walks to the inorder predecessor, every edge in the tree is traversed at most three times, giving O(n) total time. Only two node pointers are needed, so extra space is O(1).',
    },
    example: {
      input: 'Tree: root=1, 1.left=2 (4, 5), 1.right=3 (null, 6)',
      table: {
        headers: ['Current', 'Predecessor', 'Thread Action', 'Visited'],
        rows: [
          ['1', '5', 'Set 5.right = 1, go left to 2', '-'],
          ['2', '4', 'Set 4.right = 2, go left to 4', '-'],
          ['4', '-', 'No left child, follow thread to 2', '4'],
          ['2', '4', 'Clear 4.right = null, go right to 5', '2'],
          ['5', '-', 'No left child, follow thread to 1', '5'],
          ['1', '5', 'Clear 5.right = null, go right to 3', '1'],
          ['3', '-', 'No left child, go right to 6', '3'],
          ['6', '-', 'No left child, go right to null', '6'],
        ],
      },
      output: '[4, 2, 5, 1, 3, 6] (original tree fully restored)',
    },
  },

  'height-of-tree': {
    id: 'height-of-tree',
    name: 'Height of Binary Tree',
    shortDescription: 'Find the maximum depth of a binary tree counted in nodes along the longest path.',
    difficulty: 'Easy',
    categories: ['trees'],
    versionNote: '',
    introduction: {
      summary:
        'The height of a binary tree (counted by nodes) is the number of nodes on the longest path from the root down to a leaf. Recursively, an empty subtree has height 0, and every non-empty node adds 1 to the taller of its two subtrees.',
      whatItDoes:
        'It computes the maximum depth of the tree using a single bottom-up recursive traversal.',
      whenToUse:
        'Use it as a building block for balance checks, diameter calculation, AVL rotations, and analyzing worst-case tree operation costs.',
    },
    pseudocode: `FUNCTION treeHeight(node):
    IF node is null:
        RETURN 0
    leftHeight = treeHeight(node.left)
    rightHeight = treeHeight(node.right)
    RETURN 1 + max(leftHeight, rightHeight)`,
    cppCode: `#include <algorithm>
#include <iostream>

using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    explicit Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

// Returns height counted in nodes (empty tree = 0, single node = 1).
int treeHeight(Node* node) {
    if (node == nullptr) {
        return 0;
    }
    int leftHeight = treeHeight(node->left);
    int rightHeight = treeHeight(node->right);
    return 1 + max(leftHeight, rightHeight);
}

void deleteTree(Node* node) {
    if (node == nullptr) return;
    deleteTree(node->left);
    deleteTree(node->right);
    delete node;
}

int main() {
    //       1
    //      / \\
    //     2   3
    //    / \\   \\
    //   4   5   6
    //      /
    //     7
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(3);
    root->left->left = new Node(4);
    root->left->right = new Node(5);
    root->left->right->left = new Node(7);
    root->right->right = new Node(6);

    cout << "Height of tree (in nodes): " << treeHeight(root) << "\\n";

    deleteTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'Every node must be visited to guarantee finding the deepest leaf, so time is always O(n). The call stack uses O(h) space, where h is the height of the tree.',
    },
    example: {
      input: 'Tree: root=1, 1.left=2 (4, 5[7]), 1.right=3 (null, 6)',
      table: {
        headers: ['Node', 'leftHeight', 'rightHeight', 'Returned Height'],
        rows: [
          ['4', '0', '0', '1'],
          ['7', '0', '0', '1'],
          ['5', '1', '0', '2'],
          ['2', '1', '2', '3'],
          ['6', '0', '0', '1'],
          ['3', '0', '1', '2'],
          ['1 (root)', '3', '2', '4'],
        ],
      },
      output: '4 (longest path: 1 -> 2 -> 5 -> 7)',
    },
  },

  'diameter-of-tree': {
    id: 'diameter-of-tree',
    name: 'Diameter of Binary Tree',
    shortDescription: 'Compute the longest path (in edges) between any two nodes in a single DFS.',
    difficulty: 'Medium',
    categories: ['trees'],
    versionNote: '',
    introduction: {
      summary:
        'The diameter of a binary tree is the length of the longest path between any two nodes, measured in edges; this path does not have to pass through the root. During a bottom-up height DFS, each node checks whether going left-to-right through itself beats the best diameter seen so far.',
      whatItDoes:
        'It simultaneously calculates subtree heights and tracks the maximum sum (leftHeight + rightHeight) across all nodes in one pass.',
      whenToUse:
        'Use it whenever you need the widest span of a tree structure without repeatedly recomputing subtree heights in O(n^2) time.',
    },
    pseudocode: `FUNCTION computeDiameter(root):
    bestDiameter = 0

    FUNCTION height(node):
        IF node is null:
            RETURN 0
        leftH = height(node.left)
        rightH = height(node.right)
        bestDiameter = max(bestDiameter, leftH + rightH)
        RETURN 1 + max(leftH, rightH)

    height(root)
    RETURN bestDiameter`,
    cppCode: `#include <algorithm>
#include <iostream>

using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    explicit Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

int heightAndUpdate(Node* node, int& bestDiameter) {
    if (node == nullptr) {
        return 0;
    }
    int leftH = heightAndUpdate(node->left, bestDiameter);
    int rightH = heightAndUpdate(node->right, bestDiameter);

    // Path passing through current node has (leftH + rightH) edges.
    bestDiameter = max(bestDiameter, leftH + rightH);
    return 1 + max(leftH, rightH);
}

int diameterOfTree(Node* root) {
    int bestDiameter = 0;
    heightAndUpdate(root, bestDiameter);
    return bestDiameter;
}

void deleteTree(Node* node) {
    if (node == nullptr) return;
    deleteTree(node->left);
    deleteTree(node->right);
    delete node;
}

int main() {
    //         1
    //        /
    //       2
    //      / \\
    //     4   5
    //    /     \\
    //   7       8
    Node* root = new Node(1);
    root->left = new Node(2);
    root->left->left = new Node(4);
    root->left->right = new Node(5);
    root->left->left->left = new Node(7);
    root->left->right->right = new Node(8);

    cout << "Diameter (in edges): " << diameterOfTree(root) << "\\n";

    deleteTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'Combining height and diameter tracking inside one postorder DFS visits each node once in O(n) time, avoiding the naive O(n^2) recomputation. Recursion depth equals the tree height h.',
    },
    example: {
      input: 'Tree: root=1, 1.left=2 (4[left=7], 5[right=8])',
      table: {
        headers: ['Node', 'leftH', 'rightH', 'Candidate (leftH + rightH)', 'Best Diameter', 'Returned Height'],
        rows: [
          ['7', '0', '0', '0', '0', '1'],
          ['4', '1', '0', '1', '1', '2'],
          ['8', '0', '0', '0', '1', '1'],
          ['5', '0', '1', '1', '1', '2'],
          ['2', '2', '2', '4', '4', '3'],
          ['1 (root)', '3', '0', '3', '4', '4'],
        ],
      },
      output: '4 (path 7 -> 4 -> 2 -> 5 -> 8, bypassing the root)',
    },
  },

  'lowest-common-ancestor': {
    id: 'lowest-common-ancestor',
    name: 'Lowest Common Ancestor',
    shortDescription: 'Find the deepest shared ancestor of two nodes in a general binary tree.',
    difficulty: 'Medium',
    categories: ['trees'],
    versionNote: 'Binary Tree LCA (Recursive)',
    introduction: {
      summary:
        'The lowest common ancestor (LCA) of nodes p and q is the deepest node that has both p and q as descendants (a node counts as a descendant of itself). Assuming both p and q exist in the tree, the first node whose left and right subtrees each report a match is their LCA.',
      whatItDoes:
        'It recursively searches both subtrees and bubbles up whichever target node or split-point ancestor is found.',
      whenToUse:
        'Use it for shortest-path queries between two nodes in a tree, hierarchy queries, or finding shared parent scopes in non-BST binary trees.',
    },
    pseudocode: `FUNCTION findLCA(node, p, q):
    IF node is null OR node.value == p OR node.value == q:
        RETURN node

    leftMatch = findLCA(node.left, p, q)
    rightMatch = findLCA(node.right, p, q)

    IF leftMatch is not null AND rightMatch is not null:
        RETURN node  // p and q split across left and right subtrees

    IF leftMatch is not null:
        RETURN leftMatch
    RETURN rightMatch`,
    cppCode: `#include <iostream>

using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    explicit Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

// Assumes both values p and q are present in the binary tree.
Node* findLCA(Node* node, int p, int q) {
    if (node == nullptr || node->val == p || node->val == q) {
        return node;
    }

    Node* leftMatch = findLCA(node->left, p, q);
    Node* rightMatch = findLCA(node->right, p, q);

    if (leftMatch != nullptr && rightMatch != nullptr) {
        return node;
    }

    return (leftMatch != nullptr) ? leftMatch : rightMatch;
}

void deleteTree(Node* node) {
    if (node == nullptr) return;
    deleteTree(node->left);
    deleteTree(node->right);
    delete node;
}

int main() {
    //         3
    //        / \\
    //       5   1
    //      / \\ / \\
    //     6  2 0  8
    //       / \\
    //      7   4
    Node* root = new Node(3);
    root->left = new Node(5);
    root->right = new Node(1);
    root->left->left = new Node(6);
    root->left->right = new Node(2);
    root->left->right->left = new Node(7);
    root->left->right->right = new Node(4);
    root->right->left = new Node(0);
    root->right->right = new Node(8);

    Node* lca1 = findLCA(root, 6, 4);
    Node* lca2 = findLCA(root, 5, 4);

    cout << "LCA(6, 4) = " << (lca1 ? lca1->val : -1) << "\\n";
    cout << "LCA(5, 4) = " << (lca2 ? lca2->val : -1) << "\\n";

    deleteTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'Without BST ordering, the search may inspect every node in the tree, taking O(n) time. If the root itself is p or q, it returns immediately in O(1). Space depends on the recursion depth h.',
    },
    example: {
      input: 'Tree rooted at 3 (left: 5[6, 2[7,4]], right: 1[0,8]), find LCA(6, 4)',
      table: {
        headers: ['Node', 'leftMatch', 'rightMatch', 'Returned Value'],
        rows: [
          ['6', '-', '-', '6 (matched p)'],
          ['7', 'null', 'null', 'null'],
          ['4', '-', '-', '4 (matched q)'],
          ['2', 'null', '4', '4'],
          ['5', '6', '4', '5 (split point!)'],
          ['1', 'null', 'null', 'null'],
          ['3 (root)', '5', 'null', '5'],
        ],
      },
      output: 'LCA(6, 4) = 5 (and for ancestor case LCA(5, 4) = 5)',
    },
  },

  'balanced-binary-tree': {
    id: 'balanced-binary-tree',
    name: 'Balanced Binary Tree Check',
    shortDescription: 'Verify whether every node has subtree heights differing by at most 1 in O(n) time.',
    difficulty: 'Easy',
    categories: ['trees'],
    versionNote: '',
    introduction: {
      summary:
        'A binary tree is height-balanced if, at every node, the heights of its left and right subtrees differ by at most 1. Using a single bottom-up pass that returns -1 as soon as any imbalance is detected avoids recomputing heights over and over.',
      whatItDoes:
        'It returns true if the entire tree satisfies the height-balance condition and false otherwise, short-circuiting immediately when an imbalance is found.',
      whenToUse:
        'Use it to validate balanced tree invariants before relying on O(log n) lookup guarantees or to check whether rebalancing is required.',
    },
    pseudocode: `FUNCTION checkHeight(node):
    IF node is null:
        RETURN 0

    leftH = checkHeight(node.left)
    IF leftH == -1:
        RETURN -1

    rightH = checkHeight(node.right)
    IF rightH == -1:
        RETURN -1

    IF abs(leftH - rightH) > 1:
        RETURN -1

    RETURN 1 + max(leftH, rightH)

FUNCTION isBalanced(root):
    RETURN checkHeight(root) != -1`,
    cppCode: `#include <algorithm>
#include <cstdlib>
#include <iostream>

using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    explicit Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

// Returns subtree height if balanced, or -1 immediately if unbalanced.
int checkHeight(Node* node) {
    if (node == nullptr) {
        return 0;
    }

    int leftH = checkHeight(node->left);
    if (leftH == -1) return -1;

    int rightH = checkHeight(node->right);
    if (rightH == -1) return -1;

    if (abs(leftH - rightH) > 1) {
        return -1;
    }

    return 1 + max(leftH, rightH);
}

bool isBalanced(Node* root) {
    return checkHeight(root) != -1;
}

void deleteTree(Node* node) {
    if (node == nullptr) return;
    deleteTree(node->left);
    deleteTree(node->right);
    delete node;
}

int main() {
    //         1
    //        / \\
    //       2   5
    //      /
    //     3
    //    /
    //   4
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(5);
    root->left->left = new Node(3);
    root->left->left->left = new Node(4);

    cout << "Is balanced? " << (isBalanced(root) ? "Yes" : "No") << "\\n";

    deleteTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'Each node is inspected at most once, and returning -1 immediately skips unnecessary right-subtree checks above an imbalance. The call stack holds at most h frames.',
    },
    example: {
      input: 'Tree: root=1, 1.left=2 (3[4]), 1.right=5',
      table: {
        headers: ['Node', 'leftH', 'rightH', '|leftH - rightH|', 'Returned Value'],
        rows: [
          ['4', '0', '0', '0', '1'],
          ['3', '1', '0', '1', '2'],
          ['2', '2', '0', '2 (> 1)', '-1 (unbalanced)'],
          ['1 (root)', '-1', 'skipped', '-', '-1 (short-circuit)'],
        ],
      },
      output: 'No (imbalance detected at node 2)',
    },
  },

  'serialize-deserialize-tree': {
    id: 'serialize-deserialize-tree',
    name: 'Serialize & Deserialize Tree',
    shortDescription: 'Encode a binary tree to a comma-separated string and rebuild it identically.',
    difficulty: 'Hard',
    categories: ['trees'],
    versionNote: 'Preorder with Null Markers',
    introduction: {
      summary:
        'A plain preorder list is ambiguous because you cannot tell where null children occur. Writing an explicit null marker (such as "#") for every missing child makes the preorder encoding uniquely reversible back into the exact original binary tree.',
      whatItDoes:
        'It converts a binary tree into a compact delimited string during serialization and consumes those tokens in the same preorder sequence to reconstruct the tree.',
      whenToUse:
        'Use it to store binary trees on disk, send tree structures over a network, or snapshot tree states for testing and caching.',
    },
    pseudocode: `FUNCTION serialize(root):
    create empty list tokens

    FUNCTION encode(node):
        IF node is null:
            append "#" to tokens
            RETURN
        append string(node.value) to tokens
        encode(node.left)
        encode(node.right)

    encode(root)
    RETURN join(tokens, ",")

FUNCTION deserialize(data):
    tokens = split(data, ",")
    index = 0

    FUNCTION decode():
        token = tokens[index]
        index = index + 1
        IF token == "#":
            RETURN null
        create node with value integer(token)
        node.left = decode()
        node.right = decode()
        RETURN node

    RETURN decode()`,
    cppCode: `#include <iostream>
#include <sstream>
#include <string>
#include <vector>

using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    explicit Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

void encodePreorder(Node* node, string& out) {
    if (node == nullptr) {
        out += "#,";
        return;
    }
    out += to_string(node->val) + ",";
    encodePreorder(node->left, out);
    encodePreorder(node->right, out);
}

string serialize(Node* root) {
    string out;
    encodePreorder(root, out);
    if (!out.empty()) {
        out.pop_back();  // remove trailing comma
    }
    return out;
}

Node* decodePreorder(const vector<string>& tokens, size_t& index) {
    if (index >= tokens.size() || tokens[index] == "#") {
        ++index;
        return nullptr;
    }
    Node* node = new Node(stoi(tokens[index++]));
    node->left = decodePreorder(tokens, index);
    node->right = decodePreorder(tokens, index);
    return node;
}

Node* deserialize(const string& data) {
    if (data.empty()) return nullptr;

    vector<string> tokens;
    stringstream ss(data);
    string token;
    while (getline(ss, token, ',')) {
        tokens.push_back(token);
    }

    size_t index = 0;
    return decodePreorder(tokens, index);
}

void deleteTree(Node* node) {
    if (node == nullptr) return;
    deleteTree(node->left);
    deleteTree(node->right);
    delete node;
}

int main() {
    //       1
    //      / \\
    //     2   3
    //        / \\
    //       4   5
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(3);
    root->right->left = new Node(4);
    root->right->right = new Node(5);

    string encoded = serialize(root);
    cout << "Serialized:   " << encoded << "\\n";

    Node* rebuilt = deserialize(encoded);
    string reencoded = serialize(rebuilt);
    cout << "Re-serialized: " << reencoded << "\\n";
    cout << "Exact match:  " << (encoded == reencoded ? "Yes" : "No") << "\\n";

    deleteTree(root);
    deleteTree(rebuilt);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'A tree with n nodes has n + 1 null child links, so the output contains exactly 2n + 1 tokens. Both serialization and deserialization process each token once in O(n) time and O(n) total space.',
    },
    example: {
      input: 'Tree: root=1, 1.left=2, 1.right=3 (4, 5)',
      table: {
        headers: ['Token Index', 'Token', 'Meaning During Deserialize'],
        rows: [
          ['0', '1', 'Create root node 1, decode left'],
          ['1', '2', 'Create 1.left = 2, decode left'],
          ['2..3', '#, #', '2.left = null, 2.right = null'],
          ['4', '3', 'Create 1.right = 3, decode left'],
          ['5..7', '4, #, #', 'Create 3.left = 4 (leaf)'],
          ['8..10', '5, #, #', 'Create 3.right = 5 (leaf)'],
        ],
      },
      output: '"1,2,#,#,3,4,#,#,5,#,#" (round-trips identically)',
    },
  },

  'avl-rotations': {
    id: 'avl-rotations',
    name: 'AVL Rotations',
    shortDescription: 'Rebalance a height-balanced BST using LL, RR, LR, and RL pointer rotations.',
    difficulty: 'Hard',
    categories: ['trees'],
    versionNote: 'LL, RR, LR, RL Rotations',
    introduction: {
      summary:
        'An AVL tree keeps every node balance factor (left height minus right height) within {-1, 0, +1}. Whenever an insertion tips a node to +2 or -2, one of four local pointer rotations (LL, RR, LR, or RL) restores strict height balance while preserving BST inorder ordering.',
      whatItDoes:
        'It performs single (right or left) or double (left-right or right-left) rotations and updates affected node heights in O(1) time.',
      whenToUse:
        'Use AVL rotations whenever you need guaranteed worst-case O(log n) search, insertion, and deletion on lookup-heavy dynamic ordered sets.',
    },
    pseudocode: `FUNCTION rightRotate(y):
    x = y.left
    middle = x.right
    x.right = y
    y.left = middle
    update height of y, then height of x
    RETURN x

FUNCTION leftRotate(x):
    y = x.right
    middle = y.left
    y.left = x
    x.right = middle
    update height of x, then height of y
    RETURN y

FUNCTION rebalance(node, insertedKey):
    update height of node
    balance = height(node.left) - height(node.right)

    // LL case: heavy on left-left
    IF balance > 1 AND insertedKey < node.left.value:
        RETURN rightRotate(node)

    // RR case: heavy on right-right
    IF balance < -1 AND insertedKey > node.right.value:
        RETURN leftRotate(node)

    // LR case: heavy on left-right
    IF balance > 1 AND insertedKey > node.left.value:
        node.left = leftRotate(node.left)
        RETURN rightRotate(node)

    // RL case: heavy on right-left
    IF balance < -1 AND insertedKey < node.right.value:
        node.right = rightRotate(node.right)
        RETURN leftRotate(node)

    RETURN node`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

using namespace std;

struct Node {
    int val;
    int height;
    Node* left;
    Node* right;
    explicit Node(int v) : val(v), height(1), left(nullptr), right(nullptr) {}
};

int getHeight(Node* node) {
    return node ? node->height : 0;
}

int getBalance(Node* node) {
    return node ? getHeight(node->left) - getHeight(node->right) : 0;
}

void updateHeight(Node* node) {
    node->height = 1 + max(getHeight(node->left), getHeight(node->right));
}

// Single right rotation (used for LL imbalance).
Node* rightRotate(Node* y) {
    Node* x = y->left;
    Node* middle = x->right;

    x->right = y;
    y->left = middle;

    updateHeight(y);
    updateHeight(x);
    return x;
}

// Single left rotation (used for RR imbalance).
Node* leftRotate(Node* x) {
    Node* y = x->right;
    Node* middle = y->left;

    y->left = x;
    x->right = middle;

    updateHeight(x);
    updateHeight(y);
    return y;
}

Node* avlInsert(Node* node, int key) {
    if (node == nullptr) {
        return new Node(key);
    }

    if (key < node->val) {
        node->left = avlInsert(node->left, key);
    } else if (key > node->val) {
        node->right = avlInsert(node->right, key);
    } else {
        return node;  // ignore duplicates
    }

    updateHeight(node);
    int balance = getBalance(node);

    // LL case
    if (balance > 1 && key < node->left->val) {
        cout << "  LL rotation (right rotate at " << node->val << ")\\n";
        return rightRotate(node);
    }
    // RR case
    if (balance < -1 && key > node->right->val) {
        cout << "  RR rotation (left rotate at " << node->val << ")\\n";
        return leftRotate(node);
    }
    // LR case
    if (balance > 1 && key > node->left->val) {
        cout << "  LR rotation (left at " << node->left->val
             << ", right at " << node->val << ")\\n";
        node->left = leftRotate(node->left);
        return rightRotate(node);
    }
    // RL case
    if (balance < -1 && key < node->right->val) {
        cout << "  RL rotation (right at " << node->right->val
             << ", left at " << node->val << ")\\n";
        node->right = rightRotate(node->right);
        return leftRotate(node);
    }

    return node;
}

void printPreorder(Node* node) {
    if (!node) return;
    cout << node->val << " ";
    printPreorder(node->left);
    printPreorder(node->right);
}

void deleteTree(Node* node) {
    if (!node) return;
    deleteTree(node->left);
    deleteTree(node->right);
    delete node;
}

int main() {
    Node* root = nullptr;
    vector<int> values = {30, 20, 10, 40, 50, 25, 22, 23};

    for (int v : values) {
        cout << "Insert " << v << ":\\n";
        root = avlInsert(root, v);
    }

    cout << "Final preorder: ";
    printPreorder(root);
    cout << "\\nFinal root height: " << getHeight(root) << "\\n";

    deleteTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(1)',
      worstTime: 'O(1)',
      space: 'O(1)',
      explanation:
        'Each single or double rotation rewires only a fixed handful of pointers and updates at most three node heights in O(1) time and O(1) space. Integrated into AVL insertion, the full insert takes O(log n) worst-case time.',
    },
    example: {
      input: 'Insert sequence: [30, 20, 10, 40, 50, 25, 22, 23]',
      table: {
        headers: ['Inserted Key', 'Imbalanced Node', 'Balance Factor', 'Rotation Applied'],
        rows: [
          ['30, 20', '-', '0, +1', 'None'],
          ['10', '30', '+2', 'LL: rightRotate(30) -> root 20'],
          ['40, 50', '30', '-2', 'RR: leftRotate(30) -> right child 40'],
          ['25', '20', '-2', 'RL: rightRotate(40), leftRotate(20) -> root 30'],
          ['22, 23', '25', '+2', 'LR: leftRotate(22), rightRotate(25)'],
        ],
      },
      output: 'Final preorder: 30 20 10 23 22 25 40 50 (height = 4, balanced)',
    },
  },
};
