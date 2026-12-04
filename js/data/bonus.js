/* Section X — Beyond the decks: Big-O and Python. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES.bonus = [
  {
    id: "bo-01", section: "bonus", topic: "big-o", type: "mcq", level: 1,
    prompt: "What question does Big-O answer?",
    options: ["How many lines does the program have?", "How does the work grow when the input grows?", "How fast is this machine?", "How much memory does the compiler use?"],
    answer: 1,
    why: ["Line count is not growth.", "Correct: growth rate as n grows.", "Machine speed is a constant factor.", "Compiler memory is unrelated."],
    hints: ["The key is the shape of the growth, not the exact time.", "If n doubles, what happens?"],
    solution: ["Big-O describes how the running time or extra memory grows with the input size.", "Constants and lower terms are dropped."],
    explanation: "Growth, not line count.",
    source: "Guide 1, Part 1"
  },
  {
    id: "bo-02", section: "bonus", topic: "big-o", type: "short", level: 1,
    prompt: "Simplify <code>3n + 5</code> to Big-O notation.",
    accept: ["O(n)", "o(n)", "n"],
    hints: ["Drop the constant 3.", "Drop the lower term 5."],
    solution: ["3n + 5 → O(n).", "The linear term dominates as n grows."],
    source: "Guide 1, Part 1"
  },
  {
    id: "bo-03", section: "bonus", topic: "big-o", type: "short", level: 1,
    prompt: "Simplify <code>n² + 100n</code> to Big-O notation.",
    accept: ["O(n²)", "o(n²)", "n²", "n^2", "O(n^2)"],
    hints: ["The largest term dominates.", "n² grows faster than 100n."],
    solution: ["n² + 100n → O(n²).", "The 100n term is lower-order."],
    source: "Guide 1, Part 1"
  },
  {
    id: "bo-04", section: "bonus", topic: "big-o", type: "mcq", level: 1,
    prompt: "Which algorithm is O(1)?",
    options: ["Sum of an array of n elements", "Sum of two numbers", "A loop inside a loop", "Linear search"],
    answer: 1,
    why: ["A sum is O(n).", "Correct: fixed work, no dependence on n.", "Nested loops are O(n²).", "Linear search is O(n)."],
    hints: ["O(1) means the work does not depend on the input size.", "Adding two numbers is one operation."],
    solution: ["Sum of two numbers: one addition, O(1).", "The other options grow with n."],
    explanation: "Fixed work = O(1).",
    source: "Guide 1, Part 1"
  },
  {
    id: "bo-05", section: "bonus", topic: "big-o", type: "mcq", level: 1,
    prompt: "Which algorithm is O(n)?",
    options: ["Maximum of three numbers", "Sum of an array of n elements", "Multiplication table of size n × n", "Distance between two points"],
    answer: 1,
    why: ["Max of three is O(1).", "Correct: one pass over n elements.", "The table is O(n²).", "Distance is O(1)."],
    hints: ["One pass over the data.", "The work grows linearly with the array size."],
    solution: ["Sum of an array: one addition per element, O(n).", "Max of three and distance are fixed-work O(1)."],
    explanation: "One pass = O(n).",
    source: "Guide 1, Part 1"
  },
  {
    id: "bo-06", section: "bonus", topic: "big-o", type: "mcq", level: 2,
    prompt: "Which algorithm is O(n²)?",
    options: ["Linear search", "Selection sort", "Sum of two numbers", "Sum of an array"],
    answer: 1,
    why: ["Linear search is O(n).", "Correct: a loop inside a loop over the same data.", "Sum of two is O(1).", "Sum of an array is O(n)."],
    hints: ["Look for a loop inside a loop.", "Selection sort scans the remaining suffix for each position."],
    solution: ["Selection sort: for each of n positions, scan up to n remaining cells — O(n²).", "Linear search and array sum are O(n)."],
    explanation: "Nested loops over the data = O(n²).",
    source: "Guide 1, Part 1"
  },
  {
    id: "bo-07", section: "bonus", topic: "python", type: "short", level: 1,
    prompt: "In Python, what is <code>7 // 2</code>?",
    accept: ["3"],
    hints: ["// is floor division.", "It truncates toward negative infinity."],
    solution: ["<code>7 // 2</code> is 3.", "The remainder is discarded; use <code>7 % 2</code> for it."],
    source: "Guide 1, Part 5"
  },
  {
    id: "bo-08", section: "bonus", topic: "python", type: "short", level: 1,
    prompt: "In Python, what is <code>7 / 2</code>?",
    accept: ["3.5"],
    hints: ["/ is true division in Python 3.", "It keeps the decimal part."],
    solution: ["<code>7 / 2</code> is 3.5.", "Use <code>//</code> for integer division."],
    source: "Guide 1, Part 5"
  },
  {
    id: "bo-09", section: "bonus", topic: "logic", type: "mcq", level: 2,
    prompt: "In Python, which expression is equivalent to <code>not (A and B)</code>?",
    options: ["(not A) and (not B)", "(not A) or (not B)", "A or B", "not A and B"],
    answer: 1,
    why: ["That is the dual form, not equivalent.", "Correct: De Morgan flips AND to OR.", "This is not equivalent.", "This is not equivalent."],
    hints: ["Negate each side and flip the operator.", "AND becomes OR."],
    solution: ["<code>not (A and B) = (not A) or (not B)</code>.", "The dual is <code>not (A or B) = (not A) and (not B)</code>."],
    explanation: "De Morgan.",
    source: "Guide 2, Part 1"
  },
  {
    id: "bo-10", section: "bonus", topic: "logic", type: "mcq", level: 2,
    prompt: "In <code>if b != 0 and a / b > 2:</code>, why does the guard prevent a division by zero?",
    options: ["Because Python evaluates both sides always", "Because <code>and</code> short-circuits when the left side is false", "Because division is lazy", "It does not prevent it"],
    answer: 1,
    why: ["Python does not always evaluate both sides.", "Correct: a false left side skips the right side.", "Division is not lazy.", "The guard does prevent it."],
    hints: ["Short-circuit evaluation.", "If b == 0, the left side is false."],
    solution: ["<code>and</code> evaluates left to right and stops at the first false operand.", "When b == 0, <code>b != 0</code> is false, so <code>a / b</code> is never evaluated."],
    explanation: "Short-circuit protects the division.",
    source: "Guide 2, Part 1"
  }
];
