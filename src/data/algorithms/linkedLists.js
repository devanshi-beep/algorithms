export const linkedListsAlgorithms = {
  'reverse-linked-list': {
    id: 'reverse-linked-list',
    name: 'Reverse Linked List',
    shortDescription: 'Reverses all node links in place using three sliding pointers.',
    difficulty: 'Easy',
    categories: ['linked-lists'],
    versionNote: 'Iterative Three-Pointer Version',
    introduction: {
      summary:
        'Reversing a singly linked list flips the direction of every next pointer so the old tail becomes the new head. The iterative three-pointer method keeps track of the previous node, current node, and next node so no link is lost while redirecting pointers in a single pass.',
      whatItDoes:
        'Reverses a singly linked list in place and returns the new head pointer without allocating extra nodes.',
      whenToUse:
        'Use this whenever you need to reverse a full list or a sublist in O(1) space, including as a building block for palindrome checks and arithmetic on linked lists.',
    },
    pseudocode: `FUNCTION ReverseList(head):
    prev = NULL
    curr = head

    WHILE curr != NULL:
        nextNode = curr.next
        curr.next = prev
        prev = curr
        curr = nextNode

    RETURN prev`,
    cppCode: `#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;

    while (curr != nullptr) {
        ListNode* nextNode = curr->next; // save remaining list
        curr->next = prev;               // flip pointer backward
        prev = curr;                     // advance prev
        curr = nextNode;                 // advance curr
    }

    return prev;
}

void printList(ListNode* head) {
    while (head != nullptr) {
        std::cout << head->val << (head->next ? " -> " : "");
        head = head->next;
    }
    std::cout << "\\n";
}

void freeList(ListNode* head) {
    while (head != nullptr) {
        ListNode* next = head->next;
        delete head;
        head = next;
    }
}

int main() {
    ListNode* head = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4))));
    std::cout << "Original: ";
    printList(head);

    head = reverseList(head);
    std::cout << "Reversed: ";
    printList(head);

    freeList(head);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'Every node is visited exactly once to flip its next pointer, so time is always O(n). Unlike the recursive approach which uses O(n) call-stack space, the iterative version uses only three pointers.',
    },
    example: {
      input: '1 -> 2 -> 3 -> 4 -> NULL',
      table: {
        headers: ['Iteration', 'prev', 'curr', 'nextNode', 'Reversed Prefix'],
        rows: [
          ['Init', 'NULL', '1', '-', 'NULL'],
          ['1', '1', '2', '2', '1 -> NULL'],
          ['2', '2', '3', '3', '2 -> 1 -> NULL'],
          ['3', '3', '4', '4', '3 -> 2 -> 1 -> NULL'],
          ['4', '4', 'NULL', 'NULL', '4 -> 3 -> 2 -> 1 -> NULL'],
        ],
      },
      output: '4 -> 3 -> 2 -> 1 -> NULL',
    },
  },

  'floyds-cycle-detection': {
    id: 'floyds-cycle-detection',
    name: "Floyd's Cycle Detection",
    shortDescription: 'Detects loops in a linked list using slow and fast runners with O(1) space.',
    difficulty: 'Easy',
    categories: ['linked-lists'],
    versionNote: '',
    introduction: {
      summary:
        "Floyd's Tortoise and Hare algorithm advances a slow pointer by one step and a fast pointer by two steps at a time. If the list contains a cycle, the fast pointer eventually laps the slow pointer and the two meet inside the loop. If the fast pointer reaches NULL, the list has no cycle.",
      whatItDoes:
        'Determines whether a singly linked list contains a cycle without modifying the list or storing visited nodes.',
      whenToUse:
        'Use Floyd’s algorithm whenever you need cycle detection with O(1) memory, such as validating linked structures or detecting repeated states in sequences.',
    },
    pseudocode: `FUNCTION HasCycle(head):
    slow = head
    fast = head

    WHILE fast != NULL AND fast.next != NULL:
        slow = slow.next
        fast = fast.next.next

        IF slow == fast:
            RETURN TRUE

    RETURN FALSE`,
    cppCode: `#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

bool hasCycle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;

    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;

        if (slow == fast) {
            return true;
        }
    }

    return false;
}

