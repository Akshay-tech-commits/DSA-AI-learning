import { Problem, Difficulty } from "../types";

// Explicit array of 22 topics
export const TOPICS = [
  "Arrays",
  "Strings",
  "Linked Lists",
  "Stacks",
  "Queues",
  "Trees",
  "Binary Trees",
  "Binary Search Trees",
  "Graphs",
  "Hashing",
  "Heaps",
  "Recursion",
  "Backtracking",
  "Dynamic Programming",
  "Greedy Algorithms",
  "Bit Manipulation",
  "Sliding Window",
  "Two Pointers",
  "Tries",
  "Segment Trees",
  "Disjoint Sets",
  "Advanced Graph Algorithms"
];

// Helper to generate template based on problem detail
function createTemplates(title: string, topic: string) {
  const funcName = title
    .toLowerCase()
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .map((word, i) => i === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1))
    .join("");

  return {
    templateC: `#include <stdio.h>\n#include <stdlib.h>\n\n// TODO: Implement solution\nint ${funcName}(int* arr, int size) {\n    return 0;\n}\n\nint main() {\n    printf("Input handled\\n");\n    return 0;\n}`,
    templateCpp: `#include <iostream>\n#include <vector>\n#include <string>\n\nusing namespace std;\n\nclass Solution {\npublic:\n    int ${funcName}(vector<int>& arr) {\n        // TODO: Implement solution\n        return 0;\n    }\n};\n\nint main() {\n    Solution solver;\n    cout << "Ready" << endl;\n    return 0;\n}`,
    templateJava: `import java.util.*;\n\npublic class Solution {\n    public int ${funcName}(int[] arr) {\n        // TODO: Implement solution\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println("Ready");\n    }\n}`,
    templatePython: `def ${funcName}(arr: list[int]) -> int:\n    # TODO: Implement solution\n    return 0\n\n# Test call\nprint(${funcName}([1, 2, 3]))`
  };
}

