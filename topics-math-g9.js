// Built-in topics (Mathematics, graduate, Functional analysis, part 2): the Hahn-Banach theorem;
// the open mapping, closed graph and uniform boundedness theorems.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "hahn-banach-theorem-extension-of-functionals-separation-of-convex-sets-dual-spaces-and-reflexivity",
      subject: "Mathematics",
      stage: "Graduate",
      title: "The Hahn-Banach Theorem: Extension of Functionals, Separation of Convex Sets, Dual Spaces and Reflexivity",
      keywords: ["hahn banach extension theorem with sublinear functional", "norm preserving extension of a bounded functional", "separating hyperplane theorem for convex sets in banach spaces", "norm of a vector as maximum over the dual unit ball", "dual of l p is l q and dual of c0 is l1", "reflexive banach space and the canonical embedding", "banach limit on l infinity", "non uniqueness of hahn banach extension in l1", "distance to a subspace via annihilating functionals", "dual space separates points of a normed space", "bidual and the canonical map j", "banach alaoglu theorem weak star compactness"],
      intro: [
        "How much can you say about a normed space by looking at its **bounded linear functionals**? The **Hahn-Banach theorem** answers: almost everything. It says that a linear functional defined on a subspace and dominated by a norm (or any sublinear function) can be **extended** to the whole space without increasing its norm. This guarantees that the **dual space** $X^*$ is rich enough to recognize every vector: if $x\\ne0$ there is a functional $\\varphi$ with $\\varphi(x)=\\|x\\|$ and $\\|\\varphi\\|=1$.",
        "Geometrically the theorem says that convex sets can be **separated by hyperplanes**, the infinite-dimensional form of the fact that a point outside a convex region can be cut off by a line. It underlies duality in optimization, the theory of weak topologies, and the study of the **bidual** $X^{\\ast\\ast}$ and **reflexive** spaces, where $X=X^{\\ast\\ast}$.",
        "This guide states the analytic and geometric forms, proves the one-step extension, derives the main consequences, computes duals of standard spaces, and discusses reflexivity and the failure of uniqueness.",
      ],
      key: [
        "**Analytic form.** Let $p$ be a sublinear function on a real vector space $X$ ($p(x+y)\\le p(x)+p(y)$, $p(\\alpha x)=\\alpha p(x)$ for $\\alpha\\ge0$), $M\\subseteq X$ a subspace and $f:M\\to\\mathbb R$ linear with $f\\le p$ on $M$. Then there is a linear $F:X\\to\\mathbb R$ with $F|_M=f$ and $F\\le p$ on $X$.",
        "**Normed form.** If $X$ is a normed space, $M\\subseteq X$ a subspace and $f\\in M^*$, there is $F\\in X^*$ with $F|_M=f$ and $\\|F\\|=\\|f\\|$. (Take $p(x)=\\|f\\|\\|x\\|$.) The complex case works the same way.",
        "**The dual separates points.** For $x\\ne0$ there is $\\varphi\\in X^*$ with $\\|\\varphi\\|=1$ and $\\varphi(x)=\\|x\\|$. Hence $\\|x\\|=\\max_{\\|\\varphi\\|\\le1}|\\varphi(x)|$: a norm is determined by the functionals. In $\\mathbb R^2$ with the $\\ell^1$ norm the norming functional of $(1,1)$ is $\\varphi(x)=x_1+x_2$: its dual ($\\ell^\\infty$) norm is $\\max(1,1)=1$ and $\\varphi(1,1)=2=\\|(1,1)\\|_1$.",
        "**Distance to a subspace.** $\\operatorname{dist}(x,M)=\\max\\{|\\varphi(x)|:\\varphi\\in M^\\perp,\\ \\|\\varphi\\|\\le1\\}$, where $M^\\perp$ is the set of functionals vanishing on $M$. A subspace $M$ is dense iff $M^\\perp=\\{0\\}$: to show a set of vectors spans a dense subspace, show that no nonzero functional kills them.",
        "**Non-uniqueness.** On $\\mathbb R^2$ with the $\\ell^1$ norm, $M=\\mathbb R(1,0)$ and $f(t,0)=t$ ($\\|f\\|=1$): every $F(x_1,x_2)=x_1+cx_2$ with $|c|\\le1$ is a norm-one extension (since $\\|F\\|=\\max(1,|c|)$). With the Euclidean norm the extension is unique: $c=0$. Uniqueness holds in strictly convex duals, such as Hilbert spaces.",
        "**Geometric form (separation).** If $A,B$ are disjoint convex sets in a normed space and $A$ is open, there is $\\varphi\\in X^*$ and $\\alpha$ with $\\varphi(a)<\\alpha\\le\\varphi(b)$ for all $a\\in A$, $b\\in B$: a closed hyperplane $\\{\\varphi=\\alpha\\}$ separates them. If $A$ is compact and $B$ closed convex, the separation is strict. Example: the $\\ell^1$ ball $\\{|x_1|+|x_2|<1\\}$ and the point $(1,1)$ are separated by $\\varphi=x_1+x_2$, since $\\varphi<1\\le2=\\varphi(1,1)$.",
        "**Duals of standard spaces.** $(\\ell^p)^*=\\ell^q$ for $1\\le p<\\infty$, $\\frac1p+\\frac1q=1$; $(c_0)^*=\\ell^1$; $(\\ell^1)^*=\\ell^\\infty$; $(L^p)^*=L^q$ ($1\\le p<\\infty$, $\\sigma$-finite for $p=1$); $(C[0,1])^*=$ finite signed Borel measures (Riesz). $(\\ell^\\infty)^*$ is strictly larger than $\\ell^1$.",
        "**Reflexivity.** The canonical embedding $J:X\\to X^{\\ast\\ast}$, $(Jx)(\\varphi)=\\varphi(x)$, is an isometry (by Hahn-Banach). $X$ is **reflexive** if $J$ is onto. Hilbert spaces and $\\ell^p,L^p$ ($1<p<\\infty$) are reflexive; $c_0,\\ell^1,\\ell^\\infty,C[0,1],L^1$ are not. For $c_0$: $c_0^{\\ast\\ast}=\\ell^\\infty\\ne c_0$.",
        "**Banach limits.** The limit functional on the closed subspace $c\\subset\\ell^\\infty$ of convergent sequences extends, by Hahn-Banach, to a shift-invariant positive functional $\\operatorname{LIM}$ on all of $\\ell^\\infty$ with $\\operatorname{LIM}(x)=\\lim x_n$ for convergent $x$. For $x=(1,0,1,0,\\dots)$: $\\operatorname{LIM}(x)=\\frac12$, since $x+Sx=(1,1,1,\\dots)$ and $\\operatorname{LIM}$ is shift-invariant.",
      ],
      theory: [
        "**One-step extension.** Let $f\\le p$ on $M$ and $x_0\\notin M$. We seek a value $c=F(x_0)$ such that $f(m)+tc\\le p(m+tx_0)$ for all $m\\in M$, $t\\in\\mathbb R$. For $t>0$ this says $c\\le p(m/t+x_0)-f(m/t)$; for $t<0$ it says $c\\ge f(m')-p(m'-x_0)$. Such $c$ exists iff $\\sup_{m'}[f(m')-p(m'-x_0)]\\le\\inf_m[p(m+x_0)-f(m)]$, which holds because $f(m)+f(m')=f(m+m')\\le p(m+m')\\le p(m+x_0)+p(m'-x_0)$.",
        "**Zorn's lemma finishes the proof.** Partially order the extensions $(N,g)$ with $M\\subseteq N$, $g|_M=f$, $g\\le p$ on $N$. Every chain has an upper bound (the union). A maximal element must have $N=X$, otherwise the one-step extension extends it further. (So the theorem uses the axiom of choice in its full form for non-separable spaces; for separable normed spaces countable induction suffices.)",
        "**Normed form and the norming functional.** For $x_0\\ne0$, define $f(tx_0)=t\\|x_0\\|$ on $\\mathbb Rx_0$. Then $|f|\\le\\|\\cdot\\|$, and the extension $F$ has $\\|F\\|\\le1$, $F(x_0)=\\|x_0\\|$. Hence $\\|J x\\|=\\|x\\|$ and $J$ is an isometric embedding.",
        "**Geometric form from the analytic form.** For an open convex $A\\ni0$, the Minkowski gauge $p_A(x)=\\inf\\{t>0:x\\in tA\\}$ is sublinear. Given a point $x_0\\notin A$ define $f(tx_0)=t$ and extend; then $F(x_0)=1$ while $F<1$ on $A$ (since $p_A<1$ on $A$): the hyperplane $\\{F=1\\}$ separates. General separation reduces to this by translating $A-B$ to contain $0$.",
        "**Why $\\ell^\\infty$ has a big dual.** Banach limits are elements of $(\\ell^\\infty)^*$ that annihilate $c_0$ (all sequences tending to $0$); a functional $\\sum a_nx_n$ with $a\\in\\ell^1$ would not vanish on all $e_n$ unless $a=0$. So $\\operatorname{LIM}\\notin\\ell^1$, and $(\\ell^\\infty)^*\\supsetneq\\ell^1$.",
      ],
      proofs: [
        "**The $\\ell^1$ example.** On $\\mathbb R^2$ with $\\|x\\|_1=|x_1|+|x_2|$, the dual norm of $F=(1,c)$ is $\\max(1,|c|)$ (the dual of $\\ell^1$ is $\\ell^\\infty$). So $F(x)=x_1+cx_2$ extends $f(t,0)=t$ with norm $1$ exactly for $|c|\\le1$: a whole interval of norm-preserving extensions. In $\\ell^2$ the dual norm is $\\sqrt{1+c^2}$, so only $c=0$.",
        "**Separating a point from the $\\ell^1$ ball.** For $\\varphi(x)=x_1+x_2$ and $\\|x\\|_1<1$: $\\varphi(x)\\le|x_1|+|x_2|<1$. At $(1,1)$ the value is $2\\ge1$. The hyperplane $x_1+x_2=1$ touches the closure of the ball along the edge from $(1,0)$ to $(0,1)$ and separates it from $(1,1)$.",
        "**Distance to a subspace.** In $\\ell^2$ with $M=\\operatorname{span}(e_1)$ and $x=(2,3,0,\\dots)$: $M^\\perp=\\{\\varphi=(0,y_2,\\dots)\\}$, and $\\max|\\varphi(x)|=\\max|3y_2|=3$ over $\\|y\\|\\le1$. So $\\operatorname{dist}(x,M)=3$, matching the direct computation.",
        "**$c_0^{\\ast\\ast}=\\ell^\\infty$.** $c_0^*=\\ell^1$ (pair $y\\in\\ell^1$ with $x\\in c_0$ by $\\sum x_ny_n$) and $(\\ell^1)^*=\\ell^\\infty$, so $c_0^{\\ast\\ast}=\\ell^\\infty$. The embedding $J$ sends $c_0$ to itself inside $\\ell^\\infty$, missing the constant sequence $(1,1,\\dots)$, which is not in $c_0$. So $c_0$ is not reflexive.",
        "**Banach limit of $(1,0,1,0,\\dots)$.** Let $x=(1,0,1,0,\\dots)$ and $Sx=(0,1,0,1,\\dots)$ (shift). Then $x+Sx=(1,1,1,\\dots)$ with $\\operatorname{LIM}=1$, and shift-invariance gives $\\operatorname{LIM}(Sx)=\\operatorname{LIM}(x)$, so $2\\operatorname{LIM}(x)=1$. Yet $x$ does not converge: a generalized limit assigns it the average.",
        "**Dense spans by annihilators.** The functions $x^n$ span a dense subspace of $C[0,1]$ because a measure $\\mu$ with $\\int x^nd\\mu=0$ for all $n$ must be $0$ (Weierstrass plus Hahn-Banach): $M^\\perp=\\{0\\}$.",
      ],
      example: [
        "**Optimization and economics.** Separating hyperplanes give Lagrange multipliers, the duality of convex programs, Farkas' lemma, and the existence of prices supporting an efficient allocation.",
        "**PDE and calculus of variations.** Hahn-Banach produces linear functionals with prescribed behavior, such as the existence of distributions with given properties, and underlies the proof that weak limits exist.",
        "**Approximation theory.** To show a family of functions is complete (dense), one shows that no nonzero functional annihilates it, the method used for polynomials, trigonometric polynomials and radial basis functions.",
      ],
      mistakes: [
        "Assuming Hahn-Banach extensions are unique. They are unique only when the dual norm is strictly convex at the functional; in $\\ell^1$ there are many.",
        "Applying the geometric form to two non-convex sets, or two closed convex sets that touch asymptotically (they may not be strictly separable).",
        "Assuming every Banach space is reflexive. $c_0$, $\\ell^1$, $\\ell^\\infty$, $C[0,1]$ and $L^1$ are not.",
        "Confusing $J(X)$ with $X^{\\ast\\ast}$; $J$ is always an isometry but not always onto.",
        "Using a Banach limit as if it were a limit: it exists for all bounded sequences but is not unique and is not given by any formula.",
      ],
      formulas: [
        "$f\\le p$ on $M\\Rightarrow\\exists F$ linear, $F|_M=f$, $F\\le p$",
        "$\\|F\\|=\\|f\\|$ (normed form); $\\|x\\|=\\max_{\\|\\varphi\\|\\le1}|\\varphi(x)|$",
        "$\\operatorname{dist}(x,M)=\\max\\{|\\varphi(x)|:\\varphi\\in M^\\perp,\\|\\varphi\\|\\le1\\}$",
        "$(\\ell^p)^*=\\ell^q$; $c_0^*=\\ell^1$; $(\\ell^1)^*=\\ell^\\infty$",
        "$J:X\\to X^{\\ast\\ast}$ isometric; reflexive iff onto",
      ],
      deep: {
        intro: [
          "**Banach-Alaoglu.** The closed unit ball of $X^*$ is compact in the weak-* topology (the topology of pointwise convergence on $X$). This is Tychonoff's theorem applied to a product of intervals. For separable $X$ the ball is also metrizable, so bounded sequences in $X^*$ have weak-* convergent subsequences.",
          "**Krein-Milman and extreme points.** A compact convex set in a locally convex space is the closed convex hull of its extreme points. Combined with Banach-Alaoglu, the unit ball of $X^*$ is the weak-* closed convex hull of its extreme points; for $C(K)^*$ the extreme points are $\\pm\\delta_x$.",
          "**Locally convex spaces.** Hahn-Banach holds in any locally convex topological vector space; the right setting for distributions, weak topologies and test function spaces, where the topology is given by a family of seminorms rather than a single norm.",
        ],
        key: [
          "**Banach-Alaoglu:** the dual unit ball is weak-* compact.",
          "**Krein-Milman:** compact convex sets are generated by extreme points.",
          "**Locally convex spaces** carry the theory beyond normed spaces.",
        ],
        example: [
          "**Compactness.** The sequence $e_n\\in\\ell^1=c_0^*$ converges weak-* to $0$ (test against $x\\in c_0$: $x_n\\to0$), though $\\|e_n\\|=1$.",
          "**Extreme points.** The unit ball of $\\ell^\\infty_2$ (a square) has four extreme points $(\\pm1,\\pm1)$.",
          "**Distributions.** The space $\\mathcal D'(\\Omega)$ of distributions is the dual of test functions, and Hahn-Banach shows many distributions exist.",
        ],
        mistakes: [
          "Expecting norm compactness of the dual ball in infinite dimensions.",
          "Using sequential compactness for nonseparable $X$ (the weak-* topology need not be metrizable).",
          "Forgetting local convexity when applying Hahn-Banach in topological vector spaces.",
        ],
        formulas: [
          "Alaoglu: $B_{X^*}$ is weak-* compact",
          "Krein-Milman: $K=\\overline{\\operatorname{co}}(\\operatorname{ext}K)$",
          "weak-*: $\\varphi_n\\to\\varphi$ iff $\\varphi_n(x)\\to\\varphi(x)$ for all $x$",
        ],
      },
      quiz: [
        mc("Basics", "The Hahn-Banach theorem lets us extend a bounded functional from a subspace to the whole space", "with the same norm", ["with a larger norm", "only in finite dimensions", "uniquely"], "Norm-preserving extension."),
        mc("Basics", "The dual space $X^*$ consists of", "bounded linear functionals on $X$", ["all linear functionals", "continuous functions on $X$", "operators from $X$ to $X$"], "$\\varphi:X\\to\\mathbb R$ bounded."),
        mc("Key ideas", "For $x\\ne0$ Hahn-Banach gives a functional $\\varphi$ with", "$\\|\\varphi\\|=1$ and $\\varphi(x)=\\|x\\|$", ["$\\varphi(x)=0$", "$\\|\\varphi\\|=\\|x\\|^2$", "$\\varphi=x$"], "The norming functional."),
        mc("Key ideas", "$M$ is dense in $X$ if and only if", "the only functional vanishing on $M$ is $0$", ["$M$ is closed", "$M=X^*$", "$M$ is finite-dimensional"], "$M^\\perp=\\{0\\}$."),
        mc("Worked examples", "On $\\mathbb R^2$ with the $\\ell^1$ norm, norm-one extensions of $f(t,0)=t$ are $x_1+cx_2$ for", "$|c|\\le1$", ["$c=0$ only", "$c\\ge1$", "all $c$"], "The dual norm is $\\max(1,|c|)$."),
        mc("Worked examples", "The functional $\\varphi=x_1+x_2$ separates the $\\ell^1$ unit ball from", "the point $(1,1)$", ["the origin", "the point $(\\frac12,\\frac12)$", "the point $(0,0.9)$"], "$\\varphi<1$ on the ball and $\\varphi(1,1)=2$."),
        mc("Worked examples", "A Banach limit of $(1,0,1,0,\\dots)$ equals", "$\\frac12$", ["$0$", "$1$", "it does not exist"], "Shift-invariance: $x+Sx=(1,1,\\dots)$."),
        mc("Theory and proofs", "The extension step to one more vector requires", "a value $c$ between a supremum and an infimum", ["a basis of $X$", "completeness of $X$", "a compact set"], "The sublinearity guarantees $\\sup\\le\\inf$."),
        mc("Theory and proofs", "The full Hahn-Banach theorem is completed using", "Zorn's lemma", ["induction on dimension only", "Fatou's lemma", "the open mapping theorem"], "A maximal extension is everywhere defined."),
        mc("Theory and proofs", "The geometric Hahn-Banach theorem is derived using", "the Minkowski gauge of an open convex set", ["the Riesz theorem", "Fubini's theorem", "uniform boundedness"], "The gauge is sublinear.", true),
        mc("Common mistakes", "The space $c_0$ is", "not reflexive, since $c_0^{\\ast\\ast}=\\ell^\\infty$", ["reflexive", "a Hilbert space", "equal to $\\ell^1$"], "$J(c_0)\\ne c_0^{\\ast\\ast}$."),
        mc("Common mistakes", "The dual of $\\ell^\\infty$ is", "strictly larger than $\\ell^1$", ["equal to $\\ell^1$", "$c_0$", "$\\ell^2$"], "It contains Banach limits."),
        mc("Common mistakes", "Hahn-Banach extensions are", "not unique in general", ["always unique", "never exist for complete spaces", "unique in $\\ell^1$"], "Unique in strictly convex cases like Hilbert spaces.", true),
        mc("Quick reference", "$(\\ell^p)^*$ for $1<p<\\infty$ is", "$\\ell^q$ with $\\frac1p+\\frac1q=1$", ["$\\ell^p$", "$\\ell^1$", "$\\ell^\\infty$"], "Reflexive for $1<p<\\infty$."),
        mc("Quick reference", "The canonical embedding $J:X\\to X^{\\ast\\ast}$ is always", "an isometry", ["onto", "compact", "the zero map"], "Reflexive means also onto."),
      ],
    },
    {
      id: "open-mapping-closed-graph-and-uniform-boundedness-theorems-baire-category-and-their-applications",
      subject: "Mathematics",
      stage: "Graduate",
      title: "The Open Mapping, Closed Graph and Uniform Boundedness Theorems: Baire Category and Their Applications",
      keywords: ["baire category theorem complete metric space", "open mapping theorem surjective bounded operator", "bounded inverse theorem", "closed graph theorem and closed operators", "uniform boundedness principle banach steinhaus", "fourier series of a continuous function can diverge", "lebesgue constants and divergence of fourier series", "equivalent norms on a banach space", "hellinger toeplitz theorem", "differentiation is a closed unbounded operator", "nowhere dense sets and meager sets", "generic continuous function is nowhere differentiable"],
      intro: [
        "Three of the most useful theorems of functional analysis, the **uniform boundedness principle**, the **open mapping theorem** and the **closed graph theorem**, all come from one source: the **Baire category theorem**, which says that a complete metric space cannot be written as a countable union of nowhere dense sets. Completeness, an abstract property, turns pointwise information into uniform information.",
        "The theorems have a common message: for linear maps between Banach spaces, **algebraic properties force analytic ones**. A pointwise bounded family of operators is uniformly bounded; a bounded operator that is a bijection has a bounded inverse; a linear map whose graph is closed is automatically continuous. None of these has a counterpart for non-complete spaces, and each is used constantly: to show that Fourier series can diverge, that norms are equivalent, or that an operator is bounded without estimating it.",
        "This guide proves Baire's theorem, derives the three consequences, works the classical applications, and uses counterexamples to show that completeness cannot be dropped.",
      ],
      key: [
        "**Baire category theorem.** A complete metric space $X\\ne\\emptyset$ is not a countable union of **nowhere dense** sets (sets whose closure has empty interior). Equivalently, a countable intersection of dense open sets is dense. Sets that are countable unions of nowhere dense sets are called **meager** (first category); complete spaces are 'large' in this sense.",
        "**Uniform boundedness (Banach-Steinhaus).** Let $X$ be Banach, $Y$ normed and $\\{T_\\alpha\\}\\subset B(X,Y)$ with $\\sup_\\alpha\\|T_\\alpha x\\|<\\infty$ for each $x$. Then $\\sup_\\alpha\\|T_\\alpha\\|<\\infty$. Pointwise bounded implies uniformly bounded.",
        "**Open mapping theorem.** If $T:X\\to Y$ is a bounded **surjective** linear map between Banach spaces, then $T$ maps open sets to open sets.",
        "**Bounded inverse theorem.** If $T:X\\to Y$ is a bounded **bijection** between Banach spaces, then $T^{-1}$ is bounded. Consequence: if $X$ is complete under two norms $\\|\\cdot\\|_a\\le C\\|\\cdot\\|_b$, the norms are equivalent.",
        "**Closed graph theorem.** If $T:X\\to Y$ is linear between Banach spaces and its graph $\\{(x,Tx)\\}$ is closed in $X\\times Y$, then $T$ is bounded. Closedness says: $x_n\\to x$ and $Tx_n\\to y$ imply $y=Tx$, which is much easier to check than boundedness.",
        "**Fourier series can diverge.** Let $T_n:C(\\mathbb T)\\to\\mathbb R$, $T_nf=S_nf(0)$ (the $n$-th partial sum of the Fourier series at $0$). Then $\\|T_n\\|$ is the Lebesgue constant $L_n=\\frac1{2\\pi}\\int|D_n|$, which grows like $\\frac4{\\pi^2}\\ln n$ ($L_1=1.436$, $L_{10}=2.223$, $L_{100}=3.139$). Since $L_n\\to\\infty$, uniform boundedness shows that $\\sup_n|S_nf(0)|=\\infty$ for some continuous $f$: there is a continuous function whose Fourier series diverges at $0$.",
        "**Failure without completeness.** On $c_{00}$ (finitely supported sequences, with the sup norm) let $T_nx=nx_n$. For each $x$, $T_nx=0$ for large $n$, so $\\{T_n\\}$ is pointwise bounded, yet $\\|T_n\\|=n\\to\\infty$. The space $c_{00}$ is not complete.",
        "**Closed but unbounded.** Differentiation $D:C^1[0,1]\\to C[0,1]$ is closed (if $f_n\\to f$ uniformly and $f_n'\\to g$ uniformly, then $f'=g$) but unbounded: $f_n=\\frac{\\sin nx}n$ has $\\|f_n\\|_\\infty=\\frac1n$ and $\\|f_n'\\|_\\infty=1$. It does not contradict the closed graph theorem since the domain $C^1$ is not complete in the sup norm.",
        "**Hellinger-Toeplitz.** If $T$ is defined on **all** of a Hilbert space $H$ and is symmetric, $\\langle Tx,y\\rangle=\\langle x,Ty\\rangle$, then $T$ is bounded. Its graph is closed because $\\langle Tx_n,z\\rangle=\\langle x_n,Tz\\rangle\\to\\langle x,Tz\\rangle=\\langle Tx,z\\rangle$. Consequently unbounded symmetric operators in quantum mechanics (position, momentum) cannot be defined on the whole space.",
      ],
      theory: [
        "**Proof of Baire.** Suppose $X=\\bigcup F_n$ with $F_n$ nowhere dense. Choose a closed ball $B_1$ avoiding $\\overline{F_1}$, then a smaller closed ball $B_2\\subset B_1$ avoiding $\\overline{F_2}$, of radius at most $\\frac12$, and so on. The centers form a Cauchy sequence converging (by completeness) to a point in every $B_n$, hence in no $F_n$: a contradiction.",
        "**Proof of uniform boundedness.** Let $A_k=\\{x:\\sup_\\alpha\\|T_\\alpha x\\|\\le k\\}$, a closed set; $X=\\bigcup A_k$. By Baire some $A_k$ contains a ball $B(x_0,r)$. For $\\|z\\|<r$, $\\|T_\\alpha z\\|\\le\\|T_\\alpha(x_0+z)\\|+\\|T_\\alpha x_0\\|\\le2k$, so $\\|T_\\alpha\\|\\le\\frac{2k}r$ for all $\\alpha$.",
        "**Proof of the open mapping theorem.** Write $Y=\\bigcup_nT(B_n)$ where $B_n$ is the ball of radius $n$. By Baire some $\\overline{T(B_n)}$ contains a ball, so by symmetry and convexity $\\overline{T(B_1)}\\supseteq B_Y(0,\\delta)$ for some $\\delta>0$. Completeness of $X$ lets one improve this by an iterative (series) argument to $T(B_1)\\supseteq B_Y(0,\\delta/2)$, which says $T$ maps open sets to open sets.",
        "**Closed graph from open mapping.** The graph $G$ is a closed subspace of the Banach space $X\\times Y$, hence Banach. The projection $\\pi_1:G\\to X$ is a bounded bijection, so by the bounded inverse theorem $\\pi_1^{-1}$ is bounded, and $T=\\pi_2\\circ\\pi_1^{-1}$ is bounded.",
        "**Genericity.** Many properties hold for 'most' elements of a complete space in the Baire sense: continuous functions that are nowhere differentiable form a dense $G_\\delta$ (complement is meager) in $C[0,1]$, even though they look pathological. The existence of such functions, and of continuous functions with divergent Fourier series, is proved by category rather than by construction.",
      ],
      proofs: [
        "**Lebesgue constants.** $T_nf=S_nf(0)=\\frac1{2\\pi}\\int f(t)D_n(t)\\,dt$ with $D_n(t)=\\frac{\\sin(n+\\frac12)t}{\\sin\\frac t2}$. $\\|T_n\\|=\\frac1{2\\pi}\\int|D_n|=L_n$ (attained in the limit by continuous approximations of $\\operatorname{sgn}D_n$). Numerically $L_1=1.4360$, $L_{10}=2.2234$, $L_{100}=3.1388$, matching $\\frac4{\\pi^2}\\ln n+1.27$ and growing without bound.",
        "**The conclusion for Fourier series.** Suppose $\\sup_n|S_nf(0)|<\\infty$ for every continuous $f$. Then $\\{T_n\\}$ is pointwise bounded on the Banach space $C(\\mathbb T)$, so $\\sup\\|T_n\\|<\\infty$ by Banach-Steinhaus, contradicting $L_n\\to\\infty$. So some continuous function has unbounded partial sums at $0$; its Fourier series diverges there.",
        "**$c_{00}$ counterexample.** $T_nx=nx_n$ on $c_{00}$ with $\\|x\\|_\\infty$: for fixed $x$ supported on $\\{1,\\dots,N\\}$, $T_nx=0$ for $n>N$, so $\\sup_n|T_nx|=\\max_{n\\le N}n|x_n|<\\infty$. But for $x=e_n$, $\\|x\\|=1$ and $T_nx=n$: $\\|T_n\\|=n$. Uniform boundedness fails because $c_{00}$ is not complete.",
        "**Equivalent norms.** On $C[0,1]$, $\\|f\\|_1\\le\\|f\\|_\\infty$, but the norms are not equivalent ($f_n=x^n$ has $\\|f_n\\|_\\infty=1$ and $\\|f_n\\|_1=\\frac1{n+1}$). The bounded inverse theorem does not apply because $(C[0,1],\\|\\cdot\\|_1)$ is not complete. On a space complete in both norms with $\\|x\\|_a\\le C\\|x\\|_b$, the identity $(X,\\|\\cdot\\|_b)\\to(X,\\|\\cdot\\|_a)$ is a bounded bijection and its inverse is bounded: equivalence.",
        "**Differentiation is closed.** If $f_n\\to f$ and $f_n'\\to g$ uniformly then $f_n(x)=f_n(0)+\\int_0^xf_n'\\to f(0)+\\int_0^xg$, so $f\\in C^1$ with $f'=g$: the graph is closed. Boundedness fails for $f_n=\\frac{\\sin nx}n$: $\\|f_n\\|_\\infty=\\frac1n\\to0$ yet $\\|f_n'\\|_\\infty=1$.",
        "**Hellinger-Toeplitz.** If $x_n\\to x$ and $Tx_n\\to y$ then for every $z$: $\\langle y,z\\rangle=\\lim\\langle Tx_n,z\\rangle=\\lim\\langle x_n,Tz\\rangle=\\langle x,Tz\\rangle=\\langle Tx,z\\rangle$. So $y=Tx$ and the graph is closed; by the closed graph theorem $T$ is bounded. The multiplication operator $f(x)\\mapsto xf(x)$ on $L^2(\\mathbb R)$ is symmetric but unbounded, so it cannot be defined on all of $L^2$.",
      ],
      example: [
        "**Numerical analysis and approximation.** Uniform boundedness shows that interpolation processes (polynomial interpolation at equispaced points, quadrature formulas with unbounded weights) cannot converge for all continuous functions when their norms (Lebesgue constants) blow up.",
        "**PDE.** The closed graph theorem proves that an operator such as the solution map of a well-posed elliptic problem is bounded as soon as one shows its graph is closed, avoiding a hard estimate; the bounded inverse theorem gives continuous dependence on data from uniqueness and existence.",
        "**Abstract analysis.** Equivalence of norms, completeness of $B(X,Y)$, boundedness of coordinate projections onto closed complemented subspaces, and automatic continuity of homomorphisms of Banach algebras all follow from these theorems.",
      ],
      mistakes: [
        "Dropping completeness. Each theorem fails for incomplete spaces ($c_{00}$, $C[0,1]$ with the $L^1$ norm).",
        "Using the closed graph theorem for an operator defined only on a dense subspace. Differentiation is closed but unbounded because its domain is not the whole Banach space.",
        "Confusing 'closed graph' with 'closed range' or 'bounded'.",
        "Believing the open mapping theorem gives a quantitative constant for free; it gives existence of $\\delta$, not its size.",
        "Concluding that a specific function has divergent Fourier series from Banach-Steinhaus. It proves existence by category, not an explicit example.",
      ],
      formulas: [
        "Baire: complete metric space $\\neq$ countable union of nowhere dense sets",
        "UBP: $\\sup_\\alpha\\|T_\\alpha x\\|<\\infty\\ \\forall x\\Rightarrow\\sup_\\alpha\\|T_\\alpha\\|<\\infty$",
        "open mapping: $T$ onto, bounded, Banach $\\Rightarrow T$ open; bijection $\\Rightarrow T^{-1}$ bounded",
        "closed graph: $x_n\\to x$, $Tx_n\\to y\\Rightarrow y=Tx$; then $T$ bounded",
        "Lebesgue constants $L_n=\\frac1{2\\pi}\\int|D_n|\\sim\\frac4{\\pi^2}\\ln n$",
      ],
      deep: {
        intro: [
          "**Closed range theorem.** For a bounded operator between Banach spaces, $T$ has closed range iff $T^*$ has closed range iff $\\operatorname{ran}T=(\\ker T^*)_\\perp$. It underlies the Fredholm theory and solvability conditions: $Tx=y$ is solvable iff $y$ is annihilated by $\\ker T^*$.",
          "**Resonance principle and generic divergence.** Banach-Steinhaus yields generic statements: for most continuous functions the Fourier series diverges on a dense $G_\\delta$ set of points; for most $f\\in L^1$ the quadrature rules fail. Kolmogorov constructed an $L^1$ function whose Fourier series diverges everywhere.",
          "**Automatic continuity.** Many algebraic maps between Banach structures are automatically continuous: every positive linear functional on a C*-algebra, every homomorphism from a Banach algebra onto a semisimple one, and every linear map between Banach spaces with closed graph.",
        ],
        key: [
          "**Closed range theorem:** the solvability criterion $\\operatorname{ran}T=(\\ker T^*)_\\perp$.",
          "**Generic divergence** arises from Banach-Steinhaus; Kolmogorov's example diverges everywhere.",
          "**Automatic continuity** results follow from the closed graph theorem.",
        ],
        example: [
          "**Solvability.** For a Fredholm operator, $Tx=y$ is solvable iff $y\\perp\\ker T^*$.",
          "**Kolmogorov.** There is $f\\in L^1(\\mathbb T)$ whose Fourier series diverges at every point, although it converges a.e. for $f\\in L^2$ (Carleson).",
          "**C*-algebras.** Every *-homomorphism between C*-algebras is contractive.",
        ],
        mistakes: [
          "Using the closed range theorem without closedness of the range.",
          "Assuming that $L^2$ functions have everywhere-convergent Fourier series.",
          "Applying automatic continuity to maps that are not defined on the whole space.",
        ],
        formulas: [
          "$\\operatorname{ran}T$ closed $\\iff\\operatorname{ran}T=(\\ker T^*)_\\perp$",
          "Carleson: $f\\in L^2\\Rightarrow S_nf\\to f$ a.e.",
          "C*-algebra *-homomorphisms are contractions",
        ],
      },
      quiz: [
        mc("Basics", "The Baire category theorem says that a complete metric space is", "not a countable union of nowhere dense sets", ["a countable union of points", "compact", "separable"], "It is 'large'."),
        mc("Basics", "The uniform boundedness principle says that a pointwise bounded family of bounded operators on a Banach space is", "uniformly bounded", ["compact", "convergent", "invertible"], "$\\sup\\|T_\\alpha\\|<\\infty$."),
        mc("Key ideas", "The bounded inverse theorem says that a bounded bijection between Banach spaces has", "a bounded inverse", ["no inverse", "a compact inverse", "an isometric inverse"], "A consequence of the open mapping theorem."),
        mc("Key ideas", "To prove $T$ is bounded via the closed graph theorem one checks that", "$x_n\\to x$ and $Tx_n\\to y$ imply $y=Tx$", ["$T$ is injective", "$T$ is compact", "$\\|T\\|\\le1$"], "Closedness of the graph."),
        mc("Worked examples", "The Lebesgue constants $L_n$ grow like", "$\\frac4{\\pi^2}\\ln n$", ["$\\frac1n$", "a constant", "$n^2$"], "$L_{100}\\approx3.14$."),
        mc("Worked examples", "On $c_{00}$ the operators $T_nx=nx_n$ are", "pointwise bounded but not uniformly bounded", ["uniformly bounded", "unbounded at every point", "all zero"], "$c_{00}$ is not complete."),
        mc("Worked examples", "Differentiation $C^1[0,1]\\to C[0,1]$ is", "closed but unbounded", ["bounded", "not closed", "compact"], "$\\frac{\\sin nx}n$ shows unboundedness."),
        mc("Theory and proofs", "In the proof of uniform boundedness the sets $A_k=\\{x:\\sup_\\alpha\\|T_\\alpha x\\|\\le k\\}$ are", "closed and cover $X$", ["open and disjoint", "finite", "compact"], "Baire gives one with interior."),
        mc("Theory and proofs", "The closed graph theorem is derived by applying the bounded inverse theorem to", "the projection of the graph onto $X$", ["$T^*$", "$T^2$", "the identity"], "The graph is a Banach space."),
        mc("Theory and proofs", "Fourier series of continuous functions can diverge because", "$\\|T_n\\|=L_n\\to\\infty$ and uniform boundedness applies", ["$f$ is not differentiable", "$L^2$ is not complete", "$D_n$ is unbounded"], "Existence by category.", true),
        mc("Common mistakes", "The closed graph theorem requires", "the operator to be defined on the whole Banach space", ["the operator to be injective", "a dense domain only", "compactness"], "Differentiation on $C^1$ is a counterexample."),
        mc("Common mistakes", "On a space that is not complete, these theorems", "can fail", ["still hold", "hold in finite dimensions only", "are vacuous"], "$c_{00}$, $(C[0,1],\\|\\cdot\\|_1)$.", true),
        mc("Common mistakes", "A norm on $X$ and a stronger norm that both make $X$ complete are", "equivalent", ["never equivalent", "equivalent only on finite sets", "orthogonal"], "Bounded inverse theorem."),
        mc("Quick reference", "The Hellinger-Toeplitz theorem says a symmetric operator defined on all of a Hilbert space is", "bounded", ["unbounded", "compact", "self-adjoint only"], "Its graph is closed."),
        mc("Quick reference", "A subset that is a countable union of nowhere dense sets is called", "meager (first category)", ["residual", "open", "compact"], "Complete spaces are not meager in themselves."),
      ],
    },
  );

  // ---- Hahn-Banach: non-unique extensions in l1; separating the l1 ball from a point. ----
  const extensions = (() => {
    const ox = 90; const oy = 90; const s = 54;
    let inner = text(240, 14, "extensions of f(t, 0) = t in the l1 plane", label("fg-ta", "middle", 12));
    inner += line(ox - s - 20, oy, ox + s + 24, oy, "fg-axis") + line(ox, oy - s - 14, ox, oy + s + 14, "fg-axis");
    inner += FG.poly([[ox - s, oy], [ox, oy - s], [ox + s, oy], [ox, oy + s]], "fg-fill-b");
    [[-1, "fg-b"], [0, "fg-a"], [1, "fg-b"]].forEach(([c, k]) => { inner += line(ox + (c * -s), oy - s, ox + (c * s), oy + s, k); });
    inner += text(ox + s + 6, oy + 14, "x1", label("fg-tm", "start", 10)) + text(ox + 6, oy - s - 6, "x2", label("fg-tm", "start", 10));
    inner += text(320, 46, "F(x) = x1 + c x2", label("fg-t", "middle", 11)) + text(320, 66, "norm 1 for every", label("fg-ta", "middle", 11)) + text(320, 82, "c in [-1, 1]", label("fg-ta", "middle", 11)) + text(320, 108, "Euclidean norm: only", label("fg-tc", "middle", 10)) + text(320, 122, "c = 0 works (unique)", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The diamond-shaped l1 unit ball in the plane with the kernels of the functionals x1 plus c x2 drawn as lines through the origin for c equal to minus 1, 0 and 1; every c between minus 1 and 1 gives a norm-one extension of the functional f of t, 0 equal to t, so the Hahn-Banach extension is not unique in the l1 norm", { w: 480, h: 176 });
  })();
  const separation = (() => {
    const ox = 110; const oy = 94; const s = 56;
    let inner = text(240, 14, "separating the l1 ball from the point (1, 1)", label("fg-ta", "middle", 12));
    inner += line(ox - s - 14, oy, ox + 2 * s + 20, oy, "fg-axis") + line(ox, oy - 2 * s + 10, ox, oy + s + 14, "fg-axis");
    inner += FG.poly([[ox - s, oy], [ox, oy - s], [ox + s, oy], [ox, oy + s]], "fg-fill-a");
    inner += line(ox + 1.3 * s, oy + 0.3 * s, ox - 0.3 * s, oy - 1.3 * s, "fg-b");
    inner += circle(ox + s, oy - s, 5, "fg-fill-c") + text(ox + s + 8, oy - s + 4, "(1, 1)", label("fg-tc", "start", 11));
    inner += text(ox - 4, oy + 14, "ball", label("fg-ta", "end", 10));
    inner += text(350, 56, "phi(x) = x1 + x2", label("fg-t", "middle", 11)) + text(350, 76, "phi < 1 on the ball", label("fg-ta", "middle", 11)) + text(350, 92, "phi(1, 1) = 2", label("fg-tc", "middle", 11)) + text(350, 120, "line x1 + x2 = 1", label("fg-tb", "middle", 10)) + text(350, 134, "separates them", label("fg-tb", "middle", 10));
    return FG.svg(inner, "The diamond-shaped l1 unit ball and the point (1, 1) outside it, with the line x1 plus x2 equal to 1 drawn between them: the functional phi of x equals x1 plus x2 is less than 1 on the ball and equals 2 at the point, so the hyperplane separates them", { w: 480, h: 176 });
  })();
  FIGURES["hahn-banach-theorem-extension-of-functionals-separation-of-convex-sets-dual-spaces-and-reflexivity"] = [
    { section: "Key ideas", caption: "In the l1 plane a norm-one functional on a line has many norm-one extensions.", svg: extensions },
    { section: "Worked examples", caption: "A functional that is below 1 on the ball and above 1 at the point gives a separating hyperplane.", svg: separation },
  ];

  // ---- Uniform boundedness: the Lebesgue constants; sin(nx)/n has small size and big derivative. ----
  const lebesgue = (() => {
    const ox = 60; const oy = 138; const sx = 3.0; const sy = 26;
    const L = [[1, 1.436], [2, 1.642], [5, 1.9], [10, 2.223], [20, 2.5], [50, 2.9], [100, 3.139]];
    let d = ""; for (let n = 1; n <= 100; n += 1) { const v = n === 1 ? 1.436 : (4 / (Math.PI ** 2)) * Math.log(n) + 1.2703; d += `${n === 1 ? "M" : "L"}${FG.n(ox + n * sx)},${FG.n(oy - (v - 1) * sy)} `; }
    let inner = text(240, 14, "norms of the Fourier partial-sum functional grow without bound", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 104 * sx, oy, "fg-axis") + line(ox, oy, ox, 28, "fg-axis");
    inner += path(d, "fg-a");
    [[1, 1.436], [10, 2.223], [100, 3.139]].forEach(([n, v]) => { inner += circle(ox + n * sx, oy - (v - 1) * sy, 4, "fg-fill-b") + text(ox + n * sx + (n === 100 ? -6 : 6), oy - (v - 1) * sy - 8, `L${n} = ${v}`, label("fg-tb", n === 100 ? "end" : "start", 10)); });
    inner += text(ox + 50 * sx, oy + 14, "n", label("fg-tm", "middle", 10)) + text(ox - 6, oy + 4, "1", label("fg-tm", "end", 10));
    inner += text(428, 66, "L_n ~ 0.4 ln n", label("fg-t", "middle", 10)) + text(428, 90, "sup L_n = infinity", label("fg-tc", "middle", 10)) + text(428, 104, "so some continuous f", label("fg-tc", "middle", 10)) + text(428, 118, "has divergent series", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A slowly rising logarithmic curve of the Lebesgue constants L n, the norms of the functionals sending a continuous function to the n-th Fourier partial sum at 0, with points L1 equals 1.436, L10 equals 2.223 and L100 equals 3.139; since they are unbounded, the uniform boundedness principle gives a continuous function with a divergent Fourier series", { w: 480, h: 176 });
  })();
  const closedButUnbounded = (() => {
    const ox = 60; const oy = 98; const sx = 150;
    let inner = text(240, 14, "differentiation is closed but unbounded: f_n = sin(nx)/n", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sx + 6, oy, "fg-axis") + line(ox, oy - 62, ox, oy + 62, "fg-axis");
    [[1, "fg-a", 50], [4, "fg-b", 12.5], [12, "fg-c", 4.2]].forEach(([n, k, a]) => { let d = ""; for (let i = 0; i <= 150; i += 1) { const x = i / 150 * Math.PI; d += `${i === 0 ? "M" : "L"}${FG.n(ox + i)},${FG.n(oy - a * Math.sin(n * x))} `; } inner += path(d, k); });
    inner += text(ox + 4, oy + 64, "n = 1, 4, 12", label("fg-tm", "start", 10));
    inner += text(350, 50, "size ||f_n|| = 1/n -> 0", label("fg-ta", "middle", 11)) + text(350, 70, "slope ||f_n'|| = 1", label("fg-tc", "middle", 11)) + text(350, 98, "so D cannot be bounded;", label("fg-t", "middle", 10)) + text(350, 112, "its domain C^1 is not", label("fg-t", "middle", 10)) + text(350, 126, "complete, so closed graph", label("fg-t", "middle", 10)) + text(350, 140, "theorem does not apply", label("fg-t", "middle", 10));
    return FG.svg(inner, "Three sine waves of decreasing amplitude 1, one quarter and one twelfth but increasing frequency 1, 4 and 12: the sup norm of f n tends to 0 while the sup norm of its derivative stays equal to 1, so differentiation is unbounded; its graph is closed but its domain C1 is not a Banach space", { w: 480, h: 176 });
  })();
  FIGURES["open-mapping-closed-graph-and-uniform-boundedness-theorems-baire-category-and-their-applications"] = [
    { section: "Key ideas", caption: "The Lebesgue constants are unbounded, so uniform boundedness gives a continuous function with a divergent Fourier series.", svg: lebesgue },
    { section: "Worked examples", caption: "Smaller and faster waves keep the derivative at size 1 while the function shrinks.", svg: closedButUnbounded },
  ];
})();
