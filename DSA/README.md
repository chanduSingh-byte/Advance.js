# 🚀 DSA Roadmap in JavaScript — Daily Learn & Practice Guide

A complete, beginner-to-advanced Data Structures & Algorithms roadmap for **JavaScript** developers.
Every topic has: what to learn, a pattern to remember, and a curated list of questions (Easy → Hard).

> **Tip:** Copy this file into your own repo, and tick the checkboxes `- [x]` as you solve problems. Progress is motivation. 💪

---

## 📑 Table of Contents

1. [How to Use This Roadmap](#-how-to-use-this-roadmap)
2. [Best Places to Practice DSA in JavaScript](#-best-places-to-practice-dsa-in-javascript)
3. [Daily Routine](#-daily-routine-2-hours-a-day)
4. [Roadmap Overview (Phases)](#-roadmap-overview-16-weeks)
5. [Topics + Questions](#-topics--questions)
6. [JavaScript Cheatsheet for DSA](#-javascript-cheatsheet-for-dsa)
7. [Progress Tracker](#-progress-tracker)
8. [Resources](#-resources)

---

## 🧭 How to Use This Roadmap

1. Go **topic by topic, in order**. Don't jump to DP before Recursion.
2. For each topic: **learn concept → dry-run on paper → code in JS → solve questions**.
3. Solve **Easy first**, then Medium. Do Hard only after Medium feels comfortable.
4. Stuck for **30 minutes**? Look at the hint / approach (not the code), then code it yourself.
5. **Revise** — re-solve unsolved/hard problems after 3 days and again after 2 weeks.
6. Write the **pattern** (e.g. "sliding window", "monotonic stack") in a notebook for every problem.

### Problem-solving framework (use it on every question)

```
1. Understand   → Rewrite the problem. Check input/output, constraints, edge cases.
2. Brute force  → Write the naive solution first. State its time/space.
3. Optimize     → Which pattern? (hashing, two pointers, binary search, DP...)
4. Code         → Clean JS, meaningful variable names.
5. Test         → Empty input, one element, duplicates, negatives, large input.
6. Analyze      → Time & space complexity.
```

---

## 🌐 Best Places to Practice DSA in JavaScript

| Platform | Why use it | JS support | Link |
|---|---|---|---|
| **LeetCode** ⭐ | Best for interview prep. Huge problem set, daily challenge, contests. | ✅ Yes | https://leetcode.com |
| **NeetCode** ⭐ | Curated lists (Blind 75, NeetCode 150) + video explanations. Great roadmap. | ✅ Solve on LeetCode | https://neetcode.io |
| **GeeksforGeeks Practice** | Topic-wise problems, good for beginners, POTD (Problem of the Day). | ✅ Yes | https://www.geeksforgeeks.org/explore |
| **HackerRank** | Beginner friendly, has a JavaScript track & interview prep kit. | ✅ Yes | https://www.hackerrank.com |
| **Codewars** | Short "kata" problems — great for JS language fluency. | ✅ Yes | https://www.codewars.com |
| **CodeChef** | Contests + practice; good for competitive style. | ✅ Yes | https://www.codechef.com |
| **Codeforces** | Competitive programming; harder. Use after basics are solid. | ✅ Yes (Node.js) | https://codeforces.com |
| **AlgoExpert / Algomonster** | Structured paid courses with JS solutions. | ✅ Yes | https://www.algoexpert.io |
| **GreatFrontEnd** | Frontend-focused: JS utilities, DSA for frontend interviews. | ✅ JS/TS | https://www.greatfrontend.com |
| **BigFrontEnd.dev** | Practice JS-specific problems (debounce, promises, etc.). | ✅ JS | https://bigfrontend.dev |
| **Exercism (JavaScript track)** | Learn JS fundamentals with mentor feedback. | ✅ JS | https://exercism.org/tracks/javascript |
| **VisuAlgo** | *Visualize* algorithms — great for understanding. | n/a | https://visualgo.net |
| **JS Algorithms (GitHub)** | `trekhleb/javascript-algorithms` — all DS/algos implemented in JS. | ✅ JS | https://github.com/trekhleb/javascript-algorithms |

### Recommended combo (what I suggest)
- **Learn:** NeetCode roadmap + videos / Namaste DSA (JS) / freeCodeCamp
- **Practice daily:** LeetCode (solve in JavaScript) + 1 GFG POTD
- **Visualize:** VisuAlgo when a concept doesn't "click"
- **Revise:** your own notes + the "Revision list" in this README

---

## ⏰ Daily Routine (2 hours a day)

| Time | Activity |
|---|---|
| 30 min | **Learn** one concept (video / article) + dry run |
| 60 min | **Solve** 2–3 problems on that topic (1 Easy, 1–2 Medium) |
| 15 min | **Revise** an old problem (from your notes) |
| 15 min | **Write notes**: pattern, mistake, complexity |

**Weekly:**
- 🗓 Mon–Fri: new topic problems
- 🗓 Sat: Mock test / LeetCode contest or mixed problems
- 🗓 Sun: Revision + redo failed problems + rest

**Short on time?** Minimum rule → **1 problem a day, never zero.** Consistency beats intensity.

---

## 🗺 Roadmap Overview (16 weeks)

| Phase | Weeks | Topics |
|---|---|---|
| **Phase 0 — Foundation** | Week 1 | JS basics, Big-O, Arrays, Strings |
| **Phase 1 — Core Patterns** | Weeks 2–4 | Hashing, Two Pointers, Sliding Window, Prefix Sum, Binary Search, Sorting |
| **Phase 2 — Recursion & Linear DS** | Weeks 5–7 | Recursion, Backtracking, Linked List, Stack, Queue |
| **Phase 3 — Non-linear DS** | Weeks 8–11 | Trees, BST, Heap, Trie, Graphs |
| **Phase 4 — Advanced** | Weeks 12–15 | Dynamic Programming, Greedy, Intervals, Bit Manipulation, Math |
| **Phase 5 — Interview Mode** | Week 16+ | Mixed problems, mock interviews, revision |

---

## 📚 Topics + Questions

> Legend: 🟢 Easy · 🟡 Medium · 🔴 Hard · 🔒 LeetCode Premium (use GFG/other alternatives)
> Numbers are LeetCode problem numbers — just search the number/name.

---

### 0️⃣ Foundation: JS Basics + Big-O

**Learn**
- Variables, loops, functions, closures, arrays, objects, `Map`, `Set`
- Array methods: `map`, `filter`, `reduce`, `slice`, `splice`, `sort`
- Time & Space Complexity: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ)
- Understanding constraints → expected complexity (n ≤ 10⁵ → O(n log n) or better)

**Practice**
- [ ] Reverse a string / array without built-ins
- [ ] Find max / min / second max in an array
- [ ] Check palindrome number / string
- [ ] FizzBuzz, factorial, Fibonacci (iterative)
- [ ] Count frequency of characters using an object / Map
- [ ] Flatten a nested array (recursion)
- [ ] Remove duplicates from an array (using `Set`)

---

### 1️⃣ Arrays

**Learn:** traversal, in-place modification, kadane's, rotation, 2D arrays/matrix.
**Pattern:** "Can I do it in one pass? Can I use extra space to reduce time?"

- [ ] 🟢 217. Contains Duplicate
- [ ] 🟢 1. Two Sum
- [ ] 🟢 121. Best Time to Buy and Sell Stock
- [ ] 🟢 283. Move Zeroes
- [ ] 🟢 169. Majority Element
- [ ] 🟢 66. Plus One
- [ ] 🟡 53. Maximum Subarray (Kadane's Algorithm)
- [ ] 🟡 238. Product of Array Except Self
- [ ] 🟡 189. Rotate Array
- [ ] 🟡 152. Maximum Product Subarray
- [ ] 🟡 48. Rotate Image
- [ ] 🟡 54. Spiral Matrix
- [ ] 🟡 73. Set Matrix Zeroes
- [ ] 🔴 41. First Missing Positive
- [ ] 🔴 42. Trapping Rain Water

---

### 2️⃣ Strings

**Learn:** immutability of JS strings, `split/join`, char codes (`charCodeAt`), frequency arrays.

- [ ] 🟢 242. Valid Anagram
- [ ] 🟢 125. Valid Palindrome
- [ ] 🟢 14. Longest Common Prefix
- [ ] 🟢 387. First Unique Character in a String
- [ ] 🟢 205. Isomorphic Strings
- [ ] 🟡 49. Group Anagrams
- [ ] 🟡 5. Longest Palindromic Substring
- [ ] 🟡 647. Palindromic Substrings
- [ ] 🟡 151. Reverse Words in a String
- [ ] 🟡 43. Multiply Strings
- [ ] 🟡 394. Decode String
- [ ] 🔴 76. Minimum Window Substring

---

### 3️⃣ Hashing (Map / Set / Object)

**Learn:** hash map, hash set, frequency counting, "seen before?" pattern.
**Pattern:** Whenever you think "have I seen this before?" → use a `Map` / `Set`.

- [ ] 🟢 1. Two Sum
- [ ] 🟢 217. Contains Duplicate
- [ ] 🟢 242. Valid Anagram
- [ ] 🟢 202. Happy Number
- [ ] 🟡 49. Group Anagrams
- [ ] 🟡 347. Top K Frequent Elements
- [ ] 🟡 36. Valid Sudoku
- [ ] 🟡 128. Longest Consecutive Sequence
- [ ] 🟡 560. Subarray Sum Equals K
- [ ] 🟡 454. 4Sum II
- [ ] 🟡 380. Insert Delete GetRandom O(1)

---

### 4️⃣ Two Pointers

**Learn:** left/right pointers, fast/slow pointers, sorted-array tricks.
**Pattern:** Sorted array + find pair/triplet, or in-place partition.

- [ ] 🟢 125. Valid Palindrome
- [ ] 🟢 26. Remove Duplicates from Sorted Array
- [ ] 🟢 88. Merge Sorted Array
- [ ] 🟢 344. Reverse String
- [ ] 🟡 167. Two Sum II – Input Array Is Sorted
- [ ] 🟡 15. 3Sum
- [ ] 🟡 18. 4Sum
- [ ] 🟡 11. Container With Most Water
- [ ] 🟡 75. Sort Colors (Dutch National Flag)
- [ ] 🟡 16. 3Sum Closest
- [ ] 🔴 42. Trapping Rain Water

---

### 5️⃣ Sliding Window

**Learn:** fixed-size window, variable-size window, window + hashmap.
**Pattern:** "Longest/shortest/max/min **subarray or substring** with a condition."

- [ ] 🟢 643. Maximum Average Subarray I
- [ ] 🟢 1456. Maximum Number of Vowels in a Substring of Given Length
- [ ] 🟡 3. Longest Substring Without Repeating Characters
- [ ] 🟡 424. Longest Repeating Character Replacement
- [ ] 🟡 567. Permutation in String
- [ ] 🟡 438. Find All Anagrams in a String
- [ ] 🟡 209. Minimum Size Subarray Sum
- [ ] 🟡 1004. Max Consecutive Ones III
- [ ] 🔴 76. Minimum Window Substring
- [ ] 🔴 239. Sliding Window Maximum

---

### 6️⃣ Prefix Sum

**Learn:** prefix array, range sum queries, prefix + hashmap.
**Pattern:** "Sum of subarray between i and j" → `prefix[j+1] - prefix[i]`.

- [ ] 🟢 1480. Running Sum of 1d Array
- [ ] 🟢 724. Find Pivot Index
- [ ] 🟢 303. Range Sum Query – Immutable
- [ ] 🟡 560. Subarray Sum Equals K
- [ ] 🟡 525. Contiguous Array
- [ ] 🟡 974. Subarray Sums Divisible by K
- [ ] 🟡 238. Product of Array Except Self
- [ ] 🟡 304. Range Sum Query 2D – Immutable

---

### 7️⃣ Binary Search

**Learn:** classic binary search, lower/upper bound, **binary search on answer**.
**Pattern:** Sorted / monotonic condition → cut search space in half.

- [ ] 🟢 704. Binary Search
- [ ] 🟢 35. Search Insert Position
- [ ] 🟢 69. Sqrt(x)
- [ ] 🟡 74. Search a 2D Matrix
- [ ] 🟡 33. Search in Rotated Sorted Array
- [ ] 🟡 153. Find Minimum in Rotated Sorted Array
- [ ] 🟡 34. Find First and Last Position of Element in Sorted Array
- [ ] 🟡 162. Find Peak Element
- [ ] 🟡 875. Koko Eating Bananas *(binary search on answer)*
- [ ] 🟡 1011. Capacity To Ship Packages Within D Days
- [ ] 🔴 4. Median of Two Sorted Arrays
- [ ] 🔴 410. Split Array Largest Sum

---

### 8️⃣ Sorting

**Learn:** bubble, selection, insertion (basics); **merge sort, quick sort** (must); counting sort; JS `sort` comparator.
> ⚠️ JS `arr.sort()` sorts as **strings** by default! Use `arr.sort((a, b) => a - b)`.

- [ ] Implement Bubble / Selection / Insertion sort
- [ ] Implement Merge Sort
- [ ] Implement Quick Sort
- [ ] 🟢 88. Merge Sorted Array
- [ ] 🟡 912. Sort an Array
- [ ] 🟡 75. Sort Colors
- [ ] 🟡 56. Merge Intervals
- [ ] 🟡 179. Largest Number
- [ ] 🟡 215. Kth Largest Element in an Array (Quickselect)
- [ ] 🟡 148. Sort List
- [ ] 🔴 315. Count of Smaller Numbers After Self

---

### 9️⃣ Recursion & Backtracking

**Learn:** base case, recursive case, call stack, decision tree, "choose → explore → un-choose".
**Pattern:** "Generate all combinations/permutations/subsets/paths."

**Recursion warm-up**
- [ ] 🟢 509. Fibonacci Number
- [ ] 🟢 70. Climbing Stairs
- [ ] 🟡 50. Pow(x, n)
- [ ] 🟡 24. Swap Nodes in Pairs (recursive)

**Backtracking**
- [ ] 🟡 78. Subsets
- [ ] 🟡 90. Subsets II
- [ ] 🟡 46. Permutations
- [ ] 🟡 47. Permutations II
- [ ] 🟡 39. Combination Sum
- [ ] 🟡 40. Combination Sum II
- [ ] 🟡 77. Combinations
- [ ] 🟡 17. Letter Combinations of a Phone Number
- [ ] 🟡 22. Generate Parentheses
- [ ] 🟡 131. Palindrome Partitioning
- [ ] 🟡 79. Word Search
- [ ] 🔴 51. N-Queens
- [ ] 🔴 37. Sudoku Solver

---

### 🔟 Linked List

**Learn:** singly/doubly LL, dummy node, fast & slow pointers, reversal, cycle detection.
**Pattern:** Reverse in place, find middle, detect cycle, merge.

```js
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}
```

- [ ] 🟢 206. Reverse Linked List
- [ ] 🟢 21. Merge Two Sorted Lists
- [ ] 🟢 141. Linked List Cycle
- [ ] 🟢 876. Middle of the Linked List
- [ ] 🟢 234. Palindrome Linked List
- [ ] 🟢 160. Intersection of Two Linked Lists
- [ ] 🟡 142. Linked List Cycle II
- [ ] 🟡 19. Remove Nth Node From End of List
- [ ] 🟡 2. Add Two Numbers
- [ ] 🟡 143. Reorder List
- [ ] 🟡 138. Copy List with Random Pointer
- [ ] 🟡 146. LRU Cache
- [ ] 🟡 148. Sort List
- [ ] 🔴 23. Merge k Sorted Lists
- [ ] 🔴 25. Reverse Nodes in k-Group

---

### 1️⃣1️⃣ Stack & Queue

**Learn:** LIFO / FIFO, monotonic stack, deque, implementing queue with stacks.
**Pattern:** Matching brackets, "next greater element", undo operations.

> In JS, use an array as a stack (`push`/`pop`). For queues, `shift()` is O(n) — implement a proper queue (head pointer / linked list) for large inputs.

- [ ] 🟢 20. Valid Parentheses
- [ ] 🟢 232. Implement Queue using Stacks
- [ ] 🟢 225. Implement Stack using Queues
- [ ] 🟢 496. Next Greater Element I
- [ ] 🟡 155. Min Stack
- [ ] 🟡 150. Evaluate Reverse Polish Notation
- [ ] 🟡 739. Daily Temperatures *(monotonic stack)*
- [ ] 🟡 503. Next Greater Element II
- [ ] 🟡 853. Car Fleet
- [ ] 🟡 394. Decode String
- [ ] 🟡 735. Asteroid Collision
- [ ] 🔴 84. Largest Rectangle in Histogram
- [ ] 🔴 85. Maximal Rectangle
- [ ] 🔴 239. Sliding Window Maximum *(monotonic deque)*

---

### 1️⃣2️⃣ Trees (Binary Tree)

**Learn:** DFS (preorder/inorder/postorder), BFS (level order), recursion on trees, height/depth/diameter.
**Pattern:** Most tree problems = "solve for left, solve for right, combine".

```js
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
```

- [ ] 🟢 104. Maximum Depth of Binary Tree
- [ ] 🟢 226. Invert Binary Tree
- [ ] 🟢 100. Same Tree
- [ ] 🟢 101. Symmetric Tree
- [ ] 🟢 543. Diameter of Binary Tree
- [ ] 🟢 110. Balanced Binary Tree
- [ ] 🟢 112. Path Sum
- [ ] 🟢 572. Subtree of Another Tree
- [ ] 🟡 102. Binary Tree Level Order Traversal
- [ ] 🟡 199. Binary Tree Right Side View
- [ ] 🟡 236. Lowest Common Ancestor of a Binary Tree
- [ ] 🟡 1448. Count Good Nodes in Binary Tree
- [ ] 🟡 105. Construct Binary Tree from Preorder and Inorder
- [ ] 🟡 437. Path Sum III
- [ ] 🔴 124. Binary Tree Maximum Path Sum
- [ ] 🔴 297. Serialize and Deserialize Binary Tree

### 1️⃣3️⃣ Binary Search Tree (BST)

- [ ] 🟢 700. Search in a Binary Search Tree
- [ ] 🟢 235. Lowest Common Ancestor of a BST
- [ ] 🟡 98. Validate Binary Search Tree
- [ ] 🟡 230. Kth Smallest Element in a BST
- [ ] 🟡 701. Insert into a Binary Search Tree
- [ ] 🟡 450. Delete Node in a BST
- [ ] 🟡 108. Convert Sorted Array to BST
- [ ] 🟡 173. Binary Search Tree Iterator

---

### 1️⃣4️⃣ Heap / Priority Queue

**Learn:** min-heap, max-heap, heapify, top-K pattern, two-heaps pattern.
> ⚠️ JS has **no built-in heap**. Write your own `MinHeap` class (see cheatsheet) — it is also a very common interview ask.

- [ ] Implement MinHeap / MaxHeap in JS
- [ ] 🟢 703. Kth Largest Element in a Stream
- [ ] 🟢 1046. Last Stone Weight
- [ ] 🟡 215. Kth Largest Element in an Array
- [ ] 🟡 347. Top K Frequent Elements
- [ ] 🟡 973. K Closest Points to Origin
- [ ] 🟡 621. Task Scheduler
- [ ] 🟡 767. Reorganize String
- [ ] 🟡 355. Design Twitter
- [ ] 🔴 295. Find Median from Data Stream
- [ ] 🔴 23. Merge k Sorted Lists

---

### 1️⃣5️⃣ Trie

**Learn:** prefix tree, insert/search/startsWith.

- [ ] 🟡 208. Implement Trie (Prefix Tree)
- [ ] 🟡 211. Design Add and Search Words Data Structure
- [ ] 🟡 648. Replace Words
- [ ] 🟡 1268. Search Suggestions System
- [ ] 🔴 212. Word Search II

---

### 1️⃣6️⃣ Graphs

**Learn:** adjacency list/matrix, BFS, DFS, grid traversal, topological sort, union-find (DSU), Dijkstra, MST.
**Pattern:** Grid = implicit graph. "Shortest path (unweighted)" → BFS. "Dependencies/ordering" → topological sort.

**Traversal & Grids**
- [ ] 🟢 997. Find the Town Judge
- [ ] 🟡 200. Number of Islands
- [ ] 🟡 695. Max Area of Island
- [ ] 🟡 133. Clone Graph
- [ ] 🟡 733. Flood Fill
- [ ] 🟡 994. Rotting Oranges *(multi-source BFS)*
- [ ] 🟡 417. Pacific Atlantic Water Flow
- [ ] 🟡 130. Surrounded Regions
- [ ] 🟡 547. Number of Provinces
- [ ] 🟡 785. Is Graph Bipartite?
- [ ] 🟡 797. All Paths From Source to Target

**Topological Sort**
- [ ] 🟡 207. Course Schedule
- [ ] 🟡 210. Course Schedule II
- [ ] 🔴 269. Alien Dictionary 🔒

**Union-Find (DSU)**
- [ ] 🟡 684. Redundant Connection
- [ ] 🟡 323. Number of Connected Components in an Undirected Graph 🔒
- [ ] 🟡 721. Accounts Merge

**Shortest Path / MST**
- [ ] 🔴 127. Word Ladder
- [ ] 🟡 743. Network Delay Time *(Dijkstra)*
- [ ] 🟡 787. Cheapest Flights Within K Stops
- [ ] 🟡 1584. Min Cost to Connect All Points *(MST)*
- [ ] 🔴 332. Reconstruct Itinerary

---

### 1️⃣7️⃣ Dynamic Programming (DP)

**Learn:** overlapping subproblems + optimal substructure; memoization (top-down) → tabulation (bottom-up) → space optimization.
**Steps:** (1) Define state → (2) Recurrence → (3) Base case → (4) Order of computation → (5) Optimize space.

**1D DP**
- [ ] 🟢 70. Climbing Stairs
- [ ] 🟢 746. Min Cost Climbing Stairs
- [ ] 🟡 198. House Robber
- [ ] 🟡 213. House Robber II
- [ ] 🟡 91. Decode Ways
- [ ] 🟡 139. Word Break
- [ ] 🟡 300. Longest Increasing Subsequence
- [ ] 🟡 322. Coin Change
- [ ] 🟡 152. Maximum Product Subarray

**2D / Grid DP**
- [ ] 🟡 62. Unique Paths
- [ ] 🟡 63. Unique Paths II
- [ ] 🟡 64. Minimum Path Sum
- [ ] 🟡 221. Maximal Square

**Strings DP**
- [ ] 🟡 1143. Longest Common Subsequence
- [ ] 🟡 5. Longest Palindromic Substring
- [ ] 🟡 647. Palindromic Substrings
- [ ] 🟡 72. Edit Distance
- [ ] 🔴 10. Regular Expression Matching

**Knapsack style**
- [ ] 🟡 416. Partition Equal Subset Sum
- [ ] 🟡 494. Target Sum
- [ ] 🟡 518. Coin Change II
- [ ] 🟡 309. Best Time to Buy and Sell Stock with Cooldown
- [ ] 🔴 312. Burst Balloons

---

### 1️⃣8️⃣ Greedy

**Learn:** local optimal choice → global optimal; sort first; prove with exchange argument.

- [ ] 🟢 455. Assign Cookies
- [ ] 🟢 860. Lemonade Change
- [ ] 🟡 55. Jump Game
- [ ] 🟡 45. Jump Game II
- [ ] 🟡 134. Gas Station
- [ ] 🟡 763. Partition Labels
- [ ] 🟡 846. Hand of Straights
- [ ] 🟡 678. Valid Parenthesis String
- [ ] 🟡 435. Non-overlapping Intervals
- [ ] 🟡 452. Minimum Number of Arrows to Burst Balloons
- [ ] 🟡 621. Task Scheduler

---

### 1️⃣9️⃣ Intervals

**Pattern:** Sort by start time, then merge / sweep.

- [ ] 🟡 56. Merge Intervals
- [ ] 🟡 57. Insert Interval
- [ ] 🟡 435. Non-overlapping Intervals
- [ ] 🟡 452. Minimum Number of Arrows to Burst Balloons
- [ ] 🟢 252. Meeting Rooms 🔒
- [ ] 🟡 253. Meeting Rooms II 🔒
- [ ] 🔴 1851. Minimum Interval to Include Each Query

---

### 2️⃣0️⃣ Bit Manipulation

**Learn:** `&`, `|`, `^`, `~`, `<<`, `>>`, `>>>`; XOR tricks; check/set/clear a bit.
> ⚠️ JS bitwise ops work on **32-bit signed integers**.

- [ ] 🟢 136. Single Number
- [ ] 🟢 191. Number of 1 Bits
- [ ] 🟢 231. Power of Two
- [ ] 🟢 268. Missing Number
- [ ] 🟢 338. Counting Bits
- [ ] 🟢 190. Reverse Bits
- [ ] 🟡 371. Sum of Two Integers
- [ ] 🟡 78. Subsets *(bitmask approach)*
- [ ] 🟡 137. Single Number II

---

### 2️⃣1️⃣ Math & Number Theory

- [ ] 🟢 9. Palindrome Number
- [ ] 🟢 13. Roman to Integer
- [ ] 🟢 202. Happy Number
- [ ] 🟡 204. Count Primes *(Sieve of Eratosthenes)*
- [ ] 🟡 50. Pow(x, n)
- [ ] 🟡 7. Reverse Integer
- [ ] 🟡 43. Multiply Strings
- [ ] 🟡 2013. Detect Squares
- [ ] Implement GCD / LCM (Euclid's algorithm)

---

## 🧪 JavaScript Cheatsheet for DSA

### Useful built-ins

```js
// Map & Set
const map = new Map();
map.set("a", 1);
map.get("a");
map.has("a");
map.delete("a");
for (const [k, v] of map) {}

const set = new Set([1, 2, 3]);
set.add(4);
set.has(2);

// Frequency counter
const freq = {};
for (const ch of "hello") freq[ch] = (freq[ch] || 0) + 1;

// Sorting
nums.sort((a, b) => a - b);          // numbers ascending
words.sort((a, b) => a.localeCompare(b)); // strings
intervals.sort((a, b) => a[0] - b[0]);    // by first value

// 2D array — DON'T use Array(n).fill(Array(m).fill(0)) (shares the same row!)
const dp = Array.from({ length: n }, () => Array(m).fill(0));

// Min / Max (careful: spread on very large arrays can overflow the stack)
Math.max(...arr);
Math.min(...arr);

// Infinity & safe integer
let best = Infinity;
Number.MAX_SAFE_INTEGER; // 9007199254740991

// Mid index (avoid overflow habit)
const mid = left + Math.floor((right - left) / 2);

// Char ↔ code
"a".charCodeAt(0);           // 97
String.fromCharCode(97);     // "a"
const idx = ch.charCodeAt(0) - "a".charCodeAt(0); // 0..25
```

### Simple Queue (O(1) dequeue)

```js
class Queue {
  constructor() { this.items = {}; this.head = 0; this.tail = 0; }
  enqueue(x) { this.items[this.tail++] = x; }
  dequeue() {
    if (this.isEmpty()) return undefined;
    const x = this.items[this.head];
    delete this.items[this.head++];
    return x;
  }
  isEmpty() { return this.head === this.tail; }
  get size() { return this.tail - this.head; }
}
```

### MinHeap (JS has no built-in)

```js
class MinHeap {
  constructor(compare = (a, b) => a - b) {
    this.heap = [];
    this.compare = compare;
  }
  size() { return this.heap.length; }
  peek() { return this.heap[0]; }
  push(val) {
    this.heap.push(val);
    this.#bubbleUp(this.heap.length - 1);
  }
  pop() {
    if (this.heap.length === 0) return undefined;
    const top = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.#bubbleDown(0);
    }
    return top;
  }
  #bubbleUp(i) {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.compare(this.heap[i], this.heap[p]) >= 0) break;
      [this.heap[i], this.heap[p]] = [this.heap[p], this.heap[i]];
      i = p;
    }
  }
  #bubbleDown(i) {
    const n = this.heap.length;
    while (true) {
      let smallest = i;
      const l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && this.compare(this.heap[l], this.heap[smallest]) < 0) smallest = l;
      if (r < n && this.compare(this.heap[r], this.heap[smallest]) < 0) smallest = r;
      if (smallest === i) break;
      [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];
      i = smallest;
    }
  }
}

// Max-heap: new MinHeap((a, b) => b - a)
```

### Template: Binary Search

```js
function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
```

### Template: Sliding Window (variable size)

```js
function longestSubstringNoRepeat(s) {
  const seen = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    if (seen.has(s[right]) && seen.get(s[right]) >= left) {
      left = seen.get(s[right]) + 1;
    }
    seen.set(s[right], right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

### Template: BFS on a Grid

```js
function bfsGrid(grid, sr, sc) {
  const rows = grid.length, cols = grid[0].length;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const queue = [[sr, sc]];
  visited[sr][sc] = true;
  let head = 0;
  while (head < queue.length) {
    const [r, c] = queue[head++];
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nc >= 0 && nr < rows && nc < cols && !visited[nr][nc]) {
        visited[nr][nc] = true;
        queue.push([nr, nc]);
      }
    }
  }
}
```

### Template: Backtracking

```js
function subsets(nums) {
  const res = [];
  const path = [];
  function backtrack(start) {
    res.push([...path]);              // record a copy
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);             // choose
      backtrack(i + 1);               // explore
      path.pop();                     // un-choose
    }
  }
  backtrack(0);
  return res;
}
```

### Template: DP (memoization)

```js
function climbStairs(n, memo = {}) {
  if (n <= 2) return n;
  if (memo[n]) return memo[n];
  memo[n] = climbStairs(n - 1, memo) + climbStairs(n - 2, memo);
  return memo[n];
}
```

### Common JS gotchas in DSA
- `arr.sort()` without comparator → string sort.
- `arr.shift()` is O(n) → don't use as a queue on big inputs.
- `arr.includes()` / `indexOf()` are O(n) → use `Set`/`Map` for O(1).
- `Array(n).fill([])` → all slots share one array reference.
- `string += char` in a loop is fine in modern engines, but use `array.join("")` for huge strings.
- `Number` is a 64-bit float → use `BigInt` beyond 2⁵³.
- Deep recursion (~10⁴+) can throw "Maximum call stack size exceeded" → convert to iteration.
- Object keys are strings (`{1: "a"}` key is `"1"`); `Map` keeps key types.

---

## 📈 Progress Tracker

Copy this table and update weekly.

| Week | Topic(s) | Target | Solved | Notes / Weak spots |
|---|---|---|---|---|
| 1 | JS basics, Big-O, Arrays, Strings | 15 | | |
| 2 | Hashing, Two Pointers | 15 | | |
| 3 | Sliding Window, Prefix Sum | 15 | | |
| 4 | Binary Search, Sorting | 15 | | |
| 5 | Recursion, Backtracking | 15 | | |
| 6 | Linked List | 15 | | |
| 7 | Stack, Queue | 15 | | |
| 8–9 | Trees, BST | 25 | | |
| 10 | Heap, Trie | 15 | | |
| 11 | Graphs (BFS/DFS) | 15 | | |
| 12 | Graphs (Topo, DSU, Dijkstra) | 15 | | |
| 13–14 | Dynamic Programming | 30 | | |
| 15 | Greedy, Intervals, Bits, Math | 20 | | |
| 16 | Mock interviews + revision | — | | |

**Milestones**
- [ ] 50 problems solved
- [ ] 100 problems solved
- [ ] 150 problems solved (NeetCode 150 complete)
- [ ] First LeetCode contest attempted
- [ ] 30-day streak 🔥

---

## 🔗 Resources

**Roadmaps / Lists**
- [Blind 75](https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions) — the classic 75 problems
- [NeetCode 150](https://neetcode.io/practice) — expanded and organized by topic
- [Striver's A2Z DSA Sheet](https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2) — very detailed (concepts apply to JS)
- [Grind 75](https://www.techinterviewhandbook.org/grind75) — time-based study plan

**Learn in JavaScript**
- [Namaste DSA — Akshay Saini](https://namastedev.com) — JS-based DSA course
- [freeCodeCamp — DSA in JavaScript](https://www.freecodecamp.org) — free tutorials / videos
- [javascript-algorithms (trekhleb)](https://github.com/trekhleb/javascript-algorithms) — reference implementations with explanations
- [Big-O Cheat Sheet](https://www.bigocheatsheet.com)
- [VisuAlgo](https://visualgo.net) — animations for every major DS/algorithm

**Book**
- *Cracking the Coding Interview* — Gayle Laakmann McDowell
- *Grokking Algorithms* — Aditya Bhargava (beginner friendly)

---

## ✅ Final Advice

- **Understand, don't memorize.** Patterns repeat; questions change.
- **Consistency > intensity.** 1–2 problems daily beats 20 on Sunday.
- **Revise regularly.** Re-solve problems you got wrong.
- **Explain your solution out loud** — this is what interviews are.
- **Don't compare your day 5 with someone's day 500.**

> *"Every expert was once a beginner. Keep solving, keep growing."* 🚀

**Happy Coding! 🎯**
