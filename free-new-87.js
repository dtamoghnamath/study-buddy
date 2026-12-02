// Free-response questions for guides added after the first library (batch 87: mathematics, undergraduate, Probability theory).

(() => {
  Object.assign(FREE_RESPONSE, {
    "random-variables-expectation-variance-pmf-pdf-cdf-lotus-indicator-method": [
      fr(
        "(a) Compute the expectation and variance of a fair die roll. (b) Compute the mean and variance of an Exponential$(\\lambda)$ variable. (c) State LOTUS and linearity and explain whether independence is needed.",
        "**(a)** $E[X]=\\frac{21}6=3.5$, $E[X^2]=\\frac{91}6$, so $\\operatorname{Var}X=\\frac{91}6-\\frac{49}4=\\frac{35}{12}\\approx2.917$.",
        "**(b)** $E[X]=\\int_0^\\infty x\\lambda e^{-\\lambda x}\\,dx=\\frac1\\lambda$ (by parts), $E[X^2]=\\frac2{\\lambda^2}$, so $\\operatorname{Var}X=\\frac1{\\lambda^2}$.",
        "**(c)** LOTUS: $E[g(X)]=\\sum g(x)p(x)$ or $\\int g(x)f(x)\\,dx$. Linearity: $E[aX+bY]=aE[X]+bE[Y]$, which needs no independence (independence is needed only for $E[XY]=E[X]E[Y]$ and for variances to add).",
      ),
      fr(
        "(a) Use indicators to find the expected number of fixed points of a random permutation of $n$ items. (b) Find the expected number of rolls to see every face of a die. (c) State Markov's and Chebyshev's inequalities and apply Markov to $P(X\\ge6)$ for a die.",
        "**(a)** Let $I_j=1$ if item $j$ is fixed, $P=\\frac1n$. Then $E=\\sum E[I_j]=n\\cdot\\frac1n=1$ for every $n$.",
        "**(b)** The waits for each new face are geometric with means $1,\\frac65,\\frac32,2,3,6$, so $E=14.7=6\\left(1+\\frac12+\\cdots+\\frac16\\right)$.",
        "**(c)** Markov: $P(X\\ge a)\\le\\frac{E[X]}a$ for $X\\ge0$; Chebyshev: $P(|X-\\mu|\\ge k\\sigma)\\le\\frac1{k^2}$. For a die, $P(X\\ge6)=\\frac16\\le\\frac{3.5}6=0.583$.",
      ),
    ],
    "common-distributions-discrete-continuous-families-relationships-poisson-limit-memorylessness": [
      fr(
        "(a) Give the pmf, mean and variance of Binomial$(n,p)$ and compute $P(X=3)$ for $n=10$, $p=0.3$. (b) Give the pmf, mean and variance of Poisson$(\\lambda)$. (c) Show the Poisson limit of the binomial.",
        "**(a)** $\\binom nkp^k(1-p)^{n-k}$, $np$, $np(1-p)$. For $n=10$, $p=0.3$: $\\binom{10}3(0.3)^3(0.7)^7=0.2668$.",
        "**(b)** $e^{-\\lambda}\\frac{\\lambda^k}{k!}$, with mean $\\lambda$ and variance $\\lambda$.",
        "**(c)** With $p=\\frac\\lambda n$: $\\binom nkp^k(1-p)^{n-k}=\\frac{\\lambda^k}{k!}\\cdot\\frac{n(n-1)\\cdots(n-k+1)}{n^k}\\left(1-\\frac\\lambda n\\right)^{n-k}\\to\\frac{\\lambda^k}{k!}e^{-\\lambda}$.",
      ),
      fr(
        "(a) Prove the memoryless property of the exponential and give the discrete analogue. (b) Explain why the sum of $k$ independent Exponential$(\\lambda)$ variables is Gamma$(k,\\lambda)$ and give its mean and variance. (c) Give the mean and variance of Beta$(2,5)$ and Uniform$(0,1)$.",
        "**(a)** $P(X>s+t\\mid X>s)=\\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}}=e^{-\\lambda t}=P(X>t)$. The geometric distribution is the discrete memoryless distribution.",
        "**(b)** The mgf of Exponential$(\\lambda)$ is $\\frac\\lambda{\\lambda-t}$, so a sum of $k$ independent copies has mgf $\\left(\\frac\\lambda{\\lambda-t}\\right)^k$, the mgf of Gamma$(k,\\lambda)$. Mean $\\frac k\\lambda$, variance $\\frac k{\\lambda^2}$.",
        "**(c)** Beta$(2,5)$: mean $\\frac27$, variance $\\frac{10}{49\\cdot8}=0.0255$. Uniform$(0,1)$: mean $\\frac12$, variance $\\frac1{12}$.",
      ),
    ],
    "law-of-large-numbers-weak-strong-chebyshev-hoeffding-monte-carlo-convergence-modes": [
      fr(
        "(a) State the weak and strong laws of large numbers. (b) Prove the weak law using Chebyshev's inequality. (c) For a fair coin with $n=100$ and $\\varepsilon=0.1$ compute the Chebyshev bound and compare it with the exact probability.",
        "**(a)** Weak: $\\bar X_n\\to\\mu$ in probability. Strong: $\\bar X_n\\to\\mu$ almost surely (when $E|X|<\\infty$).",
        "**(b)** $E[\\bar X_n]=\\mu$ and $\\operatorname{Var}(\\bar X_n)=\\frac{\\sigma^2}n$, so by Chebyshev $P(|\\bar X_n-\\mu|\\ge\\varepsilon)\\le\\frac{\\sigma^2}{n\\varepsilon^2}\\to0$.",
        "**(c)** $\\sigma^2=\\frac14$, so the bound is $\\frac{0.25}{100\\cdot0.01}=0.25$, while the exact probability is $0.0569$; Chebyshev is valid but loose.",
      ),
      fr(
        "(a) How large must a sample be to estimate a proportion within $\\pm0.01$ with probability $0.95$ by Hoeffding, Chebyshev and the normal approximation? (b) How does Monte Carlo estimate $\\pi$ and what is its error with $10{,}000$ points? (c) Explain why the law fails for the Cauchy distribution and what the gambler's fallacy gets wrong.",
        "**(a)** Hoeffding: $2e^{-2n(0.01)^2}\\le0.05$ gives $n\\ge18{,}445$. Chebyshev: $n\\ge\\frac{0.25}{0.0001\\cdot0.05}=50{,}000$. Normal approximation: $n\\approx\\frac{1.96^2\\cdot0.25}{0.0001}=9{,}604$.",
        "**(b)** Throw random points in the unit square; the fraction inside the quarter circle estimates $\\frac\\pi4$. With $N=10{,}000$ the standard error of $\\hat\\pi$ is $4\\sqrt{\\frac{(\\pi/4)(1-\\pi/4)}N}\\approx0.016$.",
        "**(c)** The Cauchy has no mean, and the average of $n$ standard Cauchy variables is again standard Cauchy, so it never settles. The gambler's fallacy mistakes convergence of the proportion for correction of the count: independent flips have no memory, and early surpluses are only diluted.",
      ),
    ],
  });
})();
