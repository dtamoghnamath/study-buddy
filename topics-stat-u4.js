// Built-in topics (Statistics, undergraduate, batch 4: estimation): method of moments, bias/variance/MSE of estimators.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "method-of-moments-estimation",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Method of Moments: Estimating Parameters by Matching Averages",
      keywords: ["method of moments estimator", "equate sample moments to population moments", "moment estimators for the gamma distribution", "method of moments for a uniform distribution", "method of moments versus maximum likelihood", "method of moments for binomial with unknown n and p", "consistency of moment estimators", "moment estimator can fall outside the parameter space", "population moments as functions of parameters", "sample moments are unbiased for population moments"],
      intro: [
        "The **method of moments** is the oldest way to estimate parameters. A distribution's **moments** ($E(X)$, $E(X^2)$, and so on) depend on its parameters. We set the **sample moments** equal to those population moments and solve for the parameters.",
        "With one unknown parameter, match the mean: $E(X)=\\bar x$. With two, also match the second moment (equivalently, the variance). The solutions are the **moment estimators**.",
        "The method is simple and often needs only algebra, where maximum likelihood may need numerical optimization. Its estimators are consistent, but they are sometimes less efficient than maximum likelihood estimators, and can occasionally give impossible values.",
      ],
      key: [
        "**Sample moments:** $m_k=\\frac1n\\sum x_i^k$. **Population moments:** $\\mu_k(\\theta)=E(X^k)$, a function of the parameters.",
        "**Recipe:** solve $\\mu_k(\\theta)=m_k$ for $k=1,\\dots$ up to the number of parameters.",
        "**Common cases:** Poisson $\\hat\\lambda=\\bar x$; exponential $\\hat\\lambda=\\frac1{\\bar x}$; uniform$(0,\\theta)$ $\\hat\\theta=2\\bar x$; normal $\\hat\\mu=\\bar x$, $\\hat\\sigma^2=\\frac1n\\sum(x_i-\\bar x)^2$.",
        "**Gamma (shape $\\alpha$, rate $\\beta$):** mean $\\frac\\alpha\\beta$, variance $\\frac\\alpha{\\beta^2}$, so $\\hat\\alpha=\\frac{\\bar x^2}{m_2}$ and $\\hat\\beta=\\frac{\\bar x}{m_2}$ with $m_2=\\frac1n\\sum(x_i-\\bar x)^2$.",
        "**Properties:** consistent (they converge to the truth as $n$ grows); not always unbiased; usually not the most efficient.",
      ],
      theory: [
        "**Why it works.** The law of large numbers says $m_k\\to\\mu_k(\\theta)$ as $n$ grows. If the equations $\\mu_k(\\theta)=m_k$ can be solved continuously for $\\theta$, the solution converges to the true $\\theta$.",
        "**Number of equations equals number of parameters.** One parameter needs the first moment, two need the first two, and so on. Using the variance in place of the second raw moment is equivalent, since variance $=\\mu_2-\\mu_1^2$.",
        "**Comparison with maximum likelihood.** For some distributions (Poisson, normal mean, exponential) the two agree. For others, such as the uniform$(0,\\theta)$, the maximum likelihood estimator uses the data much better, and the moment estimator can be clearly worse.",
        "**Weaknesses.** A moment estimator may lie outside the possible range of the parameter (a uniform bound smaller than an observation), and it uses only a few moments, ignoring the rest of the information in the data. It is often used as a quick starting value for maximum likelihood.",
      ],
      proofs: [
        "**Sample moments are unbiased for population moments.** $E(m_k)=\\frac1n\\sum E(X_i^k)=\\frac1n\\cdot n\\mu_k=\\mu_k$. So each sample moment is an unbiased estimate of the corresponding population moment, though a function of moments (like $\\frac1{\\bar x}$) need not be unbiased.",
        "**Consistency.** By the law of large numbers $m_k\\to\\mu_k(\\theta)$ in probability. If $\\theta=g(\\mu_1,\\dots,\\mu_p)$ for a continuous function $g$, the continuous mapping theorem gives $\\hat\\theta=g(m_1,\\dots,m_p)\\to g(\\mu_1,\\dots,\\mu_p)=\\theta$.",
        "**Uniform$(0,\\theta)$: unbiased but variable.** $E(X)=\\frac\\theta2$, so $\\hat\\theta=2\\bar x$ and $E(\\hat\\theta)=\\theta$. Since $\\text{Var}(X)=\\frac{\\theta^2}{12}$, $\\text{Var}(\\hat\\theta)=4\\cdot\\frac{\\theta^2}{12n}=\\frac{\\theta^2}{3n}$.",
        "**Uniform$(0,\\theta)$: the maximum is better.** For the sample maximum $M$, $P(M\\leq m)=(m/\\theta)^n$, so $E(M)=\\frac{n\\theta}{n+1}$ and $E(M^2)=\\frac{n\\theta^2}{n+2}$. Then $\\text{Var}(M)=\\frac{n\\theta^2}{(n+1)^2(n+2)}$, and $\\text{MSE}(M)=\\text{Var}+\\text{bias}^2=\\frac{n\\theta^2}{(n+1)^2(n+2)}+\\frac{\\theta^2}{(n+1)^2}=\\frac{2\\theta^2}{(n+1)(n+2)}$. This decreases like $\\frac1{n^2}$, much faster than the $\\frac{\\theta^2}{3n}$ of the moment estimator.",
        "**Gamma moment estimators.** Matching $\\frac\\alpha\\beta=\\bar x$ and $\\frac\\alpha{\\beta^2}=m_2$: dividing the first by the second gives $\\beta=\\frac{\\bar x}{m_2}$, and then $\\alpha=\\beta\\bar x=\\frac{\\bar x^2}{m_2}$.",
        "**The exponential moment estimator is biased.** $\\hat\\lambda=\\frac1{\\bar x}$. The sum $n\\bar x$ is Gamma$(n,\\lambda)$, so $\\bar x$ is Gamma$(n,n\\lambda)$ and $E\\left(\\frac1{\\bar x}\\right)=\\frac{n\\lambda}{n-1}$. The estimator overshoots by the factor $\\frac n{n-1}$, which is why $\\frac{n-1}{n\\bar x}$ is unbiased. The bias vanishes as $n\\to\\infty$, consistent with consistency.",
      ],
      example: [
        "**Exponential.** Five waiting times average $\\bar x=2$ minutes, so $\\hat\\lambda=\\frac1{\\bar x}=0.5$ per minute. The bias-corrected version is $\\frac{n-1}{n\\bar x}=\\frac{4}{10}=0.4$.",
        "**Gamma.** A sample has mean $\\bar x=6$ and $m_2=12$. Then $\\hat\\alpha=\\frac{36}{12}=3$ and $\\hat\\beta=\\frac{6}{12}=0.5$. Check: mean $\\frac{3}{0.5}=6$ and variance $\\frac{3}{0.25}=12$.",
        "**Binomial with both $m$ and $p$ unknown.** Counts have mean $\\bar x=10$ and $m_2=6$. Since $mp=10$ and $mp(1-p)=6$, $1-p=\\frac6{10}$, so $\\hat p=0.4$ and $\\hat m=\\frac{10}{0.4}=25$.",
        "**Uniform$(0,\\theta)$ going wrong.** The data $1,2,9$ have $\\bar x=4$, so $\\hat\\theta=8$. But we observed $9>8$, so $\\theta$ cannot be $8$. The maximum likelihood estimate $\\hat\\theta=9$ is at least consistent with the data. For $n=10$, MSE is $\\frac{\\theta^2}{30}=.033\\theta^2$ for the moment estimator and $\\frac{2\\theta^2}{132}=.015\\theta^2$ for the maximum.",
      ],
      mistakes: [
        "Matching the **wrong number** of moments (too few leaves the parameters undetermined, too many over-determines them).",
        "Using the **sample variance with divisor $n-1$** where the method needs the second central moment with divisor $n$.",
        "Assuming a moment estimator is **unbiased** or **efficient**.",
        "Not checking that the answer is a **valid** parameter value (such as a bound below the largest observation).",
        "Using $E(X)=\\bar x$ for a distribution whose mean does not exist.",
      ],
      formulas: [
        "$m_k=\\frac1n\\sum x_i^k=\\mu_k(\\theta)$, solved for $\\theta$",
        "exponential: $\\hat\\lambda=\\frac1{\\bar x}$; uniform$(0,\\theta)$: $\\hat\\theta=2\\bar x$",
        "gamma: $\\hat\\alpha=\\frac{\\bar x^2}{m_2}$, $\\hat\\beta=\\frac{\\bar x}{m_2}$",
        "$\\text{Var}(2\\bar x)=\\frac{\\theta^2}{3n}$; $\\text{MSE}(M)=\\frac{2\\theta^2}{(n+1)(n+2)}$",
      ],
      deep: {
        intro: [
          "**Generalized method of moments.** If there are more moment conditions than parameters, one minimizes a weighted distance between sample and population moments. This is widely used in economics.",
          "**Asymptotic normality.** Moment estimators are asymptotically normal. For $\\hat\\lambda=\\frac1{\\bar x}$, the delta method with $g(m)=\\frac1m$ and $g'(m)=-\\frac1{m^2}$ gives asymptotic variance $\\frac{\\lambda^2}{n}$.",
          "**Starting values.** Because moment estimators need only algebra, they are commonly used to start the numerical search for the maximum likelihood estimator.",
        ],
        key: [
          "**GMM:** more moments than parameters, weighted distance.",
          "**Delta method:** $\\text{Var}(g(\\bar x))\\approx g'(\\mu)^2\\,\\frac{\\sigma^2}{n}$.",
          "**Starting value:** a cheap first guess for numerical maximum likelihood.",
        ],
        example: [
          "**Delta method.** For exponential data $\\mu=\\frac1\\lambda$, $\\sigma^2=\\frac1{\\lambda^2}$, and $g'(\\mu)^2=\\lambda^4$, so the variance is $\\frac{\\lambda^4}{\\lambda^2n}=\\frac{\\lambda^2}n$.",
          "**Starting value.** For a gamma sample, the moment estimates $(3,0.5)$ can start the search for the maximum likelihood estimate.",
          "**GMM.** Three conditions for two parameters are combined by weights.",
        ],
        mistakes: [
          "Treating the delta method variance as exact for small samples.",
          "Using a moment estimator as the final answer when the likelihood is easy to maximize.",
          "Forgetting that moments may not exist for heavy-tailed distributions.",
        ],
        formulas: [
          "delta method: $\\text{Var}(g(\\bar x))\\approx g'(\\mu)^2\\sigma^2/n$",
          "exponential: asymptotic $\\text{Var}(\\hat\\lambda)=\\lambda^2/n$",
          "GMM: minimize $\\bar g(\\theta)^TW\\bar g(\\theta)$",
        ],
      },
      quiz: [
        mc("Basics", "The method of moments estimates parameters by", "setting sample moments equal to population moments", ["maximizing the likelihood", "minimizing squared residuals", "using the median"], "Then solving for the parameters."),
        mc("Basics", "For a Poisson distribution the moment estimator of $\\lambda$ is", "$\\bar x$", ["$\\frac1{\\bar x}$", "$2\\bar x$", "$\\bar x^2$"], "$E(X)=\\lambda$."),
        mc("Key ideas", "To estimate two parameters, we match", "the first two moments", ["only the mean", "three moments", "the maximum"], "One equation per parameter."),
        mc("Key ideas", "For a uniform$(0,\\theta)$ sample, the moment estimator is", "$2\\bar x$", ["$\\bar x$", "$\\bar x/2$", "the maximum"], "$E(X)=\\theta/2$."),
        mc("Worked examples", "For a gamma sample with $\\bar x=6$ and $m_2=12$, $\\hat\\alpha=$", "$3$", ["$2$", "$6$", "$0.5$"], "$\\frac{36}{12}$."),
        mc("Worked examples", "For the data $1,2,9$ from uniform$(0,\\theta)$, the moment estimate is", "$8$, which is smaller than an observation", ["$9$", "$4$", "$12$"], "$2\\bar x=8$ but $9$ was observed."),
        mc("Worked examples", "For binomial counts with $\\bar x=10$ and $m_2=6$, $\\hat p=$", "$0.4$", ["$0.6$", "$0.1$", "$10$"], "$1-\\frac6{10}$.", true),
        mc("Theory and proofs", "The sample moment $m_k$ is", "an unbiased estimator of $\\mu_k$", ["biased", "always zero", "equal to $\\mu_{k+1}$"], "$E(m_k)=\\mu_k$."),
        mc("Theory and proofs", "Moment estimators are consistent because of", "the law of large numbers and continuity", ["the central limit theorem only", "Bayes' theorem", "the sample size being small"], "$m_k\\to\\mu_k$."),
        mc("Theory and proofs", "For uniform$(0,\\theta)$ and $n=10$, the maximum has", "smaller MSE than $2\\bar x$", ["larger MSE", "equal MSE", "infinite variance"], "$.015\\theta^2$ versus $.033\\theta^2$.", true),
        mc("Common mistakes", "A moment estimator can be", "outside the possible values of the parameter", ["never wrong", "always the maximum likelihood estimator", "unbiased for any function"], "As with the bound $8<9$."),
        mc("Common mistakes", "$\\frac1{\\bar x}$ for exponential data is", "biased upward by the factor $\\frac n{n-1}$", ["unbiased", "biased downward", "inconsistent"], "$E(1/\\bar x)=\\frac{n\\lambda}{n-1}$."),
        mc("Common mistakes", "In the method of moments, the second moment is matched with", "the divisor $n$ version of the second central moment", ["the $n-1$ version always", "the median", "the range"], "$m_2=\\frac1n\\sum(x_i-\\bar x)^2$.", true),
        mc("Quick reference", "For the normal distribution, the moment estimators give $\\hat\\sigma^2=$", "$\\frac1n\\sum(x_i-\\bar x)^2$", ["$\\frac1{n-1}\\sum(x_i-\\bar x)^2$", "$\\bar x$", "$s$"], "Same as maximum likelihood."),
        mc("Quick reference", "Moment estimates are often used as", "starting values for numerical maximum likelihood", ["final proofs", "confidence intervals", "test statistics"], "Cheap and consistent."),
      ],
    },
    {
      id: "bias-variance-and-mean-squared-error-of-estimators",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Bias, Variance and Mean Squared Error of Estimators",
      keywords: ["bias of an estimator", "sampling distribution of an estimator", "why the sample variance divides by n minus 1", "mean squared error of variance estimators", "consistency of an estimator via mse", "relative efficiency of two estimators", "inverse variance weighting of estimators", "sample standard deviation is biased by jensen", "cramer rao lower bound for unbiased estimators", "standard error of the sample mean", "a biased estimator can have smaller mse"],
      intro: [
        "An **estimator** is a rule that turns data into a guess for a parameter, such as $\\bar x$ for $\\mu$. Because the data are random, the estimator has a **sampling distribution**: its value would differ from sample to sample.",
        "We judge an estimator by that distribution. Its **bias** is how far its average is from the truth, $E(\\hat\\theta)-\\theta$. Its **variance** is how much it varies. Its **mean squared error** combines both: $\\text{MSE}=E(\\hat\\theta-\\theta)^2=\\text{variance}+\\text{bias}^2$.",
        "Unbiased is not automatically best: a slightly biased estimator can have a smaller MSE. And a good estimator should also be **consistent**: closer to the truth as the sample grows.",
      ],
      key: [
        "**Bias:** $\\text{bias}(\\hat\\theta)=E(\\hat\\theta)-\\theta$. Unbiased means bias $0$.",
        "**Standard error:** the standard deviation of the estimator, for the mean $\\text{SE}(\\bar x)=\\frac{\\sigma}{\\sqrt n}$, estimated by $\\frac{s}{\\sqrt n}$.",
        "**MSE:** $\\text{MSE}=\\text{Var}(\\hat\\theta)+\\text{bias}^2$.",
        "**Sample variance:** $S^2=\\frac1{n-1}\\sum(x_i-\\bar x)^2$ is unbiased for $\\sigma^2$; the divisor $n$ gives a biased version.",
        "**Consistency:** $\\hat\\theta\\to\\theta$ in probability as $n\\to\\infty$. It holds if $\\text{MSE}\\to0$.",
      ],
      theory: [
        "**Why divide by $n-1$.** The deviations are measured from $\\bar x$, which was fitted to the same data, so they are slightly smaller than deviations from the true mean $\\mu$. Dividing by $n-1$ instead of $n$ exactly compensates for this.",
        "**Unbiased versus accurate.** Bias is an average property, but a single estimate may be far off if the variance is large. The MSE weighs both. For normal data, dividing by $n+1$ gives the smallest MSE for the variance, even though it is the most biased of the common choices.",
        "**Efficiency.** Among unbiased estimators, the one with smaller variance is more **efficient**. The **Cramér-Rao bound** says no unbiased estimator can have variance below $\\frac{1}{nI(\\theta)}$, where $I(\\theta)$ is the Fisher information; the sample mean attains it for normal data.",
        "**Combining estimators.** Two independent unbiased estimators can be averaged, giving more weight to the more precise one (the weights are proportional to the reciprocals of the variances).",
      ],
      proofs: [
        "**The sample mean.** $E(\\bar x)=\\frac1n\\sum E(X_i)=\\mu$, so it is unbiased. By independence, $\\text{Var}(\\bar x)=\\frac{1}{n^2}\\cdot n\\sigma^2=\\frac{\\sigma^2}{n}$, giving $\\text{SE}=\\frac{\\sigma}{\\sqrt n}$.",
        "**$S^2$ is unbiased.** Expanding, $\\sum(X_i-\\bar X)^2=\\sum(X_i-\\mu)^2-n(\\bar X-\\mu)^2$. Taking expectations, $E=n\\sigma^2-n\\cdot\\frac{\\sigma^2}n=(n-1)\\sigma^2$. So $E\\left[\\frac1{n-1}\\sum(X_i-\\bar X)^2\\right]=\\sigma^2$, while the divisor $n$ gives $\\frac{n-1}{n}\\sigma^2$, a bias of $-\\frac{\\sigma^2}n$.",
        "**Bias-variance decomposition.** $E(\\hat\\theta-\\theta)^2=E[(\\hat\\theta-E\\hat\\theta)+(E\\hat\\theta-\\theta)]^2=\\text{Var}(\\hat\\theta)+\\text{bias}^2$, because the cross term $2(E\\hat\\theta-\\theta)E(\\hat\\theta-E\\hat\\theta)$ is zero.",
        "**Consistency from MSE.** By Chebyshev (Markov on the square), $P(|\\hat\\theta-\\theta|>\\varepsilon)\\leq\\frac{\\text{MSE}}{\\varepsilon^2}$. If $\\text{MSE}\\to0$ the probability goes to $0$ for every $\\varepsilon>0$, so $\\hat\\theta$ is consistent. Both $\\bar x$ and $S^2$ qualify.",
        "**The best divisor for normal data.** $\\text{SSD}=\\sum(X_i-\\bar X)^2$ satisfies $\\frac{\\text{SSD}}{\\sigma^2}\\sim\\chi^2_{n-1}$, with mean $m=n-1$ and variance $2m$. For $\\frac{\\text{SSD}}{c}$, $\\text{MSE}=\\sigma^4\\,\\frac{2m+(m-c)^2}{c^2}$. Setting the derivative to zero gives $mc-2m-m^2=0$, so $c=m+2=n+1$, with the minimum $\\text{MSE}=\\frac{2\\sigma^4}{n+1}$.",
        "**$S$ is biased, by Jensen.** Since $\\sqrt{\\cdot}$ is strictly concave, $E(S)<\\sqrt{E(S^2)}=\\sigma$ (when $S$ is not constant). So the sample standard deviation underestimates $\\sigma$ on average, even though $S^2$ is unbiased. Unbiasedness is not preserved by nonlinear transformations.",
      ],
      example: [
        "**$S^2$ on a tiny population.** Draw $2$ values with replacement from $\\{0,2\\}$ (so $\\sigma^2=1$). The four equally likely samples $(0,0),(0,2),(2,0),(2,2)$ give $S^2=0,2,2,0$ (mean $1=\\sigma^2$, unbiased) and the divisor-$n$ version $0,1,1,0$ (mean $.5$, biased by $-\\frac{\\sigma^2}{n}=-.5$).",
        "**Standard error.** For the data $2,4,6,8$: $\\bar x=5$, $\\text{SSD}=9+1+1+9=20$, $S^2=\\frac{20}3=6.67$, so $\\text{SE}(\\bar x)=\\sqrt{\\frac{6.67}{4}}=1.29$.",
        "**MSE for $n=10$ normal data** (in units of $\\sigma^4$): divisor $9$: $\\frac2{9}=.222$; divisor $10$: $\\frac{2\\cdot9+1}{100}=.190$; divisor $11$: $\\frac{2}{11}=.182$. The biased estimators have smaller MSE than the unbiased one.",
        "**Combining.** Two independent unbiased estimates of the same quantity have variances $4$ and $1$. The weights $\\frac{1}{5}$ and $\\frac45$ give a combined variance $\\frac{4\\cdot1}{4+1}=0.8$, smaller than either.",
      ],
      mistakes: [
        "Thinking **unbiased** means **close to the truth in every sample**.",
        "Assuming $S$ is unbiased because $S^2$ is.",
        "Using the **standard deviation** of the data where the **standard error** of an estimate is needed.",
        "Always preferring an unbiased estimator, ignoring **MSE**.",
        "Treating **consistency** and **unbiasedness** as the same thing (an estimator can be biased but consistent, or unbiased but not consistent).",
      ],
      formulas: [
        "$\\text{bias}=E(\\hat\\theta)-\\theta$; $\\text{MSE}=\\text{Var}(\\hat\\theta)+\\text{bias}^2$",
        "$\\text{SE}(\\bar x)=\\frac\\sigma{\\sqrt n}$; $E(S^2)=\\sigma^2$; divisor $n$ has bias $-\\frac{\\sigma^2}n$",
        "normal data: $\\text{MSE}\\left(\\frac{\\text{SSD}}c\\right)=\\sigma^4\\frac{2(n-1)+(n-1-c)^2}{c^2}$, minimized at $c=n+1$",
        "combining: weights $\\propto\\frac1{\\text{variance}}$, giving $\\frac{v_1v_2}{v_1+v_2}$",
      ],
      deep: {
        intro: [
          "**Fisher information and Cramér-Rao.** For $n$ independent observations, any unbiased estimator has $\\text{Var}(\\hat\\theta)\\geq\\frac1{nI(\\theta)}$ with $I(\\theta)=E\\left[\\left(\\frac{\\partial\\ln f}{\\partial\\theta}\\right)^2\\right]$. An estimator reaching the bound is **efficient**.",
          "**Relative efficiency.** The relative efficiency of $\\hat\\theta_1$ to $\\hat\\theta_2$ is $\\frac{\\text{Var}(\\hat\\theta_2)}{\\text{Var}(\\hat\\theta_1)}$. For normal data the sample median has asymptotic variance $\\frac{\\pi\\sigma^2}{2n}$, giving relative efficiency $\\frac2\\pi\\approx.64$ against the mean.",
          "**Bootstrap standard errors.** When there is no formula for an estimator's standard error, resampling the data gives an estimate of its sampling distribution.",
        ],
        key: [
          "**Fisher information:** how much a sample says about $\\theta$.",
          "**Efficiency:** variance relative to the Cramér-Rao bound.",
          "**Bootstrap:** estimates the sampling distribution by resampling.",
        ],
        example: [
          "**Cramér-Rao.** For $N(\\mu,\\sigma^2)$ with known $\\sigma$, $I=\\frac1{\\sigma^2}$, so the bound is $\\frac{\\sigma^2}{n}$, exactly $\\text{Var}(\\bar x)$.",
          "**Median.** With $n=100$ normal observations, the median behaves like a mean of only about $64$ observations.",
          "**Bootstrap.** Resample the data many times, recompute the statistic each time, and take the standard deviation of the results.",
        ],
        mistakes: [
          "Applying the Cramér-Rao bound to biased estimators without adjusting.",
          "Using the median because it is robust, forgetting its efficiency cost for normal data.",
          "Trusting a bootstrap with very small samples.",
        ],
        formulas: [
          "$\\text{Var}(\\hat\\theta)\\geq\\frac1{nI(\\theta)}$ for unbiased $\\hat\\theta$",
          "relative efficiency $=\\frac{\\text{Var}(\\hat\\theta_2)}{\\text{Var}(\\hat\\theta_1)}$; median vs mean $\\approx\\frac2\\pi$",
          "bootstrap SE $=$ standard deviation of the resampled statistics",
        ],
      },
      quiz: [
        mc("Basics", "The bias of an estimator is", "$E(\\hat\\theta)-\\theta$", ["$\\text{Var}(\\hat\\theta)$", "$\\hat\\theta-\\theta$", "$E(\\theta)$"], "The average error."),
        mc("Basics", "The standard error of $\\bar x$ is", "$\\frac\\sigma{\\sqrt n}$", ["$\\sigma$", "$\\sigma^2/n$", "$\\sigma\\sqrt n$"], "It shrinks as $n$ grows."),
        mc("Key ideas", "$\\text{MSE}=$", "variance plus bias squared", ["variance minus bias", "bias only", "variance times bias"], "Combines both kinds of error."),
        mc("Key ideas", "The sample variance divides by $n-1$ because", "this makes it unbiased for $\\sigma^2$", ["it is faster", "$n$ is unknown", "variance is always larger"], "Deviations from $\\bar x$ are too small."),
        mc("Worked examples", "For the data $2,4,6,8$, $S^2=$", "$\\frac{20}{3}\\approx6.67$", ["$5$", "$20$", "$2.5$"], "$\\text{SSD}=20$, $n-1=3$."),
        mc("Worked examples", "There $\\text{SE}(\\bar x)\\approx$", "$1.29$", ["$2.58$", "$6.67$", "$5$"], "$\\sqrt{6.67/4}$."),
        mc("Worked examples", "For normal data with $n=10$, which divisor gives the smallest MSE for $\\sigma^2$?", "$11$ (that is, $n+1$)", ["$9$", "$10$", "they are equal"], "$.182$ versus $.190$ and $.222$.", true),
        mc("Theory and proofs", "$E\\left[\\sum(X_i-\\bar X)^2\\right]=$", "$(n-1)\\sigma^2$", ["$n\\sigma^2$", "$\\sigma^2$", "$(n+1)\\sigma^2$"], "The identity with $n(\\bar X-\\mu)^2$."),
        mc("Theory and proofs", "If $\\text{MSE}\\to0$, the estimator is", "consistent", ["unbiased", "efficient", "exact"], "Chebyshev's inequality."),
        mc("Theory and proofs", "$S$ underestimates $\\sigma$ on average because", "square root is concave (Jensen)", ["$S^2$ is biased", "$n$ is small", "$\\sigma$ is unknown"], "Unbiasedness is not preserved by nonlinear maps.", true),
        mc("Common mistakes", "A biased estimator", "can have a smaller MSE than an unbiased one", ["always has a larger MSE", "is always inconsistent", "has no variance"], "Divisor $n+1$ example."),
        mc("Common mistakes", "The standard error describes", "the variability of the estimator across samples", ["the variability of the data", "the bias", "the sample size"], "Not the data's standard deviation."),
        mc("Common mistakes", "Unbiased and consistent are", "different properties", ["the same property", "opposites", "both about $n=1$"], "One is about averages, the other about the limit.", true),
        mc("Quick reference", "Two independent unbiased estimators with variances $4$ and $1$ combine optimally to variance", "$0.8$", ["$2.5$", "$5$", "$1$"], "$\\frac{4\\cdot1}{5}$."),
        mc("Quick reference", "The Cramér-Rao bound limits the variance of", "unbiased estimators", ["biased estimators only", "the data", "all tests"], "$\\frac1{nI(\\theta)}$."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const unifPoints = (() => {
    const x = (v) => 40 + v * 40;
    let inner = text(280, 18, "Uniform(0, θ): data 1, 2 and 9", label("fg-ta", "middle", 14)) + line(x(0), 120, x(12), 120, "fg-ink");
    for (let v = 0; v <= 12; v += 2) inner += line(x(v), 116, x(v), 124, "fg-ink") + text(x(v), 140, String(v), label("fg-tm", "middle", 10));
    [1, 2, 9].forEach((v) => { inner += FG.circle(x(v), 120, 7, "fg-fill-a"); });
    inner += line(x(8), 50, x(8), 120, "fg-b", true) + text(x(8) - 6, 62, "moment estimate 2x̄ = 8", label("fg-tb", "end", 11)) +
      line(x(9), 76, x(9), 120, "fg-a", true) + text(x(9) + 8, 92, "maximum = 9", label("fg-ta", "start", 11)) +
      text(x(8) - 6, 78, "the data contain 9, which is above 8: impossible", label("fg-tm", "end", 10));
    return FG.svg(inner, "A number line with data points at one, two and nine from a uniform distribution on zero to theta: the moment estimate of eight lies below the observed value nine, which is impossible, while the maximum of nine is a possible value", { w: 560, h: 160 });
  })();
  const mseN = (() => {
    const c = chart({ x: [1, 20], y: [0, 0.36], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "sample size n", ylabel: "MSE (in units of θ²)", origin: false, xticks: [[5], [10], [15], [20]], yticks: [[0.1], [0.2], [0.3]] }) +
      c.curve((n) => 1 / (3 * n), "fg-b", { from: 1, to: 20 }) + c.curve((n) => 2 / ((n + 1) * (n + 2)), "fg-a", { from: 1, to: 20 }) +
      c.text(9, 0.075, "moment estimator 2x̄: θ²/(3n)", label("fg-tb", "start", 11)) + c.text(9, 0.045, "maximum: 2θ²/((n+1)(n+2))", label("fg-ta", "start", 11)) + c.text(19.5, 0.32, "equal at n = 1 and 2, then the maximum pulls ahead", label("fg-t", "end", 10)),
      "Mean squared error against sample size for two estimators of a uniform bound: the moment estimator falls like one over n and the maximum falls like one over n squared, the two being equal at one and two observations");
  })();
  FIGURES["method-of-moments-estimation"] = [
    { section: "Key ideas", caption: "A moment estimate can fall below an observed value, which a uniform upper bound cannot do.", svg: unifPoints },
    { section: "Worked examples", caption: "For a uniform bound, the maximum has MSE falling like 1/n², far faster than the moment estimator's 1/n.", svg: mseN },
  ];

  const sampDist = (() => {
    const c = chart({ x: [0, 3], y: [0, 1.6], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const G = 11.631728, chi = (x) => (x <= 0 ? 0 : Math.pow(x, 3.5) * Math.exp(-x / 2) / (22.627417 * G));
    const dens = (cc) => (t) => cc * chi(cc * t);
    return c.wrap(c.axes({ xlabel: "estimate of σ² (true value 1)", ylabel: "density", origin: false, xticks: [[0.5], [1], [1.5], [2], [2.5]], yticks: [] }) +
      c.curve(dens(9), "fg-a", { from: 0.02, to: 3 }) + c.curve(dens(10), "fg-b", { from: 0.02, to: 3 }) +
      c.line(1, 0, 1, 1.35, "fg-a", true) + c.line(0.9, 0, 0.9, 1.35, "fg-b", true) +
      c.text(1.8, 1.25, "divisor n−1 = 9: average 1.0", label("fg-ta", "start", 11)) + c.text(1.8, 1.1, "divisor n = 10: average 0.9", label("fg-tb", "start", 11)) + c.text(1.8, 0.95, "(n = 10 normal observations)", label("fg-tm", "start", 10)),
      "Two sampling distributions of a variance estimate from ten normal observations: dividing by nine gives an average of one, dividing by ten gives an average of point nine, with a slightly narrower spread");
  })();
  const divisors = (() => {
    const c = chart({ x: [7, 16], y: [0.16, 0.4], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const f = (cc) => (18 + (9 - cc) * (9 - cc)) / (cc * cc);
    return c.wrap(c.axes({ xlabel: "divisor c in SSD / c (n = 10)", ylabel: "MSE (in units of σ⁴)", origin: false, xticks: [[8], [10], [12], [14], [16]], yticks: [[0.2], [0.3], [0.4]] }) +
      c.curve(f, "fg-a", { from: 7.6, to: 16 }) + c.point(9, f(9), "fg-dot", 5) + c.point(10, f(10), "fg-dot", 5) + c.point(11, f(11), "fg-dot", 5) +
      c.text(9.4, 0.27, "9: 0.222 (unbiased)", label("fg-t", "start", 10)) + c.text(10.2, 0.21, "10: 0.190", label("fg-t", "start", 10)) + c.text(11.3, 0.168, "11: 0.182 (smallest)", label("fg-tb", "start", 10)),
      "A curve of mean squared error against the divisor for ten normal observations, with points at divisors nine, ten and eleven having mean squared errors of 0.222, 0.190 and 0.182, the smallest at eleven");
  })();
  FIGURES["bias-variance-and-mean-squared-error-of-estimators"] = [
    { section: "Key ideas", caption: "Dividing by n is biased low (average 0.9) but slightly less spread out than dividing by n−1.", svg: sampDist },
    { section: "Worked examples", caption: "The unbiased divisor (9) does not give the smallest MSE: 11 does.", svg: divisors },
  ];
})();
