/* Section III — Programming in C. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES.c = [
  {
    id: "c-01", section: "c", topic: "program structure", type: "mcq", level: 1,
    prompt: "Which function is the entry point of a C program?",
    options: ["start()", "main()", "begin()", "program()"],
    answer: 1,
    why: ["C has no start() entry point.", "Correct: execution begins in main().", "begin is not a C entry point.", "program is not a C entry point."],
    hints: ["Every C program has exactly one of these.", "It is the function the operating system calls."],
    solution: ["Execution begins at <code>main</code>.", "The usual signature is <code>int main(void)</code>, and it returns an integer status to the operating system."],
    explanation: "main() is the entry point.",
    source: "S16 p. 34"
  },
  {
    id: "c-02", section: "c", topic: "libraries", type: "mcq", level: 1,
    prompt: "Which header must be included to use <code>printf</code> and <code>scanf</code>?",
    options: ["<code>math.h</code>", "<code>stdio.h</code>", "<code>string.h</code>", "<code>stdlib.h</code>"],
    answer: 1,
    why: ["math.h provides mathematical functions.", "Correct: stdio.h is the standard input/output library.", "string.h provides string functions.", "stdlib.h provides general utilities, not printf/scanf."],
    hints: ["The name stands for standard input/output.", "It is the first include in almost every example."],
    solution: ["<code>#include &lt;stdio.h&gt;</code> declares <code>printf</code> and <code>scanf</code>.", "Without it, the compiler does not know their signatures."],
    explanation: "stdio.h = standard input/output.",
    source: "S16 p. 36"
  },
  {
    id: "c-03", section: "c", topic: "program structure", type: "short", level: 1,
    prompt: "What does <code>return 0;</code> at the end of <code>main</code> signal to the operating system?",
    accept: ["success", "successful", "no error", "0", "ok"],
    hints: ["Zero is the conventional success status.", "A non-zero value usually signals an error."],
    solution: ["<code>return 0;</code> reports successful termination.", "The operating system receives 0 as the program's exit status."],
    source: "S16 p. 34"
  },
  {
    id: "c-04", section: "c", topic: "program structure", type: "mcq", level: 2,
    prompt: "Which is the modern, standard signature for <code>main</code>?",
    options: ["<code>void main()</code>", "<code>int main(void)</code>", "<code>main(int)</code>", "<code>float main()</code>"],
    answer: 1,
    why: ["void main is a common course shorthand but not standard C.", "Correct: main returns int and takes no arguments here.", "main's return type is int, and the parameter form is incomplete.", "main returns int, not float."],
    hints: ["The return type should match the value returned at the end.", "The course slides use <code>void main()</code>, but standard C uses int."],
    solution: ["Standard C: <code>int main(void)</code>.", "It returns an int status, usually 0 for success."],
    explanation: "int main(void) is the standard form.",
    source: "S16 p. 34"
  },
  {
    id: "c-05", section: "c", topic: "types", type: "mcq", level: 1,
    prompt: "Which type is appropriate for the value <code>3.14</code>?",
    options: ["<code>int</code>", "<code>char</code>", "<code>float</code>", "<code>void</code>"],
    answer: 2,
    why: ["int stores whole numbers.", "char stores one character.", "Correct: float (or double) stores a real value.", "void means “no type”."],
    hints: ["The value has a decimal part.", "Use a floating-point type."],
    solution: ["<code>float</code> (or <code>double</code> for more precision) stores 3.14.", "<code>int</code> would truncate it to 3."],
    explanation: "Real values use float/double.",
    source: "S16 p. 38"
  },
  {
    id: "c-06", section: "c", topic: "types", type: "short", level: 2,
    prompt: "What is the typical range of a C <code>char</code> on this course's platform?",
    accept: ["0 to 255", "0..255", "0-255", "0 to 255 (ASCII)"],
    hints: ["A char is one byte.", "It follows the ASCII code."],
    solution: ["A char is one byte, typically 0 … 255 (ASCII).", "Signedness is platform-dependent, but the course uses the 0 … 255 view."],
    source: "S16 p. 38"
  },
  {
    id: "c-07", section: "c", topic: "types", type: "mcq", level: 2,
    prompt: "What is the typical range of a 32-bit <code>int</code>?",
    options: ["−32,768 … 32,767", "−2,147,483,648 … 2,147,483,647", "0 … 255", "−1.7 × 10³⁰⁸ … 1.7 × 10³⁰⁸"],
    answer: 1,
    why: ["That is a 16-bit short.", "Correct for a 32-bit int.", "That is a char.", "That is a double."],
    hints: ["The course slides show 16-bit int, but modern compilers usually use 32 bits.", "About ±2.1 billion."],
    solution: ["A 32-bit int ranges from −2,147,483,648 to 2,147,483,647.", "The slides' 16-bit range belongs to <code>short</code> on modern platforms."],
    explanation: "Modern int is usually 32-bit.",
    source: "S16 p. 38"
  },
  {
    id: "c-08", section: "c", topic: "declarations", type: "mcq", level: 1,
    prompt: "Which line correctly declares two integers in C?",
    options: ["<code>int a, b;</code>", "<code>integer a, b;</code>", "<code>int a; b;</code>", "<code>a, b : int;</code>"],
    answer: 0,
    why: ["Correct: one type, two names, comma-separated.", "integer is not a C type.", "b has no type.", "That is pseudo-code-like syntax, not C."],
    hints: ["The type comes first.", "Separate the names with a comma."],
    solution: ["<code>int a, b;</code> declares both as int.", "Each declaration ends with a semicolon."],
    explanation: "type name1, name2;",
    source: "S16 p. 39"
  },
  {
    id: "c-09", section: "c", topic: "printf", type: "mcq", level: 1,
    prompt: "Which format code prints an <code>int</code> with <code>printf</code>?",
    options: ["%f", "%c", "%d", "%s"],
    answer: 2,
    why: ["%f is for float/double.", "%c is for a character.", "Correct: %d (or %i) prints an int.", "%s is for a string."],
    hints: ["d stands for decimal integer.", "The same code is used by scanf for an int."],
    solution: ["<code>printf(\"%d\", 42)</code> prints 42.", "<code>%d</code> and <code>%i</code> both print integers."],
    explanation: "%d prints an integer.",
    source: "S16 p. 40"
  },
  {
    id: "c-10", section: "c", topic: "printf", type: "short", level: 1,
    prompt: "Which format code prints a single character?",
    accept: ["%c", "c"],
    hints: ["c stands for char.", "It is one letter after the percent sign."],
    solution: ["<code>%c</code> prints a char: <code>printf(\"%c\", 'A')</code>.", "The format code must match the argument's type."],
    source: "S16 p. 40"
  },
  {
    id: "c-11", section: "c", topic: "scanf", type: "mcq", level: 1,
    prompt: "What is missing from <code>scanf(\"%d\", n);</code>?",
    options: ["A format string", "The <code>&amp;</code> before <code>n</code>", "A semicolon", "A newline"],
    answer: 1,
    why: ["The format string is present.", "Correct: scanf needs the address of n.", "The semicolon is present.", "A newline is not required."],
    hints: ["scanf must know where to store the value.", "Pass the address, not the value."],
    solution: ["<code>scanf(\"%d\", &amp;n);</code>", "Without <code>&amp;</code>, scanf receives the current value of n instead of its address — undefined behaviour."],
    explanation: "scanf needs &n.",
    source: "S16 p. 41"
  },
  {
    id: "c-12", section: "c", topic: "scanf", type: "written", level: 2,
    prompt: "Explain what can happen when <code>scanf(\"%d\", n)</code> is written without <code>&amp;</code>.",
    hints: ["scanf expects an address.", "Without the address, it treats the value as one."],
    solution: ["<code>scanf</code> writes the parsed value to the address it receives.", "Without <code>&amp;</code>, it receives the current value of n, not its address, and tries to write to that location.", "The result is undefined behaviour: it may crash, corrupt memory, or appear to work by accident."],
    modelAnswer: "scanf expects a pointer to the variable. Without &, it receives the current value of n and treats that number as an address, so it writes the parsed integer into an arbitrary memory location. This is undefined behaviour: the program may crash, corrupt other data, or seem to work by chance.",
    modelLang: "text",
    rubric: ["States that scanf needs an address/pointer.", "Explains that the value of n is used as an address.", "Names undefined behaviour and a possible consequence."],
    source: "S16 p. 41"
  },
  {
    id: "c-13", section: "c", topic: "operators", type: "short", level: 1,
    prompt: "In C, with both operands <code>int</code>, what is <code>7 / 2</code>?",
    accept: ["3"],
    hints: ["Integer division truncates.", "It does not round; it drops the decimal part."],
    solution: ["<code>7 / 2</code> is integer division, so the result is 3.", "The remainder 1 is discarded; use <code>%</code> to get it."],
    source: "S16 p. 42"
  },
  {
    id: "c-14", section: "c", topic: "operators", type: "short", level: 1,
    prompt: "What is <code>7.0 / 2</code> in C?",
    accept: ["3.5"],
    hints: ["One operand is a floating-point literal.", "The division becomes real division."],
    solution: ["<code>7.0</code> is a double, so <code>7.0 / 2</code> is 3.5.", "Casting one operand to float/double is the standard fix for integer division."],
    source: "S16 p. 42"
  },
  {
    id: "c-15", section: "c", topic: "operators", type: "short", level: 1,
    prompt: "What is <code>7 % 2</code> in C?",
    accept: ["1"],
    hints: ["% is the remainder operator.", "7 = 3 × 2 + ?"],
    solution: ["7 divided by 2 is 3 remainder 1, so <code>7 % 2</code> is 1.", "% returns the remainder, not the quotient."],
    source: "S16 p. 42"
  },
  {
    id: "c-16", section: "c", topic: "operators", type: "mcq", level: 1,
    prompt: "Which C operator means logical AND?",
    options: ["<code>&amp;</code>", "<code>&amp;&amp;</code>", "<code>AND</code>", "<code>+</code>"],
    answer: 1,
    why: ["A single & is bitwise AND.", "Correct: && is logical AND with short-circuiting.", "AND is pseudo-code, not C.", "+ is addition or string concatenation."],
    hints: ["Logical operators use two characters.", "It short-circuits: the right side is skipped when the left is false."],
    solution: ["<code>&amp;&amp;</code> is logical AND; <code>||</code> is logical OR; <code>!</code> is NOT.", "A single <code>&amp;</code> is bitwise."],
    explanation: "&& is logical AND.",
    source: "S16 p. 42"
  },
  {
    id: "c-17", section: "c", topic: "operators", type: "mcq", level: 2,
    prompt: "What is the difference between <code>=</code> and <code>==</code> in C?",
    options: ["They are interchangeable", "<code>=</code> assigns, <code>==</code> compares", "<code>=</code> compares, <code>==</code> assigns", "Both compare"],
    answer: 1,
    why: ["Mixing them is a classic bug.", "Correct: assignment vs comparison.", "The roles are the other way round.", "Only == compares."],
    hints: ["One stores a value; the other asks a question.", "The double equals is the comparison."],
    solution: ["<code>x = 5;</code> stores 5 in x.", "<code>if (x == 5)</code> compares x with 5."],
    explanation: "= assigns; == compares.",
    source: "S16 p. 42"
  },
  {
    id: "c-18", section: "c", topic: "operators", type: "mcq", level: 2,
    prompt: "What does <code>max = (a > b) ? a : b;</code> do?",
    options: ["Swaps a and b", "Stores the larger of a and b in max", "Stores the smaller of a and b", "Tests whether a equals b"],
    answer: 1,
    why: ["No swap occurs.", "Correct: the conditional operator chooses a when a > b, otherwise b.", "It chooses the larger, not the smaller.", "It does not test equality."],
    hints: ["<code>? :</code> is the conditional operator.", "The condition is <code>a &gt; b</code>."],
    solution: ["If <code>a &gt; b</code>, the expression yields a; otherwise it yields b.", "The result is stored in max, so max becomes the larger value."],
    explanation: "The ternary picks one of two values.",
    source: "S16 p. 43"
  },
  {
    id: "c-19", section: "c", topic: "operators", type: "short", level: 1,
    prompt: "After <code>int x = 5; x += 3;</code>, what is x?",
    accept: ["8"],
    hints: ["<code>+=</code> adds the right side to the variable.", "5 + 3."],
    solution: ["<code>x += 3</code> is shorthand for <code>x = x + 3</code>.", "x becomes 8."],
    source: "S16 p. 43"
  },
  {
    id: "c-20", section: "c", topic: "operators", type: "mcq", level: 2,
    prompt: "In <code>y = x++;</code>, which value is assigned to y?",
    options: ["The value of x after incrementing", "The value of x before incrementing", "Always 0", "The address of x"],
    answer: 1,
    why: ["That describes <code>++x</code>.", "Correct: post-increment yields the old value, then increments x.", "The result is the old value, not necessarily 0.", "No address is involved."],
    hints: ["Post-increment uses the value first.", "Pre-increment (<code>++x</code>) increments first."],
    solution: ["<code>x++</code> returns the current value of x, then increments x.", "So y gets the old value. <code>++x</code> would increment first."],
    explanation: "Post-increment returns the old value.",
    source: "S16 p. 43"
  },
  {
    id: "c-21", section: "c", topic: "arrays", type: "short", level: 1,
    prompt: "Write the C declaration for an array of 8 integers named <code>T</code>.",
    accept: ["int T[8];", "int T[8]", "int T [8];"],
    hints: ["The type comes first.", "The size goes in square brackets."],
    solution: ["<code>int T[8];</code>", "Valid indices are 0 … 7."],
    source: "S16 p. 44"
  },
  {
    id: "c-22", section: "c", topic: "translation", type: "mcq", level: 1,
    prompt: "Which C statement is the translation of <code>Read(a)</code> for an integer a?",
    options: ["<code>printf(\"%d\", a);</code>", "<code>scanf(\"%d\", &amp;a);</code>", "<code>a = read();</code>", "<code>Read(a);</code>"],
    answer: 1,
    why: ["printf writes, it does not read.", "Correct: scanf with the address.", "C has no read() function in stdio.", "Read is pseudo-code, not C."],
    hints: ["Reading needs scanf.", "Pass the address of a."],
    solution: ["<code>scanf(\"%d\", &amp;a);</code>", "The format code matches the type; the ampersand passes the address."],
    explanation: "Read(a) → scanf(\"%d\", &a).",
    source: "S16 p. 41"
  },
  {
    id: "c-23", section: "c", topic: "translation", type: "short", level: 1,
    prompt: "Translate <code>Write(s)</code> to C, where s is an <code>int</code>.",
    accept: ["printf(\"%d\", s);", "printf(\"%d\",s);", "printf(\"%d\", s)"],
    hints: ["Writing uses printf.", "Use %d for an int."],
    solution: ["<code>printf(\"%d\", s);</code>", "The format code must match the type."],
    source: "S16 p. 40"
  },
  {
    id: "c-24", section: "c", topic: "practical", type: "code", level: 2,
    prompt: "Write a complete C program that reads two integers and prints their sum.",
    hints: ["Include stdio.h.", "Declare a, b and s as int.", "Use scanf with &a and &b."],
    solution: ["Include <code>&lt;stdio.h&gt;</code>.", "Declare <code>int a, b, s;</code>.", "Read both with <code>scanf(\"%d %d\", &amp;a, &amp;b);</code>.", "Compute <code>s = a + b;</code> and print with <code>printf(\"%d\\n\", s);</code>.", "Return 0."],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int a, b, s;\n\n    printf(\"Enter two integers: \");\n    scanf(\"%d %d\", &a, &b);\n    s = a + b;\n    printf(\"Sum = %d\\n\", s);\n    return 0;\n}",
    modelLang: "c",
    rubric: ["Includes stdio.h.", "Declares the three int variables.", "Uses scanf with &a and &b.", "Computes and prints the sum.", "Returns 0."],
    source: "S16 p. 46"
  }
];
