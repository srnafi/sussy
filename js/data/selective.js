/* Section IV — Selective structures. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES.selective = [
  {
    id: "sel-01", section: "selective", topic: "simple if", type: "mcq", level: 1,
    prompt: "What does the simple selective structure do when the condition is false?",
    options: ["It runs the Else block", "It does nothing", "It repeats the test", "It stops the program"],
    answer: 1,
    why: ["There is no Else block in the simple form.", "Correct: the instructions are skipped.", "A simple if does not repeat.", "The program continues after EndIf."],
    hints: ["The simple form has no alternative branch.", "Think of “if the note is at least 10, display validated”."],
    solution: ["<code>If c Then … EndIf</code> runs the block only when c is true.", "When c is false, control jumps to the instruction after EndIf."],
    explanation: "Simple if: do something or nothing.",
    source: "S16 p. 54"
  },
  {
    id: "sel-02", section: "selective", topic: "alternative", type: "mcq", level: 1,
    prompt: "Which keyword introduces the branch taken when the condition is false?",
    options: ["Then", "Else", "EndIf", "Case"],
    answer: 1,
    why: ["Then introduces the true branch.", "Correct: Else introduces the false branch.", "EndIf closes the structure.", "Case belongs to multiple choice."],
    hints: ["The alternative structure has two blocks.", "One is under Then; the other is under…"],
    solution: ["<code>If c Then … Else … EndIf</code>.", "Else holds the instructions for the false case."],
    explanation: "Else = false branch.",
    source: "S16 p. 55"
  },
  {
    id: "sel-03", section: "selective", topic: "multiple choice", type: "mcq", level: 1,
    prompt: "What does the multiple-choice structure always test?",
    options: ["A different variable in every branch", "The same variable against several constant values", "Only two values", "A loop counter"],
    answer: 1,
    why: ["Branches may test different things with if/else-if, but not Case.", "Correct: Case tests one variable against constants.", "It can have many branches.", "No loop is involved."],
    hints: ["The syntax is <code>Case &lt;variable&gt; Is …</code>.", "The branches are labelled by values of that variable."],
    solution: ["<code>Case x Is 1: … 2: … Else: … EndCase</code> tests x against constants.", "If each branch needs a different variable or a range, use an if/else-if chain instead."],
    explanation: "Case tests one variable against constants.",
    source: "S16 p. 56"
  },
  {
    id: "sel-04", section: "selective", topic: "switch", type: "mcq", level: 2,
    prompt: "In C, what happens if a <code>switch</code> case has no <code>break</code>?",
    options: ["The program stops", "Execution falls through into the next case", "The case is skipped", "The compiler rejects it"],
    answer: 1,
    why: ["No stop occurs.", "Correct: control continues into the following cases.", "The case runs, then falls through.", "It is legal C, which is why it is dangerous."],
    hints: ["break is what exits the switch.", "Without it, the next case's statements also run."],
    solution: ["Without <code>break</code>, control falls through and executes the statements of every following case until a break or the end of the switch.", "This is the classic switch bug."],
    explanation: "No break = fall-through.",
    source: "S16 p. 65"
  },
  {
    id: "sel-05", section: "selective", topic: "switch", type: "short", level: 2,
    prompt: "A C switch on 2 prints “Tuesday” but has no break, followed by cases 3–7. Which day names are printed after Tuesday?",
    accept: ["Wednesday, Thursday, Friday, Saturday, Sunday", "Wednesday Thursday Friday Saturday Sunday", "wednesday, thursday, friday, saturday, sunday"],
    hints: ["Fall-through continues into every later case.", "List the labels of cases 3 to 7."],
    solution: ["Execution starts at case 2 and prints Tuesday.", "Without break, it continues into case 3 (Wednesday), 4 (Thursday), 5 (Friday), 6 (Saturday) and 7 (Sunday).", "It stops at the end of the switch or at a break."],
    source: "S16 p. 65"
  },
  {
    id: "sel-06", section: "selective", topic: "boolean logic", type: "mcq", level: 1,
    prompt: "What is <code>TRUE AND FALSE</code>?",
    options: ["TRUE", "FALSE", "Undefined", "Both"],
    answer: 1,
    why: ["AND needs both sides true.", "Correct: one false side makes the whole expression false.", "It is defined.", "A Boolean expression has one value."],
    hints: ["AND is strict: both must be true.", "One side is false."],
    solution: ["<code>TRUE AND FALSE</code> is FALSE.", "AND returns true only when both operands are true."],
    explanation: "AND requires both sides.",
    source: "S16 p. 19"
  },
  {
    id: "sel-07", section: "selective", topic: "boolean logic", type: "short", level: 1,
    prompt: "What is <code>NOT TRUE</code>?",
    accept: ["false", "0", "faux"],
    hints: ["NOT flips the value.", "TRUE becomes…"],
    solution: ["<code>NOT TRUE</code> is FALSE.", "NOT flips the Boolean value."],
    source: "S16 p. 19"
  },
  {
    id: "sel-08", section: "selective", topic: "boolean logic", type: "mcq", level: 2,
    prompt: "Which expression is equivalent to <code>NOT (A AND B)</code>?",
    options: ["(NOT A) AND (NOT B)", "(NOT A) OR (NOT B)", "A OR B", "NOT A AND B"],
    answer: 1,
    why: ["This is De Morgan's other form, and it is not equivalent.", "Correct: De Morgan turns AND into OR.", "This is not equivalent.", "This is not equivalent."],
    hints: ["De Morgan: negate each side and flip AND ↔ OR.", "NOT (A AND B) = (NOT A) ? (NOT B)."],
    solution: ["De Morgan: <code>NOT (A AND B) = (NOT A) OR (NOT B)</code>.", "The dual is <code>NOT (A OR B) = (NOT A) AND (NOT B)</code>."],
    explanation: "De Morgan flips AND to OR.",
    source: "S16 p. 19"
  },
  {
    id: "sel-09", section: "selective", topic: "boolean logic", type: "short", level: 1,
    prompt: "Evaluate <code>5 &lt; 3 OR 2 &lt; 4</code>.",
    accept: ["true", "1", "vrai"],
    hints: ["Evaluate each comparison.", "One of them is true; OR needs only one."],
    solution: ["<code>5 &lt; 3</code> is FALSE.", "<code>2 &lt; 4</code> is TRUE.", "FALSE OR TRUE is TRUE."],
    source: "S16 p. 19"
  },
  {
    id: "sel-10", section: "selective", topic: "maximum", type: "mcq", level: 1,
    prompt: "Which strategy correctly finds the maximum of three values?",
    options: ["Compare a and b, then compare the winner with c", "Compare a and b only", "Add all three and divide by 3", "Compare a with c only"],
    answer: 0,
    why: ["Correct: a running champion challenged by each remaining value.", "c is never considered.", "That is an average.", "b is never considered."],
    hints: ["Keep a champion and challenge it with each new value.", "Every value must be compared."],
    solution: ["Start with <code>max ← a</code>.", "If <code>b &gt; max</code>, set <code>max ← b</code>.", "If <code>c &gt; max</code>, set <code>max ← c</code>.", "max now holds the largest value."],
    explanation: "Running champion, two comparisons.",
    source: "S16 p. 63"
  },
  {
    id: "sel-11", section: "selective", topic: "maximum", type: "short", level: 1,
    prompt: "What is the maximum of 3, 7 and 5?",
    accept: ["7"],
    hints: ["Compare 3 and 7 first.", "Then compare the winner with 5."],
    solution: ["max starts at 3; 7 beats it, so max = 7.", "5 does not beat 7, so the answer is 7."],
    source: "S16 p. 63"
  },
  {
    id: "sel-12", section: "selective", topic: "maximum", type: "short", level: 2,
    prompt: "What is the maximum of −5, −1 and −9?",
    accept: ["-1"],
    hints: ["The largest is the one closest to zero on the negative side.", "Do not start the champion at 0."],
    solution: ["Start with max = −5.", "−1 &gt; −5, so max = −1.", "−9 is not greater, so the answer is −1.", "Starting the champion at 0 would wrongly return 0."],
    source: "S16 p. 63"
  },
  {
    id: "sel-13", section: "selective", topic: "maximum", type: "code", level: 2,
    prompt: "Write a Python function <code>maximum(a, b, c)</code> using a running champion. Print <code>maximum(3, 7, 5)</code>.",
    hints: ["Start with champ = a.", "Use two if statements, not elif."],
    solution: ["Set <code>champ = a</code>.", "If <code>b &gt; champ</code>, update champ.", "If <code>c &gt; champ</code>, update champ.", "Return champ; for (3, 7, 5) the output is 7."],
    modelAnswer: "def maximum(a, b, c):\n    champ = a\n    if b > champ:\n        champ = b\n    if c > champ:\n        champ = c\n    return champ\n\nprint(maximum(3, 7, 5))  # 7",
    modelLang: "python",
    rubric: ["Starts the champion at a.", "Uses two independent comparisons.", "Returns the champion.", "Output for (3, 7, 5) is 7."],
    source: "S16 p. 63"
  },
  {
    id: "sel-14", section: "selective", topic: "parity", type: "mcq", level: 1,
    prompt: "Which expression tests whether an integer n is even?",
    options: ["n / 2 == 0", "n % 2 == 0", "n * 2 == 0", "n + 2 == 0"],
    answer: 1,
    why: ["Division does not give the remainder.", "Correct: an even number has remainder 0 when divided by 2.", "This tests whether n is 0.", "This tests whether n is −2."],
    hints: ["Use the remainder operator.", "Even means remainder 0 after dividing by 2."],
    solution: ["<code>n % 2 == 0</code> is true for even n.", "In C, be careful with negative numbers: <code>−3 % 2</code> is −1, so test <code>n % 2 == 0</code> for even and <code>n % 2 != 0</code> for odd."],
    explanation: "n % 2 == 0 means even.",
    source: "S16 p. 70"
  },
  {
    id: "sel-15", section: "selective", topic: "parity", type: "short", level: 2,
    prompt: "In Python, what is <code>−6 % 2</code>?",
    accept: ["0"],
    hints: ["Python's remainder follows the divisor's sign.", "−6 is divisible by 2 exactly."],
    solution: ["−6 = −3 × 2 + 0, so <code>−6 % 2</code> is 0.", "The number is even."],
    source: "S16 p. 70"
  },
  {
    id: "sel-16", section: "selective", topic: "parity", type: "mcq", level: 3,
    prompt: "In C, what is <code>−3 % 2</code>?",
    options: ["1", "−1", "0", "3"],
    answer: 1,
    why: ["C's remainder takes the sign of the dividend.", "Correct: −3 % 2 is −1.", "−3 is not divisible by 2.", "This is not a remainder."],
    hints: ["C remainder follows the dividend's sign.", "−3 = −1 × 2 − 1."],
    solution: ["<code>−3 % 2</code> is −1 in C.", "That is why testing <code>n % 2 == 1</code> fails for negative odd numbers; use <code>n % 2 != 0</code>."],
    explanation: "C remainder can be negative.",
    source: "S16 p. 70"
  },
  {
    id: "sel-17", section: "selective", topic: "parity", type: "code", level: 2,
    prompt: "Write a Python function <code>parity(n)</code> returning <code>\"even\"</code> or <code>\"odd\"</code>. Test <code>parity(−7)</code>.",
    hints: ["Use n % 2.", "Return a string in each branch."],
    solution: ["If <code>n % 2 == 0</code>, return \"even\".", "Otherwise return \"odd\".", "<code>parity(−7)</code> returns \"odd\"."],
    modelAnswer: "def parity(n):\n    if n % 2 == 0:\n        return \"even\"\n    return \"odd\"\n\nprint(parity(-7))  # odd",
    modelLang: "python",
    rubric: ["Uses the remainder by 2.", "Returns \"even\" and \"odd\".", "Handles negative input.", "Output for −7 is odd."],
    source: "S16 p. 70"
  },
  {
    id: "sel-18", section: "selective", topic: "day name", type: "mcq", level: 1,
    prompt: "Which structure is the natural fit for mapping a day number 1–7 to a name?",
    options: ["Simple if", "If/Else", "Multiple choice (Case/switch)", "While loop"],
    answer: 2,
    why: ["A simple if cannot select among seven names.", "If/Else handles two paths, not seven.", "Correct: one variable, several constant cases.", "No repetition is needed."],
    hints: ["One variable, seven constant values.", "The pseudo-code keyword is Case."],
    solution: ["<code>Case day Is 1: … 2: … … Else: … EndCase</code>.", "Each constant maps to one name; Else handles out-of-range input."],
    explanation: "Case/switch maps one variable to several labels.",
    source: "S16 p. 58"
  },
  {
    id: "sel-19", section: "selective", topic: "day name", type: "short", level: 1,
    prompt: "In the course's day mapping, what name corresponds to day 3?",
    accept: ["wednesday", "mercredi"],
    hints: ["Day 1 is Monday.", "Count forward: 1 Monday, 2 Tuesday, 3…"],
    solution: ["1 = Monday, 2 = Tuesday, 3 = Wednesday.", "The day numbers in the exercise are one-based."],
    source: "S16 p. 58"
  },
  {
    id: "sel-20", section: "selective", topic: "day name", type: "mcq", level: 2,
    prompt: "What should a day-name algorithm do for input 9?",
    options: ["Print Sunday", "Print an invalid-day message", "Print Monday", "Crash"],
    answer: 1,
    why: ["9 is outside 1–7.", "Correct: the Else/default branch handles invalid input.", "9 is not 1.", "A well-written algorithm handles it gracefully."],
    hints: ["The valid range is 1 to 7.", "Use the default branch."],
    solution: ["The Case structure's Else/default branch catches values outside 1–7.", "For 9 it should print an invalid-day message."],
    explanation: "Else/default handles out-of-range input.",
    source: "S16 p. 58"
  },
  {
    id: "sel-21", section: "selective", topic: "day name", type: "code", level: 2,
    prompt: "Write a Python function <code>day_name(n)</code> using <code>match</code> that returns the day name for 1–7 and <code>\"Invalid day\"</code> otherwise. Test 3 and 9.",
    hints: ["Use match n with case 1 … case 7.", "Add a wildcard case _ for everything else."],
    solution: ["<code>match n:</code> with cases 1–7 returning the names.", "<code>case _:</code> returns \"Invalid day\".", "<code>day_name(3)</code> is Wednesday; <code>day_name(9)</code> is Invalid day."],
    modelAnswer: "def day_name(n):\n    match n:\n        case 1: return \"Monday\"\n        case 2: return \"Tuesday\"\n        case 3: return \"Wednesday\"\n        case 4: return \"Thursday\"\n        case 5: return \"Friday\"\n        case 6: return \"Saturday\"\n        case 7: return \"Sunday\"\n        case _: return \"Invalid day\"\n\nprint(day_name(3))  # Wednesday\nprint(day_name(9))  # Invalid day",
    modelLang: "python",
    rubric: ["Uses match/case on one variable.", "Covers 1 through 7.", "Has a wildcard/default branch.", "Returns the expected strings."],
    source: "S16 p. 58"
  },
  {
    id: "sel-22", section: "selective", topic: "interval", type: "mcq", level: 1,
    prompt: "Which condition tests whether n belongs to [low, high] (bounds included)?",
    options: ["n &gt; low AND n &lt; high", "n &gt;= low AND n &lt;= high", "n &gt;= low OR n &lt;= high", "n == low AND n == high"],
    answer: 1,
    why: ["This excludes both bounds.", "Correct: inclusive bounds use ≥ and ≤.", "OR is true almost everywhere.", "Only true if low == high == n."],
    hints: ["“Belongs” usually includes the bounds.", "Both conditions must hold."],
    solution: ["<code>n &gt;= low AND n &lt;= high</code>.", "The two comparisons are joined by AND because both must be true."],
    explanation: "Inclusive interval: ≥ low and ≤ high.",
    source: "S16 p. 60"
  },
  {
    id: "sel-23", section: "selective", topic: "interval", type: "short", level: 1,
    prompt: "Is 10 inside the interval [1, 10] (bounds included)? Answer TRUE or FALSE.",
    accept: ["true", "1", "yes"],
    hints: ["The upper bound is included.", "10 ≤ 10 is true."],
    solution: ["10 ≥ 1 and 10 ≤ 10, so the condition is TRUE.", "The interval is inclusive."],
    source: "S16 p. 60"
  },
  {
    id: "sel-24", section: "selective", topic: "interval", type: "short", level: 2,
    prompt: "Is 7 inside the interval [7, 3]? Answer TRUE or FALSE, and say why.",
    accept: ["false", "0", "no"],
    hints: ["The lower bound is greater than the upper bound.", "No number can satisfy both tests."],
    solution: ["The condition would be <code>n ≥ 7 AND n ≤ 3</code>.", "No number satisfies both, so the interval is empty and the answer is FALSE.", "Validate that low ≤ high before testing membership."],
    source: "S16 p. 60"
  },
  {
    id: "sel-25", section: "selective", topic: "absolute value", type: "short", level: 1,
    prompt: "In C, what does <code>fabs(−3.5)</code> return?",
    accept: ["3.5"],
    hints: ["fabs is the floating-point absolute value.", "Remove the sign."],
    solution: ["<code>fabs(−3.5)</code> returns 3.5.", "For integers, C uses <code>abs</code>; <code>fabs</code> is for reals and needs <code>math.h</code>."],
    source: "S16 p. 71"
  },
  {
    id: "sel-26", section: "selective", topic: "quadratic", type: "mcq", level: 2,
    prompt: "For <code>ax² + bx + c = 0</code>, what is the discriminant?",
    options: ["b² − 4ac", "b² + 4ac", "2a", "−b / 2a"],
    answer: 0,
    why: ["Correct: Δ = b² − 4ac.", "The sign of the last term is wrong.", "2a is the denominator of the roots.", "That is the formula for the double root when Δ = 0."],
    hints: ["Δ is the quantity under the square root.", "It is b squared minus four a c."],
    solution: ["<code>Δ = b² − 4ac</code>.", "Δ &lt; 0: no real roots; Δ = 0: one; Δ &gt; 0: two."],
    explanation: "Δ = b² − 4ac.",
    source: "S16 p. 73"
  },
  {
    id: "sel-27", section: "selective", topic: "quadratic", type: "short", level: 2,
    prompt: "Solve <code>x² − 5x + 6 = 0</code>. Give both roots.",
    accept: ["2 and 3", "2,3", "2, 3", "3 and 2", "3,2", "x=2, x=3"],
    hints: ["Factor: which two numbers multiply to 6 and add to 5?", "2 and 3."],
    solution: ["<code>x² − 5x + 6 = (x − 2)(x − 3)</code>.", "The roots are x = 2 and x = 3.", "Check: Δ = 25 − 24 = 1, so the roots are (5 ± 1)/2."],
    source: "S16 p. 73"
  },
  {
    id: "sel-28", section: "selective", topic: "quadratic", type: "mcq", level: 3,
    prompt: "In the quadratic algorithm, why must <code>a = 0</code> be tested before computing Δ?",
    options: ["Because Δ would be negative", "Because the equation is linear, not quadratic, when a = 0", "Because b becomes zero", "Because the roots are always zero"],
    answer: 1,
    why: ["Δ's sign is unrelated to this case.", "Correct: dividing by 2a would divide by zero.", "b is independent of a.", "The roots are not necessarily zero."],
    hints: ["The quadratic formula divides by 2a.", "If a is zero, there is no x² term."],
    solution: ["If a = 0, the equation is <code>bx + c = 0</code> — linear.", "The quadratic formula would divide by zero, so handle a = 0 first (and then b = 0 separately)."],
    explanation: "a = 0 changes the degree.",
    source: "S16 p. 73"
  },
  {
    id: "sel-29", section: "selective", topic: "quadratic", type: "code", level: 3,
    prompt: "Write a Python function <code>solve_quadratic(a, b, c)</code> returning a tuple of real roots. Handle a = 0 and negative Δ. Test <code>(1, −5, 6)</code>.",
    hints: ["Handle a == 0 first.", "Compute Δ; return () when Δ < 0.", "Use math.sqrt."],
    solution: ["If a == 0, handle the linear case (return one root or a message).", "Compute Δ = b*b − 4*a*c.", "If Δ < 0 return (); if Δ == 0 return one root; otherwise return both.", "For (1, −5, 6) the roots are 2.0 and 3.0."],
    modelAnswer: "import math\n\ndef solve_quadratic(a, b, c):\n    if a == 0:\n        if b == 0:\n            return \"infinite solutions\" if c == 0 else \"no solution\"\n        return (-c / b,)\n    delta = b * b - 4 * a * c\n    if delta < 0:\n        return ()\n    if delta == 0:\n        return (-b / (2 * a),)\n    root = math.sqrt(delta)\n    return ((-b - root) / (2 * a), (-b + root) / (2 * a))\n\nprint(solve_quadratic(1, -5, 6))  # (2.0, 3.0)",
    modelLang: "python",
    rubric: ["Handles a = 0 before the formula.", "Computes Δ correctly.", "Returns no roots when Δ < 0.", "Returns both roots when Δ > 0."],
    source: "S16 p. 73"
  },
  {
    id: "sel-30", section: "selective", topic: "comparison100", type: "mcq", level: 2,
    prompt: "An algorithm compares a number to 100. Which structure handles less than, greater than and equal cleanly?",
    options: ["A single simple if", "An if / else-if / else chain", "A while loop", "A for loop"],
    answer: 1,
    why: ["A simple if cannot separate three outcomes.", "Correct: three mutually exclusive branches.", "No repetition is needed.", "No repetition is needed."],
    hints: ["There are three possible outcomes.", "Test less than; otherwise test greater than; otherwise equal."],
    solution: ["<code>If n &lt; 100 Then … Else If n &gt; 100 Then … Else … EndIf</code>.", "The final Else is the equality case."],
    explanation: "Three outcomes need an if/else-if/else chain.",
    source: "S16 p. 57"
  },
  {
    id: "sel-31", section: "selective", topic: "comparison100", type: "short", level: 1,
    prompt: "In the comparison100 algorithm, what message is printed for the input 100?",
    accept: ["equal to one hundred", "equal", "it is equal to 100", "equal to 100"],
    hints: ["100 is neither less nor greater.", "It falls into the final Else."],
    solution: ["100 is not less than 100 and not greater than 100.", "The final Else prints that the number is equal to one hundred."],
    source: "S16 p. 57"
  },
  {
    id: "sel-32", section: "selective", topic: "projects", type: "written", level: 3,
    prompt: "Write the algorithm that reads a number of projects and assigns one point per project, capped at 4 points. Use an if/else-if ladder and test inputs 0, 2, 4 and 7.",
    hints: ["Points = min(projects, 4) for non-negative inputs.", "An if/else-if ladder can map each case explicitly."],
    solution: ["Read nbrPjt.", "If nbrPjt ≤ 0, points = 0.", "Else if nbrPjt = 1, points = 1; if 2, points = 2; if 3, points = 3; else points = 4.", "Write the points. For 7, the cap gives 4."],
    modelAnswer: "Algorithm Projects\nVariables nbrPjt, points : integers\nBegin\n    Write(\"Enter the number of projects\")\n    Read(nbrPjt)\n    If nbrPjt <= 0 Then\n        points ← 0\n    Else If nbrPjt = 1 Then\n        points ← 1\n    Else If nbrPjt = 2 Then\n        points ← 2\n    Else If nbrPjt = 3 Then\n        points ← 3\n    Else\n        points ← 4\n    EndIf\n    Write(\"You have \", points, \" points\")\nEnd",
    modelLang: "text",
    rubric: ["Reads the number of projects.", "Assigns one point per project.", "Caps the result at 4.", "Handles 0 and values above 4."],
    source: "S16 p. 79"
  }
];
