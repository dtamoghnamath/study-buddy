// Free-response questions for guides added after the first library (batch 44: computer science, high school, programming basics in Python).

(() => {
  // A fenced Python code block, one string per line (the page draws it as a <pre> block).
  const code = (...lines) => "```python\n" + lines.join("\n") + "\n```";

  Object.assign(FREE_RESPONSE, {
    "variables-and-data-types-python": [
      fr(
        "(a) Trace this program and give the output:\n" + code("a = 3", "b = a", "a = a * 2", "b = b + a", "print(a, b)") + "(b) Give the value and type of `10 / 4`, `10 // 4`, `'10' * 2` and `str(10) + '2'`. (c) Write a line that converts a Fahrenheit temperature in `f` to Celsius, and say what it gives for `212` and `50`.",
        "**(a)** `a = 3` and `b = a` make both $3$. Then `a = a * 2` makes `a` equal to $6$ (and `b` stays $3$), and `b = b + a` makes `b` equal to $3+6=9$. The output is `6 9`.",
        "**(b)** `10 / 4` is `2.5`, a float, because `/` always gives a float. `10 // 4` is `2`, an int. `'10' * 2` repeats the text and gives `'1010'`, a str. `str(10) + '2'` joins two strings and gives `'102'`, also a str.",
        "**(c)** `celsius = (f - 32) * 5 / 9`. For `212` it is $(180)\\cdot5/9=100.0$ and for `50` it is $18\\cdot5/9=10.0$. The brackets matter: without them, `f - 32 * 5 / 9` would multiply before subtracting and give the wrong answer.",
      ),
      fr(
        "A shop program reads a price and a quantity as text: `price = '4.50'` and `quantity = '3'`. (a) Write the lines that compute the total and print it with exactly two decimal places. (b) What goes wrong with `age = input('Age? ')` followed by `print(age + 1)`, and how do you fix it? (c) A film lasts $135$ minutes. Use `//` and `%` to give it in hours and minutes.",
        "**(a)** The values are strings, so convert them first:\n" + code("total = float(price) * int(quantity)", "print(f'{total:.2f}')") + "`float('4.50')` is $4.5$ and `int('3')` is $3$, so the total is $13.5$ and the f-string prints `13.50`.",
        "**(b)** `input` always returns a string, so `age + 1` tries to add a string and a number and raises a `TypeError`. The fix is to convert: `age = int(input('Age? '))`, after which `age + 1` works.",
        "**(c)** `135 // 60` is `2` hours (the whole number of hours) and `135 % 60` is `15` minutes (the remainder). Check: $2\\cdot60+15=135$.",
      ),
    ],
    "conditionals-and-loops-python": [
      fr(
        "(a) Write a loop that adds up the multiples of $3$ below $20$ and give the answer. (b) Trace this loop and say how many times the body runs and what `x` is at the end:\n" + code("x = 1", "while x < 50:", "    x = x * 3") + "(c) A nested loop has `for row in range(4)` outside and `for col in range(3)` inside. How many times does the inner body run?",
        "**(a)**\n" + code("total = 0", "for n in range(3, 20, 3):", "    total = total + n", "print(total)") + "`range(3, 20, 3)` gives $3, 6, 9, 12, 15, 18$, and the sum is $63$.",
        "**(b)** `x` goes $1\\to3\\to9\\to27\\to81$. The test `x < 50` is true for $1$, $3$, $9$ and $27$, so the body runs $4$ times, and the loop stops when `x` is $81$.",
        "**(c)** The outer loop runs $4$ times and each time the inner loop runs $3$ times, so the inner body runs $4\\times3=12$ times.",
      ),
      fr(
        "A student writes a grade program:\n" + code("if score >= 70:", "    grade = 'C'", "elif score >= 80:", "    grade = 'B'", "elif score >= 90:", "    grade = 'A'", "else:", "    grade = 'F'") + "(a) What grade does the program give for $85$ and for $95$? (b) Rewrite it correctly. (c) How many of the numbers in `[4, 11, 7, 20, 3]` are odd, and what loop counts them? (d) What does `range(2, 20, 5)` produce?",
        "**(a)** For $85$ the first test `score >= 70` is already true, so the grade is `'C'` and the other branches are skipped. For $95$ the result is also `'C'`. Only the first true branch runs, so the strictest test must come first.",
        "**(b)** Test from the highest down:\n" + code("if score >= 90:", "    grade = 'A'", "elif score >= 80:", "    grade = 'B'", "elif score >= 70:", "    grade = 'C'", "else:", "    grade = 'F'"),
        "**(c)** The odd numbers are $11$, $7$ and $3$, so $3$. For example:\n" + code("count = 0", "for n in [4, 11, 7, 20, 3]:", "    if n % 2 == 1:", "        count = count + 1", "print(count)"),
        "**(d)** It starts at $2$ and adds $5$ each time, stopping before $20$: `2, 7, 12, 17`.",
      ),
    ],
    "functions-parameters-return-scope-python": [
      fr(
        "(a) Write a function `is_leap(year)` that returns `True` for a leap year: divisible by $4$, except century years, which must be divisible by $400$. (b) Give its result for $2024$, $1900$, $2000$ and $2023$. (c) Explain the difference between a parameter and an argument, and between `print` and `return`.",
        "**(a)**\n" + code("def is_leap(year):", "    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)"),
        "**(b)** $2024$: divisible by $4$ and not by $100$, so `True`. $1900$: divisible by $100$ but not by $400$, so `False`. $2000$: divisible by $400$, so `True`. $2023$: not divisible by $4$, so `False`.",
        "**(c)** A **parameter** is the name in the definition (`year`); an **argument** is the actual value in a call (`2024`). `print` shows text on the screen but gives back nothing (`None`); `return` sends a value back so the program can use it, for example in an `if` or another calculation. `is_leap` should return, so other code can test years.",
      ),
      fr(
        "(a) What does this program print?\n" + code("def f(x):", "    x = x + 1", "    return x", "", "y = 5", "z = f(y)", "print(y, z)") + "(b) Write `total(prices)` that adds the numbers in a list and returns the sum, and give the result for `[2.5, 4, 1.5]`. (c) A classmate's version has `total = 0` inside the loop and prints `3` for `[1, 2, 3]` instead of `6`. Explain.",
        "**(a)** Inside `f`, `x` is a local variable that receives $5$ and becomes $6$, and `f` returns $6$. The global `y` is not changed, so the output is `5 6`.",
        "**(b)**\n" + code("def total(prices):", "    s = 0", "    for p in prices:", "        s = s + p", "    return s") + "For `[2.5, 4, 1.5]` the sum is `8.0`.",
        "**(c)** Setting `total = 0` inside the loop resets it on every pass, so after the last item it holds only that item: the function returns $3$. The fix is to put `total = 0` before the loop.",
      ),
    ],
    "lists-and-dictionaries-python": [
      fr(
        "For `scores = [72, 95, 88, 61, 95]`: (a) Find the highest score and the index of its first occurrence. (b) Find the average. (c) What are `scores[1:4]` and `scores[-2:]`? (d) How do you get the top three scores, highest first?",
        "**(a)** `max(scores)` is $95$ and `scores.index(95)` is $1$ (the first $95$ is at position $1$).",
        "**(b)** `sum(scores) / len(scores)` is $411/5=82.2$.",
        "**(c)** `scores[1:4]` is `[95, 88, 61]` (positions $1$, $2$ and $3$). `scores[-2:]` starts at the second-to-last item and goes to the end: `[61, 95]`.",
        "**(d)** `sorted(scores, reverse=True)[:3]` gives `[95, 95, 88]`. `sorted` returns a new list and leaves `scores` unchanged.",
      ),
      fr(
        "A shop keeps `inventory = {'apple': 4, 'pear': 0}`. (a) Add `'banana': 7` and sell three apples. (b) What does `inventory.get('kiwi', 0)` give, and why is it safer than `inventory['kiwi']`? (c) Write a loop that prints the items that are out of stock. (d) After `a = [1, 2, 3]`, `b = a`, `b[0] = 99`, what is `a`? What if `b = a.copy()`?",
        "**(a)**\n" + code("inventory['banana'] = 7", "inventory['apple'] = inventory['apple'] - 3") + "The dictionary is now `{'apple': 1, 'pear': 0, 'banana': 7}`.",
        "**(b)** It gives `0`, the default, because there is no `'kiwi'` key. `inventory['kiwi']` would raise a `KeyError` and crash the program.",
        "**(c)**\n" + code("for item, amount in inventory.items():", "    if amount == 0:", "        print(item)") + "This prints `pear`.",
        "**(d)** With `b = a`, both names refer to one list, so changing `b[0]` changes `a` too: `a` is `[99, 2, 3]`. With `b = a.copy()`, `b` is a separate list, so `a` stays `[1, 2, 3]` and `b` is `[99, 2, 3]`.",
      ),
    ],
    "debugging-errors-testing-python": [
      fr(
        "A function is meant to add the numbers in a list:\n" + code("def total_bad(nums):", "    for n in nums:", "        total = 0", "        total = total + n", "    return total", "", "print(total_bad([1, 2, 3]))") + "(a) What does it print, and what should it print? (b) Which kind of bug is this? (c) Describe how you would find it using `print`, and give the fix. (d) Give two more test inputs you would try.",
        "**(a)** It prints `3`, but it should print `6`.",
        "**(b)** A **logic error**: the program runs without complaint but the answer is wrong.",
        "**(c)** Add `print(n, total)` inside the loop. The output shows `total` going back to $0$ at the start of every pass, so only the last item is kept. The line `total = 0` is in the wrong place. Moving it above the loop fixes the bug, and the function then returns $6$.",
        "**(d)** An empty list `[]` (expected $0$: with the fix, `total` stays $0$) and a single item such as `[7]` (expected $7$). Negative numbers like `[-1, 1]` (expected $0$) are also worth trying.",
      ),
      fr(
        "Classify each bug as a syntax, runtime or logic error and say how Python (or you) would notice it: (a) `print('hi'` (b) `x = 10 / 0` (c) `area = width + height` when the area of a rectangle was wanted, with `width = 3`, `height = 4`. (d) The function `max_of(nums)` starts with `best = nums[0]`. Which input breaks it, and what error does it give?",
        "**(a)** A **syntax error**: the closing bracket is missing, so Python will not run the program and reports a `SyntaxError` at that line.",
        "**(b)** A **runtime error**: the program starts, but when it reaches the line, Python raises `ZeroDivisionError: division by zero`.",
        "**(c)** A **logic error**: the program runs but prints $7$ when the area is $3\\cdot4=12$. Nothing crashes, so it is found only by checking against a result you know. The fix is `width * height`.",
        "**(d)** The empty list `[]`: `nums[0]` does not exist, so Python raises `IndexError: list index out of range`. To handle it, check `if not nums:` first and decide what to return (or raise a clear error).",
      ),
    ],
  });
})();
