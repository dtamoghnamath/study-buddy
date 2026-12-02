// Built-in topics (Statistics, graduate, batch 1: theory of estimation): sufficiency and Rao-Blackwell,
// exponential families, asymptotic theory, minimax estimation.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";

  TOPICS.push(
    {
      id: "sufficiency-rao-blackwell-lehmann-scheffe",
      subject: "Statistics",
      stage: "Graduate",
      title: "Sufficiency, Rao-Blackwell and Lehmann-Scheffe",
      review: GRAD_NOTE,
      keywords: ["sufficient statistic and the factorization theorem", "rao blackwell improvement of an estimator", "lehmann scheffe theorem and complete sufficient statistics", "conditioning on a sufficient statistic reduces variance", "umvue from a complete sufficient statistic", "sufficiency of the sample mean for a normal mean", "sufficient statistic for the uniform maximum", "law of total variance in estimation", "minimal sufficiency and data reduction", "completeness of a statistic"],
      intro: [
        "A statistic $S(X)$ is **sufficient** for $\\theta$ if, once $S$ is known, the rest of the data carry no further information about $\\theta$: the conditional distribution of $X$ given $S$ does not depend on $\\theta$. Sufficiency is a principle of **data reduction**: summarize the data without losing information about the parameter.",
        "The **Rao-Blackwell theorem** says that any estimator can be improved (its variance cannot increase) by averaging it over the data that share the same value of a sufficient statistic: $E[T\\mid S]$. The **Lehmann-Scheffe theorem** adds that if $S$ is also **complete**, the improved unbiased estimator is the unique minimum variance unbiased estimator (UMVUE).",
        "Together they give a recipe for the best unbiased estimator: find a complete sufficient statistic, and take the unbiased function of it.",
      ],
      key: [
        "**Factorization theorem:** $S$ is sufficient iff the density factors as $f(x;\\theta)=g(S(x);\\theta)\\,h(x)$, with $h$ free of $\\theta$.",
        "**Rao-Blackwell:** if $T$ is an estimator and $S$ is sufficient, then $T^*=E[T\\mid S]$ is a statistic, has the same bias as $T$, and $\\text{MSE}(T^*)\\leq\\text{MSE}(T)$ for convex loss.",
        "**Complete:** $S$ is complete if $E_\\theta[u(S)]=0$ for all $\\theta$ implies $u(S)=0$ almost surely.",
        "**Lehmann-Scheffe:** an unbiased estimator that is a function of a complete sufficient statistic is the (unique) UMVUE.",
        "**Examples:** $\\sum X_i$ for Bernoulli and Poisson; $\\bar X$ for a normal mean; the maximum $X_{(n)}$ for uniform$(0,\\theta)$.",
      ],
      theory: [
        "**What sufficiency means.** If $S$ is sufficient, any procedure based on $X$ can be matched by one based on $S$ alone (by simulating $X$ from its known conditional distribution given $S$). So no information about $\\theta$ is lost by working with $S$.",
        "**Why Rao-Blackwellize.** An estimator $T$ may depend on features of the data that are irrelevant to $\\theta$. Averaging over them (conditioning on $S$) removes that noise while preserving unbiasedness.",
        "**Why completeness matters.** Rao-Blackwell gives an improvement, but not necessarily the best. If $S$ is complete, only one unbiased function of $S$ exists, so there is nothing more to improve: it is the UMVUE.",
        "**Beyond the exponential family.** Complete sufficient statistics exist for regular exponential families. For non-regular cases such as uniform$(0,\\theta)$, the maximum is complete and sufficient and the UMVUE is $\\frac{n+1}{n}X_{(n)}$.",
      ],
      proofs: [
        "**Factorization theorem (discrete case).** If $f(x;\\theta)=g(S(x);\\theta)h(x)$, then $P(X=x\\mid S=s)=\\frac{g(s;\\theta)h(x)}{\\sum_{x':S(x')=s}g(s;\\theta)h(x')}=\\frac{h(x)}{\\sum_{x':S(x')=s}h(x')}$, free of $\\theta$, so $S$ is sufficient. Conversely if $S$ is sufficient, $f(x;\\theta)=P(S=s;\\theta)\\cdot P(X=x\\mid S=s)$ factors with $h(x)=P(X=x\\mid S=s)$.",
        "**Normal mean.** For $X_i\\sim N(\\mu,\\sigma^2)$ with $\\sigma$ known, $\\sum(x_i-\\mu)^2=\\sum(x_i-\\bar x)^2+n(\\bar x-\\mu)^2$, so $f(x;\\mu)=(2\\pi\\sigma^2)^{-n/2}e^{-\\frac{n(\\bar x-\\mu)^2}{2\\sigma^2}}\\cdot e^{-\\frac{\\sum(x_i-\\bar x)^2}{2\\sigma^2}}$: a function of $\\bar x$ and $\\mu$ times a function of $x$ alone. By factorization, $\\bar X$ is sufficient.",
        "**Rao-Blackwell: unbiasedness is kept.** $T^*=E[T\\mid S]$ is a statistic because $S$ is sufficient (the conditional distribution does not involve $\\theta$). By the tower property, $E[T^*]=E[E(T\\mid S)]=E[T]$.",
        "**Rao-Blackwell: the variance does not increase.** By the law of total variance, $\\text{Var}(T)=\\text{Var}(E[T\\mid S])+E[\\text{Var}(T\\mid S)]\\geq\\text{Var}(T^*)$. For squared error loss, equality holds only if $\\text{Var}(T\\mid S)=0$, that is, if $T$ was already a function of $S$.",
        "**Lehmann-Scheffe uniqueness.** If $\\phi_1(S)$ and $\\phi_2(S)$ are both unbiased for $\\theta$, then $E_\\theta[\\phi_1(S)-\\phi_2(S)]=0$ for all $\\theta$, so completeness forces $\\phi_1=\\phi_2$ almost surely. With Rao-Blackwell, any unbiased $T$ is no better than $E[T\\mid S]$, which equals this unique function; hence it is the UMVUE.",
        "**Uniform$(0,\\theta)$.** The density is $\\theta^{-n}\\mathbb 1\\{x_{(n)}\\leq\\theta\\}$, so by factorization $X_{(n)}$ is sufficient. With $E[X_{(n)}]=\\frac{n\\theta}{n+1}$, the estimator $\\frac{n+1}{n}X_{(n)}$ is unbiased with variance $\\frac{\\theta^2}{n(n+2)}$, and since $X_{(n)}$ is complete, it is the UMVUE. (The unbiased moment estimator $2\\bar X$ has the larger variance $\\frac{\\theta^2}{3n}$.)",
      ],
      example: [
        "**Poisson.** Estimate $\\tau=e^{-\\lambda}=P(X=0)$ from $X_1,\\dots,X_n\\sim\\text{Poisson}(\\lambda)$. The crude unbiased estimator is $T=\\mathbb 1\\{X_1=0\\}$. The statistic $S=\\sum X_i$ is sufficient, and given $S=s$, $X_1\\sim\\text{Binomial}(s,\\frac1n)$, so $E[T\\mid S=s]=P(X_1=0\\mid S=s)=\\left(1-\\frac1n\\right)^s$.",
        "The Rao-Blackwellized estimator is $T^*=\\left(1-\\frac1n\\right)^{S}$. For $n=5$ and $S=3$, $T^*=.8^3=.512$, while $T$ is $0$ or $1$. Since $S$ is complete, $T^*$ is the UMVUE of $e^{-\\lambda}$.",
        "**Variances at $\\lambda=1$, $n=5$.** $\\text{Var}(T)=e^{-1}(1-e^{-1})=.2325$. For $T^*$, $S\\sim\\text{Poisson}(n\\lambda)$ gives $E[a^{2S}]=e^{n\\lambda(a^2-1)}$ with $a=1-\\frac1n$, so $\\text{Var}(T^*)=e^{-2\\lambda}(e^{\\lambda/n}-1)=.1353\\times.2214=.0300$: almost eight times smaller.",
        "**Bernoulli.** $S=\\sum X_i$ is sufficient for $p$ and $\\frac Sn$ is unbiased and a function of $S$; by Lehmann-Scheffe it is the UMVUE of $p$. Starting from the crude estimator $X_1$, conditioning on $S$ gives $E[X_1\\mid S]=\\frac Sn$.",
      ],
      mistakes: [
        "Thinking a sufficient statistic must be **one-dimensional** (the pair $(\\sum x_i,\\sum x_i^2)$ is sufficient for a normal with both parameters unknown).",
        "Conditioning on a statistic that is **not sufficient** (the result depends on $\\theta$ and is not an estimator).",
        "Assuming Rao-Blackwell gives the **best** estimator without completeness.",
        "Forgetting that the UMVUE can be **inadmissible** or beaten by biased estimators in MSE.",
        "Using $h(x)$ that **depends on $\\theta$** in the factorization.",
      ],
      formulas: [
        "factorization: $f(x;\\theta)=g(S(x);\\theta)h(x)$",
        "Rao-Blackwell: $T^*=E[T\\mid S]$; $\\text{Var}(T)=\\text{Var}(T^*)+E[\\text{Var}(T\\mid S)]$",
        "complete: $E_\\theta u(S)=0\\ \\forall\\theta\\Rightarrow u(S)=0$ a.s.",
        "uniform: UMVUE $=\\frac{n+1}{n}X_{(n)}$ with variance $\\frac{\\theta^2}{n(n+2)}$",
      ],
      deep: {
        intro: [
          "**Minimal sufficiency.** A sufficient statistic is **minimal** if it is a function of every other sufficient statistic, achieving the greatest data reduction. It can be found from the likelihood ratio: $S$ is minimal if $\\frac{f(x;\\theta)}{f(y;\\theta)}$ is free of $\\theta$ exactly when $S(x)=S(y)$.",
          "**Basu's theorem.** A complete sufficient statistic is independent of every **ancillary** statistic (one whose distribution does not depend on $\\theta$). This explains, for example, why $\\bar X$ and $S^2$ are independent for normal data.",
          "**Limits of unbiasedness.** The UMVUE may not exist, may be absurd for a given sample, or may be dominated in MSE by a biased estimator; the theorem concerns only the class of unbiased estimators.",
        ],
        key: [
          "**Minimal sufficient:** the coarsest sufficient summary.",
          "**Ancillary:** a statistic whose distribution is free of $\\theta$.",
          "**Basu:** complete sufficient $\\Rightarrow$ independent of ancillary.",
        ],
        example: [
          "**Basu.** For $N(\\mu,\\sigma^2)$ with $\\sigma$ known, $\\bar X$ is complete sufficient and $S^2$ is ancillary for $\\mu$, so they are independent.",
          "**Minimal.** For the normal with both parameters unknown, $(\\sum x_i,\\sum x_i^2)$ is minimal sufficient.",
          "**Poor UMVUE.** For $X\\sim\\text{Poisson}(\\lambda)$ the only unbiased estimator of $e^{-2\\lambda}$ is $(-1)^X$, which takes values $\\pm1$ for a quantity in $(0,1)$.",
        ],
        mistakes: [
          "Applying Basu's theorem without completeness.",
          "Assuming the UMVUE is sensible in every sample.",
          "Confusing ancillary statistics with sufficient ones.",
        ],
        formulas: [
          "minimal: $\\frac{f(x;\\theta)}{f(y;\\theta)}$ free of $\\theta\\iff S(x)=S(y)$",
          "Basu: complete sufficient $S$ $\\perp$ ancillary $A$",
          "only unbiased estimator of $e^{-2\\lambda}$ from one Poisson: $(-1)^X$",
        ],
      },
      quiz: [
        mc("Basics", "A statistic $S$ is sufficient if the conditional distribution of the data given $S$", "does not depend on $\\theta$", ["depends on $\\theta$", "is uniform", "is normal"], "No information is lost by using $S$."),
        mc("Basics", "The factorization theorem writes the density as", "$g(S(x);\\theta)\\,h(x)$", ["$g(x)h(\\theta)$", "$g(\\theta)+h(x)$", "$S(x)/\\theta$"], "With $h$ free of $\\theta$."),
        mc("Key ideas", "Rao-Blackwell improves an estimator $T$ by", "replacing it with $E[T\\mid S]$", ["adding noise", "doubling it", "taking the median"], "Conditioning on a sufficient statistic."),
        mc("Key ideas", "The Lehmann-Scheffe theorem needs the sufficient statistic to be", "complete", ["ancillary", "one-dimensional", "biased"], "Then the unbiased function is unique."),
        mc("Worked examples", "For Poisson data, the UMVUE of $e^{-\\lambda}$ is", "$\\left(1-\\frac1n\\right)^{\\sum X_i}$", ["$e^{-\\bar X}$", "$\\mathbb 1\\{X_1=0\\}$", "$\\bar X$"], "Rao-Blackwellization of the indicator."),
        mc("Worked examples", "With $n=5$ and $\\sum X_i=3$, that estimator equals", "$.512$", ["$.8$", "$0$", "$.6$"], "$.8^3$."),
        mc("Worked examples", "At $\\lambda=1$, $n=5$ the variance falls from $.2325$ to about", "$.030$", ["$.2$", "$.5$", "$.0003$"], "$e^{-2}(e^{.2}-1)$.", true),
        mc("Theory and proofs", "The variance of an estimator is $\\text{Var}(E[T\\mid S])+E[\\text{Var}(T\\mid S)]$ by", "the law of total variance", ["Bayes' theorem", "the CLT", "Jensen's inequality only"], "So conditioning cannot raise variance."),
        mc("Theory and proofs", "$E[E(T\\mid S)]=E[T]$ shows that Rao-Blackwellization", "preserves unbiasedness", ["adds bias", "removes variance entirely", "requires normality"], "The tower property."),
        mc("Theory and proofs", "For uniform$(0,\\theta)$, the UMVUE of $\\theta$ is", "$\\frac{n+1}{n}X_{(n)}$", ["$2\\bar X$", "$X_{(1)}$", "$\\bar X$"], "Complete sufficient maximum, made unbiased.", true),
        mc("Common mistakes", "A sufficient statistic", "may be a vector (more than one number)", ["must be a single number", "must be the mean", "is always unbiased"], "$(\\sum x_i,\\sum x_i^2)$ for the normal."),
        mc("Common mistakes", "Without completeness, Rao-Blackwell gives", "an improvement but not necessarily the best unbiased estimator", ["the UMVUE", "a biased estimator", "an invalid estimator"], "Uniqueness needs completeness."),
        mc("Common mistakes", "The UMVUE is", "best only among unbiased estimators", ["best among all estimators", "always sensible", "always unbiased and biased"], "A biased estimator can have smaller MSE.", true),
        mc("Quick reference", "For Bernoulli data, a sufficient statistic for $p$ is", "$\\sum X_i$", ["$X_1$", "$\\max X_i$", "$\\prod X_i^2$"], "The number of successes."),
        mc("Quick reference", "Basu's theorem says a complete sufficient statistic is independent of", "any ancillary statistic", ["any estimator", "the parameter only", "the sample size"], "E.g. $\\bar X$ and $S^2$ for a normal."),
      ],
    },
    {
      id: "exponential-families-natural-parameter-log-partition",
      subject: "Statistics",
      stage: "Graduate",
      title: "Exponential Families: Natural Parameters and the Log-Partition Function",
      review: GRAD_NOTE,
      keywords: ["exponential family canonical form", "natural parameter and sufficient statistic", "log partition function derivatives give mean and variance", "maximum likelihood in an exponential family moment matching", "fisher information equals the second derivative of the log partition function", "conjugate prior for an exponential family", "uniform is not an exponential family", "poisson and bernoulli as exponential families", "concave log likelihood in the natural parameter", "generalized linear models rest on exponential families"],
      intro: [
        "A family of distributions is an **exponential family** if its density can be written $f(x;\\eta)=h(x)\\exp\\{\\eta\\,T(x)-A(\\eta)\\}$. Here $\\eta$ is the **natural parameter**, $T(x)$ the **sufficient statistic**, $h(x)$ a base measure and $A(\\eta)$ the **log-partition function** that makes the density integrate to $1$.",
        "Most standard distributions belong to this class: Bernoulli, binomial, Poisson, normal (with known variance or with both parameters, in a two-parameter form), exponential, gamma. Their shared structure makes estimation, testing and regression behave uniformly.",
        "The log-partition function $A(\\eta)$ encodes the whole mean-variance structure: its **derivatives** give the mean and variance of $T$.",
      ],
      key: [
        "**Canonical form:** $f(x;\\eta)=h(x)e^{\\eta T(x)-A(\\eta)}$ with $A(\\eta)=\\ln\\int h(x)e^{\\eta T(x)}dx$.",
        "**Moments from $A$:** $E[T]=A'(\\eta)$ and $\\text{Var}(T)=A''(\\eta)$.",
        "**Sufficiency:** for an iid sample, $\\sum T(X_i)$ is a (complete) sufficient statistic.",
        "**Maximum likelihood:** the MLE solves the moment-matching equation $A'(\\hat\\eta)=\\bar T$. The log-likelihood is **concave** in $\\eta$.",
        "**Fisher information:** $I(\\eta)=A''(\\eta)$. **Non-members:** families whose support depends on the parameter, such as uniform$(0,\\theta)$.",
      ],
      theory: [
        "**Why the form is special.** The data interact with the parameter only through $\\eta\\,T(x)$. So everything the data say about $\\eta$ is in $T$, which is why $\\sum T(x_i)$ is sufficient, and the likelihood has a single, concave peak.",
        "**Moment matching.** At the MLE the model's mean of $T$ equals the observed average of $T$. For Poisson this says $\\hat\\lambda=\\bar x$, for Bernoulli $\\hat p=\\bar x$, for the exponential $\\hat\\lambda=\\frac1{\\bar x}$.",
        "**Conjugacy.** In an exponential family, the prior $\\pi(\\eta)\\propto\\exp\\{\\eta\\,a-b\\,A(\\eta)\\}$ is conjugate: after $n$ observations the posterior has the same form with $a\\to a+\\sum T(x_i)$ and $b\\to b+n$. The beta, gamma and normal priors in the standard conjugate pairs arise this way.",
        "**The bridge to regression.** A generalized linear model assumes the response has an exponential family distribution whose natural parameter (or a link of its mean) is linear in the predictors, so logistic and Poisson regression share one fitting algorithm.",
      ],
      proofs: [
        "**$E[T]=A'(\\eta)$.** The normalization $\\int h(x)e^{\\eta T(x)-A(\\eta)}dx=1$ holds for all $\\eta$. Differentiating under the integral, $\\int h(x)e^{\\eta T-A}\\,(T(x)-A'(\\eta))\\,dx=0$, that is $E[T]-A'(\\eta)=0$.",
        "**$\\text{Var}(T)=A''(\\eta)$.** Differentiate $E[T]=\\int T\\,h\\,e^{\\eta T-A}dx=A'(\\eta)$ once more: $\\int T\\,h\\,e^{\\eta T-A}(T-A')\\,dx=A''(\\eta)$, which is $E[T(T-A')]=\\text{Var}(T)=A''(\\eta)$, using $E[T-A']=0$.",
        "**Poisson.** $f(x;\\lambda)=\\frac{1}{x!}\\exp\\{x\\ln\\lambda-\\lambda\\}$, so $\\eta=\\ln\\lambda$, $T=x$, $A(\\eta)=e^\\eta$. Then $A'=e^\\eta=\\lambda=E[X]$ and $A''=e^\\eta=\\lambda=\\text{Var}(X)$, as expected.",
        "**Bernoulli.** $f(x;p)=\\exp\\{x\\ln\\frac{p}{1-p}+\\ln(1-p)\\}$, so $\\eta=\\ln\\frac p{1-p}$ (the log-odds), $A(\\eta)=\\ln(1+e^\\eta)$. Then $A'=\\frac{e^\\eta}{1+e^\\eta}=p$ and $A''=p(1-p)$.",
        "**MLE by moment matching, and concavity.** For $n$ observations, $\\ell(\\eta)=\\eta\\sum T(x_i)-nA(\\eta)+\\text{const}$. Setting $\\ell'=0$ gives $A'(\\hat\\eta)=\\bar T$. Since $\\ell''=-nA''(\\eta)=-n\\text{Var}_\\eta(T)\\leq0$, the log-likelihood is concave and any solution is the global maximum.",
        "**Uniform$(0,\\theta)$ is not an exponential family.** An exponential family density is positive exactly where $h(x)>0$, a set that cannot depend on $\\eta$ (because $e^{\\eta T-A}>0$). But uniform$(0,\\theta)$ is positive exactly on $(0,\\theta)$, so its support changes with the parameter, and regularity results such as the Cramer-Rao bound do not apply to it.",
      ],
      example: [
        "**Normal with known $\\sigma$.** $f(x;\\mu)=\\frac{e^{-x^2/2\\sigma^2}}{\\sqrt{2\\pi\\sigma^2}}\\exp\\left\\{\\frac{\\mu}{\\sigma^2}x-\\frac{\\mu^2}{2\\sigma^2}\\right\\}$, so $\\eta=\\frac\\mu{\\sigma^2}$, $T=x$ and $A(\\eta)=\\frac{\\sigma^2\\eta^2}{2}$. Then $A'=\\sigma^2\\eta=\\mu$ and $A''=\\sigma^2=\\text{Var}(X)$.",
        "**Exponential.** $f(x;\\lambda)=\\lambda e^{-\\lambda x}$ has $\\eta=-\\lambda$, $T=x$, $A(\\eta)=-\\ln(-\\eta)$. Then $A'=-\\frac1\\eta=\\frac1\\lambda=E[X]$ and $A''=\\frac1{\\eta^2}=\\frac1{\\lambda^2}=\\text{Var}(X)$.",
        "**MLE.** For $n=4$ Poisson counts summing to $10$, moment matching gives $e^{\\hat\\eta}=\\bar x=2.5$, so $\\hat\\lambda=2.5$ and $\\hat\\eta=\\ln2.5=0.916$. The Fisher information about $\\eta$ is $nA''=4\\times2.5=10$.",
        "**Conjugacy.** A Poisson likelihood with a gamma$(\\alpha,\\beta)$ prior gives the posterior gamma$(\\alpha+\\sum x_i,\\beta+n)$: with prior gamma$(2,1)$ and the data above, the posterior is gamma$(12,5)$ with mean $2.4$.",
      ],
      mistakes: [
        "Calling a family exponential when the **support depends on the parameter**.",
        "Mixing up the **natural parameter** $\\eta$ with the **mean parameter** (for Poisson, $\\eta=\\ln\\lambda$, not $\\lambda$).",
        "Forgetting the **base measure** $h(x)$ or the normalizer $A(\\eta)$.",
        "Assuming the MLE exists for **every** sample (the observed $\\bar T$ must lie in the interior of the mean range).",
        "Confusing the **exponential distribution** with the **exponential family**.",
      ],
      formulas: [
        "$f(x;\\eta)=h(x)\\exp\\{\\eta T(x)-A(\\eta)\\}$",
        "$E[T]=A'(\\eta)$; $\\text{Var}(T)=A''(\\eta)$; $I(\\eta)=A''(\\eta)$",
        "MLE: $A'(\\hat\\eta)=\\bar T$; $\\ell''(\\eta)=-nA''(\\eta)$",
        "conjugate update: $(a,b)\\to(a+\\sum T(x_i),\\,b+n)$",
      ],
      deep: {
        intro: [
          "**Curved exponential families.** If the natural parameter is a nonlinear function $\\eta(\\theta)$ of a lower-dimensional parameter (for example a normal with $\\sigma=\\mu$), the family is **curved**: still well behaved, but the sufficient statistic is no longer complete.",
          "**Mean-value parametrization.** Because $A'$ is strictly increasing, one can parametrize by the mean $\\mu=A'(\\eta)$. The map $\\eta\\leftrightarrow\\mu$ is the **link** used in generalized linear models; the canonical link makes the score equations $\\sum(y_i-\\mu_i)x_{ij}=0$.",
          "**Maximum entropy.** Among all distributions with a given mean of $T$, the exponential family member has maximal entropy: the exponential family arises as the least-assumptive model matching specified moments.",
        ],
        key: [
          "**Curved family:** $\\eta$ is a nonlinear function of a smaller parameter.",
          "**Canonical link:** the link $g=(A')^{-1}$.",
          "**Maximum entropy:** least informative model with given moments.",
        ],
        example: [
          "**Curved.** $N(\\theta,\\theta^2)$ has a two-dimensional sufficient statistic but only one parameter.",
          "**Canonical link.** For Bernoulli, $(A')^{-1}(p)=\\ln\\frac p{1-p}$, the logit, giving logistic regression.",
          "**Maximum entropy.** With mean and variance fixed, the normal has the largest entropy.",
        ],
        mistakes: [
          "Assuming sufficient statistics from curved families are complete.",
          "Using a non-canonical link and expecting the simplified score equations.",
          "Treating maximum entropy as proof the data are normal.",
        ],
        formulas: [
          "link: $g(\\mu)=(A')^{-1}(\\mu)$",
          "canonical score: $\\sum(y_i-\\mu_i)x_{ij}=0$",
          "entropy of $N(\\mu,\\sigma^2)$: $\\frac12\\ln(2\\pi e\\sigma^2)$",
        ],
      },
      quiz: [
        mc("Basics", "In the canonical form $h(x)\\exp\\{\\eta T(x)-A(\\eta)\\}$, $T(x)$ is the", "sufficient statistic", ["natural parameter", "normalizer", "likelihood"], "$\\sum T(x_i)$ is sufficient."),
        mc("Basics", "The mean of $T$ is", "$A'(\\eta)$", ["$A(\\eta)$", "$\\eta$", "$A''(\\eta)$"], "The first derivative of the log-partition function."),
        mc("Key ideas", "The variance of $T$ is", "$A''(\\eta)$", ["$A'(\\eta)^2$", "$\\eta^2$", "$h(x)$"], "The curvature of $A$."),
        mc("Key ideas", "The log-likelihood in the natural parameter is", "concave", ["convex", "periodic", "constant"], "$\\ell''=-nA''\\leq0$."),
        mc("Worked examples", "For Poisson, the natural parameter is", "$\\ln\\lambda$", ["$\\lambda$", "$e^\\lambda$", "$\\frac1\\lambda$"], "$A(\\eta)=e^\\eta$."),
        mc("Worked examples", "For Bernoulli, the natural parameter is", "the log-odds $\\ln\\frac{p}{1-p}$", ["$p$", "$1-p$", "$\\ln p$"], "$A=\\ln(1+e^\\eta)$."),
        mc("Worked examples", "Poisson counts $n=4$ with sum $10$ give $\\hat\\lambda=$", "$2.5$", ["$10$", "$4$", "$0.4$"], "Moment matching: $\\bar x$.", true),
        mc("Theory and proofs", "$E[T]=A'(\\eta)$ is proved by", "differentiating the normalization identity", ["assuming normality", "Bayes' theorem", "the CLT"], "$\\int f=1$ for all $\\eta$."),
        mc("Theory and proofs", "At the MLE in an exponential family,", "the model mean of $T$ equals the sample average of $T$", ["the variance is zero", "$\\eta=0$", "$T=0$"], "$A'(\\hat\\eta)=\\bar T$."),
        mc("Theory and proofs", "Uniform$(0,\\theta)$ is not an exponential family because", "its support depends on $\\theta$", ["it is continuous", "it has a mean", "it is symmetric"], "The support cannot change with $\\eta$.", true),
        mc("Common mistakes", "For Poisson, the mean parameter is $\\lambda$ but the natural parameter is", "$\\ln\\lambda$", ["$\\lambda$", "$\\lambda^2$", "$\\sqrt\\lambda$"], "Do not confuse them."),
        mc("Common mistakes", "The exponential distribution and the exponential family are", "different things (one is a member of the other)", ["the same", "unrelated", "both discrete"], "Exponential is one of many members."),
        mc("Common mistakes", "The MLE in an exponential family", "may fail to exist for some samples", ["always exists", "is always zero", "is always biased"], "If $\\bar T$ is on the boundary of the mean range.", true),
        mc("Quick reference", "For Poisson, $A''(\\eta)=$", "$\\lambda$", ["$\\ln\\lambda$", "$1$", "$\\lambda^2$"], "Variance equals the mean."),
        mc("Quick reference", "A canonical link in a GLM is", "$(A')^{-1}$, mean to natural parameter", ["the identity always", "the square root", "$A''$"], "The logit for Bernoulli."),
      ],
    },
    {
      id: "asymptotic-theory-mle-delta-method",
      subject: "Statistics",
      stage: "Graduate",
      title: "Asymptotic Theory: Consistency, Normality of the MLE and the Delta Method",
      review: GRAD_NOTE,
      keywords: ["asymptotic normality of the maximum likelihood estimator", "sqrt n consistent asymptotic variance one over fisher information", "delta method for a smooth function of an estimator", "slutsky theorem and the continuous mapping theorem", "variance stabilizing transformation arcsine square root", "wald interval and its transformation invariance", "asymptotic relative efficiency of estimators", "score function has mean zero and variance fisher information", "taylor expansion of the score equation", "large sample confidence intervals on the logit scale"],
      intro: [
        "**Asymptotic theory** describes how estimators behave as the sample size $n\\to\\infty$. It is the foundation of most practical inference, because exact distributions are rarely available.",
        "The main results: an estimator is **consistent** if it converges to the truth; the **maximum likelihood estimator** is asymptotically normal, $\\sqrt n(\\hat\\theta-\\theta)\\to N\\left(0,\\frac{1}{I(\\theta)}\\right)$; and the **delta method** carries this to smooth functions of the estimator.",
        "Together they justify the standard large-sample confidence intervals and tests, and give a way to compare estimators by their asymptotic variances.",
      ],
      key: [
        "**Consistency:** $\\hat\\theta_n\\to\\theta$ in probability. **Asymptotic normality:** $\\sqrt n(\\hat\\theta_n-\\theta)\\xrightarrow{d}N(0,V)$.",
        "**MLE (regular models):** consistent, with $V=\\frac1{I(\\theta)}$, the Cramer-Rao bound, so it is asymptotically efficient.",
        "**Delta method:** if $\\sqrt n(\\hat\\theta-\\theta)\\to N(0,V)$ and $g'(\\theta)\\neq0$, then $\\sqrt n(g(\\hat\\theta)-g(\\theta))\\to N(0,g'(\\theta)^2V)$.",
        "**Slutsky:** if $X_n\\to X$ in distribution and $Y_n\\to c$ in probability, then $X_nY_n\\to cX$ and $X_n+Y_n\\to X+c$. It justifies replacing $\\theta$ by $\\hat\\theta$ in the variance.",
        "**Variance stabilizing transformation:** choose $g$ with $g'(\\theta)^2V(\\theta)$ constant. For Bernoulli, $g(p)=2\\arcsin\\sqrt p$ gives asymptotic variance $\\frac1n$.",
      ],
      theory: [
        "**Where the normal comes from.** The score of the sample is a sum of iid terms with mean $0$ and variance $nI(\\theta)$, so by the CLT it is asymptotically normal. The MLE is, to first order, the score divided by the curvature, hence also asymptotically normal.",
        "**Why the variance is $\\frac1{nI(\\theta)}$.** Dividing a quantity with variance $nI$ by a curvature that converges to $nI$ gives variance $\\frac{nI}{(nI)^2}=\\frac1{nI}$.",
        "**Using it.** Replace $I(\\theta)$ by $I(\\hat\\theta)$ (Slutsky) to get the **Wald interval** $\\hat\\theta\\pm z\\,\\frac{1}{\\sqrt{nI(\\hat\\theta)}}$. Intervals built on a transformed scale (log, logit) and mapped back often have better coverage.",
        "**Comparing estimators.** The **asymptotic relative efficiency** of $\\hat\\theta_1$ to $\\hat\\theta_2$ is $\\frac{V_2}{V_1}$. For normal data the sample median has $V=\\frac{\\pi\\sigma^2}{2}$ against $\\sigma^2$ for the mean, an efficiency of $\\frac2\\pi\\approx.64$.",
      ],
      proofs: [
        "**The score has mean $0$ and variance $I(\\theta)$.** Since $\\int f(x;\\theta)dx=1$, differentiating gives $\\int\\frac{\\partial f}{\\partial\\theta}dx=0$, that is $E[s]=\\int\\frac{\\partial\\ln f}{\\partial\\theta}f\\,dx=0$. Then $I(\\theta)=\\text{Var}(s)=E[s^2]$, and differentiating $E[s]=0$ once more gives $E[s^2]=-E\\left[\\frac{\\partial^2\\ln f}{\\partial\\theta^2}\\right]$.",
        "**Asymptotic normality of the MLE (sketch).** Let $\\ell_n'(\\theta)$ be the score of $n$ observations. A Taylor expansion about the truth gives $0=\\ell_n'(\\hat\\theta)\\approx\\ell_n'(\\theta)+(\\hat\\theta-\\theta)\\ell_n''(\\theta)$, so $\\sqrt n(\\hat\\theta-\\theta)\\approx\\frac{n^{-1/2}\\ell_n'(\\theta)}{-n^{-1}\\ell_n''(\\theta)}$. The numerator tends to $N(0,I)$ by the CLT, and the denominator to $I$ by the law of large numbers, so the ratio tends to $N\\left(0,\\frac{I}{I^2}\\right)=N\\left(0,\\frac1I\\right)$ by Slutsky's theorem.",
        "**The delta method.** By a Taylor expansion, $g(\\hat\\theta)-g(\\theta)=g'(\\theta)(\\hat\\theta-\\theta)+o_p(\\hat\\theta-\\theta)$. Multiplying by $\\sqrt n$ and using $\\sqrt n(\\hat\\theta-\\theta)\\to N(0,V)$, the right side tends to $g'(\\theta)N(0,V)=N(0,g'(\\theta)^2V)$, the remainder vanishing in probability.",
        "**Exponential rate.** The MLE of $\\lambda$ is $\\frac1{\\bar x}$ with $I(\\lambda)=\\frac1{\\lambda^2}$, so $\\text{Var}\\approx\\frac{\\lambda^2}{n}$. Via the delta method from $\\bar x$ (mean $\\frac1\\lambda$, variance $\\frac1{n\\lambda^2}$) and $g(m)=\\frac1m$, $g'(m)^2=\\lambda^4$, we get $\\frac{\\lambda^4}{n\\lambda^2}=\\frac{\\lambda^2}n$: the same.",
        "**Variance stabilization for the Bernoulli.** $\\hat p$ has $V=p(1-p)$. With $g(p)=2\\arcsin\\sqrt p$, $g'(p)=\\frac{1}{\\sqrt{p(1-p)}}$, so $g'(p)^2V=1$ and $\\sqrt n(g(\\hat p)-g(p))\\to N(0,1)$ whatever $p$ is.",
        "**Slutsky justifies the Wald interval.** $\\sqrt{nI(\\theta)}(\\hat\\theta-\\theta)\\to N(0,1)$ and $\\sqrt{\\frac{I(\\hat\\theta)}{I(\\theta)}}\\to1$ in probability (consistency and continuity of $I$), so the product $\\sqrt{nI(\\hat\\theta)}(\\hat\\theta-\\theta)\\to N(0,1)$ as well.",
      ],
      example: [
        "**Wald interval for a proportion.** $\\hat p=.4$ from $n=100$: $\\text{se}=\\sqrt{\\frac{.4\\cdot.6}{100}}=.049$ and the interval is $.4\\pm1.96(.049)=(.304,.496)$.",
        "**Logit scale.** The delta method for $g(p)=\\ln\\frac p{1-p}$ with $g'(p)=\\frac1{p(1-p)}$ gives $\\text{se}(g(\\hat p))=\\frac{1}{\\sqrt{np(1-p)}}=\\frac{1}{\\sqrt{24}}=.204$. The interval for the logit is $-0.405\\pm0.400=(-0.805,-0.005)$, which maps back to $(.309,.499)$: slightly shifted and skewed to the right, always inside $(0,1)$.",
        "**Efficiency.** For $N(\\mu,\\sigma^2)$ data the mean has variance $\\frac{\\sigma^2}n$ and the median $\\frac{\\pi\\sigma^2}{2n}$, so the median with $n=157$ observations is about as precise as the mean with $100$.",
        "**Exponential $n=10$.** The exact distribution of $\\hat\\lambda=\\frac1{\\bar x}$ is skewed to the right, with a mean of $\\frac{10}{9}\\lambda$, while its normal approximation $N\\left(\\lambda,\\frac{\\lambda^2}{10}\\right)$ is symmetric: the approximation improves as $n$ grows.",
      ],
      mistakes: [
        "Using asymptotic results for **small samples** or on the boundary of the parameter space without checking.",
        "Applying the delta method when $g'(\\theta)=0$ (a second-order expansion is needed).",
        "Forgetting that **$\\sqrt n$** is needed: $\\hat\\theta-\\theta$ itself converges to $0$.",
        "Treating the **Wald interval** as exact; it can give limits outside $(0,1)$ for proportions.",
        "Assuming asymptotic normality holds when the **support depends on $\\theta$** (for example the uniform maximum).",
      ],
      formulas: [
        "$\\sqrt n(\\hat\\theta-\\theta)\\to N\\left(0,\\frac1{I(\\theta)}\\right)$; $E[s]=0$, $\\text{Var}(s)=I=-E[\\ell'']$",
        "delta method: $\\sqrt n(g(\\hat\\theta)-g(\\theta))\\to N(0,g'(\\theta)^2V)$",
        "Bernoulli: $g(p)=2\\arcsin\\sqrt p$ has variance $\\frac1n$; logit: $\\text{se}=\\frac1{\\sqrt{np(1-p)}}$",
        "ARE $=\\frac{V_2}{V_1}$; median versus mean (normal) $=\\frac2\\pi$",
      ],
      deep: {
        intro: [
          "**Multivariate versions.** For a vector parameter, $\\sqrt n(\\hat{\\boldsymbol\\theta}-\\boldsymbol\\theta)\\to N(0,I(\\boldsymbol\\theta)^{-1})$ with the Fisher information matrix, and the delta method uses the gradient: variance $\\nabla g^TI^{-1}\\nabla g$.",
          "**The trinity of tests.** The Wald, score and likelihood ratio tests are asymptotically equivalent. Wilks' theorem says $2\\ln\\Lambda\\to\\chi^2_k$ for $k$ restrictions.",
          "**Non-regular cases.** If the support depends on $\\theta$ (uniform maximum), the rate is $n$ rather than $\\sqrt n$ and the limit is not normal: $n(\\theta-X_{(n)})\\to\\text{Exponential}$ with mean $\\theta$.",
        ],
        key: [
          "**Information matrix:** replaces $I(\\theta)$ for several parameters.",
          "**Wilks:** $2\\ln\\Lambda\\to\\chi^2_k$.",
          "**Non-regular:** faster rate, non-normal limit.",
        ],
        example: [
          "**Delta, two parameters.** For $g=\\frac{\\mu_1}{\\mu_2}$ the variance combines both parameters' variances and their covariance.",
          "**Wilks.** Testing one restriction: $2\\ln\\Lambda>3.84$ rejects at $5\\%$.",
          "**Uniform maximum.** $P(n(\\theta-X_{(n)})>t)=\\left(1-\\frac{t}{n\\theta}\\right)^n\\to e^{-t/\\theta}$.",
        ],
        mistakes: [
          "Using the $\\chi^2$ limit when the null value is on the boundary of the parameter space.",
          "Applying regular asymptotics to the uniform maximum.",
          "Ignoring covariances in the multivariate delta method.",
        ],
        formulas: [
          "multivariate delta: variance $\\nabla g^TI(\\boldsymbol\\theta)^{-1}\\nabla g/n$",
          "Wilks: $2\\ln\\Lambda\\to\\chi^2_k$",
          "uniform max: $n(\\theta-X_{(n)})\\to\\text{Exp}(\\text{mean }\\theta)$",
        ],
      },
      quiz: [
        mc("Basics", "The MLE is asymptotically normal with variance", "$\\frac{1}{nI(\\theta)}$", ["$I(\\theta)$", "$\\frac{1}{\\sqrt n}$", "$nI(\\theta)$"], "The Cramer-Rao bound."),
        mc("Basics", "The delta method gives the asymptotic variance of $g(\\hat\\theta)$ as", "$g'(\\theta)^2V$", ["$g(\\theta)V$", "$V/g'(\\theta)$", "$g''(\\theta)V$"], "From a first-order Taylor expansion."),
        mc("Key ideas", "The score has mean", "$0$", ["$1$", "$I(\\theta)$", "$\\theta$"], "Differentiating $\\int f=1$."),
        mc("Key ideas", "Slutsky's theorem lets us", "replace $\\theta$ by $\\hat\\theta$ in the variance", ["ignore the sample size", "assume normality", "avoid consistency"], "Since $\\hat\\theta\\to\\theta$."),
        mc("Worked examples", "For $\\hat p=.4$, $n=100$, the Wald interval is about", "$(.304,.496)$", ["$(.35,.45)$", "$(.2,.6)$", "$(.39,.41)$"], "$.4\\pm1.96(.049)$."),
        mc("Worked examples", "The delta-method standard error of the logit of $\\hat p$ is", "$\\frac1{\\sqrt{np(1-p)}}$", ["$\\sqrt{p(1-p)/n}$", "$\\frac1n$", "$p(1-p)$"], "$g'=\\frac1{p(1-p)}$."),
        mc("Worked examples", "The median is how efficient relative to the mean for normal data?", "about $64\\%$ ($\\frac2\\pi$)", ["$100\\%$", "$200\\%$", "$10\\%$"], "Asymptotic variance $\\frac{\\pi\\sigma^2}2$.", true),
        mc("Theory and proofs", "In the sketch of asymptotic normality, the numerator $n^{-1/2}\\ell_n'(\\theta)$ is handled by", "the central limit theorem", ["the law of large numbers", "Jensen", "Bayes"], "It is a normalized sum of iid scores."),
        mc("Theory and proofs", "The denominator $-n^{-1}\\ell_n''(\\theta)$ converges to", "$I(\\theta)$", ["$0$", "$1$", "$\\theta$"], "By the law of large numbers."),
        mc("Theory and proofs", "$g(p)=2\\arcsin\\sqrt p$ stabilizes the variance of $\\hat p$ to", "$\\frac1n$", ["$p(1-p)/n$", "$\\frac{1}{2n}$", "$0$"], "$g'^2V=1$.", true),
        mc("Common mistakes", "The delta method fails (first order) when", "$g'(\\theta)=0$", ["$n$ is large", "$V$ is known", "$g$ is linear"], "A second-order expansion is needed."),
        mc("Common mistakes", "Regular asymptotic normality does not hold for", "the uniform maximum (support depends on $\\theta$)", ["Bernoulli", "Poisson", "normal"], "Rate $n$, exponential limit."),
        mc("Common mistakes", "A Wald interval for a proportion can", "extend beyond $[0,1]$", ["never fail", "always be exact", "be negative width"], "Use a transformed scale.", true),
        mc("Quick reference", "Asymptotic relative efficiency of $\\hat\\theta_1$ to $\\hat\\theta_2$ is", "$\\frac{V_2}{V_1}$", ["$V_1V_2$", "$V_1-V_2$", "$\\frac{V_1}{V_2}$"], "Smaller variance means more efficient."),
        mc("Quick reference", "Wilks' theorem says $2\\ln\\Lambda$ is asymptotically", "chi-square with $k$ degrees of freedom", ["normal", "uniform", "$t$"], "$k$ restrictions."),
      ],
    },
    {
      id: "minimax-estimation-risk-and-admissibility",
      subject: "Statistics",
      stage: "Graduate",
      title: "Minimax Estimation: Risk, Bayes Estimators and the James-Stein Paradox",
      review: GRAD_NOTE,
      keywords: ["minimax estimator and risk function", "bayes estimator is the posterior mean under squared error", "constant risk bayes estimator is minimax", "minimax estimator for a bernoulli proportion", "admissibility of an estimator", "james stein estimator dominates the sample mean", "bayes risk and maximum risk", "stein paradox in three or more dimensions", "shrinkage estimator and mean squared error risk", "decision theoretic framework for estimation"],
      intro: [
        "**Decision theory** judges an estimator $\\delta(X)$ by its **risk**: the expected loss $R(\\theta,\\delta)=E_\\theta[L(\\theta,\\delta(X))]$, a function of the unknown $\\theta$. For squared error loss, the risk is the mean squared error.",
        "Estimators rarely beat each other everywhere, so we need a rule for comparing risk functions. The **minimax** rule chooses the estimator with the smallest worst-case risk, $\\min_\\delta\\max_\\theta R(\\theta,\\delta)$. The **Bayes** rule averages risk over a prior. An estimator is **admissible** if no other estimator is at least as good everywhere and better somewhere.",
        "The surprising **James-Stein** result: in three or more dimensions the usual estimator of a normal mean vector (the sample itself) is **inadmissible**: shrinking toward a point improves risk everywhere.",
      ],
      key: [
        "**Risk:** $R(\\theta,\\delta)=E_\\theta L(\\theta,\\delta)$; squared error: $R=\\text{Var}_\\theta(\\delta)+\\text{bias}^2$.",
        "**Bayes estimator (squared loss):** the posterior mean $E[\\theta\\mid x]$ minimizes the Bayes risk $r(\\pi,\\delta)=\\int R(\\theta,\\delta)\\pi(\\theta)d\\theta$.",
        "**Minimax and Bayes:** a Bayes estimator with **constant risk** is minimax.",
        "**Bernoulli minimax:** for $S\\sim\\text{Bin}(n,p)$, $\\delta=\\frac{S+\\sqrt n/2}{n+\\sqrt n}$ has constant risk $\\frac{1}{4(1+\\sqrt n)^2}$ and is minimax.",
        "**James-Stein:** for $X\\sim N_d(\\theta,I)$, $d\\geq3$, $\\delta_{JS}=\\left(1-\\frac{d-2}{\\|X\\|^2}\\right)X$ has risk below $d$ (the risk of $X$) for every $\\theta$.",
      ],
      theory: [
        "**Why risk functions are hard to compare.** Without extra structure, one estimator is better for some $\\theta$ and worse for others (for example the constant guess $5$ is perfect at $\\theta=5$). Minimax guards against the worst case; Bayes uses prior beliefs.",
        "**Minimax is conservative.** It optimizes the worst case, which may be an unlikely $\\theta$. Its estimator often shrinks the usual one a little: for a proportion it pulls the estimate toward $\\frac12$, trading bias for lower risk near $p=\\frac12$.",
        "**Admissibility.** An inadmissible estimator can be replaced by a better one, so admissibility is a minimal requirement, but not a guarantee of being good (the constant estimator is admissible).",
        "**The James-Stein idea.** Estimating many means at once, borrowing strength across coordinates, shrinks all estimates toward a common center. The reduction in variance outweighs the added bias in total squared error. The same logic underlies ridge regression and empirical Bayes.",
      ],
      proofs: [
        "**The posterior mean is the Bayes estimator.** The Bayes risk is $r=E\\left[E[(\\theta-\\delta(X))^2\\mid X]\\right]$. For each $x$, $E[(\\theta-a)^2\\mid x]=\\text{Var}(\\theta\\mid x)+(E[\\theta\\mid x]-a)^2$ is minimized by $a=E[\\theta\\mid x]$.",
        "**Constant-risk Bayes implies minimax.** Let $\\delta_\\pi$ be Bayes with constant risk $c$. For any estimator $\\delta'$, $\\max_\\theta R(\\theta,\\delta')\\geq\\int R(\\theta,\\delta')\\pi(\\theta)d\\theta\\geq\\int R(\\theta,\\delta_\\pi)\\pi(\\theta)d\\theta=c=\\max_\\theta R(\\theta,\\delta_\\pi)$, because a maximum is at least an average, and $\\delta_\\pi$ minimizes the average.",
        "**The Bernoulli minimax estimator.** Under the Beta$(a,a)$ prior, the Bayes estimator is the posterior mean $\\frac{S+a}{n+2a}$. Its variance is $\\frac{np(1-p)}{(n+2a)^2}$ and its bias is $\\frac{a(1-2p)}{n+2a}$, so $R=\\frac{np(1-p)+a^2(1-2p)^2}{(n+2a)^2}$. With $a^2=\\frac n4$, the numerator is $np-np^2+\\frac n4-np+np^2=\\frac n4$, free of $p$. So the risk is constant, $\\frac{n}{4(n+2a)^2}=\\frac{1}{4(1+\\sqrt n)^2}$ for $a=\\frac{\\sqrt n}{2}$, and the estimator is minimax.",
        "**The sample proportion is not minimax.** Its risk is $\\frac{p(1-p)}{n}$, with maximum $\\frac1{4n}$ at $p=\\frac12$. This exceeds the minimax risk $\\frac1{4(1+\\sqrt n)^2}$, since $(1+\\sqrt n)^2>n$. But it is better than the minimax estimator for $p$ near $0$ or $1$, where $\\frac{p(1-p)}{n}<\\frac1{4(1+\\sqrt n)^2}$.",
        "**$E[1/\\chi^2_d]=\\frac1{d-2}$.** $E\\left[\\frac1Q\\right]=\\int_0^\\infty x^{-1}\\frac{x^{d/2-1}e^{-x/2}}{2^{d/2}\\Gamma(d/2)}dx=\\frac{2^{d/2-1}\\Gamma(d/2-1)}{2^{d/2}\\Gamma(d/2)}=\\frac{1}{2(d/2-1)}=\\frac{1}{d-2}$ for $d\\geq3$.",
        "**James-Stein at $\\theta=0$.** The risk of $\\delta_{JS}$ is $d-(d-2)^2E\\left[\\frac1{\\|X\\|^2}\\right]$ (a result of Stein's identity). At $\\theta=0$, $\\|X\\|^2\\sim\\chi^2_d$ so $E[\\|X\\|^{-2}]=\\frac1{d-2}$ and the risk is $d-(d-2)=2$, against $d$ for $X$ itself. For $d=10$ that is $2$ instead of $10$. The risk of $\\delta_{JS}$ is below $d$ for every $\\theta$ because $E[\\|X\\|^{-2}]>0$.",
      ],
      example: [
        "**Bernoulli, $n=4$.** The minimax estimator is $\\frac{S+1}{6}$ with constant risk $\\frac{1}{4\\cdot9}=.0278$. The sample proportion $\\frac S4$ has risk $\\frac{p(1-p)}{4}$: $.0625$ at $p=.5$ (much worse) but only $.0225$ at $p=.1$ (better).",
        "**Estimates.** With $S=3$ successes in $n=4$ trials: $\\frac S4=.75$ and the minimax estimate is $\\frac{3+1}{6}=.667$, pulled toward $\\frac12$.",
        "**James-Stein.** With $d=5$ and $\\|X\\|^2=20$, the shrinkage factor is $1-\\frac{3}{20}=.85$: every coordinate is multiplied by $.85$. At $\\theta=0$ the risk is $2$ rather than $5$.",
        "**Baseball.** The classic Efron-Morris example estimates batting averages of $18$ players: shrinking individual early-season averages toward the overall mean predicted the rest of the season better than the individual averages did, for most players.",
      ],
      mistakes: [
        "Treating **minimax** as universally best: it can be too pessimistic about unlikely parameter values.",
        "Thinking the **sample mean** is always admissible: it is not, in $3$ or more dimensions.",
        "Reading James-Stein as saying every **individual** estimate improves (only the total risk does).",
        "Confusing **Bayes risk** (averaged over a prior) with **frequentist risk** (a function of $\\theta$).",
        "Applying James-Stein shrinkage to **one or two** means: it does not help there.",
      ],
      formulas: [
        "$R(\\theta,\\delta)=E_\\theta L$; squared error: $\\text{Var}+\\text{bias}^2$; $r(\\pi,\\delta)=\\int R\\,\\pi\\,d\\theta$",
        "Bernoulli minimax: $\\delta=\\frac{S+\\sqrt n/2}{n+\\sqrt n}$, risk $\\frac1{4(1+\\sqrt n)^2}$",
        "James-Stein: $\\left(1-\\frac{d-2}{\\|X\\|^2}\\right)X$; $R=d-(d-2)^2E\\|X\\|^{-2}$; $E[\\chi_d^{-2}]=\\frac1{d-2}$",
      ],
      deep: {
        intro: [
          "**Least favorable priors.** The minimax risk equals the largest Bayes risk over priors; the prior achieving it is **least favorable**. For the Bernoulli problem it is the Beta$(\\frac{\\sqrt n}2,\\frac{\\sqrt n}2)$ prior.",
          "**Positive-part James-Stein.** Replacing the shrinkage factor by $\\max\\left(0,1-\\frac{d-2}{\\|X\\|^2}\\right)$ avoids sign reversal and has uniformly smaller risk, though it too is inadmissible.",
          "**Empirical Bayes.** James-Stein can be derived as an empirical Bayes estimator: assume the means are drawn from $N(0,\\tau^2)$, estimate the shrinkage from the data, and use the resulting posterior mean.",
        ],
        key: [
          "**Least favorable prior:** the prior that makes the Bayes risk largest.",
          "**Positive part:** $\\max(0,\\cdot)$ of the shrinkage factor.",
          "**Empirical Bayes:** estimate the prior from the data.",
        ],
        example: [
          "**Least favorable.** For $n=4$ it is Beta$(1,1)$, the uniform prior, under which the posterior mean is $\\frac{S+1}{6}$.",
          "**Positive part.** With $d=5$ and $\\|X\\|^2=2$, the factor is $1-\\frac32=-.5$, so the positive part sets the estimate to $0$.",
          "**Empirical Bayes.** The estimated prior variance determines how strongly to shrink.",
        ],
        mistakes: [
          "Assuming James-Stein itself is admissible.",
          "Shrinking toward an arbitrary point without noting the risk gain is greatest near it.",
          "Ignoring that the shrinkage factor can be negative.",
        ],
        formulas: [
          "positive part: $\\left(1-\\frac{d-2}{\\|X\\|^2}\\right)_+X$",
          "minimax risk $=\\sup_\\pi r(\\pi)$ (least favorable prior)",
          "empirical Bayes: $\\hat B=\\frac{d-2}{\\|X\\|^2}$",
        ],
      },
      quiz: [
        mc("Basics", "The risk of an estimator is", "its expected loss, a function of $\\theta$", ["its bias only", "a single number always", "its variance only"], "$R(\\theta,\\delta)=E_\\theta L$."),
        mc("Basics", "A minimax estimator minimizes", "the maximum risk over $\\theta$", ["the average risk", "the bias", "the loss at the truth"], "Worst-case protection."),
        mc("Key ideas", "Under squared error loss the Bayes estimator is", "the posterior mean", ["the posterior mode", "the prior mean", "the median"], "It minimizes posterior expected loss."),
        mc("Key ideas", "A Bayes estimator with constant risk is", "minimax", ["inadmissible", "biased only", "unusable"], "Maximum is at least the average."),
        mc("Worked examples", "For Bernoulli with $n=4$, the minimax estimator is", "$\\frac{S+1}{6}$", ["$\\frac S4$", "$\\frac{S}{6}$", "$\\frac{S+4}{8}$"], "$\\frac{S+\\sqrt n/2}{n+\\sqrt n}$."),
        mc("Worked examples", "Its constant risk is", "$.0278$", ["$.0625$", "$.25$", "$0$"], "$\\frac{1}{4\\cdot9}$."),
        mc("Worked examples", "At $p=.1$, the sample proportion with $n=4$ has risk", "$.0225$, lower than the minimax estimator", ["$.0625$", "$.0278$ exactly", "$.1$"], "$\\frac{.09}{4}$.", true),
        mc("Theory and proofs", "For the Beta$(a,a)$ prior with $a^2=\\frac n4$, the risk of the posterior mean is", "constant in $p$", ["increasing in $p$", "zero", "infinite"], "The $p$-dependent terms cancel."),
        mc("Theory and proofs", "$E[1/\\chi^2_d]=$", "$\\frac1{d-2}$", ["$\\frac1d$", "$d-2$", "$d$"], "For $d\\geq3$."),
        mc("Theory and proofs", "At $\\theta=0$ the James-Stein risk is", "$2$ (for any $d\\geq3$)", ["$d$", "$0$", "$d-2$"], "$d-(d-2)$.", true),
        mc("Common mistakes", "The sample mean vector is inadmissible for", "$d\\geq3$ dimensions", ["$d=1$ only", "$d=2$ only", "no dimension"], "James-Stein dominates it."),
        mc("Common mistakes", "James-Stein improves", "the total risk, not every coordinate's error", ["every coordinate always", "only the first coordinate", "nothing"], "Some coordinates can get worse."),
        mc("Common mistakes", "Minimax estimators can be criticized as", "too pessimistic, guarding against unlikely worst cases", ["too optimistic", "always biased upward", "invalid"], "They optimize the worst case."),
        mc("Quick reference", "Bayes risk is", "the risk averaged over a prior", ["the maximum risk", "the bias", "the variance"], "$\\int R\\,\\pi\\,d\\theta$."),
        mc("Quick reference", "An admissible estimator is one that is", "not dominated by any other estimator", ["unbiased", "constant", "the posterior mean only"], "Nothing is at least as good everywhere and better somewhere."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const schematic = (() => {
    let inner = text(280, 18, "Sufficiency: nothing is lost by keeping only S(X)", label("fg-ta", "middle", 14));
    const box = (x, y, w, h, cls, t1, t2) => rect(x, y, w, h, cls, 8) + text(x + w / 2, y + h / 2 - 3, t1, label("fg-t", "middle", 12)) + (t2 ? text(x + w / 2, y + h / 2 + 13, t2, label("fg-tm", "middle", 10)) : "");
    inner += box(10, 50, 120, 60, "fg-fill-a", "data X", "x1, ..., xn") + arrow(132, 80, 170, 80, "fg-ink") + box(172, 50, 120, 60, "fg-fill-c", "S(X)", "sufficient statistic") + arrow(294, 80, 332, 80, "fg-ink") + box(334, 50, 120, 60, "fg-fill-b", "estimator", "T* = E[T | S]") +
      text(232, 134, "given S, the conditional law of X is free of θ", label("fg-tm", "middle", 10)) + text(280, 168, "Rao-Blackwell: averaging T over data with the same S cannot increase variance", label("fg-t", "middle", 11));
    return FG.svg(inner, "A flow diagram: the data X are summarized by a sufficient statistic S, and an estimator T is improved to the conditional expectation of T given S, which cannot have larger variance", { w: 560, h: 190 });
  })();
  const rbBars = (() => {
    const c = chart({ x: [0, 6], y: [0, 0.28], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "variance of the estimator of e^(-λ)", origin: false, xticks: [], yticks: [[0.1], [0.2]] }) +
      c.rect(0.8, 0, 2.4, 0.2325, "fg-fill-b") + c.rect(3.6, 0, 5.2, 0.03, "fg-fill-a") + c.text(1.6, 0.245, "0.2325", label("fg-t", "middle", 11)) + c.text(4.4, 0.043, "0.0300", label("fg-t", "middle", 11)) +
      c.text(1.6, -0.025, "crude: 1{X1 = 0}", label("fg-tm", "middle", 10)) + c.text(4.4, -0.025, "Rao-Blackwell: (1 - 1/n)^S", label("fg-tm", "middle", 10)) + c.text(5.9, 0.27, "λ = 1, n = 5: about 8 times smaller", label("fg-tb", "end", 10)),
      "A bar chart of the variance of two unbiased estimators of e to the minus lambda for lambda one and n five: the crude indicator estimator has variance 0.2325 and the Rao Blackwell estimator has variance 0.0300, about eight times smaller");
  })();
  FIGURES["sufficiency-rao-blackwell-lehmann-scheffe"] = [
    { section: "Key ideas", caption: "Sufficiency lets us summarize the data without losing information about θ.", svg: schematic },
    { section: "Worked examples", caption: "Conditioning the crude indicator on the sufficient statistic cuts its variance by a factor of about 8.", svg: rbBars },
  ];

  const logPartition = (() => {
    const c = chart({ x: [-1.5, 2.2], y: [0, 9.5], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const e0 = Math.log(2);
    return c.wrap(c.axes({ xlabel: "natural parameter η", ylabel: "A(η) = e^η (Poisson)", origin: false, xticks: [[-1], [0], [1], [2]], yticks: [[2], [4], [6], [8]] }) +
      c.curve((x) => Math.exp(x), "fg-a", { from: -1.5, to: 2.2 }) + c.line(e0 - 1, 2 - 2, e0 + 1, 2 + 2, "fg-b") + c.point(e0, 2, "fg-dot", 5) +
      c.text(e0 + 0.12, 1.1, "η = ln 2: slope A' = mean = 2", label("fg-tb", "start", 10)) + c.text(-1.4, 8.6, "curvature A'' = variance", label("fg-ta", "start", 11)) + c.text(-1.4, 7.6, "A is convex, so the likelihood is concave", label("fg-tm", "start", 10)),
      "The convex curve A of eta equals e to the eta for the Poisson family with a tangent line at eta equal to log two whose slope two is the mean, and whose curvature is the variance");
  })();
  const meanVar = (() => {
    const c = chart({ x: [-5, 5], y: [0, 1.15], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "natural parameter η (log-odds)", ylabel: "", origin: false, xticks: [[-4], [-2], [0], [2], [4]], yticks: [[0.25], [0.5], [1]] }) +
      c.curve((x) => 1 / (1 + Math.exp(-x)), "fg-a", { from: -5, to: 5 }) + c.curve((x) => { const p = 1 / (1 + Math.exp(-x)); return p * (1 - p); }, "fg-b", { from: -5, to: 5 }) +
      c.text(-4.8, 1.05, "A'(η) = p (mean)", label("fg-ta", "start", 11)) + c.text(-4.8, 0.92, "A''(η) = p(1 - p) (variance)", label("fg-tb", "start", 11)) + c.text(0.2, 0.33, "max 1/4 at p = 1/2", label("fg-tb", "start", 10)),
      "Two curves for the Bernoulli family against the natural parameter: the mean p as an S shaped curve and the variance p times one minus p as a bump peaking at one quarter where p is one half");
  })();
  FIGURES["exponential-families-natural-parameter-log-partition"] = [
    { section: "Key ideas", caption: "The log-partition function is convex: its slope is the mean and its curvature the variance.", svg: logPartition },
    { section: "Worked examples", caption: "For the Bernoulli family, A' is the logistic curve and A'' = p(1-p).", svg: meanVar },
  ];

  const invGamma = (() => {
    const c = chart({ x: [0.4, 2.2], y: [0, 1.55], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const f = (y) => (Math.pow(10, 10) / 362880) * Math.pow(y, -11) * Math.exp(-10 / y);
    const g = (y) => Math.exp(-((y - 1) * (y - 1)) / 0.2) / Math.sqrt(2 * Math.PI * 0.1);
    return c.wrap(c.axes({ xlabel: "estimate of λ (true value 1, n = 10)", ylabel: "density", origin: false, xticks: [[0.5], [1], [1.5], [2]], yticks: [] }) +
      c.curve(f, "fg-a", { from: 0.45, to: 2.2 }) + c.curve(g, "fg-b", { from: 0.4, to: 2.2 }) +
      c.text(2.18, 1.3, "exact: skewed right (mean 1.11)", label("fg-ta", "end", 11)) + c.text(2.18, 1.15, "asymptotic normal N(1, 1/10)", label("fg-tb", "end", 11)),
      "The exact sampling density of the maximum likelihood estimate of an exponential rate from ten observations, skewed to the right, compared with its symmetric normal approximation: the approximation is rough at this sample size");
  })();
  const stabilize = (() => {
    const c = chart({ x: [0, 1], y: [0, 0.13], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "true proportion p (n = 100)", ylabel: "standard deviation of the estimator", origin: false, xticks: [[0.25], [0.5], [0.75], [1]], yticks: [[0.05], [0.1]] }) +
      c.curve((p) => Math.sqrt(p * (1 - p) / 100), "fg-a", { from: 0.001, to: 0.999 }) + c.line(0, 0.1, 1, 0.1, "fg-b") +
      c.text(0.5, 0.058, "p-hat: varies with p (max 0.05)", label("fg-ta", "middle", 11)) + c.text(0.5, 0.108, "2 arcsin(sqrt p-hat): constant 0.1", label("fg-tb", "middle", 11)),
      "The standard deviation of the sample proportion for n equal one hundred rises and falls with p, peaking at point zero five, while the standard deviation of the arcsine square root transformed estimate is constant at point one for every p");
  })();
  FIGURES["asymptotic-theory-mle-delta-method"] = [
    { section: "Key ideas", caption: "At n = 10 the exact distribution of the exponential-rate MLE is skewed; the normal approximation is rough.", svg: invGamma },
    { section: "Worked examples", caption: "The arcsine square-root transformation makes the variance of a proportion independent of p.", svg: stabilize },
  ];

  const riskBern = (() => {
    const c = chart({ x: [0, 1], y: [0, 0.075], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "true proportion p (n = 4)", ylabel: "risk (mean squared error)", origin: false, xticks: [[0.25], [0.5], [0.75], [1]], yticks: [[0.025], [0.05]] }) +
      c.curve((p) => p * (1 - p) / 4, "fg-a", { from: 0, to: 1 }) + c.line(0, 1 / 36, 1, 1 / 36, "fg-b") +
      c.text(0.5, 0.0675, "sample proportion S/4: max 0.0625", label("fg-ta", "middle", 11)) + c.text(0.5, 0.0305, "minimax (S+1)/6: constant 0.0278", label("fg-tb", "middle", 11)),
      "Risk against the true proportion for n equal four: the sample proportion has a hump up to point zero six two five at one half, falling to zero at the ends, while the minimax estimator has constant risk point zero two seven eight");
  })();
  const jsRisk = (() => {
    const d = 10;
    const risk = (norm) => { const lam = norm * norm / 2; let s = 0; let pk = Math.exp(-lam); for (let k = 0; k < 200; k++) { s += pk / (d - 2 + 2 * k); pk *= lam / (k + 1); } return d - (d - 2) * (d - 2) * s; };
    const c = chart({ x: [0, 8], y: [0, 11.5], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "distance of the true mean vector from 0, |θ|  (d = 10)", ylabel: "total risk", origin: false, xticks: [[2], [4], [6], [8]], yticks: [[2], [5], [10]] }) +
      c.line(0, 10, 8, 10, "fg-b") + c.curve(risk, "fg-a", { from: 0, to: 8 }) +
      c.text(0.2, 10.7, "usual estimator X: risk 10 everywhere", label("fg-tb", "start", 11)) + c.text(2.4, 3.0, "James-Stein: 2 at θ = 0,", label("fg-ta", "start", 11)) + c.text(2.4, 2.1, "below 10 everywhere", label("fg-ta", "start", 11)),
      "Total risk of the usual estimator, constant at ten, against the risk of the James Stein estimator for ten dimensions, which starts at two when the true mean is zero and rises toward ten as the true mean moves away but never reaches it");
  })();
  FIGURES["minimax-estimation-risk-and-admissibility"] = [
    { section: "Key ideas", caption: "The minimax estimator has constant risk; the sample proportion is better near 0 and 1 but worse in the middle.", svg: riskBern },
    { section: "Worked examples", caption: "James-Stein beats the usual estimator for every θ when d = 10, most of all near the shrinkage point.", svg: jsRisk },
  ];
})();
