export const arraysAlgorithms = {
  'linear-search': {
    id: 'linear-search',
    name: 'Linear Search',
    shortDescription: 'Sequentially scans an array from start to end to locate a target value.',
    difficulty: 'Easy',
    categories: ['arrays'],
    introduction: {
      summary:
        'Linear search inspects each element of an array one by one, starting from the first index, until it finds the target value or reaches the end. Because it makes no assumptions about element order, it works on both sorted and unsorted arrays.',
      whatItDoes:
        'Returns the index of the first occurrence of a target element, or -1 if the target does not exist in the array.',
      whenToUse:
        'Use it when the array is unsorted, very small, or searched only once so sorting it first would cost more time.',
    },
    pseudocode: `FUNCTION linearSearch(arr, target):
    FOR index FROM 0 TO length(arr) - 1:
        IF arr[index] EQUALS target:
            RETURN index
    RETURN -1`,
    cppCode: `#include <iostream>
#include <vector>

// Returns the first index matching target, or -1 if not found.
int linearSearch(const std::vector<int>& arr, int target) {
    for (int index = 0; index < static_cast<int>(arr.size()); ++index) {
        if (arr[index] == target) {
            return index;
        }
    }
    return -1;
}

int main() {
    std::vector<int> arr = {14, 7, 23, 9, 31, 18};
    int target = 9;

    int result = linearSearch(arr, target);
    if (result != -1) {
        std::cout << "Found " << target << " at index " << result << "\\n";
    } else {
        std::cout << target << " not found\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'If the target is at index 0, only one comparison is needed. On average and in the worst case (target at the end or absent), the scan checks all n elements while using only a single loop variable.',
    },
    example: {
      input: 'arr = [14, 7, 23, 9, 31, 18], target = 9',
      table: {
        headers: ['Index', 'arr[index]', 'Matches 9?', 'Action'],
        rows: [
          ['0', '14', 'No', 'Continue to index 1'],
          ['1', '7', 'No', 'Continue to index 2'],
          ['2', '23', 'No', 'Continue to index 3'],
          ['3', '9', 'Yes', 'Return 3'],
        ],
      },
      output: 'Found at index 3',
    },
  },

  'binary-search': {
    id: 'binary-search',
    name: 'Binary Search',
    shortDescription: 'Halves a sorted search space on every step to find a target in logarithmic time.',
    difficulty: 'Easy',
    categories: ['arrays', 'dynamic-arrays'],
    versionNote: 'Iterative Version',
    introduction: {
      summary:
        'Binary search maintains a closed interval [low, high] inside a sorted array and compares the target against the middle element. Each comparison discards half of the remaining candidates, shrinking the search range exponentially until the target is found or the interval becomes empty.',
      whatItDoes:
        'Locates the index of a target value inside a sorted array, or returns -1 if the value is absent.',
      whenToUse:
        'Use it whenever data is sorted in monotonic order and you need fast repeated lookups or threshold searches.',
    },
    pseudocode: `FUNCTION binarySearch(arr, target):
    SET low TO 0
    SET high TO length(arr) - 1

    WHILE low <= high:
        SET mid TO low + floor((high - low) / 2)

        IF arr[mid] EQUALS target:
            RETURN mid
        ELSE IF arr[mid] < target:
            SET low TO mid + 1
        ELSE:
            SET high TO mid - 1

    RETURN -1`,
    cppCode: `#include <iostream>
#include <vector>

// Requires arr to be sorted in non-decreasing order.
int binarySearch(const std::vector<int>& arr, int target) {
    int low = 0;
    int high = static_cast<int>(arr.size()) - 1;

    while (low <= high) {
        // Prevents integer overflow compared to (low + high) / 2.
        int mid = low + (high - low) / 2;

        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

int main() {
    std::vector<int> arr = {4, 9, 15, 22, 27, 35, 42};
    int target = 27;

    int result = binarySearch(arr, target);
    if (result != -1) {
        std::cout << "Found " << target << " at index " << result << "\\n";
    } else {
        std::cout << target << " not found\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(log n)',
      worstTime: 'O(log n)',
      space: 'O(1)',
      explanation:
        'The search interval halves on every iteration, so at most floor(log2(n)) + 1 comparisons occur. The iterative version avoids recursion stack overhead and uses constant extra memory.',
    },
    example: {
      input: 'arr = [4, 9, 15, 22, 27, 35, 42], target = 27',
      table: {
        headers: ['Step', 'low', 'high', 'mid', 'arr[mid]', 'Decision'],
        rows: [
          ['1', '0', '6', '3', '22', '22 < 27, set low = 4'],
          ['2', '4', '6', '5', '35', '35 > 27, set high = 4'],
          ['3', '4', '4', '4', '27', '27 == 27, return 4'],
        ],
      },
      output: 'Found at index 4',
    },
  },

  'bubble-sort': {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    shortDescription: 'Repeatedly swaps adjacent out-of-order elements so large values bubble to the end.',
    difficulty: 'Easy',
    categories: ['arrays'],
    introduction: {
      summary:
        'Bubble sort makes multiple passes over an array, comparing every pair of adjacent elements and swapping them when they are out of order. After each pass, the largest unsorted element settles into its final position at the right end of the array.',
      whatItDoes:
        'Sorts an array in ascending order in place, stopping early if a full pass completes with zero swaps.',
      whenToUse:
        'Use it primarily for learning sorting fundamentals or when verifying a nearly sorted tiny array with minimal code.',
    },
    pseudocode: `FUNCTION bubbleSort(arr):
    SET n TO length(arr)

    FOR pass FROM 0 TO n - 2:
        SET swapped TO FALSE

        FOR j FROM 0 TO n - 2 - pass:
            IF arr[j] > arr[j + 1]:
                SWAP arr[j] WITH arr[j + 1]
                SET swapped TO TRUE

        IF NOT swapped:
            BREAK`,
    cppCode: `#include <iostream>
#include <utility>
#include <vector>

void bubbleSort(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());

    for (int pass = 0; pass < n - 1; ++pass) {
        bool swapped = false;

        // Last 'pass' elements are already placed in final order.
        for (int j = 0; j < n - 1 - pass; ++j) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }

        // No swaps means the array is already sorted.
        if (!swapped) {
            break;
        }
    }
}

int main() {
    std::vector<int> arr = {5, 1, 4, 2, 8};
    bubbleSort(arr);

    std::cout << "Sorted array: ";
    for (int value : arr) {
        std::cout << value << " ";
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n^2)',
      worstTime: 'O(n^2)',
      space: 'O(1)',
      explanation:
        'With the swapped flag, an already sorted array finishes after one linear pass of n - 1 comparisons. Random and reverse-sorted inputs require roughly n(n - 1)/2 comparisons, all performed in place.',
    },
    example: {
      input: 'arr = [5, 1, 4, 2, 8]',
      table: {
        headers: ['Pass', 'Comparisons Done', 'Array After Pass', 'Swapped?'],
        rows: [
          ['0', '(5,1), (5,4), (5,2), (5,8)', '[1, 4, 2, 5, 8]', 'Yes'],
          ['1', '(1,4), (4,2), (4,5)', '[1, 2, 4, 5, 8]', 'Yes'],
          ['2', '(1,2), (2,4)', '[1, 2, 4, 5, 8]', 'No (stop)'],
        ],
      },
      output: '[1, 2, 4, 5, 8]',
    },
  },

  'selection-sort': {
    id: 'selection-sort',
    name: 'Selection Sort',
    shortDescription: 'Selects the smallest unsorted element on each pass and swaps it into place.',
    difficulty: 'Easy',
    categories: ['arrays'],
    introduction: {
      summary:
        'Selection sort divides the array into a growing sorted prefix and a shrinking unsorted suffix. On each iteration, it scans the entire unsorted suffix to locate the minimum element and swaps it directly into the next slot of the sorted prefix.',
      whatItDoes:
        'Sorts an array in ascending order in place while performing at most n - 1 swaps.',
      whenToUse:
        'Use it for small arrays or situations where writing/swapping elements is much more expensive than comparing them.',
    },
    pseudocode: `FUNCTION selectionSort(arr):
    SET n TO length(arr)

    FOR i FROM 0 TO n - 2:
        SET minIndex TO i

        FOR j FROM i + 1 TO n - 1:
            IF arr[j] < arr[minIndex]:
                SET minIndex TO j

        IF minIndex NOT EQUAL i:
            SWAP arr[i] WITH arr[minIndex]`,
    cppCode: `#include <iostream>
#include <utility>
#include <vector>

void selectionSort(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());

    for (int i = 0; i < n - 1; ++i) {
        int minIndex = i;

        for (int j = i + 1; j < n; ++j) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        // Only swap when a smaller element was found in the suffix.
        if (minIndex != i) {
            std::swap(arr[i], arr[minIndex]);
        }
    }
}

int main() {
    std::vector<int> arr = {29, 10, 14, 37, 13};
    selectionSort(arr);

    std::cout << "Sorted array: ";
    for (int value : arr) {
        std::cout << value << " ";
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n^2)',
      averageTime: 'O(n^2)',
      worstTime: 'O(n^2)',
      space: 'O(1)',
      explanation:
        'Even if the array is already sorted, selection sort still scans the full remaining suffix on every pass to confirm the minimum, always making n(n - 1)/2 comparisons. It sorts in place with only O(1) extra memory.',
    },
    example: {
      input: 'arr = [29, 10, 14, 37, 13]',
      table: {
        headers: ['i', 'Minimum Found (Index)', 'Swap', 'Array After Step'],
        rows: [
          ['0', '10 (index 1)', 'arr[0] <-> arr[1]', '[10, 29, 14, 37, 13]'],
          ['1', '13 (index 4)', 'arr[1] <-> arr[4]', '[10, 13, 14, 37, 29]'],
          ['2', '14 (index 2)', 'No swap', '[10, 13, 14, 37, 29]'],
          ['3', '29 (index 4)', 'arr[3] <-> arr[4]', '[10, 13, 14, 29, 37]'],
        ],
      },
      output: '[10, 13, 14, 29, 37]',
    },
  },

  'insertion-sort': {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    shortDescription: 'Builds a sorted prefix by shifting larger elements right and inserting each key.',
    difficulty: 'Easy',
    categories: ['arrays'],
    introduction: {
      summary:
        'Insertion sort treats the first element as a sorted prefix of length one, then repeatedly picks the next element (the key) and shifts larger elements in the sorted prefix one slot to the right. Once the gap reaches the correct position, the key is inserted into it.',
      whatItDoes:
        'Sorts an array stably and in place while adapting naturally to already or nearly sorted input.',
      whenToUse:
        'Use it for small datasets, nearly sorted arrays, online data arriving one item at a time, or as the base case inside hybrid sorts.',
    },
    pseudocode: `FUNCTION insertionSort(arr):
    SET n TO length(arr)

    FOR i FROM 1 TO n - 1:
        SET key TO arr[i]
        SET j TO i - 1

        WHILE j >= 0 AND arr[j] > key:
            SET arr[j + 1] TO arr[j]
            SET j TO j - 1

        SET arr[j + 1] TO key`,
    cppCode: `#include <iostream>
#include <vector>

void insertionSort(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());

    for (int i = 1; i < n; ++i) {
        int key = arr[i];
        int j = i - 1;

        // Shift elements strictly greater than key one position right.
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            --j;
        }
        arr[j + 1] = key;
    }
}

int main() {
    std::vector<int> arr = {12, 11, 13, 5, 6};
    insertionSort(arr);

    std::cout << "Sorted array: ";
    for (int value : arr) {
        std::cout << value << " ";
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n^2)',
      worstTime: 'O(n^2)',
      space: 'O(1)',
      explanation:
        'On an already sorted array, the inner while loop terminates immediately each time, taking O(n) comparisons. On a reverse-sorted array, every key shifts past the entire prefix, causing O(n^2) work in place.',
    },
    example: {
      input: 'arr = [12, 11, 13, 5, 6]',
      table: {
        headers: ['i', 'key', 'Shifted Elements', 'Array After Insertion'],
        rows: [
          ['1', '11', '12', '[11, 12, 13, 5, 6]'],
          ['2', '13', 'None', '[11, 12, 13, 5, 6]'],
          ['3', '5', '13, 12, 11', '[5, 11, 12, 13, 6]'],
          ['4', '6', '13, 12, 11', '[5, 6, 11, 12, 13]'],
        ],
      },
      output: '[5, 6, 11, 12, 13]',
    },
  },

  'merge-sort': {
    id: 'merge-sort',
    name: 'Merge Sort',
    shortDescription: 'Divides the array into halves, sorts each recursively, and merges them stably.',
    difficulty: 'Medium',
    categories: ['arrays'],
    introduction: {
      summary:
        'Merge sort is a divide-and-conquer algorithm that splits the array into two halves until each subarray has at most one element, which is trivially sorted. It then merges adjacent sorted halves using a temporary buffer by repeatedly picking the smaller front element.',
      whatItDoes:
        'Sorts an array stably in guaranteed O(n log n) time regardless of the initial ordering.',
      whenToUse:
        'Use it when you need worst-case O(n log n) guarantees, stable ordering of equal keys, or sequential merging on large data.',
    },
    pseudocode: `FUNCTION merge(arr, left, mid, right):
    CREATE leftHalf FROM arr[left..mid]
    CREATE rightHalf FROM arr[mid + 1..right]
    SET i TO 0, j TO 0, k TO left

    WHILE i < length(leftHalf) AND j < length(rightHalf):
        IF leftHalf[i] <= rightHalf[j]:
            SET arr[k] TO leftHalf[i]
            SET i TO i + 1
        ELSE:
            SET arr[k] TO rightHalf[j]
            SET j TO j + 1
        SET k TO k + 1

    WHILE i < length(leftHalf):
        SET arr[k] TO leftHalf[i]
        SET i TO i + 1
        SET k TO k + 1

    WHILE j < length(rightHalf):
        SET arr[k] TO rightHalf[j]
        SET j TO j + 1
        SET k TO k + 1

FUNCTION mergeSort(arr, left, right):
    IF left >= right:
        RETURN

    SET mid TO left + floor((right - left) / 2)
    CALL mergeSort(arr, left, mid)
    CALL mergeSort(arr, mid + 1, right)
    CALL merge(arr, left, mid, right)`,
    cppCode: `#include <iostream>
#include <vector>

void merge(std::vector<int>& arr, int left, int mid, int right) {
    std::vector<int> leftHalf(arr.begin() + left, arr.begin() + mid + 1);
    std::vector<int> rightHalf(arr.begin() + mid + 1, arr.begin() + right + 1);

    int i = 0;
    int j = 0;
    int k = left;

    // Using <= keeps the merge stable for equal elements.
    while (i < static_cast<int>(leftHalf.size()) &&
           j < static_cast<int>(rightHalf.size())) {
        if (leftHalf[i] <= rightHalf[j]) {
            arr[k++] = leftHalf[i++];
        } else {
            arr[k++] = rightHalf[j++];
        }
    }

    while (i < static_cast<int>(leftHalf.size())) {
        arr[k++] = leftHalf[i++];
    }
    while (j < static_cast<int>(rightHalf.size())) {
        arr[k++] = rightHalf[j++];
    }
}

void mergeSort(std::vector<int>& arr, int left, int right) {
    if (left >= right) {
        return;
    }

    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
}

int main() {
    std::vector<int> arr = {38, 27, 43, 10, 5};
    mergeSort(arr, 0, static_cast<int>(arr.size()) - 1);

    std::cout << "Sorted array: ";
    for (int value : arr) {
        std::cout << value << " ";
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n log n)',
      averageTime: 'O(n log n)',
      worstTime: 'O(n log n)',
      space: 'O(n)',
      explanation:
        'The array splits into log2(n) levels of recursion, and each level merges a total of n elements in linear time. Temporary arrays used during merging require O(n) extra space (dominating the O(log n) call stack).',
    },
    example: {
      input: 'arr = [38, 27, 43, 10, 5]',
      table: {
        headers: ['Phase', 'Subarrays', 'Result'],
        rows: [
          ['Split', '[38, 27, 43, 10, 5]', '[38, 27, 43] | [10, 5]'],
          ['Merge left pair', '[38] + [27]', '[27, 38]'],
          ['Merge left half', '[27, 38] + [43]', '[27, 38, 43]'],
          ['Merge right half', '[10] + [5]', '[5, 10]'],
          ['Final merge', '[27, 38, 43] + [5, 10]', '[5, 10, 27, 38, 43]'],
        ],
      },
      output: '[5, 10, 27, 38, 43]',
    },
  },

  'quick-sort': {
    id: 'quick-sort',
    name: 'Quick Sort',
    shortDescription: 'Partitions around a pivot in place so smaller elements move left and larger ones right.',
    difficulty: 'Medium',
    categories: ['arrays'],
    versionNote: 'Lomuto Partition Scheme',
    introduction: {
      summary:
        'Quick sort selects a pivot element (here the last element of the subarray) and partitions the range so every element less than or equal to the pivot moves to its left and greater elements remain on its right. It then recursively sorts the left and right partitions in place.',
      whatItDoes:
        'Sorts an array in place with very fast average-case performance and low memory overhead.',
      whenToUse:
        'Use it for fast general-purpose in-memory sorting when stability is not required (often paired with randomized pivots to avoid worst cases).',
    },
    pseudocode: `FUNCTION partition(arr, low, high):
    SET pivot TO arr[high]
    SET i TO low - 1

    FOR j FROM low TO high - 1:
        IF arr[j] <= pivot:
            SET i TO i + 1
            SWAP arr[i] WITH arr[j]

    SWAP arr[i + 1] WITH arr[high]
    RETURN i + 1

FUNCTION quickSort(arr, low, high):
    IF low >= high:
        RETURN

    SET pivotIndex TO partition(arr, low, high)
    CALL quickSort(arr, low, pivotIndex - 1)
    CALL quickSort(arr, pivotIndex + 1, high)`,
    cppCode: `#include <iostream>
#include <utility>
#include <vector>

// Lomuto partition: places pivot arr[high] at its final sorted position.
int partition(std::vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;

    for (int j = low; j < high; ++j) {
        if (arr[j] <= pivot) {
            ++i;
            std::swap(arr[i], arr[j]);
        }
    }
    std::swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(std::vector<int>& arr, int low, int high) {
    if (low >= high) {
        return;
    }

    int pivotIndex = partition(arr, low, high);
    quickSort(arr, low, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, high);
}

int main() {
    std::vector<int> arr = {10, 7, 8, 9, 1, 5};
    quickSort(arr, 0, static_cast<int>(arr.size()) - 1);

    std::cout << "Sorted array: ";
    for (int value : arr) {
        std::cout << value << " ";
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n log n)',
      averageTime: 'O(n log n)',
      worstTime: 'O(n^2)',
      space: 'O(log n)',
      explanation:
        'Balanced partitions give log2(n) recursion depth with O(n) work per level. Choosing the last element as pivot degenerates to O(n^2) time and O(n) stack space on already sorted, reverse-sorted, or all-equal arrays.',
    },
    example: {
      input: 'arr = [10, 7, 8, 9, 1, 5]',
      table: {
        headers: ['Range [low..high]', 'Pivot', 'Final Pivot Index', 'Array After Partition'],
        rows: [
          ['[0..5]', '5', '1', '[1, 5, 8, 9, 10, 7]'],
          ['[2..5]', '7', '2', '[1, 5, 7, 9, 10, 8]'],
          ['[3..5]', '8', '3', '[1, 5, 7, 8, 10, 9]'],
          ['[4..5]', '9', '4', '[1, 5, 7, 8, 9, 10]'],
        ],
      },
      output: '[1, 5, 7, 8, 9, 10]',
    },
  },

  'counting-sort': {
    id: 'counting-sort',
    name: 'Counting Sort',
    shortDescription: 'Counts frequencies of non-negative integers to sort in linear time without comparisons.',
    difficulty: 'Medium',
    categories: ['arrays'],
    versionNote: 'Stable Non-negative Integer Version',
    introduction: {
      summary:
        'Counting sort avoids comparing elements directly. Instead, it tallies how many times each integer value from 0 to k appears, converts those counts into prefix sums representing ending positions, and writes elements into an output array from right to left to preserve stability.',
      whatItDoes:
        'Stably sorts an array of non-negative integers in time proportional to n + k, where k is the maximum value.',
      whenToUse:
        'Use it when sorting non-negative integers whose maximum value k is small relative to n, or as a subroutine inside radix sort.',
    },
    pseudocode: `FUNCTION countingSort(arr):
    IF length(arr) <= 1:
        RETURN

    SET maxVal TO maximum element in arr
    CREATE count array of size maxVal + 1 filled with 0

    FOR each value IN arr:
        SET count[value] TO count[value] + 1

    FOR v FROM 1 TO maxVal:
        SET count[v] TO count[v] + count[v - 1]

    CREATE output array of size length(arr)
    FOR i FROM length(arr) - 1 DOWNTO 0:
        SET value TO arr[i]
        SET count[value] TO count[value] - 1
        SET output[count[value]] TO value

    COPY output back into arr`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

// Stable counting sort for non-negative integers.
void countingSort(std::vector<int>& arr) {
    if (arr.size() <= 1) {
        return;
    }

    int maxVal = *std::max_element(arr.begin(), arr.end());
    std::vector<int> count(maxVal + 1, 0);

    // Step 1: count occurrences of each value.
    for (int value : arr) {
        ++count[value];
    }

    // Step 2: convert counts into cumulative ending positions.
    for (int v = 1; v <= maxVal; ++v) {
        count[v] += count[v - 1];
    }

    // Step 3: iterate right-to-left to preserve relative order of duplicates.
    std::vector<int> output(arr.size());
    for (int i = static_cast<int>(arr.size()) - 1; i >= 0; --i) {
        int value = arr[i];
        output[--count[value]] = value;
    }

    arr = output;
}

int main() {
    std::vector<int> arr = {4, 2, 2, 8, 3, 3, 1};
    countingSort(arr);

    std::cout << "Sorted array: ";
    for (int value : arr) {
        std::cout << value << " ";
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n + k)',
      averageTime: 'O(n + k)',
      worstTime: 'O(n + k)',
      space: 'O(n + k)',
      explanation:
        'Counting takes O(n), accumulating prefix counts takes O(k), and building the output takes O(n), where k is the maximum integer value. Memory holds both the count array of size k + 1 and the output array of size n.',
    },
    example: {
      input: 'arr = [4, 2, 2, 8, 3, 3, 1]',
      table: {
        headers: ['Stage', 'State'],
        rows: [
          ['Raw counts (0..8)', '[0, 1, 2, 2, 1, 0, 0, 0, 1]'],
          ['Prefix counts (0..8)', '[0, 1, 3, 5, 6, 6, 6, 6, 7]'],
          ['Place i=6 (1), i=5 (3), i=4 (3)', 'out[0]=1, out[4]=3, out[3]=3'],
          ['Place i=3 (8), i=2 (2), i=1 (2), i=0 (4)', 'out[6]=8, out[2]=2, out[1]=2, out[5]=4'],
        ],
      },
      output: '[1, 2, 2, 3, 3, 4, 8]',
    },
  },

  'kadanes-algorithm': {
    id: 'kadanes-algorithm',
    name: "Kadane's Algorithm",
    shortDescription: 'Finds the maximum sum of any non-empty contiguous subarray in a single pass.',
    difficulty: 'Medium',
    categories: ['arrays', 'dynamic-arrays'],
    introduction: {
      summary:
        "Kadane's algorithm scans the array left to right while tracking the best subarray sum that ends at the current index. At each element, it either extends the previous subarray or starts fresh at the current element, keeping the overall maximum seen so far.",
      whatItDoes:
        'Computes the largest possible sum among all non-empty contiguous subarrays, including when every element is negative.',
      whenToUse:
        'Use it for maximum-profit window calculations, signal peak detection, and any problem asking for the maximum contiguous sum.',
    },
    pseudocode: `FUNCTION maxSubarraySum(arr):
    SET currentSum TO arr[0]
    SET maxSum TO arr[0]

    FOR i FROM 1 TO length(arr) - 1:
        SET currentSum TO maximum(arr[i], currentSum + arr[i])
        SET maxSum TO maximum(maxSum, currentSum)

    RETURN maxSum`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

// Assumes arr is non-empty; handles all-negative arrays correctly.
int maxSubarraySum(const std::vector<int>& arr) {
    if (arr.empty()) {
        return 0;
    }

    int currentSum = arr[0];
    int maxSum = arr[0];

    for (int i = 1; i < static_cast<int>(arr.size()); ++i) {
        currentSum = std::max(arr[i], currentSum + arr[i]);
        maxSum = std::max(maxSum, currentSum);
    }
    return maxSum;
}

int main() {
    std::vector<int> arr = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    int answer = maxSubarraySum(arr);

    std::cout << "Maximum subarray sum: " << answer << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'Every element is examined exactly once with constant-time max comparisons. Only two scalar variables (currentSum and maxSum) are maintained regardless of input size.',
    },
    example: {
      input: 'arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
      table: {
        headers: ['i', 'arr[i]', 'currentSum', 'maxSum'],
        rows: [
          ['0', '-2', '-2', '-2'],
          ['1', '1', '1', '1'],
          ['2', '-3', '-2', '1'],
          ['3', '4', '4', '4'],
          ['4', '-1', '3', '4'],
          ['5', '2', '5', '5'],
          ['6', '1', '6', '6'],
          ['7', '-5', '1', '6'],
          ['8', '4', '5', '6'],
        ],
      },
      output: 'Maximum subarray sum is 6 (subarray [4, -1, 2, 1])',
    },
  },

  'dutch-national-flag': {
    id: 'dutch-national-flag',
    name: 'Dutch National Flag',
    shortDescription: 'Partitions an array of 0s, 1s, and 2s in a single pass using three pointers.',
    difficulty: 'Medium',
    categories: ['arrays'],
    introduction: {
      summary:
        'Devised by Edsger Dijkstra, the Dutch National Flag algorithm divides an array containing only 0, 1, and 2 into three regions using pointers low, mid, and high. Everything before low is 0, everything between low and mid is 1, everything after high is 2, and [mid..high] remains unclassified.',
      whatItDoes:
        'Sorts an array of three distinct categories (0, 1, and 2) in one linear pass and constant extra space.',
      whenToUse:
        'Use it for three-way partitioning, sorting arrays with three distinct keys, or handling duplicate-heavy pivots in quick sort.',
    },
    pseudocode: `FUNCTION sortColors(arr):
    SET low TO 0
    SET mid TO 0
    SET high TO length(arr) - 1

    WHILE mid <= high:
        IF arr[mid] EQUALS 0:
            SWAP arr[low] WITH arr[mid]
            SET low TO low + 1
            SET mid TO mid + 1
        ELSE IF arr[mid] EQUALS 1:
            SET mid TO mid + 1
        ELSE:
            SWAP arr[mid] WITH arr[high]
            SET high TO high - 1`,
    cppCode: `#include <iostream>
#include <utility>
#include <vector>

void sortColors(std::vector<int>& arr) {
    int low = 0;
    int mid = 0;
    int high = static_cast<int>(arr.size()) - 1;

    while (mid <= high) {
        if (arr[mid] == 0) {
            std::swap(arr[low], arr[mid]);
            ++low;
            ++mid;
        } else if (arr[mid] == 1) {
            ++mid;
        } else {
            // Do not increment mid here because the swapped-in value is unchecked.
            std::swap(arr[mid], arr[high]);
            --high;
        }
    }
}

int main() {
    std::vector<int> arr = {2, 0, 2, 1, 1, 0};
    sortColors(arr);

    std::cout << "Partitioned array: ";
    for (int value : arr) {
        std::cout << value << " ";
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'Each loop step either advances mid forward or moves high backward, strictly shrinking the gap high - mid by 1. The loop therefore runs at most n times using three index variables.',
    },
    example: {
      input: 'arr = [2, 0, 2, 1, 1, 0]',
      table: {
        headers: ['low, mid, high', 'arr[mid]', 'Action', 'Array After Step'],
        rows: [
          ['0, 0, 5', '2', 'Swap (0,5), high=4', '[0, 0, 2, 1, 1, 2]'],
          ['0, 0, 4', '0', 'Swap (0,0), low=1, mid=1', '[0, 0, 2, 1, 1, 2]'],
          ['1, 1, 4', '0', 'Swap (1,1), low=2, mid=2', '[0, 0, 2, 1, 1, 2]'],
          ['2, 2, 4', '2', 'Swap (2,4), high=3', '[0, 0, 1, 1, 2, 2]'],
          ['2, 2, 3', '1', 'mid=3', '[0, 0, 1, 1, 2, 2]'],
          ['2, 3, 3', '1', 'mid=4 (stop)', '[0, 0, 1, 1, 2, 2]'],
        ],
      },
      output: '[0, 0, 1, 1, 2, 2]',
    },
  },

  'boyer-moore-majority-voting': {
    id: 'boyer-moore-majority-voting',
    name: 'Boyer-Moore Majority Voting',
    shortDescription: 'Identifies an element appearing more than n/2 times using constant extra space.',
    difficulty: 'Medium',
    categories: ['arrays'],
    introduction: {
      summary:
        'Boyer-Moore majority voting pairs off different elements conceptually so they cancel each other out. It tracks a single candidate and a balance counter, incrementing when a value matches the candidate and decrementing otherwise. A second pass verifies that the surviving candidate truly appears more than n/2 times.',
      whatItDoes:
        'Finds the strict majority element (frequency strictly greater than n/2), or reports that no majority element exists.',
      whenToUse:
        'Use it when you must detect a majority element in streaming or large arrays without paying O(n) memory for a hash map.',
    },
    pseudocode: `FUNCTION findMajorityElement(arr):
    SET candidate TO 0
    SET count TO 0

    FOR each value IN arr:
        IF count EQUALS 0:
            SET candidate TO value
            SET count TO 1
        ELSE IF value EQUALS candidate:
            SET count TO count + 1
        ELSE:
            SET count TO count - 1

    SET frequency TO 0
    FOR each value IN arr:
        IF value EQUALS candidate:
            SET frequency TO frequency + 1

    IF frequency > floor(length(arr) / 2):
        RETURN candidate
    RETURN NONE`,
    cppCode: `#include <iostream>
#include <vector>

// Writes result to outMajority and returns true if a strict majority (> n/2) exists.
bool findMajorityElement(const std::vector<int>& arr, int& outMajority) {
    if (arr.empty()) {
        return false;
    }

    int candidate = 0;
    int count = 0;

    // Pass 1: cancel out distinct elements to isolate the only possible candidate.
    for (int value : arr) {
        if (count == 0) {
            candidate = value;
            count = 1;
        } else if (value == candidate) {
            ++count;
        } else {
            --count;
        }
    }

    // Pass 2: verify the candidate truly appears more than n / 2 times.
    int frequency = 0;
    for (int value : arr) {
        if (value == candidate) {
            ++frequency;
        }
    }

    if (frequency > static_cast<int>(arr.size()) / 2) {
        outMajority = candidate;
        return true;
    }
    return false;
}

int main() {
    std::vector<int> arr = {2, 2, 1, 1, 1, 2, 2};
    int majority = 0;

    if (findMajorityElement(arr, majority)) {
        std::cout << "Majority element: " << majority << "\\n";
    } else {
        std::cout << "No majority element exists\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'Both the voting pass and the verification pass traverse the array once, giving O(n) time in every case. Only a few integer variables are allocated (the second pass can be skipped only if a majority is guaranteed).',
    },
    example: {
      input: 'arr = [2, 2, 1, 1, 1, 2, 2]',
      table: {
        headers: ['i', 'arr[i]', 'Candidate After', 'Count After'],
        rows: [
          ['0', '2', '2', '1'],
          ['1', '2', '2', '2'],
          ['2', '1', '2', '1'],
          ['3', '1', '2', '0'],
          ['4', '1', '1', '1'],
          ['5', '2', '1', '0'],
          ['6', '2', '2', '1'],
        ],
      },
      output: 'Majority element is 2 (verified count 4 > 7/2)',
    },
  },

  'two-pointers': {
    id: 'two-pointers',
    name: 'Two Pointers',
    shortDescription: 'Moves two indices inward from both ends of a sorted array to find a target sum pair.',
    difficulty: 'Easy',
    categories: ['arrays', 'dynamic-arrays', 'strings'],
    versionNote: 'Sorted Two-Sum Opposite Ends Pattern',
    introduction: {
      summary:
        'The opposite-ends two-pointers technique places one index at the beginning and one at the end of a sorted array. Comparing their sum to the target immediately rules out an entire row or column of pairs: if the sum is too small, advance the left pointer; if too large, move the right pointer inward.',
      whatItDoes:
        'Finds two distinct indices in a sorted array whose values add up to a given target sum.',
      whenToUse:
        'Use it on sorted arrays or strings when searching for pairs, checking palindromes, or shrinking boundaries without nested loops.',
    },
    pseudocode: `FUNCTION twoSumSorted(arr, target):
    SET left TO 0
    SET right TO length(arr) - 1

    WHILE left < right:
        SET sum TO arr[left] + arr[right]

        IF sum EQUALS target:
            RETURN (left, right)
        ELSE IF sum < target:
            SET left TO left + 1
        ELSE:
            SET right TO right - 1

    RETURN (-1, -1)`,
    cppCode: `#include <iostream>
#include <utility>
#include <vector>

// Requires arr to be sorted in non-decreasing order.
std::pair<int, int> twoSumSorted(const std::vector<int>& arr, int target) {
    int left = 0;
    int right = static_cast<int>(arr.size()) - 1;

    while (left < right) {
        int sum = arr[left] + arr[right];

        if (sum == target) {
            return {left, right};
        } else if (sum < target) {
            ++left;
        } else {
            --right;
        }
    }
    return {-1, -1};
}

int main() {
    std::vector<int> arr = {1, 3, 4, 6, 8, 10, 13};
    int target = 12;

    std::pair<int, int> result = twoSumSorted(arr, target);
    if (result.first != -1) {
        std::cout << "Pair found at indices (" << result.first << ", "
                  << result.second << ") with values " << arr[result.first]
                  << " and " << arr[result.second] << "\\n";
    } else {
        std::cout << "No pair found\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'If the outermost elements immediately match the target, it finishes in one check. Otherwise, each step moves either left rightwards or right leftwards, so at most n - 1 steps execute with constant extra space (assuming the array is already sorted).',
    },
    example: {
      input: 'arr = [1, 3, 4, 6, 8, 10, 13], target = 12',
      table: {
        headers: ['left', 'right', 'arr[left] + arr[right]', 'Action'],
        rows: [
          ['0', '6', '1 + 13 = 14', '14 > 12, decrement right'],
          ['0', '5', '1 + 10 = 11', '11 < 12, increment left'],
          ['1', '5', '3 + 10 = 13', '13 > 12, decrement right'],
          ['1', '4', '3 + 8 = 11', '11 < 12, increment left'],
          ['2', '4', '4 + 8 = 12', 'Match found, return (2, 4)'],
        ],
      },
      output: 'Pair found at indices (2, 4) with values 4 and 8',
    },
  },

  'sliding-window': {
    id: 'sliding-window',
    name: 'Sliding Window',
    shortDescription: 'Maintains a fixed-size moving window to compute the maximum subarray sum in linear time.',
    difficulty: 'Easy',
    categories: ['arrays', 'dynamic-arrays', 'strings'],
    versionNote: 'Fixed-Size Maximum Sum Subarray',
    introduction: {
      summary:
        'Instead of recomputing the sum of every k-element subarray from scratch, the fixed-size sliding window calculates the first window sum once. For each subsequent position, it adds the newly entering element and subtracts the element leaving the left edge.',
      whatItDoes:
        'Finds the maximum sum over all contiguous subarrays of exact length k.',
      whenToUse:
        'Use it whenever you need aggregates (sums, averages, counts) over consecutive windows of a known size k in an array or string.',
    },
    pseudocode: `FUNCTION maxWindowSum(arr, k):
    SET n TO length(arr)
    IF k <= 0 OR k > n:
        RETURN 0

    SET windowSum TO 0
    FOR i FROM 0 TO k - 1:
        SET windowSum TO windowSum + arr[i]

    SET maxSum TO windowSum

    FOR i FROM k TO n - 1:
        SET windowSum TO windowSum + arr[i] - arr[i - k]
        SET maxSum TO maximum(maxSum, windowSum)

    RETURN maxSum`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

int maxWindowSum(const std::vector<int>& arr, int k) {
    int n = static_cast<int>(arr.size());
    if (k <= 0 || k > n) {
        return 0;
    }

    int windowSum = 0;
    for (int i = 0; i < k; ++i) {
        windowSum += arr[i];
    }

    int maxSum = windowSum;

    // Slide window one step right: add entering element, drop leaving element.
    for (int i = k; i < n; ++i) {
        windowSum += arr[i] - arr[i - k];
        maxSum = std::max(maxSum, windowSum);
    }
    return maxSum;
}

int main() {
    std::vector<int> arr = {2, 1, 5, 1, 3, 2};
    int k = 3;

    std::cout << "Maximum sum of subarray of size " << k << ": "
              << maxWindowSum(arr, k) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'Each element is added into the window at most once and subtracted at most once, turning a naive O(n * k) loop into O(n) time. Only two integer accumulators are needed.',
    },
    example: {
      input: 'arr = [2, 1, 5, 1, 3, 2], k = 3',
      table: {
        headers: ['Window Indices', 'Elements', 'Update', 'windowSum', 'maxSum'],
        rows: [
          ['[0..2]', '[2, 1, 5]', 'Initial sum', '8', '8'],
          ['[1..3]', '[1, 5, 1]', '+1 - 2', '7', '8'],
          ['[2..4]', '[5, 1, 3]', '+3 - 1', '9', '9'],
          ['[3..5]', '[1, 3, 2]', '+2 - 5', '6', '9'],
        ],
      },
      output: 'Maximum sum of subarray of size 3 is 9',
    },
  },

  'prefix-sum': {
    id: 'prefix-sum',
    name: 'Prefix Sum',
    shortDescription: 'Precomputes cumulative sums to answer any contiguous range sum query in O(1) time.',
    difficulty: 'Easy',
    categories: ['arrays', 'dynamic-arrays'],
    introduction: {
      summary:
        'Prefix sum builds an array of length n + 1 where prefix[i] stores the sum of the first i elements (with prefix[0] = 0). Any inclusive range sum from index l to r is then computed directly as prefix[r + 1] - prefix[l] without looping.',
      whatItDoes:
        'Transforms repeated O(n) subarray sum queries into instant O(1) subtractions after a single linear preprocessing pass.',
      whenToUse:
        'Use it on static arrays that receive many range-sum queries, or as a building block for subarray-sum problems with hash maps.',
    },
    pseudocode: `FUNCTION buildPrefixSum(arr):
    SET n TO length(arr)
    CREATE prefix array of size n + 1 filled with 0

    FOR i FROM 0 TO n - 1:
        SET prefix[i + 1] TO prefix[i] + arr[i]

    RETURN prefix

FUNCTION rangeSum(prefix, left, right):
    RETURN prefix[right + 1] - prefix[left]`,
    cppCode: `#include <iostream>
#include <vector>

std::vector<int> buildPrefixSum(const std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    std::vector<int> prefix(n + 1, 0);

    for (int i = 0; i < n; ++i) {
        prefix[i + 1] = prefix[i] + arr[i];
    }
    return prefix;
}

// Returns inclusive sum of arr[left..right] in O(1).
int rangeSum(const std::vector<int>& prefix, int left, int right) {
    return prefix[right + 1] - prefix[left];
}

int main() {
    std::vector<int> arr = {3, 1, 4, 2, 5};
    std::vector<int> prefix = buildPrefixSum(arr);

    std::cout << "Sum of [1..3]: " << rangeSum(prefix, 1, 3) << "\\n";
    std::cout << "Sum of [0..4]: " << rangeSum(prefix, 0, 4) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Building the prefix array takes one O(n) pass and stores n + 1 cumulative sums. After preprocessing, each rangeSum query executes in O(1) time (if elements change frequently, a Fenwick or segment tree is preferred).',
    },
    example: {
      input: 'arr = [3, 1, 4, 2, 5], queries = [1..3], [0..4]',
      table: {
        headers: ['Step / Query', 'Formula', 'Value'],
        rows: [
          ['prefix[0]', '0', '0'],
          ['prefix[1..5]', 'Running sums of arr', '[3, 4, 8, 10, 15]'],
          ['rangeSum(1, 3)', 'prefix[4] - prefix[1] = 10 - 3', '7'],
          ['rangeSum(0, 4)', 'prefix[5] - prefix[0] = 15 - 0', '15'],
        ],
      },
      output: 'Sum [1..3] = 7, Sum [0..4] = 15',
    },
  },

  'difference-array': {
    id: 'difference-array',
    name: 'Difference Array',
    shortDescription: 'Records range addition updates in O(1) time and reconstructs the array in one pass.',
    difficulty: 'Medium',
    categories: ['arrays'],
    introduction: {
      summary:
        'A difference array stores the change between consecutive elements so that adding a delta to every element in [left..right] requires only two point updates: add delta at left and subtract delta at right + 1. Once all updates are recorded, taking the prefix sum rebuilds the final array.',
      whatItDoes:
        'Applies many offline range-add updates efficiently before producing the updated array in a single linear sweep.',
      whenToUse:
        'Use it when you receive a batch of range increment/decrement operations before needing to read the final element values.',
    },
    pseudocode: `FUNCTION buildDifferenceArray(arr):
    SET n TO length(arr)
    CREATE diff array of size n + 1 filled with 0
    SET diff[0] TO arr[0]

    FOR i FROM 1 TO n - 1:
        SET diff[i] TO arr[i] - arr[i - 1]

    RETURN diff

FUNCTION addRange(diff, left, right, delta):
    SET diff[left] TO diff[left] + delta
    SET diff[right + 1] TO diff[right + 1] - delta

FUNCTION reconstruct(diff, n):
    CREATE result array of size n
    SET running TO 0

    FOR i FROM 0 TO n - 1:
        SET running TO running + diff[i]
        SET result[i] TO running

    RETURN result`,
    cppCode: `#include <iostream>
#include <vector>

std::vector<int> buildDifferenceArray(const std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    std::vector<int> diff(n + 1, 0);
    if (n == 0) {
        return diff;
    }

    diff[0] = arr[0];
    for (int i = 1; i < n; ++i) {
        diff[i] = arr[i] - arr[i - 1];
    }
    return diff;
}

// Adds delta to every index in [left..right] in O(1).
void addRange(std::vector<int>& diff, int left, int right, int delta) {
    diff[left] += delta;
    diff[right + 1] -= delta;
}

std::vector<int> reconstruct(const std::vector<int>& diff, int n) {
    std::vector<int> result(n);
    int running = 0;

    for (int i = 0; i < n; ++i) {
        running += diff[i];
        result[i] = running;
    }
    return result;
}

int main() {
    std::vector<int> arr = {10, 10, 10, 10, 10};
    std::vector<int> diff = buildDifferenceArray(arr);

    addRange(diff, 0, 2, 5);
    addRange(diff, 1, 4, -3);
    addRange(diff, 2, 3, 2);

    std::vector<int> updated = reconstruct(diff, static_cast<int>(arr.size()));
    std::cout << "Final array: ";
    for (int value : updated) {
        std::cout << value << " ";
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n + q)',
      averageTime: 'O(n + q)',
      worstTime: 'O(n + q)',
      space: 'O(n)',
      explanation:
        'Building the difference array and reconstructing the final array each take O(n), while each of the q range updates takes O(1) time. This improves significantly over applying q updates directly in O(n * q) time.',
    },
    example: {
      input: 'arr = [10, 10, 10, 10, 10], updates = (0,2,+5), (1,4,-3), (2,3,+2)',
      table: {
        headers: ['Operation', 'diff[0..5]'],
        rows: [
          ['Build diff', '[10, 0, 0, 0, 0, 0]'],
          ['addRange(0, 2, +5)', '[15, 0, 0, -5, 0, 0]'],
          ['addRange(1, 4, -3)', '[15, -3, 0, -5, 0, 3]'],
          ['addRange(2, 3, +2)', '[15, -3, 2, -5, -2, 3]'],
          ['Prefix sum (0..4)', '[15, 12, 14, 9, 7]'],
        ],
      },
      output: '[15, 12, 14, 9, 7]',
    },
  },

  'array-rotation': {
    id: 'array-rotation',
    name: 'Array Rotation',
    shortDescription: 'Rotates an array right by k positions in place using three subarray reversals.',
    difficulty: 'Easy',
    categories: ['arrays'],
    versionNote: 'Reversal Algorithm (Right Rotate)',
    introduction: {
      summary:
        'The reversal algorithm rotates an array right by k steps without allocating a second array. After reducing k modulo n, it reverses the entire array, reverses the first k elements, and then reverses the remaining n - k elements to restore internal order.',
      whatItDoes:
        'Shifts every element k positions to the right with wrap-around, modifying the array in place.',
      whenToUse:
        'Use it whenever you need cyclic right (or left) rotation of an array or string with O(1) extra space.',
    },
    pseudocode: `FUNCTION reverseRange(arr, left, right):
    WHILE left < right:
        SWAP arr[left] WITH arr[right]
        SET left TO left + 1
        SET right TO right - 1

FUNCTION rotateRight(arr, k):
    SET n TO length(arr)
    IF n EQUALS 0:
        RETURN

    SET k TO k MOD n
    IF k EQUALS 0:
        RETURN

    CALL reverseRange(arr, 0, n - 1)
    CALL reverseRange(arr, 0, k - 1)
    CALL reverseRange(arr, k, n - 1)`,
    cppCode: `#include <iostream>
#include <utility>
#include <vector>

void reverseRange(std::vector<int>& arr, int left, int right) {
    while (left < right) {
        std::swap(arr[left], arr[right]);
        ++left;
        --right;
    }
}

void rotateRight(std::vector<int>& arr, int k) {
    int n = static_cast<int>(arr.size());
    if (n == 0) {
        return;
    }

    k = ((k % n) + n) % n; // Handles k >= n and negative k cleanly.
    if (k == 0) {
        return;
    }

    reverseRange(arr, 0, n - 1);
    reverseRange(arr, 0, k - 1);
    reverseRange(arr, k, n - 1);
}

int main() {
    std::vector<int> arr = {1, 2, 3, 4, 5, 6, 7};
    int k = 3;

    rotateRight(arr, k);
    std::cout << "Rotated array: ";
    for (int value : arr) {
        std::cout << value << " ";
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(1)',
      explanation:
        'When k is a multiple of n (or the array is empty), rotation exits immediately in O(1). Otherwise, each element is swapped at most twice across the three reversals, yielding O(n) time and constant extra space.',
    },
    example: {
      input: 'arr = [1, 2, 3, 4, 5, 6, 7], k = 3',
      table: {
        headers: ['Step', 'Operation', 'Array State'],
        rows: [
          ['0', 'Normalize k = 3 mod 7 = 3', '[1, 2, 3, 4, 5, 6, 7]'],
          ['1', 'Reverse [0..6]', '[7, 6, 5, 4, 3, 2, 1]'],
          ['2', 'Reverse [0..2]', '[5, 6, 7, 4, 3, 2, 1]'],
          ['3', 'Reverse [3..6]', '[5, 6, 7, 1, 2, 3, 4]'],
        ],
      },
      output: '[5, 6, 7, 1, 2, 3, 4]',
    },
  },
};
