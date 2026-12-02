// Built-in topics (Mathematics, graduate, Logic and set theory, part 4): computability and the halting problem.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "computability-theory-turing-machines-the-halting-problem-rice-theorem-busy-beaver-and-the-turing-degrees",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Computability Theory: Turing Machines, the Halting Problem, Rice's Theorem, the Busy Beaver Function and the Turing Degrees",
      keywords: ["computability theory and turing machines", "halting problem undecidability", "rice theorem on semantic properties", "effective computability and the thesis of church", "busy beaver function not computable", "recursively enumerable sets and recursive sets", "universal machine and the stored program idea", "turing jump and arithmetical hierarchy", "hilbert tenth problem and matiyasevich", "kleene recursion theorem and s-m-n theorem", "reductions many one and turing", "post correspondence problem and word problem for groups", "friedberg muchnik theorem and turing degrees", "kolmogorov complexity is not computable"],
      intro: [
        "**Computability theory** asks which functions and sets can be computed by an algorithm at all, independent of efficiency. A **Turing machine** has a finite set of states, a tape of cells, and a head that reads a symbol, writes a symbol, moves left or right and changes state. The **Church-Turing thesis** says that every function computable by an effective procedure is computable by a Turing machine; the thesis is supported by the equivalence of every serious model (Turing machines, the lambda calculus, Godel-Herbrand $\\mu$-recursive functions, register machines, modern programming languages).",
        "The central discovery of Turing (1936) is that there are well-defined problems no algorithm solves. The **halting problem** (does program $e$ halt on input $x$?) is undecidable, by a diagonal argument in the style of Cantor. Everything else follows by **reduction**: if a solution to problem $B$ would give a solution to the halting problem, then $B$ is undecidable too. **Rice's theorem** shows that every nontrivial question about what a program does is undecidable, and the undecidability of Hilbert's tenth problem and of the word problem for groups show that the phenomenon reaches into core mathematics.",
        "This guide defines Turing machines with a fully worked $2$-state busy beaver, proves the undecidability of the halting problem, Rice's theorem and the uncomputability of the busy beaver function, introduces recursively enumerable sets, the Turing jump and the arithmetical hierarchy, and surveys undecidable problems in algebra and number theory and the structure of the Turing degrees.",
      ],
      key: [
        "**Turing machines.** A machine is a finite table of rules $(q,a)\\mapsto(b,d,q')$: in state $q$ reading $a$, write $b$, move $d\\in\\{L,R\\}$ and enter $q'$. The $2$-state busy beaver: $A0\\to1RB$, $A1\\to1LB$, $B0\\to1LA$, $B1\\to1RH$ ($H$ halts). Started on a blank tape it halts after exactly $6$ steps leaving $4$ ones in a row.",
        "**Universal machine.** There is a single machine $U$ that on input $(e,x)$ simulates the machine with code $e$ on input $x$. This is the theoretical origin of the stored-program computer: programs are data. It also lets programs be enumerated $\\varphi_0,\\varphi_1,\\varphi_2,\\dots$, the partial computable functions.",
        "**Recursive and recursively enumerable sets.** A set $A\\subseteq\\mathbb N$ is **recursive** (decidable) if its characteristic function is computable; **recursively enumerable (r.e.)** if it is the domain of a partial computable function, equivalently listed by an algorithm. $A$ is recursive iff both $A$ and its complement are r.e. The halting set $K=\\{e:\\varphi_e(e)\\downarrow\\}$ is r.e. but not recursive.",
        "**Halting problem.** No algorithm decides whether a program halts. If $h(e,x)$ decided it, define $d(e)$ to loop when $h(e,e)=1$ and to halt otherwise; then $d(d)$ halts iff $d(d)$ does not halt. This is the same diagonal pattern as Cantor's proof that $\\mathbb R$ is uncountable, and as the liar paradox.",
        "**Reductions and Rice's theorem.** $A\\le_mB$ if a computable $f$ has $x\\in A\\iff f(x)\\in B$; then $B$ decidable implies $A$ decidable. **Rice's theorem**: for any set $\\mathcal C$ of partial computable functions other than $\\emptyset$ and all of them, $\\{e:\\varphi_e\\in\\mathcal C\\}$ is undecidable. So whether a program ever outputs $5$, computes a constant, halts on all inputs, or computes the same function as another program, are all undecidable.",
        "**Busy beaver.** $\\Sigma(n)$ is the maximum number of $1$s an $n$-state halting $2$-symbol machine can leave on a blank tape and $S(n)$ the maximum number of steps. Known: $\\Sigma(1)=1$, $\\Sigma(2)=4$ ($S=6$), $\\Sigma(3)=6$ ($S=21$), $\\Sigma(4)=13$ ($S=107$), $\\Sigma(5)=4098$ ($S=47{,}176{,}870$, proved in 2024 with a machine-checked proof). $\\Sigma$ is **not computable**: it eventually exceeds every computable function.",
        "**Undecidable problems in mathematics.** Hilbert's tenth problem (does a polynomial Diophantine equation have an integer solution?) is undecidable (Matiyasevich 1970, completing Davis-Putnam-Robinson, using the exponential growth of Fibonacci numbers); the word problem for finitely presented groups is undecidable (Novikov, Boone); the Post correspondence problem and tiling of the plane by Wang tiles are undecidable; so is whether a first-order sentence is valid (Church-Turing).",
        "**Turing jump and the arithmetical hierarchy.** Relative to an oracle $X$ the halting set is the **jump** $X'$; $\\emptyset'=K$, $\\emptyset''$, $\\dots$ are strictly increasing in computational power. A set is $\\Sigma_1$ iff r.e.; $\\Sigma_n$ sets are defined by $n$ alternating quantifiers over a recursive matrix. Post's theorem: $A\\in\\Sigma_{n+1}$ iff $A$ is r.e. in $\\emptyset^{(n)}$. Examples: halting is $\\Sigma_1$; \"$\\varphi_e$ is total\" is $\\Pi_2$-complete; \"$W_e$ is finite\" is $\\Sigma_2$-complete.",
        "**Beyond.** There are incomparable Turing degrees (Kleene-Post) and r.e. degrees strictly between $\\mathbf 0$ and $\\mathbf 0'$ (Friedberg-Muchnik, by the priority method). **Kolmogorov complexity** $K(x)$ is not computable, so no program can compute the optimal compression of a string, and **Chaitin's constant** $\\Omega=\\sum_{p\\text{ halts}}2^{-|p|}$ is a random real whose first $n$ bits would solve the halting problem for all programs of length $n$.",
      ],
      theory: [
        "**Equivalence of models and the thesis.** The $\\mu$-recursive functions (closure of the basic functions under composition, primitive recursion and unbounded search $\\mu y$) coincide with the Turing computable functions and with the lambda-definable functions (Kleene, Church, Turing 1936). Since all natural formalizations agree, a function is \"computable\" in an informal sense iff some Turing machine computes it. The thesis cannot be proved, being a statement about informal notions, but it is the working definition.",
        "**The $s$-$m$-$n$ and recursion theorems.** The $s$-$m$-$n$ theorem lets one fix parameters of a program computably: there is a computable $s$ with $\\varphi_{s(e,x)}(y)=\\varphi_e(x,y)$. Kleene's **recursion theorem**: for every computable $f$ there is $e$ with $\\varphi_e=\\varphi_{f(e)}$; programs can refer to their own code (quines, computer viruses). It underlies Rice's theorem and the diagonal lemma of Godel.",
        "**Recursively enumerable sets.** $A$ is r.e. iff $A=\\{x:\\exists s\\,R(x,s)\\}$ for a recursive $R$ (search over computation steps), i.e. $\\Sigma_1$. Equivalent: $A$ is the range of a computable function. The projection of a recursive set is r.e., but r.e. sets are not closed under complement: if $A$ and its complement are both r.e., run both enumerations in parallel to decide membership. Hence $\\overline K$ is not r.e.",
        "**Creative and simple sets.** A set $C$ is **creative** if it is r.e. and there is a computable function producing from any r.e. set $W_e$ disjoint from $C$ an element outside $C\\cup W_e$. $K$ is creative; Post's \"simple\" sets (r.e., with infinite complement containing no infinite r.e. subset) show that not every undecidable r.e. set is complete. The question of whether every undecidable r.e. set is Turing-equivalent to $K$ (Post's problem) was answered negatively by Friedberg and Muchnik (1956).",
        "**Oracle computation and relativization.** A machine with oracle $X$ may query membership in $X$. All theorems relativize: $X'$ is not computable from $X$, the arithmetical hierarchy of $X$, and so on. Turing degrees form an upper semilattice with no maximal element, with a rich structure (every countable partial order embeds, there are minimal degrees, no least upper bound constraints beyond that), whose first-order theory is as complex as true second-order arithmetic (Simpson).",
        "**Computability and incompleteness.** The unsolvability of the halting problem gives an immediate proof of Godel-type incompleteness: if a recursively axiomatized sound theory $T$ proved every true statement of the form \"$e$ halts\" and every true \"$e$ does not halt\", it would decide $K$. Hence some true statement \"$e$ never halts\" is unprovable in $T$. The Church-Turing theorem (validity of first-order logic is undecidable) follows by encoding machine computations as sentences.",
      ],
      proofs: [
        "**Undecidability of halting.** Suppose a total computable $h(e,x)\\in\\{0,1\\}$ decides whether $\\varphi_e(x)$ halts. Define $d(e)=\\uparrow$ (loop forever) if $h(e,e)=1$, and $d(e)=0$ if $h(e,e)=0$. $d$ is computable, so $d=\\varphi_k$ for some $k$. If $\\varphi_k(k)$ halts then $h(k,k)=1$, so $d(k)$ loops, contradiction. If $\\varphi_k(k)$ does not halt then $h(k,k)=0$, so $d(k)=0$ halts, contradiction ✓. Table version: list $\\varphi_e(x)$ in a grid of halting values; $d$ differs from the $e$-th row at the diagonal entry $(e,e)$.",
        "**The 2-state busy beaver by hand.** Rules $A0\\to1RB$, $A1\\to1LB$, $B0\\to1LA$, $B1\\to1RH$; tape cells numbered with the head starting at $0$ in state $A$. Step 1: $A$ reads $0$, writes $1$, moves right to cell $1$, state $B$. Step 2: $B$ reads $0$, writes $1$ at cell $1$, moves left to cell $0$, state $A$. Step 3: $A$ reads $1$ (cell $0$), writes $1$, moves left to cell $-1$, state $B$. Step 4: $B$ reads $0$, writes $1$ at cell $-1$, moves left to $-2$, state $A$. Step 5: $A$ reads $0$, writes $1$ at cell $-2$, moves right to $-1$, state $B$. Step 6: $B$ reads $1$, writes $1$, moves right to $0$ and halts. Ones at cells $-2,-1,0,1$: four ones in $6$ steps ✓ (simulated).",
        "**Rice's theorem.** Let $\\mathcal C$ be a nontrivial class of partial computable functions, say with $\\mathrm{nowhere\\text{-}defined}\\notin\\mathcal C$ (otherwise use the complement) and $\\psi\\in\\mathcal C$. Given $(e,x)$ build, by $s$-$m$-$n$, a program $g(e,x)$ that on input $y$ first simulates $\\varphi_e(e)$ and, if it halts, then computes $\\psi(y)$. If $\\varphi_e(e)$ halts then $\\varphi_{g(e)}=\\psi\\in\\mathcal C$; otherwise $\\varphi_{g(e)}$ is nowhere defined, $\\notin\\mathcal C$. So $e\\in K\\iff g(e)\\in\\{i:\\varphi_i\\in\\mathcal C\\}$, a reduction of $K$ to this set; hence it is undecidable ✓. Example: \"does the program ever print $5$\" and \"do two programs compute the same function\" are undecidable.",
        "**Busy beaver is not computable.** Suppose $\\Sigma$ were computable. Given a machine $M$ with $n$ states, compute $\\Sigma(n)$ or the maximum step count $S(n)$ and run $M$ for $S(n)$ steps: if it has not halted by then it never halts (since every halting $n$-state machine halts within $S(n)$ steps). That would decide halting for blank-tape machines, which is undecidable, so $S$ and likewise $\\Sigma$ cannot be computable. More strongly $\\Sigma(n)>f(n)$ for all large $n$ for each computable $f$: build machines with about $n$ states that compute $f(n)$ and write that many $1$s ✓.",
        "**$K$ is r.e. and $\\overline K$ is not.** $K=\\{e:\\exists s\\ (\\varphi_e(e)\\text{ halts within }s\\text{ steps})\\}$, a $\\Sigma_1$ condition, so $K$ is r.e. (run all computations in dovetailed fashion and list those that halt). If $\\overline K$ were also r.e., then $K$ would be decidable: run the two enumerations in parallel; exactly one of them lists $e$ ✓. Contradiction with the halting theorem, so $\\overline K$ is not r.e. This is the basic asymmetry: halting can be confirmed but non-halting cannot be.",
        "**Kolmogorov complexity is uncomputable.** Suppose $K(x)$ were computable. Define the program $P_n$: \"search for the first string $x$ in length-lexicographic order with $K(x)>n$ and output it\". $P_n$ has length $\\le\\log_2n+c$ (a binary description of $n$ plus a constant), so $K(x)\\le\\log_2n+c$ for the output $x$; but $K(x)>n$ by construction. For large $n$ this is impossible ($n>\\log_2n+c$): a contradiction. This is the Berry paradox made precise ✓. Consequently one cannot algorithmically find optimal compressions, and Chaitin's incompleteness theorem follows.",
      ],
      example: [
        "**Software engineering limits.** Rice's theorem is why perfect static analysis is impossible: no tool can decide in general whether a program has a bug, terminates, leaks memory, or matches its specification. Real tools approximate (sound but incomplete type systems, abstract interpretation, testing), and languages like Coq and Agda restrict to total functions to gain termination at the price of expressiveness.",
        "**Number theory and Diophantine equations.** Matiyasevich's theorem says r.e. sets are exactly the sets of parameters $a$ for which $\\exists\\bar x\\,P(a,\\bar x)=0$ is solvable for a polynomial $P$; hence there is a polynomial in about $10$ variables whose positive values at nonnegative integers are exactly the primes (Jones), and there is no algorithm to decide solvability of Diophantine equations (although solvability over $\\mathbb Q$ is open and over $\\mathbb R$ and $\\mathbb C$ it is decidable).",
        "**Tilings and cellular automata.** Wang tile sets that tile the plane only aperiodically (Berger 1966) exist, and whether a finite set of tiles tiles the plane is undecidable; Conway's Game of Life is Turing complete, so questions such as whether a given pattern ever dies out are undecidable; Penrose-type aperiodic tilings are the physical face of this phenomenon.",
      ],
      mistakes: [
        "Reading \"undecidable\" as \"unsolvable for particular instances\": the halting problem is solvable on many programs (loops with no input, programs with obvious termination); undecidability says no single algorithm works on all instances.",
        "Concluding from undecidability that computers are limited in practice: the problems shown undecidable are about all programs at once; real-world questions about restricted classes (finite-state systems, bounded loops) are decidable, often efficiently.",
        "Confusing decidable with efficiently decidable: computability ignores time and space; decidable problems can need astronomical time (Presburger arithmetic, the Ackermann function), which is the subject of complexity theory.",
        "Applying Rice's theorem to syntactic properties: it concerns **semantic** properties (the function computed). \"Does the program contain a goto\" or \"has at most $100$ lines\" is decidable by reading the code.",
        "Thinking $\\overline K$ being not r.e. means we cannot know any program loops: we can prove particular programs loop; there is simply no uniform procedure that confirms non-halting for every non-halting program.",
      ],
      formulas: [
        "$K=\\{e:\\varphi_e(e)\\downarrow\\}$ r.e. not recursive; $A\\le_mB$ iff $\\exists f$ computable, $x\\in A\\iff f(x)\\in B$; Rice: nontrivial semantic $\\Rightarrow$ undecidable",
        "busy beaver: $\\Sigma(1..5)=1,4,6,13,4098$; $S(1..5)=1,6,21,107,47176870$; 2-state: $A0\\to1RB$, $A1\\to1LB$, $B0\\to1LA$, $B1\\to1RH$",
        "jump $X'$; $\\emptyset'=K$; Post: $\\Sigma_{n+1}$ = r.e. in $\\emptyset^{(n)}$; total functions $\\Pi_2$-complete; finite sets $\\Sigma_2$-complete",
        "Chaitin $\\Omega=\\sum_{p\\text{ halts}}2^{-|p|}$; Kolmogorov $K(x)$ not computable; Matiyasevich: r.e. sets are Diophantine",
      ],
      deep: {
        intro: [
          "**Hyperarithmetic theory, degrees and priority arguments.** The Turing degrees $\\mathcal D$ with the jump form a structure that is simultaneously rich and rigid: every countable partial order embeds in $\\mathcal D$, there are minimal degrees (Spector), and the existence of intermediate r.e. degrees is proved by the finite injury priority method (Friedberg, Muchnik) which builds sets by satisfying infinitely many requirements $R_e$ in priority order, each injured finitely often. The structure of the r.e. degrees is still open in important respects (whether it has a nontrivial automorphism, the Sacks density theorem proves it is dense). Infinite injury arguments (Sacks, Shoenfield) decide further questions.",
          "**Algorithmic randomness and effective descriptive set theory.** A real is **Martin-Lof random** if it avoids every effectively null set; equivalent: its initial segments have maximal prefix complexity $K(x\\restriction n)\\ge n-c$ (Levin-Schnorr). Chaitin's $\\Omega$ is random and left-r.e., and by the Kucera-Gacs theorem every real is computable from some random real. Effective descriptive set theory (Kleene, Spector) replaces Borel sets by hyperarithmetic ones, and $\\Pi^1_1$ sets such as the set of well-orderings code the ordinals below $\\omega_1^{CK}$, the Church-Kleene ordinal, the least ordinal that is not the order type of a recursive well-order.",
        ],
        key: [
          "**Priority method.** Finite injury arguments build r.e. degrees strictly between $\\mathbf 0$ and $\\mathbf 0'$.",
          "**Martin-Lof randomness.** Random reals have incompressible initial segments; $\\Omega$ is random.",
          "**Church-Kleene ordinal.** $\\omega_1^{CK}$ is the least non-recursive ordinal.",
        ],
        example: [
          "**Chaitin's constant.** Knowing the first $n$ bits of $\\Omega$ for a fixed universal prefix machine decides halting for all programs of length $\\le n$: run all programs of length $\\le n$ in parallel until the sum of $2^{-|p|}$ over halted ones exceeds the known partial sum; every program that has not halted by then never will. So the bits of $\\Omega$ are as hard as the halting problem and also algorithmically random.",
          "**Oracle separation.** With the halting oracle, relativized halting $\\emptyset''$ is not computable from $\\emptyset'$, giving an infinite strictly increasing chain of degrees $\\mathbf 0<\\mathbf 0'<\\mathbf 0''<\\dots$; the arithmetical sets are exactly those Turing reducible to some $\\emptyset^{(n)}$, and $\\emptyset^{(\\omega)}$ is the first step beyond.",
          "**Church-Kleene ordinal.** $\\omega_1^{CK}$ is countable, above all recursive ordinals like $\\omega,\\omega^2,\\varepsilon_0,\\Gamma_0$, and equals the supremum of the order types of computable well-orderings of $\\mathbb N$; the set of codes of computable well-orderings is $\\Pi^1_1$-complete, not arithmetical.",
        ],
        mistakes: [
          "Thinking a random real is uncomputable and hence encodes halting: some random reals (most of them) are computationally weak; only special ones such as $\\Omega$ compute $\\emptyset'$, and the sets of degrees containing random reals are classified by Kucera and Gacs.",
          "Believing the degrees are well-ordered by the jump: the jump gives a chain, but the degrees also contain incomparable elements and many degrees not obtained as jumps (even the r.e. degrees are a dense partial order).",
          "Assuming priority arguments always succeed finitely: some constructions need infinite injury or even $\\mathbf 0'''$ oracles, and some questions about degrees remain open.",
        ],
        formulas: [
          "Chaitin: $\\Omega=\\sum_{U(p)\\downarrow}2^{-|p|}$; Martin-Lof random iff $K(x\\restriction n)\\ge n-c$ for all $n$",
          "$\\omega_1^{CK}$: least non-computable ordinal; $\\{$codes of recursive well-orders$\\}$ is $\\Pi^1_1$-complete",
          "degrees: $\\mathbf 0<\\mathbf 0'<\\mathbf 0''<\\dots$; Friedberg-Muchnik: r.e. degrees $\\mathbf a$ with $\\mathbf 0<\\mathbf a<\\mathbf 0'$",
        ],
      },
      quiz: [
        mc("Basics", "The halting problem asks", "whether program $e$ halts on input $x$", ["whether a program is correct", "whether a program is fast", "whether a program has bugs"], "It is undecidable."),
        mc("Basics", "A set is recursive if", "its characteristic function is computable", ["it is finite", "it is r.e. only", "it is infinite"], "Membership can be decided."),
        mc("Key ideas", "The halting set $K$ is", "r.e. but not recursive", ["recursive", "not r.e.", "finite"], "Halting can be confirmed, not refuted."),
        mc("Key ideas", "Rice's theorem says nontrivial semantic properties of programs are", "undecidable", ["decidable", "r.e.", "finite"], "E.g. whether a program computes a given function."),
        mc("Worked examples", "The 2-state busy beaver halts after", "$6$ steps with $4$ ones", ["$4$ steps with $6$ ones", "$2$ steps", "never"], "Hand simulation."),
        mc("Worked examples", "$\\Sigma(3)$ (most ones for a 3-state halting machine) is", "$6$", ["$3$", "$13$", "$21$"], "$S(3)=21$ steps."),
        mc("Worked examples", "$\\Sigma(5)=$", "$4098$", ["$47$", "$1000$", "$13$"], "Settled in 2024."),
        mc("Theory and proofs", "The halting proof uses", "diagonalization", ["induction on states", "compactness", "random sampling"], "$d(d)$ halts iff it does not."),
        mc("Theory and proofs", "$\\overline K$ is not r.e. because", "otherwise $K$ would be decidable", ["it is finite", "it is empty", "it is recursive"], "Run both enumerations."),
        mc("Theory and proofs", "Kolmogorov complexity is", "not computable", ["computable in polynomial time", "always $0$", "decidable"], "A Berry-paradox argument."),
        mc("Common mistakes", "Undecidable means no instance of the problem can be solved", "false: it means no single algorithm solves all instances", ["true", "true for finite inputs", "true for r.e. sets"], "Many instances are easy.", true),
        mc("Common mistakes", "Rice's theorem makes \"does this program contain a goto\" undecidable", "false: syntactic properties are decidable", ["true", "true for large programs", "true for loops"], "Rice is about semantics."),
        mc("Common mistakes", "Decidable problems are always efficiently solvable", "false: decidable can still need astronomical time", ["true", "true for r.e. sets", "true for finite alphabets"], "Computability ignores resources."),
        mc("Quick reference", "Hilbert's tenth problem is", "undecidable (Matiyasevich)", ["decidable", "open", "solved by Turing"], "r.e. sets are Diophantine."),
        mc("Quick reference", "The Turing jump $X'$ is", "the halting set relative to $X$", ["the complement of $X$", "$X$ plus one element", "a finite subset of $X$"], "Strictly more powerful than $X$."),
      ],
    },
  );

  // ---- Figures: the diagonal argument for the halting problem; the six steps of the 2-state busy beaver. ----
  const diagonal = (() => {
    let inner = text(240, 14, "Diagonalization: d differs from the e-th program on input e", label("fg-ta", "middle", 11));
    const ox = 90; const oy = 44; const c = 36; const r = 22;
    const grid = [[1, 0, 1, 1], [0, 0, 1, 0], [1, 1, 1, 0], [0, 1, 0, 1]];
    for (let j = 0; j < 4; j += 1) inner += text(ox + j * c + c / 2, oy - 6, "x = " + j, label("fg-tm", "middle", 10));
    for (let i = 0; i < 4; i += 1) {
      inner += text(ox - 8, oy + i * r + 15, "program " + i, label("fg-tm", "end", 10));
      for (let j = 0; j < 4; j += 1) inner += rect(ox + j * c, oy + i * r, c, r, i === j ? "fg-fill-b" : "fg-fill-a", 0) + text(ox + j * c + c / 2, oy + i * r + 15, grid[i][j] ? "halts" : "loops", label(i === j ? "fg-tb" : "fg-tm", "middle", 9));
    }
    inner += text(ox + 4 * c + 12, oy + 20, "diagonal:", label("fg-tb", "start", 10)) + text(ox + 4 * c + 12, oy + 36, "halts, loops, halts, halts", label("fg-tm", "start", 10));
    inner += text(ox + 4 * c + 12, oy + 58, "d does the opposite:", label("fg-tc", "start", 10)) + text(ox + 4 * c + 12, oy + 74, "loops, halts, loops, loops", label("fg-tc", "start", 10));
    inner += text(240, 160, "so d is a program that no row of the table can equal", label("fg-ta", "middle", 11));
    return FG.svg(inner, "A four by four table of program halting behaviour with the diagonal cells highlighted in orange and notes saying that the program d does the opposite of the diagonal and so differs from every row", { w: 480, h: 176 });
  })();
  const beaver = (() => {
    let inner = text(240, 14, "2-state busy beaver: 6 steps, 4 ones", label("fg-ta", "middle", 11));
    const cells = [-3, -2, -1, 0, 1, 2]; const ox = 130; const w = 34; const oy0 = 24; const rh = 18;
    const heads = [0, 1, 0, -1, -2, -1, 0]; const states = ["A", "B", "A", "B", "A", "B", "H"];
    const tapes = [[], [0], [0, 1], [0, 1], [-1, 0, 1], [-2, -1, 0, 1], [-2, -1, 0, 1]];
    for (let s = 0; s <= 6; s += 1) {
      const y = oy0 + s * rh;
      inner += text(ox - 10, y + 12, s === 0 ? "start" : "step " + s, label("fg-tm", "end", 10));
      cells.forEach((cv, j) => { const on = tapes[s].includes(cv); const here = heads[s] === cv; inner += rect(ox + j * w, y, w, rh - 2, here ? "fg-fill-b" : "fg-fill-a", 0) + text(ox + j * w + w / 2, y + 12, on ? "1" : "0", label(here ? "fg-tb" : "fg-t", "middle", 11)); });
      inner += text(ox + cells.length * w + 8, y + 12, "state " + states[s], label(states[s] === "H" ? "fg-tc" : "fg-ta", "start", 10));
    }
    inner += text(ox, 24 + 7 * rh + 14, "orange cell = head position", label("fg-tb", "start", 10));
    return FG.svg(inner, "Seven rows of a tape with six cells each showing the two state busy beaver machine from a blank start to a halt after six steps, with the head position highlighted in orange and four ones written at the end", { w: 480, h: 176 });
  })();
  FIGURES["computability-theory-turing-machines-the-halting-problem-rice-theorem-busy-beaver-and-the-turing-degrees"] = [
    { section: "Key ideas", caption: "Diagonalization: the program d disagrees with every row, so the halting decider cannot exist.", svg: diagonal },
    { section: "Worked examples", caption: "The 2-state busy beaver, step by step.", svg: beaver },
  ];
})();
