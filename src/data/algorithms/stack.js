export const stackAlgorithms = {
  'balanced-parentheses': {
    id: 'balanced-parentheses',
    name: 'Balanced Parentheses',
    shortDescription:
      'Checks whether every opening bracket is closed by the same type in the proper nested order.',
    difficulty: 'Easy',
    categories: ['stack'],
    versionNote: '',
    introduction: {
      summary:
        'Balanced Parentheses verifies that a string of brackets—such as (), [], and {}—is properly nested and matched. Because the most recently opened bracket must always be the first one closed, a stack naturally models the nesting structure.',
      whatItDoes:
        'Scans the input string from left to right, pushing opening brackets onto a stack and popping whenever a matching closing bracket appears.',
      whenToUse:
        'Use this algorithm when validating source code syntax, arithmetic expressions, HTML/XML tag nesting, or JSON delimiters.',
    },
    pseudocode: `FUNCTION isBalanced(expression):
    create empty stack S
    FOR EACH ch IN expression:
        IF ch is '(', '[', or '{':
            push ch onto S
        ELSE IF ch is ')', ']', or '}':
            IF S is empty:
                RETURN false
            topChar = pop from S
            IF topChar does not match ch:
                RETURN false
    RETURN whether S is empty`,
    cppCode: `#include <iostream>
#include <stack>
#include <string>

using namespace std;

bool isMatching(char openBracket, char closeBracket) {
    return (openBracket == '(' && closeBracket == ')') ||
           (openBracket == '[' && closeBracket == ']') ||
           (openBracket == '{' && closeBracket == '}');
}

bool isBalanced(const string& expression) {
    stack<char> st;

    for (char ch : expression) {
        if (ch == '(' || ch == '[' || ch == '{') {
            st.push(ch);
        } else if (ch == ')' || ch == ']' || ch == '}') {
            if (st.empty()) {
                return false;
            }
            char topChar = st.top();
            st.pop();
            if (!isMatching(topChar, ch)) {
                return false;
            }
        }
    }

    return st.empty();
}

int main() {
    string s1 = "{[()]}";
    string s2 = "([)]";

    cout << s1 << " -> " << (isBalanced(s1) ? "Balanced" : "Not Balanced") << "\\n";
    cout << s2 << " -> " << (isBalanced(s2) ? "Balanced" : "Not Balanced") << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'In the best case, the first character is an unmatched closing bracket and returns immediately. In general, each character is pushed and popped at most once, and the stack stores at most n opening brackets.',
    },
    example: {
      input: 'expression = "{[()]}"',
      table: {
        headers: ['Index', 'Char', 'Action', 'Stack'],
        rows: [
          ['0', '{', 'Push opening bracket', '[{]'],
          ['1', '[', 'Push opening bracket', '[{, []'],
          ['2', '(', 'Push opening bracket', '[{, [, (]'],
          ['3', ')', 'Matches (, pop', '[{, []'],
          ['4', ']', 'Matches [, pop', '[{]'],
          ['5', '}', 'Matches {, pop', '[]'],
        ],
      },
      output: 'true (Balanced — stack is empty at the end)',
    },
  },

  'next-greater-element': {
    id: 'next-greater-element',
    name: 'Next Greater Element',
    shortDescription:
      'Finds the first strictly larger element to the right of every item in an array.',
    difficulty: 'Medium',
    categories: ['stack'],
    versionNote: '',
    introduction: {
      summary:
        'For each element in an array, the Next Greater Element (NGE) is the nearest element to its right that is strictly greater than it, or -1 if none exists. A brute-force nested loop takes O(n²), whereas a monotonic decreasing stack solves the entire array in a single linear pass.',
      whatItDoes:
        'Traverses the array from right to left while keeping candidate future elements on a strictly decreasing stack, popping any value that cannot be greater than the current element.',
      whenToUse:
        'Use this when finding the next warmer day, next higher price, or resolving nearest-right-greater relationships across a sequence.',
    },
    pseudocode: `FUNCTION nextGreaterElement(arr):
    n = length of arr
    create result array of size n filled with -1
    create empty stack S

    FOR i FROM n - 1 DOWN TO 0:
        WHILE S is not empty AND top of S <= arr[i]:
            pop from S
        IF S is not empty:
            result[i] = top of S
        push arr[i] onto S

    RETURN result`,
    cppCode: `#include <iostream>
#include <stack>
#include <vector>

using namespace std;

vector<int> nextGreaterElement(const vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    vector<int> result(n, -1);
    stack<int> st; // Maintains candidates in strictly decreasing order

    for (int i = n - 1; i >= 0; --i) {
        while (!st.empty() && st.top() <= arr[i]) {
            st.pop();
        }
        if (!st.empty()) {
            result[i] = st.top();
        }
        st.push(arr[i]);
    }

    return result;
}

int main() {
    vector<int> arr = {4, 5, 2, 10, 8};
    vector<int> ans = nextGreaterElement(arr);

    cout << "Next Greater Elements: ";
    for (int x : ans) {
        cout << x << " ";
    }
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Every element is pushed onto the stack once and popped at most once, so the total work across all iterations of the while loop is linear. The stack and result array each use O(n) space.',
    },
    example: {
      input: 'arr = [4, 5, 2, 10, 8]',
      table: {
        headers: ['Index', 'Value', 'Popped', 'NGE', 'Stack (bottom→top)'],
        rows: [
          ['4', '8', 'none', '-1', '[8]'],
          ['3', '10', '8', '-1', '[10]'],
          ['2', '2', 'none', '10', '[10, 2]'],
          ['1', '5', '2', '10', '[10, 5]'],
          ['0', '4', 'none', '5', '[10, 5, 4]'],
        ],
      },
      output: '[5, 10, 10, -1, -1]',
    },
  },

  'next-smaller-element': {
    id: 'next-smaller-element',
    name: 'Next Smaller Element',
    shortDescription:
      'Finds the first strictly smaller element to the right of every item in an array.',
    difficulty: 'Medium',
    categories: ['stack'],
    versionNote: '',
    introduction: {
      summary:
        'The Next Smaller Element (NSE) problem locates, for every index, the closest element to its right with a strictly smaller value, outputting -1 if no smaller element exists. By flipping the comparison from Next Greater Element, a strictly increasing stack finds all answers in O(n) time.',
      whatItDoes:
        'Scans the array from right to left and pops any stack elements greater than or equal to the current value so the stack top always holds the nearest smaller right neighbor.',
      whenToUse:
        'Use this in discount pricing problems, histogram boundary calculations, and subarray minimum contribution computations.',
    },
    pseudocode: `FUNCTION nextSmallerElement(arr):
    n = length of arr
    create result array of size n filled with -1
    create empty stack S

    FOR i FROM n - 1 DOWN TO 0:
        WHILE S is not empty AND top of S >= arr[i]:
            pop from S
        IF S is not empty:
            result[i] = top of S
        push arr[i] onto S

    RETURN result`,
    cppCode: `#include <iostream>
#include <stack>
#include <vector>

using namespace std;

vector<int> nextSmallerElement(const vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    vector<int> result(n, -1);
    stack<int> st; // Maintains candidates in strictly increasing order

    for (int i = n - 1; i >= 0; --i) {
        while (!st.empty() && st.top() >= arr[i]) {
            st.pop();
        }
        if (!st.empty()) {
            result[i] = st.top();
        }
        st.push(arr[i]);
    }

    return result;
}

int main() {
    vector<int> arr = {4, 8, 5, 2, 25};
    vector<int> ans = nextSmallerElement(arr);

    cout << "Next Smaller Elements: ";
    for (int x : ans) {
        cout << x << " ";
    }
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Each element enters and leaves the stack at most once, guaranteeing linear runtime regardless of input ordering. Both the stack and output vector require up to O(n) space.',
    },
    example: {
      input: 'arr = [4, 8, 5, 2, 25]',
      table: {
        headers: ['Index', 'Value', 'Popped', 'NSE', 'Stack (bottom→top)'],
        rows: [
          ['4', '25', 'none', '-1', '[25]'],
          ['3', '2', '25', '-1', '[2]'],
          ['2', '5', 'none', '2', '[2, 5]'],
          ['1', '8', 'none', '5', '[2, 5, 8]'],
          ['0', '4', '8, 5', '2', '[2, 4]'],
        ],
      },
      output: '[2, 5, 2, -1, -1]',
    },
  },

  'previous-greater-element': {
    id: 'previous-greater-element',
    name: 'Previous Greater Element',
    shortDescription:
      'Finds the closest strictly larger element to the left of every item in an array.',
    difficulty: 'Medium',
    categories: ['stack'],
    versionNote: '',
    introduction: {
      summary:
        'The Previous Greater Element (PGE) for an index is the nearest element to its left that is strictly greater than it, or -1 if none exists. Scanning left to right with a strictly decreasing stack eliminates candidates that are dominated by a larger, more recent element.',
      whatItDoes:
        'Iterates from left to right, popping elements less than or equal to the current value so the remaining stack top is the closest greater element to the left.',
      whenToUse:
        'Use this for stock span queries, detecting record-breaking readings, or finding left boundaries of peaks in sequences.',
    },
    pseudocode: `FUNCTION previousGreaterElement(arr):
    n = length of arr
    create result array of size n filled with -1
    create empty stack S

    FOR i FROM 0 TO n - 1:
        WHILE S is not empty AND top of S <= arr[i]:
            pop from S
        IF S is not empty:
            result[i] = top of S
        push arr[i] onto S

    RETURN result`,
    cppCode: `#include <iostream>
#include <stack>
#include <vector>

using namespace std;

vector<int> previousGreaterElement(const vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    vector<int> result(n, -1);
    stack<int> st; // Maintains seen elements in strictly decreasing order

    for (int i = 0; i < n; ++i) {
        while (!st.empty() && st.top() <= arr[i]) {
            st.pop();
        }
        if (!st.empty()) {
            result[i] = st.top();
        }
        st.push(arr[i]);
    }

    return result;
}

int main() {
    vector<int> arr = {10, 4, 2, 20, 40, 12, 30};
    vector<int> ans = previousGreaterElement(arr);

    cout << "Previous Greater Elements: ";
    for (int x : ans) {
        cout << x << " ";
    }
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Each element is pushed once and popped at most once during the single left-to-right scan, giving O(n) total operations. A strictly decreasing input fills the stack to size n.',
    },
    example: {
      input: 'arr = [10, 4, 2, 20, 40, 12, 30]',
      table: {
        headers: ['Index', 'Value', 'Popped', 'PGE', 'Stack (bottom→top)'],
        rows: [
          ['0', '10', 'none', '-1', '[10]'],
          ['1', '4', 'none', '10', '[10, 4]'],
          ['2', '2', 'none', '4', '[10, 4, 2]'],
          ['3', '20', '2, 4, 10', '-1', '[20]'],
          ['4', '40', '20', '-1', '[40]'],
          ['5', '12', 'none', '40', '[40, 12]'],
          ['6', '30', '12', '40', '[40, 30]'],
        ],
      },
      output: '[-1, 10, 4, -1, -1, 40, 40]',
    },
  },

  'previous-smaller-element': {
    id: 'previous-smaller-element',
    name: 'Previous Smaller Element',
    shortDescription:
      'Finds the closest strictly smaller element to the left of every item in an array.',
    difficulty: 'Medium',
    categories: ['stack'],
    versionNote: '',
    introduction: {
      summary:
        'The Previous Smaller Element (PSE) identifies the nearest value to the left of each element that is strictly smaller than it, or -1 if no such element exists. Maintaining a strictly increasing stack ensures that any larger earlier element is discarded as soon as a smaller, closer element arrives.',
      whatItDoes:
        'Moves left to right across the array, popping stack values greater than or equal to the current element so the top reveals the nearest smaller element on the left.',
      whenToUse:
        'Use this when determining left extension limits in histogram rectangles, subarray minimums, or dominance-based sequence problems.',
    },
    pseudocode: `FUNCTION previousSmallerElement(arr):
    n = length of arr
    create result array of size n filled with -1
    create empty stack S

    FOR i FROM 0 TO n - 1:
        WHILE S is not empty AND top of S >= arr[i]:
            pop from S
        IF S is not empty:
            result[i] = top of S
        push arr[i] onto S

    RETURN result`,
    cppCode: `#include <iostream>
#include <stack>
#include <vector>

using namespace std;

vector<int> previousSmallerElement(const vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    vector<int> result(n, -1);
    stack<int> st; // Maintains seen elements in strictly increasing order

    for (int i = 0; i < n; ++i) {
        while (!st.empty() && st.top() >= arr[i]) {
            st.pop();
        }
        if (!st.empty()) {
            result[i] = st.top();
        }
        st.push(arr[i]);
    }

    return result;
}

int main() {
    vector<int> arr = {4, 5, 2, 10, 8};
    vector<int> ans = previousSmallerElement(arr);

    cout << "Previous Smaller Elements: ";
    for (int x : ans) {
        cout << x << " ";
    }
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Every item is added once and removed at most once, keeping the amortized cost per element constant and total time O(n). The stack can grow to size n on a strictly increasing array.',
    },
    example: {
      input: 'arr = [4, 5, 2, 10, 8]',
      table: {
        headers: ['Index', 'Value', 'Popped', 'PSE', 'Stack (bottom→top)'],
        rows: [
          ['0', '4', 'none', '-1', '[4]'],
          ['1', '5', 'none', '4', '[4, 5]'],
          ['2', '2', '5, 4', '-1', '[2]'],
          ['3', '10', 'none', '2', '[2, 10]'],
          ['4', '8', '10', '2', '[2, 8]'],
        ],
      },
      output: '[-1, 4, -1, 2, 2]',
    },
  },

  'monotonic-stack': {
    id: 'monotonic-stack',
    name: 'Monotonic Stack',
    shortDescription:
      'A reusable stack template that keeps stored indices in strictly monotonic order by value.',
    difficulty: 'Medium',
    categories: ['stack'],
    versionNote: 'Strictly Decreasing Monotonic Stack Template',
    introduction: {
      summary:
        'A monotonic stack is a stack whose elements remain strictly (or non-strictly) increasing or decreasing from bottom to top. Whenever a new element would violate that ordering invariant, violating entries are popped before pushing the new element—and the moment an item is popped reveals its exact boundary.',
      whatItDoes:
        'Stores array indices so that their referenced values strictly decrease from bottom to top, popping any index whose value is less than or equal to the incoming element.',
      whenToUse:
        'Use this template as the backbone for next/previous greater or smaller queries, stock span, trapping rain water, and largest rectangle in a histogram.',
    },
    pseudocode: `FUNCTION buildStrictlyDecreasingStack(arr):
    n = length of arr
    create empty stack S of indices

    FOR i FROM 0 TO n - 1:
        WHILE S is not empty AND arr[top of S] <= arr[i]:
            poppedIndex = pop from S
            // poppedIndex is dominated by i; handle boundary logic here
        push i onto S

    RETURN S`,
    cppCode: `#include <iostream>
#include <stack>
#include <vector>

using namespace std;

// Returns remaining indices whose values are strictly decreasing bottom->top.
vector<int> buildStrictlyDecreasingStack(const vector<int>& arr) {
    stack<int> st; // Stores indices; arr[st] is strictly decreasing bottom->top
    int n = static_cast<int>(arr.size());

    for (int i = 0; i < n; ++i) {
        while (!st.empty() && arr[st.top()] <= arr[i]) {
            int poppedIndex = st.top();
            st.pop();
            // arr[i] is the first element to the right that is >= arr[poppedIndex]
            (void)poppedIndex;
        }
        st.push(i);
    }

    vector<int> remaining;
    while (!st.empty()) {
        remaining.push_back(st.top());
        st.pop();
    }
    // Reverse to show bottom->top order
    for (size_t l = 0, r = remaining.size(); l + 1 < r; ++l, --r) {
        swap(remaining[l], remaining[r - 1]);
    }
    return remaining;
}

int main() {
    vector<int> arr = {3, 1, 4, 1, 5, 9, 2};
    vector<int> idx = buildStrictlyDecreasingStack(arr);

    cout << "Remaining indices (bottom->top): ";
    for (int i : idx) cout << i << "(" << arr[i] << ") ";
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Although there is a nested while loop, each index is pushed onto the stack once and popped at most once, resulting in O(n) total operations. At most n indices reside on the stack simultaneously.',
    },
    example: {
      input: 'arr = [3, 1, 4, 1, 5, 9, 2]',
      table: {
        headers: ['Index', 'Value', 'Popped Indices', 'Stack Indices', 'Stack Values'],
        rows: [
          ['0', '3', 'none', '[0]', '[3]'],
          ['1', '1', 'none', '[0, 1]', '[3, 1]'],
          ['2', '4', '1, 0', '[2]', '[4]'],
          ['3', '1', 'none', '[2, 3]', '[4, 1]'],
          ['4', '5', '3, 2', '[4]', '[5]'],
          ['5', '9', '4', '[5]', '[9]'],
          ['6', '2', 'none', '[5, 6]', '[9, 2]'],
        ],
      },
      output: 'Remaining stack indices: [5, 6] (values: [9, 2])',
    },
  },

  'stock-span': {
    id: 'stock-span',
    name: 'Stock Span Problem',
    shortDescription:
      'Computes the number of consecutive days up to today where the stock price was less than or equal to today.',
    difficulty: 'Medium',
    categories: ['stack'],
    versionNote: '',
    introduction: {
      summary:
        'The Stock Span problem reports, for each day, the longest streak of consecutive days ending on that day with prices less than or equal to the current day’s price. This is directly solved by finding the Previous Greater Element index for each day.',
      whatItDoes:
        'Maintains a stack of day indices with strictly decreasing prices; popping all days with lower or equal prices exposes the nearest earlier day with a strictly higher price.',
      whenToUse:
        'Use this in financial time-series analysis, streak tracking, or any online query asking how far back a current value remains a maximum.',
    },
    pseudocode: `FUNCTION calculateStockSpan(prices):
    n = length of prices
    create span array of size n
    create empty stack S of day indices

    FOR i FROM 0 TO n - 1:
        WHILE S is not empty AND prices[top of S] <= prices[i]:
            pop from S
        IF S is empty:
            span[i] = i + 1
        ELSE:
            span[i] = i - top of S
        push i onto S

    RETURN span`,
    cppCode: `#include <iostream>
#include <stack>
#include <vector>

using namespace std;

vector<int> calculateStockSpan(const vector<int>& prices) {
    int n = static_cast<int>(prices.size());
    vector<int> span(n, 0);
    stack<int> st; // Stores day indices with strictly decreasing prices

    for (int i = 0; i < n; ++i) {
        while (!st.empty() && prices[st.top()] <= prices[i]) {
            st.pop();
        }
        span[i] = st.empty() ? (i + 1) : (i - st.top());
        st.push(i);
    }

    return span;
}

int main() {
    vector<int> prices = {100, 80, 60, 70, 60, 75, 85};
    vector<int> spans = calculateStockSpan(prices);

    cout << "Stock Spans: ";
    for (int s : spans) {
        cout << s << " ";
    }
    cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Each day index is pushed once and popped at most once over the entire run, making the algorithm strictly linear in time. The stack and output span array each require O(n) memory.',
    },
    example: {
      input: 'prices = [100, 80, 60, 70, 60, 75, 85]',
      table: {
        headers: ['Day', 'Price', 'Popped', 'Prev Greater Day', 'Span', 'Stack (day:price)'],
        rows: [
          ['0', '100', 'none', 'none', '1', '[0:100]'],
          ['1', '80', 'none', '0', '1', '[0:100, 1:80]'],
          ['2', '60', 'none', '1', '1', '[0:100, 1:80, 2:60]'],
          ['3', '70', '2', '1', '2', '[0:100, 1:80, 3:70]'],
          ['4', '60', 'none', '3', '1', '[0:100, 1:80, 3:70, 4:60]'],
          ['5', '75', '4, 3', '1', '4', '[0:100, 1:80, 5:75]'],
          ['6', '85', '5, 1', '0', '6', '[0:100, 6:85]'],
        ],
      },
      output: '[1, 1, 1, 2, 1, 4, 6]',
    },
  },

  'largest-rectangle-histogram': {
    id: 'largest-rectangle-histogram',
    name: 'Largest Rectangle in Histogram',
    shortDescription:
      'Finds the maximum rectangular area that can be formed inside a histogram of bar heights.',
    difficulty: 'Hard',
    categories: ['stack'],
    versionNote: '',
    introduction: {
      summary:
        'Given an array of bar heights of unit width, the Largest Rectangle in Histogram problem asks for the biggest contiguous rectangle that fits under the bars. Every maximal rectangle is limited in height by some bar, stretching between its previous smaller and next smaller bars.',
      whatItDoes:
        'Maintains a monotonic increasing stack of bar indices; whenever a shorter bar (or a trailing height-0 sentinel) arrives, each popped bar computes the exact width it can span as the limiting height.',
      whenToUse:
        'Use this for histogram area optimization and as the core subroutine for finding the maximal rectangle of 1s in a binary matrix.',
    },
    pseudocode: `FUNCTION largestRectangleArea(heights):
    n = length of heights
    maxArea = 0
    create empty stack S of bar indices

    FOR i FROM 0 TO n:
        currentHeight = 0 IF i == n ELSE heights[i]
        WHILE S is not empty AND heights[top of S] > currentHeight:
            barHeight = heights[pop from S]
            IF S is empty:
                width = i
            ELSE:
                width = i - top of S - 1
            maxArea = maximum of maxArea and (barHeight * width)
        push i onto S

    RETURN maxArea`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <stack>
#include <vector>

using namespace std;

int largestRectangleArea(const vector<int>& heights) {
    int n = static_cast<int>(heights.size());
    stack<int> st; // Indices of bars in non-decreasing height order
    int maxArea = 0;

    // Loop up to n to flush remaining bars with a virtual height of 0
    for (int i = 0; i <= n; ++i) {
        int currentHeight = (i == n) ? 0 : heights[i];

        while (!st.empty() && heights[st.top()] > currentHeight) {
            int barHeight = heights[st.top()];
            st.pop();
            int width = st.empty() ? i : (i - st.top() - 1);
            maxArea = max(maxArea, barHeight * width);
        }

        st.push(i);
    }

    return maxArea;
}

int main() {
    vector<int> heights = {2, 1, 5, 6, 2, 3};
    cout << "Largest Rectangle Area: " << largestRectangleArea(heights) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Each bar index (plus the virtual sentinel) is pushed and popped exactly once, giving a single-pass O(n) solution. The stack holds at most n indices in the worst case.',
    },
    example: {
      input: 'heights = [2, 1, 5, 6, 2, 3]',
      table: {
        headers: ['i', 'currH', 'Popped (h × w = area)', 'Max Area', 'Stack Indices'],
        rows: [
          ['0', '2', 'none', '0', '[0]'],
          ['1', '1', '0 (2×1 = 2)', '2', '[1]'],
          ['2', '5', 'none', '2', '[1, 2]'],
          ['3', '6', 'none', '2', '[1, 2, 3]'],
          ['4', '2', '3 (6×1 = 6), 2 (5×2 = 10)', '10', '[1, 4]'],
          ['5', '3', 'none', '10', '[1, 4, 5]'],
          ['6', '0 (sentinel)', '5 (3×1 = 3), 4 (2×4 = 8), 1 (1×6 = 6)', '10', '[6]'],
        ],
      },
      output: '10 (bars at indices 2 and 3, height 5 × width 2)',
    },
  },

  'infix-to-postfix': {
    id: 'infix-to-postfix',
    name: 'Infix to Postfix Conversion',
    shortDescription:
      'Converts a standard infix arithmetic expression into Reverse Polish (postfix) notation using the Shunting Yard algorithm.',
    difficulty: 'Medium',
    categories: ['stack'],
    versionNote: '',
    introduction: {
      summary:
        'Infix expressions place operators between operands and rely on parentheses and precedence rules, making them harder for computers to evaluate directly. Postfix notation places each operator after its operands, removing all ambiguity and eliminating the need for parentheses.',
      whatItDoes:
        'Streams operands straight to the output while holding operators and opening parentheses on a stack, emitting higher-precedence (or equal-precedence left-associative) operators before pushing a new one.',
      whenToUse:
        'Use this in compilers, expression parsers, and calculators before evaluating expressions or building syntax trees.',
    },
    pseudocode: `FUNCTION precedence(op):
    IF op is '^': RETURN 3
    IF op is '*' or '/': RETURN 2
    IF op is '+' or '-': RETURN 1
    RETURN 0

FUNCTION infixToPostfix(expression):
    create empty output string
    create empty stack S

    FOR EACH ch IN expression:
        IF ch is whitespace:
            continue
        ELSE IF ch is alphanumeric operand:
            append ch to output
        ELSE IF ch is '(':
            push ch onto S
        ELSE IF ch is ')':
            WHILE S is not empty AND top of S != '(':
                append pop from S to output
            IF S is not empty:
                pop '(' from S
        ELSE (ch is an operator):
            WHILE S is not empty AND top of S != '(' AND
                  (precedence(top of S) > precedence(ch) OR
                   (precedence(top of S) == precedence(ch) AND ch != '^')):
                append pop from S to output
            push ch onto S

    WHILE S is not empty:
        append pop from S to output

    RETURN output`,
    cppCode: `#include <cctype>
#include <iostream>
#include <stack>
#include <string>

using namespace std;

int precedence(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

bool isRightAssociative(char op) {
    return op == '^';
}

string infixToPostfix(const string& expression) {
    string output;
    stack<char> st;

    for (char ch : expression) {
        if (isspace(static_cast<unsigned char>(ch))) {
            continue;
        }
        if (isalnum(static_cast<unsigned char>(ch))) {
            output.push_back(ch);
        } else if (ch == '(') {
            st.push(ch);
        } else if (ch == ')') {
            while (!st.empty() && st.top() != '(') {
                output.push_back(st.top());
                st.pop();
            }
            if (!st.empty()) {
                st.pop(); // Discard '('
            }
        } else {
            while (!st.empty() && st.top() != '(' &&
                   (precedence(st.top()) > precedence(ch) ||
                    (precedence(st.top()) == precedence(ch) && !isRightAssociative(ch)))) {
                output.push_back(st.top());
                st.pop();
            }
            st.push(ch);
        }
    }

    while (!st.empty()) {
        output.push_back(st.top());
        st.pop();
    }

    return output;
}

int main() {
    string expr = "A+B*(C^D-E)";
    cout << "Infix:   " << expr << "\\n";
    cout << "Postfix: " << infixToPostfix(expr) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Each character is processed once, and every operator or parenthesis is pushed and popped from the stack at most once. The stack and output string each take O(n) space.',
    },
    example: {
      input: 'expression = "A+B*(C^D-E)"',
      table: {
        headers: ['Char', 'Action', 'Stack', 'Output'],
        rows: [
          ['A', 'Emit operand', '[]', 'A'],
          ['+', 'Push operator', '[+]', 'A'],
          ['B', 'Emit operand', '[+]', 'AB'],
          ['*', 'Higher than +, push', '[+, *]', 'AB'],
          ['(', 'Push left paren', '[+, *, (]', 'AB'],
          ['C', 'Emit operand', '[+, *, (]', 'ABC'],
          ['^', 'Push operator', '[+, *, (, ^]', 'ABC'],
          ['D', 'Emit operand', '[+, *, (, ^]', 'ABCD'],
          ['-', 'Pop ^, push -', '[+, *, (, -]', 'ABCD^'],
          ['E', 'Emit operand', '[+, *, (, -]', 'ABCD^E'],
          [')', 'Pop -, discard (', '[+, *]', 'ABCD^E-'],
          ['END', 'Pop *, pop +', '[]', 'ABCD^E-*+'],
        ],
      },
      output: '"ABCD^E-*+"',
    },
  },

  'postfix-evaluation': {
    id: 'postfix-evaluation',
    name: 'Postfix Evaluation',
    shortDescription:
      'Evaluates a space-separated Reverse Polish (postfix) arithmetic expression in a single linear pass.',
    difficulty: 'Easy',
    categories: ['stack'],
    versionNote: '',
    introduction: {
      summary:
        'Postfix (Reverse Polish) notation eliminates parentheses and operator precedence rules because every operator immediately applies to the two most recent operands. Evaluating it requires only a single stack of intermediate integer results.',
      whatItDoes:
        'Reads tokens left to right, pushing numbers onto a stack and popping the top two numbers whenever an operator appears to push back their computed result.',
      whenToUse:
        'Use this in stack-based virtual machines, calculators, and compilers evaluating converted arithmetic expressions.',
    },
    pseudocode: `FUNCTION evaluatePostfix(tokens):
    create empty stack S of numbers

    FOR EACH token IN tokens:
        IF token is a number:
            push numeric value of token onto S
        ELSE (token is '+', '-', '*', or '/'):
            rightOperand = pop from S
            leftOperand = pop from S
            result = apply operator token to (leftOperand, rightOperand)
            push result onto S

    RETURN pop from S`,
    cppCode: `#include <iostream>
#include <sstream>
#include <stack>
#include <stdexcept>
#include <string>

using namespace std;

long long applyOp(long long left, long long right, const string& op) {
    if (op == "+") return left + right;
    if (op == "-") return left - right;
    if (op == "*") return left * right;
    if (op == "/") {
        if (right == 0) {
            throw runtime_error("Division by zero");
        }
        return left / right;
    }
    throw runtime_error("Unsupported operator: " + op);
}

long long evaluatePostfix(const string& expression) {
    stringstream ss(expression);
    string token;
    stack<long long> st;

    while (ss >> token) {
        if (token == "+" || token == "-" || token == "*" || token == "/") {
            if (st.size() < 2) {
                throw runtime_error("Invalid postfix expression");
            }
            long long right = st.top(); st.pop();
            long long left = st.top(); st.pop();
            st.push(applyOp(left, right, token));
        } else {
            st.push(stoll(token));
        }
    }

    if (st.size() != 1) {
        throw runtime_error("Invalid postfix expression");
    }
    return st.top();
}

int main() {
    string expr = "5 3 2 * + 8 4 / -";
    cout << "Postfix: " << expr << "\\n";
    cout << "Result:  " << evaluatePostfix(expr) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Each token is visited once and causes either one push or two pops followed by one push, keeping total time O(n). The operand stack holds at most about n/2 values in valid expressions.',
    },
    example: {
      input: 'expression = "5 3 2 * + 8 4 / -"',
      table: {
        headers: ['Token', 'Action', 'Stack (bottom→top)'],
        rows: [
          ['5', 'Push 5', '[5]'],
          ['3', 'Push 3', '[5, 3]'],
          ['2', 'Push 2', '[5, 3, 2]'],
          ['*', 'Pop 2, 3 → push 3 × 2 = 6', '[5, 6]'],
          ['+', 'Pop 6, 5 → push 5 + 6 = 11', '[11]'],
          ['8', 'Push 8', '[11, 8]'],
          ['4', 'Push 4', '[11, 8, 4]'],
          ['/', 'Pop 4, 8 → push 8 / 4 = 2', '[11, 2]'],
          ['-', 'Pop 2, 11 → push 11 - 2 = 9', '[9]'],
        ],
      },
      output: '9',
    },
  },

  'min-stack': {
    id: 'min-stack',
    name: 'Min Stack',
    shortDescription:
      'A stack data structure supporting push, pop, top, and getMin all in constant O(1) time.',
    difficulty: 'Medium',
    categories: ['stack'],
    versionNote: 'Auxiliary Min Stack Version',
    introduction: {
      summary:
        'A standard stack cannot report its minimum element without scanning all items in O(n) time. By pairing the main stack with a small auxiliary stack that tracks running minimums (including duplicates), every query stays strictly O(1).',
      whatItDoes:
        'Pushes a value to the auxiliary min stack whenever it is less than or equal to the current minimum, and pops from it whenever that exact minimum is removed from the main stack.',
      whenToUse:
        'Use this when you need LIFO storage alongside instant minimum queries, such as backtracking state tracking or undoable sliding calculations.',
    },
    pseudocode: `DATA STRUCTURE MinStack:
    mainStack = empty stack
    minStack = empty stack

    METHOD push(value):
        push value onto mainStack
        IF minStack is empty OR value <= top of minStack:
            push value onto minStack

    METHOD pop():
        IF mainStack is empty:
            RETURN
        removed = pop from mainStack
        IF removed == top of minStack:
            pop from minStack

    METHOD top():
        RETURN top of mainStack

    METHOD getMin():
        RETURN top of minStack`,
    cppCode: `#include <iostream>
#include <stack>
#include <stdexcept>

using namespace std;

class MinStack {
private:
    stack<int> mainStack;
    stack<int> minStack;

public:
    void push(int val) {
        mainStack.push(val);
        // Use <= so duplicate minimums are tracked accurately
        if (minStack.empty() || val <= minStack.top()) {
            minStack.push(val);
        }
    }

    void pop() {
        if (mainStack.empty()) {
            throw runtime_error("Stack is empty");
        }
        int removed = mainStack.top();
        mainStack.pop();
        if (removed == minStack.top()) {
            minStack.pop();
        }
    }

    int top() const {
        if (mainStack.empty()) {
            throw runtime_error("Stack is empty");
        }
        return mainStack.top();
    }

    int getMin() const {
        if (minStack.empty()) {
            throw runtime_error("Stack is empty");
        }
        return minStack.top();
    }
};

int main() {
    MinStack ms;
    ms.push(5);
    ms.push(3);
    ms.push(7);
    ms.push(3);
    cout << "Min: " << ms.getMin() << "\\n"; // 3
    ms.pop();
    cout << "Min after popping 3: " << ms.getMin() << "\\n"; // 3
    ms.pop();
    ms.pop();
    cout << "Min after popping 7 and 3: " << ms.getMin() << "\\n"; // 5
    return 0;
}`,
    complexity: {
      bestTime: 'O(1)',
      averageTime: 'O(1)',
      worstTime: 'O(1)',
      space: 'O(n)',
      explanation:
        'Every push, pop, top, and getMin operation performs only constant-time stack operations. In the worst case (non-increasing input), the auxiliary min stack stores all n elements alongside the main stack.',
    },
    example: {
      input: 'push(5), push(3), push(7), push(3), getMin(), pop(), getMin(), pop(), pop(), getMin()',
      table: {
        headers: ['Operation', 'Main Stack', 'Min Stack', 'Return'],
        rows: [
          ['push(5)', '[5]', '[5]', '—'],
          ['push(3)', '[5, 3]', '[5, 3]', '—'],
          ['push(7)', '[5, 3, 7]', '[5, 3]', '—'],
          ['push(3)', '[5, 3, 7, 3]', '[5, 3, 3]', '—'],
          ['getMin()', '[5, 3, 7, 3]', '[5, 3, 3]', '3'],
          ['pop()', '[5, 3, 7]', '[5, 3]', '—'],
          ['getMin()', '[5, 3, 7]', '[5, 3]', '3'],
          ['pop()', '[5, 3]', '[5, 3]', '—'],
          ['pop()', '[5]', '[5]', '—'],
          ['getMin()', '[5]', '[5]', '5'],
        ],
      },
      output: 'getMin() results: 3, 3, 5',
    },
  },
};
