export const bstAlgorithms = {
  'bst-search': {
    id: 'bst-search',
    name: 'BST Search',
    shortDescription: 'Locate a target key in a Binary Search Tree iteratively by discarding half the remaining tree at each step.',
    difficulty: 'Easy',
    categories: ['bst'],
    versionNote: 'Iterative Version',
    introduction: {
      summary:
        'BST Search finds whether a target value exists inside a Binary Search Tree by taking advantage of the BST ordering property. At every node, all values in the left subtree are strictly smaller and all values in the right subtree are strictly larger, so we only follow one branch downward.',
      whatItDoes:
        'Walks from the root down a single path comparing the current node value with the target until it either finds a match or reaches an empty child.',
      whenToUse:
        'Use iterative BST search whenever you need fast key lookup in a BST without risking call-stack overflow or paying recursion overhead.',
    },
    pseudocode: `FUNCTION searchBST(root, target):
    current = root

    WHILE current is not null:
        IF target == current.value:
            RETURN current
        ELSE IF target < current.value:
            current = current.left
        ELSE:
            current = current.right

    RETURN null`,
    cppCode: `#include <iostream>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;

    explicit TreeNode(int value) : val(value), left(nullptr), right(nullptr) {}
};

// Iteratively searches for target in the BST rooted at root.
// Returns a pointer to the matching node, or nullptr if not found.
TreeNode* searchBST(TreeNode* root, int target) {
    TreeNode* current = root;

    while (current != nullptr) {
        if (target == current->val) {
            return current;
        } else if (target < current->val) {
            current = current->left;
        } else {
            current = current->right;
        }
    }

    return nullptr;
}

void freeTree(TreeNode* root) {
    if (root == nullptr) return;
    freeTree(root->left);
    freeTree(root->right);
    delete root;
}

int main() {
    /* Build BST:
             8
            / \\
           3   10
          / \\    \\
         1   6    14
    */
    TreeNode* root = new TreeNode(8);
    root->left = new TreeNode(3);
    root->right = new TreeNode(10);
    root->left->left = new TreeNode(1);
    root->left->right = new TreeNode(6);
    root->right->right = new TreeNode(14);

    for (int target : {6, 9}) {
        TreeNode* result = searchBST(root, target);
        if (result != nullptr) {
            std::cout << "Found target " << target << " in BST\\n";
        } else {
            std::cout << "Target " << target << " not found in BST\\n";
        }
    }

    freeTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(log n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'In the best case the target sits at the root. On a balanced BST each comparison halves the search space for O(log n) time, while a completely skewed BST behaves like a linked list and takes O(n). The iterative loop uses only a single pointer, keeping extra space O(1).',
    },
    example: {
      input: 'BST = [8, 3, 10, 1, 6, null, 14], target = 6',
      table: {
        headers: ['Step', 'current.value', 'Comparison', 'Action'],
        rows: [
          ['1', '8', '6 < 8', 'Move to left child (3)'],
          ['2', '3', '6 > 3', 'Move to right child (6)'],
          ['3', '6', '6 == 6', 'Match found, return node 6'],
        ],
      },
      output: 'Found node with value 6',
    },
  },

  'bst-insertion': {
    id: 'bst-insertion',
    name: 'BST Insertion',
    shortDescription: 'Insert a new value into a Binary Search Tree recursively while preserving the BST ordering property.',
    difficulty: 'Easy',
    categories: ['bst'],
    versionNote: 'Recursive Version',
    introduction: {
      summary:
        'BST Insertion places a new key into the exact empty leaf slot where a standard BST search for that key would end. The recursive version descends until it hits a null pointer, creates the new node, and automatically reattaches it as the call stack unwinds.',
      whatItDoes:
        'Recursively navigates left or right based on comparisons with the current node and inserts a new leaf node when an empty position is reached (ignoring duplicates).',
      whenToUse:
        'Use recursive BST insertion for clean, concise tree construction and dynamic updates when tree height is well within the call-stack limit.',
    },
    pseudocode: `FUNCTION insertBST(node, value):
    IF node is null:
        RETURN new TreeNode(value)

    IF value < node.value:
        node.left = insertBST(node.left, value)
    ELSE IF value > node.value:
        node.right = insertBST(node.right, value)

    RETURN node`,
    cppCode: `#include <iostream>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;

    explicit TreeNode(int value) : val(value), left(nullptr), right(nullptr) {}
};

// Recursively inserts value into the BST and returns the subtree root.
// Duplicate values are ignored to maintain strict BST ordering.
TreeNode* insertBST(TreeNode* node, int value) {
    if (node == nullptr) {
        return new TreeNode(value);
    }

    if (value < node->val) {
        node->left = insertBST(node->left, value);
    } else if (value > node->val) {
        node->right = insertBST(node->right, value);
    }

    return node;
}

void printInorder(const TreeNode* root) {
    if (root == nullptr) return;
    printInorder(root->left);
    std::cout << root->val << ' ';
    printInorder(root->right);
}

void freeTree(TreeNode* root) {
    if (root == nullptr) return;
    freeTree(root->left);
    freeTree(root->right);
    delete root;
}

int main() {
    TreeNode* root = nullptr;
    for (int value : {8, 3, 10, 1, 6, 14}) {
        root = insertBST(root, value);
    }

    std::cout << "Before inserting 7 (inorder): ";
    printInorder(root);
    std::cout << '\\n';

    root = insertBST(root, 7);

    std::cout << "After inserting 7 (inorder):  ";
    printInorder(root);
    std::cout << '\\n';

    freeTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(log n)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'Insertion visits one node per level along a single root-to-leaf path, taking O(log n) on average and O(n) on a skewed tree (O(1) if the tree is empty). Recursion uses O(h) stack space where h is the tree height (O(log n) balanced, O(n) skewed).',
    },
    example: {
      input: 'BST = [8, 3, 10, 1, 6, null, 14], insert value = 7',
      table: {
        headers: ['Call', 'node.value', 'Comparison', 'Next Step'],
        rows: [
          ['1', '8', '7 < 8', 'Recurse on node.left (3)'],
          ['2', '3', '7 > 3', 'Recurse on node.right (6)'],
          ['3', '6', '7 > 6', 'Recurse on node.right (null)'],
          ['4', 'null', 'Base case reached', 'Create new node 7 and return it'],
          ['Unwind', '6', 'Assign 6.right = 7', 'Return subtree roots up to 8'],
        ],
      },
      output: 'Inorder traversal: 1 3 6 7 8 10 14 (node 7 attached as right child of 6)',
    },
  },

  'bst-deletion': {
    id: 'bst-deletion',
    name: 'BST Deletion',
    shortDescription: 'Remove a key from a Binary Search Tree while handling leaf, single-child, and two-child cases cleanly.',
    difficulty: 'Medium',
    categories: ['bst'],
    versionNote: '',
    introduction: {
      summary:
        'BST Deletion removes a target node while keeping the remaining tree a valid Binary Search Tree. Once the target is found, deletion splits into three cases: removing a leaf, bypassing a single child, or replacing a two-child node with its inorder successor and deleting that successor.',
      whatItDoes:
        'Finds the node matching the target key, restructures the subtree links according to how many children the node has, and frees the removed node.',
      whenToUse:
        'Use BST deletion when maintaining a dynamic ordered set or map backed by a binary search tree where keys must be removed as well as inserted.',
    },
    pseudocode: `FUNCTION findMinNode(node):
    WHILE node.left is not null:
        node = node.left
    RETURN node

FUNCTION deleteBST(node, target):
    IF node is null:
        RETURN null

    IF target < node.value:
        node.left = deleteBST(node.left, target)
    ELSE IF target > node.value:
        node.right = deleteBST(node.right, target)
    ELSE:
        // Case 1 & 2: zero or one child
        IF node.left is null:
            temp = node.right
            FREE node
            RETURN temp
        IF node.right is null:
            temp = node.left
            FREE node
            RETURN temp

        // Case 3: two children - copy inorder successor
        successor = findMinNode(node.right)
        node.value = successor.value
        node.right = deleteBST(node.right, successor.value)

    RETURN node`,
    cppCode: `#include <iostream>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;

    explicit TreeNode(int value) : val(value), left(nullptr), right(nullptr) {}
};

// Returns the leftmost (minimum) node in a non-empty subtree.
TreeNode* findMinNode(TreeNode* node) {
    while (node->left != nullptr) {
        node = node->left;
    }
    return node;
}

// Deletes target from the BST rooted at node and returns the new subtree root.
TreeNode* deleteBST(TreeNode* node, int target) {
    if (node == nullptr) {
        return nullptr;
    }

    if (target < node->val) {
        node->left = deleteBST(node->left, target);
    } else if (target > node->val) {
        node->right = deleteBST(node->right, target);
    } else {
        // Case 1 & 2: node has zero or one child.
        if (node->left == nullptr) {
            TreeNode* rightChild = node->right;
            delete node;
            return rightChild;
        }
        if (node->right == nullptr) {
            TreeNode* leftChild = node->left;
            delete node;
            return leftChild;
        }

        // Case 3: node has two children. Replace with inorder successor.
        TreeNode* successor = findMinNode(node->right);
        node->val = successor->val;
        node->right = deleteBST(node->right, successor->val);
    }

    return node;
}

void printInorder(const TreeNode* root) {
    if (root == nullptr) return;
    printInorder(root->left);
    std::cout << root->val << ' ';
    printInorder(root->right);
}

void freeTree(TreeNode* root) {
    if (root == nullptr) return;
    freeTree(root->left);
    freeTree(root->right);
    delete root;
}

int main() {
    /* Build BST:
               8
             /   \\
            3     10
           / \\     \\
          1   6     14
             / \\
            4   7
    */
    TreeNode* root = new TreeNode(8);
    root->left = new TreeNode(3);
    root->right = new TreeNode(10);
    root->left->left = new TreeNode(1);
    root->left->right = new TreeNode(6);
    root->left->right->left = new TreeNode(4);
    root->left->right->right = new TreeNode(7);
    root->right->right = new TreeNode(14);

    std::cout << "Before deleting 3: ";
    printInorder(root);
    std::cout << '\\n';

    root = deleteBST(root, 3);

    std::cout << "After deleting 3:  ";
    printInorder(root);
    std::cout << '\\n';

    freeTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(log n)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'Finding the target and, in the two-child case, its inorder successor both follow downward paths bounded by the tree height h. This gives O(log n) average time on balanced trees, O(n) worst case on skewed trees, and O(h) recursion stack space.',
    },
    example: {
      input: 'BST = [8, 3, 10, 1, 6, null, 14, null, null, 4, 7], delete = 3',
      table: {
        headers: ['Step', 'Node', 'Case / Check', 'Result'],
        rows: [
          ['1', '8', '3 < 8', 'Recurse into left child (3)'],
          ['2', '3', 'Found, has 2 children (1 and 6)', 'Locate inorder successor in subtree rooted at 6'],
          ['3', '6 -> 4', '4.left is null', 'Inorder successor is 4'],
          ['4', '3 -> 4', 'Copy value 4 into node 3', 'Node now holds 4; delete 4 from right subtree'],
          ['5', '4', '4 is a leaf (0 children)', 'Free node 4 and set 6.left = null'],
        ],
      },
      output: 'Inorder traversal: 1 4 6 7 8 10 14',
    },
  },

  'bst-min-max': {
    id: 'bst-min-max',
    name: 'BST Min & Max',
    shortDescription: 'Find the smallest and largest keys in a BST by following leftmost and rightmost paths.',
    difficulty: 'Easy',
    categories: ['bst'],
    versionNote: '',
    introduction: {
      summary:
        'Because every left child in a Binary Search Tree holds smaller values and every right child holds larger values, the global minimum always sits at the leftmost node and the global maximum always sits at the rightmost node.',
      whatItDoes:
        'Traverses straight down the left spine to find the minimum key and straight down the right spine to find the maximum key.',
      whenToUse:
        'Use this whenever you need the smallest or largest element, inorder successor/predecessor helpers, or the value span of a BST.',
    },
    pseudocode: `FUNCTION findMin(root):
    IF root is null:
        RETURN null

    current = root
    WHILE current.left is not null:
        current = current.left
    RETURN current

FUNCTION findMax(root):
    IF root is null:
        RETURN null

    current = root
    WHILE current.right is not null:
        current = current.right
    RETURN current`,
    cppCode: `#include <iostream>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;

    explicit TreeNode(int value) : val(value), left(nullptr), right(nullptr) {}
};

