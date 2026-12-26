export const heapPqAlgorithms = {
  heapify: {
    id: 'heapify',
    name: 'Heapify',
    shortDescription: 'Restore the max-heap property at a single node assuming both of its child subtrees are already valid heaps.',
    difficulty: 'Easy',
    categories: ['heap-pq'],
    versionNote: 'Max-Heapify (Top-Down)',
    introduction: {
      summary:
        'Max-Heapify repairs a single violation of the max-heap property at index i when its left and right subtrees are already valid max-heaps. It compares the node with both children, swaps it with the larger child if needed, and repeats recursively downward.',
      whatItDoes:
        'Finds the largest value among index i and its two children (2i + 1 and 2i + 2), swaps when a child is bigger, and recursively heapifies the affected child subtree.',
      whenToUse:
        'Use heapify as the core building block for bottom-up heap construction, heap sort, and restoring heap order after replacing a root or increasing/decreasing a subtree root.',
    },
    pseudocode: `FUNCTION maxHeapify(arr, heapSize, i):
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2

    IF left < heapSize AND arr[left] > arr[largest]:
        largest = left

    IF right < heapSize AND arr[right] > arr[largest]:
        largest = right

    IF largest != i:
        SWAP arr[i] and arr[largest]
        maxHeapify(arr, heapSize, largest)`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

// Restores the max-heap property for subtree rooted at index i.
// Assumes subtrees rooted at left and right children are already max-heaps.
void maxHeapify(std::vector<int>& arr, int heapSize, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < heapSize && arr[left] > arr[largest]) {
        largest = left;
    }

    if (right < heapSize && arr[right] > arr[largest]) {
        largest = right;
    }

    if (largest != i) {
        std::swap(arr[i], arr[largest]);
        maxHeapify(arr, heapSize, largest);
    }
}

void printArray(const std::vector<int>& arr) {
    for (int x : arr) std::cout << x << ' ';
    std::cout << '\\n';
}

int main() {
    // Subtrees at indices 1 ([10, 5, 1]) and 2 ([8, 2]) are valid max-heaps;
    // only index 0 (value 4) violates the max-heap property.
    std::vector<int> arr = {4, 10, 8, 5, 1, 2};

    std::cout << "Before maxHeapify(0): ";
    printArray(arr);

    maxHeapify(arr, static_cast<int>(arr.size()), 0);

    std::cout << "After  maxHeapify(0): ";
    printArray(arr);

    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(log n)',
      worstTime: 'O(log n)',
      space: 'O(log n)',
      explanation:
        'If node i is already greater than or equal to both children it stops in O(1). Otherwise it descends at most the height of the subtree, which is O(log n) for a complete binary tree. The recursive calls consume O(log n) call-stack space.',
    },
    example: {
      input: 'arr = [4, 10, 8, 5, 1, 2], heapSize = 6, i = 0',
      table: {
        headers: ['Call', 'i (val)', 'Left (val)', 'Right (val)', 'Largest', 'Array After Step'],
        rows: [
          ['1', '0 (4)', '1 (10)', '2 (8)', '1 (10)', '[10, 4, 8, 5, 1, 2]'],
          ['2', '1 (4)', '3 (5)', '4 (1)', '3 (5)', '[10, 5, 8, 4, 1, 2]'],
          ['3', '3 (4)', '7 (none)', '8 (none)', '3 (4)', '[10, 5, 8, 4, 1, 2] (stop)'],
        ],
      },
      output: '[10, 5, 8, 4, 1, 2]',
    },
  },

  'build-heap': {
    id: 'build-heap',
    name: 'Build Heap',
    shortDescription: 'Convert an arbitrary array into a valid max-heap in linear O(n) time from the bottom up.',
    difficulty: 'Medium',
    categories: ['heap-pq'],
    versionNote: 'Bottom-Up Max-Heap Construction',
    introduction: {
      summary:
        'Floyd’s bottom-up build-heap algorithm transforms any unsorted array into a valid binary max-heap in place. Because every leaf node is already a trivial 1-element heap, we only need to sift down internal nodes starting from the last non-leaf index n / 2 - 1 down to 0.',
      whatItDoes:
        'Loops backward through all non-leaf indices and runs iterative sift-down on each node so that by the time the loop reaches index 0 the entire array is a max-heap.',
      whenToUse:
        'Use bottom-up build-heap whenever you already have all elements upfront and want O(n) construction instead of inserting n elements one by one in O(n log n) time.',
    },
    pseudocode: `FUNCTION siftDown(arr, heapSize, i):
    WHILE true:
        largest = i
        left = 2 * i + 1
        right = 2 * i + 2

        IF left < heapSize AND arr[left] > arr[largest]:
            largest = left
        IF right < heapSize AND arr[right] > arr[largest]:
            largest = right

        IF largest == i:
            BREAK

        SWAP arr[i] and arr[largest]
        i = largest

FUNCTION buildMaxHeap(arr):
    n = length of arr
    FOR i FROM floor(n / 2) - 1 DOWN TO 0:
        siftDown(arr, n, i)`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

// Iterative sift-down for zero extra stack space.
void siftDown(std::vector<int>& arr, int heapSize, int i) {
    while (true) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < heapSize && arr[left] > arr[largest]) {
            largest = left;
        }
        if (right < heapSize && arr[right] > arr[largest]) {
            largest = right;
        }

        if (largest == i) {
            break;
        }

        std::swap(arr[i], arr[largest]);
        i = largest;
    }
}

