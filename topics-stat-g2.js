// Built-in topics (Statistics, graduate, batch 2: theory of testing): Neyman-Pearson lemma, likelihood ratio tests,
// multiple testing (FWER and FDR), permutation tests.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";
  const erf = (x) => { const s = x < 0 ? -1 : 1; x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; };
  const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));

  TOPICS.push(
    {
      id: "neyman-pearson-lemma-most-powerful-tests",
      subject: "Statistics",
      stage: "Graduate",
      title: "The Neyman-Pearson Lemma: Most Powerful Tests",
      review: GRAD_NOTE,
      keywords: ["neyman pearson lemma most powerful test", "likelihood ratio threshold test of two simple hypotheses", "uniformly most powerful one sided test", "monotone likelihood ratio and karlin rubin", "randomized test for discrete data", "power function of a one sided z test", "no uniformly most powerful two sided test", "rejection region from the likelihood ratio", "size and power of a test", "optimal test at a fixed significance level"],
      intro: [
        "A hypothesis test is a rule for rejecting $H_0$. Two numbers describe it: its **size** (the probability of rejecting when $H_0$ is true, the type I error) and its **power** (the probability of rejecting when $H_1$ is true). We want a test with small size and large power, but the two trade off.",
        "The **Neyman-Pearson lemma** settles the case of two **simple** hypotheses, $H_0:\\theta=\\theta_0$ against $H_1:\\theta=\\theta_1$. Among all tests with size at most $\\alpha$, the **most powerful** one rejects when the likelihood ratio $\\frac{f(x;\\theta_1)}{f(x;\\theta_0)}$ is large.",
        "For one-sided composite alternatives, the same test is often best against **every** alternative at once: a **uniformly most powerful** (UMP) test. For two-sided alternatives no such test exists.",
      ],
      key: [
        "**Likelihood ratio:** $\\Lambda(x)=\\frac{f(x;\\theta_1)}{f(x;\\theta_0)}$. The NP test rejects $H_0$ when $\\Lambda(x)>k$, with $k$ chosen so that the size is $\\alpha$.",
        "**Lemma:** this test maximizes power among all tests of size at most $\\alpha$.",
        "**Power function:** $\\beta(\\theta)=P_\\theta(\\text{reject})$. Size is $\\beta(\\theta_0)$.",
        "**Monotone likelihood ratio (MLR):** if $\\Lambda$ is increasing in a statistic $T(x)$ for all $\\theta_1>\\theta_0$, then the test rejecting for large $T$ is UMP for $H_1:\\theta>\\theta_0$ (Karlin-Rubin).",
        "**Discrete data:** a size exactly $\\alpha$ may need a **randomized** test, rejecting with some probability on the boundary.",
      ],
      theory: [
        "**The idea.** The likelihood ratio measures, for each possible data set, how much better $\\theta_1$ explains it than $\\theta_0$. Rejecting for the data sets with the highest ratios spends the type I error budget $\\alpha$ where it buys the most power.",
        "**Normal mean.** For $X_i\\sim N(\\mu,1)$, the ratio $\\frac{f(x;\\mu_1)}{f(x;0)}=\\exp\\{n\\mu_1\\bar x-\\frac{n\\mu_1^2}{2}\\}$ is increasing in $\\bar x$ when $\\mu_1>0$, so the NP test rejects for large $\\bar x$, whatever $\\mu_1>0$ is. That is why the one-sided $z$ test is UMP.",
        "**Two-sided alternatives.** For $H_1:\\mu\\neq0$, the best test against $\\mu_1>0$ rejects for large $\\bar x$ and against $\\mu_1<0$ for small $\\bar x$. No single test is best against both, so no UMP test exists; one restricts to **unbiased** tests, where the two-sided $z$ test is UMP.",
        "**Limits.** The lemma needs simple hypotheses and a fully known model. With nuisance parameters (an unknown $\\sigma$) one needs the generalized likelihood ratio test of the next guide.",
      ],
      proofs: [
        "**Proof of the lemma.** Let $\\varphi^*$ reject when $f_1>kf_0$ and accept when $f_1<kf_0$, with $E_0\\varphi^*=\\alpha$. Let $\\varphi$ be any test with $E_0\\varphi\\leq\\alpha$. Pointwise, $(\\varphi^*-\\varphi)(f_1-kf_0)\\geq0$: when $f_1>kf_0$, $\\varphi^*=1\\geq\\varphi$, and when $f_1<kf_0$, $\\varphi^*=0\\leq\\varphi$. Integrating, $\\int(\\varphi^*-\\varphi)f_1\\geq k\\int(\\varphi^*-\\varphi)f_0=k(\\alpha-E_0\\varphi)\\geq0$. The left side is the difference in power, so $\\varphi^*$ is at least as powerful.",
        "**The normal likelihood ratio.** With $\\sigma=1$, $\\ln\\Lambda=-\\frac12\\sum(x_i-\\mu_1)^2+\\frac12\\sum x_i^2=\\mu_1\\sum x_i-\\frac{n\\mu_1^2}2=n\\mu_1\\bar x-\\frac{n\\mu_1^2}{2}$. For $\\mu_1>0$ it is strictly increasing in $\\bar x$, so $\\Lambda>k$ is equivalent to $\\bar x>c$ for some $c$.",
        "**Size and power of the $z$ test.** Reject when $\\bar x>c$ with $c=\\frac{z_\\alpha}{\\sqrt n}$ (here $\\sigma=1$). Under $\\mu$, $\\bar X\\sim N(\\mu,\\frac1n)$ so $\\beta(\\mu)=P(\\bar X>c)=1-\\Phi\\left(z_\\alpha-\\sqrt n\\mu\\right)=\\Phi(\\sqrt n\\mu-z_\\alpha)$. This is increasing in $\\mu$, with $\\beta(0)=\\alpha$.",
        "**Karlin-Rubin (UMP for the one-sided case).** The NP test against each $\\mu_1>0$ is the same test (reject for $\\bar x>c$, with $c$ fixed by the size at $\\mu=0$). Since it is most powerful against every alternative $\\mu_1>0$ simultaneously, it is UMP for $H_1:\\mu>0$. Because $\\beta(\\mu)$ is increasing, its size over all $\\mu\\leq0$ is still $\\alpha$.",
        "**No UMP two-sided test.** For $\\mu_1>0$ the unique most powerful test rejects for $\\bar x>c$; for $\\mu_1<0$ the unique most powerful test rejects for $\\bar x<-c$. These are different tests, and a UMP test for $\\mu\\neq0$ would have to match both. So none exists.",
        "**Randomization for discrete data.** The test with $\\varphi=1$ for $\\Lambda>k$, $\\varphi=\\gamma$ for $\\Lambda=k$ and $\\varphi=0$ for $\\Lambda<k$ has size $P_0(\\Lambda>k)+\\gamma P_0(\\Lambda=k)$. Choosing $\\gamma\\in[0,1]$ attains any size $\\alpha$ exactly, and the lemma's proof holds with $\\varphi^*$ of this form.",
      ],
      example: [
        "**Normal, $n=9$, $\\sigma=1$:** $H_0:\\mu=0$ against $H_1:\\mu=1$, $\\alpha=.05$. The test rejects when $\\bar x>\\frac{1.645}{3}=.548$. Its power at $\\mu=1$ is $\\Phi(3-1.645)=\\Phi(1.355)=.912$.",
        "**Weaker alternative.** At $\\mu=0.5$ the same test has power $\\Phi(1.5-1.645)=\\Phi(-0.145)=.442$. To reach power $.90$ at $\\mu=0.5$ needs $n=\\left(\\frac{1.645+1.282}{0.5}\\right)^2=34.3$, so $35$ observations.",
        "**Binomial, randomized.** $X\\sim\\text{Bin}(10,p)$, $H_0:p=.5$ against $p=.7$. The ratio increases with $x$, so reject for large $x$. $P_0(X\\geq9)=\\frac{11}{1024}=.0107$ and $P_0(X=8)=\\frac{45}{1024}=.0439$. For size exactly $.05$, reject if $X\\geq9$ and reject with probability $\\gamma=\\frac{.05-.0107}{.0439}=.893$ if $X=8$.",
        "**Non-randomized option.** Rejecting for $X\\geq8$ has size $\\frac{56}{1024}=.0547$, slightly above $.05$; rejecting for $X\\geq9$ has size $.0107$, much below it and so lower power.",
      ],
      mistakes: [
        "Applying the lemma to **composite** hypotheses without checking monotone likelihood ratio.",
        "Believing a **UMP two-sided** test exists.",
        "Choosing the rejection region **after seeing the data** instead of from the likelihood ratio at a fixed $\\alpha$.",
        "Confusing **size** (a fixed property under $H_0$) with the **$p$-value** (a data-dependent quantity).",
        "Forgetting that **power depends on the alternative**: it is a function, not a number.",
      ],
      formulas: [
        "NP test: reject if $\\frac{f(x;\\theta_1)}{f(x;\\theta_0)}>k$, with $P_{\\theta_0}(\\text{reject})=\\alpha$",
        "normal mean ($\\sigma=1$): $\\beta(\\mu)=\\Phi(\\sqrt n\\mu-z_\\alpha)$",
        "sample size for power $1-\\beta$ at $\\mu_1$: $n=\\left(\\frac{z_\\alpha+z_\\beta}{\\mu_1}\\right)^2$",
        "randomized test: $\\gamma=\\frac{\\alpha-P_0(\\Lambda>k)}{P_0(\\Lambda=k)}$",
      ],
      deep: {
        intro: [
          "**Unbiased tests and UMPU.** A test is unbiased if its power is never below its size. For two-sided problems in exponential families, the best unbiased test is the **UMPU** test; the two-sided $z$ and $t$ tests are examples.",
          "**The Bayesian view.** The NP test is the Bayes test when the loss from each error is fixed: reject when the posterior odds exceed a threshold, which is again a likelihood ratio threshold. The threshold $k$ encodes the prior odds and the costs.",
          "**Receiver operating characteristic.** Plotting the power of the NP tests against their sizes as $k$ varies gives the ROC curve of the testing problem. The NP lemma says no other test's (size, power) point lies above it.",
        ],
        key: [
          "**UMPU:** uniformly most powerful among unbiased tests.",
          "**Bayes test:** reject when posterior odds exceed a threshold.",
          "**ROC:** the curve of the best achievable (size, power) pairs.",
        ],
        example: [
          "**UMPU.** The two-sided $z$ test rejects $|\\bar x|>\\frac{1.96}{\\sqrt n}$ and is UMPU for $\\mu\\neq0$.",
          "**Bayes threshold.** With equal prior odds and equal costs, reject when $\\Lambda>1$, that is, when the data favor $\\theta_1$.",
          "**ROC point.** For the normal example, size $.05$ gives power $.912$; size $.01$ gives power $\\Phi(3-2.326)=.75$.",
        ],
        mistakes: [
          "Expecting an unbiased test to beat the one-sided test against the favored direction.",
          "Setting $k=1$ without considering the type I error.",
          "Reading points below the ROC curve as the best possible.",
        ],
        formulas: [
          "unbiased: $\\beta(\\theta)\\geq\\alpha$ for all $\\theta\\in H_1$",
          "Bayes test: reject if $\\Lambda>\\frac{\\pi_0L_I}{\\pi_1L_{II}}$",
          "ROC: $(\\alpha(k),\\beta(k))$ as $k$ varies",
        ],
      },
      quiz: [
        mc("Basics", "The size of a test is", "the probability of rejecting when $H_0$ is true", ["the probability of rejecting when $H_1$ is true", "the sample size", "the $p$-value"], "The type I error rate."),
        mc("Basics", "The Neyman-Pearson test rejects when", "the likelihood ratio is large", ["the $p$-value is $1$", "the data are small", "the variance is large"], "$\\frac{f_1(x)}{f_0(x)}>k$."),
        mc("Key ideas", "The lemma says the likelihood ratio test", "is the most powerful among tests of its size", ["has size zero", "is always randomized", "is unbiased only"], "For simple versus simple."),
        mc("Key ideas", "A UMP one-sided test exists when the likelihood ratio is", "monotone in a statistic", ["constant", "negative", "undefined"], "The Karlin-Rubin condition."),
        mc("Worked examples", "For $n=9$, $\\mu_1=1$, $\\alpha=.05$, the power is about", "$.912$", ["$.05$", "$.5$", "$.999$"], "$\\Phi(3-1.645)$."),
        mc("Worked examples", "To reach power $.90$ at $\\mu=0.5$ requires about", "$35$ observations", ["$9$", "$100$", "$350$"], "$\\left(\\frac{2.927}{0.5}\\right)^2=34.3$."),
        mc("Worked examples", "For $\\text{Bin}(10,.5)$ at size $.05$, a randomized test is needed because", "no whole rejection region has size exactly $.05$", ["the data are continuous", "$p=.5$", "the ratio is constant"], "Sizes are $.0107$ and $.0547$.", true),
        mc("Theory and proofs", "The key inequality in the proof of the lemma is", "$(\\varphi^*-\\varphi)(f_1-kf_0)\\geq0$", ["$f_1\\leq f_0$", "$\\varphi\\geq\\varphi^*$", "$k\\leq0$"], "Checked pointwise."),
        mc("Theory and proofs", "The normal log likelihood ratio is increasing in", "$\\bar x$ (when $\\mu_1>0$)", ["$s^2$", "$n$ only", "$\\mu_0$"], "$n\\mu_1\\bar x-\\frac{n\\mu_1^2}{2}$."),
        mc("Theory and proofs", "There is no UMP two-sided test because", "the best tests against $\\mu_1>0$ and $\\mu_1<0$ are different", ["power is zero", "the lemma is false", "$\\sigma$ is unknown"], "Opposite rejection regions.", true),
        mc("Common mistakes", "Power is", "a function of the true parameter", ["a single number", "equal to the size", "independent of $n$"], "$\\beta(\\theta)$."),
        mc("Common mistakes", "The lemma, as stated, applies directly to", "simple versus simple hypotheses", ["any composite hypotheses", "only two-sided tests", "only discrete data"], "Composite cases need MLR or other tools."),
        mc("Common mistakes", "Choosing the rejection region after seeing the data", "invalidates the size guarantee", ["increases power safely", "is required", "is the NP method"], "The region is fixed in advance.", true),
        mc("Quick reference", "Power of the one-sided $z$ test ($\\sigma=1$) is", "$\\Phi(\\sqrt n\\mu-z_\\alpha)$", ["$\\alpha$", "$1-\\alpha$", "$\\Phi(z_\\alpha)$"], "Increases with $\\mu$."),
        mc("Quick reference", "A randomized test rejects with probability $\\gamma$", "on the boundary where $\\Lambda=k$", ["never", "when $\\Lambda<k$", "always"], "To reach size exactly $\\alpha$."),
      ],
    },
    {
      id: "likelihood-ratio-tests-and-wilks-theorem",
      subject: "Statistics",
      stage: "Graduate",
      title: "Likelihood Ratio Tests and Wilks' Theorem",
      review: GRAD_NOTE,
      keywords: ["generalized likelihood ratio test statistic", "wilks theorem chi square limit", "minus two log likelihood ratio", "likelihood ratio test of nested models", "t test as a likelihood ratio test", "boundary problem mixture of chi squares", "likelihood ratio versus wald and score tests", "degrees of freedom equal the number of restrictions", "binomial likelihood ratio test of a proportion", "profile likelihood and likelihood ratio intervals"],
      intro: [
        "The Neyman-Pearson lemma handles simple hypotheses. Most real tests have **composite** hypotheses with unknown parameters. The **likelihood ratio test** (LRT) generalizes: compare the best fit under $H_0$ with the best fit overall.",
        "The statistic is $\\Lambda=\\frac{\\sup_{\\theta\\in\\Theta_0}L(\\theta)}{\\sup_{\\theta\\in\\Theta}L(\\theta)}\\leq1$. A small $\\Lambda$ means the restricted model fits much worse. **Wilks' theorem** says that, under $H_0$ and regularity conditions, $-2\\ln\\Lambda$ is approximately **chi-square** with degrees of freedom equal to the number of restrictions.",
        "Many familiar tests are LRTs in disguise (the $t$ test, the $F$ test), and the same machinery compares **nested models** in regression and generalized linear models.",
      ],
      key: [
        "**Statistic:** $-2\\ln\\Lambda=2[\\ell(\\hat\\theta)-\\ell(\\hat\\theta_0)]$, twice the gain in log-likelihood from freeing the parameters.",
        "**Wilks:** under $H_0$, $-2\\ln\\Lambda\\xrightarrow{d}\\chi^2_k$, where $k$ is the number of restrictions (parameters fixed by $H_0$).",
        "**Decision:** reject when $-2\\ln\\Lambda$ exceeds the $\\chi^2_k$ critical value (for $k=1$, $3.84$ at $5\\%$).",
        "**Related tests:** the **Wald** and **score** tests are asymptotically equivalent; the LRT is invariant to reparametrization.",
        "**Intervals:** the set of $\\theta_0$ not rejected, $\\{\\theta_0:2[\\ell(\\hat\\theta)-\\ell(\\theta_0)]\\leq3.84\\}$, is a likelihood-ratio confidence interval.",
      ],
      theory: [
        "**Why the statistic is a gain in log-likelihood.** The unrestricted maximum is at least as large as the restricted one, so $\\ln\\Lambda\\leq0$. If $H_0$ is true the two nearly agree; if it is false the unrestricted fit is much better.",
        "**Why chi-square.** Near the maximum the log-likelihood is a parabola, $\\ell(\\theta_0)\\approx\\ell(\\hat\\theta)-\\frac{n I}{2}(\\hat\\theta-\\theta_0)^2$. So $-2\\ln\\Lambda\\approx nI(\\hat\\theta-\\theta_0)^2$, the square of an asymptotically standard normal variable: $\\chi^2_1$.",
        "**Degrees of freedom.** They count the **restrictions**: the number of free parameters in the full model minus those in the null model. Comparing a regression with $5$ predictors to one with $3$ gives $k=2$.",
        "**When it fails.** The theorem needs regularity: the true parameter inside the parameter space, a fixed number of parameters, and a likelihood that is smooth. On the boundary (testing a variance component equals $0$) the limit is a mixture of chi-squares.",
      ],
      proofs: [
        "**Normal mean, known $\\sigma$: exactly chi-square.** $-2\\ln\\Lambda=\\frac{1}{\\sigma^2}\\left[\\sum(x_i-\\mu_0)^2-\\sum(x_i-\\bar x)^2\\right]=\\frac{n(\\bar x-\\mu_0)^2}{\\sigma^2}=z^2$, which is exactly $\\chi^2_1$ under $H_0$, with no approximation.",
        "**Sketch of Wilks' theorem ($k=1$).** Expand $\\ell(\\theta_0)=\\ell(\\hat\\theta)+\\ell'(\\hat\\theta)(\\theta_0-\\hat\\theta)+\\frac12\\ell''(\\hat\\theta)(\\theta_0-\\hat\\theta)^2+\\dots$ with $\\ell'(\\hat\\theta)=0$. Then $-2\\ln\\Lambda=-\\ell''(\\hat\\theta)(\\hat\\theta-\\theta_0)^2\\approx nI(\\theta_0)(\\hat\\theta-\\theta_0)^2$. By asymptotic normality of the MLE, $\\sqrt{nI}(\\hat\\theta-\\theta_0)\\to N(0,1)$, so the statistic tends to $Z^2\\sim\\chi^2_1$. For $k$ restrictions the same argument gives a sum of $k$ squared independent normals.",
        "**The one-sample $t$ test is an LRT.** With $\\sigma$ unknown, the maximum likelihood estimates of the variance are $\\hat\\sigma^2=\\frac1n\\sum(x_i-\\bar x)^2$ (unrestricted) and $\\hat\\sigma_0^2=\\frac1n\\sum(x_i-\\mu_0)^2=\\hat\\sigma^2+(\\bar x-\\mu_0)^2$. Then $\\Lambda=\\left(\\frac{\\hat\\sigma^2}{\\hat\\sigma_0^2}\\right)^{n/2}=\\left(1+\\frac{(\\bar x-\\mu_0)^2}{\\hat\\sigma^2}\\right)^{-n/2}$. Since $t^2=\\frac{(n-1)(\\bar x-\\mu_0)^2}{\\hat\\sigma^2}$, $-2\\ln\\Lambda=n\\ln\\left(1+\\frac{t^2}{n-1}\\right)$, an increasing function of $|t|$, so the LRT is the $t$ test.",
        "**LRT and Neyman-Pearson agree for simple hypotheses.** If $\\Theta_0=\\{\\theta_0\\}$ and $\\Theta=\\{\\theta_0,\\theta_1\\}$, then $\\Lambda=\\frac{L(\\theta_0)}{\\max(L(\\theta_0),L(\\theta_1))}=\\min\\left(1,\\frac{1}{\\text{LR}}\\right)$, a decreasing function of the NP ratio $\\frac{L(\\theta_1)}{L(\\theta_0)}$, so rejecting for small $\\Lambda$ is rejecting for large NP ratio.",
        "**Binomial proportion.** For $x$ successes in $n$ trials, $\\hat p=\\frac xn$ and $-2\\ln\\Lambda=2\\left[x\\ln\\frac{x}{np_0}+(n-x)\\ln\\frac{n-x}{n(1-p_0)}\\right]$, obtained by substituting $\\hat p$ and $p_0$ into the binomial log-likelihood.",
        "**Boundary problem.** To test $\\theta=0$ when $\\theta\\geq0$ is known, the unrestricted MLE is $\\max(0,Z)$-like: when the unconstrained estimate is negative (probability $\\frac12$ under $H_0$) the constrained MLE is $0$, so the statistic is $0$; otherwise it behaves like $Z^2$. The limit is the mixture $\\frac12\\chi^2_0+\\frac12\\chi^2_1$, so the correct $p$-value is **half** of the naive $\\chi^2_1$ $p$-value.",
      ],
      example: [
        "**Binomial.** $x=60$ successes in $n=100$ trials, $H_0:p=.5$. Then $-2\\ln\\Lambda=2[60\\ln1.2+40\\ln0.8]=2[10.94-8.93]=4.03$. This exceeds the $\\chi^2_1$ critical value $3.84$, so we reject at $5\\%$ ($p\\approx.045$). The Wald statistic gives $z^2=\\left(\\frac{.6-.5}{.049}\\right)^2=4.17$ and the score statistic $z^2=\\left(\\frac{.6-.5}{.05}\\right)^2=4.00$: very close.",
        "**One-sample $t$.** With $n=10$ and $t=2.5$, $-2\\ln\\Lambda=10\\ln\\left(1+\\frac{6.25}{9}\\right)=10\\ln1.694=5.27$. The $\\chi^2_1$ cutoff $3.84$ corresponds to $|t|=2.05$, but the exact $t_9$ cutoff is $2.26$: the chi-square approximation is **too liberal** in small samples.",
        "**Nested models.** A logistic regression with $4$ predictors has log-likelihood $-120.4$; dropping $2$ of them gives $-124.1$. Then $-2\\ln\\Lambda=2(3.7)=7.4$ on $2$ degrees of freedom; the critical value is $5.99$, so the dropped predictors are jointly significant ($p\\approx.025$).",
        "**Likelihood interval.** For the binomial data, the $95\\%$ likelihood ratio interval for $p$ is the set where $2[\\ell(\\hat p)-\\ell(p)]\\leq3.84$, about $(.50,.69)$.",
      ],
      mistakes: [
        "Using the $\\chi^2$ approximation with **small samples** or when the **null is on the boundary**.",
        "Using the wrong **degrees of freedom** (it counts restrictions, not parameters in the full model).",
        "Comparing **non-nested** models with an LRT (use AIC or other criteria).",
        "Comparing log-likelihoods from models fitted to **different data**.",
        "Forgetting the factor $\\mathbf{2}$ in $2[\\ell(\\hat\\theta)-\\ell(\\hat\\theta_0)]$.",
      ],
      formulas: [
        "$\\Lambda=\\frac{\\sup_{\\Theta_0}L}{\\sup_{\\Theta}L}$; $-2\\ln\\Lambda=2[\\ell(\\hat\\theta)-\\ell(\\hat\\theta_0)]\\to\\chi^2_k$",
        "normal mean, known $\\sigma$: $-2\\ln\\Lambda=z^2$; unknown $\\sigma$: $n\\ln\\left(1+\\frac{t^2}{n-1}\\right)$",
        "binomial: $2\\left[x\\ln\\frac{x}{np_0}+(n-x)\\ln\\frac{n-x}{n(1-p_0)}\\right]$",
        "boundary case: $\\frac12\\chi^2_0+\\frac12\\chi^2_1$",
      ],
      deep: {
        intro: [
          "**The trinity.** The likelihood ratio, Wald and score tests are asymptotically equivalent under $H_0$, but they behave differently in finite samples. Wald depends on parametrization; the LRT does not; the score test needs only the null fit.",
          "**Bartlett correction.** Multiplying the statistic by a factor $1+\\frac bn$ improves the chi-square approximation, correcting much of the small-sample liberality.",
          "**Non-nested models.** The LRT compares nested models. For non-nested ones (for example log-normal versus gamma) one uses information criteria or Vuong's test.",
        ],
        key: [
          "**Score test:** uses the slope of the log-likelihood at $\\theta_0$.",
          "**Bartlett correction:** a scaling that improves the chi-square approximation.",
          "**Non-nested:** needs AIC, BIC or Vuong's test.",
        ],
        example: [
          "**Score test.** For the binomial, the score statistic is $\\frac{(\\hat p-p_0)^2}{p_0(1-p_0)/n}$, using the variance at $p_0$.",
          "**Bartlett.** With the corrected statistic $\\frac{-2\\ln\\Lambda}{1+b/n}$, the actual type I error is closer to $5\\%$.",
          "**Non-nested.** Log-normal versus gamma for incomes: compare AIC values.",
        ],
        mistakes: [
          "Using Wald tests for parameters near the boundary where they behave badly.",
          "Applying a Bartlett correction without deriving $b$ for the model.",
          "Using an LRT to compare non-nested families.",
        ],
        formulas: [
          "score: $\\frac{[\\ell'(\\theta_0)]^2}{nI(\\theta_0)}$; Wald: $nI(\\hat\\theta)(\\hat\\theta-\\theta_0)^2$",
          "Bartlett: $\\frac{-2\\ln\\Lambda}{1+b/n}\\approx\\chi^2_k$",
          "AIC difference for non-nested models",
        ],
      },
      quiz: [
        mc("Basics", "The likelihood ratio $\\Lambda$ compares", "the best fit under $H_0$ with the best fit overall", ["two samples", "two $p$-values", "the mean and the median"], "$\\frac{\\sup_{H_0}L}{\\sup L}$."),
        mc("Basics", "A small $\\Lambda$ means", "the null model fits much worse", ["the null is true", "the sample is small", "no difference"], "Evidence against $H_0$."),
        mc("Key ideas", "Wilks' theorem says $-2\\ln\\Lambda$ is approximately", "chi-square with $k$ degrees of freedom", ["normal", "uniform", "$t$"], "$k$ restrictions."),
        mc("Key ideas", "The degrees of freedom equal", "the number of restrictions under $H_0$", ["the sample size", "the number of observations minus one", "the number of parameters in the full model"], "Full minus null parameters."),
        mc("Worked examples", "For $x=60$, $n=100$, $H_0:p=.5$, $-2\\ln\\Lambda\\approx$", "$4.03$", ["$0.5$", "$40$", "$3.84$"], "$2[60\\ln1.2+40\\ln.8]$."),
        mc("Worked examples", "That leads to", "rejection at the $5\\%$ level", ["no rejection", "a $p$-value of $.5$", "an undefined test"], "$4.03>3.84$."),
        mc("Worked examples", "For $n=10$ and $t=2.5$, $-2\\ln\\Lambda=n\\ln(1+t^2/(n-1))\\approx$", "$5.27$", ["$2.5$", "$10$", "$0.5$"], "$10\\ln1.694$.", true),
        mc("Theory and proofs", "For a normal mean with known $\\sigma$, $-2\\ln\\Lambda$ equals", "$z^2$ exactly", ["$z$", "$\\frac1z$", "$\\ln z$"], "$\\frac{n(\\bar x-\\mu_0)^2}{\\sigma^2}$."),
        mc("Theory and proofs", "Wilks' theorem comes from", "a quadratic (Taylor) approximation of the log-likelihood", ["the central limit theorem for the sample mean only", "Bayes' theorem", "independence of tests"], "Plus asymptotic normality of the MLE."),
        mc("Theory and proofs", "On the boundary of the parameter space the limit is", "a mixture of chi-squares, and the $p$-value halves", ["exactly $\\chi^2_1$", "normal", "undefined"], "$\\frac12\\chi^2_0+\\frac12\\chi^2_1$.", true),
        mc("Common mistakes", "In small samples the chi-square cutoff for the LRT is", "too liberal (rejects too often)", ["too strict", "exact", "irrelevant"], "$t$ cutoff $2.26$ versus $2.05$."),
        mc("Common mistakes", "Comparing non-nested models with an LRT is", "not valid; use AIC or BIC instead", ["standard practice", "required", "exact"], "Wilks needs nesting."),
        mc("Common mistakes", "The statistic is $2[\\ell(\\hat\\theta)-\\ell(\\hat\\theta_0)]$, so forgetting the $2$", "gives the wrong critical value comparison", ["is harmless", "improves power", "changes $k$"], "The $\\chi^2$ scale needs it.", true),
        mc("Quick reference", "The $5\\%$ critical value of $\\chi^2_1$ is", "$3.84$", ["$1.96$", "$5.99$", "$7.81$"], "$1.96^2$."),
        mc("Quick reference", "A likelihood ratio confidence interval contains the $\\theta_0$ for which", "$2[\\ell(\\hat\\theta)-\\ell(\\theta_0)]\\leq3.84$", ["$\\theta_0=0$", "$\\ell(\\theta_0)=0$", "$\\hat\\theta=\\theta_0$"], "The test does not reject."),
      ],
    },
    {
      id: "multiple-testing-fwer-fdr-benjamini-hochberg",
      subject: "Statistics",
      stage: "Graduate",
      title: "Multiple Testing: Familywise Error, False Discovery Rate and Benjamini-Hochberg",
      review: GRAD_NOTE,
      keywords: ["familywise error rate versus false discovery rate", "holm step down procedure", "benjamini hochberg step up procedure", "sidak correction for independent tests", "expected false discovery proportion", "thousands of simultaneous hypothesis tests", "false discovery rate is bounded by familywise error rate", "adjusted p values for multiple testing", "controlling error rates over a family of tests", "genome wide testing and multiplicity"],
      intro: [
        "When many hypotheses are tested at once, **some will appear significant by chance alone**. Test $20$ true null hypotheses at $\\alpha=.05$ and the chance of at least one false positive is $64\\%$. Genome-wide studies test $10^6$ hypotheses at a time.",
        "Two error rates are in common use. The **familywise error rate** (FWER) is the probability of **at least one** false rejection. The **false discovery rate** (FDR) is the **expected proportion** of rejections that are false. FWER is strict; FDR allows some false discoveries in exchange for much more power.",
        "The standard procedures are **Bonferroni** and **Holm** (FWER) and **Benjamini-Hochberg** (FDR). They differ in how they use the sorted $p$-values.",
      ],
      key: [
        "**Unadjusted:** $m$ true nulls tested at $\\alpha$ give $\\text{FWER}=1-(1-\\alpha)^m$.",
        "**Bonferroni:** reject if $p_i\\leq\\frac\\alpha m$. Controls FWER at $\\alpha$ with no assumptions.",
        "**Holm:** sort $p_{(1)}\\leq\\dots\\leq p_{(m)}$; reject $p_{(i)}$ while $p_{(i)}\\leq\\frac{\\alpha}{m-i+1}$, stopping at the first failure. Uniformly more powerful than Bonferroni, same FWER control.",
        "**Benjamini-Hochberg (BH):** find the largest $i$ with $p_{(i)}\\leq\\frac{i}{m}q$ and reject $p_{(1)},\\dots,p_{(i)}$. Controls $\\text{FDR}\\leq\\frac{m_0}{m}q$ for independent tests.",
        "**FDR:** $\\text{FDR}=E\\left[\\frac{V}{\\max(R,1)}\\right]$, with $V$ false rejections among $R$ rejections. Always $\\text{FDR}\\leq\\text{FWER}$.",
      ],
      theory: [
        "**The problem.** Each test at level $\\alpha$ has a small false-positive chance, but they add up. Reporting only the significant tests out of many (the \"winner's curse\") gives results that are largely noise.",
        "**FWER versus FDR.** FWER control is appropriate when even a single false claim is costly (a confirmatory clinical trial). In exploratory work with thousands of tests, FDR control is more useful: it says what fraction of the claimed discoveries to expect to be false.",
        "**Step-down and step-up.** Holm starts from the smallest $p$-value and gets more lenient thresholds as it goes, stopping at the first failure. BH starts from the largest and works down, which allows it to reject more.",
        "**Adjusted $p$-values.** Each procedure can be expressed as adjusted $p$-values: Bonferroni's are $\\min(1,mp_i)$. A hypothesis is rejected if its adjusted $p$-value is at most the target error rate.",
      ],
      proofs: [
        "**Unadjusted FWER.** For $m$ independent true nulls each tested at $\\alpha$, $P(\\text{no false rejection})=(1-\\alpha)^m$, so $\\text{FWER}=1-(1-\\alpha)^m$. For $m=20$: $1-.95^{20}=.64$; for $m=100$: $.994$.",
        "**Bonferroni controls FWER.** Let $A_i$ be the event that true null $i$ is rejected at level $\\frac\\alpha m$. By the union bound, $P(\\bigcup_{i\\in H_0}A_i)\\leq\\sum_{i\\in H_0}\\frac\\alpha m=\\frac{m_0}{m}\\alpha\\leq\\alpha$, whatever the dependence.",
        "**Sidak's correction.** For independent tests, the per-test level $\\alpha'$ with $(1-\\alpha')^m=1-\\alpha$ gives FWER exactly $\\alpha$: $\\alpha'=1-(1-\\alpha)^{1/m}$. For $m=20$, $\\alpha=.05$: $\\alpha'=.002561$, slightly above Bonferroni's $.0025$.",
        "**Holm controls FWER.** Let $j$ be the position, among the sorted $p$-values, of the smallest $p$-value belonging to a true null. Holm rejects some true null only if it rejects this one, which requires $p_{(j)}\\leq\\frac{\\alpha}{m-j+1}$. All the hypotheses ahead of position $j$ are false nulls, so $j-1\\leq m-m_0$, giving $m-j+1\\geq m_0$ and a threshold of at most $\\frac\\alpha{m_0}$. So the event requires some true-null $p$-value to be at most $\\frac{\\alpha}{m_0}$, and by the union bound over the $m_0$ true nulls its probability is at most $m_0\\cdot\\frac\\alpha{m_0}=\\alpha$.",
        "**FDR $\\leq$ FWER, with equality under the global null.** The false discovery proportion is $\\frac{V}{\\max(R,1)}\\leq\\mathbb 1\\{V>0\\}$ because the ratio is at most $1$ and is $0$ when $V=0$. Taking expectations, $\\text{FDR}\\leq P(V>0)=\\text{FWER}$. If **all** hypotheses are true, every rejection is false, $V=R$, and the proportion is $1$ whenever $R>0$, so $\\text{FDR}=P(R>0)=\\text{FWER}$.",
        "**Expected false positives.** At per-test level $\\alpha$, the expected number of false rejections is $E[V]=m_0\\alpha$, by linearity. With $m_0=900$ true nulls and $\\alpha=.05$, $E[V]=45$ however few real effects there are. The Benjamini-Hochberg guarantee $\\text{FDR}\\leq\\frac{m_0}{m}q$ for independent tests follows from a more intricate conditioning argument (Benjamini and Hochberg, 1995).",
      ],
      example: [
        "**Ten $p$-values** sorted: $.001,.004,.012,.016,.020,.080,.15,.30,.60,.90$, with $m=10$ and $q=\\alpha=.05$.",
        "**Bonferroni** (threshold $.005$): rejects the first two. **Holm** (thresholds $.005,.0056,.0063,\\dots$): rejects the first two, stopping at $.012>.0063$.",
        "**BH** (thresholds $\\frac i{10}(.05)=.005,.010,.015,.020,.025,.030,\\dots$): $.001\\leq.005$, $.004\\leq.010$, $.012\\leq.015$, $.016\\leq.020$ and $.020\\leq.025$ all pass, while $.080>.030$ fails. The largest passing index is $5$, so **BH rejects five** hypotheses, against two for Bonferroni and Holm.",
        "**A screening study.** Of $1000$ tests, $100$ have real effects (power $.8$ at $\\alpha=.05$). Without correction: $45$ false positives and $80$ true ones, so $36\\%$ of discoveries are false. With BH at $q=.05$ the expected false discovery proportion is at most $\\frac{900}{1000}(.05)=4.5\\%$. With Bonferroni ($\\alpha=.00005$) false positives drop to $.045$, but if power falls to $.30$, only $30$ real effects are found.",
      ],
      mistakes: [
        "Reporting only the **significant tests** from a larger family without adjusting.",
        "Confusing **FDR** (a proportion among discoveries) with **FWER** (probability of any error) or with the **per-test** error rate.",
        "Using **BH** when the confirmatory aim needs **FWER** control.",
        "Defining the **family** after seeing which tests are significant.",
        "Applying procedures that assume **independence** to strongly dependent tests without a robust variant.",
      ],
      formulas: [
        "$\\text{FWER}=1-(1-\\alpha)^m$ (independent true nulls); Bonferroni $\\frac\\alpha m$; Sidak $1-(1-\\alpha)^{1/m}$",
        "Holm: reject $p_{(i)}\\leq\\frac{\\alpha}{m-i+1}$ in order, stop at the first failure",
        "BH: largest $i$ with $p_{(i)}\\leq\\frac imq$; $\\text{FDR}\\leq\\frac{m_0}{m}q$",
        "$\\text{FDR}=E\\left[\\frac{V}{\\max(R,1)}\\right]\\leq\\text{FWER}=P(V>0)$",
      ],
      deep: {
        intro: [
          "**Dependence.** BH controls FDR under independence and under positive regression dependence. For arbitrary dependence, the **Benjamini-Yekutieli** procedure divides $q$ by $\\sum_{i=1}^m\\frac1i$, at a cost in power.",
          "**Local FDR.** The **local false discovery rate** is the posterior probability that a specific hypothesis is null given its test statistic, computed from a two-groups model, and is useful for deciding about individual hypotheses.",
          "**$q$-values.** The $q$-value of a hypothesis is the smallest FDR at which it would be called significant: the FDR analogue of the $p$-value.",
        ],
        key: [
          "**Benjamini-Yekutieli:** BH with $q$ divided by $\\sum\\frac1i$.",
          "**Local FDR:** posterior null probability for one hypothesis.",
          "**$q$-value:** the smallest FDR at which a result is declared.",
        ],
        example: [
          "**BY factor.** For $m=1000$, $\\sum\\frac1i\\approx7.5$, so the effective $q$ is $\\frac{.05}{7.5}=.0067$.",
          "**Local FDR.** A test statistic of $z=3$ may have a local FDR of $.10$: a $10\\%$ chance it is a null.",
          "**$q$-value.** If a hypothesis has $q=.03$, it is significant at any FDR level of $.03$ or larger.",
        ],
        mistakes: [
          "Using BH under strong negative dependence without checking.",
          "Interpreting the FDR as the probability a given discovery is false (that is the local FDR).",
          "Confusing the $q$-value with the $p$-value.",
        ],
        formulas: [
          "BY: threshold $\\frac{i}{m\\sum_{j\\leq m}1/j}q$",
          "local FDR $=\\frac{\\pi_0f_0(z)}{f(z)}$",
          "$q$-value $=$ smallest FDR level at which the hypothesis is rejected",
        ],
      },
      quiz: [
        mc("Basics", "The familywise error rate is the probability of", "at least one false rejection", ["exactly one false rejection", "no rejections", "a type II error"], "Over the whole family."),
        mc("Basics", "The false discovery rate is the expected", "proportion of rejections that are false", ["number of tests", "power", "$p$-value"], "$E[V/\\max(R,1)]$."),
        mc("Key ideas", "Bonferroni rejects a hypothesis when", "$p_i\\leq\\frac\\alpha m$", ["$p_i\\leq\\alpha m$", "$p_i\\geq\\frac\\alpha m$", "$p_i=\\alpha$"], "Divide the level by the number of tests."),
        mc("Key ideas", "The BH procedure finds the largest $i$ with", "$p_{(i)}\\leq\\frac{i}{m}q$", ["$p_{(i)}\\geq q$", "$p_{(i)}\\leq\\frac qm$", "$i\\leq q$"], "A step-up rule."),
        mc("Worked examples", "$20$ true nulls tested at $.05$ give a chance of at least one false positive of", "$64\\%$", ["$5\\%$", "$20\\%$", "$95\\%$"], "$1-.95^{20}$."),
        mc("Worked examples", "In the ten-$p$-value example, BH rejects", "$5$ hypotheses", ["$1$", "$2$", "$10$"], "$.020\\leq.025$ is the last to pass."),
        mc("Worked examples", "There, Bonferroni and Holm reject", "$2$ hypotheses", ["$5$", "$0$", "$10$"], "Thresholds near $.005$.", true),
        mc("Theory and proofs", "Bonferroni's FWER control follows from", "the union bound", ["independence of tests", "normality", "the CLT"], "It holds under any dependence."),
        mc("Theory and proofs", "The relationship between the two error rates is", "$\\text{FDR}\\leq\\text{FWER}$", ["$\\text{FDR}\\geq\\text{FWER}$", "they are unrelated", "$\\text{FDR}=\\text{FWER}$ always"], "$\\frac V{\\max(R,1)}\\leq\\mathbb1\\{V>0\\}$."),
        mc("Theory and proofs", "If all hypotheses are true, the FDR equals", "the FWER", ["$0$", "$1$", "$\\frac{1}{m}$"], "$V=R$, so the proportion is $1$ when $R>0$.", true),
        mc("Common mistakes", "Reporting only the significant tests out of many, without adjusting, leads to", "many false discoveries", ["more power", "exact error control", "smaller $p$-values"], "The winner's curse."),
        mc("Common mistakes", "A confirmatory trial where a single false claim is costly needs", "FWER control", ["no control", "only FDR control", "a larger $\\alpha$"], "Strict control."),
        mc("Common mistakes", "An FDR of $5\\%$ means", "about $5\\%$ of the discoveries are expected to be false", ["each discovery has a $5\\%$ chance of being right", "$5\\%$ of nulls are rejected", "$p<.05$"], "A proportion among discoveries.", true),
        mc("Quick reference", "Sidak's per-test level for $m$ independent tests is", "$1-(1-\\alpha)^{1/m}$", ["$\\alpha/m$ exactly", "$\\alpha^m$", "$1-\\alpha$"], "Slightly above Bonferroni."),
        mc("Quick reference", "Bonferroni adjusted $p$-values are", "$\\min(1,mp_i)$", ["$p_i/m$", "$p_i+m$", "$p_i^m$"], "Compare with $\\alpha$."),
      ],
    },
    {
      id: "permutation-tests-exchangeability",
      subject: "Statistics",
      stage: "Graduate",
      title: "Permutation Tests: Exact Inference from Exchangeability",
      review: GRAD_NOTE,
      keywords: ["permutation test exchangeability under the null", "exact p value by enumerating permutations", "monte carlo permutation test p value", "randomization test for two groups", "sign flipping test for paired data", "fishers exact test as a permutation test", "number of permutations binomial coefficient", "permutation test versus t test assumptions", "resampling labels without replacement", "permutation distribution of a test statistic"],
      intro: [
        "A **permutation test** builds its null distribution from the data themselves. If the null hypothesis says the group labels do not matter (the data are **exchangeable**), then every way of reassigning the labels is equally likely, and the test statistic can be recomputed for each one.",
        "The $p$-value is the proportion of relabelings whose statistic is at least as extreme as the observed one. Because it is derived from the assignment mechanism, it is **exact** (valid at any sample size), and it requires **no distributional assumptions** such as normality.",
        "When there are too many relabelings to list, a random sample of them (a **Monte Carlo permutation test**) gives a valid $p$-value with a small simulation error.",
      ],
      key: [
        "**Procedure:** pick a statistic $T$ (for example a difference of means); recompute it for every relabeling; $p=\\frac{\\#\\{T^*\\geq T_{\\text{obs}}\\}}{N}$.",
        "**Number of relabelings:** $\\binom{n}{n_1}$ for two groups; $2^n$ sign flips for paired data.",
        "**Monte Carlo version:** with $B$ random relabelings, $p=\\frac{1+\\#\\{T^*\\geq T_{\\text{obs}}\\}}{B+1}$, which is still valid.",
        "**Validity:** under exchangeability, $P(p\\leq\\alpha)\\leq\\alpha$ exactly.",
        "**Fisher's exact test** is the permutation test for a $2\\times2$ table.",
      ],
      theory: [
        "**What the null means.** The null being tested is that the treatment label carries no information, so the observed outcomes would have been the same under any assignment. This is a sharp statement about the **assignment mechanism**, not about means or normal distributions.",
        "**Choice of statistic.** Any statistic can be used: the difference of means, of medians, a rank sum or a correlation. The validity is the same, but power depends on the choice. Using ranks gives the Wilcoxon and Mann-Whitney tests.",
        "**Strengths and limits.** The test is exact, assumption-light and flexible. But it tests exchangeability, not just equal means: if the groups differ in spread, a difference-of-means permutation test can reject even when the means are equal. And the smallest attainable $p$-value is $\\frac1N$.",
        "**Relation to the bootstrap.** Both resample, but a permutation test resamples **without replacement** (relabeling the observed values) to build a null distribution, while the bootstrap resamples **with replacement** to approximate the sampling distribution of an estimate.",
      ],
      proofs: [
        "**Equally likely relabelings.** If the labels are assigned at random (or are exchangeable under $H_0$), each of the $N=\\binom{n}{n_1}$ assignments has probability $\\frac1N$, and under $H_0$ the outcomes do not depend on the assignment. So the values $T^*_1,\\dots,T^*_N$ obtained by relabeling are $N$ equally likely values of the statistic, one of which is the observed $T_{\\text{obs}}$.",
        "**The $p$-value is valid.** The permutation $p$-value is the fraction of the $N$ values that are $\\geq T_{\\text{obs}}$. Since $T_{\\text{obs}}$ is equally likely to be any of them, it is among the top $k$ with probability $\\frac kN$; the $p$-value is at most $\\alpha$ only if $T_{\\text{obs}}$ is among the top $\\lfloor\\alpha N\\rfloor$ values, which has probability at most $\\alpha$. So $P(p\\leq\\alpha)\\leq\\alpha$ exactly.",
        "**Monte Carlo $p$-values are valid.** Draw $B$ random relabelings. Under $H_0$ the observed statistic and the $B$ simulated ones are exchangeable, so the rank of $T_{\\text{obs}}$ among all $B+1$ is uniform. Hence $p=\\frac{1+b}{B+1}$, where $b$ counts the simulated values $\\geq T_{\\text{obs}}$, satisfies $P(p\\leq\\alpha)\\leq\\alpha$. The \"$+1$\" counts the observed value itself and keeps $p$ from being $0$.",
        "**Simulation error.** If the exact $p$-value is $p$, the Monte Carlo estimate based on $B$ draws has standard error $\\sqrt{\\frac{p(1-p)}{B}}$. For $p=.05$ and $B=1000$ this is $.0069$; for $B=10^5$, $.0007$.",
        "**Sign flipping for paired data.** Under $H_0$ (symmetry about $0$) each difference $d_i$ is as likely to be $+|d_i|$ as $-|d_i|$, so each of the $2^n$ sign patterns is equally likely. The statistic $\\sum d_i$ is recomputed under each. With $n=6$ the smallest possible one-sided $p$-value is $\\frac1{64}=.0156$.",
        "**Fisher's exact test.** Fix the margins of a $2\\times2$ table: row totals $r_1,r_2$ and column total $c_1$. Under independence every arrangement of the $c_1$ \"successes\" among the $N$ units is equally likely, so the top-left count $a$ is **hypergeometric**: $P(a)=\\frac{\\binom{r_1}{a}\\binom{r_2}{c_1-a}}{\\binom{N}{c_1}}$, and the $p$-value sums these probabilities over tables as extreme as observed.",
      ],
      example: [
        "**Two groups.** $A=12,15,18$ (mean $15$) and $B=8,10,11,13$ (mean $10.5$): observed difference $4.5$. There are $\\binom73=35$ ways to choose which three of the seven values form group $A$. Only $2$ of them give a mean difference $\\geq4.5$ (the observed split and one with a difference of $5.08$), so the one-sided $p=\\frac{2}{35}=.057$. Counting $|\\text{difference}|\\geq4.5$ finds $3$ relabelings (adding the mirror $-4.83$), so the two-sided $p=\\frac{3}{35}=.086$.",
        "The pooled $t$ test on the same data gives $t=2.37$ with $5$ degrees of freedom and a two-sided $p\\approx.064$: similar, but the permutation test needed no normality assumption.",
        "**Paired data.** Differences $3,5,-1,4,2,6$ have sum $19$. Of the $64$ sign patterns, exactly $2$ give a sum $\\geq19$ (all positive, sum $21$, and the observed one), so the one-sided $p=\\frac{2}{64}=.031$ and the two-sided $p=\\frac4{64}=.0625$.",
        "**Too many permutations.** With two groups of $10$ there are $\\binom{20}{10}=184{,}756$ relabelings. A Monte Carlo test with $B=10{,}000$ is accurate to about $\\pm.002$ for $p\\approx.05$.",
      ],
      mistakes: [
        "Permuting when the null does **not** imply exchangeability (for example, **unequal spreads** or dependent observations).",
        "Forgetting the **$+1$** in the Monte Carlo $p$-value, which can then be $0$.",
        "Treating the permutation test as a test of **means only**.",
        "Permuting **individual observations** when the design randomized whole **clusters**.",
        "Using too **few** Monte Carlo draws, so the $p$-value's own error is not negligible.",
      ],
      formulas: [
        "$p=\\frac{\\#\\{T^*\\geq T_{\\text{obs}}\\}}{N}$; $N=\\binom{n}{n_1}$ (two groups), $2^n$ (sign flips)",
        "Monte Carlo: $p=\\frac{1+b}{B+1}$; standard error $\\sqrt{\\frac{p(1-p)}{B}}$",
        "Fisher: $P(a)=\\frac{\\binom{r_1}{a}\\binom{r_2}{c_1-a}}{\\binom{N}{c_1}}$",
      ],
      deep: {
        intro: [
          "**Permutation tests in regression.** For a regression coefficient, permuting the response breaks all relationships, which tests the global null. For a single coefficient with other predictors, one permutes **residuals** from the reduced model (Freedman-Lane), which is only approximately valid.",
          "**Studentizing.** Using the studentized statistic $\\frac{\\bar x_1-\\bar x_2}{\\text{se}}$ makes a permutation test valid asymptotically even when the group variances differ, repairing the main weakness above.",
          "**Confidence intervals.** Inverting the test over a grid of shift values $\\delta$ (testing $H_0$ that the groups differ by $\\delta$) gives a confidence interval for the shift, valid under a constant-shift model.",
        ],
        key: [
          "**Freedman-Lane:** permute residuals from the reduced model.",
          "**Studentized permutation test:** robust to unequal variances.",
          "**Inversion:** collect the shifts $\\delta$ not rejected.",
        ],
        example: [
          "**Studentizing.** Dividing the difference by its estimated standard error before permuting protects against unequal spreads.",
          "**Inversion.** Subtract $\\delta$ from group $A$, rerun the test, and keep the $\\delta$ with $p>.05$.",
          "**Regression.** Test the correlation of $x$ and $y$ by shuffling $y$ many times.",
        ],
        mistakes: [
          "Permuting raw responses to test one coefficient among many.",
          "Ignoring that the interval's validity relies on a shift model.",
          "Using the unstudentized statistic with very different group variances.",
        ],
        formulas: [
          "studentized: $T=\\frac{\\bar x_1-\\bar x_2}{\\sqrt{s_1^2/n_1+s_2^2/n_2}}$",
          "interval: $\\{\\delta:p(\\delta)>\\alpha\\}$",
          "global null permutation: shuffle $y$",
        ],
      },
      quiz: [
        mc("Basics", "A permutation test builds its null distribution by", "relabeling the observed data", ["assuming normality", "using a table only", "adding noise"], "Under exchangeability all relabelings are equally likely."),
        mc("Basics", "Permutation tests are valid at any sample size because", "they are exact under the null", ["they use large samples", "they assume normality", "they ignore the data"], "No asymptotics are needed."),
        mc("Key ideas", "With two groups of sizes $n_1$ and $n_2$ the number of relabelings is", "$\\binom{n_1+n_2}{n_1}$", ["$n_1n_2$", "$2^{n_1}$", "$n_1+n_2$"], "Choose which values form group 1."),
        mc("Key ideas", "A Monte Carlo permutation $p$-value is", "$\\frac{1+b}{B+1}$", ["$\\frac bB$", "$\\frac1B$", "$b$"], "The observed value counts as one."),
        mc("Worked examples", "For $A=12,15,18$ and $B=8,10,11,13$ there are", "$35$ relabelings", ["$7$", "$12$", "$128$"], "$\\binom73$."),
        mc("Worked examples", "There the one-sided permutation $p$-value is", "$\\frac2{35}\\approx.057$", ["$.5$", "$.01$", "$\\frac1{35}$"], "Two relabelings are as extreme."),
        mc("Worked examples", "For the paired differences $3,5,-1,4,2,6$ the sign-flip one-sided $p$-value is", "$\\frac{2}{64}=.031$", ["$\\frac1{64}$", "$.5$", "$\\frac{2}{6}$"], "$2^6=64$ sign patterns.", true),
        mc("Theory and proofs", "The permutation $p$-value satisfies", "$P(p\\leq\\alpha)\\leq\\alpha$ exactly", ["$P(p\\leq\\alpha)\\geq\\alpha$", "only approximately", "$P=1$"], "The observed statistic is one of $N$ equally likely values."),
        mc("Theory and proofs", "The \"$+1$\" in the Monte Carlo $p$-value counts", "the observed statistic itself", ["the sample size", "the maximum", "an extra test"], "It keeps $p>0$ and keeps validity."),
        mc("Theory and proofs", "Fisher's exact test uses what distribution for the top-left count?", "hypergeometric", ["normal", "Poisson", "uniform"], "With margins fixed.", true),
        mc("Common mistakes", "A difference-of-means permutation test can reject even with equal means when", "the groups have different spreads", ["the groups are equal", "$n$ is large", "the test is exact"], "It tests exchangeability, not only means."),
        mc("Common mistakes", "A Monte Carlo $p$-value computed as $\\frac bB$ can be", "exactly $0$, which is not valid", ["always $1$", "too large only", "negative"], "Use $\\frac{1+b}{B+1}$."),
        mc("Common mistakes", "If a design randomized whole clusters, you should permute", "cluster labels, not individuals", ["individuals", "nothing", "only the largest cluster"], "Match the assignment mechanism.", true),
        mc("Quick reference", "The smallest possible exact $p$-value is", "$\\frac1N$", ["$0$", "$.05$", "$\\frac12$"], "One relabeling at least as extreme: the observed one."),
        mc("Quick reference", "Permutation tests resample", "without replacement (relabeling)", ["with replacement", "from a normal", "the parameters"], "Unlike the bootstrap."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const twoNormals = (() => {
    const c = chart({ x: [-1, 2], y: [0, 1.9], pad: { l: 20, r: 16, t: 28, b: 44 } });
    const dens = (m) => (x) => 3 * Math.exp(-0.5 * 9 * (x - m) * (x - m)) / Math.sqrt(2 * Math.PI);
    return c.wrap(c.axes({ xlabel: "sample mean x̄ (n = 9, σ = 1)", origin: false, xticks: [[-0.5], [0], [0.548], [1], [1.5]], yticks: [] }) +
      c.curve(dens(0), "fg-a", { from: -1, to: 2 }) + c.curve(dens(1), "fg-b", { from: -1, to: 2 }) + c.line(0.548, 0, 0.548, 1.72, "fg-ink", true) +
      c.text(-0.9, 1.3, "H0: μ = 0", label("fg-ta", "start", 11)) + c.text(1.9, 1.3, "H1: μ = 1", label("fg-tb", "end", 11)) + c.text(0.58, 1.78, "reject if x̄ > 0.548", label("fg-t", "start", 11)) +
      c.text(0.62, 1.6, "size α = .05 (right tail of H0)", label("fg-ta", "start", 10)) + c.text(0.62, 1.47, "power = .912 (right of line, under H1)", label("fg-tb", "start", 10)),
      "Two normal sampling distributions of the sample mean, one centered at zero for the null and one at one for the alternative, with a dashed rejection threshold at 0.548: the tail of the null beyond it is the size, and the area of the alternative beyond it is the power");
  })();
  const powerCurve = (() => {
    const c = chart({ x: [-0.5, 1.5], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "true mean μ", ylabel: "power β(μ)", origin: false, xticks: [[0], [0.5], [1], [1.5]], yticks: [[0.5], [1]] }) +
      c.line(-0.5, 0.05, 1.5, 0.05, "fg-grid", true) + c.curve((m) => Phi(3 * m - 1.645), "fg-a", { from: -0.5, to: 1.5 }) +
      c.point(0, 0.05, "fg-dot", 5) + c.point(0.5, Phi(-0.145), "fg-dot", 5) + c.point(1, Phi(1.355), "fg-dot", 5) +
      c.text(0.1, 0.12, "size .05 at μ = 0", label("fg-t", "start", 10)) + c.text(0.55, 0.38, "power .44 at μ = .5", label("fg-t", "start", 10)) + c.text(0.93, 0.98, "power .91 at μ = 1", label("fg-t", "end", 10)),
      "The power function of the one sided z test with nine observations rising from the size of point zero five at mu equal zero to about point four four at mu point five and point nine one at mu equal one");
  })();
  FIGURES["neyman-pearson-lemma-most-powerful-tests"] = [
    { section: "Key ideas", caption: "The rejection threshold splits the null curve (size) and the alternative curve (power).", svg: twoNormals },
    { section: "Worked examples", caption: "Power rises with the true effect: .05 at the null, .44 at μ = 0.5, .91 at μ = 1.", svg: powerCurve },
  ];

  const loglik = (() => {
    const c = chart({ x: [0.35, 0.8], y: [-9, 0.8], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const l = (p) => 60 * Math.log(p / 0.6) + 40 * Math.log((1 - p) / 0.4);
    return c.wrap(c.axes({ xlabel: "proportion p (60 successes in 100)", ylabel: "log-likelihood relative to its maximum", origin: false, xticks: [[0.4], [0.5], [0.6], [0.7]], yticks: [[-2], [-4], [-6], [-8]] }) +
      c.curve(l, "fg-a", { from: 0.36, to: 0.79 }) + c.line(0.35, -1.92, 0.8, -1.92, "fg-b", true) + c.line(0.5, 0, 0.5, l(0.5), "fg-grid", true) +
      c.point(0.6, 0, "fg-dot", 5) + c.point(0.5, l(0.5), "fg-dot", 5) +
      c.text(0.605, 0.4, "maximum at p-hat = 0.6", label("fg-t", "start", 10)) + c.text(0.355, -1.55, "cutoff −3.84/2 = −1.92", label("fg-tb", "start", 10)) + c.text(0.5, -3.1, "drop at p0 = .5: −2.01, so −2 ln Λ = 4.03 > 3.84", label("fg-t", "start", 10)),
      "A concave log likelihood curve for a binomial proportion with 60 successes in 100 trials, peaking at 0.6, with a dashed horizontal cutoff at minus 1.92 and the value at the null proportion 0.5 slightly below it at minus 2.01, so the null is rejected at the five percent level");
  })();
  const ltStat = (() => {
    const c = chart({ x: [0, 4], y: [0, 9], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "t statistic (n = 10)", ylabel: "−2 ln Λ", origin: false, xticks: [[1], [2], [3], [4]], yticks: [[2], [4], [6], [8]] }) +
      c.curve((t) => 10 * Math.log(1 + (t * t) / 9), "fg-a", { from: 0, to: 4 }) + c.line(0, 3.84, 4, 3.84, "fg-b", true) +
      c.line(2.052, 0, 2.052, 3.84, "fg-grid", true) + c.line(2.262, 0, 2.262, 4.8, "fg-grid", true) + c.point(2.5, 5.27, "fg-dot", 5) +
      c.text(0.1, 4.25, "χ² cutoff 3.84 (reached at |t| = 2.05)", label("fg-tb", "start", 10)) + c.text(2.3, 7.3, "exact t cutoff 2.26", label("fg-t", "start", 10)) + c.text(2.55, 5.6, "t = 2.5: 5.27", label("fg-t", "start", 10)),
      "The likelihood ratio statistic as an increasing function of the t statistic for ten observations, with a dashed cutoff at 3.84 reached at t equal to 2.05, which is below the exact t cutoff of 2.26, showing that the chi square approximation is too liberal in small samples");
  })();
  FIGURES["likelihood-ratio-tests-and-wilks-theorem"] = [
    { section: "Key ideas", caption: "The LRT measures how far the log-likelihood drops when the parameter is forced to its null value.", svg: loglik },
    { section: "Worked examples", caption: "The t test is an LRT; using the chi-square cutoff (|t| = 2.05) is too liberal against the exact 2.26.", svg: ltStat },
  ];

  const fwerCurve = (() => {
    const c = chart({ x: [1, 50], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "number of true null hypotheses tested, m", ylabel: "chance of at least one false positive", origin: false, xticks: [[10], [20], [30], [40], [50]], yticks: [[0.5], [1]] }) +
      c.curve((m) => 1 - Math.pow(0.95, m), "fg-a", { from: 1, to: 50 }) + c.line(1, 0.05, 50, 0.05, "fg-b") + c.point(20, 1 - Math.pow(0.95, 20), "fg-dot", 5) +
      c.text(21, 0.58, "m = 20: 64%", label("fg-t", "start", 11)) + c.text(48, 0.12, "Bonferroni keeps it at 5%", label("fg-tb", "end", 11)) + c.text(48, 1.04, "uncorrected, α = .05 per test", label("fg-ta", "end", 11)),
      "A rising curve of the chance of at least one false positive against the number of true null hypotheses tested at the five percent level, reaching 64 percent at twenty tests, with a flat line at five percent for the Bonferroni correction");
  })();
  const bhPlot = (() => {
    const c = chart({ x: [0, 9], y: [0, 0.1], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const p = [0.001, 0.004, 0.012, 0.016, 0.02, 0.08];
    return c.wrap(c.axes({ xlabel: "rank i of the sorted p-values (first 6 of 10 shown)", ylabel: "p-value", origin: false, xticks: [[1], [2], [3], [4], [5], [6]], yticks: [[0.025], [0.05], [0.075]] }) +
      c.line(0, 0, 9, 0.045, "fg-b") + c.line(0, 0.005, 9, 0.005, "fg-grid", true) +
      p.map((v, i) => c.point(i + 1, v, "fg-dot", 5)).join("") +
      c.text(8.9, 0.088, "p(6) = .080 is above the line: not rejected", label("fg-t", "end", 10)) + c.text(9, 0.056, "BH line: i·q/m", label("fg-tb", "end", 11)) + c.text(0.3, 0.068, "ranks 1 to 5 are on or below the BH line: rejected", label("fg-t", "start", 10)) + c.text(9, 0.0095, "Bonferroni: .005", label("fg-tm", "end", 10)),
      "Sorted p values plotted against their rank with the Benjamini Hochberg line rising from zero: the first five points lie on or below the line and are rejected, while the sixth is above it, and a flat Bonferroni line at point zero zero five would reject only the first two");
  })();
  FIGURES["multiple-testing-fwer-fdr-benjamini-hochberg"] = [
    { section: "Key ideas", caption: "Unadjusted tests accumulate false positives; Bonferroni holds the familywise rate at 5%.", svg: fwerCurve },
    { section: "Worked examples", caption: "Benjamini-Hochberg rejects every p-value up to the last one on or below the sloped line.", svg: bhPlot },
  ];

  const permHist = (() => {
    const bins = [[-4.83, 1], [-4.25, 1], [-3.67, 2], [-3.08, 1], [-2.5, 3], [-1.92, 2], [-1.33, 2], [-0.75, 4], [-0.17, 2], [0.42, 3], [1.0, 3], [1.58, 2], [2.17, 3], [2.75, 1], [3.33, 2], [3.92, 1], [4.5, 1], [5.08, 1]];
    const c = chart({ x: [-6, 6.5], y: [0, 5], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "difference of group means under each relabeling", ylabel: "number of relabelings", origin: false, xticks: [[-4], [0], [4]], yticks: [[1], [2], [3], [4]] }) +
      bins.map(([x, n]) => c.rect(x - 0.25, 0, x + 0.25, n, x >= 4.4 ? "fg-fill-b" : "fg-fill-a")).join("") + c.line(4.5, 0, 4.5, 4.6, "fg-b", true) +
      c.text(4.3, 4.85, "observed 4.5", label("fg-tb", "end", 11)) + c.text(4.3, 4.35, "2 of 35 at least as large: p = .057", label("fg-t", "end", 10)) + c.text(-5.8, 4.6, "all 35 ways of splitting the 7 values", label("fg-tm", "start", 10)),
      "A histogram of the difference of group means over all 35 relabelings of seven values, centered near zero, with the observed difference of 4.5 in the far right tail where only two relabelings are as large, giving a one sided permutation p value of two over thirty five");
  })();
  const mcError = (() => {
    const c = chart({ x: [2, 5], y: [0, 0.025], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "log10 of the number of random relabelings B", ylabel: "standard error of the Monte Carlo p-value", origin: false, xticks: [[2], [3], [4], [5]], yticks: [[0.01], [0.02]] }) +
      c.curve((x) => Math.sqrt(0.0475 / Math.pow(10, x)), "fg-a", { from: 2, to: 5 }) + c.point(2, 0.0218, "fg-dot", 5) + c.point(3, 0.00689, "fg-dot", 5) + c.point(4, 0.00218, "fg-dot", 5) + c.point(5, 0.00069, "fg-dot", 5) +
      c.text(2.1, 0.0232, "B = 100: .022", label("fg-t", "start", 10)) + c.text(3.1, 0.0105, "B = 1,000: .0069", label("fg-t", "start", 10)) + c.text(4.1, 0.0055, "B = 10,000: .0022", label("fg-t", "start", 10)) + c.text(4.9, 0.0018, "B = 100,000: .0007", label("fg-t", "end", 10)),
      "The Monte Carlo standard error of a permutation p value near point zero five falls with the number of random relabelings, from point zero two two at one hundred to point zero zero zero seven at one hundred thousand");
  })();
  FIGURES["permutation-tests-exchangeability"] = [
    { section: "Key ideas", caption: "The permutation distribution: the observed difference sits in the extreme right tail.", svg: permHist },
    { section: "Worked examples", caption: "A Monte Carlo permutation p-value's own error shrinks with the number of relabelings.", svg: mcError },
  ];
})();
