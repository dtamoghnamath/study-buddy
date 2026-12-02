// Built-in topics (Statistics, undergraduate, batch 5: design and computing): experimental design,
// time series first look, simulation and the bootstrap, statistical computing.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "experimental-design-randomization-blocking-factorial",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Experimental Design: Randomization, Blocking, Factorials and Sample Size",
      keywords: ["randomization blocking and replication principles", "completely randomized versus randomized block design", "two by two factorial design main effects and interaction", "interaction plot with nonparallel lines", "sample size per group for comparing two means", "one factor at a time versus factorial experiments", "paired design variance reduction with correlation", "counting random assignments in a randomization test", "sample size formula from power and effect size", "design of experiments"],
      intro: [
        "A well-designed experiment answers a question cleanly, with as little data as possible. Three principles do most of the work: **randomization** (assign treatments by chance), **replication** (use enough units to estimate the noise) and **blocking** (compare like with like).",
        "**Randomization** makes the groups alike on average in every way, measured or not, so a difference in outcomes can be attributed to the treatment. **Blocking** groups similar units (the same person, the same field, the same day) and randomizes within each group, removing a source of noise.",
        "A **factorial design** varies several factors at once, so it can estimate each factor's effect and whether the factors **interact**. And before collecting data, a **sample size** calculation says how many units are needed to detect an effect of a given size.",
      ],
      key: [
        "**Completely randomized design:** every unit is assigned to a treatment at random.",
        "**Randomized block design:** units are grouped into blocks; each treatment is randomized within every block. A **paired** design is the case of blocks of size $2$.",
        "**$2\\times2$ factorial:** two factors at two levels each, with cell means $(1),a,b,ab$. Main effect of $A=\\frac{(a+ab)-((1)+b)}{2}$; interaction $=\\frac{(ab-b)-(a-(1))}{2}$.",
        "**Sample size** for comparing two means ($\\alpha$ two-sided, power $1-\\beta$): $n=\\frac{2\\sigma^2(z_{\\alpha/2}+z_\\beta)^2}{\\delta^2}$ per group, where $\\delta$ is the difference to detect.",
        "**Paired variance:** $\\text{Var}(\\bar d)=\\frac{2\\sigma^2(1-\\rho)}{n}$, smaller than $\\frac{2\\sigma^2}{n}$ when the pair correlation $\\rho>0$.",
      ],
      theory: [
        "**What randomization does.** Chance assignment is independent of everything about the units, so any lurking variable is balanced between groups on average. This is why a randomized experiment can support a causal conclusion while an observational comparison cannot.",
        "**What blocking does.** If units differ a lot (people vary in baseline fitness), that variation inflates the noise. Comparing treatments within blocks removes the block-to-block differences from the comparison, so the same effect is easier to see.",
        "**Why factorial designs.** Changing one factor at a time wastes runs and cannot detect interactions, where the effect of one factor depends on the level of another. A factorial design estimates both main effects and the interaction from the same runs.",
        "**Planning the size.** The needed $n$ grows with the noise $\\sigma^2$ and shrinks with the square of the effect $\\delta$: detecting an effect half as large needs four times as many units.",
      ],
      proofs: [
        "**Randomization balances covariates on average.** Let a covariate $x$ be fixed for each unit and let the groups be a random split of $2n$ units into two groups of $n$. Each unit lands in group $1$ with probability $\\frac12$, so $E(\\bar x_1)=E(\\bar x_2)=\\bar x$ and $E(\\bar x_1-\\bar x_2)=0$ for **any** covariate, measured or not.",
        "**Counting assignments.** With $2n$ units and two equal groups there are $\\binom{2n}{n}$ equally likely assignments. For $n=4$ that is $\\binom84=70$. If the outcome separates the groups perfectly, only $2$ of the $70$ assignments (the observed one and its mirror) are as extreme, so the two-sided randomization $p$-value is $\\frac{2}{70}=.029$, and it cannot be smaller than that with this design.",
        "**Pairing reduces variance.** For a pair with correlation $\\rho$ and variance $\\sigma^2$ per unit, the difference has $\\text{Var}(X_1-X_2)=2\\sigma^2-2\\rho\\sigma^2=2\\sigma^2(1-\\rho)$. The mean of $n$ differences has variance $\\frac{2\\sigma^2(1-\\rho)}{n}$. With $\\rho=.6$ this is $40\\%$ of the unpaired variance.",
        "**The sample size formula.** The test statistic for a difference $\\delta$ has standard error $\\sigma\\sqrt{\\frac2n}$. To reject at level $\\alpha$ with power $1-\\beta$, the true difference must exceed the critical value by $z_\\beta$ standard errors: $\\frac{\\delta}{\\sigma\\sqrt{2/n}}=z_{\\alpha/2}+z_\\beta$. Solving for $n$ gives $n=\\frac{2\\sigma^2(z_{\\alpha/2}+z_\\beta)^2}{\\delta^2}$.",
        "**Factorial effects are precise.** With $r$ runs in each of the four cells, each cell mean has variance $\\frac{\\sigma^2}{r}$. The main effect of $A$ is $\\frac12(\\bar y_a+\\bar y_{ab}-\\bar y_{(1)}-\\bar y_b)$, whose variance is $\\frac14\\cdot4\\cdot\\frac{\\sigma^2}r=\\frac{\\sigma^2}{r}$. The same holds for $B$ and for the interaction.",
        "**Factorial versus one factor at a time.** To estimate $A$ with variance $\\frac{\\sigma^2}{r}$ by comparing two groups of $2r$ units costs $4r$ runs. Doing the same separately for $B$ costs another $4r$, so $8r$ runs in all and no interaction. The factorial achieves both with $4r$ runs: twice as efficient.",
      ],
      example: [
        "**Sample size.** To detect a difference of $\\delta=5$ points when $\\sigma=10$, with $\\alpha=.05$ and power $.80$: $n=\\frac{2(100)(1.96+0.84)^2}{25}=\\frac{200\\cdot7.85}{25}=62.8$, so about $63$ per group. To detect $\\delta=2.5$ would need about $251$ per group.",
        "**Factorial.** Cell means: $(1)=20$, $a=30$, $b=22$, $ab=40$. Main effect of $A$: $\\frac{30+40-20-22}{2}=14$. Main effect of $B$: $\\frac{22+40-20-30}{2}=6$. Interaction: $\\frac{40-30-22+20}{2}=4$.",
        "The effect of $A$ is $30-20=10$ when $B$ is low but $40-22=18$ when $B$ is high: the lines in an interaction plot are not parallel, and the difference $18-10=8$ equals twice the interaction effect.",
        "**Pairing.** With pair correlation $\\rho=.6$, the paired design has variance factor $2(1-.6)=0.8$ against $2$ for the unpaired design: a $60\\%$ reduction, so the same precision needs only $40\\%$ as many subjects.",
      ],
      mistakes: [
        "**Choosing** treatments for units (by convenience or judgment) instead of **randomizing**.",
        "Treating **repeated measurements** on the same unit as independent replicates (pseudoreplication).",
        "Analyzing a **paired or blocked** design as if it were unpaired.",
        "Interpreting **main effects** in the presence of a strong **interaction** without looking at it.",
        "Calculating sample size **after** the study, or using the observed effect as the effect to detect.",
      ],
      formulas: [
        "$n=\\frac{2\\sigma^2(z_{\\alpha/2}+z_\\beta)^2}{\\delta^2}$ per group; for $\\alpha=.05$, power $.80$: $(z_{\\alpha/2}+z_\\beta)^2\\approx7.85$",
        "paired: $\\text{Var}(\\bar d)=\\frac{2\\sigma^2(1-\\rho)}{n}$; number of assignments $\\binom{2n}{n}$",
        "$2^2$: $A=\\frac{a+ab-(1)-b}{2}$, $B=\\frac{b+ab-(1)-a}{2}$, $AB=\\frac{ab-a-b+(1)}{2}$; each has variance $\\frac{\\sigma^2}r$",
      ],
      deep: {
        intro: [
          "**Latin squares and fractional factorials.** With many factors, running every combination is expensive. A **fractional factorial** runs a carefully chosen fraction, accepting that some high-order interactions cannot be separated from main effects (they are **aliased**).",
          "**Randomization inference.** Instead of assuming normal errors, one can test by recomputing the statistic for every possible random assignment. The $p$-value is the proportion at least as extreme, and it is valid exactly because of the randomization.",
          "**Cluster randomization.** When whole groups (schools, clinics) are randomized, outcomes within a group are correlated, so the effective sample size is smaller: the variance is inflated by the design effect $1+(m-1)\\rho$ for clusters of size $m$.",
        ],
        key: [
          "**Aliasing:** two effects that cannot be told apart in a fractional design.",
          "**Randomization test:** the reference distribution comes from the random assignment itself.",
          "**Design effect:** $1+(m-1)\\rho$ for clusters of size $m$.",
        ],
        example: [
          "**Fraction.** Seven two-level factors need $128$ runs for the full design, but $8$ runs for a $2^{7-4}$ fraction that estimates only main effects.",
          "**Randomization test.** In the $n=4$ example, list all $70$ splits, compute the mean difference for each, and see where the observed one falls.",
          "**Design effect.** Clusters of $m=21$ with $\\rho=.05$ inflate the variance by $1+20(.05)=2$: half the effective sample size.",
        ],
        mistakes: [
          "Ignoring clustering and treating all members of a group as independent.",
          "Reading aliased effects as if they were separately estimated.",
          "Using a randomization test on data that were not randomized.",
        ],
        formulas: [
          "design effect $=1+(m-1)\\rho$",
          "full factorial: $2^k$ runs; fraction $2^{k-p}$",
          "randomization $p=\\frac{\\#\\text{assignments at least as extreme}}{\\binom{2n}{n}}$",
        ],
      },
      quiz: [
        mc("Basics", "Random assignment of treatments is used so that", "groups are alike on average, even on unmeasured variables", ["the experiment is cheaper", "all units respond identically", "the noise disappears"], "It balances lurking variables in expectation."),
        mc("Basics", "Blocking means", "grouping similar units and randomizing within groups", ["choosing the best units", "removing outliers", "using one group"], "It removes block-to-block variation."),
        mc("Key ideas", "A $2\\times2$ factorial design has", "two factors, each at two levels", ["two units", "four factors", "one factor at four levels"], "Four treatment combinations."),
        mc("Key ideas", "The needed sample size per group", "grows as the effect to detect gets smaller", ["shrinks as the noise grows", "does not depend on $\\sigma$", "is independent of power"], "$n\\propto\\sigma^2/\\delta^2$."),
        mc("Worked examples", "For $\\delta=5$, $\\sigma=10$, $\\alpha=.05$, power $.80$, the sample size is about", "$63$ per group", ["$16$", "$250$", "$5$"], "$\\frac{2\\cdot100\\cdot7.85}{25}$."),
        mc("Worked examples", "In the factorial example (cells $20,30,22,40$), the main effect of $A$ is", "$14$", ["$10$", "$6$", "$4$"], "$\\frac{30+40-20-22}{2}$."),
        mc("Worked examples", "There the effect of $A$ at low and high $B$ is", "$10$ and $18$, so there is an interaction", ["$14$ and $14$", "$6$ and $6$", "$0$ and $4$"], "Not parallel lines.", true),
        mc("Theory and proofs", "Randomization gives $E(\\bar x_1-\\bar x_2)=$", "$0$ for any covariate", ["the treatment effect", "$\\sigma^2$", "$1$"], "Each unit is equally likely to be in either group."),
        mc("Theory and proofs", "Splitting $8$ units into two groups of $4$ can be done in", "$70$ ways", ["$8$ ways", "$16$ ways", "$256$ ways"], "$\\binom84$."),
        mc("Theory and proofs", "With pair correlation $.6$ the paired design variance is what fraction of the unpaired variance?", "$40\\%$", ["$60\\%$", "$100\\%$", "$25\\%$"], "$1-\\rho$.", true),
        mc("Common mistakes", "Analyzing a paired design as two independent groups", "wastes the pairing and loses power", ["is more powerful", "is required", "removes bias"], "The pair correlation is ignored."),
        mc("Common mistakes", "Measuring the same subject five times and counting $5$ independent replicates is", "pseudoreplication", ["good practice", "blocking", "randomization"], "The measurements are correlated."),
        mc("Common mistakes", "Sample size should be calculated", "before collecting data, for a meaningful effect size", ["after the study", "from the observed $p$-value", "never"], "Planning, not post hoc.", true),
        mc("Quick reference", "A factorial design gets both main effects with", "half the runs of two one-factor experiments", ["twice the runs", "the same runs but no interaction", "no randomization"], "$4r$ versus $8r$."),
        mc("Quick reference", "Detecting an effect half as large needs about", "four times as many units", ["twice as many", "the same", "half as many"], "$n\\propto1/\\delta^2$."),
      ],
    },
    {
      id: "time-series-trend-seasonality-autocorrelation",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Time Series: Trend, Seasonality, Autocorrelation and AR(1)",
      keywords: ["autocorrelation function of a time series", "ar1 model stationary variance and autocorrelation", "moving average smoothing of a time series", "differencing to remove a trend", "random walk versus stationary process", "forecasting with an ar1 model mean reversion", "trend and seasonal decomposition", "white noise bounds for the correlogram", "stationarity of a time series", "serial correlation breaks independence"],
      intro: [
        "A **time series** is a sequence of measurements taken over time: daily temperatures, monthly sales, a stock price. The order matters, and nearby values are usually **related**, which breaks the independence assumption of most introductory methods.",
        "A first look splits a series into a **trend** (slow long-run movement), **seasonality** (a repeating pattern, such as yearly or weekly) and **noise**. Smoothing and differencing help reveal and remove these.",
        "The key tool for studying dependence is the **autocorrelation**: the correlation between the series and itself shifted by a **lag** $h$. The simplest model with autocorrelation is the **AR(1)** process, where each value is a fraction of the previous value plus new noise.",
      ],
      key: [
        "**Autocorrelation at lag $h$:** $r_h=\\frac{\\sum(x_t-\\bar x)(x_{t+h}-\\bar x)}{\\sum(x_t-\\bar x)^2}$. A plot of $r_h$ against $h$ is the **correlogram**.",
        "**Stationary:** the mean, variance and autocorrelations do not change over time. Many methods require it.",
        "**AR(1):** $x_t=\\phi x_{t-1}+\\varepsilon_t$ with $|\\phi|<1$; variance $\\frac{\\sigma^2}{1-\\phi^2}$ and autocorrelation $\\rho_h=\\phi^h$.",
        "**Moving average of order $k$:** the mean of $k$ consecutive values; it smooths noise.",
        "**Differencing:** $\\Delta x_t=x_t-x_{t-1}$ removes a linear trend and often makes a series stationary.",
      ],
      theory: [
        "**Why independence fails.** If today's value is high, tomorrow's is probably high too. Treating $n$ correlated observations as $n$ independent ones understates the uncertainty (the effective sample size is smaller), so standard errors and $p$-values are wrong.",
        "**Smoothing.** A moving average replaces each value by the average of its neighbors: noise is averaged out while a slowly varying trend remains. A wider window smooths more but blurs real changes.",
        "**Random walk versus AR(1).** A random walk $x_t=x_{t-1}+\\varepsilon_t$ (the case $\\phi=1$) wanders without returning to a mean, and its variance grows over time. An AR(1) with $|\\phi|<1$ is pulled back toward its mean.",
        "**Reading a correlogram.** For pure noise, about $95\\%$ of the sample autocorrelations lie within $\\pm\\frac{1.96}{\\sqrt n}$. Bars beyond these bounds, or a slow decay, signal dependence.",
      ],
      proofs: [
        "**Stationary variance of AR(1).** If $x_t=\\phi x_{t-1}+\\varepsilon_t$ with $\\varepsilon_t$ independent of $x_{t-1}$, then $\\text{Var}(x)=\\phi^2\\text{Var}(x)+\\sigma^2$. Solving, $\\text{Var}(x)=\\frac{\\sigma^2}{1-\\phi^2}$, which requires $|\\phi|<1$.",
        "**Autocorrelation of AR(1).** Multiplying $x_t=\\phi x_{t-1}+\\varepsilon_t$ by $x_{t-h}$ and taking expectations (for $h\\geq1$ the noise term is uncorrelated with $x_{t-h}$) gives $\\gamma_h=\\phi\\gamma_{h-1}$, so $\\gamma_h=\\phi^h\\gamma_0$ and $\\rho_h=\\phi^h$.",
        "**Moving averages reduce noise.** For independent noise with variance $\\sigma^2$, a $k$-point moving average has variance $\\frac{k\\sigma^2}{k^2}=\\frac{\\sigma^2}k$. A $3$-point average cuts the noise variance to one third.",
        "**Differencing removes a linear trend.** If $y_t=a+bt+x_t$ with $x_t$ stationary, then $y_t-y_{t-1}=b+(x_t-x_{t-1})$, which has a constant mean $b$ and is stationary.",
        "**A random walk is not stationary.** Writing $x_t=\\varepsilon_1+\\dots+\\varepsilon_t$ (with $x_0=0$), $\\text{Var}(x_t)=t\\sigma^2$, which grows without bound, so the variance depends on time.",
        "**AR(1) forecasts.** Since future noise has mean zero, $E(x_{t+h}\\mid x_t)=\\phi^hx_t$: forecasts decay geometrically toward the mean. The forecast error is $\\varepsilon_{t+h}+\\phi\\varepsilon_{t+h-1}+\\dots+\\phi^{h-1}\\varepsilon_{t+1}$ with variance $\\sigma^2\\frac{1-\\phi^{2h}}{1-\\phi^2}$.",
      ],
      example: [
        "**Moving average.** The series $10,12,11,15,14,18$ has $3$-point moving averages $\\frac{10+12+11}{3}=11$, $12.67$, $13.33$ and $15.67$: a smooth upward trend emerges from the jagged data.",
        "**AR(1) with $\\phi=0.8$ and $\\sigma=1$.** The variance is $\\frac{1}{1-.64}=2.78$ and the autocorrelations are $\\rho_1=.8$, $\\rho_2=.64$, $\\rho_3=.512$: they decay slowly.",
        "**Forecasting.** If the current value is $x_t=3$, the forecasts are $2.4$ one step ahead and $1.92$ two steps ahead, heading toward the mean $0$. The forecast variances are $1$ and $1.64$, growing toward the stationary variance $2.78$.",
        "**Is it noise?** For $n=100$ observations, sample autocorrelations of white noise should lie within $\\pm\\frac{1.96}{10}=\\pm.196$. A lag-1 autocorrelation of $.45$ is far outside, so the series is not independent.",
      ],
      mistakes: [
        "Using **ordinary standard errors and $p$-values** for a series with strong autocorrelation.",
        "Concluding a **trend** from a stationary but autocorrelated series (such series wander and can look like trends).",
        "**Differencing** a series that is already stationary, which adds noise.",
        "**Extrapolating** a trend far into the future.",
        "Using a **window** so wide that real changes are smoothed away.",
      ],
      formulas: [
        "$r_h=\\frac{\\sum(x_t-\\bar x)(x_{t+h}-\\bar x)}{\\sum(x_t-\\bar x)^2}$; white-noise bound $\\pm\\frac{1.96}{\\sqrt n}$",
        "AR(1): $\\text{Var}=\\frac{\\sigma^2}{1-\\phi^2}$, $\\rho_h=\\phi^h$, forecast $\\phi^hx_t$ with variance $\\sigma^2\\frac{1-\\phi^{2h}}{1-\\phi^2}$",
        "$k$-point moving average of noise: variance $\\frac{\\sigma^2}k$; random walk: $\\text{Var}(x_t)=t\\sigma^2$",
      ],
      deep: {
        intro: [
          "**ARMA and ARIMA models.** An AR($p$) model uses $p$ past values; an MA($q$) model uses $q$ past noise terms; ARIMA adds differencing. The correlogram and the partial correlogram help choose the orders.",
          "**Seasonal differencing.** For monthly data with a yearly pattern, subtracting the value $12$ months earlier, $x_t-x_{t-12}$, removes the seasonal component.",
          "**Spurious regression.** Two unrelated random walks, regressed on each other, often show a high $R^2$ and a significant slope, because both wander. Differencing or special methods are needed.",
        ],
        key: [
          "**ARIMA:** autoregression, differencing and moving average combined.",
          "**Seasonal differencing:** $x_t-x_{t-s}$ for period $s$.",
          "**Spurious regression:** apparent relation between independent trending series.",
        ],
        example: [
          "**Seasonal difference.** Monthly sales with a December peak: $x_t-x_{t-12}$ compares each month with the same month a year earlier.",
          "**Spurious.** Two independent random walks regressed on each other can give $R^2$ above $.5$ routinely.",
          "**AR(2).** $x_t=0.5x_{t-1}+0.3x_{t-2}+\\varepsilon_t$ uses two lags.",
        ],
        mistakes: [
          "Regressing one trending series on another without checking for spurious relation.",
          "Differencing twice without need.",
          "Choosing a model by eye from a correlogram of a short series.",
        ],
        formulas: [
          "AR($p$): $x_t=\\sum_{i=1}^p\\phi_ix_{t-i}+\\varepsilon_t$",
          "seasonal difference: $x_t-x_{t-s}$",
          "ARIMA$(p,d,q)$: $d$ differences, then ARMA$(p,q)$",
        ],
      },
      quiz: [
        mc("Basics", "A time series differs from ordinary data because", "the order matters and nearby values are related", ["it has no noise", "it is always stationary", "it needs no model"], "Observations are not independent."),
        mc("Basics", "The autocorrelation at lag $h$ is the correlation of the series with", "itself shifted by $h$ steps", ["another series", "its mean", "its trend only"], "A lagged copy."),
        mc("Key ideas", "A stationary series has", "constant mean, variance and autocorrelations over time", ["a growing variance", "a linear trend", "no noise"], "Its behavior does not change over time."),
        mc("Key ideas", "For an AR(1) with $\\phi=0.8$, the lag-2 autocorrelation is", "$0.64$", ["$0.8$", "$1.6$", "$0.4$"], "$\\phi^2$."),
        mc("Worked examples", "The $3$-point moving average of $10,12,11$ is", "$11$", ["$12$", "$10$", "$33$"], "$\\frac{33}3$."),
        mc("Worked examples", "For AR(1) with $\\phi=.8$ and $\\sigma=1$, the stationary variance is", "$2.78$", ["$1$", "$1.8$", "$5$"], "$\\frac1{1-.64}$."),
        mc("Worked examples", "If $x_t=3$ and $\\phi=.8$, the two-step forecast is", "$1.92$", ["$2.4$", "$3$", "$0$"], "$.64\\times3$.", true),
        mc("Theory and proofs", "The stationary variance of AR(1) is", "$\\frac{\\sigma^2}{1-\\phi^2}$", ["$\\sigma^2(1-\\phi)$", "$\\sigma^2\\phi^2$", "$\\frac{\\sigma^2}{\\phi}$"], "From $v=\\phi^2v+\\sigma^2$."),
        mc("Theory and proofs", "A $k$-point moving average of independent noise has variance", "$\\frac{\\sigma^2}{k}$", ["$k\\sigma^2$", "$\\sigma^2$", "$\\sigma^2/k^2$"], "Averaging reduces noise."),
        mc("Theory and proofs", "The variance of a random walk after $t$ steps is", "$t\\sigma^2$, growing with time", ["$\\sigma^2$", "$\\frac{\\sigma^2}{t}$", "$0$"], "So it is not stationary.", true),
        mc("Common mistakes", "Ordinary standard errors for an autocorrelated series are", "too small (overconfident)", ["too large", "exactly right", "undefined"], "The effective sample size is smaller."),
        mc("Common mistakes", "Differencing a series that is already stationary", "adds unnecessary noise", ["improves it", "removes the mean only", "is required"], "Over-differencing."),
        mc("Common mistakes", "A stationary but autocorrelated series can", "wander and look like it has a trend", ["never wander", "always have constant values", "have no variance"], "Slow decay in autocorrelation.", true),
        mc("Quick reference", "For $n=100$ observations of white noise, autocorrelations should mostly stay within", "$\\pm0.196$", ["$\\pm1$", "$\\pm0.5$", "$\\pm0.02$"], "$\\frac{1.96}{\\sqrt{100}}$."),
        mc("Quick reference", "Subtracting the value from $12$ months earlier removes", "a yearly seasonal pattern", ["noise", "all trends", "the mean"], "Seasonal differencing."),
      ],
    },
    {
      id: "simulation-monte-carlo-and-bootstrap",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Simulation and the Bootstrap: Learning from Random Draws",
      keywords: ["monte carlo estimation and its error", "inverse transform sampling from a distribution function", "bootstrap standard error and percentile interval", "resampling with replacement from the data", "estimating pi with random points", "limits of the bootstrap for the sample maximum", "monte carlo error decreases like one over root n", "ideal bootstrap variance of the sample mean", "fraction of distinct observations in a bootstrap sample", "simulation study to check a statistical method"],
      intro: [
        "**Simulation** uses a computer's random numbers to answer questions that are hard to solve with algebra. Instead of deriving a probability, we **generate many random outcomes** and count. This is the **Monte Carlo method**.",
        "The **bootstrap** applies the same idea to data. To learn how much a statistic (a median, a correlation) would vary from sample to sample, we **resample the data with replacement** many times, recompute the statistic each time, and look at how it varies.",
        "Both rely on the law of large numbers: averages of many random draws settle near the quantity of interest, with an error that shrinks like $\\frac{1}{\\sqrt N}$.",
      ],
      key: [
        "**Monte Carlo estimate:** to estimate $E[g(X)]$, average $g(X_i)$ over $N$ random draws. The standard error is $\\frac{\\sigma_g}{\\sqrt N}$.",
        "**Probability by simulation:** the proportion $\\hat p$ of draws in the event has $\\text{SE}=\\sqrt{\\frac{p(1-p)}N}$.",
        "**Inverse transform:** if $U$ is uniform on $(0,1)$ and $F$ is a distribution function, then $X=F^{-1}(U)$ has distribution $F$. For the exponential, $X=-\\frac{\\ln U}{\\lambda}$.",
        "**Bootstrap:** draw $n$ values **with replacement** from the $n$ observed values, compute the statistic, repeat $B$ times (say $1000$). The standard deviation of the results estimates the standard error; the $2.5\\%$ and $97.5\\%$ percentiles give a $95\\%$ interval.",
        "**Limits:** the bootstrap works poorly for extremes (the maximum) and very small samples.",
      ],
      theory: [
        "**Why simulation works.** By the law of large numbers, the average of $g(X_i)$ converges to $E[g(X)]$. By the central limit theorem the error is approximately normal with standard deviation $\\frac{\\sigma_g}{\\sqrt N}$, so we can state how precise the answer is.",
        "**The cost of precision.** Halving the error requires **four times** as many draws. Simulation is reliable but not fast to converge; cleverness (variance reduction) can help.",
        "**The bootstrap idea.** The sample is our best picture of the population. Resampling from it mimics drawing new samples from the population, so the variation of the statistic across resamples approximates its variation across real samples.",
        "**Simulation studies.** To check whether a method (a confidence interval, a test) works, simulate data from a known truth many times and see how often the method is right. This is how coverage and error rates are checked.",
      ],
      proofs: [
        "**Monte Carlo standard error.** If $\\hat\\mu=\\frac1N\\sum g(X_i)$ with independent draws, then $\\text{Var}(\\hat\\mu)=\\frac{\\sigma_g^2}{N}$, so $\\text{SE}=\\frac{\\sigma_g}{\\sqrt N}$. For a probability, $g$ is an indicator with variance $p(1-p)$.",
        "**Inverse transform sampling.** For $U\\sim\\text{Uniform}(0,1)$ and an increasing $F$, $P(F^{-1}(U)\\leq x)=P(U\\leq F(x))=F(x)$. So $X=F^{-1}(U)$ has distribution function $F$. For the exponential, $F(x)=1-e^{-\\lambda x}$, so $F^{-1}(u)=-\\frac{\\ln(1-u)}{\\lambda}$, and since $1-U$ is also uniform, $X=-\\frac{\\ln U}\\lambda$ works.",
        "**The ideal bootstrap variance of the mean.** Resampling draws $n$ values independently from the $n$ observed values, each with probability $\\frac1n$. That distribution has mean $\\bar x$ and variance $m_2=\\frac1n\\sum(x_i-\\bar x)^2$. So $\\text{Var}^*(\\bar x^*)=\\frac{m_2}{n}$, and the bootstrap standard error is $\\sqrt{\\frac{m_2}{n}}=s\\sqrt{\\frac{n-1}{n}}\\cdot\\frac{1}{\\sqrt n}$, nearly the usual $\\frac{s}{\\sqrt n}$.",
        "**A bootstrap sample omits about $37\\%$ of the data.** An observation is missed in one draw with probability $1-\\frac1n$, so it is missed in all $n$ draws with probability $\\left(1-\\frac1n\\right)^n\\to e^{-1}=.368$. For $n=10$ this is $.9^{10}=.349$. So a bootstrap sample contains about $63\\%$ of the distinct observations, with the rest repeated.",
        "**The number of distinct resamples is finite.** The number of distinct multisets of size $n$ from $n$ values is $\\binom{2n-1}{n}$: $35$ for $n=4$ and $126$ for $n=5$. With $B=1000$ random resamples we sample this set, adding a small simulation error on top.",
        "**The bootstrap fails for the maximum.** The bootstrap maximum equals the original maximum whenever that value is drawn at least once, which has probability $1-\\left(1-\\frac1n\\right)^n\\to.632$. So the bootstrap distribution of the maximum has a large lump at the sample maximum, unlike the true sampling distribution, which is continuous.",
      ],
      example: [
        "**Estimating $\\pi$.** Throw $N$ random points in the unit square; the fraction inside the quarter circle estimates $p=\\frac\\pi4=.785$, so $\\hat\\pi=4\\hat p$. The standard error is $4\\sqrt{\\frac{.785\\cdot.215}{N}}=\\frac{1.64}{\\sqrt N}$: $.164$ for $N=100$, $.0164$ for $N=10{,}000$, $.00164$ for $N=1{,}000{,}000$. Each extra correct digit costs $100$ times as many points.",
        "**Exponential draws.** With $\\lambda=2$ and $U=.37$: $X=-\\frac{\\ln.37}{2}=\\frac{.994}2=.497$.",
        "**Bootstrap SE of the mean.** For the data $2,4,6,8$: $\\bar x=5$, $m_2=5$, so $\\text{SE}^*=\\sqrt{\\frac54}=1.118$, a little below the usual $\\frac{s}{\\sqrt n}=\\frac{2.58}{2}=1.29$ (ratio $\\sqrt{3/4}=.866$).",
        "**Percentile interval.** With $B=1000$ bootstrap means sorted, the $95\\%$ interval runs from about the $25$th to the $975$th value.",
      ],
      mistakes: [
        "Resampling **without** replacement (that just reproduces the sample).",
        "Using the bootstrap for the **maximum**, a very small sample, or when the data are **not independent**.",
        "Using **too few** replications (a handful) for percentile intervals.",
        "Forgetting that simulation results have their own **Monte Carlo error**.",
        "Not setting a **seed**, so the results cannot be reproduced.",
      ],
      formulas: [
        "$\\text{SE}(\\hat\\mu)=\\frac{\\sigma_g}{\\sqrt N}$; probability: $\\sqrt{\\frac{p(1-p)}N}$",
        "$X=F^{-1}(U)$; exponential: $X=-\\frac{\\ln U}{\\lambda}$",
        "bootstrap SE of the mean $=\\sqrt{m_2/n}$; share of data omitted $\\left(1-\\frac1n\\right)^n\\to e^{-1}$",
        "distinct resamples: $\\binom{2n-1}{n}$",
      ],
      deep: {
        intro: [
          "**Variance reduction.** Antithetic variables (using both $U$ and $1-U$), control variates and importance sampling reduce the variance of a Monte Carlo estimate at no extra cost per draw.",
          "**Bootstrap intervals.** Besides the percentile interval, the **bootstrap-$t$** and **BCa** intervals correct for bias and skewness and have better coverage.",
          "**Markov chain Monte Carlo.** When direct sampling is impossible (for example from a Bayesian posterior), a Markov chain whose long-run distribution is the target generates dependent draws.",
        ],
        key: [
          "**Antithetic:** pair $U$ with $1-U$.",
          "**BCa:** bias-corrected and accelerated bootstrap interval.",
          "**MCMC:** draws from a chain with the target as its long-run distribution.",
        ],
        example: [
          "**Antithetic.** For a monotone function $g$, $g(U)$ and $g(1-U)$ are negatively correlated, so their average has lower variance.",
          "**Skewed statistic.** A bootstrap distribution of a correlation is skewed; BCa adjusts the percentiles.",
          "**MCMC.** The chain wanders over parameter values, spending time in each in proportion to the posterior.",
        ],
        mistakes: [
          "Treating MCMC draws as independent.",
          "Using the percentile interval for strongly biased statistics without checking.",
          "Skipping a burn-in period in MCMC.",
        ],
        formulas: [
          "antithetic: $\\frac{g(U)+g(1-U)}2$",
          "percentile interval: $[\\hat\\theta^*_{(0.025B)},\\hat\\theta^*_{(0.975B)}]$",
          "MCMC: target is the chain's stationary distribution",
        ],
      },
      quiz: [
        mc("Basics", "The Monte Carlo method estimates quantities by", "averaging over many random draws", ["solving equations exactly", "using a single draw", "taking the median"], "Based on the law of large numbers."),
        mc("Basics", "The bootstrap resamples the data", "with replacement", ["without replacement", "from a normal table", "from the population"], "Draws $n$ values from the $n$ observed."),
        mc("Key ideas", "To cut Monte Carlo error in half you need about", "four times as many draws", ["twice as many", "half as many", "the same"], "Error $\\propto\\frac1{\\sqrt N}$."),
        mc("Key ideas", "If $U$ is uniform, $-\\frac{\\ln U}{\\lambda}$ has what distribution?", "exponential with rate $\\lambda$", ["normal", "uniform", "Poisson"], "Inverse transform."),
        mc("Worked examples", "Estimating $\\pi$ with $N=10{,}000$ points has standard error about", "$0.016$", ["$0.16$", "$0.0016$", "$1.6$"], "$\\frac{1.64}{100}$."),
        mc("Worked examples", "The bootstrap standard error of the mean of $2,4,6,8$ is", "$1.118$", ["$1.29$", "$5$", "$2.58$"], "$\\sqrt{5/4}$."),
        mc("Worked examples", "With $U=.37$ and $\\lambda=2$, the exponential draw is about", "$0.497$", ["$1$", "$0.37$", "$2$"], "$\\frac{.994}{2}$.", true),
        mc("Theory and proofs", "A bootstrap sample omits what fraction of the original observations, roughly?", "$37\\%$", ["$0\\%$", "$63\\%$", "$50\\%$"], "$e^{-1}$."),
        mc("Theory and proofs", "Inverse transform sampling works because", "$P(F^{-1}(U)\\leq x)=F(x)$", ["$U$ is normal", "$F$ is constant", "$N$ is large"], "$U\\leq F(x)$ has probability $F(x)$."),
        mc("Theory and proofs", "The bootstrap is unreliable for the sample maximum because", "the resampled maximum equals the original one about $63\\%$ of the time", ["the maximum is unbiased", "$n$ is too large", "it uses ranks"], "A large lump at one value.", true),
        mc("Common mistakes", "Resampling without replacement gives", "just the original sample again, reordered", ["a bootstrap sample", "a better estimate", "a Monte Carlo draw"], "No new variation."),
        mc("Common mistakes", "A simulation without a stored random seed", "cannot be reproduced exactly", ["is more accurate", "is invalid", "needs no replications"], "Set and report the seed."),
        mc("Common mistakes", "Treating a Monte Carlo estimate as exact ignores", "its own sampling error", ["the law of large numbers", "the bootstrap", "bias in $U$"], "Report a standard error.", true),
        mc("Quick reference", "The number of distinct bootstrap resamples of $5$ values is", "$126$", ["$5^5$", "$25$", "$10$"], "$\\binom{9}{5}$."),
        mc("Quick reference", "A bootstrap percentile $95\\%$ interval uses", "the $2.5\\%$ and $97.5\\%$ points of the resampled statistics", ["the mean plus 2", "the minimum and maximum", "the median only"], "Percentiles of $\\hat\\theta^*$."),
      ],
    },
    {
      id: "statistical-computing-numerical-stability",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Statistical Computing: Floating Point, Stability and Random Numbers",
      keywords: ["floating point arithmetic and machine epsilon", "catastrophic cancellation in the variance formula", "two pass algorithm for the sample variance", "newton method for square roots with quadratic convergence", "log sum exp trick to avoid overflow", "linear congruential generator and its period", "condition number of the normal equations", "qr decomposition versus normal equations", "computational cost of least squares", "reproducible computation with random seeds"],
      intro: [
        "Computers do not store most numbers exactly. They keep about $16$ significant digits (**floating point**), so every operation can introduce a tiny **rounding error**. Usually this is harmless, but some formulas that are correct on paper give badly wrong answers on a computer.",
        "**Statistical computing** is about choosing algorithms that are **accurate** (numerically stable), **fast** (their cost grows slowly with the data) and **reproducible** (the same code and seed give the same results).",
        "This guide covers the standard hazards and fixes: cancellation, overflow, iterative methods, solving least squares reliably, and how computers generate random numbers.",
      ],
      key: [
        "**Machine epsilon:** in double precision, $\\varepsilon\\approx2.2\\times10^{-16}$; each operation has relative error at most about $1.1\\times10^{-16}$.",
        "**Catastrophic cancellation:** subtracting two nearly equal numbers wipes out the leading digits. The variance formula $\\frac1n\\sum x_i^2-\\bar x^2$ can fail this way; the **two-pass** formula $\\frac1n\\sum(x_i-\\bar x)^2$ does not.",
        "**Newton's method** for $\\sqrt a$: $x_{k+1}=\\frac12\\left(x_k+\\frac a{x_k}\\right)$ roughly doubles the number of correct digits each step.",
        "**Log-sum-exp:** $\\ln\\sum e^{x_i}=m+\\ln\\sum e^{x_i-m}$ with $m=\\max x_i$ avoids overflow.",
        "**Least squares:** solving the normal equations squares the condition number; a **QR decomposition** of $X$ is more stable.",
      ],
      theory: [
        "**Floating-point numbers.** A double stores a sign, $52$ bits of fraction and an exponent, so it represents about $16$ decimal digits and numbers up to about $10^{308}$. Results beyond that range **overflow**; tiny ones **underflow** to zero.",
        "**Mathematically equal, numerically different.** Two formulas that agree on paper can differ greatly on a computer. For the variance, adding a large constant to the data should not change the variance, but the shortcut formula's accuracy collapses.",
        "**Iterative methods.** Many estimates (maximum likelihood for logistic regression) have no formula and are found by iteration. A method with **quadratic convergence**, like Newton's, needs very few steps near the answer.",
        "**Pseudorandom numbers.** Computers generate deterministic sequences that look random. Starting from the same **seed** gives the same sequence, which makes simulations reproducible: record the seed.",
      ],
      proofs: [
        "**Cancellation in the shortcut variance.** Take $x=10^8+1,10^8+2,10^8+3$. Then $\\frac1n\\sum x_i^2\\approx10^{16}$, where doubles are spaced $2$ apart, so the sum carries an absolute error of order $1$, yet the true variance is $\\frac23$. The subtraction $\\frac1n\\sum x_i^2-\\bar x^2$ of two numbers near $10^{16}$ can give $0$ or a negative value. Subtracting the mean first leaves deviations $-1,0,1$, computed exactly.",
        "**Newton's method for square roots.** With $e_k=x_k-\\sqrt a$: $x_{k+1}-\\sqrt a=\\frac{x_k^2+a}{2x_k}-\\sqrt a=\\frac{x_k^2-2\\sqrt a\\,x_k+a}{2x_k}=\\frac{e_k^2}{2x_k}$. The new error is proportional to the **square** of the old one, so the number of correct digits roughly doubles each step.",
        "**Log-sum-exp.** $\\ln\\sum e^{x_i}=\\ln\\left[e^m\\sum e^{x_i-m}\\right]=m+\\ln\\sum e^{x_i-m}$. With $m=\\max x_i$, every exponent $x_i-m\\leq0$, so every term lies in $(0,1]$ and at least one equals $1$: no overflow and no total underflow. For $x=(1000,1001)$ the result is $1001+\\ln(1+e^{-1})=1001.313$, while computing $e^{1000}$ directly overflows (doubles reach only about $e^{709.8}$).",
        "**The condition number squares.** If $X=U\\Sigma V^T$ has singular values $\\sigma_1\\geq\\dots\\geq\\sigma_p$, then $X^TX=V\\Sigma^2V^T$ has singular values $\\sigma_i^2$. So $\\kappa(X^TX)=\\frac{\\sigma_1^2}{\\sigma_p^2}=\\kappa(X)^2$. If $\\kappa(X)=10^8$, then $\\kappa(X^TX)=10^{16}\\approx\\frac1\\varepsilon$ and the normal equations lose all their digits, while QR works with $\\kappa(X)$.",
        "**Linear congruential generators.** $x_{k+1}=(ax_k+c)\\bmod m$. By the Hull-Dobell theorem the period is the full $m$ when $c$ is coprime to $m$, $a-1$ is divisible by every prime factor of $m$, and by $4$ if $4\\mid m$. For $a=5,c=1,m=16$ ($a-1=4$), the sequence from $1$ is $1,6,15,12,13,2,11,8,9,14,7,4,5,10,3,0$ and then repeats: all $16$ values.",
        "**Cost of least squares.** Forming $X^TX$ costs about $np^2$ operations and solving the $p\\times p$ system about $p^3$. For $n=10^6$ and $p=10$ this is about $10^8$: fast. The cost is linear in $n$ but cubic in $p$, so very many predictors need other methods.",
      ],
      example: [
        "**Variance of $x+10^k$.** For the data $1,2,3$ shifted by a constant, the true variance is always $\\frac23=0.667$. Computed with the shortcut formula in double precision: $0.6667$ with no shift, $0.66667167$ at shift $10^4$, $0.66663$ at $10^6$, and $0.0$ at $10^8$. The two-pass formula gives $0.6666667$ in every case.",
        "**Newton for $\\sqrt2$** from $x_0=1$: $1,\\;1.5,\\;1.416667,\\;1.414216,\\;1.41421356$. The number of correct digits is about $0.4,1.1,2.6,5.7,11.8$: it roughly doubles each step.",
        "**Log-sum-exp.** To add probabilities stored as logs, $\\ln(e^{1000}+e^{1001})=1001+\\ln(1+e^{-1})=1001.3133$, even though $e^{1000}$ itself cannot be stored.",
        "**Reproducibility.** Running a simulation twice with the same seed gives identical results, so a classmate can check your numbers; without a seed they cannot.",
      ],
      mistakes: [
        "Using a **shortcut formula** that is mathematically equal but numerically unstable.",
        "Testing floating-point numbers for **exact equality** (use a tolerance).",
        "Computing $e^x$ for large $x$ instead of working on the **log scale**.",
        "Solving least squares by **inverting** $X^TX$ when the predictors are nearly collinear.",
        "Not recording the **seed** or the software version.",
      ],
      formulas: [
        "$\\varepsilon\\approx2.2\\times10^{-16}$; largest double $\\approx1.8\\times10^{308}\\approx e^{709.8}$",
        "Newton: $x_{k+1}=\\frac12(x_k+\\frac a{x_k})$, error $e_{k+1}=\\frac{e_k^2}{2x_k}$",
        "$\\ln\\sum e^{x_i}=m+\\ln\\sum e^{x_i-m}$; $\\kappa(X^TX)=\\kappa(X)^2$",
        "LCG: $x_{k+1}=(ax_k+c)\\bmod m$; least squares cost $O(np^2+p^3)$",
      ],
      deep: {
        intro: [
          "**Welford's algorithm.** The variance can be computed in a single pass, updating the mean and the sum of squared deviations with each new value, with excellent numerical stability.",
          "**Better generators.** Modern software uses generators with enormous periods, such as the Mersenne Twister ($2^{19937}-1$), rather than simple LCGs, which have detectable patterns.",
          "**Parallel computing.** Simulations run well in parallel, but each worker needs its own independent random stream; reusing one seed on every worker repeats the same numbers.",
        ],
        key: [
          "**Welford:** a stable one-pass variance update.",
          "**Mersenne Twister:** period $2^{19937}-1$.",
          "**Independent streams:** each parallel worker needs its own.",
        ],
        example: [
          "**Welford.** After each value $x$: $\\delta=x-\\text{mean}$, $\\text{mean}\\mathrel{+}=\\frac\\delta k$, $M_2\\mathrel{+}=\\delta(x-\\text{mean})$.",
          "**LCG flaw.** Points made from consecutive LCG outputs fall on a small number of planes.",
          "**Parallel.** Four workers started with the same seed would each produce identical simulation results.",
        ],
        mistakes: [
          "Using the default generator of a small language library for serious simulation.",
          "Seeding each parallel worker with the same value.",
          "Assuming more precision than the data justify.",
        ],
        formulas: [
          "Welford: $\\delta=x-\\bar x_{k-1}$; $\\bar x_k=\\bar x_{k-1}+\\frac\\delta k$; $M_2\\mathrel{+}=\\delta(x-\\bar x_k)$",
          "variance $=\\frac{M_2}{n}$ or $\\frac{M_2}{n-1}$",
          "period of Mersenne Twister $=2^{19937}-1$",
        ],
      },
      quiz: [
        mc("Basics", "In double precision, numbers are stored with about", "$16$ significant digits", ["$4$ digits", "$100$ digits", "exact precision"], "So rounding errors occur."),
        mc("Basics", "Catastrophic cancellation happens when we", "subtract two nearly equal numbers", ["add two numbers", "multiply by zero", "divide by one"], "Leading digits vanish."),
        mc("Key ideas", "A numerically stable way to compute variance is to", "subtract the mean first (two-pass)", ["use $\\frac1n\\sum x^2-\\bar x^2$", "round the data", "use the median"], "Deviations are small and exact."),
        mc("Key ideas", "Log-sum-exp subtracts", "the maximum before exponentiating", ["the minimum", "the mean", "nothing"], "Prevents overflow."),
        mc("Worked examples", "In Newton's method for $\\sqrt2$ from $1$, the second iterate is", "$1.5$", ["$1.4$", "$2$", "$1.41$"], "$\\frac12(1+2)$."),
        mc("Worked examples", "$\\ln(e^{1000}+e^{1001})$ equals about", "$1001.313$", ["$2001$", "$1000.5$", "overflow"], "$1001+\\ln(1+e^{-1})$."),
        mc("Worked examples", "The shortcut variance of $10^8+\\{1,2,3\\}$ in double precision came out as", "$0.0$ (the true value is $0.667$)", ["exactly $0.667$", "$1$", "$10^8$"], "Cancellation destroyed it.", true),
        mc("Theory and proofs", "Newton's method error obeys $e_{k+1}=$", "$\\frac{e_k^2}{2x_k}$", ["$e_k/2$", "$e_k$", "$2e_k$"], "Quadratic convergence."),
        mc("Theory and proofs", "Forming $X^TX$ makes the condition number", "the square of that of $X$", ["half of it", "unchanged", "zero"], "Singular values are squared."),
        mc("Theory and proofs", "The LCG $a=5,c=1,m=16$ has period", "$16$ (all values)", ["$4$", "$5$", "$1$"], "Hull-Dobell conditions hold.", true),
        mc("Common mistakes", "Comparing floating-point numbers for exact equality is", "unreliable; use a tolerance", ["required", "always safe", "the same as rounding"], "Rounding differences."),
        mc("Common mistakes", "Inverting $X^TX$ for nearly collinear predictors is risky because", "the condition number is squared", ["it is too fast", "it uses too little memory", "it needs a seed"], "Digits are lost."),
        mc("Common mistakes", "Not recording the random seed means", "others cannot reproduce your simulation", ["the results are wrong", "the results are better", "nothing changes"], "Same seed, same numbers.", true),
        mc("Quick reference", "Machine epsilon in double precision is about", "$2.2\\times10^{-16}$", ["$10^{-3}$", "$10^{-100}$", "$0.1$"], "$2^{-52}$."),
        mc("Quick reference", "The cost of least squares is about", "$O(np^2+p^3)$", ["$O(n)$ regardless of $p$", "$O(2^n)$", "$O(1)$"], "Linear in $n$, cubic in $p$."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const interaction = (() => {
    const c = chart({ x: [0, 3], y: [10, 46], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "factor A", ylabel: "mean response", origin: false, xticks: [[1], [2]], yticks: [[20], [30], [40]] }) +
      c.line(1, 20, 2, 30, "fg-a") + c.line(1, 22, 2, 40, "fg-b") + c.point(1, 20) + c.point(2, 30) + c.point(1, 22, "fg-dot") + c.point(2, 40, "fg-dot") +
      c.text(0.95, 14.5, "A low", label("fg-tm", "end", 11)) + c.text(2.05, 14.5, "A high", label("fg-tm", "start", 11)) +
      c.text(2.08, 30, "B low (effect of A = 10)", label("fg-ta", "start", 10)) + c.text(2.08, 40, "B high (effect of A = 18)", label("fg-tb", "start", 10)) + c.text(1.5, 44, "lines not parallel: interaction", label("fg-t", "middle", 11)),
      "An interaction plot with mean response against factor A at its low and high levels for two levels of factor B: the line for B low rises from twenty to thirty and the line for B high rises from twenty two to forty, so the lines are not parallel");
  })();
  const sampleSize = (() => {
    const c = chart({ x: [3, 15], y: [0, 180], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const f = (d) => (2 * 100 * 7.85) / (d * d);
    return c.wrap(c.axes({ xlabel: "difference to detect δ (σ = 10)", ylabel: "units needed per group", origin: false, xticks: [[5], [10], [15]], yticks: [[50], [100], [150]] }) +
      c.curve(f, "fg-a", { from: 3, to: 15 }) + c.point(5, f(5), "fg-dot", 5) + c.point(10, f(10), "fg-dot", 5) +
      c.text(5.3, f(5) + 6, "δ = 5: about 63 per group", label("fg-tb", "start", 11)) + c.text(10.2, f(10) + 12, "δ = 10: about 16", label("fg-tb", "start", 11)) + c.text(14.8, 168, "half the effect needs four times the units", label("fg-t", "end", 10)),
      "A curve of the number of units needed per group against the difference to detect, falling steeply: about sixty three at a difference of five and about sixteen at a difference of ten, for standard deviation ten, five percent significance and eighty percent power");
  })();
  FIGURES["experimental-design-randomization-blocking-factorial"] = [
    { section: "Key ideas", caption: "Non-parallel lines in an interaction plot mean that the effect of one factor depends on the other.", svg: interaction },
    { section: "Worked examples", caption: "Required sample size grows with the inverse square of the effect to detect.", svg: sampleSize },
  ];

  const acf = (() => {
    const c = chart({ x: [-0.5, 9], y: [0, 1.15], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ xlabel: "lag h", ylabel: "autocorrelation", origin: false, xticks: [[1], [2], [3], [4], [5], [6], [7], [8]], yticks: [[0.5], [1]] }) + c.line(-0.5, 0.196, 9, 0.196, "fg-b", true) +
      Array.from({ length: 9 }, (_, h) => c.rect(h - 0.25, 0, h + 0.25, Math.pow(0.8, h), "fg-fill-a")).join("") +
      c.text(8.9, 0.36, "white-noise bound ±0.196 (n = 100)", label("fg-tb", "end", 10)) + c.text(8.9, 1.05, "AR(1), φ = 0.8: ρ(h) = 0.8^h", label("fg-ta", "end", 11)),
      "A bar chart of the autocorrelations of an AR one process with phi point eight at lags zero to eight, decaying from one to about point one seven, with a dashed line at the white noise bound of point one nine six");
  })();
  const smooth = (() => {
    const y = [10, 12, 11, 15, 14, 18, 17, 21, 20, 24, 22, 27];
    const ma = y.map((_, i) => (i > 0 && i < y.length - 1 ? (y[i - 1] + y[i] + y[i + 1]) / 3 : null));
    const c = chart({ x: [0, 13], y: [6, 30], pad: { l: 52, r: 16, t: 28, b: 44 } });
    let seg = "";
    for (let i = 1; i < y.length - 2; i++) seg += c.line(i + 1, ma[i], i + 2, ma[i + 1], "fg-b");
    let raw = "";
    for (let i = 0; i < y.length - 1; i++) raw += c.line(i + 1, y[i], i + 2, y[i + 1], "fg-grid");
    return c.wrap(c.axes({ xlabel: "time", ylabel: "value", origin: false, xticks: [[2], [4], [6], [8], [10], [12]], yticks: [[10], [20], [30]] }) + raw +
      y.map((v, i) => c.point(i + 1, v)).join("") + seg + c.text(0.4, 28, "dots: data; orange line: 3-point moving average", label("fg-tb", "start", 11)),
      "A noisy upward series of twelve points with a smooth orange three point moving average line showing the underlying upward trend");
  })();
  FIGURES["time-series-trend-seasonality-autocorrelation"] = [
    { section: "Key ideas", caption: "AR(1) autocorrelations decay geometrically and stay above the white-noise bound for many lags.", svg: acf },
    { section: "Worked examples", caption: "A 3-point moving average smooths the noise and reveals the trend.", svg: smooth },
  ];

  const piErr = (() => {
    const c = chart({ x: [2, 6], y: [0, 0.2], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "log10 of the number of random points N", ylabel: "standard error of the estimate of π", origin: false, xticks: [[2], [3], [4], [5], [6]], yticks: [[0.05], [0.1], [0.15]] }) +
      c.curve((x) => 1.642 / Math.pow(10, x / 2), "fg-a", { from: 2, to: 6 }) + c.point(2, 0.1642, "fg-dot", 5) + c.point(4, 0.01642, "fg-dot", 5) + c.point(6, 0.001642, "fg-dot", 5) +
      c.text(2.1, 0.178, "N = 100: 0.164", label("fg-t", "start", 10)) + c.text(4.1, 0.04, "N = 10,000: 0.016", label("fg-t", "start", 10)) + c.text(5.9, 0.02, "N = 1,000,000: 0.0016", label("fg-t", "end", 10)),
      "A curve of the standard error of a Monte Carlo estimate of pi against the logarithm of the number of points, falling from point one six at one hundred points to point zero zero one six at a million points, a factor of ten for each hundredfold increase in points");
  })();
  const boot = (() => {
    let inner = text(280, 18, "The bootstrap in four steps", label("fg-ta", "middle", 14));
    const box = (x, y, w, h, cls, t1, t2) => rect(x, y, w, h, cls, 8) + text(x + w / 2, y + h / 2 - 2, t1, label("fg-t", "middle", 11)) + text(x + w / 2, y + h / 2 + 13, t2, label("fg-tm", "middle", 10));
    inner += box(10, 50, 120, 56, "fg-fill-a", "data", "2, 4, 6, 8") + arrow(132, 78, 160, 78, "fg-ink") +
      box(162, 30, 120, 30, "fg-fill-b", "resample 1", "4, 4, 8, 2") + box(162, 66, 120, 30, "fg-fill-b", "resample 2", "6, 2, 6, 8") + box(162, 102, 120, 30, "fg-fill-b", "... B times", "with replacement") +
      arrow(284, 78, 312, 78, "fg-ink") + box(314, 50, 100, 56, "fg-fill-c", "statistic", "mean of each") + arrow(416, 78, 444, 78, "fg-ink") + box(446, 50, 104, 56, "fg-fill-d", "spread", "SE, interval");
    inner += text(280, 156, "the variation across resamples approximates the variation across real samples", label("fg-t", "middle", 11));
    return FG.svg(inner, "A flow diagram of the bootstrap: the data are resampled with replacement many times, the statistic is computed for each resample, and the spread of those statistics estimates the standard error and an interval", { w: 560, h: 170 });
  })();
  FIGURES["simulation-monte-carlo-and-bootstrap"] = [
    { section: "Key ideas", caption: "Monte Carlo error falls like 1/√N: each extra digit costs 100 times more points.", svg: piErr },
    { section: "Worked examples", caption: "The bootstrap resamples the data to see how a statistic would vary.", svg: boot },
  ];

  const cancel = (() => {
    const c = chart({ x: [0, 9], y: [0, 0.85], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const vals = [["no shift", 0.6667], ["shift 10⁴", 0.6667], ["shift 10⁶", 0.6666], ["shift 10⁸", 0]];
    return c.wrap(c.axes({ ylabel: "computed variance (true = 0.667)", origin: false, xticks: [], yticks: [[0.25], [0.5], [0.75]] }) + c.line(0, 0.6667, 9, 0.6667, "fg-b", true) +
      vals.map(([n, v], i) => c.rect(0.6 + i * 2.2, 0, 2.2 + i * 2.2 - 0.3, Math.max(v, 0.004), i === 3 ? "fg-fill-b" : "fg-fill-a") + c.text(1.45 + i * 2.2, v + 0.04, i === 3 ? "0.0 (wrong)" : v.toFixed(4), label("fg-t", "middle", 10)) + c.text(1.45 + i * 2.2, -0.07, n, label("fg-tm", "middle", 10))).join("") +
      c.text(8.9, 0.8, "shortcut formula in double precision", label("fg-ta", "end", 10)),
      "Bars of the variance of the data one, two, three plus a constant shift computed with the shortcut formula: about point six six seven with no shift and shifts of ten thousand and a million, but exactly zero with a shift of one hundred million, far from the true value point six six seven");
  })();
  const newton = (() => {
    const c = chart({ x: [-0.6, 5.2], y: [0, 13.5], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const d = [0.4, 1.1, 2.6, 5.7, 11.8];
    return c.wrap(c.axes({ xlabel: "Newton iteration", ylabel: "correct digits of √2", origin: false, xticks: [[0], [1], [2], [3], [4]], yticks: [[4], [8], [12]] }) +
      d.map((v, i) => c.rect(i - 0.3, 0, i + 0.3, v, "fg-fill-a") + c.text(i, v + 0.5, v.toFixed(1), label("fg-t", "middle", 10))).join("") +
      c.text(0.3, 11.2, "digits roughly double each step", label("fg-ta", "start", 11)),
      "A bar chart of the number of correct digits of the square root of two after each Newton iteration: about point four, one point one, two point six, five point seven and eleven point eight, roughly doubling each step");
  })();
  FIGURES["statistical-computing-numerical-stability"] = [
    { section: "Key ideas", caption: "The shortcut variance formula loses all accuracy once the data have a large offset.", svg: cancel },
    { section: "Worked examples", caption: "Newton's method roughly doubles the number of correct digits at every step.", svg: newton },
  ];
})();
