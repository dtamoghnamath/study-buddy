// Built-in topics (Computer Science, graduate, batch 2: complexity theory): P versus NP,
// NP-completeness and reductions, space complexity, hardness of approximation, interactive proofs.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";

  TOPICS.push(
    {
      id: "p-versus-np-verifiers-certificates-cook-levin",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "P versus NP: Verifiers, Certificates and the Cook-Levin Theorem",
      keywords: ["p versus np problem", "np as problems with short verifiable certificates", "cook levin theorem sat is np complete", "polynomial time verifier and certificate", "np versus conp", "ladner theorem np intermediate problems", "what does p equal np mean", "why is p vs np important", "relativization and the baker gill solovay theorem"],
      intro: [
        "The class $\\mathsf P$ contains the decision problems that a computer can **solve** in polynomial time. The class $\\mathsf{NP}$ contains those whose \"yes\" answers can be **checked** in polynomial time when someone hands you a short proof, called a **certificate**. Solving a Sudoku can be hard, but checking a filled grid is easy; factoring a number can be hard, but multiplying the claimed factors is easy. The $\\mathsf P$ versus $\\mathsf{NP}$ question asks whether being easy to check always means being easy to solve.",
        "Formally, a language $L$ is in $\\mathsf{NP}$ if there is a polynomial-time **verifier** $V$ and a polynomial $p$ such that $x\\in L$ exactly when some certificate $w$ with $|w|\\leq p(|x|)$ makes $V(x,w)$ accept. Equivalently, $\\mathsf{NP}$ is the set of problems solved in polynomial time by a **nondeterministic** machine that guesses the certificate. Clearly $\\mathsf P\\subseteq\\mathsf{NP}$: a solver needs no certificate. Nobody knows whether the inclusion is strict.",
        "It is one of the seven Clay Millennium Problems. If $\\mathsf P=\\mathsf{NP}$, then finding proofs, schedules, circuit designs and cryptographic keys would all be about as easy as checking them. Almost all researchers believe $\\mathsf P\\neq\\mathsf{NP}$, but after more than fifty years no proof is known, and we know only that the usual proof techniques cannot work.",
      ],
      key: [
        "**$\\mathsf P$:** decidable in time $n^{O(1)}$. **$\\mathsf{NP}$:** $x\\in L\\iff\\exists w,\\ |w|\\leq\\text{poly}(|x|),\\ V(x,w)=1$ with $V$ polynomial time.",
        "**Certificates:** a satisfying assignment (SAT), a set of vertices (clique), a list of numbers (subset sum), the factors of a number. A \"no\" instance has no certificate.",
        "**$\\mathsf{coNP}$:** the complements of $\\mathsf{NP}$ problems, whose \"no\" answers have short certificates (for example, UNSAT). $\\mathsf P\\subseteq\\mathsf{NP}\\cap\\mathsf{coNP}$.",
        "**Cook-Levin theorem:** SAT is $\\mathsf{NP}$-complete: every problem in $\\mathsf{NP}$ reduces to it in polynomial time. So $\\mathsf P=\\mathsf{NP}$ if and only if SAT is in $\\mathsf P$.",
        "**Brute force** for an $\\mathsf{NP}$ problem tries all $2^{p(n)}$ certificates: exponential, but always possible. So $\\mathsf{NP}\\subseteq\\mathsf{EXP}$.",
        "**Ladner's theorem:** if $\\mathsf P\\neq\\mathsf{NP}$ there are problems in $\\mathsf{NP}$ that are neither in $\\mathsf P$ nor $\\mathsf{NP}$-complete (**$\\mathsf{NP}$-intermediate**). Factoring and graph isomorphism are suspected candidates.",
        "**Barriers:** relativization, natural proofs and algebrization show that the standard techniques cannot settle the question.",
      ],
      theory: [
        "**Search versus decision.** Because SAT is **self-reducible**, if we can decide satisfiability in polynomial time we can also **find** a satisfying assignment: set $x_1=\\text{true}$, ask whether the formula is still satisfiable, keep that value if so and otherwise set $x_1=\\text{false}$, and repeat for all variables, using $n$ calls to the decision procedure. So deciding and finding are equally hard for the $\\mathsf{NP}$-complete problems, which is why $\\mathsf P=\\mathsf{NP}$ would make hard search problems easy.",
        "**The proof of Cook-Levin, in outline.** A computation of a polynomial-time machine on input $x$ fits in a $p(n)\\times p(n)$ **tableau**: row $t$ is the configuration (tape, head position, state) at time $t$. A Boolean variable for each cell and symbol, and clauses that say \"the first row encodes $x$ with the guessed certificate, each $2\\times3$ window follows the machine's transition rules, and the last row accepts\", gives a formula of polynomial size that is satisfiable exactly when the machine accepts. The local windows are what keeps the formula small.",
        "**What an answer would mean.** If $\\mathsf P=\\mathsf{NP}$ with a practical algorithm, public-key cryptography as we know it would break (the private key is a short certificate for the public key), and automated theorem provers could find any proof of reasonable length. If $\\mathsf P\\neq\\mathsf{NP}$, hard problems are inherent, and the work shifts to approximation, average-case behavior, and heuristics that work on real instances, as SAT solvers do.",
        "**Why the proof is hard.** The **Baker-Gill-Solovay** theorem shows that there are oracles $A$ with $\\mathsf P^A=\\mathsf{NP}^A$ and oracles $B$ with $\\mathsf P^B\\neq\\mathsf{NP}^B$, so any proof that works equally with an oracle (**relativizes**) cannot settle the question. Razborov-Rudich's **natural proofs** barrier shows that, assuming strong pseudorandom generators exist, circuit lower-bound arguments of a very general type cannot prove $\\mathsf{NP}\\not\\subseteq\\mathsf{P/poly}$. Diagonalization and the usual combinatorial counting both fall under these barriers.",
      ],
      proofs: [
        "**Subset sum is in NP.** Instance: the numbers $\\{3,34,4,12,5,2\\}$ and target $9$. A certificate is a subset, such as $\\{4,5\\}$ (or $\\{3,4,2\\}$). The verifier adds the chosen numbers and compares the total with $9$: $4+5=9$, accepted, in time linear in the input. There is no obvious short certificate for \"no subset sums to $9$\", which is why subset sum is in $\\mathsf{NP}$ but not known to be in $\\mathsf{coNP}$.",
        "**Brute force is exponential.** Trying all $2^n$ subsets of $n$ numbers: $n=20$ gives about $10^6$ subsets (a millisecond), $n=40$ about $10^{12}$ (minutes to hours at $10^9$ checks per second: about $1100$ seconds), and $n=60$ gives $1.15\\times10^{18}$, about $36$ **years** at $10^9$ per second. Each extra item doubles the work, which is why a polynomial algorithm would be a revolution.",
        "**P is in NP and coNP.** If $L\\in\\mathsf P$, a verifier can ignore the certificate and simply run the decider; applying the same machine to the complement shows $\\overline L\\in\\mathsf P\\subseteq\\mathsf{NP}$, so $L\\in\\mathsf{coNP}$. Hence $\\mathsf P\\subseteq\\mathsf{NP}\\cap\\mathsf{coNP}$. Primality is in $\\mathsf{NP}\\cap\\mathsf{coNP}$ (Pratt certificates) and in fact in $\\mathsf P$ (AKS, 2002).",
        "**Self-reduction in action.** Formula $(x_1\\lor x_2)\\land(\\lnot x_1\\lor x_3)$. Ask the decider whether it is satisfiable: yes. Set $x_1=\\text{true}$: the formula becomes $x_3$, satisfiable: keep it. Set $x_2=\\text{true}$ (the formula still holds; ask again if unsure), $x_3=\\text{true}$: the assignment $(1,1,1)$ is found using one call per variable.",
        "**An NP-complete problem in coNP would collapse NP and coNP.** Suppose an $\\mathsf{NP}$-complete problem were in $\\mathsf{coNP}$. Then every $\\mathsf{NP}$ problem reduces to a $\\mathsf{coNP}$ problem, so $\\mathsf{NP}\\subseteq\\mathsf{coNP}$, and taking complements gives $\\mathsf{NP}=\\mathsf{coNP}$. Most researchers believe $\\mathsf{NP}\\neq\\mathsf{coNP}$, and so that UNSAT has no short certificates and no $\\mathsf{NP}$-complete problem is in $\\mathsf{NP}\\cap\\mathsf{coNP}$.",
        "**The time hierarchy separates something.** The deterministic time hierarchy theorem shows that $\\mathsf P\\subsetneq\\mathsf{EXP}$ (some problem needs exponential time), so at least one of the inclusions $\\mathsf P\\subseteq\\mathsf{NP}\\subseteq\\mathsf{PSPACE}\\subseteq\\mathsf{EXP}$ must be strict, but we cannot say which. Diagonalization, the tool behind the hierarchy theorems, cannot separate $\\mathsf P$ from $\\mathsf{NP}$ because it relativizes.",
      ],
      example: [
        "**Sudoku, scheduling, circuit layout.** Checking a proposed solution takes a few seconds; no known method solves all instances quickly. Industrial **SAT solvers** nevertheless handle formulas with millions of variables by using structure that real instances have.",
        "**Cryptography.** The security of RSA rests on factoring, which is in $\\mathsf{NP}\\cap\\mathsf{coNP}$ and so is unlikely to be $\\mathsf{NP}$-complete; a polynomial algorithm for factoring would break RSA but would not by itself prove $\\mathsf P=\\mathsf{NP}$.",
        "**Proofs.** Checking a mathematical proof is easy; finding one is hard. $\\mathsf P=\\mathsf{NP}$ would make finding any proof of reasonable length feasible, as Gödel observed in a 1956 letter to von Neumann.",
      ],
      mistakes: [
        "Reading $\\mathsf{NP}$ as \"not polynomial\": it means **nondeterministic** polynomial time, and it includes all of $\\mathsf P$.",
        "Saying that $\\mathsf{NP}$-complete problems \"take exponential time\": that is unproved (it is equivalent to $\\mathsf P\\neq\\mathsf{NP}$), and many instances are solved quickly.",
        "Thinking a polynomial algorithm for one $\\mathsf{NP}$-complete problem helps only that problem: it would solve every problem in $\\mathsf{NP}$.",
        "Forgetting that the certificate must be **short** (polynomial in the input) and the verifier **fast**.",
        "Assuming that factoring or graph isomorphism is $\\mathsf{NP}$-complete: they are suspected to be neither easy nor complete.",
      ],
      formulas: [
        "$x\\in L\\iff\\exists w\\ (|w|\\leq p(|x|)\\ \\land\\ V(x,w)=1)$",
        "$\\mathsf P\\subseteq\\mathsf{NP}\\cap\\mathsf{coNP}\\subseteq\\mathsf{NP}\\subseteq\\mathsf{PSPACE}\\subseteq\\mathsf{EXP}$",
        "SAT $\\in\\mathsf P\\iff\\mathsf P=\\mathsf{NP}$",
        "brute force: $2^{p(n)}$ certificates; $2^{60}\\approx1.15\\times10^{18}$",
      ],
      deep: {
        intro: [
          "**The polynomial hierarchy.** $\\mathsf{NP}$ has one existential quantifier ($\\exists w\\ V$); the **polynomial hierarchy** $\\mathsf{PH}$ allows a bounded number of alternating quantifiers: $\\Sigma_2=\\exists\\forall$, $\\Pi_2=\\forall\\exists$, and so on. If $\\mathsf P=\\mathsf{NP}$, the whole hierarchy collapses to $\\mathsf P$. Circuit minimization and many planning problems live at higher levels.",
          "**Circuit lower bounds.** Showing that SAT needs superpolynomial circuits would prove $\\mathsf P\\neq\\mathsf{NP}$. Known bounds are weak: no explicit function in $\\mathsf{NP}$ is proved to need more than about $3.1n$ gates, though counting shows that most functions need exponentially many.",
          "**Average-case and fine-grained complexity.** $\\mathsf{NP}$-completeness is about worst cases. Random 3-SAT with $m/n$ clauses per variable has a sharp threshold near $4.27$ where instances switch from satisfiable to unsatisfiable; hardest instances sit near it. **Fine-grained** complexity asks about the exact exponent, for example conditional on the Strong Exponential Time Hypothesis.",
        ],
        key: [
          "**PH:** alternating quantifiers; collapses if $\\mathsf P=\\mathsf{NP}$.",
          "**Circuit lower bounds** would settle $\\mathsf P$ versus $\\mathsf{NP}$ but known ones are weak.",
          "**Random 3-SAT threshold** near $4.27$ clauses per variable.",
        ],
        example: [
          "**$\\Sigma_2$.** \"Is there a circuit of size $\\leq s$ equal to this formula on **all** inputs?\" has the form $\\exists C\\ \\forall x$, a $\\Sigma_2$ problem.",
          "**Threshold.** With $n=1000$ variables, formulas with $3000$ clauses (ratio $3$) are almost always satisfiable, with $5000$ (ratio $5$) almost always unsatisfiable, and the hard region is around $4270$.",
          "**SETH.** Assuming SAT on $n$ variables needs $2^{(1-\\varepsilon)n}$ time, edit distance needs almost quadratic time: a lower bound derived from a hypothesis, not a proof.",
        ],
        mistakes: [
          "Believing that a polynomial algorithm for the average case settles the worst case.",
          "Treating the $4.27$ threshold as exact: it is empirical for small $k$ (rigorous only for large $k$).",
          "Citing SETH as a theorem.",
        ],
        formulas: [
          "$\\Sigma_k$: $\\exists w_1\\forall w_2\\exists\\ldots V$; $\\mathsf{PH}=\\bigcup\\Sigma_k$",
          "$\\mathsf P=\\mathsf{NP}\\Rightarrow\\mathsf{PH}=\\mathsf P$",
          "random 3-SAT threshold $\\approx4.27$ clauses per variable",
        ],
      },
      quiz: [
        mc("Basics", "$\\mathsf{NP}$ is the class of decision problems whose \"yes\" instances", "have short certificates that can be verified in polynomial time", ["can be solved in exponential time only", "have no solutions", "are all undecidable"], "Checking is easy."),
        mc("Basics", "The relation between $\\mathsf P$ and $\\mathsf{NP}$ that is known is", "$\\mathsf P\\subseteq\\mathsf{NP}$", ["$\\mathsf{NP}\\subseteq\\mathsf P$", "$\\mathsf P\\neq\\mathsf{NP}$ is proved", "$\\mathsf P=\\mathsf{NP}$ is proved"], "A solver needs no certificate."),
        mc("Key ideas", "The Cook-Levin theorem states that", "SAT is $\\mathsf{NP}$-complete", ["SAT is in $\\mathsf P$", "SAT is undecidable", "$\\mathsf P=\\mathsf{NP}$"], "Every $\\mathsf{NP}$ problem reduces to SAT."),
        mc("Key ideas", "A problem in $\\mathsf{coNP}$ has", "short certificates for its \"no\" answers", ["no certificates", "certificates for \"yes\" answers only", "exponential certificates"], "UNSAT is the standard example."),
        mc("Worked examples", "A certificate for the subset-sum instance $\\{3,34,4,12,5,2\\}$ with target $9$ is", "$\\{4,5\\}$", ["$\\{34\\}$", "$\\{3,12\\}$", "$\\{2,5\\}$"], "$4+5=9$."),
        mc("Worked examples", "Trying all subsets of $60$ numbers at $10^9$ per second takes about", "$36$ years", ["a second", "an hour", "a millisecond"], "$2^{60}\\approx1.15\\times10^{18}$."),
        mc("Worked examples", "Finding a satisfying assignment of a formula with $n$ variables from a decision procedure takes", "$n$ calls to the decider", ["$2^n$ calls", "no calls", "$n^2$ calls only"], "Self-reducibility.", true),
        mc("Theory and proofs", "If an $\\mathsf{NP}$-complete problem were in $\\mathsf{coNP}$ then", "$\\mathsf{NP}=\\mathsf{coNP}$", ["$\\mathsf P=\\mathsf{NP}$", "$\\mathsf{NP}=\\mathsf{EXP}$", "SAT is undecidable"], "Everything in $\\mathsf{NP}$ would reduce to a coNP problem."),
        mc("Theory and proofs", "The Cook-Levin formula is built from", "a tableau of the machine's computation with local transition constraints", ["the factorization of the input", "random clauses", "the graph of the input"], "Each window must follow the transition rules."),
        mc("Theory and proofs", "The Baker-Gill-Solovay theorem shows that", "proofs that relativize cannot decide $\\mathsf P$ versus $\\mathsf{NP}$", ["$\\mathsf P=\\mathsf{NP}$", "$\\mathsf P\\neq\\mathsf{NP}$", "SAT is easy"], "There are oracles for both answers.", true),
        mc("Common mistakes", "The $N$ in $\\mathsf{NP}$ stands for", "nondeterministic", ["not", "non-trivial", "number"], "Not \"not polynomial\"."),
        mc("Common mistakes", "A polynomial algorithm for one $\\mathsf{NP}$-complete problem would", "give polynomial algorithms for all of $\\mathsf{NP}$", ["help only that problem", "break nothing", "prove $\\mathsf P\\neq\\mathsf{NP}$"], "By reductions."),
        mc("Common mistakes", "Factoring is believed to be", "neither in $\\mathsf P$ nor $\\mathsf{NP}$-complete", ["$\\mathsf{NP}$-complete", "certainly in $\\mathsf P$", "undecidable"], "It is in $\\mathsf{NP}\\cap\\mathsf{coNP}$.", true),
        mc("Quick reference", "Ladner's theorem says that if $\\mathsf P\\neq\\mathsf{NP}$ then", "there are $\\mathsf{NP}$ problems that are neither in $\\mathsf P$ nor $\\mathsf{NP}$-complete", ["everything in $\\mathsf{NP}$ is complete", "$\\mathsf{NP}=\\mathsf{coNP}$", "$\\mathsf{NP}$ is empty"], "NP-intermediate problems."),
        mc("Quick reference", "The time hierarchy theorem proves that", "$\\mathsf P\\subsetneq\\mathsf{EXP}$", ["$\\mathsf P\\neq\\mathsf{NP}$", "$\\mathsf P=\\mathsf{PSPACE}$", "$\\mathsf{NP}=\\mathsf{EXP}$"], "More time solves more problems."),
      ],
    },
    {
      id: "np-completeness-polynomial-reductions-3sat-clique-vertex-cover",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "NP-Completeness and Reductions: 3-SAT, Independent Set and Vertex Cover",
      keywords: ["np completeness proof by polynomial time reduction", "3sat to independent set reduction", "independent set clique and vertex cover equivalence", "how to prove a problem is np complete", "np hard versus np complete", "karp reduction and many one reduction", "sat to 3sat clause splitting", "subset sum and partition np complete", "np completeness", "what is np completeness", "np complete problems"],
      intro: [
        "A problem is **$\\mathsf{NP}$-complete** if it is in $\\mathsf{NP}$ and every problem in $\\mathsf{NP}$ reduces to it. These are the hardest problems in $\\mathsf{NP}$: a polynomial algorithm for any one would give a polynomial algorithm for all, and a proof that any one needs superpolynomial time would prove $\\mathsf P\\neq\\mathsf{NP}$. Thousands of practical problems (scheduling, routing, packing, circuit design) turn out to be $\\mathsf{NP}$-complete, which is strong evidence that they are inherently hard.",
        "The tool is the **polynomial-time many-one (Karp) reduction**: $A\\leq_pB$ means there is a polynomial-time function $f$ that turns every instance $x$ of $A$ into an instance $f(x)$ of $B$ with $x\\in A\\iff f(x)\\in B$. Then if $B$ is easy, so is $A$; read the other way, if $A$ is hard, so is $B$. Since SAT is $\\mathsf{NP}$-complete (Cook-Levin), proving a new problem $\\mathsf{NP}$-complete only needs a reduction **from a known** $\\mathsf{NP}$-complete problem and a proof that it is in $\\mathsf{NP}$.",
        "Karp's 1972 paper listed $21$ $\\mathsf{NP}$-complete problems by a chain of reductions: SAT $\\to$ 3-SAT $\\to$ independent set $\\to$ vertex cover, clique, and on to Hamiltonian cycle, subset sum, graph coloring and more. Learning to design reductions is the main skill of the subject, and the same pattern (build **gadgets** that translate one problem's constraints into the other's) occurs every time.",
      ],
      key: [
        "**$\\mathsf{NP}$-hard:** at least as hard as every problem in $\\mathsf{NP}$ (it need not be in $\\mathsf{NP}$). **$\\mathsf{NP}$-complete:** $\\mathsf{NP}$-hard **and** in $\\mathsf{NP}$.",
        "**Recipe:** (1) show the problem is in $\\mathsf{NP}$ with a certificate; (2) pick a known $\\mathsf{NP}$-complete problem $A$; (3) give a polynomial map $f$ from instances of $A$ to instances of the new problem; (4) prove $x\\in A\\iff f(x)\\in B$ in **both** directions.",
        "**3-SAT:** a CNF formula where every clause has exactly three literals; $\\mathsf{NP}$-complete (while 2-SAT is in $\\mathsf P$).",
        "**Independent set, clique, vertex cover:** $S$ is an independent set in $G$ iff $S$ is a clique in the complement graph iff $V\\setminus S$ is a vertex cover. So the three problems reduce to each other.",
        "**3-SAT $\\to$ independent set:** a triangle of three vertices per clause (one per literal) and an edge between every pair of complementary literals; the formula with $m$ clauses is satisfiable iff the graph has an independent set of size $m$.",
        "**Reductions compose:** $A\\leq_pB$ and $B\\leq_pC$ imply $A\\leq_pC$.",
        "**Pseudo-polynomial problems:** subset sum and partition are $\\mathsf{NP}$-complete yet have an $O(nT)$ dynamic program, polynomial in the **value** of the numbers but exponential in the number of bits.",
      ],
      theory: [
        "**Why the reduction must work in both directions.** If $f$ maps satisfiable formulas to graphs with a large independent set but also maps some unsatisfiable formula to such a graph, then the graph question no longer answers the formula question. Each reduction proof has two halves: a solution of $x$ gives a solution of $f(x)$, and a solution of $f(x)$ gives a solution of $x$ (the second half is where mistakes hide).",
        "**Direction matters.** To show $B$ is hard we reduce **from** a known hard $A$ **to** $B$. Reducing $B$ to $A$ shows only that $B$ is no harder than $A$. This is the most common error in proofs.",
        "**Numbers in the input.** Problems like subset sum are hard when the numbers are written in binary, since the DP uses time proportional to the target $T$, which may be $2^n$. Problems that stay hard even when numbers are small (3-SAT, graph problems) are **strongly** $\\mathsf{NP}$-complete. This distinction tells which problems can be handled by DP for small numbers.",
        "**Coping with hardness.** $\\mathsf{NP}$-completeness is not the end: use approximation algorithms with guarantees, **fixed-parameter** algorithms (vertex cover in $O(2^kn)$ for solution size $k$), exact methods that are fast on typical instances (SAT solvers, integer programming), or restrict to special classes (2-SAT, bipartite graphs, trees) where the problem is easy. A known hard problem tells you what **not** to try to solve exactly in the worst case.",
      ],
      proofs: [
        "**SAT to 3-SAT.** Keep clauses of three literals; pad a shorter clause by repeating literals; split a long clause $(\\ell_1\\lor\\ell_2\\lor\\ell_3\\lor\\ell_4\\lor\\ell_5)$ with fresh variables into $(\\ell_1\\lor\\ell_2\\lor y_1)(\\lnot y_1\\lor\\ell_3\\lor y_2)(\\lnot y_2\\lor\\ell_4\\lor\\ell_5)$. If some $\\ell_i$ is true, set the $y$'s to chain the truth to the right place; if all $\\ell_i$ are false, the three clauses force $y_1$, then $y_2$ to be true and then the last clause to fail. A clause of $k$ literals becomes $k-2$ clauses: the size grows linearly.",
        "**3-SAT to independent set, the example.** Formula $(x_1\\lor x_2\\lor x_3)(\\lnot x_1\\lor\\lnot x_2\\lor x_3)(x_1\\lor\\lnot x_2\\lor\\lnot x_3)$ with $m=3$ clauses. The graph has $9$ vertices (one per literal occurrence) with $9$ triangle edges and $6$ conflict edges (between $x_i$ and $\\lnot x_i$ in different clauses): $15$ edges. An independent set of size $3$ must take exactly one vertex per triangle, and cannot contain conflicting literals, so it is a consistent choice of one true literal per clause.",
        "**It works on the example.** The independent set \"$x_3$ in clause 1, $x_3$ in clause 2, $\\lnot x_2$ in clause 3\" has size $3$ (no two are adjacent: the two $x_3$ are not complementary, and $\\lnot x_2$ conflicts only with $x_2$ vertices). It gives the assignment $x_3=\\text{true}$, $x_2=\\text{false}$, which satisfies all three clauses. The formula has $5$ satisfying assignments out of $8$.",
        "**Both directions in general.** If an assignment satisfies the formula, choose one true literal in each clause: the chosen vertices are in different triangles and contain no complementary pair, so they form an independent set of size $m$. Conversely, an independent set of size $m$ has one vertex per triangle (a triangle can contain at most one) and no conflicts, so setting those literals true defines a consistent assignment satisfying every clause.",
        "**Vertex cover and clique.** The same graph has a vertex cover of size $9-3=6$, because the complement of an independent set is a vertex cover: $V\\setminus S$ covers every edge, as an uncovered edge would have both ends in $S$. Likewise, the complement graph has a clique of size $3$. So independent set, vertex cover and clique are $\\mathsf{NP}$-complete together, with $k\\mapsto n-k$ for vertex cover.",
        "**The dynamic program is pseudo-polynomial.** Subset sum with $n=100$ numbers and target $T=10^6$ needs a table of $nT=10^8$ entries: easy. With numbers of $60$ bits, $T$ is about $10^{18}$ and the table has $10^{20}$ entries: infeasible. The input length is $n\\cdot60$ bits, but the running time is proportional to $T$, which is exponential in the length of the input.",
      ],
      example: [
        "**Scheduling and timetabling.** Assigning exams to slots with no student having two at once is graph coloring, which is $\\mathsf{NP}$-complete: no general fast exact method exists, so universities use heuristics and solvers.",
        "**Packing.** Loading boxes into the fewest containers is bin packing, a relative of partition; the first-fit algorithm guarantees at most $1.7\\times$ optimum.",
        "**Software verification.** Checking that a configuration or a piece of code meets all constraints reduces to SAT; modern solvers handle large industrial instances although the problem is $\\mathsf{NP}$-complete.",
      ],
      mistakes: [
        "Reducing in the wrong direction (from the new problem to a known one), which proves nothing about hardness.",
        "Proving only one direction of $x\\in A\\iff f(x)\\in B$.",
        "Forgetting to show the new problem is in $\\mathsf{NP}$, or that the reduction runs in polynomial time.",
        "Saying that $\\mathsf{NP}$-complete problems are unsolvable in practice: many large instances are solved routinely.",
        "Confusing $\\mathsf{NP}$-hard with $\\mathsf{NP}$-complete: the halting problem is $\\mathsf{NP}$-hard but not in $\\mathsf{NP}$.",
      ],
      formulas: [
        "$A\\leq_pB$: $x\\in A\\iff f(x)\\in B$, $f$ polynomial time",
        "independent set $S\\iff$ vertex cover $V\\setminus S\\iff$ clique in $\\overline G$",
        "3-SAT $\\to$ independent set: $3m$ vertices, target $k=m$",
        "clause splitting: $k$ literals $\\to$ $k-2$ clauses",
        "subset sum DP: $O(nT)$ time, pseudo-polynomial",
      ],
      deep: {
        intro: [
          "**Parameterized complexity.** Instead of asking only about the input size $n$, measure also a **parameter** $k$. A problem is **fixed-parameter tractable** (FPT) if it can be solved in time $f(k)\\cdot n^{O(1)}$. Vertex cover is FPT ($O(2^kn)$ by branching on an uncovered edge), but clique is likely not (it is $\\mathsf{W[1]}$-complete).",
          "**The exponential time hypothesis.** ETH conjectures that 3-SAT needs $2^{\\Omega(n)}$ time. It implies that the best known algorithms for many $\\mathsf{NP}$-complete problems are close to optimal: for example, no $2^{o(n)}$ algorithm exists for vertex cover on $n$ vertices.",
          "**Dichotomy theorems.** For some families of problems, every member is either in $\\mathsf P$ or $\\mathsf{NP}$-complete: Schaefer's theorem (for Boolean constraint satisfaction, with only 2-SAT, Horn-SAT, XOR-SAT and a few others easy) and the Feder-Vardi conjecture, proved in 2017 by Bulatov and Zhuk, extend this to all finite constraint languages.",
        ],
        key: [
          "**FPT:** $f(k)\\,n^{O(1)}$; vertex cover is FPT, clique is $\\mathsf{W[1]}$-hard.",
          "**ETH:** 3-SAT needs $2^{\\Omega(n)}$ time.",
          "**Dichotomies:** every CSP is in $\\mathsf P$ or $\\mathsf{NP}$-complete.",
        ],
        example: [
          "**FPT branching.** To cover a graph with $k$ vertices, pick an uncovered edge $uv$; either $u$ or $v$ must be in the cover: branch on both, reducing $k$ by one. At most $2^k$ leaves, each handled in linear time: for $k=20$ about a million branches regardless of $n$.",
          "**Schaefer.** Clauses with at most one positive literal (Horn) are solved by unit propagation in linear time; the $3$-literal clauses over positive and negative literals are $\\mathsf{NP}$-complete.",
          "**Why $k$-clique looks harder.** Trying all $\\binom nk$ subsets costs $n^{k}$ with $k$ in the **exponent**, which is not of the form $f(k)\\,n^{O(1)}$.",
        ],
        mistakes: [
          "Thinking FPT means polynomial: the function $f(k)$ may be exponential.",
          "Treating ETH as proven.",
          "Assuming dichotomies hold for all problems: Ladner's theorem implies that, unless $\\mathsf P=\\mathsf{NP}$, there are problems in between.",
        ],
        formulas: [
          "FPT: $f(k)\\cdot n^{O(1)}$; vertex cover $O(2^kn)$",
          "ETH: 3-SAT not in $2^{o(n)}$",
          "Schaefer: 2-SAT, Horn, dual-Horn, XOR-SAT, 0-valid and 1-valid are in $\\mathsf P$; the rest $\\mathsf{NP}$-complete",
        ],
      },
      quiz: [
        mc("Basics", "A problem is $\\mathsf{NP}$-complete if it is", "in $\\mathsf{NP}$ and every $\\mathsf{NP}$ problem reduces to it", ["not in $\\mathsf{NP}$", "solvable in polynomial time", "undecidable"], "Both conditions are needed."),
        mc("Basics", "$A\\leq_pB$ means", "instances of $A$ can be converted to instances of $B$ in polynomial time with the same answer", ["$A$ is harder than $B$", "$B$ is in $\\mathsf P$", "$A$ and $B$ are the same problem"], "A solver for $B$ gives one for $A$."),
        mc("Key ideas", "To prove a new problem $B$ is $\\mathsf{NP}$-hard we reduce", "a known $\\mathsf{NP}$-hard problem to $B$", ["$B$ to a known problem", "$B$ to itself", "nothing"], "From the known hard problem."),
        mc("Key ideas", "In a graph $G$, a set $S$ is an independent set exactly when", "$V\\setminus S$ is a vertex cover", ["$S$ is a vertex cover", "$S$ is a path", "$S$ is the whole vertex set"], "Every edge has an endpoint outside $S$."),
        mc("Worked examples", "The graph built from a 3-SAT formula with $3$ clauses has", "$9$ vertices", ["$3$ vertices", "$27$ vertices", "$6$ vertices"], "One vertex per literal occurrence."),
        mc("Worked examples", "In the example, the vertex cover of the constructed graph corresponding to the independent set of size $3$ has size", "$6$", ["$3$", "$9$", "$12$"], "$9-3$."),
        mc("Worked examples", "Subset sum with $60$-bit numbers is hard for the dynamic program because", "the table size is proportional to the target $T\\approx2^{60}$", ["the program is wrong", "there are no solutions", "$n$ is large"], "Pseudo-polynomial, not polynomial.", true),
        mc("Theory and proofs", "The correctness proof of a reduction must show", "$x\\in A$ if and only if $f(x)\\in B$ (both directions)", ["only that $f$ is fast", "only the forward direction", "that $B$ is in $\\mathsf P$"], "Yes-instances map to yes-instances and no to no."),
        mc("Theory and proofs", "In the 3-SAT clause gadget an independent set of size $m$ must take", "exactly one vertex from each triangle", ["all the vertices", "no vertex from some triangle", "two vertices per triangle"], "A triangle has at most one independent vertex."),
        mc("Theory and proofs", "Strongly $\\mathsf{NP}$-complete problems", "stay hard when the numbers in the input are small", ["have pseudo-polynomial algorithms", "are in $\\mathsf P$", "involve no numbers"], "Unlike subset sum.", true),
        mc("Common mistakes", "The halting problem is", "$\\mathsf{NP}$-hard but not $\\mathsf{NP}$-complete", ["$\\mathsf{NP}$-complete", "in $\\mathsf P$", "in $\\mathsf{NP}$"], "It is not in $\\mathsf{NP}$."),
        mc("Common mistakes", "Reducing the new problem $B$ to a known hard problem $A$", "shows only that $B$ is no harder than $A$", ["proves $B$ is hard", "proves $B$ is easy", "proves $\\mathsf P=\\mathsf{NP}$"], "The direction is wrong for hardness."),
        mc("Common mistakes", "An $\\mathsf{NP}$-completeness proof also requires showing", "that the problem is in $\\mathsf{NP}$", ["that it is in $\\mathsf P$", "that it has no solutions", "that it is unsolvable"], "A certificate and verifier.", true),
        mc("Quick reference", "2-SAT is", "in $\\mathsf P$", ["$\\mathsf{NP}$-complete", "undecidable", "$\\mathsf{PSPACE}$-complete"], "While 3-SAT is $\\mathsf{NP}$-complete."),
        mc("Quick reference", "Vertex cover with solution size $k$ can be solved in time", "$O(2^kn)$", ["$O(n^k)$ only", "$O(\\log n)$", "$O(k)$"], "Fixed-parameter tractable."),
      ],
    },
    {
      id: "space-complexity-pspace-savitch-nl-tqbf",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Space Complexity: PSPACE, Savitch's Theorem, NL and TQBF",
      keywords: ["space complexity classes l nl pspace", "savitch theorem nondeterministic space", "tqbf is pspace complete", "nl complete reachability in directed graphs", "immerman szelepcsenyi theorem nl equals conl", "configuration graph of a turing machine", "what is pspace", "how does space complexity differ from time complexity", "logarithmic space algorithms"],
      intro: [
        "**Time** is not the only resource. The **space** of an algorithm is the number of memory cells it uses at once, counted apart from the read-only input. Space is more forgiving than time, because memory can be **reused**: a computation that runs for exponential time may fit in polynomial space. The classes are $\\mathsf L$ (logarithmic space), $\\mathsf{NL}$ (nondeterministic logarithmic space), $\\mathsf{PSPACE}$ (polynomial space) and $\\mathsf{NPSPACE}$ (nondeterministic polynomial space).",
        "The central picture is the chain $\\mathsf L\\subseteq\\mathsf{NL}\\subseteq\\mathsf P\\subseteq\\mathsf{NP}\\subseteq\\mathsf{PSPACE}\\subseteq\\mathsf{EXP}$. We know that $\\mathsf{NL}\\subsetneq\\mathsf{PSPACE}$ and $\\mathsf P\\subsetneq\\mathsf{EXP}$, so some inclusion is strict, but we do not know which. A time-bounded machine of $t$ steps uses at most $t$ cells, which gives $\\mathsf{TIME}(t)\\subseteq\\mathsf{SPACE}(t)$; a machine with $s$ cells has at most $2^{O(s)}$ configurations, which gives $\\mathsf{SPACE}(s)\\subseteq\\mathsf{TIME}(2^{O(s)})$.",
        "Two surprising theorems show that space is better behaved than time: **Savitch's theorem** ($\\mathsf{NPSPACE}=\\mathsf{PSPACE}$: nondeterminism costs only a square in space) and the **Immerman-Szelepcsényi theorem** ($\\mathsf{NL}=\\mathsf{coNL}$: space classes are closed under complement). For time, the analogues are the open questions $\\mathsf P$ versus $\\mathsf{NP}$ and $\\mathsf{NP}$ versus $\\mathsf{coNP}$.",
      ],
      key: [
        "**$\\mathsf L$:** $O(\\log n)$ space (a few pointers into the input). **$\\mathsf{PSPACE}$:** $n^{O(1)}$ space, which allows exponential time.",
        "**Configuration graph:** one vertex per configuration (state, head positions, work-tape contents) of a machine on input $x$; with space $s$ there are $2^{O(s)}$ of them, and acceptance is **reachability** from the start to an accepting configuration.",
        "**Savitch's theorem:** $\\mathsf{NSPACE}(s)\\subseteq\\mathsf{DSPACE}(s^2)$ for $s\\geq\\log n$, so $\\mathsf{NPSPACE}=\\mathsf{PSPACE}$. The method: test reachability in $2^k$ steps recursively by guessing a midpoint.",
        "**Reachability** in a directed graph (is there a path from $s$ to $t$?) is **$\\mathsf{NL}$-complete**; it is in $\\mathsf{NL}$ by guessing the path one vertex at a time.",
        "**Immerman-Szelepcsényi:** $\\mathsf{NL}=\\mathsf{coNL}$ (and generally $\\mathsf{NSPACE}(s)=\\mathsf{coNSPACE}(s)$): non-reachability is also in $\\mathsf{NL}$ by **inductive counting**.",
        "**TQBF** (true quantified Boolean formulas, $\\exists x_1\\forall x_2\\ldots\\varphi$) is $\\mathsf{PSPACE}$-complete. Generalized games (generalized geography, Hex, Go with a suitable rule) are $\\mathsf{PSPACE}$-complete.",
        "**Space hierarchy theorem:** more space solves more problems: if $s_2(n)/s_1(n)\\to\\infty$ then $\\mathsf{SPACE}(s_1)\\subsetneq\\mathsf{SPACE}(s_2)$, so $\\mathsf L\\subsetneq\\mathsf{PSPACE}$.",
      ],
      theory: [
        "**Why reuse makes space powerful.** To evaluate $\\exists x\\forall y\\,\\varphi(x,y)$ the program tries $x=0$, loops over all $y$ checking $\\varphi$, **erases** everything, then tries $x=1$. The recursion has depth equal to the number of quantifiers, so the space is linear in the formula size, although the running time is $2^n$. The same space is used again and again, which time can never do.",
        "**Savitch's idea.** Define $\\text{REACH}(u,v,k)$: can $u$ reach $v$ within $2^k$ steps? Answer it by trying every midpoint $w$ and asking $\\text{REACH}(u,w,k-1)$ and $\\text{REACH}(w,v,k-1)$, **reusing** the space for the second call after the first has finished. The recursion depth is $k=O(s)$ and each level stores three configurations of $O(s)$ bits, so the space is $O(s^2)$. A time bound would add the two halves, but space bounds do not add because the space is reused.",
        "**Logarithmic space.** An $\\mathsf L$ algorithm can store only a constant number of pointers into the input, because a pointer takes $\\log n$ bits. It can still do arithmetic on numbers given in unary or binary, test connectivity in undirected graphs (Reingold 2005: $\\mathsf{USTCON}\\in\\mathsf L$), and check whether two numbers are equal. Whether $\\mathsf L=\\mathsf{NL}$ is open, and is the space analogue of $\\mathsf P=\\mathsf{NP}$.",
        "**Completeness shows where the difficulty lies.** TQBF captures **alternation**: a game in which two players alternate moves for polynomially many turns is a $\\forall\\exists$ formula, and deciding the winner is $\\mathsf{PSPACE}$-complete. The $\\exists$ quantifiers alone give SAT ($\\mathsf{NP}$), and $\\mathsf{PSPACE}$ is the class of problems with polynomial-length games. So $\\mathsf{NP}$ asks \"does a winning **move** exist?\" and $\\mathsf{PSPACE}$ asks \"does a winning **strategy** exist?\".",
      ],
      proofs: [
        "**Savitch in numbers.** Take a machine using $s=10$ cells on a binary alphabet. It has at most $2^{10+\\text{state, head}}$, say $2^{20}\\approx10^6$ configurations, so any accepting path has at most $2^{20}$ steps. The recursive procedure has depth $\\log_2(2^{20})=20$. Each level stores $3$ configurations of $20$ bits, so total space is about $20\\times60=1200$ bits, which is $O(s^2)$, quadratic in $s=10$. A direct deterministic simulation of all nondeterministic paths could need $2^{20}$ stored configurations.",
        "**Savitch for graphs.** For a graph of $n=1024$ vertices, $\\text{REACH}$ within $n$ steps has recursion depth $\\log_2n=10$, and each frame stores three vertex names of $10$ bits each: $10\\times30=300$ bits, in $O(\\log^2n)$ space. A breadth-first search would use $n=1024$ bits of marks, which is less here, but grows linearly rather than as $\\log^2n$.",
        "**TQBF is in PSPACE.** Evaluate $\\exists x_1\\forall x_2\\ldots Q_nx_n\\,\\varphi$ recursively: for $\\exists$ try both values for $x_i$ and accept if either works; for $\\forall$ require both. Each recursion level stores one bit and the depth is $n$, so the space is $O(n)$ plus the space to evaluate $\\varphi$ (polynomial). Example: $\\forall x\\exists y\\,(x\\neq y)$ is true (choose $y=\\lnot x$), while $\\exists y\\forall x\\,(x\\neq y)$ is false (no single $y$ differs from both $x=0$ and $x=1$): the order of quantifiers matters.",
        "**TQBF is PSPACE-hard (idea).** A machine using space $s$ accepts iff the start configuration reaches an accepting one in $\\leq2^{O(s)}$ steps. Following Savitch, write $\\text{REACH}_k(u,v)$ as $\\exists w\\,[\\text{REACH}_{k-1}(u,w)\\land\\text{REACH}_{k-1}(w,v)]$. Doing it naively doubles the formula at every level (exponential size); the trick is to rewrite the conjunction as $\\forall(a,b)\\in\\{(u,w),(w,v)\\}\\ \\text{REACH}_{k-1}(a,b)$ so that only **one** copy of the subformula appears, giving a formula of polynomial size.",
        "**Reachability is in NL.** Start at $s$ and guess the next vertex repeatedly: keep only the current vertex ($\\log n$ bits) and a step counter ($\\log n$ bits), checking that each guessed edge exists, and accept on reaching $t$ within $n$ steps. It is $\\mathsf{NL}$-hard because the configuration graph of an $\\mathsf{NL}$ machine on input $x$ has polynomial size and can be written down with a logarithmic-space transducer.",
        "**NL = coNL by counting.** Let $c_i$ be the number of vertices reachable from $s$ within $i$ steps. Knowing $c_i$, the machine can compute $c_{i+1}$ by going through all vertices $v$ and checking whether $v$ is reachable within $i+1$ steps: it guesses a path for each vertex that is reachable and certifies the non-reachable ones by **counting** that exactly $c_i$ vertices reachable within $i$ steps were found, none of which is an in-neighbor of $v$. At the end, $t$ is **unreachable** if the machine verifies the full count $c_n$ without meeting $t$. All of this needs only $O(\\log n)$ space.",
      ],
      example: [
        "**Games.** Generalized geography (moving a token along a directed graph without revisiting a vertex) is $\\mathsf{PSPACE}$-complete, as are generalized versions of Hex, Reversi and Sokoban: deciding who wins a perfect-play game of polynomial length is a $\\forall\\exists$ alternation.",
        "**Model checking and planning.** Deciding whether a concurrent program with polynomially many state bits can reach an error state is $\\mathsf{PSPACE}$-complete: the state graph has exponentially many states but a path can be guessed using polynomial space.",
        "**Connectivity with little memory.** Deciding whether two nodes are connected in a huge undirected network (a social graph streamed from disk) in $O(\\log n)$ extra memory is possible deterministically by Reingold's algorithm, though practical code uses a union-find structure instead.",
      ],
      mistakes: [
        "Counting the input tape toward the space bound: logarithmic space only makes sense if the input is read-only and not counted.",
        "Concluding that exponential time means exponential space: space can be reused.",
        "Thinking Savitch proves $\\mathsf P=\\mathsf{NP}$: it gives only the square for **space**; nothing similar is known for time.",
        "Believing $\\mathsf{NL}\\neq\\mathsf{coNL}$ because $\\mathsf{NP}\\neq\\mathsf{coNP}$ is expected: the two statements behave differently.",
        "Forgetting that the order of quantifiers matters in TQBF.",
      ],
      formulas: [
        "$\\mathsf L\\subseteq\\mathsf{NL}\\subseteq\\mathsf P\\subseteq\\mathsf{NP}\\subseteq\\mathsf{PSPACE}=\\mathsf{NPSPACE}\\subseteq\\mathsf{EXP}$",
        "Savitch: $\\mathsf{NSPACE}(s)\\subseteq\\mathsf{DSPACE}(s^2)$, depth $O(s)$, $O(s)$ bits per frame",
        "Immerman-Szelepcsényi: $\\mathsf{NSPACE}(s)=\\mathsf{coNSPACE}(s)$",
        "$\\mathsf{SPACE}(s)\\subseteq\\mathsf{TIME}(2^{O(s)})$; $\\mathsf{TIME}(t)\\subseteq\\mathsf{SPACE}(t)$",
      ],
      deep: {
        intro: [
          "**Alternation.** An **alternating** Turing machine has existential and universal states; $\\mathsf{AP}=\\mathsf{PSPACE}$ and $\\mathsf{AL}=\\mathsf P$ (alternating logarithmic space is polynomial time): alternating time corresponds to deterministic space.",
          "**Circuit classes.** $\\mathsf{NC}^1\\subseteq\\mathsf L\\subseteq\\mathsf{NL}\\subseteq\\mathsf{NC}^2$: problems solved by polynomial-size circuits of polylogarithmic depth are the highly parallelizable ones. Reachability is in $\\mathsf{NC}^2$ via repeated matrix squaring: $\\log n$ squarings of the adjacency matrix, each of logarithmic depth.",
          "**Time-space tradeoffs.** Recent work (Williams 2025) shows that any multitape Turing machine running in time $t$ can be simulated in space about $\\sqrt{t\\log t}$, a surprising improvement over the trivial bound $t$.",
        ],
        key: [
          "**$\\mathsf{AL}=\\mathsf P$ and $\\mathsf{AP}=\\mathsf{PSPACE}$.**",
          "**NC:** polylog depth parallel algorithms; reachability by matrix powering.",
          "**Time versus space:** time $t$ simulable in space about $\\sqrt{t\\log t}$.",
        ],
        example: [
          "**Matrix squaring.** For a graph of $n=1024$ vertices, $10$ Boolean matrix squarings of the adjacency matrix (with self-loops) give reachability within $1024$ steps.",
          "**Alternation.** A game in which the existential player moves at odd turns and the universal at even turns, with $p(n)$ moves, is decided by an alternating machine in polynomial time, matching $\\mathsf{PSPACE}$.",
          "**Tradeoff.** For $t=10^{12}$ steps the simulation uses about $\\sqrt{10^{12}\\cdot40}\\approx6\\times10^6$ cells instead of $10^{12}$.",
        ],
        mistakes: [
          "Using the matrix squaring algorithm in logarithmic **space**: it is parallel-efficient but needs polynomial space.",
          "Treating the recent simulation as showing $\\mathsf P=\\mathsf{PSPACE}$.",
          "Confusing $\\mathsf{NC}$ (parallel time) with $\\mathsf L$ (sequential space).",
        ],
        formulas: [
          "$\\mathsf{AL}=\\mathsf P$, $\\mathsf{AP}=\\mathsf{PSPACE}$",
          "$\\mathsf{NC}^1\\subseteq\\mathsf L\\subseteq\\mathsf{NL}\\subseteq\\mathsf{NC}^2$",
          "$\\mathsf{TIME}(t)\\subseteq\\mathsf{SPACE}(\\sqrt{t\\log t})$ for multitape machines",
        ],
      },
      quiz: [
        mc("Basics", "Space complexity measures", "the memory cells a computation uses at one time", ["the number of steps", "the input length only", "the number of inputs"], "Excluding the read-only input."),
        mc("Basics", "Space can be reused, so a computation may", "run in exponential time but use only polynomial space", ["never repeat", "use more space than time", "use no space"], "Overwriting old values."),
        mc("Key ideas", "Savitch's theorem gives", "$\\mathsf{NSPACE}(s)\\subseteq\\mathsf{DSPACE}(s^2)$", ["$\\mathsf P=\\mathsf{NP}$", "$\\mathsf{NSPACE}(s)\\subseteq\\mathsf{DSPACE}(s)$", "$\\mathsf L=\\mathsf P$"], "Nondeterminism costs a square."),
        mc("Key ideas", "The $\\mathsf{NL}$-complete problem is", "directed graph reachability", ["SAT", "primality", "TQBF"], "Guess a path vertex by vertex."),
        mc("Worked examples", "For a $1024$-vertex graph, Savitch's recursion has depth", "$10$", ["$1024$", "$2$", "$100$"], "$\\log_21024$."),
        mc("Worked examples", "$\\forall x\\exists y\\,(x\\neq y)$ is", "true, taking $y=\\lnot x$", ["false", "unsatisfiable", "undefined"], "$y$ depends on $x$."),
        mc("Worked examples", "$\\exists y\\forall x\\,(x\\neq y)$ is", "false", ["true", "true for $y=0$", "true for $y=1$"], "No $y$ differs from both values of $x$.", true),
        mc("Theory and proofs", "TQBF is in $\\mathsf{PSPACE}$ because", "recursion over the quantifiers has depth $n$ and reuses space", ["it needs $2^n$ space", "it is in $\\mathsf P$", "formulas are short"], "Each level stores one bit."),
        mc("Theory and proofs", "The configuration graph of a space-$s$ machine has", "$2^{O(s)}$ vertices", ["$O(s)$ vertices", "$s^2$ vertices", "one vertex"], "Acceptance is reachability."),
        mc("Theory and proofs", "The Immerman-Szelepcsényi theorem proves", "$\\mathsf{NL}=\\mathsf{coNL}$", ["$\\mathsf{NL}=\\mathsf L$", "$\\mathsf{NP}=\\mathsf{coNP}$", "$\\mathsf P=\\mathsf{NP}$"], "By inductive counting.", true),
        mc("Common mistakes", "In logarithmic-space computation the input is", "read-only and not counted", ["counted", "copied", "written"], "Otherwise no sublinear space."),
        mc("Common mistakes", "Savitch's theorem implies", "$\\mathsf{NPSPACE}=\\mathsf{PSPACE}$ but says nothing about $\\mathsf P$ versus $\\mathsf{NP}$", ["$\\mathsf P=\\mathsf{NP}$", "$\\mathsf P\\neq\\mathsf{NP}$", "$\\mathsf L=\\mathsf{NL}$"], "Space is reusable, time is not."),
        mc("Common mistakes", "In TQBF swapping $\\exists$ and $\\forall$", "can change the truth value", ["never matters", "always makes it false", "always makes it true"], "Order of quantifiers matters.", true),
        mc("Quick reference", "The known chain of inclusions is", "$\\mathsf L\\subseteq\\mathsf{NL}\\subseteq\\mathsf P\\subseteq\\mathsf{NP}\\subseteq\\mathsf{PSPACE}\\subseteq\\mathsf{EXP}$", ["$\\mathsf{EXP}\\subseteq\\mathsf P$", "$\\mathsf{PSPACE}\\subseteq\\mathsf L$", "$\\mathsf{NP}\\subseteq\\mathsf L$"], "Some inclusion is strict, unknown which."),
        mc("Quick reference", "Generalized geography is", "$\\mathsf{PSPACE}$-complete", ["in $\\mathsf L$", "in $\\mathsf P$", "undecidable"], "A polynomial-length game."),
      ],
    },
    {
      id: "hardness-of-approximation-pcp-theorem-gap-reductions",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Hardness of Approximation: The PCP Theorem and Gap Reductions",
      keywords: ["pcp theorem probabilistically checkable proofs", "gap reductions and hardness of approximation", "max 3sat seven eighths hardness hastad", "inapproximability of clique and set cover", "unique games conjecture", "gap preserving reduction", "what is the pcp theorem", "why can some problems not be approximated"],
      intro: [
        "The previous guide showed that optimization problems like vertex cover have good approximations. **Hardness of approximation** asks the opposite question: how well can we do **at all** in polynomial time? For some problems, even getting close to the optimum is as hard as solving the problem exactly: assuming $\\mathsf P\\neq\\mathsf{NP}$, no polynomial algorithm beats a specific ratio, or any constant ratio at all.",
        "The tool is the **gap reduction**. To show that $\\rho$-approximating a maximization problem is $\\mathsf{NP}$-hard, give a polynomial map from SAT to instances whose optimum is **either** at least $c$ (if the formula is satisfiable) **or** at most $\\rho\\cdot c$ (if it is not). An algorithm that approximates within $\\rho$ could then tell the two cases apart, deciding SAT. Ordinary $\\mathsf{NP}$-hardness reductions preserve only yes/no, they do not create such a gap.",
        "The gap is produced by the **PCP theorem** (Arora, Lund, Motwani, Sudan, Szegedy, 1992): every problem in $\\mathsf{NP}$ has proofs that a randomized verifier can check by reading only a **constant number of bits** of the proof, at random positions, with soundness error $\\leq\\frac12$. This astonishing statement is equivalent to the claim that approximating MAX-3SAT within some constant factor is $\\mathsf{NP}$-hard.",
      ],
      key: [
        "**Approximation ratio threshold:** a problem is **hard to approximate within $\\rho$** if a polynomial $\\rho$-approximation would give $\\mathsf P=\\mathsf{NP}$.",
        "**Gap problem:** distinguish instances with $\\text{OPT}\\geq c$ from those with $\\text{OPT}\\leq\\rho c$; $\\mathsf{NP}$-hardness of the gap problem implies hardness of $\\rho$-approximation.",
        "**PCP theorem:** $\\mathsf{NP}=\\mathsf{PCP}[O(\\log n),O(1)]$: the verifier uses $O(\\log n)$ random bits and reads $O(1)$ proof bits.",
        "**MAX-3SAT:** a random assignment satisfies $\\frac78$ of the clauses on average; **Håstad (2001)**: it is $\\mathsf{NP}$-hard to do better than $\\frac78+\\varepsilon$.",
        "**Clique and independent set:** no $n^{1-\\varepsilon}$ approximation (Håstad, Zuckerman). **Set cover:** no $(1-\\varepsilon)\\ln n$ (Dinur-Steurer). **Vertex cover:** no $1.36$ (Dinur-Safra), and no $2-\\varepsilon$ if the Unique Games Conjecture holds.",
        "**Parallel repetition:** repeating a two-prover game $k$ times drives the error down exponentially, which is the engine behind many tight results.",
        "**Unique Games Conjecture (Khot 2002):** a specific gap problem is $\\mathsf{NP}$-hard; it would give optimal hardness for MAX-CUT ($0.878$), vertex cover ($2$) and many others.",
      ],
      theory: [
        "**Why this is surprising.** A proof of length $n^{100}$ can be checked with confidence $\\frac12$ by looking at, say, **3 bits**, chosen at random. A single flipped bit anywhere has little chance of being noticed, so the proof must be encoded redundantly: it is essentially an error-correcting code in which every wrong claim leaves errors in a **constant fraction** of the positions. The theorem says such encodings exist for all of $\\mathsf{NP}$.",
        "**From PCP to a gap.** Take the verifier on input $x$ and a random string $r$; it reads $q=3$ bits at positions $i_1,i_2,i_3$ and accepts according to a predicate of those three bits. For each $r$ write the predicate as a constant-size set of 3-clauses over the proof-bit variables. If $x\\in L$ a proof exists that satisfies **all** the clauses; if $x\\notin L$ every proof makes at least half of the random strings reject, so a constant **fraction** of the clauses is violated. This is exactly a gap for MAX-3SAT: all clauses satisfiable versus at most $(1-\\delta)$ of them.",
        "**Why $\\frac78$ is the limit.** A clause with three distinct literals is false for exactly $1$ of the $8$ assignments to its variables, so a random assignment satisfies it with probability $\\frac78$. Håstad's theorem says that on satisfiable instances one cannot even find an assignment satisfying $\\frac78+\\varepsilon$ of the clauses in polynomial time: random guessing is **optimal**. His proof uses a PCP verifier that reads **three** bits and accepts if their parity matches a target, with completeness $1-\\varepsilon$ and soundness $\\frac12+\\varepsilon$.",
        "**The hardness landscape.** Problems differ widely: some have a PTAS (knapsack, Euclidean TSP), some have an approximation with a constant ratio that cannot be improved (MAX-3SAT: $\\frac78$; vertex cover: $2$ under UGC), some are stuck at logarithmic ratios (set cover), and some have no good approximation at all (clique, coloring: no $n^{1-\\varepsilon}$). The PCP machinery sorts them: each tight result comes from a PCP with a specific query structure.",
      ],
      proofs: [
        "**Gap reductions imply hardness.** Suppose a polynomial algorithm approximated MAX-3SAT within $1-\\delta$. Run it on the instance from the PCP reduction. If $x\\in L$ the optimum satisfies all clauses and the algorithm returns more than a $(1-\\delta)$ fraction; if $x\\notin L$ the optimum satisfies at most $(1-\\delta')$ of them and the algorithm cannot exceed that. Comparing the result with the threshold decides $L$, an $\\mathsf{NP}$-hard problem in polynomial time, so $\\mathsf P=\\mathsf{NP}$.",
        "**A random assignment satisfies 7/8.** For a clause $(\\ell_1\\lor\\ell_2\\lor\\ell_3)$ over three distinct variables the only falsifying assignment is the one making all three literals false, which has probability $\\frac18$. By linearity of expectation a random assignment satisfies $\\frac78m$ clauses on average. For the $8$ clauses covering all sign patterns of $x,y,z$, **every** assignment falsifies exactly one clause, so the best possible is $7$ of $8$: the instance is far from satisfiable, with the gap $1$ versus $\\frac78$.",
        "**Derandomizing: the method of conditional expectations.** Fix the variables one at a time, choosing the value that keeps the conditional expected number of satisfied clauses from decreasing. Starting from the expectation $\\frac78m$, after fixing all variables the actual number satisfied is at least $\\frac78m$. So a deterministic polynomial algorithm achieves ratio $\\frac78$ and Håstad's theorem shows that this is the best possible.",
        "**Error reduction by repetition.** A PCP verifier with soundness $\\frac12$ that reads $3$ bits can be repeated $k$ times independently (reading $3k$ bits) to get soundness $2^{-k}$: with $k=10$ the error is $2^{-10}=0.00098$ using $30$ bits; with $k=20$, $9.5\\times10^{-7}$ using $60$ bits. The proof length stays polynomial because the randomness grows only to $O(k\\log n)$.",
        "**Clique needs the full power of PCPs.** Build a graph whose vertices are the accepting local views $(r,\\text{answers})$ of the verifier, with an edge between two views if they agree on every proof position they both read. A clique of size $N$ (the number of random strings) is exactly a consistent proof accepted on **all** random strings; with soundness $s$, cliques have size at most $sN$. Amplifying the soundness to $n^{-\\varepsilon}$ by repetition gives the $n^{1-\\varepsilon}$ hardness of clique.",
        "**Vertex cover: 2 versus 1.36.** The matching algorithm gives $2$. The Dinur-Safra theorem shows that approximating vertex cover better than $10\\sqrt5-21\\approx1.36$ is $\\mathsf{NP}$-hard. Under the Unique Games Conjecture Khot and Regev proved that $2-\\varepsilon$ is hard, matching the algorithm exactly. The gap between $1.36$ and $2$ in the unconditional world is open.",
      ],
      example: [
        "**Why we stop optimizing.** A logistics company knows its routing problem is hard to approximate (for example, the directed version of TSP with arbitrary costs has no constant-factor approximation unless $\\mathsf P=\\mathsf{NP}$): it uses heuristics and instance structure, not worst-case guarantees.",
        "**Random guessing as the optimum.** For MAX-3SAT-like constraint problems with $3$ variables per constraint, an algorithm can be proud of reaching $\\frac78$ **only** because nothing better is possible in polynomial time unless $\\mathsf P=\\mathsf{NP}$.",
        "**Probabilistic proofs in practice.** Succinct proof systems used in cryptographic protocols (SNARKs) descend from PCPs: a verifier checks a short proof of a huge computation by reading a few random places.",
      ],
      mistakes: [
        "Treating a hardness result as meaning \"no algorithm works on any instance\": it is about **worst-case** guarantees.",
        "Forgetting that hardness-of-approximation results depend on assumptions ($\\mathsf P\\neq\\mathsf{NP}$, or the Unique Games Conjecture).",
        "Confusing the PCP theorem (a fact about proof checking) with the hardness of approximation it implies.",
        "Believing that the verifier reads a constant fraction of the proof: it reads only a constant **number** of bits.",
        "Applying $\\frac78$ to clauses with fewer than three distinct variables: a clause with two literals is satisfied with probability $\\frac34$.",
      ],
      formulas: [
        "$\\mathsf{NP}=\\mathsf{PCP}[O(\\log n),O(1)]$",
        "random assignment: $\\Pr[\\text{clause with }k\\text{ distinct literals true}]=1-2^{-k}$ ($\\frac78$ for $k=3$)",
        "gap problem: $\\text{OPT}\\geq c$ versus $\\text{OPT}\\leq\\rho c$",
        "repetition: soundness $s\\to s^k$ with $k$ times as many queries",
      ],
      deep: {
        intro: [
          "**Label Cover and parallel repetition.** Many tight reductions start from **Label Cover**, a two-prover game: a verifier asks two provers correlated questions and checks consistency of their answers. Raz's **parallel repetition theorem** (1998) proves that repeating the game in parallel $k$ times reduces the provers' winning probability exponentially in $k$.",
          "**Dinur's combinatorial proof.** The original proof of the PCP theorem was algebraic and long. Dinur (2006) gave a short combinatorial proof by **gap amplification**: a constraint graph is repeatedly transformed so that the fraction of violated constraints doubles at each step, while its size grows only by a constant factor.",
          "**Hardness of approximation and cryptography.** PCP-based results also underlie **succinct arguments** and **zero-knowledge proofs** of large computations, where the prover commits to a long proof and the verifier queries a few locations.",
        ],
        key: [
          "**Parallel repetition (Raz):** error falls exponentially in the number of rounds.",
          "**Gap amplification (Dinur):** double the gap each round.",
          "**SNARKs** are practical descendants of PCPs.",
        ],
        example: [
          "**Gap amplification.** If a constraint graph has $1\\%$ violated constraints in the unsatisfiable case, each round doubles that fraction until it reaches a constant (after about seven rounds $1\\%$ has grown past $100\\%$ of what is needed, so it is capped at a constant), while the instance size grows by a constant factor per round, so $\\Theta(\\log n)$ rounds keep it polynomial.",
          "**Repetition numbers.** A game with value $\\frac12$ repeated $20$ times in parallel has value roughly $2^{-\\Omega(20)}$, less than $10^{-6}$ in the typical case.",
          "**Succinct proof.** A computation of $10^9$ steps can be certified by a proof checked by reading a few hundred locations, rather than redoing the computation.",
        ],
        mistakes: [
          "Thinking parallel repetition is exactly multiplicative: the value can fall slower than $s^k$ for some games.",
          "Assuming PCP-based SNARKs are unconditionally secure: they rely on cryptographic assumptions.",
          "Treating Dinur's proof as shorter in every respect: the gap amplification step is combinatorial but delicate.",
        ],
        formulas: [
          "Raz: value$(G^{\\otimes k})\\leq2^{-\\Omega(k)}$ for games with value $<1$",
          "Dinur: gap doubles per round, size grows by a constant",
          "SNARK verifier: polylogarithmic time, short proof",
        ],
      },
      quiz: [
        mc("Basics", "Hardness of approximation shows that", "even getting close to the optimum is $\\mathsf{NP}$-hard for some problems", ["all problems are easy to approximate", "$\\mathsf P=\\mathsf{NP}$", "every algorithm is exponential"], "Worst-case guarantees are impossible."),
        mc("Basics", "The PCP theorem says that proofs for $\\mathsf{NP}$ can be checked by", "reading only a constant number of bits at random positions", ["reading the whole proof", "reading half of the proof", "running a quantum computer"], "With $O(\\log n)$ random bits."),
        mc("Key ideas", "A gap reduction maps a formula to an optimization instance whose optimum is", "at least $c$ if satisfiable, at most $\\rho c$ if not", ["always $c$", "random", "zero"], "The gap separates yes from no."),
        mc("Key ideas", "A random assignment satisfies what fraction of 3-literal clauses (distinct variables)?", "$\\frac78$", ["$\\frac12$", "$\\frac34$", "$\\frac14$"], "One of $8$ assignments falsifies the clause."),
        mc("Worked examples", "The $8$ clauses covering all sign patterns of $x,y,z$ have a best assignment satisfying", "$7$ of the $8$", ["all $8$", "$4$", "$6$"], "Each assignment falsifies exactly one."),
        mc("Worked examples", "A verifier with soundness $\\frac12$ repeated $10$ times has soundness", "$2^{-10}\\approx0.001$", ["$\\frac12$", "$\\frac1{20}$", "$10^{-6}$"], "Independent repetitions multiply."),
        mc("Worked examples", "The method of conditional expectations yields", "a deterministic $\\frac78$-approximation", ["a random algorithm", "a $\\frac12$-approximation", "an exact algorithm"], "Fix variables greedily by conditional expectation.", true),
        mc("Theory and proofs", "Håstad proved that for MAX-3SAT, achieving more than $\\frac78+\\varepsilon$ is", "$\\mathsf{NP}$-hard", ["easy", "impossible", "unknown"], "Random assignment is optimal."),
        mc("Theory and proofs", "A gap-producing reduction followed by a $\\rho$-approximation algorithm", "would decide an $\\mathsf{NP}$-hard problem in polynomial time", ["gives a faster SAT solver", "is impossible to define", "proves $\\mathsf P\\neq\\mathsf{NP}$"], "So $\\mathsf P=\\mathsf{NP}$."),
        mc("Theory and proofs", "Under the Unique Games Conjecture vertex cover cannot be approximated better than", "$2-\\varepsilon$", ["$1.1$", "$1.36$ only", "$\\ln n$"], "Matching the simple algorithm.", true),
        mc("Common mistakes", "A hardness-of-approximation result is a statement about", "worst-case instances", ["all instances", "average instances", "small instances"], "Easy instances exist."),
        mc("Common mistakes", "The PCP verifier reads", "a constant number of bits, not a constant fraction of the proof", ["half of the proof", "the whole proof", "no bits"], "That is the surprise."),
        mc("Common mistakes", "A clause with two distinct literals is satisfied by a random assignment with probability", "$\\frac34$", ["$\\frac78$", "$\\frac12$", "$1$"], "$1-2^{-2}$.", true),
        mc("Quick reference", "Set cover cannot be approximated better than", "$(1-\\varepsilon)\\ln n$ unless $\\mathsf P=\\mathsf{NP}$", ["$2$", "$1.5$", "a constant only"], "Dinur-Steurer."),
        mc("Quick reference", "Clique cannot be approximated within", "$n^{1-\\varepsilon}$ (unless $\\mathsf P=\\mathsf{NP}$)", ["$2$", "$\\ln n$", "$1.01$"], "Håstad, Zuckerman."),
      ],
    },
    {
      id: "interactive-proofs-ip-pspace-sumcheck-graph-non-isomorphism",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Interactive Proofs: IP = PSPACE, the Sumcheck Protocol and Graph Non-Isomorphism",
      keywords: ["interactive proof systems prover and verifier", "ip equals pspace shamir theorem", "sumcheck protocol with random challenges", "graph non isomorphism interactive protocol", "arthur merlin protocols and public coins", "completeness and soundness of a proof system", "multi prover interactive proofs mip equals nexp", "what is an interactive proof", "how can a verifier check a proof by asking random questions"],
      intro: [
        "In an $\\mathsf{NP}$ proof the prover writes down a certificate and the verifier checks it, with no conversation. An **interactive proof** lets a **randomized polynomial-time verifier** talk with an all-powerful but untrusted **prover** over several rounds. The verifier sends random challenges and the prover answers. We ask for two properties: **completeness** (if the claim is true, an honest prover convinces the verifier with high probability) and **soundness** (if it is false, no prover, however clever or dishonest, convinces the verifier except with small probability).",
        "Randomness and interaction are very powerful together. The class $\\mathsf{IP}$ of languages with such protocols contains problems that are not known to be in $\\mathsf{NP}$, such as **graph non-isomorphism**, and in 1990 Shamir proved the astonishing **$\\mathsf{IP}=\\mathsf{PSPACE}$**: everything solvable in polynomial space (including who wins a perfect-play game) has a short interactive proof.",
        "The technique behind it is **arithmetization**: translate a Boolean statement into a polynomial over a finite field, and check claims about polynomials by evaluating them at **random points**, since two different low-degree polynomials rarely agree at a random point. The **sumcheck protocol** of Lund, Fortnow, Karloff and Nisan is the central building block, and it underlies modern proof systems for verifiable computation.",
      ],
      key: [
        "**Completeness:** if $x\\in L$, the honest prover makes the verifier accept with probability $\\geq\\frac23$. **Soundness:** if $x\\notin L$, every prover makes it accept with probability $\\leq\\frac13$.",
        "**$\\mathsf{IP}$:** languages with a polynomial-round interactive proof with a probabilistic polynomial-time verifier. $\\mathsf{NP}\\subseteq\\mathsf{IP}$ (the prover sends the certificate) and $\\mathsf{IP}=\\mathsf{PSPACE}$.",
        "**Public coins (Arthur-Merlin):** protocols where the verifier's messages are just random bits. Goldwasser-Sipser showed that private coins give no more power than public coins (at the cost of more rounds); $\\mathsf{AM}$ allows a constant number of rounds.",
        "**Graph non-isomorphism (GNI):** the verifier picks one of the two graphs at random, relabels it randomly and sends it; the prover must say which graph it came from. If the graphs are non-isomorphic the prover always answers correctly; if they are isomorphic it can only guess, so it is right with probability $\\frac12$.",
        "**Sumcheck:** to verify $H=\\sum_{x\\in\\{0,1\\}^n}g(x)$ for a low-degree polynomial $g$, the prover sends a univariate polynomial one variable at a time, and the verifier checks consistency and substitutes a random field element, ending with **one** evaluation of $g$.",
        "**Soundness by Schwartz-Zippel:** a nonzero polynomial of degree $d$ over a field $\\mathbb F$ vanishes at a random point with probability at most $d/|\\mathbb F|$.",
        "**$\\mathsf{MIP}=\\mathsf{NEXP}$:** with two provers who cannot communicate, the verifier checks even exponentially long proofs, which leads to the PCP theorem.",
      ],
      theory: [
        "**Why interaction needs randomness.** A deterministic verifier can predict every prover answer, so the conversation could be replaced by one written transcript that is checked, which gives only $\\mathsf{NP}$. Randomness is what makes the prover commit before it knows the challenge; any lie must survive a question it cannot anticipate. Without randomness $\\mathsf{IP}=\\mathsf{NP}$; with it, $\\mathsf{IP}=\\mathsf{PSPACE}$.",
        "**Arithmetization.** Replace the Boolean connectives by polynomial operations: $\\lnot a\\mapsto1-a$, $a\\land b\\mapsto ab$, $a\\lor b\\mapsto a+b-ab$. A formula $\\varphi$ becomes a polynomial $g_\\varphi$ that agrees with it on $\\{0,1\\}^n$; the number of satisfying assignments equals $\\sum_{x\\in\\{0,1\\}^n}g_\\varphi(x)$. So \"the formula has exactly $k$ satisfying assignments\" (a $\\#\\mathsf P$ statement, much harder than $\\mathsf{NP}$) can be checked by sumcheck. Quantifiers become sums $\\sum$ (for $\\exists$) and products $\\prod$ (for $\\forall$), which extends this to TQBF and hence to $\\mathsf{PSPACE}$.",
        "**The sumcheck idea.** To check $H=\\sum_{x_1,\\dots,x_n}g(x_1,\\dots,x_n)$ the prover sends $g_1(X)=\\sum_{x_2..x_n}g(X,x_2,\\dots,x_n)$, a univariate polynomial of degree at most $d$. The verifier checks that $g_1(0)+g_1(1)=H$, picks a random $r_1\\in\\mathbb F$ and recurses on the **smaller** claim $g_1(r_1)=\\sum_{x_2..x_n}g(r_1,x_2,\\dots)$. After $n$ rounds one claim remains: a single value of $g$ at a random point $(r_1,\\dots,r_n)$, which the verifier computes itself.",
        "**Why cheating fails.** If $H$ is wrong, then the prover's $g_1$ must differ from the true polynomial (otherwise $g_1(0)+g_1(1)\\neq H$ would show). Two different polynomials of degree $d$ agree on at most $d$ points, so the random $r_1$ exposes the difference except with probability $\\leq d/|\\mathbb F|$, and the wrong claim must again be defended in the next round. A union bound over $n$ rounds gives soundness error $\\leq nd/|\\mathbb F|$, tiny for a large field.",
      ],
      proofs: [
        "**Graph non-isomorphism, the protocol.** Given graphs $G_0,G_1$ on $n$ vertices, the verifier picks $b\\in\\{0,1\\}$ at random and a random permutation $\\pi$, sends $H=\\pi(G_b)$ and asks the prover for $b$. If $G_0\\not\\cong G_1$, $H$ is isomorphic to exactly one of them and the all-powerful prover finds $b$ always: completeness $1$. If $G_0\\cong G_1$, then $H$ has the same distribution whatever $b$ is, so the prover knows nothing about $b$ and answers correctly with probability exactly $\\frac12$.",
        "**Amplifying soundness.** Repeat the graph protocol $k$ times independently: if the graphs are isomorphic the prover passes all $k$ rounds with probability $2^{-k}$: $\\frac12$ for $k=1$, $0.03125$ for $k=5$, $0.00098$ for $k=10$ and $9.5\\times10^{-7}$ for $k=20$, while the honest prover still passes always. The verifier does only polynomial work, even though it cannot itself decide isomorphism.",
        "**Sumcheck with numbers, round 1.** Let $g(x_1,x_2,x_3)=x_1x_2+x_2x_3+x_1+2$ over a large field. The claim is $H=\\sum_{x\\in\\{0,1\\}^3}g=24$. The honest prover sends $g_1(X)=\\sum_{x_2,x_3}g(X,x_2,x_3)=9+6X$. The verifier checks $g_1(0)+g_1(1)=9+15=24=H$. It picks $r_1=5$ and now needs to verify the claim $g_1(5)=39$.",
        "**Round 2 and 3.** The prover sends $g_2(Y)=\\sum_{x_3}g(5,Y,x_3)=14+11Y$. Check: $g_2(0)+g_2(1)=14+25=39$, equal to the claim. The verifier picks $r_2=3$ and the new claim is $g_2(3)=47$. The prover sends $g_3(Z)=g(5,3,Z)=22+3Z$ with $g_3(0)+g_3(1)=22+25=47$ as required. For the last step the verifier picks $r_3=7$ and computes $g(5,3,7)=43$ itself, which equals $g_3(7)=22+21=43$: accepted.",
        "**A lying prover is caught.** Suppose the prover claims $H'=25$ instead of $24$. It must send a $g_1'$ with $g_1'(0)+g_1'(1)=25$; the true $g_1=9+6X$ has sum $24$, so $g_1'\\neq g_1$ and the two linear polynomials agree at most at one point. The verifier picks $r_1$ at random from a field of size $p$: with probability at least $1-\\frac1p$ they differ at $r_1$, and the false claim is carried to the next round. In the last round the verifier evaluates $g$ itself and rejects. Each variable has degree $d=1$ in $g$, so the total error is $\\leq\\frac{nd}{p}=\\frac3p$: for $p=10^9+7$ it is below $10^{-8}$.",
        "**Why IP contains PSPACE (outline).** TQBF is $\\mathsf{PSPACE}$-complete. Arithmetize $\\exists x_1\\forall x_2\\ldots\\varphi$ as an expression with sums and products over $x_i\\in\\{0,1\\}$. The difficulty is that products double the degree each time. Shamir's fix is to **linearize** after each quantifier: replace the polynomial by one that is linear in each variable and agrees on $\\{0,1\\}$. Then the sumcheck-like protocol runs over a field of size $2^{\\Theta(n)}$ with low degree, and the verifier works in polynomial time.",
      ],
      example: [
        "**Verifiable computation.** A cloud server runs a huge computation and sends the answer plus a short interactive proof; the client checks it with a few random challenges at a cost far below redoing the work (the **GKR protocol** is built on sumcheck).",
        "**Proving a negative.** Convincing someone that two images or molecular graphs are **not** the same shape up to relabeling, without a short certificate, is exactly graph non-isomorphism: the verifier's random relabeling challenge forces the prover to show it can tell them apart.",
        "**Zero-knowledge.** The same random-challenge style appears in the next guides: a prover convinces a verifier that a statement is true while revealing nothing else.",
      ],
      mistakes: [
        "Thinking that a prover with unlimited power must be believed: soundness protects against **every** prover, including computationally unbounded ones.",
        "Forgetting that the verifier's randomness must be hidden from the prover (private coins) in protocols like graph non-isomorphism.",
        "Reusing the same random challenge across rounds, which destroys the independence behind $2^{-k}$.",
        "Using a small field in sumcheck: the soundness error $nd/|\\mathbb F|$ is only small for a large field.",
        "Assuming $\\mathsf{IP}$ is about the prover's running time: the prover is unbounded, the verifier is polynomial.",
      ],
      formulas: [
        "$\\mathsf{IP}=\\mathsf{PSPACE}$; $\\mathsf{MIP}=\\mathsf{NEXP}$; $\\mathsf{AM}\\subseteq\\mathsf{IP}$",
        "sumcheck: $g_i(0)+g_i(1)=$ previous claim; error $\\leq nd/|\\mathbb F|$",
        "Schwartz-Zippel: $\\Pr[p(r)=0]\\leq d/|\\mathbb F|$",
        "GNI: soundness error $2^{-k}$ after $k$ rounds",
        "arithmetization: $\\lnot a=1-a$, $a\\land b=ab$, $a\\lor b=a+b-ab$",
      ],
      deep: {
        intro: [
          "**Zero knowledge.** An interactive proof is **zero-knowledge** if the verifier learns nothing except that the statement is true: whatever it sees could have been simulated without the prover. Goldreich, Micali and Wigderson showed that every language in $\\mathsf{NP}$ has a zero-knowledge proof assuming one-way functions exist, using a graph 3-coloring protocol.",
          "**Multi-prover and PCPs.** With two non-communicating provers the verifier can cross-check answers, reaching $\\mathsf{NEXP}$. Cutting the interaction down gives the PCP theorem: the provers' answers become a fixed proof string.",
          "**Quantum.** $\\mathsf{MIP}^*$ (provers that share entanglement) equals $\\mathsf{RE}$, the recursively enumerable languages, including the halting problem (Ji, Natarajan, Vidick, Wright, Yuen, 2020): entanglement makes verification enormously more powerful.",
        ],
        key: [
          "**Zero-knowledge:** the proof reveals nothing beyond truth.",
          "**MIP = NEXP:** two provers check exponential-length proofs.",
          "**MIP* = RE:** entangled provers verify even the halting problem.",
        ],
        example: [
          "**3-coloring protocol.** The prover colors the graph, randomly permutes the colors and commits to every vertex color; the verifier asks to open one random edge. With $m$ edges, after $m^2$ rounds a cheating prover is caught except with probability $\\leq e^{-m}$, yet each opened pair of colors is just two random distinct colors.",
          "**Two provers.** The verifier asks prover 1 about a variable and prover 2 about the clause containing it; consistency of the answers catches lying with constant probability per round.",
          "**Halting.** The $\\mathsf{MIP}^*=\\mathsf{RE}$ theorem means that a polynomial-time verifier can be convinced that a program halts, with entangled provers, a task impossible for any classical verifier.",
        ],
        mistakes: [
          "Believing zero-knowledge proofs are only theoretical: they are widely used in blockchains and credentials.",
          "Thinking $\\mathsf{MIP}^*=\\mathsf{RE}$ lets a verifier **solve** the halting problem: it only checks claims for which a prover is told the answer.",
          "Treating soundness as computational in the information-theoretic setting: here it holds against unbounded provers.",
        ],
        formulas: [
          "ZK: simulator produces a view indistinguishable from the real one",
          "$\\mathsf{MIP}=\\mathsf{NEXP}$, $\\mathsf{MIP}^*=\\mathsf{RE}$",
          "3-coloring ZK: error $\\leq(1-1/m)^k$ after $k$ rounds",
        ],
      },
      quiz: [
        mc("Basics", "In an interactive proof the prover is", "computationally unbounded but not trusted", ["polynomial time and trusted", "absent", "deterministic and weak"], "Soundness holds against all provers."),
        mc("Basics", "Completeness of a proof system means", "true statements are accepted (with high probability) when the prover is honest", ["false statements are rejected", "the verifier is random", "the proof is short"], "The honest prover wins."),
        mc("Key ideas", "Shamir's theorem states", "$\\mathsf{IP}=\\mathsf{PSPACE}$", ["$\\mathsf{IP}=\\mathsf{NP}$", "$\\mathsf{IP}=\\mathsf P$", "$\\mathsf{IP}=\\mathsf{EXP}$"], "Interactive proofs capture polynomial space."),
        mc("Key ideas", "The Schwartz-Zippel lemma bounds the chance that a random point is a root of a nonzero degree-$d$ polynomial by", "$d/|\\mathbb F|$", ["$\\frac12$", "$1/d$", "$|\\mathbb F|/d$"], "Few roots relative to the field."),
        mc("Worked examples", "In the graph non-isomorphism protocol, if the graphs ARE isomorphic the prover answers correctly with probability", "$\\frac12$", ["$1$", "$0$", "$\\frac14$"], "It can only guess $b$."),
        mc("Worked examples", "After $10$ independent rounds of the GNI protocol a cheating prover (isomorphic graphs) passes with probability", "$2^{-10}\\approx0.001$", ["$\\frac12$", "$\\frac1{10}$", "$10^{-6}$"], "Independent rounds multiply."),
        mc("Worked examples", "In the sumcheck example the first polynomial $g_1(X)=9+6X$ satisfies $g_1(0)+g_1(1)=$", "$24$", ["$15$", "$9$", "$39$"], "$9+15$, the claimed total.", true),
        mc("Theory and proofs", "Arithmetization turns the Boolean AND $a\\land b$ into", "$ab$", ["$a+b$", "$1-a$", "$a-b$"], "A polynomial agreeing on $\\{0,1\\}$."),
        mc("Theory and proofs", "In sumcheck, a false claim is exposed because", "two different low-degree polynomials rarely agree at a random point", ["the prover is slow", "the verifier is deterministic", "the field is small"], "Schwartz-Zippel."),
        mc("Theory and proofs", "Without randomness, interactive proofs only capture", "$\\mathsf{NP}$", ["$\\mathsf{PSPACE}$", "$\\mathsf{EXP}$", "nothing"], "A deterministic conversation collapses to a certificate.", true),
        mc("Common mistakes", "Soundness in an interactive proof must hold against", "every prover, including unbounded ones", ["only honest provers", "only polynomial-time provers", "no provers"], "It is information-theoretic."),
        mc("Common mistakes", "A small field makes the sumcheck soundness error", "too large to be meaningful", ["smaller", "zero", "irrelevant"], "The error is $nd/|\\mathbb F|$."),
        mc("Common mistakes", "In the GNI protocol the verifier must keep $b$", "secret from the prover", ["public", "equal to $0$", "equal to the prover's answer"], "Otherwise the prover can answer without distinguishing the graphs.", true),
        mc("Quick reference", "$\\mathsf{MIP}$ (two provers) equals", "$\\mathsf{NEXP}$", ["$\\mathsf{NP}$", "$\\mathsf{PSPACE}$", "$\\mathsf P$"], "Babai, Fortnow, Lund."),
        mc("Quick reference", "$\\mathsf{MIP}^*$ with entangled provers equals", "$\\mathsf{RE}$", ["$\\mathsf{NP}$", "$\\mathsf{PSPACE}$", "$\\mathsf{EXP}$"], "Ji, Natarajan, Vidick, Wright and Yuen (2020)."),
      ],
    },
  );

  const ellipse = (cx, cy, rx, ry, cls) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="${cls}"/>`;

  // ---- P versus NP: the class picture; brute force growth. ----
  const classPicture = (() => {
    let inner = ellipse(190, 120, 160, 100, "fg-fill-a") + ellipse(290, 120, 160, 100, "fg-fill-b");
    inner += ellipse(240, 120, 70, 46, "fg-fill-c");
    inner += text(120, 50, "NP", label("fg-ta", "middle", 14)) + text(360, 50, "coNP", label("fg-tb", "middle", 14));
    inner += text(240, 118, "P", label("fg-tc", "middle", 16)) + text(240, 138, "(easy)", label("fg-tm", "middle", 11));
    inner += text(96, 126, "SAT, clique,", label("fg-t", "middle", 11)) + text(96, 142, "subset sum", label("fg-t", "middle", 11)) + text(96, 160, "(NP-complete)", label("fg-tm", "middle", 10));
    inner += text(384, 126, "UNSAT,", label("fg-t", "middle", 11)) + text(384, 142, "tautologies", label("fg-t", "middle", 11));
    inner += text(240, 186, "factoring, graph isomorphism: in the overlap, suspected not in P", label("fg-tm", "middle", 10));
    inner += text(240, 232, "P ⊆ NP ∩ coNP; whether any inclusion is strict is unknown", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A Venn diagram of the classes NP and coNP overlapping, with P inside the overlap; NP-complete problems such as SAT sit in NP outside the overlap, UNSAT sits in coNP, and factoring and graph isomorphism are in the overlap", { w: 480, h: 246 });
  })();
  const brute = (() => {
    const c = chart({ x: [0, 70], y: [-4, 12], pad: { l: 44, r: 16, t: 24, b: 40 } });
    let inner = c.axes({ xlabel: "number of items n", ylabel: "log10 of seconds", origin: false, xticks: [[0], [20], [40], [60]], yticks: [[0], [5], [10]] });
    inner += c.line(0, -9, 70, 70 * Math.log10(2) - 9, "fg-b");
    inner += c.line(0, 7.5, 70, 7.5, "fg-c", true) + c.text(1, 8.2, "one year", label("fg-tc", "start", 11));
    [[20, "1 ms"], [40, "18 minutes"], [60, "36 years"]].forEach(([n, t]) => {
      const y = n * Math.log10(2) - 9;
      inner += c.point(n, y, "fg-dot", 4.5) + c.text(n - 1.5, y + 1.0, `n=${n}: ${t}`, label("fg-tb", "end", 11));
    });
    return c.wrap(inner, "Chart of log base ten of the running time in seconds against n for trying all 2 to the n subsets at a billion checks per second: a straight line through n equals 20 at one millisecond, n equals 40 at eighteen minutes and n equals 60 at thirty-six years");
  })();
  FIGURES["p-versus-np-verifiers-certificates-cook-levin"] = [
    { section: "Key ideas", caption: "P sits inside NP and coNP; NP-complete problems are the hardest in NP.", svg: classPicture },
    { section: "Worked examples", caption: "Brute force doubles with every item: 2^60 subsets take decades.", svg: brute },
  ];

  // ---- NP-completeness: reduction chain; the 3-SAT graph. ----
  const chain = (() => {
    const names = [["SAT", 20], ["3-SAT", 138], ["Independent set", 256]];
    let inner = "";
    names.forEach(([n, x]) => { inner += rect(x, 30, 100, 40, "fg-fill-a", 6) + text(x + 50, 55, n, label("fg-ta", "middle", 12)); });
    inner += arrow(120, 50, 138, 50, "fg-ink") + arrow(238, 50, 256, 50, "fg-ink");
    inner += rect(380, 8, 90, 34, "fg-fill-c", 6) + text(425, 29, "Vertex cover", label("fg-tc", "middle", 11)) + rect(380, 58, 90, 34, "fg-fill-c", 6) + text(425, 79, "Clique", label("fg-tc", "middle", 11));
    inner += arrow(356, 42, 380, 28, "fg-ink") + arrow(356, 58, 380, 74, "fg-ink");
    inner += text(240, 130, "A ≤p B: a polynomial map f with x ∈ A ⇔ f(x) ∈ B", label("fg-t", "middle", 13));
    inner += text(240, 156, "to prove B hard, reduce FROM a known hard problem TO B", label("fg-tb", "middle", 12));
    inner += text(240, 184, "complement of an independent set is a vertex cover: k becomes n - k", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A chain of reductions: SAT reduces to 3-SAT, which reduces to independent set, which reduces to vertex cover and to clique; a reduction A to B maps yes instances to yes instances and no instances to no instances in polynomial time", { w: 480, h: 200 });
  })();
  const satGraph = (() => {
    const centers = [[84, 78], [396, 78], [240, 196]];
    const clauses = [["x1", "x2", "x3"], ["¬x1", "¬x2", "x3"], ["x1", "¬x2", "¬x3"]];
    const off = [[0, -30], [-30, 22], [30, 22]];
    const pos = clauses.map((cl, k) => cl.map((l, i) => [centers[k][0] + off[i][0], centers[k][1] + off[i][1]]));
    const chosen = new Set(["0-2", "1-2", "2-1"]);
    let inner = "";
    const conflicts = [[[0, 0], [1, 0]], [[0, 1], [1, 1]], [[0, 1], [2, 1]], [[0, 2], [2, 2]], [[1, 2], [2, 2]], [[1, 0], [2, 0]]];
    conflicts.forEach(([a, b]) => { inner += line(pos[a[0]][a[1]][0], pos[a[0]][a[1]][1], pos[b[0]][b[1]][0], pos[b[0]][b[1]][1], "fg-axis"); });
    pos.forEach((tri) => { inner += line(...tri[0], ...tri[1], "fg-ink") + line(...tri[1], ...tri[2], "fg-ink") + line(...tri[0], ...tri[2], "fg-ink"); });
    pos.forEach((tri, k) => tri.forEach(([x, y], i) => { inner += circle(x, y, 15, chosen.has(`${k}-${i}`) ? "fg-fill-c" : "fg-fill-a") + text(x, y + 4, clauses[k][i], label("fg-t", "middle", 11)); }));
    inner += text(84, 12, "clause 1", label("fg-tm", "middle", 11)) + text(396, 12, "clause 2", label("fg-tm", "middle", 11)) + text(240, 148, "clause 3", label("fg-tm", "middle", 11));
    inner += text(240, 246, "green: independent set of size 3  →  x3 = true, x2 = false satisfies all clauses", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A graph with nine vertices, one triangle for each of the three clauses, and edges joining complementary literals in different clauses; the three green vertices x3 in clause one, x3 in clause two and not x2 in clause three form an independent set of size three", { w: 480, h: 256 });
  })();
  FIGURES["np-completeness-polynomial-reductions-3sat-clique-vertex-cover"] = [
    { section: "Key ideas", caption: "NP-completeness spreads along a chain of reductions.", svg: chain },
    { section: "Worked examples", caption: "The 3-SAT graph: a size-3 independent set is a satisfying assignment.", svg: satGraph },
  ];

  // ---- Space complexity: nested classes; the Savitch recursion tree. ----
  const nested = (() => {
    const names = [["EXP", 232, 110], ["PSPACE", 196, 92], ["NP", 160, 74], ["P", 124, 56], ["NL", 88, 38], ["L", 52, 22]];
    let inner = "";
    names.forEach(([n, rx, ry], i) => { inner += ellipse(240, 130, rx, ry + 10, i % 2 ? "fg-fill-b" : "fg-fill-a"); });
    names.forEach(([n, rx, ry]) => { inner += text(240, 130 - ry - 10 + 14, n, label("fg-t", "middle", 12)); });
    return FG.svg(inner + text(240, 258, "L ⊆ NL ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXP (some inclusion is strict)", label("fg-tm", "middle", 11)), "Concentric ellipses showing L inside NL inside P inside NP inside PSPACE inside EXP", { w: 480, h: 270 });
  })();
  const savitch = (() => {
    const node = (x, y, str, cls) => rect(x - 48, y - 15, 96, 30, cls, 5) + text(x, y + 4, str, label("fg-t", "middle", 10));
    let inner = text(240, 14, "REACH(u, v, k): can u reach v in at most 2^k steps?", label("fg-ta", "middle", 12));
    inner += line(240, 60, 130, 100) + line(240, 60, 350, 100);
    inner += line(130, 130, 70, 170) + line(130, 130, 190, 170) + line(350, 130, 290, 170) + line(350, 130, 410, 170);
    inner += node(240, 48, "(u, v, k)", "fg-fill-a");
    inner += node(130, 115, "(u, w, k-1)", "fg-fill-b") + node(350, 115, "(w, v, k-1)", "fg-fill-b");
    [[70, "(u, w', k-2)"], [190, "(w', w, k-2)"], [290, "(w, w'', k-2)"], [410, "(w'', v, k-2)"]].forEach(([x, s]) => { inner += node(x, 185, s, "fg-fill-c"); });
    inner += text(240, 226, "try every midpoint w; after the left call finishes its space is reused for the right call", label("fg-tm", "middle", 11));
    inner += text(240, 244, "depth k = O(s), 3 configurations per frame: space O(s^2)", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A recursion tree for Savitch's algorithm: the root asks whether u reaches v in 2 to the k steps, with two children asking u to w and w to v in 2 to the k minus 1 steps, and four grandchildren; the space of the first child is reused by the second", { w: 480, h: 256 });
  })();
  FIGURES["space-complexity-pspace-savitch-nl-tqbf"] = [
    { section: "Key ideas", caption: "The standard chain of classes.", svg: nested },
    { section: "Worked examples", caption: "Savitch's recursion: depth O(s), space reused between sibling calls.", svg: savitch },
  ];

  // ---- Hardness of approximation: the gap; the eight clauses. ----
  const gap = (() => {
    const c = chart({ x: [0.5, 1.05], y: [0, 1], pad: { l: 20, r: 20, t: 24, b: 44 } });
    let inner = FG.arrow(c.X(0.5), 110, c.X(1.05) + 6, 110, "fg-axis");
    [[0.5, "50%"], [0.75, "75%"], [0.875, "7/8"], [1, "100%"]].forEach(([v, t]) => { inner += line(c.X(v), 106, c.X(v), 114, "fg-axis") + text(c.X(v), 130, t, label("fg-tm", "middle", 11)); });
    inner += FG.rect(c.X(0.5), 70, c.X(0.875) - c.X(0.5), 30, "fg-fill-b", 4) + text((c.X(0.5) + c.X(0.875)) / 2, 90, "NOT satisfiable", label("fg-tb", "middle", 12));
    inner += FG.rect(c.X(0.97), 70, c.X(1.02) - c.X(0.97), 30, "fg-fill-a", 4) + text(c.X(1) - 18, 62, "satisfiable", label("fg-ta", "middle", 12));
    inner += text(240, 24, "fraction of clauses an assignment can satisfy", label("fg-ta", "middle", 13));
    inner += text(240, 168, "a polynomial algorithm that tells the two cases apart would decide SAT;", label("fg-tm", "middle", 11)) + text(240, 186, "a random assignment already reaches 7/8, and Håstad: nothing better is possible", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A scale of the fraction of satisfied clauses: formulas that are satisfiable reach 100 percent, formulas that are not satisfiable stay below 7/8 plus a small epsilon, and distinguishing the two cases is NP-hard", { w: 480, h: 200 });
  })();
  const eightClauses = (() => {
    const signs = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]];
    const lit = (s, v) => (s > 0 ? v : "¬" + v);
    let inner = text(240, 18, "the 8 clauses over x, y, z; assignment x = y = z = true", label("fg-ta", "middle", 13));
    signs.forEach((s, i) => {
      const x = 20 + (i % 4) * 114; const y = 36 + Math.floor(i / 4) * 66;
      const falsified = s.every((v) => v < 0);
      inner += rect(x, y, 104, 50, falsified ? "fg-fill-b" : "fg-fill-c", 6) + text(x + 52, y + 22, `(${lit(s[0], "x")} ∨ ${lit(s[1], "y")} ∨ ${lit(s[2], "z")})`, label("fg-t", "middle", 11)) + text(x + 52, y + 40, falsified ? "false" : "true", label(falsified ? "fg-tb" : "fg-tc", "middle", 11));
    });
    inner += text(240, 188, "every assignment falsifies exactly one clause: best possible is 7 of 8", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Eight boxes, one for each way of choosing negations in a three-variable clause; with x, y and z all true, seven clauses are true and only the clause with all three variables negated is false", { w: 480, h: 202 });
  })();
  FIGURES["hardness-of-approximation-pcp-theorem-gap-reductions"] = [
    { section: "Key ideas", caption: "A gap reduction separates satisfiable from far-from-satisfiable.", svg: gap },
    { section: "Worked examples", caption: "All eight sign patterns: any assignment satisfies exactly 7 of 8.", svg: eightClauses },
  ];

  // ---- Interactive proofs: the GNI protocol; the sumcheck rounds. ----
  const gni = (() => {
    let inner = rect(40, 20, 120, 34, "fg-fill-a", 6) + text(100, 42, "Verifier", label("fg-ta", "middle", 13)) + rect(320, 20, 120, 34, "fg-fill-b", 6) + text(380, 42, "Prover", label("fg-tb", "middle", 13));
    inner += line(100, 54, 100, 200, "fg-axis", true) + line(380, 54, 380, 200, "fg-axis", true);
    inner += text(100, 76, "picks b, random π", label("fg-t", "middle", 11));
    inner += arrow(100, 96, 380, 96, "fg-ink") + text(240, 88, "H = π(G_b)", label("fg-ta", "middle", 12));
    inner += text(380, 124, "finds which graph H is", label("fg-t", "middle", 11)) + text(380, 140, "isomorphic to", label("fg-t", "middle", 11));
    inner += arrow(380, 160, 100, 160, "fg-ink") + text(240, 152, "b' (a guess for b)", label("fg-tb", "middle", 12));
    inner += text(100, 186, "accept if b' = b", label("fg-t", "middle", 11));
    inner += text(240, 226, "G0 ≇ G1: honest prover always right.  G0 ≅ G1: right with probability 1/2", label("fg-tm", "middle", 11));
    inner += text(240, 244, "k rounds: a cheat passes with probability 2^(-k)", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A message diagram of the graph non-isomorphism protocol: the verifier picks a random bit b and a random permutation and sends the permuted graph H; the prover replies with its guess b prime and the verifier accepts if it equals b", { w: 480, h: 258 });
  })();
  const sumcheck = (() => {
    const rows = [["1", "g1(X) = 9 + 6X", "9 + 15 = 24  ✓", "r1 = 5", "g1(5) = 39"], ["2", "g2(Y) = 14 + 11Y", "14 + 25 = 39  ✓", "r2 = 3", "g2(3) = 47"], ["3", "g3(Z) = 22 + 3Z", "22 + 25 = 47  ✓", "r3 = 7", "g(5,3,7) = 43  ✓"]];
    let inner = text(240, 18, "sumcheck for g = x1x2 + x2x3 + x1 + 2, claimed total H = 24", label("fg-ta", "middle", 13));
    ["round", "prover sends", "verifier checks", "challenge", "new claim"].forEach((h, i) => { inner += text([30, 110, 235, 332, 410][i], 46, h, label("fg-tm", i === 0 ? "middle" : "middle", 11)); });
    rows.forEach((r, k) => {
      const y = 56 + k * 44;
      inner += rect(10, y, 460, 36, k === 2 ? "fg-fill-c" : "fg-fill-a", 5);
      r.forEach((v, i) => { inner += text([30, 110, 235, 332, 410][i], y + 22, v, label("fg-t", "middle", 10)); });
    });
    inner += text(240, 210, "the last claim is checked by the verifier evaluating g itself: accept", label("fg-tc", "middle", 11));
    inner += text(240, 228, "a false total survives each round with probability at most d/|F| = 1/|F|", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A table of the three rounds of the sumcheck protocol with the prover's polynomial, the verifier's consistency check, the random challenge and the new claim, ending with the verifier computing g at the point 5, 3, 7 and getting 43", { w: 480, h: 242 });
  })();
  FIGURES["interactive-proofs-ip-pspace-sumcheck-graph-non-isomorphism"] = [
    { section: "Key ideas", caption: "The graph non-isomorphism protocol: a random relabeling the prover must trace back.", svg: gni },
    { section: "Worked examples", caption: "Three rounds of sumcheck on the worked example.", svg: sumcheck },
  ];
})();
