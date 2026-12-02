// Built-in topics (Mathematics, graduate, Probability theory (measure-theoretic), part 5): large deviations.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "large-deviations-cramer-theorem-rate-functions-exponential-tilting-sanov-theorem-and-varadhan-lemma",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Large Deviations: Cramer's Theorem, Rate Functions, Exponential Tilting, Sanov's Theorem and Varadhan's Lemma",
      keywords: ["large deviations principle", "cramer theorem and rate function", "chernoff bound and legendre transform", "exponential tilting and change of measure", "sanov theorem and relative entropy", "varadhan lemma and laplace principle", "gartner ellis theorem", "contraction principle in large deviations", "schilder theorem for brownian motion", "freidlin wentzell theory", "rare events and exponential decay rate", "cumulant generating function and convex duality"],
      intro: [
        "The law of large numbers says the sample mean $\\bar X_n=\\frac1n\\sum X_i$ is near $\\mu$; the central limit theorem describes fluctuations of size $n^{-1/2}$. **Large deviations** theory describes the probability of **rare events**, where $\\bar X_n$ is a fixed distance from $\\mu$. These probabilities decay **exponentially**: $P(\\bar X_n\\ge a)\\approx e^{-nI(a)}$, and the **rate function** $I$ is computed by a convex duality.",
        "Cramer's theorem identifies $I$ as the **Legendre transform** $\\Lambda^*(a)=\\sup_\\theta(\\theta a-\\Lambda(\\theta))$ of the cumulant generating function $\\Lambda(\\theta)=\\log Ee^{\\theta X}$. Behind it lies **exponential tilting**: the cheapest way to produce a rare value is to change the law of the steps to one with mean $a$, at an entropy cost $I(a)$. Sanov's theorem extends this to empirical distributions with relative entropy as the rate, and Varadhan's lemma turns exponential integrals into variational problems.",
        "This guide proves the Chernoff upper bound and the matching lower bound by tilting, computes rate functions for the standard families, and states Sanov, the contraction principle, Gartner-Ellis, Varadhan and Schilder's theorem for Brownian paths.",
      ],
      key: [
        "**Definition.** A family $\\mu_n$ satisfies the **large deviations principle** (LDP) with speed $n$ and a lower semicontinuous rate function $I\\ge0$ if $-\\inf_{\\operatorname{int}A}I\\le\\liminf\\frac1n\\log\\mu_n(A)\\le\\limsup\\frac1n\\log\\mu_n(A)\\le-\\inf_{\\bar A}I$ for every Borel set $A$. Informally $\\mu_n(A)\\approx e^{-n\\inf_AI}$.",
        "**Cramer's theorem.** For i.i.d. $X_i$ with $\\Lambda(\\theta)=\\log Ee^{\\theta X_1}<\\infty$, $\\bar X_n$ satisfies the LDP with $I(a)=\\Lambda^*(a)=\\sup_\\theta(\\theta a-\\Lambda(\\theta))$. Examples: $N(0,1)$: $I(a)=\\frac{a^2}2$; Bernoulli($\\frac12$): $I(a)=a\\log(2a)+(1-a)\\log(2(1-a))$; Exponential(1): $I(a)=a-1-\\log a$; Poisson($\\lambda$): $I(a)=a\\log\\frac a\\lambda-a+\\lambda$.",
        "**Chernoff bound.** For $a>\\mu$: $P(\\bar X_n\\ge a)\\le e^{-n\\Lambda^*(a)}$ (Markov's inequality applied to $e^{\\theta n\\bar X_n}$ and optimized over $\\theta\\ge0$). Fair coin, $n=100$, $a=0.7$: $I(0.7)=0.0823$, bound $e^{-8.23}=2.7\\times10^{-4}$ while the exact value is $3.9\\times10^{-5}$: the bound is sharp only on the exponential scale.",
        "**Exponential tilting.** Define the tilted law $dQ_\\theta=e^{\\theta x-\\Lambda(\\theta)}dP$. Its mean is $\\Lambda'(\\theta)$; choose $\\theta^*$ with $\\Lambda'(\\theta^*)=a$. Under $Q$ the event $\\{\\bar X_n\\approx a\\}$ is typical and $\\frac{dP}{dQ}=e^{-n(\\theta^*a-\\Lambda(\\theta^*))+\\dots}$ on it, giving the lower bound. Example: for Bernoulli($\\frac12$) and $a=0.7$ the tilted law is Bernoulli($0.7$), $\\theta^*=\\log\\frac{7}{3}$.",
        "**Relative entropy rate.** For Bernoulli, $I(a)=D(\\mathrm{Ber}(a)\\,\\|\\,\\mathrm{Ber}(\\frac12))=a\\log\\frac a{1/2}+(1-a)\\log\\frac{1-a}{1/2}$: the rate is the **Kullback-Leibler divergence** of the tilted law from the original. $D(\\mathrm{Ber}(0.7)\\|\\mathrm{Ber}(0.5))=0.0823$ nats $\\approx0.119$ bits.",
        "**Sanov's theorem.** For i.i.d. samples from $P$ on a finite set, the empirical measure $L_n=\\frac1n\\sum\\delta_{X_i}$ satisfies the LDP with rate $D(Q\\|P)=\\sum Q(x)\\log\\frac{Q(x)}{P(x)}$. So $P(L_n\\in A)\\approx\\exp(-n\\min_{Q\\in A}D(Q\\|P))$: the most likely atypical empirical law is the **information projection** of $P$ onto $A$.",
        "**Gartner-Ellis and contraction.** If $\\frac1n\\log Ee^{n\\theta\\cdot Z_n}\\to\\Lambda(\\theta)$ (finite, differentiable) then $Z_n$ satisfies the LDP with rate $\\Lambda^*$ even without independence. **Contraction principle:** if $Z_n$ has rate $I$ and $f$ is continuous, $f(Z_n)$ has rate $J(y)=\\inf\\{I(x):f(x)=y\\}$.",
        "**Varadhan's lemma.** If $\\mu_n$ satisfies the LDP with rate $I$ and $F$ is continuous and bounded above then $\\lim\\frac1n\\log\\int e^{nF}d\\mu_n=\\sup_x(F(x)-I(x))$. This is the analogue of Laplace's method: the integral is dominated by the maximizer of $F-I$.",
        "**Schilder's theorem.** The paths $\\varepsilon B_t$ of a small-noise Brownian motion satisfy the LDP at speed $\\varepsilon^{-2}$ with rate $I(f)=\\frac12\\int_0^1f'(t)^2dt$ (for absolutely continuous $f$ with $f(0)=0$). Thus $P(\\varepsilon B_1\\ge1)\\approx e^{-1/(2\\varepsilon^2)}$, matching the Gaussian tail.",
      ],
      theory: [
        "**Chernoff upper bound.** For $\\theta\\ge0$ and $a>\\mu$: $P(\\bar X_n\\ge a)\\le e^{-n\\theta a}E[e^{\\theta\\sum X_i}]=e^{-n(\\theta a-\\Lambda(\\theta))}$; minimizing the exponent gives $e^{-n\\Lambda^*(a)}$ where the supremum over $\\theta\\ge0$ equals the supremum over all $\\theta$ when $a>\\mu$ (the map $\\theta\\mapsto\\theta a-\\Lambda(\\theta)$ is concave with value $0$ at $0$ and positive slope $a-\\mu$ there).",
        "**Lower bound by tilting.** For a small interval $G=(a-\\delta,a+\\delta)$ and tilted measure $Q_n=Q^{\\otimes n}$ with mean $a$: $P(\\bar X_n\\in G)=E_Q[e^{-\\theta^*S_n+n\\Lambda(\\theta^*)};\\bar X_n\\in G]\\ge e^{-n(\\theta^*a+|\\theta^*|\\delta-\\Lambda(\\theta^*))}Q(\\bar X_n\\in G)$. By the law of large numbers $Q(\\bar X_n\\in G)\\to1$, so $\\liminf\\frac1n\\log P\\ge-\\Lambda^*(a)-|\\theta^*|\\delta$; let $\\delta\\to0$.",
        "**Convex duality.** $\\Lambda$ is convex and smooth in the interior of its domain, so $\\Lambda^*$ is convex, nonnegative, vanishes only at $\\mu=\\Lambda'(0)$, and $\\Lambda^{**}=\\Lambda$. The maximizer $\\theta^*(a)$ solves $\\Lambda'(\\theta^*)=a$, and $\\Lambda^{*\\prime}(a)=\\theta^*(a)$; near $\\mu$, $\\Lambda^*(a)\\approx\\frac{(a-\\mu)^2}{2\\sigma^2}$, recovering the CLT-scale Gaussian tail.",
        "**Sanov via types.** On a finite alphabet of size $r$ the number of types is at most $(n+1)^r$, and the probability of a type class $T(Q)$ satisfies $\\frac1{(n+1)^r}e^{-nD(Q\\|P)}\\le P(T(Q))\\le e^{-nD(Q\\|P)}$ (method of types). Summing over types in $A$ gives the LDP; for general spaces one uses the Donsker-Varadhan variational formula.",
        "**Varadhan's lemma.** The upper bound partitions space into small sets where $F$ is almost constant and uses the LDP upper bound on each; the lower bound uses an open neighbourhood of a near-maximizer of $F-I$ and the LDP lower bound. The reverse statement (Bryc) says the Laplace limits $\\sup(F-I)$ for all bounded continuous $F$ identify the rate function.",
        "**Schilder via Cameron-Martin.** Shifting Brownian motion by a Cameron-Martin path $h$ with $\\int h'^2<\\infty$ changes its law by the density $\\exp(\\int h'dB-\\frac12\\int h'^2)$; scaling by $\\varepsilon$ produces cost $\\frac1{\\varepsilon^2}\\cdot\\frac12\\int h'^2$, which is the rate $I(h)$. Freidlin-Wentzell theory extends this to $dX=b(X)dt+\\varepsilon\\,dB$ with the contraction principle (for exit problems and small-noise transition rates).",
      ],
      proofs: [
        "**Fair coin, $a=0.7$.** $\\Lambda(\\theta)=\\log\\frac{1+e^\\theta}2$ for Bernoulli($\\frac12$) on $\\{0,1\\}$; $\\Lambda'(\\theta)=\\frac{e^\\theta}{1+e^\\theta}=0.7$ gives $e^{\\theta^*}=\\frac73$, $\\theta^*=0.8473$; $\\Lambda(\\theta^*)=\\log\\frac{1+7/3}{2}=\\log\\frac53=0.5108$; so $I=0.8473\\cdot0.7-0.5108=0.5931-0.5108=0.0823$ ✓ (matching $a\\log(2a)+(1-a)\\log(2(1-a))=0.7\\log1.4+0.3\\log0.6=0.2355-0.1532=0.0823$). Then $e^{-100I}=2.7\\times10^{-4}$ upper-bounds the exact $P(S_{100}\\ge70)=3.9\\times10^{-5}$.",
        "**Gaussian check.** For $N(0,1)$, $\\Lambda(\\theta)=\\frac{\\theta^2}2$, $\\Lambda^*(a)=\\sup_\\theta(\\theta a-\\frac{\\theta^2}2)=\\frac{a^2}2$ at $\\theta^*=a$. Chernoff: $P(\\bar X_{25}\\ge0.5)\\le e^{-25\\cdot0.125}=e^{-3.125}=0.0439$; exact: $\\bar X_{25}\\sim N(0,\\frac1{25})$, so $P=P(Z\\ge2.5)=0.0062$. The prefactor ($\\approx\\frac1{\\theta^*\\sqrt{2\\pi n}}$, the Bahadur-Rao correction) accounts for the ratio $0.14$.",
        "**Exponential and Poisson rates.** Exponential(1): $\\Lambda(\\theta)=-\\log(1-\\theta)$, $\\Lambda'(\\theta)=\\frac1{1-\\theta}=a$ gives $\\theta^*=1-\\frac1a$ and $I(a)=a-1-\\log a$; $I(2)=2-1-0.6931=0.3069$ ✓. Poisson($1$): $\\Lambda(\\theta)=e^\\theta-1$, $\\theta^*=\\log a$ and $I(a)=a\\log a-a+1$; $I(2)=2\\log2-1=0.3863$ ✓ (the relative entropy of Poisson($2$) from Poisson($1$) per unit).",
        "**Sanov for a die.** Let $P$ be a fair die and $A=\\{Q:E_Q[X]\\ge4.5\\}$ (mean at least $4.5$). The information projection is the tilted law $Q_\\theta(x)\\propto e^{\\theta x}$ with mean $4.5$; solving numerically $\\theta\\approx0.371$ and $D(Q_\\theta\\|P)\\approx0.178$. Hence $P(\\text{average of }n\\text{ rolls}\\ge4.5)\\approx e^{-0.178n}$: for $n=100$ about $2\\times10^{-8}$ on the exponential scale. (Mean $3.5$ is typical; $4.5$ is a rare event.)",
        "**Contraction.** Let $S_n/n$ for fair coin tosses satisfy the LDP with $I(a)$ above. The number of heads $K=nS$ and the map $f(a)=|a-\\frac12|$ (distance from balance): $f(\\bar X_n)$ has rate $J(d)=\\min\\{I(\\frac12+d),I(\\frac12-d)\\}=I(\\frac12+d)$ by symmetry, so $P(|\\bar X_n-\\frac12|\\ge0.2)\\approx e^{-nI(0.7)}=e^{-0.0823n}$: about $e^{-8.2}\\approx2.7\\times10^{-4}$ at $n=100$ (and the exact two-sided probability is $7.9\\times10^{-5}$).",
        "**Schilder and the Gaussian tail.** For $\\varepsilon B_1\\ge1$, minimize $\\frac12\\int_0^1f'^2$ subject to $f(1)\\ge1$: by Cauchy-Schwarz $1\\le\\int f'\\le(\\int f'^2)^{1/2}$ so the minimum $\\frac12$ is attained by the straight line $f(t)=t$. Hence $P(\\varepsilon B_1\\ge1)\\approx e^{-1/(2\\varepsilon^2)}$, consistent with the exact Gaussian tail $\\frac{\\varepsilon}{\\sqrt{2\\pi}}e^{-1/2\\varepsilon^2}$. For $\\varepsilon=0.25$: $e^{-8}=3.4\\times10^{-4}$.",
      ],
      example: [
        "**Insurance and finance.** The Cramer-Lundberg approximation $P(\\text{ruin})\\approx Ce^{-Ru}$ for an insurance reserve $u$ comes from the adjustment coefficient $R$ solving $\\Lambda(R)=0$ for the claim process; tail risk and Value-at-Risk estimates in credit portfolios use importance sampling with exponentially tilted laws.",
        "**Information theory and statistics.** Sanov's theorem underlies the error exponents of hypothesis tests (Stein's lemma, Chernoff information) and the method of types in coding theory; the exponent in the likelihood-ratio test is a relative entropy.",
        "**Physics and algorithms.** Free energies in statistical mechanics are Legendre transforms of entropy, which is a large deviation rate function; Freidlin-Wentzell theory gives escape rates from potential wells (Kramers' law $\\exp(2\\Delta V/\\varepsilon^2)$); rare-event simulation (splitting, importance sampling) uses the optimal tilt.",
      ],
      mistakes: [
        "Treating $e^{-nI(a)}$ as the exact probability: the LDP only controls $\\frac1n\\log P$, so polynomial prefactors (the $\\frac1{\\sqrt n}$ of Bahadur-Rao) are invisible, as in $0.0062$ versus the bound $0.0439$.",
        "Using Cramer's theorem when $E e^{\\theta X}=\\infty$ for all $\\theta>0$ (heavy tails): then $P(\\bar X_n\\ge a)$ decays polynomially (one big jump), not exponentially.",
        "Forgetting the two-sided structure: $P(|\\bar X_n-\\mu|\\ge\\varepsilon)$ has rate $\\min(I(\\mu+\\varepsilon),I(\\mu-\\varepsilon))$, determined by the cheaper side.",
        "Confusing the direction of the relative entropy: Sanov's rate is $D(Q\\|P)$ (candidate empirical law $Q$ relative to the true law $P$), not $D(P\\|Q)$.",
        "Applying Varadhan's lemma with an unbounded $F$ without a tail condition (e.g. $F$ bounded above or an exponential moment bound); the supremum formula can fail otherwise.",
      ],
      formulas: [
        "$P(\\bar X_n\\approx a)\\approx e^{-nI(a)}$; $I=\\Lambda^*$, $\\Lambda^*(a)=\\sup_\\theta(\\theta a-\\Lambda(\\theta))$; Chernoff: $P(\\bar X_n\\ge a)\\le e^{-nI(a)}$",
        "$N(0,1)$: $\\frac{a^2}2$; $\\mathrm{Ber}(\\frac12)$: $a\\log2a+(1-a)\\log2(1-a)$; $\\mathrm{Exp}(1)$: $a-1-\\log a$; $\\mathrm{Poi}(\\lambda)$: $a\\log\\frac a\\lambda-a+\\lambda$",
        "Sanov: $P(L_n\\in A)\\approx\\exp(-n\\inf_AD(Q\\|P))$; $D(Q\\|P)=\\sum Q\\log\\frac QP$; Varadhan: $\\frac1n\\log\\int e^{nF}d\\mu_n\\to\\sup(F-I)$",
        "Schilder: $I(f)=\\frac12\\int_0^1f'^2$ at speed $\\varepsilon^{-2}$; contraction: $J(y)=\\inf_{f(x)=y}I(x)$; Gartner-Ellis: rate $\\Lambda^*$",
      ],
      deep: {
        intro: [
          "**Large deviations for Markov processes and the Donsker-Varadhan theory.** For a Markov chain the empirical measure $L_n$ satisfies an LDP with rate $I(\\nu)=-\\inf_{u>0}\\int\\log\\frac{Pu}u\\,d\\nu$ (the Donsker-Varadhan functional), which also gives the probability that a diffusion spends an atypical fraction of time in a region, and the principal eigenvalue of the tilted operator $P_\\theta$ plays the role of $\\Lambda(\\theta)$ (Gartner-Ellis for Markov additive functionals).",
          "**Freidlin-Wentzell, metastability and Hamilton-Jacobi methods.** For $dX^\\varepsilon=b(X)dt+\\varepsilon\\,dW$ the path measures satisfy an LDP with rate $\\frac12\\int|\\dot x-b(x)|^2dt$ (quasi-potential); exit times from a basin of attraction are $\\approx e^{2\\Delta V/\\varepsilon^2}$ with the exit point at the minimizer of the quasi-potential. The WKB / Hamilton-Jacobi formulation connects large deviations with Lagrangian mechanics: the rate is the action of the optimal path.",
        ],
        key: [
          "**Donsker-Varadhan.** $I(\\nu)=-\\inf_{u>0}\\int\\log\\frac{Pu}u\\,d\\nu$ is the empirical measure rate for Markov chains.",
          "**Freidlin-Wentzell.** Rate $\\frac12\\int|\\dot x-b(x)|^2dt$; exit time $\\approx e^{2\\Delta V/\\varepsilon^2}$.",
          "**Bahadur-Rao.** $P(\\bar X_n\\ge a)\\sim\\frac{e^{-nI(a)}}{\\theta^*\\sigma_{\\theta^*}\\sqrt{2\\pi n}}$ for non-lattice laws.",
        ],
        example: [
          "**Double-well diffusion.** $dX=-V'(X)dt+\\varepsilon\\,dW$ with $V(x)=\\frac{x^4}4-\\frac{x^2}2$: barrier height $\\Delta V=\\frac14$; mean escape time $\\approx e^{2\\Delta V/\\varepsilon^2}=e^{1/(2\\varepsilon^2)}$; for $\\varepsilon=0.5$ this is $e^{2}\\approx7.4$ in units of the relaxation time (an order-of-magnitude statement), and for $\\varepsilon=0.25$ it is $e^{8}\\approx3000$.",
          "**Bahadur-Rao for the Gaussian.** With $a=0.5$, $n=25$, $\\theta^*=0.5$, $\\sigma^2=1$: $\\frac{e^{-3.125}}{0.5\\sqrt{2\\pi\\cdot25}}=\\frac{0.0439}{6.27}=0.0070$, close to the exact $0.0062$.",
          "**Error exponent.** To distinguish Ber($0.5$) from Ber($0.7$) with test errors both decaying, Chernoff information gives the best common exponent $\\approx0.0213$ nats per sample.",
        ],
        mistakes: [
          "Reading $\\varepsilon^2$ speed as $n$: for noise-driven problems the speed is $\\varepsilon^{-2}$ and the rate function is the action, not a per-sample entropy.",
          "Using the Donsker-Varadhan rate without positivity of the test functions $u>0$ in the infimum.",
          "Expecting large deviation exponents to be additive over dependent summands without a Gartner-Ellis limit.",
        ],
        formulas: [
          "$I(\\nu)=-\\inf_{u>0}\\int\\log\\frac{Pu}u\\,d\\nu$; $I(f)=\\frac12\\int|\\dot f-b(f)|^2dt$; exit time $\\approx e^{2\\Delta V/\\varepsilon^2}$",
          "Bahadur-Rao: $P\\sim\\frac{e^{-nI(a)}}{\\theta^*\\sigma_{\\theta^*}\\sqrt{2\\pi n}}$; Chernoff information $=-\\min_\\lambda\\log\\sum P^\\lambda Q^{1-\\lambda}$",
          "Kramers: escape rate $\\propto e^{-2\\Delta V/\\varepsilon^2}$",
        ],
      },
      quiz: [
        mc("Basics", "Large deviations describes", "exponentially small probabilities of rare events", ["typical fluctuations of size $n^{-1/2}$", "exact distributions for small $n$", "the law of large numbers"], "$P\\approx e^{-nI}$."),
        mc("Basics", "Cramer's rate function is", "the Legendre transform of the cumulant generating function", ["the variance", "the moment generating function itself", "the characteristic function"], "$\\Lambda^*(a)=\\sup(\\theta a-\\Lambda)$."),
        mc("Key ideas", "For standard normal summands the rate function is", "$\\frac{a^2}2$", ["$a^2$", "$\\frac a2$", "$a\\log a$"], "$\\Lambda=\\theta^2/2$."),
        mc("Key ideas", "For a fair coin the rate at $a=0.7$ is about", "$0.0823$", ["$0.7$", "$0.3$", "$0.5$"], "$0.7\\log1.4+0.3\\log0.6$."),
        mc("Worked examples", "$e^{-100\\cdot0.0823}$ for a fair coin versus the exact $P(S_{100}\\ge70)=3.9\\times10^{-5}$ shows", "the bound holds but is sharp only on the exponential scale", ["the bound is violated", "the exact value equals the bound", "the bound is useless"], "Prefactors are invisible."),
        mc("Worked examples", "The most likely way a fair die averages $4.5$ is by", "tilting the law to $Q_\\theta\\propto e^{\\theta x}$ with mean $4.5$", ["making all faces equally likely", "making only $6$ appear", "dropping faces $1$ to $3$"], "Information projection."),
        mc("Worked examples", "Schilder's rate for reaching $1$ at time $1$ is minimized by", "the straight line $f(t)=t$ with cost $\\frac12$", ["a jump", "a parabola with cost $1$", "a constant path"], "Cauchy-Schwarz."),
        mc("Theory and proofs", "The Chernoff upper bound comes from", "Markov's inequality applied to $e^{\\theta n\\bar X_n}$", ["Chebyshev's inequality", "the CLT", "the strong law"], "Optimized over $\\theta$."),
        mc("Theory and proofs", "The lower bound is proved by", "exponential tilting to a law with mean $a$ and the law of large numbers", ["Fatou's lemma", "the pigeonhole principle", "the CLT"], "Change of measure."),
        mc("Theory and proofs", "Varadhan's lemma states $\\frac1n\\log\\int e^{nF}d\\mu_n\\to$", "$\\sup(F-I)$", ["$\\inf I$", "$E[F]$", "$\\max F$"], "Laplace's method."),
        mc("Common mistakes", "The LDP gives $P\\approx e^{-nI}$", "only up to subexponential factors", ["exactly", "with a factor of $n$", "only for $n<10$"], "See Bahadur-Rao."),
        mc("Common mistakes", "Cramer's theorem needs", "finite exponential moments (light tails)", ["a bounded variable only", "symmetry", "no moments at all"], "Heavy tails give polynomial decay."),
        mc("Common mistakes", "Sanov's rate function is", "$D(Q\\|P)=\\sum Q\\log\\frac QP$", ["$D(P\\|Q)$", "the variance of $Q$", "$\\sum|Q-P|$"], "Entropy of the candidate relative to the truth.", true),
        mc("Quick reference", "The contraction principle says $f(Z_n)$ has rate", "$\\inf\\{I(x):f(x)=y\\}$", ["$I(f(y))$", "$I+f$", "$\\sup I$"], "Push-forward of the rate."),
        mc("Quick reference", "Schilder's theorem has speed", "$\\varepsilon^{-2}$ and rate $\\frac12\\int f'^2$", ["$n$ and $\\int f'$", "$\\varepsilon$ and $\\int f$", "$1$ and $\\max f$"], "Small-noise Brownian paths."),
      ],
    },
  );

  // ---- Figures: the rate function I(a) with the tilt; Chernoff versus exact tail. ----
  const rate = (() => {
    let inner = text(240, 14, "Fair coin: rate function I(a) = a log 2a + (1 - a) log 2(1 - a)", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 140; const sx = 380;
    const px = (a) => ox + ((a - 0.1) / 0.8) * sx;
    inner += line(ox, oy, ox + sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    let d = "";
    for (let k = 0; k <= 40; k += 1) { const a = 0.1 + (0.8 * k) / 40; const v = a * Math.log(2 * a) + (1 - a) * Math.log(2 * (1 - a)); d += `${k === 0 ? "M" : "L"}${FG.n(px(a))},${FG.n(oy - v * 280)} `; }
    inner += path(d, "fg-a");
    const y7 = oy - 0.0823 * 280;
    inner += circle(px(0.7), y7, 3.5, "fg-fill-c") + line(px(0.7), y7, px(0.7), oy, "fg-c") + text(px(0.7), oy + 14, "0.7", label("fg-tc", "middle", 10)) + text(px(0.7) + 8, y7 - 8, "I = 0.0823", label("fg-tc", "start", 10));
    inner += text(px(0.5), oy + 14, "1/2", label("fg-tm", "middle", 10)) + text(px(0.5), oy - 28, "I = 0 at the mean", label("fg-tb", "middle", 10));
    inner += text(ox + sx, oy + 14, "a", label("fg-tm", "end", 10)) + text(170, 44, "P(mean >= 0.7) ~ e^(-n I)", label("fg-ta", "start", 10)) + text(170, 60, "tilt the coin to Ber(0.7)", label("fg-tm", "start", 10));
    return FG.svg(inner, "The convex rate function of a fair coin plotted against the sample mean, zero at one half and rising on both sides, with the point at 0.7 marked with value 0.0823", { w: 480, h: 176 });
  })();
  const tail = (() => {
    let inner = text(240, 14, "Chernoff bound versus the exact tail, mean of n = 25 standard normals", label("fg-ta", "middle", 11));
    const ox = 60; const oy = 140; const sx = 330; const sc = 45;
    inner += line(ox, oy, ox + sx, oy, "fg-axis") + line(ox, 30, ox, oy, "fg-axis");
    const exactTail = (a) => { const z = a * 5; const t = 1 / (1 + 0.2316419 * z); const poly = t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return (Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)) * poly; };
    let dBound = ""; let dExact = "";
    for (let k = 0; k <= 8; k += 1) {
      const a = 0.1 + k * 0.05; const x = ox + ((a - 0.1) / 0.4) * sx;
      dBound += `${k === 0 ? "M" : "L"}${FG.n(x)},${FG.n(30 + ((25 * a * a) / 2 / Math.LN10) * sc)} `;
      dExact += `${k === 0 ? "M" : "L"}${FG.n(x)},${FG.n(30 - Math.log10(exactTail(a)) * sc)} `;
    }
    inner += path(dBound, "fg-b") + path(dExact, "fg-a");
    inner += text(ox + 10, 100, "orange: Chernoff bound e^(-n a^2/2)", label("fg-tb", "start", 10)) + text(ox + 10, 116, "blue: exact tail", label("fg-ta", "start", 10));
    inner += text(ox, oy + 14, "a = 0.1", label("fg-tm", "start", 10)) + text(ox + sx, oy + 14, "a = 0.5", label("fg-tm", "end", 10)) + text(ox - 6, 36, "log scale", label("fg-tm", "end", 9));
    inner += text(ox, 170, "at a = 0.5: bound 0.0439, exact 0.0062; same exponent, different prefactor", label("fg-tc", "start", 10));
    return FG.svg(inner, "Two curves on a logarithmic scale for the tail probability that a mean of twenty five standard normal variables exceeds a, the Chernoff bound lying above the exact tail and running roughly parallel to it on the exponential scale", { w: 480, h: 176 });
  })();
  FIGURES["large-deviations-cramer-theorem-rate-functions-exponential-tilting-sanov-theorem-and-varadhan-lemma"] = [
    { section: "Key ideas", caption: "The rate function is convex, zero at the mean, and gives the exponent of every tail.", svg: rate },
    { section: "Worked examples", caption: "The Chernoff bound has the right exponent but a different prefactor.", svg: tail },
  ];
})();
