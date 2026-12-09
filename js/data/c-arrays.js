/* Section C4 — Arrays in C (from S16 chapter VII). */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES["c-arrays"] = [
  {
    id: "ca-01", section: "c-arrays", topic: "indices", type: "mcq", level: 1,
    prompt: "Which indices are valid for <code>int T[10];</code>?",
    options: ["0 to 9", "1 to 10", "0 to 10", "1 to 9"],
    answer: 0,
    why: ["Correct: 10 cells, indices 0 … 9.", "C arrays start at 0, so 1 … 10 skips T[0] and overruns by one.", "T[10] is one past the last cell.", "This is off by one at both ends."],
    hints: ["The first index is 0.", "The last index is size − 1."],
    solution: ["A size-10 array has cells 0 through 9.", "<code>T[10]</code> does not exist."],
    explanation: "Size 10 → indices 0–9.",
    source: "S16 p. 120"
  },
  {
    id: "ca-02", section: "c-arrays", topic: "initialisation", type: "mcq", level: 1,
    prompt: "What do the cells of a local array contain immediately after <code>int T[10];</code>?",
    options: ["Indeterminate values", "All zeros", "All ones", "The previous program's data"],
    answer: 0,
    why: ["Correct: a local array is not initialised; the values are indeterminate.", "Only static/global arrays are zero-initialised.", "C never fills an array with ones automatically.", "You cannot rely on any previous contents."],
    hints: ["Declaration is not initialisation.", "The course says the cells are not defined."],
    solution: ["A local array declaration only reserves space.", "Write a value into each cell before reading it."],
    explanation: "Local arrays start with indeterminate values.",
    source: "S16 p. 121"
  },
  {
    id: "ca-03", section: "c-arrays", topic: "2D size", type: "short", level: 1,
    prompt: "How many integer cells does <code>int M[3][4];</code> contain?",
    accept: ["12", "twelve"],
    hints: ["Multiply the row count by the column count.", "3 rows of 4 cells."],
    solution: ["A 3 × 4 matrix has 3 × 4 = 12 cells.", "Valid row indices are 0–2 and column indices 0–3."],
    explanation: "3 × 4 = 12 cells.",
    source: "S16 p. 119"
  },
  {
    id: "ca-04", section: "c-arrays", topic: "fill pattern", type: "code", level: 2,
    prompt: "Write a program that fills an array of 10 integers with <code>0, 2, 4, …</code> and then prints it.",
    hints: ["Cell i receives <code>i * 2</code>.", "Use one loop to fill and a second loop to print."],
    solution: [
      "Declare <code>int t[10];</code>.",
      "For <code>i = 0 … 9</code>, set <code>t[i] = i * 2</code>.",
      "Print the cells with a second loop."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10], i;\n\n    for (i = 0; i < 10; i++) {\n        t[i] = i * 2;\n    }\n\n    for (i = 0; i < 10; i++) {\n        printf(\"%d \", t[i]);\n    }\n    printf(\"\\n\");\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Declares an array of 10 integers.",
      "Fills it with i * 2.",
      "Uses a second loop to print.",
      "Stays inside indices 0–9."
    ],
    source: "S16 p. 132"
  },
  {
    id: "ca-05", section: "c-arrays", topic: "sum and average", type: "code", level: 2,
    prompt: "Write a program that reads 10 integers into an array, then prints their sum and average.",
    hints: ["Accumulate the sum in a loop after reading.", "Cast the sum to <code>float</code> before dividing by 10."],
    solution: [
      "Read the 10 values into <code>t</code>.",
      "Add each cell to <code>sum</code>.",
      "Compute <code>(float)sum / 10</code> and print both results."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10], i, sum = 0;\n    float average;\n\n    printf(\"Enter 10 integers: \");\n    for (i = 0; i < 10; i++) {\n        scanf(\"%d\", &t[i]);\n    }\n\n    for (i = 0; i < 10; i++) {\n        sum += t[i];\n    }\n\n    average = (float)sum / 10;\n    printf(\"sum = %d\\n\", sum);\n    printf(\"average = %.2f\\n\", average);\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Reads exactly 10 values.",
      "Accumulates the sum over the array.",
      "Casts before dividing.",
      "Prints sum and average."
    ],
    source: "S16 p. 133"
  },
  {
    id: "ca-06", section: "c-arrays", topic: "max and min", type: "code", level: 2,
    prompt: "Write a program that reads 10 integers into an array and prints the maximum and the minimum.",
    hints: ["Start both from <code>t[0]</code>, not from 0.", "Update both in one pass."],
    solution: [
      "Read the array.",
      "Set <code>max = min = t[0]</code>.",
      "For each cell, update max when larger and min when smaller."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10], i, max, min;\n\n    printf(\"Enter 10 integers: \");\n    for (i = 0; i < 10; i++) {\n        scanf(\"%d\", &t[i]);\n    }\n\n    max = t[0];\n    min = t[0];\n\n    for (i = 1; i < 10; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n        if (t[i] < min) {\n            min = t[i];\n        }\n    }\n\n    printf(\"max = %d\\n\", max);\n    printf(\"min = %d\\n\", min);\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Initialises max and min from the first cell.",
      "Scans every remaining cell.",
      "Updates max and min correctly.",
      "Prints both values."
    ],
    source: "S16 p. 134"
  },
  {
    id: "ca-07", section: "c-arrays", topic: "search", type: "code", level: 2,
    prompt: "Given <code>int t[10] = {83, 66, 12, 34, 55, 76, 100, 7, 99, 41};</code>, read a value and print its index, or <code>-1</code> when it is absent.",
    hints: ["Start the result at -1.", "Stop at the first match with <code>break</code>."],
    solution: [
      "Initialise <code>found = -1</code>.",
      "Loop over the array and set <code>found = i</code> when <code>t[i] == value</code>.",
      "Break on the first match, then print <code>found</code>."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10] = {83, 66, 12, 34, 55, 76, 100, 7, 99, 41};\n    int value, i, found = -1;\n\n    printf(\"Value: \");\n    scanf(\"%d\", &value);\n\n    for (i = 0; i < 10; i++) {\n        if (t[i] == value) {\n            found = i;\n            break;\n        }\n    }\n\n    printf(\"index = %d\\n\", found);\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Initialises the result to -1.",
      "Compares each cell with the target.",
      "Stores the index of the first match.",
      "Prints -1 when there is no match."
    ],
    source: "S16 p. 135"
  },
  {
    id: "ca-08", section: "c-arrays", topic: "frequency", type: "code", level: 2,
    prompt: "Given an array of 10 integers, read a value and count how many times it appears.",
    hints: ["Use a counter initialised to 0.", "Increment it whenever a cell equals the value."],
    solution: [
      "Read the array and the target value.",
      "Scan the array and increment <code>count</code> on every match.",
      "Print the count."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10], i, value, count = 0;\n\n    printf(\"Enter 10 integers: \");\n    for (i = 0; i < 10; i++) {\n        scanf(\"%d\", &t[i]);\n    }\n\n    printf(\"Value: \");\n    scanf(\"%d\", &value);\n\n    for (i = 0; i < 10; i++) {\n        if (t[i] == value) {\n            count++;\n        }\n    }\n\n    printf(\"count = %d\\n\", count);\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Reads the array and the target.",
      "Initialises a counter.",
      "Increments on every match, without breaking.",
      "Prints the total count."
    ],
    source: "S16 p. 135 · extension"
  },
  {
    id: "ca-09", section: "c-arrays", topic: "reverse", type: "code", level: 2,
    prompt: "Write a program that reads 10 integers into an array and prints them in reverse order.",
    hints: ["The last valid index is 9.", "Walk the array backwards with <code>i--</code>."],
    solution: [
      "Read the 10 values.",
      "Loop <code>i = 9</code> down to 0.",
      "Print <code>t[i]</code> each time."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10], i;\n\n    printf(\"Enter 10 integers: \");\n    for (i = 0; i < 10; i++) {\n        scanf(\"%d\", &t[i]);\n    }\n\n    for (i = 9; i >= 0; i--) {\n        printf(\"%d \", t[i]);\n    }\n    printf(\"\\n\");\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Reads 10 values.",
      "Starts the print loop at index 9.",
      "Decrements to 0 inclusive.",
      "Prints every cell once."
    ],
    source: "S16 p. 133 · extension"
  },
  {
    id: "ca-10", section: "c-arrays", topic: "char arrays", type: "code", level: 2,
    prompt: "Write a program that initialises an array with the initials of the seven days (<code>L M M J V S D</code>) and prints them one per line.",
    hints: ["The element type is <code>char</code>.", "Print each cell with <code>%c</code>."],
    solution: [
      "Declare <code>char days[7] = {'L','M','M','J','V','S','D'};</code>.",
      "Loop from 0 to 6.",
      "Print each cell with <code>%c</code> and a newline."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    char days[7] = {'L', 'M', 'M', 'J', 'V', 'S', 'D'};\n    int i;\n\n    for (i = 0; i < 7; i++) {\n        printf(\"%c\\n\", days[i]);\n    }\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Declares a char array of size 7.",
      "Initialises all seven initials.",
      "Loops over indices 0–6.",
      "Prints each with %c."
    ],
    source: "S16 p. 136"
  },
  {
    id: "ca-11", section: "c-arrays", topic: "2D declaration", type: "mcq", level: 2,
    prompt: "Which line declares a 2 × 3 integer matrix?",
    options: ["<code>int M[2][3];</code>", "<code>int M[3][2];</code>", "<code>int M[2, 3];</code>", "<code>int M[2 * 3];</code>"],
    answer: 0,
    why: ["Correct: 2 rows and 3 columns.", "This is 3 rows and 2 columns.", "C does not use a comma between dimensions.", "This is a one-dimensional array of 6 cells."],
    hints: ["Rows come first, columns second.", "Each dimension has its own brackets."],
    solution: ["A 2 × 3 matrix is <code>int M[2][3];</code>.", "Rows are indexed 0–1 and columns 0–2."],
    explanation: "Rows first, columns second.",
    source: "S16 p. 119"
  },
  {
    id: "ca-12", section: "c-arrays", topic: "matrix diagonal", type: "code", level: 3,
    prompt: "Write a program that reads a 3 × 3 integer matrix and prints the sum of its main diagonal.",
    hints: ["The main diagonal is the cells where the row index equals the column index.", "After reading, only <code>m[i][i]</code> is needed."],
    solution: [
      "Read the matrix with two nested loops.",
      "Loop <code>i = 0 … 2</code> and add <code>m[i][i]</code> to the sum.",
      "Print the sum."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int m[3][3], i, j, sum = 0;\n\n    printf(\"Enter the 3x3 matrix:\\n\");\n    for (i = 0; i < 3; i++) {\n        for (j = 0; j < 3; j++) {\n            scanf(\"%d\", &m[i][j]);\n        }\n    }\n\n    for (i = 0; i < 3; i++) {\n        sum += m[i][i];\n    }\n\n    printf(\"diagonal sum = %d\\n\", sum);\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Declares a 3x3 matrix.",
      "Reads all nine cells with nested loops.",
      "Sums m[i][i] only.",
      "Prints the diagonal sum."
    ],
    source: "S16 p. 119 · extension"
  },
  {
    id: "ca-13", section: "c-arrays", topic: "trace", type: "short", level: 2,
    prompt: "Trace: <code>int T[4] = {3, 6, 9, 12}; int s = 0; for (i = 0; i &lt; 4; i++) if (T[i] % 2 == 0) s += T[i];</code>. What is <code>s</code>?",
    accept: ["18"],
    hints: ["Check the parity of each cell.", "Only 6 and 12 are even."],
    solution: ["3 is odd, 6 is even, 9 is odd, 12 is even.", "The even cells add 6 + 12 = 18."],
    explanation: "Only even cells are added: 6 + 12 = 18.",
    source: "S16 p. 133"
  },
  {
    id: "ca-14", section: "c-arrays", topic: "bounds", type: "written", level: 2,
    prompt: "Explain why <code>T[10]</code> is out of bounds for <code>int T[10];</code> and what can happen when it is used.",
    hints: ["Count the cells and their indices.", "C does not check indices at run time."],
    solution: [
      "A size-10 array has indices 0 through 9, so T[10] is one past the end.",
      "C performs no bounds checking; the access reads or writes memory outside the array.",
      "The result is undefined behaviour: wrong values, corruption, or a crash."
    ],
    modelAnswer: "int T[10] reserves ten cells, and C numbers them 0 through 9. T[10] is the eleventh cell, one past the end, so it does not belong to the array. C does not check indices at run time: writing T[10] overwrites whatever memory follows the array, and reading it returns an unrelated value. Both are undefined behaviour and can corrupt data or crash the program.",
    modelLang: "text",
    rubric: [
      "States that indices run 0–9.",
      "Identifies T[10] as one past the end.",
      "Mentions the lack of run-time bounds checking.",
      "Names undefined behaviour and a consequence."
    ],
    source: "S16 p. 120"
  }
];
