// Built-in topics (Mathematics, undergraduate, Proofs and foundations, part 2): equivalence relations;
// strong and structural induction and recursion.
(() => {
  const { text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "equivalence-relations-equivalence-classes-partitions-quotient-sets-congruence",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Equivalence Relations: Classes, Partitions, Quotient Sets and Congruence",
      keywords: ["equivalence relation", "equivalence relations", "equivalence classes", "reflexive symmetric and transitive", "reflexive symmetric transitive", "partitions of a set", "partition of a set", "quotient set", "congruence modulo n as an equivalence relation", "bell numbers", "well defined operations on equivalence classes", "kernel of a function equivalence relation", "partial order versus equivalence relation", "rational numbers as equivalence classes of fractions"],
      intro: [
        "An **equivalence relation** formalizes the idea of 'the same for our purposes': two fractions that represent the same number, two integers with the same remainder, two points on the same connected piece. It lets you treat all equivalent objects as a single object.",
        "Three simple properties define it: reflexive, symmetric and transitive. The central theorem says an equivalence relation is the same thing as a **partition** of the set into disjoint classes, so the relation and the partition carry exactly the same information.",
        "This guide states the definition, proves the partition theorem, builds new sets from classes (the quotient), explains why operations on classes must be well defined, and counts the equivalence relations on small sets.",
      ],
      key: [
        "**Definition.** A relation $\\sim$ on a set $A$ is an equivalence relation if it is reflexive ($a\\sim a$), symmetric ($a\\sim b\\Rightarrow b\\sim a$) and transitive ($a\\sim b$ and $b\\sim c\\Rightarrow a\\sim c$).",
        "**Equivalence classes.** $[a]=\\{x\\in A:x\\sim a\\}$. Two classes are either equal or disjoint, and together they cover $A$: they form a partition. Conversely, every partition defines an equivalence relation ('in the same block').",
        "**Congruence mod 3.** On $\\mathbb Z$, $a\\sim b$ means $3\\mid a-b$. There are exactly three classes: $[0]=\\{\\ldots,-3,0,3,6,\\ldots\\}$, $[1]=\\{\\ldots,-2,1,4,7,\\ldots\\}$ and $[2]=\\{\\ldots,-1,2,5,8,\\ldots\\}$, and for example $7\\sim1$.",
        "**The quotient set.** $A/{\\sim}$ is the set of classes. Operations on classes must be well defined: $[a]+[b]=[a+b]$ in $\\mathbb Z/5$ does not depend on the representatives chosen. For example $[3]+[4]=[7]=[2]$.",
        "**Non-examples.** '$|x-y|<1$' on $\\mathbb R$ is reflexive and symmetric but not transitive ($0\\sim0.9\\sim1.8$ but $0\\not\\sim1.8$). 'Divides' on the positive integers is reflexive and transitive but not symmetric ($2\\mid4$, $4\\nmid2$). '$x\\ne y$' is not reflexive.",
        "**Fractions.** On pairs $(a,b)$ with $b\\ne0$, $(a,b)\\sim(c,d)$ iff $ad=bc$. The classes are the rational numbers: $(1,2)\\sim(2,4)\\sim(3,6)$ all represent $\\frac12$.",
        "**Counting.** The number of equivalence relations on an $n$-element set is the Bell number: $1,2,5,15,52,203$ for $n=1,\\ldots,6$. Of the $2^9=512$ relations on $\\{1,2,3\\}$, exactly $64$ are reflexive, $64$ are symmetric, $8$ are both, and $5$ are equivalence relations.",
        "**Kernel of a function.** For $f:A\\to B$, $x\\sim y$ iff $f(x)=f(y)$ is an equivalence relation whose classes are the fibres $f^{-1}(b)$. For $f(x)=x^2$ on $\\mathbb Z$, $[3]=\\{3,-3\\}$.",
      ],
      theory: [
        "**Proof that classes partition $A$.** By reflexivity $a\\in[a]$, so the classes cover $A$. If $[a]\\cap[b]$ contains $x$, then $x\\sim a$ and $x\\sim b$, so by symmetry and transitivity $a\\sim b$; then any $y\\sim a$ also satisfies $y\\sim b$, so $[a]\\subseteq[b]$, and by symmetry $[b]\\subseteq[a]$. So overlapping classes coincide.",
        "**Why all three properties are needed.** Symmetric and transitive do not imply reflexive: on $\\{1,2,3\\}$ the relation $\\{(1,1),(1,2),(2,1),(2,2)\\}$ is symmetric and transitive but $3\\not\\sim3$. The tempting argument 'from $a\\sim b$ and $b\\sim a$ get $a\\sim a$' fails for elements related to nothing.",
        "**Well-definedness.** If a rule is stated through representatives, it must give the same answer for any other representatives. Adding mod $n$ works because $a\\equiv a'$ and $b\\equiv b'$ give $(a+b)-(a'+b')=(a-a')+(b-b')$, again a multiple of $n$.",
        "**Equivalence versus order.** A partial order is reflexive, antisymmetric and transitive; it ranks elements. An equivalence relation is reflexive, symmetric and transitive; it identifies elements. The only relation that is both is equality.",
      ],
      proofs: [
        "**Congruence is an equivalence relation.** Reflexive: $n\\mid a-a=0$. Symmetric: if $n\\mid a-b$ then $n\\mid-(a-b)=b-a$. Transitive: $a-c=(a-b)+(b-c)$ is a sum of multiples of $n$.",
        "**Adding classes mod $n$.** Suppose $a\\sim a'$ and $b\\sim b'$, so $a-a'=nj$ and $b-b'=nk$. Then $(a+b)-(a'+b')=n(j+k)$, so $[a+b]=[a'+b']$. For $n=5$: $3\\sim8$, $4\\sim-1$, and $[3+4]=[2]=[8+(-1)]=[7]$.",
        "**Fractions are consistent.** If $ad=bc$ and $cf=de$ with $d\\ne0$, multiply the first by $f$: $adf=bcf=bde$, and dividing by $d$ gives $af=be$. So $(a,b)\\sim(c,d)$ and $(c,d)\\sim(e,f)$ imply $(a,b)\\sim(e,f)$.",
        "**Counting on three elements.** The equivalence relations on $\\{1,2,3\\}$ correspond to partitions: $\\{1,2,3\\}$; $\\{1\\},\\{2,3\\}$; $\\{2\\},\\{1,3\\}$; $\\{3\\},\\{1,2\\}$; $\\{1\\},\\{2\\},\\{3\\}$. That is $5$. A reflexive relation fixes the $3$ diagonal pairs and chooses freely among the other $6$, giving $2^6=64$; a symmetric one chooses the $3$ diagonal pairs and $3$ unordered pairs, giving $2^6=64$; both gives $2^3=8$.",
        "**The Bell recurrence.** $B_{n+1}=\\sum_{k=0}^n\\binom nkB_k$. For $n=3$: $\\binom30B_0+\\binom31B_1+\\binom32B_2+\\binom33B_3=1+3+6+5=15=B_4$.",
        "**A non-transitive relation.** On $\\mathbb R$, $x\\sim y$ iff $|x-y|<1$: $0\\sim0.9$ and $0.9\\sim1.8$ but $|0-1.8|=1.8\\not<1$. So it is not an equivalence relation, although 'nearby' feels like one.",
      ],
      example: [
        "**Clocks and calendars.** Hours mod $12$, weekdays mod $7$ and angles mod $360^\\circ$ all identify numbers that differ by a multiple of the period; arithmetic on classes is arithmetic mod $n$.",
        "**Data and software.** Two files are duplicates if they have the same checksum; two states of an automaton are equivalent if no input distinguishes them; both reduce a large set to the classes of an equivalence relation.",
        "**Graphs.** 'Connected to' is an equivalence relation on the vertices of an undirected graph, and its classes are the connected components.",
      ],
      mistakes: [
        "Forgetting to check all three properties, especially transitivity, which is the one that most often fails.",
        "Believing that symmetric and transitive together imply reflexive.",
        "Listing a class as if it depended on its representative: $[3]$ and $[8]$ are the same class mod $5$.",
        "Defining an operation on classes through representatives without checking it is well defined.",
        "Treating a partial order as an equivalence relation. Divisibility is not symmetric.",
      ],
      formulas: [
        "reflexive, symmetric, transitive",
        "$[a]=\\{x:x\\sim a\\}$; classes partition $A$",
        "$a\\equiv b\\pmod n\\iff n\\mid a-b$",
        "Bell numbers $1,2,5,15,52,203,\\ldots$; $B_{n+1}=\\sum\\binom nkB_k$",
        "$x\\sim y\\iff f(x)=f(y)$",
      ],
      deep: {
        intro: [
          "**Equivalence closure and union-find.** The smallest equivalence relation containing a given relation merges everything connected through chains. The union-find data structure maintains these classes while pairs are merged, answering 'are $x$ and $y$ equivalent?' in near-constant time.",
          "**First isomorphism idea.** A function $f:A\\to B$ factors as $A\\to A/{\\sim_f}\\to f(A)\\subseteq B$, where $\\sim_f$ is the kernel, and the second map is a bijection. For $f(x)=x\\bmod3$ from $\\mathbb Z$ to $\\{0,1,2\\}$, the three fibres are the three classes.",
          "**Orders and Hasse diagrams.** Divisibility on $\\{1,2,3,4,6,12\\}$ is a partial order. In its Hasse diagram, $1$ sits at the bottom and $12$ at the top, with $2,3$ above $1$, $4$ above $2$, and $6$ above both $2$ and $3$; $4$ and $6$ are incomparable.",
        ],
        key: [
          "**Union-find** maintains equivalence classes under merging.",
          "**Every function factors** through its kernel's quotient.",
          "**Hasse diagrams** draw partial orders.",
        ],
        example: [
          "**Merging.** Merging $1\\sim2$ and $2\\sim3$ puts $1,2,3$ in one class.",
          "**Remainders.** The fibre of $1$ under $x\\bmod3$ is $[1]$.",
          "**Incomparable.** $4\\nmid6$ and $6\\nmid4$.",
        ],
        mistakes: [
          "Merging only the pairs given and forgetting the chains.",
          "Mixing up the kernel's classes with the image.",
          "Reading an upward line in a Hasse diagram as a symmetric relation.",
        ],
        formulas: [
          "closure: merge along chains",
          "$A\\to A/{\\sim_f}\\to f(A)$",
          "partial order: reflexive, antisymmetric, transitive",
        ],
      },
      quiz: [
        mc("Basics", "An equivalence relation must be", "reflexive, symmetric and transitive", ["reflexive, antisymmetric and transitive", "symmetric only", "transitive only"], "The three defining properties."),
        mc("Basics", "The equivalence classes of an equivalence relation", "partition the set", ["overlap partially", "are always finite", "are always singletons"], "Disjoint and cover everything."),
        mc("Key ideas", "Modulo $3$, the integers $7$ and $1$ are", "in the same class", ["in different classes", "unrelated", "both zero"], "$3\\mid7-1$."),
        mc("Key ideas", "How many equivalence classes does congruence mod $5$ have?", "$5$", ["$4$", "$6$", "infinitely many"], "Remainders $0,\\ldots,4$."),
        mc("Worked examples", "The number of equivalence relations on a $3$-element set is", "$5$", ["$3$", "$8$", "$9$"], "The Bell number $B_3$."),
        mc("Worked examples", "In $\\mathbb Z/5$, $[3]+[4]=$", "$[2]$", ["$[7]$ as a different class", "$[1]$", "$[0]$"], "$7\\equiv2$."),
        mc("Worked examples", "$|x-y|<1$ on $\\mathbb R$ fails to be an equivalence relation because it is not", "transitive", ["reflexive", "symmetric", "defined"], "$0\\sim0.9\\sim1.8$ but $0\\not\\sim1.8$.", true),
        mc("Theory and proofs", "If two equivalence classes share an element, then", "they are equal", ["they are disjoint", "one is empty", "they differ by a multiple"], "Transitivity and symmetry."),
        mc("Theory and proofs", "A relation that is symmetric and transitive", "need not be reflexive", ["is always reflexive", "is always equality", "is always a partial order"], "An element related to nothing is not related to itself."),
        mc("Theory and proofs", "An operation on classes is well defined if", "its result does not depend on the chosen representatives", ["it is commutative", "the set is finite", "it is associative"], "Otherwise it is meaningless."),
        mc("Common mistakes", "Divisibility on the positive integers is not an equivalence relation because it is not", "symmetric", ["reflexive", "transitive", "defined on integers"], "$2\\mid4$ but $4\\nmid2$."),
        mc("Common mistakes", "$[3]$ and $[8]$ modulo $5$ are", "the same class", ["different classes", "disjoint", "both empty"], "$3\\equiv8$."),
        mc("Common mistakes", "To describe the rationals as classes of pairs $(a,b)$, the rule is", "$(a,b)\\sim(c,d)$ iff $ad=bc$", ["$a=c$ and $b=d$", "$a+b=c+d$", "$ab=cd$"], "Cross-multiplication.", true),
        mc("Quick reference", "The kernel of $f$ identifies $x$ and $y$ when", "$f(x)=f(y)$", ["$x=y$ only", "$f(x)\\ne f(y)$", "$x<y$"], "Classes are the fibres of $f$."),
        mc("Quick reference", "The Bell numbers for $n=1,2,3,4$ are", "$1,2,5,15$", ["$1,2,3,4$", "$1,2,4,8$", "$1,3,6,10$"], "Counting partitions."),
      ],
    },
    {
      id: "strong-induction-structural-induction-recursive-definitions-well-ordering",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Induction and Recursion: Well-Ordering, Strong and Structural Induction, Recursive Definitions",
      keywords: ["structural induction", "recursive definitions", "well-ordering principle", "well ordering principle", "induction versus strong induction", "every integer is a product of primes by induction", "tower of hanoi recursion", "recursively defined sets and structural induction on trees", "recursive algorithms and correctness proofs", "loop invariants", "stamps problem by induction", "all horses are the same color fallacy", "induction and recursion", "strengthening the induction hypothesis"],
      intro: [
        "Induction and recursion are two sides of one idea. **Recursion** defines something in terms of smaller versions of itself, and **induction** proves that something holds for every object built that way. A recursive algorithm is correct for the same reason an induction proof is: the small cases are right, and each step preserves correctness.",
        "Basic induction proves $P(n)$ from $P(n-1)$. Real problems often need more: **strong induction**, which may use all the earlier cases, **structural induction**, which works on recursively defined objects such as trees and formulas, and the **well-ordering principle**, which explains why all of these are valid.",
        "This guide gives these tools with worked proofs, counting by recursion, recursive algorithm correctness (Euclid's algorithm), loop invariants, and the classic mistakes.",
      ],
      key: [
        "**Well-ordering principle.** Every nonempty set of natural numbers has a least element. It is equivalent to induction and is often the quickest way to argue 'consider the smallest counterexample'.",
        "**Strong induction.** To prove $P(n)$ for all $n\\ge n_0$: assume $P(k)$ for all $n_0\\le k<n$ and prove $P(n)$. You need as many base cases as the step reaches back.",
        "**Primes.** Every $n\\ge2$ is a product of primes: if $n$ is prime we are done; otherwise $n=ab$ with $2\\le a,b<n$, and each is a product of primes by the hypothesis.",
        "**Stamps.** With only $4$-cent and $5$-cent stamps, every amount $n\\ge12$ can be made. Base cases $12=3\\cdot4$, $13=2\\cdot4+5$, $14=4+2\\cdot5$, $15=3\\cdot5$; for $n\\ge16$ add a $4$-cent stamp to a way of making $n-4\\ge12$. The impossible amounts are $1,2,3,6,7,11$.",
        "**Recursive definitions.** A base case plus a rule: $F_0=0$, $F_1=1$, $F_n=F_{n-1}+F_{n-2}$; $n!=n\\cdot(n-1)!$. For the Tower of Hanoi, $T_1=1$ and $T_n=2T_{n-1}+1$, so $T_n=2^n-1$: $T_3=7$ and $T_{10}=1023$.",
        "**Structural induction.** For a recursively defined set (strings, trees, logical formulas), prove the property for the base objects, and show that each construction rule preserves it. For a full binary tree (every node has $0$ or $2$ children), the number of leaves equals the number of internal nodes plus $1$.",
        "**Counting by recursion.** Binary strings of length $n$ with no two consecutive $1$s: ending in $0$ gives $a_{n-1}$ strings, ending in $01$ gives $a_{n-2}$, so $a_n=a_{n-1}+a_{n-2}$ with $a_1=2$, $a_2=3$. The values $2,3,5,8,13,\\ldots$ show $a_n=F_{n+2}$.",
        "**Recursive algorithms and loop invariants.** Euclid's algorithm $\\gcd(a,b)=\\gcd(b,a\\bmod b)$ gives $\\gcd(48,18)=\\gcd(18,12)=\\gcd(12,6)=\\gcd(6,0)=6$; its correctness is an induction on $b$. A loop invariant is a statement true before the loop, kept true by each iteration, and useful at the end.",
      ],
      theory: [
        "**Why induction is valid.** Suppose $P(n_0)$ holds and $P(n)\\Rightarrow P(n+1)$, but $P$ fails somewhere. By well-ordering, there is a least $m$ where $P(m)$ is false. Then $m>n_0$ and $P(m-1)$ is true by minimality, so the step gives $P(m)$, a contradiction.",
        "**Strong versus weak induction.** They prove exactly the same statements. Strong induction on $P(n)$ is weak induction on $Q(n)$: '$P(k)$ holds for all $k\\le n$'. Use strong induction when the step needs several earlier cases, as for factorizations or $F_n=F_{n-1}+F_{n-2}$.",
        "**Why structural induction works.** Every object in a recursively defined set is built by finitely many applications of the rules, so ordinary induction on the number of steps in the construction proves a property for all objects, provided the base objects and each rule satisfy it.",
        "**Strengthening the hypothesis.** Sometimes the statement is too weak to carry the induction step; proving something stronger works. To show $\\sum_{k=1}^n\\frac1{k^2}\\le2$, prove instead $\\sum_{k=1}^n\\frac1{k^2}\\le2-\\frac1n$, where the extra term gives just enough room for the step.",
      ],
      proofs: [
        "**Primes by strong induction.** Claim: every integer $n\\ge2$ is a product of primes. If $n$ is prime, it is a product of one prime. If not, $n=ab$ with $2\\le a,b<n$, and both are products of primes by the induction hypothesis, so $n$ is too.",
        "**Stamps.** For $n\\ge16$, the amount $n-4\\ge12$ can be made by the hypothesis, so adding a $4$-cent stamp makes $n$. The four base cases $12,\\ldots,15$ are needed because the step reaches back $4$. The bound is sharp: $11$ cannot be made, since $11-5=6$ and $11-10=1$ are not multiples of $4$ and $11$ is not either.",
        "**Hanoi.** Claim $T_n=2^n-1$. $T_1=1=2^1-1$. If $T_n=2^n-1$, then $T_{n+1}=2T_n+1=2(2^n-1)+1=2^{n+1}-1$. So ten disks take $1023$ moves.",
        "**Full binary trees.** Claim: leaves $L=I+1$ where $I$ is the number of internal nodes. A single leaf has $L=1$, $I=0$. A larger tree has a root with two subtrees having $L_1=I_1+1$ and $L_2=I_2+1$, so $L=L_1+L_2=I_1+I_2+2=(I_1+I_2+1)+1=I+1$.",
        "**Strings with no two consecutive 1s.** For $n=4$: $a_4=a_3+a_2=5+3=8$, and $a_5=13=F_7$. A direct list for $n=3$ is $000,001,010,100,101$, which has $5$ strings.",
        "**The horse fallacy.** The 'proof' that all horses have one colour takes a set of $n+1$ horses, removes one, and then another, and says the two groups overlap. For $n=1$ (two horses) the groups do not overlap, so the step $P(1)\\Rightarrow P(2)$ is invalid and the base case cannot carry on.",
      ],
      example: [
        "**Algorithm correctness.** Merge sort, binary search and Euclid's algorithm are proved correct by induction on the input size: the recursive calls are on smaller inputs, assumed correct, and the combining step is checked.",
        "**Data structures.** Facts about trees and lists, such as the number of leaves of a full binary tree or the height of a balanced tree, are proved by structural induction on how the structure is built.",
        "**Counting and modelling.** Recursive counts underlie Fibonacci-type growth, tilings, and lattice-path counts; solving the recurrence gives a closed form that can be verified by induction.",
      ],
      mistakes: [
        "Omitting a base case, or having too few when the step uses $P(n-2)$ and needs both $P(0)$ and $P(1)$.",
        "Assuming what you want to prove, by writing the conclusion for $n+1$ and 'checking' it works backwards without the hypothesis.",
        "Using a step that fails for small $n$, as in the horse argument.",
        "In structural induction, checking the base object but forgetting one of the construction rules.",
        "Using the induction hypothesis for values outside the range it was proved for (such as $n+1$ in strong induction).",
      ],
      formulas: [
        "well-ordering: every nonempty set in $\\mathbb N$ has a least element",
        "strong induction: $P(k)$ for all $k<n$ gives $P(n)$",
        "$T_n=2T_{n-1}+1\\Rightarrow T_n=2^n-1$",
        "$a_n=a_{n-1}+a_{n-2}$, $a_n=F_{n+2}$",
        "full binary tree: leaves $=$ internal nodes $+1$",
      ],
      deep: {
        intro: [
          "**Solving recurrences.** For $T_n=2T_{n-1}+1$ add $1$ to both sides: $T_n+1=2(T_{n-1}+1)$, a geometric sequence, so $T_n+1=2^n$. For $F_n=F_{n-1}+F_{n-2}$, trying $x^n$ gives $x^2=x+1$ and Binet's formula $F_n=\\frac{\\varphi^n-\\psi^n}{\\sqrt5}$.",
          "**Termination and well-founded orders.** A recursive algorithm terminates if each call decreases some quantity in a well-ordered set. Euclid's algorithm decreases $b$ (to $a\\bmod b<b$), so it terminates; the Collatz procedure has no known such quantity.",
          "**Beyond the integers.** Induction works on any well-founded order, such as trees ordered by subtree, formulas by length, or pairs ordered lexicographically. The Peano axioms for $\\mathbb N$ include induction as an axiom.",
        ],
        key: [
          "**Solve recurrences** by shifting or by characteristic roots.",
          "**Termination** needs a decreasing quantity in a well-ordered set.",
          "**Well-founded induction** extends induction to other orders.",
        ],
        example: [
          "**Hanoi.** $T_n+1=2^n$ gives $1023+1=1024$ for $n=10$.",
          "**Euclid.** $b$ goes $18\\to12\\to6\\to0$.",
          "**Lexicographic.** Pairs $(a,b)$ decrease in the dictionary order, which has no infinite descending chain.",
        ],
        mistakes: [
          "Expecting every recursive procedure to terminate.",
          "Using a decreasing quantity that is not bounded below in a well-order, such as real numbers.",
          "Forgetting initial conditions when solving a recurrence.",
        ],
        formulas: [
          "$T_n+1=2(T_{n-1}+1)$",
          "$x^2=x+1$ for $F_n$",
          "well-founded: no infinite descending chain",
        ],
      },
      quiz: [
        mc("Basics", "The well-ordering principle says", "every nonempty set of natural numbers has a least element", ["every set of integers has a largest element", "every set is finite", "every function has an inverse"], "It underlies induction."),
        mc("Basics", "Strong induction lets the step use", "all earlier cases $P(k)$ with $k<n$", ["only $P(n-1)$", "$P(n+1)$", "no earlier cases"], "A stronger hypothesis."),
        mc("Key ideas", "The minimum number of moves for $n$ Hanoi disks is", "$2^n-1$", ["$2n$", "$n^2$", "$2^n$"], "$T_n=2T_{n-1}+1$."),
        mc("Key ideas", "A full binary tree has", "internal nodes $+1$ leaves", ["equal numbers of leaves and internal nodes", "twice as many leaves as internal nodes", "one leaf"], "Proved by structural induction."),
        mc("Worked examples", "With $4$-cent and $5$-cent stamps, the largest amount that cannot be made is", "$11$", ["$12$", "$9$", "$20$"], "Every amount from $12$ up works."),
        mc("Worked examples", "$\\gcd(48,18)$ by the recursion $\\gcd(a,b)=\\gcd(b,a\\bmod b)$ is", "$6$", ["$3$", "$12$", "$18$"], "$48,18\\to18,12\\to12,6\\to6,0$."),
        mc("Worked examples", "The number of binary strings of length $4$ with no two consecutive $1$s is", "$8$", ["$6$", "$10$", "$16$"], "$a_4=a_3+a_2=5+3$.", true),
        mc("Theory and proofs", "Induction is valid because", "a least counterexample would contradict the step", ["every set of integers is finite", "every statement is true for $n=1$", "the base case implies everything"], "Well-ordering."),
        mc("Theory and proofs", "Structural induction on a recursively defined set requires", "the base objects and each construction rule to preserve the property", ["only the base objects", "only the last rule", "a bound on sizes"], "Every object is built from these."),
        mc("Theory and proofs", "To show $\\sum\\frac1{k^2}\\le2$ by induction, it helps to prove the stronger statement", "$\\sum_{k=1}^n\\frac1{k^2}\\le2-\\frac1n$", ["$\\sum\\le3$", "$\\sum\\frac{1}{k}\\le2$", "$\\sum\\le n$"], "The extra term makes the step work.", true),
        mc("Common mistakes", "Using $P(n-2)$ in the step requires", "at least two base cases", ["no base case", "only one base case", "a base case at infinity"], "Otherwise the first step has nothing to rely on."),
        mc("Common mistakes", "The 'all horses are the same colour' proof fails because", "the step from $1$ to $2$ horses is invalid", ["the base case is false", "horses differ in size", "induction is not valid"], "The two groups do not overlap."),
        mc("Common mistakes", "In strong induction, the hypothesis may be used for", "values smaller than $n$ only", ["values larger than $n$", "any value including $n$", "no values"], "Not for $n$ itself.", true),
        mc("Quick reference", "$T_n=2T_{n-1}+1$ with $T_1=1$ gives $T_{10}=$", "$1023$", ["$1024$", "$512$", "$1000$"], "$2^{10}-1$."),
        mc("Quick reference", "A loop invariant must be true", "before the loop and after every iteration", ["only at the end", "only at the start", "never in the middle"], "Initialization, maintenance, termination."),
      ],
    },
  );

  // ---- Equivalence: the three classes mod 3; Bell numbers. ----
  const classesMod3 = (() => {
    const classes = [[-3, 0, 3, 6], [-2, 1, 4, 7], [-1, 2, 5, 8]]; const cls = ["fg-a", "fg-b", "fg-c"]; const tcls = ["fg-ta", "fg-tb", "fg-tc"];
    let inner = text(240, 14, "congruence mod 3 partitions the integers", label("fg-ta", "middle", 12));
    classes.forEach((row, i) => {
      const y = 50 + i * 38;
      inner += text(24, y + 5, `[${i}]`, label(tcls[i], "start", 13));
      inner += rect(58, y - 14, 220, 28, i === 0 ? "fg-fill-a" : i === 1 ? "fg-fill-b" : "fg-fill-c", 6);
      row.forEach((v, j) => { inner += text(80 + j * 52, y + 5, String(v), label(tcls[i], "middle", 13)); });
      inner += text(272, y + 5, "...", label("fg-tm", "start", 12));
    });
    inner += text(390, 56, "a ~ b means 3 divides a - b", label("fg-t", "middle", 11)) + text(390, 80, "7 ~ 1 (same class)", label("fg-tc", "middle", 12)) + text(390, 104, "[1] + [2] = [0]", label("fg-t", "middle", 12)) + text(390, 130, "3 classes, no overlap", label("fg-tb", "middle", 12));
    return FG.svg(inner, "Three rows showing the three classes of integers modulo 3: the class of 0 contains minus 3, 0, 3, 6; the class of 1 contains minus 2, 1, 4, 7; the class of 2 contains minus 1, 2, 5, 8; the classes do not overlap and together contain every integer", { w: 480, h: 176 });
  })();
  const bellBars = (() => {
    const bell = [1, 2, 5, 15, 52, 203]; const x0 = 70; const dx = 54; const base = 142;
    let inner = text(240, 14, "equivalence relations on n elements (Bell numbers)", label("fg-ta", "middle", 12));
    inner += line(40, base, 380, base, "fg-axis");
    bell.forEach((b, i) => {
      const h = 14 + 40 * Math.log10(b);
      inner += rect(x0 + i * dx - 16, base - h, 32, h, "fg-fill-a", 3) + rect(x0 + i * dx - 16, base - h, 32, h, "fg-a", 3);
      inner += text(x0 + i * dx, base - h - 6, String(b), label("fg-ta", "middle", 12)) + text(x0 + i * dx, base + 14, `n = ${i + 1}`, label("fg-tm", "middle", 11));
    });
    inner += text(430, 60, "bar heights use", label("fg-tm", "middle", 10)) + text(430, 74, "a log scale", label("fg-tm", "middle", 10)) + text(430, 104, "n = 3: 5 of 512", label("fg-tc", "middle", 11)) + text(430, 124, "relations are", label("fg-tc", "middle", 11)) + text(430, 138, "equivalences", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A bar chart on a logarithmic scale of the Bell numbers 1, 2, 5, 15, 52 and 203, the numbers of equivalence relations on sets of 1 to 6 elements; for a set of three elements, 5 of the 512 relations are equivalence relations", { w: 480, h: 176 });
  })();
  FIGURES["equivalence-relations-equivalence-classes-partitions-quotient-sets-congruence"] = [
    { section: "Key ideas", caption: "Each integer lies in exactly one of the three classes, and numbers in the same class differ by multiples of 3.", svg: classesMod3 },
    { section: "Worked examples", caption: "The number of equivalence relations grows very fast with the size of the set.", svg: bellBars },
  ];

  // ---- Induction: the domino chain, weak and strong; the Hanoi recursion. ----
  const dominoes = (() => {
    const labels = ["P(0)", "P(1)", "P(2)", "P(3)", "P(4)"];
    let inner = text(240, 14, "induction chains the statements together", label("fg-ta", "middle", 12));
    labels.forEach((l, i) => {
      const x = 40 + i * 76;
      inner += rect(x, 36, 56, 28, i === 0 ? "fg-fill-c" : "fg-fill-a", 5) + text(x + 28, 55, l, label(i === 0 ? "fg-tc" : "fg-ta", "middle", 12));
      if (i < 4) inner += arrow(x + 58, 50, x + 74, 50, "fg-ink");
    });
    inner += text(412, 55, "...", label("fg-t", "start", 14));
    inner += text(68, 82, "base case", label("fg-tc", "middle", 11)) + text(240, 82, "step: P(n) gives P(n+1)", label("fg-t", "middle", 11));
    labels.forEach((l, i) => {
      const x = 40 + i * 76;
      inner += rect(x, 110, 56, 28, i === 4 ? "fg-fill-b" : "fg-fill-a", 5) + text(x + 28, 129, l, label(i === 4 ? "fg-tb" : "fg-ta", "middle", 12));
    });
    for (let i = 0; i < 4; i++) { const x = 40 + i * 76; inner += line(x + 28, 140, x + 28, 150, "fg-b") + line(x + 28, 150, 40 + 4 * 76 + 28, 150, "fg-b") ; }
    inner += line(40 + 4 * 76 + 28, 150, 40 + 4 * 76 + 28, 140, "fg-b");
    inner += text(240, 168, "strong induction: P(4) may use all of P(0) to P(3)", label("fg-tb", "middle", 11));
    return FG.svg(inner, "Two rows of boxes P of 0 to P of 4: in the top row, arrows link each statement to the next, starting from a base case; in the bottom row, lines from every earlier statement lead into P of 4, showing strong induction which may use all earlier cases", { w: 480, h: 176 });
  })();
  const hanoiTree = (() => {
    let inner = text(240, 14, "Tower of Hanoi: T(n) = 2 T(n-1) + 1", label("fg-ta", "middle", 12));
    inner += rect(190, 28, 100, 26, "fg-fill-b", 5) + text(240, 46, "T(3) = 7", label("fg-tb", "middle", 13));
    const kids = [[60, "T(2) = 3", "fg-ta"], [240, "1 move", "fg-tc"], [420, "T(2) = 3", "fg-ta"]];
    kids.forEach(([x, t, c], i) => {
      inner += line(240, 54, x, 84, "fg-ink") + rect(x - 50, 84, 100, 26, i === 1 ? "fg-fill-c" : "fg-fill-a", 5) + text(x, 102, t, label(c, "middle", 12));
    });
    inner += rect(10, 134, 60, 22, "fg-fill-c", 4) + text(40, 150, "T(1) = 1", label("fg-tc", "middle", 10)) + rect(78, 134, 36, 22, "fg-fill-c", 4) + text(96, 150, "+1", label("fg-tc", "middle", 10)) + rect(122, 134, 60, 22, "fg-fill-c", 4) + text(152, 150, "T(1) = 1", label("fg-tc", "middle", 10));
    inner += line(60, 110, 40, 134, "fg-ink") + line(60, 110, 96, 134, "fg-ink") + line(60, 110, 152, 134, "fg-ink");
    inner += text(330, 150, "1 + 1 + 1 = 3, then 3 + 1 + 3 = 7", label("fg-t", "middle", 11));
    inner += text(330, 136, "T(10) = 2^10 - 1 = 1023", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A tree for the Tower of Hanoi recursion: T of 3 equals 7 splits into T of 2 equals 3, one move, and another T of 2 equals 3; each T of 2 splits further into T of 1, one move and T of 1 totalling 3; with ten disks the count is 2 to the 10 minus 1 equals 1023", { w: 480, h: 176 });
  })();
  FIGURES["strong-induction-structural-induction-recursive-definitions-well-ordering"] = [
    { section: "Key ideas", caption: "Weak induction passes one step at a time; strong induction can draw on every earlier case.", svg: dominoes },
    { section: "Worked examples", caption: "Each Hanoi problem splits into two smaller problems plus one move, which gives 2 to the n minus 1.", svg: hanoiTree },
  ];
})();
