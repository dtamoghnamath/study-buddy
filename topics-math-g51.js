// Built-in topics (Mathematics, graduate, Probability theory (measure-theoretic), part 6): Markov processes.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "markov-processes-transition-kernels-semigroups-generators-invariant-measures-and-ergodic-theory",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Markov Processes: Transition Kernels, Semigroups, Generators, Invariant Measures and Ergodic Theory",
      keywords: ["generator of a markov process", "markov process generator", "generator of a markov semigroup", "markov process transition kernel and chapman kolmogorov", "markov semigroup and infinitesimal generator", "continuous time markov chain generator matrix", "kolmogorov forward and backward equations", "invariant measure and stationary distribution of a markov process", "reversible markov process and detailed balance", "ornstein uhlenbeck process stationary distribution", "strong markov property and feller process", "martingale problem and dynkin formula", "ergodic theorem for markov chains and coupling", "birth death process and queueing stationary law", "harris recurrence and spectral gap"],
      intro: [
        "A **Markov process** is a random evolution in which the future depends on the past only through the present: $P(X_{t+s}\\in A\\mid\\mathcal F_t)=P_s(X_t,A)$. The family of **transition kernels** $P_t(x,A)$ satisfies the **Chapman-Kolmogorov equation** $P_{t+s}(x,A)=\\int P_t(x,dy)P_s(y,A)$, equivalently the **semigroup** property $P_{t+s}=P_tP_s$ acting on functions, $P_tf(x)=E_x[f(X_t)]$.",
        "The semigroup is encoded by its **generator** $Lf=\\lim_{t\\to0}\\frac{P_tf-f}t$: a matrix $Q$ for a continuous-time chain, $\\frac12\\Delta$ for Brownian motion, $-\\theta x\\partial_x+\\frac{\\sigma^2}2\\partial_{xx}$ for the Ornstein-Uhlenbeck process. The generator gives the **Kolmogorov equations**, Dynkin's martingales $f(X_t)-\\int_0^tLf(X_s)ds$, and the characterization of **invariant measures** by $\\int Lf\\,d\\pi=0$.",
        "This guide develops kernels, semigroups and generators, solves the two-state chain and the Ornstein-Uhlenbeck process explicitly, derives stationary laws of birth-death chains, proves detailed balance and the ergodic theorem for chains, and states the Feller, strong Markov and martingale problem formulations.",
      ],
      key: [
        "**Transition kernel and semigroup.** $P_t(x,A)=P_x(X_t\\in A)$; $P_{t+s}=P_tP_s$. For a finite-state chain $P_t=e^{tQ}$ where $Q$ has off-diagonal entries $q_{ij}\\ge0$ (rates) and row sums $0$. For Brownian motion $P_tf(x)=E f(x+B_t)$ with the Gaussian heat kernel.",
        "**Generator and Dynkin's formula.** $Lf=\\lim\\frac{P_tf-f}t$ on the domain where the limit exists; $M_t^f=f(X_t)-f(X_0)-\\int_0^tLf(X_s)ds$ is a martingale, and $E_x[f(X_T)]=f(x)+E_x\\int_0^TLf(X_s)ds$ for suitable stopping times. A **martingale problem** (Stroock-Varadhan): $X$ is the Markov process with generator $L$ iff all $M^f$ are martingales (given uniqueness).",
        "**Kolmogorov equations.** Backward: $\\partial_tu=Lu$ with $u(0,x)=f(x)$, $u(t,x)=P_tf(x)$. Forward (Fokker-Planck): $\\partial_t\\mu_t=L^*\\mu_t$ for the law $\\mu_t$ of $X_t$. For a chain $P_t'=QP_t=P_tQ$.",
        "**Two-state chain.** States $0,1$ with rates $0\\to1$: $a$, $1\\to0$: $b$. $P_{00}(t)=\\frac b{a+b}+\\frac a{a+b}e^{-(a+b)t}$ and stationary law $\\pi=(\\frac b{a+b},\\frac a{a+b})$. For $a=1$, $b=2$: $\\pi=(\\frac23,\\frac13)$ and $P_{00}(1)=\\frac23+\\frac13e^{-3}=0.6833$.",
        "**Invariant measures.** $\\pi$ is invariant if $\\pi P_t=\\pi$ for all $t$, equivalently $\\pi Q=0$ for a finite chain or $\\int Lf\\,d\\pi=0$ in general. **Detailed balance** $\\pi_iq_{ij}=\\pi_jq_{ji}$ (reversibility) implies invariance and holds for every birth-death chain.",
        "**Birth-death and queues.** With birth rates $\\lambda_k$ and death rates $\\mu_k$: $\\pi_k\\propto\\prod_{j<k}\\frac{\\lambda_j}{\\mu_{j+1}}$. The M/M/1 queue ($\\lambda$, $\\mu$, $\\rho=\\lambda/\\mu<1$) has the geometric law $\\pi_k=(1-\\rho)\\rho^k$, mean queue length $\\frac\\rho{1-\\rho}$: for $\\rho=\\frac12$, mean $1$ and $\\pi_0=\\frac12$.",
        "**Ornstein-Uhlenbeck.** $dX=-\\theta X\\,dt+\\sigma\\,dW$ has generator $-\\theta x\\partial_x+\\frac{\\sigma^2}2\\partial_{xx}$, solution $X_t=e^{-\\theta t}X_0+\\sigma\\int_0^te^{-\\theta(t-s)}dW_s$, stationary law $N(0,\\frac{\\sigma^2}{2\\theta})$ and covariance $\\frac{\\sigma^2}{2\\theta}e^{-\\theta|t-s|}$. For $\\theta=2$, $\\sigma=1$: stationary variance $0.25$.",
        "**Ergodic theorem for chains.** An irreducible positive recurrent chain has a unique stationary law $\\pi=\\frac1{E_iT_i}$ with $\\frac1n\\sum f(X_k)\\to\\sum\\pi f$ a.s.; if also aperiodic, $\\lVert P^n(x,\\cdot)-\\pi\\rVert_{TV}\\to0$. For a reversible finite chain the convergence is geometric at the rate of the **spectral gap**: $\\lVert P^n(x,\\cdot)-\\pi\\rVert_{TV}\\le\\frac1{\\sqrt{\\pi(x)}}(1-\\gamma)^n$.",
        "**Strong Markov and Feller.** A **Feller semigroup** maps $C_0$ to $C_0$ with $P_tf\\to f$ as $t\\to0$; Feller processes have cadlag versions and the strong Markov property. Brownian motion, Poisson processes and diffusions with Lipschitz coefficients are Feller. Birth-death chains can explode (reach $\\infty$ in finite time) when rates grow too fast, e.g. pure birth with $\\lambda_k=k^2$.",
      ],
      theory: [
        "**Semigroup generation.** For a contraction semigroup on a Banach space the generator is closed and densely defined; the **Hille-Yosida theorem** says $L$ generates a contraction semigroup iff $\\lambda-L$ is invertible for $\\lambda>0$ with $\\lVert(\\lambda-L)^{-1}\\rVert\\le\\frac1\\lambda$, and (for Feller processes) $L$ satisfies the positive maximum principle. The resolvent $R_\\lambda f=\\int_0^\\infty e^{-\\lambda t}P_tf\\,dt=(\\lambda-L)^{-1}f$ encodes the process.",
        "**Dynkin's formula.** Applying the martingale property of $f(X_t)-\\int_0^tLf(X_s)ds$ and optional stopping with a bounded stopping time $T$: $E_x[f(X_T)]-f(x)=E_x\\int_0^TLf(X_s)ds$. With $Lf=-1$ in a domain one obtains the expected exit time; with $Lf=0$ the harmonic exit distribution. For Brownian motion on $(-a,b)$ and $f=x^2$ this is $E[T]=ab$.",
        "**Reversibility.** If $\\pi_iq_{ij}=\\pi_jq_{ji}$ then $(\\pi Q)_j=\\sum_i\\pi_iq_{ij}=\\pi_j\\sum_iq_{ji}=0$, so $\\pi$ is invariant. The generator is then self-adjoint on $L^2(\\pi)$, real spectrum, Dirichlet form $\\mathcal E(f,f)=\\frac12\\sum\\pi_iq_{ij}(f_j-f_i)^2$ and spectral gap $\\gamma=\\inf\\frac{\\mathcal E(f,f)}{\\operatorname{Var}_\\pi f}$ controlling exponential convergence and Poincare inequalities.",
        "**Coupling proof of convergence.** Run two copies of an irreducible aperiodic chain independently from $x$ and from $\\pi$ until they meet at time $\\tau$, then move together; then $\\lVert P^n(x,\\cdot)-\\pi\\rVert_{TV}\\le P(\\tau>n)\\to0$. For a Doeblin chain with $P^m(x,\\cdot)\\ge\\varepsilon\\nu$ the meeting time has a geometric tail, giving uniform geometric ergodicity.",
        "**Recurrence and invariant measures.** For an irreducible recurrent chain the invariant measure is unique up to constants: $\\nu_j=E_i\\sum_{k<T_i}\\mathbf 1_{\\{X_k=j\\}}$ (expected visits during an excursion from $i$). It is finite (positive recurrence) iff $E_iT_i<\\infty$, in which case $\\pi_i=\\frac1{E_iT_i}$. Simple random walk on $\\mathbb Z$ is null recurrent and has the counting measure as an infinite invariant measure.",
        "**Harris chains and Lyapunov functions.** Without a countable state space, Harris recurrence (a regeneration structure given by a minorization $P(x,\\cdot)\\ge\\varepsilon\\nu(\\cdot)$ on a small set) plus a Foster-Lyapunov drift condition $LV\\le-cV+b\\mathbf 1_C$ gives geometric ergodicity with explicit rates; this is the framework used to analyse MCMC samplers and stochastic differential equations.",
      ],
      proofs: [
        "**Two-state chain.** $Q=\\begin{pmatrix}-a&a\\\\b&-b\\end{pmatrix}$ has eigenvalues $0$ and $-(a+b)$. The forward equation for $p(t)=P_{00}(t)$ is $p'(t)=-a\\,p(t)+b\\,(1-p(t))$ (leave $0$ at rate $a$, come back from $1$ at rate $b$), which solves to $p(t)=\\frac b{a+b}+\\frac a{a+b}e^{-(a+b)t}$ with $p(0)=1$ ✓. For $a=1$, $b=2$, $t=1$: $\\frac23+\\frac13\\cdot0.04979=0.6667+0.0166=0.6833$ ✓, and $t\\to\\infty$ gives $\\pi_0=\\frac23$.",
        "**Birth-death stationary law and M/M/1.** Detailed balance $\\pi_k\\lambda=\\pi_{k+1}\\mu$ gives $\\pi_{k+1}=\\rho\\pi_k$, so $\\pi_k=\\pi_0\\rho^k$; normalizing $\\sum\\rho^k=\\frac1{1-\\rho}$ yields $\\pi_k=(1-\\rho)\\rho^k$. For $\\rho=\\frac12$: $\\pi_0=\\frac12$, $\\pi_1=\\frac14$, mean $\\sum k\\pi_k=\\frac\\rho{1-\\rho}=1$ ✓. The chain is positive recurrent iff $\\rho<1$; at $\\rho\\ge1$ no normalizable stationary law exists.",
        "**Ornstein-Uhlenbeck stationary variance.** Let $m_2(t)=E[X_t^2]$. By Ito (or the generator with $f=x^2$): $\\frac{d}{dt}m_2=E[Lf(X_t)]=-2\\theta m_2+\\sigma^2$. The stationary value solves $-2\\theta m_2+\\sigma^2=0$: $m_2=\\frac{\\sigma^2}{2\\theta}$; for $\\theta=2$, $\\sigma=1$: $0.25$ ✓. Check with the explicit solution: $\\operatorname{Var}X_t=\\sigma^2\\int_0^te^{-2\\theta u}du=\\frac{\\sigma^2}{2\\theta}(1-e^{-2\\theta t})\\to\\frac{\\sigma^2}{2\\theta}$ ✓, and $\\pi=N(0,\\frac{\\sigma^2}{2\\theta})$ satisfies $\\int Lf\\,d\\pi=0$.",
        "**Dynkin's formula check.** For Brownian motion started at $x\\in(-1,2)$ exiting $(-1,2)$ and $f(y)=y^2$ with $Lf=1$: $E_x[B_T^2]=x^2+E_x[T]$. Starting from $0$: $B_T=2$ with probability $\\frac13$, $B_T=-1$ with probability $\\frac23$, so $E[B_T^2]=\\frac43+\\frac23=2=0+E[T]$, and $E[T]=2=ab$ ✓.",
        "**Reversible ergodic bound for two states.** Take $a=1$, $b=2$: $\\pi=(\\frac23,\\frac13)$, spectral gap $\\gamma=a+b=3$ (the nonzero eigenvalue magnitude) and $\\lVert P_t(0,\\cdot)-\\pi\\rVert_{TV}=\\frac13e^{-3t}$ exactly (half the $\\ell_1$ distance equals $|P_{00}(t)-\\pi_0|=\\frac13e^{-3t}$): at $t=1$ it is $0.0166$ and at $t=2$ it is $0.0008$, matching the rate $e^{-\\gamma t}$ of the spectral bound.",
        "**Explosion criterion.** For a pure birth chain with rates $\\lambda_k$ the time to go from $0$ to $\\infty$ is $\\sum_kT_k$ with independent $T_k\\sim\\operatorname{Exp}(\\lambda_k)$; this is finite a.s. iff $\\sum\\frac1{\\lambda_k}<\\infty$ (Kolmogorov three-series / Borel-Cantelli). For $\\lambda_k=k^2$: $\\sum\\frac1{k^2}=\\frac{\\pi^2}6=1.645<\\infty$, so the chain explodes with $E[\\text{explosion time}]=1.645$; for $\\lambda_k=k$ (Yule process) $\\sum\\frac1k=\\infty$ and it does not explode.",
      ],
      example: [
        "**Queueing and networks.** The M/M/1 and M/M/$c$ queues and Jackson networks are birth-death or product-form Markov chains whose stationary laws give waiting times and utilization; call-centre staffing, packet routers and cloud schedulers are designed with these formulas (Little's law $L=\\lambda W$ ties them together).",
        "**Statistics and machine learning.** Markov chain Monte Carlo (Metropolis-Hastings, Gibbs sampling, Langevin dynamics) builds a reversible chain with a target invariant law; mixing time is controlled by the spectral gap or a Lyapunov drift; Hidden Markov models and PageRank use finite-state chains.",
        "**Physics and finance.** The Ornstein-Uhlenbeck process models velocities of Brownian particles (Langevin equation), interest rates (Vasicek) and mean-reverting spreads; the Fokker-Planck equation describes the density evolution; reaction networks in chemistry and genetics are continuous-time chains simulated with the Gillespie algorithm.",
      ],
      mistakes: [
        "Confusing the generator $Q$ (rates, rows sum to $0$) with the transition matrix $P_t=e^{tQ}$ (probabilities, rows sum to $1$), or exponentiating entrywise instead of with the matrix exponential.",
        "Assuming detailed balance for every chain: it holds for birth-death chains and random walks on graphs but not for chains with a circulating flow (e.g. a biased walk on a cycle), which are stationary without being reversible.",
        "Believing a chain with a stationary equation $\\pi Q=0$ must be positive recurrent: the solution must be normalizable; for symmetric random walk on $\\mathbb Z$ the counting measure solves it but has infinite mass (null recurrence).",
        "Taking the process in a finite time horizon without checking explosion: a chain with $\\sum1/\\lambda_k<\\infty$ leaves every finite set in finite time, so $\\sum_jP_t(0,j)<1$.",
        "Using the Markov property at a random time that is not a stopping time (e.g. the time of the maximum), or applying the simple Markov property when the strong Markov property is needed.",
      ],
      formulas: [
        "$P_{t+s}=P_tP_s$; $P_t=e^{tQ}$; $Lf=\\lim\\frac{P_tf-f}t$; $\\partial_tP_tf=LP_tf=P_tLf$; $M^f_t=f(X_t)-\\int_0^tLf(X_s)ds$",
        "two-state: $P_{00}(t)=\\frac b{a+b}+\\frac a{a+b}e^{-(a+b)t}$; detailed balance $\\pi_iq_{ij}=\\pi_jq_{ji}$; M/M/1: $\\pi_k=(1-\\rho)\\rho^k$",
        "OU: $dX=-\\theta X\\,dt+\\sigma\\,dW$, $\\pi=N(0,\\frac{\\sigma^2}{2\\theta})$; $\\operatorname{Cov}(X_s,X_t)=\\frac{\\sigma^2}{2\\theta}e^{-\\theta|t-s|}$",
        "$\\pi_i=\\frac1{E_iT_i}$; mixing: $\\lVert P^n(x,\\cdot)-\\pi\\rVert_{TV}\\le\\frac{(1-\\gamma)^n}{\\sqrt{\\pi(x)}}$; explosion iff $\\sum\\frac1{\\lambda_k}<\\infty$ (pure birth)",
      ],
      deep: {
        intro: [
          "**Martingale problem and diffusions.** A diffusion with generator $L=\\frac12a(x)\\partial_{xx}+b(x)\\partial_x$ is characterized by the martingale problem; Stroock-Varadhan proved well-posedness for continuous, positive-definite $a$, which gives existence and uniqueness in law without Lipschitz regularity and shows the diffusion is the weak limit of discrete chains (Donsker-type invariance). Feller's boundary classification (natural, entrance, exit, regular) tells how a one-dimensional diffusion behaves at $0$ or $\\infty$ using the scale function and speed measure.",
          "**Spectral gap, Cheeger and functional inequalities.** For reversible chains and diffusions, the spectral gap, Poincare inequality, log-Sobolev inequality and Cheeger constant control mixing in $L^2$ and in entropy: $\\frac{h^2}2\\le\\gamma\\le2h$ (Cheeger), and a log-Sobolev constant gives mixing in $O(\\log\\log\\frac1{\\pi_{\\min}})$ steps; Bakry-Emery curvature $\\Gamma_2\\ge\\kappa\\Gamma$ gives $\\gamma\\ge\\kappa$ and concentration for the invariant measure.",
        ],
        key: [
          "**Martingale problem.** Weak well-posedness (Stroock-Varadhan) for continuous positive-definite diffusion matrices.",
          "**Cheeger inequality.** $\\frac{h^2}2\\le\\gamma\\le2h$ for reversible chains.",
          "**Bakry-Emery.** $\\Gamma_2\\ge\\kappa\\Gamma$ implies spectral gap $\\ge\\kappa$ and Gaussian concentration.",
        ],
        example: [
          "**Scale function.** For $L=\\frac12\\sigma^2\\partial_{xx}+b\\partial_x$ the scale $s'(x)=\\exp(-\\int\\frac{2b}{\\sigma^2})$ gives exit probabilities $P_x(\\text{hit }b\\text{ before }a)=\\frac{s(x)-s(a)}{s(b)-s(a)}$; for OU with $\\theta=1$, $\\sigma=1$: $s'(x)=e^{x^2}$.",
          "**Cheeger bound.** For the lazy walk on a cycle of $n$ vertices the conductance is of order $\\frac1n$, so Cheeger gives $\\frac1{n^2}\\lesssim\\gamma\\lesssim\\frac1n$; the true gap is of order $\\frac1{n^2}$, so mixing needs on the order of $n^2$ steps.",
          "**Gaussian measure.** The Ornstein-Uhlenbeck generator with $\\theta=1$ has stationary $N(0,\\frac12)$ for $\\sigma=1$ and spectral gap $\\theta=1$ (Hermite polynomials are eigenfunctions with eigenvalues $-k\\theta$).",
        ],
        mistakes: [
          "Applying the spectral gap bound to a non-reversible chain: for non-reversible chains the relevant quantity is the spectral gap of the multiplicative reversibilization or a hypocoercive argument.",
          "Forgetting that continuous-time bounds like $e^{-\\gamma t}$ and discrete-time bounds $(1-\\gamma)^n$ use different gaps (the discrete one needs the second eigenvalue in absolute value).",
          "Ignoring boundary behaviour of a diffusion: reaching $0$ for a Bessel process depends on the dimension ($d<2$ yes, $d\\ge2$ no).",
        ],
        formulas: [
          "$L=\\frac12a\\partial_{xx}+b\\partial_x$; $s'(x)=\\exp(-\\int\\frac{2b}a)$; $P_x(\\text{hit }b\\text{ first})=\\frac{s(x)-s(a)}{s(b)-s(a)}$",
          "Cheeger: $\\frac{h^2}2\\le\\gamma\\le2h$; $\\Gamma_2\\ge\\kappa\\Gamma\\Rightarrow\\gamma\\ge\\kappa$; OU eigenvalues $-k\\theta$ (Hermite)",
          "Bessel hits $0$ iff dimension $<2$",
        ],
      },
      quiz: [
        mc("Basics", "The Chapman-Kolmogorov equation says", "$P_{t+s}=P_tP_s$", ["$P_t=P_s$", "$P_t=0$", "$P_{t+s}=P_t+P_s$"], "Semigroup property."),
        mc("Basics", "The generator of a finite continuous-time chain is a matrix $Q$ whose rows", "sum to $0$", ["sum to $1$", "are positive", "are orthogonal"], "$P_t=e^{tQ}$."),
        mc("Key ideas", "For rates $a=1$, $b=2$ the stationary law is", "$(\\frac23,\\frac13)$", ["$(\\frac13,\\frac23)$", "$(\\frac12,\\frac12)$", "$(1,2)$"], "$\\pi=(\\frac b{a+b},\\frac a{a+b})$."),
        mc("Key ideas", "The M/M/1 queue with $\\rho=\\frac12$ has $\\pi_0=$", "$\\frac12$", ["$\\frac14$", "$1$", "$\\frac23$"], "$1-\\rho$."),
        mc("Worked examples", "$P_{00}(1)$ for the two-state chain with $a=1$, $b=2$ is about", "$0.683$", ["$0.5$", "$0.9$", "$0.333$"], "$\\frac23+\\frac13e^{-3}$."),
        mc("Worked examples", "The stationary variance of $dX=-2X\\,dt+dW$ is", "$0.25$", ["$0.5$", "$1$", "$2$"], "$\\frac{\\sigma^2}{2\\theta}=\\frac14$."),
        mc("Worked examples", "A pure birth chain with $\\lambda_k=k^2$", "explodes in finite time", ["never explodes", "is null recurrent", "has no jumps"], "$\\sum1/k^2<\\infty$."),
        mc("Theory and proofs", "Dynkin's martingale is", "$f(X_t)-f(X_0)-\\int_0^tLf(X_s)ds$", ["$f(X_t)$ alone", "$\\int f\\,dt$", "$f(X_t)^2$"], "Compensated $f(X)$."),
        mc("Theory and proofs", "Detailed balance $\\pi_iq_{ij}=\\pi_jq_{ji}$ implies", "$\\pi$ is invariant (and the chain is reversible)", ["the chain is transient", "$\\pi$ is uniform", "the chain is periodic"], "Sum over $i$."),
        mc("Theory and proofs", "Convergence to stationarity is proved by coupling via", "bounding $P(\\tau>n)$ for the meeting time $\\tau$", ["Fatou's lemma", "Jensen's inequality", "Holder's inequality"], "TV distance $\\le P(\\tau>n)$."),
        mc("Common mistakes", "$P_t=e^{tQ}$ means", "the matrix exponential, not entrywise", ["entrywise exponential", "$1+tQ$ exactly", "$Q^t$"], "Rows of $P_t$ sum to $1$."),
        mc("Common mistakes", "Symmetric random walk on $\\mathbb Z$ has counting measure invariant but is", "null recurrent (the measure is not normalizable)", ["positive recurrent", "transient", "reversible only for $n$ even"], "No stationary probability law."),
        mc("Common mistakes", "A stationary $\\pi$ for a biased walk on a cycle is uniform but the chain is", "not reversible (it has a circulating flow)", ["reversible", "transient", "periodic"], "Detailed balance fails.", true),
        mc("Quick reference", "$\\pi_i=$ for a positive recurrent chain", "$\\frac1{E_iT_i}$", ["$E_iT_i$", "$\\frac1{n}$", "$1$"], "Return time."),
        mc("Quick reference", "The backward Kolmogorov equation is", "$\\partial_tu=Lu$", ["$\\partial_tu=L^*u$", "$u=Lu$", "$\\partial_tu=0$"], "Forward uses the adjoint."),
      ],
    },
  );

  // ---- Figures: the two-state chain relaxing to its stationary law; M/M/1 stationary distribution. ----
  const relax = (() => {
    let inner = text(240, 14, "Two-state chain, rates a = 1, b = 2: P_00(t) relaxes to 2/3", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 140; const sx = 330; const sy = 100;
    inner += line(ox, oy, ox + sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    inner += line(ox, oy - (2 / 3) * sy, ox + sx, oy - (2 / 3) * sy, "fg-c");
    let d = "";
    for (let k = 0; k <= 40; k += 1) { const t = (k / 40) * 3; const v = 2 / 3 + (1 / 3) * Math.exp(-3 * t); d += `${k === 0 ? "M" : "L"}${FG.n(ox + (t / 3) * sx)},${FG.n(oy - v * sy)} `; }
    inner += path(d, "fg-a");
    inner += text(ox - 6, oy - (2 / 3) * sy + 4, "2/3", label("fg-tc", "end", 10)) + text(ox - 6, oy - sy + 4, "1", label("fg-tm", "end", 10)) + text(ox + sx, oy + 14, "t", label("fg-tm", "end", 10));
    inner += text(ox + 90, oy - sy + 16, "P_00(t) = 2/3 + (1/3) e^(-3t)", label("fg-ta", "start", 10)) + text(ox + 150, oy - (2 / 3) * sy + 20, "stationary pi_0 = 2/3", label("fg-tc", "start", 10)) + text(ox + 150, oy - (2 / 3) * sy + 34, "spectral gap a + b = 3", label("fg-tm", "start", 10));
    return FG.svg(inner, "A decaying exponential curve showing the probability of being in state zero starting from zero for a two state continuous time chain, starting at one and settling at the stationary value two thirds with relaxation rate three", { w: 480, h: 176 });
  })();
  const queue = (() => {
    let inner = text(240, 14, "M/M/1 queue, rho = 1/2: stationary law pi_k = (1 - rho) rho^k", label("fg-ta", "middle", 11));
    const ox = 60; const oy = 140; const bw = 36; const sy = 190;
    inner += line(ox - 6, oy, ox + 8 * bw, oy, "fg-axis");
    for (let k = 0; k < 8; k += 1) { const h = 0.5 * Math.pow(0.5, k) * sy; inner += rect(ox + k * bw, oy - h, bw - 6, h, "fg-fill-a") + text(ox + k * bw + (bw - 6) / 2, oy + 14, String(k), label("fg-tm", "middle", 10)); }
    inner += text(ox + bw * 0 + 15, oy - 0.5 * sy - 6, "1/2", label("fg-ta", "middle", 10)) + text(ox + bw + 15, oy - 0.25 * sy - 6, "1/4", label("fg-ta", "middle", 10)) + text(ox + 2 * bw + 15, oy - 0.125 * sy - 6, "1/8", label("fg-ta", "middle", 10));
    inner += text(300, 56, "detailed balance:", label("fg-t", "start", 10)) + text(300, 70, "pi_k lambda = pi_(k+1) mu", label("fg-tb", "start", 10)) + text(300, 92, "mean queue length", label("fg-t", "start", 10)) + text(300, 106, "rho/(1 - rho) = 1", label("fg-tc", "start", 10));
    inner += text(ox + 4 * bw, oy + 28, "number in the system, k", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Bar chart of a geometric stationary distribution for an M M 1 queue with load one half, bars of height one half, one quarter, one eighth and so on for queue lengths zero to seven", { w: 480, h: 176 });
  })();
  FIGURES["markov-processes-transition-kernels-semigroups-generators-invariant-measures-and-ergodic-theory"] = [
    { section: "Key ideas", caption: "A two-state chain relaxes to its stationary law at rate a + b.", svg: relax },
    { section: "Worked examples", caption: "Detailed balance gives the geometric stationary law of the M/M/1 queue.", svg: queue },
  ];
})();
