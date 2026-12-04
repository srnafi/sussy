/* Section II — Sequential algorithms. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES.sequential = [
  {
    id: "s-01", section: "sequential", topic: "pattern", type: "mcq", level: 1,
    prompt: "What is the shape of every sequential algorithm?",
    options: ["Test → repeat → write", "Read → compute → write", "Write → read → test", "Compute → branch → read"],
    answer: 1,
    why: ["Repetition belongs to loops.", "Correct: input, straight-line computation, output.", "The program reads before it can compute.", "Branching belongs to selective structures."],
    hints: ["There is no branch and no loop.", "The order is input, processing, output."],
    solution: ["A sequential algorithm reads its data, computes once in order, then writes the result.", "No instruction repeats and no condition chooses a path."],
    explanation: "Read → compute → write, once, in order.",
    source: "S16 p. 21"
  },
  {
    id: "s-02", section: "sequential", topic: "sum", type: "short", level: 1,
    prompt: "A = 7, B = 5. What does <code>S ← A + B</code> store in S?",
    accept: ["12"],
    hints: ["Add the two values.", "7 + 5."],
    solution: ["S = 7 + 5 = 12.", "The algorithm would then write S."],
    source: "S16 p. 22"
  },
  {
    id: "s-03", section: "sequential", topic: "sum", type: "written", level: 1,
    prompt: "Write the pseudo-code algorithm that reads two integers and displays their sum.",
    hints: ["Use the three-part skeleton: header, declarations, body.", "Read both values before computing."],
    solution: ["Declare A, B and S as integers.", "Read A and B.", "Compute S ← A + B.", "Write S."],
    modelAnswer: "Algorithm Sum\nVariables A, B, S : integers\nBegin\n    Write(\"Enter two integers\")\n    Read(A, B)\n    S ← A + B\n    Write(\"Sum = \", S)\nEnd",
    modelLang: "text",
    rubric: ["Declares A, B and S with a type.", "Reads both inputs before computing.", "Computes A + B once.", "Writes the result."],
    source: "S16 p. 22"
  },
  {
    id: "s-04", section: "sequential", topic: "product", type: "mcq", level: 1,
    prompt: "Which instruction computes the product of A and B?",
    options: ["P ← A + B", "P ← A × B", "P ← A DIV B", "P ← A mod B"],
    answer: 1,
    why: ["This is the sum.", "Correct: multiplication.", "This is integer division.", "This is the remainder."],
    hints: ["Product means multiplication.", "The operator is × (or *)."],
    solution: ["Product: <code>P ← A × B</code>.", "The other options compute sum, quotient and remainder."],
    explanation: "Product uses multiplication.",
    source: "S16 p. 23"
  },
  {
    id: "s-05", section: "sequential", topic: "product", type: "short", level: 1,
    prompt: "A = 6, B = 7. What is <code>P ← A × B</code>?",
    accept: ["42"],
    hints: ["Multiply the two values.", "6 × 7."],
    solution: ["P = 6 × 7 = 42.", "The algorithm would then write P."],
    source: "S16 p. 23"
  },
  {
    id: "s-06", section: "sequential", topic: "product", type: "code", level: 2,
    prompt: "Write a Python function <code>product(a, b)</code> that returns the product of two numbers, and print <code>product(6, 7)</code>.",
    hints: ["The function needs two parameters.", "Return the multiplication; do not print inside the function."],
    solution: ["Define <code>def product(a, b):</code>.", "Return <code>a * b</code>.", "Call it with 6 and 7; the output is 42."],
    modelAnswer: "def product(a, b):\n    return a * b\n\nprint(product(6, 7))  # 42",
    modelLang: "python",
    rubric: ["Function takes two parameters.", "Returns a * b.", "Prints the call with 6 and 7.", "Expected output is 42."],
    source: "S16 p. 23"
  },
  {
    id: "s-07", section: "sequential", topic: "square", type: "short", level: 1,
    prompt: "What is the square of 9?",
    accept: ["81"],
    hints: ["Square means multiply by itself.", "9 × 9."],
    solution: ["9² = 9 × 9 = 81.", "A square is always non-negative."],
    source: "S16 p. 24"
  },
  {
    id: "s-08", section: "sequential", topic: "square", type: "mcq", level: 1,
    prompt: "Which expression computes the square of A?",
    options: ["A × 2", "A × A", "A + A", "2 DIV A"],
    answer: 1,
    why: ["This doubles A, it does not square it.", "Correct: A multiplied by itself.", "This doubles A.", "This is integer division."],
    hints: ["Square means A to the power 2.", "Multiply A by A."],
    solution: ["<code>A × A</code> (or <code>Pow(A, 2)</code>) computes the square.", "<code>A × 2</code> only doubles it."],
    explanation: "Square = A × A.",
    source: "S16 p. 24"
  },
  {
    id: "s-09", section: "sequential", topic: "square", type: "code", level: 1,
    prompt: "Write a Python function <code>square(n)</code> that returns n². Print <code>square(9)</code>.",
    hints: ["Return n * n or n ** 2.", "The expected output is 81."],
    solution: ["Define <code>def square(n):</code>.", "Return <code>n * n</code>.", "Print <code>square(9)</code>; the output is 81."],
    modelAnswer: "def square(n):\n    return n * n\n\nprint(square(9))  # 81",
    modelLang: "python",
    rubric: ["Function takes one parameter.", "Returns n squared.", "Prints square(9).", "Expected output is 81."],
    source: "S16 p. 24"
  },
  {
    id: "s-10", section: "sequential", topic: "weight", type: "short", level: 1,
    prompt: "Mass = 10 kg, <code>g = 9.81</code>. What is the weight <code>P = m × g</code>?",
    accept: ["98.1"],
    hints: ["Multiply mass by g.", "10 × 9.81."],
    solution: ["P = 10 × 9.81 = 98.1.", "The unit is newtons in physics; the algorithm only carries the number."],
    source: "S16 p. 25"
  },
  {
    id: "s-11", section: "sequential", topic: "weight", type: "mcq", level: 2,
    prompt: "Why is <code>g</code> declared as a constant rather than a variable?",
    options: ["Because it is an integer", "Because it belongs to the place and must not change during the run", "Because constants are faster", "Because variables cannot hold decimals"],
    answer: 1,
    why: ["g is a real, not an integer.", "Correct: the constant documents that gravity is fixed for this run.", "Performance is not the point.", "Variables can hold decimals."],
    hints: ["Think about what would happen if a later instruction overwrote g.", "The value describes the environment, not a measurement."],
    solution: ["A constant protects a value that must stay fixed: <code>g = 9.81</code> for Earth.", "A variable would allow an accidental reassignment and silently change every later weight."],
    explanation: "Constants encode invariants.",
    source: "S16 p. 25"
  },
  {
    id: "s-12", section: "sequential", topic: "weight", type: "written", level: 2,
    prompt: "Explain why this sequence prints 40, not 39.24:<br><code>G ← 10; m ← 4; w ← m × G; G ← 9.81; Write(w)</code>",
    hints: ["When is w computed?", "Changing G afterwards does not recompute w."],
    solution: ["w is computed while G is 10, so w = 4 × 10 = 40.", "The later assignment to G changes G only; w already holds its value.", "To get 39.24, recompute w after changing G."],
    modelAnswer: "w is computed on the third line, when G is still 10: w = 4 × 10 = 40. The fourth line changes G, but it does not retroactively recompute w. Assignment stores a value at the moment it runs; it is not a live formula.",
    modelLang: "text",
    rubric: ["Identifies that w is computed before G changes.", "States w = 40.", "Explains that assignment is a snapshot, not a live formula."],
    source: "S16 p. 25"
  },
  {
    id: "s-13", section: "sequential", topic: "resistance", type: "mcq", level: 2,
    prompt: "Three resistors are in parallel. Which formula gives the equivalent resistance?",
    options: ["R1 + R2 + R3", "(R1 + R2 + R3) / 3", "1 / (1/R1 + 1/R2 + 1/R3)", "R1 × R2 × R3"],
    answer: 2,
    why: ["That is the series formula.", "That is the average, not the parallel equivalent.", "Correct: reciprocal of the sum of reciprocals.", "That is a product, not a resistance formula."],
    hints: ["Parallel resistances add as reciprocals.", "Compute 1/R for each, add, then invert."],
    solution: ["Parallel: <code>1/Req = 1/R1 + 1/R2 + 1/R3</code>.", "Therefore <code>Req = 1 / (1/R1 + 1/R2 + 1/R3)</code>."],
    explanation: "Reciprocals add in parallel.",
    source: "S16 p. 26"
  },
  {
    id: "s-14", section: "sequential", topic: "resistance", type: "short", level: 2,
    prompt: "R1 = 2 Ω, R2 = 3 Ω, R3 = 6 Ω in parallel. What is the equivalent resistance?",
    accept: ["1"],
    hints: ["Compute 1/2 + 1/3 + 1/6.", "The sum of reciprocals is 1; invert it."],
    solution: ["1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 6/6 = 1.", "Req = 1 / 1 = 1 Ω."],
    source: "S16 p. 26"
  },
  {
    id: "s-15", section: "sequential", topic: "resistance", type: "written", level: 3,
    prompt: "Write the pseudo-code algorithm for the equivalent resistance of three parallel resistors. Include the zero-resistance case in your explanation.",
    hints: ["Read the three resistances first.", "If any R is 0, the reciprocal is undefined — a short circuit."],
    solution: ["Read R1, R2, R3.", "If any of them is 0, report a short circuit (division by zero) and stop.", "Otherwise compute <code>Req ← 1 / (1/R1 + 1/R2 + 1/R3)</code> and write it."],
    modelAnswer: "Algorithm EquivalentResistance\nVariables R1, R2, R3, Req : reals\nBegin\n    Write(\"Enter R1, R2, R3\")\n    Read(R1, R2, R3)\n    If R1 = 0 OR R2 = 0 OR R3 = 0 Then\n        Write(\"Short circuit: division by zero\")\n    Else\n        Req ← 1 / (1/R1 + 1/R2 + 1/R3)\n        Write(\"Req = \", Req)\n    EndIf\nEnd",
    modelLang: "text",
    rubric: ["Reads all three resistances.", "Uses the reciprocal formula.", "Handles R = 0 explicitly.", "Writes the result."],
    source: "S16 p. 26"
  },
  {
    id: "s-16", section: "sequential", topic: "vat", type: "short", level: 1,
    prompt: "HT = 200, VAT rate = 20%. What is the tax amount <code>TVA = HT × 0.20</code>?",
    accept: ["40"],
    hints: ["20% of 200.", "200 × 0.20."],
    solution: ["TVA = 200 × 0.20 = 40.", "TTC = HT + TVA = 240."],
    source: "S16 p. 27"
  },
  {
    id: "s-17", section: "sequential", topic: "vat", type: "short", level: 1,
    prompt: "HT = 200, VAT = 40. What is the tax-inclusive total TTC?",
    accept: ["240"],
    hints: ["TTC = HT + TVA.", "200 + 40."],
    solution: ["TTC = 200 + 40 = 240.", "TTC is the pre-tax amount plus the tax."],
    source: "S16 p. 27"
  },
  {
    id: "s-18", section: "sequential", topic: "vat", type: "mcq", level: 2,
    prompt: "What does this sequence print?<br><code>HT ← 0; TVA ← HT × 0.2; HT ← 500; Write(HT, TVA, HT + TVA)</code>",
    options: ["500, 100, 600", "500, 0, 500", "0, 0, 0", "500, 100, 500"],
    answer: 1,
    why: ["This assumes TVA is recomputed after HT changes — it is not.", "Correct: TVA was computed while HT was 0, so it stays 0.", "HT is reassigned to 500 before the write.", "HT + TVA is 500 + 0 = 500, not 500 + 100."],
    hints: ["Track when TVA is computed.", "TVA is a stored value, not a formula that updates itself."],
    solution: ["HT = 0.", "TVA = 0 × 0.2 = 0.", "HT becomes 500, but TVA is still 0.", "Write prints 500, 0, 500."],
    explanation: "Order matters: TVA was computed from the old HT.",
    source: "S16 p. 27"
  },
  {
    id: "s-19", section: "sequential", topic: "time conversion", type: "short", level: 2,
    prompt: "Convert 90,061 seconds to days, hours, minutes and seconds. Give the four values in order.",
    accept: ["1 day, 1 hour, 1 minute, 1 second", "1,1,1,1", "1 1 1 1", "1d 1h 1m 1s"],
    hints: ["1 day = 86,400 s; 1 hour = 3,600 s; 1 minute = 60 s.", "Subtract each unit before moving to the next."],
    solution: ["Days: 90,061 DIV 86,400 = 1; remainder 3,661.", "Hours: 3,661 DIV 3,600 = 1; remainder 61.", "Minutes: 61 DIV 60 = 1; remainder 1.", "Seconds: 1. Result: 1 day, 1 hour, 1 minute, 1 second."],
    source: "S16 p. 28"
  },
  {
    id: "s-20", section: "sequential", topic: "time conversion", type: "short", level: 1,
    prompt: "Convert 3,661 seconds to hours, minutes and seconds (ignore days). Give the three values in order.",
    accept: ["1,1,1", "1 hour 1 minute 1 second", "1h 1m 1s", "0,1,1,1"],
    hints: ["3,661 DIV 3,600 = 1 hour.", "The remainder is 61 seconds = 1 minute 1 second."],
    solution: ["Hours: 3,661 DIV 3,600 = 1; remainder 61.", "Minutes: 61 DIV 60 = 1; remainder 1.", "Seconds: 1. Result: 1 hour, 1 minute, 1 second."],
    source: "S16 p. 28"
  },
  {
    id: "s-21", section: "sequential", topic: "time conversion", type: "mcq", level: 2,
    prompt: "For <code>tmp = 3,661</code>, why is <code>m ← tmp DIV 60</code> wrong for the minutes field?",
    options: ["It gives 61, which includes the hours", "It gives 1, which is correct", "It overflows", "DIV rounds up"],
    answer: 0,
    why: ["Correct: 3,661 DIV 60 = 61 minutes, including the full hour.", "1 would be correct, but this expression does not give 1.", "There is no overflow at this size.", "DIV truncates; it does not round up."],
    hints: ["Compute 3,661 DIV 60.", "The result counts all the minutes in the hour too."],
    solution: ["3,661 DIV 60 = 61. That is the total number of whole minutes, not the minute field.", "Remove the hours first: <code>(tmp mod 3600) DIV 60 = 61 DIV 60 = 1</code>."],
    explanation: "Strip the larger units before extracting the field.",
    source: "S16 p. 28"
  },
  {
    id: "s-22", section: "sequential", topic: "distance", type: "short", level: 1,
    prompt: "What is the distance between (0, 0) and (3, 4)?",
    accept: ["5"],
    hints: ["Use Pythagoras: √(dx² + dy²).", "dx = 3, dy = 4."],
    solution: ["dx = 3, dy = 4.", "√(9 + 16) = √25 = 5."],
    source: "S16 p. 29"
  },
  {
    id: "s-23", section: "sequential", topic: "distance", type: "short", level: 1,
    prompt: "What is the distance between (0, 0) and (6, 8)?",
    accept: ["10"],
    hints: ["dx = 6, dy = 8.", "√(36 + 64)."],
    solution: ["√(36 + 64) = √100 = 10.", "The distance is 10 units."],
    source: "S16 p. 29"
  },
  {
    id: "s-24", section: "sequential", topic: "distance", type: "mcq", level: 2,
    prompt: "Which formula computes the distance between (x1, y1) and (x2, y2)?",
    options: ["|x2 − x1| + |y2 − y1|", "√((x2 − x1)² + (y2 − y1)²)", "(x2 − x1)² + (y2 − y1)²", "√((x2 + x1)² + (y2 + y1)²)"],
    answer: 1,
    why: ["That is the Manhattan distance.", "Correct: Euclidean distance.", "This is the squared distance, without the root.", "The differences are added, not subtracted."],
    hints: ["Pythagoras uses the differences of coordinates.", "Take the square root after summing the squares."],
    solution: ["Compute <code>dx = x2 − x1</code> and <code>dy = y2 − y1</code>.", "Distance = <code>√(dx² + dy²)</code>."],
    explanation: "Euclidean distance = √(dx² + dy²).",
    source: "S16 p. 29"
  },
  {
    id: "s-25", section: "sequential", topic: "assignment order", type: "short", level: 2,
    prompt: "What are the final values of A and B?<br><code>A ← 3; B ← 4; A ← B; B ← A</code>",
    accept: ["A=4, B=4", "4,4", "A = 4 B = 4"],
    hints: ["After <code>A ← B</code>, A is 4.", "The last line copies the new A, not the old B."],
    solution: ["A = 3, B = 4.", "<code>A ← B</code> makes A = 4.", "<code>B ← A</code> makes B = 4. Both end at 4; the original 3 is lost."],
    source: "S16 p. 13"
  },
  {
    id: "s-26", section: "sequential", topic: "vat", type: "code", level: 2,
    prompt: "Write a Python function <code>invoice(qty, price, rate=0.20)</code> returning <code>(HT, VAT, TTC)</code>. Call it with 3 items at 200 and the default rate.",
    hints: ["HT = qty × price.", "VAT = HT × rate; TTC = HT + VAT.", "Return a tuple of three values."],
    solution: ["Compute <code>ht = qty * price</code>.", "Compute <code>vat = ht * rate</code>.", "Return <code>(ht, vat, ht + vat)</code>.", "For 3 × 200: (600.0, 120.0, 720.0)."],
    modelAnswer: "def invoice(qty, price, rate=0.20):\n    ht = qty * price\n    vat = ht * rate\n    return ht, vat, ht + vat\n\nprint(invoice(3, 200.0))  # (600.0, 120.0, 720.0)",
    modelLang: "python",
    rubric: ["Computes HT before VAT.", "Uses the rate parameter.", "Returns HT, VAT and TTC.", "Default rate is 0.20."],
    source: "S16 p. 27"
  },
  {
    id: "s-27", section: "sequential", topic: "time conversion", type: "code", level: 3,
    prompt: "Write a Python function <code>convert(total)</code> that returns (days, hours, minutes, seconds) for a number of seconds. Test <code>convert(90061)</code>.",
    hints: ["Use <code>divmod(total, 86400)</code> for days.", "Repeat with 3600, then 60."],
    solution: ["<code>days, rem = divmod(total, 86400)</code>.", "<code>hours, rem = divmod(rem, 3600)</code>.", "<code>minutes, seconds = divmod(rem, 60)</code>.", "Return the four values; for 90,061 the result is (1, 1, 1, 1)."],
    modelAnswer: "def convert(total):\n    days, rem = divmod(total, 86400)\n    hours, rem = divmod(rem, 3600)\n    minutes, seconds = divmod(rem, 60)\n    return days, hours, minutes, seconds\n\nprint(convert(90061))  # (1, 1, 1, 1)",
    modelLang: "python",
    rubric: ["Uses 86,400 for days.", "Uses the remainder before extracting hours.", "Uses 60 for minutes and seconds.", "Returns four values in order."],
    source: "S16 p. 28"
  },
  {
    id: "s-28", section: "sequential", topic: "pattern", type: "written", level: 2,
    prompt: "Explain why “read → compute → write” is a useful checklist even for a one-line algorithm.",
    hints: ["Think about what happens if you write before computing.", "Think about reading a variable you never initialised."],
    solution: ["The checklist forces you to verify three separate things: that every input is read, that every result is computed from values that exist, and that the value written is the one you computed.", "Most beginner errors are a missing read, a computation in the wrong order, or a write of the wrong variable."],
    modelAnswer: "The three steps isolate the three places a sequential algorithm can fail: a missing or invalid input, a computation done before its operands exist (or in the wrong order), and a write of the wrong variable or a stale value. Checking each step separately catches the errors that a single glance at the code misses.",
    modelLang: "text",
    rubric: ["Mentions input validity.", "Mentions order/dependency of computations.", "Mentions writing the correct, current value.", "Connects the checklist to common bugs."],
    source: "S16 p. 21"
  }
];
