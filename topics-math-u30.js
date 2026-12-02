// Built-in topics (Mathematics, undergraduate, Introductory real analysis, part 2): uniform convergence;
// metric spaces.
(() => {
  const { text, line, arrow, circle, rect, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const curve = (f, a, b, P, steps = 80) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      const [px, py] = P(x, f(x));
      d += `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`;
    }
    return d;
  };

  TOPICS.push(
    {
      id: "pointwise-versus-uniform-convergence-weierstrass-m-test-interchange-of-limits",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Pointwise versus Uniform Convergence: The Weierstrass M-Test and Interchanging Limits",
      keywords: ["pointwise versus uniform convergence of function sequences", "pointwise convergence", "pointwise convergence of functions", "interchange of limits", "weierstrass approximation", "weierstrass m test", "uniform limit of continuous functions is continuous", "interchanging limit and integral", "term by term differentiation of series", "uniform convergence of power series on compact subsets", "weierstrass approximation theorem", "dini's theorem", "dinis theorem", "supremum norm of a function", "sup norm", "x to the n converges pointwise but not uniformly", "counterexamples to interchanging limits"],
      intro: [
        "A sequence of functions $f_n$ can converge to a limit function $f$ in two quite different ways. **Pointwise** convergence means that at each fixed $x$, the numbers $f_n(x)$ converge to $f(x)$; the speed may depend on $x$. **Uniform** convergence means the whole graph of $f_n$ comes within $\\varepsilon$ of the graph of $f$ at the same time, at every $x$.",
        "The difference decides whether properties pass to the limit. A pointwise limit of continuous functions can be discontinuous, and the integral of the limit can differ from the limit of the integrals. Uniform convergence repairs these problems, which is why it is the central notion for series of functions and power series.",
        "This guide defines both kinds of convergence, shows the standard examples and counterexamples, proves that uniform limits preserve continuity and integrals, explains why differentiation needs extra care, and gives the Weierstrass M-test for series.",
      ],
      key: [
        "**Pointwise convergence.** $f_n\\to f$ pointwise on $D$ if $f_n(x)\\to f(x)$ for every $x\\in D$.",
        "**Uniform convergence.** $f_n\\to f$ uniformly if $\\sup_{x\\in D}|f_n(x)-f(x)|\\to0$, that is, for every $\\varepsilon$ there is one $N$ that works for all $x$ simultaneously. The quantity $\\|f_n-f\\|_\\infty$ is the sup norm distance.",
        "**The classic example.** $f_n(x)=x^n$ on $[0,1]$ converges pointwise to $f=0$ on $[0,1)$ and $f(1)=1$. The limit is discontinuous, and $\\sup_{[0,1)}|x^n-0|=1$ for every $n$, so the convergence is not uniform. On $[0,0.9]$ it is uniform, with sup $0.9^n\\to0$.",
        "**Domains matter.** $f_n(x)=\\frac xn\\to0$ uniformly on $[0,1]$ (sup $\\frac1n$) but not on $\\mathbb R$ (the sup is infinite).",
        "**Continuity passes to uniform limits.** If $f_n\\to f$ uniformly and each $f_n$ is continuous, so is $f$. So $x^n$ cannot converge uniformly on $[0,1]$.",
        "**Integration.** If $f_n\\to f$ uniformly on $[a,b]$ (and each is integrable), then $\\int f_n\\to\\int f$. Without uniformity this can fail: $f_n(x)=nx(1-x^2)^n$ tends to $0$ pointwise on $[0,1]$, but $\\int_0^1f_n=\\frac n{2(n+1)}\\to\\frac12$ (for $n=10$: $0.4545$). The sup of $f_n$ grows: $1.34$ for $n=10$ and $4.28$ for $n=100$.",
        "**Differentiation is harder.** $f_n(x)=\\frac{\\sin nx}n\\to0$ uniformly, but $f_n'(x)=\\cos nx$ does not converge. To differentiate a limit you need $f_n'$ to converge uniformly (and $f_n$ to converge at one point).",
        "**Weierstrass M-test.** If $|f_n(x)|\\le M_n$ on $D$ and $\\sum M_n<\\infty$, then $\\sum f_n$ converges uniformly and absolutely. For $\\sum\\frac{\\sin nx}{n^2}$ take $M_n=\\frac1{n^2}$, with $\\sum M_n=\\frac{\\pi^2}6$; the sum is a continuous function on all of $\\mathbb R$.",
        "**Power series and approximation.** A power series with radius $R$ converges uniformly on every closed interval $[-r,r]$ with $r<R$, so it can be integrated and differentiated term by term inside $(-R,R)$. The geometric series $\\sum x^n$ converges uniformly on $[-0.9,0.9]$ but not on $(-1,1)$. The Weierstrass approximation theorem says every continuous function on $[a,b]$ is a uniform limit of polynomials.",
      ],
      theory: [
        "**Why a uniform limit of continuous functions is continuous.** Given $x_0$ and $\\varepsilon$, choose $n$ with $\\|f_n-f\\|_\\infty<\\frac\\varepsilon3$, then $\\delta$ so that $|x-x_0|<\\delta$ gives $|f_n(x)-f_n(x_0)|<\\frac\\varepsilon3$. Then $|f(x)-f(x_0)|\\le|f(x)-f_n(x)|+|f_n(x)-f_n(x_0)|+|f_n(x_0)-f(x_0)|<\\varepsilon$. Uniformity is what lets one $n$ serve all $x$ at once.",
        "**Why the integral passes to the limit.** $\\left|\\int_a^bf_n-\\int_a^bf\\right|\\le\\int_a^b|f_n-f|\\le\\|f_n-f\\|_\\infty(b-a)\\to0$.",
        "**Why differentiation needs more.** Closeness of values says nothing about closeness of slopes: tiny rapid oscillations (like $\\frac{\\sin nx}n$) have small height but large slope. So one must control $f_n'$ separately, by uniform convergence of the derivatives.",
        "**Dini's theorem.** If continuous functions $f_n$ increase pointwise to a continuous function $f$ on a compact set, the convergence is uniform. It is a clean condition, but all three hypotheses (monotone, continuous limit, compact set) are needed: $x^n$ decreases to a discontinuous limit on $[0,1]$.",
      ],
      proofs: [
        "**$x^n$ on $[0,1)$.** For $0\\le x<1$, $x^n\\to0$. But for fixed $n$ the values $x^n$ for $x$ near $1$ are near $1$: $\\sup_{[0,1)}x^n=1$ (for instance $0.9999^{100}=0.990$). So $\\sup|f_n-f|=1\\not\\to0$ and the convergence is not uniform.",
        "**$\\frac xn$.** On $[0,1]$, $\\left|\\frac xn\\right|\\le\\frac1n\\to0$, uniform. On $\\mathbb R$, taking $x=n$ gives $|f_n(n)|=1$, so $\\sup|f_n|=\\infty$ and there is no uniform convergence.",
        "**The M-test.** For $\\sum\\frac{\\sin nx}{n^2}$: $\\left|\\frac{\\sin nx}{n^2}\\right|\\le\\frac1{n^2}$ and $\\sum\\frac1{n^2}$ converges. By the M-test the partial sums converge uniformly on $\\mathbb R$, and each is continuous, so the sum is continuous.",
        "**The integral counterexample.** $f_n(x)=nx(1-x^2)^n$ vanishes at $x=0$ and $x=1$, and for fixed $x\\in(0,1)$ tends to $0$ because $(1-x^2)^n$ decays geometrically. But with $u=1-x^2$ (so $x\\,dx=-\\frac{du}2$), $\\int_0^1nx(1-x^2)^n\\,dx=\\frac n2\\int_0^1u^n\\,du=\\frac n{2(n+1)}$. The hump moves toward $0$ while growing taller (peak $1.34$ at $n=10$), carrying area $\\frac12$.",
        "**A derivative that does not converge.** $f_n(x)=\\frac{\\sin nx}n$ has $|f_n|\\le\\frac1n$, so $f_n\\to0$ uniformly. But $f_n'(x)=\\cos nx$ does not converge for most $x$ (for example at $x=\\pi$ it alternates between $1$ and $-1$). The derivative of the limit, $0$, is not the limit of the derivatives.",
        "**The geometric series.** On $[-0.9,0.9]$ the tail after $n$ terms is at most $\\frac{0.9^{n+1}}{0.1}\\to0$, uniformly. On $(-1,1)$ the tail $\\frac{x^{n+1}}{1-x}$ is unbounded as $x\\to1$, so the convergence is not uniform, although it is pointwise at each $x$.",
      ],
      example: [
        "**Fourier series.** Series of the form $\\sum a_n\\sin nx$ with $\\sum|a_n|<\\infty$ converge uniformly by the M-test, so their sums are continuous; the Gibbs overshoot at a jump is a symptom of non-uniform convergence.",
        "**Power series methods.** Differentiating $\\frac1{1-x}=\\sum x^n$ term by term to get $\\frac1{(1-x)^2}=\\sum nx^{n-1}$ is legitimate because power series converge uniformly on compact subintervals of $(-1,1)$.",
        "**Numerical approximation.** A guarantee that a polynomial or spline approximation is within $\\varepsilon$ everywhere on an interval is exactly uniform closeness; Weierstrass's theorem says it is always possible for continuous functions.",
      ],
      mistakes: [
        "Checking convergence at each point and calling it uniform.",
        "Taking the sup over the wrong set. Whether convergence is uniform depends on the domain.",
        "Interchanging $\\lim$ and $\\int$ or $\\lim$ and $\\frac d{dx}$ without uniform convergence (of the derivatives, for $\\frac d{dx}$).",
        "Using the M-test with bounds $M_n$ that depend on $x$ or whose sum diverges.",
        "Assuming a limit of continuous functions must be continuous when the convergence is only pointwise.",
      ],
      formulas: [
        "uniform: $\\sup_x|f_n(x)-f(x)|\\to0$",
        "uniform limit of continuous functions is continuous",
        "$\\left|\\int f_n-\\int f\\right|\\le\\|f_n-f\\|_\\infty(b-a)$",
        "M-test: $|f_n|\\le M_n$, $\\sum M_n<\\infty\\Rightarrow\\sum f_n$ uniform",
        "$\\int_0^1nx(1-x^2)^n\\,dx=\\frac n{2(n+1)}$",
      ],
      deep: {
        intro: [
          "**The space $C[a,b]$ with the sup norm.** Uniform convergence is convergence in the sup metric $d(f,g)=\\max|f-g|$. Because a uniform Cauchy sequence of continuous functions has a continuous uniform limit, $C[a,b]$ is complete; this is the key to existence theorems for differential equations via the contraction principle.",
          "**Equicontinuity and Arzela-Ascoli.** A bounded, equicontinuous sequence of functions on $[a,b]$ has a uniformly convergent subsequence. It is the function-space analogue of Bolzano-Weierstrass and is used to prove existence of solutions and extremals.",
          "**Dominated convergence.** The Lebesgue integral allows $\\int f_n\\to\\int f$ under pointwise convergence plus a dominating integrable bound, which is far weaker than uniformity. In our counterexample the sup of $f_n$ is unbounded, so no integrable dominating function exists on a shrinking region.",
        ],
        key: [
          "**$C[a,b]$ is complete** under the sup norm.",
          "**Arzela-Ascoli:** equicontinuity gives uniformly convergent subsequences.",
          "**Dominated convergence** is a weaker route to $\\int f_n\\to\\int f$.",
        ],
        example: [
          "**Cauchy in sup norm.** A uniform Cauchy sequence of continuous functions converges uniformly to a continuous function.",
          "**Equicontinuous.** The functions $\\sin nx$ on $[0,1]$ are not equicontinuous, so Arzela-Ascoli does not apply.",
          "**Dominating bound.** $nx(1-x^2)^n$ has no integrable dominating function, as its sup tends to infinity.",
        ],
        mistakes: [
          "Assuming every bounded sequence of continuous functions has a uniformly convergent subsequence (false without equicontinuity).",
          "Confusing completeness of $C[a,b]$ with completeness of the polynomials (not complete).",
          "Applying dominated convergence without an integrable bound.",
        ],
        formulas: [
          "$d(f,g)=\\max|f-g|$ on $C[a,b]$",
          "bounded + equicontinuous $\\Rightarrow$ uniformly convergent subsequence",
          "$|f_n|\\le g\\in L^1$ and $f_n\\to f$ pointwise $\\Rightarrow\\int f_n\\to\\int f$",
        ],
      },
      quiz: [
        mc("Basics", "Uniform convergence of $f_n\\to f$ means", "$\\sup_x|f_n(x)-f(x)|\\to0$", ["$f_n(x)\\to f(x)$ for each $x$ only", "$f_n$ is bounded", "$f_n$ is continuous"], "One $N$ for all $x$."),
        mc("Basics", "Pointwise convergence means", "$f_n(x)\\to f(x)$ for every fixed $x$", ["the graphs converge together", "the sup norm tends to $0$", "$f$ is continuous"], "The speed may depend on $x$."),
        mc("Key ideas", "$x^n$ on $[0,1]$ converges to", "$0$ on $[0,1)$ and $1$ at $x=1$, not uniformly", ["$0$ uniformly", "$1$ everywhere", "$x$"], "The limit is discontinuous."),
        mc("Key ideas", "A uniform limit of continuous functions is", "continuous", ["differentiable", "constant", "discontinuous"], "An $\\frac\\varepsilon3$ argument."),
        mc("Worked examples", "$f_n(x)=\\frac xn$ converges to $0$ uniformly on", "$[0,1]$ but not on $\\mathbb R$", ["$\\mathbb R$ but not $[0,1]$", "both", "neither"], "$\\sup_{[0,1]}=\\frac1n$ but $\\sup_{\\mathbb R}=\\infty$."),
        mc("Worked examples", "For $f_n(x)=nx(1-x^2)^n$ on $[0,1]$, $\\int_0^1f_n$ equals", "$\\frac n{2(n+1)}\\to\\frac12$ while $f_n\\to0$ pointwise", ["$0$ for all $n$", "$\\frac1n$", "$1$"], "Pointwise convergence does not allow swapping limit and integral."),
        mc("Worked examples", "The M-test applied to $\\sum\\frac{\\sin nx}{n^2}$ uses $M_n=$", "$\\frac1{n^2}$", ["$\\frac1n$", "$\\sin n$", "$1$"], "$\\sum\\frac1{n^2}$ converges.", true),
        mc("Theory and proofs", "$\\left|\\int f_n-\\int f\\right|\\le$", "$\\|f_n-f\\|_\\infty(b-a)$", ["$\\|f_n-f\\|_\\infty+(b-a)$", "$\\|f_n\\|_\\infty$", "$0$"], "The integral of the difference is bounded by the sup times the length."),
        mc("Theory and proofs", "Differentiating a uniform limit termwise needs", "uniform convergence of the derivatives", ["pointwise convergence of $f_n$ only", "$f_n$ monotone", "nothing"], "$\\frac{\\sin nx}n$ shows why."),
        mc("Theory and proofs", "Dini's theorem requires $f_n$ to be", "monotone, continuous, with continuous limit on a compact set", ["bounded only", "differentiable", "polynomials"], "All three conditions are needed.", true),
        mc("Common mistakes", "The geometric series $\\sum x^n$ converges uniformly on", "$[-0.9,0.9]$ but not on $(-1,1)$", ["$(-1,1)$", "$\\mathbb R$", "$[-1,1]$"], "The tail $\\frac{x^{n+1}}{1-x}$ is unbounded near $1$."),
        mc("Common mistakes", "Whether $f_n\\to f$ uniformly depends on", "the domain", ["only the formula", "nothing", "the integral only"], "$\\frac xn$ on $[0,1]$ versus on $\\mathbb R$."),
        mc("Common mistakes", "$\\frac{\\sin nx}n\\to0$ uniformly, but the derivatives $\\cos nx$", "do not converge", ["converge to $0$", "converge uniformly", "converge to $1$"], "The limit of derivatives need not be the derivative of the limit.", true),
        mc("Quick reference", "The Weierstrass approximation theorem says every continuous $f$ on $[a,b]$ is", "a uniform limit of polynomials", ["a polynomial", "a pointwise limit of constants", "differentiable"], "Polynomials are dense in $C[a,b]$."),
        mc("Quick reference", "A power series with radius $R$ converges uniformly on", "$[-r,r]$ for every $r<R$", ["$(-R,R)$ always", "$\\mathbb R$", "$\\{0\\}$ only"], "Compact subsets of the open interval of convergence."),
      ],
    },
    {
      id: "metric-spaces-open-closed-sets-completeness-compactness-contraction-mapping",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Metric Spaces: Open and Closed Sets, Completeness, Compactness and the Contraction Mapping Theorem",
      keywords: ["metric space axioms", "open sets in a metric space", "fixed point iteration", "open balls in different metrics", "taxicab and max metrics", "complete metric space", "banach fixed point theorem", "contraction mapping principle", "sequential compactness in metric spaces", "heine borel theorem for subsets of r n", "discrete metric", "closure and interior of a set", "sup metric on continuous functions", "distance between functions"],
      intro: [
        "Real analysis rests on one idea: a notion of **distance**. A **metric space** abstracts this. Take any set and any rule $d(x,y)$ for the distance between two points that satisfies three natural axioms, and all the ideas of analysis (convergence, continuity, open and closed sets, completeness, compactness) make sense there.",
        "That generality is powerful. The same definitions apply to points in the plane, to vectors with different notions of length, to sequences, and to functions, where the distance between two functions measures how far apart their graphs are. Theorems such as the **contraction mapping theorem** then solve equations in all these settings at once.",
        "This guide gives the axioms and a menagerie of examples, open and closed sets, convergence and continuity, completeness, compactness, and the Banach fixed point theorem with a worked iteration.",
      ],
      key: [
        "**Definition.** A metric on $X$ is $d:X\\times X\\to[0,\\infty)$ with $d(x,y)=0$ iff $x=y$, $d(x,y)=d(y,x)$, and $d(x,z)\\le d(x,y)+d(y,z)$ (triangle inequality).",
        "**Examples on $\\mathbb R^2$.** The Euclidean metric $\\sqrt{(x_1-y_1)^2+(x_2-y_2)^2}$, the taxicab metric $|x_1-y_1|+|x_2-y_2|$, and the max metric $\\max(|x_1-y_1|,|x_2-y_2|)$. For $(0,0)$ and $(3,4)$ these are $5$, $7$ and $4$.",
        "**Other examples.** The discrete metric ($d=1$ if $x\\ne y$, $0$ otherwise) on any set. The sup metric $d(f,g)=\\max_{[0,1]}|f-g|$ on continuous functions: for $f(x)=x$ and $g(x)=x^2$, the maximum of $x-x^2$ is $\\frac14$, so $d(f,g)=\\frac14$.",
        "**Open balls and open sets.** $B(x,r)=\\{y:d(x,y)<r\\}$. A set $U$ is open if every point has a ball around it inside $U$; closed if its complement is open. The unit ball around $0$ in $\\mathbb R^2$ is a disk (Euclidean), a diamond (taxicab) or a square (max). All three metrics give the same open sets.",
        "**Closure, interior, limits.** The closure of $A$ is $A$ together with its limit points; the interior is the set of points having a ball inside $A$. $A$ is closed iff it contains the limit of every convergent sequence in it.",
        "**Convergence and continuity.** $x_n\\to x$ iff $d(x_n,x)\\to0$. A map $f$ is continuous iff the preimage of every open set is open, equivalently the $\\varepsilon$-$\\delta$ condition holds with $d$.",
        "**Completeness.** A metric space is complete if every Cauchy sequence converges. $\\mathbb R^n$ is complete, and so is $C[0,1]$ with the sup metric. $\\mathbb Q$ is not ($1,1.4,1.41,\\ldots$ is Cauchy with limit $\\sqrt2\\notin\\mathbb Q$) and neither is $(0,1]$ (the sequence $\\frac1n$ has no limit in it).",
        "**Compactness.** A set is (sequentially) compact if every sequence in it has a subsequence converging to a point of the set. In $\\mathbb R^n$ this means closed and bounded (Heine-Borel). Continuous images of compact sets are compact, so a continuous real function on a compact set attains its maximum.",
        "**Banach fixed point theorem.** If $X$ is complete and $T:X\\to X$ is a contraction, $d(Tx,Ty)\\le c\\,d(x,y)$ with $c<1$, then $T$ has exactly one fixed point, and iterating from any start converges to it. For $T=\\cos$ on $[0,1]$, $|\\cos'|\\le\\sin1\\approx0.84<1$, and the iterates $1,0.5403,0.8576,0.6543,0.7935,0.7014,\\ldots$ converge to the solution $0.739085$ of $x=\\cos x$.",
      ],
      theory: [
        "**Why the taxicab and max metrics are metrics.** For the max metric: $|x_i-z_i|\\le|x_i-y_i|+|y_i-z_i|\\le d(x,y)+d(y,z)$ for each coordinate $i$, so the maximum over $i$ satisfies the same bound. The other axioms are clear.",
        "**Equivalent metrics.** In $\\mathbb R^n$, $d_\\infty\\le d_2\\le d_1\\le n\\,d_\\infty$. So a ball in one metric contains a ball in another, hence the three give the same open sets, the same convergent sequences and the same continuous functions. In infinite dimensions the choice of metric matters.",
        "**Proof of the Banach fixed point theorem.** Start with any $x_0$ and set $x_{n+1}=Tx_n$. Then $d(x_{n+1},x_n)\\le c^nd(x_1,x_0)$, so for $m>n$, $d(x_m,x_n)\\le\\frac{c^n}{1-c}d(x_1,x_0)\\to0$: the sequence is Cauchy, hence converges to some $x^*$ by completeness. Continuity of $T$ gives $Tx^*=x^*$. If $y^*$ were another fixed point, $d(x^*,y^*)=d(Tx^*,Ty^*)\\le c\\,d(x^*,y^*)$ forces $d(x^*,y^*)=0$.",
        "**Compact means complete and totally bounded.** A metric space is compact iff it is complete and, for every $\\varepsilon$, covered by finitely many balls of radius $\\varepsilon$ (totally bounded). In $\\mathbb R^n$, bounded sets are totally bounded and closed sets are complete, which recovers Heine-Borel.",
      ],
      proofs: [
        "**Three distances.** $d_2((0,0),(3,4))=\\sqrt{9+16}=5$, $d_1=3+4=7$, $d_\\infty=\\max(3,4)=4$. They satisfy $4\\le5\\le7\\le2\\cdot4$.",
        "**The sup metric.** $x-x^2$ on $[0,1]$ has derivative $1-2x$, zero at $x=\\frac12$, where the value is $\\frac14$; the endpoints give $0$. So $d(x,x^2)=\\frac14$.",
        "**The discrete metric.** Take $r=\\frac12$: $B(x,\\frac12)=\\{x\\}$, so every singleton, and therefore every subset, is open. Every subset is also closed (its complement is open). A sequence converges iff it is eventually constant.",
        "**$\\mathbb Q$ is not complete.** Let $a_n$ be $\\sqrt2$ truncated to $n$ decimal places. For $m>n$, $|a_m-a_n|<10^{-n}$, so the sequence is Cauchy in $\\mathbb Q$. If it converged in $\\mathbb Q$ to $q$, it would also converge to $\\sqrt2$ in $\\mathbb R$, but limits are unique and $\\sqrt2\\ne q$ is irrational. So it has no limit in $\\mathbb Q$.",
        "**$x=\\cos x$ by iteration.** On $X=[0,1]$ (complete), $\\cos$ maps $X$ into $[\\cos1,1]\\subseteq[0.54,1]\\subseteq X$, and $|\\cos x-\\cos y|\\le\\sin1\\,|x-y|$ by the mean value theorem, with $\\sin1=0.841<1$. By Banach there is a unique fixed point; the iterates $0.5403,0.8576,0.6543,0.7935,0.7014,0.7640,0.7221,0.7504$ spiral in on $0.739085$.",
        "**Compactness and closed bounded sets.** $[0,1]$ is compact. $(0,1]$ is bounded but not closed, and the sequence $\\frac1n$ has no subsequence converging in the set. $[0,\\infty)$ is closed but unbounded, and $n$ has no convergent subsequence.",
      ],
      example: [
        "**Solving equations.** Newton's method and Picard iteration for differential equations are contraction mappings in suitable function spaces: the existence and uniqueness theorem for $y'=f(x,y)$ is the Banach theorem applied to an integral operator.",
        "**Data and machine learning.** Distances such as Euclidean, cosine or edit distance define metric spaces on points, words or documents; nearest-neighbour search, clustering and embeddings all rely on the triangle inequality.",
        "**Iterative algorithms.** Convergence of value iteration in reinforcement learning, PageRank, and many fixed-point computations is proved by showing the update is a contraction in a complete space.",
      ],
      mistakes: [
        "Forgetting the triangle inequality when verifying a metric, or checking only $d(x,y)=0$ iff $x=y$ and symmetry.",
        "Assuming open and closed are opposites. A set can be both (in the discrete metric, or the whole space) or neither (the interval $[0,1)$).",
        "Claiming a closed set is compact. Compactness in $\\mathbb R^n$ requires bounded as well.",
        "Using the contraction principle with constant $c=1$, or on a space that is not complete.",
        "Forgetting that $T$ must map the set into itself for iteration to make sense.",
      ],
      formulas: [
        "$d(x,y)\\ge0$, $=0$ iff $x=y$; $d(x,y)=d(y,x)$; $d(x,z)\\le d(x,y)+d(y,z)$",
        "$B(x,r)=\\{y:d(x,y)<r\\}$",
        "$d_\\infty\\le d_2\\le d_1\\le n\\,d_\\infty$ on $\\mathbb R^n$",
        "$d(f,g)=\\max_{[a,b]}|f-g|$ on $C[a,b]$",
        "$d(Tx,Ty)\\le c\\,d(x,y)$, $c<1\\Rightarrow$ unique fixed point, $d(x_n,x^*)\\le\\frac{c^n}{1-c}d(x_1,x_0)$",
      ],
      deep: {
        intro: [
          "**Topological spaces.** The notions of open set, continuity and compactness need only a collection of 'open sets' satisfying a few axioms (arbitrary unions and finite intersections are open), not a distance. Metric spaces are the most familiar topological spaces, but not all topologies come from a metric.",
          "**Connectedness.** A space is connected if it cannot be split into two disjoint nonempty open sets. A continuous image of a connected set is connected, which generalizes the intermediate value theorem: the connected subsets of $\\mathbb R$ are exactly the intervals.",
          "**Completion.** Every metric space $X$ sits densely inside a complete metric space $\\hat X$, built from equivalence classes of Cauchy sequences. The completion of $\\mathbb Q$ is $\\mathbb R$, and the completion of the polynomials under the sup metric is $C[a,b]$ (by Weierstrass).",
        ],
        key: [
          "**Topological spaces** keep open sets and drop the distance.",
          "**Connected sets** in $\\mathbb R$ are the intervals.",
          "**Completion** fills in the missing limits.",
        ],
        example: [
          "**Connected.** $[0,1]$ is connected but $[0,1]\\cup[2,3]$ is not.",
          "**Completion.** The Cauchy sequence $1,1.4,1.41,\\ldots$ becomes the real number $\\sqrt2$.",
          "**Dense.** Polynomials are dense in $C[0,1]$ with the sup metric.",
        ],
        mistakes: [
          "Believing every topology comes from a metric.",
          "Confusing connected with path connected (they differ in rare examples).",
          "Thinking the completion adds only finitely many points.",
        ],
        formulas: [
          "connected subsets of $\\mathbb R$ are intervals",
          "$\\hat{\\mathbb Q}=\\mathbb R$",
          "polynomials are dense in $(C[a,b],d_\\infty)$",
        ],
      },
      quiz: [
        mc("Basics", "Which is NOT a metric axiom?", "$d(x,y)\\le d(x,z)$ always", ["$d(x,y)=d(y,x)$", "$d(x,z)\\le d(x,y)+d(y,z)$", "$d(x,y)=0$ iff $x=y$"], "The other three are the axioms."),
        mc("Basics", "The open ball $B(x,r)$ is", "$\\{y:d(x,y)<r\\}$", ["$\\{y:d(x,y)\\le r\\}$", "$\\{y:d(x,y)=r\\}$", "$\\{x\\}$"], "Strict inequality."),
        mc("Key ideas", "The distance from $(0,0)$ to $(3,4)$ in the taxicab metric is", "$7$", ["$5$", "$4$", "$12$"], "$|3|+|4|$."),
        mc("Key ideas", "The unit ball in $\\mathbb R^2$ in the max metric is", "a square", ["a disk", "a diamond", "a segment"], "$\\max(|x|,|y|)<1$."),
        mc("Worked examples", "In the sup metric on $C[0,1]$, $d(x,x^2)=$", "$\\frac14$", ["$1$", "$\\frac12$", "$0$"], "$\\max(x-x^2)$ at $x=\\frac12$."),
        mc("Worked examples", "In the discrete metric every subset is", "both open and closed", ["only open", "only closed", "neither"], "Singletons are open balls."),
        mc("Worked examples", "$x=\\cos x$ is solved by iteration because $\\cos$ is a contraction on $[0,1]$ with constant about", "$0.84$", ["$1.5$", "$0.1$", "$2$"], "$\\sin1$.", true),
        mc("Theory and proofs", "$\\mathbb Q$ is not complete because", "a Cauchy sequence of rationals can converge to an irrational", ["it is bounded", "it is finite", "it is closed"], "$1,1.4,1.41,\\ldots\\to\\sqrt2$."),
        mc("Theory and proofs", "In the Banach theorem, the fixed point is unique because", "$d(x^*,y^*)\\le c\\,d(x^*,y^*)$ with $c<1$ forces $d=0$", ["the space is finite", "$T$ is linear", "$c=1$"], "Two fixed points would be at distance $0$."),
        mc("Theory and proofs", "A subset of $\\mathbb R^n$ is compact iff it is", "closed and bounded", ["bounded", "closed", "connected"], "Heine-Borel.", true),
        mc("Common mistakes", "The set $[0,1)$ in $\\mathbb R$ is", "neither open nor closed", ["open", "closed", "both"], "$1$ is a limit point not in it, and $0$ has no ball inside."),
        mc("Common mistakes", "A closed unbounded set such as $[0,\\infty)$ is", "not compact", ["compact", "open", "finite"], "The sequence $n$ has no convergent subsequence."),
        mc("Common mistakes", "The contraction mapping theorem requires the space to be", "complete", ["finite", "bounded only", "connected"], "Otherwise the Cauchy iterates may have no limit.", true),
        mc("Quick reference", "In $\\mathbb R^n$, the Euclidean, taxicab and max metrics", "give the same open sets", ["give different convergent sequences", "are equal", "are not metrics"], "$d_\\infty\\le d_2\\le d_1\\le n\\,d_\\infty$."),
        mc("Quick reference", "The completion of $\\mathbb Q$ is", "$\\mathbb R$", ["$\\mathbb C$", "$\\mathbb Z$", "$\\mathbb Q$"], "Add all limits of Cauchy sequences."),
      ],
    },
  );

  // ---- Uniform convergence: the powers x^n; the moving bump. ----
  const powersPlot = (() => {
    const ox = 50; const oy = 148; const sx = 150; const sy = 100;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "x^n on [0, 1]: pointwise limit has a jump", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 170, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 114, "fg-axis");
    [[1, "fg-a"], [2, "fg-c"], [5, "fg-b"], [20, "fg-d"]].forEach(([n, c]) => { inner += FG.path(curve((x) => x ** n, 0, 1, P, 100), c); });
    inner += circle(...P(1, 1), 4, "fg-solid-a") + circle(...P(1, 0), 4, "fg-ink");
    inner += text(P(0.5, 0.5)[0] - 8, P(0.5, 0.5)[1] - 8, "n=1", label("fg-ta", "end", 10)) + text(P(0.9, 0.4)[0] - 4, P(0.9, 0.4)[1] + 18, "n=20", label("fg-td", "end", 10));
    inner += text(P(1, 0)[0], oy + 14, "1", label("fg-tm", "middle", 10));
    inner += text(380, 52, "limit: 0 for x < 1, 1 at x = 1", label("fg-t", "middle", 11)) + text(380, 76, "each x^n is continuous,", label("fg-t", "middle", 11)) + text(380, 94, "the limit is not", label("fg-tb", "middle", 12)) + text(380, 120, "sup |x^n - 0| = 1 for all n", label("fg-tb", "middle", 11)) + text(380, 140, "so not uniform", label("fg-tc", "middle", 12));
    return FG.svg(inner, "The curves x to the n on the interval 0 to 1 for n equal to 1, 2, 5 and 20, hugging the horizontal axis and then shooting up to height 1 at x equal to 1; the pointwise limit is 0 for x less than 1 and 1 at x equal to 1, a discontinuous function, and the supremum of the difference stays at 1, so the convergence is not uniform", { w: 480, h: 176 });
  })();
  const movingBump = (() => {
    const ox = 40; const oy = 148; const sx = 190; const sy = 26;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "f_n(x) = n x (1 - x^2)^n: a hump that gets taller and thinner", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 210, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 128, "fg-axis");
    [[2, "fg-a"], [5, "fg-c"], [10, "fg-b"], [30, "fg-d"]].forEach(([n, c]) => { inner += FG.path(curve((x) => n * x * (1 - x * x) ** n, 0, 1, P, 160), c); });
    inner += text(P(0.56, 0.9)[0], P(0.56, 0.9)[1], "n = 2", label("fg-ta", "start", 10)) + text(P(0.34, 1.35)[0], P(0.34, 1.35)[1], "n = 10", label("fg-tb", "start", 10)) + text(P(0.23, 2.1)[0], P(0.23, 2.1)[1], "n = 30", label("fg-td", "start", 10));
    inner += text(P(1, 0)[0], oy + 14, "1", label("fg-tm", "middle", 10));
    inner += text(392, 54, "f_n(x) goes to 0 for each x", label("fg-t", "middle", 11)) + text(392, 76, "but the area is", label("fg-t", "middle", 11)) + text(392, 98, "n / (2(n + 1))", label("fg-tb", "middle", 13)) + text(392, 120, "which tends to 1/2, not 0", label("fg-tb", "middle", 11)) + text(392, 142, "peak: 1.34 at n = 10", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Humps of the functions n x times 1 minus x squared to the n for n equal to 2, 5, 10 and 30 on the interval 0 to 1; each hump is taller and closer to the vertical axis than the last, so the functions tend to 0 at every point yet each has area n over 2 times n plus 1, which approaches one half, showing that the integral of the limit differs from the limit of the integrals when convergence is not uniform", { w: 480, h: 176 });
  })();
  FIGURES["pointwise-versus-uniform-convergence-weierstrass-m-test-interchange-of-limits"] = [
    { section: "Key ideas", caption: "Continuous curves converge pointwise to a function with a jump, so the convergence cannot be uniform.", svg: powersPlot },
    { section: "Worked examples", caption: "The hump keeps its area while sliding to zero, so the integral of the limit differs from the limit of the integrals.", svg: movingBump },
  ];

  // ---- Metric spaces: the unit balls of three metrics; the cos iteration. ----
  const unitBalls = (() => {
    const cy = 80; const r = 40;
    let inner = text(240, 14, "the unit ball in three metrics on the plane", label("fg-ta", "middle", 12));
    const cxs = [90, 240, 390];
    inner += circle(cxs[0], cy, r, "fg-fill-a") + circle(cxs[0], cy, r, "fg-a");
    inner += poly([[cxs[1], cy - r], [cxs[1] + r, cy], [cxs[1], cy + r], [cxs[1] - r, cy]], "fg-fill-b") + poly([[cxs[1], cy - r], [cxs[1] + r, cy], [cxs[1], cy + r], [cxs[1] - r, cy]], "fg-b");
    inner += rect(cxs[2] - r, cy - r, 2 * r, 2 * r, "fg-fill-c", 0) + rect(cxs[2] - r, cy - r, 2 * r, 2 * r, "fg-c", 0);
    cxs.forEach((cx) => { inner += circle(cx, cy, 2.5, "fg-solid-a"); });
    inner += text(cxs[0], cy + r + 22, "Euclidean: disk", label("fg-ta", "middle", 11)) + text(cxs[1], cy + r + 22, "taxicab: diamond", label("fg-tb", "middle", 11)) + text(cxs[2], cy + r + 22, "max: square", label("fg-tc", "middle", 11));
    inner += text(240, 168, "(0,0) to (3,4): distances 5, 7 and 4 in the three metrics", label("fg-t", "middle", 11));
    return FG.svg(inner, "Three unit balls centred at the origin in the plane: a disk for the Euclidean metric, a diamond for the taxicab metric and a square for the max metric; the distances from 0 0 to 3 4 are 5, 7 and 4 respectively, yet all three metrics give the same open sets", { w: 480, h: 176 });
  })();
  const cosIteration = (() => {
    const vals = [1, 0.5403, 0.8576, 0.6543, 0.7935, 0.7014, 0.764, 0.7221, 0.7504];
    const ox = 40; const oy = 148; const sx = 36; const sy = 100;
    const P = (n, v) => [ox + n * sx, oy - (v - 0.45) * sy];
    let inner = text(240, 14, "x(n+1) = cos x(n) spirals in on 0.739085", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 316, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 116, "fg-axis");
    inner += line(...P(0, 0.739085), ...P(8.2, 0.739085), "fg-c", true);
    inner += FG.path(vals.map((v, i) => `${i ? "L" : "M"}${P(i, v)[0].toFixed(1)},${P(i, v)[1].toFixed(1)}`).join(""), "fg-a");
    vals.forEach((v, i) => { inner += circle(...P(i, v), 3.4, "fg-solid-a"); });
    inner += text(ox + 8, P(0, 0.739)[1] + 14, "0.7391", label("fg-tc", "start", 11)) + text(ox + 300, oy + 14, "n", label("fg-tm", "middle", 11));
    inner += text(424, 54, "cos is a contraction", label("fg-t", "middle", 11)) + text(424, 72, "on [0, 1], constant", label("fg-t", "middle", 10)) + text(424, 90, "sin 1 = 0.84 < 1", label("fg-tb", "middle", 12)) + text(424, 116, "Banach: a unique", label("fg-t", "middle", 11)) + text(424, 132, "fixed point, found", label("fg-tc", "middle", 11)) + text(424, 148, "by iteration", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A graph of the iterates x sub n plus 1 equals cosine of x sub n starting at 1: 1, 0.5403, 0.8576, 0.6543, 0.7935, 0.7014, 0.764, 0.7221, 0.7504, oscillating and closing in on the dashed line at 0.7391, the unique solution of x equal cosine x; the iteration converges because cosine is a contraction on 0 to 1 with constant sine 1, about 0.84", { w: 480, h: 176 });
  })();
  FIGURES["metric-spaces-open-closed-sets-completeness-compactness-contraction-mapping"] = [
    { section: "Key ideas", caption: "Different metrics give different-shaped balls, but they have the same open sets.", svg: unitBalls },
    { section: "Worked examples", caption: "Iterating a contraction closes in on its unique fixed point from either side.", svg: cosIteration },
  ];
})();