// Returns a pointer to the minimum node in the BST, or nullptr if empty.
const TreeNode* findMin(const TreeNode* root) {
    if (root == nullptr) return nullptr;

    const TreeNode* current = root;
    while (current->left != nullptr) {
        current = current->left;
    }
    return current;
}

// Returns a pointer to the maximum node in the BST, or nullptr if empty.
const TreeNode* findMax(const TreeNode* root) {
    if (root == nullptr) return nullptr;

    const TreeNode* current = root;
    while (current->right != nullptr) {
        current = current->right;
    }
    return current;
}

void freeTree(TreeNode* root) {
    if (root == nullptr) return;
    freeTree(root->left);
    freeTree(root->right);
    delete root;
}

int main() {
    /* Build BST:
             8
            / \\
           3   10
          / \\    \\
         1   6    14
    */
    TreeNode* root = new TreeNode(8);
    root->left = new TreeNode(3);
    root->right = new TreeNode(10);
    root->left->left = new TreeNode(1);
    root->left->right = new TreeNode(6);
    root->right->right = new TreeNode(14);

    const TreeNode* minNode = findMin(root);
    const TreeNode* maxNode = findMax(root);

    if (minNode != nullptr && maxNode != nullptr) {
        std::cout << "Minimum: " << minNode->val << '\\n';
        std::cout << "Maximum: " << maxNode->val << '\\n';
    } else {
        std::cout << "Tree is empty\\n";
    }

    freeTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(log n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'If the root has no left (or right) child, finding the min (or max) takes O(1). Otherwise the traversal follows a single spine proportional to the tree height: O(log n) for balanced BSTs and O(n) for skewed ones. Only one pointer is used, so extra space is O(1).',
    },
    example: {
      input: 'BST = [8, 3, 10, 1, 6, null, 14]',
      table: {
        headers: ['Operation', 'Path Visited', 'Stopping Condition', 'Result'],
        rows: [
          ['findMin', '8 -> 3 -> 1', '1.left is null', '1'],
          ['findMax', '8 -> 10 -> 14', '14.right is null', '14'],
        ],
      },
      output: 'Minimum = 1, Maximum = 14',
    },
  },

  'validate-bst': {
    id: 'validate-bst',
    name: 'Validate BST',
    shortDescription: 'Verify that a binary tree satisfies global BST ordering by propagating min and max bounds downward.',
    difficulty: 'Medium',
    categories: ['bst'],
    versionNote: 'Min/Max Range Bound Check',
    introduction: {
      summary:
        'Checking only immediate left and right children is not enough to validate a BST because a node deep in the right subtree could still be smaller than an ancestor above it. Passing an allowed open interval (low, high) down the tree enforces the BST rule globally for every node.',
      whatItDoes:
        'Checks that every node satisfies low < node.value < high, then narrows the upper bound to node.value when going left and the lower bound to node.value when going right.',
      whenToUse:
        'Use this to verify tree invariants after deserialization, custom transformations, or manual tree construction, and in interviews testing global vs. local BST rules.',
    },
    pseudocode: `FUNCTION isValidBST(root):
    RETURN validateRange(root, -infinity, +infinity)

FUNCTION validateRange(node, low, high):
    IF node is null:
        RETURN true

    IF node.value <= low OR node.value >= high:
        RETURN false

    leftOk = validateRange(node.left, low, node.value)
    rightOk = validateRange(node.right, node.value, high)
    RETURN leftOk AND rightOk`,
    cppCode: `#include <iostream>
#include <limits>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;

    explicit TreeNode(int value) : val(value), left(nullptr), right(nullptr) {}
};

bool validateRange(const TreeNode* node, long long low, long long high) {
    if (node == nullptr) {
        return true;
    }

    if (node->val <= low || node->val >= high) {
        return false;
    }

    return validateRange(node->left, low, node->val) &&
           validateRange(node->right, node->val, high);
}

// Uses 64-bit bounds so node values equal to INT_MIN or INT_MAX work safely.
bool isValidBST(const TreeNode* root) {
    return validateRange(root,
                         std::numeric_limits<long long>::min(),
                         std::numeric_limits<long long>::max());
}

void freeTree(TreeNode* root) {
    if (root == nullptr) return;
    freeTree(root->left);
    freeTree(root->right);
    delete root;
}

int main() {
    // Valid BST: [8, 3, 10, 1, 6, null, 14]
    TreeNode* validRoot = new TreeNode(8);
    validRoot->left = new TreeNode(3);
    validRoot->right = new TreeNode(10);
    validRoot->left->left = new TreeNode(1);
    validRoot->left->right = new TreeNode(6);
    validRoot->right->right = new TreeNode(14);

    // Invalid BST: [10, 5, 15, null, null, 6, 20] (6 violates root bound > 10)
    TreeNode* invalidRoot = new TreeNode(10);
    invalidRoot->left = new TreeNode(5);
    invalidRoot->right = new TreeNode(15);
    invalidRoot->right->left = new TreeNode(6);
    invalidRoot->right->right = new TreeNode(20);

    std::cout << "validRoot is BST?   " << (isValidBST(validRoot) ? "true" : "false") << '\\n';
    std::cout << "invalidRoot is BST? " << (isValidBST(invalidRoot) ? "true" : "false") << '\\n';

    freeTree(validRoot);
    freeTree(invalidRoot);
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'A violation right below the root can exit early in O(1), but confirming a valid BST requires visiting every single node once for O(n) time. The recursion stack uses O(h) space, where h is O(log n) for balanced trees and O(n) for skewed trees.',
    },
    example: {
      input: 'Binary Tree = [10, 5, 15, null, null, 6, 20]',
      table: {
        headers: ['Call', 'node.value', 'Allowed Range (low, high)', 'Check Result'],
        rows: [
          ['1', '10', '(-inf, +inf)', 'Valid -> left: (-inf, 10), right: (10, +inf)'],
          ['2', '5', '(-inf, 10)', 'Valid (children are null -> true)'],
          ['3', '15', '(10, +inf)', 'Valid -> left: (10, 15), right: (15, +inf)'],
          ['4', '6', '(10, 15)', '6 <= 10 -> INVALID! Return false'],
        ],
      },
      output: 'false (node 6 is smaller than ancestor 10 even though 6 < 15 locally)',
    },
  },

  'lca-bst': {
    id: 'lca-bst',
    name: 'Lowest Common Ancestor in BST',
    shortDescription: 'Find the deepest shared ancestor of two keys in a BST by locating their split point.',
    difficulty: 'Easy',
    categories: ['bst'],
    versionNote: '',
    introduction: {
      summary:
        'In a general binary tree finding the Lowest Common Ancestor (LCA) requires exploring both subtrees, but BST ordering tells us exactly where two keys diverge. Starting at the root, we step left if both keys are smaller and right if both keys are larger; the first node where they split (or match) is the LCA.',
      whatItDoes:
        'Walks down from the root until the current node lies between the two target values (inclusive), assuming both keys exist in the BST.',
      whenToUse:
        'Use this whenever both query nodes belong to a Binary Search Tree and you want an O(h) time, O(1) extra-space LCA without storing parent pointers.',
    },
    pseudocode: `FUNCTION lowestCommonAncestorBST(root, p, q):
    current = root

    WHILE current is not null:
        IF p < current.value AND q < current.value:
            current = current.left
        ELSE IF p > current.value AND q > current.value:
            current = current.right
        ELSE:
            RETURN current

    RETURN null`,
    cppCode: `#include <iostream>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;

    explicit TreeNode(int value) : val(value), left(nullptr), right(nullptr) {}
};

