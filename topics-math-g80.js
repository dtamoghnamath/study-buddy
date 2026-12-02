// Built-in topics (Mathematics, graduate, Optimization and applied mathematics, part 2): stochastic optimization.
(() => {
  const { text, line, arrow, circle, rect, path, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "stochastic-optimization-stochastic-gradient-descent-robbins-monro-newsvendor-bandits-and-optimal-stopping",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Stochastic Optimization: Stochastic Gradient Descent, Robbins-Monro, the Newsvendor Problem, Bandits and Optimal Stopping",
      keywords: ["stochastic optimization", "stochastic gradient descent and robbins monro conditions", "newsvendor problem and critical fractile", "sample average approximation", "multi armed bandits and ucb regret", "optimal stopping and the secretary problem", "simulated annealing and cooling schedules", "stochastic programming two stage recourse", "variance reduction svrg and minibatch", "dynamic programming and the bellman equation", "adam optimizer and momentum", "thompson sampling", "conditional value at risk", "stochastic approximation and the ode method"],
      intro: [
        "**Stochastic optimization** treats problems where the objective involves randomness: $\\min_x\\mathbb E[F(x,\\xi)]$, where $\\xi$ is a random variable (demand, data point, noise). Typically the expectation cannot be computed, only sampled. Two basic strategies: **stochastic approximation** (take one random sample at a time and move a little, as in **stochastic gradient descent**, the workhorse of machine learning) and **sample average approximation** (replace the expectation by an average of $N$ samples and solve the resulting deterministic problem).",
        "The mathematical issues are new compared with deterministic optimization. Noise prevents convergence with a constant step, so step sizes must decay according to the **Robbins-Monro conditions** $\\sum a_k=\\infty$, $\\sum a_k^2<\\infty$; convergence rates are limited by the statistical $\\frac1{\\sqrt k}$ barrier; and decisions are sequential, which leads to **dynamic programming**, **optimal stopping** (the secretary problem, with the famous $\\frac1e$ rule) and **bandit problems**, where one must trade exploration against exploitation.",
        "This guide computes with SGD (stationary variance with constant step, the running-mean example), solves the newsvendor problem with a numerical critical fractile, derives the secretary problem and the UCB regret scale, and explains simulated annealing, variance reduction and risk measures such as conditional value at risk.",
      ],
      key: [
        "**Stochastic gradient descent.** To minimize $f(x)=\\mathbb E[F(x,\\xi)]$ iterate $x_{k+1}=x_k-a_kg_k$ where $g_k$ is an unbiased estimate of $\\nabla f(x_k)$, e.g. $\\nabla F(x_k,\\xi_k)$ from one random sample (or a minibatch of $B$ samples, which divides the variance by $B$). One step costs $O(1)$ rather than $O(n)$ for the full gradient of a sum of $n$ terms.",
        "**Robbins-Monro conditions.** With $\\sum a_k=\\infty$ (the iterates can travel far enough) and $\\sum a_k^2<\\infty$ (noise averages out), SGD converges almost surely for convex smooth $f$. The choice $a_k=\\frac ck$ works for strongly convex problems and gives $\\mathbb E\\lVert x_k-x^*\\rVert^2=O(\\frac1k)$; for general convex problems $a_k\\sim\\frac1{\\sqrt k}$ gives $f(\\bar x_k)-f^*=O(\\frac1{\\sqrt k})$, and these rates cannot be improved with only noisy first-order information.",
        "**Running mean as SGD.** Minimizing $\\frac12\\mathbb E(x-\\xi)^2$ (the minimizer is $\\mathbb E\\xi$) by SGD with $a_k=\\frac1k$ gives $x_k=\\frac1k\\sum\\xi_i$, the sample mean: error standard deviation $\\frac\\sigma{\\sqrt k}$. For $\\xi\\sim N(3,2^2)$ and $k=100$: $\\frac2{10}=0.2$ (a simulation of $2000$ runs gave $0.202$).",
        "**Constant step sizes and the noise ball.** For $f=\\frac12x^2$ with gradient noise of standard deviation $\\sigma=1$ and constant step $\\alpha$, $x_{k+1}=(1-\\alpha)x_k-\\alpha\\xi_k$ has stationary variance $\\frac{\\alpha\\sigma^2}{2-\\alpha}$: $0.0526$ for $\\alpha=0.1$ (standard deviation $0.23$) and $0.00503$ for $\\alpha=0.01$. Large steps converge fast but to a noisy neighborhood; small steps are accurate but slow: the practical rule is to decay the step when progress stalls.",
        "**Sample average approximation (SAA).** Replace $\\mathbb E F(x,\\xi)$ by $\\frac1N\\sum F(x,\\xi_i)$ and solve the deterministic problem. The optimal value and solution converge as $N\\to\\infty$ (law of large numbers; uniform convergence), with error $O(\\frac1{\\sqrt N})$ in value and asymptotically normal fluctuations; the SAA optimal value is biased downward ($\\mathbb E[\\hat v_N]\\le v^*$), giving a statistical lower bound.",
        "**Newsvendor problem.** Order $q$ units before demand $D$ is known; cost $c_u$ per unit of unmet demand (underage) and $c_o$ per unit of leftover (overage). The optimal order is the **critical fractile** $q^*=F^{-1}\\big(\\frac{c_u}{c_u+c_o}\\big)$. With $c_u=5$, $c_o=2$ the fractile is $\\frac57=0.714$; for demand $N(100,20^2)$, $z_{0.714}=0.566$ and $q^*=100+20\\cdot0.566=111.3$ (order above the mean because shortage is costlier).",
        "**Optimal stopping and the secretary problem.** Candidates arrive in random order and each must be accepted or rejected immediately; to maximize the probability of choosing the best, skip the first $r-1$ and then take the first candidate better than all seen. The success probability is $\\frac{r-1}n\\sum_{j=r}^n\\frac1{j-1}$: for $n=10$ the best cutoff skips $3$ and wins with probability $0.3987$; as $n\\to\\infty$ the optimal skip fraction tends to $\\frac1e$ and the probability to $\\frac1e=0.3679$ ($0.371$ for $n=100$ with skip $37$).",
        "**Multi-armed bandits.** $K$ arms with unknown mean rewards; each pull yields a sample; regret is the shortfall from always playing the best arm. Lai-Robbins: any consistent policy has regret $\\Omega(\\ln T)$. **UCB1** (play the arm maximizing the empirical mean plus $\\sqrt{2\\ln t/n_i}$) has regret at most $8\\sum_i\\frac{\\ln T}{\\Delta_i}+O(1)$: for a gap $\\Delta=0.1$ and $T=10^4$ the main term is $8\\cdot\\frac{9.21}{0.1}=737$ pulls' worth of regret. **Thompson sampling** (sample from the posterior and play the best sample) matches the lower bound.",
        "**Annealing, variance reduction and risk.** **Simulated annealing** accepts a worse move with probability $e^{-\\Delta E/T}$ and cools $T_k$ slowly ($T_k=\\frac c{\\ln k}$ guarantees convergence to the global minimum for large enough $c$ (Hajek)). **SVRG** and SAGA reduce the variance of SGD for finite sums and achieve **linear** convergence with $O(n+\\kappa)$ gradient evaluations. Risk-averse stochastic programs replace the expectation by **CVaR**, the average of the worst $(1-\\alpha)$ fraction of outcomes, a convex risk measure.",
      ],
      theory: [
        "**Stochastic approximation and the ODE method.** For $x_{k+1}=x_k+a_k(h(x_k)+M_{k+1})$ with martingale noise $M$, the interpolated process follows the ODE $\\dot x=h(x)$ with perturbations that vanish under Robbins-Monro (Kushner-Clark, Benaim). Limit points are chain-recurrent points of the ODE; for $h=-\\nabla f$ the iterates converge to critical points of $f$, avoiding strict saddles almost surely when the noise is nondegenerate, which is why SGD can train nonconvex models.",
        "**Convergence rates of SGD.** Suppose $\\mathbb E\\lVert g_k\\rVert^2\\le G^2$. For convex $f$ and step $\\frac R{G\\sqrt K}$: $\\mathbb E[f(\\bar x_K)]-f^*\\le\\frac{RG}{\\sqrt K}$ (average iterate). For $\\mu$-strongly convex $f$ and $a_k=\\frac1{\\mu k}$: $\\mathbb E[f(\\bar x_K)]-f^*=O(\\frac{G^2\\ln K}{\\mu K})$ (without log for suitable averaging). For nonconvex $L$-smooth $f$, $\\min_{k\\le K}\\mathbb E\\lVert\\nabla f(x_k)\\rVert^2=O(\\frac{1}{\\sqrt K})$: convergence to a stationary point. Minibatches reduce variance but, at fixed total samples, do not change the rate.",
        "**Variance reduction.** For $f=\\frac1n\\sum f_i$, SVRG stores a snapshot $\\tilde x$ and its full gradient $\\nabla f(\\tilde x)$ and uses $g_k=\\nabla f_i(x_k)-\\nabla f_i(\\tilde x)+\\nabla f(\\tilde x)$: still unbiased, but its variance goes to $0$ as $x_k,\\tilde x\\to x^*$. The result is linear convergence with $O((n+\\kappa)\\ln\\frac1\\varepsilon)$ gradient evaluations (Johnson-Zhang), versus $O(n\\kappa\\ln\\frac1\\varepsilon)$ for deterministic gradient descent and $O(\\frac\\kappa\\varepsilon)$ for plain SGD.",
        "**Adaptive methods.** **Momentum** keeps a running average of gradients; **AdaGrad** divides each coordinate step by the root of the accumulated squared gradients (good for sparse features); **Adam** combines momentum $m_k=\\beta_1m_{k-1}+(1-\\beta_1)g_k$ with an RMS scaling $v_k=\\beta_2v_{k-1}+(1-\\beta_2)g_k^2$ and step $\\frac{\\alpha\\hat m_k}{\\sqrt{\\hat v_k}+\\epsilon}$. Defaults $\\beta_1=0.9$, $\\beta_2=0.999$. Adam can fail to converge on some convex examples (Reddi et al.) which AMSGrad fixes; in practice it is robust for deep networks.",
        "**Stochastic programming with recourse.** In a **two-stage** problem a first-stage decision $x$ is made before the random $\\xi$ is seen and a second-stage (recourse) decision $y(\\xi)$ adapts: $\\min c^{\\mathsf T}x+\\mathbb E[Q(x,\\xi)]$, $Q(x,\\xi)=\\min\\{q^{\\mathsf T}y:Wy=h-Tx,\\ y\\ge0\\}$. If the scenarios are finite the problem is a large LP with the block-angular structure exploited by Benders decomposition (the L-shaped method); $Q$ is convex piecewise linear in $x$, so the whole problem is convex. The newsvendor problem is the simplest case.",
        "**Dynamic programming.** For sequential decisions with state $s$, the value function satisfies the **Bellman equation** $V(s)=\\max_a\\{r(s,a)+\\gamma\\mathbb E[V(s')]\\}$; the optimal policy chooses the maximizer. Value iteration converges geometrically at rate $\\gamma$; stopping problems have the form $V(s)=\\max\\{\\text{stop payoff},\\ \\mathbb EV(s')\\}$. When the state space is too large, **reinforcement learning** approximates $V$ or $Q$ from samples using stochastic approximation (TD learning, Q-learning), whose convergence is again a Robbins-Monro statement.",
      ],
      proofs: [
        "**SGD as the running mean.** Minimize $f(x)=\\frac12\\mathbb E(x-\\xi)^2$ with stochastic gradient $x-\\xi_k$. Step $a_k=\\frac1k$: $x_k=x_{k-1}-\\frac1k(x_{k-1}-\\xi_k)=\\frac{k-1}kx_{k-1}+\\frac1k\\xi_k$, which by induction equals $\\frac1k\\sum_{i\\le k}\\xi_i$ ✓. Its variance is $\\frac{\\sigma^2}k$ because the $\\xi_i$ are independent. Check Robbins-Monro: $\\sum\\frac1k=\\infty$ and $\\sum\\frac1{k^2}=\\frac{\\pi^2}6<\\infty$ ✓. For $\\sigma=2$, $k=100$ the standard deviation is $0.2$ ✓, and to halve the error one needs four times as many samples: the unavoidable $\\frac1{\\sqrt k}$ statistical rate.",
        "**Stationary variance with constant step.** $x_{k+1}=(1-\\alpha)x_k-\\alpha\\xi_k$ with independent noise of variance $\\sigma^2$. If $V=\\lim\\mathbb Ex_k^2$ then $V=(1-\\alpha)^2V+\\alpha^2\\sigma^2$, so $V=\\frac{\\alpha^2\\sigma^2}{1-(1-\\alpha)^2}=\\frac{\\alpha^2\\sigma^2}{\\alpha(2-\\alpha)}=\\frac{\\alpha\\sigma^2}{2-\\alpha}$ ✓. For $\\alpha=0.1$, $\\sigma=1$: $\\frac{0.1}{1.9}=0.0526$ (simulation $0.0529$); for $\\alpha=0.01$: $0.00503$ ✓. The error $\\propto\\sqrt\\alpha$: reducing the step by $10$ reduces the standard deviation by $\\sqrt{10}$, while slowing convergence by $10$ (contraction factor $1-\\alpha$ per step).",
        "**Newsvendor critical fractile.** Expected cost $C(q)=c_o\\,\\mathbb E(q-D)^++c_u\\,\\mathbb E(D-q)^+$. Differentiating, $C'(q)=c_oF(q)-c_u(1-F(q))=(c_o+c_u)F(q)-c_u$, increasing in $q$ (convex), zero at $F(q^*)=\\frac{c_u}{c_u+c_o}$ ✓. With $c_u=5$, $c_o=2$ the fractile is $\\frac57=0.7143$; for $D\\sim N(100,20^2)$, $q^*=100+20\\Phi^{-1}(0.7143)=100+20(0.5659)=111.3$ ✓. If instead $c_u=c_o$ the answer is the median ($100$); high shortage cost pushes the order up, as intuition says. The dual price of the constraint \"$q$\" is exactly $C'$, a shadow price of stock.",
        "**The secretary problem.** With cutoff $r$ (reject the first $r-1$, then take the first candidate who is best so far), the best candidate (rank $1$) at position $j\\ge r$ is chosen iff the best of the first $j-1$ lies among the first $r-1$: probability $\\frac{r-1}{j-1}$. Summing over positions with probability $\\frac1n$ each: $P(r)=\\frac1n\\sum_{j=r}^n\\frac{r-1}{j-1}$ ✓. For $n=10$: $P(4)=\\frac3{10}(\\frac13+\\frac14+\\dots+\\frac19)=0.3987$, the maximum (skipping $3$), while $P(3)=0.3658$ and $P(5)=0.3983$ are smaller; the limit as $n\\to\\infty$ is $0.3679$. As $n\\to\\infty$, $x=\\frac rn$: $P\\to x\\ln\\frac1x$, maximized at $x=\\frac1e$ with value $\\frac1e$ ✓.",
        "**UCB regret scale.** Suppose arm $i$ has gap $\\Delta_i$ and has been pulled $n_i$ times. UCB pulls a suboptimal arm only when its index exceeds the optimal arm's, which (by Hoeffding) requires $\\sqrt{\\frac{2\\ln t}{n_i}}\\gtrsim\\frac{\\Delta_i}2$, i.e. $n_i\\le\\frac{8\\ln T}{\\Delta_i^2}$ pulls; the regret contribution is $\\Delta_in_i\\le\\frac{8\\ln T}{\\Delta_i}$ ✓. Numbers: $\\Delta=0.1$, $T=10^4$: $\\frac{8\\cdot9.21}{0.1}=737$. The lower bound of Lai and Robbins shows $\\ln T$ cannot be improved, and a naive \"explore then commit\" with fixed exploration pays $\\Theta(T^{2/3})$ regret instead, so adaptive exploration is far cheaper.",
        "**Stochastic dominance of SAA.** Let $\\hat v_N=\\min_x\\frac1N\\sum F(x,\\xi_i)$. For every $x$, $\\mathbb E[\\hat v_N]\\le\\mathbb E\\big[\\frac1N\\sum F(x,\\xi_i)\\big]=f(x)$ because the minimum of a sample average is at most the average at a fixed $x$ (Jensen for the concave $\\min$). Taking $x=x^*$: $\\mathbb E[\\hat v_N]\\le v^*$ ✓. So SAA estimates are optimistic, and a valid upper bound is obtained by evaluating the SAA solution on an independent sample: $\\hat f(\\hat x_N)\\ge v^*$ in expectation. The gap between these two numbers estimates the sampling error, and decreases like $\\frac1{\\sqrt N}$ or faster.",
      ],
      example: [
        "**Training machine learning models.** Neural networks and regressions minimize an average of $n\\sim10^6$-$10^9$ losses; a full gradient is too expensive, so SGD with minibatches of $32$-$1024$ examples is used, with step decay or warmup-cosine schedules and Adam or momentum; the noise in SGD acts as implicit regularization, leading to flat minima that generalize better, one reason small batches often outperform large ones at equal compute.",
        "**Inventory, revenue management and energy.** The newsvendor fractile underlies perishable inventory (bread, flowers, airline seats, vaccine stocks); two-stage stochastic programs schedule power plants before knowing wind and demand and recourse with spot purchases; robust and CVaR formulations limit the worst-case loss; and airline overbooking is a newsvendor with the cost of bumping a passenger as the overage cost.",
        "**A/B testing, clinical trials and recommendation.** Bandit algorithms allocate traffic or patients among options while learning which is best: Thompson sampling is widely used for online ads, news recommendations and adaptive clinical trials, where each wasted pull is a worse outcome for a person; the secretary problem models hiring, apartment search and parking (accept a spot if it is better than any seen so far).",
      ],
      mistakes: [
        "Using a constant step and expecting convergence: with gradient noise SGD fluctuates in a ball of size $\\propto\\sqrt\\alpha$ around the minimizer; to converge one must decay the step (Robbins-Monro) or reduce variance (SVRG).",
        "Believing minibatches always speed up SGD: larger batches reduce variance but each step costs more; beyond a critical batch size the returns diminish (linear scaling rule), and at fixed samples the rate is the same $O(\\frac1{\\sqrt k})$.",
        "Ordering the mean demand in the newsvendor problem: the optimum is a quantile determined by the cost ratio, not the mean; it is above the mean when shortage is costlier than waste and below it otherwise.",
        "Treating the secretary rule as guaranteeing success: it maximizes the probability of picking the best at about $37\\%$; failures are likely, and with a different objective (expected rank) the optimal policy is different.",
        "Reading the empirical best arm as the truth after few pulls: with few samples the confidence intervals are wide; UCB and Thompson sampling explicitly keep exploring uncertain arms, which greedy play does not.",
      ],
      formulas: [
        "SGD $x_{k+1}=x_k-a_kg_k$; Robbins-Monro $\\sum a_k=\\infty$, $\\sum a_k^2<\\infty$; running mean error $\\frac\\sigma{\\sqrt k}$; constant step variance $\\frac{\\alpha\\sigma^2}{2-\\alpha}$",
        "newsvendor $q^*=F^{-1}\\big(\\frac{c_u}{c_u+c_o}\\big)$; $N(100,20^2)$, $\\frac57$: $q^*=111.3$; SAA bias $\\mathbb E\\hat v_N\\le v^*$",
        "secretary: $P(r)=\\frac{r-1}n\\sum_{j=r}^n\\frac1{j-1}$, $n=10$, $r=4$: $0.3987$, limit $\\frac1e$; UCB regret $\\le8\\sum\\frac{\\ln T}{\\Delta_i}$; Lai-Robbins $\\Omega(\\ln T)$",
        "Bellman $V(s)=\\max_a\\{r+\\gamma\\mathbb EV(s')\\}$; Adam $\\frac{\\alpha\\hat m}{\\sqrt{\\hat v}+\\epsilon}$; annealing accepts with $e^{-\\Delta E/T}$, $T_k=\\frac c{\\ln k}$; CVaR$_\\alpha$ = mean of worst $1-\\alpha$ tail",
      ],
      deep: {
        intro: [
          "**Reinforcement learning, Markov decision processes and policy gradients.** A Markov decision process $(S,A,P,r,\\gamma)$ has optimal value $V^*$ satisfying the Bellman optimality equation, a contraction in the sup norm with modulus $\\gamma$, so value iteration converges linearly at rate $\\gamma$. When $P$ is unknown, **Q-learning** $Q(s,a)\\leftarrow Q(s,a)+a_k[r+\\gamma\\max_{a'}Q(s',a')-Q(s,a)]$ converges to $Q^*$ under Robbins-Monro steps and sufficient exploration (Watkins-Dayan). **Policy gradient** methods ascend $J(\\theta)=\\mathbb E_{\\pi_\\theta}[\\text{return}]$ using the likelihood-ratio gradient $\\mathbb E[\\nabla\\ln\\pi_\\theta(a|s)\\,Q^\\pi(s,a)]$, the basis of REINFORCE, actor-critic and PPO.",
          "**Langevin dynamics, sampling as optimization and nonconvex landscapes.** Adding noise of the right size turns SGD into a sampler: stochastic gradient Langevin dynamics $x_{k+1}=x_k-a\\nabla f(x_k)+\\sqrt{2a/\\beta}\\,\\xi_k$ has the Gibbs measure $\\propto e^{-\\beta f}$ as its stationary distribution and, as $\\beta\\to\\infty$, concentrates on global minimizers; the convergence time can be exponential in $\\beta$ times the highest barrier (Kramers' law), which is the mathematics behind simulated annealing. Understanding why SGD finds good minima of overparameterized networks (flat minima, implicit bias, the neural tangent kernel regime) is an open research area linking optimization, statistics and statistical physics.",
        ],
        key: [
          "**Q-learning.** Stochastic approximation of the Bellman optimality equation converges under Robbins-Monro steps.",
          "**Policy gradient.** Likelihood-ratio gradient of expected return underlies REINFORCE and PPO.",
          "**Langevin dynamics.** Noisy gradient flow samples $e^{-\\beta f}$; Kramers escape times are exponential in barrier height.",
        ],
        example: [
          "**Value iteration numbers.** For a Markov decision process with discount $\\gamma=0.9$ and rewards in $[0,1]$ the error of value iteration after $k$ steps is at most $\\gamma^k\\lVert V_0-V^*\\rVert_\\infty$: to reach $10^{-3}$ from an error of $10$ needs $k\\ge\\frac{\\ln10^4}{\\ln(1/0.9)}=87$ iterations.",
          "**Kramers escape time.** For a double-well potential with barrier height $\\Delta=1$ and inverse temperature $\\beta=10$, a Langevin particle needs about $e^{\\beta\\Delta}=e^{10}\\approx2.2\\times10^4$ time units to hop between wells, and $e^{20}\\approx4.9\\times10^8$ if the barrier is doubled: annealing must be slow to find global minima across high barriers.",
          "**Thompson sampling in action.** With two Bernoulli arms and Beta$(1,1)$ priors, after arm A shows $3$ successes in $10$ and arm B shows $7$ in $10$ the posteriors Beta$(4,8)$ and Beta$(8,4)$ have means $0.33$ and $0.67$; sampling from each picks B about $95\\%$ of the time, exploring A occasionally, a probabilistic form of optimism that needs no tuning.",
        ],
        mistakes: [
          "Assuming Q-learning converges without exploration: every state-action pair must be visited infinitely often; a purely greedy agent can lock in a poor policy.",
          "Treating policy gradient estimates as low-variance: the raw likelihood-ratio estimator has high variance, so baselines (advantage functions) and trust-region constraints are essential in practice.",
          "Expecting simulated annealing with fast cooling to find the global minimum: only logarithmic cooling guarantees it, and that is far slower than practical schedules, which are heuristics.",
        ],
        formulas: [
          "Bellman contraction: $\\lVert TV-TW\\rVert_\\infty\\le\\gamma\\lVert V-W\\rVert_\\infty$; Q-learning $Q\\leftarrow Q+a[r+\\gamma\\max Q'-Q]$; policy gradient $\\mathbb E[\\nabla\\ln\\pi\\,Q^\\pi]$",
          "Langevin: $x^+=x-a\\nabla f+\\sqrt{2a/\\beta}\\xi$, stationary $\\propto e^{-\\beta f}$; Kramers time $\\sim e^{\\beta\\Delta}$",
          "value iteration error $\\gamma^k\\lVert V_0-V^*\\rVert$; Thompson sampling matches the Lai-Robbins bound",
        ],
      },
      quiz: [
        mc("Basics", "Stochastic gradient descent uses", "an unbiased noisy estimate of the gradient", ["the exact full gradient only", "no gradient", "the Hessian"], "One sample or a minibatch."),
        mc("Basics", "The Robbins-Monro conditions are", "$\\sum a_k=\\infty$ and $\\sum a_k^2<\\infty$", ["$a_k$ constant", "$\\sum a_k<\\infty$", "$a_k=1$"], "Travel far enough, but average noise."),
        mc("Key ideas", "SGD with step $\\frac1k$ on $\\frac12\\mathbb E(x-\\xi)^2$ gives", "the sample mean", ["the median", "the maximum", "$0$"], "$x_k=\\frac1k\\sum\\xi_i$."),
        mc("Key ideas", "The newsvendor optimal order is", "the quantile $F^{-1}\\big(\\frac{c_u}{c_u+c_o}\\big)$ of demand", ["the mean demand", "the maximum demand", "zero"], "Critical fractile."),
        mc("Worked examples", "With constant step $\\alpha=0.1$ and noise $\\sigma=1$ the stationary variance of $x$ is", "$\\frac{\\alpha\\sigma^2}{2-\\alpha}\\approx0.0526$", ["$0.1$", "$1$", "$0$"], "$V=(1-\\alpha)^2V+\\alpha^2\\sigma^2$."),
        mc("Worked examples", "For $c_u=5$, $c_o=2$ and demand $N(100,20^2)$ the optimal order is about", "$111$", ["$100$", "$80$", "$140$"], "$100+20\\cdot0.566$."),
        mc("Worked examples", "For the secretary problem with large $n$ the best skip fraction is", "$\\frac1e\\approx0.37$", ["$\\frac12$", "$0.1$", "$\\frac14$"], "Win probability also $\\frac1e$."),
        mc("Theory and proofs", "UCB has regret", "$O\\big(\\sum\\frac{\\ln T}{\\Delta_i}\\big)$", ["$O(T)$", "$O(\\sqrt T)$ always", "$0$"], "Matches Lai-Robbins up to constants."),
        mc("Theory and proofs", "SVRG improves SGD by", "reducing gradient variance, giving linear convergence", ["using larger steps only", "removing randomness entirely", "using Newton steps"], "Control variate with a snapshot."),
        mc("Theory and proofs", "The SAA optimal value $\\mathbb E\\hat v_N$ satisfies", "$\\mathbb E\\hat v_N\\le v^*$", ["$\\mathbb E\\hat v_N\\ge v^*$ always", "$=0$", "$>1$"], "Minimum of an average is optimistic."),
        mc("Common mistakes", "Constant-step SGD converges to the exact minimizer", "false: it fluctuates in a ball of size $\\propto\\sqrt\\alpha$", ["true", "true if convex", "true for small data"], "Decay the step or reduce variance.", true),
        mc("Common mistakes", "The newsvendor order should equal mean demand", "false: it is a quantile set by the cost ratio", ["true", "true for normal demand", "true if costs are equal and demand skewed"], "Median when $c_u=c_o$."),
        mc("Common mistakes", "A greedy bandit policy is optimal", "false: it can lock onto a suboptimal arm", ["true", "true for two arms", "true after one pull"], "Exploration is needed."),
        mc("Quick reference", "Simulated annealing accepts a worse move with probability", "$e^{-\\Delta E/T}$", ["$1$", "$0$", "$\\frac12$"], "Boltzmann factor."),
        mc("Quick reference", "CVaR measures", "the mean loss in the worst tail", ["the median loss", "the variance", "the best case"], "A convex risk measure."),
      ],
    },
  );

  // ---- Figures: noisy SGD paths with a large and a decaying step; the newsvendor critical fractile. ----
  const sgd = (() => {
    const x0 = 44; const x1 = 300; const y1 = 150; const y0 = 24; const N = 80;
    let seed = 12345; const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
    const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
    const X = (k) => x0 + (x1 - x0) * k / N; const Y = (v) => 90 - v * 14;
    let inner = text(240, 14, "SGD on f = x²/2 with gradient noise σ = 1", label("fg-ta", "middle", 11));
    inner += line(x0, Y(0), x1, Y(0), "fg-axis") + line(x0, y0 + 6, x0, y1, "fg-axis");
    let a = 4; let b = 4; let da = "M" + X(0) + " " + Y(a); let db = "M" + X(0) + " " + Y(b);
    for (let k = 1; k <= N; k += 1) { const g = gauss(); a = 0.9 * a - 0.1 * g; const step = 1 / (k + 1); b = (1 - step) * b - step * g; da += " L" + X(k).toFixed(1) + " " + Y(a).toFixed(1); db += " L" + X(k).toFixed(1) + " " + Y(b).toFixed(1); }
    inner += path(da, "fg-b") + path(db, "fg-a");
    inner += text(x1 + 8, Y(0) - 34, "constant step 0.1:", label("fg-tb", "start", 10)) + text(x1 + 8, Y(0) - 20, "noise ball, std 0.23", label("fg-tb", "start", 10));
    inner += text(x1 + 8, Y(0) + 4, "step 1/k: converges", label("fg-ta", "start", 10)) + text(x1 + 8, Y(0) + 18, "like σ/√k", label("fg-ta", "start", 10));
    inner += text(x1 + 8, 130, "Robbins-Monro:", label("fg-tm", "start", 10)) + text(x1 + 8, 144, "Σ a_k = ∞, Σ a_k² < ∞", label("fg-tm", "start", 10));
    inner += text((x0 + x1) / 2, y1 + 14, "iteration k", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Two noisy trajectories starting at four and heading to zero, an orange one with constant step size that keeps fluctuating around zero and a blue one with decreasing step size that settles down", { w: 480, h: 176 });
  })();
  const fractile = (() => {
    const x0 = 30; const x1 = 330; const base = 140; const top = 30;
    const mu = 100; const sd = 20; const lo = 40; const hi = 160;
    const X = (v) => x0 + (x1 - x0) * (v - lo) / (hi - lo); const pdf = (v) => Math.exp(-0.5 * ((v - mu) / sd) ** 2); const Y = (p) => base - p * (base - top);
    let inner = text(240, 14, "Newsvendor: demand N(100, 20²), cu = 5, co = 2, critical fractile 5/7 = 0.714", label("fg-ta", "middle", 11));
    inner += line(x0, base, x1, base, "fg-axis");
    const pts = [[X(lo), base]]; for (let v = lo; v <= 111.3; v += 2) pts.push([X(v), Y(pdf(v))]); pts.push([X(111.3), Y(pdf(111.3))]); pts.push([X(111.3), base]);
    inner += poly(pts, "fg-fill-a");
    let d = ""; for (let v = lo; v <= hi; v += 2) d += (v === lo ? "M" : "L") + X(v).toFixed(1) + " " + Y(pdf(v)).toFixed(1) + " ";
    inner += path(d, "fg-a") + line(X(111.3), base, X(111.3), Y(pdf(111.3)) - 20, "fg-b") + line(X(100), base, X(100), Y(1), "fg-axis", true);
    inner += text(X(111.3), base + 14, "q* = 111.3", label("fg-tb", "middle", 10)) + text(X(100) - 22, base + 14, "mean 100", label("fg-tm", "middle", 10));
    inner += text(X(80), Y(0.3), "area 0.714", label("fg-ta", "middle", 11));
    inner += text(350, 60, "order the 71.4% quantile:", label("fg-tm", "start", 10)) + text(350, 76, "shortage costs more than", label("fg-tm", "start", 10)) + text(350, 90, "waste, so order above", label("fg-tm", "start", 10)) + text(350, 104, "the mean (z = 0.566)", label("fg-tm", "start", 10));
    return FG.svg(inner, "A normal bell curve of demand with the area to the left of the order quantity one hundred eleven point three shaded blue, representing the critical fractile of zero point seven one four, with the mean marked by a dashed line", { w: 480, h: 176 });
  })();
  FIGURES["stochastic-optimization-stochastic-gradient-descent-robbins-monro-newsvendor-bandits-and-optimal-stopping"] = [
    { section: "Key ideas", caption: "Constant steps leave a noise ball; decaying steps converge.", svg: sgd },
    { section: "Worked examples", caption: "The newsvendor orders the critical-fractile quantile of demand.", svg: fractile },
  ];
})();
