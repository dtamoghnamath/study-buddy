// Built-in topics (Mathematics, graduate, Probability theory (measure-theoretic), part 4): Brownian motion.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "brownian-motion-construction-reflection-principle-quadratic-variation-path-properties-and-donsker-invariance",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Brownian Motion: Construction, Reflection Principle, Quadratic Variation, Path Properties and Donsker Invariance",
      keywords: ["brownian motion definition and construction", "wiener process", "reflection principle for brownian motion", "hitting time of a level by brownian motion", "quadratic variation of brownian motion", "brownian motion is nowhere differentiable", "donsker invariance principle", "arcsine law for brownian motion", "law of the iterated logarithm", "brownian bridge and scaling", "brownian motion exit time from an interval", "recurrence and transience of brownian motion"],
      intro: [
        "**Brownian motion** $(B_t)_{t\\ge0}$ is the continuous-time limit of a random walk and the central object of stochastic analysis. It is a process with $B_0=0$, **independent increments**, $B_t-B_s\\sim N(0,t-s)$ for $s<t$, and **continuous sample paths**. Equivalently it is the Gaussian process with mean $0$ and covariance $\\operatorname{Cov}(B_s,B_t)=\\min(s,t)$ with continuous paths.",
        "Its sample paths are surprising: continuous everywhere but differentiable nowhere, of unbounded variation, yet with finite **quadratic variation** $[B]_t=t$. It has exact scaling symmetries, the Markov property (also at stopping times), and it is a martingale. The **reflection principle** gives the law of its running maximum and of hitting times, and **Donsker's theorem** says every centred finite-variance random walk, suitably rescaled, converges to it.",
        "This guide constructs Brownian motion, proves the reflection principle and the quadratic variation theorem, derives exit probabilities by martingales, and states the key path properties (law of the iterated logarithm, arcsine laws, recurrence in dimensions one and two).",
      ],
      key: [
        "**Definition.** $B_0=0$; for $0=t_0<t_1<\\dots<t_k$ the increments $B_{t_i}-B_{t_{i-1}}$ are independent $N(0,t_i-t_{i-1})$; $t\\mapsto B_t$ is continuous. Covariance: $\\operatorname{Cov}(B_s,B_t)=\\min(s,t)$. Example: $\\operatorname{Var}(B_1+B_2)=\\operatorname{Var}B_1+\\operatorname{Var}B_2+2\\min(1,2)=1+2+2=5$.",
        "**Symmetries.** Scaling: $\\frac1{\\sqrt c}B_{ct}$ is again a Brownian motion; time inversion: $tB_{1/t}$ is a Brownian motion; reflection: $-B$ is one; the Markov property: $B_{t+s}-B_t$ is a Brownian motion independent of $\\mathcal F_t$, also at stopping times (**strong Markov**).",
        "**Martingales.** $B_t$, $B_t^2-t$ and $\\exp(\\theta B_t-\\theta^2t/2)$ are martingales. By Levy's characterization a continuous martingale with $M_0=0$ and $M_t^2-t$ a martingale is a Brownian motion.",
        "**Reflection principle.** For $a>0$ and $T_a=\\inf\\{t:B_t=a\\}$: $P(\\max_{s\\le t}B_s\\ge a)=2P(B_t\\ge a)$. So $T_a$ has density $\\frac a{\\sqrt{2\\pi t^3}}e^{-a^2/2t}$, is finite a.s. but $E[T_a]=\\infty$. Numbers: $P(\\max_{s\\le1}B_s\\ge1)=2(1-\\Phi(1))=0.3173$; $P(T_1\\le4)=2(1-\\Phi(0.5))=0.6171$.",
        "**Quadratic variation.** For partitions $\\Pi_n$ of $[0,t]$ with mesh $\\to0$: $\\sum(B_{t_{i}}-B_{t_{i-1}})^2\\to t$ in $L^2$ (a.s. along dyadic partitions). Consequently the total variation is infinite a.s., and paths are not of bounded variation: the Riemann-Stieltjes integral $\\int f\\,dB$ cannot be defined pathwise, which forces the Ito integral.",
        "**Path regularity.** Paths are Holder continuous of every order $\\alpha<\\tfrac12$ (Kolmogorov-Chentsov) but not of order $\\tfrac12$ or better; they are **nowhere differentiable** a.s.; zeros $\\{t:B_t=0\\}$ form a perfect set of Lebesgue measure zero; local maxima are dense. Law of the iterated logarithm: $\\limsup_{t\\to\\infty}\\frac{B_t}{\\sqrt{2t\\log\\log t}}=1$ a.s.",
        "**Exit from an interval.** For $T=$ exit time of $(-a,b)$: $P(B_T=b)=\\frac a{a+b}$ and $E[T]=ab$ (optional stopping on $B_t$ and $B_t^2-t$). For $a=1$, $b=2$: $P(\\text{exit at }2)=\\frac13$ and $E[T]=2$.",
        "**Arcsine laws.** The last zero before time $1$, the time spent positive, and the time of the maximum all have the arcsine density $\\frac1{\\pi\\sqrt{x(1-x)}}$ on $(0,1)$. For example $P(L\\le\\tfrac14)=\\frac2\\pi\\arcsin\\tfrac12=\\frac13$.",
        "**Donsker's invariance principle.** For i.i.d. $\\xi_i$ with mean $0$, variance $1$, the interpolated walk $\\frac1{\\sqrt n}S_{\\lfloor nt\\rfloor}$ converges in law in $C[0,1]$ to $B$. Hence $\\max_{k\\le n}S_k/\\sqrt n\\Rightarrow|B_1|$ and the Kolmogorov-Smirnov statistic converges to the supremum of a Brownian bridge. In dimension $1$ and $2$ Brownian motion is **recurrent**; in dimension $\\ge3$ it is transient ($|B_t|\\to\\infty$).",
      ],
      theory: [
        "**Levy's construction.** On dyadic times define $B$ on $[0,1]$ by successive midpoint refinements: given $B_{k/2^n}$, set $B_{(2k+1)/2^{n+1}}$ to the average of its neighbours plus an independent $N(0,2^{-(n+2)})$ correction $Z$. The corrections at level $n$ are at most $c\\sqrt{n2^{-n}}$ with summable failure probabilities (Borel-Cantelli), so the piecewise linear approximations converge uniformly a.s. to a continuous Gaussian process with the right covariance.",
        "**Strong Markov and reflection.** At the stopping time $T_a$ the process $B_{T_a+s}-a$ is a Brownian motion independent of $\\mathcal F_{T_a}$, and so is its reflection. Pasting the original path before $T_a$ with the reflected path after $T_a$ gives a measure-preserving bijection between paths that hit $a$ and end below $a$ and paths that end above $a$, which proves the reflection identity.",
        "**Quadratic variation.** With $\\Delta_i=B_{t_i}-B_{t_{i-1}}$ and $\\sum(t_i-t_{i-1})=t$: $E[\\sum\\Delta_i^2]=t$ and $\\operatorname{Var}(\\sum\\Delta_i^2)=\\sum2(t_i-t_{i-1})^2\\le2t\\cdot\\text{mesh}\\to0$ (since $\\operatorname{Var}\\Delta^2=2(\\mathrm{length})^2$ for a Gaussian). So the sum converges to $t$ in $L^2$.",
        "**Nowhere differentiability.** If $B$ were differentiable at $t$ with derivative bounded by $M$, then three consecutive increments at scale $\\delta$ near $t$ would all be at most $7M\\delta$. For fixed scale $\\delta=1/n$ this event has probability at most $n\\cdot P(|N(0,\\delta)|\\le7M\\delta)^3\\sim n\\cdot(c\\sqrt\\delta)^3=cn^{-1/2}\\to0$ (Paley-Wiener-Zygmund / Dvoretzky-Erdos-Kakutani).",
        "**Law of the iterated logarithm.** Using the reflection principle, $P(\\max_{s\\le t}B_s\\ge a)\\le2e^{-a^2/2t}$ and a Borel-Cantelli argument along the geometric times $t_k=\\theta^k$ gives the upper bound; the lower bound uses independent increments over very sparse times and Borel-Cantelli II.",
        "**Recurrence.** In dimension $d$, $|B_t|^{2-d}$ (for $d\\ge3$) and $\\log|B_t|$ (for $d=2$) are harmonic functions of $B$, hence local martingales. The exit probabilities of an annulus, computed by optional stopping, show the walk hits any ball infinitely often when $d\\le2$ (neighbourhood recurrence in $d=2$, no point hit), and tends to infinity when $d\\ge3$.",
      ],
      proofs: [
        "**Reflection principle.** For $a>0$: $P(\\max_{s\\le t}B_s\\ge a)=P(T_a\\le t)=P(T_a\\le t,B_t\\ge a)+P(T_a\\le t,B_t<a)$. By the strong Markov property and the symmetry of the future increments, the two terms are equal, and $P(T_a\\le t,B_t\\ge a)=P(B_t\\ge a)$ since $B_t\\ge a$ already forces $T_a\\le t$. So $P(T_a\\le t)=2P(B_t\\ge a)=2(1-\\Phi(a/\\sqrt t))$: for $a=1$, $t=1$: $0.3173$ ✓. Differentiating gives the density $\\frac a{\\sqrt{2\\pi t^3}}e^{-a^2/2t}$, which decays like $t^{-3/2}$, so $E[T_a]=\\int t\\cdot ct^{-3/2}dt=\\infty$.",
        "**Exit from $(-a,b)$.** $B_{t\\wedge T}$ is bounded, so $0=E[B_T]=bP(B_T=b)-a(1-P(B_T=b))$, giving $P=\\frac a{a+b}$: $a=1$, $b=2$: $\\frac13$ ✓. The martingale $B_t^2-t$ stopped at $T\\wedge n$ gives $E[B_{T\\wedge n}^2]=E[T\\wedge n]$; letting $n\\to\\infty$ with monotone convergence on the right and bounded convergence on the left: $E[T]=E[B_T^2]=b^2\\frac a{a+b}+a^2\\frac b{a+b}=ab$; for $a=1$, $b=2$: $2$ ✓.",
        "**Quadratic variation computation.** For one dyadic partition of $[0,1]$ into $n=4$ pieces of length $\\frac14$, $E\\sum\\Delta_i^2=4\\cdot\\frac14=1$ and $\\operatorname{Var}\\sum\\Delta_i^2=4\\cdot2\\cdot\\frac1{16}=\\frac12$; with $n=2^m$ pieces the variance is $2\\cdot2^{-m}$, which tends to $0$ and is summable, so Borel-Cantelli gives a.s. convergence along dyadic partitions. In contrast $\\sum|\\Delta_i|\\approx\\sqrt{2n/\\pi}\\to\\infty$: infinite total variation.",
        "**Covariance and the sum of two values.** For $s\\le t$, $B_t=B_s+(B_t-B_s)$ with independent increment, so $\\operatorname{Cov}(B_s,B_t)=\\operatorname{Var}B_s=s=\\min(s,t)$. Therefore $(B_1,B_2)$ is Gaussian with correlation $\\rho=\\frac1{\\sqrt2}$ and $P(B_1>0,B_2>0)=\\frac14+\\frac{\\arcsin\\rho}{2\\pi}=\\frac14+\\frac18=\\frac38$ (Sheppard's formula) ✓; so $P(B_2>0\\mid B_1>0)=\\frac34$: positive values persist.",
        "**Arcsine law for the last zero.** The last zero before $1$ is $L=\\sup\\{t\\le1:B_t=0\\}$. For $t<1$: $P(L\\le t)=P(\\text{no zero in }(t,1))=\\frac2\\pi\\arcsin\\sqrt t$, obtained by conditioning on $B_t=x$ and using the reflection law of the hitting time of $0$ from $x$. For $t=\\frac14$: $\\frac2\\pi\\cdot\\frac\\pi6=\\frac13$ ✓. The density $\\frac1{\\pi\\sqrt{t(1-t)}}$ is U-shaped: the walk tends to be near its last zero either very early or very late.",
        "**Scaling and time inversion.** $W_t=\\frac1{\\sqrt c}B_{ct}$ is Gaussian, mean zero, with $\\operatorname{Cov}(W_s,W_t)=\\frac1c\\min(cs,ct)=\\min(s,t)$ and continuous paths, so it is a Brownian motion. Time inversion $X_t=tB_{1/t}$ has covariance $st\\min(\\frac1s,\\frac1t)=\\min(s,t)$ and continuity at $0$ follows from the strong law $B_u/u\\to0$; this turns statements as $t\\to\\infty$ (such as the LIL) into statements as $t\\to0$.",
      ],
      example: [
        "**Finance and physics.** Brownian motion models the logarithm of an asset price in the Black-Scholes model and, historically, the diffusion of pollen grains (Einstein's formula $E|B_t|^2=2Dt$ in physical units); the reflection principle prices barrier options, and hitting-time densities give default times in structural credit models.",
        "**Statistics and probability.** Donsker's theorem explains the limit laws of the Kolmogorov-Smirnov and Cramer-von Mises tests (Brownian bridges), functional central limit theorems for CUSUM change-point tests, and the scaling limits of random walks, percolation interfaces and random matrices.",
        "**Analysis.** Brownian motion started at $x$ and stopped on the boundary solves the Dirichlet problem: $u(x)=E_x[g(B_T)]$ is harmonic in a domain with boundary values $g$ (Kakutani); capacity, potential theory and the heat equation $\\partial_tu=\\frac12\\Delta u$ all have probabilistic representations.",
      ],
      mistakes: [
        "Treating Brownian paths as differentiable or of bounded variation: $\\sum|\\Delta B|\\to\\infty$ while $\\sum(\\Delta B)^2\\to t$; this is why $dB\\,dB=dt$ and the usual chain rule fails.",
        "Writing $\\operatorname{Var}(B_t-B_s)=t^2-s^2$ or $\\operatorname{Cov}(B_s,B_t)=st$: the variance of $B_t$ is $t$ (not $t^2$) and the covariance is $\\min(s,t)$.",
        "Believing $E[T_a]$ is finite because $T_a<\\infty$ a.s.: the density has a $t^{-3/2}$ tail so $E[T_a]=\\infty$ (and optional stopping $E[B_{T_a}]=a\\ne0$ fails).",
        "Applying the reflection principle for a stopping time without the strong Markov property, or reflecting at a fixed time instead of at the hitting time $T_a$.",
        "Thinking a path that returns to $0$ once returns only finitely often: the zero set is a perfect, uncountable set with no isolated points, so zeros accumulate near every zero.",
      ],
      formulas: [
        "$B_t-B_s\\sim N(0,t-s)$ independent; $\\operatorname{Cov}(B_s,B_t)=\\min(s,t)$; scaling $\\frac1{\\sqrt c}B_{ct}\\overset d=B_t$",
        "$P(\\max_{s\\le t}B_s\\ge a)=2P(B_t\\ge a)$; density of $T_a$: $\\frac a{\\sqrt{2\\pi t^3}}e^{-a^2/2t}$; exit from $(-a,b)$: $P(b)=\\frac a{a+b}$, $E[T]=ab$",
        "$[B]_t=t$; martingales $B_t$, $B_t^2-t$, $e^{\\theta B_t-\\theta^2t/2}$; LIL $\\limsup\\frac{B_t}{\\sqrt{2t\\log\\log t}}=1$",
        "arcsine law $P(L\\le x)=\\frac2\\pi\\arcsin\\sqrt x$; Donsker: $\\frac1{\\sqrt n}S_{\\lfloor nt\\rfloor}\\Rightarrow B$; Sheppard: $P(X>0,Y>0)=\\frac14+\\frac{\\arcsin\\rho}{2\\pi}$",
      ],
      deep: {
        intro: [
          "**Brownian motion as a Markov process and its generator.** The transition semigroup $P_tf(x)=E[f(x+B_t)]$ solves the heat equation, and the generator is $\\frac12\\Delta$ on $C_0^2$. Combined with Dynkin's formula $E_x[f(B_T)]=f(x)+E_x\\int_0^T\\frac12\\Delta f(B_s)ds$, this identifies harmonic functions with martingales of $B$ and underlies the probabilistic treatment of the Dirichlet problem and potential theory.",
          "**Local time, Skorokhod embedding and beyond.** The local time $L_t^0$ measures the time spent at $0$ and satisfies Levy's identity $(|B_t|,L_t)\\overset d=(M_t-B_t,M_t)$ with $M$ the running maximum; Skorokhod embedding writes any mean-zero distribution as $B_\\tau$ for a stopping time $\\tau$ with $E\\tau=\\operatorname{Var}$, giving a proof of Donsker's theorem; Brownian motion in the plane is conformally invariant (Levy), leading to SLE and Brownian loop soups.",
        ],
        key: [
          "**Generator and Dirichlet problem.** $u(x)=E_x[g(B_T)]$ is the harmonic extension of $g$.",
          "**Levy's identity.** $(M_t-B_t,M_t)\\overset d=(|B_t|,L_t)$.",
          "**Skorokhod embedding.** Every mean-zero law is $B_\\tau$ with $E[\\tau]=\\operatorname{Var}$.",
        ],
        example: [
          "**Distribution of the maximum.** $M_1=\\max_{s\\le1}B_s$ has the same law as $|B_1|$ (reflection), so $E[M_1]=\\sqrt{2/\\pi}\\approx0.798$ and the median of $M_1$ is $0.674$.",
          "**Harmonic measure of a disc.** From the centre of the unit disc, planar Brownian motion exits at a uniformly distributed point of the circle: the mean value property.",
          "**Occupation time.** The time spent positive on $[0,1]$ has the arcsine law $\\frac2\\pi\\arcsin\\sqrt x$; with probability $\\frac13$ it is below $\\frac14$.",
        ],
        mistakes: [
          "Using the Euclidean heat kernel formulas in dimension $d$ with the wrong variance: coordinates are independent $N(0,t)$, so $E|B_t|^2=dt$.",
          "Forgetting that planar Brownian motion never hits a given point although it is neighbourhood recurrent.",
          "Applying Donsker's theorem for random walks with infinite variance: the limit is then a stable process, not Brownian motion.",
        ],
        formulas: [
          "$P_tf(x)=E f(x+B_t)$; generator $\\frac12\\Delta$; $E_x[f(B_T)]=f(x)+E_x\\int_0^T\\frac12\\Delta f(B_s)\\,ds$",
          "$M_1\\overset d=|B_1|$; $E[M_1]=\\sqrt{2/\\pi}$; Skorokhod: $E[\\tau]=\\operatorname{Var}(B_\\tau)$",
          "$E|B_t|^2=dt$ in $\\mathbb R^d$; recurrent for $d\\le2$, transient for $d\\ge3$",
        ],
      },
      quiz: [
        mc("Basics", "Brownian motion has increments that are", "independent and $N(0,t-s)$ over $[s,t]$", ["dependent and uniform", "all equal", "bounded by $1$"], "Plus continuous paths and $B_0=0$."),
        mc("Basics", "$\\operatorname{Cov}(B_s,B_t)$ equals", "$\\min(s,t)$", ["$st$", "$|t-s|$", "$s+t$"], "From independent increments."),
        mc("Key ideas", "$P(\\max_{s\\le1}B_s\\ge1)$ equals", "$2(1-\\Phi(1))\\approx0.317$", ["$1-\\Phi(1)\\approx0.159$", "$0.5$", "$\\Phi(1)\\approx0.841$"], "Reflection principle."),
        mc("Key ideas", "A Brownian motion started at $0$ exits $(-1,2)$ at $2$ with probability", "$\\frac13$", ["$\\frac23$", "$\\frac12$", "$\\frac14$"], "$\\frac a{a+b}=\\frac13$."),
        mc("Worked examples", "The expected exit time from $(-1,2)$ is", "$2$", ["$3$", "$1$", "$\\infty$"], "$E[T]=ab=2$."),
        mc("Worked examples", "$P(B_1>0,B_2>0)$ equals", "$\\frac38$", ["$\\frac14$", "$\\frac12$", "$\\frac13$"], "$\\frac14+\\frac{\\arcsin(1/\\sqrt2)}{2\\pi}$."),
        mc("Worked examples", "The probability that the last zero before time $1$ occurs before $\\frac14$ is", "$\\frac13$", ["$\\frac14$", "$\\frac12$", "$\\frac1{\\sqrt2}$"], "Arcsine law $\\frac2\\pi\\arcsin\\sqrt x$."),
        mc("Theory and proofs", "The quadratic variation of $B$ on $[0,t]$ is", "$t$", ["$0$", "$\\infty$", "$t^2$"], "$\\sum\\Delta^2\\to t$ in $L^2$."),
        mc("Theory and proofs", "The reflection principle relies on", "the strong Markov property and symmetry of increments", ["differentiability of paths", "bounded variation", "independence of $B_1$ and $B_2$"], "Reflect the path after $T_a$."),
        mc("Theory and proofs", "Donsker's theorem says the rescaled random walk converges in law to", "Brownian motion in $C[0,1]$", ["a Poisson process", "a constant", "a stable process"], "For mean $0$, variance $1$ steps."),
        mc("Common mistakes", "The hitting time $T_a$ of level $a>0$ has", "$T_a<\\infty$ a.s. but $E[T_a]=\\infty$", ["$E[T_a]=a^2$", "$T_a=\\infty$ with positive probability", "$E[T_a]=a$"], "Density $\\propto t^{-3/2}$."),
        mc("Common mistakes", "Brownian paths have", "infinite total variation but finite quadratic variation", ["finite total variation", "finite derivative a.e. everywhere", "no continuity"], "Hence the Ito integral."),
        mc("Common mistakes", "Brownian motion in $\\mathbb R^3$ is", "transient: $|B_t|\\to\\infty$", ["recurrent", "periodic", "bounded"], "Recurrent only for $d\\le2$.", true),
        mc("Quick reference", "$B_t^2-t$ is", "a martingale", ["a supermartingale only", "a submartingale only", "deterministic"], "Used for exit times."),
        mc("Quick reference", "Scaling invariance says $\\frac1{\\sqrt c}B_{ct}$ is", "a Brownian motion", ["a Poisson process", "constant", "$cB_t$"], "Same covariance."),
      ],
    },
  );

  // ---- Figures: a Brownian path with its reflected copy after the hitting time; scaling of the walk to Brownian motion. ----
  const reflection = (() => {
    let inner = text(240, 14, "Reflection principle: reflect the path after T_a", label("fg-ta", "middle", 11));
    const ox = 40; const oy = 150; const sx = 3.2; const sy = 8;
    inner += line(ox, oy, ox + 130 * sx, oy, "fg-axis") + line(ox, oy - 10 * sy * 0.6, ox + 80 * sx, oy - 10 * sy * 0.6, "fg-b");
    const orig = [0, 2, 1, 3, 5, 4, 6, 8, 9, 10, 9, 8, 6, 7, 5, 4, 3, 4, 3, 2];
    const refl = [10, 11, 12, 14, 13, 15, 16, 17, 16, 17];
    const step = 5.5;
    let d1 = ""; orig.forEach((v, i) => { d1 += `${i === 0 ? "M" : "L"}${FG.n(ox + i * step)},${FG.n(oy - v * sy * 0.6)} `; });
    inner += path(d1, "fg-a");
    let d2 = `M${FG.n(ox + 9 * step)},${FG.n(oy - 10 * sy * 0.6)} `;
    const tail = [10, 11, 12, 14, 15, 16, 17, 18, 17, 18, 19];
    tail.slice(1).forEach((v, i) => { d2 += `L${FG.n(ox + (10 + i) * step)},${FG.n(oy - v * sy * 0.6)} `; });
    inner += path(d2, "fg-c");
    inner += text(ox - 6, oy - 10 * sy * 0.6 + 4, "a", label("fg-tb", "end", 11)) + text(ox + 9 * step, oy - 10 * sy * 0.6 - 8, "T_a", label("fg-tb", "middle", 10));
    inner += text(280, 52, "original path (blue) ends below a", label("fg-ta", "start", 10)) + text(280, 66, "reflected path (green) ends above a", label("fg-tc", "start", 10)) + text(280, 80, "P(T_a <= t) = 2 P(B_t >= a)", label("fg-tb", "start", 10)) + text(280, 96, "a = 1, t = 1: 2(1 - Phi(1)) = 0.317", label("fg-tm", "start", 10));
    return FG.svg(inner, "A Brownian path rising to a level a at the hitting time T a and then falling back below the level, with its mirror image after T a drawn as a second path that continues above the level, illustrating that hitting then ending below is as likely as ending above and so the hitting probability is twice the probability of ending above", { w: 480, h: 176 });
  })();
  const donsker = (() => {
    let inner = text(240, 14, "Donsker: rescaled random walks converge to Brownian motion", label("fg-ta", "middle", 11));
    const ox = 30; const oy = 90;
    inner += line(ox, oy, 450, oy, "fg-axis");
    const walk = (n, amp, seed, cl) => { let s = seed; let x = 0; let d = `M${ox},${oy} `; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; for (let i = 1; i <= n; i += 1) { x += rnd() < 0.5 ? -1 : 1; d += `L${FG.n(ox + (i / n) * 410)},${FG.n(oy - (x / Math.sqrt(n)) * amp)} `; } inner += path(d, cl); };
    walk(8, 35, 11, "fg-c"); walk(40, 35, 7, "fg-b"); walk(300, 35, 3, "fg-a");
    inner += text(ox, 160, "n = 8 (green), n = 40 (orange), n = 300 (blue): (1/sqrt n) S_[nt]", label("fg-tm", "start", 10)) + text(ox, 174, "continuous in the limit; steps shrink like 1/sqrt n", label("fg-tm", "start", 10));
    return FG.svg(inner, "Three rescaled simple random walk paths with eight, forty and three hundred steps drawn on the same axes, the longer walks looking increasingly like the rough continuous graph of a Brownian path", { w: 480, h: 176 });
  })();
  FIGURES["brownian-motion-construction-reflection-principle-quadratic-variation-path-properties-and-donsker-invariance"] = [
    { section: "Key ideas", caption: "Reflecting the path after the hitting time doubles the probability of ending above.", svg: reflection },
    { section: "Worked examples", caption: "Donsker: rescaled random walks look more and more like Brownian motion.", svg: donsker },
  ];
})();
