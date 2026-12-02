// Built-in topics (Mathematics, graduate, Dynamical systems and ergodic theory, part 1): discrete dynamics and chaos.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "discrete-dynamics-and-chaos-logistic-map-period-doubling-sharkovskii-theorem-lyapunov-exponents-and-symbolic-dynamics",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Discrete Dynamics and Chaos: the Logistic Map, Period Doubling, Sharkovskii's Theorem, Lyapunov Exponents and Symbolic Dynamics",
      keywords: ["discrete dynamical systems and chaos", "logistic map and period doubling cascade", "feigenbaum constant 4.669", "sharkovskii theorem and period three implies chaos", "lyapunov exponent of a one dimensional map", "sensitive dependence on initial conditions", "devaney definition of chaos", "tent map and doubling map", "topological conjugacy of the logistic map and tent map", "symbolic dynamics and shift spaces", "cobweb diagram and stability of fixed points", "schwarzian derivative and singer theorem", "li yorke chaos", "jakobson theorem on absolutely continuous invariant measures"],
      intro: [
        "A **discrete dynamical system** is a space $X$ with a map $f:X\\to X$; the object of study is the **orbit** $x,f(x),f^2(x),\\dots$ and its long-term behavior. The simplest nontrivial examples are maps of an interval, and the **logistic map** $f_r(x)=rx(1-x)$ on $[0,1]$, $0\\le r\\le4$, already shows everything: attracting fixed points, then cycles of period $2,4,8,\\dots$ (period doubling), then **chaos**, with windows of order inside it. A parameter change of a few percent turns a predictable population model into one that is effectively unpredictable.",
        "**Chaos** has several formalizations that agree on the standard examples: **sensitive dependence** on initial conditions, topological transitivity, dense periodic orbits (Devaney), positive **Lyapunov exponent** $\\lambda=\\lim\\frac1n\\sum\\ln|f'(x_i)|>0$, and positive topological entropy. Remarkable universal results organize the subject: **Sharkovskii's theorem** (a continuous map of the interval with a point of period $3$ has points of every period), **Feigenbaum universality** (the ratio $\\delta=4.669\\dots$ of successive period-doubling intervals is the same for every unimodal map), and the conjugacy of the full logistic map $r=4$ with the tent map and with the shift on binary sequences.",
        "This guide analyzes the logistic map with numbers (fixed points, the 2-cycle, the $r=1+\\sqrt6$ bifurcation, Lyapunov exponents $-0.916$ at $r=3.2$ and $\\ln2$ at $r=4$), proves period three implies chaos in outline, uses symbolic dynamics to count periodic orbits, and states the Schwarzian derivative and Jakobson results that describe the structure of the parameter space.",
      ],
      key: [
        "**Fixed points and stability.** For $f_r(x)=rx(1-x)$ the fixed points are $0$ and $p=1-\\frac1r$. A fixed point $p$ is attracting if $|f'(p)|<1$ and repelling if $>1$. Here $f_r'(0)=r$ and $f_r'(p)=2-r$, so $0$ attracts for $0<r<1$, $p$ attracts for $1<r<3$, and at $r=3$ the multiplier is $-1$ (period doubling). The **cobweb diagram** (draw vertical to the graph, horizontal to the diagonal) displays the orbit.",
        "**Period doubling.** For $r>3$ the fixed point $p$ is repelling and a **2-cycle** appears: the points $\\frac{r+1\\pm\\sqrt{(r+1)(r-3)}}{2r}$. Its multiplier is $f'(a)f'(b)=-r^2+2r+4$, which equals $1$ at $r=3$ and $-1$ at $r_2=1+\\sqrt6=3.4495$, where the 2-cycle doubles into a 4-cycle. At $r=3.2$ the 2-cycle is $\\{0.5130,0.7995\\}$ with multiplier $0.16$.",
        "**Feigenbaum universality.** The doubling parameters $r_1=3,r_2=3.4495,r_3=3.5441,r_4=3.5644,\\dots$ converge geometrically to $r_\\infty=3.5699$ with $\\frac{r_k-r_{k-1}}{r_{k+1}-r_k}\\to\\delta=4.6692$ (successive ratios $4.75,4.66,4.67,4.67$). The same $\\delta$ and the scaling factor $\\alpha=-2.5029$ occur for every smooth unimodal map with a quadratic maximum: a renormalization fixed point explains it.",
        "**Lyapunov exponent.** For a map of the line $\\lambda(x)=\\lim_n\\frac1n\\sum_{i<n}\\ln|f'(x_i)|$. Attracting cycles give $\\lambda<0$ (at $r=3.2$: $\\frac{\\ln0.16}2=-0.916$), and $\\lambda>0$ means nearby orbits separate exponentially: sensitive dependence. For $r=4$, $\\lambda=\\ln2=0.693$, so two orbits starting $10^{-10}$ apart separate to distance $0.1$ in about $\\frac{\\ln10^9}{\\ln2}=30$ steps.",
        "**$r=4$ is completely chaotic.** The substitution $x=\\sin^2\\frac{\\pi\\theta}2$ conjugates $f_4$ to the **tent map** $T(\\theta)=1-|1-2\\theta|$ (check: $\\theta=0.2$ gives $x=\\sin^2(0.1\\pi)=0.0955$ and $f_4(x)=0.3455=\\sin^2(0.2\\pi)$, the image of $T(0.2)=0.4$). Hence $f_4$ has $2^n$ points of period dividing $n$, dense periodic points, a dense orbit, and the invariant density $\\frac1{\\pi\\sqrt{x(1-x)}}$.",
        "**Windows and period three.** Inside the chaotic region there are periodic windows; the largest is the period-3 window beginning at $r=1+\\sqrt8=3.8284$ with a saddle-node bifurcation. **Sharkovskii's order** $3\\triangleright5\\triangleright7\\triangleright\\dots\\triangleright2\\cdot3\\triangleright2\\cdot5\\triangleright\\dots\\triangleright2^2\\triangleright2\\triangleright1$: if a continuous interval map has a point of period $m$, it has a point of period $n$ for every $n$ after $m$ in the order. Period $3$ implies every period (Li-Yorke: \"period three implies chaos\").",
        "**Symbolic dynamics.** For the doubling map $x\\mapsto2x\\bmod1$ the binary expansion turns the dynamics into the shift $\\sigma$ on sequences $\\{0,1\\}^{\\mathbb N}$. The shift has $2^n$ points with $\\sigma^nx=x$, dense periodic points, and a dense orbit (a sequence containing every finite word), and two sequences agreeing on the first $k$ symbols stay within $2^{-k}$: expansion by factor $2$ is exactly sensitivity.",
        "**Devaney chaos.** A map $f:X\\to X$ on a metric space is chaotic if it is topologically transitive (a dense orbit), has dense periodic points, and has sensitive dependence (some $\\delta>0$ such that every neighborhood contains a point whose orbit separates by $\\delta$). For maps of an interval the first two imply the third (Banks et al.). Positive Lyapunov exponent is a different, metric notion.",
        "**Parameter space.** Singer's theorem: if the Schwarzian $Sf=\\frac{f'''}{f'}-\\frac32\\left(\\frac{f''}{f'}\\right)^2<0$ then each attracting cycle attracts a critical point, so a unimodal map has at most one attracting cycle. For the logistic map $Sf_r=-\\frac6{(1-2x)^2}<0$. **Jakobson's theorem:** for a set of parameters of positive measure near $r=4$ the map has an absolutely continuous invariant measure and positive Lyapunov exponent; the other typical parameters have attracting cycles (Lyubich: almost every parameter is one or the other).",
      ],
      theory: [
        "**Stability of a fixed point.** If $f(p)=p$ and $|f'(p)|<1$ there is a neighborhood $U$ of $p$ with $|f(x)-p|\\le k|x-p|$, $k<1$, so $f^n(x)\\to p$ exponentially; if $|f'(p)|>1$ orbits leave a neighborhood. When $|f'(p)|=1$ the higher derivatives decide (a tangent bifurcation at $f'=1$, period doubling at $f'=-1$). For a cycle of length $m$ the multiplier is the product of $f'$ along the cycle, which is also the derivative of $f^m$ at each cycle point.",
        "**Period doubling bifurcation.** Let $f_\\mu$ have fixed point $p(\\mu)$ with $f_{\\mu_0}'(p)=-1$ and nondegenerate crossing $\\frac d{d\\mu}f_\\mu'(p)\\ne0$. Then $f^2$ has $f^2{}'(p)=1$ and a pitchfork bifurcation of $f^2$ occurs: a 2-cycle is born, stable (supercritical) when the Schwarzian-type quantity $-\\frac12f'''-\\frac34(f'')^2<0$ holds at the bifurcation. The logistic map at $r=3$ is supercritical.",
        "**Sharkovskii's theorem and its proof idea.** Let $f:I\\to I$ be continuous with a period-3 orbit $a<b<c$. Then (say) $f(a)=b$, $f(b)=c$, $f(c)=a$, so $f([a,b])\\supset[b,c]$ and $f([b,c])\\supset[a,c]$. These **covering relations** make a Markov graph $A\\to B$, $B\\to A,B$ with the loop $B\\to B$; a path of length $n$ around loops (the loop $B\\to B\\to\\dots\\to B\\to A\\to B$) is realized by a periodic point by the intermediate value theorem (a closed interval mapping onto itself has a fixed point). One gets a period-$n$ orbit for each $n$, then a period-$n$ orbit that is not of smaller period by choosing the loop to avoid shorter ones.",
        "**Conjugacy and chaos transfer.** If $h:X\\to Y$ is a homeomorphism with $h\\circ f=g\\circ h$, then $f,g$ have the same periodic point counts, transitivity and chaos (but not necessarily the same Lyapunov exponents unless $h$ is smooth enough). Since $x=\\sin^2\\frac{\\pi\\theta}2$ is a homeomorphism of $[0,1]$ taking $T$ to $f_4$, all topological properties of the tent map (counted below) transfer to the logistic map at $r=4$. The tent map is a factor of the shift, and the shift is the full symbolic model of both.",
        "**Lyapunov exponent as an average and Birkhoff.** If $\\mu$ is an invariant measure for $f$ then Birkhoff's theorem gives $\\lambda(x)=\\int\\ln|f'|d\\mu$ for $\\mu$-a.e. $x$ when $\\mu$ is ergodic. For $r=4$ and $\\mu=\\frac{dx}{\\pi\\sqrt{x(1-x)}}$ this integral is $\\ln2$: a computation with the tent-map conjugacy, where $|T'|=2$ everywhere and $\\mu$ becomes Lebesgue measure. A positive exponent for a set of positive Lebesgue measure of starting points (as in Jakobson's theorem) is much stronger than for one special orbit.",
        "**Period doubling renormalization.** Let $\\mathcal T g(x)=\\alpha\\,g(g(x/\\alpha))$. Feigenbaum and Coullet-Tresser conjectured, and Lanford (computer-assisted) and Sullivan, McMullen, Lyubich proved, that $\\mathcal T$ has a hyperbolic fixed point $g^*$ in the space of unimodal maps with quadratic critical point, with a one-dimensional unstable manifold whose expansion rate is $\\delta=4.6692016\\dots$ and the scaling $\\alpha=g^*(1)^{-1}=-2.5029\\dots$; every one-parameter family crosses the stable manifold transversally, hence the universal ratio of period-doubling intervals.",
      ],
      proofs: [
        "**Fixed points of the logistic map.** $f_r(x)=x$ gives $x(rx-(r-1))=0$ so $x=0$ or $p=\\frac{r-1}r$. Derivatives: $f_r'(x)=r(1-2x)$ so $f_r'(0)=r$, $f_r'(p)=r(1-\\frac{2(r-1)}r)=r-2r+2=2-r$ ✓. At $r=2.5$: $p=0.6$, multiplier $-0.5$ and the orbit converges oscillating (starting at $0.2$: $0.4,0.6,0.6$ exactly at this $r$); at $r=2.9$ the multiplier is $-0.9$ and convergence is slow; at $r=3.2$ the multiplier $-1.2$ repels.",
        "**The 2-cycle.** $f^2(x)=x$ has the factor $rx^2-(r+1)x+(r+1)=0$ after removing the fixed points. Solutions $x=\\frac{r+1\\pm\\sqrt{(r+1)^2-4(r+1)}}{2r}=\\frac{r+1\\pm\\sqrt{(r+1)(r-3)}}{2r}$, real exactly for $r>3$. At $r=3.2$: $\\sqrt{4.2\\cdot0.2}=0.9165$ and the points are $\\frac{4.2\\pm0.9165}{6.4}=0.7995,0.5130$ ✓. Multiplier: $f'(a)f'(b)=r^2(1-2a)(1-2b)=r^2(1-2(a+b)+4ab)$ with $a+b=\\frac{r+1}r$, $ab=\\frac{r+1}{r^2}$: $r^2-2r(r+1)+4(r+1)=-r^2+2r+4$ ✓. Setting it equal to $-1$: $r^2-2r-5=0$, $r=1+\\sqrt6=3.4495$ ✓; at $r=3.2$ it is $-10.24+6.4+4=0.16$ ✓.",
        "**Lyapunov exponent at $r=4$.** With $x=\\sin^2\\frac{\\pi\\theta}2$ the tent map has $|T'|=2$ at every point, and the conjugacy preserves Lebesgue measure on $\\theta$ as the image measure $\\frac{dx}{\\pi\\sqrt{x(1-x)}}$ (since $\\frac{dx}{d\\theta}=\\frac\\pi2\\sin\\pi\\theta=\\pi\\sqrt{x(1-x)}$). Then $\\lambda=\\int\\ln|f_4'(x)|d\\mu=\\int_0^1\\ln|4-8x|\\,\\frac{dx}{\\pi\\sqrt{x(1-x)}}=\\ln 2$: the $\\theta$-picture gives $\\ln|T'|=\\ln2$ directly for every orbit, and the derivative of the conjugacy contributes a coboundary that averages to zero. Numerically $\\frac1n\\sum\\ln|4-8x_i|$ for $n=2\\times10^5$ gives $0.693$ ✓.",
        "**Sensitive dependence, numerically.** For $r=4$ start at $x_0=0.3$ and $y_0=0.3+10^{-10}$. Since $\\lambda=\\ln2$, the separation grows like $10^{-10}\\cdot2^n$, reaching $0.1$ at $n\\approx\\log_2(10^9)=29.9$; direct iteration with double precision shows the orbits differ by more than $0.1$ at $n=30$ ✓. Consequently forecasting $60$ steps ahead needs $\\approx10^{-18}$ relative precision, beyond double precision: finite precision limits prediction to about $\\frac{\\ln(1/\\text{error})}\\lambda$ steps.",
        "**Counting periodic points.** The doubling map $D(x)=2x\\bmod1$ satisfies $D^n(x)=x$ iff $2^nx-x\\in\\mathbb Z$, i.e. $x=\\frac k{2^n-1}$, $k=0,\\dots,2^n-2$ (on the circle): $2^n-1$ solutions. The shift on $\\{0,1\\}^{\\mathbb N}$ has $2^n$ points of period dividing $n$ (the sequences $(w)^\\infty$ with $|w|=n$), the discrepancy of one being the two sequences $0^\\infty$ and $1^\\infty$ that represent the same point $0\\sim1$ of the circle. For the tent map $T^n$ has $2^n$ branches each mapping onto $[0,1]$, hence $2^n$ fixed points. The number of **prime** orbits of period $n$ is $\\frac1n\\sum_{d|n}\\mu(\\frac nd)2^d$: for $n=3$ it is $\\frac{8-2}3=2$ orbits, i.e. $6$ points of exact period $3$.",
        "**Period three implies every period.** Let $f(a)=b$, $f(b)=c$, $f(c)=a$ with $a<b<c$. Put $A=[a,b]$, $B=[b,c]$. Then $f(A)\\supset B$ and $f(B)\\supset A\\cup B$. Because $f(B)\\supset B$ there is a fixed point in $B$ (period 1). For $n\\ge2$ consider the loop $B\\to B\\to\\dots\\to B\\to A\\to B$ of length $n$ ($n-2$ copies of $B\\to B$ then $B\\to A\\to B$): by the covering lemma there is a point $x\\in B$ with $f^k(x)\\in B$ for $k<n-1$, $f^{n-1}(x)\\in A$ and $f^n(x)=x$. Its period is exactly $n$: it is not a point of $B$ for all $k$ unless it equals the fixed point, which is excluded by a short argument at the endpoints. Hence $f$ has points of all periods ✓ (Li-Yorke 1975; Sharkovskii 1964 gave the full ordering).",
      ],
      example: [
        "**Population models and ecology.** The logistic recursion models a species with discrete generations: $x_n$ is the population as a fraction of capacity and $r$ the growth rate. Experiments on flour beetles and insect populations with high growth rates show the predicted cycles and irregular fluctuations; fisheries models (Ricker $x_{n+1}=x_ne^{r(1-x_n)}$) have the same period-doubling route to chaos, which limits what long-term forecasts of a stock can promise.",
        "**Random number generation and cryptography.** Chaotic maps ($r=4$ logistic, tent, Henon) were proposed as pseudorandom generators because of sensitive dependence and invariant densities; in floating point they lose properties (short cycles, correlations), a practical reminder that the dynamics of a computed orbit is a different system from the mathematical map; chaos-based ciphers have been broken for this reason.",
        "**Physics and electronics.** A driven nonlinear circuit (a diode resonator, Chua's circuit) and a dripping faucet were among the first laboratory systems in which period doubling with the Feigenbaum ratio $\\approx4.7$ was measured (Libchaber for convecting helium; Linsay for a diode circuit), the first quantitative experimental confirmation of an abstract universality theory.",
      ],
      mistakes: [
        "Treating \"chaotic\" as \"random\": the logistic map is deterministic and its orbit is a function of the initial point; chaos means sensitivity with a bounded, structured attractor, not the absence of rules.",
        "Believing every $r$ above $r_\\infty=3.5699$ is chaotic: there are periodic windows (period 3 from $3.8284$, and infinitely many others), and for the logistic family the chaotic parameters have positive measure but the periodic ones are open and dense.",
        "Using positive Lyapunov exponent at a single orbit as proof of chaos in the system: the exponent depends on the point or invariant measure, and a numerically computed exponent for a long orbit can be misleading near windows (transient chaos).",
        "Forgetting the fixed point multiplier convention: for a cycle of length $m$ it is the product of $f'$ over the cycle, not one value of $f'$.",
        "Believing Sharkovskii's theorem holds for any dynamical system: it needs a continuous map of an interval (or the real line); on the circle or in the plane period 3 does not force other periods (a rotation of order $3$ is a counterexample).",
      ],
      formulas: [
        "$f_r(x)=rx(1-x)$: fixed points $0$, $1-\\frac1r$; $f_r'(p)=2-r$; 2-cycle $\\frac{r+1\\pm\\sqrt{(r+1)(r-3)}}{2r}$ with multiplier $-r^2+2r+4$; $r_2=1+\\sqrt6$",
        "$\\delta=\\lim\\frac{r_k-r_{k-1}}{r_{k+1}-r_k}=4.6692$, $\\alpha=-2.5029$, $r_\\infty=3.5699$; period-3 window starts at $1+\\sqrt8=3.8284$",
        "Lyapunov $\\lambda=\\lim\\frac1n\\sum\\ln|f'(x_i)|$; $\\lambda(f_4)=\\ln2$; conjugacy $x=\\sin^2\\frac{\\pi\\theta}2$ to the tent map $T(\\theta)=1-|1-2\\theta|$",
        "Schwarzian $Sf=\\frac{f'''}{f'}-\\frac32\\left(\\frac{f''}{f'}\\right)^2$; $Sf_r=-\\frac6{(1-2x)^2}$; prime orbits of period $n$ for the doubling map: $\\frac1n\\sum_{d|n}\\mu(\\frac nd)2^d$",
      ],
      deep: {
        intro: [
          "**Kneading theory, topological entropy and universality.** For a unimodal map the **kneading sequence** (the itinerary of the critical value in the symbols $L,R,C$) is a complete invariant of the combinatorics; Milnor and Thurston showed that topological entropy $h(f_r)$ increases monotonically with $r$ (proved for the quadratic family by Douady-Hubbard and Milnor-Thurston using complex dynamics), is $0$ for $r\\le r_\\infty$, and equals $\\ln2$ at $r=4$; the entropy at the period-3 window onset is $\\ln\\frac{1+\\sqrt5}2=0.481$, the log of the golden mean.",
          "**Complex dynamics and regularity of parameters.** The quadratic family $z\\mapsto z^2+c$ and the Mandelbrot set organize the real logistic bifurcations: real period doubling corresponds to the main cardioid and the chain of bulbs along the real axis. Lyubich and Graczyk-Swiatek proved that in the real quadratic family hyperbolic (periodic-attractor) parameters are open and dense, and Lyubich proved that almost every parameter is regular or stochastic; the Fatou-type conjecture of density of hyperbolicity in the complex quadratic family remains open (MLC, local connectivity of the Mandelbrot set).",
        ],
        key: [
          "**Kneading and entropy.** Topological entropy of unimodal maps is monotone in $r$ and equals $\\ln2$ at $r=4$.",
          "**Density of hyperbolicity.** Periodic attractors are open and dense in the real quadratic family (Lyubich, Graczyk-Swiatek).",
          "**Mandelbrot set.** Real bifurcations are the real slice of the Mandelbrot set; MLC is open.",
        ],
        example: [
          "**Golden mean at the period-3 onset.** At $r=1+\\sqrt8$ the map has a period-3 saddle-node with topological entropy $\\ln\\frac{1+\\sqrt5}2=0.481$, since the Markov graph $A\\to B$, $B\\to A,B$ has transition matrix with largest eigenvalue $\\frac{1+\\sqrt5}2$: the number of periodic points of period dividing $n$ in the invariant set grows like $\\varphi^n$ (the golden mean, from the trace of the matrix $\\begin{pmatrix}0&1\\\\1&1\\end{pmatrix}^n$).",
          "**Misiurewicz parameters.** At parameters where the critical orbit lands on a repelling periodic point after finitely many steps (a countable set accumulating at $r=4$), the map has an absolutely continuous invariant measure (Misiurewicz, Thieullen-Tresser-Young); the endpoint $r=4$ itself is the simplest case.",
          "**Intermittency.** Just before the period-3 window ($r=3.8282$) the orbit spends long laminar stretches near the ghost of the period-3 orbit with bursts of chaos; the mean laminar length scales like $(r_c-r)^{-1/2}$ (type-I intermittency, Pomeau-Manneville).",
        ],
        mistakes: [
          "Assuming entropy is positive for all $r>3$: the entropy is $0$ for $r\\le r_\\infty$ (including every cycle of period $2^k$) and positive only after the accumulation point.",
          "Reading numerical bifurcation diagrams as proof of structure: floating point and finite iteration counts hide very narrow windows, and the width of windows near chaos can be extremely small.",
          "Thinking real dynamics is simpler than complex: many real results (density of hyperbolicity) were proved only by passing to complex quadratic polynomials.",
        ],
        formulas: [
          "unimodal map: kneading sequence over $\\{L,C,R\\}$; $h(f_r)=0$ for $r\\le r_\\infty$, $h(f_4)=\\ln2$; period-3 onset $h=\\ln\\varphi$, $\\varphi=\\frac{1+\\sqrt5}2$",
          "renormalization $\\mathcal Tg(x)=\\alpha g(g(x/\\alpha))$; fixed point $g^*$ with $\\alpha=-2.5029$; unstable eigenvalue $\\delta=4.6692$",
          "type-I intermittency: laminar length $\\sim(r_c-r)^{-1/2}$",
        ],
      },
      quiz: [
        mc("Basics", "The nonzero fixed point of $f_r(x)=rx(1-x)$ is", "$1-\\frac1r$", ["$\\frac1r$", "$\\frac r4$", "$r-1$"], "Solve $rx(1-x)=x$: $x=\\frac{r-1}r$."),
        mc("Basics", "A fixed point is attracting when", "$|f'(p)|<1$", ["$f'(p)>1$", "$f'(p)=0$ only", "$f(p)=0$"], "Contraction near $p$."),
        mc("Key ideas", "The first period-doubling of the logistic map occurs at $r=$", "$3$", ["$2$", "$4$", "$3.5699$"], "$f'(p)=2-r=-1$."),
        mc("Key ideas", "The Feigenbaum constant is about", "$4.669$", ["$2.718$", "$3.14$", "$1.618$"], "Ratio of successive doubling intervals."),
        mc("Worked examples", "The Lyapunov exponent of $f_4$ is", "$\\ln2$", ["$0$", "$\\ln4$", "$-\\ln2$"], "Conjugate to the tent map with slope $2$."),
        mc("Worked examples", "At $r=3.2$ the 2-cycle multiplier is", "$0.16$", ["$-1.2$", "$1$", "$-1$"], "$-r^2+2r+4$."),
        mc("Worked examples", "Orbits at $r=4$ starting $10^{-10}$ apart separate to $0.1$ after about", "$30$ steps", ["$3$ steps", "$300$ steps", "never"], "$\\log_2(10^9)\\approx30$."),
        mc("Theory and proofs", "Sharkovskii's theorem says a continuous interval map with a period-3 point", "has points of every period", ["is conjugate to a rotation", "has no fixed point", "has only even periods"], "Three is first in the order."),
        mc("Theory and proofs", "The logistic map at $r=4$ is conjugate to", "the tent map", ["a rotation", "$x\\mapsto x+1$", "the identity"], "$x=\\sin^2\\frac{\\pi\\theta}2$."),
        mc("Theory and proofs", "Negative Schwarzian derivative implies", "each attracting cycle attracts a critical point", ["no chaos", "no fixed points", "infinitely many attracting cycles"], "Singer's theorem."),
        mc("Common mistakes", "Chaos in a deterministic map means", "sensitive dependence with structure, not randomness", ["the map is random", "no periodic orbits", "orbits are unbounded"], "The rule is exact."),
        mc("Common mistakes", "Every $r>3.5699$ gives a chaotic orbit", "false: periodic windows exist, e.g. period 3 from $3.8284$", ["true", "true for $r<4$ only", "true for rational $r$"], "Windows of order inside chaos.", true),
        mc("Common mistakes", "Sharkovskii's theorem applies to maps of the circle", "false: a rotation by one third has period 3 only", ["true", "true for homeomorphisms", "true for all continuous maps"], "It needs an interval."),
        mc("Quick reference", "The 2-cycle of the logistic map exists for", "$r>3$", ["$r>1$", "$r>4$", "$r>3.5$"], "$\\sqrt{(r+1)(r-3)}$ is real."),
        mc("Quick reference", "The period-3 window begins at", "$1+\\sqrt8=3.8284$", ["$3.5699$", "$4$", "$3$"], "Saddle-node bifurcation."),
      ],
    },
  );

  // ---- Figures: cobweb at r = 3.2 converging to the 2-cycle; the bifurcation diagram computed by iterating the map. ----
  const cobweb = (() => {
    const r = 3.2; const ox = 28; const oy = 150; const s = 128;
    const fx = (x) => r * x * (1 - x);
    let inner = text(240, 14, "Cobweb for f(x) = 3.2 x (1 - x): the orbit spirals onto the 2-cycle", label("fg-ta", "middle", 11));
    inner += line(ox, oy, ox + s, oy, "fg-axis") + line(ox, oy, ox, oy - s, "fg-axis") + line(ox, oy, ox + s, oy - s, "fg-axis");
    let d = "";
    for (let k = 0; k <= 60; k += 1) { const x = k / 60; d += (k === 0 ? "M" : "L") + (ox + x * s).toFixed(1) + " " + (oy - Math.min(fx(x), 1) * s).toFixed(1) + " "; }
    inner += path(d, "fg-a");
    let x = 0.2; let dd = "M" + (ox + x * s).toFixed(1) + " " + oy;
    for (let k = 0; k < 14; k += 1) { const y = fx(x); dd += " L" + (ox + x * s).toFixed(1) + " " + (oy - y * s).toFixed(1) + " L" + (ox + y * s).toFixed(1) + " " + (oy - y * s).toFixed(1); x = y; }
    inner += path(dd, "fg-b");
    inner += circle(ox + 0.513 * s, oy - 0.7995 * s, 3.5, "fg-fill-c") + circle(ox + 0.7995 * s, oy - 0.513 * s, 3.5, "fg-fill-c");
    inner += text(ox + s + 10, oy - 6, "x", label("fg-tm", "start", 10)) + text(ox - 4, oy - s - 4, "f(x)", label("fg-tm", "middle", 10));
    inner += text(300, 60, "fixed point 0.6875,", label("fg-tb", "start", 11));
    inner += text(300, 76, "multiplier 2 - r = -1.2", label("fg-tb", "start", 11)) + text(300, 98, "2-cycle {0.5130, 0.7995}", label("fg-tc", "start", 11));
    inner += text(300, 114, "multiplier 0.16, so it attracts", label("fg-tc", "start", 11));
    inner += text(300, 138, "start x0 = 0.2 (orange path)", label("fg-tm", "start", 10));
    return FG.svg(inner, "A cobweb diagram on the unit square showing the parabola for the logistic map with r equal to three point two, the diagonal, and an orange staircase path that spirals out from the repelling fixed point onto a square shaped two cycle marked with green dots", { w: 480, h: 176 });
  })();
  const bifurcation = (() => {
    const x0 = 36; const x1 = 452; const y0 = 28; const y1 = 152; const rmin = 2.8; const rmax = 4;
    let inner = text(240, 14, "Bifurcation diagram of the logistic map, r from 2.8 to 4", label("fg-ta", "middle", 11));
    inner += line(x0, y1, x1, y1, "fg-axis") + line(x0, y1, x0, y0, "fg-axis");
    const px = new Set();
    for (let k = 0; k < 340; k += 1) {
      const r = rmin + (rmax - rmin) * k / 339; let x = 0.5;
      for (let i = 0; i < 400; i += 1) x = r * x * (1 - x);
      for (let i = 0; i < 90; i += 1) { x = r * x * (1 - x); px.add(Math.round(x0 + (x1 - x0) * k / 339) + "," + Math.round(y1 - x * (y1 - y0))); }
    }
    px.forEach((v) => { const [a, b] = v.split(",").map(Number); inner += rect(a, b, 1, 1, "fg-fill-a"); });
    const mark = (r, name, cls) => { const x = x0 + (x1 - x0) * (r - rmin) / (rmax - rmin); return line(x, y1, x, y1 + 5, "fg-axis") + text(x, y1 + 16, name, label(cls, "middle", 9)); };
    inner += mark(3, "3", "fg-tm") + mark(3.4495, "3.449", "fg-tm") + mark(3.5699, "3.570", "fg-tb") + mark(3.8284, "3.828", "fg-tc") + mark(4, "4", "fg-tm");
    inner += text(x0 + 4, y0 + 6, "x", label("fg-tm", "start", 10)) + text(x1 + 4, y1 + 4, "r", label("fg-tm", "start", 10));
    inner += text(x0 + 40, y0 + 26, "fixed point", label("fg-tm", "start", 10)) + text(332, y0 + 8, "period-3 window", label("fg-tc", "middle", 9));
    return FG.svg(inner, "The bifurcation diagram of the logistic map, a single curve that splits into two branches at r equal to three, then four, then eight, accumulating at three point five seven where a dense chaotic band begins, with a white period three window near three point eight three", { w: 480, h: 176 });
  })();
  FIGURES["discrete-dynamics-and-chaos-logistic-map-period-doubling-sharkovskii-theorem-lyapunov-exponents-and-symbolic-dynamics"] = [
    { section: "Key ideas", caption: "Cobweb diagram at r = 3.2: the repelling fixed point is replaced by an attracting 2-cycle.", svg: cobweb },
    { section: "Worked examples", caption: "Bifurcation diagram: period doubling accumulates at 3.5699, then chaos with periodic windows.", svg: bifurcation },
  ];
})();
