/* Section C2 — Conditions in C (from S16 chapter IV). */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES["c-control"] = [
  {
    id: "cc-01", section: "c-control", topic: "if", type: "mcq", level: 1,
    prompt: "Which C keyword begins a simple conditional structure?",
    options: ["<code>if</code>", "<code>for</code>", "<code>switch</code>", "<code>while</code>"],
    answer: 0,
    why: ["Correct: <code>if</code> tests a condition and runs the block once.", "<code>for</code> is a loop.", "<code>switch</code> selects among many cases, but it is not the simple test.", "<code>while</code> repeats while a condition holds."],
    hints: ["It is the shortest branching keyword.", "The shape is <code>if (condition) { … }</code>."],
    solution: ["The simple selective structure starts with <code>if</code>.", "Its block runs once when the condition is non-zero."],
    explanation: "<code>if</code> is the simple conditional.",
    source: "S16 p. 53"
  },
  {
    id: "cc-02", section: "c-control", topic: "if/else", type: "mcq", level: 1,
    prompt: "In C, an <code>else</code> is attached to…",
    options: ["the nearest unmatched <code>if</code>", "the first <code>if</code> in the program", "<code>main</code>", "the nearest <code>switch</code>"],
    answer: 0,
    why: ["Correct: <code>else</code> belongs to the closest <code>if</code> that does not already have one.", "It is not the first <code>if</code> in the file; nesting decides.", "<code>main</code> is a function, not a branch.", "<code>switch</code> uses <code>default</code>, not <code>else</code>."],
    hints: ["Look at the braces and the nesting.", "The rule is called the dangling-else rule."],
    solution: ["The compiler attaches <code>else</code> to the nearest unmatched <code>if</code>.", "Braces make the intended pairing explicit and avoid surprises."],
    explanation: "<code>else</code> pairs with the nearest unmatched <code>if</code>.",
    source: "S16 p. 54"
  },
  {
    id: "cc-03", section: "c-control", topic: "switch", type: "mcq", level: 2,
    prompt: "What happens in a <code>switch</code> when a <code>break</code> is missing after a case?",
    options: ["Execution continues into the following cases", "The program does not compile", "The switch exits immediately", "The case repeats forever"],
    answer: 0,
    why: ["Correct: this is fall-through; the next case body also runs.", "A missing <code>break</code> is legal C, not a compile error.", "Without <code>break</code> there is nothing to exit the switch.", "The case does not repeat; execution simply falls through once."],
    hints: ["Think about what <code>break</code> actually does.", "The cases below the matching one also run."],
    solution: ["A <code>case</code> is only a label.", "<code>break</code> jumps out of the switch; without it, execution falls through into the next case."],
    explanation: "Missing <code>break</code> causes fall-through.",
    source: "S16 p. 55"
  },
  {
    id: "cc-04", section: "c-control", topic: "operators", type: "short", level: 1,
    prompt: "Which C operator tests whether two values are equal?",
    accept: ["==", "double equals", "double equal sign", "the double equals sign"],
    hints: ["A single <code>=</code> assigns.", "The comparison operator uses two characters."],
    solution: ["Equality is <code>==</code>.", "A single <code>=</code> is assignment, which is a different operation."],
    explanation: "<code>==</code> compares; <code>=</code> assigns.",
    source: "S16 p. 42"
  },
  {
    id: "cc-05", section: "c-control", topic: "boolean values", type: "short", level: 1,
    prompt: "What value does the C expression <code>5 &gt; 3</code> produce?",
    accept: ["1", "1 (true)", "true"],
    hints: ["C has no separate boolean type in this course.", "A true comparison produces the integer 1."],
    solution: ["Comparisons produce an <code>int</code>.", "Since 5 &gt; 3 is true, the result is <code>1</code>."],
    explanation: "A true comparison yields 1.",
    source: "S16 p. 42"
  },
  {
    id: "cc-06", section: "c-control", topic: "even/odd", type: "code", level: 2,
    prompt: "Write a complete C program that reads an integer and prints <code>pair</code> when it is even and <code>impair</code> otherwise.",
    hints: ["A number is even when its remainder by 2 is 0.", "Use <code>if (n % 2 == 0)</code> with an <code>else</code> branch."],
    solution: [
      "Include <code>&lt;stdio.h&gt;</code> and declare <code>int n;</code>.",
      "Read the value with <code>scanf(\"%d\", &amp;n);</code>.",
      "Test <code>n % 2 == 0</code> and print <code>pair</code> or <code>impair</code>.",
      "Return 0."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n;\n\n    printf(\"Integer: \");\n    scanf(\"%d\", &n);\n\n    if (n % 2 == 0) {\n        printf(\"pair\\n\");\n    } else {\n        printf(\"impair\\n\");\n    }\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Includes stdio.h and declares an int.",
      "Reads with scanf and the address &n.",
      "Tests n % 2 == 0.",
      "Prints pair and impair from the two branches."
    ],
    source: "S16 p. 70"
  },
  {
    id: "cc-07", section: "c-control", topic: "guarded division", type: "code", level: 2,
    prompt: "Write a program that reads two integers <code>a</code> and <code>b</code>, prints <code>a / b</code> with two decimals when <code>b ≠ 0</code>, and prints <code>division by zero</code> otherwise.",
    hints: ["Test <code>b != 0</code> before dividing.", "Cast one operand to <code>float</code> so the division is real."],
    solution: [
      "Read <code>a</code> and <code>b</code> with <code>scanf(\"%d %d\", &amp;a, &amp;b);</code>.",
      "If <code>b != 0</code>, compute <code>(float)a / b</code> and print with <code>%.2f</code>.",
      "Otherwise print the guard message."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    float result;\n\n    printf(\"a and b: \");\n    scanf(\"%d %d\", &a, &b);\n\n    if (b != 0) {\n        result = (float)a / b;\n        printf(\"result = %.2f\\n\", result);\n    } else {\n        printf(\"division by zero\\n\");\n    }\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Reads two integers.",
      "Guards with b != 0.",
      "Casts to float for a real division.",
      "Prints two decimals in the valid branch."
    ],
    source: "S16 p. 66"
  },
  {
    id: "cc-08", section: "c-control", topic: "maximum", type: "code", level: 2,
    prompt: "Write a program that reads three integers and prints the maximum.",
    hints: ["Start with <code>max = a;</code>.", "Compare <code>b</code> and <code>c</code> against <code>max</code> one at a time."],
    solution: [
      "Read <code>a</code>, <code>b</code> and <code>c</code>.",
      "Set <code>max = a</code>, then replace it when <code>b</code> or <code>c</code> is larger.",
      "Print <code>max</code>."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int a, b, c, max;\n\n    printf(\"Three integers: \");\n    scanf(\"%d %d %d\", &a, &b, &c);\n\n    max = a;\n    if (b > max) {\n        max = b;\n    }\n    if (c > max) {\n        max = c;\n    }\n\n    printf(\"max = %d\\n\", max);\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Reads three integers.",
      "Initialises max to one of them.",
      "Updates max with two comparisons.",
      "Prints the final maximum."
    ],
    source: "S16 p. 72"
  },
  {
    id: "cc-09", section: "c-control", topic: "absolute value", type: "code", level: 2,
    prompt: "Write a program that reads a real number and prints its absolute value without using <code>fabs</code>.",
    hints: ["If the value is already non-negative, keep it.", "Otherwise negate it."],
    solution: [
      "Read a <code>float x</code>.",
      "If <code>x &gt;= 0</code>, the absolute value is <code>x</code>; else it is <code>-x</code>.",
      "Print the result with two decimals."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    float x, absolute;\n\n    printf(\"Real number: \");\n    scanf(\"%f\", &x);\n\n    if (x >= 0) {\n        absolute = x;\n    } else {\n        absolute = -x;\n    }\n\n    printf(\"|x| = %.2f\\n\", absolute);\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Declares a float and reads it with %f.",
      "Tests the sign with x >= 0.",
      "Negates only in the negative branch.",
      "Prints the result."
    ],
    source: "S16 p. 71"
  },
  {
    id: "cc-10", section: "c-control", topic: "switch", type: "code", level: 3,
    prompt: "Write a program that reads a day number (1–7) and prints its English name with a <code>switch</code>. Print <code>invalid day</code> for any other value.",
    hints: ["Each <code>case</code> is a label followed by a colon.", "Do not forget <code>break</code> after each name.", "Use <code>default</code> for values outside 1–7."],
    solution: [
      "Read an integer <code>day</code>.",
      "Switch on <code>day</code> with cases 1 to 7, each printing a name and breaking.",
      "The <code>default</code> case prints <code>invalid day</code>."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int day;\n\n    printf(\"Day number: \");\n    scanf(\"%d\", &day);\n\n    switch (day) {\n    case 1: printf(\"Monday\\n\");    break;\n    case 2: printf(\"Tuesday\\n\");   break;\n    case 3: printf(\"Wednesday\\n\"); break;\n    case 4: printf(\"Thursday\\n\");  break;\n    case 5: printf(\"Friday\\n\");    break;\n    case 6: printf(\"Saturday\\n\");  break;\n    case 7: printf(\"Sunday\\n\");    break;\n    default: printf(\"invalid day\\n\"); break;\n    }\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Reads an integer.",
      "Uses switch on the day number.",
      "Every case prints one name and breaks.",
      "default handles out-of-range values."
    ],
    source: "S16 p. 67"
  },
  {
    id: "cc-11", section: "c-control", topic: "conditions", type: "mcq", level: 2,
    prompt: "Which condition is true exactly when <code>x</code> lies between 10 and 20 inclusive?",
    options: ["<code>x &gt;= 10 &amp;&amp; x &lt;= 20</code>", "<code>x &gt;= 10 || x &lt;= 20</code>", "<code>10 &lt;= x &lt;= 20</code>", "<code>x &gt; 10 &amp;&amp; x &lt; 20</code>"],
    answer: 0,
    why: ["Correct: both bounds must hold, so join them with AND.", "OR is true for almost every number, including 5 and 50.", "C does not chain comparisons like mathematics; <code>10 &lt;= x</code> produces 0 or 1, then compares that with 20.", "This excludes the endpoints 10 and 20."],
    hints: ["Both inequalities must be true at the same time.", "Use <code>&amp;&amp;</code>, not a mathematical chain."],
    solution: ["The interval is the intersection of two conditions.", "<code>x &gt;= 10</code> and <code>x &lt;= 20</code> joined by <code>&amp;&amp;</code>."],
    explanation: "Use <code>&amp;&amp;</code> for an interval.",
    source: "S16 p. 69"
  },
  {
    id: "cc-12", section: "c-control", topic: "if/else", type: "short", level: 2,
    prompt: "For <code>int x = 7; if (x % 2 == 0) { … } else { … }</code>, which branch runs?",
    accept: ["else", "the else branch", "else branch"],
    hints: ["Compute <code>7 % 2</code> first.", "The remainder is 1, not 0."],
    solution: ["<code>7 % 2</code> is 1, so the condition is false.", "The <code>else</code> branch runs."],
    explanation: "The condition is false, so else runs.",
    source: "S16 p. 70"
  },
  {
    id: "cc-13", section: "c-control", topic: "branch design", type: "written", level: 2,
    prompt: "Explain the difference between an <code>if / else if / else</code> ladder and three separate <code>if</code> statements.",
    hints: ["Think about how many branches can run.", "An <code>else if</code> is only reached when the previous tests failed."],
    solution: [
      "In a ladder, at most one branch runs: the first condition that is true wins.",
      "Separate <code>if</code> statements are all tested, so several bodies can run.",
      "Use a ladder for exclusive categories (grade bands); use separate <code>if</code>s for independent rules."
    ],
    modelAnswer: "In an if / else if / else ladder the conditions are tested in order and at most one branch runs: once a condition is true, the rest are skipped. With three separate if statements every condition is evaluated, so more than one body can execute. Use the ladder for mutually exclusive cases such as grade bands; use separate ifs when the rules are independent, such as clamping a value and then printing it.",
    modelLang: "text",
    rubric: [
      "States that a ladder runs at most one branch.",
      "States that separate ifs all run.",
      "Gives a use case for each shape."
    ],
    source: "S16 p. 54"
  },
  {
    id: "cc-14", section: "c-control", topic: "grade ladder", type: "code", level: 3,
    prompt: "Write a program that reads a score between 0 and 100 and prints <code>A</code> for ≥ 90, <code>B</code> for ≥ 80, <code>C</code> for ≥ 70, <code>D</code> for ≥ 60, and <code>F</code> otherwise. Print <code>invalid score</code> when the value is outside 0–100.",
    hints: ["Check the valid range before the grade ladder.", "Order the tests from the highest band to the lowest."],
    solution: [
      "Read an integer <code>score</code>.",
      "If <code>score &lt; 0 || score &gt; 100</code>, print <code>invalid score</code> and stop.",
      "Otherwise use <code>if / else if</code> from <code>&gt;= 90</code> down to <code>&gt;= 60</code>, with a final <code>else</code> for F."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int score;\n\n    printf(\"Score: \");\n    scanf(\"%d\", &score);\n\n    if (score < 0 || score > 100) {\n        printf(\"invalid score\\n\");\n    } else if (score >= 90) {\n        printf(\"A\\n\");\n    } else if (score >= 80) {\n        printf(\"B\\n\");\n    } else if (score >= 70) {\n        printf(\"C\\n\");\n    } else if (score >= 60) {\n        printf(\"D\\n\");\n    } else {\n        printf(\"F\\n\");\n    }\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Rejects scores outside 0–100 first.",
      "Uses an ordered if / else if ladder.",
      "The bands are >= 90, >= 80, >= 70, >= 60.",
      "The final else prints F."
    ],
    source: "S16 p. 68 · extension"
  }
];
