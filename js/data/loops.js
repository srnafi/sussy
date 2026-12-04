/* Section VI — Loops. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES.loops = [
  {
    id: "lo-01", section: "loops", topic: "for", type: "mcq", level: 1,
    prompt: "When is a <strong>for</strong> loop the natural choice?",
    options: ["When the number of iterations is known before the loop", "When the body must run at least once", "When the loop may run zero times", "When there is no counter"],
    answer: 0,
    why: ["Correct: a for loop owns its counter and a known bound.", "That is the do-while's specialty.", "A for loop can also run zero times, but that is not its defining use.", "A for loop is built around a counter."],
    hints: ["The loop header declares the start and the end.", "Think of “for i from 1 to n”."],
    solution: ["A for loop is used when the iteration count is known in advance.", "The counter, start, end and step are all in the header."],
    explanation: "Known count → for.",
    source: "S16 p. 81"
  },
  {
    id: "lo-02", section: "loops", topic: "for", type: "short", level: 1,
    prompt: "How many times does <code>For i ← 1 to 5 Do</code> execute its body?",
    accept: ["5"],
    hints: ["List the values: 1, 2, 3, 4, 5.", "Count them."],
    solution: ["The values are 1, 2, 3, 4, 5 — five iterations.", "The count is end − start + 1."],
    source: "S16 p. 81"
  },
  {
    id: "lo-03", section: "loops", topic: "for", type: "short", level: 2,
    prompt: "How many iterations does <code>For i ← 1 to 10 with step 2 Do</code> run?",
    accept: ["5"],
    hints: ["List the values: 1, 3, 5, 7, 9.", "The next value would be 11, beyond 10."],
    solution: ["Values: 1, 3, 5, 7, 9 — five iterations.", "Count = ⌊(10 − 1)/2⌋ + 1 = 5."],
    source: "S16 p. 81"
  },
  {
    id: "lo-04", section: "loops", topic: "for", type: "short", level: 2,
    prompt: "How many iterations does <code>For i ← 10 to 8 Do</code> run with the default step 1?",
    accept: ["0", "zero", "none"],
    hints: ["The start is greater than the end.", "With a positive step, the condition is false immediately."],
    solution: ["10 is already greater than 8, so the loop body never runs.", "A for loop may execute zero times."],
    source: "S16 p. 83"
  },
  {
    id: "lo-05", section: "loops", topic: "do-while", type: "mcq", level: 1,
    prompt: "Which loop always executes its body at least once?",
    options: ["Do-while", "While", "For", "None of them"],
    answer: 0,
    why: ["Correct: the body runs before the condition is tested.", "While tests first and may skip the body.", "A for loop may also skip the body.", "Do-while always runs once."],
    hints: ["The test is at the bottom of the loop.", "The body runs before the first test."],
    solution: ["A <code>do-while</code> executes the body, then tests the condition.", "Therefore the body runs at least once, even if the condition starts false."],
    explanation: "Do-while = at least once.",
    source: "S16 p. 102"
  },
  {
    id: "lo-06", section: "loops", topic: "while", type: "mcq", level: 1,
    prompt: "What happens to a <code>while</code> loop whose condition is false before the first iteration?",
    options: ["It runs the body once", "It skips the body entirely", "It runs forever", "It crashes"],
    answer: 1,
    why: ["That would be a do-while.", "Correct: the body is skipped.", "The condition is false, not stuck.", "No crash occurs."],
    hints: ["While tests before the body.", "A false test at entry means zero iterations."],
    solution: ["<code>while (c) { body }</code> tests c first.", "If c is false, the body never runs and control continues after the loop."],
    explanation: "While may run zero times.",
    source: "S16 p. 100"
  },
  {
    id: "lo-07", section: "loops", topic: "do-while", type: "short", level: 1,
    prompt: "Which loop form is the natural fit for “read a value, then re-read while it is invalid”?",
    accept: ["do-while", "do while", "repeat until", "repeat-while"],
    hints: ["The first read must happen before any test.", "The test belongs after the body."],
    solution: ["A do-while: read once, test, and repeat while invalid.", "A while loop can do it too, but only after an initial read outside the loop."],
    source: "S16 p. 102"
  },
  {
    id: "lo-08", section: "loops", topic: "while", type: "mcq", level: 2,
    prompt: "Where is the condition tested in a <code>while</code> loop, compared with a <code>do-while</code>?",
    options: ["Before the body; do-while tests after", "After the body; do-while tests before", "Both test after", "Neither tests"],
    answer: 0,
    why: ["Correct: while is pre-test, do-while is post-test.", "The roles are reversed.", "Only do-while tests after.", "Both test the condition."],
    hints: ["“While” checks before entering.", "“Do … while” does first, checks later."],
    solution: ["<code>while (c) { body }</code> tests c before each iteration.", "<code>do { body } while (c);</code> tests c after each iteration."],
    explanation: "While = pre-test; do-while = post-test.",
    source: "S16 p. 102"
  },
  {
    id: "lo-09", section: "loops", topic: "sum 1 to n", type: "short", level: 1,
    prompt: "What is the sum 1 + 2 + 3 + 4 + 5?",
    accept: ["15"],
    hints: ["Pair 1+5, 2+4, and add 3.", "Or add sequentially."],
    solution: ["1 + 2 + 3 + 4 + 5 = 15.", "The formula gives 5 × 6 / 2 = 15."],
    source: "S16 p. 84"
  },
  {
    id: "lo-10", section: "loops", topic: "sum 1 to n", type: "short", level: 2,
    prompt: "What is the sum 1 + 2 + … + 10?",
    accept: ["55"],
    hints: ["Use n(n+1)/2.", "10 × 11 / 2."],
    solution: ["10 × 11 / 2 = 55.", "This is the sum of the first ten positive integers."],
    source: "S16 p. 84"
  },
  {
    id: "lo-11", section: "loops", topic: "sum 1 to n", type: "code", level: 1,
    prompt: "Write a Python function <code>sum_to(n)</code> that returns 1 + 2 + … + n. Test <code>sum_to(5)</code>.",
    hints: ["Start total at 0.", "Use range(1, n+1)."],
    solution: ["<code>total = 0</code>.", "For i in range(1, n+1): total += i.", "Return total; sum_to(5) = 15."],
    modelAnswer: "def sum_to(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\n\nprint(sum_to(5))  # 15",
    modelLang: "python",
    rubric: ["Initialises the accumulator to 0.", "Iterates from 1 to n inclusive.", "Adds each value.", "Returns 15 for n = 5."],
    source: "S16 p. 84"
  },
  {
    id: "lo-12", section: "loops", topic: "sum of n numbers", type: "mcq", level: 2,
    prompt: "To sum n numbers entered by the user, where must the <code>Read</code> instruction go?",
    options: ["Once before the loop", "Inside the loop, before adding", "After the loop", "It is not needed"],
    answer: 1,
    why: ["That reads only the first number.", "Correct: each iteration reads one new value.", "The values would never be read.", "Without reading, there is nothing to add."],
    hints: ["There are n different values.", "One value per iteration."],
    solution: ["Read one value inside the loop, add it, then repeat.", "Reading once outside would reuse the same value n times."],
    explanation: "Read inside the loop, one value per iteration.",
    source: "S16 p. 85"
  },
  {
    id: "lo-13", section: "loops", topic: "sum of n numbers", type: "written", level: 2,
    prompt: "Write the pseudo-code algorithm that reads n, then reads n numbers and displays their sum.",
    hints: ["Read n first.", "Use a for loop from 1 to n; read and add inside."],
    solution: ["Read n.", "Set total ← 0.", "For i ← 1 to n: read x; total ← total + x.", "Write total."],
    modelAnswer: "Algorithm SumOfN\nVariables n, i, x, total : integers\nBegin\n    Write(\"How many numbers?\")\n    Read(n)\n    total ← 0\n    For i ← 1 to n Do\n        Write(\"Enter a number\")\n        Read(x)\n        total ← total + x\n    EndFor\n    Write(\"Sum = \", total)\nEnd",
    modelLang: "text",
    rubric: ["Reads n first.", "Initialises the total to 0.", "Reads one value per iteration.", "Adds it to the total.", "Writes the final total."],
    source: "S16 p. 85"
  },
  {
    id: "lo-14", section: "loops", topic: "multiplication table", type: "mcq", level: 1,
    prompt: "How many loops does a full 10 × 10 multiplication table need?",
    options: ["One", "Two nested loops", "Ten", "None"],
    answer: 1,
    why: ["One loop gives a single row or column.", "Correct: outer loop rows, inner loop columns.", "Ten separate loops would duplicate code.", "The table needs repetition."],
    hints: ["Every row repeats the column loop.", "Rows and columns."],
    solution: ["Outer loop: i from 1 to 10 (rows).", "Inner loop: j from 1 to 10 (columns).", "The inner loop completes for each outer value."],
    explanation: "Two nested loops.",
    source: "S16 p. 86"
  },
  {
    id: "lo-15", section: "loops", topic: "multiplication table", type: "short", level: 2,
    prompt: "For n = 3, list the first 7 lines printed by the full table (i × j for i = 1..3, j = 1..3).",
    accept: ["1x1=1,1x2=2,1x3=3,2x1=2,2x2=4,2x3=6,3x1=3", "1 x 1 = 1, 1 x 2 = 2, 1 x 3 = 3, 2 x 1 = 2, 2 x 2 = 4, 2 x 3 = 6, 3 x 1 = 3"],
    hints: ["The inner loop runs j = 1, 2, 3 for i = 1.", "Then i = 2, j = 1, 2, 3; then i = 3, j = 1."],
    solution: ["i = 1: 1×1, 1×2, 1×3.", "i = 2: 2×1, 2×2, 2×3.", "i = 3: 3×1 (the seventh line)."],
    source: "S16 p. 86"
  },
  {
    id: "lo-16", section: "loops", topic: "multiplication table", type: "short", level: 1,
    prompt: "How many lines does a full 10 × 10 multiplication table print?",
    accept: ["100"],
    hints: ["10 rows × 10 columns.", "Multiply."],
    solution: ["10 × 10 = 100 lines.", "Each of the ten rows contributes ten lines."],
    source: "S16 p. 86"
  },
  {
    id: "lo-17", section: "loops", topic: "multiplication table", type: "code", level: 2,
    prompt: "Write a Python function <code>table(n)</code> that prints the n × n table, one line per product in the form <code>i x j = p</code>. Test n = 3.",
    hints: ["Use two for loops.", "The inner loop is range(1, n+1).", "Print inside the inner loop."],
    solution: ["For i in range(1, n+1):", "For j in range(1, n+1): print(f\"{i} x {j} = {i*j}\").", "For n = 3 this prints 9 lines."],
    modelAnswer: "def table(n):\n    for i in range(1, n + 1):\n        for j in range(1, n + 1):\n            print(f\"{i} x {j} = {i * j}\")\n\ntable(3)",
    modelLang: "python",
    rubric: ["Uses two nested loops.", "Both loops run 1..n.", "Computes i * j.", "Prints one line per pair."],
    source: "S16 p. 86"
  },
  {
    id: "lo-18", section: "loops", topic: "unique products", type: "mcq", level: 2,
    prompt: "To avoid printing the same product twice in a multiplication table, where should the inner loop start?",
    options: ["Always at 1", "At i", "At n", "At 0"],
    answer: 1,
    why: ["Starting at 1 repeats pairs already printed.", "Correct: j starts at i, so each unordered pair appears once.", "Starting at n prints only one column.", "0 is not a valid row index here."],
    hints: ["Once 2×3 has been printed, 3×2 should be skipped.", "Start the inner loop where the outer one is."],
    solution: ["Use <code>For j ← i to n</code>.", "For i = 2, j starts at 2, so 2×1 is skipped because 1×2 was already printed."],
    explanation: "Inner loop starts at i.",
    source: "S16 p. 88"
  },
  {
    id: "lo-19", section: "loops", topic: "unique products", type: "short", level: 2,
    prompt: "For n = 5, how many lines does the unique-product (upper triangle) table print?",
    accept: ["15"],
    hints: ["Count pairs (i, j) with j ≥ i.", "5 + 4 + 3 + 2 + 1."],
    solution: ["Rows contribute 5, 4, 3, 2, 1 lines.", "The total is 15, or n(n+1)/2."],
    source: "S16 p. 88"
  },
  {
    id: "lo-20", section: "loops", topic: "factorial", type: "mcq", level: 1,
    prompt: "What should the accumulator start at when computing a product?",
    options: ["0", "1", "n", "−1"],
    answer: 1,
    why: ["Multiplying by 0 erases every product.", "Correct: 1 is the neutral element for multiplication.", "Starting at n skips the earlier factors.", "−1 flips the sign."],
    hints: ["The neutral element for × is 1.", "For a sum, the neutral element is 0."],
    solution: ["Start the product at 1.", "Each iteration multiplies it by the next factor."],
    explanation: "Product accumulator starts at 1.",
    source: "S16 p. 106"
  },
  {
    id: "lo-21", section: "loops", topic: "factorial", type: "short", level: 1,
    prompt: "What is 5! ?",
    accept: ["120"],
    hints: ["5! = 1 × 2 × 3 × 4 × 5.", "Compute step by step."],
    solution: ["1 × 2 = 2; × 3 = 6; × 4 = 24; × 5 = 120.", "5! is the product of the first five positive integers."],
    source: "S16 p. 106"
  },
  {
    id: "lo-22", section: "loops", topic: "factorial", type: "short", level: 2,
    prompt: "What is 0! ?",
    accept: ["1"],
    hints: ["By convention, the empty product is 1.", "The neutral element for multiplication."],
    solution: ["0! = 1 by definition.", "The loop should handle n = 0 without multiplying anything."],
    source: "S16 p. 106"
  },
  {
    id: "lo-23", section: "loops", topic: "factorial", type: "code", level: 2,
    prompt: "Write a Python function <code>factorial_while(n)</code> using a while loop. Test <code>factorial_while(6)</code>.",
    hints: ["Start result at 1 and i at 2.", "Multiply while i ≤ n."],
    solution: ["result = 1, i = 2.", "While i ≤ n: result *= i; i += 1.", "Return result; 6! = 720."],
    modelAnswer: "def factorial_while(n):\n    result = 1\n    i = 2\n    while i <= n:\n        result *= i\n        i += 1\n    return result\n\nprint(factorial_while(6))  # 720",
    modelLang: "python",
    rubric: ["Starts the product at 1.", "Multiplies each factor up to n.", "Increments the counter.", "Returns 720 for n = 6."],
    source: "S16 p. 107"
  },
  {
    id: "lo-24", section: "loops", topic: "factorial", type: "mcq", level: 3,
    prompt: "Why does a 32-bit <code>int</code> factorial fail at 13! ?",
    options: ["13 is unlucky", "13! exceeds the maximum 32-bit signed integer", "The loop runs too many times", "13 is prime"],
    answer: 1,
    why: ["Not a programming reason.", "Correct: 13! = 6,227,020,800, above 2,147,483,647.", "The loop count is fine.", "Primality is irrelevant."],
    hints: ["13! is about 6.2 billion.", "A signed 32-bit int tops out near 2.1 billion."],
    solution: ["13! = 6,227,020,800.", "A signed 32-bit int maxes at 2,147,483,647, so the value overflows.", "Use a wider type or arbitrary-precision arithmetic."],
    explanation: "13! overflows 32-bit int.",
    source: "S16 p. 106"
  },
  {
    id: "lo-25", section: "loops", topic: "validation", type: "mcq", level: 2,
    prompt: "Which condition keeps re-asking while a score is outside 0–20?",
    options: ["score &gt; 0 AND score &lt; 20", "score &lt; 0 OR score &gt; 20", "score = 0", "score &gt;= 0 AND score &lt;= 20"],
    answer: 1,
    why: ["This excludes valid boundary scores.", "Correct: outside means below 0 or above 20.", "This tests a single value.", "This is the valid range, not the invalid one."],
    hints: ["The valid range is 0 to 20 inclusive.", "Re-ask while the value is invalid."],
    solution: ["Invalid: <code>score &lt; 0 OR score &gt; 20</code>.", "Keep reading while that condition is true."],
    explanation: "Re-ask while score < 0 or score > 20.",
    source: "S16 p. 108"
  },
  {
    id: "lo-26", section: "loops", topic: "validation", type: "short", level: 1,
    prompt: "Is the score 20 accepted by the rule “between 0 and 20”? Answer TRUE or FALSE.",
    accept: ["true", "yes", "1"],
    hints: ["“Between” in this course includes the bounds.", "20 is the upper bound."],
    solution: ["20 is within 0–20 inclusive, so it is accepted.", "The invalid condition is score &lt; 0 OR score &gt; 20, which is false for 20."],
    source: "S16 p. 108"
  },
  {
    id: "lo-27", section: "loops", topic: "validation", type: "short", level: 1,
    prompt: "Is the score 20.1 accepted? Answer TRUE or FALSE.",
    accept: ["false", "no", "0"],
    hints: ["20.1 is greater than 20.", "It violates the upper bound."],
    solution: ["20.1 &gt; 20, so the invalid condition is true and the score is rejected.", "The user must re-enter."],
    source: "S16 p. 108"
  },
  {
    id: "lo-28", section: "loops", topic: "validation", type: "code", level: 3,
    prompt: "Write <code>average_until_zero()</code>: read scores until 0, ignore invalid scores outside 0–20, do not count the 0, and return the average. Test with 10, −5, 20, 0.",
    hints: ["Use a while True loop and break on 0.", "Keep a sum and a count.", "Only add valid scores."],
    solution: ["Loop: read score; if 0, break.", "If 0 ≤ score ≤ 20, add to total and increment count.", "After the loop, return total / count if count else 0.0.", "For 10, −5, 20, 0 the valid scores are 10 and 20, so the average is 15.0."],
    modelAnswer: "def average_until_zero():\n    total = 0\n    count = 0\n    while True:\n        score = float(input(\"Score (0 to stop): \"))\n        if score == 0:\n            break\n        if 0 <= score <= 20:\n            total += score\n            count += 1\n    return total / count if count else 0.0\n\n# inputs 10, -5, 20, 0 -> 15.0",
    modelLang: "python",
    rubric: ["Stops on 0.", "Ignores scores outside 0–20.", "Does not count the terminating 0.", "Divides by the count, with a zero-count guard."],
    source: "S16 p. 108"
  },
  {
    id: "lo-29", section: "loops", topic: "entry", type: "mcq", level: 1,
    prompt: "What does <code>While n &gt; 0 Do</code> do when the first value of n is 0?",
    options: ["Runs the body once", "Skips the body", "Loops forever", "Crashes"],
    answer: 1,
    why: ["That would be a do-while.", "Correct: 0 > 0 is false, so the body is skipped.", "The condition is false, not stuck.", "No crash occurs."],
    hints: ["While tests before the body.", "0 > 0 is false."],
    solution: ["The condition is false at entry, so the body never runs.", "This is the zero-iteration case of a while loop."],
    explanation: "While can skip the body.",
    source: "S16 p. 101"
  },
  {
    id: "lo-30", section: "loops", topic: "entry", type: "short", level: 2,
    prompt: "The Entry algorithm reads n, then repeats while n &gt; 0. If the first n is 0, how many times does the body run in the while version? And in the do-while version?",
    accept: ["0 and 1", "0,1", "while 0 do-while 1", "0 for while, 1 for do-while"],
    hints: ["While tests first.", "Do-while runs the body before testing."],
    solution: ["While version: 0 times, because 0 &gt; 0 is false.", "Do-while version: 1 time, because the body runs before the test."],
    source: "S16 p. 101"
  },
  {
    id: "lo-31", section: "loops", topic: "classification", type: "mcq", level: 2,
    prompt: "The classification exercise re-asks for two values while they are equal. Which loop fits?",
    options: ["For", "Do-while", "No loop", "A for loop with step 2"],
    answer: 1,
    why: ["A for loop needs a known count.", "Correct: read, test equality, repeat if equal.", "The re-ask requires repetition.", "The step is irrelevant."],
    hints: ["The first read must happen before the test.", "The loop continues while the values are equal."],
    solution: ["Use a do-while: read two values, repeat while they are equal.", "Once they differ, classify ascending or descending."],
    explanation: "Do-while for re-reading until valid.",
    source: "S16 p. 104"
  },
  {
    id: "lo-32", section: "loops", topic: "classification", type: "short", level: 1,
    prompt: "If the user enters 5 and 5 in the classification exercise, what happens?",
    accept: ["re-ask", "ask again", "repeat", "read again", "asks again"],
    hints: ["Equal values cannot be classified as ascending or descending.", "The loop condition is n = m."],
    solution: ["The values are equal, so the loop repeats and asks for two new values.", "Only when they differ does it print ascending or descending."],
    source: "S16 p. 104"
  },
  {
    id: "lo-33", section: "loops", topic: "next ten", type: "short", level: 1,
    prompt: "The program reads 17 and displays the next ten numbers. What is the last number displayed?",
    accept: ["27"],
    hints: ["The next ten are 18 through 27.", "17 + 10."],
    solution: ["18, 19, 20, 21, 22, 23, 24, 25, 26, 27.", "The last is 17 + 10 = 27."],
    source: "S16 p. 110"
  },
  {
    id: "lo-34", section: "loops", topic: "next ten", type: "code", level: 1,
    prompt: "Write a Python function <code>next_ten(n)</code> that returns the list of the ten numbers after n. Test <code>next_ten(17)</code>.",
    hints: ["Use range(n+1, n+11).", "Convert to a list."],
    solution: ["Return <code>list(range(n + 1, n + 11))</code>.", "For 17 the list is [18, …, 27]."],
    modelAnswer: "def next_ten(n):\n    return list(range(n + 1, n + 11))\n\nprint(next_ten(17))  # [18, 19, 20, 21, 22, 23, 24, 25, 26, 27]",
    modelLang: "python",
    rubric: ["Starts at n + 1.", "Produces exactly ten values.", "Stops at n + 10 inclusive.", "Returns a list."],
    source: "S16 p. 110"
  },
  {
    id: "lo-35", section: "loops", topic: "star patterns", type: "mcq", level: 2,
    prompt: "A filled square of stars uses two nested loops. What does the outer loop control?",
    options: ["The number of stars in a row", "The number of rows", "The star character", "Nothing"],
    answer: 1,
    why: ["The inner loop controls the stars in a row.", "Correct: the outer loop walks the rows.", "The character is a literal.", "Both loops do work."],
    hints: ["One loop repeats the rows.", "The inner loop prints one row."],
    solution: ["Outer loop: rows, 1 to n.", "Inner loop: columns, 1 to n, printing one star each.", "After the inner loop, print a newline."],
    explanation: "Outer = rows, inner = columns.",
    source: "S16 p. 94"
  },
  {
    id: "lo-36", section: "loops", topic: "star patterns", type: "written", level: 3,
    prompt: "Describe how to print a centred pyramid of n rows using stars: row i has (2i − 1) stars preceded by (n − i) spaces. What loop structure do you need?",
    hints: ["One outer loop for rows.", "Two inner loops: spaces, then stars."],
    solution: ["Outer loop i from 1 to n.", "Inner loop 1: print n − i spaces.", "Inner loop 2: print 2i − 1 stars.", "Print a newline after each row."],
    modelAnswer: "For i from 1 to n:\n    print (n - i) spaces\n    print (2*i - 1) stars\n    print a newline\n\nThe outer loop walks the rows; two inner loops handle the leading spaces and the stars.",
    modelLang: "text",
    rubric: ["Outer loop over rows.", "Spaces = n − i.", "Stars = 2i − 1.", "Newline after each row."],
    source: "S16 p. 99"
  },
  {
    id: "lo-37", section: "loops", topic: "star patterns", type: "mcq", level: 2,
    prompt: "The diagonal pattern prints stars only where the row and column indexes match. Which condition prints a star?",
    options: ["i == j", "i != j", "i &lt; j", "i + j == n − 1"],
    answer: 0,
    why: ["Correct: row and column indexes match on the main diagonal.", "That prints every cell off the diagonal.", "That prints the upper triangle, not the diagonal.", "That is the anti-diagonal."],
    hints: ["Compare the row index with the column index.", "The main diagonal runs from top-left to bottom-right."],
    solution: ["Loop i over rows and j over columns.", "Print a star when i == j; otherwise print a space.", "Print a newline after each row."],
    explanation: "The main diagonal is the set of cells where i == j.",
    source: "S16 p. 95"
  },
  {
    id: "lo-38", section: "loops", topic: "star patterns", type: "short", level: 1,
    prompt: "The left-aligned triangle prints i stars on row i, for i = 1..4. How many stars does it print in total?",
    accept: ["10"],
    hints: ["Add the stars row by row.", "1 + 2 + 3 + 4."],
    solution: ["Row 1 prints 1 star, row 2 prints 2, row 3 prints 3, row 4 prints 4.", "1 + 2 + 3 + 4 = 10."],
    source: "S16 p. 96"
  },
  {
    id: "lo-39", section: "loops", topic: "star patterns", type: "written", level: 2,
    prompt: "Write the pseudo-code for the inverted triangle: n rows, where row i prints n − i + 1 stars.",
    hints: ["The first row is the longest.", "For i from 1 to n, print n − i + 1 stars."],
    solution: ["Read n.", "For i from 1 to n, print n − i + 1 stars, then a newline.", "The star count drops by one on each row."],
    modelAnswer: "Read n\nFor i from 1 to n:\n    print (n - i + 1) stars\n    print a newline",
    modelLang: "text",
    rubric: ["Reads n.", "Outer loop from 1 to n.", "Star count is n − i + 1.", "Newline after each row."],
    source: "S16 p. 97"
  },
  {
    id: "lo-40", section: "loops", topic: "star patterns", type: "code", level: 3,
    prompt: "Write a Python function <code>inverted_pyramid(n)</code> that prints n rows: row i (1-based) has i − 1 leading spaces and 2(n − i) + 1 stars. Test <code>inverted_pyramid(3)</code>.",
    hints: ["Two inner loops per row: spaces, then stars.", "For row i, spaces = i − 1 and stars = 2(n − i) + 1."],
    solution: ["Loop i from 1 to n.", "Print i − 1 spaces.", "Print 2(n − i) + 1 stars.", "Print a newline; for n = 3 the rows have 5, 3 and 1 stars."],
    modelAnswer: "def inverted_pyramid(n):\n    for i in range(1, n + 1):\n        spaces = i - 1\n        stars = 2 * (n - i) + 1\n        print(\" \" * spaces + \"*\" * stars)\n\ninverted_pyramid(3)",
    modelLang: "python",
    rubric: ["Outer loop from 1 to n.", "Spaces = i − 1.", "Stars = 2(n − i) + 1.", "Prints each row on its own line."],
    source: "S16 p. 98"
  }
];
