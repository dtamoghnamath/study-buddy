// Free-response questions for guides added after the first library (batch 55: computer science, undergraduate, software engineering II: languages).

(() => {
  const python = (...lines) => "```python\n" + lines.join("\n") + "\n```";
  const plain = (...lines) => "```text\n" + lines.join("\n") + "\n```";

  Object.assign(FREE_RESPONSE, {
    "programming-paradigms-imperative-functional-logic": [
      fr(
        "(a) Write the product of the odd numbers from $1$ to $9$ in an imperative style and in a functional style, and give the value. (b) How many calls does naive recursive `fib(40)` make ($F_{41}=165{,}580{,}141$) and how many does a memoized version make? Why is memoization valid here but not for a function that reads the current time? (c) Multiply the Church numerals $2$ and $3$ with `mul = lambda m: lambda n: lambda f: m(n(f))`. (d) What is referential transparency and why does it help parallelism?",
        "**(a)** Imperative:\n" + python("product = 1", "for n in range(1, 10, 2):", "    product *= n") + "Functional: `reduce(lambda a, b: a * b, range(1, 10, 2))` (or `math.prod(range(1, 10, 2))`). The value is $1\\cdot3\\cdot5\\cdot7\\cdot9=945$.",
        "**(b)** The naive version makes $2F_{41}-1=331{,}160{,}281$ calls; the memoized one makes about $41$ (one per distinct argument $0$ to $40$). Memoization is valid because `fib(n)` is **pure**: the same $n$ always gives the same result, so a cached answer is always correct. A function that reads the current time can return different values for the same arguments, so a cached value would be stale.",
        "**(c)** `mul(two)(three)` applies `three` to `f` twice: $\\lambda f.\\,\\text{two}(\\text{three}(f))$, which applies $f$ three times, repeated two times, i.e. $f^6$. Converting with `to_int` gives $6$, since the number $n$ is the function that applies $f$ exactly $n$ times.",
        "**(d)** An expression is **referentially transparent** if it can be replaced by its value without changing the program's behavior (as for pure functions). Then the order and the place of evaluation do not matter, there is no shared mutable state, and independent calls can run on different cores safely, without locks or race conditions.",
      ),
      fr(
        "(a) Give a Prolog program with facts `parent(a,b)`, `parent(b,c)`, `parent(c,d)` and a rule for `ancestor`, and say what the query `ancestor(a, Who)` returns. (b) Contrast what a SQL query and a Python loop say about the same task. (c) Explain polymorphism using a list of shapes. (d) What is a closure and how can it replace a class for holding private state?",
        "**(a)**\n" + plain("parent(a, b). parent(b, c). parent(c, d).", "ancestor(X, Y) :- parent(X, Y).", "ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).", "", "?- ancestor(a, Who).") + "The first rule says a parent is an ancestor; the second says an ancestor of a parent's ancestor is an ancestor (recursion). The query returns `Who = b`, then `Who = c`, then `Who = d`, found by searching and unification with backtracking.",
        "**(b)** A SQL query (`SELECT name FROM users WHERE age > 30`) states **what** result is wanted; the database chooses how (index or scan, join order). A Python loop states **how**: iterate, test each row, append to a list. The declarative form lets the system optimize without changing the program.",
        "**(c)** Given `shapes = [Rect(2, 3), Circle(1)]`, the loop `for s in shapes: s.area()` calls the right method for each object without checking its class. The same call (`area`) behaves differently depending on the object (dynamic dispatch), and a new shape class works with the loop without modifying it.",
        "**(d)** A closure is a function together with the variables of the scope where it was defined. `make_counter` defines a local variable `count` and returns an inner function that increments it; each call to `make_counter()` gives an independent counter with private state that no outside code can access, which is what a class with a private field provides.",
      ),
    ],
    "compilers-lexing-parsing-optimization-code-generation": [
      fr(
        "For the statement `total = (price + tax) * 2`: (a) List the tokens. (b) Draw the syntax tree (describe it) and give three-address code. (c) Execute the stack-machine code for `(a + b) * c` with $a=2$, $b=3$, $c=4$. (d) Why must the grammar put `*` below `+` for the tree to have the right shape?",
        "**(a)** There are $9$ tokens: `total`, `=`, `(`, `price`, `+`, `tax`, `)`, `*`, `2`.",
        "**(b)** The root is `=` with children `total` and `*`; `*` has children `+` (with `price` and `tax`) and `2`. Three-address code: `t1 = price + tax`, `t2 = t1 * 2`, `total = t2`. The parentheses do not appear in the tree: they only affect its shape.",
        "**(c)** `PUSH a` (stack $[2]$), `PUSH b` ($[2,3]$), `ADD` ($[5]$), `PUSH c` ($[5,4]$), `MUL` ($[20]$). The result is $20$.",
        "**(d)** The parser decides the tree's shape from the grammar. If multiplication is generated by a rule **deeper** than addition (`expr → term (+ term)*`, `term → factor (* factor)*`), then `a + b * c` becomes $+(a,*(b,c))$ with the multiplication evaluated first, which gives the usual precedence. Putting both at the same level would give a left-to-right grouping $(a+b)*c$.",
      ),
      fr(
        "(a) Four variables $a,b,c,d$ have interference edges $ab$, $bc$, $cd$, $da$. How many registers are needed? What if every pair interferes? (b) Name and apply three optimizations to `y = 2 * 3 * x; z = y; w = x * 8`. (c) A loop body runs $10^9$ times. Estimate the run time for an interpreter at $50$ ns per operation, for compiled code at $1$ ns, and describe what a JIT does. (d) A loop contains `k = p + q` where `p` and `q` do not change in the loop. What optimization applies and how many additions does it save for $n=1000$?",
        "**(a)** The graph is a $4$-cycle, which is bipartite, so $2$ registers suffice ($a,c\\to R_0$; $b,d\\to R_1$). If every pair interferes (the complete graph on $4$ vertices) $4$ registers are needed; with fewer, some variables must be **spilled** to memory.",
        "**(b)** *Constant folding:* `2 * 3` becomes `6`, giving `y = 6 * x`. *Strength reduction:* `x * 8` becomes `x << 3`. *Copy propagation / dead-code elimination:* `z = y` can be replaced by uses of `y`, and if `z` is never used the assignment is removed. Each is valid only if it preserves the program's behavior.",
        "**(c)** The interpreter needs about $10^9\\times50\\text{ ns}=50$ s per operation per iteration; the compiled code $10^9\\times1\\text{ ns}=1$ s. A **JIT** compiler starts by interpreting, detects that the loop is **hot** after a few thousand iterations, compiles it to machine code (using the types observed) and runs the remaining iterations at compiled speed, so the total is close to $1$ s plus a small startup cost.",
        "**(d)** **Loop-invariant code motion**: compute `p + q` once before the loop instead of in every iteration. It saves $n-1=999$ additions.",
      ),
    ],
    "type-systems-inference-polymorphism-soundness": [
      fr(
        "(a) Infer the type of $\\text{compose}=\\lambda f.\\lambda g.\\lambda x.f\\,(g\\,x)$ by unification. (b) Explain why $\\lambda x.x\\,x$ is not typable. (c) How many values are there in the types $\\text{Bool}\\times\\text{Option Bool}$, $\\text{Either}\\ (\\text{Bool}\\times\\text{Bool})\\ \\text{Bool}$, $\\text{Bool}\\to\\text{Option Bool}$ and $\\text{Option Bool}\\to\\text{Bool}$? (d) Why is `if (1 + 1) then 2 else 3` rejected?",
        "**(a)** Let $f:\\alpha$, $g:\\beta$, $x:\\gamma$. The application $g\\,x$ needs $\\beta=\\gamma\\to\\delta$. The application $f\\,(g\\,x)$ needs $\\alpha=\\delta\\to\\varepsilon$. The result of the body has type $\\varepsilon$. So $\\text{compose}:(\\delta\\to\\varepsilon)\\to(\\gamma\\to\\delta)\\to\\gamma\\to\\varepsilon$: it composes any two functions whose types fit.",
        "**(b)** With $x:\\alpha$, applying $x$ to itself requires $\\alpha=\\alpha\\to\\beta$. This equation has no finite solution because $\\alpha$ would contain itself (an infinite type). Unification fails by the **occurs check**, so the term is rejected, though it is a legal untyped lambda term.",
        "**(c)** $\\text{Bool}\\times\\text{Option Bool}$: $2\\times3=6$. $\\text{Either}\\ (\\text{Bool}\\times\\text{Bool})\\ \\text{Bool}$: $4+2=6$. $\\text{Bool}\\to\\text{Option Bool}$: $3^2=9$ functions. $\\text{Option Bool}\\to\\text{Bool}$: $2^3=8$ functions.",
        "**(d)** The conditional's typing rule requires its condition to have type bool, but $1+1$ has type int, so no typing derivation exists. Rejecting it statically prevents a stuck term at run time (progress would fail for an ill-typed program).",
      ),
      fr(
        "(a) Explain why `Dog[]` as a subtype of `Animal[]` in Java is unsound, and how a sound language avoids it. (b) Is $(\\text{Animal}\\to\\text{Dog})$ a subtype of $(\\text{Dog}\\to\\text{Animal})$? Justify. (c) State progress and preservation and what they imply. (d) What does an option type fix compared with null references?",
        "**(a)** If `Dog[]` may be used as `Animal[]`, then `Animal[] a = new Dog[1]; a[0] = new Cat();` compiles because a Cat is an Animal, but the array really holds Dogs: the type system accepted a program that stores a Cat in a Dog array (Java catches it at run time with an `ArrayStoreException`). A sound language makes mutable containers invariant (a `List<Dog>` is not a `List<Animal>`), or only allows covariant read-only views.",
        "**(b)** Yes. A client expecting a function from Dog to Animal will pass Dogs and use the result as an Animal. A function from Animal to Dog accepts every Animal (so certainly every Dog) and returns a Dog (which is an Animal), so it works wherever the other does. Function types are **contravariant** in the argument and **covariant** in the result.",
        "**(c)** *Progress:* a closed well-typed expression is a value or can take a step. *Preservation:* if a well-typed expression takes a step, the result has the same type. Together: **well-typed programs do not get stuck** (type safety). They are proved by induction on typing derivations.",
        "**(d)** With null references, any reference might be null and any use might crash, and nothing in the type warns you. With an option type, absence is part of the type (`Option<User>` versus `User`), and the compiler forces the code to handle the `None` case before using the value, so null-dereference errors become compile-time errors.",
      ),
    ],
  });
})();