int main() {
    ListNode* n1 = new ListNode(3);
    ListNode* n2 = new ListNode(2);
    ListNode* n3 = new ListNode(0);
    ListNode* n4 = new ListNode(-4);
    n1->next = n2;
    n2->next = n3;
    n3->next = n4;
    n4->next = n2; // cycle back to node 2

    std::cout << "Has cycle: " << (hasCycle(n1) ? "true" : "false") << "\\n";

    // Break cycle before freeing memory
    n4->next = nullptr;
    delete n1;
    delete n2;
    delete n3;
    delete n4;
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'Without a cycle, fast reaches the end in about n/2 iterations. With a cycle, once slow enters the loop, the gap between fast and slow shrinks by 1 per step, guaranteeing a meeting in at most the cycle length steps. Only two pointers are stored.',
    },
    example: {
      input: '3 -> 2 -> 0 -> -4 -> (back to 2)',
      table: {
        headers: ['Step', 'slow', 'fast', 'slow == fast?'],
        rows: [
          ['Init', '3', '3', 'Start'],
          ['1', '2', '0', 'No'],
          ['2', '0', '2', 'No'],
          ['3', '-4', '-4', 'Yes -> Cycle detected'],
        ],
      },
      output: 'true',
    },
  },

  'find-middle-node': {
    id: 'find-middle-node',
    name: 'Find Middle Node',
    shortDescription: 'Locates the middle node of a linked list in a single pass with slow and fast pointers.',
    difficulty: 'Easy',
    categories: ['linked-lists'],
    versionNote: '',
    introduction: {
      summary:
        'Because linked lists lack random access, finding the middle normally takes two passes (one to count length, one to walk halfway). By moving a slow pointer one step and a fast pointer two steps per iteration, slow lands directly on the middle node when fast reaches the end.',
      whatItDoes:
        'Returns the middle node of a singly linked list (for even length, returns the second of the two middle nodes).',
      whenToUse:
        'Use this in single-pass algorithms that split a linked list in half, such as merge sort on linked lists and palindrome checking.',
    },
    pseudocode: `FUNCTION FindMiddle(head):
    slow = head
    fast = head

    WHILE fast != NULL AND fast.next != NULL:
        slow = slow.next
        fast = fast.next.next

    RETURN slow`,
    cppCode: `#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

ListNode* findMiddle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;

    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }

    return slow;
}

void freeList(ListNode* head) {
    while (head != nullptr) {
        ListNode* next = head->next;
        delete head;
        head = next;
    }
}

int main() {
    ListNode* oddList = new ListNode(1, new ListNode(2, new ListNode(3,
                         new ListNode(4, new ListNode(5)))));
    ListNode* evenList = new ListNode(1, new ListNode(2, new ListNode(3,
                          new ListNode(4, new ListNode(5, new ListNode(6))))));

    std::cout << "Middle of 1..5: " << findMiddle(oddList)->val << "\\n";
    std::cout << "Middle of 1..6: " << findMiddle(evenList)->val << "\\n";

    freeList(oddList);
    freeList(evenList);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'The fast pointer traverses the list at double speed, completing roughly n/2 loop iterations in all cases. Only two pointer variables are used.',
    },
    example: {
      input: '1 -> 2 -> 3 -> 4 -> 5 -> 6 -> NULL',
      table: {
        headers: ['Step', 'slow', 'fast', 'Condition (fast & fast.next)'],
        rows: [
          ['Init', '1', '1', 'True'],
          ['1', '2', '3', 'True'],
          ['2', '3', '5', 'True'],
          ['3', '4', 'NULL', 'False -> Stop'],
        ],
      },
      output: 'Node with value 4',
    },
  },

  'merge-two-sorted-lists': {
    id: 'merge-two-sorted-lists',
    name: 'Merge Two Sorted Lists',
    shortDescription: 'Splices two sorted linked lists into a single sorted list using a dummy head node.',
    difficulty: 'Easy',
    categories: ['linked-lists'],
    versionNote: '',
    introduction: {
      summary:
        'Merging two sorted linked lists works by repeatedly comparing their current front nodes and attaching the smaller one to the merged tail. Using a dummy sentinel node removes special cases for choosing the first node, and any remaining suffix attaches directly in O(1).',
      whatItDoes:
        'Combines two ascending singly linked lists into one sorted linked list by reusing the existing nodes.',
      whenToUse:
        'Use this as the core merge step in linked-list merge sort, or whenever combining two already-sorted pointer streams in O(1) extra space.',
    },
    pseudocode: `FUNCTION MergeTwoLists(l1, l2):
    dummy = NEW Node(0)
    tail = dummy

    WHILE l1 != NULL AND l2 != NULL:
        IF l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        ELSE:
            tail.next = l2
            l2 = l2.next
        tail = tail.next

    IF l1 != NULL:
        tail.next = l1
    ELSE:
        tail.next = l2

    RETURN dummy.next`,
    cppCode: `#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* tail = &dummy;

    while (l1 != nullptr && l2 != nullptr) {
        if (l1->val <= l2->val) {
            tail->next = l1;
            l1 = l1->next;
        } else {
            tail->next = l2;
            l2 = l2->next;
        }
        tail = tail->next;
    }

    // Attach whichever list still has nodes
    tail->next = (l1 != nullptr) ? l1 : l2;
    return dummy.next;
}

