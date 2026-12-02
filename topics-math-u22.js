// Built-in topics (Mathematics, undergraduate, Discrete mathematics, part 2): combinatorial identities; Boolean algebra.
(() => {
  const { text, line, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "combinatorial-identities-pascal-vandermonde-double-counting-catalan-numbers",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Combinatorial Identities: Pascal, Vandermonde, Double Counting and Catalan Numbers",
      keywords: ["combinatorial identities", "pascal's rule proof", "pascals rule proof", "vandermonde's identity", "vandermonde identity", "pascals identity", "vandermondes identity", "hockey stick identity", "double counting proof", "combinatorial proof of an identity", "sum of binomial coefficients is 2 to the n", "sum of squares of binomial coefficients", "multinomial coefficients", "stars and bars", "committee chair identity", "catalan numbers and lattice paths"],
      intro: [
        "Binomial coefficients $\\binom nk$, the number of ways to choose $k$ items from $n$, satisfy dozens of beautiful identities. Each can be proved by algebra, but the most illuminating proofs are **combinatorial**: count the same set of objects in two different ways, and the two answers must be equal.",
        "This **double counting** technique turns identities into stories (committees, subsets, lattice paths) and often makes a long calculation unnecessary. It is also the right way to discover which identity is true.",
        "This guide covers Pascal's rule, the row sums, Vandermonde's identity, the hockey stick identity, multinomial coefficients, stars and bars, and the Catalan numbers.",
      ],
      key: [
        "**Pascal's rule.** $\\binom nk=\\binom{n-1}{k-1}+\\binom{n-1}k$. Choose $k$ people from $n$ and single out one person: either that person is in the committee ($\\binom{n-1}{k-1}$ ways) or not ($\\binom{n-1}k$). For example $\\binom62=15=5+10$.",
        "**Row sums.** $\\sum_k\\binom nk=2^n$ (every subset of an $n$-set has some size), and for $n\\ge1$ the alternating sum $\\sum(-1)^k\\binom nk=0$. Row $5$: $1,5,10,10,5,1$ adds to $32$.",
        "**Committee-chair.** $k\\binom nk=n\\binom{n-1}{k-1}$ (choose a committee and a chair, or the chair first), so $\\sum_kk\\binom nk=n2^{n-1}$. For $n=5$: $0+5+20+30+20+5=80=5\\cdot16$.",
        "**Vandermonde's identity.** $\\sum_k\\binom mk\\binom n{r-k}=\\binom{m+n}r$. Choosing $3$ people from $3$ men and $4$ women: $\\binom30\\binom43+\\binom31\\binom42+\\binom32\\binom41+\\binom33\\binom40=4+18+12+1=35=\\binom73$.",
        "**Sum of squares.** $\\sum_k\\binom nk^2=\\binom{2n}n$ (Vandermonde with $m=n=r$). For $n=4$: $1+16+36+16+1=70=\\binom84$.",
        "**Hockey stick.** $\\sum_{i=k}^n\\binom ik=\\binom{n+1}{k+1}$. For $k=2$, $n=6$: $1+3+6+10+15=35=\\binom73$.",
        "**Multinomial coefficients.** The number of arrangements of $n$ objects with $k_1,\\ldots,k_m$ of each kind is $\\frac{n!}{k_1!\\cdots k_m!}$: $\\frac{5!}{2!2!1!}=30$, and the letters of MISSISSIPPI can be arranged in $\\frac{11!}{1!4!4!2!}=34650$ ways.",
        "**Stars and bars.** The number of nonnegative integer solutions of $x_1+\\cdots+x_k=n$ is $\\binom{n+k-1}{k-1}$, and positive solutions $\\binom{n-1}{k-1}$. For $n=10$, $k=3$: $66$ and $36$.",
        "**Catalan numbers.** $C_n=\\frac1{n+1}\\binom{2n}n$ counts lattice paths from $(0,0)$ to $(n,n)$ that never go above the diagonal, as well as balanced bracket strings and binary trees: $1,1,2,5,14,42,\\ldots$.",
      ],
      theory: [
        "**Two kinds of proof.** An algebraic proof manipulates factorials. A combinatorial proof describes a set in two ways. Pascal's rule algebraically: $\\frac{(n-1)!}{(k-1)!(n-k)!}+\\frac{(n-1)!}{k!(n-k-1)!}=\\frac{(n-1)!}{k!(n-k)!}(k+(n-k))=\\binom nk$. The committee argument reaches the same result with no calculation.",
        "**The binomial theorem gives the row sums.** $(x+y)^n=\\sum\\binom nkx^ky^{n-k}$; putting $x=y=1$ gives $2^n$ and $x=1$, $y=-1$ gives $0$ for $n\\ge1$.",
        "**Vandermonde via generating functions.** $(1+x)^m(1+x)^n=(1+x)^{m+n}$, and comparing the coefficients of $x^r$ gives the identity. The combinatorial proof splits a committee into its men and women.",
        "**Catalan by reflection.** Lattice paths from $(0,0)$ to $(n,n)$ number $\\binom{2n}n$. A path that crosses above the diagonal touches the line $y=x+1$; reflecting its start up to that point gives a bijection with paths ending at $(n-1,n+1)$, of which there are $\\binom{2n}{n+1}$. So $C_n=\\binom{2n}n-\\binom{2n}{n+1}=\\frac1{n+1}\\binom{2n}n$.",
      ],
      proofs: [
        "**Pascal check.** $\\binom62=15$, $\\binom51=5$, $\\binom52=10$, and $5+10=15$.",
        "**Committee-chair.** $\\sum_{k}k\\binom5k=0\\cdot1+1\\cdot5+2\\cdot10+3\\cdot10+4\\cdot5+5\\cdot1=80$, and $n2^{n-1}=5\\cdot16=80$. Story: pick a chair first ($5$ ways), then any subset of the other four ($16$ ways) to join.",
        "**Vandermonde.** Splitting a $3$-person committee from $3$ men and $4$ women by the number of men: $0$ men gives $\\binom43=4$, $1$ man gives $3\\cdot6=18$, $2$ men gives $3\\cdot4=12$, $3$ men gives $1$. The total $35=\\binom73$.",
        "**Sum of squares.** $\\binom4k^2$ for $k=0,\\ldots,4$ is $1,16,36,16,1$, total $70=\\binom84$. Story: choose $4$ from $8$ people split into two groups of $4$, by how many come from the first group; since $\\binom4k=\\binom4{4-k}$, the product is a square.",
        "**Hockey stick.** $\\sum_{i=2}^6\\binom i2=1+3+6+10+15=35=\\binom73$. Apply Pascal's rule repeatedly: $\\binom{7}3=\\binom62+\\binom63=\\binom62+\\binom52+\\binom53=\\cdots$.",
        "**Catalan.** For $n=4$: $\\binom84-\\binom85=70-56=14=\\frac15\\cdot70$. For $n=3$: $\\binom63-\\binom64=20-15=5$.",
      ],
      example: [
        "**Card hands.** The number of $5$-card poker hands is $\\binom{52}5=2{,}598{,}960$. A full house has $13\\binom43\\cdot12\\binom42=3744$ hands, a probability of about $0.00144$.",
        "**Lotteries.** A lottery that picks $6$ numbers from $49$ has $\\binom{49}6=13{,}983{,}816$ equally likely outcomes.",
        "**Computing.** Balanced bracket strings, the shapes of binary trees, and ways to triangulate a polygon are all counted by Catalan numbers; a hexagon has $C_4=14$ triangulations.",
      ],
      mistakes: [
        "Confusing combinations $\\binom nk$ (order does not matter) with permutations $\\frac{n!}{(n-k)!}$ (order matters).",
        "Using $\\binom{n+k}{k}$ in stars and bars; with $k$ variables the formula has $k-1$ bars: $\\binom{n+k-1}{k-1}$.",
        "Counting a set twice in a double counting argument and forgetting to divide out the overcount.",
        "Applying Vandermonde without keeping the two groups disjoint.",
        "Forgetting the base cases or boundary terms: $\\binom n0=\\binom nn=1$ and $\\binom nk=0$ for $k>n$.",
      ],
      formulas: [
        "$\\binom nk=\\binom{n-1}{k-1}+\\binom{n-1}k$",
        "$\\sum\\binom nk=2^n,\\quad\\sum k\\binom nk=n2^{n-1}$",
        "$\\sum_k\\binom mk\\binom n{r-k}=\\binom{m+n}r$",
        "$\\binom{n+k-1}{k-1}$ stars and bars; $\\frac{n!}{k_1!\\cdots k_m!}$ multinomial",
        "$C_n=\\frac1{n+1}\\binom{2n}n$",
      ],
      deep: {
        intro: [
          "**The multinomial theorem.** $(x_1+\\cdots+x_m)^n=\\sum\\frac{n!}{k_1!\\cdots k_m!}x_1^{k_1}\\cdots x_m^{k_m}$, summed over $k_1+\\cdots+k_m=n$. Setting every $x_i=1$ shows the multinomial coefficients add up to $m^n$.",
          "**Many faces of Catalan.** $C_n$ counts balanced bracket strings of $n$ pairs, binary trees with $n$ nodes, triangulations of an $(n+2)$-gon, and paths that stay on one side of the diagonal. $C_4=14$ for each: for example, a hexagon has $14$ triangulations.",
          "**The ballot problem.** If candidate A gets $a$ votes and B gets $b<a$, the probability that A is strictly ahead throughout the count is $\\frac{a-b}{a+b}$. With $a=3$, $b=2$ that is $\\frac15$.",
        ],
        key: [
          "**Multinomial theorem** gives the sums $m^n$.",
          "**Catalan numbers** count many structures.",
          "**Ballot problem:** $\\frac{a-b}{a+b}$.",
        ],
        example: [
          "**Trinomial.** $(1+1+1)^4=81$ is the sum of the multinomial coefficients for $n=4$.",
          "**Brackets.** For $n=3$ the $5$ balanced strings are $((())),(()()),(())(),()(()),()()()$.",
          "**Votes.** In a $3$-to-$2$ election, A leads throughout with probability $\\frac15$.",
        ],
        mistakes: [
          "Forgetting that the multinomial coefficients depend on the whole composition.",
          "Mixing the polygon size $n+2$ with $n$ for the Catalan index.",
          "Using $\\frac{a+b}{a-b}$ for the ballot probability.",
        ],
        formulas: [
          "$\\sum\\frac{n!}{k_1!\\cdots k_m!}=m^n$",
          "triangulations of an $(n+2)$-gon: $C_n$",
          "ballot: $\\frac{a-b}{a+b}$",
        ],
      },
      quiz: [
        mc("Basics", "$\\binom52$ equals", "$10$", ["$20$", "$5$", "$25$"], "$\\frac{5\\cdot4}{2}$."),
        mc("Basics", "The sum of the entries of row $n$ of Pascal's triangle is", "$2^n$", ["$n^2$", "$n!$", "$2n$"], "The number of subsets."),
        mc("Key ideas", "Pascal's rule says $\\binom nk=$", "$\\binom{n-1}{k-1}+\\binom{n-1}k$", ["$\\binom{n-1}{k}-\\binom{n-1}{k-1}$", "$\\binom{n}{k-1}+\\binom{n}{k+1}$", "$\\binom{n-1}{k-1}\\binom{n-1}k$"], "The special person is in or out."),
        mc("Key ideas", "Vandermonde's identity states $\\sum_k\\binom mk\\binom n{r-k}=$", "$\\binom{m+n}r$", ["$\\binom{mn}r$", "$\\binom mr+\\binom nr$", "$\\binom{m+n}{2r}$"], "Split by how many come from the first group."),
        mc("Worked examples", "The number of ways to arrange the letters of MISSISSIPPI is", "$34650$", ["$39916800$", "$11\\cdot10\\cdot9$", "$5040$"], "$\\frac{11!}{4!4!2!}$."),
        mc("Worked examples", "Positive integer solutions of $x_1+x_2+x_3=10$ number", "$36$", ["$66$", "$120$", "$30$"], "$\\binom92$."),
        mc("Worked examples", "$\\sum_{k=0}^4\\binom4k^2$ equals", "$70$", ["$16$", "$64$", "$256$"], "$\\binom84$.", true),
        mc("Theory and proofs", "A combinatorial proof of an identity", "counts one set in two different ways", ["manipulates factorials only", "uses induction only", "graphs both sides"], "Double counting."),
        mc("Theory and proofs", "The alternating sum $\\sum(-1)^k\\binom nk$ is $0$ for $n\\ge1$ because", "$(1-1)^n=0$", ["$\\binom nk=0$", "the terms are all equal", "$2^n$ is even"], "The binomial theorem with $x=1$, $y=-1$."),
        mc("Theory and proofs", "The Catalan number $C_n$ equals", "$\\frac1{n+1}\\binom{2n}n$", ["$\\binom{2n}n$", "$\\frac1n\\binom{2n}{n}$", "$2^n$"], "Reflection principle.", true),
        mc("Common mistakes", "In stars and bars with $k$ variables you use", "$k-1$ bars", ["$k$ bars", "$k+1$ bars", "$n$ bars"], "$\\binom{n+k-1}{k-1}$."),
        mc("Common mistakes", "Combinations $\\binom nk$ differ from permutations because", "order does not matter", ["order matters", "repetition is allowed", "they count different sizes"], "$\\binom nk=\\frac{n!}{k!(n-k)!}$."),
        mc("Common mistakes", "In a double counting argument, if each object is counted $c$ times you must", "divide the total by $c$", ["multiply by $c$", "add $c$", "ignore it"], "Correct the overcount.", true),
        mc("Quick reference", "$C_4$, the fourth Catalan number, is", "$14$", ["$5$", "$42$", "$10$"], "$1,1,2,5,14$."),
        mc("Quick reference", "$\\sum_{i=2}^6\\binom i2$ equals", "$\\binom73=35$", ["$\\binom72=21$", "$\\binom63=20$", "$\\binom83$"], "Hockey stick."),
      ],
    },
    {
      id: "boolean-algebra-laws-normal-forms-karnaugh-maps-nand-universality",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Boolean Algebra: Laws, Normal Forms, Karnaugh Maps and NAND Universality",
      keywords: ["boolean algebra laws and simplification", "boolean identities absorption consensus", "disjunctive normal form and conjunctive normal form", "minterms and maxterms", "karnaugh map simplification", "k map", "boolean algebra laws", "consensus theorem", "cnf", "nand gate is universal", "number of boolean functions of n variables", "majority function boolean expression", "full adder boolean expressions", "duality principle in boolean algebra", "sum of products form", "xor as a boolean expression"],
      intro: [
        "**Boolean algebra** is the algebra of two values, $0$ (false) and $1$ (true), with the operations AND, OR and NOT. It is the mathematics of logic and of every digital circuit: a processor is an enormous Boolean expression.",
        "Its laws look like ordinary algebra but with surprises: $1+1=1$ and each of AND and OR distributes over the other. Using the laws, a complicated expression can be simplified to a cheaper circuit with the same behaviour.",
        "This guide lists the laws, shows how to get a normal form from a truth table, simplifies with algebra and Karnaugh maps, and proves that NAND gates alone can build everything.",
      ],
      key: [
        "**The operations.** AND $a\\cdot b$ (written $ab$), OR $a+b$, NOT $\\bar a$. Note that $1+1=1$, since OR means 'at least one'.",
        "**The laws.** Identity ($a+0=a$, $a\\cdot1=a$), null ($a+1=1$, $a\\cdot0=0$), idempotent ($a+a=a$), complement ($a+\\bar a=1$, $a\\bar a=0$), double negation, commutativity, associativity, **both** distributive laws ($a(b+c)=ab+ac$ and $a+bc=(a+b)(a+c)$), absorption ($a+ab=a$, $a(a+b)=a$) and De Morgan ($\\overline{ab}=\\bar a+\\bar b$, $\\overline{a+b}=\\bar a\\bar b$).",
        "**Duality.** Swapping $+$ with $\\cdot$ and $0$ with $1$ in a true identity gives another true identity.",
        "**Simplification.** $ab+a\\bar b=a(b+\\bar b)=a$. The consensus theorem: $ab+\\bar ac+bc=ab+\\bar ac$.",
        "**Normal forms.** From a truth table, the disjunctive normal form (DNF) is the OR of the minterms (AND of all variables, complemented as needed) for the rows where the function is $1$. The conjunctive normal form (CNF) is the AND of maxterms for the rows where it is $0$.",
        "**Counting functions.** There are $2^{2^n}$ Boolean functions of $n$ variables: $4,16,256,65536$ for $n=1,2,3,4$.",
        "**Karnaugh maps.** Arrange the truth table so neighbouring cells differ in one variable (Gray code order $00,01,11,10$). Circle rectangles of $1$s whose sizes are powers of $2$; each rectangle gives a product of the variables that stay constant on it.",
        "**NAND is universal.** $\\bar a=\\text{NAND}(a,a)$, $ab=\\text{NAND}(\\text{NAND}(a,b),\\text{NAND}(a,b))$ and $a+b=\\text{NAND}(\\text{NAND}(a,a),\\text{NAND}(b,b))$. So any Boolean function can be built from NAND gates alone (and likewise from NOR).",
        "**Majority and the full adder.** The majority function (true when at least two of $a,b,c$ are true) is $ab+ac+bc$. A full adder, which adds three bits, has sum $a\\oplus b\\oplus c$ and carry $ab+ac+bc$.",
      ],
      theory: [
        "**Truth tables decide equality.** Two expressions in $n$ variables are equal exactly when they agree on all $2^n$ rows, so any proposed identity can be checked mechanically. Algebra is a shortcut that avoids the table and works for symbolic manipulation.",
        "**Why a DNF always exists.** For each row where the function is $1$, the minterm of that row is $1$ on that row only. Taking the OR of these minterms gives the function exactly. The DNF can be large: for the parity of $n$ variables it has $2^{n-1}$ minterms.",
        "**Where the laws come from.** Subsets of a set with union, intersection and complement obey the same laws, so Boolean algebra is the algebra of sets with a single point. Every finite Boolean algebra is the algebra of all subsets of some finite set, so it has $2^n$ elements.",
        "**Why Karnaugh maps work.** Two adjacent cells differ in exactly one variable $x$, so their minterms combine as $x\\cdot t+\\bar x\\cdot t=t$, removing $x$. A group of $2^k$ cells removes $k$ variables. Gray code order keeps all such neighbours adjacent.",
      ],
      proofs: [
        "**Absorption.** $a+ab=a\\cdot1+a\\cdot b=a(1+b)=a\\cdot1=a$.",
        "**Consensus.** $bc=bc(a+\\bar a)=abc+\\bar abc$. The first term is absorbed by $ab$ and the second by $\\bar ac$, so adding $bc$ changes nothing: $ab+\\bar ac+bc=ab+\\bar ac$.",
        "**De Morgan by truth table.** For $(a,b)=(0,0),(0,1),(1,0),(1,1)$, $\\overline{ab}$ is $1,1,1,0$ and $\\bar a+\\bar b$ is $1,1,1,0$: they agree on every row.",
        "**Majority.** The DNF has four minterms: $\\bar abc+a\\bar bc+ab\\bar c+abc$. Using idempotence to use $abc$ three times, $\\bar abc+abc=bc$, $a\\bar bc+abc=ac$ and $ab\\bar c+abc=ab$, so the function is $ab+ac+bc$.",
        "**NAND constructions.** NAND$(a,a)=\\overline{aa}=\\bar a$. NAND$(a,b)$ followed by a NOT gives $ab$. And NAND$(\\bar a,\\bar b)=\\overline{\\bar a\\bar b}=a+b$ by De Morgan. All three checked on all four inputs.",
        "**The full adder.** For $(a,b,c)=(0,0,0),(0,0,1),(0,1,0),(0,1,1),(1,0,0),(1,0,1),(1,1,0),(1,1,1)$ the sum bit is $0,1,1,0,1,0,0,1$ and the carry bit is $0,0,0,1,0,1,1,1$. For $1+1+1=3=11_2$: sum $1$, carry $1$.",
      ],
      example: [
        "**Digital circuits.** A chip is built from gates; simplifying an expression removes gates, saving area, power and time. Adders, multiplexers and memory cells are all Boolean expressions.",
        "**Search and queries.** A web or database query with AND, OR and NOT is a Boolean expression; rewriting it into DNF or simplifying it can speed up evaluation.",
        "**Software conditions.** An `if` condition with many clauses can often be simplified with De Morgan's laws and absorption, and a rule engine may convert conditions to CNF or DNF.",
      ],
      mistakes: [
        "Using numerical addition: in Boolean algebra $1+1=1$, not $2$.",
        "Misapplying De Morgan: $\\overline{ab}=\\bar a+\\bar b$, not $\\bar a\\bar b$.",
        "Forgetting the second distributive law $a+bc=(a+b)(a+c)$, which has no analogue in ordinary algebra.",
        "On a Karnaugh map, grouping cells in sizes that are not powers of $2$, or ordering rows and columns in plain binary instead of Gray code.",
        "Assuming the simplest form is unique; different groupings can give equally small expressions.",
      ],
      formulas: [
        "$\\overline{ab}=\\bar a+\\bar b,\\quad\\overline{a+b}=\\bar a\\bar b$",
        "$a+ab=a,\\quad ab+a\\bar b=a$",
        "$a+bc=(a+b)(a+c)$",
        "number of functions of $n$ variables: $2^{2^n}$",
        "NAND: $\\bar a=\\text{NAND}(a,a)$; $\\text{maj}=ab+ac+bc$",
      ],
      deep: {
        intro: [
          "**Boolean algebras and sets.** Every finite Boolean algebra has $2^n$ elements and is isomorphic to the subsets of an $n$-element set of 'atoms'. The subsets of $\\{1,2,3\\}$ form a Boolean algebra with $8$ elements, union as OR, intersection as AND and complement as NOT.",
          "**Satisfiability.** Deciding whether a Boolean formula in CNF can be made true (SAT) is the first problem proved NP-complete. Restricting every clause to two literals (2-SAT) is solvable in linear time, which shows how sharp the boundary is.",
          "**Systematic minimization.** Karnaugh maps work for up to about $4$ variables. The Quine-McCluskey method finds all prime implicants for any number of variables, and modern tools use heuristics (Espresso, BDDs) for large circuits.",
        ],
        key: [
          "**Finite Boolean algebras** are power sets, of size $2^n$.",
          "**SAT** is NP-complete; 2-SAT is easy.",
          "**Quine-McCluskey** generalizes Karnaugh maps.",
        ],
        example: [
          "**Atoms.** The atoms of the subset algebra on $\\{1,2,3\\}$ are the three singletons.",
          "**2-SAT.** $(a+b)(\\bar a+c)(\\bar b+\\bar c)$ is a 2-SAT instance, solved by following implications.",
          "**Prime implicants.** For majority they are $ab$, $ac$ and $bc$.",
        ],
        mistakes: [
          "Expecting a Boolean algebra to have a number of elements other than a power of $2$ (in the finite case).",
          "Assuming SAT is easy for all clause sizes.",
          "Treating a Karnaugh map as practical for $10$ variables.",
        ],
        formulas: [
          "finite Boolean algebra $\\cong\\mathcal P(\\text{atoms})$, size $2^n$",
          "2-SAT in linear time; 3-SAT NP-complete",
          "prime implicants of majority: $ab,ac,bc$",
        ],
      },
      quiz: [
        mc("Basics", "In Boolean algebra, $1+1$ equals", "$1$", ["$2$", "$0$", "$10$"], "OR means at least one."),
        mc("Basics", "De Morgan's law states $\\overline{ab}=$", "$\\bar a+\\bar b$", ["$\\bar a\\bar b$", "$\\overline{a+b}$", "$a+b$"], "Negating an AND gives an OR of negations."),
        mc("Key ideas", "The absorption law says $a+ab=$", "$a$", ["$b$", "$a+b$", "$ab$"], "$a(1+b)=a$."),
        mc("Key ideas", "The number of Boolean functions of $3$ variables is", "$256$", ["$8$", "$64$", "$65536$"], "$2^{2^3}$."),
        mc("Worked examples", "$ab+a\\bar b$ simplifies to", "$a$", ["$b$", "$ab$", "$1$"], "$a(b+\\bar b)$."),
        mc("Worked examples", "The majority function of $a,b,c$ equals", "$ab+ac+bc$", ["$abc$", "$a+b+c$", "$a\\oplus b\\oplus c$"], "True when at least two inputs are true."),
        mc("Worked examples", "In a full adder with inputs $1,1,1$, the sum and carry bits are", "$1$ and $1$", ["$0$ and $1$", "$1$ and $0$", "$0$ and $0$"], "$1+1+1=11_2$.", true),
        mc("Theory and proofs", "A DNF is built from", "the minterms of the rows where the function is $1$", ["the maxterms where it is $0$", "the rows where it is undefined", "random rows"], "Each minterm is $1$ on exactly one row."),
        mc("Theory and proofs", "A Karnaugh map orders its columns $00,01,11,10$ so that", "neighbouring cells differ in one variable", ["numbers appear in binary order", "all cells are different", "the map is symmetric"], "Gray code."),
        mc("Theory and proofs", "NAND is universal because", "NOT, AND and OR can all be built from NAND gates", ["it is the cheapest gate", "it outputs $1$ always", "it is symmetric"], "$\\bar a=\\text{NAND}(a,a)$, and so on.", true),
        mc("Common mistakes", "The second distributive law is", "$a+bc=(a+b)(a+c)$", ["$a+bc=ab+ac$", "$a+bc=abc$", "it does not exist"], "OR distributes over AND."),
        mc("Common mistakes", "On a Karnaugh map, a valid group has a size that is", "a power of $2$", ["any number", "a multiple of $3$", "always $4$"], "Each doubling removes one variable."),
        mc("Common mistakes", "The simplest Boolean expression for a function", "need not be unique", ["is always unique", "is always its DNF", "is always its CNF"], "Different groupings can tie.", true),
        mc("Quick reference", "The dual of $a+0=a$ is", "$a\\cdot1=a$", ["$a+1=a$", "$a\\cdot0=a$", "$a=a$"], "Swap $+$ with $\\cdot$ and $0$ with $1$."),
        mc("Quick reference", "$\\text{NAND}(a,a)$ equals", "$\\bar a$", ["$a$", "$1$", "$0$"], "$\\overline{aa}$."),
      ],
    },
  );

  // ---- Identities: Pascal's triangle; the Vandermonde split. ----
  const pascalTriangle = (() => {
    const rows = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1]];
    const cx = 170; const dx = 36; const y0 = 34; const dy = 24;
    let inner = text(240, 14, "Pascal's triangle: each entry is the sum of the two above", label("fg-ta", "middle", 12));
    rows.forEach((row, i) => {
      row.forEach((v, j) => {
        const x = cx + (j - i / 2) * dx; const hot = i === 5 && j === 2;
        if (hot) inner += circle(x, y0 + i * dy - 4, 12, "fg-fill-b");
        inner += text(x, y0 + i * dy, String(v), label(hot ? "fg-tb" : "fg-t", "middle", 13));
      });
      inner += text(cx + 110, y0 + i * dy, `= ${2 ** i}`, label("fg-tm", "start", 11));
    });
    inner += text(400, 60, "4 + 6 = 10", label("fg-tb", "middle", 13)) + text(400, 84, "row n adds to 2^n", label("fg-t", "middle", 12)) + text(400, 108, "row 5: 1 + 5 + 10", label("fg-t", "middle", 11)) + text(400, 124, "+ 10 + 5 + 1 = 32", label("fg-t", "middle", 11)) + text(400, 150, "C(5,2) = C(4,1) + C(4,2)", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The first six rows of Pascal's triangle, 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; 1 5 10 10 5 1, with the entry 10 in the last row highlighted as 4 plus 6 from the row above, and each row sum equal to 2 to the n", { w: 480, h: 176 });
  })();
  const vandermondeBars = (() => {
    const vals = [[0, 4], [1, 18], [2, 12], [3, 1]]; const x0 = 70; const dx = 70; const base = 138; const u = 5.4;
    let inner = text(240, 14, "a 3-person committee from 3 men and 4 women: 35 ways", label("fg-ta", "middle", 12));
    inner += line(40, base, 330, base, "fg-axis");
    vals.forEach(([k, v], i) => {
      inner += rect(x0 + i * dx - 20, base - v * u, 40, v * u, "fg-fill-a", 3) + text(x0 + i * dx, base - v * u - 6, String(v), label("fg-ta", "middle", 12));
      inner += text(x0 + i * dx, base + 14, `${k} men`, label("fg-tm", "middle", 10));
    });
    inner += text(398, 52, "C(3,k) C(4,3-k):", label("fg-t", "middle", 11)) + text(398, 74, "4 + 18 + 12 + 1", label("fg-t", "middle", 12)) + text(398, 98, "= 35 = C(7,3)", label("fg-tc", "middle", 13)) + text(398, 126, "split by the number", label("fg-tm", "middle", 10)) + text(398, 140, "of men chosen", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A bar chart of the ways to choose a 3-person committee from 3 men and 4 women, by the number of men: 0 men gives 4, 1 man gives 18, 2 men gives 12 and 3 men gives 1, totalling 35 which equals the binomial coefficient 7 choose 3, illustrating Vandermonde's identity", { w: 480, h: 176 });
  })();
  FIGURES["combinatorial-identities-pascal-vandermonde-double-counting-catalan-numbers"] = [
    { section: "Key ideas", caption: "Every entry is the sum of the two above it, and each row sums to a power of two.", svg: pascalTriangle },
    { section: "Worked examples", caption: "Counting the same committees by the number of men gives Vandermonde's identity.", svg: vandermondeBars },
  ];

  // ---- Boolean algebra: the Karnaugh map for majority; NAND constructions. ----
  const karnaugh = (() => {
    const x0 = 104; const y0 = 56; const cw = 50; const ch = 34;
    const grid = [[0, 0, 1, 0], [0, 1, 1, 1]]; const cols = ["00", "01", "11", "10"];
    let inner = text(240, 14, "Karnaugh map of majority(a, b, c)", label("fg-ta", "middle", 12));
    cols.forEach((c, j) => { inner += text(x0 + j * cw + cw / 2, y0 - 8, c, label("fg-tm", "middle", 11)); });
    inner += text(x0 - 12, y0 - 8, "a \\ bc", label("fg-tm", "end", 10));
    [0, 1].forEach((r) => { inner += text(x0 - 12, y0 + r * ch + ch / 2 + 4, String(r), label("fg-tm", "end", 11)); });
    grid.forEach((row, i) => row.forEach((v, j) => {
      inner += rect(x0 + j * cw, y0 + i * ch, cw, ch, v ? "fg-fill-a" : "fg-box", 0) + text(x0 + j * cw + cw / 2, y0 + i * ch + ch / 2 + 5, String(v), label(v ? "fg-ta" : "fg-tm", "middle", 14));
    }));
    inner += rect(x0 + 2 * cw + 3, y0 + 3, cw - 6, 2 * ch - 6, "fg-c", 8);
    inner += rect(x0 + 2 * cw + 8, y0 + ch + 3, 2 * cw - 14, ch - 6, "fg-b", 8);
    inner += rect(x0 + cw + 3, y0 + ch + 6, 2 * cw - 6, ch - 12, "fg-d", 8);
    inner += text(350, 62, "green group: bc", label("fg-tc", "start", 12)) + text(350, 84, "orange group: ab", label("fg-tb", "start", 12)) + text(350, 106, "purple group: ac", label("fg-td", "start", 12)) + text(350, 136, "maj = ab + ac + bc", label("fg-t", "start", 13));
    return FG.svg(inner, "A two by four Karnaugh map for the majority function with columns in Gray code order 00, 01, 11, 10 and rows a equal to 0 and 1; the four cells with value 1 are covered by three overlapping groups giving the terms b c, a b and a c, so the majority function is a b plus a c plus b c", { w: 480, h: 176 });
  })();
  const nandUniversal = (() => {
    let inner = text(240, 14, "NAND alone builds NOT, AND and OR", label("fg-ta", "middle", 12));
    const rows = [["NOT a", "NAND(a, a)", "fg-ta"], ["a AND b", "NAND(NAND(a,b), NAND(a,b))", "fg-tb"], ["a OR b", "NAND(NAND(a,a), NAND(b,b))", "fg-tc"]];
    rows.forEach(([l, r, c], i) => {
      const y = 36 + i * 38;
      inner += rect(20, y, 90, 28, "fg-fill-a", 5) + text(65, y + 19, l, label(c, "middle", 12)) + text(124, y + 19, "=", label("fg-t", "middle", 14)) + rect(138, y, 230, 28, "fg-fill-b", 5) + text(253, y + 19, r, label("fg-t", "middle", 11));
    });
    inner += text(240, 162, "2^(2^n) functions of n variables: 4, 16, 256, 65536", label("fg-tm", "middle", 11));
    inner += text(420, 70, "checked on", label("fg-tm", "middle", 10)) + text(420, 86, "all inputs", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Three rows showing how a NAND gate alone builds the basic gates: NOT a equals NAND of a and a; a AND b equals NAND of NAND of a and b with itself; a OR b equals NAND of NAND of a and a with NAND of b and b; below is the count of Boolean functions of n variables, 4, 16, 256 and 65536", { w: 480, h: 176 });
  })();
  FIGURES["boolean-algebra-laws-normal-forms-karnaugh-maps-nand-universality"] = [
    { section: "Key ideas", caption: "Three overlapping groups of ones give the three product terms of the majority function.", svg: karnaugh },
    { section: "Worked examples", caption: "One universal gate suffices: the other gates are built from NAND.", svg: nandUniversal },
  ];
})();
