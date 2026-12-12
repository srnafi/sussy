/* Python track — chapter 1, first part: from algorithm to first script. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES["python-basics"] = [
  {
    id: "pb-01", section: "python-basics", topic: "algorithm definition", type: "mcq", level: 1,
    prompt: "What is an algorithm?",
    options: [
      "A programming language",
      "An ordered sequence of precise instructions that solves a problem",
      "The executable file produced by a compiler",
      "A variable stored in memory"
    ],
    answer: 1,
    why: [
      "A language is the notation used to write the solution, not the solution itself.",
      "Correct: an algorithm is a precise, ordered sequence of instructions for a task.",
      "An executable is the output of compiling a program, not the algorithm.",
      "A variable is one named storage location inside a program."
    ],
    hints: [
      "Think of a recipe: ingredients, ordered steps, a result.",
      "The definition stresses <em>ordered</em> and <em>precise</em> instructions."
    ],
    solution: [
      "An algorithm is a finite, ordered sequence of precise instructions that solves a problem or accomplishes a task.",
      "A program is that algorithm translated into a language the computer can execute."
    ],
    explanation: "An algorithm is an ordered sequence of precise instructions.",
    source: "Python · Ch. 1, p. 4"
  },
  {
    id: "pb-02", section: "python-basics", topic: "execution model", type: "mcq", level: 2,
    prompt: "How does a Python program reach execution?",
    options: [
      "The source is compiled into a standalone <code>.exe</code> first",
      "The source is translated into bytecode, then executed by the Python virtual machine",
      "The processor executes the source text directly",
      "No translation is needed at all"
    ],
    answer: 1,
    why: [
      "Python does not produce a standalone executable as part of its normal run.",
      "Correct: source → bytecode → Python virtual machine → result.",
      "The processor runs machine code, not Python source text.",
      "Every high-level language needs a translation step."
    ],
    hints: [
      "The deck shows four stages: code, bytecode, virtual machine, display.",
      "Python is usually described as interpreted, not compiled to an .exe."
    ],
    solution: [
      "Python first compiles the source to <strong>bytecode</strong>.",
      "The Python virtual machine then interprets that bytecode and produces the output."
    ],
    explanation: "Source → bytecode → Python virtual machine.",
    source: "Python · Ch. 1, p. 12"
  },
  {
    id: "pb-03", section: "python-basics", topic: "compilation", type: "short", level: 1,
    prompt: "A compiler reads the whole source before execution. What kind of file does it produce?",
    accept: ["executable", "an executable", "executable file", "standalone executable", "machine code", "a machine-code file"],
    hints: [
      "The result can run on its own, without the compiler present.",
      "Under Windows it usually ends in <code>.exe</code>."
    ],
    solution: [
      "A compiler produces an <strong>executable</strong> file containing machine code.",
      "The source is translated once, before any execution."
    ],
    source: "Python · Ch. 1, p. 10"
  },
  {
    id: "pb-04", section: "python-basics", topic: "interpretation", type: "mcq", level: 1,
    prompt: "What does an interpreter do?",
    options: [
      "It reads and executes the code line by line, without a prior compilation step",
      "It always produces an <code>.exe</code>",
      "It only checks spelling in comments",
      "It converts Python into C"
    ],
    answer: 0,
    why: [
      "Correct: the interpreter reads and executes the program progressively.",
      "Producing a standalone executable is compilation, not interpretation.",
      "An interpreter executes instructions; it does more than check text.",
      "Python is not translated into C by its interpreter."
    ],
    hints: [
      "The key word is <em>line by line</em>.",
      "No separate executable is created first."
    ],
    solution: [
      "An interpreter reads the source and executes it instruction by instruction.",
      "Python combines both ideas: it compiles to bytecode, then interprets the bytecode."
    ],
    explanation: "Interpretation executes code without a prior standalone compilation.",
    source: "Python · Ch. 1, p. 11"
  },
  {
    id: "pb-05", section: "python-basics", topic: "python history", type: "mcq", level: 1,
    prompt: "Where does the name <em>Python</em> come from?",
    options: [
      "The snake",
      "Monty Python, a British comedy troupe",
      "The creator's nickname",
      "A Greek myth"
    ],
    answer: 1,
    why: [
      "The snake is the logo's inspiration, not the source of the name.",
      "Correct: Guido van Rossum named it after Monty Python.",
      "The creator is Guido van Rossum; Python was not his nickname.",
      "The name has no mythological origin."
    ],
    hints: [
      "It is a pop-culture reference, not a zoological one.",
      "The deck says explicitly: not the snake."
    ],
    solution: [
      "Python is named after the British comedy troupe <strong>Monty Python</strong>.",
      "The snake association came later, through the logo."
    ],
    explanation: "Named after Monty Python, not the snake.",
    source: "Python · Ch. 1, p. 13"
  },
  {
    id: "pb-06", section: "python-basics", topic: "python history", type: "short", level: 1,
    prompt: "Who published the first public version of Python in 1991?",
    accept: ["Guido van Rossum", "Guido Van Rossum", "guido van rossum", "Van Rossum"],
    hints: [
      "His first name is Guido.",
      "The Python Software Foundation was created later, in 2001."
    ],
    solution: [
      "Guido van Rossum published the first public Python version in 1991.",
      "The Python Software Foundation (PSF) was created in 2001 to support the language."
    ],
    source: "Python · Ch. 1, p. 13"
  },
  {
    id: "pb-07", section: "python-basics", topic: "dynamic typing", type: "mcq", level: 2,
    prompt: "Which statement about Python variables is true?",
    options: [
      "Every variable must be declared with its type before use",
      "A name can refer to values of different types during the same program",
      "A variable can only store numbers",
      "The type of a variable is fixed for the whole program"
    ],
    answer: 1,
    why: [
      "Python has no separate type declaration; assignment creates the name.",
      "Correct: Python is dynamically typed, so the type follows the current value.",
      "Strings, lists, dictionaries and more can all be stored in variables.",
      "The type can change when a new value is assigned."
    ],
    hints: [
      "The deck calls Python a <em>dynamically typed</em> language.",
      "The type comes from the value assigned, not from a declaration."
    ],
    solution: [
      "Assignment creates the variable: <code>x = 3</code> binds the name to an int.",
      "A later <code>x = \"hello\"</code> rebinds the same name to a string; no declaration is needed."
    ],
    explanation: "Python is dynamically typed.",
    source: "Python · Ch. 1, p. 20"
  },
  {
    id: "pb-08", section: "python-basics", topic: "naming", type: "mcq", level: 1,
    prompt: "Which name is a valid Python variable name?",
    options: ["<code>2note</code>", "<code>note_2</code>", "<code>note-2</code>", "<code>for</code>"],
    answer: 1,
    why: [
      "A name cannot start with a digit.",
      "Correct: letters, digits and underscores are allowed, and it does not start with a digit.",
      "The hyphen is not allowed in an identifier.",
      "<code>for</code> is a reserved keyword."
    ],
    hints: [
      "Allowed characters: letters, digits and underscore.",
      "The first character cannot be a digit, and keywords are forbidden."
    ],
    solution: [
      "<code>note_2</code> is valid.",
      "The others break a rule: leading digit, hyphen, or reserved keyword."
    ],
    explanation: "Letters, digits and underscores; no leading digit; no keyword.",
    source: "Python · Ch. 1, p. 21"
  },
  {
    id: "pb-09", section: "python-basics", topic: "naming", type: "short", level: 1,
    prompt: "Python is case-sensitive. Are <code>X</code> and <code>x</code> the same variable?",
    accept: ["no", "non", "false", "different", "different variables", "no, they are different"],
    hints: [
      "Case-sensitivity means upper and lower case are distinct.",
      "The deck states that <code>X</code> and <code>x</code> are two variables."
    ],
    solution: [
      "No. <code>X</code> and <code>x</code> are two different names.",
      "Assigning to one does not change the other."
    ],
    source: "Python · Ch. 1, p. 21"
  },
  {
    id: "pb-10", section: "python-basics", topic: "indentation", type: "mcq", level: 1,
    prompt: "What is the role of indentation in Python?",
    options: [
      "It is optional decoration",
      "It defines the blocks of instructions",
      "It marks the end of each instruction",
      "It declares the type of a variable"
    ],
    answer: 1,
    why: [
      "Indentation is part of the syntax, not decoration.",
      "Correct: indented lines form a block, like braces in C.",
      "The end of an instruction is the end of the line, not the indentation.",
      "Types are not declared in Python."
    ],
    hints: [
      "Python has no <code>{ … }</code> blocks.",
      "The deck says blocks are delimited by indentation."
    ],
    solution: [
      "Indentation groups instructions into a block.",
      "A consistent indentation level is required; it replaces braces."
    ],
    explanation: "Indentation defines blocks.",
    source: "Python · Ch. 1, p. 22"
  },
  {
    id: "pb-11", section: "python-basics", topic: "types", type: "mcq", level: 1,
    prompt: "Which one is <em>not</em> a standard Python type shown in the chapter?",
    options: ["<code>int</code>", "<code>float</code>", "<code>str</code>", "<code>integer</code>"],
    answer: 3,
    why: [
      "<code>int</code> stores whole numbers.",
      "<code>float</code> stores real numbers.",
      "<code>str</code> stores strings.",
      "Correct: <code>integer</code> is not a Python type name; the type is <code>int</code>."
    ],
    hints: [
      "Three of these are real built-in type names.",
      "The integer type has a three-letter name."
    ],
    solution: [
      "The built-in types are <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>list</code>, <code>set</code> and <code>dict</code>.",
      "<code>integer</code> is not a Python type."
    ],
    explanation: "The type is int, not integer.",
    source: "Python · Ch. 1, p. 26"
  },
  {
    id: "pb-12", section: "python-basics", topic: "types", type: "short", level: 1,
    prompt: "What does <code>type(3.14)</code> return?",
    accept: ["float", "<class 'float'>", "class 'float'", "<class \"float\">"],
    hints: [
      "The value has a decimal part.",
      "Use the built-in name of the floating-point type."
    ],
    solution: [
      "<code>type(3.14)</code> returns <code>&lt;class 'float'&gt;</code>.",
      "The value 3.14 is a floating-point number, so its type is <code>float</code>."
    ],
    source: "Python · Ch. 1, p. 27"
  },
  {
    id: "pb-13", section: "python-basics", topic: "types", type: "mcq", level: 1,
    prompt: "What is the type of <code>True</code>?",
    options: ["<code>int</code>", "<code>bool</code>", "<code>str</code>", "<code>float</code>"],
    answer: 1,
    why: [
      "Although bool is a subclass of int, the reported type is bool.",
      "Correct: <code>True</code> and <code>False</code> are booleans.",
      "A string would need quotes: <code>\"True\"</code>.",
      "A float would need a decimal point."
    ],
    hints: [
      "The two boolean values are <code>True</code> and <code>False</code>.",
      "The type name is short for <em>boolean</em>."
    ],
    solution: [
      "<code>type(True)</code> is <code>&lt;class 'bool'&gt;</code>.",
      "Booleans come from comparisons and logical operators."
    ],
    explanation: "True is a bool.",
    source: "Python · Ch. 1, p. 29"
  },
  {
    id: "pb-14", section: "python-basics", topic: "print", type: "short", level: 1,
    prompt: "What does <code>print(\"Bonjour, S1 !\")</code> display?",
    accept: ["Bonjour, S1 !", "Bonjour, S1!", "Bonjour S1 !", "Bonjour S1!"],
    hints: [
      "The text inside the quotes is displayed as written.",
      "No variable is involved here."
    ],
    solution: [
      "It displays <code>Bonjour, S1 !</code>.",
      "<code>print</code> writes its arguments to the console."
    ],
    source: "Python · Ch. 1, p. 36"
  },
  {
    id: "pb-15", section: "python-basics", topic: "input", type: "mcq", level: 1,
    prompt: "What type does <code>input()</code> always return?",
    options: ["<code>int</code>", "<code>float</code>", "<code>str</code>", "<code>bool</code>"],
    answer: 2,
    why: [
      "Even digits are returned as text, not as an int.",
      "A decimal is still text until converted.",
      "Correct: input always returns a string.",
      "The result is text, not a boolean."
    ],
    hints: [
      "The user can type anything, including letters.",
      "The deck insists that conversion is explicit."
    ],
    solution: [
      "<code>input()</code> always returns a <code>str</code>.",
      "Use <code>int(input())</code> or <code>float(input())</code> to compute with the answer."
    ],
    explanation: "input() returns a string.",
    source: "Python · Ch. 1, p. 38"
  },
  {
    id: "pb-16", section: "python-basics", topic: "casting", type: "short", level: 1,
    prompt: "Which built-in function converts the text returned by <code>input()</code> into an integer?",
    accept: ["int", "int()", "int(input())", "the int function"],
    hints: [
      "The function shares its name with the integer type.",
      "It is the same family as <code>float()</code> and <code>str()</code>."
    ],
    solution: [
      "Use <code>int(input())</code>.",
      "The function parses the text and returns an integer."
    ],
    source: "Python · Ch. 1, p. 39"
  },
  {
    id: "pb-17", section: "python-basics", topic: "f-strings", type: "mcq", level: 2,
    prompt: "Which line correctly builds an f-string that inserts <code>nom</code>?",
    options: [
      "<code>print(f\"Bonjour {nom}\")</code>",
      "<code>print(\"Bonjour {nom}\")</code>",
      "<code>print(f(\"Bonjour {nom}\"))</code>",
      "<code>print(f\"Bonjour nom\")</code>"
    ],
    answer: 0,
    why: [
      "Correct: the <code>f</code> prefix activates interpolation.",
      "Without the prefix, the braces are printed literally.",
      "The <code>f</code> is a prefix inside the string, not a function call.",
      "Without braces around <code>nom</code>, the word is printed literally."
    ],
    hints: [
      "The prefix goes immediately before the opening quote.",
      "The variable name must be inside braces."
    ],
    solution: [
      "<code>print(f\"Bonjour {nom}\")</code> inserts the value of <code>nom</code>.",
      "The <code>f</code> prefix and the braces are both required."
    ],
    explanation: "f-string: prefix f + braces around the expression.",
    source: "Python · Ch. 1, p. 37"
  },
  {
    id: "pb-18", section: "python-basics", topic: "assignment", type: "short", level: 2,
    prompt: "What does this assignment program print?",
    code: "a = 5\nb = a\na = 9\nprint(b)",
    accept: ["5", "five"],
    hints: [
      "The assignment <code>b = a</code> copies the current value of <code>a</code>.",
      "Changing <code>a</code> afterwards does not change <code>b</code>."
    ],
    solution: [
      "After <code>b = a</code>, <code>b</code> holds 5.",
      "Then <code>a</code> becomes 9, but <code>b</code> keeps its own value, so the output is 5."
    ],
    source: "Python · Ch. 1, p. 19"
  },
  {
    id: "pb-19", section: "python-basics", topic: "input", type: "code", level: 2,
    prompt: "Write a program that asks for a student's name and age, then prints: <code>Bonjour Anas, vous avez 18 ans, bienvenue à l'université !</code> (with the actual values).",
    hints: [
      "Read the name with <code>input()</code> and cast the age with <code>int()</code>.",
      "An f-string keeps the sentence readable: <code>f\"Bonjour {nom}, …\"</code>."
    ],
    solution: [
      "Read the name as text and the age as an integer.",
      "Build the sentence with an f-string so both variables are inserted.",
      "Print the result."
    ],
    modelAnswer: "nom = input(\"Votre nom : \")\nage = int(input(\"Votre âge : \"))\nprint(f\"Bonjour {nom}, vous avez {age} ans, bienvenue à l'université !\")",
    modelLang: "python",
    rubric: [
      "The name is read with <code>input()</code> and kept as a string.",
      "The age is converted with <code>int()</code> before being used.",
      "The final sentence inserts both values, ideally with an f-string."
    ],
    source: "Python · Ch. 1, p. 41"
  },
  {
    id: "pb-20", section: "python-basics", topic: "input", type: "code", level: 2,
    prompt: "Write a program that reads two integers and prints their sum and their product.",
    hints: [
      "Cast both inputs with <code>int()</code>.",
      "Compute the sum and the product before printing."
    ],
    solution: [
      "Read <code>a</code> and <code>b</code> as integers.",
      "Compute <code>a + b</code> and <code>a * b</code>.",
      "Print both results with clear labels."
    ],
    modelAnswer: "a = int(input(\"a : \"))\nb = int(input(\"b : \"))\nprint(\"somme =\", a + b)\nprint(\"produit =\", a * b)",
    modelLang: "python",
    rubric: [
      "Both values are read and converted to integers.",
      "The sum uses <code>+</code> and the product uses <code>*</code>.",
      "Both results are printed."
    ],
    source: "Python · Ch. 1, p. 39"
  },
  {
    id: "pb-21", section: "python-basics", topic: "casting", type: "code", level: 2,
    prompt: "Write a program that reads a temperature in Celsius and prints it in Fahrenheit. The formula is <code>F = C × 9 / 5 + 32</code>.",
    hints: [
      "Use <code>float(input())</code>: the temperature may have a decimal part.",
      "Keep the multiplication before the division, or use <code>9 / 5</code> directly."
    ],
    solution: [
      "Read the Celsius value as a float.",
      "Apply <code>f = c * 9 / 5 + 32</code>.",
      "Print the Fahrenheit value."
    ],
    modelAnswer: "c = float(input(\"Température en °C : \"))\nf = c * 9 / 5 + 32\nprint(f\"{c} °C = {f} °F\")",
    modelLang: "python",
    rubric: [
      "The input is converted with <code>float()</code>.",
      "The formula multiplies by 9, divides by 5, then adds 32.",
      "The converted value is printed."
    ],
    source: "Python · Ch. 1, p. 39"
  },
  {
    id: "pb-22", section: "python-basics", topic: "trace", type: "short", level: 3,
    prompt: "Trace the TD program: what does it print?",
    code: "X2 = 2\nX3 = X2 + 10\nX1 = 4\nX4 = X1\nX2 = X2 * X4\nX3 = X2 + 5\nX1 = 10 + 4 + X3\nX3 = X1 + X2 + X4\nprint(X1, X2, X3, X4)",
    accept: ["27 8 39 4", "27, 8, 39, 4", "27,8,39,4", "27 8 39 4"],
    hints: [
      "Trace the variables line by line; every assignment overwrites the previous value.",
      "After the first four lines: X2 = 2, X3 = 12, X1 = 4, X4 = 4."
    ],
    solution: [
      "X2 = 2, X3 = 12, X1 = 4, X4 = 4.",
      "X2 = 2 × 4 = 8; X3 = 8 + 5 = 13; X1 = 10 + 4 + 13 = 27; X3 = 27 + 8 + 4 = 39.",
      "The program prints <code>27 8 39 4</code>."
    ],
    source: "Python · Ch. 1, p. 40"
  },
  {
    id: "pb-23", section: "python-basics", topic: "assignment", type: "mcq", level: 2,
    prompt: "What does <code>a = b = 5</code> do?",
    options: [
      "It gives the value 5 to both <code>a</code> and <code>b</code>",
      "It gives 5 only to <code>b</code>",
      "It is a syntax error",
      "It gives 5 to <code>a</code> and leaves <code>b</code> undefined"
    ],
    answer: 0,
    why: [
      "Correct: the assignment is evaluated from right to left, so both names receive 5.",
      "Both names are assigned.",
      "The form is valid Python.",
      "Both names exist after the line."
    ],
    hints: [
      "Assignment is evaluated from right to left.",
      "The same value is bound to both names."
    ],
    solution: [
      "<code>a = b = 5</code> first binds <code>b</code> to 5, then binds <code>a</code> to the same value.",
      "Both variables now hold 5."
    ],
    explanation: "Multiple assignment gives the same value to several names.",
    source: "Python · Ch. 1, p. 24"
  },
  {
    id: "pb-24", section: "python-basics", topic: "compilation", type: "written", level: 2,
    prompt: "Explain the difference between compilation and interpretation, and say where Python fits.",
    hints: [
      "One translates everything before running; the other executes progressively.",
      "Python first produces bytecode, then interprets it."
    ],
    solution: [
      "A compiler reads the whole source before execution and produces an executable file.",
      "An interpreter reads and executes the code line by line, without a prior executable.",
      "Python compiles source to bytecode, then the virtual machine interprets that bytecode."
    ],
    modelAnswer: "A compiler translates the entire source program before execution and produces a standalone executable containing machine code. An interpreter reads the program and executes it progressively, without producing a separate executable. Python sits between the two: it first compiles the source to bytecode, then the Python virtual machine interprets that bytecode.",
    modelLang: "text",
    rubric: [
      "Compilation is described as a whole-program translation before execution, producing an executable.",
      "Interpretation is described as line-by-line execution without a prior executable.",
      "Python is placed correctly: source → bytecode → virtual machine."
    ],
    source: "Python · Ch. 1, p. 9–12"
  }
];
