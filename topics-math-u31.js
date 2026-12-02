// Built-in topics (Mathematics, undergraduate, Probability theory, calculus-based): random variables and expectation;
// common distributions; the law of large numbers.
(() => {
  const { text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const mulberry = (seed) => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  TOPICS.push(
    {
      id: "random-variables-expectation-variance-pmf-pdf-cdf-lotus-indicator-method",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Random Variables and Expectation: PMF, PDF, CDF, LOTUS, Variance and the Indicator Method",
      keywords: ["calculus based random variables pmf pdf cdf", "pmf", "pdf", "cdf", "probability density function", "cumulative distribution function", "indicator random variables", "markov inequality", "jensen inequality", "lotus", "law of the unconscious statistician", "linearity of expectation with indicator variables", "variance formula e of x squared minus square of e of x", "tail sum formula for expectation", "coupon collector expected time", "st petersburg paradox", "cauchy distribution has no mean", "jensen's inequality", "jensens inequality", "markov's inequality", "markovs inequality", "chebyshevs inequality", "expected number of fixed points of a random permutation"],
      intro: [
        "A **random variable** turns the outcome of a random experiment into a number: the roll of a die, the waiting time for a bus, the number of heads in $100$ flips. Its behaviour is captured by a distribution, and the most useful summary of a distribution is its **expectation**, the long-run average, together with the **variance**, which measures spread.",
        "In a calculus-based course the sums of discrete probability become integrals for continuous variables, and the key tools are the cumulative distribution function, the law of the unconscious statistician for computing $E[g(X)]$ without finding the distribution of $g(X)$, and above all **linearity of expectation**, which holds even for dependent variables and turns hard counting problems into one-line sums.",
        "This guide covers PMFs, PDFs and CDFs, expectation and variance with their standard computations, the indicator method, the tail-sum formula, Markov's and Chebyshev's inequalities and Jensen's inequality, and the cases where the expectation does not exist.",
      ],
      key: [
        "**Distributions.** A discrete $X$ has a pmf $p(x)=P(X=x)$. A continuous $X$ has a pdf $f\\ge0$ with $P(a\\le X\\le b)=\\int_a^bf$. Either way, the cdf $F(x)=P(X\\le x)$ is nondecreasing, right-continuous, from $0$ to $1$, and $f=F'$.",
        "**Expectation.** $E[X]=\\sum xp(x)$ or $\\int xf(x)\\,dx$, when absolutely convergent. A fair die: $E[X]=3.5$. Uniform on $[0,1]$: $\\frac12$. Exponential with rate $\\lambda$: $\\int_0^\\infty x\\lambda e^{-\\lambda x}\\,dx=\\frac1\\lambda$.",
        "**LOTUS and linearity.** $E[g(X)]=\\sum g(x)p(x)$ or $\\int g(x)f(x)\\,dx$, with no need for the distribution of $g(X)$. And $E[aX+bY]=aE[X]+bE[Y]$ always, whether or not $X$ and $Y$ are independent.",
        "**Variance.** $\\operatorname{Var}X=E[(X-\\mu)^2]=E[X^2]-(E[X])^2$, with $\\operatorname{Var}(aX+b)=a^2\\operatorname{Var}X$. Fair die: $E[X^2]=\\frac{91}6$, so $\\operatorname{Var}=\\frac{91}6-\\frac{49}4=\\frac{35}{12}\\approx2.917$. Uniform$[0,1]$: $\\frac13-\\frac14=\\frac1{12}$. Exponential: $\\frac1{\\lambda^2}$. Bernoulli$(p)$: $p(1-p)$. Geometric (trials to first success): mean $\\frac1p$, variance $\\frac{1-p}{p^2}$, so $6$ and $30$ for $p=\\frac16$.",
        "**The indicator method.** Write $X=\\sum I_j$ with indicators $I_j$ and use $E[X]=\\sum P(\\text{event }j)$. The expected number of fixed points of a random permutation of $n$ items is $n\\cdot\\frac1n=1$ for every $n$. The expected maximum of two independent Uniform$[0,1]$ variables is $\\int_0^1x\\cdot2x\\,dx=\\frac23$ (the cdf of the max is $x^2$).",
        "**Coupon collector.** To see all $6$ faces of a die you wait $1,\\frac65,\\frac32,2,3,6$ rolls on average for the successive new faces (geometric waits), a total of $6\\left(1+\\frac12+\\cdots+\\frac16\\right)=14.7$ rolls. In general $nH_n\\approx n\\ln n$.",
        "**Tail-sum formula.** For $X\\ge0$, $E[X]=\\int_0^\\infty P(X>t)\\,dt$ (and $\\sum_{k\\ge0}P(X>k)$ for integer-valued $X$). For the exponential, $P(X>t)=e^{-\\lambda t}$ integrates to $\\frac1\\lambda$.",
        "**Three inequalities.** Markov: $P(X\\ge a)\\le\\frac{E[X]}a$ for $X\\ge0$. Chebyshev: $P(|X-\\mu|\\ge k\\sigma)\\le\\frac1{k^2}$. Jensen: $E[\\varphi(X)]\\ge\\varphi(E[X])$ for convex $\\varphi$, so $E[X^2]\\ge(E[X])^2$.",
        "**When expectations fail.** The St. Petersburg game pays $2^k$ with probability $2^{-k}$: every term of the sum contributes $1$, so $E=\\infty$. The Cauchy density $\\frac1{\\pi(1+x^2)}$ has $\\int|x|f=\\infty$, so it has no mean at all.",
      ],
      theory: [
        "**Why linearity holds without independence.** For discrete variables, $E[X+Y]=\\sum_\\omega(X(\\omega)+Y(\\omega))P(\\omega)=\\sum X(\\omega)P(\\omega)+\\sum Y(\\omega)P(\\omega)$. Expectation is an integral over the sample space, and integrals are linear. Independence is needed only for products: $E[XY]=E[X]E[Y]$ when $X,Y$ are independent.",
        "**Why the variance formula holds.** $E[(X-\\mu)^2]=E[X^2-2\\mu X+\\mu^2]=E[X^2]-2\\mu^2+\\mu^2=E[X^2]-\\mu^2$, by linearity.",
        "**Proofs of Markov and Chebyshev.** For $X\\ge0$, $a\\cdot\\mathbf 1_{\\{X\\ge a\\}}\\le X$; taking expectations gives $aP(X\\ge a)\\le E[X]$. Applying Markov to $(X-\\mu)^2$ with threshold $k^2\\sigma^2$ gives Chebyshev.",
        "**Why the tail-sum formula holds.** $X=\\int_0^\\infty\\mathbf 1_{\\{t<X\\}}\\,dt$, so $E[X]=\\int_0^\\infty P(X>t)\\,dt$ by exchanging expectation and integral (Fubini). For Jensen, a convex function lies above its tangent line at $\\mu$: $\\varphi(X)\\ge\\varphi(\\mu)+c(X-\\mu)$, and taking expectations gives $E[\\varphi(X)]\\ge\\varphi(\\mu)$.",
      ],
      proofs: [
        "**A fair die.** $E[X]=\\frac{1+2+\\cdots+6}6=\\frac{21}6=3.5$. $E[X^2]=\\frac{1+4+9+16+25+36}6=\\frac{91}6=15.17$, so $\\operatorname{Var}X=15.17-12.25=2.917=\\frac{35}{12}$.",
        "**The exponential mean and variance.** Integration by parts gives $\\int_0^\\infty x\\lambda e^{-\\lambda x}\\,dx=\\left[-xe^{-\\lambda x}\\right]_0^\\infty+\\int_0^\\infty e^{-\\lambda x}\\,dx=\\frac1\\lambda$. Similarly $E[X^2]=\\frac2{\\lambda^2}$, so $\\operatorname{Var}X=\\frac2{\\lambda^2}-\\frac1{\\lambda^2}=\\frac1{\\lambda^2}$.",
        "**Fixed points by indicators.** Let $I_j=1$ if item $j$ lands in its own position, so $P(I_j=1)=\\frac1n$. Then $E[\\#\\text{fixed points}]=\\sum E[I_j]=n\\cdot\\frac1n=1$. (Exact enumeration for $n=4$: the $24$ permutations have $24$ fixed points in total, average $1$.)",
        "**Coupon collector.** After $k$ distinct faces have been seen, the probability of a new face is $\\frac{6-k}6$, so the wait is geometric with mean $\\frac6{6-k}$. Summing over $k=0,\\ldots,5$: $1+1.2+1.5+2+3+6=14.7$.",
        "**Markov and Chebyshev on a die.** $P(X\\ge6)=\\frac16\\le\\frac{3.5}6=0.583$, true but loose. Chebyshev: $P(|X-3.5|\\ge2.5)=P(X\\in\\{1,6\\})=\\frac13\\le\\frac{\\sigma^2}{2.5^2}=\\frac{2.917}{6.25}=0.467$.",
        "**St. Petersburg.** $E=\\sum_{k\\ge1}2^k\\cdot2^{-k}=1+1+1+\\cdots=\\infty$. A player would pay any finite entry fee in the long-run-average sense, yet in practice a typical play pays little, since the median payoff is about $2$.",
      ],
      example: [
        "**Insurance and finance.** Premiums are set from expected losses; linearity of expectation lets an insurer compute the expected total claims from the expected claims of each policy, even when claims are correlated.",
        "**Algorithms.** The expected running time of randomized quicksort, the expected number of collisions in a hash table, and the expected number of comparisons are all computed with indicator variables and linearity.",
        "**Risk and heavy tails.** For heavy-tailed data (like Cauchy or very high incomes) the sample mean is unstable because the true mean is infinite or undefined; checking that $E|X|<\\infty$ is the first step before using averages.",
      ],
      mistakes: [
        "Computing $E[g(X)]$ as $g(E[X])$. In general $E[X^2]\\ne(E[X])^2$; the gap is the variance (Jensen).",
        "Assuming $E[XY]=E[X]E[Y]$ without independence, or requiring independence for linearity of expectation (it is not needed).",
        "Forgetting that variances add only for independent (or uncorrelated) variables: $\\operatorname{Var}(X+Y)=\\operatorname{Var}X+\\operatorname{Var}Y+2\\operatorname{Cov}(X,Y)$.",
        "Treating a pdf value as a probability. $f(x)$ can exceed $1$; only $\\int f$ over an interval is a probability.",
        "Applying Markov's inequality to a variable that can be negative, or Chebyshev without a finite variance.",
      ],
      formulas: [
        "$E[g(X)]=\\sum g(x)p(x)$ or $\\int g(x)f(x)\\,dx$",
        "$E[aX+bY]=aE[X]+bE[Y]$; $\\operatorname{Var}X=E[X^2]-(E[X])^2$",
        "$E[X]=\\int_0^\\infty P(X>t)\\,dt$ for $X\\ge0$",
        "Markov: $P(X\\ge a)\\le\\frac{E[X]}a$; Chebyshev: $P(|X-\\mu|\\ge k\\sigma)\\le\\frac1{k^2}$",
        "coupon collector: $nH_n$",
      ],
      deep: {
        intro: [
          "**Moments and the mgf.** The $k$th moment is $E[X^k]$, and the moment generating function $M(t)=E[e^{tX}]$ has $M^{(k)}(0)=E[X^k]$ when it exists near $0$. If two variables have the same mgf near $0$ they have the same distribution, which proves facts about sums quickly.",
          "**Conditional expectation.** $E[X\\mid Y]$ is a random variable (a function of $Y$), and the tower property $E[E[X\\mid Y]]=E[X]$ lets you compute expectations by conditioning. The variance splits as $\\operatorname{Var}X=E[\\operatorname{Var}(X\\mid Y)]+\\operatorname{Var}(E[X\\mid Y])$.",
          "**Heavy tails.** A variable has a finite $k$th moment iff $\\int x^{k-1}P(X>x)\\,dx<\\infty$. Pareto variables with tail $x^{-\\alpha}$ have a mean only for $\\alpha>1$ and a variance only for $\\alpha>2$, which is why the sample variance of financial returns can be wildly unstable.",
        ],
        key: [
          "**mgf:** $M^{(k)}(0)=E[X^k]$.",
          "**Tower property:** $E[E[X\\mid Y]]=E[X]$.",
          "**Pareto tails:** mean needs $\\alpha>1$, variance $\\alpha>2$.",
        ],
        example: [
          "**mgf of a Bernoulli.** $M(t)=1-p+pe^t$, with $M'(0)=p$.",
          "**Conditioning.** Roll a die then flip that many coins: $E[\\text{heads}]=E\\left[\\frac N2\\right]=1.75$.",
          "**Pareto.** With $\\alpha=1.5$ the mean exists but the variance is infinite.",
        ],
        mistakes: [
          "Treating $E[X\\mid Y]$ as a number rather than a function of $Y$.",
          "Assuming the mgf always exists; heavy-tailed variables have none.",
          "Forgetting the second term in the variance decomposition.",
        ],
        formulas: [
          "$M(t)=E[e^{tX}]$, $M^{(k)}(0)=E[X^k]$",
          "$\\operatorname{Var}X=E[\\operatorname{Var}(X\\mid Y)]+\\operatorname{Var}(E[X\\mid Y])$",
          "$E[X^k]<\\infty\\iff\\int x^{k-1}P(X>x)\\,dx<\\infty$",
        ],
      },
      quiz: [
        mc("Basics", "The pdf $f$ of a continuous random variable satisfies", "$P(a\\le X\\le b)=\\int_a^bf(x)\\,dx$", ["$P(X=a)=f(a)$", "$f(x)\\le1$ always", "$f=F^{-1}$"], "Probabilities are areas."),
        mc("Basics", "The expectation of a fair die roll is", "$3.5$", ["$3$", "$4$", "$21$"], "$\\frac{21}6$."),
        mc("Key ideas", "$\\operatorname{Var}X=$", "$E[X^2]-(E[X])^2$", ["$E[X]^2-E[X^2]$", "$E[X^2]+(E[X])^2$", "$E[(X)]$"], "Expand the square."),
        mc("Key ideas", "Linearity of expectation $E[X+Y]=E[X]+E[Y]$ holds", "always, even for dependent variables", ["only for independent variables", "only for normal variables", "only for $X=Y$"], "Expectation is an integral."),
        mc("Worked examples", "The variance of a fair die is", "$\\frac{35}{12}$", ["$\\frac{91}6$", "$3.5$", "$1$"], "$\\frac{91}6-\\frac{49}4$."),
        mc("Worked examples", "The expected number of fixed points of a random permutation of $n$ items is", "$1$", ["$\\frac1n$", "$n$", "$\\frac n2$"], "$n$ indicators each with probability $\\frac1n$."),
        mc("Worked examples", "The expected number of rolls to see all six faces of a die is", "$14.7$", ["$6$", "$21$", "$36$"], "$6(1+\\frac12+\\cdots+\\frac16)$.", true),
        mc("Theory and proofs", "Markov's inequality is $P(X\\ge a)\\le$", "$\\frac{E[X]}a$ for $X\\ge0$", ["$\\frac a{E[X]}$", "$\\frac{\\operatorname{Var}X}{a}$", "$E[X]a$"], "From $a\\mathbf 1_{X\\ge a}\\le X$."),
        mc("Theory and proofs", "Chebyshev's inequality follows by applying Markov to", "$(X-\\mu)^2$", ["$X$", "$e^X$", "$|X|^{1/2}$"], "Threshold $k^2\\sigma^2$."),
        mc("Theory and proofs", "Jensen's inequality for convex $\\varphi$ says", "$E[\\varphi(X)]\\ge\\varphi(E[X])$", ["$E[\\varphi(X)]\\le\\varphi(E[X])$", "$E[\\varphi(X)]=\\varphi(E[X])$", "$E[\\varphi(X)]=0$"], "With $\\varphi(x)=x^2$ this gives $\\operatorname{Var}\\ge0$.", true),
        mc("Common mistakes", "In general $E[X^2]$ is", "at least $(E[X])^2$", ["equal to $(E[X])^2$", "at most $(E[X])^2$", "negative"], "The difference is the variance."),
        mc("Common mistakes", "$\\operatorname{Var}(X+Y)=\\operatorname{Var}X+\\operatorname{Var}Y$ requires", "uncorrelated variables (e.g. independence)", ["nothing", "$X=Y$", "equal means"], "Otherwise add $2\\operatorname{Cov}(X,Y)$."),
        mc("Common mistakes", "A pdf value $f(x)$", "can exceed $1$", ["is always at most $1$", "is a probability", "is always $\\frac1{b-a}$"], "Uniform on $[0,\\frac12]$ has $f=2$.", true),
        mc("Quick reference", "For $X\\ge0$, $E[X]=$", "$\\int_0^\\infty P(X>t)\\,dt$", ["$\\int_0^\\infty P(X\\le t)\\,dt$", "$\\int_0^\\infty f$", "$P(X>0)$"], "The tail-sum formula."),
        mc("Quick reference", "The Cauchy distribution has", "no mean", ["mean $0$", "mean $1$", "variance $1$"], "$\\int|x|f=\\infty$."),
      ],
    },
    {
      id: "common-distributions-discrete-continuous-families-relationships-poisson-limit-memorylessness",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Common Distributions: Discrete and Continuous Families, the Poisson Limit and Memorylessness",
      keywords: ["table of common probability distributions", "gamma distribution", "uniform distribution", "memoryless", "poisson limit of the binomial distribution", "memoryless property of geometric and exponential", "gamma distribution as a sum of exponentials", "beta distribution mean and variance", "negative binomial distribution", "hypergeometric distribution", "relationships between probability distributions", "mean and variance of common distributions", "uniform distribution on an interval", "waiting time distributions in a poisson process"],
      intro: [
        "A small number of distributions account for most of probability and statistics. Each arises from a simple story: counting successes in repeated trials, waiting for a first success, counting rare events, measuring a waiting time, or adding up many small effects. Knowing the stories, and how the distributions are connected, lets you recognize which to use and compute its mean and variance at once.",
        "The connections are the interesting part: the Poisson is the limit of the binomial for rare events, the geometric and exponential are the discrete and continuous 'memoryless' waiting times, the gamma is a sum of exponentials, and the normal is where sums of everything end up.",
        "This guide gives the standard families with their pmf or pdf, mean and variance, the stories behind them, the Poisson limit and memorylessness proofs, and a map of how they relate.",
      ],
      key: [
        "**Bernoulli and binomial.** Bernoulli$(p)$ has mean $p$ and variance $p(1-p)$. Binomial$(n,p)$ counts successes in $n$ independent trials: $P(X=k)=\\binom nkp^k(1-p)^{n-k}$, mean $np$, variance $np(1-p)$. For $n=10$, $p=0.3$: $P(X=3)=0.2668$ and $P(X\\ge1)=1-0.7^{10}=0.9718$.",
        "**Geometric.** The number of trials until the first success: $P(X=k)=(1-p)^{k-1}p$, mean $\\frac1p$, variance $\\frac{1-p}{p^2}$. The chance that the first six appears on roll $3$ is $\\left(\\frac56\\right)^2\\frac16=0.1157$.",
        "**Negative binomial and hypergeometric.** Trials until the $r$th success (a sum of $r$ independent geometrics): mean $\\frac rp$. Hypergeometric: drawing $n$ items without replacement from $N$ items of which $K$ are 'successes': mean $\\frac{nK}N$.",
        "**Poisson.** $P(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!}$, with mean and variance both $\\lambda$. For $\\lambda=2$: $0.1353,0.2707,0.2707,0.1804,0.0902$ for $k=0,\\ldots,4$. It is the limit of Binomial$(n,\\frac\\lambda n)$: for $n=100$, $p=0.02$, $P(X=0)=0.1326$ against $e^{-2}=0.1353$.",
        "**Uniform.** On $[a,b]$, density $\\frac1{b-a}$, mean $\\frac{a+b}2$, variance $\\frac{(b-a)^2}{12}$.",
        "**Exponential.** Density $\\lambda e^{-\\lambda x}$ on $x\\ge0$, with $P(X>t)=e^{-\\lambda t}$, mean $\\frac1\\lambda$, variance $\\frac1{\\lambda^2}$. It is **memoryless**: $P(X>s+t\\mid X>s)=P(X>t)$. With mean $10$: $P(X>10)=e^{-1}=0.3679$, and the chance of surviving $10$ more after already waiting $5$ is the same.",
        "**Gamma.** The sum of $k$ independent Exponential$(\\lambda)$ variables, density $\\frac{\\lambda^kx^{k-1}e^{-\\lambda x}}{\\Gamma(k)}$, mean $\\frac k\\lambda$, variance $\\frac k{\\lambda^2}$. Gamma$(3,1)$ has mean $3$ and variance $3$. The chi-square with $k$ degrees of freedom is Gamma$\\left(\\frac k2,\\frac12\\right)$.",
        "**Beta.** On $[0,1]$ with density $\\propto x^{a-1}(1-x)^{b-1}$: mean $\\frac a{a+b}$, variance $\\frac{ab}{(a+b)^2(a+b+1)}$. Beta$(2,5)$ has mean $\\frac27=0.2857$. Beta$(1,1)$ is uniform, and Beta is the natural prior for a probability $p$.",
        "**Normal.** Density $\\frac1{\\sigma\\sqrt{2\\pi}}e^{-(x-\\mu)^2/(2\\sigma^2)}$. Standardize $Z=\\frac{X-\\mu}\\sigma$. $P(|Z|<1)=0.6827$, $P(|Z|<2)=0.9545$, $P(|Z|<3)=0.9973$. Sums of independent normals are normal, and the central limit theorem explains why it appears everywhere.",
      ],
      theory: [
        "**The Poisson limit.** Let $p=\\frac\\lambda n$. Then $\\binom nk\\left(\\frac\\lambda n\\right)^k\\left(1-\\frac\\lambda n\\right)^{n-k}=\\frac{\\lambda^k}{k!}\\cdot\\frac{n(n-1)\\cdots(n-k+1)}{n^k}\\left(1-\\frac\\lambda n\\right)^n\\left(1-\\frac\\lambda n\\right)^{-k}\\to\\frac{\\lambda^k}{k!}e^{-\\lambda}$, since the ratio tends to $1$, $(1-\\frac\\lambda n)^n\\to e^{-\\lambda}$ and the last factor tends to $1$.",
        "**Memorylessness.** For the exponential, $\\frac{P(X>s+t)}{P(X>s)}=\\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}}=e^{-\\lambda t}$. Conversely, a positive variable with $P(X>s+t)=P(X>s)P(X>t)$ must be exponential, because $g(t)=P(X>t)$ would satisfy $g(s+t)=g(s)g(t)$ and the only monotone solutions are exponentials. The geometric is the discrete analogue.",
        "**The Poisson process connection.** If events occur at rate $\\lambda$ with independent increments, the number in an interval of length $t$ is Poisson$(\\lambda t)$ and the waiting times between events are independent Exponential$(\\lambda)$. The time of the $k$th event is Gamma$(k,\\lambda)$.",
        "**Sums and moment generating functions.** The mgf of Exponential$(\\lambda)$ is $\\frac\\lambda{\\lambda-t}$; the mgf of a sum of independent variables is the product, so a sum of $k$ exponentials has mgf $\\left(\\frac\\lambda{\\lambda-t}\\right)^k$, the mgf of Gamma$(k,\\lambda)$. Similarly, binomials add when $p$ matches, Poissons add ($\\lambda$'s sum), and normals add.",
      ],
      proofs: [
        "**Binomial mean and variance by indicators.** $X=I_1+\\cdots+I_n$ with independent Bernoulli$(p)$ indicators, so $E[X]=np$ and $\\operatorname{Var}X=np(1-p)$ (variances add for independent variables).",
        "**Poisson mean.** $E[X]=\\sum_{k\\ge1}k\\,e^{-\\lambda}\\frac{\\lambda^k}{k!}=\\lambda e^{-\\lambda}\\sum_{k\\ge1}\\frac{\\lambda^{k-1}}{(k-1)!}=\\lambda e^{-\\lambda}e^\\lambda=\\lambda$.",
        "**The Poisson approximation, numerically.** Binomial$(100,0.02)$ gives $0.1326,0.2707,0.2734,0.1823,0.0902,0.0353$ for $k=0,\\ldots,5$, against Poisson$(2)$: $0.1353,0.2707,0.2707,0.1804,0.0902,0.0361$. They agree to about two decimals, and the agreement improves as $n$ grows with $np$ fixed.",
        "**Exponential memorylessness.** With mean $10$ ($\\lambda=0.1$): $P(X>10)=e^{-1}=0.3679$ and $P(X>15\\mid X>5)=\\frac{e^{-1.5}}{e^{-0.5}}=e^{-1}=0.3679$. A part that has already survived $5$ years has the same chance of lasting $10$ more as a new part.",
        "**The gamma mean and variance.** A sum of $k$ independent exponentials has mean $\\frac k\\lambda$ and variance $\\frac k{\\lambda^2}$; for $k=3$, $\\lambda=1$ this is $3$ and $3$. Waiting for the third bus arrival at rate $1$ per minute takes $3$ minutes on average.",
        "**The normal rule.** $P(|Z|<1)=\\operatorname{erf}\\left(\\frac1{\\sqrt2}\\right)=0.6827$, $P(|Z|<2)=0.9545$ and $P(|Z|<3)=0.9973$; so about $95\\%$ of a normal population lies within two standard deviations of the mean.",
      ],
      example: [
        "**Counting and queues.** Calls arriving at a help line, defects in a roll of fabric, and typos per page are modelled as Poisson counts, with the gaps between events exponential; the Poisson process is the model behind queueing theory.",
        "**Reliability and survival.** The exponential models the lifetime of a component with a constant failure rate (memoryless); the gamma and Weibull extend it to ageing, and the geometric models a repeated attempt until success.",
        "**Bayesian updating.** A Beta$(a,b)$ prior on a success probability, updated with $s$ successes and $f$ failures, becomes Beta$(a+s,b+f)$, so Beta and Binomial form a conjugate pair.",
      ],
      mistakes: [
        "Confusing the two geometric conventions: counting trials to the first success (mean $\\frac1p$) versus failures before it (mean $\\frac{1-p}p$).",
        "Using the binomial for draws without replacement from a small population; the hypergeometric is correct then.",
        "Mixing up rate and mean for the exponential: rate $\\lambda$ has mean $\\frac1\\lambda$, and a mean of $10$ means $\\lambda=0.1$.",
        "Assuming a Poisson distribution when the variance is much larger than the mean (overdispersion).",
        "Treating a continuous density as a probability, or using the normal for strongly skewed or bounded data.",
      ],
      formulas: [
        "Binomial: $\\binom nkp^k(1-p)^{n-k}$; $np$, $np(1-p)$",
        "Geometric: $(1-p)^{k-1}p$; $\\frac1p$, $\\frac{1-p}{p^2}$",
        "Poisson: $e^{-\\lambda}\\frac{\\lambda^k}{k!}$; $\\lambda$, $\\lambda$",
        "Exponential: $\\lambda e^{-\\lambda x}$; $\\frac1\\lambda$, $\\frac1{\\lambda^2}$; Gamma$(k,\\lambda)$: $\\frac k\\lambda$, $\\frac k{\\lambda^2}$",
        "Beta$(a,b)$: $\\frac a{a+b}$, $\\frac{ab}{(a+b)^2(a+b+1)}$; Uniform: $\\frac{a+b}2$, $\\frac{(b-a)^2}{12}$",
      ],
      deep: {
        intro: [
          "**Exponential families.** Binomial, Poisson, exponential, gamma, beta and normal all have densities of the form $h(x)\\exp(\\theta T(x)-A(\\theta))$. This shared structure gives the same formulas for moments (from derivatives of $A$), sufficient statistics and conjugate priors, which is why generalized linear models use them.",
          "**Maximum entropy.** The normal has the largest entropy among distributions with a given mean and variance, the exponential among positive distributions with a given mean, and the uniform among distributions on a bounded interval. These characterizations explain why they are natural 'default' choices.",
          "**Stable distributions.** A distribution is stable if sums of independent copies have the same shape. The normal and Cauchy are stable; the normal with index $2$ and the Cauchy with index $1$. Only the normal has a finite variance, which is why the central limit theorem picks it out.",
        ],
        key: [
          "**Exponential families** share moment and conjugacy formulas.",
          "**Maximum entropy** characterizes normal, exponential and uniform.",
          "**Stable laws** include the normal and Cauchy.",
        ],
        example: [
          "**Poisson as an exponential family.** $\\theta=\\ln\\lambda$, $A(\\theta)=e^\\theta$, so mean $=A'(\\theta)=\\lambda$.",
          "**Entropy.** On $[0,1]$ the uniform has entropy $0$, the maximum possible.",
          "**Cauchy.** The mean of $n$ independent standard Cauchy variables is again standard Cauchy.",
        ],
        mistakes: [
          "Treating every named distribution as an exponential family (the uniform on $[0,\\theta]$ is not).",
          "Forgetting that maximum entropy depends on the constraints.",
          "Expecting the central limit theorem for variables with infinite variance.",
        ],
        formulas: [
          "$f(x;\\theta)=h(x)e^{\\theta T(x)-A(\\theta)}$",
          "$E[T(X)]=A'(\\theta)$",
          "normal: maximum entropy for given mean and variance",
        ],
      },
      quiz: [
        mc("Basics", "Binomial$(n,p)$ has mean", "$np$", ["$p$", "$n/p$", "$np(1-p)$"], "A sum of $n$ Bernoulli variables."),
        mc("Basics", "A Poisson random variable has", "mean equal to variance", ["mean $2\\times$variance", "variance $=\\lambda^2$", "mean $0$"], "Both equal $\\lambda$."),
        mc("Key ideas", "The geometric distribution models", "the number of trials until the first success", ["the number of successes in $n$ trials", "the time between Poisson events", "a rare count"], "Mean $\\frac1p$."),
        mc("Key ideas", "The exponential with rate $\\lambda$ has mean", "$\\frac1\\lambda$", ["$\\lambda$", "$\\lambda^2$", "$\\frac1{\\lambda^2}$"], "$\\int x\\lambda e^{-\\lambda x}dx$."),
        mc("Worked examples", "For a die, the probability that the first six occurs on roll $3$ is", "$\\left(\\frac56\\right)^2\\frac16\\approx0.1157$", ["$\\frac16$", "$\\frac3{6}$", "$\\left(\\frac16\\right)^3$"], "Two failures then a success."),
        mc("Worked examples", "Binomial$(100,0.02)$ is well approximated by", "Poisson$(2)$", ["Poisson$(100)$", "Normal$(0,1)$", "Geometric$(0.02)$"], "$\\lambda=np=2$."),
        mc("Worked examples", "A part with exponential lifetime of mean $10$ has already lasted $5$ years; the chance it lasts $10$ more is", "$e^{-1}=0.3679$", ["$e^{-1.5}$", "$0.5$", "$0.1$"], "Memorylessness."),
        mc("Theory and proofs", "The memoryless property says", "$P(X>s+t\\mid X>s)=P(X>t)$", ["$P(X>s+t)=P(X>s)+P(X>t)$", "$P(X>t)=1$", "$X$ is constant"], "The past does not matter."),
        mc("Theory and proofs", "The sum of $k$ independent Exponential$(\\lambda)$ variables is", "Gamma$(k,\\lambda)$ with mean $\\frac k\\lambda$", ["Poisson$(k\\lambda)$", "Normal", "Exponential$(k\\lambda)$"], "mgf $\\left(\\frac\\lambda{\\lambda-t}\\right)^k$."),
        mc("Theory and proofs", "In a Poisson process with rate $\\lambda$ the gaps between events are", "independent Exponential$(\\lambda)$", ["Poisson$(\\lambda)$", "Geometric", "Uniform"], "While counts in intervals are Poisson.", true),
        mc("Common mistakes", "A mean waiting time of $10$ minutes means the exponential rate is", "$\\lambda=0.1$", ["$\\lambda=10$", "$\\lambda=1$", "$\\lambda=100$"], "Rate is the reciprocal of the mean."),
        mc("Common mistakes", "Drawing without replacement from a small population is modelled by the", "hypergeometric distribution", ["binomial", "Poisson", "exponential"], "Draws are not independent."),
        mc("Common mistakes", "If the sample variance is much bigger than the mean for count data, a Poisson model is", "inadequate (overdispersion)", ["perfect", "equivalent to a binomial", "exactly right"], "Poisson requires mean $=$ variance.", true),
        mc("Quick reference", "$P(|Z|<2)$ for a standard normal is about", "$0.9545$", ["$0.68$", "$0.99$", "$0.5$"], "The $95\\%$ rule."),
        mc("Quick reference", "Beta$(2,5)$ has mean", "$\\frac27$", ["$\\frac25$", "$\\frac52$", "$\\frac1{2}$"], "$\\frac a{a+b}$."),
      ],
    },
    {
      id: "law-of-large-numbers-weak-strong-chebyshev-hoeffding-monte-carlo-convergence-modes",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "The Law of Large Numbers: Weak and Strong Laws, Chebyshev and Hoeffding Bounds, Monte Carlo",
      keywords: ["weak law of large numbers proof by chebyshev", "weak law of large numbers", "strong law of large numbers", "borel cantelli", "sample size for a poll", "monte carlo pi", "strong law of large numbers almost sure convergence", "convergence in probability versus almost sure convergence", "hoeffding's inequality sample size", "hoeffdings inequality sample size", "sample size to estimate a proportion", "empirical frequency converges to probability", "law of large numbers fails for the cauchy distribution", "gambler's fallacy and the law of large numbers", "gamblers fallacy and the law of large numbers", "monte carlo estimate of pi", "variance of the sample mean sigma squared over n"],
      intro: [
        "If you flip a fair coin many times, the fraction of heads settles near $\\frac12$. If you average many independent measurements, the average settles near the true value. The **law of large numbers** (LLN) is the theorem behind this: the sample mean of independent, identically distributed observations converges to the expected value as the sample grows.",
        "It is the reason polls, simulations, insurance and casinos work, and it is the bridge between the mathematical definition of probability and the frequency of events in the real world. The theorem comes in two strengths, a **weak** law (convergence in probability) and a **strong** law (almost sure convergence), and its quantitative versions give guarantees on how large a sample must be.",
        "This guide states both laws, proves the weak law with Chebyshev's inequality, compares Chebyshev and Hoeffding bounds, works out sample sizes, shows how Monte Carlo estimation uses the law, and explains where it fails and what it does not say.",
      ],
      key: [
        "**The sample mean.** For independent identically distributed $X_1,\\ldots,X_n$ with mean $\\mu$ and variance $\\sigma^2$, $\\bar X_n=\\frac1n\\sum X_i$ has $E[\\bar X_n]=\\mu$ and $\\operatorname{Var}(\\bar X_n)=\\frac{\\sigma^2}n$, so its standard deviation is $\\frac\\sigma{\\sqrt n}$.",
        "**Weak law.** For every $\\varepsilon>0$, $P(|\\bar X_n-\\mu|\\ge\\varepsilon)\\to0$ as $n\\to\\infty$ (convergence in probability).",
        "**Proof by Chebyshev.** $P(|\\bar X_n-\\mu|\\ge\\varepsilon)\\le\\frac{\\sigma^2}{n\\varepsilon^2}\\to0$. For a fair coin, $\\sigma^2=\\frac14$; with $\\varepsilon=0.1$ and $n=100$ the bound is $\\frac{0.25}{100\\cdot0.01}=0.25$, while the exact probability is $0.0569$.",
        "**Strong law.** If $E|X|<\\infty$, then $\\bar X_n\\to\\mu$ almost surely: with probability $1$, the whole sequence of averages converges (Kolmogorov). This is the statement that a single infinitely long run of experiments has an average that settles down.",
        "**Modes of convergence.** Almost sure convergence implies convergence in probability, which implies convergence in distribution, but not conversely. The weak law is the weaker statement, about each fixed $n$ having small probability of a large error; the strong law is about the path.",
        "**Hoeffding's bound.** If $X_i\\in[0,1]$, then $P(|\\bar X_n-\\mu|\\ge\\varepsilon)\\le2e^{-2n\\varepsilon^2}$, which decays exponentially in $n$. For $n=100$, $\\varepsilon=0.1$ it gives $0.2707$ (worse than Chebyshev), but for $n=500$ it gives $9.1\\times10^{-5}$, against Chebyshev's $0.05$ and the exact $8.9\\times10^{-6}$.",
        "**Sample sizes.** To estimate a proportion within $\\pm0.01$ with probability at least $0.95$: Chebyshev guarantees this for $n\\ge50{,}000$, Hoeffding for $n\\ge18{,}445$, and the central limit theorem suggests $n\\approx9{,}604$ ($=1.96^2\\cdot\\frac14/10^{-4}$).",
        "**Monte Carlo estimation.** To estimate $E[g(X)]$, average $g$ over simulated draws; the error is about $\\frac\\sigma{\\sqrt n}$ whatever the dimension. To estimate $\\pi$, throw $N=10{,}000$ random points in the unit square: the fraction inside the quarter circle is about $\\frac\\pi4$, and the standard error of $4\\times$ the fraction is about $0.0164$.",
        "**Limits of the law.** It needs a finite mean: the average of $n$ independent standard Cauchy variables is again standard Cauchy, so it never settles. And it does not say that deviations get 'corrected': after $60$ heads in $100$ flips, the next flips are still fair, and after $1000$ more the proportion is about $\\frac{560}{1100}=0.509$.",
      ],
      theory: [
        "**Why the variance of the mean is $\\frac{\\sigma^2}n$.** For independent variables, variances add: $\\operatorname{Var}\\left(\\sum X_i\\right)=n\\sigma^2$, so $\\operatorname{Var}(\\bar X_n)=\\frac{n\\sigma^2}{n^2}=\\frac{\\sigma^2}n$. Averaging shrinks the standard deviation by $\\sqrt n$, the square-root law behind all sampling error.",
        "**Why the strong law holds (a sketch).** With a finite fourth moment, $P(|\\bar X_n-\\mu|>\\varepsilon)\\le\\frac{E[(\\bar X_n-\\mu)^4]}{\\varepsilon^4}\\le\\frac C{n^2\\varepsilon^4}$, which is summable over $n$. By the Borel-Cantelli lemma, only finitely many of the events $|\\bar X_n-\\mu|>\\varepsilon$ occur, with probability $1$, which is almost sure convergence. Kolmogorov's proof needs only a finite mean.",
        "**Why Hoeffding is stronger for large $n$.** Chebyshev uses only the variance and so gives only a polynomial rate $\\frac1n$. Hoeffding uses boundedness through the moment generating function (Chernoff's method) to get an exponential rate in $n\\varepsilon^2$, though with a larger constant for small $n$.",
        "**LLN versus CLT.** The law says where the average converges; the central limit theorem describes the fluctuations around it: $\\sqrt n(\\bar X_n-\\mu)$ is approximately Normal$(0,\\sigma^2)$. Together they say the error is of order $\\frac\\sigma{\\sqrt n}$ and roughly bell-shaped.",
      ],
      proofs: [
        "**Variance of the mean.** For a fair coin, $\\sigma^2=\\frac14$, so $\\operatorname{sd}(\\bar X_n)=\\frac{0.5}{\\sqrt n}$: $0.05$ for $n=100$, $0.0158$ for $n=1000$. Fluctuations shrink like $\\frac1{\\sqrt n}$.",
        "**Chebyshev versus exact.** For $n=100$, $P(|\\bar X-0.5|\\ge0.1)=P(X\\le40\\text{ or }X\\ge60)=0.0569$ exactly; Chebyshev gives $\\le0.25$ and Hoeffding $\\le0.2707$. For $n=500$, exact $8.9\\times10^{-6}$, Chebyshev $0.05$, Hoeffding $9.1\\times10^{-5}$.",
        "**Sample size for a poll.** Requiring $2e^{-2n(0.01)^2}\\le0.05$ gives $n\\ge\\frac{\\ln40}{2\\times10^{-4}}=18{,}444.4$, so $n=18{,}445$. Chebyshev: $\\frac{0.25}{n(0.01)^2}\\le0.05$ gives $n\\ge50{,}000$. The normal approximation: $\\frac{1.96^2\\cdot0.25}{0.01^2}=9{,}604$.",
        "**Estimating $\\pi$.** The probability that a uniform random point of the unit square lies inside the quarter circle is $\\frac\\pi4$. With $N=10{,}000$ points the fraction has standard deviation $\\sqrt{\\frac{(\\pi/4)(1-\\pi/4)}N}=0.0041$, so $\\hat\\pi=4\\times$fraction has standard error $0.0164$, typically within $\\pm0.03$ of $\\pi$.",
        "**The Cauchy average.** If $X_1,\\ldots,X_n$ are independent standard Cauchy, the characteristic function of $\\bar X_n$ is $\\left(e^{-|t|/n}\\right)^n=e^{-|t|}$, the same as for a single observation. Averaging does not concentrate it, because $E|X|=\\infty$ violates the hypothesis.",
        "**The gambler's fallacy.** After $60$ heads in $100$ fair flips the count is $10$ above its expected $50$. The next $1000$ flips are fair, with $500$ heads expected, so the total is $560$ of $1100$ flips, a proportion $0.509$. The proportion approaches $\\frac12$ because the early surplus is diluted, not because later flips compensate; the absolute excess is not corrected.",
      ],
      example: [
        "**Polling and quality control.** A random sample of voters or parts estimates a population proportion; the LLN guarantees convergence, and the Hoeffding or normal bound sets the sample size for a desired margin of error.",
        "**Casinos and insurance.** A game with a house edge looks unpredictable on one bet but is almost certain to produce the expected profit over millions of bets; insurers pool many independent risks for the same reason.",
        "**Simulation and machine learning.** Monte Carlo methods, stochastic gradient descent and the use of a validation set to estimate performance all rest on averages of many samples converging to expectations.",
      ],
      mistakes: [
        "Believing that after a run of heads, tails becomes more likely (the gambler's fallacy). Independent trials have no memory.",
        "Confusing convergence of the fraction with convergence of the count: the absolute difference between heads and tails typically grows like $\\sqrt n$.",
        "Applying the law to variables with no mean, or to dependent data where the averages need not converge to the mean.",
        "Treating Chebyshev's bound as sharp; it is usually very loose compared with the exact probability.",
        "Ignoring the $\\frac1{\\sqrt n}$ rate: quadrupling the sample size only halves the typical error.",
      ],
      formulas: [
        "$E[\\bar X_n]=\\mu$, $\\operatorname{Var}(\\bar X_n)=\\frac{\\sigma^2}n$",
        "$P(|\\bar X_n-\\mu|\\ge\\varepsilon)\\le\\frac{\\sigma^2}{n\\varepsilon^2}$",
        "Hoeffding: $P(|\\bar X_n-\\mu|\\ge\\varepsilon)\\le2e^{-2n\\varepsilon^2}$ for $X_i\\in[0,1]$",
        "weak law: $\\bar X_n\\to\\mu$ in probability; strong law: almost surely",
        "Monte Carlo error $\\approx\\frac\\sigma{\\sqrt n}$",
      ],
      deep: {
        intro: [
          "**Borel-Cantelli.** If $\\sum P(A_n)<\\infty$, then with probability $1$ only finitely many $A_n$ occur. It is the standard tool for upgrading summable tail bounds to almost sure statements, as in the strong law.",
          "**Ergodic theorem.** The strong law has a far-reaching generalization: for stationary, ergodic processes (not independent), time averages converge to ensemble averages. It justifies measuring a system over a long time instead of over many copies, as in statistical physics and Markov chain Monte Carlo.",
          "**Concentration and sub-Gaussian variables.** Hoeffding's bound extends to variables whose tails are no heavier than a Gaussian's (sub-Gaussian), and Bernstein's inequality sharpens it when the variance is small. These give the finite-sample guarantees used in learning theory.",
        ],
        key: [
          "**Borel-Cantelli** turns summable probabilities into 'finitely often'.",
          "**Ergodic theorem** extends the strong law to dependent stationary data.",
          "**Sub-Gaussian concentration** gives exponential tail bounds.",
        ],
        example: [
          "**Summable.** $\\sum\\frac1{n^2}<\\infty$ so events with probability $\\frac1{n^2}$ occur only finitely often.",
          "**Markov chain.** The fraction of time a chain spends in a state converges to its stationary probability.",
          "**Bernstein.** For rare events (small variance) Bernstein beats Hoeffding.",
        ],
        mistakes: [
          "Using Borel-Cantelli when the probabilities are not summable.",
          "Applying the independent-data law to strongly dependent data without an ergodicity argument.",
          "Assuming Hoeffding applies to unbounded heavy-tailed data.",
        ],
        formulas: [
          "$\\sum P(A_n)<\\infty\\Rightarrow P(A_n\\text{ i.o.})=0$",
          "$\\frac1T\\int_0^Tf(X_t)\\,dt\\to E_\\pi[f]$",
          "Bernstein: variance-sensitive exponential bound",
        ],
      },
      quiz: [
        mc("Basics", "The weak law of large numbers says $\\bar X_n$ converges to $\\mu$", "in probability", ["almost surely only", "exactly", "in the mean square only"], "$P(|\\bar X_n-\\mu|\\ge\\varepsilon)\\to0$."),
        mc("Basics", "The variance of the sample mean of $n$ i.i.d. variables with variance $\\sigma^2$ is", "$\\frac{\\sigma^2}n$", ["$\\sigma^2$", "$n\\sigma^2$", "$\\frac\\sigma n$"], "Variances add."),
        mc("Key ideas", "Chebyshev gives $P(|\\bar X_n-\\mu|\\ge\\varepsilon)\\le$", "$\\frac{\\sigma^2}{n\\varepsilon^2}$", ["$\\frac{\\varepsilon}{\\sigma^2n}$", "$\\frac{\\sigma}{\\sqrt n\\varepsilon}$", "$e^{-n\\varepsilon}$"], "Applied to the sample mean."),
        mc("Key ideas", "The strong law says the sequence of averages", "converges to $\\mu$ with probability $1$", ["converges in probability only", "is monotone", "equals $\\mu$"], "Almost sure convergence."),
        mc("Worked examples", "For a fair coin, $n=100$, $\\varepsilon=0.1$, the Chebyshev bound is", "$0.25$", ["$0.05$", "$0.0569$", "$0.5$"], "$\\frac{0.25}{100\\cdot0.01}$."),
        mc("Worked examples", "To estimate a proportion within $\\pm0.01$ at $95\\%$ confidence, the normal approximation suggests", "$n\\approx9{,}604$", ["$n\\approx100$", "$n\\approx50{,}000$", "$n\\approx500$"], "$\\frac{1.96^2\\cdot0.25}{0.01^2}$."),
        mc("Worked examples", "Throwing $N=10{,}000$ darts to estimate $\\pi$ gives a standard error of about", "$0.016$", ["$0.16$", "$0.0004$", "$1$"], "$4\\sqrt{\\frac{(\\pi/4)(1-\\pi/4)}N}$.", true),
        mc("Theory and proofs", "Hoeffding's bound decays", "exponentially in $n\\varepsilon^2$", ["like $\\frac1n$", "like $\\frac1{\\sqrt n}$", "not at all"], "$2e^{-2n\\varepsilon^2}$."),
        mc("Theory and proofs", "The strong law can be proved (with a fourth moment) using", "Borel-Cantelli, since the tail bounds are summable", ["induction", "the mean value theorem", "Jensen"], "$\\sum\\frac1{n^2}<\\infty$."),
        mc("Theory and proofs", "Almost sure convergence implies", "convergence in probability", ["nothing", "convergence in mean always", "independence"], "But not conversely.", true),
        mc("Common mistakes", "After ten heads in a row, the chance of heads on a fair coin's next flip is", "still $\\frac12$", ["less than $\\frac12$", "more than $\\frac12$", "$0$"], "The gambler's fallacy ignores independence."),
        mc("Common mistakes", "The average of $n$ independent Cauchy variables", "is again standard Cauchy and does not converge", ["converges to $0$", "converges to $1$", "has variance $\\frac1n$"], "The Cauchy has no mean."),
        mc("Common mistakes", "To halve the typical sampling error you need", "four times as many observations", ["twice as many", "half as many", "the same number"], "Error $\\propto\\frac1{\\sqrt n}$.", true),
        mc("Quick reference", "Monte Carlo error is of order", "$\\frac\\sigma{\\sqrt n}$", ["$\\frac\\sigma n$", "$\\sigma\\sqrt n$", "$\\sigma^2$"], "Independent of dimension."),
        mc("Quick reference", "Hoeffding requires the variables to be", "bounded", ["normal", "positive only", "integers"], "$X_i\\in[0,1]$ (or any bounded interval)."),
      ],
    },
  );

  // ---- Expectation: the die's cdf as a staircase; the coupon collector's waiting times. ----
  const dieCdf = (() => {
    const ox = 50; const oy = 140; const sx = 40; const sy = 90;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "cdf of a fair die: F(x) = P(X <= x), and E[X] = 3.5", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 280, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 110, "fg-axis");
    for (let k = 0; k <= 6; k++) {
      const lo = k; const hi = k + 1; const y = k / 6;
      inner += line(...P(lo, y), ...P(hi, y), "fg-a");
      if (k < 6) { inner += line(...P(hi, y), ...P(hi, (k + 1) / 6), "fg-a", true); inner += circle(...P(hi, (k + 1) / 6), 3, "fg-solid-a"); }
      if (k >= 1) inner += text(P(k, 0)[0], oy + 14, String(k), label("fg-tm", "middle", 10));
    }
    inner += line(...P(3.5, 0), ...P(3.5, 1), "fg-b", true) + text(P(3.5, 1)[0], P(3.5, 1)[1] - 6, "mean 3.5", label("fg-tb", "middle", 11));
    inner += text(P(0, 1)[0] - 6, P(0, 1)[1] + 4, "1", label("fg-tm", "end", 10)) + text(P(0, 0.5)[0] - 6, P(0, 0.5)[1] + 4, "1/2", label("fg-tm", "end", 10));
    inner += text(392, 54, "E[X] = 21/6 = 3.5", label("fg-tb", "middle", 12)) + text(392, 78, "E[X^2] = 91/6", label("fg-t", "middle", 11)) + text(392, 100, "Var = 91/6 - 49/4", label("fg-t", "middle", 11)) + text(392, 122, "= 35/12 = 2.917", label("fg-tc", "middle", 12));
    return FG.svg(inner, "The cumulative distribution function of a fair die as a staircase rising by 1 over 6 at each of 1 to 6, from 0 to 1, with the mean 3.5 marked by a dashed vertical line; the expectation is 21 over 6 equal to 3.5 and the variance is 91 over 6 minus 49 over 4 equal to 35 over 12, about 2.917", { w: 480, h: 176 });
  })();
  const couponBars = (() => {
    const vals = [1, 1.2, 1.5, 2, 3, 6]; const x0 = 52; const dx = 52; const base = 144; const u = 18;
    let inner = text(240, 14, "coupon collector: expected rolls for each new face", label("fg-ta", "middle", 12));
    inner += line(34, base, 360, base, "fg-axis");
    vals.forEach((v, i) => {
      inner += rect(x0 + i * dx - 18, base - v * u, 36, v * u, i === 5 ? "fg-fill-b" : "fg-fill-a", 3) + text(x0 + i * dx, base - v * u - 5, String(v), label(i === 5 ? "fg-tb" : "fg-ta", "middle", 11)) + text(x0 + i * dx, base + 14, `${i + 1}${i === 0 ? "st" : i === 1 ? "nd" : i === 2 ? "rd" : "th"}`, label("fg-tm", "middle", 10));
    });
    inner += text(430, 60, "waiting for a new face", label("fg-t", "middle", 10)) + text(430, 76, "is geometric with", label("fg-t", "middle", 10)) + text(430, 92, "p = (6 - k)/6", label("fg-t", "middle", 11)) + text(430, 116, "total 14.7 rolls", label("fg-tb", "middle", 13)) + text(430, 136, "= 6 (1 + 1/2 + ... + 1/6)", label("fg-tm", "middle", 9));
    return FG.svg(inner, "A bar chart of the expected number of rolls to see each new face of a die: 1, 1.2, 1.5, 2, 3 and 6, rising as fewer faces remain; each wait is geometric, and linearity of expectation adds them to give 14.7 rolls in total, which equals 6 times 1 plus 1 half and so on up to one sixth", { w: 480, h: 176 });
  })();
  FIGURES["random-variables-expectation-variance-pmf-pdf-cdf-lotus-indicator-method"] = [
    { section: "Key ideas", caption: "The cdf of a discrete variable is a staircase whose jumps are the pmf values.", svg: dieCdf },
    { section: "Worked examples", caption: "Linearity of expectation adds the waiting times for each new coupon, with no independence needed.", svg: couponBars },
  ];

  // ---- Distributions: the family tree; binomial versus Poisson. ----
  const family = (() => {
    let inner = text(240, 14, "how the common distributions are connected", label("fg-ta", "middle", 12));
    const boxes = { bern: [70, 44, "Bernoulli"], bin: [190, 44, "Binomial"], poi: [320, 44, "Poisson"], geo: [70, 112, "Geometric"], exp: [320, 112, "Exponential"], gam: [430, 112, "Gamma"], nor: [200, 150, "Normal"] };
    Object.values(boxes).forEach(([x, y, t]) => { inner += rect(x - 46, y - 14, 92, 28, "fg-fill-a", 6) + text(x, y + 5, t, label("fg-ta", "middle", 12)); });
    inner += arrow(116, 44, 144, 44, "fg-ink") + text(130, 38, "sum", label("fg-tm", "middle", 9));
    inner += arrow(236, 44, 274, 44, "fg-ink") + text(255, 36, "n large,", label("fg-tm", "middle", 8)) + text(255, 46, "p small", label("fg-tm", "middle", 8));
    inner += arrow(70, 60, 70, 96, "fg-ink") + text(78, 82, "wait", label("fg-tm", "start", 9));
    inner += arrow(116, 112, 274, 112, "fg-ink") + text(195, 106, "continuous limit", label("fg-tm", "middle", 9));
    inner += arrow(366, 112, 384, 112, "fg-ink") + text(375, 128, "sum", label("fg-tm", "middle", 9));
    inner += arrow(190, 60, 200, 134, "fg-ink") + text(172, 100, "n large", label("fg-tm", "end", 9));
    inner += text(430, 44, "memoryless:", label("fg-tb", "middle", 10)) + text(430, 58, "geometric and", label("fg-tb", "middle", 10)) + text(430, 72, "exponential", label("fg-tb", "middle", 10));
    return FG.svg(inner, "A map of relationships: Bernoulli trials sum to a binomial; a binomial with large n and small p is approximately Poisson; waiting for the first success gives a geometric; the geometric's continuous analogue is the exponential, which sums to a gamma; a binomial with large n is approximately normal; geometric and exponential are the two memoryless distributions", { w: 480, h: 176 });
  })();
  const binVsPoisson = (() => {
    const bin = [0.1326, 0.2707, 0.2734, 0.1823, 0.0902, 0.0353, 0.0114]; const poi = [0.1353, 0.2707, 0.2707, 0.1804, 0.0902, 0.0361, 0.012];
    const x0 = 60; const dx = 44; const base = 144; const u = 330;
    let inner = text(240, 14, "Binomial(100, 0.02) and Poisson(2): nearly identical", label("fg-ta", "middle", 12));
    inner += line(40, base, 380, base, "fg-axis");
    bin.forEach((v, k) => {
      inner += rect(x0 + k * dx - 14, base - v * u, 13, v * u, "fg-fill-a", 1) + rect(x0 + k * dx, base - poi[k] * u, 13, poi[k] * u, "fg-fill-b", 1);
      inner += text(x0 + k * dx, base + 14, String(k), label("fg-tm", "middle", 10));
    });
    inner += rect(396, 50, 10, 10, "fg-fill-a", 1) + text(412, 59, "binomial", label("fg-ta", "start", 10)) + rect(396, 68, 10, 10, "fg-fill-b", 1) + text(412, 77, "Poisson", label("fg-tb", "start", 10));
    inner += text(430, 108, "k = 0: 0.1326", label("fg-ta", "middle", 10)) + text(430, 122, "vs 0.1353", label("fg-tb", "middle", 10)) + text(430, 142, "agree to ~2 decimals", label("fg-tm", "middle", 9));
    return FG.svg(inner, "Paired bars for k from 0 to 6 comparing the probabilities of the binomial distribution with n equal 100 and p equal 0.02 and the Poisson distribution with mean 2; the heights are almost identical, for example 0.1326 against 0.1353 at k equal 0, illustrating the Poisson limit of the binomial for rare events", { w: 480, h: 176 });
  })();
  FIGURES["common-distributions-discrete-continuous-families-relationships-poisson-limit-memorylessness"] = [
    { section: "Key ideas", caption: "Each distribution is a limit, sum or continuous analogue of another.", svg: family },
    { section: "Worked examples", caption: "For many rare chances, the Poisson matches the binomial closely.", svg: binVsPoisson },
  ];

  // ---- LLN: a running average; the bound comparison. ----
  const runningAverage = (() => {
    const ox = 44; const oy = 148; const sx = 1.6; const sy = 120;
    const P = (n, v) => [ox + n * sx, oy - (v - 0.2) * sy];
    const rnd = mulberry(7); let heads = 0; const pts = [];
    for (let n = 1; n <= 200; n++) { heads += rnd() < 0.5 ? 1 : 0; pts.push([n, heads / n]); }
    let inner = text(240, 14, "running average of fair coin flips settles near 1/2", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 330, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 120, "fg-axis");
    inner += line(...P(0, 0.5), ...P(200, 0.5), "fg-c", true);
    let upper = ""; let lower = "";
    for (let n = 20; n <= 200; n += 4) { const w = 1.96 * 0.5 / Math.sqrt(n); upper += `${upper ? "L" : "M"}${P(n, 0.5 + w)[0].toFixed(1)},${P(n, 0.5 + w)[1].toFixed(1)}`; lower += `${lower ? "L" : "M"}${P(n, 0.5 - w)[0].toFixed(1)},${P(n, 0.5 - w)[1].toFixed(1)}`; }
    inner += FG.path(upper, "fg-b") + FG.path(lower, "fg-b");
    inner += FG.path(pts.map(([n, v], i) => `${i ? "L" : "M"}${P(n, v)[0].toFixed(1)},${P(n, v)[1].toFixed(1)}`).join(""), "fg-a");
    inner += text(P(200, 0.5)[0] + 6, P(0, 0.5)[1] + 4, "0.5", label("fg-tc", "start", 11)) + text(ox + 330, oy + 14, "n", label("fg-tm", "middle", 11));
    inner += text(P(30, 0.5 + 1.96 * 0.5 / Math.sqrt(30))[0] + 6, P(0, 0.5 + 1.96 * 0.5 / Math.sqrt(30))[1] - 8, "band 1.96 / (2 sqrt n)", label("fg-tb", "start", 9));
    inner += text(430, 56, "error shrinks like", label("fg-t", "middle", 10)) + text(430, 72, "1 / sqrt(n)", label("fg-tb", "middle", 12)) + text(430, 100, "4 times the flips", label("fg-t", "middle", 10)) + text(430, 116, "halves the error", label("fg-t", "middle", 10));
    return FG.svg(inner, "A simulated running average of 200 fair coin flips, wiggling widely at first and then settling close to the dashed line at 0.5, within a narrowing orange band of width proportional to one over the square root of n; the error shrinks like one over root n, so four times as many flips halves it", { w: 480, h: 176 });
  })();
  const boundTable = (() => {
    const rows = [["n = 100", "0.25", "0.2707", "0.0569"], ["n = 500", "0.05", "0.00009", "0.0000089"]];
    let inner = text(240, 14, "P(|average - 0.5| >= 0.1) for fair coin flips", label("fg-ta", "middle", 12));
    const heads = ["", "Chebyshev", "Hoeffding", "exact"]; const xs = [60, 170, 290, 400]; const cls = ["fg-t", "fg-ta", "fg-tb", "fg-tc"];
    heads.forEach((h, i) => { inner += text(xs[i], 44, h, label(cls[i], "middle", 12)); });
    rows.forEach((r, j) => {
      const y = 60 + j * 44;
      inner += rect(10, y, 460, 36, j === 0 ? "fg-fill-a" : "fg-fill-c", 6);
      r.forEach((v, i) => { inner += text(xs[i], y + 23, v, label(i === 0 ? "fg-t" : cls[i], "middle", 13)); });
    });
    inner += text(240, 160, "Hoeffding is looser at n = 100 but far tighter at n = 500", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A table comparing bounds on the probability that the average of n fair coin flips is at least 0.1 from 0.5: for n equal to 100 Chebyshev gives 0.25, Hoeffding gives 0.2707 and the exact value is 0.0569; for n equal to 500 Chebyshev gives 0.05, Hoeffding gives 0.00009 and the exact value is 0.0000089, showing exponential bounds win for larger n", { w: 480, h: 176 });
  })();
  FIGURES["law-of-large-numbers-weak-strong-chebyshev-hoeffding-monte-carlo-convergence-modes"] = [
    { section: "Key ideas", caption: "The running average settles near the true probability, with fluctuations shrinking like one over the square root of n.", svg: runningAverage },
    { section: "Worked examples", caption: "Chebyshev is always valid but loose; Hoeffding is exponentially tight for large samples.", svg: boundTable },
  ];
})();