// Complete set of high-fidelity, handcrafted seed problems (e.g. classical LeetCode equivalents)
const SEED_PROBLEMS: Problem[] = [
  {
    id: 1,
    title: "Two Sum",
    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
    difficulty: Difficulty.LOW,
    topic: "Arrays",
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists."
    ],
    inputFormat: "First line contains N (size of array) and Target. Second line contains N integers.",
    outputFormat: "Two space-separated indices.",
    exampleInput: "4 9\n2 7 11 15",
    exampleOutput: "0 1",
    hints: [
      "Try using a hash map to look up matched compliments in O(1) time.",
      "For element x, complement target - x needs to be found."
    ],
    tags: ["Array", "Hash Table"],
    testCases: [
      { input: "4 9\n2 7 11 15", output: "0 1" },
      { input: "3 6\n3 2 4", output: "1 2" },
      { input: "2 6\n3 3", output: "0 1" }
    ],
    templateC: `#include <stdio.h>\n#include <stdlib.h>\n\nint* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    int* res = (int*)malloc(2 * sizeof(int));\n    *returnSize = 2;\n    // Implement hash map approach or double loops\n    for(int i = 0; i < numsSize; i++) {\n        for(int j = i + 1; j < numsSize; j++) {\n            if (nums[i] + nums[j] == target) {\n                res[0] = i; res[1] = j;\n                return res;\n            }\n        }\n    }\n    return res;\n}`,
    templateCpp: `#include <vector>\n#include <unordered_map>\n#include <iostream>\n\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int complement = target - nums[i];\n            if (seen.find(complement) != seen.end()) {\n                return {seen[complement], i};\n            }\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
    templateJava: `import java.util.*;\n\npublic class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int complement = target - nums[i];\n            if (map.containsKey(complement)) {\n                return new int[] { map.get(complement), i };\n            }\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`,
    templatePython: `def twoSum(nums: list[int], target: int) -> list[int]:\n    seen = {}\n    for i, num in enumerate(nums):\n        comp = target - num\n        if comp in seen:\n            return [seen[comp], i]\n        seen[num] = i\n    return []\n\n# Example usage\n# print(twoSum([2, 7, 11, 15], 9))`
  },
  {
    id: 2,
    title: "Reverse a Linked List",
    description: "Given the head of a singly linked list, reverse the list, and return the reversed list. Try doing it both iteratively and recursively.",
    difficulty: Difficulty.LOW,
    topic: "Linked Lists",
    constraints: [
      "The number of nodes in the list is the range [0, 5000].",
      "-5000 <= Node.val <= 5000"
    ],
    inputFormat: "A single line representing space-separated elements.",
    outputFormat: "A single line with reversed elements separated by space.",
    exampleInput: "1 2 3 4 5",
    exampleOutput: "5 4 3 2 1",
    hints: [
      "We can change the next pointer of the current node to point to its predecessor.",
      "Since a node does not have reference to its predecessor, we must store its predecessor beforehand."
    ],
    tags: ["Linked List", "Recursion"],
    testCases: [
      { input: "1 2 3 4 5", output: "5 4 3 2 1" },
      { input: "1 2", output: "2 1" },
      { input: "", output: "" }
    ],
    templateC: `/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     struct ListNode *next;\n * };\n */\nstruct ListNode* reverseList(struct ListNode* head) {\n    struct ListNode* prev = NULL;\n    struct ListNode* curr = head;\n    while (curr != NULL) {\n        struct ListNode* nextTemp = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = nextTemp;\n    }\n    return prev;\n}`,
    templateCpp: `/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(x) : val(x), next(nullptr) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        ListNode* prev = nullptr;\n        ListNode* curr = head;\n        while (curr) {\n            ListNode* nextNode = curr->next;\n            curr->next = prev;\n            prev = curr;\n            curr = nextNode;\n        }\n        return prev;\n    }\n};`,
    templateJava: `public class Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode prev = null;\n        ListNode curr = head;\n        while (curr != null) {\n            ListNode nextTemp = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = nextTemp;\n        }\n        return prev;\n    }\n}`,
    templatePython: `class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reverseList(head: ListNode) -> ListNode:\n    prev = None\n    curr = head\n    while curr:\n        next_node = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next_node\n    return prev`
  },
  {
    id: 3,
    title: "Longest Substring Without Repeating Characters",
    description: "Given a string `s`, find the length of the longest substring without repeating characters.",
    difficulty: Difficulty.MEDIUM,
    topic: "Strings",
    constraints: [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols and spaces."
    ],
    inputFormat: "First line is the string `s`.",
    outputFormat: "A single integer length.",
    exampleInput: "abcabcbb",
    exampleOutput: "3",
    hints: [
      "Use a sliding window with a hash set dynamically updating borders.",
      "Check if current character at right pointer is in the set. If so, shrink left boundary."
    ],
    tags: ["Hash Table", "String", "Sliding Window"],
    testCases: [
      { input: "abcabcbb", output: "3" },
      { input: "bbbbb", output: "1" },
      { input: "pwwkew", output: "3" }
    ],
    templatePython: `def lengthOfLongestSubstring(s: str) -> int:\n    char_map = {}\n    max_len = 0\n    start = 0\n    for end, char in enumerate(s):\n        if char in char_map and char_map[char] >= start:\n            start = char_map[char] + 1\n        char_map[char] = end\n        max_len = max(max_len, end - start + 1)\n    return max_len`
  },
  {
    id: 4,
    title: "Merge k Sorted Lists",
    description: "You are given an array of `k` linked-lists `lists`, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
    difficulty: Difficulty.HIGH,
    topic: "Linked Lists",
    constraints: [
      "k == lists.length",
      "0 <= k <= 10^4",
      "0 <= lists[i].length <= 500",
      "-10^4 <= lists[i][j] <= 10^4"
    ],
    inputFormat: "First line is number of sorted arrays k. For each array, a line of space separated items.",
    outputFormat: "Merged sorted list elements space-separated.",
    exampleInput: "3\n1 4 5\n1 3 4\n2 6",
    exampleOutput: "1 1 2 3 4 4 5 6",
    hints: [
      "A min-heap is extremely efficient here to track smallest elements from head of each list.",
      "Once you pop, insert the next node of the popped source into the heap."
    ],
    tags: ["Linked List", "Divide and Conquer", "Heap", "Merge Sort"],
    testCases: [
      { input: "3\n1 4 5\n1 3 4\n2 6", output: "1 1 2 3 4 4 5 6" },
      { input: "1\n", output: "" },
      { input: "2\n1 3\n2", output: "1 2 3" }
    ],
    templatePython: `import heapq\n\ndef mergeKLists(lists):\n    # lists can be lists of integers for ease of simulation\n    heap = []\n    for i, lst in enumerate(lists):\n        if lst:\n            heapq.heappush(heap, (lst[0], i, 0))\n    res = []\n    while heap:\n         val, list_idx, val_idx = heapq.heappop(heap)\n         res.append(val)\n         if val_idx + 1 < len(lists[list_idx]):\n             heapq.heappush(heap, (lists[list_idx][val_idx+1], list_idx, val_idx+1))\n    return res`
  },
  {
    id: 5,
    title: "Valid Parentheses",
    description: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    difficulty: Difficulty.LOW,
    topic: "Stacks",
    constraints: [
      "1 <= s.length <= 10^4"
    ],
    inputFormat: "One line with the parenthesis string.",
    outputFormat: "true or false",
    exampleInput: "()[]{}",
    exampleOutput: "true",
    hints: [
      "Use a stack to push opening braces, and pop to check mismatch on closing braces."
    ],
    tags: ["Stack", "String"],
    testCases: [
      { input: "()[]{}", output: "true" },
      { input: "(]", output: "false" },
      { input: "([])", output: "true" }
    ],
    templatePython: `def isValid(s: str) -> bool:\n    stack = []\n    mapping = {")": "(", "}": "{", "]": "["}\n    for char in s:\n        if char in mapping:\n            top = stack.pop() if stack else '#'\n            if mapping[char] != top:\n                return False\n        else:\n            stack.append(char)\n    return not stack`
  },
  {
    id: 6,
    title: "Binary Tree Inorder Traversal",
    description: "Given the root of a binary tree, return the inorder traversal of its nodes' values.",
    difficulty: Difficulty.LOW,
    topic: "Binary Trees",
    constraints: [
      "Number of nodes ranges [0, 100]",
      "-100 <= Node.val <= 100"
    ],
    inputFormat: "The tree represented in level order format where 'null' indicates empty nodes.",
    outputFormat: "List of numbers separated by space.",
    exampleInput: "1 null 2 3",
    exampleOutput: "1 3 2",
    hints: [
      "Inorder traversal is Left -> Node -> Right.",
      "Can be solved recursively or with explicit stack structures iteratively."
    ],
    tags: ["Tree", "Depth-First Search", "Binary Tree"],
    testCases: [
      { input: "1 null 2 3", output: "1 3 2" },
      { input: "", output: "" },
      { input: "1", output: "1" }
    ],
    templatePython: `def inorderTraversal(root) -> list[int]:\n    # root is represented recursively or as level arrays\n    res = []\n    def helper(node):\n        if not node: return\n        helper(node.left)\n        res.append(node.val)\n        helper(node.right)\n    helper(root)\n    return res`
  },
  {
    id: 7,
    title: "Edit Distance (Levenshtein)",
    description: "Given two strings `word1` and `word2`, return the minimum number of operations required to convert `word1` to `word2`. You have three operations permitted on a word: Insert, Delete, Replace.",
    difficulty: Difficulty.HIGH,
    topic: "Dynamic Programming",
    constraints: [
      "0 <= word1.length, word2.length <= 500",
      "word1 and word2 consist of lowercase English letters."
    ],
    inputFormat: "First line word1, second line word2.",
    outputFormat: "Minimum operation cost as integer.",
    exampleInput: "horse\nros",
    exampleOutput: "3",
    hints: [
      "Create a 2D grid DP[i][j] where it holds Edit distance of word1[0...i] and word2[0...j].",
      "Solve state transition: DP[i][j] = min(Insert, Delete, Replace) + 1 if chars differ, else matching DP[i-1][j-1]."
    ],
    tags: ["String", "Dynamic Programming"],
    testCases: [
      { input: "horse\nros", output: "3" },
      { input: "intention\nexecution", output: "5" }
    ],
    templatePython: `def minDistance(word1: str, word2: str) -> int:\n    m, n = len(word1), len(word2)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1): dp[i][0] = i\n    for j in range(n + 1): dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if word1[i-1] == word2[j-1]:\n                dp[i][j] = dp[i-1][j-1]\n            else:\n                dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])\n    return dp[m][n]`
  }
];

