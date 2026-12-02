// Built-in topics (Mathematics, graduate, Real analysis and measure theory, part 1): Lebesgue integration;
// convergence theorems; Lp spaces.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "lebesgue-integration-simple-functions-layer-cake-integrable-functions-comparison-with-riemann-and-improper-integrals",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Lebesgue Integration: Simple Functions, the Layer-Cake Formula, Integrable Functions and Comparison with Riemann",
      keywords: ["integral of a measurable function via simple functions", "layer cake formula integral of f equals integral of measure of f greater than t", "dirichlet function lebesgue integral zero", "lebesgue versus riemann integral", "sin x over x improper riemann but not lebesgue integrable", "markov inequality chebyshev for integrals", "integral with respect to counting measure is a sum", "almost everywhere equality and integrals", "positive and negative parts of a function", "lebesgue integrable functions l1", "horizontal slicing versus vertical slicing", "simple function approximation from below"],
      intro: [
        "The Riemann integral chops the **domain** into small intervals and adds up the areas of thin vertical rectangles. The **Lebesgue integral** chops the **range** instead: for each height $y$, it asks how much of the domain has $f$ near $y$, and adds up the **measure** of those sets times $y$. This small change of viewpoint lets it integrate far more functions, such as the indicator of the rationals, and it behaves far better under limits.",
        "The construction has three stages. First integrate **simple functions** (finitely many values), where the answer is a finite sum $\\sum a_i\\mu(A_i)$. Then integrate a nonnegative measurable $f$ as the **supremum** of the integrals of simple functions below it. Finally integrate a general $f=f^+-f^-$ when both parts have finite integral. All of this works on any measure space $(X,\\mathcal A,\\mu)$, not only on the real line.",
        "This guide builds the integral from simple functions, proves its basic properties, derives the layer-cake formula, compares with Riemann and improper integrals, and gives the basic inequalities used throughout analysis.",
      ],
      key: [
        "**Simple functions.** A simple function is $s=\\sum_{i=1}^na_i\\mathbf 1_{A_i}$ with measurable $A_i$. Its integral is $\\int s\\,d\\mu=\\sum a_i\\mu(A_i)$ (with $0\\cdot\\infty=0$). Example: $s=3\\cdot\\mathbf 1_{[0,2]}+5\\cdot\\mathbf 1_{[1,4]}$ on $\\mathbb R$ has the distinct-value form $3$ on $[0,1)$, $8$ on $[1,2]$, $5$ on $(2,4]$, with integral $3\\cdot1+8\\cdot1+5\\cdot2=21=3\\cdot2+5\\cdot3$.",
        "**Nonnegative functions.** For measurable $f\\ge0$: $\\int f\\,d\\mu=\\sup\\{\\int s\\,d\\mu:\\ 0\\le s\\le f,\\ s\\text{ simple}\\}$, possibly $+\\infty$. Every such $f$ is the increasing limit of simple functions $s_n=\\min(n,\\ 2^{-n}\\lfloor2^nf\\rfloor)$.",
        "**General functions.** Write $f=f^+-f^-$ with $f^\\pm=\\max(\\pm f,0)$. If $\\int|f|\\,d\\mu<\\infty$ then $f$ is **integrable** ($f\\in L^1$) and $\\int f=\\int f^+-\\int f^-$. The integral is linear, monotone, and satisfies $|\\int f|\\le\\int|f|$.",
        "**Sets of measure zero do not matter.** If $f=g$ almost everywhere then $\\int f=\\int g$. The Dirichlet function $\\mathbf 1_{\\mathbb Q\\cap[0,1]}$ is not Riemann integrable (every upper sum is $1$, every lower sum $0$) but is Lebesgue integrable with integral $0$, since $\\mathbb Q$ is countable and has measure $0$.",
        "**Layer-cake formula.** For measurable $f\\ge0$: $\\int f\\,d\\mu=\\int_0^\\infty\\mu(\\{f>t\\})\\,dt$. For $f(x)=x^2$ on $[0,1]$: $\\mu(\\{f>t\\})=1-\\sqrt t$, and $\\int_0^1(1-\\sqrt t)\\,dt=1-\\frac23=\\frac13$. For $f=x^{-1/2}$ on $(0,1]$: $\\mu(\\{f>t\\})=\\min(1,t^{-2})$ and the integral is $1+\\int_1^\\infty t^{-2}dt=2$.",
        "**Markov's inequality.** For $f\\ge0$ and $a>0$: $\\mu(\\{f\\ge a\\})\\le\\frac1a\\int f\\,d\\mu$, since $a\\mathbf 1_{\\{f\\ge a\\}}\\le f$. It is the engine behind Chebyshev's inequality and many convergence arguments.",
        "**Counting measure.** On $\\mathbb N$ with counting measure, $\\int f\\,d\\mu=\\sum_nf(n)$. So series are special cases of integrals, and theorems about integrals (such as dominated convergence) also apply to series.",
        "**Comparison with Riemann.** If $f$ is Riemann integrable on $[a,b]$ it is Lebesgue integrable with the same integral; the converse fails (Dirichlet). A function is Riemann integrable iff it is bounded and continuous almost everywhere (Lebesgue's criterion).",
        "**Improper integrals.** The Lebesgue integral needs $\\int|f|<\\infty$, so it is strictly stronger than an improper Riemann integral: $\\int_0^\\infty\\frac{\\sin x}x\\,dx=\\frac\\pi2$ exists as an improper Riemann integral, but $\\int_0^\\infty\\left|\\frac{\\sin x}x\\right|dx=\\infty$, so $\\frac{\\sin x}x\\notin L^1(0,\\infty)$.",
      ],
      theory: [
        "**Well-definedness for simple functions.** The sum $\\sum a_i\\mu(A_i)$ does not depend on how $s$ is written: refine to a common partition into disjoint sets, and finite additivity of $\\mu$ shows both expressions equal the refined sum. Linearity and monotonicity follow.",
        "**Linearity for nonnegative functions.** This needs the monotone convergence theorem (next guide): approximate $f,g$ by increasing sequences of simple functions $s_n,t_n$; then $s_n+t_n\\uparrow f+g$ and $\\int(s_n+t_n)=\\int s_n+\\int t_n$ passes to the limit.",
        "**Vanishing integral.** If $f\\ge0$ and $\\int f\\,d\\mu=0$ then $f=0$ almost everywhere: otherwise $\\mu(\\{f>1/n\\})>0$ for some $n$ and Markov-style reasoning gives $\\int f\\ge\\frac1n\\mu(\\{f>1/n\\})>0$. Conversely changing $f$ on a null set changes neither side.",
        "**Why the layer-cake formula holds.** Write $f(x)=\\int_0^\\infty\\mathbf 1_{\\{t<f(x)\\}}\\,dt$ and interchange the two integrals (Tonelli's theorem). It also gives $\\int f^p\\,d\\mu=p\\int_0^\\infty t^{p-1}\\mu(\\{f>t\\})\\,dt$, the formula behind moment bounds in probability.",
        "**Change of variables and pushforward.** If $T:X\\to Y$ is measurable and $\\nu=\\mu\\circ T^{-1}$ then $\\int g\\,d\\nu=\\int g\\circ T\\,d\\mu$. With $X$ a probability space and $T=$ random variable $X$, this is the law of the unconscious statistician: $\\mathbb E[g(X)]=\\int g\\,dP_X$.",
      ],
      proofs: [
        "**A simple function integral.** $s=3\\cdot\\mathbf 1_{[0,2]}+5\\cdot\\mathbf 1_{[1,4]}$ has values $3$ on $[0,1)$ ($\\mu=1$), $3+5=8$ on $[1,2]$ ($\\mu=1$), $5$ on $(2,4]$ ($\\mu=2$): $3+8+10=21$. Linearity gives the same: $3\\cdot2+5\\cdot3=21$ ✓.",
        "**The Dirichlet function.** $D=\\mathbf 1_{\\mathbb Q\\cap[0,1]}$. Every subinterval contains rationals and irrationals, so every Riemann upper sum is $1$ and lower sum is $0$: not Riemann integrable. As a simple function with $A=\\mathbb Q\\cap[0,1]$: $\\int D=1\\cdot\\mu(A)=0$ since a countable set has measure zero.",
        "**Layer cake for $x^2$.** $\\{x^2>t\\}=(\\sqrt t,1]$ for $0\\le t<1$, of measure $1-\\sqrt t$, and empty for $t\\ge1$. $\\int_0^1(1-t^{1/2})dt=1-\\frac23=\\frac13=\\int_0^1x^2dx$ ✓.",
        "**$x^{-1/2}$.** $\\{x^{-1/2}>t\\}=(0,t^{-2})\\cap(0,1]$, measure $1$ for $t\\le1$ and $t^{-2}$ for $t>1$. $\\int_0^\\infty\\min(1,t^{-2})dt=1+1=2$, matching $\\int_0^1x^{-1/2}dx=2$. A function can be unbounded and still integrable.",
        "**$\\sin x/x$ is not Lebesgue integrable.** On $[k\\pi,(k+1)\\pi]$, $\\int|\\sin x|/x\\,dx\\ge\\frac2{(k+1)\\pi}$, and the harmonic series diverges, so $\\int_0^\\infty|\\sin x/x|=\\infty$ (numerically it grows like $\\frac2\\pi\\ln R$). But the improper Riemann integral $\\lim_{R\\to\\infty}\\int_0^R\\frac{\\sin x}xdx=\\frac\\pi2$ exists thanks to cancellation.",
        "**Markov.** For $f(x)=x$ on $[0,1]$ and $a=\\frac12$: $\\mu(\\{x\\ge\\frac12\\})=\\frac12\\le\\frac1{1/2}\\cdot\\frac12=1$. For $a=1$: $\\mu(\\{x\\ge1\\})=0\\le\\frac12$. The inequality is true but not sharp here.",
      ],
      example: [
        "**Probability.** $\\mathbb E[X]=\\int X\\,dP$ is a Lebesgue integral, and the layer-cake formula gives $\\mathbb E[X]=\\int_0^\\infty P(X>t)\\,dt$ for $X\\ge0$: for an exponential variable $P(X>t)=e^{-t}$ and $\\mathbb E[X]=1$.",
        "**Series as integrals.** $\\sum_na_n$ is $\\int a\\,d(\\text{counting measure})$; absolute convergence is exactly membership in $L^1(\\mathbb N)$, and rearrangement theorems become consequences of the Lebesgue integral.",
        "**Fourier analysis.** Fourier coefficients $\\hat f(n)=\\frac1{2\\pi}\\int f(x)e^{-inx}dx$ are defined for all $f\\in L^1$, a far larger class than Riemann integrable functions.",
      ],
      mistakes: [
        "Saying the Lebesgue integral 'extends' the improper Riemann integral. It does not: $\\frac{\\sin x}x$ is improperly Riemann integrable but not Lebesgue integrable.",
        "Forgetting measurability. The integral is defined only for measurable functions (every function you meet in practice is, but the definition requires it).",
        "Ignoring the convention $0\\cdot\\infty=0$, which makes $\\int0\\,d\\mu=0$ even over an infinite measure space.",
        "Treating $\\int f=0$ as $f=0$. For $f\\ge0$ it gives $f=0$ almost everywhere, and for signed $f$ it gives nothing.",
        "Believing that integrable functions must be bounded or decay. $x^{-1/2}$ on $(0,1]$ is unbounded; there are integrable functions unbounded on every interval.",
      ],
      formulas: [
        "$\\int\\sum a_i\\mathbf 1_{A_i}\\,d\\mu=\\sum a_i\\mu(A_i)$",
        "$\\int f\\,d\\mu=\\sup\\{\\int s:\\ 0\\le s\\le f\\}$ for $f\\ge0$; $\\int f=\\int f^+-\\int f^-$",
        "$\\int f\\,d\\mu=\\int_0^\\infty\\mu(\\{f>t\\})\\,dt$; $\\int f^p=p\\int_0^\\infty t^{p-1}\\mu(\\{f>t\\})dt$",
        "$\\mu(\\{f\\ge a\\})\\le\\frac1a\\int f$ (Markov)",
        "$f\\ge0$, $\\int f=0\\iff f=0$ a.e.",
      ],
      deep: {
        intro: [
          "**Riemann-Stieltjes and Lebesgue-Stieltjes.** Integrating against a nondecreasing right-continuous $F$ means integrating against the measure $\\mu_F((a,b])=F(b)-F(a)$. With $F$ a step function this gives sums, with $F$ smooth it gives $\\int f(x)F'(x)\\,dx$, and with the Cantor function it gives integration against a singular measure.",
          "**Bochner integral.** Lebesgue integration extends to functions with values in a Banach space by approximating with simple functions; $f$ is Bochner integrable iff it is measurable (essentially separably valued) and $\\int\\|f\\|<\\infty$.",
          "**Fundamental theorem of calculus, Lebesgue form.** $F(x)=\\int_a^xf$ for some $f\\in L^1$ iff $F$ is absolutely continuous, and then $F'=f$ almost everywhere (Lebesgue differentiation theorem).",
        ],
        key: [
          "**Lebesgue-Stieltjes integrals** unify sums, densities and singular parts.",
          "**Bochner integral** handles Banach-space-valued functions.",
          "**Lebesgue's FTC:** absolutely continuous functions are integrals of their derivatives.",
        ],
        example: [
          "**Step function.** For $F=\\mathbf 1_{[0,\\infty)}$, $\\int f\\,dF=f(0)$.",
          "**Cantor measure.** Integrating against the Cantor function gives mass $1$ on a set of Lebesgue measure $0$.",
          "**Failure of FTC.** The Cantor function is continuous with $F'=0$ a.e. but $F(1)-F(0)=1$, so it is not absolutely continuous.",
        ],
        mistakes: [
          "Assuming every continuous increasing function is the integral of its derivative.",
          "Forgetting that Stieltjes measures can charge single points.",
          "Applying Bochner integration without separability.",
        ],
        formulas: [
          "$\\mu_F((a,b])=F(b)-F(a)$",
          "$F$ absolutely continuous $\\iff F(x)=F(a)+\\int_a^xF'$",
          "Bochner: $\\int\\|f\\|<\\infty$",
        ],
      },
      quiz: [
        mc("Basics", "The Lebesgue integral of a nonnegative measurable function is defined as", "the supremum of integrals of simple functions below it", ["a limit of Riemann sums", "the area under the graph computed by antiderivatives", "an infinite sum of its values"], "Slicing the range."),
        mc("Basics", "The Lebesgue integral of $\\mathbf 1_{\\mathbb Q\\cap[0,1]}$ is", "$0$", ["$1$", "$\\frac12$", "undefined"], "$\\mathbb Q$ has measure zero."),
        mc("Key ideas", "A function $f$ is Lebesgue integrable when", "$\\int|f|\\,d\\mu<\\infty$", ["$\\int f$ converges as an improper integral", "$f$ is continuous", "$f$ is bounded"], "Both parts must be finite."),
        mc("Key ideas", "The layer-cake formula expresses $\\int f\\,d\\mu$ as", "$\\int_0^\\infty\\mu(\\{f>t\\})\\,dt$", ["$\\int_0^\\infty f(t)\\,dt$", "$\\sum f(n)$", "$\\sup f\\cdot\\mu(X)$"], "Slicing horizontally."),
        mc("Worked examples", "For $f(x)=x^2$ on $[0,1]$, the layer-cake integral $\\int_0^1(1-\\sqrt t)\\,dt$ equals", "$\\frac13$", ["$\\frac12$", "$\\frac23$", "$1$"], "$1-\\frac23$."),
        mc("Worked examples", "$\\int_0^1x^{-1/2}\\,dx$ equals", "$2$", ["$1$", "$\\infty$", "$\\frac12$"], "Unbounded but integrable."),
        mc("Worked examples", "The simple function $3\\cdot\\mathbf 1_{[0,2]}+5\\cdot\\mathbf 1_{[1,4]}$ has integral", "$21$", ["$15$", "$8$", "$31$"], "$3\\cdot2+5\\cdot3$."),
        mc("Theory and proofs", "If $f\\ge0$ and $\\int f\\,d\\mu=0$ then", "$f=0$ almost everywhere", ["$f=0$ everywhere", "$f$ is constant", "$\\mu(X)=0$"], "Markov's inequality."),
        mc("Theory and proofs", "Markov's inequality says $\\mu(\\{f\\ge a\\})\\le$", "$\\frac1a\\int f\\,d\\mu$", ["$a\\int f\\,d\\mu$", "$\\int f^2$", "$\\frac1{a^2}$"], "From $a\\mathbf 1_{\\{f\\ge a\\}}\\le f$."),
        mc("Theory and proofs", "The layer-cake formula is proved by", "swapping integrals with Tonelli's theorem", ["differentiating under the integral", "induction on $n$", "the mean value theorem"], "$f(x)=\\int_0^\\infty\\mathbf 1_{\\{t<f(x)\\}}dt$.", true),
        mc("Common mistakes", "$\\frac{\\sin x}x$ on $(0,\\infty)$ is", "improperly Riemann integrable but not Lebesgue integrable", ["Lebesgue integrable", "neither", "not improperly integrable"], "$\\int|\\sin x/x|=\\infty$."),
        mc("Common mistakes", "On $\\mathbb N$ with counting measure, $\\int f\\,d\\mu$ equals", "$\\sum f(n)$", ["$\\sup f$", "$f(1)$", "$\\prod f(n)$"], "Series are integrals."),
        mc("Common mistakes", "A function that is Riemann integrable on $[a,b]$ is", "also Lebesgue integrable with the same integral", ["never Lebesgue integrable", "integrable only if continuous", "integrable with a different value"], "The converse is false.", true),
        mc("Quick reference", "A function is Riemann integrable iff it is bounded and", "continuous almost everywhere", ["monotone", "differentiable", "continuous everywhere"], "Lebesgue's criterion."),
        mc("Quick reference", "For $X\\ge0$, the expectation $\\mathbb E[X]$ equals", "$\\int_0^\\infty P(X>t)\\,dt$", ["$\\int_0^\\infty tP(X>t)\\,dt$", "$P(X>0)$", "$\\sup X$"], "Layer cake."),
      ],
    },
    {
      id: "convergence-theorems-monotone-fatou-dominated-modes-of-convergence-egorov-and-convergence-in-measure",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Convergence Theorems: Monotone Convergence, Fatou, Dominated Convergence, Modes of Convergence and Egorov",
      keywords: ["monotone convergence theorem proof via simple functions", "fatou lemma strict inequality example", "dominated convergence theorem worked limit", "interchanging a limit and an integral", "moving bump n times indicator of 0 1 over n", "convergence in measure versus almost everywhere", "typewriter sequence of indicator functions", "egorov theorem uniform convergence off a small set", "integral of a series by monotone convergence", "integral of negative log over one minus x", "scheffe lemma and l1 convergence", "uniform integrability and vitali convergence"],
      intro: [
        "Why bother with the Lebesgue integral? Because it lets you **swap a limit and an integral** under simple, checkable hypotheses. For Riemann integrals, $\\lim\\int f_n=\\int\\lim f_n$ essentially needs **uniform** convergence. For Lebesgue integrals there are three powerful tools: the **monotone convergence theorem** (for increasing sequences of nonnegative functions), **Fatou's lemma** (an inequality that always holds), and the **dominated convergence theorem** (for sequences bounded by one integrable function).",
        "Equally important are the **counterexamples** that show what can go wrong: a function whose mass concentrates into a spike of area $1$ that shrinks to a point, or a bump that runs off to infinity. These explain why each hypothesis is needed. There are also several **modes of convergence** (pointwise a.e., in $L^1$, in measure, uniform) with a precise web of implications.",
        "This guide states and proves the three main theorems, shows how to use them to compute limits and sums, catalogs the counterexamples, and explains the relationships among the modes of convergence.",
      ],
      key: [
        "**Monotone convergence (MCT).** If $0\\le f_1\\le f_2\\le\\cdots$ and $f_n\\to f$ pointwise, then $\\int f_n\\to\\int f$ (the value may be $\\infty$). No domination is needed; monotonicity replaces it.",
        "**Fatou's lemma.** For any measurable $f_n\\ge0$: $\\int\\liminf f_n\\,d\\mu\\le\\liminf\\int f_n\\,d\\mu$. Mass can be lost in the limit but never gained.",
        "**Dominated convergence (DCT).** If $f_n\\to f$ a.e. and $|f_n|\\le g$ with $g\\in L^1$, then $f\\in L^1$, $\\int|f_n-f|\\to0$ and in particular $\\int f_n\\to\\int f$.",
        "**Series.** If $f_n\\ge0$ then $\\int\\sum f_n=\\sum\\int f_n$ (MCT applied to partial sums). Example: $\\int_0^1\\frac{-\\ln x}{1-x}dx=\\sum_{n\\ge0}\\int_0^1x^n(-\\ln x)\\,dx=\\sum_{n\\ge0}\\frac1{(n+1)^2}=\\frac{\\pi^2}6$.",
        "**A DCT limit.** $\\lim_{n\\to\\infty}\\int_0^n\\left(1-\\frac xn\\right)^ne^{x/2}dx$. Since $\\left(1-\\frac xn\\right)^n\\mathbf 1_{[0,n]}\\le e^{-x}$ and $e^{-x}e^{x/2}=e^{-x/2}\\in L^1$, DCT gives $\\int_0^\\infty e^{-x}e^{x/2}dx=2$. Numerically the integrals are $1.26,\\ 1.86,\\ 1.98$ for $n=5,50,500$.",
        "**The moving spike.** $f_n=n\\,\\mathbf 1_{(0,1/n)}$ on $[0,1]$: $f_n\\to0$ pointwise but $\\int f_n=1$ for every $n$. So $\\int\\lim f_n=0<1=\\lim\\int f_n$: Fatou's inequality can be strict, and there is no integrable dominating function (the best bound is $\\sim1/x$, not integrable).",
        "**The escaping bump.** $f_n=\\mathbf 1_{[n,n+1]}\\to0$ pointwise with $\\int f_n=1$: the mass runs off to infinity. Again no dominating $g\\in L^1$.",
        "**Modes of convergence.** Uniform $\\Rightarrow$ pointwise. On a finite measure space, a.e. $\\Rightarrow$ in measure; $L^1\\Rightarrow$ in measure. In measure $\\Rightarrow$ a subsequence converges a.e. The converses fail: the **typewriter sequence** (indicators of $[0,1],[0,\\frac12],[\\frac12,1],[0,\\frac13],\\ldots$) tends to $0$ in $L^1$ and in measure but converges at no point.",
        "**Egorov's theorem.** On a finite measure space, if $f_n\\to f$ a.e. then for every $\\varepsilon>0$ there is a set $E$ with $\\mu(E)<\\varepsilon$ such that $f_n\\to f$ **uniformly** on $E^c$. Pointwise convergence is 'almost uniform'. For $f_n(x)=x^n$ on $[0,1]$, convergence is uniform on $[0,1-\\delta]$ after removing a set of measure $\\delta$.",
      ],
      theory: [
        "**Proof of MCT.** Since $f_n\\le f$, $\\lim\\int f_n\\le\\int f$. For the reverse take a simple $0\\le s\\le f$ and $c<1$; let $E_n=\\{f_n\\ge cs\\}$. These sets increase to $X$, so $\\int f_n\\ge c\\int_{E_n}s=c\\sum a_i\\mu(A_i\\cap E_n)\\to c\\int s$ by continuity of measure from below. Let $c\\uparrow1$ and take the supremum over $s$.",
        "**Proof of Fatou from MCT.** Let $g_k=\\inf_{n\\ge k}f_n\\uparrow\\liminf f_n$. Then $\\int\\liminf f_n=\\lim\\int g_k$ by MCT, and $\\int g_k\\le\\int f_n$ for all $n\\ge k$, so $\\int g_k\\le\\inf_{n\\ge k}\\int f_n$. Taking $k\\to\\infty$ gives the lemma.",
        "**Proof of DCT from Fatou.** Apply Fatou to $g+f_n\\ge0$ and to $g-f_n\\ge0$: $\\int g+\\int f\\le\\liminf\\int(g+f_n)$ gives $\\int f\\le\\liminf\\int f_n$, and the second gives $-\\int f\\le-\\limsup\\int f_n$. So $\\limsup\\int f_n\\le\\int f\\le\\liminf\\int f_n$. For the $L^1$ statement apply this to $|f_n-f|\\le2g$, which tends to $0$.",
        "**In measure and subsequences.** If $f_n\\to f$ in measure choose $n_k$ with $\\mu(|f_{n_k}-f|>2^{-k})<2^{-k}$; by Borel-Cantelli $f_{n_k}\\to f$ a.e. This is why almost-everywhere arguments often start with 'pass to a subsequence'.",
        "**Uniform integrability and Vitali.** On a finite measure space $f_n\\to f$ in $L^1$ iff $f_n\\to f$ in measure and $\\{f_n\\}$ is uniformly integrable (no mass escapes into small sets). This is the exact converse of DCT and is what is used in probability (Vitali convergence theorem, and Scheffe's lemma for densities).",
      ],
      proofs: [
        "**Basel by MCT.** $\\int_0^1x^n(-\\ln x)dx=\\frac1{(n+1)^2}$ by integration by parts. Since $\\frac{-\\ln x}{1-x}=\\sum_{n\\ge0}x^n(-\\ln x)$ with all terms nonnegative, MCT gives $\\sum\\frac1{(n+1)^2}=\\frac{\\pi^2}6\\approx1.6449$ (checked numerically: $1.64493$).",
        "**The DCT bound.** For $0\\le x\\le n$, $\\ln(1-x/n)\\le-x/n$, so $(1-x/n)^n\\le e^{-x}$. The pointwise limit is $e^{-x}$. Since $\\int_0^\\infty e^{-x/2}dx=2$, the limit of the integrals is $2$.",
        "**Fatou strict.** $f_n=n\\mathbf 1_{(0,1/n)}$ has $\\liminf f_n=0$ everywhere, so $\\int\\liminf f_n=0$, but $\\liminf\\int f_n=1$: $0<1$. The mass concentrates at $0$ and disappears from the pointwise limit.",
        "**Typewriter sequence.** Index the intervals by $k$ of lengths $1,\\frac12,\\frac12,\\frac13,\\frac13,\\frac13,\\ldots$. $\\|f_n\\|_1$ is the interval length, which tends to $0$, so $f_n\\to0$ in $L^1$ and in measure. But every $x\\in[0,1]$ lies in an interval of each generation, so $f_n(x)=1$ infinitely often and $f_n(x)\\not\\to0$ anywhere. The subsequence of first intervals in each generation $\\mathbf 1_{[0,1/k]}$ converges to $0$ a.e.",
        "**Egorov for $x^n$.** On $[0,1)$, $x^n\\to0$. On $[0,1-\\delta]$, $\\sup x^n=(1-\\delta)^n\\to0$, so convergence is uniform off the set $(1-\\delta,1)$ of measure $\\delta$; it is not uniform on $[0,1)$.",
        "**Why DCT needs a dominator.** For $f_n=n\\mathbf 1_{(0,1/n)}$: if $|f_n|\\le g$ for all $n$ then $g(x)\\ge\\sup_nf_n(x)\\ge\\frac1{2x}$ roughly, and $\\int_0^1\\frac{dx}{2x}=\\infty$, so no integrable $g$ exists, consistent with the failure of the conclusion.",
      ],
      example: [
        "**Differentiation under the integral.** DCT justifies $\\frac d{dt}\\int f(x,t)\\,dx=\\int\\partial_tf\\,dx$ when $|\\partial_tf|\\le g(x)\\in L^1$: used to compute Fourier transforms, Gamma-function identities and moment generating functions.",
        "**Probability.** The theorems become $\\mathbb E[\\lim X_n]=\\lim\\mathbb E[X_n]$ under domination; the strong law, characteristic functions and martingale convergence all use them.",
        "**Termwise integration.** MCT justifies integrating series of nonnegative terms term by term, e.g. $\\int_0^\\infty\\frac{x}{e^x-1}dx=\\sum_{n\\ge1}\\int_0^\\infty xe^{-nx}dx=\\sum\\frac1{n^2}=\\frac{\\pi^2}6$.",
      ],
      mistakes: [
        "Applying DCT without exhibiting an integrable dominator; pointwise convergence and bounded integrals are not enough.",
        "Using MCT for a decreasing sequence. It needs increasing nonnegative functions; for decreasing ones the first function must be integrable.",
        "Thinking convergence in $L^1$ implies convergence almost everywhere. Only a subsequence converges a.e. (typewriter).",
        "Forgetting finite measure in Egorov: $f_n=\\mathbf 1_{[n,n+1]}$ on $\\mathbb R$ tends to $0$ pointwise but is not uniformly small off any set of finite measure.",
        "Believing Fatou's lemma holds with the inequality reversed.",
      ],
      formulas: [
        "MCT: $0\\le f_n\\uparrow f\\Rightarrow\\int f_n\\to\\int f$",
        "Fatou: $\\int\\liminf f_n\\le\\liminf\\int f_n$ ($f_n\\ge0$)",
        "DCT: $f_n\\to f$ a.e., $|f_n|\\le g\\in L^1\\Rightarrow\\int|f_n-f|\\to0$",
        "$\\int\\sum f_n=\\sum\\int f_n$ for $f_n\\ge0$",
        "Egorov: finite $\\mu$, $f_n\\to f$ a.e. $\\Rightarrow$ uniform off a set of measure $<\\varepsilon$",
      ],
      deep: {
        intro: [
          "**Weak convergence in $L^p$.** A sequence converges weakly if $\\int f_ng\\to\\int fg$ for all $g\\in L^q$. The spike $n\\mathbf 1_{(0,1/n)}$ converges weakly to $0$ in no $L^p$ with $p>1$ since $\\|f_n\\|_p\\to\\infty$ there, but the sequence $\\sin(nx)$ converges weakly to $0$ in $L^2$ without converging strongly (Riemann-Lebesgue).",
          "**Convergence of measures.** For finite measures one distinguishes setwise, weak (narrow) and total variation convergence; Scheffe's lemma says that for probability densities, a.e. convergence $f_n\\to f$ implies convergence in $L^1$.",
          "**Dominated convergence for nets and martingales.** DCT extends to conditional expectations and martingales, giving convergence of $\\mathbb E[X\\mid\\mathcal F_n]$ in $L^1$ under uniform integrability.",
        ],
        key: [
          "**Weak convergence** can lose mass or oscillate away without norm convergence.",
          "**Scheffe:** a.e. convergence of probability densities implies $L^1$ convergence.",
          "**Martingales** converge in $L^1$ under uniform integrability.",
        ],
        example: [
          "**Riemann-Lebesgue.** $\\int f(x)\\sin(nx)dx\\to0$ for $f\\in L^1$ though $\\sin(nx)\\not\\to0$.",
          "**Scheffe.** $N(0,1+\\frac1n)$ densities converge a.e. to $N(0,1)$ and therefore in total variation.",
          "**Martingale.** $X_n=\\mathbb E[X\\mid\\mathcal F_n]\\to X$ in $L^1$ for $X\\in L^1$.",
        ],
        mistakes: [
          "Confusing weak and strong convergence.",
          "Using Scheffe without densities summing to $1$.",
          "Expecting a.e. convergence of martingales to give $L^1$ convergence without uniform integrability.",
        ],
        formulas: [
          "weak: $\\int f_ng\\to\\int fg$ for $g\\in L^q$",
          "Scheffe: $f_n\\to f$ a.e., $\\int f_n=\\int f=1\\Rightarrow\\|f_n-f\\|_1\\to0$",
          "martingale: $\\mathbb E[X\\mid\\mathcal F_n]\\to X$ in $L^1$",
        ],
      },
      quiz: [
        mc("Basics", "The monotone convergence theorem applies to", "increasing sequences of nonnegative measurable functions", ["any sequence converging pointwise", "decreasing sequences only", "continuous functions only"], "Monotonicity replaces domination."),
        mc("Basics", "Dominated convergence needs", "$|f_n|\\le g$ for some integrable $g$", ["uniform convergence", "$f_n$ increasing", "$\\mu(X)=1$"], "One dominator for all $n$."),
        mc("Key ideas", "Fatou's lemma gives", "$\\int\\liminf f_n\\le\\liminf\\int f_n$", ["$\\int\\liminf f_n\\ge\\liminf\\int f_n$", "equality always", "$\\int\\limsup f_n=0$"], "Mass can be lost, not gained."),
        mc("Key ideas", "For $f_n=n\\mathbf 1_{(0,1/n)}$ on $[0,1]$, $\\int f_n$ is", "$1$ for every $n$", ["$\\to0$", "$n$", "$\\frac1n$"], "The spike has area $1$."),
        mc("Worked examples", "$\\int_0^1\\frac{-\\ln x}{1-x}\\,dx$ equals", "$\\frac{\\pi^2}6$", ["$1$", "$\\ln2$", "$\\frac\\pi4$"], "Expand $\\frac1{1-x}$ and use MCT."),
        mc("Worked examples", "$\\lim_n\\int_0^n(1-\\frac xn)^ne^{x/2}\\,dx$ equals", "$2$", ["$1$", "$\\infty$", "$0$"], "Dominated by $e^{-x/2}$."),
        mc("Worked examples", "In the spike example, $\\int\\lim f_n$ and $\\lim\\int f_n$ are", "$0$ and $1$", ["both $1$", "both $0$", "$1$ and $0$"], "Fatou strict."),
        mc("Theory and proofs", "Fatou's lemma is proved by applying MCT to", "$g_k=\\inf_{n\\ge k}f_n$", ["$f_n^2$", "$\\sum f_n$", "$f_n-f$"], "$g_k\\uparrow\\liminf f_n$."),
        mc("Theory and proofs", "DCT is derived from Fatou by applying it to", "$g+f_n$ and $g-f_n$", ["$f_n^2$", "$f_n/g$", "$\\sum f_n$"], "Both are nonnegative."),
        mc("Theory and proofs", "If $f_n\\to f$ in measure then", "some subsequence converges a.e.", ["the whole sequence converges a.e.", "$f_n\\to f$ uniformly", "$f_n\\to f$ in $L^1$"], "Borel-Cantelli.", true),
        mc("Common mistakes", "The typewriter sequence shows that convergence in $L^1$ does not imply", "almost everywhere convergence", ["convergence in measure", "boundedness", "integrability"], "It converges at no point."),
        mc("Common mistakes", "For a decreasing sequence of nonnegative functions, the monotone-type theorem needs", "$\\int f_1<\\infty$", ["nothing", "$f_n$ continuous", "$\\mu(X)=\\infty$"], "Otherwise $f_n=\\mathbf 1_{[n,\\infty)}$ is a counterexample.", true),
        mc("Common mistakes", "Egorov's theorem requires", "a finite measure space", ["continuity of $f_n$", "$f_n$ increasing", "$\\mu(X)=\\infty$"], "$\\mathbf 1_{[n,n+1]}$ fails on $\\mathbb R$."),
        mc("Quick reference", "For nonnegative $f_n$, $\\int\\sum f_n=$", "$\\sum\\int f_n$", ["$\\prod\\int f_n$", "$\\max\\int f_n$", "$\\int f_1$"], "MCT on partial sums."),
        mc("Quick reference", "Egorov says pointwise convergence is", "uniform off a set of arbitrarily small measure", ["uniform everywhere", "never uniform", "uniform only on null sets"], "'Almost uniform'."),
      ],
    },
    {
      id: "lp-spaces-holder-minkowski-completeness-inclusions-duality-and-density",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Lp Spaces: Holder and Minkowski Inequalities, Completeness, Inclusions, Duality and Density",
      keywords: ["holder inequality and minkowski inequality for lp norms", "riesz fischer theorem completeness of lp", "inclusions between lp spaces on finite measure", "x to the minus a is in lp iff", "dual of lp is lq", "density of simple and continuous functions in lp", "l2 is a hilbert space", "essential supremum and l infinity", "lp norm increasing in p on a probability space", "young inequality and cauchy schwarz for integrals", "interpolation of lp norms", "convergence in lp implies a subsequence converges almost everywhere"],
      intro: [
        "The $L^p$ spaces are the natural function spaces of analysis. For $1\\le p<\\infty$, $L^p(\\mu)$ consists of measurable functions with $\\|f\\|_p=\\left(\\int|f|^p\\,d\\mu\\right)^{1/p}<\\infty$, where functions equal almost everywhere are identified; $L^\\infty$ uses the essential supremum. Each $L^p$ is a **complete normed space** (Banach space), and $L^2$ is a **Hilbert space** with an inner product, the setting for Fourier series and quantum mechanics.",
        "Everything rests on two inequalities. **Hölder's inequality** $\\int|fg|\\le\\|f\\|_p\\|g\\|_q$ for conjugate exponents $\\frac1p+\\frac1q=1$ generalizes Cauchy-Schwarz, and **Minkowski's inequality** $\\|f+g\\|_p\\le\\|f\\|_p+\\|g\\|_p$ is the triangle inequality. The completeness theorem of Riesz and Fischer is what makes $L^p$ a good place to take limits and solve equations.",
        "This guide proves Hölder and Minkowski, shows when one $L^p$ sits inside another, proves completeness, identifies the dual space, and explains why simple and continuous functions are dense.",
      ],
      key: [
        "**Definition.** For $1\\le p<\\infty$: $\\|f\\|_p=\\left(\\int|f|^p\\,d\\mu\\right)^{1/p}$. For $p=\\infty$: $\\|f\\|_\\infty=\\operatorname{ess\\,sup}|f|=\\inf\\{M:|f|\\le M\\text{ a.e.}\\}$. $L^p$ is the set of classes of functions with finite norm.",
        "**Hölder's inequality.** If $\\frac1p+\\frac1q=1$ ($1\\le p,q\\le\\infty$) then $\\int|fg|\\,d\\mu\\le\\|f\\|_p\\|g\\|_q$. For $p=q=2$ it is Cauchy-Schwarz. Check: $f(x)=x$, $g=1$ on $[0,1]$: $\\int x=\\frac12\\le\\|x\\|_2\\cdot1=\\frac1{\\sqrt3}\\approx0.577$.",
        "**Minkowski's inequality.** $\\|f+g\\|_p\\le\\|f\\|_p+\\|g\\|_p$ for $p\\ge1$. For $f=x$, $g=x^2$ on $[0,1]$ and $p=2$: $\\|f+g\\|_2=\\sqrt{\\frac13+\\frac12+\\frac15}=1.0165\\le\\frac1{\\sqrt3}+\\frac1{\\sqrt5}=1.0246$. For $p<1$ the triangle inequality fails.",
        "**Completeness (Riesz-Fischer).** Every Cauchy sequence in $L^p$ converges in $L^p$. Hence $L^p$ is a Banach space. A convergent sequence has a subsequence converging almost everywhere.",
        "**Which power is integrable?** On $(0,1]$, $x^{-a}\\in L^p$ iff $ap<1$; on $[1,\\infty)$, $x^{-a}\\in L^p$ iff $ap>1$. So $x^{-1/2}\\in L^1(0,1)$ and $\\in L^p(0,1)$ for $p<2$ but not $p=2$ (log divergence).",
        "**Inclusions.** If $\\mu(X)<\\infty$ and $p<q$ then $L^q\\subset L^p$ and $\\|f\\|_p\\le\\mu(X)^{\\frac1p-\\frac1q}\\|f\\|_q$. For probability spaces $p\\mapsto\\|f\\|_p$ is increasing. For $\\ell^p$ (counting measure on $\\mathbb N$) the inclusion reverses: $\\ell^p\\subset\\ell^q$ for $p<q$. On $\\mathbb R$ with Lebesgue measure there is no inclusion at all.",
        "**Norm on $[0,1]$.** For $f(x)=x$: $\\|f\\|_p=(p+1)^{-1/p}$, giving $0.5,\\ 0.577,\\ 0.630,\\ \\ldots\\to1=\\|f\\|_\\infty$ as $p\\to\\infty$.",
        "**Duality.** For $1<p<\\infty$ (and $p=1$ on $\\sigma$-finite spaces), the dual of $L^p$ is $L^q$ with $\\frac1p+\\frac1q=1$: every bounded linear functional is $f\\mapsto\\int fg$ for a unique $g\\in L^q$. The dual of $L^\\infty$ is larger (finitely additive measures).",
        "**Density.** Simple functions are dense in $L^p$ ($p<\\infty$), and on $\\mathbb R^n$ so are continuous functions with compact support. This lets one prove statements for nice functions and extend by limits, and it shows $L^p(\\mathbb R^n)$ is separable for $p<\\infty$.",
      ],
      theory: [
        "**Proof of Hölder.** By Young's inequality $ab\\le\\frac{a^p}p+\\frac{b^q}q$ (concavity of the logarithm). If $\\|f\\|_p=\\|g\\|_q=1$, integrate $|f||g|\\le\\frac{|f|^p}p+\\frac{|g|^q}q$ to get $\\int|fg|\\le\\frac1p+\\frac1q=1$. Rescale for general norms.",
        "**Proof of Minkowski.** Write $|f+g|^p\\le|f||f+g|^{p-1}+|g||f+g|^{p-1}$ and apply Hölder to each term with exponents $p$ and $q=\\frac p{p-1}$: $\\int|f+g|^p\\le(\\|f\\|_p+\\|g\\|_p)\\|f+g\\|_p^{p-1}$. Divide by $\\|f+g\\|_p^{p-1}$.",
        "**Proof of completeness.** Let $(f_n)$ be Cauchy; pass to a subsequence with $\\|f_{n_{k+1}}-f_{n_k}\\|_p<2^{-k}$. Then $g=\\sum|f_{n_{k+1}}-f_{n_k}|$ has $\\|g\\|_p\\le1$ by Minkowski and MCT, so is finite a.e., hence $f_{n_k}$ converges a.e. to a limit $f$. By Fatou, $\\|f-f_{n_k}\\|_p\\le2^{1-k}$, so $f_{n_k}\\to f$ in $L^p$ and since the original sequence is Cauchy, $f_n\\to f$.",
        "**Why the inclusion fails on $\\mathbb R$.** Locally $L^q\\subset L^p$ for $p<q$ (integrability near a point is about local singularities), but at infinity the reverse happens (decay). $x^{-1/2}\\mathbf 1_{(0,1)}\\in L^1\\setminus L^2$, while $x^{-1}\\mathbf 1_{[1,\\infty)}\\in L^2\\setminus L^1$.",
        "**Riesz representation sketch.** Given a bounded functional $\\phi$ on $L^p$, define $\\nu(A)=\\phi(\\mathbf 1_A)$; it is a finite signed measure absolutely continuous with respect to $\\mu$, so the Radon-Nikodym theorem gives a density $g$ with $\\phi(f)=\\int fg$; boundedness forces $g\\in L^q$.",
      ],
      proofs: [
        "**Cauchy-Schwarz check.** $\\int_0^1x\\cdot1\\,dx=\\frac12$; $\\|x\\|_2=\\left(\\int_0^1x^2\\right)^{1/2}=\\frac1{\\sqrt3}=0.5774$; $\\|1\\|_2=1$. So $0.5\\le0.5774$ ✓.",
        "**Minkowski check.** $\\|x\\|_2=\\frac1{\\sqrt3}=0.5774$, $\\|x^2\\|_2=\\left(\\int x^4\\right)^{1/2}=\\frac1{\\sqrt5}=0.4472$, sum $1.0245$. $\\|x+x^2\\|_2^2=\\int(x^2+2x^3+x^4)=\\frac13+\\frac12+\\frac15=\\frac{31}{30}=1.0333$, so the norm is $1.0165\\le1.0245$ ✓.",
        "**Failure for $p=\\frac12$.** On $[0,1]$ with $f=\\mathbf 1_{[0,\\frac12]}$ and $g=\\mathbf 1_{[\\frac12,1]}$: $\\|f\\|_{1/2}=\\left(\\frac12\\right)^2=\\frac14$ and likewise for $g$, but $\\|f+g\\|_{1/2}=1^2=1>\\frac14+\\frac14$. So $\\|\\cdot\\|_p$ is not a norm for $p<1$.",
        "**Integrability thresholds.** $\\int_0^1x^{-ap}dx=\\frac1{1-ap}$ if $ap<1$ and $\\infty$ otherwise. For $a=\\frac12$, $p=2$: $\\int_0^1x^{-1}dx=\\infty$, so $x^{-1/2}\\notin L^2(0,1)$ but $\\in L^p$ for $p<2$ ($p=1$: $2$). On $[1,\\infty)$: $\\int_1^\\infty x^{-ap}dx=\\frac1{ap-1}$ for $ap>1$.",
        "**Norm growth.** $\\|x\\|_p=(1/(p+1))^{1/p}$: $p=1$: $0.5$; $p=2$: $0.577$; $p=4$: $(0.2)^{1/4}=0.669$; $p=10$: $(1/11)^{1/10}=0.787$; $p\\to\\infty$: $1=\\operatorname{ess\\,sup}x$.",
        "**Interpolation.** If $f\\in L^{p_0}\\cap L^{p_1}$ and $\\frac1p=\\frac\\theta{p_0}+\\frac{1-\\theta}{p_1}$ then $\\|f\\|_p\\le\\|f\\|_{p_0}^\\theta\\|f\\|_{p_1}^{1-\\theta}$ (Hölder again), so $\\log\\|f\\|_{1/s}$ is convex in $s$. Hence $L^{p_0}\\cap L^{p_1}\\subset L^p$ for $p$ in between.",
      ],
      example: [
        "**Fourier series.** $L^2[0,2\\pi]$ is a Hilbert space with orthonormal basis $e^{inx}/\\sqrt{2\\pi}$; Parseval's identity $\\|f\\|_2^2=\\sum|c_n|^2$ is Pythagoras in infinite dimensions.",
        "**PDE and variational problems.** Sobolev spaces are built from $L^p$ norms of functions and their derivatives; existence of solutions is proved by compactness and completeness in $L^p$.",
        "**Probability.** $L^2$ is the space of finite-variance random variables, with $\\operatorname{Cov}(X,Y)=\\langle X-\\mu_X,Y-\\mu_Y\\rangle$, and $L^1$, $L^2$ are where conditional expectation and martingale convergence live.",
      ],
      mistakes: [
        "Treating $L^p$ elements as genuine functions. They are equivalence classes modulo null sets; $\\|f\\|_p=0$ means $f=0$ a.e.",
        "Applying $L^q\\subset L^p$ ($p<q$) on infinite measure spaces. It needs finite measure; on $\\mathbb R$ neither $L^1\\subset L^2$ nor $L^2\\subset L^1$ holds.",
        "Forgetting that $\\|\\cdot\\|_p$ fails the triangle inequality for $p<1$.",
        "Using the wrong conjugate exponent: $q=\\frac p{p-1}$, not $\\frac1p$ (for $p=2$, $q=2$; for $p=1$, $q=\\infty$).",
        "Claiming the dual of $L^\\infty$ is $L^1$. It is strictly larger.",
      ],
      formulas: [
        "$\\|f\\|_p=\\left(\\int|f|^p\\right)^{1/p}$; $\\|f\\|_\\infty=\\operatorname{ess\\,sup}|f|$",
        "Hölder: $\\int|fg|\\le\\|f\\|_p\\|g\\|_q$, $\\frac1p+\\frac1q=1$",
        "Minkowski: $\\|f+g\\|_p\\le\\|f\\|_p+\\|g\\|_p$",
        "$\\mu(X)<\\infty$, $p<q$: $\\|f\\|_p\\le\\mu(X)^{\\frac1p-\\frac1q}\\|f\\|_q$",
        "$(L^p)^*=L^q$ for $1\\le p<\\infty$ ($\\sigma$-finite for $p=1$)",
      ],
      deep: {
        intro: [
          "**Uniform convexity and reflexivity.** For $1<p<\\infty$, $L^p$ is uniformly convex (Clarkson's inequalities) and therefore reflexive: $(L^p)^{\\ast\\ast}=L^p$. Hence bounded sequences have weakly convergent subsequences. $L^1$ and $L^\\infty$ are not reflexive.",
          "**Convolution and Young's inequality.** $\\|f*g\\|_r\\le\\|f\\|_p\\|g\\|_q$ when $\\frac1p+\\frac1q=1+\\frac1r$. Mollifiers $\\rho_\\varepsilon*f\\to f$ in $L^p$ show smooth functions are dense.",
          "**Riesz-Thorin interpolation.** A linear operator bounded on $L^{p_0}$ and $L^{p_1}$ is bounded on every $L^p$ in between, with norm at most $M_0^\\theta M_1^{1-\\theta}$; applied to the Fourier transform it yields the Hausdorff-Young inequality.",
        ],
        key: [
          "**Reflexivity** of $L^p$ for $1<p<\\infty$ gives weak compactness of bounded sets.",
          "**Young's inequality** controls convolutions; mollifiers give density of smooth functions.",
          "**Riesz-Thorin** interpolates operator bounds.",
        ],
        example: [
          "**Mollifier.** $\\rho_\\varepsilon*f\\to f$ in $L^p$ for $p<\\infty$, but not in $L^\\infty$ unless $f$ is uniformly continuous.",
          "**Hausdorff-Young.** The Fourier transform maps $L^p\\to L^q$ for $1\\le p\\le2$, $\\frac1p+\\frac1q=1$.",
          "**Non-reflexive.** The sequence $\\mathbf 1_{[0,1/n]}\\cdot n$ is bounded in $L^1$ with no weakly convergent subsequence.",
        ],
        mistakes: [
          "Expecting weak compactness of the unit ball of $L^1$.",
          "Mollifying in $L^\\infty$ and expecting norm convergence.",
          "Forgetting exponent relations in Young's inequality.",
        ],
        formulas: [
          "Young: $\\|f*g\\|_r\\le\\|f\\|_p\\|g\\|_q$, $\\frac1p+\\frac1q=1+\\frac1r$",
          "Riesz-Thorin: $M\\le M_0^\\theta M_1^{1-\\theta}$",
          "Hausdorff-Young: $\\|\\hat f\\|_q\\le\\|f\\|_p$ for $1\\le p\\le2$",
        ],
      },
      quiz: [
        mc("Basics", "The $L^p$ norm of $f$ is", "$\\left(\\int|f|^p\\,d\\mu\\right)^{1/p}$", ["$\\int|f|\\,d\\mu$", "$\\sup|f|$", "$\\int f^p$"], "Functions equal a.e. are identified."),
        mc("Basics", "Hölder's inequality for $p=q=2$ is", "the Cauchy-Schwarz inequality", ["the triangle inequality", "Jensen's inequality", "Markov's inequality"], "$\\int|fg|\\le\\|f\\|_2\\|g\\|_2$."),
        mc("Key ideas", "The conjugate exponent of $p=3$ is", "$q=\\frac32$", ["$q=3$", "$q=\\frac13$", "$q=2$"], "$\\frac13+\\frac23=1$."),
        mc("Key ideas", "On $(0,1]$, $x^{-1/2}$ belongs to $L^p$ exactly when", "$p<2$", ["$p\\le2$", "$p>2$", "all $p$"], "$\\int x^{-p/2}<\\infty$ iff $p<2$."),
        mc("Worked examples", "$\\|x\\|_2$ on $[0,1]$ equals", "$\\frac1{\\sqrt3}$", ["$\\frac13$", "$\\frac12$", "$1$"], "$\\left(\\int x^2\\right)^{1/2}$."),
        mc("Worked examples", "For $f=x$ on $[0,1]$, $\\|f\\|_p\\to$ ___ as $p\\to\\infty$", "$1$", ["$0$", "$\\frac12$", "$\\infty$"], "The essential supremum."),
        mc("Worked examples", "$\\|\\cdot\\|_{1/2}$ fails the triangle inequality for", "$\\mathbf 1_{[0,\\frac12]}$ and $\\mathbf 1_{[\\frac12,1]}$", ["$x$ and $x^2$", "constants", "no functions"], "$1>\\frac14+\\frac14$.", true),
        mc("Theory and proofs", "Minkowski's inequality is proved using", "Hölder's inequality", ["Fatou's lemma", "induction", "the mean value theorem"], "Split $|f+g|^p=|f+g||f+g|^{p-1}$."),
        mc("Theory and proofs", "The Riesz-Fischer theorem states that", "$L^p$ is complete", ["$L^p$ is finite-dimensional", "$L^p\\subset L^q$", "$L^p$ is a Hilbert space for all $p$"], "Cauchy sequences converge."),
        mc("Theory and proofs", "In the completeness proof, one passes to a subsequence with", "$\\|f_{n_{k+1}}-f_{n_k}\\|_p<2^{-k}$", ["$f_n$ increasing", "$f_n$ bounded", "$f_n$ continuous"], "So that $\\sum|f_{n_{k+1}}-f_{n_k}|\\in L^p$."),
        mc("Common mistakes", "On infinite measure spaces such as $\\mathbb R$,", "neither $L^1\\subset L^2$ nor $L^2\\subset L^1$", ["$L^2\\subset L^1$", "$L^1\\subset L^2$", "$L^p=L^q$"], "Local singularities versus decay.", true),
        mc("Common mistakes", "The dual of $L^\\infty$ is", "strictly larger than $L^1$", ["$L^1$", "$L^2$", "$\\{0\\}$"], "Finitely additive measures."),
        mc("Common mistakes", "A function with $\\|f\\|_p=0$ satisfies", "$f=0$ almost everywhere", ["$f=0$ everywhere", "$f$ constant", "$f\\in L^\\infty$ only"], "$L^p$ elements are classes."),
        mc("Quick reference", "For a probability space and $p<q$,", "$\\|f\\|_p\\le\\|f\\|_q$", ["$\\|f\\|_p\\ge\\|f\\|_q$", "$\\|f\\|_p=\\|f\\|_q$", "no relation"], "Jensen or Hölder."),
        mc("Quick reference", "$L^2$ is special because it is", "a Hilbert space (it has an inner product)", ["finite-dimensional", "not complete", "the only $L^p$ that is normed"], "$\\langle f,g\\rangle=\\int f\\bar g$."),
      ],
    },
  );

  // ---- Lebesgue integration: horizontal slicing of x^2; the layer-cake distribution function. ----
  const slicing = (() => {
    const ox = 60; const oy = 138; const sc = 100;
    let inner = text(240, 14, "Riemann slices the domain, Lebesgue slices the range", label("fg-ta", "middle", 12));
    let d = "";
    for (let x = 0; x <= 1.0001; x += 0.02) { d += `${x === 0 ? "M" : "L"}${FG.n(ox + x * sc * 1.6)},${FG.n(oy - x * x * sc)} `; }
    inner += line(ox, oy, ox + 170, oy, "fg-axis") + line(ox, oy, ox, oy - 108, "fg-axis");
    [0.2, 0.4, 0.6, 0.8].forEach((t) => { inner += line(ox, oy - t * sc, ox + Math.sqrt(t) * sc * 1.6, oy - t * sc, "fg-b") + line(ox + Math.sqrt(t) * sc * 1.6, oy - t * sc, ox + 1.6 * sc, oy - t * sc, "fg-a"); });
    inner += path(d, "fg-a") + text(ox + 1.6 * sc + 4, oy + 14, "1", label("fg-tm", "start", 10)) + text(ox - 6, oy - sc + 4, "1", label("fg-tm", "end", 10)) + text(ox - 6, oy - 50, "t", label("fg-tm", "end", 10));
    inner += text(370, 56, "at height t the set", label("fg-t", "middle", 10)) + text(370, 70, "{x : f(x) > t} is the", label("fg-t", "middle", 10)) + text(370, 84, "blue part of the level", label("fg-ta", "middle", 10)) + text(370, 112, "measure = 1 - sqrt(t)", label("fg-tc", "middle", 11)) + text(370, 132, "area = integral = 1/3", label("fg-tc", "middle", 11));
    return FG.svg(inner, "The graph of f of x equals x squared on the interval from 0 to 1 with horizontal lines at heights 0.2, 0.4, 0.6 and 0.8; at height t the part of the domain where f exceeds t has measure 1 minus the square root of t, and the integral of these measures over t is one third", { w: 480, h: 176 });
  })();
  const distribution = (() => {
    const ox = 60; const oy = 138; const sx = 160; const sy = 100;
    let d = "";
    for (let t = 0; t <= 1.0001; t += 0.02) { d += `${t === 0 ? "M" : "L"}${FG.n(ox + t * sx)},${FG.n(oy - (1 - Math.sqrt(t)) * sy)} `; }
    let inner = text(240, 14, "distribution function of x^2: mu(f > t) = 1 - sqrt(t)", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sx + 10, oy, "fg-axis") + line(ox, oy, ox, oy - sy - 10, "fg-axis");
    inner += path(`${d} L${ox + sx},${oy} L${ox},${oy} Z`, "fg-fill-a") + path(d, "fg-a");
    inner += text(ox + sx, oy + 14, "t = 1", label("fg-tm", "middle", 10)) + text(ox - 6, oy - sy + 4, "1", label("fg-tm", "end", 10)) + text(ox + sx / 2, oy + 28, "height t", label("fg-tm", "middle", 10));
    inner += text(380, 56, "shaded area:", label("fg-t", "middle", 10)) + text(380, 76, "1 - 2/3 = 1/3", label("fg-tb", "middle", 12)) + text(380, 106, "the same number as", label("fg-t", "middle", 10)) + text(380, 120, "the integral of x^2", label("fg-t", "middle", 10));
    return FG.svg(inner, "The decreasing curve one minus the square root of t for t from 0 to 1, the measure of the set where x squared exceeds t, with the area underneath shaded and equal to one third, the Lebesgue integral of x squared over the unit interval", { w: 480, h: 176 });
  })();
  FIGURES["lebesgue-integration-simple-functions-layer-cake-integrable-functions-comparison-with-riemann-and-improper-integrals"] = [
    { section: "Key ideas", caption: "Lebesgue slices the range: each horizontal level asks how much of the domain lies above it.", svg: slicing },
    { section: "Worked examples", caption: "The area under the distribution function equals the integral of the function itself.", svg: distribution },
  ];

  // ---- Convergence theorems: the moving spike; the typewriter sequence. ----
  const spike = (() => {
    const ox = 60; const oy = 138; const sx = 200;
    let inner = text(240, 14, "f_n = n on (0, 1/n): area 1 each time, limit 0", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sx + 10, oy, "fg-axis") + line(ox, oy, ox, 24, "fg-axis");
    [[1, "fg-fill-a"], [2, "fg-fill-b"], [4, "fg-fill-c"]].forEach(([n, c]) => { inner += rect(ox, oy - n * 24, sx / n, n * 24, c, 0) + text(ox + sx / n + 4, oy - n * 24 + 12, `n=${n}`, label("fg-tm", "start", 10)); });
    inner += text(ox + sx, oy + 14, "1", label("fg-tm", "middle", 10));
    inner += text(400, 56, "pointwise limit 0", label("fg-t", "middle", 10)) + text(400, 76, "integral of limit = 0", label("fg-tb", "middle", 11)) + text(400, 96, "limit of integrals = 1", label("fg-tc", "middle", 11)) + text(400, 124, "no integrable bound,", label("fg-t", "middle", 10)) + text(400, 138, "so DCT does not apply", label("fg-t", "middle", 10));
    return FG.svg(inner, "Rectangles of height n on the interval from 0 to 1 over n for n equals 1, 2 and 4, each with area 1, so the functions converge to 0 pointwise while their integrals stay equal to 1, showing that Fatou's inequality can be strict and that dominated convergence needs an integrable bound", { w: 480, h: 176 });
  })();
  const typewriter = (() => {
    const ox = 70; const sx = 240;
    const rows = [[[0, 1]], [[0, 0.5], [0.5, 1]], [[0, 1 / 3], [1 / 3, 2 / 3], [2 / 3, 1]], [[0, 0.25], [0.25, 0.5], [0.5, 0.75], [0.75, 1]]];
    let inner = text(240, 14, "typewriter sequence: shrinking intervals sweep [0,1] again and again", label("fg-ta", "middle", 12));
    let y = 38;
    rows.forEach((row) => { row.forEach(([a, b], i) => { inner += rect(ox + a * sx, y, (b - a) * sx - 2, 12, ["fg-fill-a", "fg-fill-b", "fg-fill-c", "fg-fill-d"][i % 4], 2); }); y += 22; });
    inner += text(ox + sx + 12, 48, "length 1", label("fg-tm", "start", 10)) + text(ox + sx + 12, 70, "length 1/2", label("fg-tm", "start", 10)) + text(ox + sx + 12, 92, "length 1/3", label("fg-tm", "start", 10)) + text(ox + sx + 12, 114, "length 1/4", label("fg-tm", "start", 10));
    inner += text(240, 142, "L1 norm = length -> 0, but every point is covered in every row:", label("fg-tb", "middle", 11)) + text(240, 160, "converges to 0 in L1 and in measure, at no point", label("fg-tc", "middle", 11));
    return FG.svg(inner, "Rows of indicator intervals of length 1, 1 over 2, 1 over 3 and 1 over 4 sweeping across the unit interval one after another; the L1 norms shrink to 0 so the sequence converges in L1 and in measure, but every point is covered once in every row, so the sequence converges at no point", { w: 480, h: 176 });
  })();
  FIGURES["convergence-theorems-monotone-fatou-dominated-modes-of-convergence-egorov-and-convergence-in-measure"] = [
    { section: "Key ideas", caption: "The spike keeps area 1 while shrinking to a point, so the integral of the limit is smaller than the limit of the integrals.", svg: spike },
    { section: "Worked examples", caption: "The typewriter sequence goes to zero in L1 but converges at no point.", svg: typewriter },
  ];

  // ---- Lp spaces: L^p norm of x against p; integrability thresholds for x^-a. ----
  const normCurve = (() => {
    const ox = 60; const oy = 138; const sx = 17; const sy = 110;
    let d = "";
    for (let p = 1; p <= 16.001; p += 0.25) { d += `${p === 1 ? "M" : "L"}${FG.n(ox + (p - 1) * sx * 0.9)},${FG.n(oy - Math.pow(1 / (p + 1), 1 / p) * sy)} `; }
    let inner = text(240, 14, "||x||_p on [0,1] increases with p toward ess sup = 1", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 15.5 * sx * 0.9, oy, "fg-axis") + line(ox, oy, ox, oy - sy - 6, "fg-axis") + line(ox, oy - sy, ox + 15.5 * sx * 0.9, oy - sy, "fg-c", true);
    inner += path(d, "fg-a");
    [[1, 0.5], [2, 0.577], [4, 0.669]].forEach(([p, v]) => { inner += circle(ox + (p - 1) * sx * 0.9, oy - v * sy, 3.5, "fg-fill-b") + text(ox + (p - 1) * sx * 0.9 + 6, oy - v * sy + 14, `${v}`, label("fg-tb", "start", 10)); });
    inner += text(ox + 8 * sx * 0.9, oy + 14, "p", label("fg-tm", "middle", 10)) + text(ox - 6, oy - sy + 4, "1", label("fg-tm", "end", 10)) + text(ox - 8, oy + 4, "0", label("fg-tm", "end", 10));
    inner += text(400, 70, "p = 1: 0.5", label("fg-t", "middle", 10)) + text(400, 86, "p = 2: 0.577", label("fg-t", "middle", 10)) + text(400, 102, "p = 4: 0.669", label("fg-t", "middle", 10)) + text(400, 126, "limit p -> inf: 1", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A curve of the L p norm of f of x equals x on the unit interval as p increases from 1 to 16: 0.5 at p equals 1, 0.577 at p equals 2, 0.669 at p equals 4, rising toward the essential supremum 1", { w: 480, h: 176 });
  })();
  const thresholds = (() => {
    const ox = 70; const sc = 120;
    let inner = text(240, 14, "x^(-a) is in L^p iff a*p < 1 near 0, a*p > 1 near infinity", label("fg-ta", "middle", 12));
    inner += text(ox - 10, 58, "near 0:", label("fg-tb", "end", 11)) + rect(ox, 44, sc * 0.5, 20, "fg-fill-a", 3) + rect(ox + sc * 0.5, 44, sc * 0.5, 20, "fg-fill-c", 3) + text(ox + sc * 0.25, 58, "in L^p", label("fg-ta", "middle", 10)) + text(ox + sc * 0.75, 58, "not in L^p", label("fg-tc", "middle", 10));
    inner += text(ox - 10, 98, "near inf:", label("fg-tb", "end", 11)) + rect(ox, 84, sc * 0.5, 20, "fg-fill-c", 3) + rect(ox + sc * 0.5, 84, sc * 0.5, 20, "fg-fill-a", 3) + text(ox + sc * 0.25, 98, "not in L^p", label("fg-tc", "middle", 10)) + text(ox + sc * 0.75, 98, "in L^p", label("fg-ta", "middle", 10));
    inner += text(ox, 122, "small a p", label("fg-tm", "start", 10)) + text(ox + sc, 122, "large a p", label("fg-tm", "end", 10));
    inner += text(ox + sc + 40, 52, "x^(-1/2) on (0,1):", label("fg-t", "start", 10)) + text(ox + sc + 40, 66, "p < 2 yes, p = 2 no", label("fg-tb", "start", 10)) + text(ox + sc + 40, 92, "x^(-1) on (1, inf):", label("fg-t", "start", 10)) + text(ox + sc + 40, 106, "L^2 yes, L^1 no", label("fg-tb", "start", 10));
    inner += text(240, 152, "so on R there is no inclusion between L^1 and L^2", label("fg-tc", "middle", 11));
    return FG.svg(inner, "Two bars showing for which values of a times p the power function x to the minus a lies in L p: near zero it is in L p when a p is less than 1, and near infinity when a p is greater than 1, so x to the minus one half is in L p near zero for p less than 2 and x to the minus one is in L 2 but not L 1 near infinity, so on the real line neither L 1 nor L 2 contains the other", { w: 480, h: 176 });
  })();
  FIGURES["lp-spaces-holder-minkowski-completeness-inclusions-duality-and-density"] = [
    { section: "Key ideas", caption: "On a probability space the Lp norm increases with p and tends to the essential supremum.", svg: normCurve },
    { section: "Worked examples", caption: "Singularities near zero and slow decay near infinity affect membership in Lp in opposite ways.", svg: thresholds },
  ];
})();
