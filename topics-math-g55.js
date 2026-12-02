// Built-in topics (Mathematics, graduate, Mathematical statistics, part 3): unbiased estimation, UMVUE, Basu and U-statistics.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "unbiased-estimation-umvue-constructions-lehmann-scheffe-uniqueness-basu-theorem-ancillarity-and-u-statistics",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Unbiased Estimation: UMVUE Constructions, Lehmann-Scheffe Uniqueness, Basu's Theorem, Ancillarity and U-statistics",
      keywords: ["umvue", "rao blackwell theorem and lehmann scheffe theorem", "umvue of a poisson probability", "umvue for uniform zero theta maximum", "basu theorem and ancillary statistic", "u statistic and hoeffding decomposition", "unbiased estimator that does not exist", "absurd unbiased estimator of negative sign", "unbiased estimation of a binomial polynomial in p", "rao blackwellization of a crude estimator", "uniqueness of the umvue", "unbiased estimator of sigma squared versus mle mean squared error", "completeness of a statistic in an exponential family", "unbiasedness versus mean squared error tradeoff", "uniformly minimum variance unbiased estimator by solving for an unbiased function"],
      intro: [
        "An estimator $\\hat\\theta$ is **unbiased** if $E_\\theta\\hat\\theta=\\theta$ for every $\\theta$. Among unbiased estimators one would like the one with the smallest variance at every $\\theta$: the **uniformly minimum variance unbiased estimator** (UMVUE). The **Rao-Blackwell theorem** says conditioning an unbiased estimator on a sufficient statistic never increases the variance, and the **Lehmann-Scheffe theorem** says that if the sufficient statistic is also **complete**, the conditioned estimator is the unique UMVUE.",
        "In practice the UMVUE is found by two routes: **solve** $E_\\theta g(T)=\\tau(\\theta)$ for a function of a complete sufficient statistic $T$, or **Rao-Blackwellize** a crude unbiased estimator. Basu's theorem links completeness to independence from ancillary statistics, and U-statistics give unbiased estimators of functionals that do not depend on a parametric model. Unbiasedness is not an unqualified virtue: the UMVUE may fail to exist, may be absurd, and may have larger mean squared error than a biased estimator.",
        "This guide proves Rao-Blackwell and Lehmann-Scheffe, derives the UMVUE for the Poisson probability, the Bernoulli square and the uniform endpoint, proves Basu's theorem on the normal sample, defines U-statistics and shows by examples when unbiasedness is a poor goal.",
      ],
      key: [
        "**Rao-Blackwell.** If $\\delta$ is unbiased for $\\tau(\\theta)$ and $T$ is sufficient, then $\\delta^*=E[\\delta\\mid T]$ is a statistic, is unbiased and satisfies $\\operatorname{Var}_\\theta\\delta^*\\le\\operatorname{Var}_\\theta\\delta$, strictly unless $\\delta$ is already a function of $T$ (for strictly convex loss). Example: $X_1$ for $p$ in Bernoulli data has variance $p(1-p)$; conditioning on $\\sum X_i$ gives $\\bar X$ with variance $\\frac{p(1-p)}n$.",
        "**Completeness and Lehmann-Scheffe.** $T$ is **complete** if $E_\\theta g(T)=0$ for all $\\theta$ implies $g(T)=0$ a.s. If $T$ is complete and sufficient and $g(T)$ is unbiased for $\\tau(\\theta)$ then $g(T)$ is the **unique** UMVUE. Full-rank exponential families have complete sufficient statistics.",
        "**Poisson probability.** For $X_i\\sim\\mathrm{Poisson}(\\lambda)$, $T=\\sum X_i\\sim\\mathrm{Poisson}(n\\lambda)$ is complete and sufficient. The UMVUE of $e^{-\\lambda}$ is $\\big(\\frac{n-1}n\\big)^T$. For $n=5$, $T=7$: $0.8^7=0.2097$, versus the plug-in $e^{-\\bar x}=e^{-1.4}=0.2466$ and the fraction of zeros (here $0.2$) as a crude unbiased estimator.",
        "**Bernoulli square.** For $X_i\\sim\\mathrm{Bernoulli}(p)$ and $T=\\sum X_i$, $\\frac{T(T-1)}{n(n-1)}$ is the UMVUE of $p^2$ (since $E[T(T-1)]=n(n-1)p^2$). For $n=10$, $T=4$: $\\frac{12}{90}=0.133$, compared with the biased plug-in $0.4^2=0.16$.",
        "**Uniform endpoint.** For $X_i\\sim U(0,\\theta)$ the maximum $M=X_{(n)}$ is complete and sufficient and $\\frac{n+1}nM$ is the UMVUE of $\\theta$, with variance $\\frac{\\theta^2}{n(n+2)}$ against $\\frac{\\theta^2}{3n}$ for the method-of-moments $2\\bar X$. For $n=4$, $M=7.5$: $\\hat\\theta=9.375$, and the variance is $\\frac{\\theta^2}{24}$ versus $\\frac{\\theta^2}{12}$.",
        "**Basu's theorem.** If $T$ is complete and sufficient and $A$ is ancillary (its distribution does not depend on $\\theta$), then $T$ and $A$ are independent. Application: for $N(\\mu,\\sigma^2)$ data with known $\\sigma$, $\\bar X$ is complete sufficient and $S^2$ is ancillary for $\\mu$, so $\\bar X\\perp S^2$; it also gives the independence of $\\bar X$ and $S^2$ in the full normal model.",
        "**U-statistics.** For a symmetric kernel $h(x_1,\\dots,x_m)$ with $Eh=\\theta$, $U_n=\\binom nm^{-1}\\sum h(X_{i_1},\\dots,X_{i_m})$ is unbiased and is the UMVUE in the nonparametric model of all distributions. The sample variance is a U-statistic with kernel $\\frac{(x-y)^2}2$; Gini's mean difference uses $|x-y|$; the Wilcoxon and Kendall statistics are U-statistics.",
        "**Nonexistence and absurdity.** For $\\mathrm{Bin}(n,p)$ only polynomials in $p$ of degree $\\le n$ have unbiased estimators, so none exists for $\\frac1p$ or $\\log p$. For $X\\sim\\mathrm{Poisson}(\\lambda)$ the unique unbiased estimator of $e^{-2\\lambda}$ is $(-1)^X$, which takes the values $\\pm1$ although the parameter lies in $(0,1)$.",
        "**Unbiasedness versus MSE.** For $N(\\mu,\\sigma^2)$ data the UMVUE of $\\sigma^2$ is $S^2=\\frac1{n-1}\\sum(X_i-\\bar X)^2$ with $\\mathrm{MSE}=\\frac{2\\sigma^4}{n-1}$, but the biased MLE $\\frac{n-1}nS^2$ has $\\mathrm{MSE}=\\frac{(2n-1)\\sigma^4}{n^2}$, which is smaller: $n=10$: $0.190\\sigma^4$ versus $0.222\\sigma^4$.",
      ],
      theory: [
        "**Proof of Rao-Blackwell.** The conditional distribution of $X$ given $T$ does not depend on $\\theta$, so $\\delta^*=E[\\delta\\mid T]$ is computable from the data. By the tower property $E\\delta^*=E\\delta=\\tau$. The law of total variance gives $\\operatorname{Var}\\delta=\\operatorname{Var}(E[\\delta\\mid T])+E[\\operatorname{Var}(\\delta\\mid T)]\\ge\\operatorname{Var}\\delta^*$, with equality iff $\\operatorname{Var}(\\delta\\mid T)=0$ a.s. For convex loss the same follows from conditional Jensen.",
        "**Proof of Lehmann-Scheffe.** If $g_1(T)$ and $g_2(T)$ are both unbiased for $\\tau$, then $E_\\theta[g_1(T)-g_2(T)]=0$ for all $\\theta$, and completeness forces $g_1=g_2$ a.s., so there is only one unbiased function of $T$. Any unbiased $\\delta$ has $E[\\delta\\mid T]$ unbiased and a function of $T$, hence equal to that unique $g(T)$, with variance at most that of $\\delta$ by Rao-Blackwell. So $g(T)$ is the UMVUE, and unique.",
        "**Completeness in exponential families.** If $T$ has density $c(\\theta)h(t)e^{\\eta(\\theta)\\cdot t}$ and the natural parameter space contains an open set, then $E_\\theta g(T)=\\int g(t)h(t)e^{\\eta\\cdot t}dt=0$ says that the Laplace (or generating function) transform of $gh$ vanishes on an open set, so $gh=0$ by uniqueness of the transform: completeness. For the curved family $N(\\theta,\\theta^2)$ the natural parameter lives on a curve, the sufficient statistic $(\\bar X,S^2)$ is not complete and the UMVUE need not be a function of it alone.",
        "**Proof of Basu's theorem.** For any event $B$ in the ancillary $\\sigma$-field, $p_B=P(A\\in B)$ is constant in $\\theta$. Since $T$ is sufficient, $\\psi(T)=P(A\\in B\\mid T)$ does not depend on $\\theta$, and $E_\\theta[\\psi(T)-p_B]=0$ for all $\\theta$. Completeness gives $\\psi(T)=p_B$ a.s., i.e. $P(A\\in B\\mid T)=P(A\\in B)$: $A$ and $T$ are independent.",
        "**U-statistics: variance and projection.** If $\\zeta_1=\\operatorname{Var}(h_1(X))$ with $h_1(x)=E[h(x,X_2,\\dots,X_m)]$ then $\\operatorname{Var}U_n=\\frac{m^2\\zeta_1}n+O(n^{-2})$ and, when $\\zeta_1>0$, $\\sqrt n(U_n-\\theta)\\Rightarrow N(0,m^2\\zeta_1)$ (Hoeffding). The leading term comes from the projection $\\frac mn\\sum(h_1(X_i)-\\theta)$ (the **Hajek projection**); if $\\zeta_1=0$ (degenerate case) the limit is a weighted sum of $\\chi^2$ variables at rate $n^{-1}$.",
        "**When no unbiased estimator exists.** If $E_\\theta\\delta=\\tau(\\theta)$ for a finite sample space then $\\tau$ is a polynomial in the probabilities, which excludes functions like $\\frac1p$ (unbounded near $0$) for the binomial. In general the set of estimable parameters is those $\\tau$ in the range of the linear map $\\delta\\mapsto E_\\theta\\delta$; this is also why the UMVUE can be badly behaved at the edge of the parameter space.",
      ],
      proofs: [
        "**Poisson UMVUE of $e^{-\\lambda}$.** The crude estimator $\\delta=\\mathbf 1\\{X_1=0\\}$ is unbiased: $E\\delta=e^{-\\lambda}$. Rao-Blackwellize on $T=\\sum X_i$: $P(X_1=0\\mid T=t)=\\big(\\frac{n-1}n\\big)^t$ because given $T=t$ the vector is $\\mathrm{Multinomial}(t;\\frac1n,\\dots,\\frac1n)$ and $P(X_1=0)=(1-\\frac1n)^t$ ✓. Directly: $E\\big(1-\\frac1n\\big)^T=\\exp\\big(n\\lambda((1-\\frac1n)-1)\\big)=e^{-\\lambda}$ using the Poisson generating function ✓. By Lehmann-Scheffe it is the UMVUE. For $n=5$, $t=7$: $0.8^7=0.2097$ (crude: $\\mathbf 1\\{X_1=0\\}$ with $X_1=2$ gives $0$; plug-in $0.2466$).",
        "**Bernoulli $p^2$.** $E[T(T-1)]=n(n-1)p^2$ since $T(T-1)$ counts ordered pairs of successes: $E=\\sum_{i\\ne j}E[X_iX_j]=n(n-1)p^2$ ✓. So $\\frac{T(T-1)}{n(n-1)}$ is unbiased and a function of the complete sufficient $T$, hence UMVUE. For $n=10$, $T=4$: $\\frac{4\\cdot3}{90}=0.1333$, below the plug-in $(0.4)^2=0.16$: the plug-in $\\bar X^2$ is biased upward by $\\frac{p(1-p)}n=0.024$ at $p=0.4$.",
        "**Uniform maximum.** $M=X_{(n)}$ has density $\\frac{nm^{n-1}}{\\theta^n}$ on $(0,\\theta)$, so $EM=\\frac n{n+1}\\theta$ and $E\\frac{n+1}nM=\\theta$ ✓; $EM^2=\\frac n{n+2}\\theta^2$ gives $\\operatorname{Var}M=\\theta^2\\big(\\frac n{n+2}-\\frac{n^2}{(n+1)^2}\\big)=\\frac{n\\theta^2}{(n+1)^2(n+2)}$ and $\\operatorname{Var}\\frac{n+1}nM=\\frac{\\theta^2}{n(n+2)}$ ✓. For $n=4$: $\\frac{\\theta^2}{24}$ against $\\operatorname{Var}(2\\bar X)=\\frac{4\\theta^2}{12n}=\\frac{\\theta^2}{12}$: the UMVUE halves the variance. Completeness: $E_\\theta g(M)=\\frac n{\\theta^n}\\int_0^\\theta g(m)m^{n-1}dm=0$ for all $\\theta$ implies $g=0$ (differentiate in $\\theta$).",
        "**The estimator $(-1)^X$.** For $X\\sim\\mathrm{Poisson}(\\lambda)$: $E(-1)^X=\\sum(-1)^k\\frac{e^{-\\lambda}\\lambda^k}{k!}=e^{-\\lambda}e^{-\\lambda}=e^{-2\\lambda}$ ✓. $X$ is complete and sufficient, so $(-1)^X$ is the UMVUE of $e^{-2\\lambda}\\in(0,1)$, yet it equals $-1$ whenever $X$ is odd: for $\\lambda=1$ the estimate is $-1$ with probability $\\frac{1-e^{-2}}2=0.43$. Unbiasedness here forces nonsense; any sensible estimator (e.g. $e^{-2X}$ or $e^{-2\\bar X}$) is biased but sensible.",
        "**MSE of $\\sigma^2$ estimators.** For $c\\,\\sum(X_i-\\bar X)^2$ with $\\sum(X_i-\\bar X)^2\\sim\\sigma^2\\chi^2_{n-1}$, $\\mathrm{MSE}=\\sigma^4[(c(n-1)-1)^2+2c^2(n-1)]$. At $c=\\frac1{n-1}$ (UMVUE): $\\frac{2\\sigma^4}{n-1}=0.222\\sigma^4$ for $n=10$. At $c=\\frac1n$ (MLE): $\\sigma^4[(\\frac{n-1}n-1)^2+\\frac{2(n-1)}{n^2}]=\\frac{(2n-1)\\sigma^4}{n^2}=0.190\\sigma^4$ ✓. The minimizer $c=\\frac1{n+1}$ gives $\\frac{2\\sigma^4}{n+1}=0.182\\sigma^4$: shrinking beyond unbiasedness lowers the MSE by $18\\%$.",
        "**Basu applied.** For $N(\\mu,1)$ data, $\\bar X$ is complete sufficient; $S^2=\\frac1{n-1}\\sum(X_i-\\bar X)^2$ has the same distribution for every $\\mu$ (it is a function of $X_i-\\mu$, which are $N(0,1)$), so it is ancillary; Basu gives $\\bar X\\perp S^2$ ✓. The same argument shows $\\bar X$ and the residual vector $(X_i-\\bar X)$ are independent. Counterexample to the converse: independence of $T$ and $A$ does not imply $A$ is ancillary, and if $T$ is not complete (e.g. $N(\\theta,\\theta^2)$) ancillary statistics can be dependent on $T$.",
      ],
      example: [
        "**Quality control and surveys.** Horvitz-Thompson estimators and the survey sample mean are unbiased by design; the UMVUE of a variance (the $n-1$ divisor) is standard output of statistical software; the unbiased estimator of $p^2$ appears in estimating the probability that two randomly chosen items are both defective.",
        "**Nonparametric statistics.** U-statistics give the Wilcoxon-Mann-Whitney test, Kendall's tau, Gini's mean difference, the distance covariance and unbiased estimators of kernel quantities such as the maximum mean discrepancy (MMD) used in two-sample tests.",
        "**Reliability and ecology.** Capture-recapture, species richness estimators and the Poisson probability of zero counts (the probability a species is unseen) use the UMVUE $\\big(\\frac{n-1}n\\big)^T$; the German tank problem estimates the maximum $N$ with the UMVUE $\\frac{n+1}nM-1$ built from the sample maximum.",
      ],
      mistakes: [
        "Believing unbiased means best: the biased MLE $\\frac{n-1}nS^2$ and the shrunk $\\frac1{n+1}\\sum(X_i-\\bar X)^2$ have smaller MSE than the UMVUE $S^2$.",
        "Applying Lehmann-Scheffe without completeness: sufficiency alone gives an improvement (Rao-Blackwell) but not uniqueness or optimality; the curved family $N(\\theta,\\theta^2)$ has a sufficient, non-complete $(\\bar X,S^2)$.",
        "Assuming an unbiased estimator always exists or is sensible: none exists for $\\frac1p$ in the binomial, and $(-1)^X$ for $e^{-2\\lambda}$ is unbiased yet takes the value $-1$.",
        "Using Basu's theorem when $T$ is only sufficient or $A$ is not ancillary: both completeness and ancillarity are needed.",
        "Taking the plug-in estimator of a nonlinear function as unbiased: $E g(\\bar X)\\ne g(E\\bar X)$ in general (Jensen), e.g. $\\bar X^2$ overestimates $p^2$ by $\\frac{p(1-p)}n$.",
      ],
      formulas: [
        "$E\\delta^*=E\\delta$, $\\operatorname{Var}\\delta=\\operatorname{Var}E[\\delta\\mid T]+E\\operatorname{Var}(\\delta\\mid T)$; complete $T$ and unbiased $g(T)$ $\\Rightarrow$ $g(T)$ is the unique UMVUE",
        "Poisson: $\\big(\\frac{n-1}n\\big)^T$ for $e^{-\\lambda}$; Bernoulli: $\\frac{T(T-1)}{n(n-1)}$ for $p^2$; uniform: $\\frac{n+1}nX_{(n)}$ for $\\theta$ with variance $\\frac{\\theta^2}{n(n+2)}$",
        "Basu: $T$ complete sufficient, $A$ ancillary $\\Rightarrow T\\perp A$; U-statistic $U_n=\\binom nm^{-1}\\sum h$, $\\operatorname{Var}U_n\\approx\\frac{m^2\\zeta_1}n$",
        "MSE of $c\\sum(X_i-\\bar X)^2$ for $\\sigma^2$: $\\sigma^4[(c(n-1)-1)^2+2c^2(n-1)]$; minimized at $c=\\frac1{n+1}$",
      ],
      deep: {
        intro: [
          "**Locally best unbiased estimators and the information bound.** When no UMVUE exists one asks for a **locally minimum variance unbiased estimator** at a fixed $\\theta_0$. The Cramer-Rao bound $\\operatorname{Var}\\hat\\theta\\ge\\frac{\\tau'(\\theta)^2}{I(\\theta)}$ is attained iff the score is linear in the estimator, which happens exactly in exponential families for the mean parameter; the Bhattacharyya bounds use higher derivatives of the likelihood and give sharper (nonattainable) limits when the Cramer-Rao bound is not achieved.",
          "**Bias correction, jackknife and semiparametric efficiency.** Where the UMVUE is unavailable one corrects bias approximately: the jackknife $\\hat\\theta_J=n\\hat\\theta-\\frac{n-1}n\\sum\\hat\\theta_{(-i)}$ removes the $O(\\frac1n)$ bias term; in semiparametric models the efficient influence function plays the role of the UMVUE score and U-statistics achieve the semiparametric information bound in the nonparametric model (the sample mean and the empirical CDF are efficient).",
        ],
        key: [
          "**Cramer-Rao attainment.** Equality iff $\\hat\\theta-\\theta\\propto$ score, i.e. exponential family mean-value parameter.",
          "**Jackknife.** $\\hat\\theta_J=n\\hat\\theta-\\frac{n-1}n\\sum\\hat\\theta_{(-i)}$ removes the $\\frac1n$ term of the bias.",
          "**Efficiency of U-statistics.** In the nonparametric model the U-statistic attains the efficient variance $m^2\\zeta_1/n$.",
        ],
        example: [
          "**Jackknife of $\\bar X^2$.** For $\\hat\\theta=\\bar X^2$ (bias $\\frac{\\sigma^2}n$ for $\\mu^2$) the jackknife gives exactly $\\bar X^2-\\frac{S^2}n$, which is the UMVUE of $\\mu^2$ in the normal model.",
          "**Variance of the sample variance as a U-statistic.** With kernel $h=\\frac{(x-y)^2}2$, $m=2$ and $h_1(x)=\\frac{(x-\\mu)^2+\\sigma^2}2$: $\\zeta_1=\\frac{\\operatorname{Var}((X-\\mu)^2)}4=\\frac{\\mu_4-\\sigma^4}4$, so $\\operatorname{Var}S^2\\approx\\frac{4\\zeta_1}n=\\frac{\\mu_4-\\sigma^4}n=\\frac{2\\sigma^4}n$ for the normal ✓.",
          "**German tank.** Serial numbers of $n=4$ captured tanks have maximum $M=250$: the UMVUE of the total is $\\frac{n+1}nM-1=\\frac54\\cdot250-1=311.5$ (discrete uniform on $1,\\dots,N$).",
        ],
        mistakes: [
          "Using the Cramer-Rao bound when the support depends on $\\theta$ (uniform): regularity fails and the UMVUE variance $\\frac{\\theta^2}{n(n+2)}$ is of order $\\frac1{n^2}$, below the naive bound.",
          "Applying the jackknife to non-smooth statistics (the median, the maximum): the jackknife variance estimator is inconsistent there.",
          "Ignoring that the U-statistic variance formula needs $\\zeta_1>0$; degenerate kernels have a different limit and a faster rate.",
        ],
        formulas: [
          "$\\operatorname{Var}\\hat\\theta\\ge\\frac{\\tau'(\\theta)^2}{I(\\theta)}$ (equality iff score $\\propto\\hat\\theta-\\theta$); jackknife $\\hat\\theta_J=n\\hat\\theta-\\frac{n-1}n\\sum\\hat\\theta_{(-i)}$",
          "$\\operatorname{Var}S^2\\approx\\frac{\\mu_4-\\sigma^4}n$; discrete uniform UMVUE $\\frac{n+1}nM-1$",
          "$\\sqrt n(U_n-\\theta)\\Rightarrow N(0,m^2\\zeta_1)$, $\\zeta_1=\\operatorname{Var}h_1(X)$",
        ],
      },
      quiz: [
        mc("Basics", "An estimator is unbiased if", "$E_\\theta\\hat\\theta=\\theta$ for every $\\theta$", ["its variance is zero", "it equals the MLE", "it is a constant"], "No systematic error."),
        mc("Basics", "The Rao-Blackwell theorem says conditioning an unbiased estimator on a sufficient statistic", "never increases the variance", ["increases the bias", "makes it biased", "makes it constant"], "Law of total variance."),
        mc("Key ideas", "For Poisson data the UMVUE of $e^{-\\lambda}$ is", "$\\big(\\frac{n-1}n\\big)^T$", ["$e^{-\\bar X}$", "$\\bar X$", "$e^{-T}$"], "Conditioning $\\mathbf 1\\{X_1=0\\}$ on $T$."),
        mc("Key ideas", "The UMVUE of $\\theta$ for $U(0,\\theta)$ data is", "$\\frac{n+1}nX_{(n)}$", ["$X_{(n)}$", "$2\\bar X$", "$\\frac n{n+1}X_{(n)}$"], "Corrects the bias of the maximum."),
        mc("Worked examples", "For $n=10$ Bernoulli trials with $4$ successes the UMVUE of $p^2$ is", "$\\frac{12}{90}=0.133$", ["$0.16$", "$0.4$", "$0.04$"], "$T(T-1)/(n(n-1))$."),
        mc("Worked examples", "For $n=10$ normal observations the MLE of $\\sigma^2$ has", "smaller MSE than the unbiased $S^2$ ($0.190\\sigma^4$ versus $0.222\\sigma^4$)", ["larger MSE", "the same MSE", "infinite MSE"], "Bias-variance tradeoff."),
        mc("Worked examples", "For $X\\sim\\mathrm{Poisson}(\\lambda)$ the unique unbiased estimator of $e^{-2\\lambda}$ is", "$(-1)^X$, which can equal $-1$", ["$e^{-2X}$", "$2^{-X}$", "$X/2$"], "Unbiased but absurd."),
        mc("Theory and proofs", "Lehmann-Scheffe requires the sufficient statistic to be", "complete", ["unbiased", "ancillary", "a constant"], "Completeness gives uniqueness."),
        mc("Theory and proofs", "Basu's theorem states a complete sufficient statistic is independent of", "every ancillary statistic", ["every statistic", "the MLE only", "no statistic"], "Via $P(A\\in B\\mid T)$."),
        mc("Theory and proofs", "A U-statistic with kernel $h$ is unbiased for", "$Eh(X_1,\\dots,X_m)$", ["$h(EX)$", "$\\operatorname{Var}h$", "$0$"], "Averages the kernel over subsets."),
        mc("Common mistakes", "Unbiased estimators", "may fail to exist or be absurd, and need not minimize MSE", ["always exist", "always minimize MSE", "are always the MLE"], "$1/p$ has none."),
        mc("Common mistakes", "Using the plug-in $\\bar X^2$ for $p^2$ gives", "a biased (upward) estimate by $\\frac{p(1-p)}n$", ["an unbiased estimate", "an estimate always $\\ge1$", "zero"], "Jensen."),
        mc("Common mistakes", "For the curved family $N(\\theta,\\theta^2)$ the sufficient statistic $(\\bar X,S^2)$ is", "not complete, so Lehmann-Scheffe does not apply", ["complete", "ancillary", "unbiased"], "Two statistics, one parameter.", true),
        mc("Quick reference", "The sample variance is a U-statistic with kernel", "$\\frac{(x-y)^2}2$", ["$x-y$", "$xy$", "$|x-y|$"], "Order $m=2$."),
        mc("Quick reference", "In the German tank problem the UMVUE of $N$ from $n$ serial numbers with maximum $M$ is", "$\\frac{n+1}nM-1$", ["$M$", "$2\\bar X$", "$M+1$"], "Discrete uniform."),
      ],
    },
  );

  // ---- Figures: Rao-Blackwell variance drop; MSE of c * (sum of squares) as a function of the divisor. ----
  const rb = (() => {
    let inner = text(240, 14, "Rao-Blackwell for Bernoulli(p): condition X1 on the sum", label("fg-ta", "middle", 11));
    const ox = 60; const oy = 140; const bw = 60;
    inner += line(ox - 8, oy, ox + 8 * bw, oy, "fg-axis");
    const bars = [["X1 alone", 1], ["mean, n = 4", 0.25], ["mean, n = 10", 0.1]];
    bars.forEach((b, i) => { const h = b[1] * 96; const x = ox + i * 2.3 * bw; inner += rect(x, oy - h, bw, h, i === 0 ? "fg-fill-b" : "fg-fill-a") + text(x + bw / 2, oy + 14, b[0], label("fg-tm", "middle", 10)) + text(x + bw / 2, oy - h - 6, String(b[1]) + " p(1-p)", label("fg-ta", "middle", 10)); });
    inner += text(300, 56, "variance of an unbiased estimator", label("fg-t", "start", 10)) + text(300, 72, "falls from p(1-p) to p(1-p)/n", label("fg-tb", "start", 10)) + text(300, 88, "Rao-Blackwell: E[X1 | sum] = mean", label("fg-tc", "start", 10));
    return FG.svg(inner, "Three bars comparing the variance of an unbiased estimator of a Bernoulli probability, the first observation alone with variance p times one minus p, and the sample mean with n equal to four and ten with variance divided by four and by ten", { w: 480, h: 176 });
  })();
  const mse = (() => {
    let inner = text(240, 14, "MSE of c * sum of squares for sigma^2, n = 10 (units sigma^4)", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 140; const sx = 380; const sy = 330;
    inner += line(ox, oy, ox + sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    const f = (c) => ((9 * c - 1) ** 2 + 2 * c * c * 9);
    const cx = (c) => ox + ((c - 0.06) / 0.08) * sx;
    let d = ""; for (let k = 0; k <= 40; k += 1) { const c = 0.06 + (0.08 * k) / 40; d += `${k === 0 ? "M" : "L"}${FG.n(cx(c))},${FG.n(oy - (f(c) - 0.15) * sy * 1.3)} `; }
    inner += path(d, "fg-a");
    [[1 / 9, "UMVUE c = 1/9", 0.2222, "fg-fill-b"], [1 / 10, "MLE c = 1/10", 0.19, "fg-fill-c"], [1 / 11, "c = 1/11", 0.1818, "fg-fill-a"]].forEach((q) => { inner += circle(cx(q[0]), oy - (q[2] - 0.15) * sy * 1.3, 4, q[3]); });
    inner += text(ox + 8, 46, "UMVUE (unbiased): 0.222", label("fg-tb", "start", 10)) + text(ox + 8, 60, "MLE c = 1/10: 0.190", label("fg-tc", "start", 10)) + text(ox + 8, 74, "best c = 1/11: 0.182", label("fg-ta", "start", 10));
    inner += text(ox, oy + 14, "c = 0.06", label("fg-tm", "start", 10)) + text(ox + sx, oy + 14, "c = 0.14", label("fg-tm", "end", 10));
    return FG.svg(inner, "A U-shaped curve of the mean squared error of a scaled sum of squares as the multiplier c varies, with three marked points at one ninth for the unbiased estimator with the highest error, one tenth for the maximum likelihood estimator and one eleventh at the lowest error", { w: 480, h: 176 });
  })();
  FIGURES["unbiased-estimation-umvue-constructions-lehmann-scheffe-uniqueness-basu-theorem-ancillarity-and-u-statistics"] = [
    { section: "Key ideas", caption: "Conditioning on the sufficient statistic divides the variance by n.", svg: rb },
    { section: "Worked examples", caption: "The unbiased estimator of the variance is not the one with the smallest MSE.", svg: mse },
  ];
})();