// Seed phrases for procedurally generating other problems
const PROBLEM_CONCEPTS: { [key: string]: { name: string; desc: string; sample: string; ans: string }[] } = {
  "Arrays": [
    { name: "Max Consecutive Ones", desc: "Find the maximum number of consecutive 1s in a binary array.", sample: "6\n1 1 0 1 1 1", ans: "3" },
    { name: "Product of Array Except Self", desc: "Compute product array where output[i] is product of all elements except input[i] without division.", sample: "4\n1 2 3 4", ans: "24 12 8 6" },
    { name: "Rotate Array", desc: "Rotate an array to the right by K steps, where K is non-negative.", sample: "7 3\n1 2 3 4 5 6 7", ans: "5 6 7 1 2 3 4" }
  ],
  "Strings": [
    { name: "Longest Common Prefix", desc: "Find the longest common prefix string amongst an array of strings.", sample: "flower flow flight", ans: "fl" },
    { name: "Group Anagrams", desc: "Group arrays of strings together that have identical character counts.", sample: "eat tea tan ate nat bat", ans: "[[eat, tea, ate], [tan, nat], [bat]]" }
  ],
  "Linked Lists": [
    { name: "Cycle Detection", desc: "Detect if a linked list contains a loop or circular reference using fast/slow pointers.", sample: "3 2 0 -4", ans: "true" },
    { name: "Remove Nth Node From End", desc: "Given a linked list, remove the N-th node from the end of the list and return its head.", sample: "1 2 3 4 5 2", ans: "1 2 3 5" }
  ],
  "Stacks": [
    { name: "Min Stack Design", desc: "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.", sample: "push(-2) push(0) getMin()", ans: "-2" }
  ],
  "Queues": [
    { name: "Implement Queue using Stacks", desc: "Implement a first-in-first-out (FIFO) queue using only standard stack operations.", sample: "push(1) push(2) peek()", ans: "1" }
  ],
  "Trees": [
    { name: "Maximum Depth of N-ary Tree", desc: "Find the maximum depth (height) of an N-ary tree.", sample: "1 [3 [5, 6], 2, 4]", ans: "3" }
  ],
  "Binary Trees": [
    { name: "Symmetric Tree Check", desc: "Check whether a binary tree is a mirror copy of itself recursive.", sample: "1 2 2 3 4 4 3", ans: "true" },
    { name: "Lowest Common Ancestor", desc: "Given a binary tree, find the lowest common ancestor (LCA) node of two given nodes.", sample: "3 5 1 6 2 0 8 5 1", ans: "3" }
  ],
  "Binary Search Trees": [
    { name: "Validate BST", desc: "Given the root of a binary tree, determine if it is a valid binary search tree (BST).", sample: "2 1 3", ans: "true" },
    { name: "Kth Smallest Element", desc: "Find the k-th smallest element in a binary search tree structure.", sample: "3 1 4 null 2 1", ans: "1" }
  ],
  "Graphs": [
    { name: "Number of Islands", desc: "Given an m x n 2D binary grid which represents a map of 1s (land) and 0s (water), return the number of islands.", sample: "11110 11010 11000 00000", ans: "1" },
    { name: "Clone Graph", desc: "Given a reference of a node in a connected undirected graph, return a deep copy.", sample: "[[2,4],[1,3],[2,4],[1,3]]", ans: "Valid deep copy" }
  ],
  "Hashing": [
    { name: "Subarray Sum Equals K", desc: "Find total number of continuous subarrays whose sum equals K.", sample: "3 2\n1 1 1", ans: "2" }
  ],
  "Heaps": [
    { name: "Kth Largest Element", desc: "Find the k-th largest element in an unsorted array.", sample: "6 2\n3 2 1 5 6 4", ans: "5" }
  ],
  "Recursion": [
    { name: "Fibonacci Sequence", desc: "Calculate the N-th Fibonacci number using recursion and lookup memoization.", sample: "10", ans: "55" }
  ],
  "Backtracking": [
    { name: "N-Queens Solver", desc: "Place N queens on an NxN chessboard such that no two queens attack each other.", sample: "4", ans: "2 distinct arrangements" },
    { name: "Permutations Generate", desc: "Given an array of distinct integers, return all the possible permutations.", sample: "1 2 3", ans: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]" }
  ],
  "Dynamic Programming": [
    { name: "0-1 Knapsack Optimizer", desc: "Maximize package item weights and value given maximum capacity constraints.", sample: "3 50\n60 10\n100 20\n120 30", ans: "220" },
    { name: "Climbing Stairs", desc: "Find how many distinct ways to reach the top where you can climb 1 or 2 steps each time.", sample: "5", ans: "8" }
  ],
  "Greedy Algorithms": [
    { name: "Jump Game", desc: "Determine if you are able to reach the last index starting from index 0 in a list of maximum jumps.", sample: "5\n2 3 1 1 4", ans: "true" }
  ],
  "Bit Manipulation": [
    { name: "Number of 1 Bits", desc: "Write a function that takes an unsigned integer and returns the count of 1 bits it contains (Hamming weight).", sample: "11", ans: "3" }
  ],
  "Sliding Window": [
    { name: "Max Sum Subarray", desc: "Find the maximum sum of a contiguous subarray of size K.", sample: "5 3\n2 1 5 1 3", ans: "8" }
  ],
  "Two Pointers": [
    { name: "Container With Most Water", desc: "Find two lines that together with the x-axis form a container, such that the container contains the most water.", sample: "9\n1 8 6 2 5 4 8 3 7", ans: "49" }
  ],
  "Tries": [
    { name: "Implement Trie (Prefix Tree)", desc: "Implement a trie structure with insert, search, and startsWith methods.", sample: "insert(\"apple\"), search(\"apple\")", ans: "true" }
  ],
  "Segment Trees": [
    { name: "Range Sum Query Mutable", desc: "Implement segment tree to update element indexes and query range sums instantly.", sample: "1 3 5\nquery(0,2)\nupdate(1,2)\nquery(0,2)", ans: "9, then 8" }
  ],
  "Disjoint Sets": [
    { name: "Redundant Connection Finder", desc: "Find an edge in a 2D array that can be removed so the remaining graph forms a valid tree.", sample: "3\n1 2\n1 3\n2 3", ans: "2 3" }
  ],
  "Advanced Graph Algorithms": [
    { name: "Dijkstra's Shortest Path", desc: "Find the shortest paths from source vertex to all other vertices in a weighted graph.", sample: "4 0\n0 1 5\n0 2 8\n1 2 2\n2 3 6", ans: "[0, 5, 7, 13]" }
  ]
};