// Converts arr into a max-heap in place in O(n) time.
void buildMaxHeap(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = n / 2 - 1; i >= 0; --i) {
        siftDown(arr, n, i);
    }
}

void printArray(const std::vector<int>& arr) {
    for (int x : arr) std::cout << x << ' ';
    std::cout << '\\n';
}

int main() {
    std::vector<int> arr = {3, 9, 2, 1, 4, 5};

    std::cout << "Input array: ";
    printArray(arr);

    buildMaxHeap(arr);

    std::cout << "Max-heap:    ";
    printArray(arr);

    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'Although sift-down takes O(log n) in the worst case, most nodes live near the bottom of the heap and sift down only 0, 1, or 2 levels. Summing work across all levels converges to O(n) total time. Using iterative sift-down keeps extra space at O(1).',
    },
    example: {
      input: 'arr = [3, 9, 2, 1, 4, 5], n = 6 (start at i = 6/2 - 1 = 2)',
      table: {
        headers: ['i', 'Value at i', 'Swaps Performed', 'Array After siftDown'],
        rows: [
          ['2', '2', 'Swap idx 2 (2) with left idx 5 (5)', '[3, 9, 5, 1, 4, 2]'],
          ['1', '9', 'None (9 >= 1 and 9 >= 4)', '[3, 9, 5, 1, 4, 2]'],
          ['0', '3', 'Swap 0 (3) <-> 1 (9), then 1 (3) <-> 4 (4)', '[9, 4, 5, 1, 3, 2]'],
        ],
      },
      output: '[9, 4, 5, 1, 3, 2] (valid max-heap: 9>=4,5; 4>=1,3; 5>=2)',
    },
  },

  'heap-sort': {
    id: 'heap-sort',
    name: 'Heap Sort',
    shortDescription: 'Sort an array in place in guaranteed O(n log n) time using a binary max-heap.',
    difficulty: 'Medium',
    categories: ['heap-pq'],
    versionNote: '',
    introduction: {
      summary:
        'Heap Sort is a comparison-based sorting algorithm that combines bottom-up heap construction with repeated maximum extraction. It first turns the array into a max-heap, then repeatedly swaps the largest element at index 0 to the end of the unsorted region and restores the heap on the shrinking prefix.',
      whatItDoes:
        'Builds a max-heap in place, then extracts the root one by one into its final sorted position at the back of the array.',
      whenToUse:
        'Use Heap Sort when you need guaranteed O(n log n) worst-case time with O(1) extra memory and stability is not required.',
    },
    pseudocode: `FUNCTION siftDown(arr, heapSize, i):
    WHILE true:
        largest = i
        left = 2 * i + 1
        right = 2 * i + 2

        IF left < heapSize AND arr[left] > arr[largest]:
            largest = left
        IF right < heapSize AND arr[right] > arr[largest]:
            largest = right

        IF largest == i:
            BREAK

        SWAP arr[i] and arr[largest]
        i = largest

FUNCTION heapSort(arr):
    n = length of arr

    // Phase 1: Build a max-heap
    FOR i FROM floor(n / 2) - 1 DOWN TO 0:
        siftDown(arr, n, i)

    // Phase 2: Repeatedly move max element to the sorted suffix
    FOR end FROM n - 1 DOWN TO 1:
        SWAP arr[0] and arr[end]
        siftDown(arr, end, 0)`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

void siftDown(std::vector<int>& arr, int heapSize, int i) {
    while (true) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < heapSize && arr[left] > arr[largest]) {
            largest = left;
        }
        if (right < heapSize && arr[right] > arr[largest]) {
            largest = right;
        }

        if (largest == i) {
            break;
        }

        std::swap(arr[i], arr[largest]);
        i = largest;
    }
}

// Sorts arr in ascending order in place using a max-heap.
void heapSort(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());

    // Build max-heap in O(n) time.
    for (int i = n / 2 - 1; i >= 0; --i) {
        siftDown(arr, n, i);
    }

    // Extract maximum element from index 0 and shrink heap boundary.
    for (int end = n - 1; end > 0; --end) {
        std::swap(arr[0], arr[end]);
        siftDown(arr, end, 0);
    }
}

