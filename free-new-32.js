// Free-response questions for guides added after the first library (batch 32: statistics, undergraduate, estimation).

Object.assign(FREE_RESPONSE, {
  "method-of-moments-estimation": [
    fr(
      "A sample of waiting times is modeled as Gamma with shape $\\alpha$ and rate $\\beta$ (mean $\\frac\\alpha\\beta$, variance $\\frac\\alpha{\\beta^2}$). The sample has mean $\\bar x=6$ and $m_2=\\frac1n\\sum(x_i-\\bar x)^2=12$. Derive the moment estimators, evaluate them, and check that the fitted distribution reproduces the sample mean and variance. Why does the method use two equations here?",
      "Set $\\frac\\alpha\\beta=\\bar x$ and $\\frac\\alpha{\\beta^2}=m_2$. Dividing the first by the second gives $\\beta=\\frac{\\bar x}{m_2}$, and substituting back, $\\alpha=\\beta\\bar x=\\frac{\\bar x^2}{m_2}$.",
      "With $\\bar x=6$ and $m_2=12$: $\\hat\\beta=\\frac6{12}=0.5$ and $\\hat\\alpha=\\frac{36}{12}=3$. **Check:** the fitted mean is $\\frac{3}{0.5}=6$ and the fitted variance is $\\frac{3}{0.25}=12$, matching the sample values, as the method requires by construction.",
      "There are **two unknown parameters**, so we need two equations; matching only the mean would leave a whole line of $(\\alpha,\\beta)$ pairs with $\\frac\\alpha\\beta=6$ (for example $(6,1)$ and $(12,2)$), which have very different shapes. The second moment (or variance) pins down the spread and so the shape. Note that $m_2$ uses the divisor $n$ (the second central moment), not $n-1$, though for moderate $n$ the difference is small.",
    ),
    fr(
      "Data $1,2,9$ come from a uniform distribution on $(0,\\theta)$. Find the moment estimate of $\\theta$ and explain what is wrong with it. Then, for $n=10$, compare the MSE of $2\\bar x$ and of the sample maximum $M$, using $\\text{Var}(2\\bar x)=\\frac{\\theta^2}{3n}$ and $\\text{MSE}(M)=\\frac{2\\theta^2}{(n+1)(n+2)}$.",
      "$E(X)=\\frac\\theta2$, so the moment estimator is $\\hat\\theta=2\\bar x$. Here $\\bar x=4$ and $\\hat\\theta=8$. But the sample contains the value $9$, which is impossible if $\\theta=8$: the moment estimate is **below an observation**, so it is not a possible value of the parameter. Although $2\\bar x$ is unbiased on average, in any given sample it can fall below the maximum.",
      "For $n=10$: $\\text{MSE}(2\\bar x)=\\frac{\\theta^2}{30}=.0333\\theta^2$ (it is unbiased, so MSE equals the variance), and $\\text{MSE}(M)=\\frac{2\\theta^2}{11\\cdot12}=.0152\\theta^2$. The maximum has less than half the MSE, even though it is biased (its mean is $\\frac{10}{11}\\theta$).",
      "The gap widens with $n$: $\\text{MSE}(2\\bar x)$ falls like $\\frac1n$ but $\\text{MSE}(M)$ falls like $\\frac1{n^2}$. The reason is that the maximum uses the data much more efficiently: the largest observation tells directly how far the distribution extends, whereas the mean mixes all the values. This is an example where maximum likelihood (here the maximum) is far better than the method of moments, and where the biased estimator wins on MSE. Multiplying $M$ by $\\frac{n+1}{n}$ removes the bias and gives variance $\\frac{\\theta^2}{n(n+2)}$.",
    ),
  ],
  "bias-variance-and-mean-squared-error-of-estimators": [
    fr(
      "Prove that $S^2=\\frac1{n-1}\\sum(X_i-\\bar X)^2$ is an unbiased estimator of $\\sigma^2$, and verify with the population $\\{0,2\\}$ sampled with replacement in pairs ($n=2$). Then compute the standard error of the mean for the data $2,4,6,8$.",
      "**Proof.** Write $X_i-\\bar X=(X_i-\\mu)-(\\bar X-\\mu)$. Squaring and summing, the cross terms combine to give $\\sum(X_i-\\bar X)^2=\\sum(X_i-\\mu)^2-n(\\bar X-\\mu)^2$. Taking expectations, $E\\sum(X_i-\\mu)^2=n\\sigma^2$ and $E(\\bar X-\\mu)^2=\\text{Var}(\\bar X)=\\frac{\\sigma^2}n$, so the expectation is $n\\sigma^2-\\sigma^2=(n-1)\\sigma^2$. Dividing by $n-1$ gives $E(S^2)=\\sigma^2$. With divisor $n$ the mean is $\\frac{n-1}{n}\\sigma^2$, a bias of $-\\frac{\\sigma^2}{n}$.",
      "**Check.** The population $\\{0,2\\}$ has mean $1$ and variance $\\sigma^2=1$. The four equally likely samples $(0,0),(0,2),(2,0),(2,2)$ have sample variances (divisor $n-1=1$) of $0,2,2,0$, averaging $1=\\sigma^2$. With divisor $n=2$ they are $0,1,1,0$, averaging $.5$, which is $\\frac{n-1}n\\sigma^2$.",
      "**Standard error.** For $2,4,6,8$, $\\bar x=5$ and $\\text{SSD}=9+1+1+9=20$, so $S^2=\\frac{20}{3}=6.67$ and $S=2.58$. The standard error of the mean is $\\frac{S}{\\sqrt n}=\\frac{2.58}{2}=1.29$. It estimates how much sample means would vary from sample to sample, not how much individual values vary (that is $S$).",
    ),
    fr(
      "For $n=10$ normal observations, compare the mean squared errors of $\\frac{\\text{SSD}}{c}$ for $c=9,10,11$ as estimators of $\\sigma^2$, using $\\text{MSE}=\\sigma^4\\frac{2(n-1)+(n-1-c)^2}{c^2}$. Which is best, and why is the unbiased choice not the best? Also explain why $S$ is a biased estimator of $\\sigma$ even though $S^2$ is unbiased.",
      "With $n-1=9$: for $c=9$, $\\text{MSE}=\\frac{18+0}{81}\\sigma^4=.222\\sigma^4$. For $c=10$, $\\frac{18+1}{100}=.190\\sigma^4$. For $c=11$, $\\frac{18+4}{121}=.182\\sigma^4$. The divisor $c=n+1=11$ is the best of these (it minimizes the MSE for normal data), and the unbiased divisor $9$ is the worst of the three.",
      "The reason is the bias-variance tradeoff: $\\text{MSE}=\\text{variance}+\\text{bias}^2$. A larger divisor shrinks the estimate toward $0$, which introduces a bias (negative) but reduces the variance, since the variance of $\\frac{\\text{SSD}}{c}$ is $\\frac{2(n-1)\\sigma^4}{c^2}$. Up to $c=n+1$ the reduction in variance outweighs the added squared bias, so the total MSE falls. All three estimators are consistent, and the differences vanish as $n$ grows.",
      "**Why $S$ is biased.** The square root is a strictly concave function, so by Jensen's inequality $E(S)=E\\left(\\sqrt{S^2}\\right)<\\sqrt{E(S^2)}=\\sigma$ whenever $S^2$ is not constant. Thus $S$ underestimates $\\sigma$ on average, though not by much for moderate $n$. Unbiasedness is a property of an estimator for a specific quantity: it does not survive a nonlinear transformation, so there is no estimator of $\\sigma$ that is unbiased for every distribution by simply taking the square root.",
    ),
  ],
});
