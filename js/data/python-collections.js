/* Python track — chapter 2: lists, tuples, dictionaries and sets. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES["python-collections"] = [
  {
    id: "pc-01", section: "python-collections", topic: "lists", type: "mcq", level: 1,
    prompt: "Which description matches a Python list?",
    options: [
      "An ordered, mutable collection written with square brackets",
      "An unordered collection of unique values",
      "An immutable sequence written with parentheses",
      "A collection of key/value pairs"
    ],
    answer: 0,
    why: [
      "Correct: a list keeps order and its elements can be changed.",
      "That describes a set.",
      "That describes a tuple.",
      "That describes a dictionary."
    ],
    hints: [
      "The deck writes lists with <code>[ ]</code>.",
      "Lists are ordered and modifiable."
    ],
    solution: [
      "A list is an ordered sequence of objects, written between square brackets.",
      "Its elements can be replaced, added or removed."
    ],
    explanation: "List = ordered + mutable + [ ].",
    source: "Python · Ch. 2, p. 6"
  },
  {
    id: "pc-02", section: "python-collections", topic: "indexing", type: "short", level: 1,
    prompt: "What does <code>L[2]</code> return when <code>L = [10, 20, 30, 40]</code>?",
    accept: ["30", "thirty"],
    hints: [
      "Indices start at 0.",
      "L[0] is 10, L[1] is 20."
    ],
    solution: [
      "Index 2 is the third element.",
      "<code>L[2]</code> is 30."
    ],
    source: "Python · Ch. 2, p. 9"
  },
  {
    id: "pc-03", section: "python-collections", topic: "indexing", type: "short", level: 1,
    prompt: "What does <code>L[-1]</code> return when <code>L = [10, 20, 30, 40]</code>?",
    accept: ["40", "forty"],
    hints: [
      "Negative indices count from the end.",
      "−1 is the last element."
    ],
    solution: [
      "Index −1 selects the last element.",
      "<code>L[-1]</code> is 40."
    ],
    source: "Python · Ch. 2, p. 10"
  },
  {
    id: "pc-04", section: "python-collections", topic: "bounds", type: "mcq", level: 1,
    prompt: "What happens when <code>L[4]</code> is read on <code>L = [10, 20, 30, 40]</code>?",
    options: ["It returns 40", "It returns <code>None</code>", "It raises <code>IndexError</code>", "It returns 0"],
    answer: 2,
    why: [
      "40 is at index 3, not 4.",
      "Python does not return None for an out-of-range index.",
      "Correct: the valid indices are 0 to 3.",
      "An out-of-range access is an error, not a zero."
    ],
    hints: [
      "The list has four elements.",
      "The last valid index is 3."
    ],
    solution: [
      "The indices of a four-element list are 0, 1, 2 and 3.",
      "Index 4 is outside the list, so Python raises <code>IndexError: list index out of range</code>."
    ],
    explanation: "Out-of-range indexing raises IndexError.",
    source: "Python · Ch. 2, p. 9"
  },
  {
    id: "pc-05", section: "python-collections", topic: "slicing", type: "short", level: 2,
    prompt: "What does <code>L[1:3]</code> return when <code>L = [10, 20, 30, 40]</code>?",
    accept: ["[20, 30]", "[20,30]", "20, 30", "20,30"],
    hints: [
      "The start index is included; the stop index is excluded.",
      "The slice keeps indices 1 and 2."
    ],
    solution: [
      "The slice starts at index 1 (20) and stops before index 3 (40).",
      "It returns <code>[20, 30]</code>."
    ],
    source: "Python · Ch. 2, p. 14"
  },
  {
    id: "pc-06", section: "python-collections", topic: "slicing", type: "short", level: 2,
    prompt: "What does <code>L[::2]</code> return when <code>L = [10, 20, 30, 40]</code>?",
    accept: ["[10, 30]", "[10,30]", "10, 30", "10,30"],
    hints: [
      "The third value in a slice is the step.",
      "Keep one element out of every two, starting at index 0."
    ],
    solution: [
      "The slice starts at the beginning, goes to the end, and takes every second element.",
      "It returns <code>[10, 30]</code>."
    ],
    source: "Python · Ch. 2, p. 14"
  },
  {
    id: "pc-07", section: "python-collections", topic: "slicing", type: "short", level: 2,
    prompt: "What does <code>L[::-1]</code> return when <code>L = [10, 20, 30, 40]</code>?",
    accept: ["[40, 30, 20, 10]", "[40,30,20,10]", "40, 30, 20, 10", "40,30,20,10"],
    hints: [
      "A step of −1 walks from the end to the beginning.",
      "The result is the reversed list."
    ],
    solution: [
      "The negative step reverses the direction of the walk.",
      "The result is <code>[40, 30, 20, 10]</code>."
    ],
    source: "Python · Ch. 2, p. 14"
  },
  {
    id: "pc-08", section: "python-collections", topic: "membership", type: "short", level: 1,
    prompt: "What does <code>2 in [1, 2, 3]</code> return?",
    accept: ["true", "True", "1"],
    hints: [
      "<code>in</code> tests membership.",
      "2 is one of the elements."
    ],
    solution: [
      "The value 2 is present in the list.",
      "<code>2 in [1, 2, 3]</code> returns <code>True</code>."
    ],
    source: "Python · Ch. 2, p. 13"
  },
  {
    id: "pc-09", section: "python-collections", topic: "list methods", type: "mcq", level: 1,
    prompt: "What is the difference between <code>append(x)</code> and <code>insert(i, x)</code>?",
    options: [
      "<code>append</code> adds at the end; <code>insert</code> adds at position i",
      "<code>append</code> adds at position i; <code>insert</code> adds at the end",
      "Both add at the end",
      "<code>append</code> removes x; <code>insert</code> adds x"
    ],
    answer: 0,
    why: [
      "Correct: append always extends the end, insert places the value at an index.",
      "The roles are reversed.",
      "Only append adds at the end.",
      "append does not remove anything."
    ],
    hints: [
      "<code>insert</code> takes an index as its first argument.",
      "<code>append</code> takes only the value."
    ],
    solution: [
      "<code>L.append(x)</code> adds x after the last element.",
      "<code>L.insert(i, x)</code> inserts x at index i, shifting the following elements."
    ],
    explanation: "append = end; insert = at index.",
    source: "Python · Ch. 2, p. 17–18"
  },
  {
    id: "pc-10", section: "python-collections", topic: "list methods", type: "short", level: 1,
    prompt: "What is <code>L</code> after the append?",
    code: "L = [1, 2]\nL.append(3)",
    accept: ["[1, 2, 3]", "[1,2,3]", "1, 2, 3", "1,2,3"],
    hints: [
      "<code>append</code> adds one element at the end.",
      "The existing order is unchanged."
    ],
    solution: [
      "3 is added after 2.",
      "The list becomes <code>[1, 2, 3]</code>."
    ],
    source: "Python · Ch. 2, p. 17"
  },
  {
    id: "pc-11", section: "python-collections", topic: "list methods", type: "short", level: 2,
    prompt: "What is <code>L</code> after the insertion?",
    code: "L = [1, 2, 3]\nL.insert(1, 9)",
    accept: ["[1, 9, 2, 3]", "[1,9,2,3]", "1, 9, 2, 3", "1,9,2,3"],
    hints: [
      "<code>insert(1, 9)</code> places 9 at index 1.",
      "The old element at index 1 moves to the right."
    ],
    solution: [
      "9 is inserted before the current element at index 1.",
      "The list becomes <code>[1, 9, 2, 3]</code>."
    ],
    source: "Python · Ch. 2, p. 18"
  },
  {
    id: "pc-12", section: "python-collections", topic: "list methods", type: "mcq", level: 2,
    prompt: "What is the difference between <code>remove(x)</code> and <code>pop(i)</code>?",
    options: [
      "<code>remove</code> deletes the first occurrence of a value; <code>pop</code> deletes by index and returns the value",
      "<code>remove</code> deletes by index; <code>pop</code> deletes by value",
      "Both delete by value",
      "<code>remove</code> returns the deleted value; <code>pop</code> returns nothing"
    ],
    answer: 0,
    why: [
      "Correct: remove searches by value, pop works by index.",
      "The roles are reversed.",
      "Only remove searches by value.",
      "pop returns the removed element; remove does not."
    ],
    hints: [
      "One method receives a value, the other an index.",
      "<code>pop(2)</code> removes the element at index 2."
    ],
    solution: [
      "<code>L.remove(x)</code> removes the first element equal to x.",
      "<code>L.pop(i)</code> removes and returns the element at index i."
    ],
    explanation: "remove by value; pop by index.",
    source: "Python · Ch. 2, p. 19–20"
  },
  {
    id: "pc-13", section: "python-collections", topic: "list methods", type: "short", level: 2,
    prompt: "What is the value of <code>x</code>?",
    code: "L = [10, 20, 30]\nx = L.pop(1)",
    accept: ["20", "twenty"],
    hints: [
      "<code>pop(1)</code> removes the element at index 1.",
      "The removed value is returned."
    ],
    solution: [
      "Index 1 holds 20.",
      "<code>pop(1)</code> removes it and returns 20."
    ],
    source: "Python · Ch. 2, p. 20"
  },
  {
    id: "pc-14", section: "python-collections", topic: "list methods", type: "mcq", level: 1,
    prompt: "What does <code>[3, 1, 2].sort(reverse=True)</code> produce?",
    options: [
      "<code>[3, 2, 1]</code>",
      "<code>[1, 2, 3]</code>",
      "<code>[2, 1, 3]</code>",
      "An error"
    ],
    answer: 0,
    why: [
      "Correct: the list is sorted in descending order.",
      "That is the ascending order.",
      "That is the original order with the last two swapped, not a sort.",
      "The call is valid."
    ],
    hints: [
      "<code>reverse=True</code> flips the sort order.",
      "The largest value comes first."
    ],
    solution: [
      "The list is sorted from largest to smallest.",
      "The result is <code>[3, 2, 1]</code>."
    ],
    explanation: "sort(reverse=True) sorts descending.",
    source: "Python · Ch. 2, p. 22"
  },
  {
    id: "pc-15", section: "python-collections", topic: "references", type: "mcq", level: 2,
    prompt: "What does this alias program print?",
    code: "L = [1, 2, 3]\nM = L\nM[0] = 42\nprint(L)",
    options: ["<code>[1, 2, 3]</code>", "<code>[42, 2, 3]</code>", "An error", "<code>[42]</code>"],
    answer: 1,
    why: [
      "The change is visible through L because both names refer to the same list.",
      "Correct: M and L are two references to one object.",
      "The code is valid.",
      "Only one cell is changed."
    ],
    hints: [
      "<code>M = L</code> copies the reference, not the elements.",
      "Modifying the object through one name modifies it for the other."
    ],
    solution: [
      "M and L refer to the same list object.",
      "<code>M[0] = 42</code> changes that object, so L prints <code>[42, 2, 3]</code>."
    ],
    explanation: "Simple assignment aliases the list.",
    source: "Python · Ch. 2, p. 23"
  },
  {
    id: "pc-16", section: "python-collections", topic: "copies", type: "mcq", level: 2,
    prompt: "What does this copy program print?",
    code: "L = [1, 2, 3]\nM = L[:]\nM[0] = 42\nprint(L)",
    options: ["<code>[1, 2, 3]</code>", "<code>[42, 2, 3]</code>", "An error", "<code>[42]</code>"],
    answer: 0,
    why: [
      "Correct: the slice creates a second list, so L is untouched.",
      "Only M is changed.",
      "The code is valid.",
      "Only one cell of M is changed."
    ],
    hints: [
      "<code>L[:]</code> builds a new list with the same elements.",
      "Two different objects can hold equal values."
    ],
    solution: [
      "The slice <code>L[:]</code> creates an independent copy.",
      "Changing M does not change L, which still prints <code>[1, 2, 3]</code>."
    ],
    explanation: "L[:] makes a copy.",
    source: "Python · Ch. 2, p. 24"
  },
  {
    id: "pc-17", section: "python-collections", topic: "tuples", type: "mcq", level: 1,
    prompt: "Which property belongs to a tuple?",
    options: [
      "It is ordered and immutable",
      "It is ordered and mutable",
      "It is unordered and unique",
      "It maps keys to values"
    ],
    answer: 0,
    why: [
      "Correct: tuples keep order and cannot be changed after creation.",
      "Lists are the mutable ordered collection.",
      "That describes a set.",
      "That describes a dictionary."
    ],
    hints: [
      "Tuples are written with parentheses.",
      "The deck says their components cannot be reassigned."
    ],
    solution: [
      "A tuple is an ordered, immutable collection.",
      "Indexing and slicing work, but item assignment raises <code>TypeError</code>."
    ],
    explanation: "Tuples are immutable.",
    source: "Python · Ch. 2, p. 25"
  },
  {
    id: "pc-18", section: "python-collections", topic: "tuple unpacking", type: "short", level: 1,
    prompt: "What does the tuple unpacking print?",
    code: "T = (1, 22, 'abc')\na, b, c = T\nprint(b)",
    accept: ["22", "twenty-two", "twenty two"],
    hints: [
      "The three names receive the three elements in order.",
      "b is the second element."
    ],
    solution: [
      "Unpacking assigns 1 to a, 22 to b and 'abc' to c.",
      "The program prints 22."
    ],
    source: "Python · Ch. 2, p. 27"
  },
  {
    id: "pc-19", section: "python-collections", topic: "tuples", type: "short", level: 2,
    prompt: "What does <code>tuple('abc')</code> produce?",
    accept: ["('a', 'b', 'c')", "('a','b','c')", "\"('a', 'b', 'c')\"", "(a, b, c)"],
    hints: [
      "The string is iterated character by character.",
      "Each character becomes one element of the tuple."
    ],
    solution: [
      "The constructor consumes the string character by character.",
      "It produces <code>('a', 'b', 'c')</code>."
    ],
    source: "Python · Ch. 2, p. 29"
  },
  {
    id: "pc-20", section: "python-collections", topic: "tuples", type: "mcq", level: 2,
    prompt: "What happens with <code>(1, 2) + 3</code>?",
    options: [
      "It produces <code>(1, 2, 3)</code>",
      "It raises <code>TypeError</code>; the right side must also be a tuple",
      "It produces <code>6</code>",
      "It produces <code>(1, 2, 3, 3)</code>"
    ],
    answer: 1,
    why: [
      "The integer is not automatically converted to a tuple.",
      "Correct: tuple concatenation needs two tuples; use <code>(1, 2) + (3,)</code>.",
      "Addition of tuples concatenates, it does not sum their elements.",
      "The operation does not repeat the integer."
    ],
    hints: [
      "<code>+</code> between tuples concatenates them.",
      "A one-element tuple needs a trailing comma: <code>(3,)</code>."
    ],
    solution: [
      "Both operands of <code>+</code> must be tuples.",
      "3 is an int, so Python raises <code>TypeError</code>. The correct form is <code>(1, 2) + (3,)</code>."
    ],
    explanation: "Tuple + tuple; (3,) is a one-element tuple.",
    source: "Python · Ch. 2, p. 31"
  },
  {
    id: "pc-21", section: "python-collections", topic: "dictionaries", type: "mcq", level: 1,
    prompt: "Which literal correctly creates a dictionary?",
    options: [
      "<code>{\"nom\": \"Ali\", \"age\": 20}</code>",
      "<code>[\"nom\": \"Ali\", \"age\": 20]</code>",
      "<code>(\"nom\": \"Ali\", \"age\": 20)</code>",
      "<code>{\"nom\" = \"Ali\", \"age\" = 20}</code>"
    ],
    answer: 0,
    why: [
      "Correct: braces, key, colon, value, commas between pairs.",
      "Square brackets build a list, not a dictionary.",
      "Parentheses build a tuple.",
      "The separator between a key and a value is a colon, not <code>=</code>."
    ],
    hints: [
      "Dictionaries use braces and colons.",
      "Each entry is <code>key: value</code>."
    ],
    solution: [
      "A dictionary literal uses <code>{key: value, …}</code>.",
      "The correct form is <code>{\"nom\": \"Ali\", \"age\": 20}</code>."
    ],
    explanation: "dict = {key: value}.",
    source: "Python · Ch. 2, p. 33"
  },
  {
    id: "pc-22", section: "python-collections", topic: "dictionaries", type: "short", level: 1,
    prompt: "What does this dictionary lookup print?",
    code: "etudiant = {\"nom\": \"Ali\", \"age\": 20}\nprint(etudiant[\"age\"])",
    accept: ["20", "twenty"],
    hints: [
      "The value is looked up by its key.",
      "The key is the string <code>age</code>."
    ],
    solution: [
      "The key <code>\"age\"</code> maps to 20.",
      "The program prints 20."
    ],
    source: "Python · Ch. 2, p. 33"
  },
  {
    id: "pc-23", section: "python-collections", topic: "dictionaries", type: "short", level: 2,
    prompt: "What does <code>etudiant[\"ville\"] = \"Larache\"</code> do when the key <code>ville</code> does not exist yet?",
    accept: ["adds a new key", "adds the key", "creates a new key", "adds a new item", "new entry", "it adds a new key-value pair"],
    hints: [
      "Assigning through a new key is allowed for dictionaries.",
      "The pair is added to the existing dictionary."
    ],
    solution: [
      "The key does not exist, so the assignment creates it.",
      "A new key/value pair <code>\"ville\": \"Larache\"</code> is added."
    ],
    source: "Python · Ch. 2, p. 39"
  },
  {
    id: "pc-24", section: "python-collections", topic: "dictionaries", type: "mcq", level: 1,
    prompt: "What happens when <code>etudiant[\"age\"] = 25</code> is executed and the key <code>age</code> already exists?",
    options: [
      "The existing value is replaced by 25",
      "A duplicate key is added",
      "A <code>KeyError</code> is raised",
      "The assignment is ignored"
    ],
    answer: 0,
    why: [
      "Correct: assigning to an existing key updates its value.",
      "Dictionary keys are unique.",
      "No error is raised for an existing key.",
      "The new value is stored."
    ],
    hints: [
      "Keys are unique in a dictionary.",
      "The second assignment wins."
    ],
    solution: [
      "The key already exists, so its associated value is overwritten.",
      "The dictionary now maps <code>\"age\"</code> to 25."
    ],
    explanation: "Existing key → value replaced.",
    source: "Python · Ch. 2, p. 40"
  },
  {
    id: "pc-25", section: "python-collections", topic: "dictionaries", type: "short", level: 1,
    prompt: "Which dictionary method returns all the keys?",
    accept: ["keys", "keys()", ".keys()", "dict.keys()"],
    hints: [
      "The method name is the plural of <em>key</em>.",
      "There is a matching <code>values()</code> method."
    ],
    solution: [
      "<code>etudiant.keys()</code> returns the keys.",
      "The result is a view such as <code>dict_keys(['nom', 'age'])</code>."
    ],
    source: "Python · Ch. 2, p. 37"
  },
  {
    id: "pc-26", section: "python-collections", topic: "sets", type: "mcq", level: 1,
    prompt: "Which description matches a set?",
    options: [
      "An ordered collection that allows duplicates",
      "An unordered collection of unique elements",
      "An immutable sequence",
      "A collection of key/value pairs"
    ],
    answer: 1,
    why: [
      "Sets do not guarantee order and never keep duplicates.",
      "Correct: uniqueness and lack of guaranteed order define a set.",
      "Tuples are the immutable sequence.",
      "Dictionaries hold key/value pairs."
    ],
    hints: [
      "The deck stresses <em>unique</em> and <em>non ordonné</em>.",
      "Duplicates are silently removed."
    ],
    solution: [
      "A set is an unordered collection of unique elements.",
      "Adding an existing value does not duplicate it."
    ],
    explanation: "Set = unique + unordered.",
    source: "Python · Ch. 2, p. 49"
  },
  {
    id: "pc-27", section: "python-collections", topic: "sets", type: "short", level: 2,
    prompt: "What does <code>set([1, 5, 2, 3, 2, 7, 5, 2, 1, 3, 2])</code> produce?",
    accept: ["{1, 2, 3, 5, 7}", "{1,2,3,5,7}", "1, 2, 3, 5, 7", "1,2,3,5,7"],
    hints: [
      "The set constructor removes duplicates.",
      "The surviving values are 1, 2, 3, 5 and 7."
    ],
    solution: [
      "Every repeated value is kept only once.",
      "The result is <code>{1, 2, 3, 5, 7}</code>."
    ],
    source: "Python · Ch. 2, p. 50"
  },
  {
    id: "pc-28", section: "python-collections", topic: "sets", type: "short", level: 2,
    prompt: "What is the result of <code>{1, 2, 3, 4} &amp; {3, 4, 5, 6}</code>?",
    accept: ["{3, 4}", "{3,4}", "3, 4", "3,4"],
    hints: [
      "<code>&amp;</code> is set intersection.",
      "Keep only the elements present in both sets."
    ],
    solution: [
      "The common elements are 3 and 4.",
      "The result is <code>{3, 4}</code>."
    ],
    source: "Python · Ch. 2, p. 58"
  },
  {
    id: "pc-29", section: "python-collections", topic: "sets", type: "short", level: 2,
    prompt: "What is the result of <code>{1, 2, 3, 4} | {3, 4, 5, 6}</code>?",
    accept: ["{1, 2, 3, 4, 5, 6}", "{1,2,3,4,5,6}", "1, 2, 3, 4, 5, 6", "1,2,3,4,5,6"],
    hints: [
      "<code>|</code> is set union.",
      "Combine all elements, without repeating 3 and 4."
    ],
    solution: [
      "The union keeps every element from both sets once.",
      "The result is <code>{1, 2, 3, 4, 5, 6}</code>."
    ],
    source: "Python · Ch. 2, p. 59"
  },
  {
    id: "pc-30", section: "python-collections", topic: "sets", type: "mcq", level: 3,
    prompt: "What happens when a list is passed to <code>set.add()</code>?",
    options: [
      "The list is added as one element",
      "It raises <code>TypeError</code> because a list is not hashable",
      "The list is converted to a tuple",
      "Its elements are added one by one"
    ],
    answer: 1,
    why: [
      "Set elements must be hashable, and lists are not.",
      "Correct: unhashable objects such as lists cannot be set elements.",
      "No automatic conversion happens.",
      "<code>update()</code> adds elements one by one, but <code>add()</code> does not."
    ],
    hints: [
      "Set elements must be immutable/hashable.",
      "Tuples can be added; lists cannot."
    ],
    solution: [
      "<code>add()</code> expects one hashable element.",
      "A list is unhashable, so <code>set.add([1, 2])</code> raises <code>TypeError</code>; a tuple would work."
    ],
    explanation: "Sets accept hashable elements only.",
    source: "Python · Ch. 2, p. 53"
  },
  {
    id: "pc-31", section: "python-collections", topic: "lists", type: "code", level: 2,
    prompt: "Write a program that computes and prints the sum of all the numbers in a list <code>notes = [15, 12, 9, 14]</code>.",
    hints: [
      "Start an accumulator at 0.",
      "Use <code>for note in notes:</code> and add each value."
    ],
    solution: [
      "Initialise <code>total = 0</code>.",
      "Walk the list with a <code>for</code> loop, adding each element to total.",
      "Print the accumulator after the loop."
    ],
    modelAnswer: "notes = [15, 12, 9, 14]\ntotal = 0\nfor note in notes:\n    total += note\nprint(total)",
    modelLang: "python",
    rubric: [
      "The accumulator starts at 0.",
      "The loop visits every element of the list.",
      "The final sum is printed after the loop."
    ],
    source: "Python · Ch. 2, p. 15"
  },
  {
    id: "pc-32", section: "python-collections", topic: "collections", type: "written", level: 2,
    prompt: "Compare lists, tuples, dictionaries and sets: syntax, mutability, order and main access mode.",
    hints: [
      "One is written with <code>[ ]</code>, one with <code>( )</code>, two with <code>{ }</code>.",
      "Only the dictionary uses keys; only the set removes duplicates."
    ],
    solution: [
      "List: <code>[ ]</code>, mutable, ordered, access by index, duplicates allowed.",
      "Tuple: <code>( )</code>, immutable, ordered, access by index, duplicates allowed.",
      "Dictionary: <code>{key: value}</code>, mutable, insertion order, access by key, unique keys.",
      "Set: <code>{ }</code>, mutable, order not guaranteed, membership tests, unique elements."
    ],
    modelAnswer: "A list uses square brackets, is ordered and mutable, is read by index, and allows duplicates. A tuple uses parentheses, is ordered but immutable, is read by index, and allows duplicates. A dictionary uses braces with key: value pairs, is mutable, keeps insertion order, is read by key, and has unique keys. A set uses braces with bare values, is mutable, does not guarantee order, is used mainly for membership tests, and stores each value only once.",
    modelLang: "text",
    rubric: [
      "The four syntaxes are distinguished: [ ], ( ), {key: value}, { }.",
      "Mutability is correct: tuples are immutable, the others are mutable.",
      "Order and access mode are correct: index for list/tuple, key for dict, membership for set.",
      "The uniqueness rules are stated: unique keys in a dict, unique elements in a set."
    ],
    source: "Python · Ch. 2, p. 60"
  }
];
