// Built-in topics (Mathematics, graduate, Real analysis and measure theory, part 2): product measures and Fubini;
// the Radon-Nikodym theorem.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "product-measures-tonelli-and-fubini-theorems-cavalieri-counterexamples-and-convolution",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Product Measures: The Tonelli and Fubini Theorems, Cavalieri's Principle, Counterexamples and Convolution",
      keywords: ["tonelli theorem nonnegative double integral order of integration", "fubini theorem integrable function iterated integrals", "product sigma algebra and product measure", "iterated integrals that disagree x squared minus y squared", "gaussian integral by polar coordinates and fubini", "cavalieri principle volume by slices", "convolution of two integrable functions", "counting measure times lebesgue measure diagonal counterexample", "interchanging double sums and double integrals", "sections of a measurable function are measurable", "sum over j and k of j to the minus k equals 1", "sigma finiteness hypothesis in tonelli"],
      intro: [
        "In multivariable calculus you compute a double integral by integrating one variable at a time, and you may do the two integrations in either order. For continuous functions on a rectangle this is easy to justify. For general measurable functions on general measure spaces it is a real theorem, and it can **fail**. The **Tonelli** and **Fubini** theorems say exactly when integrals over a product space $X\\times Y$ can be computed as iterated integrals in either order.",
        "The setting is the **product measure**: from measure spaces $(X,\\mu)$ and $(Y,\\nu)$ one builds a measure $\\mu\\times\\nu$ on the product $\\sigma$-algebra with $(\\mu\\times\\nu)(A\\times B)=\\mu(A)\\nu(B)$. Lebesgue measure on $\\mathbb R^2$ is (the completion of) the product of Lebesgue measures on $\\mathbb R$. **Tonelli** handles nonnegative functions with no further hypothesis (beyond $\\sigma$-finiteness), and **Fubini** handles integrable functions of any sign.",
        "This guide states both theorems, uses them to compute integrals (areas, volumes, the Gaussian integral, double series), explains the two classic counterexamples, and introduces convolution.",
      ],
      key: [
        "**Product measure.** If $\\mu,\\nu$ are $\\sigma$-finite, there is a unique measure $\\mu\\times\\nu$ on $\\mathcal A\\otimes\\mathcal B$ with $(\\mu\\times\\nu)(A\\times B)=\\mu(A)\\nu(B)$. Lebesgue measure on $\\mathbb R^2$ gives a rectangle its usual area.",
        "**Tonelli's theorem.** If $f\\ge0$ is measurable on $X\\times Y$ ($\\sigma$-finite), then $x\\mapsto\\int f(x,y)\\,d\\nu(y)$ and $y\\mapsto\\int f(x,y)\\,d\\mu(x)$ are measurable and $\\int_X\\!\\int_Yf\\,d\\nu\\,d\\mu=\\int_Y\\!\\int_Xf\\,d\\mu\\,d\\nu=\\int f\\,d(\\mu\\times\\nu)$ (all possibly $+\\infty$). **No integrability is needed.**",
        "**Fubini's theorem.** If $f\\in L^1(\\mu\\times\\nu)$, then for almost every $x$ the section $f(x,\\cdot)$ is integrable, $x\\mapsto\\int f(x,y)d\\nu(y)$ is integrable, and the iterated integrals in both orders equal $\\int f\\,d(\\mu\\times\\nu)$. **Practical recipe:** check $\\int\\!\\int|f|<\\infty$ using Tonelli, then use Fubini.",
        "**Cavalieri's principle.** Area is the integral of cross-section lengths: $\\lambda^2(E)=\\int\\lambda(E_x)\\,dx$. The unit disk has cross-sections of length $2\\sqrt{1-x^2}$, so area $=\\int_{-1}^12\\sqrt{1-x^2}\\,dx=\\pi$. The unit ball in $\\mathbb R^3$ has cross-section discs of area $\\pi(1-z^2)$: volume $\\int_{-1}^1\\pi(1-z^2)dz=\\frac{4\\pi}3$.",
        "**Gaussian integral.** Let $I=\\int_{-\\infty}^\\infty e^{-x^2}dx$. By Tonelli, $I^2=\\iint e^{-(x^2+y^2)}dx\\,dy$, and in polar coordinates this is $\\int_0^{2\\pi}\\int_0^\\infty e^{-r^2}r\\,dr\\,d\\theta=2\\pi\\cdot\\frac12=\\pi$. So $I=\\sqrt\\pi$ (numerically $I^2=3.14159$).",
        "**Double series.** For nonnegative terms the order of summation never matters (Tonelli with counting measure). Example: $\\sum_{j\\ge2}\\sum_{k\\ge2}j^{-k}=\\sum_{j\\ge2}\\frac1{j(j-1)}=1$, so $\\sum_{k\\ge2}(\\zeta(k)-1)=1$.",
        "**First counterexample (not absolutely integrable).** On $(0,1)^2$ let $f=\\frac{x^2-y^2}{(x^2+y^2)^2}$. Then $\\int_0^1\\!\\int_0^1f\\,dx\\,dy=-\\frac\\pi4$ but $\\int_0^1\\!\\int_0^1f\\,dy\\,dx=+\\frac\\pi4$. The two orders disagree because $\\iint|f|=\\infty$, so Fubini does not apply.",
        "**Second counterexample (not $\\sigma$-finite).** Let $\\mu$ be Lebesgue measure and $\\nu$ counting measure on $[0,1]$ and $f=\\mathbf 1_{\\{x=y\\}}$ (the diagonal). Then $\\int\\!\\int f\\,d\\nu\\,d\\mu=\\int1\\,dx=1$ but $\\int\\!\\int f\\,d\\mu\\,d\\nu=\\sum0=0$. Counting measure on an uncountable set is not $\\sigma$-finite, so Tonelli fails.",
        "**Convolution.** $(f*g)(x)=\\int f(x-y)g(y)\\,dy$. By Tonelli, $\\|f*g\\|_1\\le\\|f\\|_1\\|g\\|_1$, so $f*g\\in L^1$ for $f,g\\in L^1$. For $f=g=\\mathbf 1_{[0,1]}$, $f*g$ is the triangle function on $[0,2]$ with integral $1=\\|f\\|_1\\|g\\|_1$. It models the distribution of a sum of independent random variables.",
      ],
      theory: [
        "**Constructing the product measure.** Rectangles form a semi-ring, and $\\mu(A)\\nu(B)$ is countably additive on it (a nontrivial check using monotone convergence). Caratheodory's extension theorem then gives a measure on the generated $\\sigma$-algebra, unique when $\\mu$ and $\\nu$ are $\\sigma$-finite.",
        "**Why sections are measurable.** The class of sets $E\\subseteq X\\times Y$ whose sections $E_x$ are measurable for all $x$ contains rectangles and is a $\\sigma$-algebra, so it contains $\\mathcal A\\otimes\\mathcal B$. Hence for measurable $f$ each section $y\\mapsto f(x,y)$ is measurable. Measurability of $x\\mapsto\\nu(E_x)$ uses a monotone class argument.",
        "**Proof idea of Tonelli.** For $E=A\\times B$ both iterated integrals equal $\\mu(A)\\nu(B)$. A monotone class argument extends the equality to all measurable $E$ (this is where $\\sigma$-finiteness is used), then to simple functions by linearity, then to $f\\ge0$ by monotone convergence.",
        "**Proof idea of Fubini.** Apply Tonelli to $|f|$ to see that $\\int\\!\\int|f|<\\infty$, so almost every section is integrable. Split $f=f^+-f^-$ and apply Tonelli to each part; the two finite integrals can be subtracted.",
        "**Completions.** Lebesgue measure on $\\mathbb R^2$ is the completion of $\\lambda\\times\\lambda$. For a Lebesgue-measurable (not Borel) $f$ the sections are measurable only for almost every $x$, which is why the theorems are phrased with 'almost every'.",
      ],
      proofs: [
        "**Disk and ball.** Disk: $\\int_{-1}^12\\sqrt{1-x^2}dx$; the substitution $x=\\sin\\theta$ gives $2\\int_{-\\pi/2}^{\\pi/2}\\cos^2\\theta\\,d\\theta=\\pi$. Ball: $\\int_{-1}^1\\pi(1-z^2)dz=\\pi\\left(2-\\frac23\\right)=\\frac{4\\pi}3$.",
        "**Gaussian integral.** $I^2=\\int_{\\mathbb R^2}e^{-(x^2+y^2)}d\\lambda^2$. Polar coordinates $(r,\\theta)$ have Jacobian $r$: $\\int_0^{2\\pi}d\\theta\\int_0^\\infty re^{-r^2}dr=2\\pi\\cdot\\left[-\\frac12e^{-r^2}\\right]_0^\\infty=2\\pi\\cdot\\frac12=\\pi$. Numerically $I^2=3.14159265\\ldots$ ✓.",
        "**The disagreeing integrals.** $\\frac{\\partial}{\\partial x}\\frac{x}{x^2+y^2}=\\frac{y^2-x^2}{(x^2+y^2)^2}$, so $\\int_0^1\\frac{x^2-y^2}{(x^2+y^2)^2}dx=-\\left[\\frac x{x^2+y^2}\\right]_0^1=-\\frac1{1+y^2}$ and then $\\int_0^1\\left(-\\frac1{1+y^2}\\right)dy=-\\frac\\pi4$. By antisymmetry ($f(y,x)=-f(x,y)$) the other order gives $+\\frac\\pi4$. Near the origin $|f|\\approx\\frac1{r^2}$ and $\\iint\\frac1{r^2}r\\,dr\\,d\\theta=\\infty$, confirming $f\\notin L^1$.",
        "**Diagonal counterexample.** For fixed $x$, $y\\mapsto\\mathbf 1_{\\{x=y\\}}$ is the indicator of a single point, with counting-measure integral $1$; integrating over $x$ with Lebesgue measure gives $1$. For fixed $y$, $x\\mapsto\\mathbf 1_{\\{x=y\\}}$ has Lebesgue integral $0$; summing zeros over $y$ gives $0$. $1\\ne0$ because $\\nu$ is not $\\sigma$-finite.",
        "**A double series.** $\\sum_{k\\ge2}j^{-k}=\\frac{j^{-2}}{1-1/j}=\\frac1{j(j-1)}=\\frac1{j-1}-\\frac1j$, a telescoping series from $j=2$ with sum $1$. Swapping the order gives $\\sum_{k\\ge2}(\\zeta(k)-1)=1$ (numerically $0.9997$ truncated).",
        "**Convolution norm.** $\\|f*g\\|_1=\\int\\left|\\int f(x-y)g(y)dy\\right|dx\\le\\iint|f(x-y)||g(y)|dy\\,dx=\\int|g(y)|\\int|f(x-y)|dx\\,dy=\\|f\\|_1\\|g\\|_1$ (Tonelli swaps the order and translation invariance gives $\\int|f(x-y)|dx=\\|f\\|_1$).",
      ],
      example: [
        "**Probability.** The density of $X+Y$ for independent $X,Y$ is $f_X*f_Y$; the expectation of a function of two variables is a double integral that Fubini evaluates one variable at a time; $\\mathbb E[X]=\\int_0^\\infty P(X>t)dt$ is Tonelli.",
        "**Analysis.** Parseval and Plancherel, the Fourier transform of a convolution, and the proof that mollifiers converge all use Fubini.",
        "**Number theory and combinatorics.** Interchanging double sums, as in $\\sum_{n}\\sum_{d\\mid n}$ versus $\\sum_d\\sum_m$, is Tonelli for counting measure.",
      ],
      mistakes: [
        "Swapping the order of integration without checking $\\iint|f|<\\infty$. For signed functions, absolute integrability is the safe test.",
        "Believing Tonelli needs no hypothesis at all. It needs $\\sigma$-finiteness; the diagonal example fails without it.",
        "Computing an iterated integral of a function whose integral does not exist and calling the answer the double integral.",
        "Forgetting the Jacobian in changes of variables ($r\\,dr\\,d\\theta$).",
        "Assuming every section of a Lebesgue-measurable (not Borel) function is measurable; this is true only for almost every $x$, which is why the theorems say 'almost every'.",
      ],
      formulas: [
        "$(\\mu\\times\\nu)(A\\times B)=\\mu(A)\\nu(B)$",
        "Tonelli ($f\\ge0$): $\\int\\!\\!\\int f\\,d\\nu\\,d\\mu=\\int\\!\\!\\int f\\,d\\mu\\,d\\nu$",
        "Fubini: $f\\in L^1(\\mu\\times\\nu)\\Rightarrow$ same, with sections integrable a.e.",
        "Cavalieri: $\\lambda^2(E)=\\int\\lambda(E_x)\\,dx$",
        "$\\|f*g\\|_1\\le\\|f\\|_1\\|g\\|_1$",
      ],
      deep: {
        intro: [
          "**Infinite products and Kolmogorov.** For infinitely many factors, products of probability measures exist on $\\prod X_i$ (Kolmogorov extension, Ionescu-Tulcea), which is how one constructs infinite sequences of independent random variables and Brownian motion.",
          "**Disintegration.** A measure on a product can be written as $\\int\\nu_x\\,d\\mu(x)$ with conditional measures $\\nu_x$ on the fibers; this is the rigorous form of conditional probability and generalizes Fubini to non-product measures.",
          "**Fourier inversion and Fubini in disguise.** The Fourier inversion theorem, Plancherel and the convolution theorem are all Fubini applied to $e^{-ix\\xi}$.",
        ],
        key: [
          "**Infinite products** of probability measures exist (Kolmogorov).",
          "**Disintegration** extends Fubini to conditional measures.",
          "**Fourier analysis** relies on Fubini for $\\widehat{f*g}=\\hat f\\hat g$.",
        ],
        example: [
          "**Coin tossing.** The infinite product of fair-coin measures on $\\{0,1\\}^{\\mathbb N}$ is pushed to Lebesgue measure on $[0,1]$ by binary expansion.",
          "**Conditional law.** If $(X,Y)$ has joint density $p(x,y)$, then $\\nu_x(dy)=\\frac{p(x,y)}{\\int p(x,y')dy'}dy$.",
          "**Convolution theorem.** $\\widehat{f*g}(\\xi)=\\hat f(\\xi)\\hat g(\\xi)$ follows from swapping integrals.",
        ],
        mistakes: [
          "Assuming infinite products behave like finite ones (measurability of tail events differs).",
          "Confusing the conditional measure with the joint measure.",
          "Using the convolution theorem for functions that are not in $L^1$.",
        ],
        formulas: [
          "Kolmogorov: consistent finite-dimensional laws give a measure on $\\prod X_i$",
          "$(\\mu\\times\\nu)(E)=\\int\\nu(E_x)\\,d\\mu(x)$",
          "$\\widehat{f*g}=\\hat f\\hat g$",
        ],
      },
      quiz: [
        mc("Basics", "The product measure satisfies $(\\mu\\times\\nu)(A\\times B)=$", "$\\mu(A)\\nu(B)$", ["$\\mu(A)+\\nu(B)$", "$\\mu(A\\cup B)$", "$\\max(\\mu(A),\\nu(B))$"], "Area of a rectangle."),
        mc("Basics", "Tonelli's theorem applies to", "nonnegative measurable functions on a $\\sigma$-finite product", ["only continuous functions", "integrable functions only", "bounded functions only"], "No integrability needed."),
        mc("Key ideas", "Fubini's theorem requires", "$f\\in L^1(\\mu\\times\\nu)$", ["$f\\ge0$", "$f$ continuous", "$\\mu(X)=\\nu(Y)$"], "Check $\\iint|f|<\\infty$ first with Tonelli."),
        mc("Key ideas", "By Cavalieri's principle the area of a region is", "the integral of its cross-section lengths", ["its perimeter", "its diameter", "the number of cross-sections"], "$\\lambda^2(E)=\\int\\lambda(E_x)dx$."),
        mc("Worked examples", "The Gaussian integral $\\int_{-\\infty}^\\infty e^{-x^2}dx$ equals", "$\\sqrt\\pi$", ["$\\pi$", "$1$", "$\\frac{\\sqrt\\pi}2$"], "Its square is $\\pi$ by polar coordinates."),
        mc("Worked examples", "$\\sum_{j\\ge2}\\sum_{k\\ge2}j^{-k}$ equals", "$1$", ["$\\frac{\\pi^2}6$", "$2$", "$\\infty$"], "$\\sum\\frac1{j(j-1)}$ telescopes."),
        mc("Worked examples", "The unit ball in $\\mathbb R^3$ has volume", "$\\frac{4\\pi}3$", ["$\\frac{2\\pi}3$", "$\\pi$", "$4\\pi$"], "$\\int_{-1}^1\\pi(1-z^2)dz$."),
        mc("Theory and proofs", "$\\sigma$-finiteness is used in the proof of Tonelli to", "extend equality from rectangles to all measurable sets by a monotone class argument", ["prove continuity", "make $f$ bounded", "make sections open"], "Without it the diagonal example fails."),
        mc("Theory and proofs", "To justify applying Fubini to a signed function one first checks", "$\\iint|f|<\\infty$ by Tonelli", ["$f$ is continuous", "$f$ is bounded", "$f$ is symmetric"], "Absolute integrability."),
        mc("Theory and proofs", "The inequality $\\|f*g\\|_1\\le\\|f\\|_1\\|g\\|_1$ follows from", "Tonelli and translation invariance", ["Hölder with $p=\\infty$", "Fatou", "induction"], "Swap integrals and shift."),
        mc("Common mistakes", "For $f=\\frac{x^2-y^2}{(x^2+y^2)^2}$ on $(0,1)^2$, the two iterated integrals are", "$-\\frac\\pi4$ and $+\\frac\\pi4$", ["both $\\frac\\pi4$", "both $0$", "both $\\infty$"], "$\\iint|f|=\\infty$."),
        mc("Common mistakes", "The diagonal counterexample fails Tonelli because", "counting measure on $[0,1]$ is not $\\sigma$-finite", ["the diagonal is not measurable", "Lebesgue measure is infinite", "$f$ is negative"], "The iterated integrals are $1$ and $0$.", true),
        mc("Common mistakes", "For nonnegative double series,", "the order of summation does not matter", ["the order always matters", "convergence fails", "only the rows matter"], "Tonelli with counting measure."),
        mc("Quick reference", "In polar coordinates, $dx\\,dy=$", "$r\\,dr\\,d\\theta$", ["$dr\\,d\\theta$", "$r^2\\,dr\\,d\\theta$", "$\\frac1r\\,dr\\,d\\theta$"], "The Jacobian."),
        mc("Quick reference", "The density of $X+Y$ for independent $X,Y$ with densities $f,g$ is", "$f*g$", ["$f+g$", "$fg$", "$f/g$"], "Convolution."),
      ],
    },
    {
      id: "radon-nikodym-theorem-signed-measures-hahn-jordan-decompositions-lebesgue-decomposition-singular-measures-and-densities",
      subject: "Mathematics",
      stage: "Graduate",
      title: "The Radon-Nikodym Theorem: Signed Measures, Hahn-Jordan, Lebesgue Decomposition, Singular Measures and Densities",
      keywords: ["radon nikodym derivative density of one measure with respect to another", "absolute continuity of measures nu much less than mu", "hahn decomposition and jordan decomposition of a signed measure", "lebesgue decomposition absolutely continuous and singular parts", "mutually singular measures dirac delta and cantor measure", "likelihood ratio as a radon nikodym derivative", "total variation distance between measures", "poisson probabilities as a density with respect to counting measure", "change of measure and importance sampling", "cantor function is continuous but not absolutely continuous", "von neumann proof of radon nikodym via riesz representation", "conditional expectation as a radon nikodym derivative"],
      intro: [
        "When does one measure have a **density** with respect to another? A probability distribution on $\\mathbb R$ often has a density $p(x)$ with $P(A)=\\int_Ap\\,dx$. A discrete distribution has a density $p(k)$ with respect to **counting** measure. The **Radon-Nikodym theorem** says exactly when this works: $\\nu$ has a density with respect to $\\mu$ if and only if $\\nu$ gives zero mass to every set that $\\mu$ does ($\\nu\\ll\\mu$, with $\\sigma$-finiteness).",
        "The theorem sits at the center of modern analysis and probability. It defines **conditional expectation**, underlies the **likelihood ratio** in statistics and the **change of measure** in finance, and (with the Lebesgue decomposition) explains how every measure splits into a part with a density and a **singular** part such as point masses or the Cantor measure.",
        "This guide covers signed measures and their decompositions, absolute continuity and singularity, the theorem with a proof outline, computing densities in examples, the Lebesgue decomposition, and links to differentiation and total variation distance.",
      ],
      key: [
        "**Signed measures and Hahn-Jordan.** A signed measure $\\nu$ is countably additive with values in $(-\\infty,\\infty]$. **Hahn decomposition:** $X=P\\cup N$ disjoint with $\\nu\\ge0$ on subsets of $P$ and $\\le0$ on subsets of $N$. **Jordan decomposition:** $\\nu=\\nu^+-\\nu^-$ with $\\nu^\\pm\\ge0$ mutually singular, and total variation $|\\nu|=\\nu^++\\nu^-$. Example: $d\\nu=x\\,dx$ on $[-1,1]$ has $P=[0,1]$, $N=[-1,0)$, $\\nu^+=\\nu^-$ of mass $\\frac12$ each, $\\nu([-1,1])=0$ but $|\\nu|=1$.",
        "**Absolute continuity.** $\\nu\\ll\\mu$ means $\\mu(A)=0\\Rightarrow\\nu(A)=0$. **Mutual singularity** $\\nu\\perp\\mu$ means they live on disjoint sets: there is $E$ with $\\mu(E)=0$ and $\\nu(E^c)=0$. The point mass $\\delta_0$ is singular to Lebesgue measure.",
        "**Radon-Nikodym theorem.** If $\\mu,\\nu$ are $\\sigma$-finite and $\\nu\\ll\\mu$, there is a measurable $f\\ge0$ with $\\nu(A)=\\int_Af\\,d\\mu$ for all $A$. It is unique $\\mu$-a.e. and written $f=\\frac{d\\nu}{d\\mu}$. Then $\\int g\\,d\\nu=\\int g\\frac{d\\nu}{d\\mu}d\\mu$.",
        "**Lebesgue decomposition.** For $\\sigma$-finite $\\mu,\\nu$ there is a unique splitting $\\nu=\\nu_{ac}+\\nu_s$ with $\\nu_{ac}\\ll\\mu$ and $\\nu_s\\perp\\mu$. Example: $\\nu=\\lambda|_{[0,1]}+3\\delta_{1/2}$ has $\\nu_{ac}=\\lambda|_{[0,1]}$ (density $1$) and $\\nu_s=3\\delta_{1/2}$.",
        "**Simple densities.** (i) $\\nu(A)=\\int_A2x\\,dx$ on $[0,1]$ has density $2x$; $\\nu([\\frac12,1])=1-\\frac14=\\frac34$ while Lebesgue measure gives $\\frac12$. (ii) A Poisson($2$) distribution has density $e^{-2}2^k/k!$ with respect to counting measure on $\\mathbb N$: $0.1353,\\,0.2707,\\,0.2707,\\,0.1804,\\,0.0902,\\ldots$.",
        "**Likelihood ratios.** For $P=N(1,1)$ and $Q=N(0,1)$ on $\\mathbb R$, $\\frac{dP}{dQ}(x)=\\frac{e^{-(x-1)^2/2}}{e^{-x^2/2}}=e^{x-\\frac12}$; at $x=0.7$ this is $1.221$. The Neyman-Pearson lemma says optimal tests threshold this ratio.",
        "**Chain rule.** If $\\lambda\\ll\\nu\\ll\\mu$ then $\\frac{d\\lambda}{d\\mu}=\\frac{d\\lambda}{d\\nu}\\frac{d\\nu}{d\\mu}$ a.e. Change of measure: $\\mathbb E_\\nu[g]=\\mathbb E_\\mu\\left[g\\frac{d\\nu}{d\\mu}\\right]$, the basis of importance sampling.",
        "**Conditional expectation.** For $X\\in L^1(P)$ and a sub-$\\sigma$-algebra $\\mathcal G$, the measure $\\nu(A)=\\int_AX\\,dP$ on $\\mathcal G$ is absolutely continuous with respect to $P|_{\\mathcal G}$, and $\\mathbb E[X\\mid\\mathcal G]=\\frac{d\\nu}{dP|_{\\mathcal G}}$.",
        "**Total variation distance.** $\\|P-Q\\|_{TV}=\\sup_A|P(A)-Q(A)|=\\frac12\\int|p-q|\\,d\\mu$ for densities $p,q$. For $N(0,1)$ and $N(1,1)$ it equals $2\\Phi(\\frac12)-1=0.3829$.",
      ],
      theory: [
        "**Why $\\sigma$-finiteness is needed.** Let $\\mu$ be counting measure and $\\nu$ Lebesgue measure on $[0,1]$. Then $\\nu\\ll\\mu$ (the only $\\mu$-null set is $\\emptyset$), but a density $f$ would satisfy $\\nu(\\{x\\})=0=f(x)$ for each point, so $f=0$ and $\\nu=0$: a contradiction. Counting measure on $[0,1]$ is not $\\sigma$-finite.",
        "**Von Neumann's proof (finite measures).** Put $\\rho=\\mu+\\nu$ and consider the bounded functional $g\\mapsto\\int g\\,d\\nu$ on $L^2(\\rho)$. By the Riesz representation theorem there is $h$ with $\\int g\\,d\\nu=\\int gh\\,d\\rho$, and testing on indicators gives $0\\le h\\le1$. Then $\\int g(1-h)\\,d\\nu=\\int gh\\,d\\mu$; on $\\{h=1\\}$ this gives $\\mu(\\{h=1\\})=0$ and, using $\\nu\\ll\\mu$, $\\nu(\\{h=1\\})=0$. Setting $f=\\frac h{1-h}$ yields $\\nu(A)=\\int_Af\\,d\\mu$.",
        "**Hahn decomposition idea.** Choose a set $P$ maximizing $\\nu(P)$ (a limit of nearly optimal sets, adjusted using countable additivity). Subsets of $P$ cannot have negative measure, and subsets of the complement cannot have positive measure, by maximality.",
        "**Differentiation of measures.** For a finite Borel measure $\\nu$ on $\\mathbb R$ and Lebesgue measure $\\lambda$, $\\lim_{r\\to0}\\frac{\\nu(B(x,r))}{\\lambda(B(x,r))}=\\frac{d\\nu_{ac}}{d\\lambda}(x)$ for $\\lambda$-a.e. $x$: the Radon-Nikodym density is the derivative of the measure (Lebesgue differentiation theorem).",
        "**Absolutely continuous functions.** A function $F$ on $[a,b]$ is absolutely continuous iff $F(x)=F(a)+\\int_a^xF'$ with $F'\\in L^1$; this says exactly that the Lebesgue-Stieltjes measure $\\mu_F$ is absolutely continuous with density $F'$. The Cantor function is continuous and increasing with $F'=0$ a.e. yet $F(1)-F(0)=1$: its measure is singular, entirely on the Cantor set (Lebesgue measure $0$).",
      ],
      proofs: [
        "**Density $2x$.** $\\nu(A)=\\int_A2x\\,dx$ with $\\nu([0,1])=1$. $\\nu([\\frac12,1])=\\left[x^2\\right]_{1/2}^1=\\frac34$. The Lebesgue measure of the same set is $\\frac12$, and the density at $x=\\frac12$ is $1$, at $x=1$ it is $2$: more mass is put near $1$.",
        "**Jordan decomposition of $x\\,dx$.** On $[-1,1]$: $\\nu^+(A)=\\int_{A\\cap[0,1]}x\\,dx$ (mass $\\frac12$), $\\nu^-(A)=\\int_{A\\cap[-1,0)}(-x)\\,dx$ (mass $\\frac12$). Then $\\nu=\\nu^+-\\nu^-$ and $|\\nu|=\\nu^++\\nu^-$ has density $|x|$ and total mass $1$, while $\\nu([-1,1])=0$.",
        "**Poisson density.** For counting measure $\\mu$ on $\\mathbb N$ and $\\nu(A)=\\sum_{k\\in A}e^{-2}2^k/k!$: $\\mu(A)=0$ iff $A=\\emptyset$, so $\\nu\\ll\\mu$ and $\\frac{d\\nu}{d\\mu}(k)=e^{-2}2^k/k!$. For $k=4$: $e^{-2}\\cdot16/24=0.0902$.",
        "**Lebesgue decomposition of $\\lambda+3\\delta_{1/2}$.** Let $E=\\{1/2\\}$: $\\lambda(E)=0$ and $\\nu_s=3\\delta_{1/2}$ lives on $E$; the rest $\\nu_{ac}=\\lambda|_{[0,1]}$ has density $1$. Total mass $1+3=4$.",
        "**The likelihood ratio.** $\\frac{p_1(x)}{p_0(x)}=\\exp\\left(-\\frac{(x-1)^2}2+\\frac{x^2}2\\right)=\\exp\\left(x-\\frac12\\right)$. At $x=0.7$: $e^{0.2}=1.2214$ ✓. Since the ratio is increasing in $x$, the optimal test of $Q$ against $P$ rejects when $x$ is large.",
        "**Total variation of $N(0,1)$ and $N(1,1)$.** The densities cross at $x=\\frac12$, and the set $A=(\\frac12,\\infty)$ maximizes $P(A)-Q(A)=\\left(1-\\Phi(-\\frac12)\\right)-\\left(1-\\Phi(\\frac12)\\right)=2\\Phi(\\frac12)-1=2(0.6915)-1=0.3829$.",
        "**The Cantor function.** After three stages it takes the values $\\frac18,\\frac14,\\frac38,\\frac12,\\frac58,\\frac34,\\frac78$ on the seven removed middle intervals ($[\\frac1{27},\\frac2{27}],[\\frac19,\\frac29],[\\frac7{27},\\frac8{27}],[\\frac13,\\frac23],\\ldots$), constant on each. The removed intervals have total length $1-(\\frac23)^3=\\frac{19}{27}$, tending to $1$, so $F'=0$ almost everywhere, yet $F$ climbs from $0$ to $1$.",
      ],
      example: [
        "**Statistics.** Maximum likelihood, the Neyman-Pearson lemma, Bayes' rule for continuous variables (posterior $\\propto$ likelihood $\\times$ prior density) and the KL divergence $\\int\\log\\frac{dP}{dQ}\\,dP$ are all about Radon-Nikodym derivatives.",
        "**Finance and stochastic calculus.** Changing to the risk-neutral measure multiplies by a density $\\frac{dQ}{dP}$; Girsanov's theorem gives that density for Brownian motion with drift.",
        "**Machine learning.** Importance sampling and off-policy reinforcement learning reweight samples by $\\frac{dP}{dQ}$; the failure of absolute continuity ($Q(A)=0<P(A)$) means the estimator is biased.",
      ],
      mistakes: [
        "Reversing the direction. $\\nu\\ll\\mu$ means $\\nu$ has a density **with respect to** $\\mu$, and $\\frac{d\\nu}{d\\mu}$ exists, not necessarily $\\frac{d\\mu}{d\\nu}$ (that needs $\\mu\\ll\\nu$ too).",
        "Forgetting $\\sigma$-finiteness; the counting-versus-Lebesgue example has absolute continuity but no density.",
        "Assuming every continuous distribution function has a density. The Cantor function is continuous, yet its measure is singular.",
        "Thinking a singular measure must be discrete. The Cantor measure has no atoms but lives on a Lebesgue-null set.",
        "Using the value of the signed measure $\\nu(X)$ for size; the size is the total variation $|\\nu|(X)$ (here $0$ versus $1$).",
      ],
      formulas: [
        "$\\nu\\ll\\mu$ iff $\\mu(A)=0\\Rightarrow\\nu(A)=0$; $\\nu(A)=\\int_Af\\,d\\mu$, $f=\\frac{d\\nu}{d\\mu}$",
        "$\\nu=\\nu^+-\\nu^-$, $|\\nu|=\\nu^++\\nu^-$ (Hahn-Jordan)",
        "$\\nu=\\nu_{ac}+\\nu_s$ (Lebesgue decomposition)",
        "chain rule: $\\frac{d\\lambda}{d\\mu}=\\frac{d\\lambda}{d\\nu}\\frac{d\\nu}{d\\mu}$",
        "$\\|P-Q\\|_{TV}=\\frac12\\int|p-q|\\,d\\mu$",
      ],
      deep: {
        intro: [
          "**Riesz representation of $(L^p)^*$.** The identification $(L^p)^*=L^q$ is a consequence of Radon-Nikodym: a bounded functional defines a signed measure that is absolutely continuous, and its density lies in $L^q$.",
          "**Martingale convergence and RN derivatives.** If $\\mathcal F_n$ is a filtration and $\\nu\\ll P$ then $\\frac{d\\nu|_{\\mathcal F_n}}{dP|_{\\mathcal F_n}}$ is a martingale that converges to $\\frac{d\\nu}{dP}$ (Lévy's theorem); the Kakutani dichotomy says infinite products of such measures are either equivalent or mutually singular.",
          "**Disintegration and optimal transport.** Absolute continuity of marginals leads to Brenier's theorem: transport maps between densities are gradients of convex functions.",
        ],
        key: [
          "**Duality of $L^p$** is a corollary of Radon-Nikodym.",
          "**Martingale of densities** converges to the full density (Kakutani dichotomy).",
          "**Optimal transport:** Brenier's theorem for absolutely continuous measures.",
        ],
        example: [
          "**Product of Gaussians.** $\\bigotimes N(\\theta_i,1)$ and $\\bigotimes N(0,1)$ are equivalent iff $\\sum\\theta_i^2<\\infty$, otherwise mutually singular.",
          "**Dyadic martingale.** For $\\nu$ with density $f$ on $[0,1]$, averages of $f$ over dyadic intervals converge to $f$ a.e. and in $L^1$.",
          "**Transport.** The map pushing $N(0,1)$ to $N(\\mu,\\sigma^2)$ is $x\\mapsto\\mu+\\sigma x$, the gradient of a convex quadratic.",
        ],
        mistakes: [
          "Assuming infinite products of equivalent measures are equivalent.",
          "Expecting transport maps to exist when the source has atoms.",
          "Using martingale convergence without uniform integrability.",
        ],
        formulas: [
          "Kakutani: $\\prod N(\\theta_i,1)\\sim\\prod N(0,1)\\iff\\sum\\theta_i^2<\\infty$",
          "Lévy: $\\frac{d\\nu|_{\\mathcal F_n}}{dP|_{\\mathcal F_n}}\\to\\frac{d\\nu}{dP}$",
          "Brenier: $T=\\nabla\\varphi$, $\\varphi$ convex",
        ],
      },
      quiz: [
        mc("Basics", "$\\nu\\ll\\mu$ means", "$\\mu(A)=0$ implies $\\nu(A)=0$", ["$\\nu(A)=0$ implies $\\mu(A)=0$", "$\\nu\\le\\mu$ on every set", "$\\nu$ and $\\mu$ are singular"], "$\\nu$ has no mass where $\\mu$ has none."),
        mc("Basics", "The Radon-Nikodym derivative $\\frac{d\\nu}{d\\mu}$ is", "the density $f$ with $\\nu(A)=\\int_Af\\,d\\mu$", ["a limit of difference quotients", "the ratio of total masses", "a signed measure"], "Unique $\\mu$-a.e."),
        mc("Key ideas", "The Hahn decomposition splits $X$ into", "a positive set $P$ and a negative set $N$ for $\\nu$", ["a null set and its complement", "two copies of $\\mu$", "finite and infinite parts"], "$\\nu\\ge0$ on $P$, $\\le0$ on $N$."),
        mc("Key ideas", "The Lebesgue decomposition writes $\\nu$ as", "an absolutely continuous part plus a singular part", ["a positive minus a negative part", "a sum of atoms", "a product measure"], "$\\nu=\\nu_{ac}+\\nu_s$."),
        mc("Worked examples", "If $\\nu(A)=\\int_A2x\\,dx$ on $[0,1]$, then $\\nu([\\frac12,1])$ is", "$\\frac34$", ["$\\frac12$", "$\\frac14$", "$1$"], "$1-\\frac14$."),
        mc("Worked examples", "The density of Poisson($2$) probabilities with respect to counting measure at $k=3$ is about", "$0.180$", ["$0.271$", "$0.090$", "$0.135$"], "$e^{-2}\\cdot8/6$."),
        mc("Worked examples", "The likelihood ratio $\\frac{dN(1,1)}{dN(0,1)}(x)$ equals", "$e^{x-1/2}$", ["$e^{x}$", "$e^{-x^2/2}$", "$\\frac12e^x$"], "Ratio of Gaussian densities."),
        mc("Theory and proofs", "Von Neumann's proof of Radon-Nikodym uses", "the Riesz representation theorem in $L^2(\\mu+\\nu)$", ["the Hahn-Banach theorem only", "Fubini's theorem", "Egorov's theorem"], "Represent $g\\mapsto\\int g\\,d\\nu$."),
        mc("Theory and proofs", "Counting measure versus Lebesgue measure on $[0,1]$ shows that", "$\\sigma$-finiteness is needed", ["absolute continuity is not needed", "densities are never unique", "singular measures do not exist"], "Lebesgue $\\ll$ counting but no density."),
        mc("Theory and proofs", "The Cantor function is not absolutely continuous because", "its measure is singular: $F'=0$ a.e. yet $F(1)-F(0)=1$", ["it is discontinuous", "it is decreasing", "it is unbounded"], "All the mass sits on a null set.", true),
        mc("Common mistakes", "The Cantor measure is", "singular to Lebesgue measure but has no atoms", ["absolutely continuous", "a sum of point masses", "equal to Lebesgue measure"], "It lives on a null set without charging points."),
        mc("Common mistakes", "For a signed measure $\\nu$, the 'size' of $\\nu$ is measured by", "the total variation $|\\nu|(X)$", ["$\\nu(X)$", "$\\nu^+(X)-\\nu^-(X)$ only", "the number of atoms"], "For $x\\,dx$ on $[-1,1]$: $\\nu(X)=0$, $|\\nu|(X)=1$."),
        mc("Common mistakes", "A conditional expectation $\\mathbb E[X\\mid\\mathcal G]$ is defined as", "a Radon-Nikodym derivative", ["a limit of averages", "a minimum of norms", "a product measure"], "$\\frac{d\\nu}{dP|_{\\mathcal G}}$ with $\\nu(A)=\\int_AX\\,dP$.", true),
        mc("Quick reference", "The total variation distance between $P$ and $Q$ with densities $p,q$ is", "$\\frac12\\int|p-q|$", ["$\\int(p-q)$", "$\\int pq$", "$\\max(p-q)$"], "Equals $\\sup_A|P(A)-Q(A)|$."),
        mc("Quick reference", "The chain rule for densities is", "$\\frac{d\\lambda}{d\\mu}=\\frac{d\\lambda}{d\\nu}\\cdot\\frac{d\\nu}{d\\mu}$", ["$\\frac{d\\lambda}{d\\mu}=\\frac{d\\lambda}{d\\nu}+\\frac{d\\nu}{d\\mu}$", "$\\frac{d\\lambda}{d\\mu}=\\left(\\frac{d\\nu}{d\\mu}\\right)^2$", "$\\frac{d\\lambda}{d\\mu}=1$"], "For $\\lambda\\ll\\nu\\ll\\mu$."),
      ],
    },
  );

  // ---- Product measures: the two iterated integrals disagree; the unit disk by slices. ----
  const disagree = (() => {
    const ox = 60; const oy = 138; const s = 100;
    let inner = text(240, 14, "f = (x^2 - y^2)/(x^2 + y^2)^2 on the unit square", label("fg-ta", "middle", 12));
    inner += rect(ox, oy - s, s, s, "fg-fill-a", 2) + line(ox, oy, ox + s + 14, oy, "fg-axis") + line(ox, oy, ox, oy - s - 12, "fg-axis");
    for (let i = 1; i < 6; i += 1) { inner += line(ox + 4, oy - i * 16 - 6, ox + s - 4, oy - i * 16 - 6, "fg-b"); }
    inner += rect(190, 40, 100, 34, "fg-fill-b", 4) + text(240, 55, "dx first, then dy", label("fg-t", "middle", 10)) + text(240, 69, "= -pi/4", label("fg-tb", "middle", 12));
    inner += rect(190, 84, 100, 34, "fg-fill-a", 4) + text(240, 99, "dy first, then dx", label("fg-t", "middle", 10)) + text(240, 113, "= +pi/4", label("fg-ta", "middle", 12));
    inner += text(380, 56, "the integral of |f|", label("fg-tc", "middle", 10)) + text(380, 70, "is infinite near", label("fg-tc", "middle", 10)) + text(380, 84, "the origin, so", label("fg-tc", "middle", 10)) + text(380, 98, "Fubini does not apply", label("fg-tc", "middle", 10));
    inner += text(240, 162, "swapping the order changes the answer", label("fg-tb", "middle", 11));
    return FG.svg(inner, "The unit square with horizontal slicing lines and two result boxes: integrating dx first and then dy of the function x squared minus y squared over x squared plus y squared squared gives minus pi over 4, while integrating dy first and then dx gives plus pi over 4, because the absolute value of the function has infinite integral near the origin", { w: 480, h: 176 });
  })();
  const diskSlices = (() => {
    const cx = 150; const cy = 92; const r = 66;
    let inner = text(240, 14, "Cavalieri: area of the unit disk = integral of slice lengths", label("fg-ta", "middle", 12));
    inner += circle(cx, cy, r, "fg-fill-a") + line(cx - r - 10, cy, cx + r + 10, cy, "fg-axis") + line(cx, cy - r - 8, cx, cy + r + 8, "fg-axis");
    [-0.8, -0.5, -0.2, 0.1, 0.4, 0.7].forEach((x) => { const h = Math.sqrt(1 - x * x) * r; inner += line(cx + x * r, cy - h, cx + x * r, cy + h, "fg-b"); });
    inner += text(cx + 0.7 * r + 4, cy - 52, "2 sqrt(1 - x^2)", label("fg-tb", "start", 10));
    inner += text(350, 60, "area = integral of", label("fg-t", "middle", 10)) + text(350, 76, "2 sqrt(1 - x^2) dx", label("fg-t", "middle", 11)) + text(350, 96, "from -1 to 1", label("fg-t", "middle", 10)) + text(350, 122, "= pi", label("fg-tc", "middle", 14));
    return FG.svg(inner, "A unit disk cut by vertical lines, each of length 2 times the square root of 1 minus x squared, whose lengths integrate over x from minus 1 to 1 to give the area pi, an application of Cavalieri's principle and Fubini's theorem", { w: 480, h: 176 });
  })();
  FIGURES["product-measures-tonelli-and-fubini-theorems-cavalieri-counterexamples-and-convolution"] = [
    { section: "Key ideas", caption: "When the absolute value is not integrable, the two iterated integrals can have different values.", svg: disagree },
    { section: "Worked examples", caption: "The area of the disk is the integral of its vertical cross-section lengths.", svg: diskSlices },
  ];

  // ---- Radon-Nikodym: the density 2x; the Cantor function. ----
  const densityFigure = (() => {
    const ox = 60; const oy = 138; const sx = 180; const sy = 46;
    let inner = text(240, 14, "nu has density 2x with respect to Lebesgue measure", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sx + 10, oy, "fg-axis") + line(ox, oy, ox, oy - 2 * sy - 12, "fg-axis");
    inner += path(`M${ox + sx / 2},${oy} L${ox + sx / 2},${oy - sy} L${ox + sx},${oy - 2 * sy} L${ox + sx},${oy} Z`, "fg-fill-b") + line(ox, oy, ox + sx, oy - 2 * sy, "fg-a");
    inner += line(ox, oy - sy, ox + sx, oy - sy, "fg-c", true) + text(ox - 6, oy - sy + 4, "1", label("fg-tm", "end", 10)) + text(ox - 6, oy - 2 * sy + 4, "2", label("fg-tm", "end", 10));
    inner += text(ox + sx / 2, oy + 14, "1/2", label("fg-tm", "middle", 10)) + text(ox + sx, oy + 14, "1", label("fg-tm", "middle", 10));
    inner += text(400, 60, "nu([1/2, 1]) = 3/4", label("fg-tb", "middle", 11)) + text(400, 80, "(the shaded area)", label("fg-tb", "middle", 10)) + text(400, 108, "Lebesgue measure", label("fg-t", "middle", 10)) + text(400, 122, "of [1/2, 1] = 1/2", label("fg-t", "middle", 10));
    return FG.svg(inner, "The line y equals 2x on the interval from 0 to 1 as the Radon-Nikodym density of a measure nu with respect to Lebesgue measure, with the area under the line over the interval from one half to 1 shaded and equal to three quarters, compared with the Lebesgue measure one half of the same interval", { w: 480, h: 176 });
  })();
  const cantorFigure = (() => {
    const ox = 60; const oy = 140; const sx = 180; const sy = 100;
    const P = [[0, 0], [1 / 27, 1 / 8], [2 / 27, 1 / 8], [3 / 27, 1 / 4], [6 / 27, 1 / 4], [7 / 27, 3 / 8], [8 / 27, 3 / 8], [9 / 27, 1 / 2], [18 / 27, 1 / 2], [19 / 27, 5 / 8], [20 / 27, 5 / 8], [21 / 27, 3 / 4], [24 / 27, 3 / 4], [25 / 27, 7 / 8], [26 / 27, 7 / 8], [1, 1]];
    let inner = text(240, 14, "Cantor function (stage 3): flat almost everywhere, yet rises 0 to 1", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sx + 10, oy, "fg-axis") + line(ox, oy, ox, oy - sy - 8, "fg-axis");
    inner += path(P.map(([x, y], i) => `${i === 0 ? "M" : "L"}${FG.n(ox + x * sx)},${FG.n(oy - y * sy)}`).join(" "), "fg-a");
    inner += text(ox + sx, oy + 14, "1", label("fg-tm", "middle", 10)) + text(ox - 6, oy - sy + 4, "1", label("fg-tm", "end", 10)) + text(ox + sx / 2, oy - sy / 2 + 14, "1/2", label("fg-tb", "middle", 10));
    inner += text(400, 56, "F' = 0 almost everywhere", label("fg-t", "middle", 10)) + text(400, 76, "removed length so far:", label("fg-t", "middle", 10)) + text(400, 92, "19/27 and tending to 1", label("fg-tb", "middle", 10)) + text(400, 120, "its measure is singular:", label("fg-tc", "middle", 10)) + text(400, 134, "no density exists", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The third-stage approximation of the Cantor function, a staircase with flat steps at heights one eighth, one quarter, three eighths, one half, five eighths, three quarters and seven eighths joined by short rises, increasing from 0 to 1 while being constant on intervals of total length 19 over 27, showing a continuous function whose measure is singular with respect to Lebesgue measure", { w: 480, h: 176 });
  })();
  FIGURES["radon-nikodym-theorem-signed-measures-hahn-jordan-decompositions-lebesgue-decomposition-singular-measures-and-densities"] = [
    { section: "Key ideas", caption: "A density turns a new measure into an integral against Lebesgue measure.", svg: densityFigure },
    { section: "Worked examples", caption: "The Cantor function is continuous, yet its measure has no density: it lives on a null set.", svg: cantorFigure },
  ];
})();