void printList(ListNode* head) {
    while (head != nullptr) {
        std::cout << head->val << (head->next ? " -> " : "");
        head = head->next;
    }
    std::cout << "\\n";
}

void freeList(ListNode* head) {
    while (head != nullptr) {
        ListNode* next = head->next;
        delete head;
        head = next;
    }
}

int main() {
    ListNode* l1 = new ListNode(1, new ListNode(3, new ListNode(5)));
    ListNode* l2 = new ListNode(2, new ListNode(4, new ListNode(6)));

    ListNode* merged = mergeTwoLists(l1, l2);
    std::cout << "Merged: ";
    printList(merged);

    freeList(merged);
    return 0;
}`,
    complexity: {
      bestTime: 'O(min(n, m))',
      averageTime: 'O(n + m)',
      worstTime: 'O(n + m)',
      space: 'O(1)',
      explanation:
        'If all elements of the shorter list are smaller than the first element of the other, the loop stops after min(n, m) steps and attaches the remainder in O(1). In general up to n + m nodes are compared and relinked in place with only a stack-allocated dummy node.',
    },
    example: {
      input: 'l1 = [1, 3, 5], l2 = [2, 4, 6]',
      table: {
        headers: ['Step', 'l1', 'l2', 'Picked', 'Merged List'],
        rows: [
          ['1', '1', '2', '1 (from l1)', '1'],
          ['2', '3', '2', '2 (from l2)', '1 -> 2'],
          ['3', '3', '4', '3 (from l1)', '1 -> 2 -> 3'],
          ['4', '5', '4', '4 (from l2)', '1 -> 2 -> 3 -> 4'],
          ['5', '5', '6', '5 (from l1)', '1 -> 2 -> 3 -> 4 -> 5'],
          ['6', 'NULL', '6', '6 (remainder)', '1 -> 2 -> 3 -> 4 -> 5 -> 6'],
        ],
      },
      output: '1 -> 2 -> 3 -> 4 -> 5 -> 6 -> NULL',
    },
  },

  'remove-nth-node-from-end': {
    id: 'remove-nth-node-from-end',
    name: 'Remove Nth Node From End',
    shortDescription: 'Deletes the nth node from the tail in one pass using a fixed-gap two-pointer sweep.',
    difficulty: 'Medium',
    categories: ['linked-lists'],
    versionNote: '',
    introduction: {
      summary:
        'To remove the nth node from the end without computing the list length first, place a dummy node before head and advance a fast pointer n steps ahead of a slow pointer. Then move both pointers together until fast reaches the last node; slow now sits right before the target node.',
      whatItDoes:
        'Removes the nth node counting from the end of a singly linked list in a single traversal and handles deleting the head cleanly.',
      whenToUse:
        'Use the fixed-gap two-pointer pattern whenever you need to locate or unlink a node at a fixed offset from the end of a linked list.',
    },
    pseudocode: `FUNCTION RemoveNthFromEnd(head, n):
    dummy = NEW Node(0, head)
    slow = dummy
    fast = dummy

    FOR i FROM 0 TO n - 1:
        IF fast.next == NULL:
            RETURN head
        fast = fast.next

    WHILE fast.next != NULL:
        slow = slow.next
        fast = fast.next

    target = slow.next
    slow.next = target.next
    DELETE target

    RETURN dummy.next`,
    cppCode: `#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0, head);
    ListNode* slow = &dummy;
    ListNode* fast = &dummy;

    // Create a gap of n nodes between slow and fast
    for (int i = 0; i < n; ++i) {
        if (fast->next == nullptr) {
            return head; // n exceeds list length
        }
        fast = fast->next;
    }

    // Advance together until fast is at the tail node
    while (fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next;
    }

    ListNode* target = slow->next;
    slow->next = target->next;
    delete target;

    return dummy.next;
}

