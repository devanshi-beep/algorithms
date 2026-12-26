export const dynamicArraysAlgorithms = {
  'dynamic-resizing': {
    id: 'dynamic-resizing',
    name: 'Dynamic Resizing',
    shortDescription: 'Grows a contiguous array by doubling its capacity whenever it becomes full.',
    difficulty: 'Easy',
    categories: ['dynamic-arrays'],
    introduction: {
      summary:
        'A dynamic array stores elements in a contiguous memory block that tracks both its logical size (used slots) and allocated capacity (total slots). When an append finds size equal to capacity, it allocates a new buffer twice as large, copies all existing elements over, frees the old block, and inserts the new value.',
      whatItDoes:
        'Allows a contiguous array to grow dynamically on demand while preserving O(1) random index access.',
      whenToUse:
        'Use it whenever you need array-like cache speed and indexing without knowing the final number of elements ahead of time (the mechanism behind std::vector).',
    },
    pseudocode: `FUNCTION pushBack(dynArray, value):
    IF dynArray.size EQUALS dynArray.capacity:
        SET newCapacity TO 1 IF dynArray.capacity EQUALS 0 ELSE dynArray.capacity * 2
        CREATE newBuffer of size newCapacity

        FOR i FROM 0 TO dynArray.size - 1:
            SET newBuffer[i] TO dynArray.data[i]

        REPLACE dynArray.data WITH newBuffer
        SET dynArray.capacity TO newCapacity

    SET dynArray.data[dynArray.size] TO value
    SET dynArray.size TO dynArray.size + 1`,
    cppCode: `#include <iostream>

class DynamicArray {
private:
    int* data;
    int size;
    int capacity;

    void resize(int newCapacity) {
        int* newBuffer = new int[newCapacity];
        for (int i = 0; i < size; ++i) {
            newBuffer[i] = data[i];
        }
        delete[] data;
        data = newBuffer;
        capacity = newCapacity;
    }

public:
    DynamicArray() : data(nullptr), size(0), capacity(0) {}

    ~DynamicArray() {
        delete[] data;
    }

    // Deleted to prevent accidental shallow copies in this minimal example.
    DynamicArray(const DynamicArray&) = delete;
    DynamicArray& operator=(const DynamicArray&) = delete;

    void pushBack(int value) {
        if (size == capacity) {
            int newCapacity = (capacity == 0) ? 1 : capacity * 2;
            resize(newCapacity);
        }
        data[size] = value;
        ++size;
    }

    int getSize() const { return size; }
    int getCapacity() const { return capacity; }
    int at(int index) const { return data[index]; }
};

int main() {
    DynamicArray arr;
    int values[] = {10, 20, 30, 40, 50};

    for (int value : values) {
        arr.pushBack(value);
        std::cout << "Pushed " << value
                  << " -> size: " << arr.getSize()
                  << ", capacity: " << arr.getCapacity() << "\\n";
    }
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(1)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Appending into spare capacity takes O(1) time. Occasionally a resize copies all n existing elements in O(n) worst-case time, but doubling ensures resizes happen rarely enough that the amortized append cost stays O(1).',
    },
    example: {
      input: 'Push sequence: [10, 20, 30, 40, 50] starting from capacity 0',
      table: {
        headers: ['Push', 'Resize?', 'Copied', 'Size After', 'Capacity After'],
        rows: [
          ['10', 'Yes (0 -> 1)', '0', '1', '1'],
          ['20', 'Yes (1 -> 2)', '1', '2', '2'],
          ['30', 'Yes (2 -> 4)', '2', '3', '4'],
          ['40', 'No', '0', '4', '4'],
          ['50', 'Yes (4 -> 8)', '4', '5', '8'],
        ],
      },
      output: 'Final elements [10, 20, 30, 40, 50] with size = 5, capacity = 8',
    },
  },

  'amortized-analysis': {
    id: 'amortized-analysis',
    name: 'Amortized Analysis',
    shortDescription: 'Shows why n appends with capacity doubling take O(n) total time, or O(1) per append.',
    difficulty: 'Medium',
    categories: ['dynamic-arrays'],
    versionNote: 'Doubling Strategy Cost Demonstration',
    introduction: {
      summary:
        'Worst-case analysis focuses on the single most expensive append, which copies n elements when capacity doubles. Amortized analysis averages total work across the entire sequence of n appends: the copy costs form a geometric series 1 + 2 + 4 + ... < n, so n writes plus fewer than n copies cost under 2n operations in total.',
      whatItDoes:
        'Simulates n sequential appends using a doubling strategy and records exact copy cost, cumulative cost, and running average cost per operation.',
      whenToUse:
        'Use it to reason about true average performance of self-resizing containers, stacks with multipop, and Union-Find structures.',
    },
    pseudocode: `FUNCTION simulateDoubling(n):
    SET capacity TO 1
    SET size TO 0
    SET cumulativeCost TO 0

    FOR pushNumber FROM 1 TO n:
        SET copies TO 0
        IF size EQUALS capacity:
            SET copies TO size
            SET capacity TO capacity * 2

        SET size TO size + 1
        SET stepCost TO copies + 1
        SET cumulativeCost TO cumulativeCost + stepCost
        RECORD (pushNumber, copies, stepCost, capacity, cumulativeCost)

    RETURN cumulativeCost`,
    cppCode: `#include <iomanip>
#include <iostream>

int simulateDoubling(int n) {
    int capacity = 1;
    int size = 0;
    int cumulativeCost = 0;

    std::cout << "Push | Copies | Cost | Cap | Total | Avg/Op\\n";
    for (int pushNumber = 1; pushNumber <= n; ++pushNumber) {
        int copies = 0;
        if (size == capacity) {
            copies = size;       // Copy all existing elements before doubling.
            capacity *= 2;
        }

        ++size;
        int stepCost = copies + 1; // Copies + 1 write for the new element.
        cumulativeCost += stepCost;
        double average = static_cast<double>(cumulativeCost) / pushNumber;

        std::cout << std::setw(4) << pushNumber << " | "
                  << std::setw(6) << copies << " | "
                  << std::setw(4) << stepCost << " | "
                  << std::setw(3) << capacity << " | "
                  << std::setw(5) << cumulativeCost << " | "
                  << std::fixed << std::setprecision(2) << average << "\\n";
    }
    return cumulativeCost;
}

int main() {
    int n = 8;
    int totalCost = simulateDoubling(n);
    std::cout << "Total cost for " << n << " appends: " << totalCost
              << " (< " << 2 * n << ")\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(1)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'A single append is O(1) amortized (and O(1) best case) because n appends trigger total work of n writes + sum of powers of 2 strictly less than n, staying below 2n total operations. Any individual resize step is still O(n) worst case.',
    },
    example: {
      input: 'n = 8 appends starting at size = 0, capacity = 1',
      table: {
        headers: ['Push', 'Copies', 'Step Cost', 'Capacity', 'Total Cost', 'Avg Cost'],
        rows: [
          ['1', '0', '1', '1', '1', '1.00'],
          ['2', '1', '2', '2', '3', '1.50'],
          ['3', '2', '3', '4', '6', '2.00'],
          ['4', '0', '1', '4', '7', '1.75'],
          ['5', '4', '5', '8', '12', '2.40'],
          ['6', '0', '1', '8', '13', '2.17'],
          ['7', '0', '1', '8', '14', '2.00'],
          ['8', '0', '1', '8', '15', '1.88'],
        ],
      },
      output: 'Total cost = 15 (< 2 * 8 = 16), average 1.875 operations per append (O(1) amortized)',
    },
  },

  'backtracking-subsets-permutations': {
    id: 'backtracking-subsets-permutations',
    name: 'Backtracking (Subsets & Permutations)',
    shortDescription: 'Explores choice trees via choose-explore-unchoose to generate all subsets and permutations.',
    difficulty: 'Medium',
    categories: ['dynamic-arrays'],
    versionNote: 'Subsets & Permutations Generation',
    introduction: {
      summary:
        'Backtracking builds candidate solutions step by step inside a dynamic array (path), recursing after adding a choice and popping it afterward to undo the choice. Subsets advance a start index to avoid duplicate combinations, while permutations scan all indices with a used array to place each element in every order.',
      whatItDoes:
        'Enumerates all 2^n subsets (power set) and all n! permutations of a given array of distinct elements.',
      whenToUse:
        'Use it for combinatorial search problems such as generating combinations, permutations, scheduling, or pruning invalid partial solutions early.',
    },
    pseudocode: `FUNCTION generateSubsets(nums, start, path, results):
    APPEND copy of path TO results

    FOR i FROM start TO length(nums) - 1:
        APPEND nums[i] TO path
        CALL generateSubsets(nums, i + 1, path, results)
        REMOVE last element FROM path

FUNCTION generatePermutations(nums, used, path, results):
    IF length(path) EQUALS length(nums):
        APPEND copy of path TO results
        RETURN

    FOR i FROM 0 TO length(nums) - 1:
        IF used[i] IS TRUE:
            CONTINUE

        SET used[i] TO TRUE
        APPEND nums[i] TO path
        CALL generatePermutations(nums, used, path, results)
        REMOVE last element FROM path
        SET used[i] TO FALSE`,
    cppCode: `#include <iostream>
#include <vector>

void generateSubsets(const std::vector<int>& nums, int start,
                     std::vector<int>& path,
                     std::vector<std::vector<int>>& results) {
    results.push_back(path);

    for (int i = start; i < static_cast<int>(nums.size()); ++i) {
        path.push_back(nums[i]);
        generateSubsets(nums, i + 1, path, results);
        path.pop_back(); // Undo choice before trying next element.
    }
}

void generatePermutations(const std::vector<int>& nums,
                          std::vector<bool>& used,
                          std::vector<int>& path,
                          std::vector<std::vector<int>>& results) {
    if (path.size() == nums.size()) {
        results.push_back(path);
        return;
    }

    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        if (used[i]) {
            continue;
        }
        used[i] = true;
        path.push_back(nums[i]);
        generatePermutations(nums, used, path, results);
        path.pop_back();
        used[i] = false;
    }
}

void printGroups(const std::vector<std::vector<int>>& groups) {
    for (const auto& group : groups) {
        std::cout << "[";
        for (size_t i = 0; i < group.size(); ++i) {
            std::cout << group[i] << (i + 1 < group.size() ? ", " : "");
        }
        std::cout << "] ";
    }
    std::cout << "\\n";
}

int main() {
    std::vector<int> nums = {1, 2, 3};

    std::vector<int> path;
    std::vector<std::vector<int>> subsets;
    generateSubsets(nums, 0, path, subsets);
    std::cout << "Subsets (" << subsets.size() << "): ";
    printGroups(subsets);

    std::vector<bool> used(nums.size(), false);
    std::vector<std::vector<int>> permutations;
    path.clear();
    generatePermutations(nums, used, path, permutations);
    std::cout << "Permutations (" << permutations.size() << "): ";
    printGroups(permutations);
    return 0;
}`,
    complexity: {
      bestTime: 'O(n * 2^n)',
      averageTime: 'O(n * n!)',
      worstTime: 'O(n * n!)',
      space: 'O(n)',
      explanation:
        'Generating all subsets visits 2^n nodes and copies up to n elements each, costing O(n * 2^n). Generating all permutations produces n! outputs of length n, costing O(n * n!). Auxiliary recursion and path space are O(n), excluding the output arrays.',
    },
    example: {
      input: 'nums = [1, 2, 3]',
      table: {
        headers: ['Task', 'Total Generated', 'Order Produced'],
        rows: [
          ['Subsets', '2^3 = 8', '[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]'],
          ['Permutations', '3! = 6', '[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]'],
        ],
      },
      output: '8 subsets and 6 permutations generated via dynamic path push/pop',
    },
  },
};
