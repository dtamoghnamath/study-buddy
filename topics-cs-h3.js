// Built-in topics (Computer Science, high school, batch 3: programming basics, in Python): functions,
// lists and dictionaries, debugging.
(() => {
  const { text, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  // A fenced Python code block, one string per line (the page draws it as a <pre> block).
  const code = (...lines) => "```python\n" + lines.join("\n") + "\n```";

  TOPICS.push(
    {
      id: "functions-parameters-return-scope-python",
      subject: "Computer Science",
      stage: "High school",
      title: "Functions: Parameters, Return and Scope",
      keywords: ["functions in programming", "defining a function with def", "function parameters and arguments", "return value versus print", "local and global scope", "default parameter values", "calling a function", "why use functions", "function returns none", "python def and return", "function in python", "python function", "python functions", "how to write a function", "how to write a function in python", "what is a function in programming"],
      intro: [
        "A **function** is a named block of code that does one job and can be used again and again. You have already used built-in ones: `print`, `len` and `range`. With `def` you write your own.",
        "A function can take **inputs** (called **parameters**) and give back an **output** with `return`. Once it is written, any part of the program can **call** it by name, passing in the values to work on.",
        "Functions are how programmers break a big problem into small, named pieces, so each piece can be written, tested and reused on its own.",
      ],
      key: [
        "**Defining:** `def square(n):` starts the function, and the indented lines below are its body. Nothing runs until the function is called.",
        "**Calling:** `square(4)` runs the body with `n` set to `4`. The value `4` is the **argument**; the name `n` is the **parameter**.",
        "**`return`** sends a value back to whoever called the function and ends the function. A function with no `return` gives back `None`.",
        "**`print` is not `return`.** `print` shows something on the screen; `return` hands a value back so the program can keep using it.",
        "**Default values:** `def greet(name, greeting='Hello'):` lets callers leave out `greeting`.",
        "**Scope:** a variable created inside a function is **local**: it exists only while the function runs, and a global variable of the same name is a different variable.",
      ],
      theory: [
        "**Abstraction.** Once `average(scores)` works, the rest of the program only needs to know what it does, not how. This keeps programs readable and lets you fix a bug in one place instead of everywhere you copied the code.",
        "**Each call has its own variables.** When a function is called, Python makes a fresh set of local variables for that call (a **stack frame**), and removes it when the function returns. That is why two calls cannot interfere, and why a function can even call itself (recursion).",
        "**Return versus side effects.** A function that only computes and returns a value is easy to test and combine: `square(square(2))` works. A function that prints or changes something outside itself has a **side effect**, which is harder to reuse.",
        "**One job per function.** Short functions with clear names (`is_even`, `area_circle`) are easier to understand and test than one long function that does everything.",
      ],
      proofs: [
        "**Tracing a call.**\n" + code("def square(n):", "    return n * n", "", "print(square(4) + square(3))") + "\nThe first call runs with `n = 4` and returns $16$; the second runs with `n = 3` and returns $9$. The sum is $25$, so the output is `25`.",
        "**`print` inside a function is not a result.**\n" + code("def double(x):", "    print(x * 2)", "", "y = double(3)", "print(y)") + "\nThe call prints `6` (the side effect) but returns nothing, so `y` is `None` and the last line prints `None`. Writing `return x * 2` would give `y` the value $6$.",
        "**Local scope.**\n" + code("x = 10", "", "def g():", "    x = 5", "    return x", "", "print(g(), x)") + "\nInside `g`, `x = 5` makes a new local variable. The global `x` is untouched, so the output is `5 10`.",
        "**Calls inside calls.**\n" + code("def add(a, b):", "    return a + b", "", "print(add(add(1, 2), add(3, 4)))") + "\nThe inner calls run first: `add(1, 2)` is $3$ and `add(3, 4)` is $7$. Then `add(3, 7)` is $10$.",
        "**Default values.**\n" + code("def greet(name, greeting='Hello'):", "    return greeting + ', ' + name + '!'", "", "print(greet('Ana'))", "print(greet('Ana', 'Hi'))") + "\nThe first call uses the default and gives `Hello, Ana!`; the second replaces it and gives `Hi, Ana!`.",
        "**A function with a loop.**\n" + code("def average(nums):", "    total = 0", "    for n in nums:", "        total = total + n", "    return total / len(nums)", "", "print(average([80, 90, 100]))") + "\nThe loop makes `total` equal to $270$, the list has $3$ items, and $270/3=90$, so the output is `90.0`. Because `return` is after the loop, the function finishes adding before it returns.",
        "**A function that calls itself.**\n" + code("def fact(n):", "    if n <= 1:", "        return 1", "    return n * fact(n - 1)", "", "print(fact(4))") + "\n`fact(4)` is $4\\cdot$`fact(3)`, which is $4\\cdot3\\cdot$`fact(2)`, which is $4\\cdot3\\cdot2\\cdot$`fact(1)`. The call `fact(1)` returns $1$ without calling again, and the products give $24$.",
      ],
      example: [
        "**A reusable test.**\n" + code("def is_even(n):", "    return n % 2 == 0", "", "print(is_even(10), is_even(7))") + "\nThe output is `True False`. The function returns a bool, so it can be used straight in an `if`.",
        "**Area of a circle.**\n" + code("def area_circle(r):", "    return 3.14159 * r * r", "", "print(round(area_circle(3), 2))") + "\nThe output is `28.27`. The formula is written once and used for any radius.",
        "**Keeping a value in range.**\n" + code("def clamp(v, lo, hi):", "    return max(lo, min(v, hi))", "", "print(clamp(15, 0, 10), clamp(-3, 0, 10), clamp(5, 0, 10))") + "\nThe output is `10 0 5`: values above $10$ become $10$, values below $0$ become $0$, and others stay.",
      ],
      mistakes: [
        "Using `print` where you needed `return`, so the caller gets `None`.",
        "Writing the function name without parentheses (`square` instead of `square(4)`), which gives the function itself, not a result.",
        "Calling a function before it is defined, which causes a `NameError`.",
        "Expecting a variable made inside a function to exist outside it.",
        "Putting code after a `return` in the same block: it never runs.",
        "Passing arguments in the wrong order, such as `clamp(0, 15, 10)` instead of `clamp(15, 0, 10)`.",
      ],
      formulas: [
        "`def name(parameters):` then an indented body",
        "`return value` ends the function and sends the value back",
        "no `return` means the function gives back `None`",
        "local variables disappear when the function ends",
        "`name(arguments)` calls the function",
      ],
      deep: {
        intro: [
          "**Keyword arguments.** You can name arguments in a call: `greet(name='Ana', greeting='Hi')`, so the order does not matter and the call reads clearly.",
          "**A trap with default values.** A default that is a list is created once and **shared** by every call. `def add(item, bucket=[]):` then keeps growing the same list between calls. Use `None` as the default and make a new list inside.",
          "**Checking your function.** An `assert` statement stops with an error if something is false: `assert square(3) == 9`. A few asserts make a quick test of a function.",
        ],
        key: [
          "**Keyword arguments:** `f(a=1, b=2)`.",
          "**Shared default:** never use a list as a default value.",
          "**`assert`:** a one-line check that something is true.",
        ],
        example: [
          "**Shared default.** Calling `add(1)` and then `add(2)` with `bucket=[]` returns `[1]` and then `[1, 2]`, not `[2]`.",
          "**Assert.** `assert is_even(10)` does nothing, but `assert is_even(7)` stops the program with an `AssertionError`.",
          "**Lambda.** A tiny unnamed function: `lambda n: n * n` does the same as `square`.",
        ],
        mistakes: [
          "Using a mutable default such as `bucket=[]` and being surprised that it remembers earlier calls.",
          "Writing one giant function with many jobs instead of several small ones.",
          "Changing a global variable inside a function without realizing it needs the `global` keyword.",
        ],
        formulas: [
          "default `None`, then `if bucket is None: bucket = []`",
          "`assert condition` stops if the condition is false",
          "`lambda n: n * n` is an unnamed function",
        ],
      },
      quiz: [
        mc("Basics", "A function is", "a named block of code that can be reused", ["a type of variable", "a loop that never ends", "a kind of error"], "Define it once, call it many times."),
        mc("Basics", "What does `return` do?", "sends a value back to the caller", ["shows text on the screen", "starts a loop", "deletes the function"], "It also ends the function."),
        mc("Key ideas", "In `def add(a, b):`, the names `a` and `b` are", "parameters", ["arguments", "return values", "constants"], "They stand for the inputs."),
        mc("Key ideas", "In the call `add(2, 3)`, the values `2` and `3` are", "arguments", ["parameters", "local variables", "functions"], "The actual values passed in."),
        mc("Worked examples", "What does this print?\n" + code("def square(n):", "    return n * n", "", "print(square(4) + square(3))"), "`25`", ["`49`", "`7`", "`14`"], "$16+9$."),
        mc("Worked examples", "After the function prints `6`, what does the last line show?\n" + code("def double(x):", "    print(x * 2)", "", "y = double(3)", "print(y)"), "`None`", ["`6`", "`3`", "an error"], "There is no `return`."),
        mc("Worked examples", "What does `greet('Ana')` return?\n" + code("def greet(name, greeting='Hello'):", "    return greeting + ', ' + name + '!'"), "`'Hello, Ana!'`", ["`'Ana, Hello!'`", "`'Hello'`", "an error"], "The default is used.", true),
        mc("Theory and proofs", "A variable created inside a function", "exists only while that function runs (local scope)", ["is available everywhere", "is saved to a file", "cannot be used at all"], "Each call has its own local variables."),
        mc("Theory and proofs", "A main reason to use functions is", "to avoid repeating code and to split a problem into named pieces", ["to make programs run slower", "to avoid using variables", "to hide errors"], "Reuse and clarity."),
        mc("Theory and proofs", "A function with no `return` statement gives back", "`None`", ["`0`", "an empty string", "an error"], "The special value for \"nothing\".", true),
        mc("Common mistakes", "Writing `square` instead of `square(4)` gives", "the function itself, not a result", ["`16`", "`None`", "a loop"], "The parentheses make the call."),
        mc("Common mistakes", "Using `print` instead of `return` means the caller", "cannot use the result in later calculations", ["gets double the result", "gets an error", "runs the function twice"], "It gets `None`."),
        mc("Common mistakes", "Calling `greet('Ana')` before the `def greet` has run causes", "a `NameError`, because the function does not exist yet", ["the text `greet`", "a loop", "`None`"], "Define first, then call.", true),
        mc("Quick reference", "Which line starts a function definition?", "`def area(r):`", ["`area(r) = def`", "`function area(r)`", "`return area(r)`"], "`def`, the name, parameters and a colon."),
        mc("Quick reference", "Which header gives `greeting` a default value?", "`def greet(name, greeting='Hello'):`", ["`def greet(name, greeting == 'Hello'):`", "`def greet(name; greeting):`", "`def greet(name) = 'Hello':`"], "Use `=` after the parameter name."),
      ],
    },
    {
      id: "lists-and-dictionaries-python",
      subject: "Computer Science",
      stage: "High school",
      title: "Lists and Dictionaries",
      keywords: ["lists in python", "python dictionary key value pairs", "list indexing and slicing", "list append and remove", "dictionary lookup with get", "lists versus dictionaries", "copying a list and aliasing", "counting items with a dictionary", "sorting a list", "two dimensional lists", "python list", "python lists", "what is a list in python", "list in python", "dictionary in python", "python dictionaries", "what is a dictionary in python"],
      intro: [
        "Real programs work with collections of data: the scores in a class, the words in a document, the items in a shopping cart. Python has two main built-in tools for this.",
        "A **list** is an ordered collection of items, written in square brackets: `[4, 8, 15]`. Items are found by **position** (index), starting at $0$. A **dictionary** is a collection of **key-value pairs** in curly braces: `{'name': 'Ana', 'age': 16}`. Values are found by **key**, such as `'name'`.",
        "Choosing between them is the first design decision: use a list when order and position matter, and a dictionary when you look things up by a label.",
      ],
      key: [
        "**Indexing:** for `nums = [4, 8, 15, 16, 23, 42]`, `nums[0]` is `4` and `nums[-1]` is `42` (negative counts from the end). Valid indexes of a list of length $n$ are $0$ to $n-1$.",
        "**Slicing:** `nums[1:4]` is `[8, 15, 16]`: from position $1$ up to but not including position $4$.",
        "**Changing a list:** `append(x)` adds to the end, `pop()` removes and returns the last item, `remove(x)` removes the first copy of `x`, `len(nums)` gives the size, and `x in nums` tests membership.",
        "**Dictionary:** `d['name']` looks up a value, `d['age'] = 17` changes or adds one, `d.get('z', 0)` gives `0` if `'z'` is missing, and `'name' in d` tests for a key.",
        "**Looping:** `for item in nums:` goes through the items; `for key, value in d.items():` goes through the pairs.",
        "**Useful functions:** `sum(nums)`, `max(nums)`, `min(nums)` and `sorted(nums)` (which returns a new sorted list).",
      ],
      theory: [
        "**Lists can change; copies share.** Lists are **mutable**: you can change them in place. After `b = a`, both names refer to the **same** list, so changing it through `b` also changes `a`. Use `a.copy()` to get an independent list.",
        "**Why dictionaries are fast.** Finding an item in a list means checking items one by one, which for a million items can take up to a million comparisons. A dictionary uses the key to jump almost directly to the value, so a lookup takes about the same time however large it is.",
        "**What can be a key.** Keys must be values that cannot change, such as strings, numbers and tuples. A list cannot be a key, because changing it would change where it belongs.",
        "**Lists of lists.** A grid or table can be a list of lists, such as `[[1, 2, 3], [4, 5, 6]]`, where `grid[1][2]` is `6` (row $1$, column $2$).",
      ],
      proofs: [
        "**Indexes and slices.**\n" + code("nums = [4, 8, 15, 16, 23, 42]", "print(nums[0], nums[-1], nums[1:4], len(nums))") + "\nThe output is `4 42 [8, 15, 16] 6`. The slice stops before position $4$, so it holds the items at positions $1$, $2$ and $3$.",
        "**Changing a list.**\n" + code("items = [1, 2, 3]", "items.append(4)", "last = items.pop()", "items.remove(2)", "print(items, last)") + "\nAfter `append` the list is `[1, 2, 3, 4]`; `pop` removes and returns $4$; `remove(2)` leaves `[1, 3]`. The output is `[1, 3] 4`.",
        "**Two names, one list.**\n" + code("a = [1, 2]", "b = a", "b.append(3)", "c = a.copy()", "c.append(4)", "print(a, c)") + "\nThe name `b` is another name for the same list, so `a` becomes `[1, 2, 3]`. The copy `c` is separate, so the output is `[1, 2, 3] [1, 2, 3, 4]`.",
        "**Counting with a dictionary.**\n" + code("words = ['a', 'b', 'a', 'c', 'a', 'b']", "counts = {}", "for w in words:", "    counts[w] = counts.get(w, 0) + 1", "print(counts)") + "\nThe first time a word appears, `get` gives $0$ and the count becomes $1$; each later time it adds $1$. The output is `{'a': 3, 'b': 2, 'c': 1}`.",
        "**Updating and looking up.**\n" + code("scores = {'Ana': 90}", "scores['Ben'] = 85", "print(scores.get('Cy', 0), 'Ana' in scores, len(scores))") + "\nThe dictionary now has two entries. `get('Cy', 0)` gives the default $0$, `'Ana' in scores` is `True` and `len` is $2$, so the output is `0 True 2`.",
        "**Finding the largest value.**\n" + code("biggest = 0", "for v in [3, 9, 2, 7]:", "    if v > biggest:", "        biggest = v", "print(biggest)") + "\n`biggest` goes $0\\to3\\to9$ and stays $9$, since $2$ and $7$ are smaller. The built-in `max([3, 9, 2, 7])` gives the same $9$.",
        "**Sorting.** `sorted([5, 2, 9, 1])` gives `[1, 2, 5, 9]` and `sorted([5, 2, 9, 1], reverse=True)` gives `[9, 5, 2, 1]`. Words sort alphabetically, and `sorted(['pear', 'apple', 'fig'], key=len)` sorts by length to give `['fig', 'pear', 'apple']`. The original list is unchanged, because `sorted` returns a new one.",
      ],
      example: [
        "**Class average.**\n" + code("scores = [72, 95, 88, 61, 95]", "print(sum(scores) / len(scores))") + "\nThe sum is $411$ and there are $5$ scores, so the output is `82.2`.",
        "**A record.**\n" + code("person = {'name': 'Ana', 'age': 16}", "person['age'] = 17", "print(person)") + "\nThe output is `{'name': 'Ana', 'age': 17}`: one key was updated.",
        "**Which is which.** A playlist (order matters) is a list; a phone book (look up a number by name) is a dictionary.",
      ],
      mistakes: [
        "Using an index past the end: a list with $5$ items has indexes $0$ to $4$, and `items[5]` gives an `IndexError`.",
        "Looking up a missing key with `d['z']`, which gives a `KeyError`. Use `d.get('z')` or test `'z' in d`.",
        "Believing `b = a` makes a copy of a list. It makes a second name for the same list.",
        "Writing `x = items.append(4)`: `append` changes the list and returns `None`, so `x` is `None`.",
        "Confusing `[]` (list) with `{}` (dictionary) when creating an empty collection.",
        "Adding or removing items from a list while looping over it, which skips items.",
      ],
      formulas: [
        "`nums[0]` first, `nums[-1]` last; valid indexes $0$ to $n-1$",
        "`nums[a:b]` runs from `a` up to but not including `b`",
        "`d[key]` looks up; `d.get(key, default)` is safe",
        "`b = a` shares one list; `b = a.copy()` makes a new one",
        "`sorted(x)` returns a new sorted list",
      ],
      deep: {
        intro: [
          "**Tuples and sets.** A **tuple** like `(3, 4)` is like a list that cannot change, and works as a dictionary key. A **set** like `{1, 2, 3}` holds unique items and answers \"is this in the set?\" quickly.",
          "**List comprehensions.** `[x for x in range(10) if x % 2 == 1]` builds `[1, 3, 5, 7, 9]` in one line, and `{w: len(w) for w in words}` builds a dictionary.",
          "**Choosing structures.** The choice of data structure changes how fast a program is: checking membership in a list is slow for large data, but a set or dictionary does it almost instantly.",
        ],
        key: [
          "**Tuple:** an unchangeable list.",
          "**Set:** unique items with fast membership tests.",
          "**Comprehension:** build a collection in one line.",
        ],
        example: [
          "**Duplicates.** `set([1, 2, 2, 3, 3, 3])` is `{1, 2, 3}`.",
          "**Fast lookup.** Checking `x in big_list` for a million items may take a million steps; `x in big_set` takes about one.",
          "**Grid.** `grid = [[1, 2, 3], [4, 5, 6]]` has `len(grid)` equal to $2$ rows, and `grid[1][2]` is $6$.",
        ],
        mistakes: [
          "Using a list as a dictionary key (it is not allowed because it can change).",
          "Using a list for repeated membership tests on large data instead of a set.",
          "Making a grid with `[[0] * 3] * 2`, where both rows are the same list.",
        ],
        formulas: [
          "tuple `(3, 4)` cannot change",
          "set `{1, 2, 3}` has no duplicates",
          "`{w: len(w) for w in words}` builds a dictionary",
        ],
      },
      quiz: [
        mc("Basics", "A list is", "an ordered collection of items", ["a pair of a key and a value", "a single number", "a kind of loop"], "Found by position."),
        mc("Basics", "A dictionary stores", "key-value pairs", ["only numbers", "only text", "items in a fixed order by position"], "You look up a value by its key."),
        mc("Key ideas", "For `nums = [4, 8, 15, 16]`, `nums[0]` is", "`4`", ["`8`", "`16`", "`0`"], "Counting starts at $0$."),
        mc("Key ideas", "For `nums = [4, 8, 15, 16]`, `nums[-1]` is", "`16`", ["`4`", "`15`", "an error"], "Negative indexes count from the end."),
        mc("Worked examples", "For `nums = [4, 8, 15, 16, 23, 42]`, `nums[1:4]` is", "`[8, 15, 16]`", ["`[4, 8, 15, 16]`", "`[8, 15, 16, 23]`", "`[15, 16, 23]`"], "Position $4$ is excluded."),
        mc("Worked examples", "Counting `['a', 'b', 'a', 'c', 'a', 'b']` with a dictionary gives", "`{'a': 3, 'b': 2, 'c': 1}`", ["`{'a': 1, 'b': 1, 'c': 1}`", "`['a', 'b', 'c']`", "`{3: 'a', 2: 'b', 1: 'c'}`"], "It counts each word."),
        mc("Worked examples", "What does this print?\n" + code("a = [1, 2]", "b = a", "b.append(3)", "print(a)"), "`[1, 2, 3]`", ["`[1, 2]`", "`[3]`", "`[1, 2, 3, 3]`"], "`a` and `b` are the same list.", true),
        mc("Theory and proofs", "Looking up a key in a dictionary is fast because", "it jumps to the value instead of checking every item", ["dictionaries are small", "it sorts the keys first", "it uses a loop"], "Lookup time barely depends on size."),
        mc("Theory and proofs", "Which can be a dictionary key?", "a string", ["a list", "a dictionary", "a set"], "Keys must not be changeable."),
        mc("Theory and proofs", "After `b = a` for a list `a`, the two names", "refer to the same list", ["refer to two separate copies", "refer to the first item only", "cannot be used together"], "Use `a.copy()` for a separate list.", true),
        mc("Common mistakes", "A list with $5$ items has valid indexes", "`0` to `4`", ["`1` to `5`", "`0` to `5`", "`1` to `4`"], "`items[5]` is an `IndexError`."),
        mc("Common mistakes", "`d['z']` when `'z'` is not a key causes", "a `KeyError`", ["the value `None`", "the value `0`", "a new key"], "`d.get('z')` avoids this."),
        mc("Common mistakes", "After `x = [1, 2, 3].append(4)`, `x` is", "`None`", ["`[1, 2, 3, 4]`", "`4`", "`[4]`"], "`append` returns nothing.", true),
        mc("Quick reference", "Which adds an item to the end of a list?", "`append`", ["`add_to_front`", "`insert_key`", "`pop`"], "`pop` removes the last item."),
        mc("Quick reference", "`d.get('z', 0)` returns", "`0` if `'z'` is not a key", ["an error", "`'z'`", "`None` always"], "The second argument is the default."),
      ],
    },
    {
      id: "debugging-errors-testing-python",
      subject: "Computer Science",
      stage: "High school",
      title: "Debugging",
      keywords: ["debugging a program", "finding and fixing bugs", "syntax error runtime error logic error", "reading a python error message", "traceback and error type", "print statements for debugging", "testing with edge cases", "off by one error", "rubber duck debugging", "how to debug code", "debug", "debugging", "debug my code", "how do i debug my code", "how to debug", "error in my code", "syntax error", "traceback", "fix a bug", "fixing bugs", "bug in my program"],
      intro: [
        "A **bug** is a mistake in a program that makes it behave wrongly. Everyone who programs writes bugs, so a crucial skill is **debugging**: finding out what is wrong and fixing it.",
        "Debugging works best as a careful investigation, not guessing. You collect evidence (what did the program do, and what did you expect?), make a hypothesis about the cause, test it, and repeat.",
        "There are three kinds of bug, and each is found in a different way: **syntax errors**, **runtime errors** and **logic errors**.",
      ],
      key: [
        "**Syntax error:** the code breaks the language's rules (a missing bracket or colon), so the program will not even start. Python tells you the line.",
        "**Runtime error:** the program starts but **crashes** on a bad operation, such as `10 / 0` (`ZeroDivisionError`), `[1, 2, 3][3]` (`IndexError`), `'a' + 1` (`TypeError`) or an unknown name (`NameError`).",
        "**Logic error:** the program runs without complaint but gives the **wrong answer**. These are the hardest, because nothing points to them.",
        "**Read the error message.** In Python the **last line** says the error type and what went wrong, and the lines above it name the file and line number where it happened.",
        "**Debugging cycle:** reproduce the bug, narrow down where it is, form a guess about the cause, change **one** thing, test again.",
        "**Tools:** `print` statements to show values as the program runs, a debugger to step through line by line, and small **test cases**.",
      ],
      theory: [
        "**Bugs are wrong assumptions.** A bug usually means your picture of what the code does differs from what it really does. Debugging means finding where the two pictures split, by checking the actual values at each step.",
        "**Narrow it down.** If the bug is somewhere in $100$ lines, check the value halfway. If it is already wrong there, the bug is in the first half; if right, in the second. Each check halves the search, so about $\\lceil\\log_2100\\rceil=7$ checks find the line.",
        "**Test the edges.** Bugs hide at the extremes: an empty list, a single item, zero, negative numbers, the first and last element. Choose test cases for the normal case and for these edge cases, with the answers worked out by hand beforehand.",
        "**Fix causes, not symptoms.** Adding a special case that hides one wrong output without finding why leaves the real bug in place. Change one thing at a time, so you know which change had which effect.",
      ],
      proofs: [
        "**Reading a syntax error.** The line `print('Hi'` is missing its closing bracket. Python stops before running anything and reports a `SyntaxError` at that line. Adding `)` fixes it. Nothing in the program ran, which is the sign of a syntax error.",
        "**Reading a runtime error.**\n" + code("nums = [1, 2, 3]", "print(nums[3])") + "\nThe message ends with `IndexError: list index out of range`. The list has $3$ items, so the valid indexes are $0$, $1$, $2$, and index $3$ does not exist. The fix is `nums[2]` (or `nums[-1]` for the last item).",
        "**Finding a logic error.**\n" + code("def average(a, b):", "    return a + b / 2", "", "print(average(4, 8))") + "\nThe program runs, but prints `8.0`, not the expected `6.0`. Division comes before addition, so it works out $4+(8/2)=8$. The fix is brackets: `(a + b) / 2`, which gives $12/2=6.0$. Testing with numbers whose answer you know exposed the bug.",
        "**An off-by-one bug.**\n" + code("total = 0", "for i in range(1, 10):", "    total = total + i", "print(total)") + "\nThe program prints $45$, but $1+2+\\dots+10=55$. The `range` stops before $10$. Using `range(1, 11)` gives $55$. Checking against a value you know (the formula $\\frac{10\\cdot11}{2}=55$) revealed it.",
        "**Debugging with `print`.**\n" + code("def total_bad(nums):", "    for n in nums:", "        total = 0", "        total = total + n", "    return total", "", "print(total_bad([1, 2, 3]))") + "\nThe output is `3`, not `6`. Adding `print(n, total)` inside the loop shows `total` going back to $0$ on every pass: the line `total = 0` is in the wrong place. Moving it above the loop fixes it.",
        "**Edge cases find crashes.**\n" + code("def max_of(nums):", "    best = nums[0]", "    for n in nums:", "        if n > best:", "            best = n", "    return best") + "\nThe function works for `[4, 9, 2]` (gives $9$), for `[7]` (gives $7$) and for `[-5, -2, -9]` (gives $-2$). For the empty list `[]` it crashes with `IndexError`, because `nums[0]` does not exist. Testing the empty case reveals this.",
        "**Locating a bug by halving.** In a $100$-line program, print a value at line $50$. If it is already wrong, the bug is in lines $1$ to $50$, so check line $25$ next, and so on: $100\\to50\\to25\\to13\\to7\\to4\\to2\\to1$, which is $7$ checks.",
      ],
      example: [
        "**A good bug report to yourself.** \"Expected `6.0`, got `8.0`, for `average(4, 8)`. The answer is too high, so addition seems to happen before the division.\"",
        "**Rubber duck debugging.** Explaining your code line by line, out loud, to a rubber duck (or a friend) often makes the wrong assumption jump out.",
        "**Common error messages.** `ZeroDivisionError` (division by zero), `ValueError` (right type, bad value, like `int('abc')`), `KeyError` (missing dictionary key), `TypeError` (wrong type for an operation).",
      ],
      mistakes: [
        "Not reading the error message, or only glancing at the first line instead of the last line and the line number.",
        "Changing many things at once, so you cannot tell which change helped.",
        "Assuming the bug is in the language or the computer rather than in your own code.",
        "Testing only one input, so the program looks correct until it meets an edge case.",
        "Adding a special case to hide a wrong answer without finding the cause.",
        "Rewriting everything instead of narrowing down where the problem is.",
      ],
      formulas: [
        "syntax error: will not start; runtime error: crashes; logic error: wrong answer",
        "the last line of a Python error says the type and the reason",
        "debugging cycle: reproduce, narrow down, guess, change one thing, test",
        "halving a search of $n$ lines takes about $\\lceil\\log_2n\\rceil$ checks",
        "test the normal case and the edges: empty, one item, zero, negative",
      ],
      deep: {
        intro: [
          "**Handling errors on purpose.** `try` and `except` let a program react to a runtime error instead of crashing: `try: n = int(text)` then `except ValueError: n = 0`. Use it for errors you expect (bad user input), not to hide bugs.",
          "**A debugger.** A debugger lets you pause the program at a **breakpoint**, look at all the variables, and step one line at a time. It is the print-statement idea with more power.",
          "**Automatic tests.** A set of `assert` checks (a **test suite**) can be rerun after every change. When you fix a bug, add a test that would have caught it, so it cannot return unnoticed (a **regression test**).",
        ],
        key: [
          "**`try` / `except`:** handle an expected error.",
          "**Breakpoint:** pause and inspect the variables.",
          "**Regression test:** a test added after a bug fix.",
        ],
        example: [
          "**Safe input.**\n" + code("try:", "    n = int('abc')", "except ValueError:", "    n = 0") + "\nThe conversion fails with `ValueError`, the `except` branch runs, and `n` is $0$.",
          "**A test for the fix.** After fixing `average`, add `assert average(4, 8) == 6`. If someone breaks it again, the assert fails.",
          "**Why not hide errors.** Wrapping everything in `except:` with no message makes real bugs invisible.",
        ],
        mistakes: [
          "Catching every error silently, so real bugs vanish.",
          "Fixing a bug without adding a test, so it can come back.",
          "Leaving debugging `print` statements in finished code.",
        ],
        formulas: [
          "`try: ... except ValueError: ...`",
          "`assert average(4, 8) == 6`",
          "breakpoint: pause and look at the variables",
        ],
      },
      quiz: [
        mc("Basics", "A bug is", "a mistake in a program that makes it behave wrongly", ["a type of variable", "a fast computer", "a kind of loop"], "Debugging is finding and fixing it."),
        mc("Basics", "A syntax error", "breaks the language's rules, so the program will not run", ["gives the wrong answer silently", "only happens at the end", "is harmless"], "Python reports the line."),
        mc("Key ideas", "A program runs but prints the wrong answer. This is a", "logic error", ["syntax error", "NameError", "typing error"], "Nothing crashes, so it is hard to spot."),
        mc("Key ideas", "The most useful part of a Python error message is", "the last line (the error type) and the line number", ["the first blank line", "the file size", "nothing"], "It says what went wrong and where."),
        mc("Worked examples", "What does this print?\n" + code("def average(a, b):", "    return a + b / 2", "", "print(average(4, 8))"), "`8.0`", ["`6.0`", "`12.0`", "`4.0`"], "Division happens before addition."),
        mc("Worked examples", "Adding $1$ to $10$ with `for i in range(1, 10)` gives", "`45`", ["`55`", "`10`", "`36`"], "The `range` leaves out $10$."),
        mc("Worked examples", "About how many halving checks find a bug in $100$ lines?", "$7$", ["$100$", "$50$", "$2$"], "$100\\to50\\to25\\to13\\to7\\to4\\to2\\to1$.", true),
        mc("Theory and proofs", "Why test an empty list or a single item?", "bugs often hide at the extremes", ["they run faster", "they are the only valid inputs", "errors never occur elsewhere"], "Edge cases break assumptions."),
        mc("Theory and proofs", "A good first step after finding a bug is to", "reproduce it reliably", ["rewrite the whole program", "ignore it", "delete the tests"], "You can only fix what you can trigger."),
        mc("Theory and proofs", "Changing only one thing at a time", "shows which change fixed or broke something", ["slows the computer", "prevents errors", "is not allowed"], "Otherwise you cannot tell.", true),
        mc("Common mistakes", "The best response to an error message is to", "read it carefully, including the line number", ["delete the line", "run it again and hope", "ignore it"], "It tells you where to look."),
        mc("Common mistakes", "Rewriting everything instead of narrowing down the problem", "wastes time and may add new bugs", ["always works fastest", "is the only way", "cannot fail"], "Find the cause first."),
        mc("Common mistakes", "A program passes one test. This means", "it may still fail on other inputs", ["it is correct for all inputs", "it has no bugs", "the tests are unnecessary"], "One test is not proof.", true),
        mc("Quick reference", "`10 / 0` causes", "`ZeroDivisionError`", ["`KeyError`", "`SyntaxError`", "`NameError`"], "A runtime error."),
        mc("Quick reference", "Debugging with `print` is used to", "show variable values as the program runs", ["make the program faster", "fix syntax errors automatically", "delete bugs"], "It shows where the values go wrong."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // Functions: a call goes in as an argument and comes out as a returned value.
  const functionMachine = (() => {
    const call = (y, arg, result) =>
      text(40, y + 18, `square(${arg})`, label("fg-ta", "start", 14)) + arrow(120, y + 14, 170, y + 14, "fg-ink") + text(145, y + 4, "argument", label("fg-tm", "middle", 10)) +
      rect(170, y - 6, 150, 40, "fg-fill-a", 8) + text(245, y + 19, "n = " + arg, label("fg-t", "middle", 13)) +
      arrow(320, y + 14, 370, y + 14, "fg-ink") + text(345, y + 4, "returns", label("fg-tm", "middle", 10)) + rect(370, y - 2, 70, 32, "fg-fill-c", 8) + text(405, y + 20, result, label("fg-ta", "middle", 16));
    return FG.svg(
      rect(150, 6, 190, 30, "fg-fill-d", 6) + text(245, 26, "def square(n): return n * n", label("fg-ta", "middle", 12)) +
      call(70, 4, "16") + call(130, 3, "9") +
      text(240, 190, "The same function, defined once, is used for each call", label("fg-tm", "middle", 12)),
      "A function definition for square above two calls: the argument 4 goes in and 16 comes back, and the argument 3 goes in and 9 comes back", { w: 480, h: 206 });
  })();
  const scopeBoxes = FG.svg(
    rect(20, 12, 440, 190, "fg-fill-a", 10) + text(36, 34, "Global scope", label("fg-ta", "start", 14)) +
    rect(40, 48, 130, 40, "fg-fill-c", 6) + text(105, 74, "x = 10", label("fg-ta", "middle", 16)) +
    rect(210, 46, 230, 100, "fg-fill-b", 10) + text(226, 66, "Inside g()", label("fg-ta", "start", 13)) +
    rect(236, 76, 110, 40, "fg-fill-c", 6) + text(291, 102, "x = 5", label("fg-ta", "middle", 16)) + text(226, 134, "a different variable, same name", label("fg-tm", "start", 11)) +
    text(40, 128, "print(g(), x)", label("fg-ta", "start", 14)) + text(40, 150, "shows  5  10", label("fg-t", "start", 14)) +
    text(40, 184, "The global x is unchanged by the local x inside the function", label("fg-tm", "start", 11)),
    "Two boxes: the global scope containing x equal to 10, and a smaller box for the function g containing its own x equal to 5; printing g() and x shows 5 and 10", { w: 480, h: 214 });
  FIGURES["functions-parameters-return-scope-python"] = [
    { section: "Key ideas", caption: "A function is defined once; each call passes in an argument and gets a value back.", svg: functionMachine },
    { section: "Worked examples", caption: "Variables made inside a function are local: they do not touch a global variable of the same name.", svg: scopeBoxes },
  ];

  // Lists and dictionaries: indexed cells, a dictionary card, and the aliasing diagram.
  const listAndDict = (() => {
    const values = [4, 8, 15, 16, 23, 42];
    let inner = text(20, 18, "nums = [4, 8, 15, 16, 23, 42]", label("fg-ta", "start", 13));
    values.forEach((v, i) => {
      const x = 62 + i * 62;
      const inSlice = i >= 1 && i <= 3;
      inner += text(x + 28, 42, String(i), label("fg-tm", "middle", 12)) + rect(x, 48, 56, 36, inSlice ? "fg-fill-b" : "fg-fill-a", 4) + text(x + 28, 72, String(v), label("fg-ta", "middle", 15)) + text(x + 28, 102, String(i - 6), label("fg-tm", "middle", 12));
    });
    inner += text(14, 42, "index", label("fg-tm", "start", 10)) + text(14, 102, "from end", label("fg-tm", "start", 10));
    inner += text(240, 128, "nums[1:4] is [8, 15, 16]: from index 1 up to, but not including, 4", label("fg-tb", "middle", 12));
    inner += text(20, 160, "person = {'name': 'Ana', 'age': 16}", label("fg-ta", "start", 13));
    [["'name'", "'Ana'"], ["'age'", "16"]].forEach(([k, v], i) => {
      const x = 40 + i * 200;
      inner += rect(x, 172, 90, 34, "fg-fill-d", 4) + text(x + 45, 194, k, label("fg-ta", "middle", 13)) + arrow(x + 92, 189, x + 106, 189, "fg-ink") + rect(x + 108, 172, 70, 34, "fg-fill-c", 4) + text(x + 143, 194, v, label("fg-ta", "middle", 13));
    });
    inner += text(240, 232, "list: find by position   |   dictionary: find by key", label("fg-tm", "middle", 12));
    return FG.svg(inner, "A list of six numbers with positive indexes from zero to five above and negative indexes below, with the slice from index one to three highlighted, and a dictionary with two key and value pairs", { w: 480, h: 246 });
  })();
  const aliasing = (() => {
    const listBox = (x, y, items, cls = "fg-fill-a") => items.map((v, i) => rect(x + i * 34, y, 32, 30, cls, 4) + text(x + i * 34 + 16, y + 20, String(v), label("fg-ta", "middle", 14))).join("");
    return FG.svg(
      text(20, 18, "b = a  (same list)", label("fg-tb", "start", 13)) +
      text(56, 54, "a", label("fg-ta", "middle", 15)) + text(56, 92, "b", label("fg-ta", "middle", 15)) +
      arrow(72, 50, 178, 66, "fg-ink") + arrow(72, 88, 178, 74, "fg-ink") + listBox(180, 54, [1, 2, 3], "fg-fill-b") + text(300, 74, "after b.append(3)", label("fg-tm", "start", 11)) +
      text(20, 140, "c = a.copy()  (a new list)", label("fg-tb", "start", 13)) +
      text(56, 178, "a", label("fg-ta", "middle", 15)) + text(56, 216, "c", label("fg-ta", "middle", 15)) +
      arrow(72, 174, 178, 174, "fg-ink") + arrow(72, 212, 178, 212, "fg-ink") + listBox(180, 160, [1, 2, 3], "fg-fill-a") + listBox(180, 198, [1, 2, 3, 4], "fg-fill-c") +
      text(330, 218, "after c.append(4)", label("fg-tm", "start", 11)) + text(330, 180, "a is unchanged", label("fg-tm", "start", 11)),
      "Two diagrams: with b equal to a, the names a and b both point to one list that shows 1, 2, 3 after appending 3; with c equal to a copy, c points to a separate list so appending 4 leaves a unchanged", { w: 480, h: 240 });
  })();
  FIGURES["lists-and-dictionaries-python"] = [
    { section: "Key ideas", caption: "A list is found by position (counting from 0); a dictionary by key.", svg: listAndDict },
    { section: "Worked examples", caption: "b = a gives two names for one list, so a change shows through both; copy() makes a separate list.", svg: aliasing },
  ];

  // Debugging: the three kinds of error, and the cycle to follow.
  const bugKinds = (() => {
    const card = (x, title, cls, when, example) =>
      rect(x, 14, 150, 170, cls, 10) + text(x + 75, 38, title, label("fg-ta", "middle", 13)) + text(x + 75, 62, when[0], label("fg-t", "middle", 11)) + text(x + 75, 78, when[1], label("fg-t", "middle", 11)) +
      text(x + 75, 112, "example", label("fg-tm", "middle", 10)) + text(x + 75, 132, example[0], label("fg-ta", "middle", 11)) + text(x + 75, 150, example[1], label("fg-tm", "middle", 10)) + text(x + 75, 166, example[2], label("fg-tm", "middle", 10));
    return FG.svg(
      card(10, "Syntax error", "fg-fill-b", ["will not even start;", "Python shows the line"], ["print('Hi'", "missing closing bracket", "→ SyntaxError"]) +
      card(165, "Runtime error", "fg-fill-d", ["starts, then crashes", "on a bad operation"], ["10 / 0", "→ ZeroDivisionError", "also IndexError, TypeError"]) +
      card(320, "Logic error", "fg-fill-a", ["runs normally but", "gives the wrong answer"], ["a + b / 2", "average(4, 8) is 8.0", "expected 6.0"]) +
      text(240, 206, "Syntax errors are easiest to find; logic errors are hardest", label("fg-tm", "middle", 12)),
      "Three cards: syntax errors stop the program from starting, runtime errors crash it partway, and logic errors run but give a wrong answer", { w: 480, h: 220 });
  })();
  const debugCycle = (() => {
    const steps = ["1 Reproduce", "2 Narrow down", "3 Guess the cause", "4 Change ONE thing", "5 Test again"];
    const centerX = 240, centerY = 112, radiusX = 168, radiusY = 82;
    const points = steps.map((_, i) => {
      const angle = (-90 + i * 72) * Math.PI / 180;
      return [centerX + radiusX * Math.cos(angle), centerY + radiusY * Math.sin(angle)];
    });
    let inner = "";
    points.forEach(([x, y], i) => {
      const [nextX, nextY] = points[(i + 1) % 5];
      inner += arrow(x + (nextX - x) * 0.32, y + (nextY - y) * 0.32, x + (nextX - x) * 0.68, y + (nextY - y) * 0.68, "fg-ink");
    });
    points.forEach(([x, y], i) => { inner += rect(x - 62, y - 15, 124, 30, i === 4 ? "fg-fill-c" : "fg-fill-a", 8) + text(x, y + 5, steps[i], label("fg-ta", "middle", 12)); });
    inner += text(centerX, centerY + 6, "still wrong? go round again", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A cycle of five debugging steps: reproduce the bug, narrow down where it is, guess the cause, change one thing, test again, and repeat if it is still wrong", { w: 480, h: 232 });
  })();
  FIGURES["debugging-errors-testing-python"] = [
    { section: "Key ideas", caption: "The three kinds of bug differ in when and how they show themselves.", svg: bugKinds },
    { section: "Worked examples", caption: "Debugging is a loop: change one thing and test, and repeat until the output is right.", svg: debugCycle },
  ];
})();