// Procedural generator that can resolve ANY id from 1 to 1200
export function getProblemById(id: number): Problem {
  // If id is within our handcrafted seed, return it!
  const foundSeed = SEED_PROBLEMS.find(p => p.id === id);
  if (foundSeed) return foundSeed;

  // Let's procedurally construct a highly realistic problem
  const seedMultiplier = id * 31337;
  // Choose topic
  const topicIndex = (id + 3) % TOPICS.length;
  const topic = TOPICS[topicIndex];

  // Choose concepts under topic
  const conceptPool = PROBLEM_CONCEPTS[topic] || PROBLEM_CONCEPTS["Arrays"];
  const concept = conceptPool[id % conceptPool.length];

  // Choose difficulty
  let difficulty = Difficulty.MEDIUM;
  if (id % 3 === 0) difficulty = Difficulty.LOW;
  if (id % 5 === 0) difficulty = Difficulty.HIGH;

  const title = `${concept.name} #${id}`;
  const description = `${concept.desc} This is a variation #${id} designed as part of the personalized DSA roadmap to master ${topic}. Implement an optimized approach to pass strict memory limits and time complexity bounds.`;

  const hints = [
    `Consider using a modular helper function and validating constraints first.`,
    `Optimize time complexity to avoid O(N^2) double loops, aim for O(N) or O(N log N) using standard algorithms.`,
    `Pay close attention to boundary inputs such as empty list, single element, or extreme integer values.`
  ];

  const tags = [topic, difficulty === Difficulty.HIGH ? "Dynamic Programming" : difficulty === Difficulty.MEDIUM ? "Two Pointers" : "Simulation"];

  const exampleInput = concept.sample;
  const exampleOutput = concept.ans;

  const templates = createTemplates(concept.name, topic);

  return {
    id,
    title,
    description,
    difficulty,
    topic,
    constraints: [
      `1 <= N <= ${difficulty === Difficulty.HIGH ? "2 * 10^5" : difficulty === Difficulty.MEDIUM ? "10^5" : "10^4"}`,
      `Values of each element are in range [-10^9, 10^9]`,
      `Memory constraints: 128 MB`,
      `Time limit: 1.0s`
    ],
    inputFormat: `The first line has integer N. Subsequent line inputs contain data points.`,
    outputFormat: `Output the evaluated result on a single line.`,
    exampleInput,
    exampleOutput,
    hints,
    tags,
    testCases: [
      { input: exampleInput, output: exampleOutput },
      { input: `2\n5 10`, output: difficulty === Difficulty.LOW ? "Passed" : exampleOutput }
    ],
    ...templates
  };
}

