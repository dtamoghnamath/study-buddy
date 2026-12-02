// Free-response questions for guides added after the first library (batch 29: statistics, undergraduate, probability distributions).

Object.assign(FREE_RESPONSE, {
  "normal-and-exponential-distributions": [
    fr(
      "Test scores are modeled as $X\\sim N(100,15^2)$. Find $P(X>130)$, $P(85<X<115)$ and the score at the $90$th percentile. Explain why standardizing lets one table serve every normal distribution, using the transformation property of the normal.",
      "Standardize with $Z=\\frac{X-100}{15}$. For $P(X>130)$, $z=\\frac{130-100}{15}=2$ and $P(Z>2)=1-\\Phi(2)=1-.9772=.0228$. For $P(85<X<115)$, the limits are $z=-1$ and $z=1$, so the probability is $\\Phi(1)-\\Phi(-1)=.8413-.1587=.6827$.",
      "For the $90$th percentile, we need $\\Phi(z)=.90$, which gives $z\\approx1.2816$. Then $x=\\mu+z\\sigma=100+1.2816(15)\\approx119.2$.",
      "**Why one table suffices.** If $Z\\sim N(0,1)$ then $\\mu+\\sigma Z\\sim N(\\mu,\\sigma^2)$, because $P(\\mu+\\sigma Z\\leq x)=\\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)$, and differentiating gives the normal density with mean $\\mu$ and variance $\\sigma^2$. Conversely, every $N(\\mu,\\sigma^2)$ variable is of this form, so $P(X\\leq x)=\\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)$. A single table of $\\Phi$ therefore gives the probabilities of every normal distribution, after dividing by $\\sigma$ (not $\\sigma^2$) and subtracting $\\mu$.",
    ),
    fr(
      "Calls arrive at a rate of $3$ per hour, so the waiting time $T$ for the next call is $\\text{Exp}(3)$ hours. Find the mean wait and $P(T>\\frac12)$. Then prove that the exponential distribution is memoryless and use it to find the probability of waiting at least $30$ more minutes after already waiting $20$ minutes.",
      "The mean wait is $\\frac1\\lambda=\\frac13$ hour, or $20$ minutes. Since $P(T>t)=e^{-\\lambda t}$, $P(T>\\frac12)=e^{-3/2}=e^{-1.5}\\approx.2231$.",
      "**Memorylessness.** For $s,t\\geq0$, $P(T>s+t\\mid T>s)=\\frac{P(T>s+t)}{P(T>s)}=\\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}}=e^{-\\lambda t}=P(T>t)$. The conditional survival depends only on $t$, not on how long we have waited.",
      "After $20$ minutes ($s=\\frac13$ hour), the probability of waiting at least $30$ more minutes ($t=\\frac12$) is $P(T>\\frac12)=e^{-1.5}\\approx.2231$, the same as at the start. Intuitively, a Poisson process has no memory: calls come independently of the past, so the time already spent waiting makes the next call neither more nor less imminent. This differs from a lifetime that wears out, where the longer an item has survived, the shorter its remaining life.",
    ),
  ],
  "joint-distributions-and-covariance": [
    fr(
      "Let $(X,Y)$ have joint density $f(x,y)=x+y$ on the unit square $0\\leq x,y\\leq1$. Verify that it is a density, find the marginal of $X$, then compute $E(X)$, $E(XY)$, $\\text{Cov}(X,Y)$ and the correlation $\\rho$.",
      "The integral is $\\int_0^1\\int_0^1(x+y)\\,dy\\,dx=\\int_0^1\\left(x+\\frac12\\right)dx=\\frac12+\\frac12=1$, and $f\\geq0$, so it is a density. The marginal of $X$ is $f_X(x)=\\int_0^1(x+y)\\,dy=x+\\frac12$, and by symmetry $f_Y(y)=y+\\frac12$.",
      "$E(X)=\\int_0^1x\\left(x+\\frac12\\right)dx=\\frac13+\\frac14=\\frac7{12}$, and likewise $E(Y)=\\frac7{12}$. $E(XY)=\\int_0^1\\int_0^1xy(x+y)\\,dx\\,dy=\\int_0^1\\int_0^1(x^2y+xy^2)\\,dx\\,dy=\\frac13\\cdot\\frac12+\\frac12\\cdot\\frac13=\\frac13$. So $\\text{Cov}(X,Y)=\\frac13-\\left(\\frac7{12}\\right)^2=\\frac{48}{144}-\\frac{49}{144}=-\\frac1{144}$.",
      "For the correlation, $E(X^2)=\\int_0^1x^2\\left(x+\\frac12\\right)dx=\\frac14+\\frac16=\\frac5{12}$, so $\\text{Var}(X)=\\frac5{12}-\\frac{49}{144}=\\frac{11}{144}$, the same for $Y$. Then $\\rho=\\frac{-1/144}{11/144}=-\\frac1{11}\\approx-0.091$: a weak negative association. The variables are not independent, since $f(x,y)=x+y$ does not factor into a function of $x$ times a function of $y$.",
    ),
    fr(
      "A joint table has $p(0,0)=.3$, $p(0,1)=.2$, $p(1,0)=.1$ and $p(1,1)=.4$. Find the marginals, the covariance and the correlation, and decide whether $X$ and $Y$ are independent. Then give an example of variables with zero covariance that are not independent, and say what is special about jointly normal variables.",
      "The marginals are $P(X=0)=.5$, $P(X=1)=.5$, $P(Y=0)=.4$ and $P(Y=1)=.6$. Then $E(X)=.5$, $E(Y)=.6$, and $E(XY)=p(1,1)=.4$, so $\\text{Cov}(X,Y)=.4-(.5)(.6)=.1$. Also $\\text{Var}(X)=.25$ and $\\text{Var}(Y)=.24$, so $\\rho=\\frac{.1}{\\sqrt{.25\\cdot.24}}=\\frac{.1}{.2449}\\approx.408$.",
      "They are **not independent**: independence would need $p(0,0)=P(X=0)P(Y=0)=(.5)(.4)=.2$, but $p(0,0)=.3$. A positive covariance already rules out independence.",
      "**Zero covariance without independence.** Let $X$ be uniform on $\\{-1,0,1\\}$ and $Y=X^2$. Then $E(X)=0$ and $E(XY)=E(X^3)=0$, so $\\text{Cov}=0$. Yet $P(X=0,Y=1)=0\\neq P(X=0)P(Y=1)=\\frac13\\cdot\\frac23$, and $Y$ is a function of $X$. Covariance detects only linear association. For a **jointly normal** pair, the joint distribution is determined by the means, variances and $\\rho$, and $\\rho=0$ makes the joint density factor, so uncorrelated does imply independent in that case alone.",
    ),
  ],
  "moment-generating-functions": [
    fr(
      "Find the MGF of a Poisson$(\\lambda)$ variable, use it to find the mean and variance, and use it to show that the sum of independent Poisson$(a)$ and Poisson$(b)$ variables is Poisson$(a+b)$.",
      "$M(t)=\\sum_{k\\geq0}e^{tk}\\frac{e^{-\\lambda}\\lambda^k}{k!}=e^{-\\lambda}\\sum_{k\\geq0}\\frac{(\\lambda e^t)^k}{k!}=e^{-\\lambda}e^{\\lambda e^t}=e^{\\lambda(e^t-1)}$.",
      "Differentiating, $M'(t)=\\lambda e^tM(t)$, so $E(X)=M'(0)=\\lambda$. Then $M''(t)=\\lambda e^tM(t)+\\lambda^2e^{2t}M(t)$, so $E(X^2)=M''(0)=\\lambda+\\lambda^2$ and $\\text{Var}(X)=E(X^2)-[E(X)]^2=\\lambda$. The mean and variance of a Poisson variable are both $\\lambda$.",
      "For independent $X\\sim\\text{Poisson}(a)$ and $Y\\sim\\text{Poisson}(b)$, $M_{X+Y}(t)=M_X(t)M_Y(t)=e^{a(e^t-1)}e^{b(e^t-1)}=e^{(a+b)(e^t-1)}$. This is the MGF of $\\text{Poisson}(a+b)$. Since an MGF that is finite near $0$ determines the distribution, $X+Y\\sim\\text{Poisson}(a+b)$. Independence was used to turn the expectation of $e^{t(X+Y)}$ into a product.",
    ),
    fr(
      "Derive the Chernoff bound $P(Z\\geq a)\\leq e^{-a^2/2}$ for a standard normal $Z$, and compare it with the exact value for $a=2$. Then sketch how the moment generating function can be used to show that standardized sums approach a normal distribution.",
      "Since $e^{tx}$ is increasing for $t>0$, Markov's inequality gives $P(Z\\geq a)=P(e^{tZ}\\geq e^{ta})\\leq\\frac{E[e^{tZ}]}{e^{ta}}=e^{-ta}e^{t^2/2}$, using the normal MGF $e^{t^2/2}$. The exponent $-ta+\\frac{t^2}{2}$ is smallest when $t=a$, giving $P(Z\\geq a)\\leq e^{-a^2/2}$.",
      "For $a=2$ the bound is $e^{-2}\\approx.135$, while the exact tail is $P(Z\\geq2)\\approx.0228$. The bound is valid but not tight (about $6$ times too large), though it captures the correct speed of decay in the exponent, which is why such bounds are used when only rough control is needed.",
      "**Sketch of the CLT.** Let $Y_i=\\frac{X_i-\\mu}{\\sigma}$ with mean $0$ and variance $1$, so $M_Y(s)=1+\\frac{s^2}{2}+o(s^2)$. The standardized sum $Z_n=\\frac{1}{\\sqrt n}\\sum Y_i$ has MGF $\\left[M_Y\\left(\\frac{t}{\\sqrt n}\\right)\\right]^n=\\left[1+\\frac{t^2}{2n}+o\\left(\\frac1n\\right)\\right]^n\\to e^{t^2/2}$ as $n\\to\\infty$, which is the MGF of $N(0,1)$. By the continuity theorem for MGFs, the distribution of $Z_n$ converges to the standard normal. A complete proof requires the MGF to exist (otherwise the characteristic function is used) and the continuity theorem.",
    ),
  ],
});