void printList(ListNode* head) {
    while (head != nullptr) {
        std::cout << head->val << (head->next ? " -> " : "");
        head = head->next;
    }
    std::cout << "\\n";
}

void freeList(ListNode* head) {
    while (head != nullptr) {
        ListNode* next = head->next;
        delete head;
        head = next;
    }
}

int main() {
    ListNode* head = new ListNode(10, new ListNode(20, new ListNode(30,
                      new ListNode(40, new ListNode(50)))));
    std::cout << "Before: ";
    printList(head);

    head = removeNthFromEnd(head, 2);
    std::cout << "After removing 2nd from end: ";
    printList(head);

    freeList(head);
    return 0;
}`,
    complexity: {
      bestTime: 'O(L)',
      averageTime: 'O(L)',
      worstTime: 'O(L)',
      space: 'O(1)',
      explanation:
        'Here L is the length of the list. The fast pointer walks from dummy to the final node exactly once in L steps while slow trails behind, using only a dummy node and two pointers.',
    },
    example: {
      input: '10 -> 20 -> 30 -> 40 -> 50 -> NULL, n = 2',
      table: {
        headers: ['Phase', 'slow', 'fast', 'Action'],
        rows: [
          ['Gap setup', 'dummy', '20', 'Advance fast n=2 steps'],
          ['Move 1', '10', '30', 'Shift both'],
          ['Move 2', '20', '40', 'Shift both'],
          ['Move 3', '30', '50', 'fast.next is NULL -> stop'],
          ['Delete', '30', '50', 'Bypass & delete 40 (30 -> 50)'],
        ],
      },
      output: '10 -> 20 -> 30 -> 50 -> NULL',
    },
  },

  'intersection-of-linked-lists': {
    id: 'intersection-of-linked-lists',
    name: 'Intersection of Two Linked Lists',
    shortDescription: 'Finds the shared node where two lists merge by switching pointers between heads.',
    difficulty: 'Easy',
    categories: ['linked-lists'],
    versionNote: '',
    introduction: {
      summary:
        'Two singly linked lists intersect if they share the exact same node in memory (not merely equal values). By running one pointer from headA and another from headB—and redirecting each pointer to the opposite list’s head when it hits NULL—both pointers travel the exact same total distance (lenA + lenB) and meet at the intersection node or simultaneously at NULL.',
      whatItDoes:
        'Returns the first shared node pointer where two linked lists converge, or NULL if they are disjoint.',
      whenToUse:
        'Use this pointer-switching technique when you need to detect a shared suffix between two linked lists in O(1) space without counting lengths first.',
    },
    pseudocode: `FUNCTION GetIntersectionNode(headA, headB):
    IF headA == NULL OR headB == NULL:
        RETURN NULL

    a = headA
    b = headB

    WHILE a != b:
        IF a == NULL:
            a = headB
        ELSE:
            a = a.next

        IF b == NULL:
            b = headA
        ELSE:
            b = b.next

    RETURN a`,
    cppCode: `#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {
    if (headA == nullptr || headB == nullptr) {
        return nullptr;
    }

    ListNode* a = headA;
    ListNode* b = headB;

    // Each pointer traverses list A + list B, cancelling any length difference
    while (a != b) {
        a = (a == nullptr) ? headB : a->next;
        b = (b == nullptr) ? headA : b->next;
    }

    return a;
}

