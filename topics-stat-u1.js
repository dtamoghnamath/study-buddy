// Built-in topics (Statistics, undergraduate, batch 1: probability distributions): the normal and exponential
// distributions, joint distributions and covariance, moment generating functions.
(() => {
  const { chart, text, line, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const erf = (x) => { const s = x < 0 ? -1 : 1; x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; };
  const upperTail = (a) => 0.5 * (1 - erf(a / Math.SQRT2));

  TOPICS.push(
    {
      id: "normal-and-exponential-distributions",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "The Normal and Exponential Distributions: Densities, Moments and Memorylessness",
      keywords: ["gaussian density and its normalization", "standard normal cdf and tail probabilities", "linear transformations of normal variables", "sums of independent normal variables", "exponential distribution and memorylessness", "exponential rate and mean waiting time", "waiting times in a poisson process", "constant hazard rate", "moments of the normal and exponential", "continuous random variable density and cdf", "inflection points of the bell curve"],
      intro: [
        "A **continuous random variable** $X$ has a **density** $f(x)\\geq0$ with $\\int_{-\\infty}^{\\infty}f(x)\\,dx=1$, and probabilities are areas: $P(a\\leq X\\leq b)=\\int_a^bf(x)\\,dx$. The **cumulative distribution function** is $F(x)=P(X\\leq x)=\\int_{-\\infty}^xf(t)\\,dt$, so $f=F'$.",
        "The **normal distribution** $N(\\mu,\\sigma^2)$ has density $f(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-(x-\\mu)^2/(2\\sigma^2)}$. It models quantities that are sums of many small independent effects (by the central limit theorem) and is the most important distribution in statistics.",
        "The **exponential distribution** $\\text{Exp}(\\lambda)$ has density $f(x)=\\lambda e^{-\\lambda x}$ for $x\\geq0$. It models the **waiting time** until a random event, and it is the only continuous distribution that is **memoryless**.",
      ],
      key: [
        "**Normal:** mean $\\mu$, variance $\\sigma^2$, symmetric and bell-shaped, with inflection points at $\\mu\\pm\\sigma$. If $X\\sim N(\\mu,\\sigma^2)$ then $Z=\\frac{X-\\mu}{\\sigma}\\sim N(0,1)$.",
        "**Linear transformations:** $aX+b\\sim N(a\\mu+b,\\,a^2\\sigma^2)$. Sums of independent normals are normal, with the means and variances adding.",
        "**Exponential:** $F(x)=1-e^{-\\lambda x}$, mean $\\frac1\\lambda$, variance $\\frac{1}{\\lambda^2}$, median $\\frac{\\ln2}{\\lambda}$.",
        "**Memoryless property:** $P(X>s+t\\mid X>s)=P(X>t)$. The time already waited does not change the distribution of the remaining wait.",
        "**Poisson link:** if events occur as a Poisson process with rate $\\lambda$, the time to the first event (and between events) is $\\text{Exp}(\\lambda)$.",
      ],
      theory: [
        "**Normalization.** The density integrates to $1$ because of the Gaussian integral $\\int_{-\\infty}^{\\infty}e^{-x^2/2}dx=\\sqrt{2\\pi}$. This integral has no elementary antiderivative, so normal probabilities are computed from tables or software for $\\Phi(z)=P(Z\\leq z)$.",
        "**Standardizing.** Any normal probability reduces to the standard normal: $P(X\\leq x)=\\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)$. Useful values are $\\Phi(1)\\approx.8413$, $\\Phi(2)\\approx.9772$ and $\\Phi(3)\\approx.99865$.",
        "**Hazard rate.** The hazard rate $h(x)=\\frac{f(x)}{1-F(x)}$ is the instantaneous failure rate given survival to $x$. For the exponential distribution it is the constant $\\lambda$, which is another way to say that the distribution does not age.",
        "**Choosing between them.** Use the normal distribution for symmetric measurements concentrated around a typical value, and the exponential distribution for waiting times and lifetimes of items that do not wear out. Items that do wear out are modeled by distributions with an increasing hazard rate.",
      ],
      proofs: [
        "**The Gaussian integral.** Let $I=\\int_{-\\infty}^\\infty e^{-x^2/2}dx$. Then $I^2=\\iint e^{-(x^2+y^2)/2}dx\\,dy$. In polar coordinates this is $\\int_0^{2\\pi}\\int_0^\\infty e^{-r^2/2}r\\,dr\\,d\\theta=2\\pi\\left[-e^{-r^2/2}\\right]_0^\\infty=2\\pi$. So $I=\\sqrt{2\\pi}$, and the standard normal density integrates to $1$.",
        "**Mean and variance of the standard normal.** $E(Z)=\\int ze^{-z^2/2}\\frac{dz}{\\sqrt{2\\pi}}=0$ because the integrand is odd. For $E(Z^2)=\\int z^2\\frac{e^{-z^2/2}}{\\sqrt{2\\pi}}dz$, integrate by parts with $u=z$ and $dv=ze^{-z^2/2}dz$: the boundary term vanishes and we get $\\int\\frac{e^{-z^2/2}}{\\sqrt{2\\pi}}dz=1$. So $\\text{Var}(Z)=1$.",
        "**$X=\\mu+\\sigma Z$ is $N(\\mu,\\sigma^2)$.** For $\\sigma>0$, $P(\\mu+\\sigma Z\\leq x)=\\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)$. Differentiating gives the density $\\frac1\\sigma\\phi\\left(\\frac{x-\\mu}{\\sigma}\\right)=\\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-(x-\\mu)^2/(2\\sigma^2)}$, with mean $\\mu$ and variance $\\sigma^2$.",
        "**Inflection points.** For $f(x)=Ce^{-(x-\\mu)^2/(2\\sigma^2)}$, we have $f''(x)=f(x)\\left[\\frac{(x-\\mu)^2}{\\sigma^4}-\\frac{1}{\\sigma^2}\\right]$, which is zero when $(x-\\mu)^2=\\sigma^2$, that is, at $x=\\mu\\pm\\sigma$.",
        "**Mean and variance of the exponential.** $E(X)=\\int_0^\\infty x\\lambda e^{-\\lambda x}dx=\\left[-xe^{-\\lambda x}\\right]_0^\\infty+\\int_0^\\infty e^{-\\lambda x}dx=\\frac1\\lambda$. Similarly $E(X^2)=\\int_0^\\infty x^2\\lambda e^{-\\lambda x}dx=\\frac{2}{\\lambda}E(X)=\\frac{2}{\\lambda^2}$, so $\\text{Var}(X)=\\frac{2}{\\lambda^2}-\\frac{1}{\\lambda^2}=\\frac{1}{\\lambda^2}$.",
        "**Memorylessness.** $P(X>x)=e^{-\\lambda x}$. Then $P(X>s+t\\mid X>s)=\\frac{P(X>s+t)}{P(X>s)}=\\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}}=e^{-\\lambda t}=P(X>t)$.",
        "**Exponential waiting times from a Poisson process.** If the number of events in $[0,t]$ is Poisson with mean $\\lambda t$, the first event time $T$ satisfies $P(T>t)=P(\\text{no events in }[0,t])=e^{-\\lambda t}$, which is the survival function of $\\text{Exp}(\\lambda)$.",
      ],
      example: [
        "**IQ scores.** If $X\\sim N(100,15^2)$ then $P(X>130)=P(Z>2)=1-.9772=.0228$ and $P(85<X<115)=P(-1<Z<1)=.6827$.",
        "**Linear transformation.** Temperature in Celsius $C\\sim N(20,3^2)$. Then $F=1.8C+32\\sim N(68,\\,1.8^2\\cdot9)=N(68,29.16)$.",
        "**Sums.** If $X\\sim N(5,4)$ and $Y\\sim N(3,9)$ are independent, then $X+Y\\sim N(8,13)$ and $X-Y\\sim N(2,13)$.",
        "**Waiting for calls.** Calls arrive at a rate of $\\lambda=3$ per hour, so the wait $T\\sim\\text{Exp}(3)$ has mean $\\frac13$ hour ($20$ minutes) and $P(T>\\frac12)=e^{-1.5}\\approx.2231$.",
        "**Memorylessness.** Having already waited $20$ minutes, the probability of waiting at least $30$ more minutes is still $e^{-1.5}\\approx.2231$.",
      ],
      mistakes: [
        "Treating the **density** value $f(x)$ as a probability. It can exceed $1$, and probabilities are areas.",
        "Forgetting to **divide by $\\sigma$** (not $\\sigma^2$) when standardizing.",
        "Adding **standard deviations** instead of **variances** for sums of independent normals.",
        "Confusing the **rate** $\\lambda$ with the **mean** $\\frac1\\lambda$ of the exponential distribution.",
        "Using the exponential model for **wearing-out** lifetimes, where the hazard rate increases.",
      ],
      formulas: [
        "$f(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-(x-\\mu)^2/(2\\sigma^2)}$; $P(X\\leq x)=\\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)$",
        "$aX+b\\sim N(a\\mu+b,\\,a^2\\sigma^2)$; $X+Y\\sim N(\\mu_1+\\mu_2,\\,\\sigma_1^2+\\sigma_2^2)$",
        "$\\text{Exp}(\\lambda)$: $f=\\lambda e^{-\\lambda x}$, $F=1-e^{-\\lambda x}$, $E=\\frac1\\lambda$, $\\text{Var}=\\frac1{\\lambda^2}$",
        "$P(X>s+t\\mid X>s)=P(X>t)$",
        "$\\int_{-\\infty}^\\infty e^{-x^2/2}dx=\\sqrt{2\\pi}$",
      ],
      deep: {
        intro: [
          "**Gamma and chi-square.** The sum of $n$ independent $\\text{Exp}(\\lambda)$ variables has a gamma distribution with shape $n$ and rate $\\lambda$. The sum of squares of $k$ independent standard normals has a chi-square distribution with $k$ degrees of freedom.",
          "**Uniqueness of memorylessness.** The exponential is the only continuous distribution with $P(X>s+t)=P(X>s)P(X>t)$ for all $s,t\\geq0$. The geometric distribution is its discrete counterpart.",
          "**Tail behavior.** The normal tail decays like $e^{-x^2/2}$ (very fast), the exponential like $e^{-\\lambda x}$ (slower), and heavy-tailed distributions decay polynomially, so extreme values are far more likely under them.",
        ],
        key: [
          "**Gamma:** the sum of $n$ independent exponentials with rate $\\lambda$.",
          "**Chi-square:** the sum of squares of standard normals.",
          "**Heavy tail:** a tail that decays more slowly than any exponential.",
        ],
        example: [
          "**Gamma mean.** The sum of $5$ exponential waiting times with rate $3$ has mean $\\frac53$ hours.",
          "**Chi-square.** If $Z_1,Z_2,Z_3$ are standard normal, $Z_1^2+Z_2^2+Z_3^2$ has mean $3$.",
          "**Tail.** $P(Z>4)\\approx3.2\\times10^{-5}$ for a standard normal, but a heavy-tailed variable can have a probability of order $10^{-2}$ there.",
        ],
        mistakes: [
          "Assuming real-world data is normal without checking the tails.",
          "Assuming that any positive waiting time is exponential.",
          "Ignoring the degrees-of-freedom parameter of the chi-square distribution.",
        ],
        formulas: [
          "gamma sum: $\\sum_{i=1}^nX_i\\sim\\text{Gamma}(n,\\lambda)$, mean $\\frac n\\lambda$",
          "chi-square: $\\sum_{i=1}^kZ_i^2\\sim\\chi^2_k$, mean $k$",
          "normal tail $\\sim\\frac{\\phi(x)}{x}$ as $x\\to\\infty$",
        ],
      },
      quiz: [
        mc("Basics", "For a continuous random variable, probabilities are given by", "areas under the density", ["heights of the density", "the density value", "the mean"], "$P(a\\leq X\\leq b)=\\int_a^bf$."),
        mc("Basics", "If $X\\sim N(\\mu,\\sigma^2)$, then $\\frac{X-\\mu}{\\sigma}$ has distribution", "$N(0,1)$", ["$N(\\mu,1)$", "$N(0,\\sigma^2)$", "$\\text{Exp}(1)$"], "Standardizing."),
        mc("Key ideas", "The mean of $\\text{Exp}(\\lambda)$ is", "$\\frac1\\lambda$", ["$\\lambda$", "$\\lambda^2$", "$\\frac{1}{\\lambda^2}$"], "Rate $\\lambda$, mean wait $\\frac1\\lambda$."),
        mc("Key ideas", "The memoryless property says $P(X>s+t\\mid X>s)=$", "$P(X>t)$", ["$P(X>s)$", "$P(X>s+t)$", "$1-P(X>t)$"], "The remaining wait has the original distribution."),
        mc("Worked examples", "If $X\\sim N(100,15^2)$, $P(X>130)$ is about", "$.0228$", ["$.5$", "$.16$", "$.0013$"], "$z=2$."),
        mc("Worked examples", "If $X\\sim N(5,4)$ and $Y\\sim N(3,9)$ are independent, $X-Y$ has variance", "$13$", ["$5$", "$-5$", "$36$"], "Variances add, even for a difference."),
        mc("Worked examples", "Calls arrive at rate $3$ per hour. $P(\\text{wait}>30\\text{ min})$ is", "$e^{-1.5}\\approx.223$", ["$e^{-3}$", "$e^{-0.5}$", "$.5$"], "$\\lambda t=3\\times\\frac12$.", true),
        mc("Theory and proofs", "The Gaussian integral $\\int e^{-x^2/2}dx$ is evaluated by", "squaring it and using polar coordinates", ["integration by parts only", "differentiating under the sign", "partial fractions"], "$I^2=2\\pi$."),
        mc("Theory and proofs", "For $\\text{Exp}(\\lambda)$, $\\text{Var}(X)=$", "$\\frac{1}{\\lambda^2}$", ["$\\frac1\\lambda$", "$\\frac{2}{\\lambda^2}$", "$\\lambda^2$"], "$E(X^2)=\\frac2{\\lambda^2}$ minus $\\frac1{\\lambda^2}$."),
        mc("Theory and proofs", "The first event time of a Poisson process with rate $\\lambda$ has $P(T>t)=$", "$e^{-\\lambda t}$", ["$\\lambda e^{-\\lambda t}$", "$1-e^{-\\lambda t}$", "$\\lambda t$"], "No events in $[0,t]$.", true),
        mc("Common mistakes", "Standardizing a normal variable requires dividing by", "the standard deviation $\\sigma$", ["the variance $\\sigma^2$", "the mean", "$n$"], "$z=\\frac{x-\\mu}{\\sigma}$."),
        mc("Common mistakes", "A density value $f(x)$ can be", "greater than $1$", ["never greater than $1$", "negative", "equal to the probability of $x$"], "Only the area must be at most $1$."),
        mc("Common mistakes", "The exponential distribution is a poor model for", "items that wear out with age", ["waiting for random calls", "radioactive decay times", "times between rare events"], "Its hazard rate is constant.", true),
        mc("Quick reference", "The median of $\\text{Exp}(\\lambda)$ is", "$\\frac{\\ln2}{\\lambda}$", ["$\\frac1\\lambda$", "$\\frac{1}{2\\lambda}$", "$\\ln\\lambda$"], "Solve $1-e^{-\\lambda m}=\\frac12$."),
        mc("Quick reference", "The inflection points of the normal density are at", "$\\mu\\pm\\sigma$", ["$\\mu\\pm2\\sigma$", "$\\mu$", "$0$ and $\\sigma$"], "Where $f''=0$."),
      ],
    },
    {
      id: "joint-distributions-and-covariance",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Joint Distributions and Covariance",
      keywords: ["joint probability mass function and density", "marginal distributions from a joint distribution", "independence of random variables", "covariance and its properties", "correlation coefficient bounds", "variance of a sum of random variables", "uncorrelated versus independent", "conditional distribution and conditional expectation", "expected value of a product", "bivariate normal distribution", "covariance matrix"],
      intro: [
        "To study two random variables together, we use their **joint distribution**. For discrete variables it is the **joint mass function** $p(x,y)=P(X=x,Y=y)$. For continuous variables it is a **joint density** $f(x,y)$ with $P((X,Y)\\in A)=\\iint_Af(x,y)\\,dx\\,dy$.",
        "From the joint distribution we get the **marginal distributions** of each variable alone, the **conditional distributions** of one given the other, and measures of dependence: **covariance** and **correlation**.",
        "Covariance measures how two variables vary **together**. It appears in the formula for the variance of a sum, and it is the basis of regression and of multivariate statistics.",
      ],
      key: [
        "**Marginals:** $p_X(x)=\\sum_yp(x,y)$ and $f_X(x)=\\int f(x,y)\\,dy$.",
        "**Independence:** $X$ and $Y$ are independent if $p(x,y)=p_X(x)p_Y(y)$ for all $x,y$ (or $f(x,y)=f_X(x)f_Y(y)$).",
        "**Covariance:** $\\text{Cov}(X,Y)=E[(X-\\mu_X)(Y-\\mu_Y)]=E(XY)-E(X)E(Y)$.",
        "**Correlation:** $\\rho=\\frac{\\text{Cov}(X,Y)}{\\sigma_X\\sigma_Y}\\in[-1,1]$, with $\\rho=\\pm1$ exactly when $Y$ is a linear function of $X$.",
        "**Variance of a sum:** $\\text{Var}(X+Y)=\\text{Var}(X)+\\text{Var}(Y)+2\\,\\text{Cov}(X,Y)$.",
      ],
      theory: [
        "**Conditional distributions.** $p(y\\mid x)=\\frac{p(x,y)}{p_X(x)}$ describes $Y$ among the cases where $X=x$. The conditional expectation $E(Y\\mid X=x)=\\sum_yy\\,p(y\\mid x)$ is a function of $x$, and the **law of total expectation** says $E(Y)=E\\big[E(Y\\mid X)\\big]$.",
        "**Independent implies uncorrelated, not conversely.** If $X$ and $Y$ are independent then $E(XY)=E(X)E(Y)$, so $\\text{Cov}=0$. But zero covariance only rules out a **linear** relationship, and variables can be completely dependent and still uncorrelated.",
        "**Covariance is bilinear.** $\\text{Cov}(aX+b,\\,cY+d)=ac\\,\\text{Cov}(X,Y)$, and $\\text{Cov}(X+Z,Y)=\\text{Cov}(X,Y)+\\text{Cov}(Z,Y)$. This makes it easy to compute the variances of linear combinations.",
        "**Several variables.** For $X_1,\\dots,X_n$, $\\text{Var}\\left(\\sum X_i\\right)=\\sum\\text{Var}(X_i)+2\\sum_{i<j}\\text{Cov}(X_i,X_j)$. The **covariance matrix** collects all variances and covariances.",
        "**The bivariate normal.** A pair $(X,Y)$ that is jointly normal is completely described by the means, variances and the correlation $\\rho$. For jointly normal variables, uncorrelated **does** imply independent.",
      ],
      proofs: [
        "**The shortcut formula.** $\\text{Cov}(X,Y)=E[XY-\\mu_YX-\\mu_XY+\\mu_X\\mu_Y]=E(XY)-\\mu_YE(X)-\\mu_XE(Y)+\\mu_X\\mu_Y=E(XY)-\\mu_X\\mu_Y$.",
        "**Variance of a sum.** $\\text{Var}(X+Y)=E[(X+Y-\\mu_X-\\mu_Y)^2]=E[(X-\\mu_X)^2]+E[(Y-\\mu_Y)^2]+2E[(X-\\mu_X)(Y-\\mu_Y)]=\\text{Var}(X)+\\text{Var}(Y)+2\\text{Cov}(X,Y)$.",
        "**Independence gives zero covariance.** For discrete independent variables, $E(XY)=\\sum_{x,y}xy\\,p_X(x)p_Y(y)=\\left(\\sum_xxp_X(x)\\right)\\left(\\sum_yyp_Y(y)\\right)=E(X)E(Y)$, so $\\text{Cov}(X,Y)=0$.",
        "**Zero covariance without independence.** Let $X$ be uniform on $\\{-1,0,1\\}$ and $Y=X^2$. Then $E(X)=0$ and $E(XY)=E(X^3)=0$, so $\\text{Cov}=0$. But $P(X=0,Y=1)=0\\neq\\frac13\\cdot\\frac23=P(X=0)P(Y=1)$, so they are dependent.",
        "**$|\\rho|\\leq1$.** For every real $t$, $0\\leq\\text{Var}(Y-tX)=\\text{Var}(Y)-2t\\,\\text{Cov}(X,Y)+t^2\\text{Var}(X)$. A quadratic in $t$ that is never negative has a non-positive discriminant: $4\\text{Cov}^2-4\\text{Var}(X)\\text{Var}(Y)\\leq0$, so $\\rho^2\\leq1$.",
        "**Law of total expectation (discrete).** $E\\big[E(Y\\mid X)\\big]=\\sum_xp_X(x)\\sum_yy\\frac{p(x,y)}{p_X(x)}=\\sum_x\\sum_yy\\,p(x,y)=E(Y)$.",
      ],
      example: [
        "**A discrete joint table.** $p(0,0)=.3$, $p(0,1)=.2$, $p(1,0)=.1$, $p(1,1)=.4$. Marginals: $P(X=1)=.5$ and $P(Y=1)=.6$. Then $E(XY)=p(1,1)=.4$, so $\\text{Cov}=.4-(.5)(.6)=.1$.",
        "Here $\\text{Var}(X)=.25$ and $\\text{Var}(Y)=.24$, so $\\rho=\\frac{.1}{\\sqrt{.25\\cdot.24}}\\approx.408$. They are not independent, since $p(0,0)=.3\\neq(.5)(.4)=.2$.",
        "**A continuous joint density.** $f(x,y)=x+y$ on the unit square. It integrates to $\\int_0^1\\left(x+\\frac12\\right)dx=1$. The marginal of $X$ is $f_X(x)=x+\\frac12$, so $E(X)=\\int_0^1x\\left(x+\\frac12\\right)dx=\\frac13+\\frac14=\\frac7{12}$, and likewise $E(Y)=\\frac7{12}$.",
        "$E(XY)=\\iint xy(x+y)\\,dx\\,dy=\\frac13\\cdot\\frac12+\\frac12\\cdot\\frac13=\\frac13$, so $\\text{Cov}=\\frac13-\\frac{49}{144}=-\\frac1{144}$. Also $\\text{Var}(X)=\\frac5{12}-\\frac{49}{144}=\\frac{11}{144}$, so $\\rho=\\frac{-1/144}{11/144}=-\\frac1{11}\\approx-.091$.",
      ],
      mistakes: [
        "Concluding that **zero covariance means independence** (true only for jointly normal variables).",
        "Using $\\text{Var}(X+Y)=\\text{Var}(X)+\\text{Var}(Y)$ when the variables are **correlated**.",
        "Forgetting the **factor of $2$** on the covariance term in the variance of a sum.",
        "Confusing the **marginal** $f_X(x)$ with a **conditional** density.",
        "Reading **covariance** as a measure of strength. It depends on the units, and correlation does not.",
      ],
      formulas: [
        "$p_X(x)=\\sum_yp(x,y)$; $f_X(x)=\\int f(x,y)\\,dy$",
        "$\\text{Cov}(X,Y)=E(XY)-E(X)E(Y)$",
        "$\\text{Var}(X+Y)=\\text{Var}(X)+\\text{Var}(Y)+2\\text{Cov}(X,Y)$",
        "$\\text{Cov}(aX+b,cY+d)=ac\\,\\text{Cov}(X,Y)$; $\\rho=\\frac{\\text{Cov}}{\\sigma_X\\sigma_Y}$",
        "$E(Y)=E\\big[E(Y\\mid X)\\big]$",
      ],
      deep: {
        intro: [
          "**Linear combinations.** For a vector $\\mathbf X$ with covariance matrix $\\Sigma$, the variance of $\\mathbf a^\\top\\mathbf X$ is $\\mathbf a^\\top\\Sigma\\mathbf a$. A covariance matrix is symmetric and positive semi-definite.",
          "**Conditional variance.** $\\text{Var}(Y)=E\\big[\\text{Var}(Y\\mid X)\\big]+\\text{Var}\\big(E(Y\\mid X)\\big)$: the total variance splits into the average variance within the groups plus the variance of the group means.",
          "**Best linear prediction.** The line $\\hat Y=\\mu_Y+\\rho\\frac{\\sigma_Y}{\\sigma_X}(X-\\mu_X)$ minimizes $E[(Y-a-bX)^2]$, and its error variance is $\\sigma_Y^2(1-\\rho^2)$.",
        ],
        key: [
          "**Positive semi-definite:** $\\mathbf a^\\top\\Sigma\\mathbf a\\geq0$ for every $\\mathbf a$, since it is a variance.",
          "**Law of total variance:** within-group variance plus between-group variance.",
          "**Prediction error:** $\\sigma_Y^2(1-\\rho^2)$ for the best linear predictor.",
        ],
        example: [
          "**Linear combination.** If $\\text{Var}(X)=4$, $\\text{Var}(Y)=9$ and $\\text{Cov}=3$, then $\\text{Var}(X-Y)=4+9-2(3)=7$.",
          "**Total variance.** Two groups with variance $4$ each and means $10$ and $14$ (equal sizes) have total variance $4+4=8$.",
          "**Prediction.** With $\\rho=.6$ and $\\sigma_Y=10$, the best linear predictor leaves error variance $100(1-.36)=64$.",
        ],
        mistakes: [
          "Using the wrong sign for the covariance term in $\\text{Var}(X-Y)$.",
          "Ignoring between-group differences when combining variances of groups.",
          "Treating the prediction error variance as $\\sigma_Y^2\\rho^2$.",
        ],
        formulas: [
          "$\\text{Var}(\\mathbf a^\\top\\mathbf X)=\\mathbf a^\\top\\Sigma\\mathbf a$",
          "$\\text{Var}(Y)=E[\\text{Var}(Y\\mid X)]+\\text{Var}(E[Y\\mid X])$",
          "error variance of best linear predictor $=\\sigma_Y^2(1-\\rho^2)$",
        ],
      },
      quiz: [
        mc("Basics", "The marginal mass function of $X$ is found by", "summing the joint mass function over $y$", ["multiplying by $y$", "dividing by $p_Y$", "integrating over $x$"], "$p_X(x)=\\sum_yp(x,y)$."),
        mc("Basics", "$X$ and $Y$ are independent if the joint mass function equals", "the product of the marginals", ["the sum of the marginals", "$1$", "the covariance"], "$p(x,y)=p_X(x)p_Y(y)$."),
        mc("Key ideas", "$\\text{Cov}(X,Y)=$", "$E(XY)-E(X)E(Y)$", ["$E(X)E(Y)$", "$E(X+Y)$", "$\\text{Var}(X)\\text{Var}(Y)$"], "The shortcut formula."),
        mc("Key ideas", "$\\text{Var}(X+Y)=$", "$\\text{Var}(X)+\\text{Var}(Y)+2\\text{Cov}(X,Y)$", ["$\\text{Var}(X)+\\text{Var}(Y)$", "$\\text{Var}(X)\\text{Var}(Y)$", "$\\text{Var}(X)-\\text{Var}(Y)$"], "Add the cross term."),
        mc("Worked examples", "In the table with $p(1,1)=.4$, $E(X)=.5$ and $E(Y)=.6$, the covariance is", "$.1$", ["$.4$", "$.3$", "$-.1$"], "$.4-.3$."),
        mc("Worked examples", "For $f(x,y)=x+y$ on the unit square, the marginal $f_X(x)$ is", "$x+\\frac12$", ["$x+1$", "$2x$", "$x$"], "$\\int_0^1(x+y)dy$."),
        mc("Worked examples", "For that density, the correlation is", "$-\\frac1{11}$", ["$0$", "$\\frac1{11}$", "$-1$"], "$\\frac{-1/144}{11/144}$.", true),
        mc("Theory and proofs", "$|\\rho|\\leq1$ follows from", "$\\text{Var}(Y-tX)\\geq0$ for all $t$", ["$\\text{Var}\\geq1$", "$E(XY)\\leq1$", "the law of large numbers"], "A non-negative quadratic has a non-positive discriminant."),
        mc("Theory and proofs", "If $X$ is uniform on $\\{-1,0,1\\}$ and $Y=X^2$, then", "$\\text{Cov}(X,Y)=0$ but they are dependent", ["they are independent", "$\\text{Cov}=1$", "$Y$ is constant"], "$E(X^3)=0$."),
        mc("Theory and proofs", "The law of total expectation says $E(Y)=$", "$E\\big[E(Y\\mid X)\\big]$", ["$E(Y\\mid X)$", "$E(X)E(Y)$", "$E(XY)$"], "Average the conditional means.", true),
        mc("Common mistakes", "Zero covariance implies independence", "only for jointly normal variables", ["always", "never", "only for discrete variables"], "In general it does not."),
        mc("Common mistakes", "For correlated $X$ and $Y$, $\\text{Var}(X+Y)=\\text{Var}(X)+\\text{Var}(Y)$ is", "false: a covariance term is missing", ["true", "true when $\\rho>0$", "true for large samples"], "Add $2\\text{Cov}$."),
        mc("Common mistakes", "A covariance of $200$ (in some units) compared with $2$ (in other units) shows that", "covariance depends on units, so use correlation to compare strength", ["the first relationship is stronger", "the second is stronger", "both are independent"], "Correlation has no units.", true),
        mc("Quick reference", "$\\text{Cov}(2X+1,\\,3Y-5)=$", "$6\\,\\text{Cov}(X,Y)$", ["$5\\,\\text{Cov}(X,Y)$", "$\\text{Cov}(X,Y)-4$", "$6\\,\\text{Cov}(X,Y)-4$"], "Constants drop out, scales multiply."),
        mc("Quick reference", "The correlation $\\rho$ equals $\\pm1$ exactly when", "$Y$ is a linear function of $X$", ["$X$ and $Y$ are independent", "$\\text{Cov}=0$", "the means are equal"], "Perfect linear dependence."),
      ],
    },
    {
      id: "moment-generating-functions",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Moment Generating Functions: Moments, Sums and Distributions",
      keywords: ["moment generating function definition", "moments from derivatives of the mgf", "mgf of a sum of independent variables", "uniqueness theorem for mgfs", "mgf of the normal distribution", "mgf of the poisson distribution", "mgf of the exponential distribution", "mgf of the binomial distribution", "chernoff bound from the mgf", "existence of the mgf near zero", "sketch of the central limit theorem with mgfs"],
      intro: [
        "The **moment generating function** (MGF) of a random variable $X$ is $M_X(t)=E\\left[e^{tX}\\right]$, defined for the values of $t$ for which this expectation is finite. For discrete $X$ it is $\\sum_xe^{tx}p(x)$ and for continuous $X$ it is $\\int e^{tx}f(x)\\,dx$.",
        "It packages **all the moments** of $X$ into one function, turns **sums of independent variables into products**, and, when it exists near $t=0$, it **determines the distribution**.",
        "These three facts make the MGF a standard tool for finding means and variances, for identifying the distribution of a sum, and for proving the central limit theorem.",
      ],
      key: [
        "**Moments from derivatives:** $E(X^k)=M_X^{(k)}(0)$. In particular $M_X(0)=1$, $E(X)=M_X'(0)$ and $E(X^2)=M_X''(0)$.",
        "**Linear change:** $M_{aX+b}(t)=e^{bt}M_X(at)$.",
        "**Independent sums:** if $X$ and $Y$ are independent then $M_{X+Y}(t)=M_X(t)M_Y(t)$.",
        "**Uniqueness:** if two random variables have MGFs that are equal and finite on an interval around $0$, they have the same distribution.",
        "**Common MGFs:** Bernoulli$(p)$: $1-p+pe^t$. Binomial$(n,p)$: $(1-p+pe^t)^n$. Poisson$(\\lambda)$: $e^{\\lambda(e^t-1)}$. Exponential$(\\lambda)$: $\\frac{\\lambda}{\\lambda-t}$ for $t<\\lambda$. Normal$(\\mu,\\sigma^2)$: $e^{\\mu t+\\sigma^2t^2/2}$.",
      ],
      theory: [
        "**Why it generates moments.** Expanding $e^{tX}=\\sum_{k\\geq0}\\frac{t^kX^k}{k!}$ and taking expectations gives $M_X(t)=\\sum_{k\\geq0}\\frac{E(X^k)}{k!}t^k$. So $E(X^k)$ is $k!$ times the coefficient of $t^k$.",
        "**Why sums become products.** For independent $X$ and $Y$, $e^{t(X+Y)}=e^{tX}e^{tY}$ and the expectation of a product of independent variables is the product of the expectations.",
        "**Identifying distributions.** To find the distribution of a sum, multiply the MGFs and recognize the result. For example, the product of Poisson MGFs is again of Poisson form, so a sum of independent Poissons is Poisson.",
        "**Limits of the tool.** Some distributions (such as the log-normal or the Cauchy) have no finite MGF on any interval around $0$ because their tails are too heavy. The **characteristic function** $E(e^{itX})$ always exists and plays the same role.",
        "**Tail bounds.** Since $e^{tx}$ is increasing, Markov's inequality gives the **Chernoff bound** $P(X\\geq a)\\leq e^{-ta}M_X(t)$ for every $t>0$, which can be minimized over $t$.",
      ],
      proofs: [
        "**Moments from derivatives.** Differentiating $M_X(t)=E\\left[e^{tX}\\right]$ under the expectation gives $M_X^{(k)}(t)=E\\left[X^ke^{tX}\\right]$, so $M_X^{(k)}(0)=E(X^k)$.",
        "**Independent sums.** $M_{X+Y}(t)=E\\left[e^{tX}e^{tY}\\right]=E\\left[e^{tX}\\right]E\\left[e^{tY}\\right]=M_X(t)M_Y(t)$, using independence.",
        "**Poisson.** $M(t)=\\sum_{k\\geq0}e^{tk}\\frac{e^{-\\lambda}\\lambda^k}{k!}=e^{-\\lambda}\\sum_k\\frac{(\\lambda e^t)^k}{k!}=e^{\\lambda(e^t-1)}$. Then $M'(t)=\\lambda e^tM(t)$ gives $E(X)=\\lambda$, and $M''(0)=\\lambda+\\lambda^2$ gives $\\text{Var}(X)=\\lambda$.",
        "**Sum of independent Poissons.** If $X\\sim\\text{Poisson}(a)$ and $Y\\sim\\text{Poisson}(b)$ are independent, then $M_{X+Y}(t)=e^{a(e^t-1)}e^{b(e^t-1)}=e^{(a+b)(e^t-1)}$, which is the MGF of $\\text{Poisson}(a+b)$. By uniqueness, $X+Y\\sim\\text{Poisson}(a+b)$.",
        "**Exponential.** $M(t)=\\int_0^\\infty e^{tx}\\lambda e^{-\\lambda x}dx=\\frac{\\lambda}{\\lambda-t}=\\sum_{k\\geq0}\\left(\\frac t\\lambda\\right)^k$ for $t<\\lambda$. Comparing with $\\sum\\frac{E(X^k)}{k!}t^k$ gives $E(X^k)=\\frac{k!}{\\lambda^k}$.",
        "**Normal.** For $Z\\sim N(0,1)$, $E\\left[e^{tZ}\\right]=\\int\\frac{1}{\\sqrt{2\\pi}}e^{tz-z^2/2}dz=e^{t^2/2}\\int\\frac{1}{\\sqrt{2\\pi}}e^{-(z-t)^2/2}dz=e^{t^2/2}$. Then $X=\\mu+\\sigma Z$ has $M_X(t)=e^{\\mu t}e^{\\sigma^2t^2/2}$. Sums of independent normals multiply to $e^{(\\mu_1+\\mu_2)t+(\\sigma_1^2+\\sigma_2^2)t^2/2}$, so they are normal.",
        "**Chernoff bound for the normal.** For $Z\\sim N(0,1)$ and $a>0$, $P(Z\\geq a)\\leq e^{-ta}e^{t^2/2}$. The exponent $-ta+\\frac{t^2}{2}$ is smallest at $t=a$, giving $P(Z\\geq a)\\leq e^{-a^2/2}$.",
        "**Sketch of the central limit theorem.** Let $Y_i=\\frac{X_i-\\mu}{\\sigma}$ have mean $0$ and variance $1$, so $M_Y(s)=1+\\frac{s^2}{2}+o(s^2)$. The standardized sum $Z_n=\\frac{1}{\\sqrt n}\\sum Y_i$ has $M_{Z_n}(t)=\\left[M_Y\\left(\\frac{t}{\\sqrt n}\\right)\\right]^n=\\left[1+\\frac{t^2}{2n}+o\\left(\\frac1n\\right)\\right]^n\\to e^{t^2/2}$, the MGF of $N(0,1)$.",
      ],
      example: [
        "**Binomial.** $M(t)=(1-p+pe^t)^n$, so $M'(t)=n(1-p+pe^t)^{n-1}pe^t$ and $E(X)=M'(0)=np$.",
        "**Poisson moments.** $M(t)=e^{\\lambda(e^t-1)}$ gives $E(X)=\\lambda$ and $E(X^2)=\\lambda+\\lambda^2$, so $\\text{Var}(X)=\\lambda$.",
        "**Exponential moments.** With $\\lambda=2$: $E(X)=\\frac12$, $E(X^2)=\\frac{2}{4}=\\frac12$ and $\\text{Var}(X)=\\frac12-\\frac14=\\frac14$.",
        "**A sum.** If $X\\sim\\text{Poisson}(3)$ and $Y\\sim\\text{Poisson}(4)$ are independent, then $X+Y\\sim\\text{Poisson}(7)$.",
        "**Chernoff versus truth.** For $a=2$, the bound gives $P(Z\\geq2)\\leq e^{-2}\\approx.135$, while the true value is $.0228$. The bound is valid but not tight.",
      ],
      mistakes: [
        "Using $M_{X+Y}=M_XM_Y$ when the variables are **not independent**.",
        "Forgetting that the MGF must be finite **on an interval around $0$** for the uniqueness theorem.",
        "Treating $M'(0)$ as the **variance**. It is the mean, and $M''(0)$ is the second moment.",
        "Assuming every distribution has an MGF. Heavy-tailed distributions may not.",
        "Writing $M_{aX}(t)=aM_X(t)$ instead of $M_X(at)$.",
      ],
      formulas: [
        "$M_X(t)=E\\left[e^{tX}\\right]$; $E(X^k)=M_X^{(k)}(0)$",
        "$M_{aX+b}(t)=e^{bt}M_X(at)$; $M_{X+Y}=M_XM_Y$ (independent)",
        "Poisson: $e^{\\lambda(e^t-1)}$; Normal: $e^{\\mu t+\\sigma^2t^2/2}$; Exponential: $\\frac{\\lambda}{\\lambda-t}$",
        "Chernoff: $P(X\\geq a)\\leq\\min_{t>0}e^{-ta}M_X(t)$",
        "$\\text{Var}(X)=M''(0)-\\left[M'(0)\\right]^2$",
      ],
      deep: {
        intro: [
          "**Cumulant generating function.** $K_X(t)=\\ln M_X(t)$ turns products into sums, so cumulants of independent sums add. Its first two derivatives at $0$ are the mean and the variance.",
          "**Gamma sums.** The MGF of $\\text{Exp}(\\lambda)$ raised to the power $n$ is $\\left(\\frac{\\lambda}{\\lambda-t}\\right)^n$, the MGF of a gamma distribution, so a sum of $n$ independent exponentials is gamma.",
          "**Large deviations.** Chernoff bounds show that the probability that a sum of independent variables exceeds its mean by a fixed fraction decays exponentially in $n$.",
        ],
        key: [
          "**Cumulant generating function:** $K(t)=\\ln M(t)$; $K'(0)=\\mu$ and $K''(0)=\\sigma^2$.",
          "**Gamma:** $M(t)=\\left(\\frac{\\lambda}{\\lambda-t}\\right)^n$.",
          "**Exponential decay of tails:** typical of sums of bounded independent variables.",
        ],
        example: [
          "**Cumulants of the normal.** $K(t)=\\mu t+\\frac{\\sigma^2t^2}{2}$, so $K'(0)=\\mu$, $K''(0)=\\sigma^2$ and all higher cumulants are $0$.",
          "**Poisson.** $K(t)=\\lambda(e^t-1)$ gives $K'(0)=K''(0)=\\lambda$.",
          "**Coin flips.** For $n=100$ fair flips, $P(\\text{at least }70\\text{ heads})\\leq e^{-2n(0.2)^2}=e^{-8}\\approx3.4\\times10^{-4}$ by Hoeffding's bound.",
        ],
        mistakes: [
          "Adding MGFs instead of multiplying them for a sum.",
          "Taking the logarithm of a function that is not an MGF.",
          "Using a Chernoff bound as if it were the exact probability.",
        ],
        formulas: [
          "$K(t)=\\ln M(t)$; independent sums add $K$",
          "$K'(0)=E(X)$, $K''(0)=\\text{Var}(X)$",
          "Hoeffding: $P(\\bar X-\\mu\\geq\\varepsilon)\\leq e^{-2n\\varepsilon^2}$ for $X_i\\in[0,1]$",
        ],
      },
      quiz: [
        mc("Basics", "The MGF of $X$ is defined as", "$E\\left[e^{tX}\\right]$", ["$e^{E(X)}$", "$E(tX)$", "$E(X)^t$"], "A function of $t$."),
        mc("Basics", "$M_X(0)=$", "$1$", ["$0$", "$E(X)$", "undefined"], "$E[e^0]=1$."),
        mc("Key ideas", "$E(X)$ equals", "$M_X'(0)$", ["$M_X(0)$", "$M_X''(0)$", "$M_X(1)$"], "The first derivative at $0$."),
        mc("Key ideas", "For independent $X$ and $Y$, $M_{X+Y}(t)=$", "$M_X(t)M_Y(t)$", ["$M_X(t)+M_Y(t)$", "$M_X(t)-M_Y(t)$", "$M_X(M_Y(t))$"], "Sums become products."),
        mc("Worked examples", "For the binomial, $M'(0)$ equals", "$np$", ["$p$", "$n$", "$np(1-p)$"], "The mean."),
        mc("Worked examples", "If $X\\sim\\text{Poisson}(3)$ and $Y\\sim\\text{Poisson}(4)$ are independent, then $X+Y$ is", "$\\text{Poisson}(7)$", ["$\\text{Poisson}(12)$", "$\\text{Poisson}(1)$", "normal"], "The MGFs multiply: exponents add."),
        mc("Worked examples", "For $\\text{Exp}(2)$, the second moment is", "$\\frac12$", ["$\\frac14$", "$2$", "$1$"], "$\\frac{2!}{2^2}$.", true),
        mc("Theory and proofs", "Why does $M_X^{(k)}(0)=E(X^k)$?", "differentiating $E[e^{tX}]$ gives $E[X^ke^{tX}]$", ["because $e^0=0$", "because $M$ is linear", "by the central limit theorem"], "Then set $t=0$."),
        mc("Theory and proofs", "The Chernoff bound for $Z\\sim N(0,1)$ gives $P(Z\\geq a)\\leq$", "$e^{-a^2/2}$", ["$e^{a^2/2}$", "$\\frac{1}{a}$", "$e^{-a}$"], "Minimize $-ta+\\frac{t^2}{2}$ at $t=a$."),
        mc("Theory and proofs", "In the CLT sketch, $\\left[1+\\frac{t^2}{2n}\\right]^n$ tends to", "$e^{t^2/2}$", ["$1$", "$e^{t^2}$", "$0$"], "The MGF of the standard normal.", true),
        mc("Common mistakes", "For dependent $X$ and $Y$, $M_{X+Y}=M_XM_Y$ is", "not guaranteed", ["always true", "true for large samples", "true for normal variables only"], "It needs independence."),
        mc("Common mistakes", "Which distribution has no MGF on any interval around $0$?", "the Cauchy distribution", ["the normal distribution", "the Poisson distribution", "the exponential distribution"], "Its tails are too heavy."),
        mc("Common mistakes", "$M_{aX}(t)=$", "$M_X(at)$", ["$aM_X(t)$", "$M_X(t)^a$", "$M_X(t)+a$"], "The scale enters the argument.", true),
        mc("Quick reference", "The MGF of $N(\\mu,\\sigma^2)$ is", "$e^{\\mu t+\\sigma^2t^2/2}$", ["$e^{\\mu t}$", "$e^{\\sigma^2t}$", "$\\mu e^{\\sigma t}$"], "Exponent is quadratic in $t$."),
        mc("Quick reference", "The MGF of $\\text{Exp}(\\lambda)$ is", "$\\frac{\\lambda}{\\lambda-t}$ for $t<\\lambda$", ["$\\lambda e^{-\\lambda t}$", "$e^{\\lambda t}$", "$\\frac{1}{\\lambda}$"], "Only defined for $t<\\lambda$."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const normals = (() => {
    const c = chart({ x: [-6, 6], y: [0, 0.46], pad: { l: 20, r: 16, t: 28, b: 44 } });
    const pdf = (m, s) => (x) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
    return c.wrap(c.axes({ xlabel: "x", origin: false, xticks: [[-4], [-2], [0], [2], [4]], yticks: [] }) +
      c.curve(pdf(0, 1), "fg-a", { from: -6, to: 6 }) + c.curve(pdf(0, 2), "fg-b", { from: -6, to: 6 }) + c.curve(pdf(2, 1), "fg-c", { from: -6, to: 6 }) +
      c.text(-0.5, 0.42, "N(0, 1)", label("fg-ta", "end", 11)) + c.text(-2.4, 0.13, "N(0, 4): wider and flatter", label("fg-tb", "end", 11)) + c.text(2.9, 0.35, "N(2, 1): shifted right", label("fg-tc", "start", 11)),
      "Three normal density curves: the standard normal, a wider and flatter normal with variance four, and a normal with mean two shifted to the right");
  })();
  const memoryless = (() => {
    const c = chart({ x: [0, 1.5], y: [0, 1.08], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const S = (t) => Math.exp(-3 * t);
    return c.wrap(c.axes({ xlabel: "hours", ylabel: "probability of waiting longer than this", origin: false, xticks: [[0.5], [1], [1.5]], yticks: [[0.25], [0.5], [0.75], [1]] }) +
      c.curve(S, "fg-a", { from: 0, to: 1.5 }) + c.curve((u) => S(1 / 3 + u) / S(1 / 3), "fg-b", { from: 0, to: 1.15 }) +
      c.line(0.5, 0, 0.5, S(0.5), "fg-grid", true) +
      c.text(0.55, 0.3, "0.223 at 30 min", label("fg-t", "start", 11)) + c.text(1.45, 0.75, "S(t) = e^(-3t)", label("fg-ta", "end", 12)) + c.text(1.45, 0.62, "same curve after waiting 20 min", label("fg-tb", "end", 11)),
      "The survival curve of an exponential waiting time with rate three per hour, together with the conditional survival curve after having already waited twenty minutes, which is identical, illustrating memorylessness");
  })();
  FIGURES["normal-and-exponential-distributions"] = [
    { section: "Key ideas", caption: "Normal densities: the mean shifts the curve, the variance widens it.", svg: normals },
    { section: "Worked examples", caption: "Memorylessness: after waiting 20 minutes, the survival curve of the remaining wait is the same curve.", svg: memoryless },
  ];

  const jointTable = (() => {
    const cells = [[0.3, 0.2], [0.1, 0.4]];
    const px = [0.5, 0.5], py = [0.4, 0.6];
    let inner = text(280, 16, "A joint distribution and its marginals", label("fg-ta", "middle", 14)) + text(140, 44, "Y = 0", label("fg-tm", "middle", 11)) + text(240, 44, "Y = 1", label("fg-tm", "middle", 11)) + text(325, 44, "P(X = x)", label("fg-tm", "middle", 11));
    cells.forEach((row, i) => {
      inner += text(70, 84 + i * 56, "X = " + i, label("fg-tm", "end", 11));
      row.forEach((v, j) => { inner += rect(90 + j * 100, 56 + i * 56, 96, 52, v >= 0.3 ? "fg-fill-b" : "fg-fill-a", 4) + text(138 + j * 100, 88 + i * 56, v.toFixed(1), label("fg-t", "middle", 15)); });
      inner += text(325, 88 + i * 56, px[i].toFixed(1), label("fg-ta", "middle", 14));
    });
    inner += text(70, 190, "P(Y = y)", label("fg-tm", "end", 11)) + text(138, 192, py[0].toFixed(1), label("fg-ta", "middle", 14)) + text(238, 192, py[1].toFixed(1), label("fg-ta", "middle", 14)) +
      text(280, 222, "E(XY) = .4, E(X) = .5, E(Y) = .6, so Cov = .4 - .3 = .1", label("fg-tb", "middle", 12)) + text(280, 240, "Not independent: p(0,0) = .3 but .5 x .4 = .2", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A two by two table of joint probabilities point three, point two, point one and point four, with marginal sums on the right and bottom and the covariance of point one", { w: 560, h: 252 });
  })();
  const uncorr = (() => {
    const c = chart({ x: [-1.5, 1.5], y: [-0.2, 1.3], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "X", ylabel: "Y = X²", origin: true, xticks: [[-1], [0], [1]], yticks: [[0.5], [1]] }) + c.curve((x) => x * x, "fg-a", { from: -1.2, to: 1.2 }) +
      [[-1, 1], [0, 0], [1, 1]].map(([x, y]) => c.text(x, y - 0.03, "●", label("fg-tb", "middle", 15))).join("") +
      c.text(0, 1.18, "X uniform on {-1, 0, 1}", label("fg-tm", "middle", 10)) + c.text(0, 1.04, "Cov(X, Y) = 0", label("fg-tb", "middle", 11)) + c.text(0, 0.9, "but Y is determined by X", label("fg-tb", "middle", 11)),
      "A parabola y equals x squared with three marked points at x minus one, zero and one, showing that X and Y are uncorrelated even though Y is completely determined by X");
  })();
  FIGURES["joint-distributions-and-covariance"] = [
    { section: "Key ideas", caption: "A joint table gives the marginals by summing rows and columns.", svg: jointTable },
    { section: "Worked examples", caption: "Zero covariance does not imply independence.", svg: uncorr },
  ];

  const mgfs = (() => {
    const c = chart({ x: [-1.5, 2.2], y: [0, 6], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "t", ylabel: "M(t)", origin: false, xticks: [[-1], [0], [1], [2]], yticks: [[1], [2], [4]] }) +
      c.curve((t) => Math.exp(t * t / 2), "fg-a", { from: -1.5, to: 2.2 }) + c.curve((t) => 2 / (2 - t), "fg-b", { from: -1.5, to: 1.85 }) + c.curve((t) => (1 + Math.exp(t)) / 2, "fg-c", { from: -1.5, to: 2.2 }) +
      c.line(0, 0, 0, 6, "fg-grid", true) +
      c.text(-1.4, 5.6, "all curves pass through (0, 1)", label("fg-tm", "start", 10)) + c.text(-1.4, 4.4, "Normal(0, 1): e^(t²/2)", label("fg-ta", "start", 10)) + c.text(1.0, 5.4, "Exp(2): 2/(2 - t), t < 2", label("fg-tb", "end", 10)) + c.text(0.4, 0.3, "Bernoulli(.5): (1 + e^t)/2", label("fg-tc", "start", 10)),
      "Three moment generating functions plotted for t between minus one and a half and two point two: the standard normal e to the t squared over two, the exponential with rate two which grows without bound as t approaches two, and the Bernoulli one half, all equal to one at t equals zero");
  })();
  const chernoff = (() => {
    const c = chart({ x: [0, 4], y: [0, 1.05], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "a", ylabel: "probability", origin: false, xticks: [[1], [2], [3], [4]], yticks: [[0.25], [0.5], [0.75], [1]] }) +
      c.curve((a) => Math.exp(-a * a / 2), "fg-b", { from: 0, to: 4 }) + c.curve((a) => upperTail(a), "fg-a", { from: 0, to: 4 }) +
      c.line(2, 0, 2, Math.exp(-2), "fg-grid", true) +
      c.text(2.1, 0.5, "Chernoff bound e^(-a²/2)", label("fg-tb", "start", 11)) + c.text(2.1, 0.12, "true P(Z ≥ a)", label("fg-ta", "start", 11)) + c.text(2.05, 0.28, "a = 2: 0.135 vs 0.0228", label("fg-tm", "start", 10)),
      "Two curves against a: the Chernoff bound e to the minus a squared over two, which lies above the true upper tail probability of a standard normal, shown with the values zero point one three five and zero point zero two two eight at a equal to two");
  })();
  FIGURES["moment-generating-functions"] = [
    { section: "Key ideas", caption: "MGFs of three distributions: each equals 1 at t = 0, and the slope there is the mean.", svg: mgfs },
    { section: "Worked examples", caption: "A Chernoff bound from the MGF is valid but not tight.", svg: chernoff },
  ];
})();