void printArray(const std::vector<int>& arr) {
    for (int x : arr) std::cout << x << ' ';
    std::cout << '\\n';
}

int main() {
    std::vector<int> arr = {4, 10, 3, 5, 1};

    std::cout << "Before sorting: ";
    printArray(arr);

    heapSort(arr);

    std::cout << "After sorting:  ";
    printArray(arr);

    return 0;
}`,
    complexity: {
      bestTime: 'O(n log n)',
      averageTime: 'O(n log n)',
      worstTime: 'O(n log n)',
      space: 'O(1)',
      explanation:
        'Phase 1 builds the max-heap in O(n) time. Phase 2 performs n - 1 extractions, each followed by an O(log n) sift-down, guaranteeing O(n log n) time regardless of input order (except when all elements are equal). Everything runs in place with O(1) auxiliary space.',
    },
    example: {
      input: 'arr = [4, 10, 3, 5, 1]',
      table: {
        headers: ['Phase / end', 'Operation', 'Heap | Sorted Suffix'],
        rows: [
          ['Build Heap', 'buildMaxHeap', '[10, 5, 3, 4, 1] | []'],
          ['end = 4', 'Swap 10 & 1, siftDown(0, 4)', '[5, 4, 3, 1] | [10]'],
          ['end = 3', 'Swap 5 & 1, siftDown(0, 3)', '[4, 1, 3] | [5, 10]'],
          ['end = 2', 'Swap 4 & 3, siftDown(0, 2)', '[3, 1] | [4, 5, 10]'],
          ['end = 1', 'Swap 3 & 1, siftDown(0, 1)', '[1] | [3, 4, 5, 10]'],
        ],
      },
      output: '[1, 3, 4, 5, 10]',
    },
  },

  'sift-up': {
    id: 'sift-up',
    name: 'Sift Up',
    shortDescription: 'Bubble a newly inserted or increased key upward in a max-heap until parent order is restored.',
    difficulty: 'Easy',
    categories: ['heap-pq'],
    versionNote: 'Max-Heap Sift Up',
    introduction: {
      summary:
        'When a new element is appended at the end of a max-heap—or an existing element’s key increases—it may become larger than its parent. Sift Up repeatedly compares the node with its parent at index (i - 1) / 2 and swaps upward until the heap property holds or the root is reached.',
      whatItDoes:
        'Moves the element at index i up toward index 0, swapping with its parent whenever it is strictly greater.',
      whenToUse:
        'Use sift-up during priority queue push (insertion) and increase-key operations on a binary max-heap.',
    },
    pseudocode: `FUNCTION siftUp(heap, i):
    WHILE i > 0:
        parent = floor((i - 1) / 2)
        IF heap[i] > heap[parent]:
            SWAP heap[i] and heap[parent]
            i = parent
        ELSE:
            BREAK`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

// Moves element at index i upward to restore max-heap ordering.
void siftUp(std::vector<int>& heap, int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (heap[i] > heap[parent]) {
            std::swap(heap[i], heap[parent]);
            i = parent;
        } else {
            break;
        }
    }
}

void pushMaxHeap(std::vector<int>& heap, int value) {
    heap.push_back(value);
    siftUp(heap, static_cast<int>(heap.size()) - 1);
}

void printArray(const std::vector<int>& arr) {
    for (int x : arr) std::cout << x << ' ';
    std::cout << '\\n';
}

int main() {
    std::vector<int> heap = {20, 15, 10, 8, 5};

    std::cout << "Initial max-heap:   ";
    printArray(heap);

    pushMaxHeap(heap, 18);

    std::cout << "After inserting 18: ";
    printArray(heap);

    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(log n)',
      worstTime: 'O(log n)',
      space: 'O(1)',
      explanation:
        'If the inserted element is already smaller than or equal to its parent, the loop exits immediately in O(1). In the worst case it bubbles all the way to the root along a path of height O(log n). Because it runs iteratively, extra space is O(1).',
    },
    example: {
      input: 'max-heap = [20, 15, 10, 8, 5], append 18 at index 5 and siftUp(5)',
      table: {
        headers: ['Step', 'i (val)', 'parent (val)', 'Comparison', 'Heap State'],
        rows: [
          ['1', '5 (18)', '2 (10)', '18 > 10 -> swap', '[20, 15, 18, 8, 5, 10]'],
          ['2', '2 (18)', '0 (20)', '18 <= 20 -> stop', '[20, 15, 18, 8, 5, 10]'],
        ],
      },
      output: '[20, 15, 18, 8, 5, 10]',
    },
  },

  'sift-down': {
    id: 'sift-down',
    name: 'Sift Down',
    shortDescription: 'Push a root or decreased key downward in a max-heap by iteratively swapping with the larger child.',
    difficulty: 'Easy',
    categories: ['heap-pq'],
    versionNote: 'Max-Heap Sift Down',
    introduction: {
      summary:
        'When the root of a max-heap is popped, the last element is moved to index 0 to keep the tree complete, which usually violates heap order at the top. Sift Down restores the invariant iteratively by swapping the element with its larger child until both children are smaller or it reaches a leaf.',
      whatItDoes:
        'Repeatedly compares index i with its left (2i + 1) and right (2i + 2) children, swapping with the greater child until no child exceeds it.',
      whenToUse:
        'Use sift-down during priority queue pop (extract-max), decrease-key operations, bottom-up heap construction, and heap sort.',
    },
    pseudocode: `FUNCTION siftDown(heap, heapSize, i):
    WHILE true:
        largest = i
        left = 2 * i + 1
        right = 2 * i + 2

        IF left < heapSize AND heap[left] > heap[largest]:
            largest = left
        IF right < heapSize AND heap[right] > heap[largest]:
            largest = right

        IF largest == i:
            BREAK

        SWAP heap[i] and heap[largest]
        i = largest`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <stdexcept>
#include <vector>

// Iteratively moves element at index i downward to restore max-heap ordering.
void siftDown(std::vector<int>& heap, int heapSize, int i) {
    while (true) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < heapSize && heap[left] > heap[largest]) {
            largest = left;
        }
        if (right < heapSize && heap[right] > heap[largest]) {
            largest = right;
        }

        if (largest == i) {
            break;
        }

        std::swap(heap[i], heap[largest]);
        i = largest;
    }
}

int popMaxHeap(std::vector<int>& heap) {
    if (heap.empty()) {
        throw std::out_of_range("Heap is empty");
    }

    int maxValue = heap[0];
    heap[0] = heap.back();
    heap.pop_back();

    if (!heap.empty()) {
        siftDown(heap, static_cast<int>(heap.size()), 0);
    }

    return maxValue;
}

void printArray(const std::vector<int>& arr) {
    for (int x : arr) std::cout << x << ' ';
    std::cout << '\\n';
}

int main() {
    std::vector<int> heap = {20, 15, 18, 8, 5, 10};

    std::cout << "Initial max-heap: ";
    printArray(heap);

    int removed = popMaxHeap(heap);
    std::cout << "Popped max:       " << removed << '\\n';
    std::cout << "After siftDown:   ";
    printArray(heap);

    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(log n)',
      worstTime: 'O(log n)',
      space: 'O(1)',
      explanation:
        'If the element is already at least as large as both children, sift-down exits immediately in O(1). Otherwise it travels downward at most the height of the heap, which is O(log n). Implementing it iteratively eliminates recursion stack overhead for O(1) extra space.',
    },
    example: {
      input: 'Pop root 20 from [20, 15, 18, 8, 5, 10] -> move 10 to index 0: [10, 15, 18, 8, 5]',
      table: {
        headers: ['Step', 'i (val)', 'Left (val)', 'Right (val)', 'Largest', 'Heap After Step'],
        rows: [
          ['1', '0 (10)', '1 (15)', '2 (18)', '2 (18)', '[18, 15, 10, 8, 5]'],
          ['2', '2 (10)', '5 (none)', '6 (none)', '2 (10)', '[18, 15, 10, 8, 5] (stop)'],
        ],
      },
      output: 'Popped 20, remaining max-heap = [18, 15, 10, 8, 5]',
    },
  },

  'kth-largest-element': {
    id: 'kth-largest-element',
    name: 'Kth Largest Element',
    shortDescription: 'Find the k-th largest value in an unsorted array using a min-heap capped at size k.',
    difficulty: 'Medium',
    categories: ['heap-pq'],
    versionNote: 'Min-Heap of Size K',
    introduction: {
      summary:
        'Instead of sorting the whole array in O(n log n) time, we keep only the k largest elements seen so far inside a min-heap. The smallest element among those k sits at the top of the min-heap, making it a fast threshold test—and once the scan finishes, the top is the k-th largest overall.',
      whatItDoes:
        'Maintains a min-heap containing the k largest elements encountered so far; any new element larger than the heap minimum replaces it.',
      whenToUse:
        'Use this when k is much smaller than n or when numbers arrive as a stream and you cannot afford to store or sort all n items.',
    },
    pseudocode: `FUNCTION findKthLargest(nums, k):
    minHeap = empty min-heap

    FOR EACH x IN nums:
        IF size(minHeap) < k:
            PUSH x into minHeap
        ELSE IF x > TOP(minHeap):
            POP minHeap
            PUSH x into minHeap

    RETURN TOP(minHeap)`,
    cppCode: `#include <functional>