int main() {
    ListNode* common = new ListNode(8, new ListNode(4));
    ListNode* headA = new ListNode(4, new ListNode(1, common));
    ListNode* headB = new ListNode(5, new ListNode(6, new ListNode(1, common)));

    ListNode* hit = getIntersectionNode(headA, headB);
    if (hit != nullptr) {
        std::cout << "Intersection at node with value: " << hit->val << "\\n";
    } else {
        std::cout << "No intersection\\n";
    }

    // Free unique prefixes and shared tail once
    delete headA->next;
    delete headA;
    delete headB->next->next;
    delete headB->next;
    delete headB;
    delete common->next;
    delete common;
    return 0;
}`,
    complexity: {
      bestTime: 'O(min(m, n))',
      averageTime: 'O(m + n)',
      worstTime: 'O(m + n)',
      space: 'O(1)',
      explanation:
        'If both lists have equal length and intersect early, the pointers meet right away. Otherwise each pointer traverses at most m + n steps (switching heads once) before meeting at the intersection or both becoming NULL. Only two pointers are used.',
    },
    example: {
      input: 'A: 4 -> 1 -> [8 -> 4], B: 5 -> 6 -> 1 -> [8 -> 4]',
      table: {
        headers: ['Step', 'Pointer a', 'Pointer b', 'Note'],
        rows: [
          ['Init', '4 (A)', '5 (B)', 'Start at own heads'],
          ['1', '1 (A)', '6 (B)', 'Advance'],
          ['2', '8 (shared)', '1 (B)', 'Advance'],
          ['3', '4 (shared)', '8 (shared)', 'Advance'],
          ['4', 'NULL', '4 (shared)', 'a hits end of A'],
          ['5', '5 (B)', 'NULL', 'a switches to B; b hits end of B'],
          ['6', '6 (B)', '4 (A)', 'b switches to A'],
          ['7', '1 (B)', '1 (A)', 'Same remaining distance'],
          ['8', '8 (shared)', '8 (shared)', 'a == b -> Return node 8'],
        ],
      },
      output: 'Shared node with value 8',
    },
  },

  'palindrome-linked-list': {
    id: 'palindrome-linked-list',
    name: 'Palindrome Linked List',
    shortDescription: 'Checks if a linked list reads the same forwards and backwards in O(1) extra space.',
    difficulty: 'Medium',
    categories: ['linked-lists'],
    versionNote: '',
    introduction: {
      summary:
        'To test a linked list for palindrome structure without copying values into an array, combine two classic pointer patterns: find the middle node with slow/fast runners, reverse the second half in place, and compare both halves node by node. Reversing the second half back restores the original list cleanly.',
      whatItDoes:
        'Checks whether the sequence of values in a singly linked list is symmetric from front to back using constant auxiliary space.',
      whenToUse:
        'Use this when asked to verify a palindrome linked list under strict O(1) space constraints.',
    },
    pseudocode: `FUNCTION ReverseHalf(head):
    prev = NULL
    curr = head
    WHILE curr != NULL:
        nextNode = curr.next
        curr.next = prev
        prev = curr
        curr = nextNode
    RETURN prev

FUNCTION IsPalindrome(head):
    IF head == NULL OR head.next == NULL:
        RETURN TRUE

    slow = head
    fast = head
    WHILE fast != NULL AND fast.next != NULL:
        slow = slow.next
        fast = fast.next.next

    secondHalf = ReverseHalf(slow)
    copySecond = secondHalf
    firstHalf = head
    result = TRUE

    WHILE secondHalf != NULL:
        IF firstHalf.val != secondHalf.val:
            result = FALSE
            BREAK
        firstHalf = firstHalf.next
        secondHalf = secondHalf.next

    ReverseHalf(copySecond)
    RETURN result`,
    cppCode: `#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

ListNode* reverseHalf(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}

bool isPalindrome(ListNode* head) {
    if (head == nullptr || head->next == nullptr) {
        return true;
    }

    // Step 1: Locate middle node
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }

    // Step 2: Reverse the second half in place
    ListNode* secondHalf = reverseHalf(slow);
    ListNode* copySecond = secondHalf;

    // Step 3: Compare both halves
    ListNode* firstHalf = head;
    bool result = true;
    while (secondHalf != nullptr) {
        if (firstHalf->val != secondHalf->val) {
            result = false;
            break;
        }
        firstHalf = firstHalf->next;
        secondHalf = secondHalf->next;
    }

    // Step 4: Restore original list order
    reverseHalf(copySecond);
    return result;
}

void freeList(ListNode* head) {
    while (head != nullptr) {
        ListNode* next = head->next;
        delete head;
        head = next;
    }
}

