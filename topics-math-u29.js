// Built-in topics (Mathematics, undergraduate, Introductory real analysis, part 1): sequences and the epsilon-N
// definition; continuity and uniform continuity; Riemann integration.
(() => {
  const { text, line, arrow, circle, rect } = FG;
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
      id: "sequences-limits-epsilon-n-proofs-monotone-subsequences-bolzano-cauchy",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Sequences and Limits: Epsilon-N Proofs, Monotone Sequences, Subsequences and Cauchy Sequences",
      keywords: ["epsilon n proofs of limits", "limit of a sequence", "cauchy sequences", "epsilon n definition of a limit", "proving a sequence converges from the definition", "limit laws and the squeeze theorem for sequences", "monotone bounded sequences converge", "subsequences limsup and liminf", "bolzano weierstrass theorem proof", "convergence of a recursive sequence", "divergent sequences and unbounded sequences", "the sequence one plus one over n to the n converges to e", "cauchy criterion for convergence of sequences", "sequence that diverges to infinity"],
      intro: [
        "In calculus you may have said that $a_n=\\frac1n$ 'approaches' $0$. Real analysis makes this precise. The statement is not about motion; it is a promise about tolerances: however small a positive number $\\varepsilon$ someone names, all terms of the sequence from some point on lie within $\\varepsilon$ of the limit.",
        "That single idea, a quantifier statement with $\\varepsilon$ and $N$, is the foundation of all of analysis. It lets you prove that limits exist, that they are unique, that they respect arithmetic, and that bounded monotone sequences always converge, which is a restatement of the completeness of the real numbers.",
        "This guide gives the definition and a template for epsilon-$N$ proofs, the limit laws and squeeze theorem, monotone convergence, subsequences and Bolzano-Weierstrass, and Cauchy sequences, with the standard counterexamples.",
      ],
      key: [
        "**Definition.** $a_n\\to L$ if for every $\\varepsilon>0$ there is $N$ such that $n>N$ implies $|a_n-L|<\\varepsilon$. The choice of $N$ depends on $\\varepsilon$.",
        "**A proof template.** Do scratch work to see how large $n$ must be, then write the proof with $N$ chosen. For $a_n=\\frac{3n+1}{n+2}$ and $L=3$: $|a_n-3|=\\frac5{n+2}<\\varepsilon$ exactly when $n>\\frac5\\varepsilon-2$. For $\\varepsilon=0.01$, $N=498$: $a_{499}=2.99002$ is within $0.01$ of $3$.",
        "**Uniqueness and boundedness.** A limit is unique, and every convergent sequence is bounded. The converse fails: $(-1)^n$ is bounded but has no limit.",
        "**Limit laws and the squeeze theorem.** If $a_n\\to a$ and $b_n\\to b$, then $a_n+b_n\\to a+b$, $a_nb_n\\to ab$, and $\\frac{a_n}{b_n}\\to\\frac ab$ if $b\\ne0$. If $a_n\\le b_n\\le c_n$ and $a_n,c_n\\to L$ then $b_n\\to L$; for example $\\left|\\frac{\\sin n}n\\right|\\le\\frac1n$ gives $\\frac{\\sin n}n\\to0$.",
        "**Monotone convergence.** A bounded monotone sequence converges (to its supremum if increasing). For $x_1=\\sqrt2$ and $x_{n+1}=\\sqrt{2+x_n}$, the sequence $1.4142,1.8478,1.9616,1.9904,1.9976,\\ldots$ is increasing and bounded by $2$, so it converges to some $L$ with $L=\\sqrt{2+L}$, hence $L=2$.",
        "**Subsequences.** $a_n\\to L$ iff every subsequence converges to $L$. $(-1)^n$ has subsequences converging to $1$ and to $-1$, so it diverges. $\\limsup(-1)^n=1$ and $\\liminf(-1)^n=-1$; a sequence converges iff $\\limsup$ and $\\liminf$ are equal and finite.",
        "**Bolzano-Weierstrass.** Every bounded sequence of real numbers has a convergent subsequence.",
        "**Cauchy sequences.** $(a_n)$ is Cauchy if for every $\\varepsilon>0$ there is $N$ with $|a_m-a_n|<\\varepsilon$ for all $m,n>N$. In $\\mathbb R$ a sequence converges iff it is Cauchy (completeness). In $\\mathbb Q$ this fails: the decimal truncations $1,1.4,1.41,1.414,\\ldots$ are Cauchy but converge to $\\sqrt2\\notin\\mathbb Q$.",
        "**Two famous limits.** $\\left(1+\\frac1n\\right)^n$ is increasing and bounded, with values $2,2.5937,2.7048,2.7169$ for $n=1,10,100,1000$, converging to $e$. And $a_n\\to\\infty$ means that for every $M$, $a_n>M$ eventually (for example $n^2$).",
      ],
      theory: [
        "**Why limits are unique and sequences are bounded.** If $a_n\\to L$ and $a_n\\to L'$, then for large $n$ both $|a_n-L|$ and $|a_n-L'|$ are less than $\\varepsilon$, so $|L-L'|<2\\varepsilon$ for every $\\varepsilon$, hence $L=L'$. For boundedness take $\\varepsilon=1$: beyond $N$ the terms lie in $(L-1,L+1)$, and only finitely many terms remain.",
        "**Where completeness enters.** The real numbers satisfy the least upper bound property: every nonempty bounded-above set has a supremum. If $(a_n)$ is increasing and bounded, $s=\\sup a_n$ exists, and for any $\\varepsilon$ some $a_N>s-\\varepsilon$; by monotonicity $s-\\varepsilon<a_n\\le s$ for all $n>N$. So $a_n\\to s$. This fails in $\\mathbb Q$.",
        "**Why Bolzano-Weierstrass holds.** Every sequence has a monotone subsequence (pick 'peaks' $a_n\\ge a_m$ for all $m>n$, or else build an increasing one). A bounded monotone subsequence converges by the monotone convergence theorem.",
        "**Cauchy equals convergent in $\\mathbb R$.** A convergent sequence is Cauchy by the triangle inequality: $|a_m-a_n|\\le|a_m-L|+|L-a_n|<2\\varepsilon$. Conversely a Cauchy sequence is bounded, has a convergent subsequence by Bolzano-Weierstrass, and a Cauchy sequence with a convergent subsequence converges.",
      ],
      proofs: [
        "**$\\frac1n\\to0$.** Given $\\varepsilon>0$, choose $N>\\frac1\\varepsilon$ (possible by the Archimedean property). For $n>N$, $\\left|\\frac1n-0\\right|=\\frac1n<\\frac1N<\\varepsilon$.",
        "**$\\frac{3n+1}{n+2}\\to3$.** $\\left|\\frac{3n+1}{n+2}-3\\right|=\\frac5{n+2}<\\frac5n$. Given $\\varepsilon$, take $N\\ge\\frac5\\varepsilon$; then $n>N$ gives $\\frac5{n+2}<\\varepsilon$. For $\\varepsilon=0.01$ the exact threshold $n>498$ matches $\\frac5{501}=0.00998<0.01$.",
        "**$(-1)^n$ diverges.** Suppose $(-1)^n\\to L$. With $\\varepsilon=1$ some $N$ makes all terms beyond it lie within $1$ of $L$. Two consecutive terms are $1$ and $-1$, so $2=|1-(-1)|\\le|1-L|+|L+1|<2$, a contradiction.",
        "**Squeeze.** $-\\frac1n\\le\\frac{\\sin n}n\\le\\frac1n$ and both bounds tend to $0$, so $\\frac{\\sin n}n\\to0$.",
        "**A recursive sequence.** $x_1=\\sqrt2<2$ and if $x_n<2$ then $x_{n+1}=\\sqrt{2+x_n}<2$, so the sequence is bounded by $2$. It is increasing since $x_{n+1}^2-x_n^2=2+x_n-x_n^2=(2-x_n)(1+x_n)>0$. Its limit satisfies $L^2=2+L$, so $L=2$ (the root $-1$ is impossible).",
        "**A Cauchy sequence.** For $a_n=\\frac1n$ and $m,n>N$, $\\left|\\frac1m-\\frac1n\\right|<\\frac1N$, which is below any $\\varepsilon$ once $N>\\frac1\\varepsilon$. It is Cauchy, and it converges to $0$.",
      ],
      example: [
        "**Numerical analysis.** An iteration such as Newton's method produces a sequence; proving it converges, and how fast, is an epsilon-$N$ argument, and the stopping rule 'consecutive terms closer than $\\varepsilon$' relies on Cauchy sequences.",
        "**Definitions of numbers.** The real numbers themselves can be constructed as equivalence classes of Cauchy sequences of rationals, so that $\\sqrt2$ is the class of $1,1.4,1.41,\\ldots$.",
        "**Probability and statistics.** Statements such as 'the sample mean converges to the true mean' are limits of sequences of random variables, and the epsilon-$N$ pattern recurs in every mode of convergence.",
      ],
      mistakes: [
        "Choosing $N$ independently of $\\varepsilon$. The whole point is that $N$ depends on $\\varepsilon$.",
        "Proving $|a_n-L|<\\varepsilon$ for one $n$ instead of for all $n>N$.",
        "Using the limit laws before checking that the individual limits exist (for example splitting $a_n+b_n$ when neither converges).",
        "Believing a bounded sequence converges, or that terms getting close to each other consecutively ($|a_{n+1}-a_n|\\to0$) implies Cauchy. The harmonic partial sums $\\sum\\frac1k$ have this property and still diverge.",
        "Applying the monotone convergence theorem without checking both monotonicity and boundedness.",
      ],
      formulas: [
        "$a_n\\to L$: $\\forall\\varepsilon>0\\ \\exists N\\ \\forall n>N:\\ |a_n-L|<\\varepsilon$",
        "$a_n\\le b_n\\le c_n$, $a_n,c_n\\to L\\Rightarrow b_n\\to L$",
        "bounded and monotone $\\Rightarrow$ convergent",
        "Cauchy: $\\forall\\varepsilon\\ \\exists N\\ \\forall m,n>N:\\ |a_m-a_n|<\\varepsilon$",
        "$\\left(1+\\frac1n\\right)^n\\to e$",
      ],
      deep: {
        intro: [
          "**Limit superior and inferior.** $\\limsup a_n=\\lim_{n}\\sup_{k\\ge n}a_k$ and $\\liminf a_n=\\lim_n\\inf_{k\\ge n}a_k$ always exist in $[-\\infty,\\infty]$. They are the largest and smallest subsequential limits. For $a_n=(-1)^n\\left(1+\\frac1n\\right)$ they are $1$ and $-1$.",
          "**Series as sequences.** An infinite series converges when its sequence of partial sums does, so convergence tests are statements about sequences. The Cauchy criterion says $\\sum a_k$ converges iff $\\left|\\sum_{k=m}^na_k\\right|<\\varepsilon$ for all large $m\\le n$; it quickly shows the harmonic series diverges, since the block $\\frac1{n+1}+\\cdots+\\frac1{2n}\\ge\\frac12$.",
          "**Rate of convergence.** Sequences converging at the same limit can differ enormously in speed. The recursion $x_{n+1}=\\frac12\\left(x_n+\\frac2{x_n}\\right)$ converges to $\\sqrt2$ quadratically: starting at $1$ it gives $1.5,1.41667,1.414216,\\ldots$, doubling the number of correct digits each step.",
        ],
        key: [
          "**limsup and liminf** are the extreme subsequential limits.",
          "**Cauchy criterion for series** gives a quick divergence proof for $\\sum\\frac1k$.",
          "**Quadratic convergence** doubles correct digits per step.",
        ],
        example: [
          "**limsup.** $(-1)^n(1+\\frac1n)$ has $\\limsup=1$ and $\\liminf=-1$.",
          "**Harmonic block.** $\\frac1{n+1}+\\cdots+\\frac1{2n}\\ge n\\cdot\\frac1{2n}=\\frac12$.",
          "**Newton for $\\sqrt2$.** $1.5^2=2.25$, $1.41667^2=2.00694$, $1.414216^2=2.000006$.",
        ],
        mistakes: [
          "Assuming limsup and liminf coincide for any bounded sequence.",
          "Concluding a series converges because its terms tend to $0$.",
          "Confusing quadratic convergence with an error of size $\\frac1{n^2}$.",
        ],
        formulas: [
          "$\\limsup a_n=\\lim_n\\sup_{k\\ge n}a_k$",
          "$\\sum a_k$ converges iff $\\left|\\sum_{k=m}^na_k\\right|<\\varepsilon$ for large $m\\le n$",
          "$x_{n+1}=\\frac12\\left(x_n+\\frac2{x_n}\\right)\\to\\sqrt2$",
        ],
      },
      quiz: [
        mc("Basics", "$a_n\\to L$ means that for every $\\varepsilon>0$ there is $N$ such that", "$|a_n-L|<\\varepsilon$ for all $n>N$", ["$|a_n-L|<\\varepsilon$ for some $n$", "$a_n=L$ for $n>N$", "$a_n<L$ for all $n$"], "The terms eventually stay within $\\varepsilon$."),
        mc("Basics", "In the definition, the number $N$ depends on", "$\\varepsilon$", ["$n$ only", "nothing", "$L$ only"], "Smaller tolerances require larger $N$."),
        mc("Key ideas", "A convergent sequence is always", "bounded", ["monotone", "increasing", "an integer sequence"], "After $N$ it stays near $L$."),
        mc("Key ideas", "The monotone convergence theorem says a sequence that is", "bounded and monotone converges", ["bounded converges", "monotone converges", "Cauchy diverges"], "Both hypotheses are needed."),
        mc("Worked examples", "For $a_n=\\frac{3n+1}{n+2}$ the limit is", "$3$", ["$1$", "$\\frac12$", "$\\infty$"], "$\\frac{3+1/n}{1+2/n}$."),
        mc("Worked examples", "The recursion $x_{n+1}=\\sqrt{2+x_n}$ with $x_1=\\sqrt2$ converges to", "$2$", ["$\\sqrt2$", "$1$", "$4$"], "$L=\\sqrt{2+L}$."),
        mc("Worked examples", "$(-1)^n$ has subsequential limits", "$1$ and $-1$, so it diverges", ["only $0$", "only $1$", "none"], "Different subsequences converge to different limits.", true),
        mc("Theory and proofs", "A sequence converges to $L$ iff", "every subsequence converges to $L$", ["some subsequence converges to $L$", "it is bounded", "it is increasing"], "One bad subsequence breaks convergence."),
        mc("Theory and proofs", "Bolzano-Weierstrass says every bounded sequence of reals has", "a convergent subsequence", ["a limit", "a maximum", "a monotone limit"], "Via a monotone subsequence."),
        mc("Theory and proofs", "In $\\mathbb R$, a Cauchy sequence", "converges", ["may diverge", "is unbounded", "is monotone"], "Completeness of $\\mathbb R$.", true),
        mc("Common mistakes", "A bounded sequence", "need not converge, for example $(-1)^n$", ["always converges", "is always monotone", "is always Cauchy"], "Boundedness alone is not enough."),
        mc("Common mistakes", "If $|a_{n+1}-a_n|\\to0$ then $(a_n)$", "need not be Cauchy, as the harmonic partial sums show", ["is Cauchy", "converges", "is bounded"], "The partial sums of $\\sum\\frac1k$ grow without bound."),
        mc("Common mistakes", "The rationals $1,1.4,1.41,\\ldots$ form a Cauchy sequence in $\\mathbb Q$ that", "has no limit in $\\mathbb Q$", ["converges in $\\mathbb Q$", "is not Cauchy", "is constant"], "The limit is $\\sqrt2$.", true),
        mc("Quick reference", "$\\left(1+\\frac1n\\right)^n$ converges to", "$e$", ["$1$", "$2$", "$\\infty$"], "Increasing and bounded."),
        mc("Quick reference", "The squeeze theorem shows $\\frac{\\sin n}{n}\\to$", "$0$", ["$1$", "$\\sin 1$", "no limit"], "$|\\sin n|\\le1$."),
      ],
    },
    {
      id: "continuity-epsilon-delta-proofs-uniform-continuity-ivt-evt-compactness",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Continuity: Epsilon-Delta Proofs, Uniform Continuity, and the Intermediate and Extreme Value Theorems",
      keywords: ["epsilon delta proof of continuity at a point", "uniform continuity versus continuity", "continuous function on a closed interval is uniformly continuous", "lipschitz functions are uniformly continuous", "extreme value theorem proof", "x squared is not uniformly continuous on the reals", "sequential criterion for continuity", "lipschitz continuity", "thomae's function", "thomaes function", "dirichlet function is nowhere continuous", "heine cantor theorem", "fixed point from the intermediate value theorem"],
      intro: [
        "A continuous function is one whose graph has no breaks. In analysis this is made exact with the **epsilon-delta definition**: you can force $f(x)$ to be as close as you like to $f(a)$ by taking $x$ close enough to $a$. That definition is a game: the challenger names a tolerance $\\varepsilon$ on the output, and you must reply with a tolerance $\\delta$ on the input.",
        "**Uniform continuity** is stronger: one $\\delta$ must work at every point simultaneously. The difference matters. A continuous function on a closed bounded interval is automatically uniformly continuous, and has a maximum and a minimum and takes every intermediate value; on other domains these can all fail.",
        "This guide gives epsilon-delta proofs, the sequential characterization, the intermediate and extreme value theorems, uniform continuity with its counterexamples, and the role of compactness.",
      ],
      key: [
        "**Definition.** $f$ is continuous at $a$ if for every $\\varepsilon>0$ there is $\\delta>0$ such that $|x-a|<\\delta$ implies $|f(x)-f(a)|<\\varepsilon$. Equivalently, $x_n\\to a$ implies $f(x_n)\\to f(a)$ (the sequential criterion).",
        "**A linear example.** For $f(x)=3x+1$: $|f(x)-f(a)|=3|x-a|<\\varepsilon$ whenever $|x-a|<\\delta=\\frac\\varepsilon3$.",
        "**A quadratic example.** For $f(x)=x^2$ at $a$, if $|x-a|<1$ then $|x+a|<2|a|+1$ and $|x^2-a^2|<(2|a|+1)|x-a|$. So $\\delta=\\min\\left(1,\\frac\\varepsilon{2|a|+1}\\right)$ works. At $a=1$ and $\\varepsilon=0.5$ this gives $\\delta=\\frac16$ (the best possible is about $0.2247$). Note $\\delta$ depends on $a$.",
        "**Algebra of continuity.** Sums, products, quotients (where the denominator is nonzero) and compositions of continuous functions are continuous. Polynomials, $\\sin$, $\\cos$, $e^x$ are continuous.",
        "**Discontinuities.** Removable (the limit exists but differs from the value), jump, and essential. The Dirichlet function ($1$ on $\\mathbb Q$, $0$ on irrationals) is continuous nowhere. Thomae's function ($\\frac1q$ at $\\frac pq$ in lowest terms, $0$ at irrationals) is continuous exactly at the irrationals.",
        "**Intermediate value theorem.** If $f$ is continuous on $[a,b]$ and $y$ lies between $f(a)$ and $f(b)$, there is $c\\in[a,b]$ with $f(c)=y$. So $x^3+x-1$ has a root in $(0,1)$ since $f(0)=-1<0<1=f(1)$ (the root is $0.68233$). Every continuous $f:[0,1]\\to[0,1]$ has a fixed point.",
        "**Extreme value theorem.** A continuous function on a closed bounded interval $[a,b]$ attains a maximum and a minimum. It fails on $(0,1)$ for $f(x)=x$ (no maximum) and for $f(x)=\\frac1x$ on $(0,1]$ (unbounded).",
        "**Uniform continuity.** $f$ is uniformly continuous on $D$ if for every $\\varepsilon$ there is one $\\delta$ that works for all $x,y\\in D$ with $|x-y|<\\delta$. $x^2$ is not uniformly continuous on $\\mathbb R$; $\\frac1x$ and $\\sin\\frac1x$ are not on $(0,1)$. Lipschitz functions ($|f(x)-f(y)|\\le K|x-y|$) are, with $\\delta=\\frac\\varepsilon K$, and so is $\\sqrt x$ on $[0,\\infty)$ with $\\delta=\\varepsilon^2$, although it is not Lipschitz.",
        "**Heine-Cantor theorem.** A continuous function on a closed bounded interval is uniformly continuous. On $[0,5]$, $x^2$ satisfies $|x^2-y^2|\\le10|x-y|$, so $\\delta=\\frac\\varepsilon{10}$ works.",
      ],
      theory: [
        "**Why the sequential criterion is equivalent.** If $f$ is $\\varepsilon$-$\\delta$ continuous and $x_n\\to a$, then eventually $|x_n-a|<\\delta$, so $|f(x_n)-f(a)|<\\varepsilon$. Conversely, if the $\\varepsilon$-$\\delta$ condition fails for some $\\varepsilon$, pick $x_n$ with $|x_n-a|<\\frac1n$ and $|f(x_n)-f(a)|\\ge\\varepsilon$, a sequence that violates the criterion.",
        "**Why the IVT holds.** For $f(a)<y<f(b)$, let $c=\\sup\\{x\\in[a,b]:f(x)<y\\}$. Continuity at $c$ rules out $f(c)<y$ (then points slightly to the right would still be in the set) and $f(c)>y$ (then points slightly to the left would not be). So $f(c)=y$. It uses the completeness of $\\mathbb R$.",
        "**Why the EVT holds.** Let $s=\\sup f$ (possibly infinite). Pick $x_n$ with $f(x_n)\\to s$. By Bolzano-Weierstrass a subsequence $x_{n_k}\\to c\\in[a,b]$, and continuity gives $f(c)=\\lim f(x_{n_k})=s$. So $s$ is finite and attained. Closedness keeps $c$ in the interval.",
        "**Why Heine-Cantor holds.** If $f$ were not uniformly continuous, some $\\varepsilon$ would have points $x_n,y_n$ with $|x_n-y_n|<\\frac1n$ and $|f(x_n)-f(y_n)|\\ge\\varepsilon$. A subsequence $x_{n_k}\\to c$ also has $y_{n_k}\\to c$, and continuity at $c$ makes $f(x_{n_k})-f(y_{n_k})\\to0$, a contradiction.",
      ],
      proofs: [
        "**$3x+1$ is continuous.** Given $\\varepsilon$, take $\\delta=\\frac\\varepsilon3$: $|x-a|<\\delta\\Rightarrow|(3x+1)-(3a+1)|=3|x-a|<\\varepsilon$.",
        "**$x^2$ at $a=1$.** Take $\\varepsilon=0.5$ and $\\delta=\\min\\left(1,\\frac{0.5}3\\right)=\\frac16$. If $|x-1|<\\frac16$ then $|x+1|<\\frac{13}6<3$, so $|x^2-1|<3\\cdot\\frac16=0.5$.",
        "**$x^2$ is not uniformly continuous on $\\mathbb R$.** Let $x_n=n$ and $y_n=n+\\frac1n$. Then $|x_n-y_n|=\\frac1n\\to0$ but $|y_n^2-x_n^2|=2+\\frac1{n^2}>2$. So no single $\\delta$ works for $\\varepsilon=2$.",
        "**A root by the IVT.** $f(x)=x^3+x-1$ is continuous with $f(0)=-1$ and $f(1)=1$, so some $c\\in(0,1)$ has $f(c)=0$. Bisection locates it: $f(0.5)=-0.375<0$, $f(0.75)=0.17>0$, and so on, converging to $0.68233$.",
        "**$\\sqrt x$ is uniformly continuous on $[0,\\infty)$.** For $x,y\\ge0$, $|\\sqrt x-\\sqrt y|^2\\le|\\sqrt x-\\sqrt y|(\\sqrt x+\\sqrt y)=|x-y|$, so $|\\sqrt x-\\sqrt y|\\le\\sqrt{|x-y|}$. Taking $\\delta=\\varepsilon^2$ works for every pair.",
        "**$\\frac1x$ is not uniformly continuous on $(0,1)$.** Take $x_n=\\frac1n$ and $y_n=\\frac1{n+1}$. Then $|x_n-y_n|=\\frac1{n(n+1)}\\to0$ but $\\left|\\frac1{x_n}-\\frac1{y_n}\\right|=1$.",
      ],
      example: [
        "**Root finding.** The IVT is why bisection works, and why a sign change of a continuous function guarantees a zero, the basis of many numerical solvers.",
        "**Optimization.** The EVT is why a continuous cost function on a closed, bounded set has a best solution, and fails when the set is open or unbounded.",
        "**Approximation and error control.** Uniform continuity is what makes it safe to evaluate a function at rounded inputs: one tolerance $\\delta$ bounds the error everywhere.",
      ],
      mistakes: [
        "Letting $\\delta$ depend on $x$ when the problem asks for uniform continuity.",
        "Proving $|f(x)-f(a)|<\\varepsilon$ for one $\\varepsilon$ rather than for every $\\varepsilon>0$.",
        "Applying the IVT or EVT on an interval that is not closed and bounded, or to a function that is not continuous on all of it.",
        "Forgetting that continuity is a statement at each point, while uniform continuity is a statement on a set.",
        "Assuming a continuous bounded function is uniformly continuous. $\\sin\\frac1x$ on $(0,1)$ is bounded and continuous but not uniformly continuous.",
      ],
      formulas: [
        "$\\forall\\varepsilon\\ \\exists\\delta:\\ |x-a|<\\delta\\Rightarrow|f(x)-f(a)|<\\varepsilon$",
        "$x_n\\to a\\Rightarrow f(x_n)\\to f(a)$",
        "uniform: $\\delta$ independent of $x$; Lipschitz $\\Rightarrow$ uniform, $\\delta=\\varepsilon/K$",
        "IVT: $f(a)<y<f(b)\\Rightarrow f(c)=y$",
        "continuous on $[a,b]$ $\\Rightarrow$ bounded, attains max and min, uniformly continuous",
      ],
      deep: {
        intro: [
          "**Compact sets.** What makes $[a,b]$ special is compactness: every sequence has a subsequence converging in the set. A continuous function sends compact sets to compact sets, so the continuous image of $[a,b]$ is a closed bounded interval, which proves the EVT and the IVT together.",
          "**Continuity and open sets.** $f:\\mathbb R\\to\\mathbb R$ is continuous iff $f^{-1}(U)$ is open for every open $U$. This definition does not mention $\\varepsilon$ or $\\delta$, and it generalizes to metric spaces and topological spaces.",
          "**Modulus of continuity.** The function $\\omega(\\delta)=\\sup\\{|f(x)-f(y)|:|x-y|\\le\\delta\\}$ measures how continuous $f$ is; $f$ is uniformly continuous iff $\\omega(\\delta)\\to0$. For $\\sqrt x$ on $[0,1]$, $\\omega(\\delta)=\\sqrt\\delta$, which is slower than linear near $0$.",
        ],
        key: [
          "**Compactness** drives the EVT and Heine-Cantor.",
          "**Open-set definition** of continuity avoids $\\varepsilon$ and $\\delta$.",
          "**Modulus of continuity** quantifies uniform continuity.",
        ],
        example: [
          "**Image.** $f(x)=x^2$ maps $[0,2]$ onto $[0,4]$, a compact interval.",
          "**Preimage.** For $f(x)=x^2$, $f^{-1}((1,4))=(-2,-1)\\cup(1,2)$, an open set.",
          "**Modulus.** For $f(x)=3x$, $\\omega(\\delta)=3\\delta$.",
        ],
        mistakes: [
          "Believing the image of an open set under a continuous map is open.",
          "Mixing up the direction: continuity is about preimages of open sets.",
          "Treating $\\omega(\\delta)$ as the same for every function.",
        ],
        formulas: [
          "$f$ continuous iff $f^{-1}(\\text{open})$ is open",
          "$\\omega(\\delta)=\\sup_{|x-y|\\le\\delta}|f(x)-f(y)|$",
          "continuous image of compact is compact",
        ],
      },
      quiz: [
        mc("Basics", "The epsilon-delta definition says $f$ is continuous at $a$ if for every $\\varepsilon>0$ there is $\\delta>0$ such that", "$|x-a|<\\delta\\Rightarrow|f(x)-f(a)|<\\varepsilon$", ["$|f(x)-f(a)|<\\delta\\Rightarrow|x-a|<\\varepsilon$", "$|x-a|<\\varepsilon$", "$f(x)=f(a)$"], "Input tolerance controls output tolerance."),
        mc("Basics", "Uniform continuity requires the same $\\delta$ to work", "for all points of the domain", ["at a single point", "only at integers", "only at $0$"], "$\\delta$ depends only on $\\varepsilon$."),
        mc("Key ideas", "For $f(x)=3x+1$ a valid choice is", "$\\delta=\\frac\\varepsilon3$", ["$\\delta=3\\varepsilon$", "$\\delta=\\varepsilon+3$", "$\\delta=\\varepsilon^3$"], "$|f(x)-f(a)|=3|x-a|$."),
        mc("Key ideas", "The intermediate value theorem needs $f$ to be", "continuous on $[a,b]$", ["differentiable only", "increasing", "bounded only"], "Continuity on the whole closed interval."),
        mc("Worked examples", "$x^3+x-1$ has a root in $(0,1)$ because", "$f(0)=-1<0<1=f(1)$", ["it is a polynomial of degree $3$", "$f'$ is positive", "$f(1/2)=0$"], "The IVT."),
        mc("Worked examples", "$x^2$ is not uniformly continuous on $\\mathbb R$ since for $x_n=n$, $y_n=n+\\frac1n$,", "$|x_n-y_n|\\to0$ but $|f(x_n)-f(y_n)|>2$", ["$f$ is discontinuous", "$f$ is unbounded below", "$x_n$ converges"], "$2+\\frac1{n^2}$."),
        mc("Worked examples", "$\\sqrt x$ on $[0,\\infty)$ is uniformly continuous with", "$\\delta=\\varepsilon^2$", ["$\\delta=\\varepsilon$", "$\\delta=\\sqrt\\varepsilon$", "no $\\delta$"], "$|\\sqrt x-\\sqrt y|\\le\\sqrt{|x-y|}$.", true),
        mc("Theory and proofs", "The sequential criterion states $f$ is continuous at $a$ iff", "$x_n\\to a$ implies $f(x_n)\\to f(a)$", ["$f(x_n)$ is monotone", "$f(a)=0$", "$x_n$ is bounded"], "Equivalent to epsilon-delta."),
        mc("Theory and proofs", "The extreme value theorem is proved using", "Bolzano-Weierstrass", ["the mean value theorem", "induction", "Taylor's theorem"], "A subsequence of maximizing points converges."),
        mc("Theory and proofs", "A continuous function on a closed bounded interval is", "uniformly continuous (Heine-Cantor)", ["always differentiable", "always monotone", "always constant"], "By compactness.", true),
        mc("Common mistakes", "$f(x)=\\frac1x$ on $(0,1)$ is continuous but", "not uniformly continuous", ["uniformly continuous", "not continuous", "bounded"], "$x_n=\\frac1n$, $y_n=\\frac1{n+1}$."),
        mc("Common mistakes", "The extreme value theorem can fail for $f(x)=x$ on", "$(0,1)$", ["$[0,1]$", "$[1,2]$", "$[-1,1]$"], "No maximum on an open interval."),
        mc("Common mistakes", "The Dirichlet function ($1$ on $\\mathbb Q$, $0$ off) is continuous", "nowhere", ["everywhere", "only on $\\mathbb Q$", "only at $0$"], "Every neighbourhood has both rationals and irrationals.", true),
        mc("Quick reference", "A Lipschitz function with constant $K$ is uniformly continuous with $\\delta=$", "$\\frac\\varepsilon K$", ["$K\\varepsilon$", "$\\varepsilon^K$", "$K$"], "$|f(x)-f(y)|\\le K|x-y|$."),
        mc("Quick reference", "Thomae's function is continuous at", "every irrational and no rational", ["every rational", "every point", "no point"], "The values near an irrational shrink to $0$."),
      ],
    },
    {
      id: "riemann-integral-darboux-sums-integrability-criterion-fundamental-theorem",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "The Riemann Integral: Darboux Sums, the Integrability Criterion and the Fundamental Theorem",
      keywords: ["darboux sums upper and lower", "riemann integrability criterion", "dirichlet function is not riemann integrable", "continuous functions are riemann integrable", "lebesgue criterion for riemann integrability", "fundamental theorem of calculus proof", "integral of x by darboux sums", "partition of an interval and refinement", "upper and lower integrals", "riemann integral", "darboux integral", "monotone functions are riemann integrable"],
      intro: [
        "In calculus the integral is the area under a curve, computed by antiderivatives. In analysis you must first say what 'area' means for a general function and prove it exists. The **Riemann integral** does this by squeezing the area between two sums built from rectangles: an overestimate and an underestimate. If the two can be made to agree, the function is integrable and the common value is the integral.",
        "This definition identifies exactly which functions can be integrated (continuous functions, monotone functions, bounded functions with few discontinuities, but not the Dirichlet function) and leads to a clean proof of the **fundamental theorem of calculus**, connecting integration to differentiation.",
        "This guide gives upper and lower Darboux sums, the integrability criterion, worked computations for $x$ and $x^2$, the Dirichlet counterexample, the classes of integrable functions, and the fundamental theorem.",
      ],
      key: [
        "**Partitions and sums.** A partition $P=\\{x_0<x_1<\\cdots<x_n\\}$ of $[a,b]$. On each subinterval let $m_i=\\inf f$ and $M_i=\\sup f$. The lower sum is $L(f,P)=\\sum m_i\\Delta x_i$ and the upper sum is $U(f,P)=\\sum M_i\\Delta x_i$, so $L\\le U$.",
        "**The integral.** The lower integral is $\\sup_PL(f,P)$ and the upper integral is $\\inf_PU(f,P)$. $f$ is Riemann integrable if they are equal, and the common value is $\\int_a^bf$.",
        "**Integrability criterion.** A bounded $f$ is integrable iff for every $\\varepsilon>0$ there is a partition $P$ with $U(f,P)-L(f,P)<\\varepsilon$.",
        "**The function $x$ on $[0,1]$.** With $n$ equal pieces, $L_n=\\frac{n-1}{2n}$ and $U_n=\\frac{n+1}{2n}$. For $n=4$: $0.375$ and $0.625$. The gap $U_n-L_n=\\frac1n\\to0$, so the integral is $\\frac12$.",
        "**The function $x^2$ on $[0,1]$.** $L_n=\\frac{(n-1)(2n-1)}{6n^2}$ and $U_n=\\frac{(n+1)(2n+1)}{6n^2}$. For $n=10$ they are $0.285$ and $0.385$; for $n=100$, $0.32835$ and $0.33835$; both approach $\\frac13$.",
        "**The Dirichlet function.** $f=1$ on $\\mathbb Q$ and $0$ on irrationals. Every subinterval contains both, so $m_i=0$ and $M_i=1$: $L(f,P)=0$ and $U(f,P)=b-a$ for every partition. The function is not Riemann integrable.",
        "**Which functions are integrable.** Continuous functions; monotone functions; bounded functions with finitely many discontinuities. The Lebesgue criterion says a bounded $f$ is Riemann integrable iff its set of discontinuities has measure zero. Thomae's function is integrable with integral $0$.",
        "**Properties.** Linearity, additivity over intervals, $f\\le g\\Rightarrow\\int f\\le\\int g$, and $\\left|\\int f\\right|\\le\\int|f|$. The mean value theorem for integrals: if $f$ is continuous, some $c$ has $\\int_a^bf=f(c)(b-a)$.",
        "**Fundamental theorem of calculus.** (I) If $f$ is integrable, $F(x)=\\int_a^xf$ is continuous, and $F'(x)=f(x)$ wherever $f$ is continuous. (II) If $F'=f$ with $f$ integrable, then $\\int_a^bf=F(b)-F(a)$.",
      ],
      theory: [
        "**Why refinements help.** Adding points to a partition can only raise the lower sum and lower the upper sum. So every lower sum is at most every upper sum (compare both with a common refinement), and the supremum of lower sums is at most the infimum of upper sums.",
        "**Why continuous functions are integrable.** A continuous $f$ on $[a,b]$ is uniformly continuous. Given $\\varepsilon$, pick $\\delta$ so that $|x-y|<\\delta$ gives $|f(x)-f(y)|<\\frac\\varepsilon{b-a}$, and use a partition with mesh below $\\delta$. Then $M_i-m_i\\le\\frac\\varepsilon{b-a}$ and $U-L\\le\\frac\\varepsilon{b-a}\\sum\\Delta x_i=\\varepsilon$.",
        "**Why monotone functions are integrable.** For increasing $f$ and equal subintervals of width $\\Delta x$, $U-L=\\sum(f(x_i)-f(x_{i-1}))\\Delta x=(f(b)-f(a))\\Delta x$, which tends to $0$ as the mesh shrinks. The sum telescopes, so even discontinuous monotone functions are integrable.",
        "**Why FTC (I) holds.** $\\frac{F(x+h)-F(x)}h-f(x)=\\frac1h\\int_x^{x+h}(f(t)-f(x))\\,dt$. If $f$ is continuous at $x$, the integrand is below $\\varepsilon$ in absolute value for small $|h|$, so the whole expression is at most $\\varepsilon$.",
      ],
      proofs: [
        "**Sums for $x$.** On $[\\frac{i-1}n,\\frac in]$, $m_i=\\frac{i-1}n$ and $M_i=\\frac in$. So $L_n=\\frac1{n^2}\\sum_{i=1}^n(i-1)=\\frac{n-1}{2n}$ and $U_n=\\frac1{n^2}\\sum_{i=1}^ni=\\frac{n+1}{2n}$. As $n\\to\\infty$, both tend to $\\frac12$, and $U_{100}-L_{100}=0.505-0.495=0.01$.",
        "**Sums for $x^2$.** Using $\\sum_{i=1}^ni^2=\\frac{n(n+1)(2n+1)}6$: $U_n=\\frac1{n^3}\\sum i^2=\\frac{(n+1)(2n+1)}{6n^2}$ and $L_n=\\frac1{n^3}\\sum(i-1)^2=\\frac{(n-1)(2n-1)}{6n^2}$. Both tend to $\\frac13$, so $\\int_0^1x^2=\\frac13$, agreeing with the antiderivative $\\frac{x^3}3$.",
        "**The Dirichlet function.** Because every interval contains a rational and an irrational, $m_i=0$ and $M_i=1$ on every subinterval, so $L(f,P)=0$ and $U(f,P)=1$ on $[0,1]$ for every $P$. Then the lower integral $0$ differs from the upper integral $1$.",
        "**A step function is integrable.** Let $f=1$ on $[0,\\frac12)$ and $0$ on $[\\frac12,1]$. Choose a partition with one tiny interval of width $\\varepsilon$ around $\\frac12$; only that interval has $M_i-m_i=1$, so $U-L\\le\\varepsilon$. The integral is $\\frac12$.",
        "**FTC (II) by telescoping.** If $F'=f$, the mean value theorem on each subinterval gives $F(x_i)-F(x_{i-1})=f(t_i)\\Delta x_i$ for some $t_i$, which lies between $m_i$ and $M_i$. Summing, $F(b)-F(a)$ lies between $L(f,P)$ and $U(f,P)$ for every $P$, so it equals the integral.",
        "**FTC (I) example.** For $f(t)=|t|$, $F(x)=\\int_0^x|t|\\,dt=\\frac{x|x|}2$. Then $F'(x)=|x|$ at every $x$, including $x=0$, where $f$ is continuous. For a function with a jump, such as the step above, $F$ is continuous but not differentiable at the jump.",
      ],
      example: [
        "**Numerical integration.** Trapezoid and Simpson rules approximate Riemann sums; the Darboux framework gives guaranteed upper and lower bounds, so error estimates are rigorous.",
        "**Probability.** Cumulative distribution functions of continuous random variables are $F(x)=\\int_{-\\infty}^xf$, and the FTC says the density is the derivative of the cdf.",
        "**Physics.** Work, charge, mass and displacement are defined as integrals of a rate, with the FTC converting between the rate and the accumulated total.",
      ],
      mistakes: [
        "Confusing integrability with the existence of an antiderivative. A step function is integrable but has no antiderivative on an interval containing the jump.",
        "Forgetting that the Riemann integral requires $f$ to be bounded.",
        "Using the same point for the supremum and infimum when forming sums, instead of $\\sup$ and $\\inf$ over each subinterval.",
        "Assuming every function with an antiderivative is Riemann integrable (some derivatives are unbounded).",
        "Applying FTC (II) without checking that $F'=f$ on the whole interval.",
      ],
      formulas: [
        "$L(f,P)=\\sum m_i\\Delta x_i\\le U(f,P)=\\sum M_i\\Delta x_i$",
        "integrable $\\iff\\forall\\varepsilon\\ \\exists P:\\ U-L<\\varepsilon$",
        "$\\int_0^1x\\,dx=\\frac12$, $\\int_0^1x^2\\,dx=\\frac13$",
        "FTC: $F'=f$; $\\int_a^bf=F(b)-F(a)$",
        "Lebesgue: integrable iff discontinuities have measure zero",
      ],
      deep: {
        intro: [
          "**Riemann sums and limits.** For any tagged partition with mesh tending to $0$, the Riemann sums $\\sum f(t_i)\\Delta x_i$ converge to $\\int f$ if $f$ is integrable. That is the definition most calculus courses use, and it is equivalent to the Darboux definition.",
          "**Limitations of the Riemann integral.** It does not interchange well with limits: the indicator functions of finite sets of rationals converge pointwise to the Dirichlet function, which is not Riemann integrable. The Lebesgue integral repairs this with its monotone and dominated convergence theorems.",
          "**Improper integrals.** $\\int_0^\\infty f=\\lim_{R\\to\\infty}\\int_0^Rf$ extends the integral to unbounded intervals and functions. For $f=\\frac1{x^2}$ on $[1,\\infty)$ the integral is $1$, while $\\frac1x$ has $\\int_1^R\\frac1x=\\ln R\\to\\infty$.",
        ],
        key: [
          "**Riemann sums** converge to the integral as the mesh $\\to0$.",
          "**Lebesgue integral** handles limits of functions better.",
          "**Improper integrals** are limits of proper ones.",
        ],
        example: [
          "**Mesh.** For $f=x$ with $n=100$, the Riemann sum with left tags is $0.495$ and with right tags $0.505$.",
          "**Limit failure.** Indicators of $\\{q_1,\\ldots,q_n\\}$ have integral $0$ yet converge to the non-integrable Dirichlet function.",
          "**Improper.** $\\int_1^\\infty x^{-2}\\,dx=1$ but $\\int_1^\\infty x^{-1}\\,dx=\\infty$.",
        ],
        mistakes: [
          "Treating an improper integral as a proper one.",
          "Assuming the Riemann integral is closed under pointwise limits.",
          "Believing the mesh must be uniform; any partition with shrinking mesh works.",
        ],
        formulas: [
          "$\\sum f(t_i)\\Delta x_i\\to\\int f$ as mesh $\\to0$",
          "$\\int_1^\\infty x^{-p}\\,dx<\\infty\\iff p>1$",
          "Dirichlet: $\\mathbb 1_{\\mathbb Q}$ not Riemann integrable",
        ],
      },
      quiz: [
        mc("Basics", "The lower Darboux sum uses on each subinterval", "the infimum of $f$", ["the supremum of $f$", "the midpoint value", "the average of $f$"], "$m_i=\\inf f$."),
        mc("Basics", "A bounded $f$ is Riemann integrable iff for every $\\varepsilon>0$ there is a partition with", "$U(f,P)-L(f,P)<\\varepsilon$", ["$U(f,P)=0$", "$L(f,P)=U(f,P)$ for every $P$", "$L(f,P)>\\varepsilon$"], "The upper and lower sums can be squeezed together."),
        mc("Key ideas", "For $f(x)=x$ on $[0,1]$ with $n=4$ equal pieces, $L=$", "$0.375$", ["$0.5$", "$0.25$", "$0.625$"], "$\\frac{n-1}{2n}=\\frac38$."),
        mc("Key ideas", "The Dirichlet function is not Riemann integrable because", "for every partition $L=0$ and $U=1$", ["it is unbounded", "it is continuous", "it is monotone"], "Every interval contains both rationals and irrationals."),
        mc("Worked examples", "$\\int_0^1x^2\\,dx$ equals", "$\\frac13$", ["$\\frac12$", "$1$", "$\\frac14$"], "Both Darboux sums tend to $\\frac13$."),
        mc("Worked examples", "For $x^2$ on $[0,1]$ with $n=10$, the upper sum is", "$0.385$", ["$0.285$", "$0.333$", "$0.5$"], "$\\frac{11\\cdot21}{600}$."),
        mc("Worked examples", "A step function with one jump is", "Riemann integrable", ["not integrable", "continuous", "unbounded"], "A tiny interval around the jump costs little.", true),
        mc("Theory and proofs", "Continuous functions on $[a,b]$ are integrable because they are", "uniformly continuous", ["differentiable", "monotone", "polynomials"], "So $M_i-m_i$ is small on a fine partition."),
        mc("Theory and proofs", "For increasing $f$ on equal subintervals, $U-L=$", "$(f(b)-f(a))\\Delta x$", ["$f(b)\\Delta x$", "$0$", "$f(a)+f(b)$"], "The sum telescopes."),
        mc("Theory and proofs", "FTC (II) says that if $F'=f$ then $\\int_a^bf=$", "$F(b)-F(a)$", ["$F'(b)-F'(a)$", "$f(b)-f(a)$", "$F(a)+F(b)$"], "Telescoping with the mean value theorem.", true),
        mc("Common mistakes", "A function can be Riemann integrable without", "having an antiderivative", ["being bounded", "being defined", "having finitely many pieces"], "Step functions."),
        mc("Common mistakes", "Which function is NOT Riemann integrable on $[0,1]$?", "the Dirichlet function", ["$x^2$", "a step function", "a continuous function"], "Its discontinuities have positive measure."),
        mc("Common mistakes", "The Lebesgue criterion says a bounded function is Riemann integrable iff its discontinuities", "have measure zero", ["are finite in number", "are all jumps", "are at rationals only"], "Finite sets are a special case.", true),
        mc("Quick reference", "The mean value theorem for integrals gives, for continuous $f$,", "$\\int_a^bf=f(c)(b-a)$ for some $c$", ["$\\int_a^bf=f(a)$", "$\\int_a^bf=0$", "$\\int_a^bf=f'(c)$"], "The average value is attained."),
        mc("Quick reference", "FTC (I): $F(x)=\\int_a^xf$ satisfies $F'(x)=f(x)$ where", "$f$ is continuous", ["$f$ is integrable", "$f=0$", "$F$ is zero"], "Wherever $f$ is continuous."),
      ],
    },
  );

  // ---- Sequences: the epsilon band; a recursive sequence. ----
  const epsilonBand = (() => {
    const ox = 44; const oy = 150; const sx = 22; const sy = 42;
    const P = (n, v) => [ox + n * sx, oy - (v - 1) * sy];
    let inner = text(240, 14, "a(n) = (3n + 1)/(n + 2) approaches 3, inside any band", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 330, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 124, "fg-axis");
    inner += line(...P(0, 3.5), ...P(13, 3.5), "fg-b", true) + line(...P(0, 2.5), ...P(13, 2.5), "fg-b", true) + line(...P(0, 3), ...P(13, 3), "fg-c");
    inner += line(...P(8, 3.5), ...P(8, 2.5), "fg-b");
    for (let n = 1; n <= 13; n++) { const v = (3 * n + 1) / (n + 2); inner += circle(...P(n, v), 3.2, n > 8 ? "fg-solid-a" : "fg-solid-b"); }
    inner += text(P(13, 3.5)[0] + 6, P(0, 3.5)[1] + 4, "3.5", label("fg-tb", "start", 10)) + text(P(13, 3)[0] + 6, P(0, 3)[1] + 4, "L = 3", label("fg-tc", "start", 11)) + text(P(13, 2.5)[0] + 6, P(0, 2.5)[1] + 4, "2.5", label("fg-tb", "start", 10));
    inner += text(P(8, 0)[0], oy + 14, "N = 8", label("fg-tb", "middle", 10)) + text(ox + 300, oy + 14, "n", label("fg-tm", "middle", 11));
    inner += text(430, 70, "epsilon = 0.5", label("fg-tb", "middle", 11)) + text(430, 90, "5/(n+2) < 0.5", label("fg-t", "middle", 11)) + text(430, 108, "when n > 8", label("fg-t", "middle", 11)) + text(430, 134, "inside after N", label("fg-ta", "middle", 10));
    return FG.svg(inner, "The points of the sequence 3n plus 1 over n plus 2 for n from 1 to 15 rising toward the limit 3; a dashed band of half-width 0.5 around 3 is drawn, and after n equal to 8 every point lies inside the band, illustrating the epsilon N definition of a limit", { w: 480, h: 176 });
  })();
  const recursiveBars = (() => {
    const vals = [1.4142, 1.8478, 1.9616, 1.9904, 1.9976, 1.9994]; const x0 = 50; const dx = 50; const base = 146; const u = 52;
    let inner = text(240, 14, "x(n+1) = sqrt(2 + x(n)) climbs to 2", label("fg-ta", "middle", 12));
    inner += line(34, base, 360, base, "fg-axis") + line(34, base - 2 * u, 360, base - 2 * u, "fg-c", true);
    vals.forEach((v, i) => {
      inner += rect(x0 + i * dx - 16, base - v * u, 32, v * u, "fg-fill-a", 2) + text(x0 + i * dx, base - v * u - 5, String(v), label("fg-ta", "middle", 10)) + text(x0 + i * dx, base + 14, `x${i + 1}`, label("fg-tm", "middle", 10));
    });
    inner += text(372, base - 2 * u + 4, "limit 2", label("fg-tc", "start", 11));
    inner += text(430, 60, "increasing", label("fg-t", "middle", 11)) + text(430, 78, "and bounded by 2", label("fg-t", "middle", 11)) + text(430, 104, "so it converges,", label("fg-t", "middle", 11)) + text(430, 120, "and L = sqrt(2 + L)", label("fg-ta", "middle", 11)) + text(430, 136, "gives L = 2", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A bar chart of the first six terms of the sequence x sub n plus 1 equals the square root of 2 plus x sub n starting at root 2: 1.4142, 1.8478, 1.9616, 1.9904, 1.9976 and 1.9994, increasing toward the dashed line at 2; the sequence is increasing and bounded so by the monotone convergence theorem it converges, and its limit L satisfies L equals root of 2 plus L, so L equals 2", { w: 480, h: 176 });
  })();
  FIGURES["sequences-limits-epsilon-n-proofs-monotone-subsequences-bolzano-cauchy"] = [
    { section: "Key ideas", caption: "After the index N, every term lies inside the band of half-width epsilon around the limit.", svg: epsilonBand },
    { section: "Worked examples", caption: "An increasing sequence bounded by 2 must converge, and the limit equation pins it to 2.", svg: recursiveBars },
  ];

  // ---- Continuity: the epsilon-delta window; non-uniform continuity of x^2. ----
  const epsilonDelta = (() => {
    const ox = 50; const oy = 150; const sx = 100; const sy = 56;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "epsilon-delta for x^2 at a = 1, epsilon = 0.5", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 190, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 124, "fg-axis");
    inner += FG.path(curve((x) => x * x, 0, 1.55, P), "fg-a");
    const x1 = Math.sqrt(0.5); const x2 = Math.sqrt(1.5);
    inner += rect(P(x1, 1.5)[0], P(0, 1.5)[1], (x2 - x1) * sx, 1 * sy, "fg-fill-b", 0);
    inner += line(...P(0, 1.5), ...P(x2, 1.5), "fg-b", true) + line(...P(0, 0.5), ...P(x1, 0.5), "fg-b", true) + line(...P(x1, 0), ...P(x1, 0.5), "fg-b", true) + line(...P(x2, 0), ...P(x2, 1.5), "fg-b", true);
    inner += circle(...P(1, 1), 4, "fg-solid-a") + text(P(1, 0)[0], oy + 14, "1", label("fg-tm", "middle", 10));
    inner += text(P(1.1, 1.5)[0] + 20, P(0, 1.5)[1] - 4, "1.5", label("fg-tb", "start", 10)) + text(P(0, 0.5)[0] - 4, P(0, 0.5)[1] + 4, "0.5", label("fg-tb", "end", 10));
    inner += text(P(0.5, 0)[0], oy + 14, "x in (0.707, 1.225)", label("fg-tb", "middle", 9));
    inner += text(380, 56, "challenge: |f(x) - 1| < 0.5", label("fg-t", "middle", 11)) + text(380, 80, "answer: |x - 1| < delta", label("fg-t", "middle", 11)) + text(380, 104, "delta = 1/6 is enough", label("fg-tc", "middle", 12)) + text(380, 126, "(best is 0.2247)", label("fg-tm", "middle", 10));
    return FG.svg(inner, "The parabola y equals x squared with the point 1 comma 1, a horizontal output band from 0.5 to 1.5, and the corresponding input window from the square root of 0.5 to the square root of 1.5, about 0.707 to 1.225; any delta up to 0.2247 keeps x within the window, and 1 over 6 is a safe choice", { w: 480, h: 176 });
  })();
  const notUniform = (() => {
    const ox = 30; const oy = 150; const sx = 52; const sy = 5.2;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "x^2 is not uniformly continuous: the same step gives bigger gaps", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 290, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 126, "fg-axis");
    inner += FG.path(curve((x) => x * x, 0, 4.6, P), "fg-a");
    [[1.5, 2.0], [3.0, 3.5], [4.0, 4.5]].forEach(([a, b], i) => {
      const gap = b * b - a * a;
      inner += line(...P(a, a * a), ...P(b, a * a), "fg-b") + line(...P(b, a * a), ...P(b, b * b), "fg-b") + circle(...P(a, a * a), 2.5, "fg-solid-b") + circle(...P(b, b * b), 2.5, "fg-solid-b");
      inner += text(P(b, b * b)[0] + 8, (P(b, b * b)[1] + P(b, a * a)[1]) / 2 + 3, `gap ${gap.toFixed(2)}`, label("fg-tb", "start", 9));
    });
    inner += text(400, 54, "same step 0.5 in x,", label("fg-t", "middle", 11)) + text(400, 72, "bigger gap in y each time", label("fg-t", "middle", 11)) + text(400, 100, "x_n = n, y_n = n + 1/n:", label("fg-tb", "middle", 10)) + text(400, 116, "x gap 1/n goes to 0", label("fg-tb", "middle", 10)) + text(400, 132, "y gap 2 + 1/n^2 stays > 2", label("fg-tb", "middle", 10));
    return FG.svg(inner, "The parabola y equals x squared with three pairs of points separated by the same horizontal step, whose vertical gaps grow larger as x increases; the sequences x sub n equal to n and y sub n equal to n plus 1 over n are closer and closer horizontally but their images differ by more than 2, so a single delta cannot work for all x and x squared is not uniformly continuous on the real line", { w: 480, h: 176 });
  })();
  FIGURES["continuity-epsilon-delta-proofs-uniform-continuity-ivt-evt-compactness"] = [
    { section: "Key ideas", caption: "The challenger fixes the output band; you answer with an input window around a.", svg: epsilonDelta },
    { section: "Worked examples", caption: "Steeper and steeper slopes mean no single delta works on the whole line.", svg: notUniform },
  ];

  // ---- Riemann integral: lower and upper sums; the Dirichlet function. ----
  const darbouxBars = (() => {
    const ox = 40; const oy = 150; const sx = 150; const sy = 100; const n = 4;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "f(x) = x on [0, 1], n = 4: lower sum 0.375, upper sum 0.625", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 170, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 114, "fg-axis");
    for (let i = 0; i < n; i++) {
      const lo = i / n; const hi = (i + 1) / n;
      inner += rect(P(lo, hi)[0], P(0, hi)[1], sx / n, hi * sy, "fg-fill-b", 0) + rect(P(lo, lo)[0], P(0, lo)[1], sx / n, lo * sy, "fg-fill-a", 0);
      inner += rect(P(lo, hi)[0], P(0, hi)[1], sx / n, hi * sy, "fg-b", 0);
    }
    inner += line(...P(0, 0), ...P(1, 1), "fg-ink");
    inner += text(300, 56, "blue: lower sum L", label("fg-ta", "middle", 12)) + text(300, 78, "orange: upper sum U", label("fg-tb", "middle", 12)) + text(300, 104, "U - L = 1/n", label("fg-t", "middle", 13)) + text(300, 126, "squeezed onto 1/2", label("fg-tc", "middle", 13));
    return FG.svg(inner, "The line y equals x on the interval 0 to 1 with four rectangles under the curve forming the lower sum 0.375 and four taller rectangles over it forming the upper sum 0.625; the gap between them is 1 over n and shrinks as the partition is refined, squeezing the integral onto one half", { w: 480, h: 176 });
  })();
  const dirichletPlot = (() => {
    const ox = 50; const oy = 140; const w = 260; const hgt = 90;
    let inner = text(240, 14, "the Dirichlet function: 1 on rationals, 0 on irrationals", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + w + 10, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - hgt - 22, "fg-axis");
    for (let i = 0; i < 70; i++) { const x = ox + 6 + i * ((w - 10) / 70); inner += circle(x, oy - hgt, 1.6, "fg-solid-b"); }
    for (let i = 0; i < 140; i++) { const x = ox + 4 + i * ((w - 8) / 140); inner += circle(x, oy, 1.2, "fg-solid-a"); }
    inner += text(ox - 8, oy - hgt + 4, "1", label("fg-tb", "end", 11)) + text(ox - 8, oy + 4, "0", label("fg-ta", "end", 11));
    inner += text(ox + w / 2, oy - hgt - 8, "rationals: value 1", label("fg-tb", "middle", 10)) + text(ox + w / 2, oy + 16, "irrationals: value 0", label("fg-ta", "middle", 10));
    inner += text(412, 56, "every interval holds both", label("fg-t", "middle", 11)) + text(412, 78, "m_i = 0 and M_i = 1", label("fg-t", "middle", 11)) + text(412, 102, "L = 0 for every P", label("fg-ta", "middle", 12)) + text(412, 122, "U = 1 for every P", label("fg-tb", "middle", 12)) + text(412, 146, "not Riemann integrable", label("fg-tc", "middle", 11));
    return FG.svg(inner, "Two horizontal rows of dots: the rationals at height 1 and the irrationals at height 0, interleaved densely along the interval; every subinterval contains both, so each lower sum is 0 and each upper sum is 1, and the Dirichlet function is not Riemann integrable", { w: 480, h: 176 });
  })();
  FIGURES["riemann-integral-darboux-sums-integrability-criterion-fundamental-theorem"] = [
    { section: "Key ideas", caption: "Lower rectangles sit under the graph and upper rectangles over it, and the gap between the two sums is the error.", svg: darbouxBars },
    { section: "Worked examples", caption: "When every interval contains both values, the lower and upper sums can never meet.", svg: dirichletPlot },
  ];
})();
