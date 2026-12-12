/* Python track — chapter 1, second part: operators, strings, conditions, loops. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES["python-operators"] = [
  {
    id: "po-01", section: "python-operators", topic: "arithmetic", type: "mcq", level: 1,
    prompt: "What is the value of <code>7 // 2</code>?",
    options: ["3", "3.5", "4", "2"],
    answer: 0,
    why: [
      "Correct: <code>//</code> is floor division, so the decimal part is discarded.",
      "3.5 is the result of true division with <code>/</code>.",
      "Floor division rounds down to 3, not up to 4.",
      "The quotient is 3, not 2."
    ],
    hints: [
      "<code>//</code> is integer (floor) division.",
      "Compare with <code>7 / 2</code>, which gives 3.5."
    ],
    solution: [
      "<code>7 // 2</code> divides 7 by 2 and keeps the floor: 3.",
      "<code>7 / 2</code> would give 3.5; the double slash removes the decimal part."
    ],
    explanation: "// is floor division.",
    source: "Python · Ch. 1 bis, p. 2"
  },
  {
    id: "po-02", section: "python-operators", topic: "modulo", type: "short", level: 1,
    prompt: "What is the value of <code>7 % 2</code>?",
    accept: ["1", "one"],
    hints: [
      "<code>%</code> returns the remainder of the division.",
      "7 is odd, so the remainder after dividing by 2 is not zero."
    ],
    solution: [
      "7 = 3 × 2 + 1, so the remainder is 1.",
      "<code>7 % 2</code> is 1."
    ],
    source: "Python · Ch. 1 bis, p. 2"
  },
  {
    id: "po-03", section: "python-operators", topic: "power", type: "short", level: 1,
    prompt: "What is the value of <code>2 ** 5</code>?",
    accept: ["32", "thirty-two", "thirty two"],
    hints: [
      "<code>**</code> is the exponent operator.",
      "2 × 2 × 2 × 2 × 2."
    ],
    solution: [
      "<code>2 ** 5</code> means 2 to the power 5.",
      "2⁵ = 32."
    ],
    source: "Python · Ch. 1 bis, p. 2"
  },
  {
    id: "po-04", section: "python-operators", topic: "arithmetic", type: "mcq", level: 3,
    prompt: "What is the value of <code>-7 // 2</code> in Python?",
    options: ["−3", "−3.5", "−4", "3"],
    answer: 2,
    why: [
      "−3 truncates toward zero, but Python floors downward.",
      "−3.5 is the result of <code>-7 / 2</code>, not <code>//</code>.",
      "Correct: floor division moves to the lower integer, −4.",
      "The result is negative."
    ],
    hints: [
      "Floor division rounds toward minus infinity, not toward zero.",
      "The true quotient is −3.5; the floor of −3.5 is −4."
    ],
    solution: [
      "<code>-7 / 2</code> is −3.5.",
      "Floor division takes the greatest integer less than or equal to −3.5, which is −4.",
      "So <code>-7 // 2</code> is −4."
    ],
    explanation: "// floors toward minus infinity.",
    source: "Python · Ch. 1 bis, p. 2"
  },
  {
    id: "po-05", section: "python-operators", topic: "division", type: "short", level: 1,
    prompt: "What is the value of <code>7 / 2</code>?",
    accept: ["3.5", "3,5"],
    hints: [
      "A single slash is true division.",
      "The result keeps the decimal part."
    ],
    solution: [
      "<code>7 / 2</code> is 3.5.",
      "In Python 3, <code>/</code> always returns a float."
    ],
    source: "Python · Ch. 1 bis, p. 2"
  },
  {
    id: "po-06", section: "python-operators", topic: "assignment operators", type: "mcq", level: 1,
    prompt: "After <code>x = 10</code> and <code>x += 3</code>, what is <code>x</code>?",
    options: ["13", "3", "103", "It raises an error"],
    answer: 0,
    why: [
      "Correct: <code>x += 3</code> is equivalent to <code>x = x + 3</code>.",
      "The value is added to the current x, not stored alone.",
      "The values are added, not concatenated as text.",
      "The augmented assignment is valid Python."
    ],
    hints: [
      "<code>+=</code> means “add, then assign”.",
      "Rewrite it as <code>x = x + 3</code>."
    ],
    solution: [
      "<code>x += 3</code> evaluates <code>10 + 3</code> and stores 13 in <code>x</code>.",
      "The result is 13."
    ],
    explanation: "x += 3 is x = x + 3.",
    source: "Python · Ch. 1 bis, p. 3"
  },
  {
    id: "po-07", section: "python-operators", topic: "assignment operators", type: "short", level: 2,
    prompt: "What is the final value of <code>x</code>?",
    code: "x = 4\nx *= 2\nx -= 1",
    accept: ["7", "seven"],
    hints: [
      "<code>x *= 2</code> doubles x.",
      "Then <code>x -= 1</code> subtracts one."
    ],
    solution: [
      "<code>x = 4</code>, then <code>x *= 2</code> gives 8.",
      "<code>x -= 1</code> gives 7."
    ],
    source: "Python · Ch. 1 bis, p. 3"
  },
  {
    id: "po-08", section: "python-operators", topic: "comparison", type: "mcq", level: 1,
    prompt: "What is the type of the result of <code>10 > 5</code>?",
    options: ["<code>int</code>", "<code>float</code>", "<code>bool</code>", "<code>str</code>"],
    answer: 2,
    why: [
      "The comparison does not return 10 or 5.",
      "No decimal value is involved.",
      "Correct: comparisons return a boolean, here <code>True</code>.",
      "The result is not text."
    ],
    hints: [
      "Comparisons answer a yes/no question.",
      "The two possible results are <code>True</code> and <code>False</code>."
    ],
    solution: [
      "<code>10 > 5</code> is <code>True</code>.",
      "Its type is <code>bool</code>."
    ],
    explanation: "Comparisons return booleans.",
    source: "Python · Ch. 1 bis, p. 4"
  },
  {
    id: "po-09", section: "python-operators", topic: "comparison", type: "short", level: 1,
    prompt: "What is the value of <code>5 != 5</code>?",
    accept: ["false", "False", "0"],
    hints: [
      "<code>!=</code> means “not equal”.",
      "The two sides are equal, so the inequality is false."
    ],
    solution: [
      "<code>5 != 5</code> is <code>False</code>.",
      "The values are equal, so “not equal” does not hold."
    ],
    source: "Python · Ch. 1 bis, p. 4"
  },
  {
    id: "po-10", section: "python-operators", topic: "boolean logic", type: "short", level: 1,
    prompt: "What is the value of <code>not (3 > 2)</code>?",
    accept: ["false", "False", "0"],
    hints: [
      "First evaluate the comparison inside the parentheses.",
      "<code>not</code> flips the boolean."
    ],
    solution: [
      "<code>3 > 2</code> is <code>True</code>.",
      "<code>not True</code> is <code>False</code>."
    ],
    source: "Python · Ch. 1 bis, p. 5"
  },
  {
    id: "po-11", section: "python-operators", topic: "boolean logic", type: "mcq", level: 1,
    prompt: "Evaluate <code>True and False</code>: what is the result?",
    options: ["<code>True</code>", "<code>False</code>", "<code>0</code>", "An error"],
    answer: 1,
    why: [
      "<code>and</code> requires both sides to be true.",
      "Correct: one side is false, so the whole expression is false.",
      "The boolean result is printed as <code>False</code>, not 0.",
      "The expression is valid."
    ],
    hints: [
      "<code>and</code> is true only when both operands are true.",
      "One of the two values is false."
    ],
    solution: [
      "<code>True and False</code> is <code>False</code>.",
      "<code>and</code> returns true only if both operands are true."
    ],
    explanation: "and needs both sides true.",
    source: "Python · Ch. 1 bis, p. 5"
  },
  {
    id: "po-12", section: "python-operators", topic: "boolean logic", type: "short", level: 1,
    prompt: "What is <code>True or False</code>?",
    accept: ["true", "True", "1"],
    hints: [
      "<code>or</code> needs only one true operand.",
      "The first operand is already true."
    ],
    solution: [
      "<code>True or False</code> is <code>True</code>.",
      "<code>or</code> returns true when at least one side is true."
    ],
    source: "Python · Ch. 1 bis, p. 5"
  },
  {
    id: "po-13", section: "python-operators", topic: "precedence", type: "mcq", level: 2,
    prompt: "What is the value of <code>2 + 3 * 4</code>?",
    options: ["20", "14", "24", "9"],
    answer: 1,
    why: [
      "20 would come from <code>(2 + 3) * 4</code>.",
      "Correct: multiplication runs before addition, so 2 + 12 = 14.",
      "24 would come from <code>2 * 3 * 4</code>.",
      "9 ignores the multiplication order."
    ],
    hints: [
      "Multiplication has higher precedence than addition.",
      "Evaluate <code>3 * 4</code> first."
    ],
    solution: [
      "<code>3 * 4 = 12</code>.",
      "Then <code>2 + 12 = 14</code>."
    ],
    explanation: "* before +.",
    source: "Python · Ch. 1 bis, p. 2"
  },
  {
    id: "po-14", section: "python-operators", topic: "strings", type: "short", level: 1,
    prompt: "What is the value of <code>\"ab\" + \"cd\"</code>?",
    accept: ["abcd", "\"abcd\"", "'abcd'", "ab cd"],
    hints: [
      "<code>+</code> on two strings concatenates them.",
      "No space is inserted automatically."
    ],
    solution: [
      "The two strings are joined end to end.",
      "The result is <code>abcd</code>."
    ],
    source: "Python · Ch. 1 bis, p. 6"
  },
  {
    id: "po-15", section: "python-operators", topic: "strings", type: "short", level: 1,
    prompt: "What is the value of <code>\"ab\" * 3</code>?",
    accept: ["ababab", "\"ababab\"", "'ababab'"],
    hints: [
      "<code>*</code> repeats the string.",
      "The pattern is written three times."
    ],
    solution: [
      "The string <code>ab</code> is repeated three times.",
      "The result is <code>ababab</code>."
    ],
    source: "Python · Ch. 1 bis, p. 7"
  },
  {
    id: "po-16", section: "python-operators", topic: "strings", type: "mcq", level: 1,
    prompt: "What does <code>\"python\"[2]</code> return?",
    options: ["p", "y", "t", "h"],
    answer: 2,
    why: [
      "Index 0 is p.",
      "Index 1 is y.",
      "Correct: index 2 is t.",
      "Index 3 is h."
    ],
    hints: [
      "Indices start at 0.",
      "Count p=0, y=1, t=2."
    ],
    solution: [
      "Index 2 selects the third character.",
      "<code>\"python\"[2]</code> is <code>t</code>."
    ],
    explanation: "Strings are indexed from 0.",
    source: "Python · Ch. 1 bis, p. 8"
  },
  {
    id: "po-17", section: "python-operators", topic: "slicing", type: "short", level: 2,
    prompt: "What is the value of <code>\"python\"[1:4]</code>?",
    accept: ["yth", "\"yth\"", "'yth'"],
    hints: [
      "The start index is included; the stop index is excluded.",
      "Characters at indices 1, 2 and 3."
    ],
    solution: [
      "The slice starts at index 1 (y) and stops before index 4 (o).",
      "It contains y, t, h: <code>yth</code>."
    ],
    source: "Python · Ch. 1 bis, p. 8"
  },
  {
    id: "po-18", section: "python-operators", topic: "slicing", type: "short", level: 1,
    prompt: "What does <code>\"python\"[-1]</code> return?",
    accept: ["n", "\"n\"", "'n'"],
    hints: [
      "Negative indices count from the end.",
      "−1 is the last character."
    ],
    solution: [
      "Index −1 selects the last character.",
      "The last character of <code>python</code> is <code>n</code>."
    ],
    source: "Python · Ch. 1 bis, p. 9"
  },
  {
    id: "po-19", section: "python-operators", topic: "strings", type: "short", level: 1,
    prompt: "What is <code>len(\"python\")</code>?",
    accept: ["6", "six"],
    hints: [
      "<code>len</code> counts characters.",
      "p-y-t-h-o-n."
    ],
    solution: [
      "The string has six characters.",
      "<code>len(\"python\")</code> is 6."
    ],
    source: "Python · Ch. 1 bis, p. 10"
  },
  {
    id: "po-20", section: "python-operators", topic: "strings", type: "mcq", level: 2,
    prompt: "What does <code>\"a,b,c\".split(\",\")</code> return?",
    options: [
      "<code>['a', 'b', 'c']</code>",
      "<code>'abc'</code>",
      "<code>['a,b,c']</code>",
      "<code>('a', 'b', 'c')</code>"
    ],
    answer: 0,
    why: [
      "Correct: split cuts the string at each comma and returns a list.",
      "The commas are separators, not removed characters only.",
      "The separator is used to cut the string.",
      "split returns a list, not a tuple."
    ],
    hints: [
      "The argument is the separator.",
      "<code>split</code> returns a list of pieces."
    ],
    solution: [
      "The string is cut at every comma.",
      "The result is the list <code>['a', 'b', 'c']</code>."
    ],
    explanation: "split(separator) returns a list of pieces.",
    source: "Python · Ch. 1 bis, p. 10"
  },
  {
    id: "po-21", section: "python-operators", topic: "strings", type: "short", level: 1,
    prompt: "What is the value of <code>\"  hi  \".strip()</code>?",
    accept: ["hi", "\"hi\"", "'hi'"],
    hints: [
      "<code>strip</code> removes whitespace at both ends.",
      "The letters in the middle are untouched."
    ],
    solution: [
      "The leading and trailing spaces are removed.",
      "The result is <code>hi</code>."
    ],
    source: "Python · Ch. 1 bis, p. 11"
  },
  {
    id: "po-22", section: "python-operators", topic: "strings", type: "mcq", level: 2,
    prompt: "Which string method returns −1 when the searched text is absent?",
    options: ["<code>find()</code>", "<code>index()</code>", "Both", "Neither"],
    answer: 0,
    why: [
      "Correct: <code>find()</code> returns −1 when the substring is not found.",
      "<code>index()</code> raises <code>ValueError</code> instead.",
      "They differ precisely on the missing case.",
      "One of them handles the missing case without an error."
    ],
    hints: [
      "One method reports a missing substring; the other raises an exception.",
      "<code>find</code> is the tolerant one."
    ],
    solution: [
      "<code>find(x)</code> returns the index, or −1 if x is absent.",
      "<code>index(x)</code> returns the index, but raises <code>ValueError</code> if x is absent."
    ],
    explanation: "find returns -1; index raises.",
    source: "Python · Ch. 1 bis, p. 11"
  },
  {
    id: "po-23", section: "python-operators", topic: "conditions", type: "short", level: 1,
    prompt: "What does this grade program print?",
    code: "note = 8\nif note >= 10:\n    print(\"validé\")\nelif note >= 5:\n    print(\"rattrapage\")\nelse:\n    print(\"non validé\")",
    accept: ["rattrapage"],
    hints: [
      "The first condition is false because 8 < 10.",
      "The second condition asks whether the note is at least 5."
    ],
    solution: [
      "<code>note >= 10</code> is false.",
      "<code>note >= 5</code> is true, so the program prints <code>rattrapage</code>."
    ],
    source: "Python · Ch. 1 bis, p. 15"
  },
  {
    id: "po-24", section: "python-operators", topic: "for loop", type: "mcq", level: 1,
    prompt: "What sequence does <code>range(5)</code> produce?",
    options: ["1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "0, 1, 2, 3, 4, 5", "5"],
    answer: 1,
    why: [
      "range starts at 0 by default.",
      "Correct: five values, from 0 to 4.",
      "The stop value is excluded.",
      "range(5) produces five values, not the single value 5."
    ],
    hints: [
      "The start defaults to 0.",
      "The stop value is not included."
    ],
    solution: [
      "<code>range(5)</code> yields 0, 1, 2, 3, 4.",
      "The loop therefore runs five times."
    ],
    explanation: "range(n) = 0 … n−1.",
    source: "Python · Ch. 1 bis, p. 16"
  },
  {
    id: "po-25", section: "python-operators", topic: "for loop", type: "short", level: 2,
    prompt: "What sequence does <code>range(1, 10, 2)</code> produce?",
    accept: ["1, 3, 5, 7, 9", "1,3,5,7,9", "1 3 5 7 9", "13579"],
    hints: [
      "The start is 1, the stop is 10, the step is 2.",
      "The stop value is excluded."
    ],
    solution: [
      "Start at 1 and add 2 each time: 1, 3, 5, 7, 9.",
      "The next value would be 11, which is beyond the stop value 10."
    ],
    source: "Python · Ch. 1 bis, p. 17"
  },
  {
    id: "po-26", section: "python-operators", topic: "break", type: "short", level: 2,
    prompt: "What does this <code>break</code> loop print?",
    code: "for i in range(5):\n    if i == 2:\n        break\n    print(i)",
    accept: ["0 1", "0, 1", "01", "0 and 1", "0\n1"],
    hints: [
      "<code>break</code> leaves the loop immediately.",
      "The loop stops before printing 2."
    ],
    solution: [
      "i = 0 and i = 1 are printed.",
      "When i reaches 2, <code>break</code> exits the loop, so nothing else is printed."
    ],
    source: "Python · Ch. 1 bis, p. 20"
  },
  {
    id: "po-27", section: "python-operators", topic: "continue", type: "short", level: 2,
    prompt: "What does this <code>continue</code> loop print?",
    code: "for i in range(5):\n    if i == 2:\n        continue\n    print(i)",
    accept: ["0 1 3 4", "0, 1, 3, 4", "0,1,3,4", "0134", "0 1 3 4"],
    hints: [
      "<code>continue</code> skips the rest of the current turn only.",
      "Only the printing of 2 is skipped."
    ],
    solution: [
      "The loop still runs for every value from 0 to 4.",
      "When i = 2, <code>continue</code> skips the print, so the output is 0, 1, 3, 4."
    ],
    source: "Python · Ch. 1 bis, p. 20"
  },
  {
    id: "po-28", section: "python-operators", topic: "for loop", type: "code", level: 2,
    prompt: "Write a program that reads an integer <code>n</code> and prints the sum 1 + 2 + … + n using a <code>for</code> loop.",
    hints: [
      "Initialise an accumulator to 0 before the loop.",
      "Use <code>range(1, n + 1)</code> so that n is included."
    ],
    solution: [
      "Read n as an integer and set <code>total = 0</code>.",
      "For each i from 1 to n, add i to total.",
      "Print total after the loop."
    ],
    modelAnswer: "n = int(input(\"n : \"))\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)",
    modelLang: "python",
    rubric: [
      "The accumulator is initialised to 0 before the loop.",
      "The range includes n, for example <code>range(1, n + 1)</code>.",
      "The sum is updated inside the loop and printed afterwards."
    ],
    source: "Python · Ch. 1 bis, p. 17"
  },
  {
    id: "po-29", section: "python-operators", topic: "conditions", type: "code", level: 1,
    prompt: "Write a program that reads an integer and prints <code>pair</code> if it is even, <code>impair</code> otherwise.",
    hints: [
      "A number is even when <code>n % 2 == 0</code>.",
      "Use <code>if … else …</code>."
    ],
    solution: [
      "Read the integer.",
      "Test the remainder by 2.",
      "Print the matching word."
    ],
    modelAnswer: "n = int(input(\"n : \"))\nif n % 2 == 0:\n    print(\"pair\")\nelse:\n    print(\"impair\")",
    modelLang: "python",
    rubric: [
      "The input is converted to an integer.",
      "The test uses the remainder <code>n % 2</code>.",
      "Both branches print the correct word."
    ],
    source: "Python · Ch. 1 bis, p. 14"
  },
  {
    id: "po-30", section: "python-operators", topic: "break", type: "written", level: 2,
    prompt: "Explain the difference between <code>break</code> and <code>continue</code> inside a loop.",
    hints: [
      "One leaves the loop; the other only skips the current turn.",
      "After <code>continue</code>, the next iteration still runs."
    ],
    solution: [
      "<code>break</code> exits the loop immediately; execution resumes after the loop.",
      "<code>continue</code> skips the rest of the current iteration and jumps to the next one.",
      "The loop keeps running after <code>continue</code>, but stops after <code>break</code>."
    ],
    modelAnswer: "break ends the loop immediately: the remaining instructions of the current turn are skipped and execution continues after the loop. continue only skips the rest of the current turn; the loop then moves to its next iteration. With break the loop is finished; with continue it keeps going.",
    modelLang: "text",
    rubric: [
      "<code>break</code> is described as leaving the whole loop.",
      "<code>continue</code> is described as skipping only the current iteration.",
      "The explanation states what happens to the following iterations."
    ],
    source: "Python · Ch. 1 bis, p. 20"
  }
];