int main() {
    ListNode* head = new ListNode(1, new ListNode(2, new ListNode(3,
                      new ListNode(2, new ListNode(1)))));

    std::cout << "Is palindrome: " << (isPalindrome(head) ? "true" : "false") << "\\n";
    freeList(head);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'Finding the middle takes n/2 steps, reversing the second half takes n/2 steps, comparing takes at most n/2 steps, and restoring takes n/2 steps—O(n) total. Everything operates directly on existing nodes.',
    },
    example: {
      input: '1 -> 2 -> 3 -> 2 -> 1 -> NULL',
      table: {
        headers: ['Step', 'Action', 'State'],
        rows: [
          ['1', 'Find middle', 'slow stops at 3 (second half: 3 -> 2 -> 1)'],
          ['2', 'Reverse second half', '1 -> 2 -> 3 -> NULL'],
          ['3', 'Compare pairs', '(1,1) match, (2,2) match, (3,3) match'],
          ['4', 'Restore list', 'Original 1 -> 2 -> 3 -> 2 -> 1 restored'],
        ],
      },
      output: 'true',
    },
  },

  'merge-sort-linked-list': {
    id: 'merge-sort-linked-list',
    name: 'Merge Sort on Linked List',
    shortDescription: 'Sorts a linked list in O(n log n) time by recursively splitting at the middle and merging.',
    difficulty: 'Medium',
    categories: ['linked-lists'],
    versionNote: '',
    introduction: {
      summary:
        'Merge sort is the ideal sorting algorithm for linked lists because splitting at the middle and merging two sorted chains require no random access and no auxiliary array copy. A slow/fast split breaks the list into two halves, each half is sorted recursively, and the sorted halves are spliced together in O(n) time.',
      whatItDoes:
        'Sorts a singly linked list in ascending order with guaranteed O(n log n) time complexity and stable ordering.',
      whenToUse:
        'Use merge sort when sorting linked lists where quicksort performs poorly due to lack of indexing and extra stability is desired.',
    },
    pseudocode: `FUNCTION MergeSorted(a, b):
    dummy = NEW Node(0)
    tail = dummy

    WHILE a != NULL AND b != NULL:
        IF a.val <= b.val:
            tail.next = a
            a = a.next
        ELSE:
            tail.next = b
            b = b.next
        tail = tail.next

    tail.next = a IF a != NULL ELSE b
    RETURN dummy.next

FUNCTION MergeSortList(head):
    IF head == NULL OR head.next == NULL:
        RETURN head

    slow = head
    fast = head.next
    WHILE fast != NULL AND fast.next != NULL:
        slow = slow.next
        fast = fast.next.next

    rightHead = slow.next
    slow.next = NULL

    leftSorted = MergeSortList(head)
    rightSorted = MergeSortList(rightHead)
    RETURN MergeSorted(leftSorted, rightSorted)`,
    cppCode: `#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

ListNode* mergeSorted(ListNode* a, ListNode* b) {
    ListNode dummy(0);
    ListNode* tail = &dummy;

    while (a != nullptr && b != nullptr) {
        if (a->val <= b->val) {
            tail->next = a;
            a = a->next;
        } else {
            tail->next = b;
            b = b->next;
        }
        tail = tail->next;
    }

    tail->next = (a != nullptr) ? a : b;
    return dummy.next;
}

ListNode* mergeSortList(ListNode* head) {
    if (head == nullptr || head->next == nullptr) {
        return head;
    }

    // Starting fast at head->next guarantees left half splits properly for 2-node lists
    ListNode* slow = head;
    ListNode* fast = head->next;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }

    ListNode* rightHead = slow->next;
    slow->next = nullptr; // disconnect both halves

    ListNode* leftSorted = mergeSortList(head);
    ListNode* rightSorted = mergeSortList(rightHead);
    return mergeSorted(leftSorted, rightSorted);
}

void printList(ListNode* head) {
    while (head != nullptr) {
        std::cout << head->val << (head->next ? " -> " : "");
        head = head->next;
    }
    std::cout << "\\n";
}

void freeList(ListNode* head) {
    while (head != nullptr) {
        ListNode* next = head->next;
        delete head;
        head = next;
    }
}

int main() {
    ListNode* head = new ListNode(4, new ListNode(2, new ListNode(1, new ListNode(3))));
    std::cout << "Unsorted: ";
    printList(head);

    head = mergeSortList(head);
    std::cout << "Sorted:   ";
    printList(head);

    freeList(head);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n log n)',
      averageTime: 'O(n log n)',
      worstTime: 'O(n log n)',
      space: 'O(log n)',
      explanation:
        'Each recursion level splits the list evenly into two halves (log n levels deep) and performs O(n) total work merging at that level. Merging uses O(1) extra nodes, so only the O(log n) recursion stack is needed.',
    },
    example: {
      input: '4 -> 2 -> 1 -> 3 -> NULL',
      table: {
        headers: ['Stage', 'Sublists', 'Action'],
        rows: [
          ['Split 1', '[4, 2] and [1, 3]', 'Cut after node 2'],
          ['Split 2', '[4], [2] and [1], [3]', 'Reach single-node base cases'],
          ['Merge 1', '[2, 4] and [1, 3]', 'Merge each pair in sorted order'],
          ['Merge 2', '[1, 2, 3, 4]', 'Final merge'],
        ],
      },
      output: '1 -> 2 -> 3 -> 4 -> NULL',
    },
  },

  'add-two-numbers': {
    id: 'add-two-numbers',
    name: 'Add Two Numbers',
    shortDescription: 'Adds two non-negative integers stored in reverse digit order with carry propagation.',
    difficulty: 'Medium',
    categories: ['linked-lists'],
    versionNote: '',
    introduction: {
      summary:
        'When digits of two integers are stored in reverse order (least-significant digit at the head), adding them mirrors elementary-school column addition. Walk both lists simultaneously, sum the available digits plus any carry, create a node for sum mod 10, and forward sum / 10 as the new carry.',
      whatItDoes:
        'Computes the sum of two linked-list numbers (stored least-significant digit first) and returns the result as a new linked list.',
      whenToUse:
        'Use this pattern for arbitrary-precision addition on linked lists or streaming digit-by-digit arithmetic without overflowing fixed integer types.',
    },
    pseudocode: `FUNCTION AddTwoNumbers(l1, l2):
    dummy = NEW Node(0)
    tail = dummy
    carry = 0

    WHILE l1 != NULL OR l2 != NULL OR carry != 0:
        sum = carry

        IF l1 != NULL:
            sum = sum + l1.val
            l1 = l1.next

        IF l2 != NULL:
            sum = sum + l2.val
            l2 = l2.next

        carry = FLOOR(sum / 10)
        tail.next = NEW Node(sum MOD 10)
        tail = tail.next

    RETURN dummy.next`,
    cppCode: `#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    int carry = 0;

    while (l1 != nullptr || l2 != nullptr || carry != 0) {
        int sum = carry;
        if (l1 != nullptr) {
            sum += l1->val;
            l1 = l1->next;
        }
        if (l2 != nullptr) {
            sum += l2->val;
            l2 = l2->next;
        }

        carry = sum / 10;
        tail->next = new ListNode(sum % 10);
        tail = tail->next;
    }

    return dummy.next;
}

