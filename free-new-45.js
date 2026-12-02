// Free-response questions for guides added after the first library (batch 45: computer science, high school, computational thinking).

(() => {
  // Fenced blocks: Python code, or plain pseudocode (one string per line).
  const code = (...lines) => "```python\n" + lines.join("\n") + "\n```";
  const pseudo = (...lines) => "```text\n" + lines.join("\n") + "\n```";

  Object.assign(FREE_RESPONSE, {
    "algorithms-and-flowcharts-computational-thinking": [
      fr(
        "(a) Use the \"largest in a list\" algorithm (start with the first number, replace it whenever you meet a bigger one) on $12, 7, 19, 19, 3$ and show the value after each item. (b) Use Euclid's algorithm to find the greatest common divisor of $84$ and $36$, and of $35$ and $14$. (c) How many comparisons does the largest-number algorithm need for $50$ numbers? (d) Name one edge case you would test for it.",
        "**(a)** Start with $12$. Item $7$: not bigger, so $12$. Item $19$: bigger, so $19$. The next $19$: not bigger (it is equal), so $19$. Item $3$: not bigger, so $19$. The largest is $19$. The values are $12, 12, 19, 19, 19$.",
        "**(b)** For $84$ and $36$: $84\\bmod36=12$, then $36\\bmod12=0$, so the answer is $12$. For $35$ and $14$: $35\\bmod14=7$, then $14\\bmod7=0$, so the answer is $7$. Each time the last non-zero remainder is the greatest common divisor.",
        "**(c)** Each of the other $49$ numbers is compared once, so $49$ comparisons. The work grows in step with the length of the list.",
        "**(d)** Good edge cases: a list with one number (the answer is that number), a list where the largest is first or last, a list where the largest is repeated, and a list of negative numbers. A correct algorithm must give the right answer in every one of them.",
      ),
      fr(
        "A cinema sets ticket prices by age: under $5$ free; $5$ to $17$ costs $8$; $18$ to $64$ costs $15$; $65$ and over costs $10$. (a) Describe the algorithm as a flowchart in words, naming the shapes. (b) Write the matching Python. (c) Give the price for ages $4, 5, 17, 18, 64, 65$. (d) Why must the age ranges not overlap, and why is the order of the tests important?",
        "**(a)** An **oval** \"Start\"; a **parallelogram** \"Input age\"; a **diamond** \"age < 5?\" with yes leading to a **rectangle** \"price = 0\"; on no, a diamond \"age < 18?\" with yes leading to \"price = 8\"; on no, a diamond \"age < 65?\" with yes leading to \"price = 15\", and no leading to \"price = 10\"; all four paths join at a **parallelogram** \"Output price\" and an **oval** \"End\".",
        "**(b)**\n" + code("if age < 5:", "    price = 0", "elif age < 18:", "    price = 8", "elif age < 65:", "    price = 15", "else:", "    price = 10", "print(price)"),
        "**(c)** Ages $4, 5, 17, 18, 64, 65$ cost $0, 8, 8, 15, 15, 10$. The boundary ages ($4/5$, $17/18$, $64/65$) are the important tests, because mistakes with `<` and `<=` show up exactly there.",
        "**(d)** Every age must lead to exactly one price, so the ranges must not overlap or leave gaps. In an `if / elif` chain only the **first** true branch runs, so the tests go from the smallest range up; if the test `age < 65` came first, a child of $10$ would be charged $15$.",
      ),
    ],
    "decomposition-pattern-recognition-abstraction": [
      fr(
        "(a) Find the rule for the sequence $5, 9, 13, 17, \\dots$, and use it to find the $20$th term. (b) Is $100$ in the sequence? Is $101$? (c) Find $1+2+\\dots+50$ using the pairing idea. (d) How many handshakes occur among $12$ people if each pair shakes hands once?",
        "**(a)** The sequence goes up by $4$ each time and starts at $5$ for $n=1$, so the $n$th term is $5+4(n-1)=4n+1$. Check: $n=4$ gives $17$ ✓. The $20$th term is $4\\cdot20+1=81$.",
        "**(b)** Solve $4n+1=100$: $n=24.75$, which is not a whole number, so $100$ is **not** in the sequence. For $101$: $4n+1=101$ gives $n=25$, so $101$ is the $25$th term.",
        "**(c)** Pair the first and last: $1+50=51$, $2+49=51$, and so on. There are $25$ pairs, so the sum is $25\\cdot51=1275$. The formula $\\frac{n(n+1)}{2}=\\frac{50\\cdot51}{2}=1275$ agrees.",
        "**(d)** Count person by person: the first shakes $11$ hands, the next $10$ new ones, and so on, giving $11+10+\\dots+1=66$. The formula $\\frac{n(n-1)}{2}=\\frac{12\\cdot11}{2}=66$ gives the same.",
      ),
      fr(
        "A teacher wants a program that reads a class's test marks and reports the average and the highest mark. (a) Decompose the problem into at least four parts. (b) Which parts form a pattern that a loop can repeat, and which should be functions? (c) Write a function `area(w, h)` and use it to total the floor area of rooms measuring $4\\times3$, $5\\times2$ and $6\\times6$. (d) What detail can be ignored (abstracted away) in this problem?",
        "**(a)** For example: (1) read the marks into a list; (2) find the total and the average; (3) find the highest mark; (4) display the results. Each part has clear inputs and outputs and can be tested alone.",
        "**(b)** Reading each mark and adding it to a total is the same action repeated for each student, so a **loop** repeats it. Parts (2) and (3) are natural **functions**: `average(marks)` and `highest(marks)`, each taking a list and returning a value, so they can be reused and tested separately.",
        "**(c)**\n" + code("def area(w, h):", "    return w * h", "", "print(area(4, 3) + area(5, 2) + area(6, 6))") + "The areas are $12$, $10$ and $36$, so the output is `58`. The function generalizes \"width times height\" to any room.",
        "**(d)** Student names, the room layout, the time of day and the format of the paper are all irrelevant to computing the average and highest. Only the list of numbers matters, so the model of the problem is just a list of marks. Abstraction keeps what the question needs and drops the rest.",
      ),
    ],
    "pseudocode-writing-and-reading-algorithms": [
      fr(
        "(a) Write pseudocode that counts how many numbers in a list are even. (b) Trace it on $[3, 8, 6, 5, 10]$. (c) Translate it into Python. (d) Why does the pseudocode set the counter to $0$ before the loop?",
        "**(a)**\n" + pseudo("SET count ← 0", "FOR EACH number IN list", "    IF number MOD 2 = 0 THEN", "        SET count ← count + 1", "    END IF", "END FOR", "OUTPUT count"),
        "**(b)** The numbers are checked in turn: $3$ is odd (count stays $0$), $8$ is even ($1$), $6$ is even ($2$), $5$ is odd ($2$), $10$ is even ($3$). The output is $3$.",
        "**(c)**\n" + code("count = 0", "for number in numbers:", "    if number % 2 == 0:", "        count = count + 1", "print(count)") + "`MOD` becomes `%` and `=` in the comparison becomes `==`, because in Python a single `=` stores a value.",
        "**(d)** The loop adds to `count`, so `count` needs a known starting value. Without `SET count ← 0` its starting value is undefined and the result could be wrong or the program could crash. The setting must also come **before** the loop, otherwise it would reset to $0$ at every pass.",
      ),
      fr(
        "A student wrote this pseudocode to print the average of a list of scores:\n" + pseudo("SET total ← 0", "FOR EACH score IN scores", "SET total ← total + score", "OUTPUT total / LENGTH(scores)") + "(a) Find two ways in which the layout or structure is wrong. (b) Rewrite it correctly and say what is output for $[80, 90, 100]$. (c) A second student writes `WHILE n > 0` with nothing that changes `n`. What happens, and how do you fix it? (d) A list's second item is called position $2$ in one pseudocode style and index $1$ in Python. Explain.",
        "**(a)** The loop body is not indented, so it is unclear which lines repeat, and the `FOR EACH` block has no `END FOR`. A reader (or a translator) cannot tell whether `OUTPUT` is inside or after the loop.",
        "**(b)**\n" + pseudo("SET total ← 0", "FOR EACH score IN scores", "    SET total ← total + score", "END FOR", "OUTPUT total / LENGTH(scores)") + "For $[80, 90, 100]$ the total is $270$ and the output is $270/3=90$.",
        "**(c)** The condition `n > 0` is always true, so the loop **never ends**. Add a step inside the loop that moves `n` toward $0$, such as `SET n ← n - 1`, so the condition eventually becomes false.",
        "**(d)** Python numbers list positions from $0$, so the first item is index $0$ and the second is index $1$. Some pseudocode styles count from $1$, making the second item position $2$. It is the same item with a different counting convention, so say which you use when you translate.",
      ),
    ],
    "searching-and-simple-sorting-algorithms": [
      fr(
        "The sorted list is $[3, 8, 15, 21, 27, 34, 42]$. (a) Show the steps of a binary search for $8$. (b) Show the steps for $10$ and say what the algorithm concludes. (c) What is the most steps binary search needs for a sorted list of $1000$ items, and for $1{,}000{,}000$ items? (d) Why does binary search fail on an unsorted list?",
        "**(a)** `low = 0`, `high = 6`, `mid = 3` (value $21$). $21>8$, so go left: `high = 2`. Now `mid = 1` (value $8$): found at index $1$ after **2** steps.",
        "**(b)** `mid = 3` ($21>10$, go left, `high = 2`); `mid = 1` ($8<10$, go right, `low = 2`); `mid = 2` ($15>10$, go left, `high = 1`). Now `low > high`, so the range is empty: $10$ is **not** in the list, concluded after $3$ comparisons.",
        "**(c)** Each step halves the remaining items. For $1000$ items at most $10$ steps are needed ($2^{10}=1024$), and for $1{,}000{,}000$ items at most $20$ ($2^{20}=1{,}048{,}576$). A linear search could take $1000$ and $1{,}000{,}000$.",
        "**(d)** The search relies on one comparison with the middle item telling it which half contains the target. If the list is not sorted, the other half may still hold the target, so the algorithm can throw away the part where the item actually is and report it missing.",
      ),
      fr(
        "Sort $[4, 3, 1, 2]$ from smallest to largest. (a) Show each step of a selection sort. (b) Show each pass of a bubble sort and count the comparisons. (c) How many comparisons would a simple sort make for $8$ items? (d) You must find one name in an unsorted list of $5000$ names, and then $2000$ more names in the same list. Which approach would you use, and why?",
        "**(a)** The smallest of $[4,3,1,2]$ is $1$; swap it with the first item: $[1,3,4,2]$. The smallest of $[3,4,2]$ is $2$; swap with the second position: $[1,2,4,3]$. The smallest of $[4,3]$ is $3$; swap: $[1,2,3,4]$. Three passes.",
        "**(b)** Pass $1$: compare $(4,3)$ swap, $(4,1)$ swap, $(4,2)$ swap, giving $[3,1,2,4]$. Pass $2$: compare $(3,1)$ swap, $(3,2)$ swap, giving $[1,2,3,4]$. Pass $3$: compare $(1,2)$ and $(2,3)$, no swaps. That is $3+2+1=6$ comparisons in total, the same as $\\frac{4\\cdot3}{2}$.",
        "**(c)** $\\frac{8\\cdot7}{2}=28$ comparisons.",
        "**(d)** For the single search a linear search is best (at most $5000$ comparisons), because sorting would cost more than one scan. For the further $2000$ searches it pays to **sort once** and then use binary search, which needs at most $13$ steps per search ($2^{13}=8192>5000$), instead of up to $5000$ each time. Use the built-in `sorted` rather than writing a slow simple sort.",
      ),
    ],
  });
})();
