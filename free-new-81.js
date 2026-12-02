// Free-response questions for guides added after the first library (batch 81: mathematics, undergraduate, Proofs and foundations).

(() => {
  Object.assign(FREE_RESPONSE, {
    "sets-relations-functions-injective-surjective-bijective-composition-inverse": [
      fr(
        "(a) For $A=\\{1,2,3,4\\}$ and $B=\\{3,4,5\\}$ find $A\\cup B$, $A\\cap B$, $A\\setminus B$ and verify inclusion-exclusion. (b) Prove one of De Morgan's laws. (c) How many subsets does $A$ have, and why?",
        "**(a)** $A\\cup B=\\{1,2,3,4,5\\}$, $A\\cap B=\\{3,4\\}$, $A\\setminus B=\\{1,2\\}$. Inclusion-exclusion: $|A\\cup B|=4+3-2=5$.",
        "**(b)** $x\\in(A\\cup B)^c\\iff x\\notin A\\wedge x\\notin B\\iff x\\in A^c\\cap B^c$; each step is reversible, so the sets are equal.",
        "**(c)** $2^4=16$: for each of the four elements choose in or out independently.",
      ),
      fr(
        "(a) Is $f(x)=x^2$ from $\\{-2,-1,0,1,2\\}$ to $\\{0,1,2,3,4\\}$ injective? Surjective? (b) How many functions, injective functions and surjective functions are there from a $3$-element set to a $2$-element set? (c) Prove that the composition of two injective functions is injective.",
        "**(a)** Neither. $f(-2)=f(2)$, so it is not injective, and $2$ and $3$ are not in the range, so it is not surjective.",
        "**(b)** There are $2^3=8$ functions; none is injective (pigeonhole); $8-2=6$ are surjective (all but the two constant functions).",
        "**(c)** If $g(f(a))=g(f(a'))$, then $f(a)=f(a')$ since $g$ is injective, and $a=a'$ since $f$ is injective.",
      ),
    ],
    "cardinality-countable-uncountable-sets-cantor-diagonal-argument-bijections": [
      fr(
        "(a) Define cardinality for infinite sets. (b) Give an explicit bijection between $\\mathbb N$ and $\\mathbb Z$ and compute its first six values. (c) Why does it follow that a proper subset of an infinite set can be as large as the whole set?",
        "**(a)** $|A|=|B|$ iff there is a bijection $A\\to B$.",
        "**(b)** $f(n)=\\frac n2$ for even $n$ and $-\\frac{n+1}2$ for odd $n$; the first values are $0,-1,1,-2,2,-3$.",
        "**(c)** $n\\mapsto2n$ matches $\\mathbb N$ with its proper subset of even numbers, so a proper subset can have the same cardinality; this cannot happen for finite sets.",
      ),
      fr(
        "(a) Explain Cantor's diagonal argument that $(0,1)$ is uncountable. (b) State and prove Cantor's theorem $|A|<|\\mathcal P(A)|$. (c) What does this imply about computer programs and functions?",
        "**(a)** Given any list of numbers in $(0,1)$, build $x$ whose $n$th digit differs from the $n$th digit of the $n$th number (using only $5$ and $6$ to avoid double expansions). Then $x$ is not on the list, so no list is complete.",
        "**(b)** $a\\mapsto\\{a\\}$ is injective. Suppose $f:A\\to\\mathcal P(A)$ were onto and let $D=\\{a:a\\notin f(a)\\}$. If $D=f(d)$ then $d\\in D\\iff d\\notin D$, a contradiction. So no surjection exists.",
        "**(c)** Programs are finite strings over a finite alphabet, hence countable, while the functions $\\mathbb N\\to\\{0,1\\}$ correspond to $\\mathcal P(\\mathbb N)$ and are uncountable, so some functions are computed by no program.",
      ),
    ],
    "equivalence-relations-equivalence-classes-partitions-quotient-sets-congruence": [
      fr(
        "(a) Prove that congruence modulo $n$ is an equivalence relation. (b) List the classes mod $3$ near zero. (c) Show addition of classes mod $n$ is well defined.",
        "**(a)** Reflexive: $n\\mid0$. Symmetric: $n\\mid a-b\\Rightarrow n\\mid b-a$. Transitive: $a-c=(a-b)+(b-c)$.",
        "**(b)** $[0]=\\{\\ldots,-3,0,3,6,\\ldots\\}$, $[1]=\\{\\ldots,-2,1,4,7,\\ldots\\}$, $[2]=\\{\\ldots,-1,2,5,8,\\ldots\\}$.",
        "**(c)** If $a-a'=nj$ and $b-b'=nk$, then $(a+b)-(a'+b')=n(j+k)$, so $[a+b]=[a'+b']$.",
      ),
      fr(
        "(a) Prove that equivalence classes partition the set. (b) Why is '$|x-y|<1$' on $\\mathbb R$ not an equivalence relation? (c) Count the equivalence relations on a $3$-element set and explain.",
        "**(a)** Every $a\\in[a]$ by reflexivity, so classes cover the set. If $x\\in[a]\\cap[b]$, then $a\\sim x\\sim b$ gives $a\\sim b$, hence $[a]=[b]$ by symmetry and transitivity. So classes are equal or disjoint.",
        "**(b)** It is not transitive: $0\\sim0.9$ and $0.9\\sim1.8$ but $|0-1.8|=1.8\\ge1$.",
        "**(c)** There are $5$, matching the partitions of $\\{1,2,3\\}$: one block, three ways to split into $1+2$, and all singletons.",
      ),
    ],
    "strong-induction-structural-induction-recursive-definitions-well-ordering": [
      fr(
        "(a) Prove by strong induction that every integer $n\\ge2$ is a product of primes. (b) Prove that with $4$-cent and $5$-cent stamps every amount $n\\ge12$ can be made. (c) What is the largest amount that cannot be made?",
        "**(a)** If $n$ is prime, done. Otherwise $n=ab$ with $2\\le a,b<n$, and both are products of primes by the strong hypothesis, so $n$ is.",
        "**(b)** Base cases $12=3\\cdot4$, $13=2\\cdot4+5$, $14=4+2\\cdot5$, $15=3\\cdot5$. For $n\\ge16$, $n-4\\ge12$ can be made by the hypothesis; add a $4$-cent stamp.",
        "**(c)** $11$.",
      ),
      fr(
        "(a) Prove $T_n=2^n-1$ for the Tower of Hanoi. (b) Prove by structural induction that a full binary tree has one more leaf than internal nodes. (c) Where does the 'all horses have the same colour' argument fail?",
        "**(a)** $T_1=1$. If $T_n=2^n-1$ then $T_{n+1}=2T_n+1=2^{n+1}-1$.",
        "**(b)** A single leaf has $1$ leaf and $0$ internal nodes. Joining two trees under a new root gives $L=L_1+L_2=(I_1+1)+(I_2+1)=(I_1+I_2+1)+1=I+1$.",
        "**(c)** In the step from $1$ horse to $2$, the two overlapping groups of $1$ horse do not overlap, so the step is invalid for $n=1$.",
      ),
    ],
  });
})();
