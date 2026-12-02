// Built-in topics (Computer Science, high school, batch 2: programming basics, in Python): variables
// and data types, conditionals and loops, functions, lists and dictionaries, debugging.
(() => {
  const { text, arrow, rect, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  // A fenced Python code block, one string per line (the page draws it as a <pre> block).
  const code = (...lines) => "```python\n" + lines.join("\n") + "\n```";

  TOPICS.push(
    {
      id: "variables-and-data-types-python",
      subject: "Computer Science",
      stage: "High school",
      title: "Variables and Data Types",
      keywords: ["variables in programming", "programming variables", "data types in programming", "integer float string boolean", "python data types", "type conversion int str float", "assignment statement", "string concatenation", "floor division and remainder", "naming a variable", "what is a variable", "python variables", "data types", "string int float", "how do variables work", "python input and int"],
      intro: [
        "A **variable** is a name that refers to a value stored in the computer's memory. You create one with an **assignment**: `score = 10` stores the number $10$ under the name `score`, and later code can use or change it. Variables let a program remember things.",
        "Every value has a **data type** that decides what you can do with it. The four basic ones in Python are **int** (whole numbers like `7`), **float** (decimals like `3.5`), **str** (text in quotes like `'hello'`) and **bool** (`True` or `False`).",
        "In these guides the examples are in **Python**, a popular first language. The ideas (variables, types, conversions) are the same in almost every language.",
      ],
      key: [
        "**Assignment:** `x = 5` stores a value. The single `=` means \"store\", not \"is equal to\". To ask whether two values are equal, use `==`.",
        "**Types:** `int` (`7`), `float` (`3.5`), `str` (`'hi'`), `bool` (`True`). The function `type(x)` tells you the type of `x`.",
        "**Arithmetic:** `+`, `-`, `*`, `/` (always gives a float), `//` (whole-number division), `%` (remainder) and `**` (power). For example `7 / 2` is `3.5`, `7 // 2` is `3`, `7 % 2` is `1`.",
        "**Strings:** `'ab' + 'cd'` is `'abcd'`, `'ab' * 3` is `'ababab'`, `len('hello')` is `5`, and counting starts at $0$, so `'hello'[0]` is `'h'`.",
        "**Conversion:** `int('42')` is `42`, `str(42)` is `'42'`, `float('3.5')` is `3.5`. The function `input()` always gives back a **string**, so wrap it with `int(...)` to do arithmetic.",
        "**Names:** letters, digits and underscores, not starting with a digit, no spaces, and case matters (`Score` and `score` are different). Use descriptive names like `total_score`.",
      ],
      theory: [
        "**A variable is a name, not a box that stays linked.** When Python runs `x = x + 1`, it first works out the right-hand side using the old value of `x`, then attaches the name `x` to the result. After `y = x`, changing `x` later does not change `y`.",
        "**Types decide what operations mean.** `3 + 4` adds numbers and gives `7`, but `'3' + '4'` joins text and gives `'34'`. Mixing types such as `'age: ' + 16` is an error, because Python will not guess what you meant. Python works out the type from the value as the program runs (**dynamic typing**); languages like Java make you declare the type in advance.",
        "**Decimals are approximate.** Floats are stored in binary, and a number like $0.1$ cannot be stored exactly (as in the binary guide), so `0.1 + 0.2` gives `0.30000000000000004`. Compare floats by checking that they are close, not equal.",
        "**Strings cannot be changed in place.** Operations like `'hello'.upper()` build a new string. Trying `s[0] = 'J'` is an error; you make a new string instead.",
      ],
      proofs: [
        "**Tracing assignments.** Follow the values line by line:\n" + code("x = 5", "y = x", "x = x + 2", "print(x, y)") + "\nAfter line 1, `x` is $5$. Line 2 gives `y` the value $5$. Line 3 works out $5+2=7$ and stores it in `x`. The output is `7 5`: `y` did not follow `x`.",
        "**Swapping two values.** Python can do it in one line:\n" + code("a, b = 3, 8", "a, b = b, a", "print(a, b)") + "\nThe right side is worked out first, giving the pair $(8,3)$, and then both names are updated. The output is `8 3`. Without this trick you need a third \"temporary\" variable.",
        "**Order of operations.** `**` comes before `*` and `/`, which come before `+` and `-`, and brackets come first. So `2 + 3 * 4 ** 2` is $2+3\\cdot16=50$, while `(2 + 3) * 4` is $5\\cdot4=20$.",
        "**Division and remainder.** `17 // 5` is $3$ and `17 % 5` is $2$, and they fit together: $5\\cdot3+2=17$. This gives useful tricks. `n % 2 == 0` tests for an even number. For $345$, `345 % 10` is $5$ (the last digit) and `345 // 100` is $3$ (the first). Clock arithmetic: five hours after $10$ o'clock is `(10 + 5) % 12`, which is $3$.",
        "**Text versus numbers.** Compare:\n" + code("print('3' + '4')", "print(int('3') + int('4'))", "print('5' * 3)") + "\nThe outputs are `34`, `7` and `555`. The first and third treat the digits as text, so `+` joins and `*` repeats. Only after converting with `int(...)` does `+` add.",
        "**Float surprises.** `0.1 + 0.2 == 0.3` is `False`, because the sum is $0.30000000000000004$. A safe test is `abs((0.1 + 0.2) - 0.3) < 1e-9`, which is `True`: the difference is far smaller than $10^{-9}$.",
        "**Average of three scores.** `(80 + 90 + 100) / 3` is the float `90.0`, while `(80 + 90 + 100) // 3` is the int `90`. The two look alike but have different types, which matters when you print or compare them.",
      ],
      example: [
        "**Temperature converter.**\n" + code("celsius = 25", "fahrenheit = celsius * 9 / 5 + 32", "print(fahrenheit)") + "\nThe output is `77.0`.",
        "**Area of a circle.**\n" + code("radius = 2", "area = 3.14159 * radius ** 2", "print(round(area, 2))") + "\nThe area is $12.56636$, and `round(area, 2)` shows `12.57`.",
        "**Building a message.**\n" + code("name = 'Ana'", "age = 16", "print(f'{name} is {age}')") + "\nThe `f` before the quote makes an **f-string**, where `{name}` and `{age}` are replaced by their values. The output is `Ana is 16`.",
      ],
      mistakes: [
        "Using `=` where you mean `==`: `=` stores a value, `==` compares two values.",
        "Forgetting quotes: `hello` is a variable name (and an error if it does not exist), while `'hello'` is text.",
        "Adding a string and a number, such as `'Total: ' + 5`. Convert first with `str(5)`, or use an f-string.",
        "Using `input()` as if it returned a number. It always returns text, so `age = int(input())`.",
        "Expecting `7 / 2` to be `3`. The `/` operator always gives a float (`3.5`); use `//` for whole-number division.",
        "Thinking that `y = x` links the two names forever. It copies the value at that moment.",
        "Counting characters from $1$. The first character of a string is at position $0$.",
      ],
      formulas: [
        "`x = 5` stores; `x == 5` compares",
        "`7 / 2` is `3.5`; `7 // 2` is `3`; `7 % 2` is `1`; `7 ** 2` is `49`",
        "`int('4')`, `str(4)`, `float('4')` convert between types",
        "`n % 2 == 0` tests for an even number",
        "`'ab' * 3` is `'ababab'`; `'hello'[0]` is `'h'`; `len('hello')` is `5`",
      ],
      deep: {
        intro: [
          "**Big and small numbers.** Python integers can be as large as memory allows (`2 ** 100` is $1267650600228229401496703205376$), but floats have limited precision. Many languages limit integers to a fixed number of bits and overflow.",
          "**More about strings.** A slice such as `'hello'[1:4]` gives `'ell'` (from position $1$ up to, but not including, $4$). Methods like `.upper()`, `.lower()` and `.strip()` build new strings. F-strings can format numbers: `f'{3.14159:.2f}'` is `'3.14'` and `f'{1234567:,}'` is `'1,234,567'`.",
          "**Truthiness and `None`.** Zero, an empty string and `None` (a special value meaning \"nothing\") count as false in conditions, and most other values count as true.",
        ],
        key: [
          "**Slices:** `s[a:b]` runs from position `a` up to but not including `b`.",
          "**f-strings:** put a value inside braces in a string that starts with `f`.",
          "**`None`:** the value that means \"no value\".",
        ],
        example: [
          "**Slicing.** `'hello'[1:4]` is `'ell'`, `'hello'[-1]` is `'o'`.",
          "**Rounding.** Python's `round(2.5)` gives `2` and `round(3.5)` gives `4`: ties round to the nearest even number.",
          "**Truthiness.** `bool(0)` is `False` and `bool('a')` is `True`.",
        ],
        mistakes: [
          "Using a name that is already built in, like `list`, `str` or `max`, as a variable, which hides the real one.",
          "Assuming `round` always rounds halves up.",
          "Using a float to count things; use an int when the amount can only be whole.",
        ],
        formulas: [
          "`s[a:b]` excludes position `b`",
          "`f'{x:.2f}'` shows two decimal places",
          "`bool(0)` is `False`",
        ],
      },
      quiz: [
        mc("Basics", "A variable in a program is", "a name that refers to a stored value", ["a number that can never change", "a type of loop", "a kind of error"], "Assignment attaches a name to a value."),
        mc("Basics", "Which data type holds the text `hello`?", "str (string)", ["int", "float", "bool"], "Text in quotes is a string."),
        mc("Key ideas", "What does `7 // 2` give?", "`3`", ["`3.5`", "`4`", "`1`"], "Whole-number division."),
        mc("Key ideas", "What does `7 % 2` give?", "`1`", ["`3`", "`3.5`", "`0`"], "The remainder after dividing."),
        mc("Worked examples", "What does this print?\n" + code("x = 5", "y = x", "x = x + 2", "print(x, y)"), "`7 5`", ["`7 7`", "`5 5`", "`5 7`"], "`y` kept the old value."),
        mc("Worked examples", "What does `'3' + '4'` give?", "`'34'`", ["`7`", "`'7'`", "an error"], "Adding strings joins them."),
        mc("Worked examples", "What is `2 + 3 * 4 ** 2`?", "`50`", ["`196`", "`80`", "`20`"], "$2+3\\cdot16$.", true),
        mc("Theory and proofs", "Why is `0.1 + 0.2 == 0.3` False in Python?", "0.1 and 0.2 cannot be stored exactly in binary, so the sum is slightly off", ["Python cannot add decimals", "the numbers are strings", "`==` only works on integers"], "The sum is $0.30000000000000004$."),
        mc("Theory and proofs", "What is the type of `7 / 2`?", "float", ["int", "str", "bool"], "`/` always gives a float."),
        mc("Theory and proofs", "In `x = x + 1`, the computer first", "works out the right side, then stores it in `x`", ["stores `x`, then adds", "compares both sides", "reports an error because `x` is on both sides"], "The old value of `x` is used.", true),
        mc("Common mistakes", "Which operator tests whether two values are equal?", "`==`", ["`=`", "`!=`", "`=>`"], "A single `=` assigns."),
        mc("Common mistakes", "What does `'Age: ' + 16` cause?", "a TypeError, because a string and an int cannot be added", ["the text `Age: 16`", "a SyntaxError", "the number `32`"], "Convert with `str(16)`."),
        mc("Common mistakes", "Why is `int(input())` needed to read a number?", "`input()` always returns a string", ["input is always an int", "strings cannot be printed", "`int` makes the program faster"], "Text must be converted.", true),
        mc("Quick reference", "Which is a valid variable name?", "`total_score`", ["`2nd_place`", "`my score`", "`class-name`"], "No leading digit, spaces or hyphens."),
        mc("Quick reference", "What does `len('hello')` give?", "`5`", ["`4`", "`6`", "`'hello'`"], "The number of characters."),
      ],
    },
    {
      id: "conditionals-and-loops-python",
      subject: "Computer Science",
      stage: "High school",
      title: "Conditionals and Loops",
      keywords: ["if statements and conditions", "if elif else", "for loop and while loop", "loops in programming", "boolean expressions in code", "comparison operators in python", "nested loops", "infinite loop", "range function", "accumulator pattern", "how do loops work", "for loop", "while loop", "if statement", "if else statement", "python loops", "python if statements", "for loops", "while loops", "repeat code in python"],
      intro: [
        "A program becomes useful when it can **decide** and **repeat**. A **conditional** (`if`) runs some code only when a condition is true. A **loop** (`for` or `while`) runs code again and again.",
        "A **condition** is an expression that is either `True` or `False`, such as `score >= 90` or `name == 'Ana'`. Conditions can be combined with `and`, `or` and `not`.",
        "In Python, the code that belongs to an `if` or a loop is **indented** (moved right by four spaces), and the line before it ends with a colon `:`.",
      ],
      key: [
        "**if / elif / else:** Python checks the conditions from the top and runs only the **first** branch whose condition is true; `else` runs if none are.",
        "**Comparisons:** `==` (equal), `!=` (not equal), `<`, `>`, `<=`, `>=`. Combine with `and`, `or`, `not`.",
        "**`for` loop:** goes through a sequence, such as `for i in range(5):`. The function `range(5)` gives `0, 1, 2, 3, 4`: it starts at $0$ and **stops before** the end number.",
        "**`while` loop:** repeats as long as its condition is true. Something inside the loop must change, or it never ends (an **infinite loop**).",
        "**`range(start, stop, step)`:** `range(1, 6)` is `1..5`, `range(0, 10, 3)` is `0, 3, 6, 9`, `range(5, 0, -1)` is `5, 4, 3, 2, 1`.",
        "**`break` and `continue`:** `break` leaves the loop immediately; `continue` skips to the next pass.",
        "**Accumulator:** start with `total = 0` **before** the loop, then add to it each time through.",
      ],
      theory: [
        "**Order matters in an `elif` chain.** Because only the first true branch runs, put the most specific or strictest condition first. Checking `score >= 70` before `score >= 80` gives every score of $80$ or more the lower grade.",
        "**Choosing the loop.** Use `for` when you know how many times to repeat or have a collection to go through. Use `while` when you repeat until something happens, such as a correct password or a guess that matches.",
        "**Nested loops multiply work.** If the outer loop runs $r$ times and the inner loop $c$ times, the inner body runs $r\\times c$ times. This is why loops inside loops make programs slow for large inputs (the idea behind Big-O).",
        "**Off-by-one errors.** The most common loop mistake is being one step off at the start or the end, usually because `range` excludes its stop value and counting starts at $0$. Checking the first and last pass by hand finds these.",
      ],
      proofs: [
        "**Tracing a `for` loop.**\n" + code("total = 0", "for i in range(1, 6):", "    total = total + i", "print(total)") + "\nThe passes give `total` values $1, 3, 6, 10, 15$. The output is $15$, which matches the formula $\\frac{5\\cdot6}{2}=15$ for adding $1$ to $5$.",
        "**Tracing a `while` loop.**\n" + code("n = 10", "count = 0", "while n > 1:", "    n = n // 2", "    count = count + 1", "print(count)") + "\n`n` goes $10\\to5\\to2\\to1$ and the loop stops when `n` is $1$ after $3$ passes, so the output is $3$. The count is the number of times $10$ can be halved before reaching $1$.",
        "**Choosing the right branch.**\n" + code("score = 85", "if score >= 90:", "    grade = 'A'", "elif score >= 80:", "    grade = 'B'", "elif score >= 70:", "    grade = 'C'", "else:", "    grade = 'F'") + "\n$85$ fails the first test, passes the second, and so `grade` is `'B'`. The later branches are never checked. With the order reversed, the test `score >= 70` would be reached first and give $85$ the grade `'C'`.",
        "**Nested loops.**\n" + code("for i in range(3):", "    for j in range(2):", "        print(i, j)") + "\nFor each of the $3$ values of `i`, the inner loop runs $2$ times, so there are $3\\times2=6$ lines: `0 0`, `0 1`, `1 0`, `1 1`, `2 0`, `2 1`. A nested loop over $10$ and $10$ values runs the body $100$ times.",
        "**FizzBuzz.** Print the numbers $1$ to $15$, but \"Fizz\" for multiples of $3$, \"Buzz\" for multiples of $5$, and \"FizzBuzz\" for both:\n" + code("for k in range(1, 16):", "    if k % 15 == 0:", "        print('FizzBuzz')", "    elif k % 3 == 0:", "        print('Fizz')", "    elif k % 5 == 0:", "        print('Buzz')", "    else:", "        print(k)") + "\nThe multiples of both ($15$) must be tested first, or `k % 3 == 0` would catch it and print \"Fizz\". The output begins `1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz`.",
        "**The off-by-one trap.** `range(1, 10)` gives $1,2,\\dots,9$ (that is $9$ numbers; $10$ is excluded). To include $10$ you must write `range(1, 11)`. In general, `range(a, b)` has $b-a$ numbers.",
        "**A loop that depends on the data.** The Collatz rule: while `n` is not $1$, halve it if even, otherwise replace it by $3n+1$. Starting at $6$ the values are $6,3,10,5,16,8,4,2,1$, which is $8$ steps. No one knows whether every start reaches $1$, yet the loop is simple to write, with `while n != 1:`.",
      ],
      example: [
        "**Sum of the even numbers from 1 to 10.**\n" + code("total = 0", "for n in range(1, 11):", "    if n % 2 == 0:", "        total = total + n", "print(total)") + "\nThe output is $2+4+6+8+10=30$.",
        "**Counting vowels in a word.**\n" + code("count = 0", "for letter in 'education':", "    if letter in 'aeiou':", "        count = count + 1", "print(count)") + "\nThe loop goes through each letter, and the vowels e, u, a, i, o give `5`.",
        "**Limited attempts.** A `while` loop with a counter and a `break` can give a user three tries to enter a password: it ends when the answer is right or the third try is used.",
      ],
      mistakes: [
        "Writing `if x = 5:` instead of `if x == 5:`.",
        "Forgetting the colon at the end of an `if`, `for` or `while` line, or getting the indentation wrong.",
        "Forgetting to change something inside a `while` loop, so it never ends.",
        "Using `range(1, 10)` and expecting $10$ to be included.",
        "Writing `if x == 1 or 2:`. It always counts as true, because `2` by itself is true. Write `x == 1 or x == 2`.",
        "Setting `total = 0` **inside** the loop, which resets it on every pass.",
        "Forgetting to set `total = 0` before the loop at all.",
      ],
      formulas: [
        "`range(a, b)` has $b-a$ numbers and excludes `b`",
        "`for i in range(n):` runs $n$ times with `i` from $0$ to $n-1$",
        "only the first true branch of an `if / elif / else` chain runs",
        "nested loops: body runs (outer count) $\\times$ (inner count) times",
        "`total = 0` before the loop; `total = total + x` inside",
      ],
      deep: {
        intro: [
          "**Shorter loops.** A **list comprehension** builds a list in one line: `[k * k for k in range(5)]` gives `[0, 1, 4, 9, 16]`, and `[x for x in range(10) if x % 2 == 1]` gives `[1, 3, 5, 7, 9]`.",
          "**Useful patterns.** `while True:` with a `break` runs until a condition inside the loop is met. `enumerate(items)` gives the position and the item together, and `zip(a, b)` goes through two lists side by side.",
          "**Cost of loops.** One loop over $n$ items does about $n$ steps; a nested loop does about $n^2$. Loops are where most of a program's running time goes, which links to Big-O.",
        ],
        key: [
          "**List comprehension:** `[expression for item in sequence if condition]`.",
          "**`while True` plus `break`:** a loop that ends from the inside.",
          "**Loop cost:** one loop $\\approx n$ steps; two nested loops $\\approx n^2$.",
        ],
        example: [
          "**Sum of squares.** `sum(k * k for k in range(1, 6))` is $1+4+9+16+25=55$.",
          "**Pairs.** Checking every pair among $100$ items with two nested loops does $100\\times100=10{,}000$ comparisons.",
          "**Step values.** `range(2, 20, 5)` gives `2, 7, 12, 17`.",
        ],
        mistakes: [
          "Changing a list while looping over it, which can skip items.",
          "Using a nested loop where one loop would do, making the program much slower on big inputs.",
          "Writing a `while True` loop with no `break` that can be reached.",
        ],
        formulas: [
          "`[k * k for k in range(5)]` is `[0, 1, 4, 9, 16]`",
          "`range(2, 20, 5)` is `2, 7, 12, 17`",
          "one loop $\\approx n$; nested $\\approx n^2$",
        ],
      },
      quiz: [
        mc("Basics", "A loop is used to", "repeat instructions", ["store text", "name a value", "stop the computer"], "A `for` or `while` repeats code."),
        mc("Basics", "An `if` statement runs its block when", "the condition is `True`", ["the program starts", "the condition is `False`", "the loop ends"], "Otherwise it is skipped."),
        mc("Key ideas", "`range(5)` produces", "`0, 1, 2, 3, 4`", ["`1, 2, 3, 4, 5`", "`0, 1, 2, 3, 4, 5`", "`5`"], "It starts at $0$ and stops before $5$."),
        mc("Key ideas", "In an `if / elif / else` chain, how many branches run?", "at most one: the first whose condition is true", ["all of them", "exactly two", "the last one"], "Later conditions are skipped."),
        mc("Worked examples", "What does this print?\n" + code("total = 0", "for i in range(1, 6):", "    total = total + i", "print(total)"), "`15`", ["`5`", "`10`", "`21`"], "$1+2+3+4+5$."),
        mc("Worked examples", "What does this print?\n" + code("n = 10", "count = 0", "while n > 1:", "    n = n // 2", "    count = count + 1", "print(count)"), "`3`", ["`1`", "`5`", "`10`"], "`n` goes $10, 5, 2, 1$."),
        mc("Worked examples", "With the `if / elif` chain for grades (A at $90$, B at $80$, C at $70$), a score of $85$ gets", "`'B'`", ["`'A'`", "`'C'`", "`'F'`"], "It fails the first test and passes the second.", true),
        mc("Theory and proofs", "A common cause of an infinite `while` loop is", "nothing inside the loop changes the condition", ["using `range`", "indenting the code", "using `elif`"], "The condition stays true forever."),
        mc("Theory and proofs", "`range(1, 10)` includes", "$1$ up to $9$, but not $10$", ["$1$ up to $10$", "$0$ up to $9$", "only $10$"], "The stop value is excluded."),
        mc("Theory and proofs", "In a nested loop, the inner loop", "runs completely for each pass of the outer loop", ["runs once in total", "runs only at the end", "replaces the outer loop"], "That is why the work multiplies.", true),
        mc("Common mistakes", "`if x = 5:` is wrong because", "`=` assigns; `==` compares", ["`if` cannot use numbers", "the colon is missing", "`x` must be a string"], "Use `if x == 5:`."),
        mc("Common mistakes", "To loop over the numbers $1$ to $10$ inclusive, use", "`range(1, 11)`", ["`range(1, 10)`", "`range(10)`", "`range(0, 10)`"], "The stop value is excluded."),
        mc("Common mistakes", "Putting `total = 0` inside the loop makes", "the total reset on every pass", ["the loop run once", "the total double", "an error"], "It should be before the loop.", true),
        mc("Quick reference", "`break` inside a loop", "leaves the loop immediately", ["skips to the next pass", "restarts the loop", "ends the program"], "`continue` is the one that skips a pass."),
        mc("Quick reference", "A `for` loop is best when", "you know how many times, or have a sequence to go through", ["you do not know when to stop", "you want it to run forever", "you have only one value"], "Use `while` for unknown counts."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // Variables: three snapshots of the names and values while `x = 5`, `y = x`, `x = x + 2` run.
  const variableSteps = (() => {
    const panel = (px, codeText, vars) => {
      let inner = rect(px, 18, 140, 30, "fg-fill-a", 6) + text(px + 70, 38, codeText, label("fg-ta", "middle", 13));
      vars.forEach(([name, value, hot], i) => {
        const y = 78 + i * 52;
        inner += text(px + 22, y + 20, name, label("fg-ta", "middle", 15)) + rect(px + 40, y, 90, 34, hot ? "fg-fill-b" : "fg-fill-c", 6) + text(px + 85, y + 24, value, label("fg-ta", "middle", 17));
      });
      return inner;
    };
    return FG.svg(
      panel(10, "x = 5", [["x", "5", true]]) + panel(170, "y = x", [["x", "5", false], ["y", "5", true]]) + panel(330, "x = x + 2", [["x", "7", true], ["y", "5", false]]) +
      arrow(152, 33, 168, 33, "fg-ink") + arrow(312, 33, 328, 33, "fg-ink") +
      text(240, 200, "y keeps 5: a name gets a copy of the value at that moment", label("fg-tm", "middle", 12)),
      "Three snapshots of two variables: after x equals 5, x is 5; after y equals x, both are 5; after x equals x plus 2, x is 7 and y is still 5", { w: 480, h: 214 });
  })();
  const operatorTable = (() => {
    const rows = [["7 + 2", "9", ""], ["7 - 2", "5", ""], ["7 * 2", "14", ""], ["7 / 2", "3.5", "always a float"], ["7 // 2", "3", "whole-number division"], ["7 % 2", "1", "the remainder"], ["7 ** 2", "49", "power"]];
    let inner = text(40, 20, "expression", label("fg-tb", "start", 12)) + text(170, 20, "result", label("fg-tb", "start", 12)) + text(260, 20, "meaning", label("fg-tb", "start", 12));
    rows.forEach(([expr, result, note], i) => {
      const y = 30 + i * 28;
      inner += rect(20, y, 440, 24, i % 2 ? "fg-fill-a" : "fg-fill-c", 4) + text(40, y + 17, expr, label("fg-ta", "start", 14)) + text(170, y + 17, result, label("fg-ta", "start", 14)) + text(260, y + 17, note, label("fg-tm", "start", 12));
    });
    return FG.svg(inner, "A table of arithmetic on seven and two: seven plus two is nine, minus is five, times is fourteen, divided by is three point five, floor divided by is three, remainder is one and seven to the power two is forty nine", { w: 480, h: 240 });
  })();
  FIGURES["variables-and-data-types-python"] = [
    { section: "Key ideas", caption: "Each line changes only the name it assigns: y took the value of x and kept it.", svg: variableSteps },
    { section: "Worked examples", caption: "The same two numbers give different results with different operators; / and // are easy to mix up.", svg: operatorTable },
  ];

  // Conditionals: a flowchart of the grade chain, with the path taken by 85 highlighted.
  const gradeFlow = (() => {
    const diamond = (cx, cy, txt, hot) => poly([[cx, cy - 22], [cx + 70, cy], [cx, cy + 22], [cx - 70, cy]], hot ? "fg-fill-b" : "fg-fill-a") + text(cx, cy + 5, txt, label("fg-t", "middle", 12));
    const result = (cx, cy, txt, hot) => rect(cx - 26, cy - 16, 52, 32, hot ? "fg-fill-b" : "fg-fill-c", 6) + text(cx, cy + 6, txt, label("fg-ta", "middle", 15));
    return FG.svg(
      rect(150, 6, 120, 26, "fg-fill-d", 6) + text(210, 24, "score = 85", label("fg-ta", "middle", 13)) + arrow(210, 32, 210, 48, "fg-ink") +
      diamond(210, 70, "score >= 90 ?", false) + arrow(280, 70, 340, 70, "fg-ink") + text(310, 62, "yes", label("fg-tm", "middle", 11)) + result(366, 70, "A", false) + arrow(210, 92, 210, 112, "fg-ink") + text(224, 106, "no", label("fg-tm", "start", 11)) +
      diamond(210, 134, "score >= 80 ?", true) + arrow(280, 134, 340, 134, "fg-ink") + text(310, 126, "yes", label("fg-tm", "middle", 11)) + result(366, 134, "B", true) + arrow(210, 156, 210, 176, "fg-ink") + text(224, 170, "no", label("fg-tm", "start", 11)) +
      diamond(210, 198, "score >= 70 ?", false) + arrow(280, 198, 340, 198, "fg-ink") + text(310, 190, "yes", label("fg-tm", "middle", 11)) + result(366, 198, "C", false) + arrow(210, 220, 210, 240, "fg-ink") + text(224, 234, "no", label("fg-tm", "start", 11)) +
      result(210, 256, "F", false) +
      text(470, 98, "85 stops at B:", label("fg-tb", "end", 12)) + text(470, 110, "later tests are skipped", label("fg-tm", "end", 10)),
      "A flowchart of an if, elif, else chain for grades: the score is tested against 90, then 80, then 70, and a score of 85 follows the second yes to the grade B", { w: 480, h: 280 });
  })();
  const loopTrace = (() => {
    const rows = [[1, 0, 1], [2, 1, 3], [3, 3, 6], [4, 6, 10], [5, 10, 15]];
    let inner = text(20, 22, "total = 0", label("fg-ta", "start", 13)) + text(20, 42, "for i in range(1, 6):", label("fg-ta", "start", 13)) + text(36, 62, "total = total + i", label("fg-ta", "start", 13));
    inner += text(300, 22, "pass", label("fg-tb", "middle", 12)) + text(360, 22, "total before", label("fg-tb", "middle", 12)) + text(440, 22, "after", label("fg-tb", "middle", 12));
    rows.forEach(([i, before, after], k) => {
      const y = 32 + k * 32;
      inner += rect(270, y, 200, 28, k % 2 ? "fg-fill-a" : "fg-fill-c", 4) + text(300, y + 19, `i = ${i}`, label("fg-ta", "middle", 13)) + text(360, y + 19, String(before), label("fg-t", "middle", 13)) + text(440, y + 19, String(after), label("fg-ta", "middle", 13));
    });
    inner += text(20, 130, "After the loop,", label("fg-tm", "start", 12)) + text(20, 148, "total is 15 = 1+2+3+4+5", label("fg-tm", "start", 12));
    return FG.svg(inner, "A trace table of the loop that adds the numbers one to five: the running total goes 1, 3, 6, 10 and 15", { w: 480, h: 206 });
  })();
  FIGURES["conditionals-and-loops-python"] = [
    { section: "Key ideas", caption: "Conditions are checked in order, and the first true one decides the result.", svg: gradeFlow },
    { section: "Worked examples", caption: "A trace table follows each pass of a loop; the total grows by i each time.", svg: loopTrace },
  ];
})();
