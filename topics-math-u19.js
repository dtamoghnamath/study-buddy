// Built-in topics (Mathematics, undergraduate, Proofs and foundations, part 1): sets, relations and functions;
// cardinality and countability.
(() => {
  const { text, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "sets-relations-functions-injective-surjective-bijective-composition-inverse",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Sets, Relations and Functions: Operations, Counting and Injective, Surjective, Bijective Maps",
      keywords: ["set operations union intersection complement", "set theory", "set theory basics", "union and intersection of sets", "power set", "bijection", "de morgan's laws for sets", "de morgans laws for sets", "power set and its size", "cartesian product of sets", "injective surjective and bijective functions", "one to one and onto functions", "composition and inverse of functions on sets", "image and preimage of a set", "counting functions between finite sets", "relations as subsets of a cartesian product", "venn diagrams and inclusion exclusion", "russell's paradox", "russells paradox"],
      intro: [
        "A **set** is a collection of distinct objects, and nearly all of modern mathematics is written in the language of sets. Sets give a precise way to talk about collections of numbers, points or other sets, and to combine them with union, intersection and complement.",
        "A **relation** between sets $A$ and $B$ is a set of ordered pairs, and a **function** is a relation in which every input has exactly one output. The three properties a function can have, injective, surjective and bijective, say whether it merges inputs, misses targets, or does neither.",
        "This guide gives the basic set operations and identities, the counting rules for finite sets and functions, and the short proofs that you will reuse throughout a proof-based course.",
      ],
      key: [
        "**Operations.** $A\\cup B$ (in $A$ or $B$), $A\\cap B$ (in both), $A\\setminus B$ (in $A$ but not $B$), $A^c$ (not in $A$, inside a fixed universe). For $A=\\{1,2,3,4\\}$ and $B=\\{3,4,5\\}$: $A\\cup B=\\{1,2,3,4,5\\}$, $A\\cap B=\\{3,4\\}$, $A\\setminus B=\\{1,2\\}$.",
        "**Inclusion-exclusion.** $|A\\cup B|=|A|+|B|-|A\\cap B|$. For the example, $4+3-2=5$.",
        "**De Morgan's laws.** $(A\\cup B)^c=A^c\\cap B^c$ and $(A\\cap B)^c=A^c\\cup B^c$.",
        "**Power set and product.** $\\mathcal P(A)$ is the set of all subsets of $A$, and $|\\mathcal P(A)|=2^{|A|}$, so $\\mathcal P(\\{1,2,3,4\\})$ has $16$ elements. The Cartesian product $A\\times B$ is the set of ordered pairs $(a,b)$ with $|A\\times B|=|A||B|=12$ for the example.",
        "**Relations and functions.** A relation is any subset $R\\subseteq A\\times B$. A function $f:A\\to B$ is a relation such that each $a\\in A$ appears in exactly one pair $(a,b)$. $A$ is the domain, $B$ the codomain, and $f(A)\\subseteq B$ the range (image).",
        "**Injective, surjective, bijective.** $f$ is injective (one-to-one) if $f(a)=f(a')$ implies $a=a'$; surjective (onto) if every $b\\in B$ equals some $f(a)$; bijective if both, and then the inverse function $f^{-1}:B\\to A$ exists. The map $x\\mapsto x^2$ from $\\{-2,\\ldots,2\\}$ to $\\{0,1,2,3,4\\}$ is neither: $f(-2)=f(2)$, and $2$ and $3$ are never hit.",
        "**Counting functions.** For $|A|=m$, $|B|=n$ there are $n^m$ functions and $\\frac{n!}{(n-m)!}$ injective ones ($0$ if $m>n$). With $m=3$, $n=2$: $8$ functions, $0$ injective, $6$ surjective. With $m=n=3$: $27$ functions and $3!=6$ bijections.",
      ],
      theory: [
        "**Proving two sets are equal.** Show each is a subset of the other (double inclusion). For De Morgan: $x\\in(A\\cup B)^c$ means $x\\notin A$ and $x\\notin B$, which means $x\\in A^c\\cap B^c$. Each step is reversible, so both inclusions hold.",
        "**Why there are $2^n$ subsets.** To build a subset of an $n$-element set, decide independently for each element whether it is in or out: $2$ choices, $n$ times. Equivalently, subsets correspond to binary strings of length $n$ (the characteristic function).",
        "**Image and preimage.** $f(S)=\\{f(s):s\\in S\\}$ and $f^{-1}(T)=\\{a:f(a)\\in T\\}$. The preimage makes sense even when $f$ has no inverse function. In general $S\\subseteq f^{-1}(f(S))$ and $f(f^{-1}(T))\\subseteq T$, with equality when $f$ is injective, respectively surjective.",
        "**Russell's paradox.** If any property defined a set, then $R=\\{x:x\\notin x\\}$ would be a set, and $R\\in R$ would hold exactly when $R\\notin R$. This contradiction is why set theory restricts how sets may be formed (for example, only as subsets of an existing set).",
      ],
      proofs: [
        "**De Morgan.** $x\\in(A\\cap B)^c\\iff\\neg(x\\in A\\wedge x\\in B)\\iff x\\notin A\\vee x\\notin B\\iff x\\in A^c\\cup B^c$. The second law follows the same way.",
        "**Inclusion-exclusion.** In $|A|+|B|$ each element of $A\\cap B$ is counted twice, once in each set, so subtract $|A\\cap B|$ once. For $\\{1,2,3,4\\}$ and $\\{3,4,5\\}$, the elements $3,4$ are double counted: $7-2=5$.",
        "**$|\\mathcal P(A)|=2^n$ by induction.** For $A=\\varnothing$, $\\mathcal P(A)=\\{\\varnothing\\}$ has $1=2^0$ element. If $A$ has $n$ elements and $x\\notin A$, the subsets of $A\\cup\\{x\\}$ are the subsets of $A$ and those same subsets with $x$ added, so the count doubles to $2\\cdot2^n=2^{n+1}$.",
        "**Composition of injections.** Let $f:A\\to B$ and $g:B\\to C$ be injective. If $g(f(a))=g(f(a'))$, then $f(a)=f(a')$ because $g$ is injective, and $a=a'$ because $f$ is. So $g\\circ f$ is injective. The same pattern shows composition preserves surjectivity.",
        "**Counting maps.** There are $2^3=8$ functions from a $3$-element set to a $2$-element set. Two are constant, so $8-2=6$ are surjective, and none is injective by the pigeonhole principle. From a $3$-element set to itself, an injective map has $3$ choices for the first value, $2$ for the second and $1$ for the third: $6=3!$.",
        "**Preimages.** For $f(x)=x^2$ on $\\{-2,\\ldots,2\\}$: $f^{-1}(\\{4\\})=\\{-2,2\\}$ and $f^{-1}(\\{2\\})=\\varnothing$. Taking $S=\\{2\\}$ gives $f(S)=\\{4\\}$ and $f^{-1}(f(S))=\\{-2,2\\}\\supsetneq S$, so the inclusion $S\\subseteq f^{-1}(f(S))$ can be strict when $f$ is not injective.",
      ],
      example: [
        "**Databases.** A table is a relation, and a primary key makes a column determine the rest of the row, which is a function from keys to records. A join is a composition of relations.",
        "**Programming.** A hash map is a finite function from keys to values; a type signature $A\\to B$ names its domain and codomain; an injective hash would give a collision-free fingerprint.",
        "**Counting.** The number of ways to assign $5$ people to $3$ rooms is $3^5=243$ (functions), and the number of ways to line up $4$ of $6$ people is $\\frac{6!}{2!}=360$ (injections).",
      ],
      mistakes: [
        "Treating $A\\cup B$ and $A\\cap B$ as the same, or forgetting to specify the universe when taking complements.",
        "Writing $|A\\cup B|=|A|+|B|$ when the sets overlap.",
        "Calling a relation a function when some input has two outputs, or no output.",
        "Confusing codomain with range: the codomain is declared, the range is what is actually hit. Surjectivity is about the two being equal.",
        "Using $f^{-1}$ as if the inverse function exists. The preimage $f^{-1}(T)$ always exists; the inverse function needs a bijection.",
      ],
      formulas: [
        "$|A\\cup B|=|A|+|B|-|A\\cap B|$",
        "$(A\\cup B)^c=A^c\\cap B^c,\\quad(A\\cap B)^c=A^c\\cup B^c$",
        "$|\\mathcal P(A)|=2^{|A|},\\quad|A\\times B|=|A||B|$",
        "functions $n^m$; injections $\\frac{n!}{(n-m)!}$; bijections $n!$",
        "$(g\\circ f)^{-1}=f^{-1}\\circ g^{-1}$",
      ],
      deep: {
        intro: [
          "**Infinite unions and intersections.** For a family $A_n$, $\\bigcup A_n$ is the set of $x$ in at least one, and $\\bigcap A_n$ the set of $x$ in all of them. For example $\\bigcap_{n\\ge1}\\left(0,\\frac1n\\right)=\\varnothing$ while $\\bigcup_{n\\ge1}\\left[\\frac1n,1\\right]=(0,1]$.",
          "**Properties of relations.** A relation $R$ on $A$ can be reflexive, symmetric, antisymmetric ($aRb$ and $bRa$ imply $a=b$) and transitive. A reflexive, antisymmetric, transitive relation is a partial order, such as divisibility on $\\{1,2,3,4,6,12\\}$.",
          "**Subsets as functions.** The characteristic function $\\chi_S:A\\to\\{0,1\\}$ of a subset $S$ is $1$ on $S$ and $0$ off it. The map $S\\mapsto\\chi_S$ is a bijection from $\\mathcal P(A)$ to the set of functions $A\\to\\{0,1\\}$, which explains $2^{|A|}$ again.",
        ],
        key: [
          "**Infinite families:** $\\bigcap(0,\\frac1n)=\\varnothing$.",
          "**Partial orders** are reflexive, antisymmetric and transitive.",
          "**Characteristic functions** identify subsets with $0$-$1$ functions.",
        ],
        example: [
          "**Intervals.** $\\bigcup_{n\\ge1}\\left[\\frac1n,1\\right]=(0,1]$ does not contain $0$.",
          "**Divisibility.** $2\\mid4$ and $4\\mid12$ give $2\\mid12$; but $2\\nmid3$ and $3\\nmid2$, so $2$ and $3$ are incomparable.",
          "**Four elements.** There are $2^4=16$ subsets and $16$ binary strings of length $4$.",
        ],
        mistakes: [
          "Assuming an intersection of nonempty sets is nonempty.",
          "Confusing antisymmetric with not symmetric.",
          "Thinking a partial order compares every pair; in a total order they do.",
        ],
        formulas: [
          "$\\bigcap_{n\\ge1}\\left(0,\\frac1n\\right)=\\varnothing$",
          "partial order: reflexive, antisymmetric, transitive",
          "$S\\mapsto\\chi_S$ is a bijection onto $\\{0,1\\}^A$",
        ],
      },
      quiz: [
        mc("Basics", "For $A=\\{1,2,3,4\\}$ and $B=\\{3,4,5\\}$, $A\\cap B$ is", "$\\{3,4\\}$", ["$\\{1,2,3,4,5\\}$", "$\\{1,2\\}$", "$\\{5\\}$"], "Elements in both sets."),
        mc("Basics", "A function $f:A\\to B$ assigns to each element of $A$", "exactly one element of $B$", ["at least one element of $B$", "at most two elements", "no element necessarily"], "Exactly one output per input."),
        mc("Key ideas", "$|A\\cup B|$ equals", "$|A|+|B|-|A\\cap B|$", ["$|A|+|B|$", "$|A||B|$", "$|A|-|B|$"], "Overlap is double counted."),
        mc("Key ideas", "A set with $4$ elements has how many subsets?", "$16$", ["$8$", "$4$", "$24$"], "$2^4$."),
        mc("Worked examples", "How many functions are there from a $3$-element set to a $2$-element set?", "$8$", ["$6$", "$9$", "$5$"], "$2^3$."),
        mc("Worked examples", "How many of those functions are surjective?", "$6$", ["$8$", "$2$", "$0$"], "All except the two constant functions."),
        mc("Worked examples", "$f(x)=x^2$ from $\\{-2,\\ldots,2\\}$ to $\\{0,\\ldots,4\\}$ is", "neither injective nor surjective", ["injective only", "surjective only", "bijective"], "$f(-2)=f(2)$, and $2,3$ are not hit.", true),
        mc("Theory and proofs", "To prove $X=Y$ for sets you usually show", "$X\\subseteq Y$ and $Y\\subseteq X$", ["$X\\cup Y=\\varnothing$", "$|X|>|Y|$", "$X\\in Y$"], "Double inclusion."),
        mc("Theory and proofs", "The composition of two injective functions is", "injective", ["surjective", "constant", "not necessarily injective"], "$g(f(a))=g(f(a'))\\Rightarrow a=a'$."),
        mc("Theory and proofs", "Russell's paradox arises from the set", "$\\{x: x\\notin x\\}$", ["$\\{x: x=x\\}$", "$\\varnothing$", "$\\mathcal P(\\mathbb N)$"], "It would contain itself exactly when it does not.", true),
        mc("Common mistakes", "A relation in which one input has two outputs is", "not a function", ["a function", "an injective function", "a bijection"], "Functions need a unique output."),
        mc("Common mistakes", "The inverse function $f^{-1}$ exists exactly when $f$ is", "bijective", ["injective only", "surjective only", "continuous"], "Both one-to-one and onto."),
        mc("Common mistakes", "The preimage $f^{-1}(T)$", "exists for any function $f$", ["needs $f$ bijective", "needs $f$ injective", "is always a single element"], "It is a set of inputs.", true),
        mc("Quick reference", "$|\\mathcal P(A)|$ for $|A|=n$ is", "$2^n$", ["$n^2$", "$n!$", "$2n$"], "In or out, for each element."),
        mc("Quick reference", "$(g\\circ f)^{-1}$ equals", "$f^{-1}\\circ g^{-1}$", ["$g^{-1}\\circ f^{-1}$", "$f\\circ g$", "$f^{-1}\\circ g$"], "Undo $g$ first, then $f$."),
      ],
    },
    {
      id: "cardinality-countable-uncountable-sets-cantor-diagonal-argument-bijections",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Cardinality and Countability: Bijections, Cantor's Diagonal Argument and Different Infinities",
      keywords: ["cardinality of infinite sets", "different sizes of infinity", "sizes of infinity", "countable and uncountable sets", "cantor's diagonal argument", "cantors diagonal argument", "bijection between the integers and the natural numbers", "rational numbers are countable", "real numbers are uncountable", "cantor's theorem power set", "cantors theorem power set", "hilbert's hotel", "hilberts hotel", "aleph null", "countable union of countable sets", "pairing function", "same size infinite sets", "continuum hypothesis"],
      intro: [
        "How do you compare the sizes of two infinite sets? Counting fails, so mathematicians use matching: two sets have the **same cardinality** if their elements can be paired off one-to-one, that is, if there is a bijection between them.",
        "This definition has surprises. The even numbers are as numerous as all the natural numbers, and so are the integers and the rational numbers. But the real numbers cannot be matched with the natural numbers: there are different sizes of infinity.",
        "This guide gives the definitions, the key bijections, Cantor's diagonal argument, and Cantor's theorem that every set has strictly more subsets than elements.",
      ],
      key: [
        "**Cardinality.** $|A|=|B|$ means there is a bijection $A\\to B$. $|A|\\le|B|$ means there is an injection $A\\to B$. The Schroeder-Bernstein theorem says $|A|\\le|B|$ and $|B|\\le|A|$ together give $|A|=|B|$.",
        "**Countable sets.** A set is countable if it is finite or has the same cardinality as $\\mathbb N$ (the cardinal $\\aleph_0$). The even numbers match $\\mathbb N$ by $n\\mapsto2n$.",
        "**The integers.** $f(n)=\\frac n2$ for even $n$ and $f(n)=-\\frac{n+1}2$ for odd $n$ matches $\\mathbb N$ with $\\mathbb Z$: $0,-1,1,-2,2,-3,3,-4,\\ldots$ for $n=0,1,2,\\ldots$.",
        "**Pairs and fractions.** The Cantor pairing function $\\pi(a,b)=\\frac{(a+b)(a+b+1)}2+b$ is a bijection $\\mathbb N\\times\\mathbb N\\to\\mathbb N$; it sends $(0,0),(1,0),(0,1),(2,0),(1,1),(0,2)$ to $0,1,2,3,4,5$. So $\\mathbb Q$ is countable.",
        "**The reals are uncountable.** Cantor's diagonal argument shows that no list $r_1,r_2,\\ldots$ contains every real number in $(0,1)$.",
        "**Cantor's theorem.** For every set $A$, $|A|<|\\mathcal P(A)|$. So there is no largest infinity: $\\mathbb N$, $\\mathcal P(\\mathbb N)$, $\\mathcal P(\\mathcal P(\\mathbb N))$ have strictly increasing cardinalities, and $|\\mathcal P(\\mathbb N)|=|\\mathbb R|=2^{\\aleph_0}$.",
        "**Consequences.** A countable union of countable sets is countable; finite strings over a finite alphabet form a countable set. So there are only countably many programs, but uncountably many functions $\\mathbb N\\to\\{0,1\\}$, and most functions cannot be computed.",
      ],
      theory: [
        "**The diagonal argument.** Suppose the reals in $(0,1)$ are listed with decimal expansions $r_n=0.d_{n1}d_{n2}d_{n3}\\ldots$. Build $x=0.e_1e_2e_3\\ldots$ where $e_n=5$ if $d_{nn}\\ne5$ and $e_n=6$ otherwise. Then $x$ differs from $r_n$ in the $n$th digit for every $n$, so $x$ is not on the list. Using only the digits $5$ and $6$ avoids the problem that some numbers have two expansions ($0.4999\\ldots=0.5$). So no list is complete.",
        "**Proof of Cantor's theorem.** The map $a\\mapsto\\{a\\}$ is an injection $A\\to\\mathcal P(A)$. Suppose a function $f:A\\to\\mathcal P(A)$ were onto, and let $D=\\{a\\in A:a\\notin f(a)\\}$. If $D=f(d)$ then $d\\in D\\iff d\\notin f(d)=D$, a contradiction. So no surjection exists; the argument is the same as Russell's paradox.",
        "**Why $\\mathbb Q$ is countable but $\\mathbb R$ is not.** Every fraction $\\frac pq$ is a pair of integers, and pairs of naturals are countable, so the rationals can be listed. Real numbers need infinitely many digits chosen freely, which a diagonal argument defeats. Density is irrelevant: the rationals are dense in $\\mathbb R$ and still countable.",
        "**Intervals and the line.** $x\\mapsto\\tan\\left(\\pi\\left(x-\\frac12\\right)\\right)$ is a bijection from $(0,1)$ to $\\mathbb R$ (it sends $\\frac14,\\frac12,\\frac34$ to $-1,0,1$), so every open interval has the cardinality of the whole line. Even the plane has the same cardinality as the line.",
      ],
      proofs: [
        "**$\\mathbb N$ and $\\mathbb Z$.** The map $f$ above has inverse $g(k)=2k$ for $k\\ge0$ and $g(k)=-2k-1$ for $k<0$. For example $g(-1)=1$, $g(-2)=3$, and $f(1)=-1$, $f(3)=-2$. So $f$ is a bijection and $\\mathbb Z$ is countable.",
        "**A proper subset can be equally large.** $n\\mapsto2n$ is a bijection from $\\mathbb N$ to the even numbers, a proper subset. This is impossible for finite sets, and it is the idea behind Hilbert's hotel: a full hotel with infinitely many rooms can fit one more guest by moving the guest in room $n$ to room $n+1$, or infinitely many more by moving it to $2n$.",
        "**The pairing function.** Pairs with $a+b=s$ form the $s$th diagonal, which has $s+1$ pairs and starts at index $\\frac{s(s+1)}2$. So $\\pi$ lists the diagonals in order and hits each natural number once; for $a+b\\le3$ it takes each of $0,\\ldots,9$ exactly once.",
        "**A diagonal in action.** Take the first five rows $0.51415$, $0.33333$, $0.70251$, $0.28196$, $0.99042$. The diagonal digits are $5,3,2,9,2$, so $x=0.65555\\ldots$ (since $5\\to6$ and every other digit becomes $5$). It differs from row $1$ in digit $1$, from row $2$ in digit $2$, and so on.",
        "**Cantor's theorem for three elements.** Let $f(1)=\\{1,2\\}$, $f(2)=\\varnothing$, $f(3)=\\{1,3\\}$. Then $D=\\{a:a\\notin f(a)\\}=\\{2\\}$, which is none of $f(1),f(2),f(3)$. Also $|\\mathcal P(A)|=8>3$.",
        "**Uncomputable functions exist.** Programs are finite strings over a finite alphabet, hence countable. Functions $\\mathbb N\\to\\{0,1\\}$ correspond to subsets of $\\mathbb N$, which are uncountable by Cantor's theorem. So some function is computed by no program.",
      ],
      example: [
        "**Computing.** The countability of programs versus the uncountability of functions is the cardinality argument behind the existence of uncomputable problems; the halting problem is proved undecidable by a diagonal argument of exactly this shape.",
        "**Real numbers.** Because the algebraic numbers (roots of integer polynomials) are countable and the reals are not, almost all real numbers are transcendental, even though proving that a particular number such as $\\pi$ is transcendental is hard.",
        "**Probability and measure.** Countable sets can be listed, so adding up probabilities over a countable set makes sense; continuous distributions live on uncountable sets and need integrals instead.",
      ],
      mistakes: [
        "Believing all infinite sets have the same size. $\\mathbb R$ is strictly bigger than $\\mathbb N$.",
        "Thinking a proper subset of an infinite set must be smaller. The even numbers match all of $\\mathbb N$.",
        "Arguing that $\\mathbb Q$ must be uncountable because it is dense.",
        "In the diagonal argument, choosing the new digit by adding $1$ to the diagonal digit without handling $9$ or expansions ending in $9$s.",
        "Doing arithmetic on infinity as if it were a number: $\\aleph_0+\\aleph_0=\\aleph_0$, and $\\infty-\\infty$ has no meaning.",
      ],
      formulas: [
        "$|A|=|B|\\iff\\exists$ bijection $A\\to B$",
        "$\\pi(a,b)=\\frac{(a+b)(a+b+1)}2+b$",
        "$|A|<|\\mathcal P(A)|$",
        "$\\aleph_0+\\aleph_0=\\aleph_0\\cdot\\aleph_0=\\aleph_0$",
        "$|\\mathbb R|=|\\mathcal P(\\mathbb N)|=2^{\\aleph_0}$",
      ],
      deep: {
        intro: [
          "**The continuum hypothesis.** It states that no set has cardinality strictly between $\\aleph_0$ and $2^{\\aleph_0}$. Goedel and Cohen showed it can be neither proved nor disproved from the usual axioms of set theory.",
          "**Cardinal arithmetic.** $\\aleph_0+\\aleph_0=\\aleph_0\\cdot\\aleph_0=\\aleph_0$, and $2^{\\aleph_0}\\cdot2^{\\aleph_0}=2^{\\aleph_0}$. Adding or multiplying infinite cardinals usually just returns the larger one, while exponentiation jumps up.",
          "**The Cantor set.** Remove the open middle third repeatedly from $[0,1]$. What remains is uncountable (it is the set of numbers whose base-$3$ expansion uses only digits $0$ and $2$) but has total length $0$, since the removed pieces have length $\\frac13+\\frac29+\\frac4{27}+\\cdots=1$.",
        ],
        key: [
          "**Continuum hypothesis** is independent of the standard axioms.",
          "**Infinite cardinal sums and products** return the larger cardinal.",
          "**Cantor set:** uncountable, length zero.",
        ],
        example: [
          "**Interleaving digits.** Pairing $0.a_1a_2\\ldots$ with $0.b_1b_2\\ldots$ gives $0.a_1b_1a_2b_2\\ldots$, showing $|\\mathbb R^2|=|\\mathbb R|$.",
          "**Union.** Two countably infinite sets together are still countably infinite: interleave the lists.",
          "**Lengths removed.** $\\frac13+\\frac29+\\frac4{27}+\\cdots=\\frac{1/3}{1-2/3}=1$.",
        ],
        mistakes: [
          "Assuming the continuum hypothesis has been proved true or false.",
          "Thinking uncountable means long: the Cantor set has length zero.",
          "Applying finite-set arithmetic to infinite cardinals.",
        ],
        formulas: [
          "$\\frac13+\\frac29+\\frac4{27}+\\cdots=1$",
          "$2^{\\aleph_0}\\cdot2^{\\aleph_0}=2^{\\aleph_0}$",
          "no cardinal between $\\aleph_0$ and $2^{\\aleph_0}$ (CH)",
        ],
      },
      quiz: [
        mc("Basics", "Two sets have the same cardinality if", "there is a bijection between them", ["one is a subset of the other", "both are finite", "both are infinite"], "Pair off the elements."),
        mc("Basics", "A set is countable if it is finite or", "can be matched one-to-one with the natural numbers", ["is a subset of $\\mathbb R$", "contains $0$", "has no largest element"], "Its elements can be listed."),
        mc("Key ideas", "The even natural numbers", "have the same cardinality as $\\mathbb N$", ["are strictly fewer than $\\mathbb N$", "are uncountable", "have cardinality $\\aleph_1$"], "$n\\mapsto2n$."),
        mc("Key ideas", "Which set is uncountable?", "$\\mathbb R$", ["$\\mathbb Q$", "$\\mathbb Z$", "the set of finite strings over $\\{0,1\\}$"], "By the diagonal argument."),
        mc("Worked examples", "The Cantor pairing function sends $(1,1)$ to", "$4$", ["$2$", "$3$", "$5$"], "$\\frac{2\\cdot3}2+1$."),
        mc("Worked examples", "In a bijection $\\mathbb N\\to\\mathbb Z$ with $f(n)=\\frac n2$ for even $n$ and $-\\frac{n+1}2$ for odd $n$, $f(5)$ is", "$-3$", ["$3$", "$-2$", "$2$"], "$-\\frac{6}2$."),
        mc("Worked examples", "In the diagonal argument with diagonal digits $5,3,2,9,2$ and the rule $5\\to6$, other $\\to5$, the new number begins", "$0.65555$", ["$0.53292$", "$0.66666$", "$0.56555$"], "Change every digit."),
        mc("Theory and proofs", "The diagonal number $x$ is not on the list because", "it differs from the $n$th number in the $n$th digit", ["it is irrational", "it is larger than all of them", "it has infinitely many digits"], "That holds for every $n$."),
        mc("Theory and proofs", "Cantor's theorem states that for every set $A$,", "$|A|<|\\mathcal P(A)|$", ["$|A|=|\\mathcal P(A)|$", "$|\\mathcal P(A)|=2|A|$", "$|\\mathcal P(A)|\\le|A|$"], "No set matches its power set."),
        mc("Theory and proofs", "The rationals are countable because", "every fraction is a pair of integers and $\\mathbb N\\times\\mathbb N$ is countable", ["they are dense in $\\mathbb R$", "there are finitely many", "they have no gaps"], "List the pairs by diagonals.", true),
        mc("Common mistakes", "A proper subset of an infinite set", "can have the same cardinality as the whole set", ["always has strictly smaller cardinality", "is always finite", "is always uncountable"], "The evens inside $\\mathbb N$."),
        mc("Common mistakes", "The rationals are dense in $\\mathbb R$, which means they are", "still countable", ["uncountable", "equal to $\\mathbb R$", "finite"], "Density does not imply size."),
        mc("Common mistakes", "$\\aleph_0+\\aleph_0$ equals", "$\\aleph_0$", ["$2\\aleph_0$ as a bigger cardinal", "$\\aleph_1$", "$0$"], "Interleave two lists.", true),
        mc("Quick reference", "$|\\mathcal P(\\mathbb N)|$ equals", "$|\\mathbb R|$", ["$|\\mathbb N|$", "$|\\mathbb Q|$", "$|\\mathbb Z|$"], "Both are $2^{\\aleph_0}$."),
        mc("Quick reference", "The set of all computer programs is", "countable, while the set of all functions $\\mathbb N\\to\\{0,1\\}$ is uncountable", ["uncountable like the functions", "finite", "equal in size to the functions"], "So some functions are uncomputable."),
      ],
    },
  );

  // ---- Sets: a Venn diagram; a function arrow diagram. ----
  const venn = (() => {
    const c1 = [110, 92]; const c2 = [190, 92]; const r = 56;
    let inner = text(240, 14, "A = {1,2,3,4}, B = {3,4,5}", label("fg-ta", "middle", 12));
    inner += circle(...c1, r, "fg-fill-a") + circle(...c2, r, "fg-fill-b") + circle(...c1, r, "fg-a") + circle(...c2, r, "fg-b");
    inner += text(80, 88, "1  2", label("fg-t", "middle", 13)) + text(150, 88, "3  4", label("fg-tc", "middle", 13)) + text(222, 92, "5", label("fg-t", "middle", 13));
    inner += text(80, 40, "A", label("fg-ta", "middle", 14)) + text(220, 40, "B", label("fg-tb", "middle", 14));
    inner += text(380, 52, "union: 5 elements", label("fg-t", "middle", 12)) + text(380, 76, "intersection: {3, 4}", label("fg-tc", "middle", 12)) + text(380, 100, "A minus B: {1, 2}", label("fg-ta", "middle", 12)) + text(380, 128, "4 + 3 - 2 = 5", label("fg-t", "middle", 13));
    return FG.svg(inner, "A Venn diagram of the sets A equal to 1 2 3 4 and B equal to 3 4 5, with 1 and 2 only in A, 3 and 4 in the overlap, and 5 only in B; the union has 5 elements because 4 plus 3 minus the 2 shared elements equals 5", { w: 480, h: 176 });
  })();
  const squareMap = (() => {
    const xs = 110; const ys = 250; const top = 32; const gap = 28;
    const dom = [-2, -1, 0, 1, 2]; const cod = [0, 1, 2, 3, 4];
    let inner = text(240, 14, "f(x) = x^2 from {-2..2} to {0..4}", label("fg-ta", "middle", 12));
    dom.forEach((v, i) => { inner += circle(xs, top + i * gap, 4, "fg-solid-a") + text(xs - 10, top + i * gap + 4, String(v), label("fg-t", "end", 12)); });
    cod.forEach((v, i) => { inner += circle(ys, top + i * gap, 4, i === 2 || i === 3 ? "fg-solid-b" : "fg-solid-c") + text(ys + 10, top + i * gap + 4, String(v), label(i === 2 || i === 3 ? "fg-tb" : "fg-t", "start", 12)); });
    dom.forEach((v, i) => { inner += arrow(xs + 6, top + i * gap, ys - 8, top + (v * v) * gap, "fg-a"); });
    inner += text(380, 56, "not injective:", label("fg-tb", "middle", 12)) + text(380, 76, "f(-2) = f(2) = 4", label("fg-t", "middle", 12)) + text(380, 102, "not surjective:", label("fg-tb", "middle", 12)) + text(380, 122, "2 and 3 never hit", label("fg-t", "middle", 12));
    return FG.svg(inner, "An arrow diagram of f of x equals x squared from the set minus 2 to 2 into the set 0 to 4: minus 2 and 2 both go to 4 and minus 1 and 1 both go to 1, so f is not injective, and the targets 2 and 3 receive no arrow, so f is not surjective", { w: 480, h: 176 });
  })();
  FIGURES["sets-relations-functions-injective-surjective-bijective-composition-inverse"] = [
    { section: "Key ideas", caption: "The overlap is counted twice by the sum of sizes, so subtract it once.", svg: venn },
    { section: "Worked examples", caption: "Squaring merges inputs (two arrows into 4 and into 1) and leaves 2 and 3 unused.", svg: squareMap },
  ];

  // ---- Cardinality: the zigzag matching of N with Z; the diagonal grid. ----
  const naturalsIntegers = (() => {
    const x0 = 52; const dx = 52;
    const nat = [0, 1, 2, 3, 4, 5, 6, 7]; const ints = [0, -1, 1, -2, 2, -3, 3, -4];
    let inner = text(240, 14, "a bijection from N onto Z by interleaving", label("fg-ta", "middle", 12));
    nat.forEach((n, i) => {
      const x = x0 + i * dx;
      inner += rect(x - 16, 44, 32, 28, "fg-fill-a", 4) + text(x, 63, String(n), label("fg-ta", "middle", 13));
      inner += arrow(x, 74, x, 110, "fg-ink");
      inner += rect(x - 16, 112, 32, 28, "fg-fill-c", 4) + text(x, 131, String(ints[i]), label("fg-tc", "middle", 13));
    });
    inner += text(14, 63, "N", label("fg-ta", "start", 12)) + text(14, 131, "Z", label("fg-tc", "start", 12));
    inner += text(240, 164, "even n goes to n/2, odd n goes to -(n+1)/2", label("fg-t", "middle", 12));
    return FG.svg(inner, "Two rows of boxes joined by arrows: the natural numbers 0 to 7 on top map to the integers 0, minus 1, 1, minus 2, 2, minus 3, 3, minus 4 below, so every integer is hit exactly once and the integers are countable", { w: 480, h: 176 });
  })();
  const diagonalGrid = (() => {
    const rows = [[5, 1, 4, 1, 5], [3, 3, 3, 3, 3], [7, 0, 2, 5, 1], [2, 8, 1, 9, 6], [9, 9, 0, 4, 2]];
    const x0 = 110; const y0 = 38; const dx = 30; const dy = 22;
    let inner = text(240, 14, "Cantor's diagonal: build a number not on the list", label("fg-ta", "middle", 12));
    rows.forEach((row, i) => {
      inner += text(x0 - 34, y0 + i * dy + 5, `r${i + 1} = 0.`, label("fg-tm", "end", 11));
      row.forEach((d, j) => {
        if (i === j) inner += rect(x0 + j * dx - 11, y0 + i * dy - 9, 22, 18, "fg-fill-b", 3);
        inner += text(x0 + j * dx, y0 + i * dy + 5, String(d), label(i === j ? "fg-tb" : "fg-t", "middle", 13));
      });
    });
    const newDigits = [6, 5, 5, 5, 5];
    inner += text(x0 - 34, y0 + 5 * dy + 14, "x = 0.", label("fg-tc", "end", 12));
    newDigits.forEach((d, j) => { inner += text(x0 + j * dx, y0 + 5 * dy + 14, String(d), label("fg-tc", "middle", 13)); });
    inner += text(350, 56, "diagonal digits: 5, 3, 2, 9, 2", label("fg-tb", "middle", 12)) + text(350, 80, "change each one:", label("fg-t", "middle", 12)) + text(350, 100, "5 becomes 6, others become 5", label("fg-t", "middle", 11)) + text(350, 128, "x differs from every row", label("fg-tc", "middle", 12)) + text(350, 146, "so no list is complete", label("fg-tc", "middle", 12));
    return FG.svg(inner, "A grid of the first five digits of five listed numbers with the diagonal digits highlighted, 5 3 2 9 2, and a new number 0.65555 built by changing each diagonal digit, so it differs from the first row in digit 1, the second row in digit 2 and so on; therefore the list cannot contain every real number", { w: 480, h: 176 });
  })();
  FIGURES["cardinality-countable-uncountable-sets-cantor-diagonal-argument-bijections"] = [
    { section: "Key ideas", caption: "Alternating between positive and negative values lists every integer exactly once.", svg: naturalsIntegers },
    { section: "Worked examples", caption: "Changing the diagonal digits builds a number that differs from every row of the list.", svg: diagonalGrid },
  ];
})();
