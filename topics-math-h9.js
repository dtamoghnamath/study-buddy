// Built-in topics (Mathematics, high school, Discrete mathematics and contest math): mathematical induction;
// the pigeonhole principle; divisibility, the Euclidean algorithm and modular arithmetic; the AM-GM
// inequality; binary and other number bases.
(() => {
  const { text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "mathematical-induction-proofs-sums-divisibility-inequalities",
      subject: "Mathematics",
      stage: "High school",
      title: "Mathematical Induction: Proving Statements for All Integers",
      keywords: ["proof by mathematical induction", "base case and inductive step", "induction proof for a sum formula", "induction proof of divisibility", "induction proof of an inequality", "strong induction", "tower of hanoi moves", "the domino argument for induction", "sum of the first n odd numbers", "flawed induction proofs", "inductive hypothesis"],
      intro: [
        "**Mathematical induction** is a method for proving that a statement $P(n)$ is true for **every** integer $n$ from some starting value on, even though there are infinitely many cases. You prove two things: the **base case** (the statement holds for the first value, say $n=1$) and the **inductive step** (if the statement holds for some $k$, then it also holds for $k+1$).",
        "The idea is the domino effect. The base case knocks over the first domino, and the inductive step says that whenever one domino falls, the next one falls too. Together they guarantee that every domino falls. No single case is checked by itself except the first; the step does all the rest at once.",
        "Induction proves formulas for sums, divisibility facts, inequalities and counting results (like the number of moves in the Tower of Hanoi). It does not discover the formula for you: you usually guess it from small cases first and then prove it.",
      ],
      key: [
        "**Structure:** (1) **Base case:** check $P(1)$. (2) **Inductive hypothesis:** assume $P(k)$ for some $k\\ge1$. (3) **Inductive step:** use it to prove $P(k+1)$. Conclude $P(n)$ for all $n\\ge1$.",
        "**Sum formula:** $1+2+\\cdots+n=\\frac{n(n+1)}2$. Base: $1=\\frac{1\\cdot2}2$. Step: $\\frac{k(k+1)}2+(k+1)=\\frac{(k+1)(k+2)}2$.",
        "**Odd numbers:** $1+3+5+\\cdots+(2n-1)=n^2$; for $n=4$: $1+3+5+7=16$. Step: $k^2+(2k+1)=(k+1)^2$.",
        "**Divisibility:** $3$ divides $4^n-1$ for every $n\\ge1$. Step: $4^{k+1}-1=4(4^k-1)+3$, a multiple of $3$ plus $3$.",
        "**Inequality:** $2^n>n^2$ for $n\\ge5$ (it fails for $n=2,3,4$, so the base case is $n=5$: $32>25$). Step: $2^{k+1}=2\\cdot2^k>2k^2\\ge(k+1)^2$ when $k\\ge3$.",
        "**Strong induction:** assume the statement for **all** values up to $k$, not just $k$. It proves that every integer $\\ge2$ is a product of primes, since $k+1$ either is prime or splits into two smaller factors.",
      ],
      theory: [
        "**Why induction is valid.** Suppose $P(n)$ were false for some $n\\ge1$, and let $m$ be the smallest such $n$ (every nonempty set of positive integers has a smallest element: the **well-ordering principle**). Since the base case holds, $m>1$, so $m-1\\ge1$ and $P(m-1)$ is true. The inductive step then gives $P(m)$, a contradiction. So there is no counterexample, and induction is equivalent to well-ordering.",
        "**Why both parts are essential.** The step alone proves nothing: \"$n=n+1$\" satisfies a perfectly good inductive step (add $1$ to both sides) but is false at every $n$, because no base case starts the chain. The base case alone proves only one case. A common trap is a statement true for small $n$ that fails later: $n^2+n+41$ is prime for $n=0,\\ldots,39$ but not for $n=40$ ($40\\cdot41+41=41^2$), so checking cases is not proof.",
        "**Why the start value can change.** If the statement is true only from $n=5$ on, the chain of dominoes simply starts at $5$. The step must work for **every** $k$ from the starting value onward, which is exactly where the proof of $2^n>n^2$ needs $k\\ge3$: the step is valid, because $5\\ge3$, even though the claim is false for $n=3,4$.",
        "**Why the hypothesis is used inside the step.** In $\\frac{k(k+1)}2+(k+1)$ the first term is replaced by the assumed formula for $k$; that is the only place where the assumption enters. A proof of $P(k+1)$ that never uses $P(k)$ is not an inductive proof. Strong induction allows using any earlier case, which is natural for factorization and for recursive sequences like Fibonacci numbers that depend on two previous terms.",
      ],
      proofs: [
        "**Sum of integers.** Claim $S(n)=\\frac{n(n+1)}2$. $S(1)=1$. Assume $S(k)$. Then $1+\\cdots+k+(k+1)=\\frac{k(k+1)}2+(k+1)=\\frac{(k+1)(k+2)}2$, which is $S(k+1)$. Check: $n=10$ gives $55$.",
        "**Sum of squares.** Claim $1^2+\\cdots+n^2=\\frac{n(n+1)(2n+1)}6$. $n=1$: $1=\\frac{1\\cdot2\\cdot3}6$. Step: $\\frac{k(k+1)(2k+1)}6+(k+1)^2=\\frac{(k+1)(2k^2+k+6k+6)}6=\\frac{(k+1)(k+2)(2k+3)}6$. For $n=10$ the sum is $385$.",
        "**Divisibility.** $3\\mid4^n-1$: base $4-1=3$. If $4^k-1=3m$ then $4^{k+1}-1=4\\cdot4^k-1=4(3m+1)-1=12m+3=3(4m+1)$. Another: $6\\mid n^3-n$ follows from $n^3-n=(n-1)n(n+1)$, a product of three consecutive integers.",
        "**Inequality.** $2^n>n^2$ for $n\\ge5$. Base: $2^5=32>25$. If $2^k>k^2$ with $k\\ge5$ then $2^{k+1}>2k^2=k^2+k^2\\ge k^2+2k+1$ because $k^2\\ge2k+1$ when $k\\ge3$. So $2^{k+1}>(k+1)^2$.",
        "**Tower of Hanoi.** Moving $n$ disks takes $2^n-1$ moves: $n=1$ takes $1$. To move $k+1$ disks, move $k$ disks away ($2^k-1$ moves), move the big disk ($1$), move the $k$ disks back ($2^k-1$): $2(2^k-1)+1=2^{k+1}-1$. For $n=3$ it is $7$, for $n=10$ it is $1023$.",
        "**Fibonacci sum.** With $F_1=F_2=1$, $F_{n+1}=F_n+F_{n-1}$: $F_1+\\cdots+F_n=F_{n+2}-1$. Base $n=1$: $1=F_3-1=2-1$. Step: $F_{k+2}-1+F_{k+1}=F_{k+3}-1$. Check at $n=5$: $1+1+2+3+5=12=13-1$.",
      ],
      example: [
        "**Computer science.** Correctness of loops and recursive algorithms is proved by induction on the number of iterations or the size of the input.",
        "**Puzzles.** The Tower of Hanoi legend of $64$ golden disks needs $2^{64}-1$ moves, far more than the time since the universe began at one move per second.",
        "**Number patterns.** Formulas like $1+3+5+\\cdots+(2n-1)=n^2$ (the odd numbers build square arrays of dots, one L-shaped layer at a time) are proved by induction once guessed.",
      ],
      mistakes: [
        "Skipping the base case (so there is nothing to start the chain).",
        "Assuming $P(k+1)$ in the step instead of $P(k)$, which is circular.",
        "Never using the inductive hypothesis in the step.",
        "Proving the step only for particular $k$ rather than for an arbitrary $k$.",
        "Checking a few cases and calling it a proof ($n^2+n+41$ fails at $n=40$).",
      ],
      formulas: [
        "base case $P(1)$, and $P(k)\\Rightarrow P(k+1)$ for all $k\\ge1$",
        "$1+2+\\cdots+n=\\frac{n(n+1)}2$",
        "$1^2+2^2+\\cdots+n^2=\\frac{n(n+1)(2n+1)}6$",
        "$1+3+\\cdots+(2n-1)=n^2$",
        "Tower of Hanoi: $2^n-1$ moves",
      ],
      deep: {
        intro: [
          "**Flawed induction: all horses are the same color.** The \"proof\": the base case $n=1$ is trivial. For $k+1$ horses, remove one: the remaining $k$ have the same color; remove a different one: again the remaining $k$ have one color; the two groups overlap, so all $k+1$ share a color. The flaw is that the overlap argument needs at least $2$ horses in the overlap, so the step fails going from $n=1$ to $n=2$. A valid step must work for **every** $k$ from the base case up, including the first.",
          "**Strong induction and recursive definitions.** Strong induction assumes $P(1),\\ldots,P(k)$ to prove $P(k+1)$. It is the natural tool when a case depends on several smaller ones. Example: $F_n<2^n$ for all $n\\ge1$, because $F_{k+1}=F_k+F_{k-1}<2^k+2^{k-1}<2^{k+1}$ uses two earlier cases. Induction works on any structure built step by step (a list, a tree, a formula), and this idea is called **structural induction**.",
          "**Induction and the well-ordering principle.** Induction, strong induction and well-ordering are equivalent ways to say that the positive integers are built from $1$ by adding $1$. A proof by **minimal counterexample** (assume a smallest failing case and derive a contradiction) is the same idea written backwards, and it is common in number theory.",
        ],
        key: [
          "**Check the whole step**, including the smallest case.",
          "**Strong induction** uses all earlier cases.",
          "**Minimal counterexample** is induction in reverse.",
        ],
        example: [
          "**Horses.** The step fails from $1$ to $2$ horses, so the \"proof\" collapses.",
          "**Fibonacci bound.** $F_n<2^n$ by strong induction.",
          "**Primes.** Every integer $\\ge2$ is a product of primes: if $k+1$ is not prime it is $ab$ with $a,b\\le k$, and both are products of primes by hypothesis.",
        ],
        mistakes: [
          "Using ordinary induction when a recursion needs two earlier cases.",
          "Overlooking small cases where an argument about \"the other $k-1$ objects\" breaks down.",
          "Forgetting that a recursive sequence with two starting values needs two base cases.",
        ],
        formulas: [
          "strong induction: $P(1),\\ldots,P(k)\\Rightarrow P(k+1)$",
          "$F_n<2^n$ for $n\\ge1$",
          "$2$ starting values need $2$ base cases",
        ],
      },
      quiz: [
        mc("Basics", "A proof by induction needs", "a base case and an inductive step", ["only a base case", "only an inductive step", "checking many cases"], "Both parts."),
        mc("Basics", "The inductive hypothesis is the assumption that", "$P(k)$ is true", ["$P(k+1)$ is true", "$P(n)$ is true for all $n$", "the base case is false"], "Assume the case you already have."),
        mc("Key ideas", "$1+3+5+7$ equals", "$16$", ["$15$", "$14$", "$25$"], "$4^2$."),
        mc("Key ideas", "In proving $3\\mid4^n-1$, the step rewrites $4^{k+1}-1$ as", "$4(4^k-1)+3$", ["$4^k-1$", "$3(4^k-1)$", "$4^k+3$"], "Each term is divisible by $3$."),
        mc("Worked examples", "The Tower of Hanoi with $3$ disks takes", "$7$ moves", ["$6$ moves", "$8$ moves", "$9$ moves"], "$2^3-1$."),
        mc("Worked examples", "$2^n>n^2$ holds for all $n$ from", "$n=5$ on", ["$n=2$ on", "$n=3$ on", "$n=4$ on"], "It fails for $n=2,3,4$."),
        mc("Worked examples", "$1^2+2^2+\\cdots+10^2$ equals", "$385$", ["$55$", "$100$", "$3025$"], "$\\frac{10\\cdot11\\cdot21}6$.", true),
        mc("Theory and proofs", "Induction is valid because of", "the well-ordering principle", ["the commutative law", "the Pythagorean theorem", "rounding"], "There is no smallest counterexample."),
        mc("Theory and proofs", "A step with no base case can \"prove\" a false statement such as", "$n=n+1$", ["$n=n$", "$1+1=2$", "$n^2\\ge0$"], "Adding $1$ to both sides works, but there is no start."),
        mc("Theory and proofs", "$n^2+n+41$ is prime for $n=0,\\ldots,39$ but not for $n=40$, showing that", "checking cases is not a proof", ["induction is false", "$41$ is composite", "$40$ is prime"], "$40\\cdot41+41=41^2$.", true),
        mc("Common mistakes", "In the step you must assume", "$P(k)$ and prove $P(k+1)$", ["$P(k+1)$ and prove $P(k)$", "nothing", "$P(n)$ for all $n$"], "Otherwise the argument is circular."),
        mc("Common mistakes", "A proof of $P(k+1)$ that never uses $P(k)$ is", "not an inductive proof", ["the best kind", "always shorter", "correct if the base holds"], "The hypothesis is the engine."),
        mc("Common mistakes", "In the horses argument the step fails when going from", "$1$ horse to $2$ horses", ["$2$ to $3$", "$10$ to $11$", "$0$ to $1$"], "The overlap is empty."),
        mc("Quick reference", "$1+2+\\cdots+n=$", "$\\frac{n(n+1)}2$", ["$\\frac{n^2}2$", "$n(n+1)$", "$\\frac{n(n-1)}2$"], "Triangular numbers."),
        mc("Quick reference", "Strong induction assumes", "all cases up to $k$", ["only case $k$", "only the base case", "no earlier case"], "It allows using any earlier case.", true),
      ],
    },
    {
      id: "pigeonhole-principle-generalized-applications-remainders",
      subject: "Mathematics",
      stage: "High school",
      title: "The Pigeonhole Principle and Its Applications",
      keywords: ["pigeonhole principle and its applications", "generalized pigeonhole principle", "pigeonhole principle with remainders", "birthday and handshake pigeonhole problems", "sock drawer problem", "guaranteed repeat counting argument", "boxes and objects argument", "points in a square pigeonhole", "among any n plus 1 integers", "two numbers with the same remainder"],
      intro: [
        "The **pigeonhole principle** says: if you put more than $n$ objects into $n$ boxes, then some box contains at least two objects. It sounds obvious, and it is, but it proves surprising facts: in any group of $13$ people two share a birth month, and in any group of $367$ people two share a birthday.",
        "To use it you have to decide what the **pigeons** (the objects) and the **pigeonholes** (the boxes, or categories) are. The pigeonholes are often chosen cleverly: remainders, parts of a figure, or values of some count. The principle gives only existence (some box has two objects), not which one.",
        "A stronger form guarantees that some box holds at least $\\lceil\\frac mn\\rceil$ objects when $m$ objects go into $n$ boxes. This guide covers both forms with the standard contest examples: remainders, geometry, handshakes, and divisibility among subsets.",
      ],
      key: [
        "**Basic form:** $n+1$ objects in $n$ boxes means some box has $\\ge2$. So among $13$ people, two share a birth month ($12$ boxes).",
        "**Generalized form:** $m$ objects in $n$ boxes means some box has at least $\\lceil\\frac mn\\rceil$ objects. Among $100$ people at least $\\lceil\\frac{100}{12}\\rceil=9$ share a birth month.",
        "**Remainders:** among any $5$ integers two have the same remainder when divided by $4$ (only $4$ possible remainders: $0,1,2,3$), so their difference is a multiple of $4$.",
        "**Geometry:** place $5$ points in a square of side $2$. Cut the square into four unit squares; two points lie in the same unit square, so they are at most $\\sqrt2\\approx1.414$ apart.",
        "**Socks:** a drawer has $10$ black and $10$ white socks. Taking $3$ socks guarantees a matching pair ($2$ colors, $3$ socks).",
        "**Choosing from $1,\\ldots,2n$:** any $n+1$ chosen numbers contain two that are consecutive, and also two where one divides the other.",
      ],
      theory: [
        "**Why it is true.** Suppose every box had at most one object. Then there would be at most $n$ objects in total, contradicting that there are more than $n$. The proof is a one-line contradiction, which is why the principle is easy to believe but its uses are not always easy to see. The generalized form works the same way: if every box held fewer than $\\frac mn$ objects the total would be fewer than $m$.",
        "**Why the choice of boxes is the whole art.** For \"two of five integers differ by a multiple of $4$\" the pigeonholes are the four remainder classes. For \"five points in a square\" they are four sub-squares. For \"two people at a party with the same number of friends\" the pigeonhole values are $0,\\ldots,n-1$, but $0$ and $n-1$ cannot both occur (someone with $0$ friends and someone with $n-1$ friends contradict each other), leaving $n-1$ values for $n$ people.",
        "**Why the principle gives existence, not construction.** It tells you that two people share a birthday among $367$, but not who. For problems where you need to find the objects, you add other tools. Its power is the guarantee: no matter how the objects are placed, the conclusion holds, which makes it a worst-case argument, as in the sock problem where the worst case is two socks of different colors.",
        "**Why subset sums work.** For integers $a_1,\\ldots,a_n$ form the $n$ sums $s_k=a_1+\\cdots+a_k$. If some $s_k$ is divisible by $n$ we are done; otherwise the $n$ sums have remainders among the $n-1$ values $1,\\ldots,n-1$, so two have the same remainder and their difference, a block $a_{i+1}+\\cdots+a_j$ of consecutive terms, is divisible by $n$.",
      ],
      proofs: [
        "**Birthdays and months.** $13$ people, $12$ months: two share a month. $367$ people, $366$ possible birthdays (including February $29$): two share a birthday. For $100$ people the generalized form gives some month with at least $\\lceil\\frac{100}{12}\\rceil=\\lceil8.33\\rceil=9$ people.",
        "**Remainders.** Among any five integers, e.g. $3,8,14,21,30$, the remainders mod $4$ are $3,0,2,1,2$: two (here $14$ and $30$) share the remainder $2$, and $30-14=16$ is a multiple of $4$. In general five numbers, four remainders: a repeat is forced.",
        "**Five points in a square.** Divide a $2\\times2$ square into four $1\\times1$ squares. Five points, four squares, so two points lie in one unit square (closed). The farthest two points of a unit square can be is its diagonal $\\sqrt2$.",
        "**Handshakes.** At a party of $n\\ge2$ people, two have shaken the same number of hands. The numbers range over $0,\\ldots,n-1$; but $0$ and $n-1$ cannot both occur, so $n$ people fall into at most $n-1$ values.",
        "**Consecutive block with sum divisible by $n$.** For $n=5$ and the list $4,7,2,9,6$: partial sums are $4,11,13,22,28$ with remainders $4,1,3,2,3$. The remainders $3$ repeat (after $13$ and $28$), so the block between them, $9+6=15$, is divisible by $5$.",
        "**Numbers from $1$ to $100$.** Choose $51$ numbers. Write each as $2^a\\cdot m$ with $m$ odd: there are only $50$ odd values of $m$, so two chosen numbers have the same odd part $m$, and the smaller divides the larger. (Choosing the $50$ numbers $51,\\ldots,100$ shows $50$ is not enough.)",
      ],
      example: [
        "**Data compression.** No lossless compression method can shorten every file: there are fewer short strings than long ones, so by the pigeonhole principle two different files would map to the same short code.",
        "**Hashing.** A hash table with $1000$ slots storing $1001$ items must have a collision, which is why every hash table needs a plan for collisions.",
        "**Everyday.** In a city of one million people, since a person has at most about $150{,}000$ hairs, at least two people have exactly the same number of hairs on their head.",
      ],
      mistakes: [
        "Using it to claim which box holds the extra object; it only proves some box does.",
        "Miscounting the boxes, such as forgetting February $29$ or the remainder $0$.",
        "Using $\\frac mn$ instead of the ceiling $\\lceil\\frac mn\\rceil$ in the generalized form.",
        "Choosing pigeonholes so that some objects belong to no box or to several.",
        "Forgetting that $n$ objects in $n$ boxes does not force a repeat (everyone can be alone).",
      ],
      formulas: [
        "$n+1$ objects in $n$ boxes $\\Rightarrow$ some box has $\\ge2$",
        "$m$ objects in $n$ boxes $\\Rightarrow$ some box has $\\ge\\lceil\\frac mn\\rceil$",
        "$n+1$ integers $\\Rightarrow$ two have the same remainder mod $n$",
        "unit-square diagonal $=\\sqrt2$",
        "sums $s_k=a_1+\\cdots+a_k$ and remainders mod $n$",
      ],
      deep: {
        intro: [
          "**Ramsey theory: six people.** Among any $6$ people there are $3$ who all know each other or $3$ who are all strangers. Pick one person $A$. Of the other $5$, at least $\\lceil\\frac52\\rceil=3$ are friends of $A$ or at least $3$ are strangers to $A$. Say $B,C,D$ are friends of $A$: if any two of them are friends we have a friendly triangle with $A$, otherwise $B,C,D$ are mutual strangers. The number $6$ cannot be reduced to $5$.",
          "**Erdős-Szekeres.** Any sequence of $n^2+1$ distinct numbers contains an increasing subsequence of length $n+1$ or a decreasing one of length $n+1$. Label each term with the length of the longest increasing subsequence ending there; if no label exceeds $n$, there are $n$ labels for $n^2+1$ terms, so some label is shared by at least $n+1$ terms, and those terms form a decreasing subsequence.",
          "**Averaging as a pigeonhole.** The principle of averages says some value is at least the average and some at most the average. It is the pigeonhole principle for real numbers and is used in probability and combinatorics to show that a good object exists without finding it.",
        ],
        key: [
          "**Ramsey:** among $6$ people there is a trio of friends or of strangers.",
          "**Erdős-Szekeres:** long sequences contain long monotone runs.",
          "**Averaging:** some value is at least the average.",
        ],
        example: [
          "**Six people.** $5$ others means $3$ share a relation with $A$ (friend or stranger).",
          "**Sequences.** Among $10$ distinct numbers there is a monotone subsequence of length $4$ ($n=3$, $n^2+1=10$).",
          "**Averages.** If $10$ students scored a total of $732$, someone scored at least $74$ ($\\lceil73.2\\rceil$).",
        ],
        mistakes: [
          "Thinking $5$ people suffice for the Ramsey trio (a $5$-cycle of friendships is a counterexample).",
          "Using non-distinct numbers in Erdős-Szekeres.",
          "Applying averaging to integers without taking the ceiling.",
        ],
        formulas: [
          "$R(3,3)=6$",
          "$n^2+1$ distinct numbers $\\Rightarrow$ monotone subsequence of length $n+1$",
          "some term $\\ge$ the average",
        ],
      },
      quiz: [
        mc("Basics", "Putting $13$ objects in $12$ boxes guarantees", "a box with at least two", ["every box is nonempty", "an empty box", "exactly one box has two"], "Pigeonhole."),
        mc("Basics", "Among $13$ people, two must share", "a birth month", ["a birthday", "a first name", "a height"], "$12$ months."),
        mc("Key ideas", "Among any $5$ integers, two have the same remainder mod", "$4$", ["$6$", "$7$", "$10$"], "$4$ remainders, $5$ numbers."),
        mc("Key ideas", "Taking $3$ socks from a drawer of black and white socks guarantees", "a matching pair", ["a black pair", "a white pair", "one of each color"], "$2$ colors."),
        mc("Worked examples", "In $100$ people some birth month has at least", "$9$ people", ["$8$ people", "$12$ people", "$10$ people"], "$\\lceil100/12\\rceil=9$."),
        mc("Worked examples", "Five points in a $2\\times2$ square are guaranteed to have two within", "$\\sqrt2$ of each other", ["$1$ of each other", "$2$ of each other", "$0.5$ of each other"], "Four unit squares."),
        mc("Worked examples", "From $1,\\ldots,100$, how many chosen numbers guarantee one divides another?", "$51$", ["$50$", "$75$", "$100$"], "$50$ odd parts.", true),
        mc("Theory and proofs", "The proof of the principle is by", "contradiction: at most one per box gives at most $n$ objects", ["induction on $n$ only", "a diagram", "trying cases"], "Counting argument."),
        mc("Theory and proofs", "The hardest part of applying the principle is", "choosing the boxes", ["counting to $1$", "dividing by zero", "choosing the ceiling"], "The pigeonholes encode the problem."),
        mc("Theory and proofs", "In the handshake problem the values $0$ and $n-1$ cannot both occur, leaving", "$n-1$ values for $n$ people", ["$n+1$ values", "$n$ values", "$2$ values"], "So a repeat is forced.", true),
        mc("Common mistakes", "The principle shows which box has two objects", "false: it only shows some box does", ["true", "true only for sums", "true for $5$ boxes"], "Existence, not location."),
        mc("Common mistakes", "$n$ objects in $n$ boxes", "need not repeat", ["must repeat", "must leave a box empty", "must repeat twice"], "One per box is possible."),
        mc("Common mistakes", "A year has how many possible birthdays (counting leap day)?", "$366$", ["$365$", "$364$", "$360$"], "February $29$ counts.", true),
        mc("Quick reference", "$m$ objects in $n$ boxes: some box has at least", "$\\lceil m/n\\rceil$", ["$\\lfloor m/n\\rfloor$", "$m-n$", "$m\\cdot n$"], "Ceiling of the average."),
        mc("Quick reference", "Among $6$ people there is always", "a trio of mutual friends or mutual strangers", ["a pair of friends", "a trio of friends only", "a pair of strangers only"], "$R(3,3)=6$."),
      ],
    },
    {
      id: "divisibility-gcd-euclidean-algorithm-bezout-modular-arithmetic",
      subject: "Mathematics",
      stage: "High school",
      title: "Divisibility, the Euclidean Algorithm and Modular Arithmetic",
      keywords: ["divisibility rules and the euclidean algorithm", "greatest common divisor and least common multiple", "bezout's identity", "modular arithmetic and remainders", "linear congruences and modular inverses", "extended euclidean algorithm", "linear diophantine equations", "last digit of a large power", "fundamental theorem of arithmetic", "chinese remainder theorem first look", "congruence modulo n"],
      intro: [
        "An integer $a$ **divides** $b$, written $a\\mid b$, if $b=ak$ for some integer $k$. The **greatest common divisor** $\\gcd(a,b)$ is the largest integer dividing both, and the **least common multiple** $\\text{lcm}(a,b)$ is the smallest positive multiple of both. They are linked by $\\gcd(a,b)\\cdot\\text{lcm}(a,b)=ab$.",
        "The **Euclidean algorithm** finds the gcd without factoring, by repeatedly replacing a pair by the divisor and the remainder: $\\gcd(a,b)=\\gcd(b,a\\bmod b)$. Running it backwards gives **Bézout's identity**: the gcd is a combination $ax+by$. This is how modular inverses and many equations in integers are solved.",
        "**Modular arithmetic** works with remainders. We write $a\\equiv b\\pmod n$ when $n$ divides $a-b$, and the numbers wrap around like the hours on a clock. It is behind divisibility rules, last digits of huge powers, check digits and the cryptography that protects online payments.",
      ],
      key: [
        "**Euclidean algorithm:** $\\gcd(252,198)$: $252=1\\cdot198+54$, $198=3\\cdot54+36$, $54=1\\cdot36+18$, $36=2\\cdot18+0$. The last nonzero remainder, $18$, is the gcd.",
        "**lcm:** $\\text{lcm}(252,198)=\\frac{252\\cdot198}{18}=2772$.",
        "**Bézout:** $18=4\\cdot252-5\\cdot198$ (check: $1008-990=18$). Every integer combination $252x+198y$ is a multiple of $18$, and $18$ is the smallest positive one.",
        "**Modular arithmetic:** $17\\equiv2\\pmod5$; sums and products can be reduced first: $(a+b)\\bmod n$ and $(ab)\\bmod n$ depend only on the remainders. The last digit of $7^{100}$ is $1$ (the last digits cycle $7,9,3,1$, and $100$ is a multiple of $4$).",
        "**Inverses:** $a$ has an inverse mod $n$ exactly when $\\gcd(a,n)=1$. Since $7\\cdot15=105=4\\cdot26+1$, $7^{-1}\\equiv15\\pmod{26}$.",
        "**Divisibility rules:** $3$ and $9$: the digit sum; $11$: the alternating digit sum; $4$: the last two digits. All come from $10\\equiv1\\pmod9$ and $10\\equiv-1\\pmod{11}$.",
      ],
      theory: [
        "**Why the Euclidean algorithm works.** Any common divisor of $a$ and $b$ divides $a-qb$ (their remainder), and any common divisor of $b$ and the remainder $r$ divides $a=qb+r$. So the pairs $(a,b)$ and $(b,r)$ have exactly the same common divisors, hence the same gcd. The remainders strictly decrease, so the process ends, and it ends at $\\gcd(g,0)=g$. It is far faster than factoring for large numbers: it takes at most about $5\\times$ the number of digits steps.",
        "**Why Bézout's identity holds.** Each remainder in the algorithm is an integer combination of $a$ and $b$ ($54=252-198$, $36=198-3\\cdot54=4\\cdot198-3\\cdot252$, $18=54-36=4\\cdot252-5\\cdot198$), so the last nonzero remainder, the gcd, is as well. Hence the equation $ax+by=c$ has integer solutions exactly when $\\gcd(a,b)\\mid c$: $252x+198y=36$ is solvable ($x=8,y=-10$: $2016-1980=36$) but $252x+198y=10$ is not.",
        "**Why remainders can be reduced first.** If $a\\equiv a'$ and $b\\equiv b'\\pmod n$ then $a+b\\equiv a'+b'$ and $ab\\equiv a'b'$, because the differences are multiples of $n$ (for products, $ab-a'b'=a(b-b')+b'(a-a')$). That is what lets us compute $7^{100}\\bmod10$ by following the repeating cycle of last digits instead of computing a $85$-digit number.",
        "**Why inverses need coprimality.** An inverse of $a$ mod $n$ is an $x$ with $ax+ny=1$, which Bézout says exists exactly when $\\gcd(a,n)=1$. Then $x$ read mod $n$ is the inverse. If $\\gcd(a,n)>1$ no inverse exists: $6x\\equiv1\\pmod9$ has no solution because every $6x$ is a multiple of $3$. This is why we divide only by numbers coprime to the modulus, and why prime moduli are especially nice: every nonzero residue is invertible.",
      ],
      proofs: [
        "**Euclid on $(252,198)$.** $252=1\\cdot198+54$; $198=3\\cdot54+36$; $54=1\\cdot36+18$; $36=2\\cdot18+0$. $\\gcd=18$. Check by factoring: $252=2^2\\cdot3^2\\cdot7$, $198=2\\cdot3^2\\cdot11$; common $2\\cdot3^2=18$. lcm $=2^2\\cdot3^2\\cdot7\\cdot11=2772$.",
        "**Back-substitution.** $18=54-36$; $36=198-3\\cdot54$ gives $18=54-(198-3\\cdot54)=4\\cdot54-198$; $54=252-198$ gives $18=4\\cdot252-4\\cdot198-198=4\\cdot252-5\\cdot198$. Verified: $1008-990=18$.",
        "**A linear Diophantine equation.** $252x+198y=36$: since $36=2\\cdot18$, multiply the Bézout relation by $2$: $x=8$, $y=-10$. All solutions: $x=8+11t$, $y=-10-14t$ (using $\\frac{198}{18}=11$ and $\\frac{252}{18}=14$).",
        "**Last digit of a power.** $7^1,7^2,7^3,7^4$ end in $7,9,3,1$ and repeat with period $4$. $100=4\\cdot25$, so $7^{100}$ ends in $1$. Likewise $3^n$ ends in $3,9,7,1$ repeating.",
        "**Modular inverse.** Solve $7x\\equiv1\\pmod{26}$: Euclid on $(26,7)$: $26=3\\cdot7+5$, $7=1\\cdot5+2$, $5=2\\cdot2+1$; back: $1=5-2\\cdot2=5-2(7-5)=3\\cdot5-2\\cdot7=3(26-3\\cdot7)-2\\cdot7=3\\cdot26-11\\cdot7$, so $7^{-1}\\equiv-11\\equiv15$. Check $7\\cdot15=105=4\\cdot26+1$.",
        "**Divisibility rule for $9$.** $10\\equiv1\\pmod9$, so $10^k\\equiv1$ and a number $\\equiv$ its digit sum $\\pmod9$. For $4{,}572$: digit sum $18$, divisible by $9$, so $9\\mid4572$ ($4572=9\\cdot508$). For $11$: $10\\equiv-1$, so use the alternating sum: $2-7+5-4=-4$ is not divisible by $11$, so $11\\nmid4572$.",
      ],
      example: [
        "**Clocks and calendars.** Hours are mod $12$ (or $24$) and days of the week are mod $7$: $100$ days after a Monday is $100\\bmod7=2$ days later, a Wednesday.",
        "**Check digits.** The last digit of a barcode or ISBN is chosen so a weighted sum is $0$ mod $10$ or mod $11$, which catches most typing errors.",
        "**Cryptography.** RSA encryption relies on modular exponentiation and inverses with moduli that are products of two huge primes.",
      ],
      mistakes: [
        "Confusing $\\gcd$ with $\\text{lcm}$, or using $ab$ as the lcm without dividing by the gcd.",
        "Stopping the Euclidean algorithm one step early or reporting the last remainder $0$ as the gcd.",
        "Dividing both sides of a congruence by a number not coprime to the modulus.",
        "Writing $a\\bmod n$ as negative or not less than $n$; the remainder is in $0,\\ldots,n-1$.",
        "Assuming every linear equation in integers is solvable (it needs $\\gcd(a,b)\\mid c$).",
      ],
      formulas: [
        "$\\gcd(a,b)=\\gcd(b,a\\bmod b)$; $\\gcd(a,b)\\cdot\\text{lcm}(a,b)=ab$",
        "$ax+by=\\gcd(a,b)$ has integer solutions (Bézout)",
        "$a\\equiv b\\pmod n\\iff n\\mid a-b$",
        "$a^{-1}\\pmod n$ exists $\\iff\\gcd(a,n)=1$",
        "$ax+by=c$ solvable $\\iff\\gcd(a,b)\\mid c$",
      ],
      deep: {
        intro: [
          "**Fermat's little theorem.** If $p$ is prime and $p\\nmid a$ then $a^{p-1}\\equiv1\\pmod p$. For example $2^{10}=1024=93\\cdot11+1\\equiv1\\pmod{11}$. It lets us reduce huge exponents: $a^{n}\\equiv a^{n\\bmod(p-1)}$, and it is the basis of primality tests and RSA.",
          "**The Chinese remainder theorem.** If $m$ and $n$ are coprime, the pair of conditions $x\\equiv a\\pmod m$, $x\\equiv b\\pmod n$ has exactly one solution mod $mn$. For $x\\equiv2\\pmod3$, $x\\equiv3\\pmod5$ the solution is $x\\equiv8\\pmod{15}$ ($8=2\\cdot3+2=1\\cdot5+3$). It splits one hard modulus into several easy ones.",
          "**Infinitely many primes.** The fundamental theorem of arithmetic says every integer $\\ge2$ factors into primes in exactly one way (up to order). Euclid's argument: if the primes were $p_1,\\ldots,p_k$, the number $N=p_1\\cdots p_k+1$ leaves remainder $1$ when divided by each $p_i$, so none divides it, yet $N$ has a prime factor, a contradiction.",
        ],
        key: [
          "**Fermat:** $a^{p-1}\\equiv1\\pmod p$.",
          "**Chinese remainder theorem:** coprime moduli combine.",
          "**Unique factorization** underlies gcd and primes.",
        ],
        example: [
          "**Reducing a power.** $2^{100}\\bmod11$: $100=10\\cdot10$, so $2^{100}=(2^{10})^{10}\\equiv1$.",
          "**Combining.** $x\\equiv8\\pmod{15}$ satisfies both $x\\equiv2\\pmod3$ and $x\\equiv3\\pmod5$.",
          "**Euclid's number.** $2\\cdot3\\cdot5\\cdot7\\cdot11\\cdot13+1=30031=59\\cdot509$: not prime itself, but its prime factors are new.",
        ],
        mistakes: [
          "Using Fermat's theorem when $p\\mid a$ or when the modulus is not prime.",
          "Applying the Chinese remainder theorem to moduli with a common factor.",
          "Believing Euclid's number $p_1\\cdots p_k+1$ is always prime.",
        ],
        formulas: [
          "$a^{p-1}\\equiv1\\pmod p$ for prime $p\\nmid a$",
          "coprime $m,n$: unique $x\\bmod mn$ for two congruences",
          "unique prime factorization",
        ],
      },
      quiz: [
        mc("Basics", "$\\gcd(252,198)$ is", "$18$", ["$6$", "$9$", "$54$"], "Euclid: last nonzero remainder."),
        mc("Basics", "$17\\bmod5$ is", "$2$", ["$3$", "$12$", "$5$"], "$17=3\\cdot5+2$."),
        mc("Key ideas", "$\\text{lcm}(252,198)$ is", "$2772$", ["$18$", "$49896$", "$54$"], "$252\\cdot198\\div18$."),
        mc("Key ideas", "$7$ has an inverse mod $26$ because", "$\\gcd(7,26)=1$", ["$7$ is odd", "$26$ is even", "$7<26$"], "Coprime."),
        mc("Worked examples", "The last digit of $7^{100}$ is", "$1$", ["$7$", "$9$", "$3$"], "The cycle has period $4$."),
        mc("Worked examples", "A solution of $252x+198y=36$ is", "$x=8,y=-10$", ["$x=1,y=1$", "$x=4,y=-5$", "there is none"], "$2016-1980$."),
        mc("Worked examples", "$7^{-1}\\pmod{26}$ is", "$15$", ["$4$", "$19$", "$11$"], "$7\\cdot15=105=4\\cdot26+1$.", true),
        mc("Theory and proofs", "The Euclidean algorithm works because", "$\\gcd(a,b)=\\gcd(b,a\\bmod b)$", ["it factors the numbers", "it guesses", "remainders are increasing"], "Same common divisors."),
        mc("Theory and proofs", "$ax+by=c$ has integer solutions exactly when", "$\\gcd(a,b)$ divides $c$", ["$a$ divides $c$", "$c$ is prime", "$a+b=c$"], "Bézout."),
        mc("Theory and proofs", "$6x\\equiv1\\pmod9$ has no solution because", "$\\gcd(6,9)=3\\ne1$", ["$6$ is even", "$9$ is odd", "$x$ is negative"], "Every $6x$ is a multiple of $3$.", true),
        mc("Common mistakes", "In $198=3\\cdot54+36$ the next step is $\\gcd(54,36)$, and the gcd is", "the last nonzero remainder", ["the last quotient", "the first remainder", "$0$"], "Stop when the remainder is $0$."),
        mc("Common mistakes", "Dividing both sides of a congruence is safe only if the divisor is", "coprime to the modulus", ["even", "prime", "negative"], "Otherwise the inverse does not exist."),
        mc("Common mistakes", "The remainder $a\\bmod n$ lies in", "$0,1,\\ldots,n-1$", ["$1,\\ldots,n$", "all integers", "$-n,\\ldots,n$"], "By convention.", true),
        mc("Quick reference", "A number is divisible by $9$ exactly when", "its digit sum is", ["its last digit is $9$", "it is odd", "its alternating sum is"], "$10\\equiv1\\pmod9$."),
        mc("Quick reference", "$\\gcd(a,b)\\cdot\\text{lcm}(a,b)$ equals", "$ab$", ["$a+b$", "$\\gcd(a,b)^2$", "$a^b$"], "Product identity."),
      ],
    },
    {
      id: "am-gm-inequality-optimization-cauchy-schwarz-contest-inequalities",
      subject: "Mathematics",
      stage: "High school",
      title: "The AM-GM Inequality and Contest Inequalities",
      keywords: ["arithmetic mean geometric mean inequality", "am-gm inequality", "minimum of x plus 1 over x", "maximize a product with a fixed sum", "harmonic mean and average speed", "cauchy-schwarz inequality for two pairs", "equality case of an inequality", "contest inequalities and optimization", "prove an inequality by completing the square", "sum of squares is at least"],
      intro: [
        "The **arithmetic mean-geometric mean inequality** (AM-GM) says that for non-negative numbers the average is at least the geometric mean: $\\frac{a+b}2\\ge\\sqrt{ab}$, with equality exactly when $a=b$. In words: for a fixed sum, the product is largest when the numbers are equal, and for a fixed product the sum is smallest when they are equal.",
        "That makes it one of the most useful tools for **optimization without calculus**. It finds the minimum of $x+\\frac4x$ for positive $x$, the rectangle of largest area for a given perimeter, and many contest inequalities, usually in one or two lines and with a built-in check: the equality case tells you where the extreme value occurs.",
        "This guide proves the two-variable inequality, extends it to three variables, relates it to the harmonic mean and the Cauchy-Schwarz inequality, and shows how to apply it to minimize and maximize expressions.",
      ],
      key: [
        "**Two variables:** for $a,b\\ge0$: $\\frac{a+b}2\\ge\\sqrt{ab}$, equality iff $a=b$. Equivalent: $a+b\\ge2\\sqrt{ab}$ and $ab\\le\\left(\\frac{a+b}2\\right)^2$.",
        "**Minimum of $x+\\frac1x$:** for $x>0$, $x+\\frac1x\\ge2\\sqrt{x\\cdot\\frac1x}=2$, equal at $x=1$. Likewise $x+\\frac4x\\ge2\\sqrt4=4$ at $x=2$, and $2x+\\frac8x\\ge2\\sqrt{16}=8$ at $x=2$.",
        "**Fixed sum, largest product:** $x(10-x)\\le\\left(\\frac{10}2\\right)^2=25$ at $x=5$; a rectangle of perimeter $P$ has area at most $\\frac{P^2}{16}$, achieved by the square.",
        "**Three variables:** $\\frac{a+b+c}3\\ge\\sqrt[3]{abc}$; so $a+b+c\\ge3\\sqrt[3]{abc}$ with equality when $a=b=c$. In general $n$ variables have $\\frac{a_1+\\cdots+a_n}n\\ge\\sqrt[n]{a_1\\cdots a_n}$.",
        "**Harmonic mean:** $\\text{HM}=\\frac{2ab}{a+b}\\le\\sqrt{ab}\\le\\frac{a+b}2$. Driving equal distances at $40$ and $60$ mph gives an average speed of $\\frac{2\\cdot40\\cdot60}{100}=48$ mph, below the arithmetic mean $50$ (the geometric mean is $\\approx48.99$).",
        "**Cauchy-Schwarz:** $(a^2+b^2)(c^2+d^2)\\ge(ac+bd)^2$, equality when $\\frac ac=\\frac bd$. For $(1,2)$ and $(3,4)$: $5\\cdot25=125\\ge11^2=121$.",
      ],
      theory: [
        "**Why AM-GM holds.** Since a square is never negative, $(\\sqrt a-\\sqrt b)^2\\ge0$. Expanding, $a-2\\sqrt{ab}+b\\ge0$, so $a+b\\ge2\\sqrt{ab}$, with equality only when $\\sqrt a=\\sqrt b$. The same idea (a square is non-negative) proves most basic inequalities; e.g. $a^2+b^2\\ge2ab$ from $(a-b)^2\\ge0$. Geometrically, in a circle with diameter $a+b$ split into segments $a$ and $b$, the perpendicular chord has half-length $\\sqrt{ab}$ and can never exceed the radius $\\frac{a+b}2$.",
        "**Why equality at equal values.** The error in AM-GM is $\\frac12(\\sqrt a-\\sqrt b)^2$, which is $0$ only if $a=b$. So the minimum of $a+b$ with $ab$ fixed is reached exactly when the numbers are equal. When using AM-GM to claim a minimum, you must check that the equality case is attainable: $x+\\frac1x\\ge2$ is useful because $x=1$ works. For example $x+\\frac9x\\ge6$ has equality at $x=3$, so the minimum $6$ is really attained.",
        "**Why we split terms cleverly.** To minimize $x+\\frac{4}{x}$ we want the product of the two terms to be a constant ($x\\cdot\\frac4x=4$) so that the geometric mean does not depend on $x$. A typical trick is to write a term as the sum of equal parts so that the product cancels the variable, as in $x^2(6-x)\\le$ bounded using three terms $\\frac x2,\\frac x2,6-x$ that sum to the constant $6$.",
        "**Why the harmonic mean is smaller.** For equal distances $d$ at speeds $a$ and $b$ the total time is $\\frac da+\\frac db$, so the average speed is $\\frac{2d}{d/a+d/b}=\\frac{2ab}{a+b}$. The slower speed is in effect for longer, so the average is pulled toward it. Applying AM-GM to the reciprocals $\\frac1a,\\frac1b$ gives $\\text{HM}\\le\\text{GM}$, completing the chain $\\text{HM}\\le\\text{GM}\\le\\text{AM}$.",
      ],
      proofs: [
        "**Basic proof.** $(\\sqrt a-\\sqrt b)^2\\ge0\\Rightarrow a+b\\ge2\\sqrt{ab}$. Check with $a=1,b=9$: $\\frac{1+9}2=5\\ge3=\\sqrt9$. Equal only if $a=b$.",
        "**Minimum values.** $x>0$: $x+\\frac4x\\ge2\\sqrt{x\\cdot\\frac4x}=4$ with equality at $x=\\frac4x$, i.e. $x=2$. Similarly $2x+\\frac8x\\ge2\\sqrt{16}=8$ at $2x=\\frac8x$, $x=2$. Numerical check: at $x=2$ the value is $4$ and at $x=1$ or $x=4$ it is $5$.",
        "**Largest product.** $x(10-x)\\le\\left(\\frac{x+(10-x)}2\\right)^2=25$, equal at $x=5$. A rectangle with perimeter $20$ has sides $a,b$ with $a+b=10$, so its area $ab\\le25$: the largest is the $5\\times5$ square.",
        "**A sum of squares.** $a^2+b^2\\ge2ab$ since $(a-b)^2\\ge0$. For three numbers $a^2+b^2+c^2\\ge ab+bc+ca$, by adding $a^2+b^2\\ge2ab$, $b^2+c^2\\ge2bc$, $c^2+a^2\\ge2ca$ and dividing by $2$. Also $(a+b)\\left(\\frac1a+\\frac1b\\right)=2+\\frac ab+\\frac ba\\ge4$.",
        "**Harmonic mean.** Equal distances at $40$ and $60$ mph: time per unit distance $\\frac1{40}+\\frac1{60}=\\frac{5}{120}$, average speed $\\frac{2}{5/120}=48$ mph. AM $=50$, GM $=\\sqrt{2400}\\approx48.99$, HM $=48$: $50\\ge48.99\\ge48$.",
        "**Cauchy-Schwarz.** $(a^2+b^2)(c^2+d^2)-(ac+bd)^2=(ad-bc)^2\\ge0$. With $(1,2)$ and $(3,4)$: $125-121=4=(1\\cdot4-2\\cdot3)^2$. Equality when $ad=bc$, i.e. the pairs are proportional.",
      ],
      example: [
        "**Fencing.** With a fixed length of fence, a square pen encloses more area than any other rectangle: the AM-GM answer without any calculus.",
        "**Packaging and costs.** The cost $c(x)=\\frac{A}x+Bx$ (setup cost spread over $x$ items plus a cost proportional to $x$) is smallest where the two terms are equal, $x=\\sqrt{A/B}$.",
        "**Averages in physics.** Average speed over equal distances is the harmonic mean, and average resistance or rate problems often need it rather than the arithmetic mean.",
      ],
      mistakes: [
        "Using AM-GM on negative numbers (it requires non-negative values; $x+\\frac1x\\ge2$ is false for $x<0$).",
        "Claiming a minimum without checking that equality is attainable.",
        "Applying it when the product of the terms still depends on $x$, so the bound is not a constant.",
        "Mixing up the direction: the arithmetic mean is the larger one.",
        "Using the arithmetic mean for an average speed over equal distances (it is the harmonic mean).",
      ],
      formulas: [
        "$\\frac{a+b}2\\ge\\sqrt{ab}$ for $a,b\\ge0$, equality iff $a=b$",
        "$\\frac{a+b+c}3\\ge\\sqrt[3]{abc}$",
        "$\\text{HM}=\\frac{2ab}{a+b}\\le\\text{GM}\\le\\text{AM}$",
        "$a^2+b^2\\ge2ab$; $a^2+b^2+c^2\\ge ab+bc+ca$",
        "$(a^2+b^2)(c^2+d^2)\\ge(ac+bd)^2$",
      ],
      deep: {
        intro: [
          "**Proof for three variables.** The identity $a^3+b^3+c^3-3abc=\\frac12(a+b+c)\\left[(a-b)^2+(b-c)^2+(c-a)^2\\right]$ shows $a^3+b^3+c^3\\ge3abc$ for $a,b,c\\ge0$. Substituting $a=\\sqrt[3]x$ and so on gives $x+y+z\\ge3\\sqrt[3]{xyz}$. For general $n$ one proves it for powers of $2$ by repeating the two-variable case, then fills in the other values.",
          "**Weighted AM-GM and Jensen.** With weights $w_i\\ge0$ summing to $1$: $\\sum w_ia_i\\ge\\prod a_i^{w_i}$. It follows from the concavity of the logarithm (Jensen's inequality): the average of $\\ln a_i$ is at most the logarithm of the average. This also explains why compound growth averages with the geometric mean.",
          "**Contest technique.** To bound $x^2(6-x)$ for $0<x<6$ write it as $4\\cdot\\frac x2\\cdot\\frac x2\\cdot(6-x)\\le4\\left(\\frac{x/2+x/2+6-x}3\\right)^3=4\\cdot2^3=32$, with equality when $\\frac x2=6-x$, i.e. $x=4$: the maximum is $16\\cdot2=32$.",
        ],
        key: [
          "**Three-variable identity** gives AM-GM for $n=3$.",
          "**Weighted AM-GM** follows from Jensen.",
          "**Split the terms** so the sum is constant or the product is constant.",
        ],
        example: [
          "**Maximum.** $x^2(6-x)\\le32$, attained at $x=4$.",
          "**Growth.** Returns of $+50\\%$ then $-50\\%$ have arithmetic mean $0$ but geometric mean $\\sqrt{1.5\\cdot0.5}\\approx0.866$: a loss.",
          "**Three numbers.** $a+b+c=12$ gives $abc\\le4^3=64$.",
        ],
        mistakes: [
          "Splitting terms so that the equality condition cannot happen.",
          "Using the arithmetic mean of growth rates to compound returns.",
          "Forgetting the extra factor $4$ when rewriting $x^2$ as $\\frac x2\\cdot\\frac x2$.",
        ],
        formulas: [
          "$a^3+b^3+c^3-3abc=\\frac12(a+b+c)\\sum(a-b)^2$",
          "$\\sum w_ia_i\\ge\\prod a_i^{w_i}$",
          "$abc\\le\\left(\\frac{a+b+c}3\\right)^3$",
        ],
      },
      quiz: [
        mc("Basics", "For $a,b\\ge0$, the AM-GM inequality says", "$\\frac{a+b}2\\ge\\sqrt{ab}$", ["$\\frac{a+b}2\\le\\sqrt{ab}$", "$a+b=ab$", "$\\sqrt{a+b}\\ge\\frac{a+b}2$"], "Mean at least geometric mean."),
        mc("Basics", "Equality in AM-GM holds when", "$a=b$", ["$a=0$", "$a+b=1$", "never"], "The gap is $\\frac12(\\sqrt a-\\sqrt b)^2$."),
        mc("Key ideas", "The minimum of $x+\\frac4x$ for $x>0$ is", "$4$", ["$2$", "$8$", "$0$"], "$2\\sqrt4$ at $x=2$."),
        mc("Key ideas", "$x(10-x)$ has largest value", "$25$", ["$10$", "$50$", "$100$"], "At $x=5$."),
        mc("Worked examples", "Equal distances at $40$ and $60$ mph average", "$48$ mph", ["$50$ mph", "$49$ mph", "$52$ mph"], "Harmonic mean."),
        mc("Worked examples", "$(1^2+2^2)(3^2+4^2)$ compared with $(1\\cdot3+2\\cdot4)^2$ is", "$125\\ge121$", ["$121\\ge125$", "$125=121$", "$25\\ge11$"], "Cauchy-Schwarz."),
        mc("Worked examples", "A rectangle with perimeter $20$ has the largest area when it is", "a $5\\times5$ square", ["$4\\times6$", "$2\\times8$", "$1\\times9$"], "$ab\\le25$.", true),
        mc("Theory and proofs", "AM-GM follows from", "$(\\sqrt a-\\sqrt b)^2\\ge0$", ["$a>b$", "$a^2=b^2$", "the quadratic formula"], "A square is not negative."),
        mc("Theory and proofs", "When using AM-GM for a minimum you must check", "the equality case is attainable", ["that $a<b$", "that $a$ is prime", "that the answer is an integer"], "Otherwise the bound may not be reached."),
        mc("Theory and proofs", "The harmonic mean is", "at most the geometric mean", ["at least the arithmetic mean", "equal to the arithmetic mean", "always $0$"], "$\\text{HM}\\le\\text{GM}\\le\\text{AM}$.", true),
        mc("Common mistakes", "$x+\\frac1x\\ge2$ is false for", "negative $x$", ["$x=1$", "$x=2$", "$x=\\frac12$"], "Needs $x>0$."),
        mc("Common mistakes", "The average speed over two equal distances is the", "harmonic mean", ["arithmetic mean", "geometric mean", "median"], "Time per distance adds."),
        mc("Common mistakes", "AM-GM gives a useful bound for $x+\\frac4x$ because", "the product of the terms is constant", ["the terms are equal always", "$x=4$ is a root", "$x$ is an integer"], "$x\\cdot\\frac4x=4$.", true),
        mc("Quick reference", "$a^2+b^2\\ge$", "$2ab$", ["$ab$", "$a+b$", "$(a+b)^2$"], "$(a-b)^2\\ge0$."),
        mc("Quick reference", "For $a+b+c=12$, the product $abc$ is at most", "$64$", ["$12$", "$144$", "$36$"], "$4^3$."),
      ],
    },
    {
      id: "binary-and-number-bases-conversion-arithmetic-hexadecimal",
      subject: "Mathematics",
      stage: "High school",
      title: "Binary and Other Number Bases",
      keywords: ["binary and number bases", "convert between decimal binary octal and hexadecimal", "binary addition", "hexadecimal colors", "place value in other bases", "repeated division method for base conversion", "fractions in binary", "two's complement negative numbers", "bits and bytes counting", "base 2 and base 16 arithmetic"],
      intro: [
        "Our usual numbers are written in **base $10$**: each position is worth ten times the one to its right, and the digits are $0$ through $9$. A **base-$b$** system works the same way with place values that are powers of $b$ and digits from $0$ to $b-1$. Nothing about the number changes, only how it is written.",
        "Computers use **binary** (base $2$) because a circuit can easily be on or off: each binary digit is a **bit**. People often read binary in shorter forms: **octal** (base $8$) and **hexadecimal** (base $16$, with digits $0$-$9$ and $A$-$F$), since one hex digit stands for exactly four bits. Hexadecimal appears in web colors such as #FF8800 and in memory addresses.",
        "The skills are converting between bases, doing arithmetic in them, and understanding what bits can represent: how many values, how fractions behave, and how negative numbers are stored. This guide shows each with checked examples.",
      ],
      key: [
        "**Place value:** $1011_2=1\\cdot8+0\\cdot4+1\\cdot2+1\\cdot1=11$. And $2\\text{F}_{16}=2\\cdot16+15=47$.",
        "**Decimal to binary (repeated division):** divide by $2$ and read the remainders from bottom to top: $100\\to1100100_2$ (also $144_8$ and $64_{16}$).",
        "**Powers of two:** $n$ bits give $2^n$ values: $8$ bits give $256$ ($0$ to $255$); $32$ bits give $4{,}294{,}967{,}296$. $11111111_2=255=\\text{FF}_{16}$.",
        "**Binary addition:** carry when a column reaches $2$: $1011_2+110_2=10001_2$ (that is $11+6=17$).",
        "**Hexadecimal and bits:** each hex digit is four bits: $\\text{A}=1010$, $\\text{F}=1111$. The color #FF8800 has red $\\text{FF}=255$, green $\\text{88}=136$, blue $00=0$ (a bright orange).",
        "**Fractions and base:** $0.1011_2=\\frac12+\\frac18+\\frac1{16}=0.6875$. The decimal $0.1$ is **not** a terminating binary fraction: $0.1=0.0001100110011\\ldots_2$ repeating, which is why computers store $0.1$ inexactly.",
      ],
      theory: [
        "**Why positional notation works.** A numeral $d_nd_{n-1}\\cdots d_1d_0$ in base $b$ means $d_nb^n+\\cdots+d_1b+d_0$. This is the same rule you already use in base $10$: $407=4\\cdot100+0\\cdot10+7$. Because every positive integer can be written uniquely this way (like making change with the coins $1,b,b^2,\\ldots$ using fewer than $b$ of each), conversion is a matter of finding the digits.",
        "**Why repeated division finds the digits.** Dividing $N$ by $b$ gives $N=b\\cdot q+r$, and $r$ is the last digit $d_0$ because everything else in the expansion is a multiple of $b$. Then $q$ has the remaining digits, and dividing again gives $d_1$, and so on. For $100$: $100=2\\cdot50+0$, $50=2\\cdot25+0$, $25=2\\cdot12+1$, $12=2\\cdot6+0$, $6=2\\cdot3+0$, $3=2\\cdot1+1$, $1=2\\cdot0+1$, so reading upward gives $1100100$.",
        "**Why binary is grouped in fours and threes.** Since $16=2^4$, a block of four bits is one hex digit: $1100\\,0100_2=\\text{C4}_{16}$. Similarly $8=2^3$, so three bits make an octal digit. Conversion between binary and hex or octal needs no arithmetic, only grouping from the right, which is why programmers prefer hex to long strings of bits.",
        "**Why some fractions repeat in binary.** A fraction terminates in base $b$ exactly when its denominator (in lowest terms) has only prime factors that divide $b$. In base $10$ ($2\\cdot5$), $\\frac18=0.125$ terminates but $\\frac13$ repeats. In base $2$ only denominators that are powers of $2$ terminate, so $\\frac1{10}=\\frac1{2\\cdot5}$ repeats. In base $3$, $\\frac13=0.1_3$ terminates. **Two's complement** stores negative numbers by wrapping around: with $8$ bits, $-5$ is $256-5=251=11111011_2$, so ordinary binary addition still works.",
      ],
      proofs: [
        "**Binary to decimal.** $1011_2=8+0+2+1=11$. $11010_2=16+8+0+2+0=26$. $\\text{FF}_{16}=15\\cdot16+15=255$. $\\text{2F}_{16}=32+15=47$.",
        "**Decimal to binary.** $100$: remainders of repeated division by $2$ are $0,0,1,0,0,1,1$ (bottom to top reading $1100100$). Check: $64+32+4=100$. Octal: $100=1\\cdot64+4\\cdot8+4=144_8$. Hex: $100=6\\cdot16+4=64_{16}$.",
        "**Binary addition.** $1011_2+0110_2$: column by column from the right: $1+0=1$; $1+1=10$ (write $0$, carry $1$); $0+1+1=10$ (write $0$, carry $1$); $1+0+1=10$ (write $0$, carry $1$); carry gives $1$: result $10001_2=17$. Check $11+6=17$.",
        "**Grouping.** $11010110_2$ splits into $1101\\,0110$, which is $\\text{D6}_{16}=13\\cdot16+6=214$. Direct: $128+64+16+4+2=214$. In octal, group by three from the right: $11\\,010\\,110=326_8=3\\cdot64+2\\cdot8+6=214$.",
        "**Fractions.** $0.1011_2=\\frac12+\\frac18+\\frac1{16}=\\frac{11}{16}=0.6875$. For $0.1$ in binary: doubling gives $0.2\\to0$, $0.4\\to0$, $0.8\\to0$, $1.6\\to1$, $1.2\\to1$, $0.4\\to0\\ldots$: the digits $0.0\\overline{0011}$ repeat forever.",
        "**Two's complement.** With $8$ bits, $5=00000101$. To negate, flip the bits $11111010$ and add $1$: $11111011=251=256-5$. Check: $5+(-5)=00000101+11111011=100000000$, whose extra ninth bit is dropped, leaving $0$.",
      ],
      example: [
        "**Web colors.** A color is three bytes (red, green, blue), each written as two hex digits from $00$ to $FF$, giving $256^3=16{,}777{,}216$ colors.",
        "**Storage sizes.** A byte is $8$ bits ($256$ values); a kilobyte is about $2^{10}=1024$ bytes. This is why the number $1024$ appears so often in computing.",
        "**Addresses and permissions.** IP addresses are four bytes (each $0$ to $255$), and file permissions in Unix are written in octal, like $755$.",
      ],
      mistakes: [
        "Reading the remainders from top to bottom instead of bottom to top.",
        "Forgetting that the digits in base $b$ run from $0$ to $b-1$ (there is no digit $2$ in binary).",
        "Writing $10$ in a base-$b$ numeral and treating it as ten: $10_2=2$, $10_{16}=16$.",
        "Grouping bits from the left instead of from the right when converting to hex or octal.",
        "Assuming that a decimal fraction that terminates in base $10$ also terminates in base $2$.",
      ],
      formulas: [
        "$d_nd_{n-1}\\cdots d_0$ in base $b$ is $\\sum d_ib^i$",
        "$N=bq+r$: the last digit is $r$",
        "$n$ bits represent $2^n$ values",
        "hex digit $=$ $4$ bits; octal digit $=$ $3$ bits",
        "$-x$ in $n$-bit two's complement is $2^n-x$",
      ],
      deep: {
        intro: [
          "**Floating-point numbers.** Computers store real numbers in binary as a sign, a significand and an exponent, like scientific notation in base $2$. Since only a finite number of bits is used, most decimal fractions are rounded: in double precision $0.1+0.2$ is stored as $0.30000000000000004$, not exactly $0.3$. For money, programmers therefore use whole numbers of cents.",
          "**Why two's complement.** In an $n$-bit system the numbers $2^n-x$ and $-x$ are the same modulo $2^n$, so the machine can use the same adder for positive and negative numbers. The range is $-2^{n-1}$ to $2^{n-1}-1$: for $8$ bits, $-128$ to $127$. The leading bit is $1$ for negatives, and the most negative number has no positive partner.",
          "**Other bases and uniqueness.** Every positive integer has a unique representation in each base $b\\ge2$. Unusual systems are useful too: **balanced ternary** uses digits $-1,0,1$, and the **factorial number system** encodes permutations. Base $60$ from ancient Babylon survives in our minutes and seconds, and base $12$ in dozens.",
        ],
        key: [
          "**Floating point** stores binary approximations.",
          "**Two's complement** makes negative numbers behave modulo $2^n$.",
          "**Every base** gives unique representations.",
        ],
        example: [
          "**Rounding.** $0.1+0.2\\neq0.3$ exactly in floating point.",
          "**Range.** $8$-bit two's complement holds $-128,\\ldots,127$.",
          "**Overflow.** $127+1$ wraps to $-128$ in $8$-bit two's complement.",
        ],
        mistakes: [
          "Comparing floating-point numbers for exact equality.",
          "Forgetting the range is not symmetric in two's complement.",
          "Assuming wrap-around never happens in fixed-width integers.",
        ],
        formulas: [
          "range of $n$-bit two's complement: $-2^{n-1}\\ldots2^{n-1}-1$",
          "$x\\equiv2^n-|x|\\pmod{2^n}$ for negatives",
          "$256^3=16{,}777{,}216$ colors",
        ],
      },
      quiz: [
        mc("Basics", "$1011_2$ equals", "$11$", ["$13$", "$10$", "$1011$"], "$8+2+1$."),
        mc("Basics", "The digits used in binary are", "$0$ and $1$", ["$0$ to $9$", "$1$ and $2$", "$0$ to $2$"], "Digits go from $0$ to $b-1$."),
        mc("Key ideas", "$100$ in binary is", "$1100100$", ["$1100110$", "$1001100$", "$110010$"], "$64+32+4$."),
        mc("Key ideas", "$8$ bits can represent how many different values?", "$256$", ["$64$", "$128$", "$512$"], "$2^8$."),
        mc("Worked examples", "$1011_2+110_2$ equals", "$10001_2$", ["$10010_2$", "$1111_2$", "$1001_2$"], "$11+6=17$."),
        mc("Worked examples", "$\\text{FF}_{16}$ equals", "$255$", ["$256$", "$15$", "$225$"], "$15\\cdot16+15$."),
        mc("Worked examples", "$11010110_2$ in hexadecimal is", "$\\text{D6}$", ["$\\text{6D}$", "$\\text{B6}$", "$\\text{D5}$"], "$1101\\,0110$.", true),
        mc("Theory and proofs", "Repeated division by $b$ gives the digits because the remainder is", "the last digit", ["the first digit", "the number of digits", "always $1$"], "Everything else is a multiple of $b$."),
        mc("Theory and proofs", "One hexadecimal digit corresponds to", "four bits", ["two bits", "three bits", "eight bits"], "$16=2^4$."),
        mc("Theory and proofs", "$0.1$ in decimal is a repeating fraction in binary because", "$\\frac1{10}$ has the prime factor $5$", ["it is less than $1$", "$10$ is even", "$0.1$ is irrational"], "Only powers of $2$ terminate.", true),
        mc("Common mistakes", "Remainders of repeated division must be read", "from last to first", ["from first to last", "in any order", "only the first"], "Bottom to top."),
        mc("Common mistakes", "In base $16$ the numeral $10_{16}$ equals", "$16$", ["$10$", "$2$", "$8$"], "$1\\cdot16+0$."),
        mc("Common mistakes", "To group bits into hex digits, start from the", "right", ["left", "middle", "the largest digit"], "Align with the units place.", true),
        mc("Quick reference", "In $8$-bit two's complement $-5$ is", "$11111011$", ["$10000101$", "$11111010$", "$00000101$"], "$256-5=251$."),
        mc("Quick reference", "The color #FF8800 has red value", "$255$", ["$136$", "$128$", "$0$"], "$\\text{FF}_{16}=255$."),
      ],
    },
  );

  const curve = (f, a, b, P, steps = 60) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      const [px, py] = P(x, f(x));
      d += (d ? " L" : "M") + px.toFixed(1) + "," + py.toFixed(1);
    }
    return d;
  };

  // ---- Induction: dominoes; odd numbers build squares. ----
  const dominoes = (() => {
    let inner = text(240, 14, "induction: the base case plus the step knocks over every domino", label("fg-ta", "middle", 12));
    for (let i = 0; i < 8; i++) {
      const x = 30 + i * 36;
      inner += rect(x, 50, 10, 56, i === 0 ? "fg-fill-c" : "fg-fill-a", 2);
      inner += text(x + 5, 124, String(i + 1), label("fg-t", "middle", 11));
    }
    inner += arrow(40, 40, 76, 40, "fg-b") + arrow(76, 40, 112, 40, "fg-b") + arrow(112, 40, 148, 40, "fg-b");
    inner += text(25, 150, "base case: P(1) is true", label("fg-tc", "start", 12)) + text(250, 150, "step: P(k) true means P(k+1) true", label("fg-ta", "start", 12));
    inner += text(430, 70, "P(1)", label("fg-tc", "middle", 12)) + text(430, 92, "so P(2)", label("fg-t", "middle", 12)) + text(430, 112, "so P(3) ...", label("fg-t", "middle", 12));
    return FG.svg(inner, "A row of eight numbered dominoes with the first one highlighted as the base case and arrows showing each domino knocking over the next, illustrating the inductive step", { w: 480, h: 164 });
  })();
  const odds = (() => {
    const ox = 60; const oy = 30; const u = 24;
    let inner = text(240, 14, "1 + 3 + 5 + 7 = 16 = 4^2", label("fg-ta", "middle", 13));
    const cls = ["fg-fill-a", "fg-fill-b", "fg-fill-c", "fg-fill-d"];
    for (let k = 0; k < 4; k++) {
      for (let i = 0; i <= k; i++) {
        inner += rect(ox + k * u, oy + i * u, u - 2, u - 2, cls[k], 2);
        if (i < k) inner += rect(ox + i * u, oy + k * u, u - 2, u - 2, cls[k], 2);
      }
    }
    inner += text(220, 56, "each new L-shaped layer", label("fg-t", "start", 12)) + text(220, 76, "adds the next odd number", label("fg-t", "start", 12)) + text(220, 104, "step: k^2 + (2k + 1) = (k + 1)^2", label("fg-tb", "start", 12));
    return FG.svg(inner, "A four by four square of unit squares built from L-shaped layers of sizes 1, 3, 5 and 7, showing that the sum of the first four odd numbers is 16, the square of 4", { w: 480, h: 140 });
  })();
  FIGURES["mathematical-induction-proofs-sums-divisibility-inequalities"] = [
    { section: "Key ideas", caption: "The base case starts the chain and the step passes the fall along.", svg: dominoes },
    { section: "Worked examples", caption: "Each L-shaped layer adds the next odd number: the proof of the step in a picture.", svg: odds },
  ];

  // ---- Pigeonhole: five points in a square; remainders. ----
  const square = (() => {
    const ox = 60; const oy = 30; const s = 50;
    let inner = text(240, 14, "five points in a 2 by 2 square", label("fg-ta", "middle", 13));
    inner += rect(ox, oy, 4 * s, 4 * s, "fg-box", 0);
    inner += line(ox + 2 * s, oy, ox + 2 * s, oy + 4 * s, "fg-axis") + line(ox, oy + 2 * s, ox + 4 * s, oy + 2 * s, "fg-axis");
    const five = [[0.6, 0.5], [1.5, 1.2], [2.8, 0.7], [3.0, 3.0], [1.0, 3.0]];
    five.forEach((p, i) => { inner += circle(ox + p[0] * s, oy + p[1] * s, 5, i < 2 ? "fg-fill-b" : "fg-fill-a"); });
    inner += text(300, 50, "4 unit squares, 5 points", label("fg-t", "start", 12)) + text(300, 74, "some unit square holds two", label("fg-tb", "start", 12)) + text(300, 98, "farthest apart inside a", label("fg-t", "start", 12)) + text(300, 116, "unit square: sqrt 2 = 1.414", label("fg-t", "start", 12));
    return FG.svg(inner, "A square of side 2 split into four unit squares with five points placed in it; two points must share a unit square, so some two points are at most square root of 2 apart", { w: 480, h: 240 });
  })();
  const remainders = (() => {
    let inner = text(240, 14, "five integers, four remainder boxes (mod 4)", label("fg-ta", "middle", 12));
    const boxes = [["0", ["8"]], ["1", ["21"]], ["2", ["14", "30"]], ["3", ["3"]]];
    boxes.forEach(([r, items], i) => {
      const x = 30 + i * 108;
      inner += rect(x, 40, 90, 80, i === 2 ? "fg-fill-b" : "fg-fill-a", 6) + text(x + 45, 36, "remainder " + r, label("fg-t", "middle", 11));
      items.forEach((v, j) => { inner += circle(x + 25 + j * 40, 82, 16, "fg-fill-c") + text(x + 25 + j * 40, 87, v, label("fg-t", "middle", 12)); });
    });
    inner += text(240, 150, "14 and 30 share a box: 30 - 14 = 16 is a multiple of 4", label("fg-tb", "middle", 12));
    return FG.svg(inner, "Four boxes labeled by remainders 0, 1, 2 and 3 when divided by 4 holding the five numbers 8, 21, 14, 30 and 3; the numbers 14 and 30 share the remainder 2 box so their difference is a multiple of 4", { w: 480, h: 166 });
  })();
  FIGURES["pigeonhole-principle-generalized-applications-remainders"] = [
    { section: "Key ideas", caption: "Four unit squares and five points: two points must share a square.", svg: square },
    { section: "Worked examples", caption: "Five integers, four remainders: two numbers must share a box.", svg: remainders },
  ];

  // ---- Euclid: the algorithm as a table; clock arithmetic. ----
  const euclid = (() => {
    let inner = text(240, 14, "Euclidean algorithm for gcd(252, 198)", label("fg-ta", "middle", 13));
    const rows = ["252 = 1 x 198 + 54", "198 = 3 x 54 + 36", "54 = 1 x 36 + 18", "36 = 2 x 18 + 0"];
    rows.forEach((r, i) => { inner += rect(30, 28 + i * 32, 200, 26, i === 3 ? "fg-fill-c" : "fg-fill-a", 4) + text(130, 46 + i * 32, r, label("fg-t", "middle", 13)); });
    inner += arrow(235, 42, 235, 138, "fg-b") + text(250, 92, "next pair", label("fg-tb", "start", 11));
    inner += text(380, 56, "gcd = 18", label("fg-tc", "middle", 16)) + text(380, 84, "lcm = 252 x 198 / 18 = 2772", label("fg-t", "middle", 11)) + text(380, 108, "back-substitute:", label("fg-tm", "middle", 11)) + text(380, 126, "18 = 4 x 252 - 5 x 198", label("fg-tb", "middle", 12));
    return FG.svg(inner, "The four lines of the Euclidean algorithm for 252 and 198 ending with remainder 0, giving gcd 18, least common multiple 2772 and the Bezout relation 18 equals 4 times 252 minus 5 times 198", { w: 480, h: 164 });
  })();
  const clock = (() => {
    const cx = 130; const cy = 98; const r = 66;
    let inner = text(240, 14, "clock arithmetic: 17 is the same as 2 (mod 5)", label("fg-ta", "middle", 12));
    inner += circle(cx, cy, r, "fg-axis");
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
      const x = cx + r * Math.cos(a); const y = cy + r * Math.sin(a);
      inner += circle(x, y, 13, k === 2 ? "fg-fill-b" : "fg-fill-a") + text(x, y + 4, String(k), label("fg-t", "middle", 12));
    }
    inner += text(cx, cy + 4, "mod 5", label("fg-tm", "middle", 12));
    inner += text(350, 54, "17 = 3 x 5 + 2", label("fg-t", "middle", 12)) + text(350, 76, "so 17 mod 5 = 2", label("fg-tb", "middle", 12)) + text(350, 104, "7 x 15 = 105 = 4 x 26 + 1", label("fg-t", "middle", 11)) + text(350, 124, "so 7 inverse is 15 (mod 26)", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A clock face with the five residues 0 to 4 for arithmetic modulo 5, with 17 landing on residue 2, and a note that 7 times 15 is 105 which leaves remainder 1 when divided by 26", { w: 480, h: 176 });
  })();
  FIGURES["divisibility-gcd-euclidean-algorithm-bezout-modular-arithmetic"] = [
    { section: "Key ideas", caption: "Each line replaces the pair by the divisor and the remainder.", svg: euclid },
    { section: "Worked examples", caption: "Remainders wrap around like the positions on a clock.", svg: clock },
  ];

  // ---- AM-GM: the semicircle; minimum of x + 4/x. ----
  const semi = (() => {
    const ox = 40; const oy = 130; const a = 60; const b = 160;
    const R = (a + b) / 2; const cx = ox + R;
    const h = Math.sqrt(a * b);
    let inner = text(240, 14, "AM-GM: the chord sqrt(ab) never exceeds the radius (a+b)/2", label("fg-ta", "middle", 12));
    inner += `<path d="M ${ox},${oy} A ${R},${R} 0 0,1 ${ox + a + b},${oy}" class="fg-a"/>` + line(ox, oy, ox + a + b, oy, "fg-axis");
    inner += line(ox + a, oy, ox + a, oy - h, "fg-b") + line(cx, oy, cx, oy - R, "fg-c", true) + line(cx, oy, ox + a, oy - h, "fg-ink", true);
    inner += text(ox + a / 2, oy + 16, "a", label("fg-tb", "middle", 12)) + text(ox + a + b / 2, oy + 16, "b", label("fg-tb", "middle", 12));
    inner += text(ox + a - 6, oy - h / 2, "sqrt(ab)", label("fg-tb", "end", 11)) + text(cx + 6, oy - R / 2, "(a+b)/2", label("fg-tc", "start", 11));
    inner += text(360, 70, "a = 60, b = 160", label("fg-t", "middle", 11)) + text(360, 92, "sqrt(ab) = 97.98", label("fg-tb", "middle", 12)) + text(360, 114, "(a+b)/2 = 110", label("fg-tc", "middle", 12)) + text(360, 138, "equal only when a = b", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A semicircle with diameter split into segments a and b; the perpendicular chord at the split has length square root of ab and is shorter than the radius, which equals the arithmetic mean of a and b", { w: 480, h: 170 });
  })();
  const minfig = (() => {
    const ox = 50; const oy = 150; const sx = 36; const sy = 20;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "y = x + 4/x for x > 0 has minimum 4 at x = 2", label("fg-ta", "middle", 12));
    inner += arrow(ox - 8, oy, ox + 230, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 125, "fg-axis");
    inner += FG.path(curve((x) => x + 4 / x, 0.7, 5.2, P), "fg-a") + line(...P(0, 4), ...P(2, 4), "fg-ink", true) + line(...P(2, 0), ...P(2, 4), "fg-ink", true);
    inner += circle(...P(2, 4), 5, "fg-fill-c") + text(...P(2.2, 3.3), "minimum 4", label("fg-tc", "start", 11)) + text(...P(2, -0.7), "2", label("fg-t", "middle", 11));
    inner += text(400, 60, "x + 4/x >= 2 sqrt(4) = 4", label("fg-t", "middle", 12)) + text(400, 84, "equality when x = 4/x", label("fg-tb", "middle", 12)) + text(400, 108, "x = 1 or 4 gives 5", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Graph of y equals x plus 4 over x for positive x with its minimum value 4 at x equals 2, which is the equality case of the AM-GM inequality", { w: 480, h: 176 });
  })();
  FIGURES["am-gm-inequality-optimization-cauchy-schwarz-contest-inequalities"] = [
    { section: "Key ideas", caption: "The semicircle picture: the geometric mean is the half-chord, the arithmetic mean is the radius.", svg: semi },
    { section: "Worked examples", caption: "The minimum of x + 4/x is exactly the AM-GM bound 4, reached at x = 2.", svg: minfig },
  ];

  // ---- Bases: place values; repeated division. ----
  const place = (() => {
    let inner = text(240, 14, "1011 in base 2 is 11 in base 10", label("fg-ta", "middle", 13));
    const vals = [8, 4, 2, 1]; const digs = [1, 0, 1, 1];
    vals.forEach((v, i) => {
      const x = 40 + i * 70;
      inner += rect(x, 40, 60, 44, digs[i] ? "fg-fill-a" : "fg-fill-b", 6) + text(x + 30, 70, String(digs[i]), label("fg-t", "middle", 20)) + text(x + 30, 36, String(v), label("fg-tm", "middle", 12)) + text(x + 30, 102, digs[i] ? String(v) : "0", label("fg-ta", "middle", 12));
    });
    inner += text(150, 130, "8 + 0 + 2 + 1 = 11", label("fg-tc", "middle", 14));
    inner += text(390, 54, "each place is worth", label("fg-t", "middle", 12)) + text(390, 74, "twice the one to its right", label("fg-t", "middle", 12)) + text(390, 104, "FF (hex) = 255", label("fg-tb", "middle", 12)) + text(390, 124, "8 bits: 256 values", label("fg-tb", "middle", 12));
    return FG.svg(inner, "Four place-value boxes for the binary number 1011 with values 8, 4, 2 and 1 and digits 1, 0, 1, 1 adding to 11", { w: 480, h: 146 });
  })();
  const division = (() => {
    let inner = text(240, 14, "100 to binary by repeated division by 2", label("fg-ta", "middle", 13));
    const rows = [[100, 50, 0], [50, 25, 0], [25, 12, 1], [12, 6, 0], [6, 3, 0], [3, 1, 1], [1, 0, 1]];
    rows.forEach((r, i) => { inner += text(40, 36 + i * 17, `${r[0]} = 2 x ${r[1]} + ${r[2]}`, label("fg-t", "start", 12)); inner += rect(190, 24 + i * 17, 22, 15, "fg-fill-b", 3) + text(201, 36 + i * 17, String(r[2]), label("fg-t", "middle", 12)); });
    inner += arrow(235, 140, 235, 36, "fg-c") + text(250, 90, "read upward", label("fg-tc", "start", 11));
    inner += text(390, 66, "1100100", label("fg-ta", "middle", 20)) + text(390, 92, "= 64 + 32 + 4 = 100", label("fg-t", "middle", 12)) + text(390, 114, "octal 144, hex 64", label("fg-tb", "middle", 12));
    return FG.svg(inner, "Seven lines of repeated division of 100 by 2 with remainders 0,0,1,0,0,1,1, read from bottom to top to give 1100100 in binary", { w: 480, h: 158 });
  })();
  FIGURES["binary-and-number-bases-conversion-arithmetic-hexadecimal"] = [
    { section: "Key ideas", caption: "Place value in base 2: each position is worth twice the one to its right.", svg: place },
    { section: "Worked examples", caption: "Repeated division by 2: the remainders, read upward, are the binary digits.", svg: division },
  ];
})();
