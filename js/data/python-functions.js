/* Python track — chapter 3: functions. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES["python-functions"] = [
  {
    id: "pf-01", section: "python-functions", topic: "definition", type: "mcq", level: 1,
    prompt: "Which keyword defines a function in Python?",
    options: ["<code>def</code>", "<code>function</code>", "<code>fun</code>", "<code>lambda</code>"],
    answer: 0,
    why: [
      "Correct: <code>def</code> starts a function definition.",
      "<code>function</code> is not a Python keyword.",
      "<code>fun</code> is not a Python keyword.",
      "<code>lambda</code> creates an anonymous function, but the chapter's named definitions use <code>def</code>."
    ],
    hints: [
      "The deck's declaration line starts with a three-letter keyword.",
      "It is followed by the function name and parentheses."
    ],
    solution: [
      "<code>def nom_fonction(paramètres):</code> defines a function.",
      "The body is indented below the colon."
    ],
    explanation: "def defines a named function.",
    source: "Python · Ch. 3, p. 4"
  },
  {
    id: "pf-02", section: "python-functions", topic: "return", type: "short", level: 1,
    prompt: "Which keyword sends a value back from a function?",
    accept: ["return", "the return keyword", "return()"],
    hints: [
      "It is the same word used in the deck's declaration template.",
      "The value follows the keyword."
    ],
    solution: [
      "<code>return</code> ends the function and sends the value to the caller.",
      "A function may return several values separated by commas."
    ],
    source: "Python · Ch. 3, p. 4"
  },
  {
    id: "pf-03", section: "python-functions", topic: "return", type: "mcq", level: 1,
    prompt: "What does a function return when it contains no <code>return</code>?",
    options: ["0", "<code>None</code>", "<code>False</code>", "It raises an error"],
    answer: 1,
    why: [
      "Python does not default to 0.",
      "Correct: the implicit return value is <code>None</code>.",
      "The absence of a return value is not a boolean.",
      "A function without return is valid."
    ],
    hints: [
      "Python has a special value meaning “no value”.",
      "A procedure is a function that returns no result."
    ],
    solution: [
      "Execution reaches the end of the body without a <code>return</code>.",
      "The call evaluates to <code>None</code>."
    ],
    explanation: "No return → None.",
    source: "Python · Ch. 3, p. 3"
  },
  {
    id: "pf-04", section: "python-functions", topic: "procedure", type: "mcq", level: 2,
    prompt: "What is a procedure, in the chapter's vocabulary?",
    options: [
      "A function that returns no result",
      "A function with more than one parameter",
      "A function defined inside another function",
      "A variable stored in a dictionary"
    ],
    answer: 0,
    why: [
      "Correct: the deck defines a procedure as a function that returns no result.",
      "The number of parameters does not define a procedure.",
      "Nested definitions are a different concept.",
      "That is a function reference, not a procedure."
    ],
    hints: [
      "The difference lies in the result, not in the parameters.",
      "A procedure performs an action, such as printing."
    ],
    solution: [
      "A procedure is a function that performs an action without returning a value.",
      "In Python it returns <code>None</code>."
    ],
    explanation: "Procedure = no returned result.",
    source: "Python · Ch. 3, p. 3"
  },
  {
    id: "pf-05", section: "python-functions", topic: "call", type: "short", level: 1,
    prompt: "What does <code>Carre(3)</code> print?",
    code: "def Carre(x):\n    z = x ** 2\n    return z\n\nprint(Carre(3))",
    accept: ["9", "nine"],
    hints: [
      "The argument 3 is bound to x.",
      "<code>x ** 2</code> is 3 squared."
    ],
    solution: [
      "<code>Carre(3)</code> computes 3² = 9.",
      "The returned value is printed."
    ],
    source: "Python · Ch. 3, p. 5"
  },
  {
    id: "pf-06", section: "python-functions", topic: "multiple returns", type: "mcq", level: 2,
    prompt: "When a function returns several values separated by commas, what type does the caller receive?",
    options: ["A list", "A tuple", "A dictionary", "A set"],
    answer: 1,
    why: [
      "The values are not wrapped in square brackets.",
      "Correct: multiple return values are packed into a tuple.",
      "No keys are involved.",
      "The result preserves order and duplicates, unlike a set."
    ],
    hints: [
      "The values come back as one object.",
      "The same type used by multiple assignment."
    ],
    solution: [
      "<code>return a, b</code> returns the tuple <code>(a, b)</code>.",
      "The caller can unpack it: <code>q, r = division(a, b)</code>."
    ],
    explanation: "Multiple returns → tuple.",
    source: "Python · Ch. 3, p. 7"
  },
  {
    id: "pf-07", section: "python-functions", topic: "multiple returns", type: "short", level: 2,
    prompt: "With <code>def division(a, b): return a // b, a % b</code>, what quotient does <code>division(5784, 654)</code> return?",
    accept: ["8", "eight"],
    hints: [
      "The quotient is the first returned value.",
      "654 × 8 = 5232, and 654 × 9 is larger than 5784."
    ],
    solution: [
      "<code>5784 // 654</code> is 8.",
      "The remainder is <code>5784 − 5232 = 552</code>; the function returns <code>(8, 552)</code>."
    ],
    source: "Python · Ch. 3, p. 7"
  },
  {
    id: "pf-08", section: "python-functions", topic: "default parameters", type: "mcq", level: 2,
    prompt: "With <code>def division(x, y=1): return x / y</code>, what does <code>division(10)</code> return?",
    options: ["10.0", "1", "An error", "10"],
    answer: 0,
    why: [
      "Correct: y takes its default value 1, and <code>/</code> returns a float.",
      "1 is the default of y, not the result.",
      "The call is valid because y has a default.",
      "The result of <code>/</code> is a float, 10.0."
    ],
    hints: [
      "The omitted argument uses its default value.",
      "<code>10 / 1</code> uses true division."
    ],
    solution: [
      "<code>y</code> defaults to 1, so the call computes <code>10 / 1</code>.",
      "True division returns 10.0."
    ],
    explanation: "Default y=1; / gives a float.",
    source: "Python · Ch. 3, p. 9"
  },
  {
    id: "pf-09", section: "python-functions", topic: "named arguments", type: "mcq", level: 2,
    prompt: "With <code>def plus_fois(a=0, b=0, c=0): return (a + b) * c</code>, what does <code>plus_fois(c=5, b=3)</code> return?",
    options: ["0", "15", "8", "An error"],
    answer: 1,
    why: [
      "a and b are not both zero after the named arguments are applied.",
      "Correct: a=0, b=3, c=5, so (0 + 3) × 5 = 15.",
      "8 would come from a different expression.",
      "Named arguments may be passed out of order."
    ],
    hints: [
      "The named arguments fill b and c; a keeps its default 0.",
      "Compute <code>(a + b) * c</code> with a=0, b=3, c=5."
    ],
    solution: [
      "The call sets b = 3 and c = 5; a remains 0.",
      "<code>(0 + 3) * 5 = 15</code>."
    ],
    explanation: "Named arguments fill by name.",
    source: "Python · Ch. 3, p. 10–11"
  },
  {
    id: "pf-10", section: "python-functions", topic: "named arguments", type: "mcq", level: 2,
    prompt: "When an call mixes positional and named arguments, which rule applies?",
    options: [
      "Named arguments must come first",
      "Positional arguments must come first",
      "The order does not matter at all",
      "Mixing them is forbidden"
    ],
    answer: 1,
    why: [
      "Named arguments come after the positional ones.",
      "Correct: all positional arguments are written before the named ones.",
      "The order matters when both kinds are used.",
      "Mixing is allowed, with the positional part first."
    ],
    hints: [
      "Python needs to know which values fill the first parameters.",
      "The named part comes after the unnamed part."
    ],
    solution: [
      "Positional arguments fill parameters from left to right.",
      "Named arguments follow them: <code>plus_fois(2, c=5, b=3)</code>."
    ],
    explanation: "Positional first, then named.",
    source: "Python · Ch. 3, p. 12"
  },
  {
    id: "pf-11", section: "python-functions", topic: "args", type: "mcq", level: 2,
    prompt: "What does <code>*args</code> collect inside a function?",
    options: ["A list of the extra positional arguments", "A tuple of the extra positional arguments", "A dictionary of the named arguments", "The first argument only"],
    answer: 1,
    why: [
      "The collected values are not a list.",
      "Correct: <code>*args</code> packs the remaining positional arguments into a tuple.",
      "Named arguments are collected by <code>**kwargs</code>.",
      "It collects all the extra positional values, not just the first."
    ],
    hints: [
      "The same type produced by multiple return values.",
      "<code>**kwargs</code> handles the named ones."
    ],
    solution: [
      "<code>def somme(x, *autres)</code> binds the first positional argument to x.",
      "The rest are packed into the tuple <code>autres</code>."
    ],
    explanation: "*args → tuple of positionals.",
    source: "Python · Ch. 3, p. 13"
  },
  {
    id: "pf-12", section: "python-functions", topic: "args", type: "short", level: 2,
    prompt: "What does <code>somme(10, 2, 5)</code> return?",
    code: "def somme(x, *autres):\n    for elt in autres:\n        x += elt\n    return x",
    accept: ["17", "seventeen"],
    hints: [
      "x starts at 10; the tuple <code>autres</code> is (2, 5).",
      "Add each element of the tuple to x."
    ],
    solution: [
      "x = 10, autres = (2, 5).",
      "10 + 2 = 12, then 12 + 5 = 17."
    ],
    source: "Python · Ch. 3, p. 14"
  },
  {
    id: "pf-13", section: "python-functions", topic: "unpacking", type: "short", level: 2,
    prompt: "With <code>def produit(a, b, c): return a * b * c</code>, what does <code>produit(*[1, 3, 5])</code> return?",
    accept: ["15", "fifteen"],
    hints: [
      "<code>*</code> in the call unpacks the list into three arguments.",
      "Compute 1 × 3 × 5."
    ],
    solution: [
      "The list is unpacked as a=1, b=3, c=5.",
      "The product is 15."
    ],
    source: "Python · Ch. 3, p. 15"
  },
  {
    id: "pf-14", section: "python-functions", topic: "keyword-only", type: "mcq", level: 3,
    prompt: "What does a bare <code>*</code> in <code>def somme(*, a, b)</code> force?",
    options: [
      "The parameters a and b must be passed by name",
      "The parameters a and b must be passed positionally",
      "The function accepts no arguments",
      "The function returns a tuple"
    ],
    answer: 0,
    why: [
      "Correct: everything after the bare <code>*</code> is keyword-only.",
      "The opposite: positional calls are rejected.",
      "The function accepts a and b, but only by name.",
      "The return type is independent of the signature."
    ],
    hints: [
      "The bare <code>*</code> is not followed by a parameter name.",
      "<code>somme(2, 3)</code> raises an error; <code>somme(a=2, b=3)</code> works."
    ],
    solution: [
      "A bare <code>*</code> marks the end of positional parameters.",
      "<code>a</code> and <code>b</code> can only be supplied as named arguments."
    ],
    explanation: "Bare * → keyword-only parameters.",
    source: "Python · Ch. 3, p. 16"
  },
  {
    id: "pf-15", section: "python-functions", topic: "kwargs", type: "mcq", level: 2,
    prompt: "What does <code>**kwargs</code> collect inside a function?",
    options: ["A tuple of positional arguments", "A list of names", "A dictionary of named arguments", "A set of values"],
    answer: 2,
    why: [
      "Positional arguments are collected by <code>*args</code>.",
      "It collects key/value pairs, not a list of names.",
      "Correct: <code>**kwargs</code> packs the named arguments into a dictionary.",
      "The result is a dictionary."
    ],
    hints: [
      "Each named argument has a name and a value.",
      "That pair is exactly a dictionary entry."
    ],
    solution: [
      "<code>**kwargs</code> receives the extra named arguments as a dictionary.",
      "Iterate with <code>kwargs.items()</code> to see each name and value."
    ],
    explanation: "**kwargs → dict.",
    source: "Python · Ch. 3, p. 17"
  },
  {
    id: "pf-16", section: "python-functions", topic: "kwargs", type: "short", level: 3,
    prompt: "What does this call print?",
    code: "def dire_bonjour(**kwargs):\n    for key, value in kwargs.items():\n        print(key, value, end=\" \")\n\ndire_bonjour(nom=\"serhane\", prenom=\"khadija\")",
    accept: ["nom serhane prenom khadija", "nom serhane prenom khadija ", "nom serhane prenom khadija"],
    hints: [
      "<code>kwargs</code> is <code>{\"nom\": \"serhane\", \"prenom\": \"khadija\"}</code>.",
      "<code>items()</code> yields each key with its value; <code>end=\" \"</code> keeps them on one line."
    ],
    solution: [
      "The loop visits <code>(\"nom\", \"serhane\")</code>, then <code>(\"prenom\", \"khadija\")</code>.",
      "Each pair is printed as key, space, value, space: <code>nom serhane prenom khadija</code>."
    ],
    source: "Python · Ch. 3, p. 17"
  },
  {
    id: "pf-17", section: "python-functions", topic: "pass by value", type: "mcq", level: 2,
    prompt: "A function receives an integer and rebinds its parameter. What happens to the caller's variable?",
    options: [
      "It keeps its original value",
      "It receives the new value",
      "It becomes <code>None</code>",
      "It raises an error"
    ],
    answer: 0,
    why: [
      "Correct: the parameter is a local copy of the value; rebinding it does not touch the caller.",
      "The new binding exists only inside the function.",
      "The caller's variable is unchanged.",
      "No error occurs."
    ],
    hints: [
      "The deck calls this <em>passage par valeur</em>.",
      "An integer is immutable; the function modifies a copy."
    ],
    solution: [
      "The function receives the value, not the caller's variable.",
      "Rebinding the parameter changes only the local name, so the caller's variable keeps its value."
    ],
    explanation: "Pass by value: the caller keeps its value.",
    source: "Python · Ch. 3, p. 21–22"
  },
  {
    id: "pf-18", section: "python-functions", topic: "pass by value", type: "short", level: 2,
    prompt: "What does this pass-by-value program print?",
    code: "def ajoute(a):\n    a = a + 1\n    return a\n\nb = 5\najoute(b)\nprint(b)",
    accept: ["5", "five"],
    hints: [
      "The function returns 6, but the return value is not stored.",
      "The parameter <code>a</code> is a local copy."
    ],
    solution: [
      "<code>ajoute(b)</code> returns 6 but does not modify b.",
      "The program prints 5."
    ],
    source: "Python · Ch. 3, p. 21"
  },
  {
    id: "pf-19", section: "python-functions", topic: "callback", type: "mcq", level: 2,
    prompt: "What is a callback?",
    options: [
      "A function passed as an argument to another function",
      "A function that calls itself",
      "A variable declared with <code>global</code>",
      "A function that returns nothing"
    ],
    answer: 0,
    why: [
      "Correct: the receiving function calls it back later.",
      "A function calling itself is recursion.",
      "<code>global</code> concerns scope, not callbacks.",
      "That is a procedure."
    ],
    hints: [
      "The function is used as a value in the argument list.",
      "The deck passes <code>somme</code> and <code>produit</code> to <code>operation</code>."
    ],
    solution: [
      "A callback is a function passed as a parameter.",
      "The outer function calls it, possibly choosing among several behaviours."
    ],
    explanation: "Callback = function passed as an argument.",
    source: "Python · Ch. 3, p. 23"
  },
  {
    id: "pf-20", section: "python-functions", topic: "callback", type: "short", level: 2,
    prompt: "What does <code>operation(3, 5, somme)</code> print?",
    code: "def somme(a, b):\n    return a + b\n\ndef operation(a, b, fonction):\n    print(fonction(a, b))",
    accept: ["8", "eight"],
    hints: [
      "The third argument is the function <code>somme</code>.",
      "<code>operation</code> calls <code>fonction(a, b)</code>, so it computes 3 + 5."
    ],
    solution: [
      "The callback <code>somme</code> is called with 3 and 5.",
      "It returns 8, which is printed."
    ],
    source: "Python · Ch. 3, p. 24"
  },
  {
    id: "pf-21", section: "python-functions", topic: "function references", type: "mcq", level: 2,
    prompt: "With <code>operation = {\"add\": somme, \"mul\": produit}</code>, what does <code>operation[\"mul\"](4, 5)</code> return?",
    options: ["9", "20", "45", "An error"],
    answer: 1,
    why: [
      "9 is the sum, selected by <code>\"add\"</code>.",
      "Correct: the key selects <code>produit</code>, and 4 × 5 = 20.",
      "The values are multiplied, not concatenated.",
      "The call is valid: a dictionary can store functions."
    ],
    hints: [
      "The key <code>\"mul\"</code> maps to the multiplication function.",
      "Then the selected function is called with 4 and 5."
    ],
    solution: [
      "<code>operation[\"mul\"]</code> evaluates to the function <code>produit</code>.",
      "<code>produit(4, 5)</code> returns 20."
    ],
    explanation: "Dict of functions, called by key.",
    source: "Python · Ch. 3, p. 26"
  },
  {
    id: "pf-22", section: "python-functions", topic: "scope", type: "mcq", level: 2,
    prompt: "What happens when <code>print(x)</code> is executed outside a function after <code>x</code> was assigned only inside that function?",
    options: [
      "It prints the local value",
      "It raises <code>NameError</code>",
      "It prints <code>None</code>",
      "It creates a global x"
    ],
    answer: 1,
    why: [
      "The local value is not visible outside the function.",
      "Correct: the name does not exist in the global scope.",
      "The name is undefined, not None.",
      "Reading a name does not create it."
    ],
    hints: [
      "A variable created inside a function is local.",
      "Local names disappear when the call ends."
    ],
    solution: [
      "The assignment created a local variable inside the function.",
      "Outside the function the name is unknown, so Python raises <code>NameError</code>."
    ],
    explanation: "Local variables are not visible outside.",
    source: "Python · Ch. 3, p. 30"
  },
  {
    id: "pf-23", section: "python-functions", topic: "global", type: "mcq", level: 3,
    prompt: "What does the <code>global x</code> statement inside a function do?",
    options: [
      "It creates a new local variable x",
      "It makes assignments to x affect the module-level x",
      "It deletes the global x",
      "It copies x into the function"
    ],
    answer: 1,
    why: [
      "The statement does the opposite: it avoids creating a local name.",
      "Correct: the function then reads and writes the global binding.",
      "It does not delete anything.",
      "It aliases the global name; no copy is made."
    ],
    hints: [
      "Without it, assigning to x inside the function creates a local x.",
      "With it, the assignment is visible after the call."
    ],
    solution: [
      "<code>global x</code> tells Python that x refers to the module-level variable.",
      "Assignments inside the function then modify the global value."
    ],
    explanation: "global exposes the module-level binding.",
    source: "Python · Ch. 3, p. 32"
  },
  {
    id: "pf-24", section: "python-functions", topic: "recursion", type: "short", level: 2,
    prompt: "What does <code>factorielle(5)</code> return?",
    code: "def factorielle(n):\n    if n == 0 or n == 1:\n        return 1\n    return n * factorielle(n - 1)",
    accept: ["120", "one hundred twenty", "one hundred and twenty"],
    hints: [
      "The recursive case is <code>n * factorielle(n - 1)</code>.",
      "5! = 5 × 4 × 3 × 2 × 1."
    ],
    solution: [
      "The base case returns 1 for 0 and 1.",
      "The recursion computes 5 × 4 × 3 × 2 × 1 = 120."
    ],
    source: "Python · Ch. 3, p. 34"
  },
  {
    id: "pf-25", section: "python-functions", topic: "factorial", type: "code", level: 2,
    prompt: "Write a function <code>factorielle(n)</code> that returns n! using a loop.",
    hints: [
      "Initialise the result to 1, not 0.",
      "Multiply by every integer from 2 to n."
    ],
    solution: [
      "Start <code>result = 1</code>.",
      "Loop over <code>range(2, n + 1)</code> and multiply.",
      "Return the result; the loop is empty for n = 0 or 1, which correctly returns 1."
    ],
    modelAnswer: "def factorielle(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result",
    modelLang: "python",
    rubric: [
      "The accumulator starts at 1.",
      "The loop covers every integer from 2 to n inclusive.",
      "The function returns the accumulated product."
    ],
    source: "Python · Ch. 3, p. 33"
  },
  {
    id: "pf-26", section: "python-functions", topic: "multiple returns", type: "code", level: 3,
    prompt: "Write a function <code>pairs_et_impairs(liste)</code> that returns how many even numbers and how many odd numbers the list contains.",
    hints: [
      "Use two counters, both starting at 0.",
      "Test <code>elt % 2 == 0</code> for even numbers.",
      "Return the two counters separated by a comma."
    ],
    solution: [
      "Initialise <code>pairs</code> and <code>impairs</code> to 0.",
      "For each element, increment the counter selected by the remainder test.",
      "Return <code>pairs, impairs</code>; the caller receives a tuple."
    ],
    modelAnswer: "def pairs_et_impairs(liste):\n    pairs = 0\n    impairs = 0\n    for elt in liste:\n        if elt % 2 == 0:\n            pairs += 1\n        else:\n            impairs += 1\n    return pairs, impairs",
    modelLang: "python",
    rubric: [
      "Two counters are initialised to 0.",
      "The parity test uses <code>elt % 2 == 0</code>.",
      "Both counters are incremented in the correct branches.",
      "Both values are returned together."
    ],
    source: "Python · Ch. 3, p. 8"
  },
  {
    id: "pf-27", section: "python-functions", topic: "pass by value", type: "written", level: 3,
    prompt: "Explain, with the <code>ajoute</code> example, why modifying a parameter inside a function does not change the caller's variable.",
    hints: [
      "The function receives the value, not the caller's variable.",
      "An integer is immutable; rebinding the local name creates a new binding."
    ],
    solution: [
      "The call copies the value of the argument into the parameter.",
      "The function rebinds its local parameter, which does not affect the caller's name.",
      "Integers are immutable, so no shared object can be modified in place."
    ],
    modelAnswer: "When ajoute(b) is called, the value 5 is copied into the parameter a. Inside the function, a = a + 1 rebinds the local name a to 6; it does not touch the caller's variable b. Since integers are immutable, there is no shared object to modify in place. When the call returns, b still holds 5.",
    modelLang: "text",
    rubric: [
      "The argument is described as passed by value (a copy of the value).",
      "Rebinding the parameter is distinguished from modifying the caller's variable.",
      "The role of integer immutability is mentioned.",
      "The conclusion for the example is correct: b remains 5."
    ],
    source: "Python · Ch. 3, p. 21–22"
  }
];
