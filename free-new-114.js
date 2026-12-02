// Free-response questions for guides added after the first library (batch 114: mathematics, graduate, optimization and applied mathematics).

(() => {
  Object.assign(FREE_RESPONSE, {
    "convex-analysis-subgradients-conjugate-functions-lagrangian-duality-kkt-conditions-and-first-order-methods": [
      fr(
        "(a) Find the subdifferential of $|x|$ at $0$ and the conjugate of $|x|$. (b) Solve $\\min x^2+y^2$ s.t. $x+y\\ge2$ by KKT and find the dual value. (c) What does Slater's condition give?",
        "**(a)** $\\partial|x|(0)=[-1,1]$; the conjugate is $0$ on $[-1,1]$ and $+\\infty$ outside.",
        "**(b)** With $L=x^2+y^2+\\lambda(2-x-y)$: $x=y=\\frac\\lambda2$, $d(\\lambda)=2\\lambda-\\frac{\\lambda^2}2$ is maximal at $\\lambda=2$ with value $2$; the primal optimum is $(1,1)$ with value $2$.",
        "**(c)** Strong duality (no gap) for convex problems with a strictly feasible point, and existence of KKT multipliers.",
      ),
      fr(
        "(a) For $f=\\frac12(x^2+10y^2)$ find the best constant step and the rate. (b) Compute the soft threshold of $1.3$ with $\\tau=0.5$. (c) State two uses of convexity in algorithms.",
        "**(a)** $\\kappa=10$; the step $\\frac2{L+\\mu}=\\frac2{11}$ gives rate $\\frac{\\kappa-1}{\\kappa+1}=0.818$ per step with zigzagging in $y$.",
        "**(b)** $\\operatorname{sign}(1.3)\\max(1.3-0.5,0)=0.8$; values below $0.5$ in magnitude go to $0$.",
        "**(c)** Local minima are global so gradient methods are reliable, and duality gives certified lower bounds that serve as stopping criteria.",
      ),
    ],
    "stochastic-optimization-stochastic-gradient-descent-robbins-monro-newsvendor-bandits-and-optimal-stopping": [
      fr(
        "(a) State the Robbins-Monro conditions. (b) Show SGD with step $\\frac1k$ on $\\frac12\\mathbb E(x-\\xi)^2$ is the sample mean. (c) Find the stationary variance for $f=\\frac12x^2$ with step $0.1$ and noise $\\sigma=1$.",
        "**(a)** $\\sum a_k=\\infty$ and $\\sum a_k^2<\\infty$.",
        "**(b)** $x_k=x_{k-1}-\\frac1k(x_{k-1}-\\xi_k)=\\frac{k-1}kx_{k-1}+\\frac1k\\xi_k$, so by induction $x_k=\\frac1k\\sum\\xi_i$ with error $\\frac\\sigma{\\sqrt k}$.",
        "**(c)** $\\frac{\\alpha\\sigma^2}{2-\\alpha}=\\frac{0.1}{1.9}=0.0526$.",
      ),
      fr(
        "(a) Solve the newsvendor problem with $c_u=5$, $c_o=2$ and demand $N(100,20^2)$. (b) Find the best secretary strategy for $n=10$. (c) What regret does UCB achieve?",
        "**(a)** The critical fractile is $\\frac57=0.714$ with $z=0.566$, so $q^*=100+20(0.566)=111.3$.",
        "**(b)** Skip the first $3$ and take the first candidate better than all seen: success probability $0.3987$ (tending to $\\frac1e$ for large $n$).",
        "**(c)** $O(\\sum\\frac{\\ln T}{\\Delta_i})$, matching the Lai-Robbins lower bound $\\Omega(\\ln T)$.",
      ),
    ],
    "inverse-problems-ill-posedness-singular-value-decomposition-tikhonov-regularization-and-the-discrepancy-principle": [
      fr(
        "(a) Why is numerical differentiation of noisy data ill-posed? Find the optimal step for $\\delta=10^{-3}$, $|f''|=1$. (b) Derive the Tikhonov filter factors. (c) Evaluate them for $\\alpha=10^{-3}$ at $\\sigma=0.1$ and $0.01$.",
        "**(a)** The error is $\\frac\\delta h+\\frac h2$; it is smallest at $h=\\sqrt{2\\delta}=0.0447$ with error $0.0447$, and smaller steps amplify noise.",
        "**(b)** $(A^{\\mathsf T}A+\\alpha I)x=A^{\\mathsf T}b$ gives coefficients $\\frac{\\sigma_k}{\\sigma_k^2+\\alpha}\\langle b,u_k\\rangle$, i.e. factors $\\frac{\\sigma_k^2}{\\sigma_k^2+\\alpha}$ times the naive inverse.",
        "**(c)** $\\frac{10^{-2}}{10^{-2}+10^{-3}}=0.909$ and $\\frac{10^{-4}}{1.1\\times10^{-3}}=0.091$.",
      ),
      fr(
        "(a) State the discrepancy principle. (b) Relate Tikhonov regularization to a Bayesian prior. (c) Why can compressed sensing recover sparse signals?",
        "**(a)** Choose $\\alpha$ so the residual $\\lVert Ax_\\alpha-b^\\delta\\rVert$ is about the noise level $\\delta$: do not fit the noise.",
        "**(b)** A Gaussian prior of scale $\\tau$ and noise $\\sigma$ give the MAP estimate with $\\alpha=\\frac{\\sigma^2}{\\tau^2}$.",
        "**(c)** If $A$ satisfies the null space (or restricted isometry) property, minimizing $\\lVert x\\rVert_1$ subject to $Ax=b$ returns the unique sparse solution from about $s\\ln\\frac ns$ measurements.",
      ),
    ],
    "mathematical-biology-population-models-epidemics-sir-lotka-volterra-reaction-diffusion-and-turing-patterns": [
      fr(
        "(a) For SIR with $\\beta=0.3$, $\\gamma=0.1$ find $R_0$, the doubling time and the herd immunity threshold. (b) Find the peak infected fraction and the final size. (c) Why does the epidemic overshoot?",
        "**(a)** $R_0=3$; early growth rate $\\gamma(R_0-1)=0.2$ so doubling time $\\frac{\\ln2}{0.2}=3.47$ days; threshold $1-\\frac13=0.667$.",
        "**(b)** Peak $1-\\frac{1+\\ln3}3=0.30$; the final size solves $z=1-e^{-3z}$, so $z=0.9405$.",
        "**(c)** At the threshold the number of infected is at its maximum, and those infected keep infecting others, so many more than the threshold fraction are eventually infected.",
      ),
      fr(
        "(a) Find the Lotka-Volterra equilibrium for $a=1$, $b=0.1$, $c=0.02$, $d=0.4$ and prove orbits are closed. (b) Compute the Fisher-KPP speed for $r=0.5$, $D=1$. (c) State the Turing condition for the given kinetics.",
        "**(a)** The equilibrium is $(\\frac dc,\\frac ab)=(20,10)$; $V=cx-d\\ln x+by-a\\ln y$ has $\\dot V=0$ and a unique minimum there, so level sets are closed curves.",
        "**(b)** $c^*=2\\sqrt{rD}=2\\sqrt{0.5}=1.41$.",
        "**(c)** With Jacobian $\\begin{pmatrix}0.5&-1\\\\1&-1.5\\end{pmatrix}$, $D_u=1$, $D_v=d$: instability needs $0.5d-1.5>0$ and $(0.5d-1.5)^2>d$, i.e. $d>9$.",
      ),
    ],
    "information-theory-source-coding-huffman-codes-channel-capacity-shannon-coding-theorem-and-error-correcting-codes": [
      fr(
        "(a) Build the Huffman code for $(0.4,0.3,0.2,0.1)$ and compare with entropy. (b) Compute the capacity of a BSC with $p=0.11$. (c) State the noisy-channel coding theorem.",
        "**(a)** Codewords $0,10,110,111$ give average length $1.9$ bits versus entropy $1.846$ bits.",
        "**(b)** $C=1-h(0.11)=1-0.4999=0.50$ bit per use.",
        "**(c)** For any rate $R<C$ there are codes with error probability tending to $0$; for $R>C$ the error probability stays bounded away from $0$.",
      ),
      fr(
        "(a) Encode $1011$ in the Hamming $(7,4)$ code and correct an error in position $5$. (b) Compute $D(p\\Vert q)$ for $p=(0.5,0.5)$, $q=(0.9,0.1)$. (c) Find the capacity of a $3$ kHz line with SNR $1000$.",
        "**(a)** The codeword is $0110011$; flipping position $5$ gives $0110111$ with syndrome $101_2=5$, so flip bit $5$ back.",
        "**(b)** $0.5\\log_2\\frac{0.5}{0.9}+0.5\\log_2\\frac{0.5}{0.1}=0.737$ bits, the extra cost of coding with the wrong model (the reverse divergence is $0.531$).",
        "**(c)** $C=3000\\log_2(1001)\\approx29.9$ kbit/s.",
      ),
    ],
  });
})();
