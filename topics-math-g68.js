// Built-in topics (Mathematics, graduate, Dynamical systems and ergodic theory, part 3): ergodic theorems.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "ergodic-theory-invariant-measures-birkhoff-and-von-neumann-ergodic-theorems-mixing-and-recurrence",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Ergodic Theory: Invariant Measures, the Birkhoff and von Neumann Ergodic Theorems, Mixing and Poincare Recurrence",
      keywords: ["ergodic theory and invariant measures", "birkhoff ergodic theorem and time averages", "von neumann mean ergodic theorem", "ergodic rotation of the circle and weyl equidistribution", "poincare recurrence theorem", "kac lemma on return times", "mixing and weak mixing", "gauss map and khinchin constant", "maximal ergodic theorem", "unique ergodicity and uniform distribution", "ergodic decomposition", "normal numbers and the doubling map", "ergodic hierarchy bernoulli k mixing ergodic", "furstenberg correspondence and szemeredi theorem"],
      intro: [
        "**Ergodic theory** studies a map $T:X\\to X$ preserving a probability measure $\\mu$ ($\\mu(T^{-1}A)=\\mu(A)$) and asks what happens to long-run **time averages** $\\frac1n\\sum_{k<n}f(T^kx)$. The Boltzmann hypothesis of statistical mechanics, that the time average of an observable along a single trajectory equals the space average $\\int f\\,d\\mu$, is exactly the content of the **Birkhoff ergodic theorem** when $T$ is **ergodic** (every invariant set has measure $0$ or $1$). Ergodicity is the dynamical statement that the system cannot be decomposed into two independent pieces.",
        "Three basic results organize the subject. **Poincare recurrence**: almost every point of a measure-preserving system returns arbitrarily close to itself infinitely often. **Birkhoff** (pointwise) and **von Neumann** ($L^2$) ergodic theorems: time averages converge, to $\\int f\\,d\\mu$ when $T$ is ergodic. And the **ergodic hierarchy** (ergodic, weakly mixing, mixing, $K$, Bernoulli) of increasingly strong randomness, each level adding a statement about how correlations $\\int f\\circ T^ng\\,d\\mu$ behave.",
        "This guide works through the irrational rotation (equidistribution), the doubling map (normal numbers), the Gauss map and its invariant density (the digits of continued fractions, Khinchin's constant $2.6854$), Kac's formula (return times average $\\frac1{\\mu(A)}$), the proofs of the ergodic theorems, and the mixing properties of the cat map and rotations.",
      ],
      key: [
        "**Invariant measures.** $\\mu$ is $T$-invariant if $\\mu(T^{-1}A)=\\mu(A)$. Examples: Lebesgue measure for the rotation $R_\\alpha x=x+\\alpha\\bmod1$ and for the doubling map $x\\mapsto2x\\bmod1$; the measure $\\frac{dx}{\\pi\\sqrt{x(1-x)}}$ for the logistic map $r=4$; $\\frac{dx}{\\ln2\\,(1+x)}$ for the **Gauss map** $G(x)=\\{\\frac1x\\}$; the stationary distribution of a Markov chain. By Krylov-Bogolyubov every continuous map of a compact metric space has an invariant probability measure.",
        "**Ergodicity.** $T$ is ergodic if $T^{-1}A=A$ implies $\\mu(A)\\in\\{0,1\\}$, equivalently every invariant function is constant a.e. The rotation $R_\\alpha$ is ergodic iff $\\alpha$ is **irrational**; the doubling map is ergodic (even mixing); a map with a nontrivial invariant set (a rational rotation, two disjoint copies) is not.",
        "**Birkhoff's theorem.** For $f\\in L^1(\\mu)$ the averages $A_nf(x)=\\frac1n\\sum_{k=0}^{n-1}f(T^kx)$ converge for $\\mu$-a.e. $x$, to a $T$-invariant function $\\bar f$ with $\\int\\bar f=\\int f$; if $T$ is ergodic $\\bar f=\\int f\\,d\\mu$. Example: for $\\alpha=\\sqrt2-1$, the fraction of $n<10^4$ with $\\{n\\alpha\\}<0.3$ is $0.300$.",
        "**Normal numbers.** For the doubling map $f=\\mathbf 1_{[1/2,1)}$ picks out the first binary digit, so Birkhoff gives: almost every real number has asymptotic frequency $\\frac12$ of $1$s in its binary expansion (Borel's normal number theorem). Similarly every finite block of $k$ binary digits has frequency $2^{-k}$.",
        "**Gauss map and continued fractions.** $G(x)=\\{\\frac1x\\}$ shifts the continued fraction expansion $[a_1,a_2,\\dots]$ and preserves $d\\mu=\\frac{dx}{\\ln2(1+x)}$. Then for a.e. $x$ the digit $a$ has frequency $\\log_2\\frac{(a+1)^2}{a(a+2)}$: $0.415$ for $a=1$, $0.170$ for $a=2$, $0.093$ for $a=3$. The geometric mean of the digits tends to **Khinchin's constant** $K=\\prod_k(1+\\frac1{k(k+2)})^{\\log_2k}=2.6854$, and $\\frac1n\\ln q_n\\to\\frac{\\pi^2}{12\\ln2}$ (Levy's constant, $e^{\\pi^2/12\\ln2}=3.2758$).",
        "**Poincare recurrence and Kac's lemma.** If $\\mu(A)>0$ then a.e. point of $A$ returns to $A$ infinitely often. For ergodic $T$ the mean first return time to $A$ is $\\int_A r_A\\,d\\mu/\\mu(A)=\\frac1{\\mu(A)}$: for the rotation by $\\sqrt2-1$ and $A=[0,0.1)$ the return times take only three values $5,12,17$ (the three-gap theorem) with average $10.0$.",
        "**Mean ergodic theorem.** For $f\\in L^2$, $A_nf$ converges in $L^2$ to the orthogonal projection of $f$ onto the subspace of $T$-invariant functions (von Neumann). No pointwise statement is needed, and the proof is Hilbert-space only.",
        "**Mixing hierarchy.** $T$ is **mixing** if $\\mu(A\\cap T^{-n}B)\\to\\mu(A)\\mu(B)$ for all sets $A,B$; **weakly mixing** if $\\frac1n\\sum_{k<n}|\\mu(A\\cap T^{-k}B)-\\mu(A)\\mu(B)|\\to0$ (equivalently, no nonconstant eigenfunctions); and **ergodic** if only $\\frac1n\\sum_{k<n}\\mu(A\\cap T^{-k}B)\\to\\mu(A)\\mu(B)$. Bernoulli $\\Rightarrow K\\Rightarrow$ mixing $\\Rightarrow$ weak mixing $\\Rightarrow$ ergodic. Irrational rotations are ergodic but not weakly mixing; the doubling map and the cat map are mixing (indeed Bernoulli).",
        "**Unique ergodicity and equidistribution.** $T$ on a compact space is **uniquely ergodic** if there is exactly one invariant probability measure; then the averages $A_nf(x)$ converge for every $x$ (not just almost every). Irrational rotations are uniquely ergodic, and this gives **Weyl's equidistribution theorem**: $\\{n\\alpha\\}$ is uniformly distributed mod $1$ for irrational $\\alpha$, as are $\\{n^2\\alpha\\}$ (the fraction in $[0,0.25)$ for $\\alpha=\\sqrt2$ is $0.2513$).",
      ],
      theory: [
        "**Maximal ergodic theorem.** For $f\\in L^1$ let $f^*=\\sup_{n\\ge1}A_nf$. Then $\\int_{\\{f^*>0\\}}f\\,d\\mu\\ge0$ (Hopf's proof via the sets $E_N=\\{\\max_{n\\le N}\\sum_{k<n}f\\circ T^k>0\\}$), and consequently $\\mu\\{f^*>t\\}\\le\\frac1t\\int|f|$. This weak-type bound plays the role in ergodic theory that the Hardy-Littlewood maximal inequality plays in differentiation: it controls the set where averages oscillate.",
        "**Birkhoff via the maximal theorem.** Let $\\bar f=\\limsup A_nf$ and $\\underline f=\\liminf A_nf$; both are $T$-invariant. For rationals $a<b$ let $E=\\{\\underline f<a<b<\\bar f\\}$, which is invariant. Applying the maximal theorem on $E$ to $f-b$ and to $a-f$ gives $\\int_E(f-b)\\ge0$ and $\\int_E(a-f)\\ge0$, so $b\\mu(E)\\le\\int_Ef\\le a\\mu(E)$, forcing $\\mu(E)=0$. Hence $A_nf$ converges a.e.; the limit is integrable by Fatou and has the same integral as $f$ by dominated convergence on a truncation. This is the upcrossing argument.",
        "**Von Neumann's theorem.** Let $U f=f\\circ T$ be the Koopman operator, an isometry of $L^2$. Decompose $L^2=I\\oplus\\overline{\\{g-Ug\\}}$ where $I=\\{Uf=f\\}$. On $I$ the averages are constant. On a coboundary $g-Ug$ the averages telescope: $\\frac1n\\sum_{k<n}U^k(g-Ug)=\\frac{g-U^ng}n$ has norm $\\le\\frac{2\\lVert g\\rVert}n\\to0$; the closure is handled by density. So $A_nf\\to Pf$, the projection onto invariant functions, which is $\\int f$ when $T$ is ergodic.",
        "**Spectral viewpoint.** Ergodicity means eigenvalue $1$ of $U$ is simple; weak mixing means $U$ has no eigenvalues other than the constants (continuous spectrum on the orthocomplement); mixing means $\\langle U^nf,g\\rangle\\to\\langle f,1\\rangle\\langle1,g\\rangle$. Rotation by $\\alpha$ has pure point spectrum $\\{e^{2\\pi ik\\alpha}\\}$; the doubling map has countable Lebesgue spectrum (Bernoulli shifts are all spectrally isomorphic, but not isomorphic: entropy distinguishes them).",
        "**Ergodic decomposition.** Every invariant probability measure is a unique mixture of ergodic ones: $\\mu=\\int\\mu_x\\,d\\mu(x)$ where $\\mu_x$ is the ergodic measure with time averages $\\bar f(x)=\\int f\\,d\\mu_x$. The ergodic measures are the extreme points of the compact convex set of invariant measures (Choquet). Thus the Birkhoff limit at a point is the integral against the ergodic component of that point; a rational rotation has a different limit on each orbit.",
        "**Ergodic Ramsey theory.** Furstenberg's correspondence principle turns Szemeredi's theorem (every set of integers of positive upper density contains arbitrarily long arithmetic progressions) into the **multiple recurrence** statement: for $\\mu(A)>0$ there is $n\\ge1$ with $\\mu(A\\cap T^{-n}A\\cap\\dots\\cap T^{-(k-1)n}A)>0$. The proof analyzes the structure of the system through the Kronecker factor and characteristic factors; Green-Tao used the same structure plus a transference principle to prove arithmetic progressions in the primes.",
      ],
      proofs: [
        "**Irrational rotations are ergodic.** Let $A$ be invariant under $R_\\alpha$ and expand $\\mathbf 1_A=\\sum c_ke^{2\\pi ikx}$ in $L^2(\\mathbb T)$. Invariance gives $\\mathbf 1_A(x+\\alpha)=\\sum c_ke^{2\\pi ik\\alpha}e^{2\\pi ikx}$, so $c_k(e^{2\\pi ik\\alpha}-1)=0$. For irrational $\\alpha$, $e^{2\\pi ik\\alpha}\\ne1$ for $k\\ne0$, so $c_k=0$ for all $k\\ne0$ and $\\mathbf 1_A=c_0$ is constant: $\\mu(A)\\in\\{0,1\\}$ ✓. For $\\alpha=\\frac pq$ the function $e^{2\\pi iqx}$ is invariant and nonconstant, so rational rotations are not ergodic ✓.",
        "**Weyl equidistribution from unique ergodicity.** For $f(x)=e^{2\\pi imx}$, $m\\ne0$, $A_nf(x)=\\frac1ne^{2\\pi imx}\\frac{e^{2\\pi imn\\alpha}-1}{e^{2\\pi im\\alpha}-1}$, so $|A_nf|\\le\\frac2{n|e^{2\\pi im\\alpha}-1|}\\to0$ uniformly in $x$ (the limit is $\\int f=0$ for every starting point). Trigonometric polynomials are dense in $C(\\mathbb T)$, so $A_nf\\to\\int f$ for every continuous $f$, then for indicators of intervals by squeezing: the sequence $\\{n\\alpha\\}$ is equidistributed. Numerical check: for $\\alpha=\\sqrt2-1$ the fraction of $\\{n\\alpha\\}<0.3$ among $n<10^4$ is $0.300$; for $\\alpha=\\pi$ and $n\\le1000$ the fraction in $[0,0.1)$ is $0.097$ ✓.",
        "**Poincare recurrence.** Let $\\mu(A)>0$ and $B=A\\setminus\\bigcap_{N}\\bigcup_{n\\ge N}T^{-n}A$ the set of points of $A$ that never return after some time. The sets $T^{-n}A$ cannot be pairwise disjoint (their measures sum to $\\infty$ while the space has measure $1$), so some $\\mu(T^{-m}A\\cap T^{-n}A)>0$, giving $\\mu(A\\cap T^{-(n-m)}A)>0$ by invariance. Refining to the set of points of $A$ that return only finitely often shows it has measure $0$ ✓. For a rotation by $\\frac13$, $A=[0,\\frac13)$ returns every $3$ steps: exact recurrence.",
        "**Kac's lemma.** For ergodic $T$ and $\\mu(A)>0$ let $r_A(x)=\\min\\{n\\ge1:T^nx\\in A\\}$ (finite a.e. by recurrence) and $A_k=\\{x\\in A:r_A=k\\}$. The sets $T^jA_k$ with $0\\le j<k$ are disjoint, and by ergodicity their union over $k,j$ covers $X$ up to a null set, so $1=\\sum_k\\sum_{j<k}\\mu(T^jA_k)=\\sum_kk\\mu(A_k)=\\int_Ar_A\\,d\\mu$. Thus $\\int_Ar_A\\,d\\mu(\\cdot|A)=\\frac1{\\mu(A)}$ ✓. Check: rotation by $\\sqrt2-1$, $A=[0,0.1)$, $\\mu(A)=0.1$: return times $5,12,17$ with average $10.0$ ✓ (measured over $2\\cdot10^6$ steps).",
        "**Gauss map invariance and digit frequency.** For $\\nu=\\frac{dx}{\\ln2(1+x)}$ and $G(x)=\\{\\frac1x\\}$, $G^{-1}[0,y]=\\bigcup_{a\\ge1}[\\frac1{a+y},\\frac1a]$ so $\\nu(G^{-1}[0,y])=\\frac1{\\ln2}\\sum_a\\ln\\frac{1+1/a}{1+1/(a+y)}=\\frac1{\\ln2}\\sum_a\\left(\\ln\\frac{a+1}a-\\ln\\frac{a+y+1}{a+y}\\right)$, a telescoping series equal to $\\frac1{\\ln2}\\ln(1+y)=\\nu[0,y]$ ✓. The first digit is $a$ iff $x\\in(\\frac1{a+1},\\frac1a]$, which has $\\nu$-measure $\\log_2\\frac{(a+1)^2}{a(a+2)}$: $a=1$: $\\log_2\\frac43=0.415$; $a=2$: $\\log_2\\frac98=0.170$; $a=3$: $\\log_2\\frac{16}{15}=0.093$ ✓. Ergodicity of $G$ (via the Gauss-Kuzmin theorem) and Birkhoff then give the digit statistics and Khinchin's constant $2.6854$ (a random real with $2000$ digits had geometric mean $2.71$).",
        "**The cat map is mixing.** Take Fourier modes $e_k(x)=e^{2\\pi ik\\cdot x}$, $k\\in\\mathbb Z^2$. Then $e_k\\circ A=e_{A^{\\mathsf T}k}$, so $\\langle e_k\\circ A^n,e_m\\rangle=1$ if $(A^{\\mathsf T})^nk=m$ and $0$ otherwise. For $k\\ne0$ the vectors $(A^{\\mathsf T})^nk$ leave every finite set (the expanding eigenvalue $2.618$: for $k=(1,0)$ they are $(1,0),(2,1),(5,3),(13,8),(34,21),(89,55),\\dots$ with Fibonacci entries), so $\\langle e_k\\circ A^n,e_m\\rangle\\to0=\\langle e_k,1\\rangle\\langle1,e_m\\rangle$ for $k\\ne0$, and trivially for $k=0$. By density of trigonometric polynomials, $\\langle f\\circ A^n,g\\rangle\\to\\int f\\int g$ for all $f,g\\in L^2$: mixing ✓.",
      ],
      example: [
        "**Statistical mechanics.** The ergodic hypothesis, that a system explores all of its energy surface so that time averages equal microcanonical averages, is exactly the ergodicity of the flow with respect to Liouville measure; hard-sphere gases (Sinai billiards) are proven ergodic, while other systems (the Fermi-Pasta-Ulam chain, KAM tori of near-integrable systems) are not, with consequences for thermalization.",
        "**Monte Carlo and sampling.** Markov chain Monte Carlo relies on the ergodic theorem: the average of $f$ along a long run of an ergodic chain with stationary distribution $\\pi$ converges to $\\int f\\,d\\pi$, which is why one run of a Metropolis-Hastings sampler estimates an expectation; the rate depends on mixing (spectral gap), which the ergodic theorem alone does not give.",
        "**Number theory and normal numbers.** Birkhoff for the doubling and Gauss maps proves that almost every real is normal in every base and has Khinchin-type continued fraction statistics, though no natural constant ($\\pi$, $e$, $\\sqrt2$) is proven normal; Weyl equidistribution of $\\{n\\alpha\\}$ underlies discrepancy theory, the three-gap theorem and quasi-Monte Carlo integration.",
      ],
      mistakes: [
        "Applying Birkhoff to every starting point: the theorem holds only almost everywhere (a periodic orbit has its own averages), and the exceptional set can be uncountable; unique ergodicity upgrades it to every point for continuous $f$.",
        "Confusing ergodic with mixing: irrational rotations are ergodic and have no decay of correlations ($\\langle f\\circ R^n,f\\rangle$ oscillates), so they are not mixing.",
        "Forgetting invariance: for a measure not preserved by $T$ (Lebesgue measure for the Gauss map) the time average converges to the integral against the invariant measure $\\frac{dx}{\\ln2(1+x)}$, which differs from the Lebesgue integral.",
        "Assuming an infinite invariant measure behaves the same: on an infinite measure space (the translation $x\\mapsto x+1$ of $\\mathbb R$) points do not return and the averages tend to $0$; recurrence and Birkhoff need a finite measure.",
        "Concluding that time averages equal space averages for non-ergodic maps: for rotation by $\\frac14$ and $f=\\mathbf 1_{[0,0.3)}$, the orbit of $0$ has average $0.5$ and the orbit of $0.1$ has average $0.25$, neither equal to $0.3$.",
      ],
      formulas: [
        "$A_nf(x)=\\frac1n\\sum_{k<n}f(T^kx)\\to\\bar f(x)$ a.e. (Birkhoff); $\\bar f=\\int f\\,d\\mu$ if ergodic; von Neumann: $A_nf\\to Pf$ in $L^2$",
        "Kac: $\\int_Ar_A\\,d\\mu=1$, mean return time $\\frac1{\\mu(A)}$; Gauss measure $\\frac{dx}{\\ln2\\,(1+x)}$, digit frequency $\\log_2\\frac{(a+1)^2}{a(a+2)}$",
        "Khinchin $K=2.6854$, Levy $e^{\\pi^2/(12\\ln2)}=3.2758$; rotation $R_\\alpha$ ergodic iff $\\alpha\\notin\\mathbb Q$; mixing: $\\mu(A\\cap T^{-n}B)\\to\\mu(A)\\mu(B)$",
        "maximal inequality $\\mu\\{\\sup_nA_nf>t\\}\\le\\frac1t\\int|f|$; hierarchy Bernoulli $\\Rightarrow K\\Rightarrow$ mixing $\\Rightarrow$ weak mixing $\\Rightarrow$ ergodic",
      ],
      deep: {
        intro: [
          "**Subadditive and multiplicative ergodic theorems.** Kingman's subadditive ergodic theorem says that if $f_{m+n}\\le f_m+f_n\\circ T^m$ then $\\frac1nf_n$ converges a.e.; it gives the existence of Lyapunov exponents for products of random matrices (Furstenberg-Kesten) and, in its multiplicative form, **Oseledets' theorem**: for a cocycle of matrices there is an invariant measurable splitting with growth rates $\\lambda_1>\\dots>\\lambda_k$ almost everywhere. Oseledets' theorem is the basis of Pesin theory and of the study of Lyapunov spectra of chaotic and random systems.",
          "**Ratner theory, unipotent flows and number theory.** Ratner's theorems classify invariant measures and orbit closures of unipotent flows on homogeneous spaces $G/\\Gamma$: every orbit closure is homogeneous and every ergodic invariant measure is algebraic. Margulis used this to prove the Oppenheim conjecture (values of indefinite irrational quadratic forms in $\\ge3$ variables are dense), and Einsiedler-Katok-Lindenstrauss proved that the set of exceptions to Littlewood's conjecture has Hausdorff dimension $0$; ergodic theory of group actions on homogeneous spaces is the main bridge between dynamics and Diophantine approximation.",
        ],
        key: [
          "**Kingman and Oseledets.** Sub-additive averages converge; matrix cocycles have Lyapunov splittings a.e.",
          "**Ratner.** Unipotent flows on $G/\\Gamma$ have homogeneous orbit closures and algebraic invariant measures.",
          "**Oppenheim and Littlewood.** Proved or nearly proved using rigidity of measures on homogeneous spaces.",
        ],
        example: [
          "**Random matrix products.** For i.i.d. matrices $M_k$ (for example $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ and $\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$ each with probability $\\frac12$), $\\frac1n\\ln\\lVert M_n\\cdots M_1\\rVert\\to\\lambda>0$ a.s. (Furstenberg), the top Lyapunov exponent that governs the growth of a random Fibonacci-type recursion.",
          "**Szemeredi via ergodic theory.** Furstenberg's proof shows that for every ergodic system and $\\mu(A)>0$ the average $\\frac1N\\sum_{n<N}\\mu(A\\cap T^{-n}A\\cap T^{-2n}A)$ has a positive liminf, a statement about a single rotation-like factor: for $R_\\alpha$ with $\\alpha$ irrational and an interval of length $\\ell\\le\\frac12$ the limit equals $\\frac{\\ell^2}2$ (integrate $\\mu(A\\cap(A-t)\\cap(A-2t))=\\ell-2|t|$ over $|t|<\\frac\\ell2$), which is positive, as multiple recurrence requires.",
          "**Counting returns.** For the Gauss map and the cylinder $A=\\{a_1=1\\}=(\\frac12,1]$ with $\\nu(A)=0.415$, Kac gives mean return time $\\frac1{0.415}=2.41$; for the cylinder $\\{a_1=3\\}$ with measure $0.093$ the mean return time is $10.7$.",
        ],
        mistakes: [
          "Applying Birkhoff to a non-integrable function: the averages may diverge ($f(x)=\\frac1x$ for the Lebesgue-preserving doubling map has $\\int f=\\infty$ and the averages tend to infinity a.s.).",
          "Assuming Oseledets exponents are the same as the eigenvalues of the matrices: for products they are Lyapunov exponents of the cocycle and can be strictly smaller than the log of the spectral radius of the mean.",
          "Believing Ratner theory applies to every homogeneous flow: it requires unipotent (or generated by unipotents) actions; diagonal flows have many exotic invariant measures (Cartan actions are the subject of the Einsiedler-Katok-Lindenstrauss and Furstenberg conjectures).",
        ],
        formulas: [
          "Kingman: $f_{m+n}\\le f_m+f_n\\circ T^m\\Rightarrow\\frac{f_n}n\\to f$ a.e.; Oseledets splitting $E_1\\oplus\\dots\\oplus E_k$ with exponents $\\lambda_1>\\dots>\\lambda_k$",
          "Kac for Gauss cylinders: mean return time $\\frac1{\\nu(a_1=a)}=\\frac1{\\log_2\\frac{(a+1)^2}{a(a+2)}}$",
          "Furstenberg-Kesten: $\\frac1n\\ln\\lVert M_n\\cdots M_1\\rVert\\to\\lambda$ a.s.",
        ],
      },
      quiz: [
        mc("Basics", "A measure-preserving map satisfies", "$\\mu(T^{-1}A)=\\mu(A)$", ["$T(A)=A$ always", "$\\mu(A)=0$", "$T$ is the identity"], "Invariance of the measure."),
        mc("Basics", "An ergodic map has invariant sets of measure", "$0$ or $1$ only", ["exactly $\\frac12$", "any value", "at least $\\frac12$"], "Cannot be decomposed."),
        mc("Key ideas", "Birkhoff's theorem says time averages converge", "almost everywhere", ["for every point", "only in $L^1$", "never"], "Pointwise a.e. convergence."),
        mc("Key ideas", "The rotation $x\\mapsto x+\\alpha$ is ergodic iff", "$\\alpha$ is irrational", ["$\\alpha$ is rational", "$\\alpha<\\frac12$", "$\\alpha=0$"], "Fourier argument."),
        mc("Worked examples", "Kac's lemma gives mean return time to $A$ of", "$\\frac1{\\mu(A)}$", ["$\\mu(A)$", "$\\ln\\mu(A)$", "$2\\mu(A)$"], "For $A=[0,0.1)$ the mean is $10$."),
        mc("Worked examples", "The Gauss map preserves", "$\\frac{dx}{\\ln2\\,(1+x)}$", ["Lebesgue measure", "$dx/x$", "$\\delta_0$"], "Telescoping check."),
        mc("Worked examples", "The frequency of the continued fraction digit $1$ is", "$\\log_2\\frac43\\approx0.415$", ["$\\frac12$", "$\\frac13$", "$0.1$"], "$\\nu(\\frac12,1]$."),
        mc("Theory and proofs", "The von Neumann theorem says $A_nf\\to$", "the projection of $f$ onto invariant functions in $L^2$", ["$f$", "$0$", "$\\int|f|$"], "The mean ergodic theorem."),
        mc("Theory and proofs", "Poincare recurrence requires", "a finite invariant measure", ["an infinite measure", "continuity of $T$ only", "ergodicity"], "Disjoint images would exhaust the measure."),
        mc("Theory and proofs", "Unique ergodicity gives convergence of $A_nf(x)$ for", "every $x$ (continuous $f$)", ["a.e. $x$ only", "no $x$", "periodic $x$ only"], "Used in Weyl equidistribution."),
        mc("Common mistakes", "Ergodic implies mixing", "false: irrational rotations are ergodic but not mixing", ["true", "true for invertible maps", "true in dimension one"], "Correlations oscillate.", true),
        mc("Common mistakes", "The Birkhoff limit at every point equals the space average for a non-ergodic map", "false: it depends on the ergodic component", ["true", "true for continuous maps", "true for rotations"], "Rotation by $\\frac14$: averages $0.5$ and $0.25$."),
        mc("Common mistakes", "Birkhoff and recurrence hold on infinite measure spaces", "false: translation on $\\mathbb R$ has no recurrence", ["true", "true for rotations", "true for ergodic maps"], "Finiteness is needed."),
        mc("Quick reference", "Khinchin's constant is about", "$2.685$", ["$1.618$", "$3.14$", "$0.577$"], "Geometric mean of continued fraction digits."),
        mc("Quick reference", "The cat map is", "mixing", ["only ergodic", "not ergodic", "periodic"], "Correlations of Fourier modes decay."),
      ],
    },
  );

  // ---- Figures: running averages for an ergodic versus a non-ergodic rotation; first returns to an interval on the circle. ----
  const averages = (() => {
    const x0 = 44; const x1 = 300; const y1 = 150; const y0 = 34; const N = 60;
    const X = (n) => x0 + (x1 - x0) * n / N; const Y = (v) => y1 - v * (y1 - y0) / 0.7;
    let inner = text(240, 14, "Birkhoff averages of f = 1[0,0.3) along a rotation orbit", label("fg-ta", "middle", 11));
    inner += line(x0, y1, x1, y1, "fg-axis") + line(x0, y1, x0, y0 - 6, "fg-axis");
    inner += line(x0, Y(0.3), x1, Y(0.3), "fg-b", true);
    const run = (alpha, start) => { let c = 0; let d = ""; for (let n = 1; n <= N; n += 1) { const y = (start + (n - 1) * alpha) % 1; if (y < 0.3 - 1e-12) c += 1; if (n < 6) continue; d += (n === 6 ? "M" : "L") + X(n).toFixed(1) + " " + Y(c / n).toFixed(1) + " "; } return d; };
    inner += path(run(Math.sqrt(2) - 1, 0), "fg-a") + path(run(0.25, 0), "fg-c") + path(run(0.25, 0.1), "fg-c");
    inner += text(x0 - 4, Y(0.3) + 4, "0.3", label("fg-tb", "end", 10)) + text(x0 - 4, Y(0.5) + 4, "0.5", label("fg-tm", "end", 10)) + text(x0 - 4, Y(0.25) + 4, "0.25", label("fg-tm", "end", 10));
    inner += text(x1 + 10, 48, "dashed: space average 0.3", label("fg-tb", "start", 10)) + text(x1 + 10, 68, "blue: alpha = sqrt2 - 1", label("fg-ta", "start", 10)) + text(x1 + 10, 88, "green: alpha = 1/4, x0 = 0", label("fg-tc", "start", 10)) + text(x1 + 10, 102, "  tends to 0.5", label("fg-tc", "start", 10)) + text(x1 + 10, 122, "green: alpha = 1/4, x0 = 0.1", label("fg-tc", "start", 10)) + text(x1 + 10, 136, "  tends to 0.25", label("fg-tc", "start", 10));
    inner += text((x0 + x1) / 2, y1 + 14, "n (number of steps)", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A plot of running time averages versus the number of steps, with the blue curve for an irrational rotation settling onto the dashed orange line at zero point three, and two green curves for a rational rotation by one quarter settling to different values zero point five and zero point two five", { w: 480, h: 176 });
  })();
  const returns = (() => {
    const cx = 130; const cy = 92; const R = 66; const a = (Math.sqrt(5) - 1) / 2;
    let inner = text(240, 14, "Rotation by the golden ratio: the first 13 points and returns to the arc [0, 0.1)", label("fg-ta", "middle", 11));
    inner += circle(cx, cy, R, "fg-axis");
    const P = (t, r = R) => [cx + r * Math.sin(2 * Math.PI * t), cy - r * Math.cos(2 * Math.PI * t)];
    let arc = "M" + P(0)[0].toFixed(1) + " " + P(0)[1].toFixed(1);
    for (let k = 1; k <= 12; k += 1) arc += " L" + P(0.1 * k / 12)[0].toFixed(1) + " " + P(0.1 * k / 12)[1].toFixed(1);
    inner += path(arc, "fg-b") + path(arc, "fg-b");
    for (let n = 0; n < 13; n += 1) { const t = (n * a) % 1; const [px, py] = P(t); inner += circle(px, py, 3.2, t < 0.1 ? "fg-fill-b" : "fg-fill-a"); const [lx, ly] = P(t, R + 12); inner += text(lx, ly + 3, String(n), label("fg-tm", "middle", 9)); }
    inner += text(cx, cy + 3, "mu(A) = 0.1", label("fg-tb", "middle", 11));
    inner += text(280, 48, "only points 0 and 5 land in the arc", label("fg-tb", "start", 11));
    inner += text(280, 70, "visit times 0, 5, 13, 26, 34, ...", label("fg-tm", "start", 10));
    inner += text(280, 92, "three-gap theorem: returns take", label("fg-tc", "start", 11)) + text(280, 108, "only the values 5, 8 or 13", label("fg-tc", "start", 11));
    inner += text(280, 132, "Kac: mean return time = 1/0.1 = 10", label("fg-ta", "start", 11));
    return FG.svg(inner, "A circle with thirteen numbered points of a golden ratio rotation orbit, most in blue and the three that fall in an orange arc of length one tenth shown in orange, with notes about the three gap theorem and Kac's lemma", { w: 480, h: 176 });
  })();
  FIGURES["ergodic-theory-invariant-measures-birkhoff-and-von-neumann-ergodic-theorems-mixing-and-recurrence"] = [
    { section: "Key ideas", caption: "An irrational rotation's time average settles to the space average; a rational rotation's depends on the start.", svg: averages },
    { section: "Worked examples", caption: "Returns of a rotation orbit to a small arc take only a few values and average 1 over the arc's measure.", svg: returns },
  ];
})();
