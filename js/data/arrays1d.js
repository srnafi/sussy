/* Section VII — 1D arrays. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES.arrays1d = [
  {
    id: "ar-01", section: "arrays1d", topic: "model", type: "mcq", level: 1,
    prompt: "For an array of size N, which indices are valid?",
    options: ["1 … N", "0 … N", "0 … N−1", "1 … N−1"],
    answer: 2,
    why: ["Indices start at 0.", "Index N is one past the end.", "Correct: 0 through N−1.", "Index 0 is valid."],
    hints: ["The first cell is index 0.", "The last cell is one less than the size."],
    solution: ["Valid indices are <code>0 … N−1</code>.", "For N = 5 the indices are 0, 1, 2, 3, 4."],
    explanation: "0 to N−1.",
    source: "S16 p. 120"
  },
  {
    id: "ar-02", section: "arrays1d", topic: "model", type: "short", level: 1,
    prompt: "How many cells does <code>T[4]</code> contain?",
    accept: ["4"],
    hints: ["The number in brackets is the size.", "Do not add one."],
    solution: ["<code>T[4]</code> has 4 cells, indexed 0, 1, 2, 3.", "The size is the number in brackets, not the last index."],
    source: "S16 p. 120"
  },
  {
    id: "ar-03", section: "arrays1d", topic: "initialisation", type: "mcq", level: 1,
    prompt: "What are the cell values immediately after declaring an array?",
    options: ["All zero", "Undefined / uninitialised", "All one", "The index values"],
    answer: 1,
    why: ["Some languages zero-fill, but the course's model does not.", "Correct: declaration does not initialise.", "There is no default of one.", "Cells do not store their index."],
    hints: ["The deck says the values are not defined.", "In C they contain whatever was in memory."],
    solution: ["Declaration reserves cells but does not set values.", "In C the cells contain garbage until you assign them."],
    explanation: "Declaration ≠ initialisation.",
    source: "S16 p. 121"
  },
  {
    id: "ar-04", section: "arrays1d", topic: "model", type: "short", level: 1,
    prompt: "What is the index of the first cell of an array?",
    accept: ["0", "zero"],
    hints: ["Arrays are zero-based in this course.", "The first cell is not 1."],
    solution: ["The first cell is index 0.", "This is the zero-based convention used throughout the course."],
    source: "S16 p. 120"
  },
  {
    id: "ar-05", section: "arrays1d", topic: "access", type: "mcq", level: 1,
    prompt: "Which cell does <code>T[1]</code> designate?",
    options: ["The first cell", "The second cell", "The last cell", "The whole array"],
    answer: 1,
    why: ["The first cell is T[0].", "Correct: index 1 is the second cell.", "The last cell is T[N−1].", "T[1] is one cell."],
    hints: ["Counting starts at 0.", "0 is first, 1 is second."],
    solution: ["<code>T[0]</code> is first; <code>T[1]</code> is second.", "This off-by-one is the most common array bug."],
    explanation: "Index 1 = second cell.",
    source: "S16 p. 122"
  },
  {
    id: "ar-06", section: "arrays1d", topic: "bounds", type: "short", level: 2,
    prompt: "Is <code>T[3]</code> valid for an array of size 5? Answer TRUE or FALSE.",
    accept: ["true", "yes", "1"],
    hints: ["Valid indices are 0 … 4.", "3 is inside that range."],
    solution: ["Size 5 means indices 0, 1, 2, 3, 4.", "3 is valid, so TRUE."],
    source: "S16 p. 120"
  },
  {
    id: "ar-07", section: "arrays1d", topic: "bounds", type: "mcq", level: 2,
    prompt: "What happens in C when you read <code>T[N]</code> for an array of size N?",
    options: ["It returns 0", "It is out of bounds and undefined behaviour", "It wraps to T[0]", "The compiler always stops you"],
    answer: 1,
    why: ["There is no automatic zero.", "Correct: it reads memory beyond the array.", "C does not wrap indices.", "C does not check at run time."],
    hints: ["C does not check array bounds.", "Index N is one past the last valid cell."],
    solution: ["<code>T[N]</code> is out of bounds.", "C reads or writes whatever memory lies there: undefined behaviour, which may appear to work."],
    explanation: "Out of bounds = undefined behaviour.",
    source: "S16 p. 123"
  },
  {
    id: "ar-08", section: "arrays1d", topic: "fill", type: "short", level: 1,
    prompt: "Fill <code>T[0..4]</code> with the values 0, 2, 4, 6, 8. What is <code>T[4]</code>?",
    accept: ["8"],
    hints: ["The pattern is 2i.", "i = 4."],
    solution: ["T[i] = 2i, so T[4] = 8.", "The full array is [0, 2, 4, 6, 8]."],
    source: "S16 p. 124"
  },
  {
    id: "ar-09", section: "arrays1d", topic: "fill", type: "code", level: 2,
    prompt: "Write a Python function <code>fill_pattern(n)</code> returning an array where <code>T[i] = 2*i + 3</code>. Test n = 5.",
    hints: ["Create a list of n zeros.", "Loop i from 0 to n−1."],
    solution: ["<code>T = [0] * n</code>.", "For i in range(n): T[i] = 2*i + 3.", "Return T; for n = 5 the result is [3, 5, 7, 9, 11]."],
    modelAnswer: "def fill_pattern(n):\n    T = [0] * n\n    for i in range(n):\n        T[i] = 2 * i + 3\n    return T\n\nprint(fill_pattern(5))  # [3, 5, 7, 9, 11]",
    modelLang: "python",
    rubric: ["Allocates n cells.", "Uses the index in the formula.", "Fills every cell.", "Returns [3, 5, 7, 9, 11] for n = 5."],
    source: "S16 p. 124"
  },
  {
    id: "ar-10", section: "arrays1d", topic: "fill", type: "short", level: 2,
    prompt: "Fill <code>T[0..4]</code> with <code>T[i] = 3i + 8</code>. What is <code>T[4]</code>?",
    accept: ["20"],
    hints: ["Substitute i = 4.", "3 × 4 + 8."],
    solution: ["T[4] = 3×4 + 8 = 20.", "The array is [8, 11, 14, 17, 20]."],
    source: "S16 p. 126"
  },
  {
    id: "ar-11", section: "arrays1d", topic: "fill", type: "short", level: 2,
    prompt: "Fill <code>T[0..4]</code> with <code>T[i] = i² − 1</code>. What is <code>T[4]</code>?",
    accept: ["15"],
    hints: ["4² = 16.", "Subtract 1."],
    solution: ["T[4] = 16 − 1 = 15.", "The array is [−1, 0, 3, 8, 15]."],
    source: "S16 p. 126"
  },
  {
    id: "ar-12", section: "arrays1d", topic: "sum", type: "mcq", level: 1,
    prompt: "How many passes over the array does a sum need?",
    options: ["One", "Two", "n passes", "One pass per pair"],
    answer: 0,
    why: ["Correct: one left-to-right pass accumulates the total.", "Only one accumulator is needed.", "That would be n² work.", "Pairs are not needed."],
    hints: ["Add each element once.", "One running total."],
    solution: ["One pass: <code>total ← 0; For i ← 0 to N−1: total ← total + T[i]</code>.", "The work is O(n)."],
    explanation: "One pass.",
    source: "S16 p. 125"
  },
  {
    id: "ar-13", section: "arrays1d", topic: "sum", type: "short", level: 1,
    prompt: "What is the sum of [4, 8, 15, 16, 23]?",
    accept: ["66"],
    hints: ["Add left to right.", "4+8=12; +15=27; +16=43; +23."],
    solution: ["4 + 8 + 15 + 16 + 23 = 66.", "One left-to-right pass gives the total."],
    source: "S16 p. 125"
  },
  {
    id: "ar-14", section: "arrays1d", topic: "average", type: "short", level: 1,
    prompt: "What is the average of [4, 8, 15, 16, 23]?",
    accept: ["13.2", "66/5"],
    hints: ["Divide the sum by the number of elements.", "66 / 5."],
    solution: ["Sum = 66; count = 5.", "Average = 66 / 5 = 13.2."],
    source: "S16 p. 125"
  },
  {
    id: "ar-15", section: "arrays1d", topic: "sum and average", type: "code", level: 2,
    prompt: "Write <code>sum_average(T)</code> returning both the sum and the average. Handle the empty array. Test [4, 8, 15, 16, 23].",
    hints: ["Return (0.0, 0.0) for an empty array.", "One pass is enough."],
    solution: ["If not T, return (0.0, 0.0).", "total = sum(T).", "Return (total, total / len(T)); for the example it is (66, 13.2)."],
    modelAnswer: "def sum_average(T):\n    if not T:\n        return 0.0, 0.0\n    total = 0\n    for x in T:\n        total += x\n    return total, total / len(T)\n\nprint(sum_average([4, 8, 15, 16, 23]))  # (66, 13.2)",
    modelLang: "python",
    rubric: ["Handles the empty array.", "Accumulates the sum in one pass.", "Divides by len(T), not a hard-coded size.", "Returns both values."],
    source: "S16 p. 125"
  },
  {
    id: "ar-16", section: "arrays1d", topic: "max min", type: "mcq", level: 2,
    prompt: "Where should a maximum search start its champion?",
    options: ["At 0", "At T[0]", "At T[N−1]", "At the average"],
    answer: 1,
    why: ["0 fails for all-negative arrays.", "Correct: the first element is a real value from the data.", "Starting at the last element also works, but the convention is T[0].", "The average is not a candidate."],
    hints: ["The champion must be a value that actually occurs.", "All-negative arrays expose a 0 start."],
    solution: ["Start with <code>max ← T[0]</code>.", "Then scan from index 1 and update when a larger value appears."],
    explanation: "Start at T[0].",
    source: "S16 p. 127"
  },
  {
    id: "ar-17", section: "arrays1d", topic: "max min", type: "short", level: 1,
    prompt: "What is the maximum of [7, 3, 9, 1, 5]?",
    accept: ["9"],
    hints: ["Track the largest seen so far.", "9 is greater than 7."],
    solution: ["max starts at 7; 9 beats it; nothing later beats 9.", "The maximum is 9."],
    source: "S16 p. 127"
  },
  {
    id: "ar-18", section: "arrays1d", topic: "max min", type: "short", level: 1,
    prompt: "What is the minimum of [7, 3, 9, 1, 5]?",
    accept: ["1"],
    hints: ["Track the smallest seen so far.", "1 is less than 3."],
    solution: ["min starts at 7; 3 beats it; 1 beats 3.", "The minimum is 1."],
    source: "S16 p. 127"
  },
  {
    id: "ar-19", section: "arrays1d", topic: "max min", type: "code", level: 2,
    prompt: "Write <code>max_min(T)</code> returning the maximum and minimum in one pass. Raise an error for an empty array. Test [7, 3, 9, 1, 5].",
    hints: ["Start both at T[0].", "Scan from index 1."],
    solution: ["If not T, raise ValueError.", "largest = smallest = T[0].", "For x in T[1:]: update both.", "Return (largest, smallest); the example gives (9, 1)."],
    modelAnswer: "def max_min(T):\n    if not T:\n        raise ValueError(\"empty array\")\n    largest = smallest = T[0]\n    for x in T[1:]:\n        if x > largest:\n            largest = x\n        if x < smallest:\n            smallest = x\n    return largest, smallest\n\nprint(max_min([7, 3, 9, 1, 5]))  # (9, 1)",
    modelLang: "python",
    rubric: ["Rejects the empty array.", "Starts both records at T[0].", "Updates max and min independently.", "Returns (9, 1) for the example."],
    source: "S16 p. 127"
  },
  {
    id: "ar-20", section: "arrays1d", topic: "search", type: "mcq", level: 1,
    prompt: "What does a linear search return when the target is absent?",
    options: ["0", "−1", "N", "The last element"],
    answer: 1,
    why: ["0 is a valid index.", "Correct: −1 is the conventional “not found” sentinel.", "N is out of bounds.", "The last element is unrelated to the target."],
    hints: ["The sentinel must not be a valid index.", "Valid indices are ≥ 0."],
    solution: ["Return −1 when the target is not found.", "This is safe because −1 is never a valid index."],
    explanation: "−1 = not found.",
    source: "S16 p. 129"
  },
  {
    id: "ar-21", section: "arrays1d", topic: "search", type: "short", level: 1,
    prompt: "Linear search for 16 in [4, 8, 15, 16, 23]. What index is returned?",
    accept: ["3"],
    hints: ["Count from 0: 4 is index 0.", "16 is the fourth element."],
    solution: ["Index 0: 4; 1: 8; 2: 15; 3: 16.", "The search returns 3."],
    source: "S16 p. 129"
  },
  {
    id: "ar-22", section: "arrays1d", topic: "search", type: "short", level: 1,
    prompt: "Linear search for 99 in [4, 8, 15, 16, 23]. What is returned?",
    accept: ["-1", "−1"],
    hints: ["99 is not in the array.", "Use the not-found sentinel."],
    solution: ["All five cells are checked; none equals 99.", "The search returns −1."],
    source: "S16 p. 129"
  },
  {
    id: "ar-23", section: "arrays1d", topic: "search", type: "code", level: 2,
    prompt: "Write <code>linear_search(T, target)</code> returning the index of the first occurrence, or −1. Test with 16 and 99.",
    hints: ["Use enumerate.", "Return immediately when found."],
    solution: ["For i, x in enumerate(T): if x == target, return i.", "After the loop, return −1.", "16 → 3; 99 → −1."],
    modelAnswer: "def linear_search(T, target):\n    for i, x in enumerate(T):\n        if x == target:\n            return i\n    return -1\n\nprint(linear_search([4, 8, 15, 16, 23], 16))  # 3\nprint(linear_search([4, 8, 15, 16, 23], 99))  # -1",
    modelLang: "python",
    rubric: ["Scans left to right.", "Returns the first matching index.", "Returns −1 after the loop.", "Handles both test cases."],
    source: "S16 p. 129"
  },
  {
    id: "ar-24", section: "arrays1d", topic: "reverse", type: "mcq", level: 2,
    prompt: "How does an in-place reverse work?",
    options: ["Copy the array into a new one", "Swap the ends and walk inward", "Sort the array", "Sum the elements"],
    answer: 1,
    why: ["That uses extra memory; in-place means no copy.", "Correct: swap T[left] with T[right], then move both pointers.", "Sorting does not reverse.", "Summing is unrelated."],
    hints: ["Two pointers, one at each end.", "Stop when they meet or cross."],
    solution: ["left = 0, right = N−1.", "While left &lt; right: swap T[left] and T[right]; left++; right−−.", "The middle element (odd N) stays put."],
    explanation: "Two pointers, swap inward.",
    source: "S16 p. 130"
  },
  {
    id: "ar-25", section: "arrays1d", topic: "reverse", type: "short", level: 1,
    prompt: "Reverse [10, 20, 30, 40, 50]. What is the result?",
    accept: ["[50, 40, 30, 20, 10]", "50,40,30,20,10", "50 40 30 20 10"],
    hints: ["Swap the first and last.", "Then swap the second and fourth."],
    solution: ["Swap 10↔50: [50, 20, 30, 40, 10].", "Swap 20↔40: [50, 40, 30, 20, 10].", "The middle 30 stays."],
    source: "S16 p. 130"
  },
  {
    id: "ar-26", section: "arrays1d", topic: "reverse", type: "code", level: 2,
    prompt: "Write <code>reverse_in_place(T)</code> using two pointers. Test [10, 20, 30, 40, 50].",
    hints: ["left = 0; right = len(T) − 1.", "Swap and move inward."],
    solution: ["While left &lt; right: swap T[left], T[right]; left += 1; right −= 1.", "The example becomes [50, 40, 30, 20, 10]."],
    modelAnswer: "def reverse_in_place(T):\n    left, right = 0, len(T) - 1\n    while left < right:\n        T[left], T[right] = T[right], T[left]\n        left += 1\n        right -= 1\n\na = [10, 20, 30, 40, 50]\nreverse_in_place(a)\nprint(a)  # [50, 40, 30, 20, 10]",
    modelLang: "python",
    rubric: ["Uses two indices.", "Swaps the ends.", "Moves inward until they cross.", "Does not allocate a second array."],
    source: "S16 p. 130"
  },
  {
    id: "ar-27", section: "arrays1d", topic: "char arrays", type: "mcq", level: 2,
    prompt: "What does <code>['L', 'M', 'M', 'J', 'V', 'S', 'D']</code> represent?",
    options: ["Seven integers", "The initials of the days in French", "A single string", "An empty array"],
    answer: 1,
    why: ["The elements are characters.", "Correct: Lundi, Mardi, Mercredi, Jeudi, Vendredi, Samedi, Dimanche.", "It is an array of seven characters, not one string.", "It has seven elements."],
    hints: ["Read the initials: L, M, M, J, V, S, D.", "The course is French."],
    solution: ["The array stores the first letters of the French day names.", "Each cell is one character; the index selects the day."],
    explanation: "Character array of day initials.",
    source: "S16 p. 136"
  },
  {
    id: "ar-28", section: "arrays1d", topic: "frequency", type: "written", level: 2,
    prompt: "Write the algorithm that counts how many times a value <code>x</code> occurs in an array T of 10 integers.",
    hints: ["One pass with a counter.", "Increment only on equality."],
    solution: ["Set count ← 0.", "For i ← 0 to 9: if T[i] = x then count ← count + 1.", "Write count."],
    modelAnswer: "Algorithm Frequency\nVariables i, x, count : integers\n          T[10] : integers\nBegin\n    Read(T)\n    Write(\"Value to count?\")\n    Read(x)\n    count ← 0\n    For i ← 0 to 9 Do\n        If T[i] = x Then\n            count ← count + 1\n        EndIf\n    EndFor\n    Write(\"Occurrences: \", count)\nEnd",
    modelLang: "text",
    rubric: ["Initialises the counter to 0.", "Scans every cell.", "Increments only on equality.", "Writes the final count."],
    source: "S16 p. 159"
  }
];
