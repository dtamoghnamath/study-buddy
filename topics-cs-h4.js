// Built-in topics (Computer Science, high school, batch 4: computational thinking): algorithms and
// flowcharts, decomposition and patterns.
(() => {
  const { text, arrow, circle, rect, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  // Fenced blocks: Python code, or plain pseudocode (one string per line).
  const code = (...lines) => "```python\n" + lines.join("\n") + "\n```";
  const pseudo = (...lines) => "```text\n" + lines.join("\n") + "\n```";

  TOPICS.push(
    {
      id: "algorithms-and-flowcharts-computational-thinking",
      subject: "Computer Science",
      stage: "High school",
      title: "Algorithms and Flowcharts",
      keywords: ["what is an algorithm", "algorithms and flowcharts", "flowchart symbols", "how to draw a flowchart", "algorithm steps in order", "sequence selection and iteration", "euclidean algorithm for greatest common divisor", "trace table for an algorithm", "correctness of an algorithm", "algorithm versus program", "draw a flowchart", "flowchart", "flowcharts", "how do i draw a flowchart", "how to make a flowchart"],
      intro: [
        "An **algorithm** is a precise, step-by-step method for solving a problem or completing a task. A recipe, directions to a friend's house and the long-division method are all algorithms. Computers need them because a computer can only follow instructions that leave nothing to guess.",
        "A good algorithm is **finite** (it ends), **unambiguous** (every step has exactly one meaning), takes some **input** and gives some **output**, and each step is simple enough to actually carry out.",
        "A **flowchart** draws an algorithm as a picture: boxes for the steps and arrows for the order. Flowcharts help you check the logic before you write any code, and the same algorithm can later be written in any programming language.",
      ],
      key: [
        "**Three building blocks.** Every algorithm is made of **sequence** (steps in order), **selection** (choose a path with an `if`) and **iteration** (repeat steps with a loop).",
        "**Flowchart symbols:** an **oval** for start and end, a **rectangle** for a process (do something), a **diamond** for a decision with yes and no paths, a **parallelogram** for input and output, and **arrows** for the flow.",
        "**Trace table:** a table with one column per variable and one row per step, used to follow an algorithm by hand and see what it does.",
        "**Algorithm versus program:** the algorithm is the method; the program is one way of writing it in a language such as Python.",
        "**Correctness:** an algorithm is correct if it gives the right output for **every** valid input, not just the examples you tried. Test normal cases and edge cases.",
        "**Efficiency:** we can compare algorithms by counting steps. Finding the largest of $n$ numbers takes $n-1$ comparisons.",
      ],
      theory: [
        "**Why precision matters.** \"Add some salt\" is fine for a person but not for a computer. An algorithm must say exactly what to do, in what order, and when to stop. Vague steps are the most common mistake when you first write algorithms.",
        "**The same problem, different algorithms.** There are often several ways to solve a problem, and they differ in speed. Algorithms that look quite different can give identical results, so we judge them on correctness first and then on how many steps they take as the input grows.",
        "**Euclid's algorithm** (about $300$ BC) finds the greatest common divisor of two numbers by repeated division. It is one of the oldest algorithms still in everyday use, and it shows how a loop with a clear stopping condition can replace a lot of work.",
        "**Flowcharts and code.** A decision diamond becomes an `if` or the test of a `while` loop, a loop in the chart (an arrow going back) becomes `while` or `for`, and each rectangle becomes one or more lines of code. Drawing the chart first makes the code easier to write.",
      ],
      proofs: [
        "**Largest in a list.** Algorithm: set `largest` to the first number; look at each remaining number; if it is bigger than `largest`, replace `largest`. For the list $7, 3, 9, 4$ the trace is: start $7$; see $3$ (no change, $7$); see $9$ (bigger, now $9$); see $4$ (no change, $9$). The output is $9$. It always works because `largest` is, at every moment, the biggest number seen so far.",
        "**Euclid's algorithm.** To find the greatest common divisor of $48$ and $18$: $48\\bmod18=12$, then $18\\bmod12=6$, then $12\\bmod6=0$. The last non-zero remainder, $6$, is the answer. As a trace:\n" + pseudo("a    b    r = a mod b", "48   18   12", "18   12   6", "12   6    0   (stop: b becomes 0, answer is a = 6)"),
        "**Why Euclid's algorithm works.** If a number divides both $a$ and $b$, it also divides the remainder $r=a-qb$. So the common divisors of $(a,b)$ and of $(b,r)$ are the same, and the greatest one is unchanged. Each step makes the numbers smaller, so the remainder reaches $0$, and when $b=0$ the greatest common divisor is $a$. For $(1071, 462)$ it needs only $3$ divisions to find $21$.",
        "**Selection in action.** A payroll algorithm: pay $12$ dollars per hour, and $1.5$ times that for hours beyond $40$. For $45$ hours: $40\\cdot12=480$ plus $5\\cdot12\\cdot1.5=90$, total $570$. For $38$ hours the decision says there is no overtime, so the pay is $38\\cdot12=456$. The `if hours > 40` test chooses the path.\n" + code("hours = 45", "if hours > 40:", "    pay = 40 * 12 + (hours - 40) * 12 * 1.5", "else:", "    pay = hours * 12", "print(pay)") + "The output is `570.0`.",
        "**Testing is not proof, but edge cases catch mistakes.** For the largest-number algorithm, test a list where the largest is first, last, repeated, and a list with a single number. For Euclid's algorithm, test equal numbers (their greatest common divisor is the number) and when one divides the other: $100$ and $75$ give $25$ in two steps.",
        "**Counting steps.** To find the largest of $1000$ numbers you must compare against all the others, so $999$ comparisons; there is no way around looking at every number. Doubling the list doubles the work (about). Euclid's algorithm, in contrast, needs only a few divisions even for huge numbers, because the numbers shrink quickly.",
        "**Turning a flowchart into code.** The Euclid flowchart (input $a,b$; if $b=0$ output $a$; otherwise set $r$ to $a\\bmod b$, then $a$ to $b$, then $b$ to $r$, and repeat) becomes:\n" + code("def gcd(a, b):", "    while b != 0:", "        r = a % b", "        a = b", "        b = r", "    return a", "", "print(gcd(48, 18))") + "The arrow that loops back in the chart is the `while`. The output is `6`.",
      ],
      example: [
        "**Everyday algorithms.** Making toast, crossing at a traffic light and finding a word in a dictionary are algorithms; each has a start, ordered steps, decisions (is the light green?) and an end.",
        "**An algorithm for an even number.** Input $n$. Compute the remainder of $n$ divided by $2$. If it is $0$, output \"even\"; otherwise output \"odd\". It uses sequence and one selection. For $14$ it outputs \"even\"; for $9$ \"odd\".",
        "**Counting down.** Start with $5$; while the number is above $0$, output it and subtract $1$; then output \"Liftoff\". This uses iteration, and the trace is $5, 4, 3, 2, 1$, then Liftoff.",
      ],
      mistakes: [
        "Writing steps that are vague (\"work out the answer\") instead of precise.",
        "Forgetting a stopping condition, so the algorithm never ends.",
        "Checking an algorithm with a single example and assuming it works for all inputs.",
        "Leaving out one of the two paths from a decision diamond; both yes and no must lead somewhere.",
        "Mixing up the symbols: a decision belongs in a diamond, not a rectangle.",
        "Confusing the algorithm with the program: the same algorithm can be written in many languages.",
      ],
      formulas: [
        "building blocks: sequence, selection, iteration",
        "oval: start/end; rectangle: process; diamond: decision; parallelogram: input/output",
        "largest of $n$ numbers: $n-1$ comparisons",
        "Euclid: $\\gcd(a,b)=\\gcd(b,\\ a\\bmod b)$, stop when $b=0$",
        "correct means right for every valid input",
      ],
      deep: {
        intro: [
          "**Proving an algorithm correct.** A **loop invariant** is a statement that is true before and after every pass of the loop. For largest-in-a-list it is \"`largest` is the biggest of the items seen so far\". If the invariant holds at the start and each pass keeps it true, then when the loop ends it tells you the answer is right.",
          "**Algorithms that never end.** Some questions have no algorithm at all. The **halting problem** asks for a program that decides whether any other program will eventually stop; Alan Turing proved in $1936$ that no such algorithm can exist.",
          "**Pseudocode and flowcharts.** Flowcharts show the shape of the logic. For bigger programs people use pseudocode and diagrams of structure instead, because flowcharts get too large to read.",
        ],
        key: [
          "**Loop invariant:** a fact that stays true through every pass.",
          "**Halting problem:** no algorithm can decide whether every program stops.",
          "**Pseudocode:** text description of an algorithm without language rules.",
        ],
        example: [
          "**Invariant.** After the second item of $7,3,9,4$ is checked, `largest` is $7$, the largest of $7,3$. After the third it is $9$, the largest of $7,3,9$.",
          "**Counting steps for Euclid.** The pair $(1071,462)$ has $3$ steps; the pair $(17,5)$ has $3$ steps too and gives $1$, meaning $17$ and $5$ share no factor besides $1$.",
          "**A loop that cannot stop.** `while True:` with nothing that ends it never halts. Telling in general whether a loop will halt is impossible, which is why testers use time limits.",
        ],
        mistakes: [
          "Believing that an algorithm that worked on all your test cases must be correct.",
          "Using a flowchart for a very large program, where it becomes unreadable.",
          "Assuming every problem has an algorithm.",
        ],
        formulas: [
          "loop invariant: true before and after every pass",
          "$(1071,462)\\to(462,147)\\to(147,21)\\to(21,0)$, answer $21$",
          "no algorithm decides the halting problem (Turing, $1936$)",
        ],
      },
      quiz: [
        mc("Basics", "An algorithm is", "a precise step-by-step method for solving a problem", ["a type of computer", "a programming language", "a kind of file"], "Recipes and directions are algorithms too."),
        mc("Basics", "In a flowchart, a decision is drawn as a", "diamond", ["oval", "rectangle", "parallelogram"], "It has a yes path and a no path."),
        mc("Key ideas", "Which are the three building blocks of algorithms?", "sequence, selection and iteration", ["input, output and storage", "variables, lists and functions", "start, middle and end"], "In order, choose, repeat."),
        mc("Key ideas", "Finding the largest of $n$ numbers takes about", "$n-1$ comparisons", ["$1$ comparison", "$n^2$ comparisons", "$\\log n$ comparisons"], "Each other number is checked once."),
        mc("Worked examples", "The greatest common divisor of $48$ and $18$, by Euclid's algorithm, is", "$6$", ["$3$", "$12$", "$18$"], "$48\\bmod18=12$, $18\\bmod12=6$, $12\\bmod6=0$."),
        mc("Worked examples", "Pay is $12$ per hour, $1.5$ times for hours over $40$. For $45$ hours the pay is", "$570$", ["$540$", "$600$", "$495$"], "$480+5\\cdot18$."),
        mc("Worked examples", "In the trace of the largest-number algorithm on $7, 3, 9, 4$, the value of `largest` after the third item is", "$9$", ["$7$", "$3$", "$4$"], "$9$ is bigger than $7$.", true),
        mc("Theory and proofs", "Euclid's algorithm stops when", "the remainder is $0$", ["the numbers are equal", "the numbers are even", "the first number is $1$"], "Then $b=0$ and the answer is $a$."),
        mc("Theory and proofs", "An algorithm is correct if it", "gives the right output for every valid input", ["works on the first example", "uses a loop", "is short"], "Not just the cases you tried."),
        mc("Theory and proofs", "In a flowchart, an arrow that goes back up to an earlier step represents", "a loop", ["a decision", "the end", "an error"], "It becomes `while` or `for`.", true),
        mc("Common mistakes", "\"Work out the answer\" is a poor algorithm step because", "it is vague", ["it is too short", "it uses words", "it has no number"], "Every step must be precise."),
        mc("Common mistakes", "Which is the most likely problem if an algorithm never ends?", "there is no stopping condition", ["it has too many steps", "it uses a diamond", "it has input"], "Loops need a way to stop."),
        mc("Common mistakes", "Testing an algorithm with one example", "does not show it is correct for all inputs", ["proves it is correct", "is the best test", "is not allowed"], "Use edge cases too.", true),
        mc("Quick reference", "Which shape shows input or output?", "parallelogram", ["diamond", "oval", "rectangle"], "Rectangles are processes."),
        mc("Quick reference", "A trace table is used to", "follow an algorithm by hand, step by step", ["draw a flowchart", "store data", "speed up code"], "One column per variable."),
      ],
    },
    {
      id: "decomposition-pattern-recognition-abstraction",
      subject: "Computer Science",
      stage: "High school",
      title: "Decomposition and Patterns",
      keywords: ["decomposition of a problem", "breaking a problem into smaller parts", "pattern recognition in computing", "abstraction in computer science", "generalization from examples", "computational thinking", "four pillars of computational thinking", "finding a pattern in a number sequence", "nth term of a sequence", "triangular numbers and handshakes"],
      intro: [
        "**Computational thinking** is a way of solving problems that makes them possible for a computer, or a person, to solve step by step. Its four main ideas are **decomposition**, **pattern recognition**, **abstraction** and **algorithms**.",
        "**Decomposition** means breaking a big problem into smaller, easier ones. **Pattern recognition** means noticing what repeats or is similar. **Abstraction** means ignoring details that do not matter and keeping what does. Together they lead to an **algorithm**, the step-by-step solution.",
        "These ideas are not only for computers: planning a school event, learning a piece of music or solving a maths problem all use them.",
      ],
      key: [
        "**Decomposition:** split a task into parts that can be solved separately and then combined. A program built this way has one function per part.",
        "**Pattern recognition:** look for similarities. If you do the same thing several times, there is a pattern, and a loop or a function can replace the repetition.",
        "**Abstraction:** hide the details and keep the essentials, such as a subway map that shows stations and lines but not the real streets.",
        "**Generalization:** turn a solution to one case into a solution for all similar cases, by replacing specific numbers with variables or parameters.",
        "**Number patterns:** the sequence $2, 5, 8, 11$ goes up by $3$ each time, so the $n$th term is $3n-1$. The sequence $1, 3, 6, 10$ has differences $2, 3, 4$ and its $n$th term is $\\frac{n(n+1)}{2}$.",
        "**Combine the parts:** after solving each piece, check that the pieces fit together and test the whole.",
      ],
      theory: [
        "**Why decomposition helps.** A big problem is hard to hold in your head, but small parts can be understood, tested and fixed one at a time. Different people can work on different parts, and a part can be reused elsewhere.",
        "**Patterns turn into loops and functions.** If you write the same lines again and again with only a number changed, that is a pattern. A loop repeats the same instructions; a function with a parameter captures the part that changes.",
        "**Abstraction levels.** Programmers use layers of abstraction: you use `print` without knowing how the screen draws letters, and the screen driver uses hardware without you knowing about electricity. Each layer hides the details of the one below.",
        "**Good decompositions.** Each part should have a clear job and clear inputs and outputs, and the parts should depend on each other as little as possible. If parts are tangled together, changing one breaks another.",
      ],
      proofs: [
        "**Decomposing an average-grade program.** The problem: read test scores, find the average, and report a grade. Parts: (1) get the scores, (2) find the average, (3) convert it to a letter grade, (4) show the result. Each becomes a function:\n" + code("def average(scores):", "    return sum(scores) / len(scores)", "", "def letter_grade(avg):", "    if avg >= 90:", "        return 'A'", "    elif avg >= 80:", "        return 'B'", "    else:", "        return 'C or below'", "", "scores = [88, 92, 79]", "avg = average(scores)", "print(round(avg, 2), letter_grade(avg))") + "The average is $\\frac{259}{3}=86.33$, so the output is `86.33 B`. Each function can be tested on its own.",
        "**Finding the rule of a sequence.** For $2, 5, 8, 11$ the differences are all $3$, so the sequence adds $3$ each step. Starting at $2$ for $n=1$, the term is $2+3(n-1)=3n-1$. Check: $n=4$ gives $11$ ✓. The $10$th term is $3\\cdot10-1=29$.",
        "**Triangular numbers.** The sequence $1, 3, 6, 10, 15$ is the number of dots in triangles with $1,2,3,\\dots$ rows. The differences ($2,3,4,5$) increase by $1$. To add $1+2+\\dots+n$, pair the first with the last: Gauss noticed $1+100=101$, $2+99=101$, and so on, in $50$ pairs, so $1+\\dots+100=50\\cdot101=5050$. In general the sum is $\\frac{n(n+1)}{2}$.",
        "**Handshakes.** If $n$ people each shake hands once with everyone else, the first person shakes $n-1$ hands, the next $n-2$ new ones, and so on, giving $(n-1)+(n-2)+\\dots+1=\\frac{n(n-1)}{2}$. For $5$ people it is $10$; for $30$ people it is $435$. The pattern was found by decomposing the count person by person.",
        "**From a pattern to a loop.** To print a staircase of stars with one star in the first row, two in the second, three in the third and four in the fourth, notice that row $i$ has $i$ stars:\n" + code("for i in range(1, 5):", "    print('*' * i)") + "The pattern \"row $i$ has $i$ stars\" is the whole program, and changing `5` to `8` gives a larger staircase.",
        "**Generalization.** The area of one room is $4\\times3=12$. If you must find the area of many rooms, write `def area(w, h): return w * h` instead of separate sums. The function is a general solution: `area(4, 3)` gives $12$ and `area(5, 2)` gives $10$.",
        "**Abstraction in a model.** A map of a bus route shows stops in order and ignores the streets, distances and buildings. For the question \"how many stops until I reach school?\" that is all that is needed, and the simpler model makes the answer easy to see.",
      ],
      example: [
        "**Planning a school event.** Decompose it into venue, invitations, food, schedule and budget. Each part has an owner and a checklist, and the budget part depends on the others' costs.",
        "**A quiz app.** Parts: store the questions, ask one question, check the answer, keep the score, show the final result. The pattern \"ask, check, update the score\" repeats for every question, so it is written once as a loop.",
        "**Recognizing a pattern in text.** The words \"cat, hat, bat\" share the ending \"at\". Noticing it lets a program that rhymes words check just the endings.",
      ],
      mistakes: [
        "Trying to solve a whole problem at once instead of splitting it up.",
        "Splitting the problem into parts that depend on each other so much that none can be tested alone.",
        "Seeing a pattern in only two or three examples and assuming it continues (check more terms).",
        "Abstracting away a detail that actually matters for the question.",
        "Copying and pasting the same code with small changes instead of writing a loop or function.",
        "Forgetting to test that the combined parts work together.",
      ],
      formulas: [
        "four ideas: decomposition, pattern recognition, abstraction, algorithms",
        "arithmetic sequence: $u_n=a+(n-1)d$ (for $2,5,8,\\dots$: $3n-1$)",
        "$1+2+\\dots+n=\\frac{n(n+1)}{2}$",
        "handshakes among $n$ people: $\\frac{n(n-1)}{2}$",
        "repeated work $\\to$ loop; repeated work with changing values $\\to$ function with parameters",
      ],
      deep: {
        intro: [
          "**Top-down and bottom-up.** **Top-down design** starts with the whole problem and keeps splitting it until each piece is easy. **Bottom-up design** builds small tools first and combines them. Real projects mix both.",
          "**Modularity and interfaces.** A well-designed part exposes a small **interface** (what goes in and what comes out) and hides how it works. If the inside changes, the rest of the program does not need to.",
          "**Recursion as a pattern.** Some problems contain a smaller copy of themselves: the sum $1+\\dots+n$ is $n$ plus the sum $1+\\dots+(n-1)$. A function that calls itself captures that pattern directly.",
        ],
        key: [
          "**Top-down:** whole problem first, then split.",
          "**Interface:** what goes in and out, hiding the inside.",
          "**Recursion:** the problem contains a smaller version of itself.",
        ],
        example: [
          "**Recursion.** `def total(n): return 0 if n == 0 else n + total(n - 1)` gives `total(4) = 4 + 3 + 2 + 1 = 10`.",
          "**Interface.** A function `letter_grade(avg)` can change from three grades to five without changing the code that calls it.",
          "**Counting patterns.** Powers of two: $1, 2, 4, 8, 16$ double each time, so term $n$ is $2^{n-1}$; the tenth term is $512$.",
        ],
        mistakes: [
          "Splitting a problem into so many tiny parts that the structure is harder to follow than the problem.",
          "Letting parts reach into each other's internals instead of using a clear interface.",
          "Using recursion without a base case.",
        ],
        formulas: [
          "recursive sum: $S(n)=n+S(n-1)$, $S(0)=0$",
          "doubling: term $n$ is $2^{n-1}$",
          "interface: inputs and outputs only",
        ],
      },
      quiz: [
        mc("Basics", "Decomposition means", "breaking a problem into smaller parts", ["ignoring details", "finding a pattern", "writing code"], "Small parts are easier to solve."),
        mc("Basics", "Pattern recognition is", "noticing what repeats or is similar", ["breaking a problem apart", "hiding details", "drawing a chart"], "Patterns can become loops or functions."),
        mc("Key ideas", "A subway map that shows only stations and lines is an example of", "abstraction", ["decomposition", "debugging", "iteration"], "It hides details that do not matter."),
        mc("Key ideas", "The $n$th term of $2, 5, 8, 11, \\dots$ is", "$3n-1$", ["$n+3$", "$2n$", "$3n+1$"], "It goes up by $3$ from $2$."),
        mc("Worked examples", "The sum $1+2+\\dots+100$ is", "$5050$", ["$5000$", "$10{,}100$", "$101$"], "$50$ pairs of $101$."),
        mc("Worked examples", "How many handshakes occur among $5$ people if each pair shakes once?", "$10$", ["$5$", "$20$", "$25$"], "$\\frac{5\\cdot4}{2}$."),
        mc("Worked examples", "The staircase loop `for i in range(1, 5): print('*' * i)` prints how many rows?", "$4$", ["$5$", "$1$", "$10$"], "$i$ goes $1, 2, 3, 4$.", true),
        mc("Theory and proofs", "A good decomposition has parts that", "have clear jobs and depend on each other as little as possible", ["all depend on each other", "are as long as possible", "have no inputs"], "So each can be tested alone."),
        mc("Theory and proofs", "If the same lines appear again and again with only a number changed, you should use", "a loop or a function with a parameter", ["more copies", "a bigger variable", "a comment"], "Capture the part that changes."),
        mc("Theory and proofs", "Generalization means", "turning a solution for one case into one for all similar cases", ["ignoring all details", "deleting code", "making a flowchart"], "Replace numbers with parameters.", true),
        mc("Common mistakes", "A pattern seen in two examples", "may not continue, so test more terms", ["always continues", "is a proof", "cannot be wrong"], "Check further terms."),
        mc("Common mistakes", "Copying code and changing one number each time shows that you should", "write a loop or function instead", ["copy it more", "add comments only", "use fewer variables"], "That is a pattern."),
        mc("Common mistakes", "After solving each part, you should", "test that the parts work together", ["stop immediately", "delete the parts", "rewrite everything"], "Combining can reveal new bugs.", true),
        mc("Quick reference", "The four main ideas of computational thinking are", "decomposition, pattern recognition, abstraction and algorithms", ["variables, loops, lists and functions", "input, output, storage and processing", "reading, writing, speaking and listening"], "A standard list."),
        mc("Quick reference", "The sum $1+2+\\dots+n$ equals", "$\\frac{n(n+1)}{2}$", ["$n^2$", "$2n$", "$n(n-1)$"], "Gauss's pairing."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // Flowchart symbols: the four shapes and what each means.
  const flowSymbols = (() => {
    const note = (x, y, title, sub) => text(x, y, title, label("fg-ta", "middle", 13)) + text(x, y + 16, sub, label("fg-tm", "middle", 11));
    return FG.svg(
      rect(40, 18, 130, 40, "fg-fill-d", 20) + text(105, 43, "Start / End", label("fg-ta", "middle", 13)) + note(105, 80, "oval", "where it begins and ends") +
      rect(280, 18, 150, 40, "fg-fill-a", 2) + text(355, 43, "total = total + n", label("fg-ta", "middle", 13)) + note(355, 80, "rectangle", "a process: do something") +
      poly([[105, 124], [170, 154], [105, 184], [40, 154]], "fg-fill-b") + text(105, 159, "n > 10 ?", label("fg-ta", "middle", 13)) + note(105, 206, "diamond", "a decision: yes or no") +
      poly([[292, 134], [440, 134], [420, 174], [272, 174]], "fg-fill-c") + text(356, 159, "Input n", label("fg-ta", "middle", 13)) + note(356, 206, "parallelogram", "input or output") +
      text(240, 250, "Arrows show the order in which the steps happen", label("fg-tm", "middle", 12)),
      "The four flowchart shapes: an oval for start and end, a rectangle for a process, a diamond for a decision and a parallelogram for input and output", { w: 480, h: 264 });
  })();
  // Euclid's algorithm as a flowchart, with its trace for 48 and 18.
  const euclidFlow = (() => {
    const rows = [["48", "18", "12"], ["18", "12", "6"], ["12", "6", "0"]];
    let table = text(330, 22, "a", label("fg-tb", "middle", 12)) + text(375, 22, "b", label("fg-tb", "middle", 12)) + text(425, 22, "r", label("fg-tb", "middle", 12));
    rows.forEach((row, i) => {
      const y = 30 + i * 30;
      table += rect(300, y, 150, 26, i % 2 ? "fg-fill-a" : "fg-fill-c", 4) + row.map((v, k) => text(330 + k * 47, y + 18, v, label("fg-t", "middle", 13))).join("");
    });
    table += text(375, 134, "answer: a = 6", label("fg-ta", "middle", 13)) + text(375, 152, "(trace for a = 48, b = 18)", label("fg-tm", "middle", 10));
    return FG.svg(
      rect(70, 6, 80, 26, "fg-fill-d", 13) + text(110, 24, "Start", label("fg-ta", "middle", 12)) + arrow(110, 32, 110, 46, "fg-ink") +
      poly([[60, 76], [170, 76], [160, 46], [50, 46]], "fg-fill-c") + text(110, 66, "Input a, b", label("fg-ta", "middle", 12)) + arrow(110, 76, 110, 92, "fg-ink") +
      poly([[110, 92], [170, 118], [110, 144], [50, 118]], "fg-fill-b") + text(110, 123, "b = 0 ?", label("fg-ta", "middle", 12)) +
      arrow(170, 118, 196, 118, "fg-ink") + text(183, 110, "yes", label("fg-tm", "middle", 10)) +
      poly([[190, 142], [270, 142], [282, 112], [202, 112]], "fg-fill-c") + text(236, 132, "Output a", label("fg-ta", "middle", 12)) + arrow(236, 142, 236, 224, "fg-ink") +
      arrow(110, 144, 110, 160, "fg-ink") + text(122, 156, "no", label("fg-tm", "start", 10)) +
      rect(36, 160, 148, 46, "fg-fill-a", 4) + text(110, 178, "r = a mod b", label("fg-t", "middle", 12)) + text(110, 195, "a = b ; b = r", label("fg-t", "middle", 12)) +
      arrow(36, 183, 24, 183, "fg-ink") + arrow(24, 183, 24, 118, "fg-ink") + arrow(24, 118, 50, 118, "fg-ink") +
      rect(196, 224, 80, 26, "fg-fill-d", 13) + text(236, 242, "End", label("fg-ta", "middle", 12)) + table,
      "A flowchart of Euclid's algorithm: input a and b; if b is zero output a; otherwise replace a by b and b by the remainder and ask again; with the trace for a equal 48 and b equal 18 giving 6", { w: 480, h: 262 });
  })();
  FIGURES["algorithms-and-flowcharts-computational-thinking"] = [
    { section: "Key ideas", caption: "Four shapes are enough to draw most algorithms.", svg: flowSymbols },
    { section: "Worked examples", caption: "Euclid's algorithm: the arrow that loops back is a while loop; the trace shows the numbers shrinking to a remainder of 0.", svg: euclidFlow },
  ];

  // Decomposition: a quiz app split into parts and sub-parts.
  const quizTree = (() => {
    const node = (cx, y, w, txt, cls) => rect(cx - w / 2, y, w, 30, cls, 6) + text(cx, y + 20, txt, label("fg-ta", "middle", 12));
    const kids = [[62, "Store questions"], [186, "Ask a question"], [310, "Check answer"], [424, "Show score"]];
    let inner = node(240, 10, 150, "Build a quiz app", "fg-fill-d");
    kids.forEach(([x, name]) => { inner += arrow(240, 40, x, 76, "fg-ink") + node(x, 78, name.length > 13 ? 116 : 104, name, "fg-fill-a"); });
    const leaves = [[62, ["a list of text", "and answers"]], [186, ["print the text", "get the reply"]], [310, ["compare reply", "add 1 if right"]], [424, ["total / number", "of questions"]]];
    leaves.forEach(([x, lines]) => {
      inner += arrow(x, 108, x, 138, "fg-ink") + rect(x - 52, 138, 104, 46, "fg-fill-c", 6) + text(x, 158, lines[0], label("fg-t", "middle", 11)) + text(x, 174, lines[1], label("fg-t", "middle", 11));
    });
    inner += text(240, 214, "Each part is small enough to write and test on its own", label("fg-tm", "middle", 12));
    return FG.svg(inner, "A tree diagram: the problem of building a quiz app is split into four parts, storing questions, asking a question, checking the answer and showing the score, each with a simple description underneath", { w: 480, h: 228 });
  })();
  // Pattern recognition: triangles of dots for 1, 3, 6, 10 and the rule.
  const triangleDots = (() => {
    let inner = "";
    [1, 2, 3, 4].forEach((rows, k) => {
      const baseX = 40 + k * 112;
      for (let r = 0; r < rows; r++) for (let c = 0; c <= r; c++) inner += circle(baseX + 40 + (c - r / 2) * 18, 40 + r * 18, 6, "fg-solid-a");
      inner += text(baseX + 40, 126, String((rows * (rows + 1)) / 2), label("fg-ta", "middle", 18));
      if (k > 0) inner += text(baseX - 16, 94, "+" + rows, label("fg-tb", "middle", 13));
    });
    inner += text(240, 156, "1, 3, 6, 10, ...   each step adds one more dot than the last", label("fg-t", "middle", 12));
    inner += text(240, 184, "rule: n rows hold n(n + 1) / 2 dots", label("fg-ta", "middle", 14));
    inner += text(240, 208, "for 100 rows: 100 × 101 / 2 = 5050", label("fg-tm", "middle", 12));
    return FG.svg(inner, "Triangles of dots with one, two, three and four rows containing 1, 3, 6 and 10 dots, each step adding one more dot than the previous step", { w: 480, h: 220 });
  })();
  FIGURES["decomposition-pattern-recognition-abstraction"] = [
    { section: "Key ideas", caption: "Decomposition splits a big task into parts that can be solved and tested separately.", svg: quizTree },
    { section: "Worked examples", caption: "Spotting that each step adds one more dot gives the rule n(n + 1) / 2 for any size.", svg: triangleDots },
  ];
})();