// Finds the Lowest Common Ancestor of values p and q in a BST.
// Assumes both p and q are present in the tree.
TreeNode* lowestCommonAncestorBST(TreeNode* root, int p, int q) {
    TreeNode* current = root;

    while (current != nullptr) {
        if (p < current->val && q < current->val) {
            current = current->left;
        } else if (p > current->val && q > current->val) {
            current = current->right;
        } else {
            // Either p and q split across current, or current equals p or q.
            return current;
        }
    }

    return nullptr;
}

void freeTree(TreeNode* root) {
    if (root == nullptr) return;
    freeTree(root->left);
    freeTree(root->right);
    delete root;
}

int main() {
    /* Build BST:
               8
             /   \\
            3     10
           / \\     \\
          1   6     14
             / \\
            4   7
    */
    TreeNode* root = new TreeNode(8);
    root->left = new TreeNode(3);
    root->right = new TreeNode(10);
    root->left->left = new TreeNode(1);
    root->left->right = new TreeNode(6);
    root->left->right->left = new TreeNode(4);
    root->left->right->right = new TreeNode(7);
    root->right->right = new TreeNode(14);

    TreeNode* lca1 = lowestCommonAncestorBST(root, 1, 7);
    TreeNode* lca2 = lowestCommonAncestorBST(root, 4, 7);

    if (lca1) std::cout << "LCA(1, 7) = " << lca1->val << '\\n';
    if (lca2) std::cout << "LCA(4, 7) = " << lca2->val << '\\n';

    freeTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(log n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'If the split happens immediately at the root the answer is returned in O(1). Otherwise the loop follows at most one path down the tree, taking O(log n) on average and O(n) on a skewed BST. Because it is iterative, auxiliary space is O(1).',
    },
    example: {
      input: 'BST = [8, 3, 10, 1, 6, null, 14, null, null, 4, 7], p = 1, q = 7',
      table: {
        headers: ['Step', 'current.value', 'Comparison with (1, 7)', 'Action'],
        rows: [
          ['1', '8', 'Both 1 < 8 and 7 < 8', 'Move left to 3'],
          ['2', '3', '1 < 3 and 7 > 3 (split point)', 'Return node 3'],
        ],
      },
      output: 'LCA(1, 7) = 3',
    },
  },

  'kth-smallest-bst': {
    id: 'kth-smallest-bst',
    name: 'Kth Smallest Element in BST',
    shortDescription: 'Retrieve the k-th smallest value in a BST by stopping an iterative inorder traversal early.',
    difficulty: 'Medium',
    categories: ['bst'],
    versionNote: 'Iterative Inorder Traversal',
    introduction: {
      summary:
        'An inorder traversal (Left, Node, Right) visits all keys in a Binary Search Tree in strictly ascending sorted order. By driving the traversal iteratively with an explicit stack, we can stop as soon as we pop the k-th node instead of scanning the entire tree.',
      whatItDoes:
        'Uses a stack to simulate inorder traversal, counting visited nodes one by one in sorted order and returning the value of the k-th visited node.',
      whenToUse:
        'Use this for occasional order-statistic queries on a BST without modifying node structures to store subtree sizes.',
    },
    pseudocode: `FUNCTION kthSmallest(root, k):
    stack = empty stack
    current = root
    count = 0

    WHILE current is not null OR stack is not empty:
        // Dive as far left as possible
        WHILE current is not null:
            PUSH current onto stack
            current = current.left

        // Process the next smallest node
        current = POP from stack
        count = count + 1
        IF count == k:
            RETURN current.value

        // Explore the right subtree
        current = current.right

    ERROR "k is out of range"`,
    cppCode: `#include <iostream>
#include <stack>
#include <stdexcept>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;

    explicit TreeNode(int value) : val(value), left(nullptr), right(nullptr) {}
};

// Returns the 1-indexed k-th smallest value in the BST using iterative inorder traversal.
int kthSmallest(const TreeNode* root, int k) {
    if (k <= 0) {
        throw std::out_of_range("k must be positive");
    }

    std::stack<const TreeNode*> st;
    const TreeNode* current = root;
    int count = 0;

    while (current != nullptr || !st.empty()) {
        while (current != nullptr) {
            st.push(current);
            current = current->left;
        }

        current = st.top();
        st.pop();
        ++count;

        if (count == k) {
            return current->val;
        }

        current = current->right;
    }

    throw std::out_of_range("k exceeds the number of nodes in the BST");
}

void freeTree(TreeNode* root) {
    if (root == nullptr) return;
    freeTree(root->left);
    freeTree(root->right);
    delete root;
}

int main() {
    /* Build BST:
               8
             /   \\
            3     10
           / \\     \\
          1   6     14
             / \\
            4   7
    */
    TreeNode* root = new TreeNode(8);
    root->left = new TreeNode(3);
    root->right = new TreeNode(10);
    root->left->left = new TreeNode(1);
    root->left->right = new TreeNode(6);
    root->left->right->left = new TreeNode(4);
    root->left->right->right = new TreeNode(7);
    root->right->right = new TreeNode(14);

    std::cout << "1st smallest: " << kthSmallest(root, 1) << '\\n';
    std::cout << "3rd smallest: " << kthSmallest(root, 3) << '\\n';
    std::cout << "5th smallest: " << kthSmallest(root, 5) << '\\n';

    freeTree(root);
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(h + k)',
      worstTime: 'O(n)',
      space: 'O(h)',
      explanation:
        'The algorithm reaches the leftmost leaf in O(h) steps and then pops k nodes, stopping early in O(h + k) time (O(1) if k = 1 and the root has no left child). In the worst case (k = n or skewed tree) it visits all n nodes. The explicit stack holds at most h nodes.',
    },
    example: {
      input: 'BST = [8, 3, 10, 1, 6, null, 14, null, null, 4, 7], k = 3',
      table: {
        headers: ['Step', 'Action', 'Stack (bottom -> top)', 'count'],
        rows: [
          ['1', 'Push left spine from 8', '[8, 3, 1]', '0'],
          ['2', 'Pop 1; right is null', '[8, 3]', '1'],
          ['3', 'Pop 3; move to right child 6', '[8]', '2'],
          ['4', 'Push left spine from 6', '[8, 6, 4]', '2'],
          ['5', 'Pop 4 -> count == k (3)!', '[8, 6]', '3'],
        ],
      },
      output: '4 (3rd smallest element in [1, 3, 4, 6, 7, 8, 10, 14])',
    },
  },
};
