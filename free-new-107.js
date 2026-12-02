// Free-response questions for guides added after the first library (batch 107: mathematics, graduate, measure-theoretic probability, second half).

(() => {
  Object.assign(FREE_RESPONSE, {
    "brownian-motion-construction-reflection-principle-quadratic-variation-path-properties-and-donsker-invariance": [
      fr(
        "(a) State the reflection principle for $T_a$ and prove it. (b) Compute $P(\\max_{s\\le1}B_s\\ge1)$. (c) Why is $E[T_a]=\\infty$ although $T_a<\\infty$ a.s.?",
        "**(a)** For $a>0$: $P(\\max_{s\\le t}B_s\\ge a)=P(T_a\\le t)=2P(B_t\\ge a)$. Proof: split $P(T_a\\le t)$ according to whether $B_t\\ge a$ or $B_t<a$; by the strong Markov property at $T_a$ and the symmetry of the later increments the two pieces have equal probability, and $\\{B_t\\ge a\\}\\subset\\{T_a\\le t\\}$.",
        "**(b)** $2(1-\\Phi(1))=0.3173$.",
        "**(c)** $T_a$ has density $\\frac a{\\sqrt{2\\pi t^3}}e^{-a^2/2t}\\sim ct^{-3/2}$, so $\\int t\\cdot t^{-3/2}dt=\\infty$ (consistent with optional stopping failing: $E[B_{T_a}]=a\\ne0$).",
      ),
      fr(
        "(a) State the quadratic variation theorem and prove convergence in $L^2$. (b) Explain why Brownian paths cannot have bounded variation. (c) For the exit time $T$ of $(-a,b)$, find $P(B_T=b)$ and $E[T]$.",
        "**(a)** $\\sum(\\Delta B_i)^2\\to t$. The sum has mean $t$ and variance $\\sum2(\\Delta t_i)^2\\le2t\\cdot\\text{mesh}\\to0$, so it converges to $t$ in $L^2$.",
        "**(b)** If the total variation $V$ were finite then $\\sum(\\Delta B_i)^2\\le\\max|\\Delta B_i|\\cdot V\\to0$ by continuity, contradicting the limit $t>0$.",
        "**(c)** Optional stopping on $B_t$ gives $P(B_T=b)=\\frac a{a+b}$, and on $B_t^2-t$ gives $E[T]=E[B_T^2]=ab$.",
      ),
    ],
    "large-deviations-cramer-theorem-rate-functions-exponential-tilting-sanov-theorem-and-varadhan-lemma": [
      fr(
        "(a) State Cramer's theorem. (b) Compute the rate function of fair coin tosses and evaluate it at $a=0.7$. (c) Compare $e^{-nI(0.7)}$ with the true probability for $n=100$.",
        "**(a)** For i.i.d. $X_i$ with finite $\\Lambda(\\theta)=\\log Ee^{\\theta X_1}$, $\\frac1n\\log P(\\bar X_n\\ge a)\\to-\\Lambda^*(a)$ for $a>\\mu$, where $\\Lambda^*(a)=\\sup_\\theta(\\theta a-\\Lambda(\\theta))$.",
        "**(b)** $\\Lambda(\\theta)=\\log\\frac{1+e^\\theta}2$, $\\theta^*=\\log\\frac a{1-a}$, $I(a)=a\\log2a+(1-a)\\log2(1-a)$; $I(0.7)=0.0823$.",
        "**(c)** $e^{-8.23}=2.7\\times10^{-4}$ is an upper bound; the exact value is $3.9\\times10^{-5}$: right exponent, polynomial prefactor ignored.",
      ),
      fr(
        "(a) Prove the Chernoff upper bound. (b) Explain the lower bound by exponential tilting. (c) State Sanov's theorem and say what the rate function is.",
        "**(a)** For $\\theta\\ge0$: $P(\\bar X_n\\ge a)\\le e^{-n\\theta a}E[e^{\\theta S_n}]=e^{-n(\\theta a-\\Lambda(\\theta))}$; minimize over $\\theta$.",
        "**(b)** Under the tilted law $dQ=e^{\\theta^*x-\\Lambda(\\theta^*)}dP$ with mean $a$, the event $\\{\\bar X_n\\approx a\\}$ has probability $\\to1$; the likelihood ratio on it is $\\approx e^{-n\\Lambda^*(a)}$, giving the matching lower bound.",
        "**(c)** The empirical measure $L_n$ of i.i.d. samples from $P$ satisfies the LDP with rate $D(Q\\|P)=\\sum Q\\log\\frac QP$ (relative entropy).",
      ),
    ],
    "markov-processes-transition-kernels-semigroups-generators-invariant-measures-and-ergodic-theory": [
      fr(
        "(a) For the two-state chain with rates $a$ and $b$, find $P_{00}(t)$ and the stationary law. (b) Evaluate for $a=1$, $b=2$, $t=1$. (c) How fast does it converge?",
        "**(a)** The forward equation $p'=-ap+b(1-p)$ with $p(0)=1$ gives $P_{00}(t)=\\frac b{a+b}+\\frac a{a+b}e^{-(a+b)t}$; stationary law $\\pi=(\\frac b{a+b},\\frac a{a+b})$.",
        "**(b)** $\\pi=(\\frac23,\\frac13)$ and $P_{00}(1)=\\frac23+\\frac13e^{-3}=0.683$.",
        "**(c)** Exponentially at rate $a+b=3$ (the spectral gap): total variation distance $\\frac13e^{-3t}$.",
      ),
      fr(
        "(a) Prove detailed balance implies invariance. (b) Find the stationary law of the M/M/1 queue and its mean. (c) State Dynkin's formula and use it to explain the Ornstein-Uhlenbeck stationary variance.",
        "**(a)** If $\\pi_iq_{ij}=\\pi_jq_{ji}$ then $(\\pi Q)_j=\\sum_i\\pi_iq_{ij}=\\pi_j\\sum_iq_{ji}=0$.",
        "**(b)** Balance $\\pi_k\\lambda=\\pi_{k+1}\\mu$ gives $\\pi_k=(1-\\rho)\\rho^k$ with mean $\\frac\\rho{1-\\rho}$ (needs $\\rho<1$); $\\rho=\\frac12$: mean $1$.",
        "**(c)** $f(X_t)-\\int_0^tLf(X_s)ds$ is a martingale. For $f=x^2$ in OU, $\\frac d{dt}E[X^2]=-2\\theta E[X^2]+\\sigma^2$, whose stationary solution is $\\frac{\\sigma^2}{2\\theta}$.",
      ),
    ],
    "stochastic-calculus-ito-integral-ito-formula-stochastic-differential-equations-girsanov-theorem-and-black-scholes": [
      fr(
        "(a) State the Ito isometry. (b) Compute $\\int_0^tB_s\\,dB_s$ and verify its variance at $t=1$. (c) What changes if the integrand is evaluated at the right endpoint?",
        "**(a)** $E[(\\int_0^tH\\,dB)^2]=E\\int_0^tH_s^2ds$ for adapted $H$.",
        "**(b)** $\\int_0^tB\\,dB=\\frac12(B_t^2-t)$; variance at $t=1$ is $\\frac14\\operatorname{Var}(B_1^2)=\\frac12=\\int_0^1s\\,ds$.",
        "**(c)** The sum converges to $\\frac12B_t^2$ (Stratonovich), which obeys the ordinary chain rule but is not a martingale.",
      ),
      fr(
        "(a) State Ito's formula and apply it to $f(x)=x^4$ to find $E[B_t^4]$. (b) Solve geometric Brownian motion and find its mean and median. (c) What does Girsanov's theorem change?",
        "**(a)** $df(X)=f'dX+\\frac12f''d[X]$; $d(B^4)=4B^3dB+6B^2dt$ so $E[B_t^4]=6\\int_0^ts\\,ds=3t^2$.",
        "**(b)** $S_t=S_0e^{(\\mu-\\sigma^2/2)t+\\sigma B_t}$; mean $S_0e^{\\mu t}$, median $S_0e^{(\\mu-\\sigma^2/2)t}$.",
        "**(c)** It changes the drift: under $dQ=Z_T\\,dP$ with $Z=\\exp(-\\int\\theta\\,dB-\\frac12\\int\\theta^2)$, $\\tilde B=B+\\int\\theta$ is a Brownian motion; volatility is unchanged.",
      ),
    ],
  });
})();