#include <iostream>
#include <queue>
#include <stdexcept>
#include <vector>

// Returns the k-th largest element (1-indexed) using a min-heap of size k.
int findKthLargest(const std::vector<int>& nums, int k) {
    if (k <= 0 || k > static_cast<int>(nums.size())) {
        throw std::out_of_range("k must be between 1 and nums.size()");
    }

    std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;

    for (int x : nums) {
        if (static_cast<int>(minHeap.size()) < k) {
            minHeap.push(x);
        } else if (x > minHeap.top()) {
            minHeap.pop();
            minHeap.push(x);
        }
    }

    return minHeap.top();
}

int main() {
    std::vector<int> nums = {3, 2, 1, 5, 6, 4};
    int k = 2;

    std::cout << k << "-nd largest element: " << findKthLargest(nums, k) << '\\n';
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n log k)',
      worstTime: 'O(n log k)',
      space: 'O(k)',
      explanation:
        'Every element is inspected once. When the first k elements happen to be the largest (e.g., descending order), subsequent elements fail the top comparison and are skipped in O(1), yielding O(n) after initial inserts (or O(n) for small k). In general each replacement costs O(log k) for O(n log k) total time and O(k) heap space.',
    },
    example: {
      input: 'nums = [3, 2, 1, 5, 6, 4], k = 2',
      table: {
        headers: ['x', 'Check', 'Action', 'Min-Heap (sorted view)'],
        rows: [
          ['3', 'size < 2', 'Push 3', '[3]'],
          ['2', 'size < 2', 'Push 2', '[2, 3]'],
          ['1', '1 <= top (2)', 'Skip', '[2, 3]'],
          ['5', '5 > top (2)', 'Pop 2, push 5', '[3, 5]'],
          ['6', '6 > top (3)', 'Pop 3, push 6', '[5, 6]'],
          ['4', '4 <= top (5)', 'Skip', '[5, 6]'],
        ],
      },
      output: '5 (top of min-heap after scanning all elements)',
    },
  },

  'kth-smallest-heap': {
    id: 'kth-smallest-heap',
    name: 'Kth Smallest Element',
    shortDescription: 'Find the k-th smallest value in an unsorted array using a max-heap capped at size k.',
    difficulty: 'Medium',
    categories: ['heap-pq'],
    versionNote: 'Max-Heap of Size K',
    introduction: {
      summary:
        'This is the mirror image of the k-th largest pattern: to keep the k smallest values seen so far, we store them in a max-heap. Whenever a new element is smaller than the current maximum inside our k-element heap, we evict that maximum and insert the smaller value.',
      whatItDoes:
        'Maintains a max-heap of the k smallest numbers seen during a single scan and returns the largest of those k at the end.',
      whenToUse:
        'Use this when k is much smaller than n, when data streams in sequentially, or when you want to avoid mutating or sorting the input array.',
    },
    pseudocode: `FUNCTION findKthSmallest(nums, k):
    maxHeap = empty max-heap

    FOR EACH x IN nums:
        IF size(maxHeap) < k:
            PUSH x into maxHeap
        ELSE IF x < TOP(maxHeap):
            POP maxHeap
            PUSH x into maxHeap

    RETURN TOP(maxHeap)`,
    cppCode: `#include <iostream>
#include <queue>
#include <stdexcept>
#include <vector>

// Returns the k-th smallest element (1-indexed) using a max-heap of size k.
int findKthSmallest(const std::vector<int>& nums, int k) {
    if (k <= 0 || k > static_cast<int>(nums.size())) {
        throw std::out_of_range("k must be between 1 and nums.size()");
    }

    std::priority_queue<int> maxHeap;

    for (int x : nums) {
        if (static_cast<int>(maxHeap.size()) < k) {
            maxHeap.push(x);
        } else if (x < maxHeap.top()) {
            maxHeap.pop();
            maxHeap.push(x);
        }
    }

    return maxHeap.top();
}

int main() {
    std::vector<int> nums = {7, 10, 4, 3, 20, 15};
    int k = 3;

    std::cout << k << "-rd smallest element: " << findKthSmallest(nums, k) << '\\n';
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n log k)',
      worstTime: 'O(n log k)',
      space: 'O(k)',
      explanation:
        'The scan touches each element once and skips values greater than or equal to the current heap top in O(1), which avoids heap updates when the smallest k elements appear early. Each replacement takes O(log k), giving O(n log k) worst-case time and O(k) extra space.',
    },
    example: {
      input: 'nums = [7, 10, 4, 3, 20, 15], k = 3',
      table: {
        headers: ['x', 'Check', 'Action', 'Max-Heap (sorted desc)'],
        rows: [
          ['7', 'size < 3', 'Push 7', '[7]'],
          ['10', 'size < 3', 'Push 10', '[10, 7]'],
          ['4', 'size < 3', 'Push 4', '[10, 7, 4]'],
          ['3', '3 < top (10)', 'Pop 10, push 3', '[7, 4, 3]'],
          ['20', '20 >= top (7)', 'Skip', '[7, 4, 3]'],
          ['15', '15 >= top (7)', 'Skip', '[7, 4, 3]'],
        ],
      },
      output: '7 (3rd smallest element in [3, 4, 7, 10, 15, 20])',
    },
  },

  'top-k-frequent-elements': {
    id: 'top-k-frequent-elements',
    name: 'Top K Frequent Elements',
    shortDescription: 'Return the k most frequent elements in an array using frequency hashing and a min-heap of size k.',
    difficulty: 'Medium',
    categories: ['heap-pq'],
    versionNote: '',
    introduction: {
      summary:
        'Top K Frequent Elements combines a hash map with the fixed-size min-heap pattern. First we count how many times each distinct value appears, then we feed (frequency, value) pairs into a min-heap of size k so only the k highest-frequency items remain.',
      whatItDoes:
        'Tallies element frequencies in O(n) average time and uses a min-heap ordered by frequency to retain the k most frequent distinct values.',
      whenToUse:
        'Use this for analytics tasks like trending hashtags, most-visited URLs, or hot keys when the number of distinct values is large and k is relatively small.',
    },
    pseudocode: `FUNCTION topKFrequent(nums, k):
    freqMap = empty hash map
    FOR EACH x IN nums:
        freqMap[x] = freqMap[x] + 1

    minHeap = empty min-heap ordered by frequency
    FOR EACH (value, count) IN freqMap:
        IF size(minHeap) < k:
            PUSH (count, value) into minHeap
        ELSE IF count > frequency of TOP(minHeap):
            POP minHeap
            PUSH (count, value) into minHeap

    result = empty list
    WHILE minHeap is not empty:
        (count, value) = POP minHeap
        APPEND value to result

    REVERSE result   // optional: highest frequency first
    RETURN result`,
    cppCode: `#include <algorithm>
#include <functional>
#include <iostream>
#include <queue>
#include <unordered_map>
#include <utility>
#include <vector>

// Returns the k most frequent elements ordered from highest to lowest frequency.
std::vector<int> topKFrequent(const std::vector<int>& nums, int k) {
    if (k <= 0) return {};

    std::unordered_map<int, int> freq;
    for (int x : nums) {
        ++freq[x];
    }

    using Entry = std::pair<int, int>; // {frequency, value}
    std::priority_queue<Entry, std::vector<Entry>, std::greater<Entry>> minHeap;

    for (const auto& item : freq) {
        int value = item.first;
        int count = item.second;
        if (static_cast<int>(minHeap.size()) < k) {
            minHeap.push({count, value});
        } else if (count > minHeap.top().first) {
            minHeap.pop();
            minHeap.push({count, value});
        }
    }

    std::vector<int> result;
    result.reserve(minHeap.size());
    while (!minHeap.empty()) {
        result.push_back(minHeap.top().second);
        minHeap.pop();
    }

    std::reverse(result.begin(), result.end());
    return result;
}

int main() {
    std::vector<int> nums = {1, 1, 1, 2, 2, 3, 4, 4, 4, 4};
    int k = 2;

    std::vector<int> topK = topKFrequent(nums, k);
    std::cout << "Top " << k << " frequent elements: ";
    for (int x : topK) std::cout << x << ' ';
    std::cout << '\\n';

    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n log k)',
      worstTime: 'O(n log k)',
      space: 'O(n)',
      explanation:
        'Counting frequencies takes O(n) average time with a hash map of up to n entries. Filtering u <= n distinct keys through a min-heap of size k takes O(u log k), bounded by O(n log k) (and O(n) when k = 1 or few replacements occur). Total space is O(n) for the frequency map plus O(k) for the heap.',
    },
    example: {
      input: 'nums = [1, 1, 1, 2, 2, 3, 4, 4, 4, 4], k = 2 (freqs: 1->3, 2->2, 3->1, 4->4)',
      table: {
        headers: ['(freq, value)', 'Check', 'Action', 'Min-Heap'],
        rows: [
          ['(3, 1)', 'size < 2', 'Push (3, 1)', '[(3, 1)]'],
          ['(2, 2)', 'size < 2', 'Push (2, 2)', '[(2, 2), (3, 1)]'],
          ['(1, 3)', '1 <= top freq (2)', 'Skip', '[(2, 2), (3, 1)]'],
          ['(4, 4)', '4 > top freq (2)', 'Pop (2, 2), push (4, 4)', '[(3, 1), (4, 4)]'],
        ],
      },
      output: '[4, 1] (4 appears 4 times, 1 appears 3 times)',
    },
  },

  'merge-k-sorted-lists': {
    id: 'merge-k-sorted-lists',
    name: 'Merge K Sorted Lists',
    shortDescription: 'Merge k sorted linked lists into one sorted list using a min-heap of current list heads.',
    difficulty: 'Hard',
    categories: ['heap-pq'],
    versionNote: '',
    introduction: {
      summary:
        'Merging k sorted linked lists sequentially by comparing all k heads every step would cost O(N · k). By storing the current frontier node of each non-empty list inside a min-heap, we select the globally smallest next node in O(log k) time and immediately push its successor.',
      whatItDoes:
        'Pushes the head of each non-empty list into a min-heap, repeatedly extracts the smallest node to append to the output list, and pushes that node’s next pointer if present.',
      whenToUse:
        'Use this for k-way merging in external sorting, distributed log aggregation, search index merging, or combining multiple sorted data streams.',
    },
    pseudocode: `FUNCTION mergeKLists(lists):
    minHeap = empty min-heap ordered by node.value

    FOR EACH head IN lists:
        IF head is not null:
            PUSH head into minHeap

    dummy = new ListNode(0)
    tail = dummy

    WHILE minHeap is not empty:
        smallest = POP minHeap
        tail.next = smallest
        tail = tail.next

        IF smallest.next is not null:
            PUSH smallest.next into minHeap

    RETURN dummy.next`,
    cppCode: `#include <iostream>
#include <queue>
#include <vector>

struct ListNode {
    int val;
    ListNode* next;

    explicit ListNode(int value) : val(value), next(nullptr) {}
};

struct CompareNodes {
    bool operator()(const ListNode* a, const ListNode* b) const {
        return a->val > b->val; // min-heap behavior
    }
};

// Merges k sorted linked lists into a single sorted list.
ListNode* mergeKLists(const std::vector<ListNode*>& lists) {
    std::priority_queue<ListNode*, std::vector<ListNode*>, CompareNodes> minHeap;

    for (ListNode* head : lists) {
        if (head != nullptr) {
            minHeap.push(head);
        }
    }

    ListNode dummy(0);
    ListNode* tail = &dummy;

    while (!minHeap.empty()) {
        ListNode* smallest = minHeap.top();
        minHeap.pop();

        tail->next = smallest;
        tail = tail->next;

        if (smallest->next != nullptr) {
            minHeap.push(smallest->next);
        }
    }

    return dummy.next;
}

ListNode* buildList(const std::vector<int>& values) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int v : values) {
        tail->next = new ListNode(v);
        tail = tail->next;
    }
    return dummy.next;
}

void printAndFree(ListNode* head) {
    while (head != nullptr) {
        std::cout << head->val;
        if (head->next != nullptr) std::cout << " -> ";
        ListNode* next = head->next;
        delete head;
        head = next;
    }
    std::cout << '\\n';
}

int main() {
    std::vector<ListNode*> lists = {
        buildList({1, 4, 5}),
        buildList({1, 3, 4}),
        buildList({2, 6}),
    };

    ListNode* merged = mergeKLists(lists);
    std::cout << "Merged list: ";
    printAndFree(merged);

    return 0;
}`,
    complexity: {
      bestTime: 'O(N log k)',
      averageTime: 'O(N log k)',
      worstTime: 'O(N log k)',
      space: 'O(k)',
      explanation:
        'Let N be the total number of nodes across all k lists. The heap never holds more than k nodes (one per list). Each of the N nodes is pushed and popped exactly once at O(log k) cost, yielding O(N log k) time (O(N) if k = 1) and O(k) extra space.',
    },
    example: {
      input: 'lists = [[1, 4, 5], [1, 3, 4], [2, 6]]',
      table: {
        headers: ['Step', 'Popped Node', 'Pushed Next', 'Min-Heap Values', 'Merged Output'],
        rows: [
          ['Init', '-', '1, 1, 2', '[1, 1, 2]', '[]'],
          ['1', '1 (list 0)', '4', '[1, 2, 4]', '[1]'],
          ['2', '1 (list 1)', '3', '[2, 3, 4]', '[1, 1]'],
          ['3', '2 (list 2)', '6', '[3, 4, 6]', '[1, 1, 2]'],
          ['4', '3 (list 1)', '4', '[4, 4, 6]', '[1, 1, 2, 3]'],
          ['5', '4 (list 0)', '5', '[4, 5, 6]', '[1, 1, 2, 3, 4]'],
          ['6', '4 (list 1)', 'none', '[5, 6]', '[1, 1, 2, 3, 4, 4]'],
          ['7', '5 (list 0)', 'none', '[6]', '[1, 1, 2, 3, 4, 4, 5]'],
          ['8', '6 (list 2)', 'none', '[]', '[1, 1, 2, 3, 4, 4, 5, 6]'],
        ],
      },
      output: '1 -> 1 -> 2 -> 3 -> 4 -> 4 -> 5 -> 6',
    },
  },

  'median-data-stream': {
    id: 'median-data-stream',
    name: 'Median from Data Stream',
    shortDescription: 'Maintain the running median of a live number stream in O(log n) per insert and O(1) per query.',
    difficulty: 'Hard',
    categories: ['heap-pq'],
    versionNote: 'Two-Heap Approach',
    introduction: {
      summary:
        'A single sorted array makes insertions O(n), while a single heap only exposes one extreme. Splitting the stream across two balanced heaps—a max-heap for the smaller half and a min-heap for the larger half—keeps the middle element(s) exposed right at the tops of the two heaps.',
      whatItDoes:
        'Balances incoming numbers between a lower max-heap and an upper min-heap so every lower value is less than or equal to every upper value and sizes differ by at most 1.',
      whenToUse:
        'Use the two-heap pattern whenever numbers arrive continuously and you need fast running median or percentile tracking without re-sorting.',
    },
    pseudocode: `INITIALIZE:
    lowHalf = empty max-heap    // stores smaller half
    highHalf = empty min-heap   // stores larger half

FUNCTION addNum(num):
    PUSH num into lowHalf

    // Keep ordering invariant: every value in lowHalf <= every value in highHalf
    PUSH POP(lowHalf) into highHalf

    // Keep size invariant: size(lowHalf) == size(highHalf) or size(highHalf) + 1
    IF size(highHalf) > size(lowHalf):
        PUSH POP(highHalf) into lowHalf

FUNCTION findMedian():
    IF size(lowHalf) > size(highHalf):
        RETURN TOP(lowHalf)
    ELSE:
        RETURN (TOP(lowHalf) + TOP(highHalf)) / 2.0`,
    cppCode: `#include <functional>
#include <iomanip>
#include <iostream>
#include <queue>
#include <stdexcept>
#include <vector>

class MedianFinder {
private:
    std::priority_queue<int> lowHalf; // max-heap for lower half
    std::priority_queue<int, std::vector<int>, std::greater<int>> highHalf; // min-heap for upper half

public:
    void addNum(int num) {
        // Step 1: Insert into lower half.
        lowHalf.push(num);

        // Step 2: Move largest of lower half to upper half to preserve ordering.
        highHalf.push(lowHalf.top());
        lowHalf.pop();

        // Step 3: Rebalance sizes so lowHalf has equal or 1 more element.
        if (highHalf.size() > lowHalf.size()) {
            lowHalf.push(highHalf.top());
            highHalf.pop();
        }
    }

    double findMedian() const {
        if (lowHalf.empty()) {
            throw std::logic_error("No elements added yet");
        }

        if (lowHalf.size() > highHalf.size()) {
            return static_cast<double>(lowHalf.top());
        }

        // Cast before adding to prevent 32-bit integer overflow.
        return (static_cast<double>(lowHalf.top()) + highHalf.top()) / 2.0;
    }
};

int main() {
    MedianFinder mf;
    std::vector<int> stream = {5, 15, 1, 3, 8};

    std::cout << std::fixed << std::setprecision(1);
    for (int x : stream) {
        mf.addNum(x);
        std::cout << "Added " << x << " -> Median: " << mf.findMedian() << '\\n';
    }

    return 0;
}`,
    complexity: {
      bestTime: 'O(1) query / O(log n) add',
      averageTime: 'O(1) query / O(log n) add',
      worstTime: 'O(1) query / O(log n) add',
      space: 'O(n)',
      explanation:
        'Each addNum performs at most two pushes and two pops across heaps of size at most n / 2 + 1, taking O(log n) time. findMedian only peeks at the tops of the two heaps in O(1) time. Together the two heaps store all n elements seen so far for O(n) space.',
    },
    example: {
      input: 'stream = [5, 15, 1, 3, 8]',
      table: {
        headers: ['Added', 'lowHalf (max-heap)', 'highHalf (min-heap)', 'Median'],
        rows: [
          ['5', '[5]', '[]', '5.0'],
          ['15', '[5]', '[15]', '10.0'],
          ['1', '[5, 1]', '[15]', '5.0'],
          ['3', '[3, 1]', '[5, 15]', '4.0'],
          ['8', '[5, 3, 1]', '[8, 15]', '5.0'],
        ],
      },
      output: 'Running medians: 5.0, 10.0, 5.0, 4.0, 5.0',
    },
  },
};
