/* Section C3 — Loops in C (from S16 chapter VI). */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES["c-loops"] = [
  {
    id: "cl-01", section: "c-loops", topic: "for", type: "mcq", level: 1,
    prompt: "When the number of iterations is known before the loop starts, which C loop is the natural choice?",
    options: ["<code>for</code>", "<code>while</code>", "<code>do … while</code>", "<code>if</code>"],
    answer: 0,
    why: ["Correct: the <code>for</code> header holds the counter, the bound and the step in one line.", "<code>while</code> is for an unknown count.", "<code>do … while</code> is for a body that must run at least once.", "<code>if</code> is not a loop."],
    hints: ["The loop with three parts in its header.", "Initialise, test, update."],
    solution: ["Use <code>for</code> when the count is known.", "The header keeps the counter logic together: <code>for (i = 1; i &lt;= n; i++)</code>."],
    explanation: "Known count → <code>for</code>.",
    source: "S16 p. 80"
  },
  {
    id: "cl-02", section: "c-loops", topic: "do-while", type: "mcq", level: 1,
    prompt: "Which C loop always executes its body at least once?",
    options: ["<code>for</code>", "<code>while</code>", "<code>do … while</code>", "<code>switch</code>"],
    answer: 2,
    why: ["A <code>for</code> can run zero times if the test fails immediately.", "A <code>while</code> tests before the body and can run zero times.", "Correct: <code>do … while</code> tests after the body.", "<code>switch</code> is a selection structure, not a loop."],
    hints: ["The test is at the bottom.", "Read, then validate is the classic use."],
    solution: ["<code>do { … } while (condition);</code> runs the body first.", "Only then does it test the condition, so the body runs at least once."],
    explanation: "<code>do … while</code> tests after the body.",
    source: "S16 p. 102"
  },
  {
    id: "cl-03", section: "c-loops", topic: "for trace", type: "short", level: 1,
    prompt: "How many times does the loop <code>for (i = 1; i &lt;= 5; i++)</code> run its body?",
    accept: ["5", "five"],
    hints: ["List the values of i: 1, 2, 3, 4, 5.", "The test is inclusive."],
    solution: ["i takes the values 1, 2, 3, 4, 5.", "That is 5 iterations."],
    explanation: "1 through 5 inclusive = 5 iterations.",
    source: "S16 p. 81"
  },
  {
    id: "cl-04", section: "c-loops", topic: "for trace", type: "short", level: 1,
    prompt: "After <code>for (i = 0; i &lt; 4; i++) { … }</code>, what is the final value of <code>i</code>?",
    accept: ["4"],
    hints: ["The body runs for i = 0, 1, 2, 3.", "The update runs once more before the final test."],
    solution: ["The last body execution uses i = 3.", "Then i++ makes i = 4, and the test 4 &lt; 4 fails.", "The final value is 4."],
    explanation: "The counter ends one past the last body value.",
    source: "S16 p. 81"
  },
  {
    id: "cl-05", section: "c-loops", topic: "sum", type: "code", level: 2,
    prompt: "Write a program that reads <code>n</code> and computes <code>1 + 2 + … + n</code> with a <code>for</code> loop.",
    hints: ["Initialise the accumulator to 0.", "Add <code>i</code> on every iteration."],
    solution: [
      "Read <code>n</code>.",
      "Set <code>sum = 0</code> and loop <code>i</code> from 1 to <code>n</code>.",
      "Print the accumulator after the loop."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i, sum = 0;\n\n    printf(\"n: \");\n    scanf(\"%d\", &n);\n\n    for (i = 1; i <= n; i++) {\n        sum += i;\n    }\n\n    printf(\"sum = %d\\n\", sum);\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Reads n.",
      "Initialises sum to 0.",
      "Loops i from 1 to n inclusive.",
      "Prints the final sum."
    ],
    source: "S16 p. 90"
  },
  {
    id: "cl-06", section: "c-loops", topic: "sum", type: "code", level: 2,
    prompt: "Write a program that first reads how many numbers will be entered, then reads that many numbers and prints their sum.",
    hints: ["The first read is the count, not a value to add.", "Read one value inside the loop and add it to the accumulator."],
    solution: [
      "Read the count <code>n</code>.",
      "Loop <code>n</code> times, reading a value each time and adding it to <code>sum</code>.",
      "Print <code>sum</code>."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i, value, sum = 0;\n\n    printf(\"How many numbers? \");\n    scanf(\"%d\", &n);\n\n    for (i = 1; i <= n; i++) {\n        printf(\"Number %d: \", i);\n        scanf(\"%d\", &value);\n        sum += value;\n    }\n\n    printf(\"sum = %d\\n\", sum);\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Reads the count first.",
      "Loops exactly n times.",
      "Reads a new value inside the loop.",
      "Adds it to the accumulator and prints the total."
    ],
    source: "S16 p. 91"
  },
  {
    id: "cl-07", section: "c-loops", topic: "nested loops", type: "code", level: 2,
    prompt: "Write a program that prints the 10 × 10 multiplication table using two nested <code>for</code> loops.",
    hints: ["The outer loop controls the row.", "The inner loop prints one row, then the outer loop prints a newline."],
    solution: [
      "Loop <code>i</code> from 1 to 10 (rows).",
      "Inside, loop <code>j</code> from 1 to 10 and print <code>i * j</code>.",
      "Print a newline after each row."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int i, j;\n\n    for (i = 1; i <= 10; i++) {\n        for (j = 1; j <= 10; j++) {\n            printf(\"%4d\", i * j);\n        }\n        printf(\"\\n\");\n    }\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Uses two nested loops.",
      "Outer loop runs 10 times.",
      "Inner loop runs 10 times per row.",
      "Prints a newline after each row."
    ],
    source: "S16 p. 92"
  },
  {
    id: "cl-08", section: "c-loops", topic: "factorial", type: "code", level: 2,
    prompt: "Write a program that reads an integer <code>n ≥ 0</code> and prints <code>n!</code> using a loop.",
    hints: ["A product accumulator starts at 1, not 0.", "Multiply by <code>i</code> for <code>i = 2 … n</code>."],
    solution: [
      "Read <code>n</code>.",
      "Set <code>fact = 1</code>.",
      "For <code>i = 2</code> to <code>n</code>, multiply <code>fact</code> by <code>i</code>.",
      "Print the result; 0! is 1 because the loop does not run."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i;\n    int fact = 1;\n\n    printf(\"n: \");\n    scanf(\"%d\", &n);\n\n    for (i = 2; i <= n; i++) {\n        fact *= i;\n    }\n\n    printf(\"%d! = %d\\n\", n, fact);\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Initialises the product to 1.",
      "Starts the loop at 2.",
      "Multiplies on every iteration.",
      "0! correctly stays 1."
    ],
    source: "S16 p. 106"
  },
  {
    id: "cl-09", section: "c-loops", topic: "counting loop", type: "code", level: 2,
    prompt: "Write a program that reads a starting integer and prints the next ten integers after it.",
    hints: ["For a start <code>n</code>, the ten values are <code>n + 1</code> to <code>n + 10</code>.", "One loop with <code>i = 1 … 10</code> is enough."],
    solution: [
      "Read <code>n</code>.",
      "Loop <code>i</code> from 1 to 10 and print <code>n + i</code>.",
      "Separate the values with spaces and end with a newline."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i;\n\n    printf(\"Start: \");\n    scanf(\"%d\", &n);\n\n    for (i = 1; i <= 10; i++) {\n        printf(\"%d \", n + i);\n    }\n    printf(\"\\n\");\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Reads the starting value.",
      "Loops exactly ten times.",
      "Prints n + i, not i.",
      "Ends the line cleanly."
    ],
    source: "S16 p. 110"
  },
  {
    id: "cl-10", section: "c-loops", topic: "validation loop", type: "code", level: 3,
    prompt: "Write a program that reads the number of grades, then reads each grade and re-asks until it is between 0 and 20. Print the average.",
    hints: ["Use a <code>do … while</code> for each grade.", "The condition to repeat is <code>grade &lt; 0 || grade &gt; 20</code>."],
    solution: [
      "Read the number of grades and reject a non-positive count.",
      "For each grade, use <code>do { read } while (grade &lt; 0 || grade &gt; 20);</code>.",
      "Add the valid grade to the sum.",
      "Divide the sum by the count and print the average."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i;\n    float grade, sum = 0.0f, average;\n\n    printf(\"Number of grades: \");\n    scanf(\"%d\", &n);\n\n    if (n <= 0) {\n        printf(\"invalid count\\n\");\n        return 0;\n    }\n\n    for (i = 1; i <= n; i++) {\n        do {\n            printf(\"Grade %d (0-20): \", i);\n            scanf(\"%f\", &grade);\n        } while (grade < 0 || grade > 20);\n\n        sum += grade;\n    }\n\n    average = sum / n;\n    printf(\"average = %.2f\\n\", average);\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Uses do … while to re-read an invalid grade.",
      "The repeat condition covers both bounds.",
      "Adds only valid grades to the sum.",
      "Divides by the count and prints the average."
    ],
    source: "S16 p. 108"
  },
  {
    id: "cl-11", section: "c-loops", topic: "digits", type: "code", level: 3,
    prompt: "Write a program that reads a non-negative integer and prints its digits in reverse order.",
    hints: ["<code>n % 10</code> is the last digit.", "Build the result with <code>reversed = reversed * 10 + digit</code>, then drop the digit with <code>n / 10</code>."],
    solution: [
      "Read <code>n</code>.",
      "While <code>n &gt; 0</code>, take <code>n % 10</code>, append it to <code>reversed</code>, and divide <code>n</code> by 10.",
      "Print <code>reversed</code>."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, reversed = 0;\n\n    printf(\"Non-negative integer: \");\n    scanf(\"%d\", &n);\n\n    while (n > 0) {\n        reversed = reversed * 10 + n % 10;\n        n /= 10;\n    }\n\n    printf(\"reversed = %d\\n\", reversed);\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Extracts the last digit with % 10.",
      "Appends it to the reversed number.",
      "Removes the digit with / 10.",
      "Loops until n is 0."
    ],
    source: "S16 p. 107 · extension"
  },
  {
    id: "cl-12", section: "c-loops", topic: "digits", type: "code", level: 3,
    prompt: "Write a program that reads an integer and prints how many digits it has. Treat 0 as one digit and ignore the sign.",
    hints: ["Work with the absolute value.", "Remove one digit per iteration and count."],
    solution: [
      "If <code>n</code> is negative, negate it.",
      "If <code>n == 0</code>, the answer is 1.",
      "Otherwise count iterations of <code>n /= 10</code> until <code>n</code> becomes 0."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, count = 0;\n\n    printf(\"Integer: \");\n    scanf(\"%d\", &n);\n\n    if (n < 0) {\n        n = -n;\n    }\n\n    if (n == 0) {\n        count = 1;\n    }\n\n    while (n > 0) {\n        count++;\n        n /= 10;\n    }\n\n    printf(\"digits = %d\\n\", count);\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Handles the sign.",
      "Handles zero as one digit.",
      "Counts one digit per division by 10.",
      "Prints the count."
    ],
    source: "S16 p. 107 · extension"
  },
  {
    id: "cl-13", section: "c-loops", topic: "prime", type: "code", level: 3,
    prompt: "Write a program that reads an integer and prints whether it is prime.",
    hints: ["A prime has no divisor from 2 to its square root.", "Stop as soon as a divisor is found."],
    solution: [
      "Read <code>n</code>; values below 2 are not prime.",
      "Loop <code>i = 2</code> while <code>i * i &lt;= n</code>.",
      "If <code>n % i == 0</code>, set a flag and break.",
      "Print the verdict."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i, is_prime = 1;\n\n    printf(\"Integer: \");\n    scanf(\"%d\", &n);\n\n    if (n < 2) {\n        is_prime = 0;\n    }\n\n    for (i = 2; i * i <= n; i++) {\n        if (n % i == 0) {\n            is_prime = 0;\n            break;\n        }\n    }\n\n    if (is_prime) {\n        printf(\"%d is prime\\n\", n);\n    } else {\n        printf(\"%d is not prime\\n\", n);\n    }\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Rejects n < 2.",
      "Tests divisors from 2 up to the square root.",
      "Breaks on the first divisor found.",
      "Prints the correct verdict."
    ],
    source: "S16 p. 110 · extension"
  },
  {
    id: "cl-14", section: "c-loops", topic: "star pattern", type: "code", level: 2,
    prompt: "Write a program that reads <code>n</code> and prints a left-aligned triangle of stars: one star on the first line, two on the second, up to <code>n</code>.",
    hints: ["The outer loop controls the line number.", "On line <code>i</code>, print exactly <code>i</code> stars."],
    solution: [
      "Read <code>n</code>.",
      "For each line <code>i = 1 … n</code>, print <code>i</code> stars.",
      "Print a newline after each line."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i, j;\n\n    printf(\"Lines: \");\n    scanf(\"%d\", &n);\n\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= i; j++) {\n            printf(\"*\");\n        }\n        printf(\"\\n\");\n    }\n\n    return 0;\n}",
    modelLang: "c",
    rubric: [
      "Outer loop runs n times.",
      "Inner loop runs i times on line i.",
      "Newline after each line.",
      "Produces the triangle shape."
    ],
    source: "S16 p. 96"
  },
  {
    id: "cl-15", section: "c-loops", topic: "loop bugs", type: "mcq", level: 2,
    prompt: "Which loop header never reaches its bound, so the loop does not terminate?",
    options: ["<code>for (i = 1; i &lt;= n; i--)</code>", "<code>for (i = 1; i &lt;= n; i++)</code>", "<code>for (i = n; i &gt;= 1; i--)</code>", "<code>for (i = 0; i &lt; n; i++)</code>"],
    answer: 0,
    why: ["Correct: i moves away from the bound, so i &lt;= n stays true.", "This is the normal increasing loop.", "This counts down to 1 and terminates.", "This counts from 0 to n − 1 and terminates."],
    hints: ["Check the direction of the update.", "The counter must move toward the stopping condition."],
    solution: ["The test is <code>i &lt;= n</code>, which expects i to grow.", "<code>i--</code> makes i smaller, so the condition never becomes false."],
    explanation: "Wrong update direction = infinite loop.",
    source: "S16 p. 81"
  },
  {
    id: "cl-16", section: "c-loops", topic: "loop choice", type: "written", level: 2,
    prompt: "Explain when to use <code>while</code> and when to use <code>do … while</code>. Give one example where the difference matters.",
    hints: ["Where is the test placed in each loop?", "Think of reading a value that must be validated."],
    solution: [
      "<code>while</code> tests before the body, so the body may run zero times.",
      "<code>do … while</code> tests after the body, so it runs at least once.",
      "Reading and validating input is the classic case: the first read must happen before the condition can be checked."
    ],
    modelAnswer: "Use while when the loop may legitimately run zero times and the condition can be tested before any work is done. Use do … while when the body must run at least once, typically because the condition depends on a value produced inside the body. Reading a grade and re-asking while it is outside 0–20 is the classic example: the first read must happen before the validation test, so do … while fits naturally.",
    modelLang: "text",
    rubric: [
      "States that while tests before the body.",
      "States that do … while tests after the body.",
      "Explains the at-least-once consequence.",
      "Gives a validation/read example."
    ],
    source: "S16 p. 100"
  }
];
