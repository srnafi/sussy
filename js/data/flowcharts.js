/* Section V — Flowcharts. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES.flowcharts = [
  {
    id: "fl-01", section: "flowcharts", topic: "symbols", type: "mcq", level: 1,
    prompt: "Which flowchart symbol marks the start and the end?",
    options: ["Rectangle", "Oval", "Diamond", "Parallelogram"],
    answer: 1,
    why: ["A rectangle is a process.", "Correct: the oval (terminator) marks Begin/End.", "A diamond is a decision.", "A parallelogram is input/output."],
    hints: ["It is rounded at both ends.", "It carries the words Begin and End."],
    solution: ["The oval is the terminator: it marks the start and the end of the diagram.", "Every flowchart has exactly one start and at least one end."],
    explanation: "Oval = start/end.",
    source: "S16 p. 76"
  },
  {
    id: "fl-02", section: "flowcharts", topic: "symbols", type: "mcq", level: 1,
    prompt: "Which symbol represents an input or an output?",
    options: ["Rectangle", "Oval", "Diamond", "Parallelogram"],
    answer: 3,
    why: ["A rectangle is a process.", "An oval is start/end.", "A diamond is a decision.", "Correct: the parallelogram is input/output."],
    hints: ["It is slanted on both sides.", "Read/Write instructions go inside it."],
    solution: ["The parallelogram holds Read and Write instructions.", "For example: Read gross, Write discount."],
    explanation: "Parallelogram = input/output.",
    source: "S16 p. 76"
  },
  {
    id: "fl-03", section: "flowcharts", topic: "symbols", type: "short", level: 1,
    prompt: "Which flowchart symbol represents a decision?",
    accept: ["diamond", "losange", "rhombus"],
    hints: ["It has four slanted sides.", "It contains a yes/no question."],
    solution: ["The diamond (rhombus) holds a condition.", "It has two outgoing arrows, usually labelled yes and no."],
    source: "S16 p. 76"
  },
  {
    id: "fl-04", section: "flowcharts", topic: "symbols", type: "mcq", level: 1,
    prompt: "Which symbol represents a process or an assignment?",
    options: ["Rectangle", "Oval", "Diamond", "Parallelogram"],
    answer: 0,
    why: ["Correct: the rectangle holds an assignment or calculation.", "An oval is start/end.", "A diamond is a decision.", "A parallelogram is input/output."],
    hints: ["It has four right angles.", "It holds instructions such as <code>discount ← gross × 0.05</code>."],
    solution: ["The rectangle holds a process: an assignment, a calculation, or a group of instructions.", "The discount computation goes in a rectangle."],
    explanation: "Rectangle = process.",
    source: "S16 p. 76"
  },
  {
    id: "fl-05", section: "flowcharts", topic: "decisions", type: "short", level: 1,
    prompt: "How many outgoing arrows does a decision symbol have?",
    accept: ["2", "two"],
    hints: ["The two outcomes are yes and no.", "One true path, one false path."],
    solution: ["A decision has two outgoing arrows: one for true/yes, one for false/no.", "Both paths eventually rejoin or end."],
    source: "S16 p. 77"
  },
  {
    id: "fl-06", section: "flowcharts", topic: "discount", type: "mcq", level: 1,
    prompt: "In the discount flowchart, which condition selects the 5% discount?",
    options: ["gross &lt; 1000", "gross &gt; 1000", "gross = 0", "discount &gt; 1000"],
    answer: 1,
    why: ["Below 1000 there is no discount.", "Correct: above 1000 DH gets 5%.", "Zero gross gets no discount.", "The condition tests the gross amount, not the discount."],
    hints: ["The deck says “exceeds 1000 DH”.", "Exceeds means strictly greater."],
    solution: ["The condition is <code>gross &gt; 1000</code>.", "If true, discount = gross × 0.05; otherwise discount = 0."],
    explanation: "gross > 1000 → 5%.",
    source: "S16 p. 77"
  },
  {
    id: "fl-07", section: "flowcharts", topic: "discount", type: "short", level: 1,
    prompt: "Gross = 1200 DH. What discount does the flowchart compute?",
    accept: ["60"],
    hints: ["1200 exceeds 1000, so the 5% branch runs.", "1200 × 0.05."],
    solution: ["1200 &gt; 1000, so discount = 1200 × 0.05 = 60 DH.", "The false branch would set the discount to 0."],
    source: "S16 p. 77"
  },
  {
    id: "fl-08", section: "flowcharts", topic: "discount", type: "short", level: 1,
    prompt: "Gross = 800 DH. What discount does the flowchart compute?",
    accept: ["0"],
    hints: ["800 does not exceed 1000.", "The false branch sets the discount to 0."],
    solution: ["800 &gt; 1000 is false, so discount = 0.", "The condition is strictly greater than 1000."],
    source: "S16 p. 77"
  },
  {
    id: "fl-09", section: "flowcharts", topic: "definition", type: "mcq", level: 1,
    prompt: "A flowchart is built from…",
    options: ["the program's binary", "the algorithm", "the compiler settings", "the input data only"],
    answer: 1,
    why: ["The binary is the compiled output.", "Correct: the diagram represents the algorithm.", "Compiler settings are unrelated.", "Input data drives one run, not the diagram."],
    hints: ["The diagram is a graphic representation of the control flow.", "It is drawn from the algorithm, before coding."],
    solution: ["A flowchart is a graphic representation of a control program, built from its algorithm.", "It is drawn before translation to C."],
    explanation: "Flowchart = algorithm drawn.",
    source: "S16 p. 75"
  },
  {
    id: "fl-10", section: "flowcharts", topic: "even odd", type: "written", level: 2,
    prompt: "Describe the flowchart for reading a strictly positive integer and deciding whether it is even. Name each symbol in order.",
    hints: ["Oval → parallelogram → diamond → two parallelograms → oval.", "The diamond tests <code>n mod 2 = 0</code>."],
    solution: ["Oval: Begin.", "Parallelogram: Read n.", "Diamond: n mod 2 = 0?", "Yes → parallelogram: Write “even”; No → parallelogram: Write “odd”.", "Both arrows rejoin at the final oval: End."],
    modelAnswer: "Begin (oval) → Read n (parallelogram) → n mod 2 = 0? (diamond) → yes: Write \"even\" (parallelogram); no: Write \"odd\" (parallelogram) → End (oval). The two output branches rejoin before the final oval.",
    modelLang: "text",
    rubric: ["Uses an oval for Begin and End.", "Uses a parallelogram for Read and Write.", "Uses a diamond for the parity test.", "Labels the two decision arrows yes/no.", "Both branches reach End."],
    source: "S16 p. 78"
  },
  {
    id: "fl-11", section: "flowcharts", topic: "even odd", type: "mcq", level: 2,
    prompt: "Which condition belongs in the even/odd decision diamond?",
    options: ["n &gt; 0", "n mod 2 = 0", "n = 2 × n", "n + 2 = 0"],
    answer: 1,
    why: ["Positivity is a different test.", "Correct: remainder 0 after division by 2.", "This is true only for n = 0.", "This is true only for n = −2."],
    hints: ["Even means divisible by 2.", "Use the remainder."],
    solution: ["The diamond contains <code>n mod 2 = 0</code>.", "True → even; false → odd."],
    explanation: "Parity test: n mod 2 = 0.",
    source: "S16 p. 78"
  },
  {
    id: "fl-12", section: "flowcharts", topic: "projects", type: "written", level: 3,
    prompt: "Describe the flowchart for the number-of-projects rule: one point per project, capped at 4. What shape carries the cap, and how many branches does the diagram need?",
    hints: ["The cap is a chain of decisions on the project count.", "0, 1, 2, 3, 4-or-more — five outcomes."],
    solution: ["Read the number of projects in a parallelogram.", "Use a chain of diamonds testing 0, 1, 2, 3 and 4-or-more.", "Each yes branch leads to a process rectangle assigning 0–4 points.", "The final else branch assigns 4 points (the cap).", "Write the points in a parallelogram, then End."],
    modelAnswer: "Read projects (parallelogram). Then a decision chain: projects = 0? → points = 0; else projects = 1? → points = 1; else projects = 2? → points = 2; else projects = 3? → points = 3; else points = 4 (the cap). Each assignment sits in a rectangle. The branches rejoin at Write points (parallelogram) and End (oval).",
    modelLang: "text",
    rubric: ["Reads the project count first.", "Uses a decision chain for 0–3.", "The final else assigns the capped value 4.", "Writes the points before End."],
    source: "S16 p. 79"
  },
  {
    id: "fl-13", section: "flowcharts", topic: "mapping", type: "mcq", level: 2,
    prompt: "A diamond contains <code>gross &gt; 1000</code>. The yes arrow leads to <code>discount ← gross × 0.05</code>; the no arrow leads to <code>discount ← 0</code>. Which pseudo-code matches?",
    options: ["If gross &gt; 1000 Then discount ← 0 Else discount ← gross × 0.05", "If gross &gt; 1000 Then discount ← gross × 0.05 Else discount ← 0", "While gross &gt; 1000 Do discount ← 0", "Case gross Is 1000: discount ← 0"],
    answer: 1,
    why: ["The branches are swapped.", "Correct: yes → 5%, no → 0.", "This is a loop, not a decision.", "Case tests equality, not a range."],
    hints: ["Follow the yes arrow first.", "Yes means the condition is true."],
    solution: ["Yes branch: <code>discount ← gross × 0.05</code>.", "No branch: <code>discount ← 0</code>.", "Pseudo-code: <code>If gross &gt; 1000 Then discount ← gross × 0.05 Else discount ← 0 EndIf</code>."],
    explanation: "Yes = true branch.",
    source: "S16 p. 77"
  },
  {
    id: "fl-14", section: "flowcharts", topic: "symbols", type: "short", level: 1,
    prompt: "What does an arrow represent in a flowchart?",
    accept: ["flow of control", "control flow", "the next step", "direction"],
    hints: ["It connects the symbols.", "It shows what executes next."],
    solution: ["The arrow shows the flow of control — which symbol executes next.", "Decisions label their arrows yes/no."],
    source: "S16 p. 76"
  }
];
