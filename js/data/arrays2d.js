/* Section VIII — 2D arrays. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES.arrays2d = [
  {
    id: "tw-01", section: "arrays2d", topic: "model", type: "mcq", level: 1,
    prompt: "How many cells does <code>T[3][4]</code> contain?",
    options: ["7", "12", "34", "4"],
    answer: 1,
    why: ["Dimensions multiply, they do not add.", "Correct: 3 × 4 = 12 cells.", "This reads the dimensions as a number.", "4 is only the column count."],
    hints: ["Multiply the two dimensions.", "3 rows of 4 cells each."],
    solution: ["<code>T[3][4]</code> has 3 × 4 = 12 cells.", "Rows are indexed 0–2; columns 0–3."],
    explanation: "rows × columns.",
    source: "Algo et Prog I p. 137"
  },
  {
    id: "tw-02", section: "arrays2d", topic: "model", type: "short", level: 1,
    prompt: "How many cells does <code>T[2][5]</code> contain?",
    accept: ["10"],
    hints: ["2 rows × 5 columns.", "Multiply."],
    solution: ["2 × 5 = 10 cells.", "Rows times columns gives the cell count."],
    source: "Algo et Prog I p. 137"
  },
  {
    id: "tw-03", section: "arrays2d", topic: "access", type: "mcq", level: 1,
    prompt: "In <code>T[i][j]</code>, what does each index select?",
    options: ["i selects the column, j the row", "i selects the row, j the column", "Both select the row", "Both select the column"],
    answer: 1,
    why: ["The order is the other way round.", "Correct: row first, column second.", "j is the column.", "i is the row."],
    hints: ["Think “row, column”.", "The first bracket is the row."],
    solution: ["<code>T[i][j]</code>: i is the row index, j is the column index.", "Both start at 0."],
    explanation: "Row first, column second.",
    source: "Algo et Prog I p. 139"
  },
  {
    id: "tw-04", section: "arrays2d", topic: "access", type: "short", level: 1,
    prompt: "Which cell does <code>T[1][3]</code> designate? Give the row and column numbers.",
    accept: ["row 1, column 3", "1,3", "1 3", "row 1 column 3"],
    hints: ["The first index is the row.", "The second index is the column."],
    solution: ["Row 1, column 3.", "It is the second row, fourth column if you count from 1."],
    source: "Algo et Prog I p. 139"
  },
  {
    id: "tw-05", section: "arrays2d", topic: "bounds", type: "mcq", level: 1,
    prompt: "For <code>T[3][4]</code>, which pair of indices is valid?",
    options: ["[3][4]", "[2][3]", "[3][3]", "[4][2]"],
    answer: 1,
    why: ["Both indices are one past the end.", "Correct: rows 0–2, columns 0–3.", "Row 3 is out of bounds.", "Row 4 is out of bounds."],
    hints: ["Rows: 0 … rows−1.", "Columns: 0 … cols−1."],
    solution: ["Valid rows: 0, 1, 2. Valid columns: 0, 1, 2, 3.", "Only [2][3] is valid among the options."],
    explanation: "0 … size−1 on both axes.",
    source: "Algo et Prog I p. 139"
  },
  {
    id: "tw-06", section: "arrays2d", topic: "traversal", type: "mcq", level: 1,
    prompt: "How many loops does a full traversal of a 2D array need?",
    options: ["One", "Two nested", "Three nested", "None"],
    answer: 1,
    why: ["One loop walks only one dimension.", "Correct: outer rows, inner columns.", "Two dimensions need two loops.", "Every cell must be visited."],
    hints: ["One index per dimension.", "Rows outside, columns inside."],
    solution: ["Outer loop over rows, inner loop over columns.", "The inner loop completes for every row."],
    explanation: "Two nested loops.",
    source: "Algo et Prog I p. 140"
  },
  {
    id: "tw-07", section: "arrays2d", topic: "traversal", type: "short", level: 1,
    prompt: "In a nested traversal of a matrix, which loop should be on the outside: rows or columns?",
    accept: ["rows", "row", "lignes", "i"],
    hints: ["The outer loop selects a row.", "The inner loop walks across that row."],
    solution: ["The row loop is outside; the column loop is inside.", "This visits row 0 completely, then row 1, and so on."],
    source: "Algo et Prog I p. 140"
  },
  {
    id: "tw-08", section: "arrays2d", topic: "fill display", type: "code", level: 2,
    prompt: "Write Python code that fills a 3 × 4 matrix from input and prints it row by row as <code>|a|b|c|d|</code>.",
    hints: ["Use two nested loops for reading.", "Print one row per outer iteration."],
    solution: ["Create <code>T = [[0]*4 for _ in range(3)]</code>.", "Read each cell with nested loops.", "For each row, print '|' + '|'.join(...) + '|'."],
    modelAnswer: "T = [[0] * 4 for _ in range(3)]\nfor i in range(3):\n    for j in range(4):\n        T[i][j] = int(input(f\"T[{i}][{j}] = \"))\n\nfor i in range(3):\n    print(\"|\" + \"|\".join(str(x) for x in T[i]) + \"|\")",
    modelLang: "python",
    rubric: ["Creates a 3 × 4 matrix.", "Reads every cell with nested loops.", "Prints one row per outer iteration.", "Uses the | separators."],
    source: "Algo et Prog I p. 141"
  },
  {
    id: "tw-09", section: "arrays2d", topic: "diagonal", type: "short", level: 1,
    prompt: "Which condition selects the cells of the main diagonal?",
    accept: ["i = j", "i == j", "i=j", "row equals column"],
    hints: ["The main diagonal runs from top-left to bottom-right.", "The row and column indices are equal."],
    solution: ["<code>i == j</code> selects the main diagonal.", "Cells [0][0], [1][1], [2][2], …"],
    source: "Algo et Prog I p. 144"
  },
  {
    id: "tw-10", section: "arrays2d", topic: "diagonal", type: "short", level: 2,
    prompt: "What is the sum of the main diagonal of <code>[[1, 2], [3, 4]]</code>?",
    accept: ["5"],
    hints: ["Take [0][0] and [1][1].", "1 + 4."],
    solution: ["Diagonal cells: 1 and 4.", "Sum = 5."],
    source: "Algo et Prog I p. 144"
  },
  {
    id: "tw-11", section: "arrays2d", topic: "diagonal", type: "code", level: 2,
    prompt: "Write <code>diagonal_sum(T)</code> for a square matrix, summing only the main diagonal.",
    hints: ["Loop i over the rows.", "Add T[i][i]."],
    solution: ["total = 0.", "For i in range(len(T)): total += T[i][i].", "Return total."],
    modelAnswer: "def diagonal_sum(T):\n    total = 0\n    for i in range(len(T)):\n        total += T[i][i]\n    return total\n\nprint(diagonal_sum([[1, 2], [3, 4]]))  # 5",
    modelLang: "python",
    rubric: ["Loops over the row count.", "Accesses T[i][i].", "Adds only diagonal cells.", "Returns 5 for the example."],
    source: "Algo et Prog I p. 144"
  },
  {
    id: "tw-12", section: "arrays2d", topic: "search", type: "mcq", level: 1,
    prompt: "A 2D search returns true/false. When can it stop early?",
    options: ["After the first row", "As soon as the target is found", "Only after the last cell", "Never"],
    answer: 1,
    why: ["The target may be in a later row.", "Correct: return true immediately on a match.", "Scanning the rest is wasted work.", "Early exit is valid."],
    hints: ["Once found, the answer cannot change.", "Return from inside the loop."],
    solution: ["Return true as soon as <code>T[i][j] == target</code>.", "If the loops finish without a match, return false."],
    explanation: "Stop on the first match.",
    source: "Algo et Prog I p. 143"
  },
  {
    id: "tw-13", section: "arrays2d", topic: "search", type: "short", level: 2,
    prompt: "Is 55 present in <code>[[83, 66, 12], [34, 55, 76], [100, 7, 99]]</code>? Answer TRUE or FALSE.",
    accept: ["true", "yes", "1"],
    hints: ["Scan the second row.", "55 is the middle element of row 1."],
    solution: ["Row 1 is [34, 55, 76]; 55 is at [1][1].", "The answer is TRUE."],
    source: "Algo et Prog I p. 143"
  },
  {
    id: "tw-14", section: "arrays2d", topic: "search", type: "code", level: 2,
    prompt: "Write <code>search_2d(T, target)</code> returning True if the target appears anywhere in the matrix, False otherwise.",
    hints: ["Use two nested loops.", "Return True immediately on a match."],
    solution: ["For each row, for each value: if value == target, return True.", "After both loops, return False."],
    modelAnswer: "def search_2d(T, target):\n    for row in T:\n        for value in row:\n            if value == target:\n                return True\n    return False\n\nprint(search_2d([[83, 66, 12], [34, 55, 76], [100, 7, 99]], 55))  # True",
    modelLang: "python",
    rubric: ["Visits every cell.", "Returns True on a match.", "Returns False only after the full scan.", "Handles the example correctly."],
    source: "Algo et Prog I p. 143"
  },
  {
    id: "tw-15", section: "arrays2d", topic: "position", type: "mcq", level: 2,
    prompt: "A 3 × 3 matrix is addressed by positions 1–9 in row-major order. Which cell is position 5?",
    options: ["[0][4]", "[1][1]", "[1][2]", "[2][0]"],
    answer: 1,
    why: ["There is no column 4.", "Correct: 1=[0][0], 2=[0][1], 3=[0][2], 4=[1][0], 5=[1][1].", "Position 6 is [1][2].", "Position 7 is [2][0]."],
    hints: ["Each row holds three positions.", "Positions 4, 5, 6 are the second row."],
    solution: ["Row-major: 1–3 are row 0; 4–6 are row 1.", "Position 5 is the middle of row 1: [1][1]."],
    explanation: "Position 5 → [1][1].",
    source: "Algo et Prog I p. 147"
  },
  {
    id: "tw-16", section: "arrays2d", topic: "position", type: "short", level: 2,
    prompt: "For the same 3 × 3 row-major mapping, which cell is position 8? Give it as [row][column].",
    accept: ["[2][1]", "2,1", "2 1", "row 2 column 1"],
    hints: ["Positions 7–9 are row 2.", "8 is the middle of the last row."],
    solution: ["Position 7 = [2][0], 8 = [2][1], 9 = [2][2].", "The answer is [2][1]."],
    source: "Algo et Prog I p. 147"
  },
  {
    id: "tw-17", section: "arrays2d", topic: "matrix sum", type: "short", level: 2,
    prompt: "Add <code>[[1, 2], [3, 4]]</code> and <code>[[5, 6], [7, 8]]</code>. Give the resulting matrix.",
    accept: ["[[6,8],[10,12]]", "[6,8],[10,12]", "6,8,10,12", "[[6, 8], [10, 12]]"],
    hints: ["Add corresponding cells.", "Top-left: 1 + 5."],
    solution: ["[0][0] = 1 + 5 = 6; [0][1] = 2 + 6 = 8.", "[1][0] = 3 + 7 = 10; [1][1] = 4 + 8 = 12.", "Result: [[6, 8], [10, 12]]."],
    source: "Algo et Prog I p. 150"
  },
  {
    id: "tw-18", section: "arrays2d", topic: "maximum", type: "written", level: 3,
    prompt: "Write the algorithm that reads a 3 × 3 matrix and finds the maximum together with its position [i][j].",
    hints: ["Read all cells first.", "Initialise max and its position from [0][0]."],
    solution: ["Read the 9 cells with nested loops.", "Set max ← T[0][0], posI ← 0, posJ ← 0.", "Scan every cell; when T[i][j] > max, update all three.", "Write max, posI, posJ."],
    modelAnswer: "Algorithm MaxPosition\nVariables i, j, max, posI, posJ : integers\n          T[3][3] : integers\nBegin\n    For i ← 0 to 2 Do\n        For j ← 0 to 2 Do\n            Read(T[i][j])\n        EndFor\n    EndFor\n    max ← T[0][0]\n    posI ← 0\n    posJ ← 0\n    For i ← 0 to 2 Do\n        For j ← 0 to 2 Do\n            If T[i][j] > max Then\n                max ← T[i][j]\n                posI ← i\n                posJ ← j\n            EndIf\n        EndFor\n    EndFor\n    Write(\"Max = \", max, \" at [\", posI, \"][\", posJ, \"]\")\nEnd",
    modelLang: "text",
    rubric: ["Reads every cell before searching.", "Initialises max from T[0][0].", "Updates max and both position indices together.", "Writes the value and position."],
    source: "Algo et Prog I p. 153"
  }
];
