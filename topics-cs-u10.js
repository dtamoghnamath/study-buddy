// Built-in topics (Computer Science, undergraduate, batch 10: programming languages): programming
// paradigms, compilers, type systems.
(() => {
  const { text, line, arrow, rect, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const block = (language, ...lines) => "```" + language + "\n" + lines.join("\n") + "\n```";
  const python = (...lines) => block("python", ...lines);
  const plain = (...lines) => block("text", ...lines);

  TOPICS.push(
    {
      id: "programming-paradigms-imperative-functional-logic",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Programming Paradigms: Imperative, Object-Oriented, Functional and Logic",
      keywords: ["programming paradigms", "imperative versus declarative programming", "functional programming pure functions and immutability", "object oriented programming encapsulation inheritance polymorphism", "logic programming and prolog", "higher order functions map filter reduce", "closures and currying", "lambda calculus and church numerals", "referential transparency", "memoization and recursion", "what are programming paradigms", "what is functional programming", "what is object oriented programming", "what is a pure function", "what is a closure", "what is declarative programming", "what is lambda calculus"],
      intro: [
        "A **programming paradigm** is a style of programming: a way of organizing code and thinking about computation. Most languages support several. The main families are **imperative** (a program is a sequence of commands that change state), **object-oriented** (a program is a set of interacting objects that bundle data with behavior), **functional** (a program is the evaluation of functions without changing state) and **logic** (a program states facts and rules, and the system searches for answers).",
        "The paradigms differ in what they treat as the basic building block and in how they handle **state**. State, the values that change as a program runs, is the source of most bugs: the order of operations matters, and it is hard to reason about code that depends on hidden variables. Paradigms are different answers to the question of how to control state.",
        "Learning several paradigms makes you a better programmer in any language: you borrow ideas (immutability, higher-order functions, declarative queries) and pick the style that fits the problem.",
      ],
      key: [
        "**Imperative / procedural:** step-by-step commands (assignment, loops, conditionals) organized into procedures. Close to how hardware works. Examples: C, Pascal, early Fortran.",
        "**Object-oriented:** **objects** with **encapsulation** (data and methods together, with private internals), **inheritance** (a class extends another) and **polymorphism** (the same call does different things depending on the object's class). Examples: Java, C++, Smalltalk, Python.",
        "**Functional:** functions as first-class values; **pure functions** (the output depends only on the inputs, with no side effects); **immutable** data; recursion and **higher-order functions** (`map`, `filter`, `reduce`). Examples: Haskell, OCaml, Clojure, Elixir.",
        "**Declarative:** say **what** result you want, not **how** to compute it (SQL queries, regular expressions, HTML, spreadsheets). Functional and logic programming are declarative.",
        "**Logic:** a program is a set of facts and rules; running it means answering queries by **search and unification** (Prolog).",
        "**Referential transparency:** an expression can be replaced by its value without changing the program's behavior. Pure functions have it; it makes reasoning, testing, caching and parallelism easy.",
        "**Closure:** a function together with the variables from the scope where it was defined. **Currying:** turning a function of several arguments into a chain of one-argument functions.",
      ],
      theory: [
        "**State, time and reasoning.** In an imperative program the meaning of `x` depends on **when** you look. In a pure functional program a name always means the same value, so equational reasoning works, as in mathematics: you can substitute equals for equals. This is why pure code is easier to test and to run in parallel (no shared mutable state, so no race conditions).",
        "**Why not purely functional everywhere?** Real programs need effects: input and output, randomness, mutable state for efficiency. Functional languages isolate effects (for example Haskell's `IO` type) so that most code stays pure. Imperative and object-oriented languages gain functional features (lambdas, immutable records, streams) because they make code safer and more concise.",
        "**The mathematical foundations.** Imperative programming mirrors the **Turing machine** model; functional programming mirrors Church's **lambda calculus**; logic programming mirrors first-order logic. The Church-Turing thesis says they all compute the same functions, but they structure the thinking differently. In lambda calculus every value, even a number, can be encoded as a function (**Church numerals**).",
        "**Object orientation: strengths and criticism.** Objects model entities with state well (windows, accounts, sensors), and polymorphism lets code work on an interface without knowing the concrete type. Criticisms: deep inheritance hierarchies are rigid, mutable objects create shared-state bugs, and many problems (data transformation) are clearer as functions over data. Modern practice favors composition and small interfaces.",
      ],
      proofs: [
        "**One task, four styles.** Sum the squares of the even numbers from $1$ to $10$ ($4+16+36+64+100=220$):\n" + python("# imperative: a loop that updates a variable", "total = 0", "for n in range(1, 11):", "    if n % 2 == 0:", "        total += n * n", "", "# functional: compose pure functions, no variable updated", "from functools import reduce", "total = reduce(lambda a, b: a + b, map(lambda n: n * n, filter(lambda n: n % 2 == 0, range(1, 11))))", "", "# declarative comprehension", "total = sum(n * n for n in range(1, 11) if n % 2 == 0)") + "All three give $220$. The imperative version says **how** (initialize, loop, test, accumulate); the functional and declarative ones say **what** (square the evens and add them). In SQL it would be `SELECT SUM(n*n) FROM numbers WHERE n % 2 = 0`.",
        "**Objects and polymorphism.**\n" + python("class Rect:", "    def __init__(self, w, h): self.w, self.h = w, h", "    def area(self): return self.w * self.h", "", "class Circle:", "    def __init__(self, r): self.r = r", "    def area(self): return round(3.14159 * self.r ** 2, 2)", "", "shapes = [Rect(2, 3), Circle(1), Rect(4, 5)]", "print([s.area() for s in shapes], sum(s.area() for s in shapes))") + "The output is `[6, 3.14, 20] 29.14`. The loop calls `area()` without asking what kind of shape each is: the right method runs for each object (**dynamic dispatch**). Adding a `Triangle` class needs no change to the loop.",
        "**Closures and currying.**\n" + python("def make_counter():", "    count = 0", "    def inc():", "        nonlocal count", "        count += 1", "        return count", "    return inc", "", "c = make_counter()", "print(c(), c(), c())            # 1 2 3", "", "add3 = lambda a: lambda b: lambda c: a + b + c", "print(add3(1)(2)(3))            # 6") + "`inc` carries its own private `count` after `make_counter` has returned: a closure, which is how functional programs keep encapsulated state without classes. `add3` is curried: `add3(1)` is itself a function waiting for $b$ and $c$.",
        "**Church numerals: numbers as functions.** In the lambda calculus, the number $n$ is the function that applies $f$ to $x$ exactly $n$ times: $0=\\lambda f.\\lambda x.x$, $1=\\lambda f.\\lambda x.f\\,x$, $2=\\lambda f.\\lambda x.f\\,(f\\,x)$. The successor and addition are also functions:\n" + python("zero = lambda f: lambda x: x", "succ = lambda n: lambda f: lambda x: f(n(f)(x))", "add  = lambda m: lambda n: lambda f: lambda x: m(f)(n(f)(x))", "to_int = lambda n: n(lambda k: k + 1)(0)", "two = succ(succ(zero)); three = succ(two)", "print(to_int(add(two)(three)))   # 5") + "Arithmetic, booleans and data structures can all be encoded this way, which shows that functions alone are enough to compute everything a Turing machine can.",
        "**Why pure functions can be memoized.** The naive recursive `fib(30)` calls itself $2F_{31}-1=2{,}692{,}537$ times, because `fib(n-1)` and `fib(n-2)` recompute the same values. Since `fib(n)` is pure, its result for a given $n$ never changes, so storing results (**memoization**) is safe:\n" + python("from functools import lru_cache", "", "@lru_cache(maxsize=None)", "def fib(n):", "    return n if n < 2 else fib(n - 1) + fib(n - 2)", "", "print(fib(30))   # 832040, with only 31 distinct calls") + "The time drops from exponential to linear: $31$ calls instead of $2.7$ million. This optimization is valid **only** because of referential transparency: for a function that reads a changing global, caching would give wrong answers.",
        "**Logic programming.** In Prolog:\n" + plain("parent(tom, bob).", "parent(bob, ann).", "grandparent(X, Z) :- parent(X, Y), parent(Y, Z).", "", "?- grandparent(tom, Who).", "Who = ann.") + "The program lists facts and one rule (\"$X$ is a grandparent of $Z$ if $X$ is a parent of some $Y$ who is a parent of $Z$\"). The query asks the system to find a value of `Who`; it **searches** the facts, **unifying** variables with values and backtracking when a choice fails. The same rule also works backwards (`?- grandparent(Who, ann).` gives `tom`): relations, not one-directional functions.",
        "**Higher-order functions reduce duplication.** Instead of writing separate loops to double each number, to uppercase each name and to parse each line, one `map(f, items)` takes the operation as an argument. Similarly `filter(p, items)` keeps items satisfying a predicate and `reduce(op, items)` folds a list into one value. Complex data processing becomes a **pipeline** of such steps (`filter`, then `map`, then `reduce`), each pure and testable alone, and each stage can be parallelized because items are processed independently.",
      ],
      example: [
        "**Spreadsheets are functional.** A cell holding `=B1*2` declares a relationship; change `B1` and the cell updates. There is no \"assignment order\" to think about; the spreadsheet engine works out the evaluation order.",
        "**Web UI frameworks.** Modern interfaces (React, Elm) describe the screen as a **pure function of the application state**: `view(state)` returns the page. When the state changes, the framework recomputes the view and updates only what changed, which makes interfaces easier to reason about than manually changing the page.",
        "**Database queries.** A SQL `SELECT ... WHERE ... JOIN ...` states the result wanted; the optimizer chooses the algorithm. The programmer does not write loops, which is why the same query can run fast on a million or a billion rows.",
      ],
      mistakes: [
        "Believing one paradigm is best for every problem. Each fits some tasks (state-heavy simulations, data transformations, constraint search).",
        "Calling code \"functional\" because it uses lambdas, while still mutating shared state inside them.",
        "Memoizing a function that is not pure (it depends on time, files or global variables), giving stale results.",
        "Deep recursion in languages without tail-call optimization (Python), causing stack overflow.",
        "Overusing inheritance to share code; prefer composition and interfaces.",
        "Thinking declarative code has no cost model: the underlying search or query plan can be exponentially slow for a badly stated problem.",
      ],
      formulas: [
        "pure function: output depends only on inputs; no side effects",
        "referential transparency: an expression can be replaced by its value",
        "naive `fib(n)` makes $2F_{n+1}-1$ calls; memoized: $n+1$ calls",
        "Church numeral $n=\\lambda f.\\lambda x.f^n(x)$",
        "`map`, `filter` and `reduce` take functions as arguments",
      ],
      deep: {
        intro: [
          "**Monads and controlled effects.** A **monad** is a design pattern for sequencing computations with context: `Maybe` (possible failure), `List` (many results), `IO` (side effects), `State`. It lets pure languages describe effectful programs as values that are run at the edges. The same idea appears as promises/futures and async/await in mainstream languages.",
          "**Lazy evaluation and infinite data.** In a **lazy** language (Haskell) an expression is evaluated only when its value is needed, so you can define an infinite list of primes or Fibonacci numbers and take the first $10$. Laziness supports modular code but makes space and time use harder to predict.",
          "**Reactive and dataflow programming.** Programs are described as graphs of values that update automatically when inputs change (spreadsheets, RxJS, Excel, hardware description). Concurrency is expressed as streams of events rather than threads and locks.",
        ],
        key: [
          "**Monad:** a pattern for chaining computations that carry context.",
          "**Laziness:** compute a value only when needed; infinite structures.",
          "**Reactive:** values update automatically when their inputs change.",
        ],
        example: [
          "**Maybe.** Looking up a key in a dictionary and then an attribute of the result can fail at each step. Chaining the steps with a `Maybe` monad stops at the first failure and returns `Nothing`, with no repeated `if x is None` checks.",
          "**Lazy list.** `take 5 (map (*2) [1..])` yields `[2,4,6,8,10]` although `[1..]` is infinite, because only $5$ elements are ever computed.",
          "**Async/await.** `await fetch(url)` looks sequential but is a monadic chain of promises, letting thousands of waits proceed without thousands of threads.",
        ],
        mistakes: [
          "Treating monads as a mystery: they are just a way to chain steps with a shared context.",
          "Accidentally forcing infinite lazy structures (for example computing the length of an infinite list).",
          "Building reactive graphs with cycles or excessive updates that recompute everything.",
        ],
        formulas: [
          "monad: `return` (wrap a value) and `bind` (chain a step)",
          "lazy: evaluate on demand; infinite lists are fine until forced",
          "async/await: sequential-looking chains of promises",
        ],
      },
      quiz: [
        mc("Basics", "A pure function", "always gives the same output for the same input and has no side effects", ["changes global variables", "reads the clock", "prints to the screen"], "That is why it is easy to test."),
        mc("Basics", "Declarative programming states", "what result is wanted, not how to compute it", ["every step of the algorithm", "only the machine code", "the memory layout"], "SQL is an example."),
        mc("Key ideas", "Polymorphism means", "the same call does different things depending on the object's class", ["copying objects", "hiding data", "using many variables"], "Dynamic dispatch."),
        mc("Key ideas", "A closure is", "a function together with the variables from its defining scope", ["a class", "a loop", "a syntax error"], "It carries private state."),
        mc("Worked examples", "The sum of the squares of the even numbers from $1$ to $10$ is", "$220$", ["$385$", "$110$", "$100$"], "$4+16+36+64+100$."),
        mc("Worked examples", "Naive recursive `fib(30)` makes about", "$2.7$ million calls", ["$30$ calls", "$900$ calls", "$31$ calls"], "$2F_{31}-1$."),
        mc("Worked examples", "In the Prolog example, `?- grandparent(tom, Who).` gives", "`Who = ann`", ["`Who = bob`", "`Who = tom`", "no answer"], "tom's child bob has the child ann.", true),
        mc("Theory and proofs", "Memoization is safe only if the function is", "pure (referentially transparent)", ["recursive", "long", "object-oriented"], "Same input, same output."),
        mc("Theory and proofs", "Church numerals show that", "functions alone can encode numbers and arithmetic", ["numbers are objects", "loops are required", "recursion is impossible"], "Number $n$ applies $f$ $n$ times."),
        mc("Theory and proofs", "Pure functional code parallelizes easily because", "there is no shared mutable state to cause races", ["it uses fewer functions", "it has no loops", "it needs no memory"], "Items are independent.", true),
        mc("Common mistakes", "Code using lambdas but mutating shared state is", "not really functional", ["perfectly functional", "declarative SQL", "logic programming"], "Purity is the point."),
        mc("Common mistakes", "Python is a poor fit for very deep recursion because", "it does not optimize tail calls, so the stack can overflow", ["it has no functions", "it cannot recurse", "it is compiled"], "The recursion limit."),
        mc("Common mistakes", "Memoizing a function that reads the current time", "can return stale wrong answers", ["is always correct", "makes it faster and correct", "is required"], "It is not pure.", true),
        mc("Quick reference", "`map(f, items)` applies", "$f$ to every item", ["$f$ to the first item", "$f$ to the sum", "nothing"], "A higher-order function."),
        mc("Quick reference", "In logic programming, running a program means", "answering queries by search and unification", ["executing commands in order", "compiling to bytecode", "sorting data"], "Prolog."),
      ],
    },
    {
      id: "compilers-lexing-parsing-optimization-code-generation",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Compilers: Lexing, Parsing, Optimization and Code Generation",
      keywords: ["compilers an introduction", "compiler phases lexer parser code generator", "abstract syntax tree", "lexical analysis tokens", "recursive descent parser", "three address code and intermediate representation", "compiler optimizations constant folding dead code", "register allocation by graph coloring", "interpreter versus compiler versus jit", "stack machine bytecode", "how do compilers work", "what is a compiler", "what is a lexer", "what is an abstract syntax tree", "what is a jit compiler", "what is bytecode", "what is an interpreter"],
      intro: [
        "A **compiler** translates a program written in a high-level language into another form, usually machine code that the processor can run. An **interpreter** instead executes the program directly (or its intermediate form), and many systems combine the two, compiling to **bytecode** that a virtual machine interprets and a **just-in-time (JIT)** compiler translates to machine code while the program runs.",
        "Compilation is a **pipeline** of phases, each transforming one representation into the next: the **front end** understands the source (lexing, parsing, semantic analysis), the **middle end** works on an intermediate representation (optimization), and the **back end** produces machine code for a specific processor (instruction selection, register allocation). This design lets one front end serve many processors, and one back end serve many languages.",
        "Compilers are an application of nearly everything in theory: regular expressions and finite automata for lexing, context-free grammars for parsing, graphs and dynamic programming for optimization, and algorithms such as graph coloring for allocating registers.",
      ],
      key: [
        "**Lexical analysis (lexer):** groups characters into **tokens** (identifiers, numbers, operators, keywords), discarding whitespace and comments. It is built from regular expressions, run as a DFA, using **maximal munch** (take the longest match).",
        "**Parsing:** checks that the tokens fit the language's **grammar** and builds an **abstract syntax tree (AST)** that records the structure. Common methods: **recursive descent** (a function per grammar rule, top-down) and **LR** parsers (bottom-up, generated by tools).",
        "**Semantic analysis:** uses a **symbol table** to check that names are declared, **types** are consistent and the program obeys other rules of the language.",
        "**Intermediate representation (IR):** a simple machine-independent form such as **three-address code** (`t1 = 4 * y`) or LLVM IR, on which optimizations are done.",
        "**Optimization:** transformations that keep behavior but improve speed or size: **constant folding** (compute `3*4` at compile time), **dead-code elimination**, **common subexpression elimination**, **loop-invariant code motion**, **strength reduction** (`x*2` $\\to$ `x<<1`) and **inlining**.",
        "**Code generation:** selects machine instructions and assigns values to **registers**. **Register allocation** is modeled as **graph coloring**: variables are vertices, an edge joins two variables that are live at the same time, and colors are registers.",
      ],
      theory: [
        "**Why intermediate representations.** With $m$ languages and $n$ machines, direct translation needs $m\\times n$ compilers; with a shared IR it needs only $m$ front ends and $n$ back ends. LLVM and the JVM bytecode are widely used IRs: dozens of languages compile to them.",
        "**Optimization is constrained by correctness.** An optimization must preserve the program's meaning for **all** inputs, so compilers rely on analysis (**data-flow analysis**) to prove that a transformation is safe: that a value is never used, that an expression has no side effects, that two pointers cannot alias. When it cannot prove safety, it must not optimize. Many questions about programs are undecidable in general (by Rice's theorem), so analyses are conservative approximations.",
        "**Interpreters, compilers and JITs.** A compiler pays translation cost once and produces fast code. An interpreter starts immediately and is flexible but slower (often $10$ to $100$ times). A **JIT** compiler watches the running program, finds **hot** code (loops executed many times) and compiles it using the actual types and values seen, sometimes beating ahead-of-time compilation, at the cost of warm-up time and memory.",
        "**Complexity.** Lexing and parsing run in linear time in the program size for the usual grammars. Some back-end problems are hard: optimal register allocation is equivalent to graph coloring, which is **NP-complete**, and optimal instruction scheduling is NP-hard, so compilers use fast heuristics that give good but not always optimal results.",
      ],
      proofs: [
        "**Lexing.** The statement `count = count + 10 * rate` becomes the $7$ tokens `ID(count)`, `ASSIGN`, `ID(count)`, `PLUS`, `NUM(10)`, `TIMES`, `ID(rate)`. A lexer is a regular expression for each token type, such as `[0-9]+` for numbers and `[A-Za-z_][A-Za-z0-9_]*` for identifiers, combined into one DFA that is run on the characters, taking the longest match each time (so `ifx` is one identifier, not the keyword `if` followed by `x`).",
        "**A recursive-descent parser and AST.** The grammar $E\\to T\\,(+\\,T)^*$, $T\\to F\\,(*\\,F)^*$, $F\\to\\text{number}\\mid\\text{name}\\mid(E)$ puts multiplication below addition, giving it higher precedence. Parsing `3 + 4 * y` gives the tree $+(3,\\,*(4,y))$. The code mirrors the grammar:\n" + python("def parse_expr(tokens):", "    def expr(i):", "        node, i = term(i)", "        while i < len(tokens) and tokens[i] in '+-':", "            op = tokens[i]; right, i = term(i + 1); node = (op, node, right)", "        return node, i", "    def term(i):", "        node, i = factor(i)", "        while i < len(tokens) and tokens[i] in '*/':", "            op = tokens[i]; right, i = factor(i + 1); node = (op, node, right)", "        return node, i", "    def factor(i):", "        if tokens[i] == '(':", "            node, i = expr(i + 1); return node, i + 1", "        return tokens[i], i + 1", "    return expr(0)[0]") + "For the tokens of `2+3*4` the result is $+(2,*(3,4))$ and evaluating the tree gives $14$; for `3 + 4 * y` with $y=5$ it gives $23$. One function per rule, one pass, linear time.",
        "**From the AST to three-address code.** A post-order walk of $+(3,*(4,y))$ emits one instruction per operator:\n" + plain("t1 = 4 * y", "t2 = 3 + t1", "x  = t2") + "Each instruction has at most three operands and one operation, which is easy to analyze and translate. Temporaries `t1`, `t2` stand for intermediate values.",
        "**A stack machine.** A simple virtual machine (like the Python or Java bytecode machines) evaluates an expression with a stack. The code for `x = 3 + 4 * y` is `PUSH 3`, `PUSH 4`, `LOAD y`, `MUL`, `ADD`, `STORE x`. With $y=5$ the stack evolves as $[3]$, $[3,4]$, $[3,4,5]$, $[3,20]$, $[23]$, and `STORE` pops $23$ into $x$. No registers need to be named, which makes code generation simple at the cost of more memory traffic than register code.",
        "**Optimizations.** *Constant folding:* `x = 3 * 4 + 5` is replaced by `x = 17`, computed once at compile time instead of every time the code runs. *Common subexpression elimination:* `a = b*c + b*c` becomes `t = b*c; a = t + t`, saving one multiplication. *Strength reduction:* `x * 8` becomes `x << 3`. *Loop-invariant code motion:* in `for i in range(n): a[i] = i * (p + q)`, the value `p + q` does not change, so it is computed once before the loop: $n-1$ additions saved. *Dead-code elimination:* an assignment whose value is never used is removed. Each rewrite must be provably safe, such as requiring that the removed code has no side effects.",
        "**Register allocation as graph coloring.** Four variables $a,b,c,d$ where $a$, $b$ and $c$ are all live at once, and $c$ and $d$ overlap: the interference graph has edges $ab$, $ac$, $bc$, $cd$. The triangle $a,b,c$ needs $3$ different colors, so $3$ registers are necessary and sufficient: for example $a\\to R_0$, $b\\to R_1$, $c\\to R_2$, $d\\to R_0$ ($d$ shares a register with $a$ since they are never live together). With only $2$ registers one variable must be **spilled** to memory. Finding the minimum number of registers is graph coloring, NP-complete, so compilers use greedy heuristics (Chaitin's algorithm).",
        "**Interpreter versus compiled code.** Suppose a loop body executes $10^8$ times. An interpreter spends about $50$ ns per simple operation dispatching bytecode ($5$ seconds for one operation per iteration); compiled code needs about $1$ ns ($0.1$ s). A JIT starts interpreting, notices that the loop is hot after a few thousand iterations, compiles it (a one-time cost of milliseconds) and runs the rest at compiled speed, so the total is close to $0.1$ s plus the startup cost.",
      ],
      example: [
        "**A compiler error message.** For `int x = \"hello\";` the lexer and parser succeed, and the **semantic analysis** phase reports a type mismatch (a string assigned to an integer), using the symbol table's record that `x` was declared `int`.",
        "**Compiler flags.** `gcc -O0` does almost no optimization (fast to compile, easy to debug); `-O2` enables most of the optimizations above and typically makes numeric code several times faster; `-O3` adds more aggressive ones such as vectorization.",
        "**Cross-compilation.** A phone app is compiled on a laptop (x86) for an ARM phone: the front end and IR are the same, and only the back end differs.",
      ],
      mistakes: [
        "Thinking compilers only translate; most of their work is analysis and optimization.",
        "Assuming that an optimization that looks valid always is: floating-point reordering or removing a read that another thread depends on can change behavior.",
        "Writing a lexer with ad hoc string splitting instead of a systematic regular-expression design, which mishandles cases like `<=` versus `<` and `=`.",
        "Using a left-recursive grammar rule with a recursive-descent parser, which recurses forever.",
        "Optimizing by hand in the source without measuring, when the compiler would do it anyway.",
        "Confusing syntax errors (found by the parser) with type errors (found by semantic analysis) and runtime errors.",
      ],
      formulas: [
        "compiler pipeline: lexer $\\to$ parser (AST) $\\to$ semantic analysis $\\to$ IR $\\to$ optimizer $\\to$ code generator",
        "$m$ languages and $n$ machines: $m\\times n$ direct compilers, $m+n$ with a shared IR",
        "register allocation $\\equiv$ graph coloring (NP-complete); colors $=$ registers",
        "constant folding: `3*4+5` $\\to$ `17`; strength reduction: `x*8` $\\to$ `x<<3`",
        "lexing and parsing: linear time for standard grammars",
      ],
      deep: {
        intro: [
          "**SSA form.** Many optimizers use **static single assignment**: every variable is assigned exactly once, and **$\\phi$-functions** at merge points choose among versions. SSA makes data flow explicit, so optimizations like constant propagation and dead-code elimination become simple graph algorithms.",
          "**Garbage collection and runtimes.** Languages like Java and Go provide automatic memory management: the runtime finds objects no longer reachable and reclaims them (**tracing collectors**, **generational** collectors that exploit the observation that most objects die young). The compiler cooperates by recording where references live.",
          "**Verified and correct compilation.** Bugs in a compiler silently break every program. **CompCert** is a C compiler whose translation is **proved** correct in a proof assistant, and fuzzing tools such as Csmith have found hundreds of bugs in mainstream compilers, showing that correctness cannot be assumed.",
        ],
        key: [
          "**SSA:** each variable assigned once; $\\phi$-functions at merges.",
          "**Generational GC:** most objects die young, so collect young objects often.",
          "**CompCert:** a formally verified C compiler.",
        ],
        example: [
          "**SSA.** `x = 1; if c: x = 2; print(x)` becomes `x1 = 1; if c: x2 = 2; x3 = phi(x1, x2); print(x3)`.",
          "**Generational GC.** If $90\\%$ of objects die before the first collection, collecting only the small young generation reclaims most memory with little work.",
          "**Fuzzing a compiler.** Random valid C programs compiled at different optimization levels must produce the same output; any difference reveals a compiler bug.",
        ],
        mistakes: [
          "Assuming SSA changes the program's meaning; it is a renaming that makes dependencies explicit.",
          "Believing garbage collection removes all memory problems (leaks through lingering references remain).",
          "Trusting an optimizing compiler's output without tests on every optimization level.",
        ],
        formulas: [
          "SSA: one assignment per variable; `phi` selects at joins",
          "generational hypothesis: most objects die young",
          "differential testing: same program, different optimization levels, same result",
        ],
      },
      quiz: [
        mc("Basics", "A compiler's lexer", "groups characters into tokens", ["checks types", "generates machine code", "optimizes loops"], "Using regular expressions."),
        mc("Basics", "An abstract syntax tree records", "the structure of the program", ["the machine code", "the comments", "the memory addresses"], "Built by the parser."),
        mc("Key ideas", "Constant folding replaces `3 * 4 + 5` by", "`17` computed at compile time", ["`3 * 9`", "`12 + 5` at run time", "`35`"], "Done once, not each run."),
        mc("Key ideas", "Register allocation can be modeled as", "graph coloring", ["sorting", "shortest paths", "regular expression matching"], "Colors are registers."),
        mc("Worked examples", "The statement `count = count + 10 * rate` has how many tokens?", "$7$", ["$4$", "$10$", "$3$"], "ID, =, ID, +, NUM, *, ID."),
        mc("Worked examples", "With three variables live at the same time, the minimum number of registers is", "$3$", ["$1$", "$2$", "$4$"], "A triangle in the interference graph needs $3$ colors."),
        mc("Worked examples", "On the stack machine, `PUSH 3; PUSH 4; LOAD y; MUL; ADD` with $y=5$ leaves", "$23$ on the stack", ["$35$", "$12$", "$5$"], "$3+4\\times5$.", true),
        mc("Theory and proofs", "A shared intermediate representation reduces the work from $m\\times n$ compilers to", "$m+n$ (front ends plus back ends)", ["$m\\times n$ still", "one compiler", "$m^n$"], "LLVM works this way."),
        mc("Theory and proofs", "Optimal register allocation is hard because", "graph coloring is NP-complete", ["registers are few", "compilers are slow", "code is long"], "Compilers use heuristics."),
        mc("Theory and proofs", "A JIT compiler can beat ahead-of-time compilation by", "using actual types and values seen at run time", ["avoiding all translation", "skipping optimization", "using fewer registers"], "At the cost of warm-up.", true),
        mc("Common mistakes", "A left-recursive grammar rule in a recursive-descent parser causes", "infinite recursion", ["faster parsing", "type errors", "dead code"], "Rewrite the rule."),
        mc("Common mistakes", "Which error is found by semantic analysis rather than the parser?", "assigning a string to an integer variable", ["a missing bracket", "an unknown character", "a misspelled keyword only"], "Type checking uses the symbol table."),
        mc("Common mistakes", "A compiler optimization must", "preserve the program's meaning for all inputs", ["make code shorter always", "change output", "remove all variables"], "Otherwise it is a bug.", true),
        mc("Quick reference", "Maximal munch means a lexer takes", "the longest possible token match", ["the shortest match", "a random match", "only keywords"], "`ifx` is one identifier."),
        mc("Quick reference", "Three-address code has at most", "three operands and one operation per instruction", ["one variable per program", "ten operations", "no temporaries"], "For example `t1 = 4 * y`."),
      ],
    },
    {
      id: "type-systems-inference-polymorphism-soundness",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Type Systems: Inference, Polymorphism, Subtyping and Soundness",
      keywords: ["type systems", "static versus dynamic typing", "type inference and unification", "hindley milner type inference", "parametric polymorphism and generics", "subtyping and variance", "type safety progress and preservation", "algebraic data types sum and product types", "null references and option types", "gradual typing and type hints", "what is a type system", "what is type inference", "what is static typing", "what are generics", "what is a null reference", "what is polymorphism in types"],
      intro: [
        "A **type** classifies values and says which operations are allowed on them: you can add two numbers but not a number and a function. A **type system** is the set of rules that assigns types to expressions and rejects programs that misuse values. It acts as a lightweight, automatically checked proof that certain errors cannot happen.",
        "Languages differ in **when** checking happens: **static** typing checks before the program runs (Java, Rust, OCaml, TypeScript), **dynamic** typing checks as it runs (Python, JavaScript). They also differ in **strength**: a strongly typed language refuses to mix types silently, a weakly typed one converts freely (JavaScript's `'5' * 2` is `10`).",
        "A good type system catches many bugs early, documents the code, enables optimizations and supports tools such as autocompletion. The art is making it **expressive** enough to accept the programs you want to write, and **sound** enough that accepted programs really cannot go wrong in the ways the types claim.",
      ],
      key: [
        "**Typing judgment:** $\\Gamma\\vdash e:\\tau$ reads \"in the context $\\Gamma$ (which assigns types to variables), the expression $e$ has type $\\tau$\". Rules build derivations: from $\\Gamma\\vdash e_1:\\text{int}$ and $\\Gamma\\vdash e_2:\\text{int}$ conclude $\\Gamma\\vdash e_1+e_2:\\text{int}$.",
        "**Type safety (soundness):** well-typed programs do not get **stuck**. Proved by two properties: **progress** (a well-typed expression is a value or can take a step) and **preservation** (stepping keeps the same type).",
        "**Type inference:** the compiler works out types without annotations. **Hindley-Milner** inference assigns each unknown a type variable, collects equations from the expression and solves them by **unification**.",
        "**Parametric polymorphism (generics):** one definition works for all types, such as `id : ∀α. α → α` or `List<T>`. **Ad hoc polymorphism:** overloading and type classes (different code per type). **Subtype polymorphism:** a value of a subtype can be used where the supertype is expected.",
        "**Subtyping and variance:** if $\\text{Dog}\\leq\\text{Animal}$, a function type $A\\to B$ is **covariant** in its result and **contravariant** in its argument: $(\\text{Animal}\\to\\text{Dog})\\leq(\\text{Dog}\\to\\text{Animal})$. A mutable list of dogs is **not** a list of animals.",
        "**Algebraic data types:** **product types** (pairs, records: have both fields) and **sum types** (tagged unions: one of several variants). `Option<T>` (a value or nothing) replaces null references.",
        "**Nominal versus structural typing:** types are equal by **name** (Java classes) or by **shape** (TypeScript objects, Go interfaces).",
      ],
      theory: [
        "**Static versus dynamic: the trade-off.** Static checking finds errors before the program runs and permits faster code (the types are known), but it rejects some correct programs it cannot prove safe and requires annotations or inference. Dynamic typing is flexible and quick to prototype but defers errors to run time. **Gradual typing** (Python type hints with mypy, TypeScript) lets a program mix the two: annotated parts are checked statically, unannotated parts dynamically.",
        "**Parametricity.** The type `∀α. α → α` has exactly **one** implementation, the identity function, because a function that must work for every type cannot inspect its argument. Types of general functions give **free theorems**: from the type alone one can deduce properties of any function of that type (for example, a function `reverse : ∀α. List α → List α` commutes with `map`). Types are specifications.",
        "**The billion-dollar mistake.** Tony Hoare introduced null references in $1965$ and called it his billion-dollar mistake: any reference may be null, so any use may crash. Modern languages make absence explicit with option types (`Option<T>`, `T?`): the type system then forces the code to handle the missing case before using the value.",
        "**More powerful systems.** **Dependent types** let types mention values, such as `Vector n` (a vector of exactly $n$ elements), so that out-of-bounds access is a type error; languages like Idris, Agda and Lean use them for verified programs. **Linear and ownership types** (Rust) track who owns each value, preventing memory errors and data races at compile time. The more a type system expresses, the more it can prove, and the more effort programmers spend satisfying it.",
      ],
      proofs: [
        "**A typing derivation.** For $\\text{if true then }1+2\\text{ else }3$: $\\text{true}:\\text{bool}$; $1:\\text{int}$ and $2:\\text{int}$ so $1+2:\\text{int}$; $3:\\text{int}$. The rule for conditionals requires a boolean condition and two branches of the **same** type, so the whole expression has type $\\text{int}$. The expression `if 1 then 2 else 3` is rejected because $1$ is not a boolean, and `if true then 1 else \"a\"` because the branches have different types.",
        "**Inferring the type of `twice`.** Consider $\\text{twice}=\\lambda f.\\lambda x.f\\,(f\\,x)$ with no annotations. Give the unknown types variables: $f:\\alpha$ and $x:\\beta$. The inner application $f\\,x$ requires $\\alpha=\\beta\\to\\gamma$ (a function from $\\beta$ with result $\\gamma$). The outer application $f\\,(f\\,x)$ requires $f$'s argument to have type $\\gamma$ and gives a result $\\delta$, so $\\alpha=\\gamma\\to\\delta$. Unifying the two equations for $\\alpha$: $\\beta\\to\\gamma=\\gamma\\to\\delta$, so $\\beta=\\gamma$ and $\\gamma=\\delta$. All three are the same type $\\beta$, and $\\text{twice}:(\\beta\\to\\beta)\\to\\beta\\to\\beta$, which is generalized to $\\forall\\beta.\\,(\\beta\\to\\beta)\\to\\beta\\to\\beta$. It works for any type, with no annotation.",
        "**The occurs check.** For $\\lambda x.x\\,x$, let $x:\\alpha$. Applying $x$ to itself requires $\\alpha=\\alpha\\to\\beta$, an equation where $\\alpha$ occurs inside its own solution, which has no finite solution (it would be an infinite type $\\alpha\\to\\alpha\\to\\cdots$). Unification therefore fails (the **occurs check**) and the term is rejected as untypable, even though it is a legitimate term of the untyped lambda calculus. This is the price of soundness: some programs are ruled out.",
        "**Counting inhabitants: the algebra of types.** The number of values of a type follows arithmetic. A **product** $A\\times B$ has $|A|\\cdot|B|$ values; a **sum** $A+B$ has $|A|+|B|$; a **function** $A\\to B$ has $|B|^{|A|}$ values. With $|\\text{Bool}|=2$: $\\text{Bool}\\times\\text{Bool}$ has $4$; $\\text{Option}\\ \\text{Bool}=1+2$ has $3$ (nothing, true, false); $\\text{Either}\\ \\text{Bool}\\ \\text{Bool}=2+2$ has $4$; $\\text{Bool}\\to\\text{Bool}$ has $2^2=4$ functions (identity, negation, constant true, constant false); $\\text{Bool}\\to\\text{Bool}\\to\\text{Bool}$ has $4^2=16$ (the $16$ Boolean connectives). Making illegal states unrepresentable means choosing types whose values are exactly the legal states.",
        "**Why mutable arrays must not be covariant.** If Java treats `Dog[]` as a subtype of `Animal[]`, this compiles:\n" + python("# Java-like pseudocode", "Animal[] animals = new Dog[1];   // allowed: Dog[] <= Animal[]", "animals[0] = new Cat();          // compiles! (Cat is an Animal)", "// but at run time: ArrayStoreException, because the array really holds Dogs") + "The type system accepted a program that fails with a type error at run time: **unsound**. Java inserts a run-time check to catch it. A sound system makes mutable containers **invariant** (a `List<Dog>` is not a `List<Animal>`) or restricts them to read-only views, which can safely be covariant.",
        "**Function subtyping.** Suppose a client expects a function that takes a $\\text{Dog}$ and returns an $\\text{Animal}$: $\\text{Dog}\\to\\text{Animal}$. Is $\\text{Animal}\\to\\text{Dog}$ acceptable? Yes: it accepts **more** inputs (any Animal, hence any Dog) and promises a **more specific** output (a Dog is an Animal), so any client of the first works with the second. So $(\\text{Animal}\\to\\text{Dog})\\leq(\\text{Dog}\\to\\text{Animal})$: **contravariance** in the argument, **covariance** in the result. The opposite choices would let a client pass a Cat to a function that expects Dogs.",
        "**Progress and preservation.** For a language with integers, booleans and `if`, *progress* says that if $\\vdash e:\\tau$ then $e$ is a value or there is an $e'$ with $e\\to e'$; for example $1+\\text{true}$ has no type, so it never appears as a stuck term. *Preservation* says that if $\\vdash e:\\tau$ and $e\\to e'$ then $\\vdash e':\\tau$: stepping $\\text{if true then }1\\text{ else }2$ to $1$ keeps type $\\text{int}$. Together they give type safety: **well-typed programs do not get stuck**. Proofs go by induction on the typing derivation, one case per typing rule.",
      ],
      example: [
        "**Python type hints.** `def total(prices: list[float]) -> float:` is checked by tools like mypy, which reports `total(['a', 'b'])` before the program runs, while Python itself ignores the annotations at run time.",
        "**Option types.** In Rust, `fn find(id: u32) -> Option<User>` returns `Some(user)` or `None`; the compiler refuses to use the result as a `User` until the code handles the `None` case, preventing null-pointer crashes.",
        "**Generics.** One `Stack<T>` class serves `Stack<int>`, `Stack<String>` and so on; pushing a string onto a `Stack<int>` is a compile-time error, with no need to cast when popping.",
      ],
      mistakes: [
        "Believing static typing means more typing by hand: with type inference, annotations are often needed only at module boundaries.",
        "Equating \"strong\" with \"static\": Python is dynamically but strongly typed; C is statically but fairly weakly typed.",
        "Assuming a `List<Dog>` can be passed where a `List<Animal>` is expected (it breaks type safety if the list can be modified).",
        "Using `Any` or unchecked casts everywhere in a gradually typed program, which removes the guarantees.",
        "Expecting a type checker to prove all correctness. It proves only what the types express; logic errors remain.",
        "Treating null as a normal value and forgetting to check it.",
      ],
      formulas: [
        "typing judgment: $\\Gamma\\vdash e:\\tau$",
        "type safety $=$ progress $+$ preservation",
        "$|A\\times B|=|A||B|$; $|A+B|=|A|+|B|$; $|A\\to B|=|B|^{|A|}$",
        "$A\\to B$: contravariant in $A$, covariant in $B$",
        "occurs check: $\\alpha=\\alpha\\to\\beta$ has no finite solution",
      ],
      deep: {
        intro: [
          "**Type classes and traits.** **Type classes** (Haskell) and **traits** (Rust) give ad hoc polymorphism a principled form: a function `sort : ∀α. Ord α ⇒ List α → List α` works for any type with an ordering, and the compiler passes the right comparison function automatically (**dictionary passing**). This replaces much of what inheritance does in object-oriented languages, without its pitfalls.",
          "**Curry-Howard correspondence.** Types correspond to **logical propositions** and programs to **proofs**: a function of type $A\\to B$ is a proof that $A$ implies $B$; a pair is a proof of a conjunction; a sum type a proof of a disjunction. A type with no values corresponds to a false proposition. Proof assistants use this to check mathematical proofs as ordinary type-checked programs.",
          "**Complexity of inference.** Hindley-Milner inference runs in nearly linear time in practice using union-find for unification, but in the worst case it is **DEXPTIME-complete** because nested `let` polymorphism can make type sizes grow exponentially. Adding subtyping or higher-rank polymorphism can make inference undecidable, which is why such features require annotations.",
        ],
        key: [
          "**Type classes:** polymorphism constrained by required operations, resolved by the compiler.",
          "**Curry-Howard:** types are propositions; programs are proofs.",
          "**Inference limits:** powerful features need annotations.",
        ],
        example: [
          "**Type class.** `max : Ord a => a -> a -> a` works for integers and strings because both have an `Ord` instance; calling it on functions is a compile error (no ordering on functions).",
          "**Curry-Howard.** The type `(A, B) -> A` (take a pair, return its first part) proves $A\\wedge B\\Rightarrow A$; no function of type `A -> B` exists for unrelated types, matching the fact that $A\\Rightarrow B$ is not a tautology.",
          "**Exponential types.** A chain of $n$ nested `let` definitions can have a type whose size is $2^n$; real programs rarely trigger this, so inference stays fast.",
        ],
        mistakes: [
          "Thinking type classes are the same as interfaces; instances can be defined separately from the types and are resolved at compile time.",
          "Believing every type has an inhabitant; the empty type has none, which is useful to represent impossibility.",
          "Assuming a more expressive type system is always better; the extra annotations and proof effort have a cost.",
        ],
        formulas: [
          "`sort : ∀a. Ord a ⇒ [a] → [a]`: constraint resolved to a comparison function",
          "Curry-Howard: $A\\to B$ proves $A\\Rightarrow B$; pair proves $A\\wedge B$; sum proves $A\\vee B$",
          "Hindley-Milner: near-linear in practice; worst case DEXPTIME-complete",
        ],
      },
      quiz: [
        mc("Basics", "Static typing checks types", "before the program runs", ["only while it runs", "never", "only for numbers"], "Java and Rust are static."),
        mc("Basics", "A type system helps by", "rejecting programs that misuse values before they run", ["making programs slower", "replacing tests", "removing functions"], "Early error detection."),
        mc("Key ideas", "Type safety is established by proving", "progress and preservation", ["speed and size", "syntax and style", "reads and writes"], "Well-typed programs do not get stuck."),
        mc("Key ideas", "Parametric polymorphism means", "one definition works for all types, as in generics", ["different code for each type", "no types at all", "converting types automatically"], "Like `id : ∀α. α → α`."),
        mc("Worked examples", "In `twice = λf.λx. f (f x)`, unification shows", "$f$ and $x$ must fit $(\\beta\\to\\beta)\\to\\beta\\to\\beta$", ["$f$ is an integer", "$x$ is a function", "it has no type"], "Constraints give $\\alpha=\\beta\\to\\beta$."),
        mc("Worked examples", "How many functions of type $\\text{Bool}\\to\\text{Bool}$ exist?", "$4$", ["$2$", "$8$", "$1$"], "$2^2$."),
        mc("Worked examples", "How many values does $\\text{Option}\\ \\text{Bool}$ have?", "$3$", ["$2$", "$4$", "$1$"], "Nothing, true or false.", true),
        mc("Theory and proofs", "A function type $A\\to B$ is contravariant in", "its argument type $A$", ["its result type $B$", "neither", "both"], "It must accept at least what the client passes."),
        mc("Theory and proofs", "Why is $\\lambda x.x\\,x$ rejected by Hindley-Milner inference?", "the occurs check: $\\alpha=\\alpha\\to\\beta$ has no finite solution", ["it has no variables", "it is too long", "it uses numbers"], "It would need an infinite type."),
        mc("Theory and proofs", "Covariant mutable arrays are unsound because", "you could store a Cat into an array that really holds Dogs", ["arrays are slow", "arrays have no types", "they use too much memory"], "Java must check at run time.", true),
        mc("Common mistakes", "Python is", "dynamically typed but strongly typed", ["statically typed", "weakly and statically typed", "untyped"], "It refuses `'a' + 1`."),
        mc("Common mistakes", "A `List<Dog>` can be used where a `List<Animal>` is expected only if", "the list is read-only (covariant view)", ["it is empty", "it is mutable", "never"], "Mutation breaks soundness."),
        mc("Common mistakes", "A type checker guarantees", "only the properties the types express, not full correctness", ["a bug-free program", "fast code", "no logic errors"], "Logic errors remain.", true),
        mc("Quick reference", "Option types replace", "null references", ["loops", "integers", "comments"], "Absence becomes explicit."),
        mc("Quick reference", "By the Curry-Howard correspondence, a function of type $A\\to B$ corresponds to", "a proof that $A$ implies $B$", ["a loop", "a number", "a type error"], "Types are propositions."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // A map of the paradigms.
  const paradigmTree = (() => {
    const box = (x, y, w, txt, sub, cls) => rect(x, y, w, 40, cls, 8) + text(x + w / 2, y + 18, txt, label("fg-ta", "middle", 12)) + text(x + w / 2, y + 33, sub, label("fg-tm", "middle", 9));
    return FG.svg(
      box(160, 10, 160, "Programming paradigms", "how to organize computation", "fg-fill-d") +
      line(240, 50, 130, 78, "fg-ink") + line(240, 50, 350, 78, "fg-ink") +
      box(40, 78, 180, "Imperative", "commands change state", "fg-fill-a") + box(260, 78, 180, "Declarative", "say what, not how", "fg-fill-b") +
      line(130, 118, 70, 146, "fg-ink") + line(130, 118, 190, 146, "fg-ink") +
      box(10, 146, 120, "Procedural", "C, Pascal", "fg-fill-c") + box(140, 146, 100, "Object-oriented", "Java, Python", "fg-fill-c") +
      line(350, 118, 310, 146, "fg-ink") + line(350, 118, 420, 146, "fg-ink") +
      box(250, 146, 100, "Functional", "Haskell, OCaml", "fg-fill-c") + box(360, 146, 110, "Logic / query", "Prolog, SQL", "fg-fill-c") +
      text(240, 214, "most languages mix several: Python is imperative, object-oriented and functional", label("fg-tm", "middle", 11)),
      "A tree of programming paradigms: imperative (procedural and object-oriented) and declarative (functional and logic or query), with example languages", { w: 480, h: 228 });
  })();
  // Calls for naive versus memoized fib(30).
  const memoBars = (() => {
    const scale = 28;
    let inner = text(20, 18, "function calls to compute fib(30) (bar length = log₁₀)", label("fg-tm", "start", 11));
    inner += text(20, 54, "naive recursion", label("fg-t", "start", 12)) + rect(20, 62, Math.log10(2692537) * scale, 22, "fg-fill-b", 3) + text(26 + Math.log10(2692537) * scale, 78, "2,692,537 calls", label("fg-ta", "start", 11));
    inner += text(20, 118, "memoized (cached results)", label("fg-t", "start", 12)) + rect(20, 126, Math.log10(31) * scale, 22, "fg-fill-c", 3) + text(26 + Math.log10(31) * scale, 142, "31 calls", label("fg-ta", "start", 11));
    inner += text(240, 182, "same pure function, same answer (832,040)", label("fg-tm", "middle", 12));
    inner += text(240, 202, "caching is valid only because fib(n) is pure", label("fg-ta", "middle", 12));
    return FG.svg(inner, "Bars on a logarithmic scale: computing the thirtieth Fibonacci number by naive recursion makes about two point seven million calls, while with memoization it makes only thirty one", { w: 480, h: 216 });
  })();
  FIGURES["programming-paradigms-imperative-functional-logic"] = [
    { section: "Key ideas", caption: "Paradigms differ in how they treat state and in what they ask the programmer to state.", svg: paradigmTree },
    { section: "Worked examples", caption: "Because a pure function always returns the same value, its results can be cached safely.", svg: memoBars },
  ];

  // The compiler pipeline.
  const compilerPipeline = (() => {
    const stage = (x, y, w, name, sub, cls) => rect(x, y, w, 46, cls, 8) + text(x + w / 2, y + 20, name, label("fg-ta", "middle", 12)) + text(x + w / 2, y + 36, sub, label("fg-tm", "middle", 9));
    return FG.svg(
      stage(10, 20, 100, "source code", "x = 3 + 4*y", "fg-fill-d") + arrow(112, 43, 128, 43, "fg-ink") +
      stage(130, 20, 100, "lexer", "tokens", "fg-fill-a") + arrow(232, 43, 248, 43, "fg-ink") +
      stage(250, 20, 100, "parser", "syntax tree (AST)", "fg-fill-a") + arrow(352, 43, 368, 43, "fg-ink") +
      stage(370, 20, 100, "semantics", "types, scopes", "fg-fill-a") +
      line(420, 66, 420, 92, "fg-ink") + line(420, 92, 60, 92, "fg-ink") + arrow(60, 92, 60, 108, "fg-ink") +
      stage(10, 108, 100, "IR", "t1 = 4 * y ...", "fg-fill-b") + arrow(112, 131, 128, 131, "fg-ink") +
      stage(130, 108, 100, "optimizer", "folding, CSE, …", "fg-fill-b") + arrow(232, 131, 248, 131, "fg-ink") +
      stage(250, 108, 100, "code generator", "registers, instructions", "fg-fill-c") + arrow(352, 131, 368, 131, "fg-ink") +
      stage(370, 108, 100, "machine code", "runs on the CPU", "fg-fill-d") +
      text(240, 198, "front end understands the language; back end targets one processor", label("fg-tm", "middle", 11)) +
      text(240, 216, "a shared intermediate form means m languages + n machines, not m × n compilers", label("fg-ta", "middle", 11)),
      "The compiler pipeline: source code goes through the lexer to tokens, the parser to a syntax tree and semantic analysis, then intermediate code, the optimizer, the code generator and machine code", { w: 480, h: 230 });
  })();
  // AST and code for x = 3 + 4 * y.
  const astAndCode = (() => {
    const node = (x, y, txt, cls = "fg-fill-a") => circle(x, y, 16, cls) + text(x, y + 4, txt, label("fg-ta", "middle", 12));
    return FG.svg(
      text(100, 16, "syntax tree", label("fg-tb", "middle", 12)) +
      line(100, 48, 60, 74, "fg-ink") + line(100, 48, 140, 74, "fg-ink") + line(140, 106, 110, 130, "fg-ink") + line(140, 106, 170, 130, "fg-ink") +
      node(100, 34, "=", "fg-fill-d") + node(60, 90, "x") + node(140, 90, "+", "fg-fill-b") + node(110, 146, "3") + node(170, 146, "*", "fg-fill-b") + node(140, 190, "4") + node(200, 190, "y") + line(170, 162, 140, 174, "fg-ink") + line(170, 162, 200, 174, "fg-ink") +
      text(330, 16, "three-address code", label("fg-tb", "middle", 12)) + text(250, 44, "t1 = 4 * y", label("fg-ta", "start", 13)) + text(250, 66, "t2 = 3 + t1", label("fg-ta", "start", 13)) + text(250, 88, "x  = t2", label("fg-ta", "start", 13)) +
      text(330, 122, "stack machine (y = 5)", label("fg-tb", "middle", 12)) + text(250, 144, "PUSH 3   [3]", label("fg-t", "start", 11)) + text(250, 160, "PUSH 4   [3, 4]", label("fg-t", "start", 11)) + text(250, 176, "LOAD y   [3, 4, 5]", label("fg-t", "start", 11)) + text(250, 192, "MUL      [3, 20]", label("fg-t", "start", 11)) + text(250, 208, "ADD      [23]", label("fg-t", "start", 11)) + text(380, 208, "STORE x: x = 23", label("fg-ta", "start", 11)),
      "The syntax tree of x equals 3 plus 4 times y, the three address code t1 equals 4 times y, t2 equals 3 plus t1, x equals t2, and the stack machine steps for y equal to five ending with x equal to twenty three", { w: 480, h: 226 });
  })();
  FIGURES["compilers-lexing-parsing-optimization-code-generation"] = [
    { section: "Key ideas", caption: "A compiler is a pipeline of translations, each from one representation to the next.", svg: compilerPipeline },
    { section: "Worked examples", caption: "One statement as a tree, as three-address code and as stack-machine steps.", svg: astAndCode },
  ];

  // Unification steps for twice, and variance.
  const unification = (() => {
    const steps = [["f : α,  x : β", "unknown types get variables"], ["f x  needs  α = β → γ", "f is applied to x"], ["f (f x)  needs  α = γ → δ", "f is applied to the result"], ["β → γ = γ → δ", "equate the two right sides"], ["β = γ,  γ = δ", "all three are the same type"], ["twice : (β → β) → β → β", "generalize: works for any β"]];
    let inner = text(240, 16, "inferring the type of  twice = λf. λx. f (f x)", label("fg-ta", "middle", 13));
    steps.forEach(([eq, why], i) => {
      const y = 28 + i * 32;
      inner += rect(20, y, 270, 26, i === 5 ? "fg-fill-c" : "fg-fill-a", 5) + text(34, y + 18, eq, label("fg-ta", "start", 12)) + text(304, y + 18, why, label("fg-tm", "start", 11));
    });
    inner += text(240, 226, "unification solves the equations; no type annotation was needed", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Six steps of type inference for the function twice: assign type variables, derive equations from the two applications, unify them and conclude the type (beta to beta) to beta to beta", { w: 480, h: 240 });
  })();
  const varianceDiagram = (() => {
    const pill = (x, y, w, txt, cls) => rect(x, y, w, 30, cls, 15) + text(x + w / 2, y + 20, txt, label("fg-ta", "middle", 12));
    return FG.svg(
      pill(180, 12, 120, "Animal", "fg-fill-b") + pill(180, 80, 120, "Dog", "fg-fill-c") + arrow(240, 78, 240, 46, "fg-ink") + text(250, 66, "≤  (subtype)", label("fg-tm", "start", 11)) +
      text(240, 138, "a function  A → B  is  contravariant in A,  covariant in B", label("fg-ta", "middle", 12)) +
      pill(20, 156, 200, "Animal → Dog", "fg-fill-c") + pill(260, 156, 200, "Dog → Animal", "fg-fill-b") + arrow(222, 171, 258, 171, "fg-ink") + text(240, 160, "≤", label("fg-ta", "middle", 14)) +
      text(240, 204, "accepts more and returns something more specific,", label("fg-tm", "middle", 11)) + text(240, 220, "so it is safe wherever Dog → Animal is expected", label("fg-tm", "middle", 11)) +
      text(240, 242, "a mutable List<Dog> is NOT a List<Animal>: you could add a Cat", label("fg-tb", "middle", 11)),
      "Dog is a subtype of Animal; the function type Animal to Dog is a subtype of Dog to Animal because function types are contravariant in the argument and covariant in the result; a mutable list of dogs is not a list of animals", { w: 480, h: 256 });
  })();
  FIGURES["type-systems-inference-polymorphism-soundness"] = [
    { section: "Key ideas", caption: "Function types: contravariant in the argument, covariant in the result.", svg: varianceDiagram },
    { section: "Worked examples", caption: "Type inference collects equations from the code and solves them by unification.", svg: unification },
  ];
})();