void printList(ListNode* head) {
    while (head != nullptr) {
        std::cout << head->val << (head->next ? " -> " : "");
        head = head->next;
    }
    std::cout << "\\n";
}

void freeList(ListNode* head) {
    while (head != nullptr) {
        ListNode* next = head->next;
        delete head;
        head = next;
    }
}

int main() {
    // 342 represented as 2 -> 4 -> 3
    ListNode* l1 = new ListNode(2, new ListNode(4, new ListNode(3)));
    // 465 represented as 5 -> 6 -> 4
    ListNode* l2 = new ListNode(5, new ListNode(6, new ListNode(4)));

    ListNode* sum = addTwoNumbers(l1, l2);
    std::cout << "Sum (342 + 465 = 807): ";
    printList(sum);

    freeList(l1);
    freeList(l2);
    freeList(sum);
    return 0;
}`,
    complexity: {
      bestTime: 'O(max(m, n))',
      averageTime: 'O(max(m, n))',
      worstTime: 'O(max(m, n))',
      space: 'O(max(m, n))',
      explanation:
        'The loop iterates once per digit position of the longer input list, plus at most one extra node if a final carry remains. That produces at most max(m, n) + 1 result nodes.',
    },
    example: {
      input: 'l1 = 2 -> 4 -> 3 (342), l2 = 5 -> 6 -> 4 (465)',
      table: {
        headers: ['Step', 'l1.val', 'l2.val', 'carry in', 'sum', 'Digit', 'carry out'],
        rows: [
          ['1', '2', '5', '0', '7', '7', '0'],
          ['2', '4', '6', '0', '10', '0', '1'],
          ['3', '3', '4', '1', '8', '8', '0'],
        ],
      },
      output: '7 -> 0 -> 8 -> NULL (represents 807)',
    },
  },
};
