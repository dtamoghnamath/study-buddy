// Built-in topics (Statistics, graduate, batch 3: Bayesian statistics): MCMC, hierarchical models,
// Bayesian model comparison.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";
  const lchoose = (n, k) => { let s = 0; for (let i = 0; i < k; i++) s += Math.log(n - i) - Math.log(i + 1); return s; };

  TOPICS.push(
    {
      id: "markov-chain-monte-carlo-metropolis-gibbs",
      subject: "Statistics",
      stage: "Graduate",
      title: "Markov Chain Monte Carlo: Metropolis-Hastings and Gibbs Sampling",
      review: GRAD_NOTE,
      keywords: ["metropolis hastings algorithm acceptance probability", "gibbs sampler full conditional distributions", "detailed balance implies a stationary distribution", "markov chain monte carlo for posterior sampling", "effective sample size of correlated draws", "burn in and convergence diagnostics r hat", "random walk metropolis proposal tuning", "autocorrelation in mcmc output", "sampling from an unnormalized posterior density", "markov chain with a target stationary distribution"],
      intro: [
        "Bayesian inference needs the **posterior** $\\pi(\\theta\\mid y)\\propto p(y\\mid\\theta)p(\\theta)$, but for most models its normalizing constant is an integral nobody can compute. **Markov chain Monte Carlo** (MCMC) sidesteps this: build a Markov chain whose long-run distribution is the posterior, run it, and treat the visited states as (dependent) draws from it.",
        "The two workhorses are **Metropolis-Hastings** (propose a move, accept it with a probability that depends on the ratio of posterior densities) and the **Gibbs sampler** (update one parameter at a time from its conditional distribution given the others).",
        "Because the draws are correlated and the chain starts from an arbitrary point, using MCMC well requires checking **convergence** and measuring the **effective sample size**.",
      ],
      key: [
        "**Target:** $\\pi(x)\\propto f(x)$, with $f$ known only up to a constant.",
        "**Metropolis-Hastings:** from $x$, propose $y\\sim q(y\\mid x)$; accept with probability $\\alpha=\\min\\left(1,\\frac{f(y)q(x\\mid y)}{f(x)q(y\\mid x)}\\right)$, otherwise stay at $x$. For a symmetric $q$ this is $\\min\\left(1,\\frac{f(y)}{f(x)}\\right)$.",
        "**Gibbs:** cycle through the coordinates, drawing each from its **full conditional** $\\pi(x_i\\mid x_{-i})$. Every proposal is accepted.",
        "**Detailed balance:** $\\pi_iP_{ij}=\\pi_jP_{ji}$ guarantees that $\\pi$ is stationary.",
        "**Diagnostics:** discard a **burn-in**; run several chains and check $\\hat R\\approx1$; report the **effective sample size** $n_{\\text{eff}}=\\frac{n}{1+2\\sum_k\\rho_k}$.",
      ],
      theory: [
        "**Why the constant is not needed.** The acceptance probability involves only the **ratio** $\\frac{f(y)}{f(x)}$, in which the unknown normalizing constant cancels. For a posterior, $f$ is just prior times likelihood.",
        "**Why the chain converges.** If the chain is irreducible and aperiodic and has $\\pi$ as a stationary distribution, then the distribution of $X_t$ converges to $\\pi$ whatever the start, and averages along the chain converge to expectations under $\\pi$ (an ergodic theorem).",
        "**Cost of dependence.** Successive draws are correlated, so $n$ MCMC draws carry less information than $n$ independent ones. The loss is summarized by the **effective sample size**, which can be tiny if the chain mixes slowly.",
        "**Tuning.** A random-walk Metropolis proposal that is too narrow accepts nearly everything but moves in tiny steps; one that is too wide is almost always rejected. Both give high autocorrelation. Acceptance rates near $.44$ (one dimension) to $.23$ (many dimensions) are usually near-optimal.",
      ],
      proofs: [
        "**Detailed balance implies stationarity.** If $\\pi_iP_{ij}=\\pi_jP_{ji}$ for all $i,j$, then summing over $i$, $\\sum_i\\pi_iP_{ij}=\\pi_j\\sum_iP_{ji}=\\pi_j$, since each row of $P$ sums to $1$. That is exactly the statement $\\pi P=\\pi$.",
        "**Metropolis-Hastings satisfies detailed balance.** For $i\\neq j$, $P_{ij}=q_{ij}\\alpha_{ij}$ with $\\alpha_{ij}=\\min\\left(1,\\frac{\\pi_jq_{ji}}{\\pi_iq_{ij}}\\right)$. Then $\\pi_iP_{ij}=\\min(\\pi_iq_{ij},\\pi_jq_{ji})$, which is symmetric in $i$ and $j$, so $\\pi_iP_{ij}=\\pi_jP_{ji}$.",
        "**Gibbs is Metropolis-Hastings with acceptance $1$.** Propose $y$ that differs from $x$ only in coordinate $i$, drawn from $q(y\\mid x)=\\pi(y_i\\mid x_{-i})$. Since $\\pi(y)=\\pi(y_i\\mid x_{-i})\\pi(x_{-i})$ and likewise for $x$, the ratio is $\\frac{\\pi(y)\\pi(x_i\\mid x_{-i})}{\\pi(x)\\pi(y_i\\mid x_{-i})}=\\frac{\\pi(y_i\\mid x_{-i})\\pi(x_{-i})\\pi(x_i\\mid x_{-i})}{\\pi(x_i\\mid x_{-i})\\pi(x_{-i})\\pi(y_i\\mid x_{-i})}=1$.",
        "**Variance of a chain average.** For a stationary sequence with variance $\\sigma^2$ and autocorrelations $\\rho_k$, $\\text{Var}(\\bar x)=\\frac{\\sigma^2}{n}\\left(1+2\\sum_{k=1}^{n-1}\\left(1-\\frac kn\\right)\\rho_k\\right)\\approx\\frac{\\sigma^2}{n}\\left(1+2\\sum_{k\\geq1}\\rho_k\\right)$. This is the variance of an independent sample of size $n_{\\text{eff}}=\\frac{n}{1+2\\sum\\rho_k}$.",
        "**AR(1) chains.** If $\\rho_k=\\phi^k$ then $1+2\\sum_{k\\geq1}\\phi^k=1+\\frac{2\\phi}{1-\\phi}=\\frac{1+\\phi}{1-\\phi}$, so $n_{\\text{eff}}=n\\,\\frac{1-\\phi}{1+\\phi}$. For $\\phi=.9$ only $\\frac{.1}{1.9}=5.3\\%$ of the draws count.",
        "**Gibbs on a bivariate normal.** For $(x,y)$ standard normal with correlation $\\rho$, the full conditionals are $x\\mid y\\sim N(\\rho y,1-\\rho^2)$ and $y\\mid x\\sim N(\\rho x,1-\\rho^2)$. Substituting, $x_{t+1}=\\rho y_t+\\sqrt{1-\\rho^2}Z_1=\\rho^2x_t+(\\text{independent noise})$, so the $x$-chain is AR(1) with coefficient $\\rho^2$ and $n_{\\text{eff}}=n\\frac{1-\\rho^2}{1+\\rho^2}$. For $\\rho=.9$ this is $\\frac{.19}{1.81}=.105$ of $n$.",
      ],
      example: [
        "**A three-state Metropolis chain.** Target $\\pi=(.2,.5,.3)$ on states $1,2,3$; propose a neighbor with probability $\\frac12$ each (a proposal off the end is rejected). From $1$: propose $2$, accept $\\min(1,\\frac{.5}{.2})=1$, so $P_{12}=.5$ and $P_{11}=.5$. From $2$: propose $1$, accept $\\frac{.2}{.5}=.4$, so $P_{21}=.2$; propose $3$, accept $\\frac{.3}{.5}=.6$, so $P_{23}=.3$; $P_{22}=.5$. From $3$: propose $2$, accept $1$, $P_{32}=.5$, $P_{33}=.5$.",
        "**Detailed balance check:** $\\pi_1P_{12}=.2\\times.5=.1=\\pi_2P_{21}=.5\\times.2$, and $\\pi_2P_{23}=.5\\times.3=.15=\\pi_3P_{32}=.3\\times.5$. So $\\pi=(.2,.5,.3)$ is stationary: in the long run the chain spends $20\\%$, $50\\%$ and $30\\%$ of its time in the three states.",
        "**Acceptance rate.** In the stationary chain, the overall acceptance probability is $\\sum_i\\pi_i\\sum_jq_{ij}\\alpha_{ij}=.2(.5)+.5(.5\\cdot.4+.5\\cdot.6)+.3(.5)=.5$.",
        "**Effective sample size.** A Gibbs sampler for a bivariate normal with $\\rho=.9$ gives an $x$-chain with $\\phi=.81$ and $n_{\\text{eff}}=10{,}000\\times.105=1050$ from $10{,}000$ draws, so the Monte Carlo standard error of the mean is $\\frac{1}{\\sqrt{1050}}=.031$ rather than $\\frac1{\\sqrt{10000}}=.01$.",
        "**$\\hat R$.** With $m$ chains of length $n=1000$, within-chain variance $W=1$ and between-chain variance $B=100$ (of the chain means, scaled by $n$), $\\hat R=\\sqrt{\\frac{\\frac{n-1}{n}W+\\frac Bn}{W}}=\\sqrt{.999+.1}=1.05$, above the usual $1.01$ threshold: the chains have not converged to the same distribution.",
      ],
      mistakes: [
        "Treating MCMC draws as **independent** (the effective sample size is smaller).",
        "Running **one short chain** and declaring convergence without diagnostics.",
        "Using a **proposal** that is far too narrow or too wide.",
        "Forgetting that the target must be a **proper** distribution (an improper posterior can give a chain that wanders without error messages).",
        "Reporting results without the **burn-in** removed or without the **number of chains** and effective sample size.",
      ],
      formulas: [
        "MH: $\\alpha=\\min\\left(1,\\frac{f(y)q(x\\mid y)}{f(x)q(y\\mid x)}\\right)$; detailed balance $\\pi_iP_{ij}=\\pi_jP_{ji}$",
        "$n_{\\text{eff}}=\\frac{n}{1+2\\sum_{k\\geq1}\\rho_k}$; AR(1): $n\\frac{1-\\phi}{1+\\phi}$",
        "bivariate normal Gibbs: $x$-chain AR(1) with $\\phi=\\rho^2$",
        "$\\hat R=\\sqrt{\\frac{\\frac{n-1}{n}W+\\frac Bn}{W}}$",
      ],
      deep: {
        intro: [
          "**Hamiltonian Monte Carlo.** Instead of a random walk, HMC simulates the motion of a particle on the negative log posterior using the gradient, making long, informed moves. It is the basis of modern software such as Stan and mixes far better in high dimensions.",
          "**Metropolis-within-Gibbs.** When a full conditional cannot be sampled directly, use a Metropolis step for that coordinate inside a Gibbs sweep.",
          "**Reversibility and ergodicity.** Detailed balance is sufficient but not necessary for stationarity; non-reversible chains can mix faster. Convergence theory requires irreducibility, aperiodicity and (for geometric rates) conditions on the tails of $\\pi$.",
        ],
        key: [
          "**HMC:** gradient-based proposals with an accept step.",
          "**Metropolis-within-Gibbs:** a Metropolis update for awkward conditionals.",
          "**Geometric ergodicity:** convergence at a geometric rate.",
        ],
        example: [
          "**HMC.** The step size and number of leapfrog steps replace the proposal variance as tuning parameters.",
          "**Within Gibbs.** For a logistic regression coefficient the conditional has no standard form, so use a random-walk step for it.",
          "**Non-reversible.** A chain that moves around a cycle with a consistent direction can mix faster than a reversible random walk.",
        ],
        mistakes: [
          "Assuming a high acceptance rate means good mixing.",
          "Using Gibbs when the variables are very highly correlated without reparametrizing.",
          "Ignoring divergent transitions reported by HMC software.",
        ],
        formulas: [
          "HMC: accept with $\\min(1,e^{-\\Delta H})$",
          "Metropolis-within-Gibbs: update one coordinate with an MH step",
          "geometric ergodicity: $\\|P^n(x,\\cdot)-\\pi\\|\\leq C(x)r^n$, $r<1$",
        ],
      },
      quiz: [
        mc("Basics", "MCMC is used when the posterior", "has an intractable normalizing constant", ["is always normal", "has no mean", "is a single point"], "Only $f\\propto\\pi$ is needed."),
        mc("Basics", "Gibbs sampling draws each variable from", "its full conditional distribution", ["its marginal", "the prior", "a uniform"], "Given the current values of the others."),
        mc("Key ideas", "In Metropolis-Hastings with symmetric proposals, a move is accepted with probability", "$\\min(1,f(y)/f(x))$", ["$f(y)$", "$1/2$", "$f(x)-f(y)$"], "The normalizing constant cancels."),
        mc("Key ideas", "The effective sample size of correlated draws is", "smaller than the number of draws", ["larger", "equal", "negative"], "$n/(1+2\\sum\\rho_k)$."),
        mc("Worked examples", "In the three-state chain, $\\pi_1P_{12}=$", "$.1$", ["$.2$", "$.5$", "$.15$"], "$.2\\times.5$."),
        mc("Worked examples", "That chain's stationary distribution is", "$(.2,.5,.3)$", ["$(\\frac13,\\frac13,\\frac13)$", "$(.5,.3,.2)$", "$(1,0,0)$"], "Detailed balance holds for it."),
        mc("Worked examples", "A Gibbs sampler with $\\rho=.9$ keeps about what fraction of draws as effective?", "$10.5\\%$", ["$90\\%$", "$1\\%$", "$50\\%$"], "$\\frac{1-.81}{1+.81}$.", true),
        mc("Theory and proofs", "Detailed balance implies", "$\\pi$ is a stationary distribution", ["$\\pi$ is uniform", "the chain is periodic", "the chain is deterministic"], "Sum $\\pi_iP_{ij}=\\pi_jP_{ji}$ over $i$."),
        mc("Theory and proofs", "The Gibbs acceptance ratio equals", "$1$", ["$0$", "$\\frac12$", "$f(y)/f(x)$"], "The conditionals cancel."),
        mc("Theory and proofs", "For an AR(1) chain with $\\phi=.9$, $n_{\\text{eff}}/n$ is", "about $5.3\\%$", ["$90\\%$", "$50\\%$", "$19\\%$"], "$\\frac{1-\\phi}{1+\\phi}=\\frac{.1}{1.9}$.", true),
        mc("Common mistakes", "Treating MCMC draws as independent", "underestimates the Monte Carlo error", ["overestimates it", "is exact", "improves mixing"], "The draws are autocorrelated."),
        mc("Common mistakes", "A single short chain", "cannot reliably show convergence", ["is enough", "has $\\hat R=0$", "is exact"], "Run several chains from dispersed starts."),
        mc("Common mistakes", "A random-walk proposal that is far too wide results in", "mostly rejected moves and slow mixing", ["perfect mixing", "an acceptance rate of $1$", "independent draws"], "The chain rarely moves.", true),
        mc("Quick reference", "A Gelman-Rubin $\\hat R$ well above $1.01$ indicates", "the chains have not converged", ["convergence", "independent draws", "a proper posterior"], "Between-chain variance is large."),
        mc("Quick reference", "Optimal random-walk Metropolis acceptance in one dimension is about", "$44\\%$", ["$100\\%$", "$5\\%$", "$90\\%$"], "Near $23\\%$ in many dimensions."),
      ],
    },
    {
      id: "hierarchical-models-partial-pooling-shrinkage",
      subject: "Statistics",
      stage: "Graduate",
      title: "Hierarchical Models: Partial Pooling and Shrinkage",
      review: GRAD_NOTE,
      keywords: ["hierarchical bayesian model with partial pooling", "shrinkage toward the grand mean", "complete pooling versus no pooling", "normal hierarchical model for group means", "eight schools example", "exchangeable groups and a population distribution", "shrinkage factor from a ratio of variances", "empirical bayes estimate of the shrinkage factor", "borrowing strength across groups", "posterior mean as a weighted average of the group mean and the grand mean"],
      intro: [
        "Data often come in **groups**: students in schools, patients in hospitals, players on teams. Two extreme analyses are tempting. **No pooling** estimates each group from its own data alone (noisy for small groups). **Complete pooling** ignores groups and uses one common estimate (biased if groups truly differ).",
        "A **hierarchical model** sits in between. Each group has its own parameter $\\theta_j$, but the $\\theta_j$ are themselves drawn from a **population distribution** with its own parameters $(\\mu,\\tau)$. The data then determine how similar the groups are, and each group's estimate is **shrunk** toward the overall mean by an amount that depends on how noisy it is.",
        "This **partial pooling** lets groups **borrow strength** from each other, and it generally gives more accurate estimates for every group than treating them separately.",
      ],
      key: [
        "**Normal-normal model:** $\\bar y_j\\mid\\theta_j\\sim N(\\theta_j,\\sigma_j^2)$ and $\\theta_j\\sim N(\\mu,\\tau^2)$.",
        "**Posterior mean:** $E[\\theta_j\\mid\\bar y_j]=(1-B_j)\\bar y_j+B_j\\mu$, with **shrinkage factor** $B_j=\\frac{\\sigma_j^2}{\\sigma_j^2+\\tau^2}$.",
        "**Posterior variance:** $\\left(\\frac1{\\sigma_j^2}+\\frac1{\\tau^2}\\right)^{-1}=(1-B_j)\\sigma_j^2$.",
        "**Limits:** $\\tau\\to\\infty$ gives no pooling ($B\\to0$); $\\tau\\to0$ gives complete pooling ($B\\to1$).",
        "**Estimating $\\mu$:** the precision-weighted mean with weights $\\frac1{\\sigma_j^2+\\tau^2}$.",
      ],
      theory: [
        "**Why shrink.** A group mean $\\bar y_j$ is its true mean plus noise, so the **extreme** group means are likely to be extreme partly through bad luck. Pulling them toward the center corrects for this, as in regression to the mean.",
        "**Who is shrunk most.** The noisier a group's estimate (large $\\sigma_j$, small sample size) or the more similar the groups appear (small $\\tau$), the more the group borrows from the others. A precisely measured group stays near its own mean.",
        "**Exchangeability.** The model treats the groups as exchangeable: before seeing data we have no reason to distinguish them. This justifies the common population distribution.",
        "**Full Bayes versus empirical Bayes.** Empirical Bayes estimates $\\mu$ and $\\tau$ from the data and plugs them in. Full Bayes puts priors on them and propagates their uncertainty, which matters when there are few groups.",
      ],
      proofs: [
        "**The posterior mean (completing the square).** The posterior density of $\\theta$ is proportional to $\\exp\\left\\{-\\frac{(\\bar y-\\theta)^2}{2\\sigma^2}-\\frac{(\\theta-\\mu)^2}{2\\tau^2}\\right\\}$. Collecting the terms in $\\theta$, the exponent is $-\\frac12\\left(\\frac1{\\sigma^2}+\\frac1{\\tau^2}\\right)\\theta^2+\\left(\\frac{\\bar y}{\\sigma^2}+\\frac\\mu{\\tau^2}\\right)\\theta+\\text{const}$, a normal with precision $\\frac1{\\sigma^2}+\\frac1{\\tau^2}$ and mean $\\frac{\\bar y/\\sigma^2+\\mu/\\tau^2}{1/\\sigma^2+1/\\tau^2}=\\frac{\\tau^2\\bar y+\\sigma^2\\mu}{\\tau^2+\\sigma^2}=(1-B)\\bar y+B\\mu$ with $B=\\frac{\\sigma^2}{\\sigma^2+\\tau^2}$.",
        "**The two limits.** As $\\tau\\to\\infty$ the prior is flat, $B\\to0$, and the estimate is $\\bar y_j$ (no pooling). As $\\tau\\to0$ all the $\\theta_j$ equal $\\mu$, $B\\to1$, and the estimate is $\\mu$ (complete pooling). Intermediate $\\tau$ interpolates.",
        "**The marginal distribution.** Since $\\bar y_j=\\theta_j+\\varepsilon_j$ with independent $\\theta_j\\sim N(\\mu,\\tau^2)$ and $\\varepsilon_j\\sim N(0,\\sigma_j^2)$, marginally $\\bar y_j\\sim N(\\mu,\\sigma_j^2+\\tau^2)$. The likelihood of $\\mu$ is then maximized by the weighted mean $\\hat\\mu=\\frac{\\sum\\bar y_j/(\\sigma_j^2+\\tau^2)}{\\sum1/(\\sigma_j^2+\\tau^2)}$.",
        "**Partial pooling has smaller risk.** With equal $\\sigma^2$, the unpooled estimator $\\bar y_j$ has expected squared error $\\sigma^2$. The partial-pooling estimator $(1-B)\\bar y_j+B\\mu$ has Bayes risk equal to the posterior variance, $(1-B)\\sigma^2=\\frac{\\sigma^2\\tau^2}{\\sigma^2+\\tau^2}<\\sigma^2$: strictly smaller for every finite $\\tau$.",
        "**Posterior variance.** The posterior variance $\\left(\\frac1{\\sigma^2}+\\frac1{\\tau^2}\\right)^{-1}$ is smaller than $\\sigma^2$ because the prior adds precision $\\frac1{\\tau^2}$ to the data's precision $\\frac1{\\sigma^2}$.",
        "**Empirical Bayes estimate of the shrinkage.** With $J$ groups of equal variance, $S=\\sum(\\bar y_j-\\bar y)^2$ satisfies $\\frac{S}{\\sigma^2+\\tau^2}\\sim\\chi^2_{J-1}$, and $E\\left[\\frac1{\\chi^2_{J-1}}\\right]=\\frac1{J-3}$. So $\\frac{J-3}{S}$ is unbiased for $\\frac1{\\sigma^2+\\tau^2}$, giving $\\hat B=\\frac{(J-3)\\sigma^2}{S}$ (truncated at $1$): the James-Stein estimator with an estimated center.",
      ],
      example: [
        "**Four groups.** Each group mean has standard error $\\sigma=10$ and the population standard deviation is $\\tau=5$, so $B=\\frac{100}{125}=.8$. With grand mean $\\mu=10$ and group means $12,4,8,16$, the partial-pooling estimates are $.8(10)+.2\\bar y_j=10.4,\\,8.8,\\,9.6,\\,11.2$: each group moves $80\\%$ of the way to the grand mean.",
        "**Uncertainty.** The posterior variance is $\\left(\\frac1{100}+\\frac1{25}\\right)^{-1}=20$, so the standard deviation is $4.5$ against $10$ for the unpooled estimate.",
        "**Eight schools** (Rubin, 1981; data as commonly quoted): coaching effects $28,8,-3,7,-1,1,18,12$ with standard errors $15,10,16,11,9,11,10,18$. Complete pooling gives $\\hat\\mu=7.7$ with standard error $4.1$. With $\\tau=10$, the shrinkage factors are $.69,.50,.72,.55,.45,.55,.50,.76$ and the school with the biggest effect, $28\\pm15$, is pulled down to $14.2$; the estimates run from $3.1$ to $14.2$.",
        "**Smaller $\\tau$.** With $\\tau=5$ the shrinkage factors are $.76$ to $.93$ and all the estimates lie between $5.8$ and $9.9$: nearly complete pooling. The data cannot distinguish well among these values of $\\tau$, which is why the uncertainty in $\\tau$ matters.",
      ],
      mistakes: [
        "Believing shrinkage **biases** results unfairly: it trades a little bias for a larger reduction in variance.",
        "Using **empirical Bayes** point estimates of $\\tau$ when there are very few groups (the uncertainty in $\\tau$ is ignored).",
        "Shrinking toward the overall mean when groups are **not exchangeable** (known to differ by a covariate).",
        "Interpreting an extreme **raw** group mean as that group's true value.",
        "Forgetting that the amount of shrinkage depends on each group's **precision**.",
      ],
      formulas: [
        "$\\theta_j\\mid\\bar y_j\\sim N\\left((1-B_j)\\bar y_j+B_j\\mu,\\,(1-B_j)\\sigma_j^2\\right)$; $B_j=\\frac{\\sigma_j^2}{\\sigma_j^2+\\tau^2}$",
        "$\\bar y_j\\sim N(\\mu,\\sigma_j^2+\\tau^2)$ marginally; $\\hat\\mu=\\frac{\\sum\\bar y_j/(\\sigma_j^2+\\tau^2)}{\\sum1/(\\sigma_j^2+\\tau^2)}$",
        "Bayes risk (equal $\\sigma$): $\\frac{\\sigma^2\\tau^2}{\\sigma^2+\\tau^2}<\\sigma^2$",
        "empirical Bayes: $\\hat B=\\min\\left(1,\\frac{(J-3)\\sigma^2}{\\sum(\\bar y_j-\\bar y)^2}\\right)$",
      ],
      deep: {
        intro: [
          "**Group-level predictors.** Replace the common mean $\\mu$ by a regression $\\mu_j=\\mathbf z_j^T\\boldsymbol\\gamma$ on group characteristics. Shrinkage is then toward the regression line rather than a single point.",
          "**Varying slopes.** In a multilevel regression both intercepts and slopes can vary by group, with their correlation modeled; mixed models and random effects are the frequentist counterpart.",
          "**Priors for $\\tau$.** The posterior for $\\tau$ can pile up near $0$ with few groups, so weakly informative priors (half-Cauchy or half-normal) are preferred to a flat prior, which can produce an improper posterior.",
        ],
        key: [
          "**Group-level regression:** shrink toward a fitted line.",
          "**Random effects:** the frequentist analogue.",
          "**Half-Cauchy prior:** a standard prior for $\\tau$.",
        ],
        example: [
          "**Regression.** School effects shrunk toward a line in school size rather than a single mean.",
          "**Varying slopes.** Each school has its own effect of prior achievement on scores.",
          "**Prior.** A half-Cauchy$(0,5)$ prior lets $\\tau$ be large but favors moderate values.",
        ],
        mistakes: [
          "Using a flat prior on $\\tau$ with few groups.",
          "Ignoring correlation between random intercepts and slopes.",
          "Treating random-effect estimates as fixed parameters.",
        ],
        formulas: [
          "$\\theta_j\\sim N(\\mathbf z_j^T\\boldsymbol\\gamma,\\tau^2)$",
          "varying slopes: $(\\alpha_j,\\beta_j)\\sim N(\\boldsymbol\\mu,\\Sigma)$",
          "$\\tau\\sim\\text{Half-Cauchy}(0,s)$",
        ],
      },
      quiz: [
        mc("Basics", "Partial pooling estimates each group's parameter using", "its own data and information from the other groups", ["only its own data", "only the grand mean", "no data"], "Borrowing strength."),
        mc("Basics", "The shrinkage factor for group $j$ is", "$B_j=\\frac{\\sigma_j^2}{\\sigma_j^2+\\tau^2}$", ["$\\frac{\\tau^2}{\\sigma^2}$", "$\\sigma_j\\tau$", "$1-\\tau$"], "The weight on the grand mean."),
        mc("Key ideas", "As $\\tau\\to0$, partial pooling approaches", "complete pooling", ["no pooling", "a median", "a uniform"], "All groups share the same mean."),
        mc("Key ideas", "Which groups are shrunk the most?", "those with the noisiest estimates", ["those with the most data", "those near the mean", "none"], "Large $\\sigma_j$ means large $B_j$."),
        mc("Worked examples", "With $\\sigma=10$ and $\\tau=5$, $B=$", "$.8$", ["$.2$", "$.5$", "$2$"], "$\\frac{100}{125}$."),
        mc("Worked examples", "With $\\mu=10$ and $\\bar y_j=12$, the partial-pooling estimate is", "$10.4$", ["$12$", "$10$", "$11$"], "$.8(10)+.2(12)$."),
        mc("Worked examples", "In the eight-schools data with $\\tau=10$, the school with raw effect $28$ is pulled to about", "$14$", ["$28$", "$8$", "$0$"], "Shrinkage factor $.69$.", true),
        mc("Theory and proofs", "The normal-normal posterior mean is derived by", "completing the square in $\\theta$", ["Monte Carlo only", "the CLT", "Jensen's inequality"], "Precisions add."),
        mc("Theory and proofs", "The posterior variance $(1-B)\\sigma^2$ is", "smaller than $\\sigma^2$", ["larger than $\\sigma^2$", "equal to $\\sigma^2$", "zero"], "The prior adds precision."),
        mc("Theory and proofs", "The Bayes risk of partial pooling versus no pooling is", "strictly smaller for finite $\\tau$", ["larger", "equal", "undefined"], "$\\frac{\\sigma^2\\tau^2}{\\sigma^2+\\tau^2}<\\sigma^2$.", true),
        mc("Common mistakes", "Shrinkage", "trades a little bias for a larger reduction in variance", ["adds only bias", "removes all variance", "is cheating"], "Lower total error."),
        mc("Common mistakes", "A flat prior on $\\tau$ with very few groups can", "give a poorly behaved (even improper) posterior", ["always work", "reduce shrinkage to zero exactly", "make $\\tau$ negative"], "Use a weakly informative prior."),
        mc("Common mistakes", "Shrinking toward a common mean is inappropriate when", "the groups are known to differ systematically", ["groups are exchangeable", "sample sizes are small", "$\\tau$ is small"], "Model the difference with a group predictor.", true),
        mc("Quick reference", "The marginal distribution of $\\bar y_j$ is", "$N(\\mu,\\sigma_j^2+\\tau^2)$", ["$N(\\mu,\\tau^2)$", "$N(\\theta_j,\\sigma_j^2)$", "$\\chi^2$"], "Noise plus between-group spread."),
        mc("Quick reference", "No pooling corresponds to", "$\\tau\\to\\infty$", ["$\\tau=0$", "$\\sigma=0$", "$B=1$"], "The prior is flat."),
      ],
    },
    {
      id: "bayesian-model-comparison-bayes-factors",
      subject: "Statistics",
      stage: "Graduate",
      title: "Bayesian Model Comparison: Bayes Factors and the Lindley Paradox",
      review: GRAD_NOTE,
      keywords: ["bayes factor and marginal likelihood", "posterior odds equal bayes factor times prior odds", "lindley paradox", "occam factor in model comparison", "bic as an approximation to the bayes factor", "jeffreys scale for bayes factors", "bayes factor sensitivity to the prior width", "bayes factor versus p value for a binomial proportion", "laplace approximation of the marginal likelihood", "bayesian test of a point null hypothesis"],
      intro: [
        "How do we compare two models in Bayesian terms? Each model $M$ has a **marginal likelihood** (or **evidence**) $p(y\\mid M)=\\int p(y\\mid\\theta,M)p(\\theta\\mid M)d\\theta$: the probability the model assigned to the data, averaged over its prior. The ratio of two marginal likelihoods is the **Bayes factor**.",
        "$\\text{BF}_{12}=\\frac{p(y\\mid M_1)}{p(y\\mid M_2)}$ tells how much the data shift the odds from $M_2$ to $M_1$: **posterior odds $=$ Bayes factor $\\times$ prior odds**. It automatically penalizes complexity, because a flexible model spreads its prior over many data sets and so assigns each less probability: an **Occam factor**.",
        "Bayes factors can disagree sharply with $p$-values: with large samples a result that is 'significant' at $.05$ can favor the null hypothesis. This is the **Lindley paradox**.",
      ],
      key: [
        "**Marginal likelihood:** $p(y\\mid M)=\\int p(y\\mid\\theta,M)\\,\\pi(\\theta\\mid M)\\,d\\theta$.",
        "**Bayes factor:** $\\text{BF}_{12}=\\frac{p(y\\mid M_1)}{p(y\\mid M_2)}$; posterior odds $=\\text{BF}\\times$ prior odds.",
        "**Scale (Jeffreys; Kass and Raftery):** $\\text{BF}$ of $1$ to $3$ is barely worth mentioning, $3$ to $10$ moderate, $10$ to $30$ strong, above $100$ decisive.",
        "**BIC approximation:** $\\ln\\text{BF}_{12}\\approx-\\frac12(\\text{BIC}_1-\\text{BIC}_2)$, with $\\text{BIC}=-2\\ell(\\hat\\theta)+k\\ln n$.",
        "**Prior dependence:** unlike posterior inference, the Bayes factor depends strongly on the **width of the priors**: a vaguer prior under the alternative lowers its evidence.",
      ],
      theory: [
        "**Evidence as predictive success.** A model's marginal likelihood is how well it predicted the data **before seeing them**. A model with a vague prior makes diffuse predictions, wasting probability on data sets that did not occur.",
        "**The Occam factor.** Roughly, $p(y\\mid M)\\approx p(y\\mid\\hat\\theta)\\times\\frac{\\text{posterior width}}{\\text{prior width}}$: the best-fit likelihood multiplied by the fraction of the prior range that the data support. More parameters and wider priors shrink the second factor.",
        "**Point null hypotheses.** Testing $H_0:\\theta=\\theta_0$ against $H_1:\\theta\\sim\\pi$ compares a sharp model with a diffuse one. The sharp model can win even when the estimate is some distance from $\\theta_0$, if the alternative spread its prior probability over a wide range.",
        "**Cautions.** Bayes factors are sensitive to the prior in a way posterior estimates are not, and for very vague (improper) priors they are not even defined. Sensitivity analysis over a range of priors is essential.",
      ],
      proofs: [
        "**Posterior odds $=$ BF $\\times$ prior odds.** By Bayes' theorem for models, $P(M_i\\mid y)=\\frac{p(y\\mid M_i)P(M_i)}{p(y)}$. Dividing for $i=1,2$ cancels $p(y)$: $\\frac{P(M_1\\mid y)}{P(M_2\\mid y)}=\\frac{p(y\\mid M_1)}{p(y\\mid M_2)}\\cdot\\frac{P(M_1)}{P(M_2)}$.",
        "**Marginal likelihood for a binomial with a uniform prior.** For $x$ successes in a given sequence of $n$ trials, $p(y\\mid H_1)=\\int_0^1p^x(1-p)^{n-x}dp=\\frac{x!(n-x)!}{(n+1)!}=\\frac{1}{(n+1)\\binom nx}$. Under $H_0:p=\\frac12$ it is $2^{-n}$. So $\\text{BF}_{01}=\\frac{2^{-n}}{1/[(n+1)\\binom nx]}=(n+1)\\binom nx2^{-n}=(n+1)\\,\\text{Bin}(x;n,\\tfrac12)$.",
        "**BIC approximates the evidence (Laplace).** Expanding the log of the integrand about the MLE, $\\ln p(y\\mid M)\\approx\\ell(\\hat\\theta)-\\frac k2\\ln n+O(1)$, since the Gaussian integral over $k$ parameters contributes a factor proportional to $n^{-k/2}$. Multiplying by $-2$ gives $\\text{BIC}=-2\\ell(\\hat\\theta)+k\\ln n$, so $\\ln\\text{BF}_{12}\\approx-\\frac12(\\text{BIC}_1-\\text{BIC}_2)$.",
        "**Normal mean with a point null.** Let $\\bar x\\sim N(\\mu,\\frac{\\sigma^2}{n})$, $H_0:\\mu=0$ and $H_1:\\mu\\sim N(0,\\tau^2)$. Then $\\bar x\\sim N(0,\\frac{\\sigma^2}n)$ under $H_0$ and $\\bar x\\sim N(0,\\frac{\\sigma^2}n+\\tau^2)$ under $H_1$. Taking the ratio of the two normal densities, $\\text{BF}_{01}=\\sqrt{1+\\frac{n\\tau^2}{\\sigma^2}}\\exp\\left\\{-\\frac{z^2}{2}\\cdot\\frac{n\\tau^2}{\\sigma^2+n\\tau^2}\\right\\}$ with $z=\\frac{\\sqrt n\\bar x}{\\sigma}$.",
        "**The Lindley paradox.** Hold $z=1.96$ (so $p=.05$ exactly) and let $n\\to\\infty$. In the formula above, the factor $\\sqrt{1+n\\tau^2/\\sigma^2}$ grows like $\\sqrt n$ while the exponential tends to the constant $e^{-z^2/2}=.147$, so $\\text{BF}_{01}\\to\\infty$: the evidence in favor of the null grows without bound even though the $p$-value stays at $.05$.",
        "**Prior-width sensitivity.** In the same formula $\\text{BF}_{01}$ increases without limit as $\\tau\\to\\infty$ (the $\\sqrt{1+n\\tau^2/\\sigma^2}$ factor), so a vaguer alternative always makes the null look better. This is why Bayes factors need carefully chosen priors, and are undefined for improper ones.",
      ],
      example: [
        "**Coin.** $60$ heads in $100$ tosses: $H_0:p=\\frac12$ against $H_1:p\\sim\\text{Uniform}(0,1)$. $\\text{Bin}(60;100,\\frac12)=.01084$, so $\\text{BF}_{01}=101\\times.01084=1.10$. The data barely favor the null. With prior odds of $1$, $P(H_0\\mid y)=\\frac{1.10}{2.10}=.52$.",
        "**Contrast with the $p$-value.** The likelihood ratio test gives $-2\\ln\\Lambda=4.03$, $p=.045$: 'significant' at $5\\%$. Yet the Bayes factor is $1.1$, which is no evidence against the fair coin at all.",
        "**Other counts.** $\\text{BF}_{01}=8.0$ for $50$ heads (moderate evidence for fairness), $4.9$ for $55$, $1.1$ for $60$, and $0.087$ for $65$ (so $\\text{BF}_{10}=11.5$: strong evidence against fairness).",
        "**Lindley paradox.** With $\\sigma=\\tau=1$ and $z=1.96$: at $n=100$, $\\text{BF}_{01}=\\sqrt{101}\\,e^{-1.90}=1.50$; at $n=10{,}000$, $\\text{BF}_{01}=100\\,e^{-1.92}=14.7$ (strong evidence for the null). The BIC approximation agrees: $\\ln\\text{BF}_{01}\\approx\\frac12(\\ln n-z^2)=\\frac12(9.21-3.84)=2.68$, so $14.6$. With $\\tau=10$ and $n=100$ the factor is $\\sqrt{10001}=100$, so $\\text{BF}_{01}=14.7$ again: the vaguer prior favors the null.",
      ],
      mistakes: [
        "Using **vague or improper priors** on parameters that appear in only one model.",
        "Reading a Bayes factor as a **posterior probability** without multiplying by the prior odds.",
        "Assuming a $p$-value of $.05$ means **moderate evidence** against the null in all sample sizes.",
        "Comparing models with **different data** or response transformations.",
        "Reporting a Bayes factor without a **prior sensitivity** check.",
      ],
      formulas: [
        "$p(y\\mid M)=\\int p(y\\mid\\theta,M)\\pi(\\theta\\mid M)d\\theta$; $\\frac{P(M_1\\mid y)}{P(M_2\\mid y)}=\\text{BF}_{12}\\cdot\\frac{P(M_1)}{P(M_2)}$",
        "binomial, uniform prior: $\\text{BF}_{01}=(n+1)\\binom nx2^{-n}$",
        "normal mean: $\\text{BF}_{01}=\\sqrt{1+\\frac{n\\tau^2}{\\sigma^2}}\\exp\\left\\{-\\frac{z^2}2\\frac{n\\tau^2}{\\sigma^2+n\\tau^2}\\right\\}$",
        "$\\ln\\text{BF}_{12}\\approx-\\frac12(\\text{BIC}_1-\\text{BIC}_2)$",
      ],
      deep: {
        intro: [
          "**Savage-Dickey density ratio.** For nested models with $H_0:\\theta=\\theta_0$, $\\text{BF}_{01}=\\frac{p(\\theta_0\\mid y,H_1)}{p(\\theta_0\\mid H_1)}$: the posterior density at the null value divided by the prior density there. It needs only the posterior under the larger model.",
          "**Predictive alternatives.** Cross-validation and information criteria (WAIC, LOO) compare models by **out-of-sample predictive accuracy**, which depends less on the prior than the Bayes factor and does not require one of the models to be true.",
          "**Bayesian model averaging.** Instead of choosing a model, average predictions over models with weights equal to posterior model probabilities, which accounts for model uncertainty.",
        ],
        key: [
          "**Savage-Dickey:** posterior over prior at the null value.",
          "**LOO and WAIC:** predictive criteria.",
          "**Model averaging:** weight models by posterior probability.",
        ],
        example: [
          "**Savage-Dickey.** For the coin with a uniform prior: prior density at $p=.5$ is $1$; the posterior is Beta$(61,41)$ with density $1.1$ there, so $\\text{BF}_{01}=1.1$.",
          "**LOO.** Compare two regressions by their leave-one-out predictive scores.",
          "**Averaging.** Predict with $\\sum_mP(M\\mid y)\\,p(\\tilde y\\mid y,M)$.",
        ],
        mistakes: [
          "Using Savage-Dickey when the nesting or the prior on shared parameters differs.",
          "Treating WAIC differences as Bayes factors.",
          "Choosing a single model and ignoring model uncertainty in the intervals.",
        ],
        formulas: [
          "Savage-Dickey: $\\text{BF}_{01}=\\frac{p(\\theta_0\\mid y,H_1)}{p(\\theta_0\\mid H_1)}$",
          "model averaging: $p(\\tilde y\\mid y)=\\sum_mP(M\\mid y)p(\\tilde y\\mid y,M)$",
          "LOO: $\\sum_i\\ln p(y_i\\mid y_{-i})$",
        ],
      },
      quiz: [
        mc("Basics", "A Bayes factor is a ratio of", "marginal likelihoods", ["posterior means", "$p$-values", "variances"], "$p(y\\mid M_1)/p(y\\mid M_2)$."),
        mc("Basics", "Posterior odds of two models equal", "the Bayes factor times the prior odds", ["the Bayes factor alone", "the $p$-value", "the prior odds only"], "Bayes' theorem for models."),
        mc("Key ideas", "The Occam factor penalizes models that", "spread their prior over many possible data sets", ["fit well", "have few parameters", "are true"], "Complexity lowers the evidence."),
        mc("Key ideas", "BIC approximates", "$-2\\ln$ of the marginal likelihood", ["the $p$-value", "the variance", "the posterior mode"], "Via the Laplace approximation."),
        mc("Worked examples", "For $60$ heads in $100$ tosses, $\\text{BF}_{01}$ (uniform alternative) is about", "$1.1$", ["$.045$", "$10$", "$100$"], "$101\\times.01084$."),
        mc("Worked examples", "That is", "essentially no evidence against a fair coin", ["strong evidence against fairness", "decisive evidence for bias", "an error"], "Although the $p$-value is about $.05$."),
        mc("Worked examples", "With $z=1.96$ and $n=10{,}000$ (and $\\sigma=\\tau=1$), $\\text{BF}_{01}$ is about", "$14.7$", ["$1.5$", "$.05$", "$1$"], "$100\\,e^{-1.92}$.", true),
        mc("Theory and proofs", "For the binomial with a uniform prior, $p(y\\mid H_1)=$", "$\\frac1{(n+1)\\binom nx}$", ["$\\binom nx2^{-n}$", "$\\frac1n$", "$1$"], "A Beta function."),
        mc("Theory and proofs", "The Lindley paradox arises because", "$\\text{BF}_{01}$ grows like $\\sqrt n$ at fixed $z$", ["$p$ falls with $n$", "BIC is exact", "the prior is flat"], "While the $p$-value stays at $.05$."),
        mc("Theory and proofs", "As the prior width $\\tau\\to\\infty$, $\\text{BF}_{01}$", "increases without bound", ["tends to $0$", "tends to $1$", "is unaffected"], "A vaguer alternative looks worse."),
        mc("Common mistakes", "Improper priors on parameters in only one model make the Bayes factor", "undefined (arbitrary)", ["exact", "equal to $1$", "larger"], "The constant is arbitrary.", true),
        mc("Common mistakes", "A Bayes factor of $3$ with prior odds of $\\frac1{10}$ gives posterior odds of", "$.3$", ["$3$", "$30$", "$.03$"], "$3\\times\\frac1{10}$."),
        mc("Common mistakes", "A $p$-value of exactly $.05$ in a very large sample", "can favor the null in Bayesian terms", ["always rejects the null", "proves the alternative", "is impossible"], "The Lindley paradox.", true),
        mc("Quick reference", "A Bayes factor of $12$ for $M_1$ is", "strong evidence on the Jeffreys-type scale", ["negligible", "evidence for $M_2$", "decisive"], "$10$ to $30$ is strong."),
        mc("Quick reference", "$\\ln\\text{BF}_{12}\\approx$", "$-\\frac12(\\text{BIC}_1-\\text{BIC}_2)$", ["$\\text{BIC}_1\\text{BIC}_2$", "$\\text{BIC}_1+\\text{BIC}_2$", "$2\\,\\text{BIC}_1$"], "Smaller BIC means more evidence."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const chain3 = (() => {
    let inner = text(280, 18, "A Metropolis chain whose long-run time matches π = (.2, .5, .3)", label("fg-ta", "middle", 13));
    const cx = [110, 280, 450], cy = 100;
    const names = ["state 1", "state 2", "state 3"], pi = ["π = .2", "π = .5", "π = .3"], cls = ["fg-fill-a", "fg-fill-b", "fg-fill-c"];
    cx.forEach((x, i) => { inner += FG.circle(x, cy, 34, cls[i]) + text(x, cy - 2, names[i], label("fg-t", "middle", 12)) + text(x, cy + 14, pi[i], label("fg-tm", "middle", 11)); });
    inner += arrow(146, 88, 244, 88, "fg-ink") + text(195, 78, "0.5", label("fg-t", "middle", 11)) + arrow(244, 112, 146, 112, "fg-ink") + text(195, 128, "0.2", label("fg-t", "middle", 11)) +
      arrow(316, 88, 414, 88, "fg-ink") + text(365, 78, "0.3", label("fg-t", "middle", 11)) + arrow(414, 112, 316, 112, "fg-ink") + text(365, 128, "0.5", label("fg-t", "middle", 11));
    inner += text(280, 166, "check: π1·P12 = .2×.5 = .1 = π2·P21 = .5×.2, and π2·P23 = .15 = π3·P32", label("fg-t", "middle", 11)) + text(280, 186, "detailed balance means the chain's long-run distribution is π", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A diagram of three states in a row with arrows showing the transition probabilities of a Metropolis chain: from one to two 0.5, from two to one 0.2, from two to three 0.3 and from three to two 0.5, each state also staying put with the remaining probability, so the long run proportions of time are 0.2, 0.5 and 0.3", { w: 560, h: 200 });
  })();
  const essCurve = (() => {
    const c = chart({ x: [0, 1], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "correlation ρ between the two variables (Gibbs sampler)", ylabel: "effective share of the draws", origin: false, xticks: [[0.25], [0.5], [0.75], [1]], yticks: [[0.5], [1]] }) +
      c.curve((r) => (1 - r * r) / (1 + r * r), "fg-a", { from: 0, to: 0.995 }) + c.point(0.9, 0.19 / 1.81, "fg-dot", 5) + c.line(0.9, 0, 0.9, 0.19 / 1.81, "fg-grid", true) +
      c.text(0.86, 0.22, "ρ = 0.9: 10.5%", label("fg-tb", "end", 11)) + c.text(0.3, 0.97, "(1 − ρ²)/(1 + ρ²) of the draws are effective", label("fg-ta", "start", 11)),
      "A decreasing curve of the effective share of Gibbs sampler draws against the correlation between the two variables: one at no correlation, one half near correlation point six, and only ten and a half percent at correlation point nine");
  })();
  FIGURES["markov-chain-monte-carlo-metropolis-gibbs"] = [
    { section: "Key ideas", caption: "Detailed balance makes π stationary: the chain visits each state in proportion to π.", svg: chain3 },
    { section: "Worked examples", caption: "Strongly correlated variables make Gibbs sampling slow: ρ = 0.9 keeps only about 10% of the draws.", svg: essCurve },
  ];

  const shrinkArrows = (() => {
    const x = (v) => 60 + v * 22;
    let inner = text(280, 18, "Partial pooling pulls each group toward the grand mean (B = 0.8)", label("fg-ta", "middle", 13)) + line(x(2), 130, x(18), 130, "fg-ink");
    [4, 8, 10, 12, 16].forEach((v) => { inner += line(x(v), 126, x(v), 134, "fg-ink") + text(x(v), 148, String(v), label("fg-tm", "middle", 10)); });
    inner += line(x(10), 48, x(10), 130, "fg-b", true) + text(x(10), 44, "grand mean 10", label("fg-tb", "middle", 11));
    [[12, 10.4, "group A"], [4, 8.8, "group B"], [8, 9.6, "group C"], [16, 11.2, "group D"]].forEach(([raw, shr, name], i) => {
      const y = 62 + i * 15;
      inner += FG.circle(x(raw), y, 5, "fg-fill-b") + FG.circle(x(shr), y, 5, "fg-fill-a") + arrow(x(raw) + (shr > raw ? 6 : -6), y, x(shr) + (shr > raw ? -6 : 6), y, "fg-ink") + text(x(Math.max(raw, shr)) + 12, y + 4, name + ": " + raw + " → " + shr, label("fg-t", "start", 10));
    });
    inner += text(280, 170, "orange dot: raw group mean; blue dot: partially pooled estimate", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A number line with four groups whose raw means of twelve, four, eight and sixteen are each pulled toward the grand mean of ten to partially pooled estimates of 10.4, 8.8, 9.6 and 11.2", { w: 560, h: 180 });
  })();
  const shrinkB = (() => {
    const c = chart({ x: [0, 30], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "between-group standard deviation τ (σ = 10)", ylabel: "shrinkage factor B", origin: false, xticks: [[5], [10], [15], [20], [30]], yticks: [[0.5], [1]] }) +
      c.curve((t) => 100 / (100 + t * t), "fg-a", { from: 0, to: 30 }) + c.point(5, 0.8, "fg-dot", 5) + c.point(10, 0.5, "fg-dot", 5) +
      c.text(5.5, 0.88, "τ = 5: B = 0.8", label("fg-t", "start", 11)) + c.text(10.6, 0.58, "τ = 10: B = 0.5", label("fg-t", "start", 11)) + c.text(29.5, 1.04, "τ → 0: complete pooling (B → 1)", label("fg-tb", "end", 10)) + c.text(29.5, 0.27, "large τ: no pooling (B → 0)", label("fg-tb", "end", 10)),
      "A decreasing curve of the shrinkage factor B against the between group standard deviation tau for sigma ten: B equals point eight at tau five and point five at tau ten, approaching one for tiny tau and zero for large tau");
  })();
  FIGURES["hierarchical-models-partial-pooling-shrinkage"] = [
    { section: "Key ideas", caption: "Each raw group mean moves 80% of the way to the grand mean.", svg: shrinkArrows },
    { section: "Worked examples", caption: "The shrinkage factor falls as the groups differ more (larger τ).", svg: shrinkB },
  ];

  const bfCoin = (() => {
    const c = chart({ x: [40, 70], y: [0, 12], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const bf1 = (k) => 101 * Math.exp(lchoose(100, k) - 100 * Math.log(2));
    const bf = (x) => { const k = Math.floor(x); const f = x - k; return k >= 70 ? bf1(70) : (1 - f) * bf1(k) + f * bf1(k + 1); };
    return c.wrap(c.axes({ xlabel: "number of heads in 100 tosses", ylabel: "Bayes factor for a fair coin (BF01)", origin: false, xticks: [[45], [50], [55], [60], [65], [70]], yticks: [[1], [5], [10]] }) +
      c.curve(bf, "fg-a", { from: 40, to: 70 }) + c.line(40, 1, 70, 1, "fg-b", true) + c.point(60, bf(60), "fg-dot", 5) +
      c.text(60.6, 3.2, "60 heads: BF01 = 1.1", label("fg-t", "start", 10)) + c.text(60.6, 2.4, "(p-value about .05)", label("fg-tm", "start", 10)) + c.text(69.8, 10.6, "above 1 favors a fair coin; below 1 favors a biased one", label("fg-tb", "end", 10)),
      "The Bayes factor in favor of a fair coin against a uniform alternative plotted against the number of heads in one hundred tosses: about eight at fifty heads, falling to one point one at sixty heads, where the p value is about point zero five, and below one beyond that");
  })();
  const lindley = (() => {
    const c = chart({ x: [0, 4], y: [0, 16], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "log10 of the sample size n (z fixed at 1.96, p = .05)", ylabel: "Bayes factor for the null (BF01)", origin: false, xticks: [[0], [1], [2], [3], [4]], yticks: [[1], [5], [10], [15]] }) +
      c.curve((l) => { const n = Math.pow(10, l); return Math.sqrt(1 + n) * Math.exp(-0.5 * 3.8416 * n / (1 + n)); }, "fg-a", { from: 0, to: 4 }) + c.line(0, 1, 4, 1, "fg-b", true) +
      c.point(2, 1.5, "fg-dot", 5) + c.point(4, 14.65, "fg-dot", 5) +
      c.text(2.1, 2.5, "n = 100: BF01 = 1.5", label("fg-t", "start", 10)) + c.text(3.9, 13.2, "n = 10,000: 14.7", label("fg-t", "end", 10)) + c.text(0.25, 12.5, "same p-value, ever stronger evidence for the null", label("fg-ta", "start", 11)),
      "The Bayes factor in favor of the null against the logarithm of the sample size at a fixed z of one point nine six, rising from below one at small n to one point five at a hundred and fourteen point seven at ten thousand, even though the p value stays at point zero five");
  })();
  FIGURES["bayesian-model-comparison-bayes-factors"] = [
    { section: "Key ideas", caption: "With 60 heads in 100 the Bayes factor is about 1.1: no evidence against a fair coin, despite p ≈ .05.", svg: bfCoin },
    { section: "Worked examples", caption: "Lindley's paradox: at a fixed p = .05 the evidence for the null grows with the sample size.", svg: lindley },
  ];
})();
