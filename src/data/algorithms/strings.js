export const stringsAlgorithms = {
  'naive-pattern-matching': {
    id: 'naive-pattern-matching',
    name: 'Naive Pattern Matching',
    shortDescription: 'Slides the pattern across the text one position at a time to check for matches.',
    difficulty: 'Easy',
    categories: ['strings'],
    versionNote: '',
    introduction: {
      summary:
        'Naive pattern matching is the simplest string-searching algorithm. It aligns the start of the pattern with every valid starting index in the text and compares characters one by one from left to right. Whenever all characters match, it records that starting index.',
      whatItDoes:
        'Finds all starting indices where a pattern string appears as a contiguous substring inside a text string.',
      whenToUse:
        'Use it for very short texts or patterns, quick prototyping, or when simplicity matters more than worst-case speed.',
    },
    pseudocode: `FUNCTION NaivePatternMatch(text, pattern):
    n = LENGTH(text)
    m = LENGTH(pattern)
    matches = EMPTY LIST

    IF m == 0 OR m > n:
        RETURN matches

    FOR i FROM 0 TO n - m:
        j = 0
        WHILE j < m AND text[i + j] == pattern[j]:
            j = j + 1

        IF j == m:
            APPEND i TO matches

    RETURN matches`,
    cppCode: `#include <iostream>
#include <string>
#include <vector>

std::vector<int> naivePatternMatch(const std::string& text, const std::string& pattern) {
    int n = static_cast<int>(text.size());
    int m = static_cast<int>(pattern.size());
    std::vector<int> matches;

    if (m == 0 || m > n) {
        return matches;
    }

    // Try every valid starting index in text
    for (int i = 0; i <= n - m; ++i) {
        int j = 0;
        while (j < m && text[i + j] == pattern[j]) {
            ++j;
        }
        if (j == m) {
            matches.push_back(i);
        }
    }

    return matches;
}

int main() {
    std::string text = "ABABABC";
    std::string pattern = "ABABC";

    std::vector<int> matches = naivePatternMatch(text, pattern);

    std::cout << "Matches found at indices: ";
    for (size_t i = 0; i < matches.size(); ++i) {
        if (i > 0) std::cout << ", ";
        std::cout << matches[i];
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n + m)',
      worstTime: 'O(n · m)',
      space: 'O(1)',
      explanation:
        'In the best case the first character mismatches at every shift, giving O(n) comparisons. On repetitive strings like "AAAAAAB" and "AAAB", nearly every alignment checks almost all m characters before failing, yielding O(n · m). Only loop variables are needed beyond the output list.',
    },
    example: {
      input: 'text = "ABABABC", pattern = "ABABC"',
      table: {
        headers: ['Shift i', 'Window', 'Comparison', 'Result'],
        rows: [
          ['0', 'ABABA', 'Matches "ABAB", fails at j=4 (A != C)', 'No match'],
          ['1', 'BABAB', 'Fails at j=0 (B != A)', 'No match'],
          ['2', 'ABABC', 'All 5 characters match', 'Match at 2'],
        ],
      },
      output: '[2]',
    },
  },

  'kmp-algorithm': {
    id: 'kmp-algorithm',
    name: 'KMP Algorithm',
    shortDescription: 'Uses a prefix-function table (LPS) to search for a pattern in linear time without backtracking.',
    difficulty: 'Hard',
    categories: ['strings'],
    versionNote: '',
    introduction: {
      summary:
        'The Knuth-Morris-Pratt (KMP) algorithm avoids re-checking characters in the text that have already matched. It preprocesses the pattern into an LPS (Longest Proper Prefix which is also a Suffix) array so that on a mismatch, the pattern jumps forward to the longest reusable prefix.',
      whatItDoes:
        'Finds every occurrence of a pattern inside a text while moving the text index strictly forward in guaranteed linear time.',
      whenToUse:
        'Use KMP when searching for a single pattern in large or highly repetitive texts where naive matching degrades to O(n · m).',
    },
    pseudocode: `FUNCTION BuildLPS(pattern):
    m = LENGTH(pattern)
    lps = ARRAY of size m filled with 0
    length = 0
    i = 1

    WHILE i < m:
        IF pattern[i] == pattern[length]:
            length = length + 1
            lps[i] = length
            i = i + 1
        ELSE IF length > 0:
            length = lps[length - 1]
        ELSE:
            lps[i] = 0
            i = i + 1

    RETURN lps

FUNCTION KMPSearch(text, pattern):
    n = LENGTH(text)
    m = LENGTH(pattern)
    matches = EMPTY LIST

    IF m == 0 OR m > n:
        RETURN matches

    lps = BuildLPS(pattern)
    i = 0
    j = 0

    WHILE i < n:
        IF text[i] == pattern[j]:
            i = i + 1
            j = j + 1
            IF j == m:
                APPEND (i - m) TO matches
                j = lps[j - 1]
        ELSE IF j > 0:
            j = lps[j - 1]
        ELSE:
            i = i + 1

    RETURN matches`,
    cppCode: `#include <iostream>
#include <string>
#include <vector>

std::vector<int> buildLPS(const std::string& pattern) {
    int m = static_cast<int>(pattern.size());
    std::vector<int> lps(m, 0);
    int length = 0;
    int i = 1;

    while (i < m) {
        if (pattern[i] == pattern[length]) {
            ++length;
            lps[i] = length;
            ++i;
        } else if (length > 0) {
            // Fall back to the previous longest prefix-suffix
            length = lps[length - 1];
        } else {
            lps[i] = 0;
            ++i;
        }
    }

    return lps;
}

std::vector<int> kmpSearch(const std::string& text, const std::string& pattern) {
    int n = static_cast<int>(text.size());
    int m = static_cast<int>(pattern.size());
    std::vector<int> matches;

    if (m == 0 || m > n) {
        return matches;
    }

    std::vector<int> lps = buildLPS(pattern);
    int i = 0; // index in text
    int j = 0; // index in pattern

    while (i < n) {
        if (text[i] == pattern[j]) {
            ++i;
            ++j;
            if (j == m) {
                matches.push_back(i - m);
                j = lps[j - 1];
            }
        } else if (j > 0) {
            j = lps[j - 1];
        } else {
            ++i;
        }
    }

    return matches;
}

int main() {
    std::string text = "ABABABC";
    std::string pattern = "ABABC";

    std::vector<int> matches = kmpSearch(text, pattern);

    std::cout << "Matches found at indices: ";
    for (size_t i = 0; i < matches.size(); ++i) {
        if (i > 0) std::cout << ", ";
        std::cout << matches[i];
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n + m)',
      averageTime: 'O(n + m)',
      worstTime: 'O(n + m)',
      space: 'O(m)',
      explanation:
        'Building the LPS array takes O(m) time because i advances at most m times and length decreases at most as many times as it increases. The search phase takes O(n) time by the same potential argument, and only the LPS array of size m is stored.',
    },
    example: {
      input: 'text = "ABABABC", pattern = "ABABC" (LPS = [0, 0, 1, 2, 0])',
      table: {
        headers: ['Step', 'i (text)', 'j (pattern)', 'Comparison / Action'],
        rows: [
          ['1', '0..3', '0..3', 'Match "ABAB"; advance to i=4, j=4'],
          ['2', '4 (A)', '4 (C)', 'Mismatch; jump j = lps[3] = 2'],
          ['3', '4 (A)', '2 (A)', 'Match; advance to i=5, j=3'],
          ['4', '5 (B)', '3 (B)', 'Match; advance to i=6, j=4'],
          ['5', '6 (C)', '4 (C)', 'Match; j==5 -> record 7 - 5 = 2, j = lps[4] = 0'],
        ],
      },
      output: '[2]',
    },
  },

  'z-algorithm': {
    id: 'z-algorithm',
    name: 'Z-Algorithm',
    shortDescription: 'Computes the Z-array of prefix match lengths to locate patterns in linear time.',
    difficulty: 'Hard',
    categories: ['strings'],
    versionNote: '',
    introduction: {
      summary:
        'For any string S, the Z-array stores at index i the length of the longest substring starting at i that matches a prefix of S. By maintaining a sliding Z-box [L, R] representing the rightmost matched prefix segment, the Z-algorithm reuses previous comparisons to compute the entire array in linear time.',
      whatItDoes:
        'Computes prefix match lengths at every position and finds all occurrences of a pattern by running on pattern + sentinel + text.',
      whenToUse:
        'Use the Z-algorithm for linear-time pattern matching, finding string periods, or solving prefix-comparison problems cleanly without an LPS fallback loop.',
    },
    pseudocode: `FUNCTION ComputeZ(s):
    n = LENGTH(s)
    z = ARRAY of size n filled with 0
    left = 0
    right = 0

    FOR i FROM 1 TO n - 1:
        IF i <= right:
            z[i] = MIN(right - i + 1, z[i - left])

        WHILE i + z[i] < n AND s[z[i]] == s[i + z[i]]:
            z[i] = z[i] + 1

        IF i + z[i] - 1 > right:
            left = i
            right = i + z[i] - 1

    RETURN z

FUNCTION ZSearch(text, pattern):
    IF LENGTH(pattern) == 0:
        RETURN EMPTY LIST

    combined = pattern + "#" + text
    z = ComputeZ(combined)
    m = LENGTH(pattern)
    matches = EMPTY LIST

    FOR i FROM m + 1 TO LENGTH(combined) - 1:
        IF z[i] == m:
            APPEND (i - m - 1) TO matches

    RETURN matches`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

std::vector<int> computeZ(const std::string& s) {
    int n = static_cast<int>(s.size());
    std::vector<int> z(n, 0);
    int left = 0;
    int right = 0;

    for (int i = 1; i < n; ++i) {
        if (i <= right) {
            // Reuse previously computed Z-value inside the active Z-box
            z[i] = std::min(right - i + 1, z[i - left]);
        }

        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) {
            ++z[i];
        }

        if (i + z[i] - 1 > right) {
            left = i;
            right = i + z[i] - 1;
        }
    }

    return z;
}

std::vector<int> zSearch(const std::string& text, const std::string& pattern) {
    std::vector<int> matches;
    if (pattern.empty()) {
        return matches;
    }

    // Use a sentinel character not present in pattern or text
    std::string combined = pattern + '\\x01' + text;
    std::vector<int> z = computeZ(combined);
    int m = static_cast<int>(pattern.size());

    for (int i = m + 1; i < static_cast<int>(combined.size()); ++i) {
        if (z[i] == m) {
            matches.push_back(i - m - 1);
        }
    }

    return matches;
}

int main() {
    std::string text = "ABACABA";
    std::string pattern = "ABA";

    std::vector<int> matches = zSearch(text, pattern);

    std::cout << "Matches found at indices: ";
    for (size_t i = 0; i < matches.size(); ++i) {
        if (i > 0) std::cout << ", ";
        std::cout << matches[i];
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n + m)',
      averageTime: 'O(n + m)',
      worstTime: 'O(n + m)',
      space: 'O(n + m)',
      explanation:
        'Each successful character comparison inside the while loop advances the right boundary R of the Z-box, which can move right at most n + m + 1 times total. Storing the combined string and its Z-array requires O(n + m) extra space.',
    },
    example: {
      input: 'text = "ABACABA", pattern = "ABA" -> combined = "ABA$ABACABA"',
      table: {
        headers: ['Index i', 'Char', 'Z[i]', 'Z-box [L, R]', 'Note'],
        rows: [
          ['0', 'A', '0', '[0, 0]', 'Prefix origin'],
          ['1', 'B', '0', '[0, 0]', 'B != A'],
          ['2', 'A', '1', '[2, 2]', 'Matches "A"'],
          ['3', '$', '0', '[2, 2]', 'Sentinel'],
          ['4', 'A', '3', '[4, 6]', 'Z[4]==3 -> match at text index 0'],
          ['5', 'B', '0', '[4, 6]', 'Reused Z[1]=0'],
          ['6', 'A', '1', '[4, 6]', 'Reused min(1, Z[2])=1'],
          ['7', 'C', '0', '[4, 6]', 'C != A'],
          ['8', 'A', '3', '[8, 10]', 'Z[8]==3 -> match at text index 4'],
          ['9', 'B', '0', '[8, 10]', 'Reused Z[1]=0'],
          ['10', 'A', '1', '[8, 10]', 'Reused min(1, Z[2])=1'],
        ],
      },
      output: '[0, 4]',
    },
  },

  'rabin-karp': {
    id: 'rabin-karp',
    name: 'Rabin-Karp Algorithm',
    shortDescription: 'Uses a rolling hash to filter pattern positions quickly before verifying matches.',
    difficulty: 'Medium',
    categories: ['strings'],
    versionNote: '',
    introduction: {
      summary:
        'Rabin-Karp converts the pattern and each length-m window of the text into numeric hashes using a polynomial rolling hash. As the window slides one character right, the hash updates in O(1) time by removing the outgoing character and adding the incoming one. Characters are compared directly only when two hashes match.',
      whatItDoes:
        'Finds all occurrences of a pattern in a text by comparing rolling hash values and verifying hits to rule out hash collisions.',
      whenToUse:
        'Use Rabin-Karp when searching for multiple patterns of the same length simultaneously, detecting plagiarism, or matching 2D patterns.',
    },
    pseudocode: `FUNCTION RabinKarp(text, pattern):
    n = LENGTH(text)
    m = LENGTH(pattern)
    matches = EMPTY LIST
    IF m == 0 OR m > n:
        RETURN matches

    base = 256
    mod = 101
    highPower = 1
    FOR i FROM 0 TO m - 2:
        highPower = (highPower * base) MOD mod

    patternHash = 0
    windowHash = 0
    FOR i FROM 0 TO m - 1:
        patternHash = (base * patternHash + CODE(pattern[i])) MOD mod
        windowHash = (base * windowHash + CODE(text[i])) MOD mod

    FOR i FROM 0 TO n - m:
        IF patternHash == windowHash:
            IF text[i .. i + m - 1] == pattern:
                APPEND i TO matches

        IF i < n - m:
            windowHash = (base * (windowHash - CODE(text[i]) * highPower) + CODE(text[i + m])) MOD mod
            IF windowHash < 0:
                windowHash = windowHash + mod

    RETURN matches`,
    cppCode: `#include <iostream>
#include <string>
#include <vector>

std::vector<int> rabinKarp(const std::string& text, const std::string& pattern) {
    int n = static_cast<int>(text.size());
    int m = static_cast<int>(pattern.size());
    std::vector<int> matches;

    if (m == 0 || m > n) {
        return matches;
    }

    const int base = 256;
    const int mod = 101;

    int highPower = 1; // base^(m-1) % mod
    for (int i = 0; i < m - 1; ++i) {
        highPower = (highPower * base) % mod;
    }

    int patternHash = 0;
    int windowHash = 0;
    for (int i = 0; i < m; ++i) {
        patternHash = (base * patternHash + static_cast<unsigned char>(pattern[i])) % mod;
        windowHash = (base * windowHash + static_cast<unsigned char>(text[i])) % mod;
    }

    for (int i = 0; i <= n - m; ++i) {
        // Verify characters only when hashes agree
        if (patternHash == windowHash) {
            bool equal = true;
            for (int j = 0; j < m; ++j) {
                if (text[i + j] != pattern[j]) {
                    equal = false;
                    break;
                }
            }
            if (equal) {
                matches.push_back(i);
            }
        }

        // Roll the hash to the next window in O(1)
        if (i < n - m) {
            windowHash = (base * (windowHash - static_cast<unsigned char>(text[i]) * highPower)
                          + static_cast<unsigned char>(text[i + m])) % mod;
            if (windowHash < 0) {
                windowHash += mod;
            }
        }
    }

    return matches;
}

int main() {
    std::string text = "ABACABA";
    std::string pattern = "ABA";

    std::vector<int> matches = rabinKarp(text, pattern);

    std::cout << "Matches found at indices: ";
    for (size_t i = 0; i < matches.size(); ++i) {
        if (i > 0) std::cout << ", ";
        std::cout << matches[i];
    }
    std::cout << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n + m)',
      averageTime: 'O(n + m)',
      worstTime: 'O(n · m)',
      space: 'O(1)',
      explanation:
        'With a good modulus, spurious hash collisions are rare, so rolling the hash across n - m + 1 windows takes O(n + m) time on average. In the worst case, every window collides with the pattern hash and triggers an O(m) verification, giving O(n · m).',
    },
    example: {
      input: 'text = "ABACABA", pattern = "ABA" (base = 256, mod = 101, patternHash = 57)',
      table: {
        headers: ['Shift i', 'Window', 'Window Hash', 'Hash Match?', 'Action'],
        rows: [
          ['0', 'ABA', '57', 'Yes', 'Verify "ABA" == "ABA" -> Match at 0'],
          ['1', 'BAC', '93', 'No', 'Roll hash forward'],
          ['2', 'ACA', '10', 'No', 'Roll hash forward'],
          ['3', 'CAB', '79', 'No', 'Roll hash forward'],
          ['4', 'ABA', '57', 'Yes', 'Verify "ABA" == "ABA" -> Match at 4'],
        ],
      },
      output: '[0, 4]',
    },
  },

  'manachers-algorithm': {
    id: 'manachers-algorithm',
    name: "Manacher's Algorithm",
    shortDescription: 'Finds the longest palindromic substring in linear time using symmetry around centers.',
    difficulty: 'Hard',
    categories: ['strings'],
    versionNote: '',
    introduction: {
      summary:
        "Manacher's algorithm transforms a string by inserting separator characters so that both odd-length and even-length palindromes become odd-length palindromes centered at a single index. By tracking the rightmost palindrome [center - radius, center + radius], it mirrors previously computed radii to avoid redundant expansions.",
      whatItDoes:
        'Computes the radius of the longest palindrome centered at every position and returns the longest palindromic substring in O(n) time.',
      whenToUse:
        'Use Manacher’s algorithm whenever you need the longest palindromic substring or all palindrome radii for large strings where O(n²) center expansion is too slow.',
    },
    pseudocode: `FUNCTION LongestPalindrome(s):
    IF LENGTH(s) == 0:
        RETURN ""

    t = "^"
    FOR EACH ch IN s:
        t = t + "#" + ch
    t = t + "#$"

    n = LENGTH(t)
    p = ARRAY of size n filled with 0
    center = 0
    right = 0

    FOR i FROM 1 TO n - 2:
        mirror = 2 * center - i
        IF i < right:
            p[i] = MIN(right - i, p[mirror])

        WHILE t[i + 1 + p[i]] == t[i - 1 - p[i]]:
            p[i] = p[i] + 1

        IF i + p[i] > right:
            center = i
            right = i + p[i]

    maxLen = 0
    maxCenter = 0
    FOR i FROM 1 TO n - 2:
        IF p[i] > maxLen:
            maxLen = p[i]
            maxCenter = i

    start = (maxCenter - maxLen) / 2
    RETURN SUBSTRING(s, start, maxLen)`,
    cppCode: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

std::string longestPalindrome(const std::string& s) {
    if (s.empty()) {
        return "";
    }

    // Transform s to unify odd and even palindromes; sentinels ^ and $ stop bounds checks
    std::string t = "^";
    for (char ch : s) {
        t += '#';
        t += ch;
    }
    t += "#$";

    int n = static_cast<int>(t.size());
    std::vector<int> p(n, 0);
    int center = 0;
    int right = 0;

    for (int i = 1; i < n - 1; ++i) {
        int mirror = 2 * center - i;
        if (i < right) {
            p[i] = std::min(right - i, p[mirror]);
        }

        // Attempt to expand palindrome centered at i
        while (t[i + 1 + p[i]] == t[i - 1 - p[i]]) {
            ++p[i];
        }

        // Update the rightmost palindrome boundary
        if (i + p[i] > right) {
            center = i;
            right = i + p[i];
        }
    }

    int maxLen = 0;
    int maxCenter = 0;
    for (int i = 1; i < n - 1; ++i) {
        if (p[i] > maxLen) {
            maxLen = p[i];
            maxCenter = i;
        }
    }

    int start = (maxCenter - maxLen) / 2;
    return s.substr(start, maxLen);
}

int main() {
    std::string s = "babad";
    std::cout << "Longest palindromic substring of \\"" << s << "\\": "
              << longestPalindrome(s) << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n)',
      averageTime: 'O(n)',
      worstTime: 'O(n)',
      space: 'O(n)',
      explanation:
        'Each successful expansion strictly increases the right boundary right, which can reach at most the end of the transformed string (length 2n + 3). Thus all loops combined do linear work, and storing the transformed string and radius array p uses O(n) space.',
    },
    example: {
      input: 's = "babad" -> t = "^#b#a#b#a#d#$"',
      table: {
        headers: ['Index i', 't[i]', 'p[i]', 'center, right', 'Palindrome in s'],
        rows: [
          ['2', 'b', '1', '2, 3', '"b"'],
          ['4', 'a', '3', '4, 7', '"bab" (new max)'],
          ['6', 'b', '3', '6, 9', '"aba" (ties max 3)'],
          ['8', 'a', '1', '6, 9', '"a"'],
          ['10', 'd', '1', '10, 11', '"d"'],
        ],
      },
      output: '"bab" (start = (4 - 3) / 2 = 0, length = 3)',
    },
  },

  'string-hashing': {
    id: 'string-hashing',
    name: 'String Hashing',
    shortDescription: 'Maps strings and substrings to integers for O(1) equality checks after linear preprocessing.',
    difficulty: 'Medium',
    categories: ['strings'],
    versionNote: 'Polynomial Rolling Hash',
    introduction: {
      summary:
        'Polynomial rolling hashing treats a string as coefficients of a polynomial evaluated at a base p modulo a large prime M. By precomputing prefix hashes and powers of p, any two substrings can be compared in O(1) time without scanning their characters.',
      whatItDoes:
        'Preprocesses a string into prefix hashes so substring hashes can be extracted and compared in constant time.',
      whenToUse:
        'Use polynomial hashing for fast substring equality checks, counting distinct substrings, binary searching longest common substrings, or detecting repeated patterns.',
    },
    pseudocode: `FUNCTION BuildPrefixHashes(s, base, mod):
    n = LENGTH(s)
    prefix = ARRAY of size n + 1 filled with 0
    power = ARRAY of size n + 1 filled with 1

    FOR i FROM 0 TO n - 1:
        value = CODE(s[i]) - CODE('a') + 1
        prefix[i + 1] = (prefix[i] + value * power[i]) MOD mod
        power[i + 1] = (power[i] * base) MOD mod

    RETURN prefix, power

FUNCTION SubstringsEqual(prefix, power, l1, r1, l2, r2, mod):
    len1 = r1 - l1 + 1
    len2 = r2 - l2 + 1
    IF len1 != len2:
        RETURN FALSE

    hash1 = (prefix[r1 + 1] - prefix[l1] + mod) MOD mod
    hash2 = (prefix[r2 + 1] - prefix[l2] + mod) MOD mod

    IF l1 < l2:
        hash1 = (hash1 * power[l2 - l1]) MOD mod
    ELSE:
        hash2 = (hash2 * power[l1 - l2]) MOD mod

    RETURN hash1 == hash2`,
    cppCode: `#include <iostream>
#include <string>
#include <vector>

struct RollingHash {
    static constexpr long long BASE = 31;
    static constexpr long long MOD = 1000000009LL;

    std::vector<long long> prefix;
    std::vector<long long> power;

    explicit RollingHash(const std::string& s) {
        int n = static_cast<int>(s.size());
        prefix.assign(n + 1, 0);
        power.assign(n + 1, 1);

        for (int i = 0; i < n; ++i) {
            long long value = (s[i] - 'a') + 1;
            prefix[i + 1] = (prefix[i] + value * power[i]) % MOD;
            power[i + 1] = (power[i] * BASE) % MOD;
        }
    }

    // Compare s[l1..r1] and s[l2..r2] (0-indexed, inclusive) in O(1)
    bool equal(int l1, int r1, int l2, int r2) const {
        if (r1 - l1 != r2 - l2) {
            return false;
        }
        long long h1 = (prefix[r1 + 1] - prefix[l1] + MOD) % MOD;
        long long h2 = (prefix[r2 + 1] - prefix[l2] + MOD) % MOD;

        // Align both hashes to the same power of BASE
        if (l1 < l2) {
            h1 = (h1 * power[l2 - l1]) % MOD;
        } else {
            h2 = (h2 * power[l1 - l2]) % MOD;
        }
        return h1 == h2;
    }
};

int main() {
    std::string s = "abcda";
    RollingHash rh(s);

    std::cout << "s[0..0] == s[4..4]: "
              << (rh.equal(0, 0, 4, 4) ? "true" : "false") << "\\n";
    std::cout << "s[0..1] == s[1..2]: "
              << (rh.equal(0, 1, 1, 2) ? "true" : "false") << "\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(n) build, O(1) query',
      averageTime: 'O(n) build, O(1) query',
      worstTime: 'O(n) build, O(1) query',
      space: 'O(n)',
      explanation:
        'A single pass builds both the prefix-hash array and the powers array in O(n) time and O(n) space. Each substring equality query performs only a constant number of arithmetic operations. Note that using a single hash carries a tiny collision probability; double hashing reduces it dramatically.',
    },
    example: {
      input: 's = "abcda" (base = 31, mod = 1000000009, a=1, b=2, c=3, d=4)',
      table: {
        headers: ['i', 's[i]', 'value', 'power[i]', 'prefix[i+1]'],
        rows: [
          ['0', 'a', '1', '1', '1'],
          ['1', 'b', '2', '31', '63'],
          ['2', 'c', '3', '961', '2946'],
          ['3', 'd', '4', '29791', '122110'],
          ['4', 'a', '1', '923521', '1045631'],
        ],
      },
      output: 's[0..0] vs s[4..4]: (1 - 0) * 923521 == (1045631 - 122110) = 923521 -> true',
    },
  },

  'longest-common-prefix': {
    id: 'longest-common-prefix',
    name: 'Longest Common Prefix',
    shortDescription: 'Scans a list of strings and repeatedly trims a candidate prefix until it matches all.',
    difficulty: 'Easy',
    categories: ['strings'],
    versionNote: 'Horizontal Scanning',
    introduction: {
      summary:
        'Horizontal scanning finds the longest common prefix of an array of strings by starting with the first string as the candidate prefix. It compares this candidate against each remaining string and trims one character from the end until the current string begins with the prefix.',
      whatItDoes:
        'Returns the longest prefix string shared by every string in the input list, or an empty string if none exists.',
      whenToUse:
        'Use horizontal scanning when you want a simple, zero-extra-space solution for finding the common prefix across a list of strings.',
    },
    pseudocode: `FUNCTION LongestCommonPrefix(strings):
    IF LENGTH(strings) == 0:
        RETURN ""

    prefix = strings[0]

    FOR i FROM 1 TO LENGTH(strings) - 1:
        WHILE strings[i] DOES NOT START WITH prefix:
            prefix = REMOVE LAST CHARACTER OF prefix
            IF prefix IS EMPTY:
                RETURN ""

    RETURN prefix`,
    cppCode: `#include <iostream>
#include <string>
#include <vector>

std::string longestCommonPrefix(const std::vector<std::string>& strings) {
    if (strings.empty()) {
        return "";
    }

    std::string prefix = strings[0];

    for (size_t i = 1; i < strings.size(); ++i) {
        // Shrink prefix from the right until it matches the start of strings[i]
        while (strings[i].rfind(prefix, 0) != 0) {
            prefix.pop_back();
            if (prefix.empty()) {
                return "";
            }
        }
    }

    return prefix;
}

int main() {
    std::vector<std::string> words = {"flower", "flow", "flight"};
    std::cout << "Longest common prefix: \\""
              << longestCommonPrefix(words) << "\\"\\n";
    return 0;
}`,
    complexity: {
      bestTime: 'O(m)',
      averageTime: 'O(S)',
      worstTime: 'O(S)',
      space: 'O(1)',
      explanation:
        'Here S is the sum of lengths of all strings and m is the length of the shortest mismatch check. In the best case the second string immediately mismatches at index 0 and exits early; in the worst case every character of every string is inspected. Only the prefix string is modified (O(1) extra space beyond the returned prefix).',
    },
    example: {
      input: 'strings = ["flower", "flow", "flight"]',
      table: {
        headers: ['Step', 'Current String', 'Prefix Check', 'Updated Prefix'],
        rows: [
          ['Init', '"flower"', 'Initial candidate', '"flower"'],
          ['1', '"flow"', '"flower" -> "flowe" -> "flow" (matches)', '"flow"'],
          ['2', '"flight"', '"flow" -> "flo" -> "fl" (matches)', '"fl"'],
        ],
      },
      output: '"fl"',
    },
  },
};
