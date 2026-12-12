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
    },
    {
      id: "c-control",
      num: "C2",
      title: "Conditions in C",
      short: "if, else, switch",
      desc: "Branching in C: the if/else ladder, the switch, and the boundary checks the exercises keep testing.",
      keyIdeas: [
        "A condition is an integer expression: <code>0</code> is false, anything else is true. Comparisons produce <code>0</code> or <code>1</code>.",
        "<code>if (condition) { … } else { … }</code> — braces are optional for one statement, but always write them.",
        "<code>else if</code> tests the next condition only when the previous ones failed; separate <code>if</code> statements all run.",
        "<code>switch (x) { case 1: … break; default: … }</code> — without <code>break</code>, execution falls through into the next case.",
        "Guard the special cases first: division by zero, <code>a = 0</code> in a quadratic, out-of-range input."
      ]
    },
    {
      id: "c-loops",
      num: "C3",
      title: "Loops in C",
      short: "for, while, do-while",
      desc: "The three C loops, their traces, accumulators, nested loops and the classic digit and prime exercises.",
      keyIdeas: [
        "<code>for (i = 1; i &lt;= n; i++)</code> — initialise, test, body, update. The counter is yours to manage.",
        "<code>while (condition)</code> tests first and may run zero times; <code>do { … } while (condition);</code> always runs once.",
        "Sums start at 0, products at 1. Initialise before the loop and update inside it.",
        "<code>n % 10</code> is the last digit; <code>n / 10</code> removes it. That pair drives digit counting and reversal.",
        "Nested loops: the inner loop completes for every value of the outer loop."
      ]
    },
    {
      id: "c-arrays",
      num: "C4",
      title: "Arrays in C",
      short: "Tables and matrices",
      desc: "Declaring, filling, reading and traversing C arrays — including the 2D matrix and the out-of-bounds trap.",
      keyIdeas: [
        "<code>int T[10];</code> has 10 cells, indices <code>0 … 9</code>. There is no <code>T[10]</code>.",
        "A local array is not initialised; its cells hold indeterminate values until you write them.",
        "One left-to-right pass computes sum, average, max, min and search.",
        "<code>char days[7] = {'L','M','M','J','V','S','D'};</code> — a character array, printed with <code>%c</code>.",
        "A 2D array <code>int M[3][4]</code> has 12 cells; traversal needs two nested loops, row first."
      ]
    },
    {
      id: "python-basics",
      num: "P1",
      title: "Python basics",
      short: "From algorithm to script",
      desc: "How Python runs, what a variable is, the standard types, and the first print/input programs.",
      keyIdeas: [
        "An <strong>algorithm</strong> is an ordered sequence of instructions; a <strong>program</strong> is that solution written in a language the machine can execute.",
        "Python is interpreted: source → <strong>bytecode</strong> → Python virtual machine. No <code>.exe</code> is produced.",
        "A variable is a name bound to an object. Assignment creates it, and its type follows the value — Python is dynamically typed.",
        "Names use letters, digits and underscores, never start with a digit, are case-sensitive, and cannot be keywords.",
        "<code>input()</code> always returns a string; cast with <code>int()</code> or <code>float()</code> before computing. f-strings interpolate values into text."
      ]
    },
    {
      id: "python-operators",
      num: "P2",
      title: "Operators, conditions, loops",
      short: "Expressions and control",
      desc: "Arithmetic, comparison and logic, string handling, if/elif/else, and the for/while loops from the second chapter 1 deck.",
      keyIdeas: [
        "<code>/</code> is true division, <code>//</code> floor division, <code>%</code> remainder, <code>**</code> power. <code>7 / 2</code> is 3.5; <code>7 // 2</code> is 3.",
        "Comparison and logic return booleans: <code>and</code> and <code>or</code> combine conditions, <code>not</code> negates one.",
        "Strings are immutable sequences: <code>+</code> concatenates, <code>*</code> repeats, <code>[i]</code> and slices <code>[a:b:p]</code> read parts, methods return new strings.",
        "<code>if</code>/<code>elif</code>/<code>else</code> tests branches in order and runs the first true one; indentation defines the block.",
        "<code>for</code> walks a known sequence (<code>range</code>), <code>while</code> repeats while a condition holds; <code>break</code> exits, <code>continue</code> skips to the next turn."
      ]
    },
    {
      id: "python-collections",
      num: "P3",
      title: "Lists, tuples, dictionaries, sets",
      short: "The four collections",
      desc: "Chapter 2's data structures: indexing and slicing, list methods and aliasing, immutable tuples, key/value dictionaries, and sets.",
      keyIdeas: [
        "A list is ordered and mutable: <code>L[i]</code>, negative indices, slices, <code>append</code>, <code>insert</code>, <code>remove</code>, <code>pop</code>, <code>sort</code>.",
        "<code>M = L</code> copies the reference, not the list; <code>M = L[:]</code> or <code>L.copy()</code> makes an independent copy.",
        "A tuple is ordered and immutable; it supports indexing, slicing, unpacking, concatenation and repetition.",
        "A dictionary maps unique keys to values: access, add, update, <code>pop</code>, <code>keys()</code>, <code>values()</code>, <code>items()</code>.",
        "A set stores unique unordered elements; <code>|</code>, <code>&amp;</code>, <code>-</code>, <code>^</code> give union, intersection, difference and symmetric difference."
      ]
    },
    {
      id: "python-functions",
      num: "P4",
      title: "Functions",
      short: "def, arguments, return",
      desc: "Chapter 3: defining and calling functions, multiple returns, defaults and named arguments, *args/**kwargs, scope, callbacks and recursion.",
      keyIdeas: [
        "<code>def name(params):</code> defines a function; <code>return</code> sends a value back, and a function without return gives <code>None</code>.",
        "A function can return several values as a tuple; the caller can unpack them: <code>q, r = division(a, b)</code>.",
        "Defaults fill omitted arguments; named arguments can be passed out of order; <code>*args</code> packs positionals and <code>**kwargs</code> packs keywords.",
        "Arguments are passed by value: rebinding an immutable parameter inside the function does not change the caller's variable.",
        "Functions are objects: pass one as a callback, store it in a dict, return one. <code>global</code> exposes a module-level name; recursion calls the function itself."
      ]
    }
  ];

  /* Track membership: "algo" is the full course, "c" is the C lab. */
  var SECTION_TRACKS = {
    foundations: ["algo"],
    sequential: ["algo"],
    c: ["algo", "c"],
    selective: ["algo"],
    flowcharts: ["algo"],
    loops: ["algo"],
    arrays1d: ["algo"],
    arrays2d: ["algo"],
    revision: ["algo"],
    bonus: ["algo"],
    "c-control": ["c"],
    "c-loops": ["c"],
    "c-arrays": ["c"],
    "python-basics": ["python"],
    "python-operators": ["python"],
    "python-collections": ["python"],
    "python-functions": ["python"]
  };

  window.SECTIONS.forEach(function (s) {
    s.tracks = SECTION_TRACKS[s.id] || ["algo"];
    if (s.id === "c") s.numByTrack = { c: "C1" };
  });
})();
