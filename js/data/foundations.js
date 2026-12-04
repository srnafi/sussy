/* Section I — Foundations. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES.foundations = [
  {
    id: "f-01", section: "foundations", topic: "algorithm definition", type: "mcq", level: 1,
    prompt: "Which of these is <strong>not</strong> one of the three parts of an algorithm?",
    options: ["Header", "Declarations", "Body", "Compiler"],
    answer: 3,
    why: ["The header carries the algorithm's name.", "Declarations list constants, variables and functions.", "The body holds the instructions to execute.", "A compiler translates a program; it is not part of the algorithm."],
    hints: ["Think of the pseudo-code skeleton: name, lists, instructions.", "One of the four is a tool, not a part of the description."],
    solution: ["An algorithm has a <strong>header</strong> (name), <strong>declarations</strong> (constants, variables, functions) and a <strong>body</strong> (instructions).", "A compiler belongs to the programming-language toolchain, not to the algorithm's structure."],
    explanation: "Header, declarations, body. The compiler is not part of the algorithm.",
    source: "S16 p. 4"
  },
  {
    id: "f-02", section: "foundations", topic: "algorithm properties", type: "mcq", level: 1,
    prompt: "“For the same data, the algorithm must always give the same result.” Which property is this?",
    options: ["Finiteness", "Determinism", "Effectiveness", "Input"],
    answer: 1,
    why: ["Finiteness is about ending after a finite number of steps.", "Determinism is exactly this: same data, same result.", "Effectiveness means each step is simple enough to carry out.", "Input is about data supplied from outside."],
    hints: ["The property is about reproducibility.", "It is the opposite of a random or ambiguous procedure."],
    solution: ["Determinism: the same input produces the same output every time.", "Finiteness is a different property: the algorithm must terminate."],
    explanation: "Same data, same result is determinism.",
    source: "S16 p. 7"
  },
  {
    id: "f-03", section: "foundations", topic: "algorithm structure", type: "short", level: 1,
    prompt: "How many parts does an algorithm have in the course's pseudo-code model?",
    accept: ["3", "three"],
    hints: ["Name them: header, declarations, body.", "Count the names."],
    solution: ["The three parts are the header, the declarations and the body.", "The declarations themselves contain constants, variables and functions, but they form one part."],
    source: "S16 p. 5"
  },
  {
    id: "f-04", section: "foundations", topic: "algorithm properties", type: "mcq", level: 2,
    prompt: "“Each instruction must be defined without ambiguity.” Which property is described?",
    options: ["Finiteness", "Definiteness", "Input", "Output"],
    answer: 1,
    why: ["Finiteness is about termination.", "Definiteness (unambiguity) is exactly this requirement.", "Input is about values supplied to the algorithm.", "Output is about the result produced."],
    hints: ["The property is sometimes called unambiguity.", "It rules out instructions that could be read two ways."],
    solution: ["Definiteness: every instruction has one clear meaning.", "This is what makes hand-tracing possible — two people must execute the same step the same way."],
    explanation: "Unambiguous instructions = definiteness.",
    source: "S16 p. 7"
  },
  {
    id: "f-05", section: "foundations", topic: "algorithm properties", type: "short", level: 1,
    prompt: "Which property requires the algorithm to end after a finite number of operations?",
    accept: ["finiteness", "finite", "termination"],
    hints: ["It is the property that rules out infinite loops.", "The word starts with “fini-”."],
    solution: ["Finiteness: the algorithm must terminate after a finite number of operations.", "A procedure that may run forever is not an algorithm under this definition."],
    source: "S16 p. 7"
  },
  {
    id: "f-06", section: "foundations", topic: "declarations", type: "mcq", level: 1,
    prompt: "Which line is a valid pseudo-code declaration?",
    options: ["Variable age : integer", "int age;", "age := integer", "Variable : age integer"],
    answer: 0,
    why: ["Correct: the keyword, the name, a colon, then the type.", "This is C syntax, not the course's pseudo-code.", "The type comes after the colon, not after an assignment.", "The name and type are in the wrong order."],
    hints: ["The pattern is <code>Variable name : type</code>.", "The colon separates the name from the type."],
    solution: ["Pseudo-code declaration: <code>Variable age : integer</code>.", "C declares with <code>int age;</code>, but that is a different notation."],
    explanation: "The course's syntax is Variable name : type.",
    source: "S16 p. 10"
  },
  {
    id: "f-07", section: "foundations", topic: "constants and variables", type: "mcq", level: 1,
    prompt: "What distinguishes a constant from a variable?",
    options: ["A constant can only hold integers", "A constant is declared once and never reassigned", "A variable cannot be displayed", "A constant has no name"],
    answer: 1,
    why: ["Constants can hold reals or other types too.", "That is the defining difference.", "Variables are routinely displayed with Write.", "Constants have names like any other data."],
    hints: ["Think of <code>g = 9.81</code> or <code>MAX = 20</code>.", "The difference is about reassignment, not type."],
    solution: ["A constant is a named value fixed at declaration; the program must not reassign it.", "A variable is expected to change during execution."],
    explanation: "Constants are invariant; variables change.",
    source: "S16 p. 9"
  },
  {
    id: "f-08", section: "foundations", topic: "data types", type: "short", level: 1,
    prompt: "What type is the value <code>'A'</code>?",
    accept: ["character", "char", "caractère", "caractere"],
    hints: ["Single quotes usually mark one symbol.", "It is not a string of arbitrary length."],
    solution: ["<code>'A'</code> is a <strong>character</strong>: one symbol.", "A string would be several characters, such as <code>\"Algo\"</code>."],
    source: "S16 p. 11"
  },
  {
    id: "f-09", section: "foundations", topic: "data types", type: "mcq", level: 1,
    prompt: "Which type is the value <code>\"Algo\"</code>?",
    options: ["Character", "String", "Integer", "Boolean"],
    answer: 1,
    why: ["A character is one symbol, not four.", "Correct: a string is a sequence of characters.", "An integer is a whole number.", "A boolean is true or false."],
    hints: ["Count the symbols: four.", "The type holds text of any length."],
    solution: ["<code>\"Algo\"</code> is a <strong>string</strong> (character string).", "A character would be <code>'A'</code>."],
    explanation: "Text of any length is a string.",
    source: "S16 p. 11"
  },
  {
    id: "f-10", section: "foundations", topic: "data types", type: "mcq", level: 1,
    prompt: "Which value is Boolean?",
    options: ["42", "'T'", "TRUE", "3.14"],
    answer: 2,
    why: ["42 is an integer.", "'T' is a character.", "TRUE is one of the two Boolean values.", "3.14 is a real."],
    hints: ["A Boolean has only two possible values.", "The two values are TRUE and FALSE."],
    solution: ["Boolean values are <code>TRUE</code> and <code>FALSE</code>.", "The other options are numeric or character values."],
    explanation: "TRUE is Boolean.",
    source: "S16 p. 11"
  },
  {
    id: "f-11", section: "foundations", topic: "data types", type: "short", level: 1,
    prompt: "What type is <code>3.14</code>?",
    accept: ["real", "float", "réel", "reel", "double"],
    hints: ["It has a decimal part.", "It is not an integer."],
    solution: ["<code>3.14</code> is a <strong>real</strong> (floating-point) value.", "In C it would be stored as <code>float</code> or <code>double</code>."],
    source: "S16 p. 11"
  },
  {
    id: "f-12", section: "foundations", topic: "naming", type: "mcq", level: 2,
    prompt: "Which variable name follows the course's naming rule?",
    options: ["1note", "note 1", "note_1", "note-1"],
    answer: 2,
    why: ["A name cannot start with a digit.", "Spaces are not allowed in a name.", "Correct: letters, digits and underscore, starting with a letter.", "A hyphen is not allowed; it reads as subtraction."],
    hints: ["Start with a letter.", "No spaces and no punctuation other than underscore."],
    solution: ["A valid name starts with a letter and continues with letters, digits or underscores.", "<code>note_1</code> is the only valid option."],
    explanation: "Start with a letter; avoid spaces and hyphens.",
    source: "S16 p. 10"
  },
  {
    id: "f-13", section: "foundations", topic: "assignment", type: "short", level: 2,
    prompt: "Trace the sequence. What is the final value of <code>B</code>?<br><code>A ← 5; B ← A + 4; A ← A + 1; B ← A − 4</code>",
    accept: ["2"],
    hints: ["Execute one line at a time, rewriting the values.", "After the third line A is 6; use that value in the last line."],
    solution: ["Line 1: A = 5.", "Line 2: B = 5 + 4 = 9.", "Line 3: A = 5 + 1 = 6.", "Line 4: B = 6 − 4 = 2."],
    source: "S16 p. 13"
  },
  {
    id: "f-14", section: "foundations", topic: "assignment", type: "short", level: 2,
    prompt: "For the same sequence, what is the final value of <code>A</code>?<br><code>A ← 5; B ← A + 4; A ← A + 1; B ← A − 4</code>",
    accept: ["6"],
    hints: ["Only the third line changes A.", "A starts at 5 and is incremented once."],
    solution: ["Line 1 sets A = 5.", "Line 3 replaces A with A + 1 = 6.", "Nothing later changes A, so the final value is 6."],
    source: "S16 p. 13"
  },
  {
    id: "f-15", section: "foundations", topic: "assignment", type: "mcq", level: 1,
    prompt: "What does <code>A ← A + 1</code> mean?",
    options: ["A is compared with A + 1", "A is replaced by its current value plus one", "A is declared as a constant", "A becomes the string “A + 1”"],
    answer: 1,
    why: ["← is assignment, not comparison.", "Correct: evaluate the right side, then store it in A.", "A constant cannot be reassigned.", "The right side is arithmetic, not text."],
    hints: ["The arrow points from the value to the variable.", "The right side is computed first."],
    solution: ["Evaluate <code>A + 1</code> using the current value of A.", "Store the result back into A. If A was 5, it becomes 6."],
    explanation: "Assignment updates the variable; it is not an equation.",
    source: "S16 p. 12"
  },
  {
    id: "f-16", section: "foundations", topic: "assignment", type: "short", level: 2,
    prompt: "Trace the sequence and give the final value of <code>x</code>.<br><code>x ← 2; y ← x + 3; x ← y * 2; y ← x − y</code>",
    accept: ["10"],
    hints: ["Track x and y side by side.", "After line 2, y = 5; line 3 doubles it into x."],
    solution: ["x = 2.", "y = 2 + 3 = 5.", "x = 5 × 2 = 10.", "y = 10 − 5 = 5 (this does not change x)."],
    source: "S16 p. 13"
  },
  {
    id: "f-17", section: "foundations", topic: "assignment", type: "short", level: 2,
    prompt: "For the same sequence, what is the final value of <code>y</code>?<br><code>x ← 2; y ← x + 3; x ← y * 2; y ← x − y</code>",
    accept: ["5"],
    hints: ["Use the updated x from line 3.", "y is overwritten on the last line."],
    solution: ["After line 2, y = 5.", "After line 3, x = 10.", "Line 4: y = 10 − 5 = 5."],
    source: "S16 p. 13"
  },
  {
    id: "f-18", section: "foundations", topic: "operators", type: "short", level: 1,
    prompt: "What is <code>17 DIV 5</code>?",
    accept: ["3"],
    hints: ["DIV is integer division: how many whole times does 5 fit?", "Do not round; truncate."],
    solution: ["5 fits into 17 three whole times (3 × 5 = 15).", "The remainder 2 is discarded by DIV, so the result is 3."],
    source: "S16 p. 16"
  },
  {
    id: "f-19", section: "foundations", topic: "operators", type: "short", level: 1,
    prompt: "What is <code>17 mod 5</code>?",
    accept: ["2"],
    hints: ["mod is the remainder after integer division.", "17 − 15 = ?"],
    solution: ["17 DIV 5 = 3, and 3 × 5 = 15.", "The remainder is 17 − 15 = 2."],
    source: "S16 p. 16"
  },
  {
    id: "f-20", section: "foundations", topic: "operators", type: "mcq", level: 1,
    prompt: "Which operator concatenates two strings?",
    options: ["+", "AND", "mod", "DIV"],
    answer: 0,
    why: ["Correct: + (or &amp; in the course's notation) joins strings.", "AND is a Boolean operator.", "mod is a numeric remainder.", "DIV is integer division."],
    hints: ["The course uses either <code>&amp;</code> or a familiar arithmetic sign.", "It is the same symbol used for addition."],
    solution: ["String concatenation uses <code>+</code> or <code>&amp;</code> in pseudo-code.", "For example, <code>'algo' + 'rithm'</code> gives <code>'algorithm'</code>."],
    explanation: "+ (or &) concatenates strings.",
    source: "S16 p. 18"
  },
  {
    id: "f-21", section: "foundations", topic: "operators", type: "short", level: 2,
    prompt: "Evaluate <code>NOT (TRUE AND FALSE)</code>.",
    accept: ["true", "vrai", "1"],
    hints: ["Evaluate the parentheses first.", "TRUE AND FALSE is false; NOT flips it."],
    solution: ["<code>TRUE AND FALSE</code> is FALSE because AND needs both sides true.", "<code>NOT FALSE</code> is TRUE."],
    source: "S16 p. 19"
  },
  {
    id: "f-22", section: "foundations", topic: "precedence", type: "short", level: 1,
    prompt: "Evaluate <code>3 + 4 * 2</code>.",
    accept: ["11"],
    hints: ["Multiplication binds tighter than addition.", "Compute 4 × 2 first."],
    solution: ["4 × 2 = 8.", "3 + 8 = 11."],
    source: "S16 p. 17"
  },
  {
    id: "f-23", section: "foundations", topic: "precedence", type: "short", level: 1,
    prompt: "Evaluate <code>(3 + 4) * 2</code>.",
    accept: ["14"],
    hints: ["Parentheses first.", "7 × 2."],
    solution: ["3 + 4 = 7.", "7 × 2 = 14."],
    source: "S16 p. 17"
  },
  {
    id: "f-24", section: "foundations", topic: "predefined functions", type: "mcq", level: 1,
    prompt: "Which predefined function returns the integer part of a number?",
    options: ["Abs", "Ent", "Sqrt", "Majus"],
    answer: 1,
    why: ["Abs returns the absolute value.", "Ent truncates to the integer part.", "Sqrt returns the square root.", "Majus returns the uppercase of a character."],
    hints: ["The name comes from “entier” (integer).", "<code>Ent(15.3)</code> should give 15."],
    solution: ["<code>Ent(15.3)</code> returns 15.", "It truncates the decimal part rather than rounding."],
    explanation: "Ent = integer part.",
    source: "S16 p. 20"
  },
  {
    id: "f-25", section: "foundations", topic: "predefined functions", type: "short", level: 1,
    prompt: "What is <code>Abs(−12)</code>?",
    accept: ["12"],
    hints: ["Absolute value removes the sign.", "The distance from zero."],
    solution: ["<code>Abs(−12)</code> returns 12.", "Absolute value is always non-negative."],
    source: "S16 p. 20"
  },
  {
    id: "f-26", section: "foundations", topic: "predefined functions", type: "short", level: 1,
    prompt: "What is <code>Sqrt(16)</code>?",
    accept: ["4"],
    hints: ["Which number multiplied by itself gives 16?", "4 × 4 = 16."],
    solution: ["<code>Sqrt(16)</code> returns 4.", "The square root of 16 is 4."],
    source: "S16 p. 20"
  },
  {
    id: "f-27", section: "foundations", topic: "predefined functions", type: "mcq", level: 1,
    prompt: "What does <code>Majus('b')</code> return?",
    options: ["'b'", "'B'", "2", "TRUE"],
    answer: 1,
    why: ["Majus converts to uppercase; 'b' is already lowercase.", "Correct: 'b' becomes 'B'.", "The result is a character, not a number.", "The result is a character, not a Boolean."],
    hints: ["“Majus” means uppercase.", "The input is lowercase b."],
    solution: ["<code>Majus('b')</code> returns <code>'B'</code>.", "If the character is already uppercase, it is returned unchanged."],
    explanation: "Majus uppercases a character.",
    source: "S16 p. 20"
  },
  {
    id: "f-28", section: "foundations", topic: "algorithm properties", type: "written", level: 2,
    prompt: "A procedure reads a number and keeps doubling it while the number is positive. Explain which algorithm property it may violate, and how you would fix it.",
    hints: ["Think about what happens if the number never becomes non-positive.", "The property is about termination."],
    solution: ["The procedure may violate <strong>finiteness</strong>: if the loop condition never becomes false, it runs forever.", "Fix it by changing the value inside the loop so the condition eventually fails — for example, divide by 2 instead of doubling, or add an iteration bound."],
    modelAnswer: "The loop may never terminate: doubling a positive number keeps it positive, so the while condition stays true forever. This violates finiteness. Fix it by making progress toward the exit condition (for example, divide the number by 2 each iteration) or by adding an explicit iteration limit.",
    modelLang: "text",
    rubric: ["Names finiteness (termination) as the property at risk.", "Explains that the loop condition may never become false.", "Gives a concrete fix that makes progress toward termination."],
    source: "S16 p. 7"
  }
];
