/* Section IX — Revision and exam set. */
window.EXERCISES = window.EXERCISES || {};
window.EXERCISES.revision = [
  {
    id: "rev-01", section: "revision", topic: "perfect number", type: "mcq", level: 1,
    prompt: "What is a perfect number?",
    options: ["A number divisible by 2", "A number equal to the sum of its proper divisors", "A number with exactly two divisors", "A number ending in 0"],
    answer: 1,
    why: ["Parity is unrelated.", "Correct: for example 6 = 1 + 2 + 3.", "That is a prime number.", "The last digit is irrelevant."],
    hints: ["Proper divisors exclude the number itself.", "6 = 1 + 2 + 3."],
    solution: ["A perfect number equals the sum of its proper divisors.", "6 and 28 are the classic examples."],
    explanation: "Sum of proper divisors equals the number.",
    source: "Algo et Prog I p. 156"
  },
  {
    id: "rev-02", section: "revision", topic: "perfect number", type: "short", level: 1,
    prompt: "Is 6 a perfect number? Answer TRUE or FALSE.",
    accept: ["true", "yes", "1"],
    hints: ["Proper divisors of 6: 1, 2, 3.", "1 + 2 + 3 = ?"],
    solution: ["1 + 2 + 3 = 6.", "6 equals the sum, so it is perfect."],
    source: "Algo et Prog I p. 156"
  },
  {
    id: "rev-03", section: "revision", topic: "perfect number", type: "code", level: 2,
    prompt: "Write <code>is_perfect(n)</code> returning True if n equals the sum of its proper divisors. Test 6 and 8.",
    hints: ["Loop i from 1 to n−1.", "Add i when n % i == 0."],
    solution: ["total = 0.", "For i in range(1, n): if n % i == 0, total += i.", "Return total == n.", "6 → True; 8 → False (1+2+4=7)."],
    modelAnswer: "def is_perfect(n):\n    total = 0\n    for i in range(1, n):\n        if n % i == 0:\n            total += i\n    return total == n\n\nprint(is_perfect(6))  # True\nprint(is_perfect(8))  # False",
    modelLang: "python",
    rubric: ["Loops over proper divisors only.", "Adds divisors when the remainder is 0.", "Compares the sum with n.", "Returns True for 6 and False for 8."],
    source: "Algo et Prog I p. 157"
  },
  {
    id: "rev-04", section: "revision", topic: "frequency", type: "mcq", level: 1,
    prompt: "How many passes does a frequency count need?",
    options: ["One", "Two", "n", "n²"],
    answer: 0,
    why: ["Correct: increment a counter on each match.", "Two passes are unnecessary.", "One pass is enough.", "No nested loops are needed."],
    hints: ["Visit each element once.", "Increment only when it equals the target."],
    solution: ["One pass with a counter.", "For each element, if it equals the target, increment the count."],
    explanation: "One pass.",
    source: "Algo et Prog I p. 158"
  },
  {
    id: "rev-05", section: "revision", topic: "frequency", type: "short", level: 1,
    prompt: "How many times does 4 occur in [2, 4, 6, 4]?",
    accept: ["2"],
    hints: ["Scan the list.", "It appears at indices 1 and 3."],
    solution: ["The value 4 appears twice.", "The count is 2."],
    source: "Algo et Prog I p. 158"
  },
  {
    id: "rev-06", section: "revision", topic: "frequency", type: "code", level: 2,
    prompt: "Write <code>frequency(T, target)</code> returning how many times the target occurs.",
    hints: ["Start count at 0.", "Use a single for loop."],
    solution: ["count = 0.", "For x in T: if x == target, count += 1.", "Return count."],
    modelAnswer: "def frequency(T, target):\n    count = 0\n    for x in T:\n        if x == target:\n            count += 1\n    return count\n\nprint(frequency([2, 4, 6, 4], 4))  # 2",
    modelLang: "python",
    rubric: ["Initialises the counter.", "Checks every element.", "Increments only on equality.", "Returns 2 for the example."],
    source: "Algo et Prog I p. 159"
  },
  {
    id: "rev-07", section: "revision", topic: "prime", type: "mcq", level: 1,
    prompt: "How many distinct positive divisors does a prime number have?",
    options: ["One", "Two", "Three", "It depends"],
    answer: 1,
    why: ["Every number has 1 as a divisor.", "Correct: 1 and the number itself.", "Three divisors would make it composite (like 9).", "The definition is fixed."],
    hints: ["The divisors are 1 and the number.", "That is exactly two."],
    solution: ["A prime has exactly two distinct positive divisors: 1 and itself.", "9 is not prime because it also has 3."],
    explanation: "Exactly two divisors.",
    source: "Algo et Prog I p. 164"
  },
  {
    id: "rev-08", section: "revision", topic: "prime", type: "short", level: 1,
    prompt: "Is 7 prime? Answer TRUE or FALSE.",
    accept: ["true", "yes", "1"],
    hints: ["Check divisors 2 through 6.", "None divide 7."],
    solution: ["7 is divisible only by 1 and 7.", "It is prime."],
    source: "Algo et Prog I p. 164"
  },
  {
    id: "rev-09", section: "revision", topic: "prime", type: "short", level: 1,
    prompt: "Is 9 prime? Answer TRUE or FALSE.",
    accept: ["false", "no", "0"],
    hints: ["9 = 3 × 3.", "It has a divisor other than 1 and 9."],
    solution: ["9 is divisible by 3, so it has three divisors: 1, 3, 9.", "It is not prime."],
    source: "Algo et Prog I p. 164"
  },
  {
    id: "rev-10", section: "revision", topic: "prime", type: "code", level: 2,
    prompt: "Write <code>is_prime(n)</code> returning True for primes. Test 7 and 9.",
    hints: ["Numbers below 2 are not prime.", "Test divisors from 2 to n−1."],
    solution: ["If n &lt; 2, return False.", "For i in range(2, n): if n % i == 0, return False.", "Return True.", "7 → True; 9 → False."],
    modelAnswer: "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\n\nprint(is_prime(7))  # True\nprint(is_prime(9))  # False",
    modelLang: "python",
    rubric: ["Rejects n < 2.", "Tests divisors from 2.", "Returns False on the first divisor found.", "Returns True when none divides n."],
    source: "Algo et Prog I p. 165"
  },
  {
    id: "rev-11", section: "revision", topic: "prime interval", type: "short", level: 2,
    prompt: "List the prime numbers between 10 and 20 inclusive.",
    accept: ["11, 13, 17, 19", "11,13,17,19", "11 13 17 19", "11 13 17 19"],
    hints: ["Check each number in 10..20.", "Eliminate even numbers and 15."],
    solution: ["11 (prime), 12 (even), 13 (prime), 14 (even), 15 (3×5), 16 (even), 17 (prime), 18 (even), 19 (prime), 20 (even).", "The primes are 11, 13, 17 and 19."],
    source: "Algo et Prog I p. 167"
  },
  {
    id: "rev-12", section: "revision", topic: "sorting", type: "mcq", level: 2,
    prompt: "How does selection sort work?",
    options: ["Repeatedly swap adjacent out-of-order pairs", "Find the smallest remaining element and swap it into place", "Split the array in half recursively", "Count occurrences"],
    answer: 1,
    why: ["That is bubble sort.", "Correct: select the minimum of the unsorted suffix and place it.", "That is merge/quick sort territory.", "Counting does not sort."],
    hints: ["For each position, choose the smallest remaining value.", "One swap per position."],
    solution: ["For i from 0 to n−2: find the index of the minimum in i … n−1.", "Swap it with T[i].", "The prefix is sorted after each pass."],
    explanation: "Select the minimum, swap it into place.",
    source: "Algo et Prog I p. 168"
  },
  {
    id: "rev-13", section: "revision", topic: "sorting", type: "code", level: 3,
    prompt: "Write <code>selection_sort(T)</code> that sorts a list in ascending order in place. Test [5, 1, 4, 2, 8].",
    hints: ["Two nested loops.", "Find the minimum index in the suffix, then swap."],
    solution: ["For i in range(len(T)): find min index in i..end.", "Swap T[i] with T[min_idx].", "The example becomes [1, 2, 4, 5, 8]."],
    modelAnswer: "def selection_sort(T):\n    n = len(T)\n    for i in range(n):\n        min_idx = i\n        for j in range(i + 1, n):\n            if T[j] < T[min_idx]:\n                min_idx = j\n        T[i], T[min_idx] = T[min_idx], T[i]\n\narr = [5, 1, 4, 2, 8]\nselection_sort(arr)\nprint(arr)  # [1, 2, 4, 5, 8]",
    modelLang: "python",
    rubric: ["Finds the minimum of the unsorted suffix.", "Swaps it into position i.", "Repeats for every position.", "Sorts the example correctly."],
    source: "Algo et Prog I p. 169"
  },
  {
    id: "rev-14", section: "revision", topic: "recurrence", type: "short", level: 2,
    prompt: "The sequence is <code>U₁ = 0</code>, <code>Uₙ₊₁ = 2Uₙ + 6</code>. What is <code>U₄</code>?",
    accept: ["42"],
    hints: ["Compute U₂, then U₃, then U₄.", "U₂ = 2×0 + 6 = 6."],
    solution: ["U₂ = 2×0 + 6 = 6.", "U₃ = 2×6 + 6 = 18.", "U₄ = 2×18 + 6 = 42."],
    source: "Algo et Prog I p. 170"
  }
];
