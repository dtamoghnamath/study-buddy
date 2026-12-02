// Free-response questions for guides added after the first library (batch 58: computer science, graduate, complexity theory).

(() => {
  Object.assign(FREE_RESPONSE, {
    "p-versus-np-verifiers-certificates-cook-levin": [
      fr(
        "(a) Give a certificate and a verifier showing that \"is $91$ composite?\" is in $\\mathsf{NP}$. (b) Why is UNSAT in $\\mathsf{coNP}$? (c) How long does it take to try all $2^{50}$ subsets at $10^9$ per second? (d) Use self-reduction to find a satisfying assignment of $(x_1\\lor x_2)\\land(\\lnot x_1\\lor x_3)\\land(\\lnot x_2\\lor\\lnot x_3)$ with a SAT decider.",
        "**(a)** The certificate is a factor, $7$. The verifier checks that $1<7<91$ and that $7$ divides $91$ ($91=7\\cdot13$), in polynomial time.",
        "**(b)** UNSAT is the complement of SAT, and SAT is in $\\mathsf{NP}$ (a satisfying assignment is a short certificate), so by definition UNSAT is in $\\mathsf{coNP}$. A \"yes\" for SAT has a short certificate; for UNSAT it is the \"no\" answers that do.",
        "**(c)** $2^{50}\\approx1.13\\times10^{15}$, so $1.13\\times10^{6}$ seconds, about $13$ days.",
        "**(d)** Ask whether the formula is satisfiable (yes). Set $x_1=\\text{true}$: the formula becomes $x_3\\land(\\lnot x_2\\lor\\lnot x_3)$, still satisfiable: keep. Try $x_2=\\text{true}$: the formula becomes $x_3\\land\\lnot x_3$, unsatisfiable, so set $x_2=\\text{false}$. Then $x_3=\\text{true}$ works. The assignment is $(1,0,1)$, found with one decider call per variable.",
      ),
      fr(
        "(a) Show $\\mathsf P\\subseteq\\mathsf{NP}\\cap\\mathsf{coNP}$. (b) Why would SAT $\\in\\mathsf{coNP}$ imply $\\mathsf{NP}=\\mathsf{coNP}$? (c) A machine runs in time $n^2$. How large is the Cook-Levin tableau and why is the formula polynomial? (d) What does Baker-Gill-Solovay say about proof strategies?",
        "**(a)** If $L\\in\\mathsf P$, a verifier can ignore the certificate and run the polynomial decider, so $L\\in\\mathsf{NP}$. The complement of a language in $\\mathsf P$ is also in $\\mathsf P$ (flip the answer), so $\\overline L\\in\\mathsf{NP}$ and $L\\in\\mathsf{coNP}$.",
        "**(b)** Every $L\\in\\mathsf{NP}$ reduces to SAT, and a reduction to a $\\mathsf{coNP}$ problem puts $L$ in $\\mathsf{coNP}$: so $\\mathsf{NP}\\subseteq\\mathsf{coNP}$. Taking complements gives $\\mathsf{coNP}\\subseteq\\mathsf{NP}$, so they are equal.",
        "**(c)** The tableau has $n^2$ rows (time steps) and about $n^2$ columns (tape cells), so $n^4$ cells; each cell has a constant number of variables and each local window gives a constant number of clauses, so the formula has $O(n^4)$ size: polynomial, because the machine's rules are local and the same everywhere.",
        "**(d)** There are oracles making $\\mathsf P=\\mathsf{NP}$ and oracles making $\\mathsf P\\neq\\mathsf{NP}$, so any proof that holds relative to every oracle (such as plain diagonalization) cannot decide the question: a proof must use non-relativizing properties of computation.",
      ),
    ],
    "np-completeness-polynomial-reductions-3sat-clique-vertex-cover": [
      fr(
        "Reduce the 3-SAT formula $(x\\lor y\\lor z)\\land(\\lnot x\\lor\\lnot y\\lor z)$ to independent set. (a) How many vertices and edges does the graph have? (b) Find an independent set of the target size $m$ and read off an assignment. (c) What is the corresponding vertex cover size? (d) Why can no independent set of size $m$ exist if the formula is unsatisfiable?",
        "**(a)** $6$ vertices (one per literal occurrence). Edges: $3$ in each triangle ($6$) plus the conflict edges $x$ -- $\\lnot x$ and $y$ -- $\\lnot y$ between the clauses ($2$): $8$ edges.",
        "**(b)** The target is $m=2$. Take $z$ from clause $1$ and $z$ from clause $2$: they are not adjacent (same literal, not complementary). The assignment $z=\\text{true}$ (any $x,y$) satisfies both clauses.",
        "**(c)** The complement of an independent set is a vertex cover: $6-2=4$.",
        "**(d)** An independent set of size $m$ must contain exactly one vertex from each of the $m$ triangles (a triangle can contribute at most one) and no two complementary literals, so it defines a consistent assignment making one literal true in every clause: a satisfying assignment. If none exists, no such set exists.",
      ),
      fr(
        "(a) Split the clause $(\\ell_1\\lor\\ell_2\\lor\\ell_3\\lor\\ell_4\\lor\\ell_5)$ into 3-clauses and show the split is satisfiable only when some $\\ell_i$ is true. (b) Why is it wrong to reduce a new problem $B$ to SAT in order to prove $B$ is $\\mathsf{NP}$-hard? (c) Subset sum has an $O(nT)$ dynamic program: compare $n=50$, $T=10^6$ with $T=2^{50}$. (d) Distinguish weakly and strongly $\\mathsf{NP}$-complete.",
        "**(a)** Use $(\\ell_1\\lor\\ell_2\\lor y_1)(\\lnot y_1\\lor\\ell_3\\lor y_2)(\\lnot y_2\\lor\\ell_4\\lor\\ell_5)$. If all $\\ell_i$ are false, the first clause forces $y_1$ true, the second then forces $y_2$ true, and the third becomes false: unsatisfiable. If some $\\ell_i$ is true, choose the $y_j$ to chain the truth to the clause that does not contain it, so all three clauses hold.",
        "**(b)** A reduction $B\\leq_p\\text{SAT}$ shows that $B$ is **no harder** than SAT (a fast SAT solver would solve $B$), which holds for every problem in $\\mathsf{NP}$ anyway. For hardness we need the opposite: $\\text{SAT}\\leq_pB$, so a fast algorithm for $B$ would solve SAT.",
        "**(c)** For $T=10^6$ the table has $50\\times10^6=5\\times10^7$ entries (fast). For $T=2^{50}\\approx1.1\\times10^{15}$ it has $5.6\\times10^{16}$ entries (infeasible). The running time depends on the **value** of $T$, which is exponential in its bit length $50$.",
        "**(d)** A problem is **strongly** $\\mathsf{NP}$-complete if it stays $\\mathsf{NP}$-complete even when all numbers are bounded by a polynomial in the input length (3-partition, graph problems); **weakly** if it is hard only because of large numbers and has a pseudo-polynomial algorithm (subset sum, partition, knapsack).",
      ),
    ],
    "space-complexity-pspace-savitch-nl-tqbf": [
      fr(
        "(a) Decide whether $\\exists x\\forall y\\,(x\\lor y)$ and $\\forall x\\exists y\\,(x\\land y)$ are true. (b) What space does the recursive TQBF evaluator use for $n$ quantifiers? (c) For a graph with $65{,}536$ vertices, give Savitch's recursion depth and space in bits. (d) Why is reachability in $\\mathsf{NL}$?",
        "**(a)** $\\exists x\\forall y\\,(x\\lor y)$: take $x=1$, then $(1\\lor y)$ holds for all $y$: **true**. $\\forall x\\exists y\\,(x\\land y)$: for $x=0$ no $y$ works: **false**.",
        "**(b)** Depth $n$ with one bit per level, plus the space to evaluate the matrix, so polynomial (linear in the formula size), although the running time is $2^n$.",
        "**(c)** $\\log_2(65{,}536)=16$ levels; each stores $3$ vertex names of $16$ bits: $16\\times48=768$ bits, i.e. $O(\\log^2n)$.",
        "**(d)** Guess the path one vertex at a time, storing only the current vertex and a step counter ($O(\\log n)$ bits), checking each edge against the input, and accept if $t$ is reached within $n$ steps.",
      ),
      fr(
        "(a) A machine with $10$ states uses $20$ work cells over a binary alphabet on an input of length $1000$. Bound its number of configurations. (b) Explain why exponential time does not need exponential space. (c) State the Immerman-Szelepcsényi theorem and what it says about non-reachability. (d) Why is deciding the winner of a game with polynomially many moves in $\\mathsf{PSPACE}$?",
        "**(a)** At most $|Q|\\cdot n\\cdot s\\cdot2^s=10\\cdot1000\\cdot20\\cdot2^{20}\\approx2.1\\times10^{11}$ configurations (state, input head position, work head position, work tape contents).",
        "**(b)** A long computation can **reuse** the same cells: for instance TQBF evaluation tries all $2^n$ assignments one after another, overwriting the same $O(n)$ cells. Time cannot be reused, but space can.",
        "**(c)** $\\mathsf{NL}=\\mathsf{coNL}$: a nondeterministic log-space machine can also certify that $t$ is **not** reachable from $s$, by inductive counting of the vertices reachable within $i$ steps. Hence non-reachability is in $\\mathsf{NL}$.",
        "**(d)** The game tree has depth $p(n)$; evaluate it by depth-first recursion: an existential (my move) node needs one winning child, a universal (opponent) node needs all children winning. The recursion stores only the current path, $p(n)$ moves, so the space is polynomial.",
      ),
    ],
    "hardness-of-approximation-pcp-theorem-gap-reductions": [
      fr(
        "(a) What fraction of clauses does a random assignment satisfy if each clause has $2$ distinct variables? $4$? (b) How many of $200$ three-literal clauses does a random assignment satisfy on average? (c) A PCP verifier has soundness $\\frac12$. How many independent repetitions reduce it below $0.001$ and how many bits does it read if it reads $3$ per run? (d) Explain why a gap reduction makes approximation $\\mathsf{NP}$-hard.",
        "**(a)** A clause with $k$ distinct literals is false for one of the $2^k$ assignments: $1-\\frac14=\\frac34$ for $k=2$ and $1-\\frac1{16}=\\frac{15}{16}$ for $k=4$.",
        "**(b)** $\\frac78\\cdot200=175$ clauses.",
        "**(c)** $2^{-k}<0.001$ needs $k=10$ ($2^{-10}=0.00098$); the verifier reads $10\\times3=30$ bits.",
        "**(d)** The reduction maps satisfiable formulas to instances with $\\text{OPT}\\geq c$ and unsatisfiable ones to instances with $\\text{OPT}\\leq\\rho c$. An algorithm with ratio better than $\\rho$ would return a value above $\\rho c$ exactly in the first case, so comparing its output with $\\rho c$ would decide SAT in polynomial time, forcing $\\mathsf P=\\mathsf{NP}$.",
      ),
      fr(
        "(a) Run the method of conditional expectations on $(x\\lor y\\lor z)(\\lnot x\\lor\\lnot y\\lor z)(x\\lor\\lnot y\\lor\\lnot z)$, fixing $x$ then $y$. (b) What do Håstad's theorem and the random assignment say together about MAX-3SAT? (c) Why is $n^{1-\\varepsilon}$-hardness of clique much stronger than a constant-factor hardness? (d) What does the Unique Games Conjecture add for vertex cover?",
        "**(a)** The expectation of a random assignment is $3\\cdot\\frac78=2.625$. Setting $x=\\text{true}$: clauses $1$ and $3$ are satisfied and clause $2$ becomes $(\\lnot y\\lor z)$ with probability $\\frac34$: $1+0.75+1=2.75$. Setting $x=\\text{false}$ gives $0.75+1+0.75=2.5$. Choose $x=\\text{true}$. Now $y=\\text{false}$ satisfies clause $2$ as well, giving expectation $3$; $y=\\text{true}$ gives $2.5$. Choose $y=\\text{false}$: all three clauses are satisfied for any $z$.",
        "**(b)** A random assignment (derandomized) gets $\\frac78$ of the clauses, and Håstad proved that getting $\\frac78+\\varepsilon$ is $\\mathsf{NP}$-hard even on satisfiable instances, so $\\frac78$ is exactly the best ratio achievable in polynomial time unless $\\mathsf P=\\mathsf{NP}$.",
        "**(c)** A constant factor means a clique of size $\\frac{\\omega}{2}$ might be found; $n^{1-\\varepsilon}$ means that even finding a clique of size $\\omega/n^{1-\\varepsilon}$ is hard, i.e. barely better than a single vertex or edge when $\\omega$ is polynomial in $n$.",
        "**(d)** The simple matching algorithm gives a factor of $2$. Without UGC the best known hardness is about $1.36$ (Dinur-Safra); under UGC, $2-\\varepsilon$ is $\\mathsf{NP}$-hard, so the simple algorithm would be optimal.",
      ),
    ],
    "interactive-proofs-ip-pspace-sumcheck-graph-non-isomorphism": [
      fr(
        "(a) How many independent rounds of the graph non-isomorphism protocol make the cheating probability below $10^{-6}$? (b) Arithmetize $(x\\lor y)\\land\\lnot z$ and compute its value at $(1,0,0)$ and at $(0,0,1)$; what does the sum over all of $\\{0,1\\}^3$ count? (c) Why must the verifier's coin $b$ be private in the GNI protocol? (d) Why does a deterministic verifier give only $\\mathsf{NP}$?",
        "**(a)** The error is $2^{-k}$; $2^{-20}=9.5\\times10^{-7}<10^{-6}$, so $k=20$ rounds.",
        "**(b)** The polynomial is $(x+y-xy)(1-z)$. At $(1,0,0)$: $(1)(1)=1$. At $(0,0,1)$: $(0)(0)=0$. The sum over $\\{0,1\\}^3$ counts the satisfying assignments: $3$ choices of $(x,y)$ with $x\\lor y$ true, and $z=0$: total $3$.",
        "**(c)** If the prover could see $b$, it could answer without distinguishing the graphs, and the protocol would accept even isomorphic graphs. Hidden randomness forces the prover to actually tell $G_0$ and $G_1$ apart.",
        "**(d)** A deterministic verifier's questions are predictable, so the prover can write the entire conversation down in advance as one transcript; the verifier just checks it, which is the definition of an $\\mathsf{NP}$ certificate. Randomness is what makes the prover commit to answers before knowing the questions.",
      ),
      fr(
        "Run sumcheck on $g(x,y)=xy+x+1$ with claimed total $H=7$. (a) Verify the total directly. (b) Give the prover's $g_1(X)$, the check, and the claim after challenge $r_1=4$. (c) Finish round 2 with $r_2=6$. (d) If the prover claimed $H'=8$, what bounds the verifier's error over a field of size $p=101$?",
        "**(a)** $g(0,0)=1$, $g(0,1)=1$, $g(1,0)=2$, $g(1,1)=3$: the total is $1+1+2+3=7$.",
        "**(b)** $g_1(X)=g(X,0)+g(X,1)=(X+1)+(2X+1)=3X+2$. Check: $g_1(0)+g_1(1)=2+5=7=H$. With $r_1=4$ the new claim is $g_1(4)=14=g(4,0)+g(4,1)$.",
        "**(c)** The prover sends $g_2(Y)=g(4,Y)=4Y+5$. Check: $g_2(0)+g_2(1)=5+9=14$. With $r_2=6$ the verifier computes $g(4,6)=24+4+1=29$ and compares with $g_2(6)=29$: accept.",
        "**(d)** The prover needs a $g_1'$ with $g_1'(0)+g_1'(1)=8$, so $g_1'\\neq g_1$; two distinct polynomials of degree $\\leq1$ agree on at most one point, so the random $r_1$ exposes the difference except with probability $\\frac1{101}$, and the same for round 2: the total error is at most $\\frac{nd}{p}=\\frac2{101}\\approx0.02$.",
      ),
    ],
  });
})();
