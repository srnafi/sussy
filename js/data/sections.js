/* Section metadata and the short recap shown before practice. */
(function () {
  window.SECTIONS = [
    {
      id: "foundations",
      num: "I",
      title: "Foundations",
      short: "Algorithms, data, expressions",
      desc: "What an algorithm is, how data and expressions work, and the nine predefined functions the course uses.",
      keyIdeas: [
        "An algorithm has three parts: <strong>header</strong> (name), <strong>declarations</strong> (constants, variables, functions), and <strong>body</strong> (instructions).",
        "Five properties: input, output, definiteness, finiteness, effectiveness. Same data must give the same result.",
        "Types: integer, real, character, string, boolean. A variable is a named box; a constant is declared once and never reassigned.",
        "Operators: <code>+ − × / DIV mod</code> for numbers, <code>&amp;</code> or <code>+</code> for strings, <code>AND OR NOT</code> for booleans, comparisons return booleans.",
        "Precedence: parentheses, functions, <code>* / DIV mod</code>, <code>+ −</code>, comparisons, <code>NOT</code>, <code>AND</code>, <code>OR</code>."
      ]
    },
    {
      id: "sequential",
      num: "II",
      title: "Sequential algorithms",
      short: "Read, compute, write",
      desc: "Straight-line algorithms where every instruction runs once, in order — and order is the whole lesson.",
      keyIdeas: [
        "The shape is always <strong>read → compute → write</strong>. No branch, no loop.",
        "Assignment is not algebra: the right side is evaluated first, then stored. <code>A ← A + 1</code> means “add one to A”.",
        "Initialise before use; compute in dependency order; display the variable you actually computed.",
        "Integer division and <code>DIV</code>/<code>mod</code> are the usual traps: <code>7 / 2</code> is 3.5 in Python, 3 in C integer division.",
        "Constants belong to the problem, not to each measurement: <code>g = 9.81</code>, <code>rate = 0.20</code>."
      ]
    },
    {
      id: "c",
      num: "III",
      title: "Programming in C",
      short: "The lab language",
      desc: "Program structure, types and ranges, printf/scanf, operators, and the pseudo-code → C translation.",
      keyIdeas: [
        "A C program: preprocessor directives, declarations, <code>int main(void) { … }</code>, instructions, <code>return 0;</code>.",
        "<code>printf</code> formats: <code>%d</code> int, <code>%f</code> float/double, <code>%c</code> char, <code>%s</code> string, <code>%ld</code> long.",
        "<code>scanf</code> needs the address: <code>scanf(\"%d\", &amp;n)</code>. Forgetting <code>&amp;</code> is undefined behaviour.",
        "C integer division truncates. <code>7 / 2</code> is 3; cast one operand to <code>float</code> for 3.5.",
        "Boolean operators: <code>&amp;&amp;</code>, <code>||</code>, <code>!</code>. Comparison is <code>==</code>; assignment is <code>=</code>."
      ]
    },
    {
      id: "selective",
      num: "IV",
      title: "Selective structures",
      short: "Conditions and branches",
      desc: "Boolean logic, the three selective structures, and the condition algorithms the exam keeps asking for.",
      keyIdeas: [
        "Simple <code>If … Then … EndIf</code> does something or nothing; the alternative adds <code>Else</code>; multiple choice tests the same variable with <code>Case</code>.",
        "A condition is an expression that is true or false. Comparisons and boolean operators build it.",
        "Check the boundary: <code>&lt;</code> vs <code>≤</code> is where most marks are lost. Write the condition in the direction of the question.",
        "In C, <code>switch</code> needs <code>break</code>; without it, control falls through every later case.",
        "Order the branches from most specific to most general when special cases exist (quadratic: <code>a = 0</code> first)."
      ]
    },
    {
      id: "flowcharts",
      num: "V",
      title: "Flowcharts",
      short: "The algorithm as a diagram",
      desc: "Five symbols, one worked discount diagram, and the translation between diagram, pseudo-code and code.",
      keyIdeas: [
        "Oval = start/end; parallelogram = input/output; rectangle = process; diamond = decision; arrow = flow.",
        "A decision has exactly two outgoing arrows, labelled yes/no (or true/false).",
        "The diagram must match the algorithm line for line: read, test, process, write, end.",
        "The discount example: if gross &gt; 1000 then discount = gross × 0.05, else discount = 0."
      ]
    },
    {
      id: "loops",
      num: "VI",
      title: "Loops",
      short: "For, while, do-while",
      desc: "The three loop forms, the traces they produce, and every loop exercise in the deck — including the star patterns.",
      keyIdeas: [
        "<strong>For</strong>: known number of iterations, owns its counter. <strong>While</strong>: unknown count, may run zero times. <strong>Do-while</strong>: unknown count, runs at least once.",
        "A for loop <code>For i ← 1 to n</code> runs n times; with step p it runs ⌊(n−1)/p⌋+1 times. If start &gt; end with a positive step, it runs zero times.",
        "Accumulators start at 0 for a sum and 1 for a product. Initialise before the loop, update inside it.",
        "Validation loops re-read while the value is invalid; do-while is the natural shape because the first read must happen.",
        "Nested loops: the inner loop finishes for every single value of the outer loop."
      ]
    },
    {
      id: "arrays1d",
      num: "VII",
      title: "1D arrays",
      short: "One name, many cells",
      desc: "The array model, initialisation, fill patterns, max/min, search, reverse, and the C versions.",
      keyIdeas: [
        "An array has a name, a fixed size N, and indices <code>0 … N−1</code>. The cells are contiguous; <code>T[i]</code> is direct access.",
        "Declaration does not initialise. In C the cells contain garbage; initialise before reading.",
        "A single left-to-right pass solves sum, average, max, min and search. Reverse walks from both ends.",
        "Max/min start from <code>T[0]</code>, never from 0 — all-negative arrays expose that bug.",
        "Search returns an index, or −1 when absent; a boolean version returns true/false."
      ]
    },
    {
      id: "arrays2d",
      num: "VIII",
      title: "2D arrays",
      short: "Matrices and double indices",
      desc: "Matrices, nested traversal, diagonal sums, search, matrix addition and the position of a maximum.",
      keyIdeas: [
        "A 2D array is a matrix: <code>T[rows][cols]</code>. Declaration <code>T[3][4]</code> creates 3 × 4 = 12 cells.",
        "Access uses two indices: <code>T[i][j]</code> is row i, column j. Both start at 0.",
        "Traversal needs two nested loops: the outer loop walks rows, the inner loop walks columns.",
        "The main diagonal is the set of cells where <code>i == j</code>.",
        "A maximum needs both the value and its position: keep <code>max</code>, <code>posI</code>, <code>posJ</code>."
      ]
    },
    {
      id: "revision",
      num: "IX",
      title: "Revision & exam",
      short: "Mixed end-of-deck set",
      desc: "Perfect numbers, frequencies, primes, sorting, array sums and a recurrence — the deck's revision exercises.",
      keyIdeas: [
        "Perfect number: sum the proper divisors (1 … n−1) and compare with n.",
        "Frequency: one pass, increment a counter whenever <code>T[i] == target</code>.",
        "Prime: exactly two divisors, 1 and itself. Test divisors from 2 to n−1 (or √n).",
        "Selection sort: for each i, find the smallest element in i … n−1 and swap it into place.",
        "Recurrence: compute term by term; <code>U₁ = 0</code>, <code>Uₙ₊₁ = 2Uₙ + 6</code>."
      ]
    },
    {
      id: "bonus",
      num: "X",
      title: "Beyond the decks",
      short: "Big-O and Python",
      desc: "The guide-only enrichment: complexity without proofs, Python translations, and the traps that follow.",
      keyIdeas: [
        "Big-O answers: if n doubles, what happens to the work? Drop constants and lower terms; assume the worst case.",
        "<code>O(1)</code> fixed work, <code>O(n)</code> one pass, <code>O(n²)</code> a loop inside a loop, <code>O(log n)</code> halving.",
        "Python: <code>/</code> is true division, <code>//</code> is floor division, <code>%</code> keeps the sign of the divisor.",
        "Short-circuit: <code>and</code>/<code>or</code> stop as soon as the result is known. De Morgan: <code>not (A and B) = (not A) or (not B)</code>.",
        "The decks are pseudo-code + C; Python is the executable companion used throughout this site."
      ]
    }
  ];
})();
