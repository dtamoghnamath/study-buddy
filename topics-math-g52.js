// Built-in topics (Mathematics, graduate, Probability theory (measure-theoretic), part 7): stochastic calculus and Ito's formula.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "stochastic-calculus-ito-integral-ito-formula-stochastic-differential-equations-girsanov-theorem-and-black-scholes",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Stochastic Calculus: The Ito Integral, Ito's Formula, Stochastic Differential Equations, Girsanov's Theorem and Black-Scholes",
      keywords: ["ito integral and ito isometry", "ito formula and quadratic variation", "stochastic differential equation existence and uniqueness", "geometric brownian motion", "black scholes formula and risk neutral pricing", "girsanov theorem and change of measure", "stratonovich integral versus ito integral", "feynman kac formula", "martingale representation theorem", "levy characterization of brownian motion", "tanaka formula and local time", "stochastic exponential and novikov condition"],
      intro: [
        "Brownian motion has infinite variation, so $\\int H\\,dB$ cannot be defined path by path. **Ito's construction** defines the stochastic integral for adapted integrands as an $L^2$ limit of left-endpoint Riemann sums: the result is a **martingale** with the **Ito isometry** $E[(\\int_0^tH\\,dB)^2]=E\\int_0^tH_s^2ds$. The price is that the ordinary chain rule changes.",
        "**Ito's formula** is the stochastic chain rule: for a smooth $f$, $df(B_t)=f'(B_t)dB_t+\\frac12f''(B_t)dt$, because the quadratic variation $d[B]_t=dt$ is of the same order as $dt$. It leads to **stochastic differential equations** $dX=b(X)dt+\\sigma(X)dB$, to the geometric Brownian motion of finance, to the Black-Scholes pricing formula, to Feynman-Kac representations of PDE solutions, and to **Girsanov's theorem**, which changes the drift by changing the probability measure.",
        "This guide builds the Ito integral, proves Ito's formula and the isometry on examples, solves linear SDEs, derives the Black-Scholes price via risk-neutral expectation, and states the theorems of Girsanov, Levy, martingale representation and Tanaka.",
      ],
      key: [
        "**Ito integral.** For adapted $H$ with $E\\int_0^tH_s^2ds<\\infty$, define $\\int_0^tH\\,dB=\\lim\\sum H_{t_{i-1}}(B_{t_i}-B_{t_{i-1}})$ in $L^2$. It is a continuous martingale with $E[\\int H\\,dB]=0$ and **Ito isometry** $E[(\\int_0^tH\\,dB)^2]=E\\int_0^tH_s^2ds$. Example: $\\operatorname{Var}\\int_0^1s\\,dB_s=\\int_0^1s^2ds=\\frac13$.",
        "**A first computation.** $\\int_0^tB_s\\,dB_s=\\frac12(B_t^2-t)$, not $\\frac12B_t^2$: the correction $-\\frac t2$ comes from the quadratic variation. It has mean $0$ and variance $\\frac14E[(B_1^2-1)^2]=\\frac14\\cdot2=\\frac12$ at $t=1$, matching the isometry $\\int_0^1s\\,ds=\\frac12$.",
        "**Ito's formula.** For a continuous semimartingale $X$ and $f\\in C^2$: $f(X_t)=f(X_0)+\\int_0^tf'(X_s)dX_s+\\frac12\\int_0^tf''(X_s)d[X]_s$. For $dX=b\\,dt+\\sigma\\,dB$: $df(X)=(f'b+\\frac12\\sigma^2f'')dt+f'\\sigma\\,dB$. In several variables, $df=\\sum\\partial_if\\,dX^i+\\frac12\\sum\\partial_{ij}f\\,d[X^i,X^j]$ with $dB^idB^j=\\delta_{ij}dt$.",
        "**Rules of the calculus.** $dB\\,dB=dt$, $dB\\,dt=0$, $dt\\,dt=0$. Product rule: $d(XY)=X\\,dY+Y\\,dX+d[X,Y]$. Moments by Ito: $d(B^4)=4B^3dB+6B^2dt$ gives $E[B_t^4]=6\\int_0^tE[B_s^2]ds=3t^2$; $d(e^{B})=e^BdB+\\frac12e^Bdt$ gives $E[e^{B_t}]=e^{t/2}$.",
        "**Geometric Brownian motion.** $dS=\\mu S\\,dt+\\sigma S\\,dB$ has the solution $S_t=S_0\\exp((\\mu-\\frac{\\sigma^2}2)t+\\sigma B_t)$, with $E[S_t]=S_0e^{\\mu t}$ and $\\operatorname{Var}S_t=S_0^2e^{2\\mu t}(e^{\\sigma^2t}-1)$. For $\\mu=0.1$, $\\sigma=0.2$, $t=1$: median $S_0e^{0.08}=1.0833S_0$, mean $1.1052S_0$, $P(S_1>S_0)=\\Phi(0.4)=0.655$.",
        "**Linear SDEs.** Ornstein-Uhlenbeck $dX=-\\theta X\\,dt+\\sigma\\,dB$ is solved by the integrating factor $e^{\\theta t}$: $X_t=e^{-\\theta t}X_0+\\sigma\\int_0^te^{-\\theta(t-s)}dB_s$, Gaussian with variance $\\frac{\\sigma^2}{2\\theta}(1-e^{-2\\theta t})$ (for $\\theta=\\sigma=1$, $t=1$: $0.4323$ starting from a constant).",
        "**Existence and uniqueness.** If $b$ and $\\sigma$ are Lipschitz with linear growth, $dX=b(X)dt+\\sigma(X)dB$ has a unique strong solution (Picard iteration plus Gronwall and the isometry); weaker conditions give weak solutions (Yamada-Watanabe: weak existence plus pathwise uniqueness gives a strong solution). Counterexample: Tanaka's equation $dX=\\operatorname{sign}(X)dB$ has weak but no strong solution.",
        "**Girsanov and Levy.** If $Z_t=\\exp(-\\int\\theta\\,dB-\\frac12\\int\\theta^2ds)$ is a true martingale (Novikov: $E\\exp(\\frac12\\int_0^T\\theta^2)<\\infty$), then under $dQ=Z_T\\,dP$ the process $\\tilde B_t=B_t+\\int_0^t\\theta_sds$ is a Brownian motion. **Levy's characterization:** a continuous local martingale with $[M]_t=t$ is a Brownian motion.",
        "**Black-Scholes.** Under the risk-neutral measure $dS=rS\\,dt+\\sigma S\\,d\\tilde B$, and the call price is $e^{-rT}E^Q[(S_T-K)^+]=S_0\\Phi(d_1)-Ke^{-rT}\\Phi(d_2)$ with $d_{1,2}=\\frac{\\log(S_0/K)+(r\\pm\\sigma^2/2)T}{\\sigma\\sqrt T}$. For $S_0=K=100$, $r=0.05$, $\\sigma=0.2$, $T=1$: $d_1=0.35$, $d_2=0.15$, price $10.45$, delta $\\Phi(d_1)=0.637$.",
      ],
      theory: [
        "**Construction of the integral.** For simple predictable $H=\\sum h_i\\mathbf 1_{(t_{i-1},t_i]}$ with $h_i\\in\\mathcal F_{t_{i-1}}$, the integral $\\sum h_i\\Delta B_i$ has cross terms with zero conditional mean, giving the isometry $E[(\\sum h_i\\Delta B_i)^2]=\\sum E[h_i^2]\\Delta t_i$. Simple processes are dense in $L^2(\\Omega\\times[0,t])$ (predictable), so the isometry extends the integral to all of that space as a linear isometry, and localization (stopping times) extends it to $\\int H^2<\\infty$ a.s.",
        "**Proof sketch of Ito's formula.** Taylor-expand $f(B_{t_i})-f(B_{t_{i-1}})=f'\\Delta B_i+\\frac12f''(\\Delta B_i)^2+o((\\Delta B_i)^2)$ and sum. The first sum converges to the Ito integral; the second sum converges to $\\frac12\\int f''(B)\\,ds$ because $\\sum f''(B_{t_{i-1}})(\\Delta B_i)^2\\to\\int f''(B_s)ds$ by the quadratic variation theorem (the fluctuation of $(\\Delta B_i)^2$ about $\\Delta t_i$ is of smaller order); the remainder vanishes since $\\sum|\\Delta B_i|^3\\to0$.",
        "**Strong solutions by Picard iteration.** Define $X^{(n+1)}_t=X_0+\\int_0^tb(X^{(n)})ds+\\int_0^t\\sigma(X^{(n)})dB$. Using $(a+b)^2\\le2a^2+2b^2$, Doob's inequality and the Ito isometry together with the Lipschitz constant $K$: $E\\sup_{s\\le t}|X^{(n+1)}-X^{(n)}|^2\\le C\\int_0^tE\\sup|X^{(n)}-X^{(n-1)}|^2ds$, which gives $\\le\\frac{(Ct)^n}{n!}$ and uniform convergence. Uniqueness uses Gronwall's lemma.",
        "**Girsanov via the exponential martingale.** For constant $\\theta$ and $Z=\\exp(-\\theta B_T-\\frac12\\theta^2T)$ (mean $1$), compute the characteristic function of $\\tilde B_T=B_T+\\theta T$ under $Q$: $E_Q[e^{iu\\tilde B_T}]=E[Ze^{iu(B_T+\\theta T)}]=e^{iu\\theta T-\\frac12\\theta^2T}E[e^{(iu-\\theta)B_T}]=e^{-u^2T/2}$, so $\\tilde B_T\\sim N(0,T)$; in general Levy's characterization finishes the proof. Cameron-Martin is the case of deterministic $\\theta$.",
        "**Martingale representation.** Every square-integrable martingale of the Brownian filtration has the form $M_t=M_0+\\int_0^tH\\,dB$. Financially, this means every contingent claim is replicable by trading the underlying (complete market). The proof shows the stochastic exponentials $\\exp(\\int h\\,dB-\\frac12\\int h^2)$ span $L^2(\\mathcal F_T)$, whence every claim is a stochastic integral.",
        "**Feynman-Kac and Tanaka.** If $u(t,x)=E_x[g(X_t)e^{-\\int_0^tV(X_s)ds}]$ then $\\partial_tu=Lu-Vu$, $u(0,\\cdot)=g$ (apply Ito to $u(T-s,X_s)e^{-\\int V}$, a martingale). Tanaka's formula $|B_t|=\\int_0^t\\operatorname{sign}(B_s)dB_s+L_t^0$ extends Ito's formula to convex functions with local time $L^0$ as the correction at the kink.",
      ],
      proofs: [
        "**The integral of $B$ against $B$.** With left-endpoint sums $\\sum B_{t_{i-1}}\\Delta B_i=\\frac12\\sum(B_{t_i}^2-B_{t_{i-1}}^2)-\\frac12\\sum(\\Delta B_i)^2=\\frac12B_t^2-\\frac12\\sum(\\Delta B_i)^2\\to\\frac12B_t^2-\\frac t2$ in $L^2$ by the quadratic variation theorem. Mean: $\\frac12(t-t)=0$ ✓. Variance at $t=1$: $\\frac14\\operatorname{Var}(B_1^2)=\\frac14(3-1)=\\frac12$, and the isometry gives $E\\int_0^1B_s^2ds=\\int_0^1s\\,ds=\\frac12$ ✓ (a simulation with $500$ steps gave $0.48$). The right-endpoint (Stratonovich) sum would converge to $\\frac12B_t^2$ instead.",
        "**Fourth moment by Ito's formula.** $f(x)=x^4$: $f'=4x^3$, $f''=12x^2$, so $d(B^4)=4B^3dB+6B^2dt$. Taking expectations (the stochastic integral is a martingale since $E\\int B^6<\\infty$): $E[B_t^4]=6\\int_0^tE[B_s^2]ds=6\\int_0^ts\\,ds=3t^2$ ✓, which matches $E[N(0,t)^4]=3t^2$. Likewise $f(x)=e^x$ gives $m(t)=E[e^{B_t}]$ with $m'=\\frac12m$, so $m=e^{t/2}$ ✓ ($e^{0.5}=1.6487$ at $t=1$).",
        "**Geometric Brownian motion.** Apply Ito to $\\log S$: $d\\log S=\\frac{dS}S-\\frac12\\frac{d[S]}{S^2}=(\\mu-\\frac{\\sigma^2}2)dt+\\sigma\\,dB$, so $S_t=S_0e^{(\\mu-\\sigma^2/2)t+\\sigma B_t}$. Then $E[S_t]=S_0e^{(\\mu-\\sigma^2/2)t}E[e^{\\sigma B_t}]=S_0e^{(\\mu-\\sigma^2/2)t+\\sigma^2t/2}=S_0e^{\\mu t}$, and $E[S_t^2]=S_0^2e^{(2\\mu+\\sigma^2)t}$. For $\\mu=0.1$, $\\sigma=0.2$, $t=1$: $\\operatorname{Var}=S_0^2(e^{0.24}-e^{0.20})=S_0^2(1.2712-1.2214)=0.0498S_0^2$ ✓. And $P(S_1>S_0)=P(0.08+0.2Z>0)=\\Phi(0.4)=0.655$ although the mean growth is $10\\%$.",
        "**Black-Scholes by risk-neutral expectation.** Under $Q$, $\\log S_T\\sim N(\\log S_0+(r-\\frac{\\sigma^2}2)T,\\sigma^2T)$. Writing $E^Q[(S_T-K)^+]=E^Q[S_T\\mathbf 1_{S_T>K}]-KQ(S_T>K)$ and using $Q(S_T>K)=\\Phi(d_2)$ and $E^Q[S_T\\mathbf 1_{S_T>K}]=S_0e^{rT}\\Phi(d_1)$ (a change of numeraire): price $=S_0\\Phi(d_1)-Ke^{-rT}\\Phi(d_2)$. Numerically $d_1=\\frac{0+0.07}{0.2}=0.35$, $d_2=0.15$, $\\Phi(0.35)=0.6368$, $\\Phi(0.15)=0.5596$: $63.68-95.12\\cdot0.5596=63.68-53.23=10.45$ ✓.",
        "**Ito isometry for a deterministic integrand.** $\\int_0^Ts\\,dB_s$ is Gaussian with mean $0$ and variance $\\int_0^Ts^2ds=\\frac{T^3}3$; for $T=1$ this is $\\frac13$. By integration by parts $\\int_0^TsdB_s=TB_T-\\int_0^TB_sds$, and indeed $\\operatorname{Var}(B_1-\\int_0^1B_sds)=1-2\\cdot\\frac12+\\frac13=\\frac13$ ✓ (using $\\operatorname{Cov}(B_1,\\int B)=\\frac12$ and $\\operatorname{Var}\\int_0^1B=\\frac13$).",
        "**Girsanov for a drifted Brownian motion.** Under $P$, $X_t=B_t+\\theta t$ has drift $\\theta$. Let $dQ/dP=\\exp(-\\theta B_T-\\frac12\\theta^2T)$. Then under $Q$, $X$ is a standard Brownian motion on $[0,T]$. Consequently for $\\theta=1$, $T=1$: $P(X_1>2)=E_Q[\\exp(\\theta X_1-\\frac12\\theta^2)\\mathbf 1_{X_1>2}]=e^{-1/2}\\int_2^\\infty e^{x}\\varphi(x)dx=1-\\Phi(1)=0.1587$ ✓ (since $X_1\\sim N(1,1)$ under $P$).",
      ],
      example: [
        "**Finance.** Black-Scholes prices options by replicating them with the stock and a bond (delta hedging); the Vasicek and Cox-Ingersoll-Ross interest rate models are SDEs; risk-neutral valuation uses Girsanov to switch drift $\\mu\\to r$; stochastic volatility models (Heston) use correlated Brownian motions and Ito's formula in two variables.",
        "**Physics, biology and engineering.** The Langevin equation, Fokker-Planck equation and Kalman-Bucy filter are Ito SDE theory; population dynamics with environmental noise ($dN=rN\\,dt+\\sigma N\\,dB$) shows extinction when $r<\\frac{\\sigma^2}2$ even though the mean grows; stochastic control and filtering (Zakai equation) rely on Girsanov.",
        "**Analysis and PDE.** The Feynman-Kac formula represents solutions of the heat equation with potential as expectations, the Dirichlet problem as exit-time averages and Black-Scholes as a PDE; Malliavin calculus extends the calculus to smooth Wiener functionals and proves hypoellipticity (Hormander) probabilistically.",
      ],
      mistakes: [
        "Applying the ordinary chain rule: $d(B^2)=2B\\,dB+dt$, not $2B\\,dB$; forgetting the $\\frac12f''\\,d[X]$ term turns the correct $\\int B\\,dB=\\frac12(B^2-t)$ into $\\frac12B^2$.",
        "Evaluating the integrand at the midpoint or right endpoint and still calling the result the Ito integral: midpoint gives Stratonovich, which obeys the ordinary chain rule but is not a martingale.",
        "Using $E[S_t]=S_0e^{(\\mu-\\sigma^2/2)t}$: that is the median growth; the mean is $S_0e^{\\mu t}$, and the typical path growth rate $\\mu-\\frac{\\sigma^2}2$ can be negative while the mean increases.",
        "Assuming Girsanov's density is always a martingale: the stochastic exponential is only a local martingale in general; Novikov's condition (or Kazamaki's) guarantees $E[Z_T]=1$.",
        "Treating $dB\\,dt$ or $dt^2$ as of order $dt$: only $dB\\,dB=dt$ survives; the Ito table is $dB^2=dt$, $dB\\,dt=dt^2=0$.",
      ],
      formulas: [
        "$E[(\\int_0^tH\\,dB)^2]=E\\int_0^tH^2ds$; $\\int_0^tB\\,dB=\\frac12(B_t^2-t)$; $dB^2=dt$; $d(XY)=X\\,dY+Y\\,dX+d[X,Y]$",
        "$df(X)=f'(X)dX+\\frac12f''(X)d[X]$; for $dX=b\\,dt+\\sigma dB$: $df=(f'b+\\frac12\\sigma^2f'')dt+\\sigma f'dB$",
        "GBM: $S_t=S_0e^{(\\mu-\\sigma^2/2)t+\\sigma B_t}$, $E[S_t]=S_0e^{\\mu t}$; OU: $\\operatorname{Var}X_t=\\frac{\\sigma^2}{2\\theta}(1-e^{-2\\theta t})$",
        "Girsanov: $Z=e^{-\\int\\theta dB-\\frac12\\int\\theta^2}$, $\\tilde B=B+\\int\\theta$; Black-Scholes call: $S\\Phi(d_1)-Ke^{-rT}\\Phi(d_2)$; Feynman-Kac: $\\partial_tu=Lu-Vu$",
      ],
      deep: {
        intro: [
          "**Semimartingales, local times and the general Ito theory.** The natural class of integrators is the **semimartingales** (a local martingale plus a finite variation process); the Bichteler-Dellacherie theorem says this is the largest class for which a reasonable stochastic integral with the dominated convergence property exists. Ito's formula, Tanaka's formula and the Ito-Tanaka (Meyer) formula for differences of convex functions use local times; the Doleans-Dade exponential $\\mathcal E(M)_t=\\exp(M_t-\\frac12[M]_t)$ solves $dZ=Z\\,dM$.",
          "**Stochastic flows, rough paths and Malliavin calculus.** Solutions of SDEs depend smoothly on the initial condition (stochastic flows of diffeomorphisms, Kunita); Lyons' rough path theory shows the solution map is continuous in a rough-path topology and allows the driving noise to be fractional Brownian motion; the Malliavin derivative $D_t$ and integration by parts formulas give densities of solutions (Hormander's theorem) and sensitivity (Greeks) in finance; the Ito-Wiener chaos expansion decomposes $L^2(\\Omega)$ into multiple integrals.",
        ],
        key: [
          "**Bichteler-Dellacherie.** Semimartingales are exactly the good integrators.",
          "**Doleans-Dade exponential.** $\\mathcal E(M)=\\exp(M-\\frac12[M])$ solves $dZ=Z\\,dM$.",
          "**Wiener chaos.** $L^2(\\Omega)=\\bigoplus_nH_n$ with multiple Wiener-Ito integrals.",
        ],
        example: [
          "**Stratonovich conversion.** For $dX=\\sigma(X)\\circ dB$ the Ito form is $dX=\\frac12\\sigma\\sigma'dt+\\sigma\\,dB$; with $\\sigma(x)=x$: $dX=\\frac12X\\,dt+X\\,dB$, solution $e^{B_t}$ (Stratonovich) versus $e^{B_t-t/2}$ for $dX=X\\,dB$ (Ito).",
          "**Population extinction.** $dN=rN\\,dt+\\sigma N\\,dB$ has $N_t=N_0e^{(r-\\sigma^2/2)t+\\sigma B_t}$; with $r=0.1$, $\\sigma=0.5$: the growth rate $0.1-0.125=-0.025<0$, so $N_t\\to0$ a.s. although $E[N_t]=N_0e^{0.1t}$ grows.",
          "**Chaos expansion.** $B_1^2-1=2\\int_0^1\\int_0^sdB_u\\,dB_s$: the second Hermite polynomial $H_2(B_1)=B_1^2-1$ is a second-chaos element, so $B_1^2=1+H_2(B_1)$.",
        ],
        mistakes: [
          "Ignoring that SDE solutions can explode in finite time for non-Lipschitz coefficients (e.g. $dX=X^2dt+dB$).",
          "Applying Girsanov's theorem to change the volatility: it changes drift only; the diffusion coefficient is determined by the quadratic variation, which is invariant under equivalent measure changes.",
          "Using Wiener chaos or Malliavin integration by parts without checking the smoothness / integrability of the functional.",
        ],
        formulas: [
          "$\\mathcal E(M)_t=\\exp(M_t-\\frac12[M]_t)$; Stratonovich: $\\sigma\\circ dB=\\sigma\\,dB+\\frac12\\sigma\\sigma'dt$",
          "Tanaka: $|B_t|=\\int\\operatorname{sign}(B)dB+L_t^0$; Clark-Ocone: $F=E F+\\int E[D_tF\\mid\\mathcal F_t]dB_t$",
          "extinction criterion for GBM: $r<\\frac{\\sigma^2}2$",
        ],
      },
      quiz: [
        mc("Basics", "The Ito integral $\\int H\\,dB$ is defined as the limit of sums that use the integrand at", "the left endpoint of each subinterval", ["the right endpoint", "the midpoint", "the maximum"], "Predictability makes it a martingale."),
        mc("Basics", "The Ito isometry states $E[(\\int_0^tH\\,dB)^2]=$", "$E\\int_0^tH_s^2ds$", ["$(E\\int H\\,ds)^2$", "$E[H]^2t$", "$0$"], "Cross terms vanish."),
        mc("Key ideas", "$\\int_0^tB_s\\,dB_s$ equals", "$\\frac12(B_t^2-t)$", ["$\\frac12B_t^2$", "$B_t^2$", "$\\frac t2$"], "Quadratic variation correction."),
        mc("Key ideas", "For geometric Brownian motion with $\\mu=0.1$, $\\sigma=0.2$ the mean of $S_1/S_0$ is", "$e^{0.1}=1.105$", ["$e^{0.08}=1.083$", "$e^{0.12}=1.127$", "$1$"], "The mean is $e^{\\mu t}$; the median is $e^{(\\mu-\\sigma^2/2)t}$."),
        mc("Worked examples", "$E[B_t^4]$ computed by Ito's formula is", "$3t^2$", ["$t^2$", "$6t^2$", "$t^4$"], "$6\\int s\\,ds$."),
        mc("Worked examples", "The Black-Scholes call with $S=K=100$, $r=5\\%$, $\\sigma=20\\%$, $T=1$ costs about", "$10.45$", ["$5.00$", "$20.00$", "$0$"], "$d_1=0.35$, $d_2=0.15$."),
        mc("Worked examples", "The variance of $\\int_0^1s\\,dB_s$ is", "$\\frac13$", ["$\\frac12$", "$1$", "$\\frac14$"], "$\\int_0^1s^2ds$."),
        mc("Theory and proofs", "Ito's formula differs from the ordinary chain rule by the term", "$\\frac12f''(X)\\,d[X]$", ["$f'(X)\\,dt$", "$f''(X)\\,dB$", "$0$"], "Quadratic variation of $B$ is $t$."),
        mc("Theory and proofs", "Girsanov's theorem changes", "the drift (via a change of measure)", ["the volatility", "the time scale", "the filtration"], "$\\tilde B=B+\\int\\theta$ is Brownian under $Q$."),
        mc("Theory and proofs", "Strong solutions for Lipschitz SDEs are obtained by", "Picard iteration and Gronwall's lemma", ["Fourier series", "the ergodic theorem", "Zorn's lemma"], "With the Ito isometry."),
        mc("Common mistakes", "In the Ito calculus $d(B^2)=$", "$2B\\,dB+dt$", ["$2B\\,dB$", "$B\\,dB$", "$dt$"], "Not the ordinary chain rule."),
        mc("Common mistakes", "A geometric Brownian motion with $r<\\sigma^2/2$", "tends to $0$ a.s. even though its mean grows", ["tends to infinity a.s.", "has constant mean $0$", "is a martingale"], "Median growth is $r-\\sigma^2/2<0$."),
        mc("Common mistakes", "Novikov's condition is used to ensure", "the stochastic exponential is a true martingale with mean $1$", ["the SDE has a Lipschitz drift", "$B$ is differentiable", "the integrand is bounded"], "Needed for Girsanov.", true),
        mc("Quick reference", "Levy's characterization says a continuous local martingale with $[M]_t=t$ is", "a Brownian motion", ["a Poisson process", "constant", "a martingale of finite variation"], "No other martingale has this quadratic variation."),
        mc("Quick reference", "The Feynman-Kac formula gives solutions of", "$\\partial_tu=Lu-Vu$ as expectations", ["$u=0$", "$\\Delta u=0$ only", "ordinary differential equations only"], "Via Ito applied to $u(T-s,X_s)e^{-\\int V}$."),
      ],
    },
  );

  // ---- Figures: Ito versus ordinary chain rule for B^2; geometric Brownian motion mean versus median. ----
  const itoTerm = (() => {
    let inner = text(240, 14, "Ito correction: B_t^2 = 2 integral B dB + t", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 140; const sx = 260; const sy = 22;
    inner += line(ox, oy, ox + sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    let d1 = "";
    for (let k = 0; k <= 40; k += 1) { const t = (k / 40) * 4; d1 += `${k === 0 ? "M" : "L"}${FG.n(ox + (t / 4) * sx)},${FG.n(oy - t * 0.5 * sy)} `; }
    inner += path(d1, "fg-c") + line(ox, oy, ox + sx, oy, "fg-b");
    inner += text(ox + sx + 8, oy - 4 * 0.5 * sy + 4, "E[B_t^2] = t", label("fg-tc", "start", 10)) + text(ox + sx + 8, oy + 4, "E[2 int B dB] = 0", label("fg-tb", "start", 10));
    inner += text(ox, 36, "the integral term has mean zero,", label("fg-t", "start", 10)) + text(ox, 50, "so the whole mean t comes from", label("fg-t", "start", 10)) + text(ox, 64, "the quadratic variation term", label("fg-ta", "start", 10));
    inner += text(ox, 170, "time t", label("fg-tm", "start", 10)) + text(ox + sx, 170, "(ordinary calculus would give 0 drift)", label("fg-tm", "end", 9));
    return FG.svg(inner, "A rising line showing the mean of the squared Brownian motion equal to t compared with a flat line at zero for the mean of twice the Ito integral of B against B, showing that the whole growth of the mean comes from the quadratic variation correction", { w: 480, h: 176 });
  })();
  const gbm = (() => {
    let inner = text(240, 14, "GBM with mu = 0.1, sigma = 0.2: mean grows faster than the median", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 140; const sx = 330; const sy = 280;
    inner += line(ox, oy, ox + sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    const curve = (rate, cl) => { let d = ""; for (let k = 0; k <= 30; k += 1) { const t = (k / 30) * 10; d += `${k === 0 ? "M" : "L"}${FG.n(ox + (t / 10) * sx)},${FG.n(oy - (Math.exp(rate * t) - 1) * sy / 2.8 * 0.55)} `; } inner += path(d, cl); };
    curve(0.1, "fg-a"); curve(0.08, "fg-c");
    inner += text(ox + 8, 58, "mean e^(mu t)", label("fg-ta", "start", 10)) + text(ox + 8, 72, "median e^((mu - sigma^2/2) t) = e^(0.08 t)", label("fg-tc", "start", 10)) + text(ox + 8, 86, "gap: sigma^2/2 = 0.02", label("fg-tm", "start", 10));
    inner += text(ox, oy + 14, "t = 0", label("fg-tm", "start", 10)) + text(ox + sx, oy + 14, "t = 10", label("fg-tm", "end", 10));
    return FG.svg(inner, "Two exponentially growing curves over ten years showing the mean growth rate point one and the median growth rate point zero eight, illustrating that the mean exceeds the median by the volatility correction", { w: 480, h: 176 });
  })();
  FIGURES["stochastic-calculus-ito-integral-ito-formula-stochastic-differential-equations-girsanov-theorem-and-black-scholes"] = [
    { section: "Key ideas", caption: "All of the growth of E[B_t^2] comes from the Ito correction term.", svg: itoTerm },
    { section: "Worked examples", caption: "The mean of geometric Brownian motion exceeds its median by the volatility correction.", svg: gbm },
  ];
})();