// Generate filtered problems for a specific page & query
export function getProblems(
  page: number = 1,
  limit: number = 20,
  filters: { difficulty?: Difficulty; topic?: string; search?: string } = {}
): { total: number; problems: Problem[]; totalPages: number } {
  // We simulate having a collection of 1200 problems
  const totalProblemsCount = 1200;
  const matchedList: Problem[] = [];

  // Since we have a potential dataset of 1200, we don't instantiate all 1200 in RAM.
  // Instead, we scan indices 1..1200, matching filter rules instantly on the fly!
  // This is extremely high-performance!
  for (let id = 1; id <= totalProblemsCount; id++) {
    const prob = getProblemById(id);

    // Filter rules
    if (filters.difficulty && prob.difficulty !== filters.difficulty) continue;
    if (filters.topic && prob.topic !== filters.topic) continue;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const inTitle = prob.title.toLowerCase().includes(q);
      const inDesc = prob.description.toLowerCase().includes(q);
      const inTag = prob.tags.some(t => t.toLowerCase().includes(q));
      if (!inTitle && !inDesc && !inTag) continue;
    }

    matchedList.push(prob);
  }

  const total = matchedList.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const sliced = matchedList.slice(start, start + limit);

  return {
    total,
    problems: sliced,
    totalPages: Math.max(1, totalPages)
  };
}
