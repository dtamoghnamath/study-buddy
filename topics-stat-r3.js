// Built-in topics (Statistics, research level, batch 3: privacy and robustness): differential privacy,
// robust statistics, distribution shift.
(() => {
  const { chart, text, line, arrow, circle, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const RESEARCH_NOTE = "Research-level guide. It covers the standard definitions and the best-known results only, and the field is much larger than one guide. Check anything you rely on against a textbook or survey.";

  // Huber location estimate by iteratively reweighted averaging, with the normalized MAD as the scale.
  const huberLocation = (xs, k = 1.345) => {
    const sorted = [...xs].sort((a, b) => a - b);
    const med = (v) => { const s = [...v].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
    const center = med(sorted);
    const scale = 1.4826 * med(sorted.map((v) => Math.abs(v - center)));
    let theta = center;
    for (let i = 0; i < 200; i++) {
      const w = xs.map((v) => { const r = Math.abs((v - theta) / scale); return r <= k ? 1 : k / r; });
      theta = xs.reduce((s, v, j) => s + w[j] * v, 0) / w.reduce((s, v) => s + v, 0);
    }
    return theta;
  };

  TOPICS.push(
    {
      id: "differential-privacy-laplace-mechanism-composition",
      subject: "Statistics",
      stage: "Research",
      title: "Differential Privacy: The Laplace Mechanism, Randomized Response and Composition",
      review: RESEARCH_NOTE,
      keywords: ["differential privacy epsilon guarantee for individuals", "laplace mechanism noise scaled to sensitivity", "global sensitivity of a query", "randomized response for private surveys", "privacy budget and composition of queries", "post processing preserves differential privacy", "gaussian mechanism epsilon delta privacy", "local versus central differential privacy", "exponential mechanism for private selection", "privacy accuracy tradeoff in released statistics"],
      intro: [
        "Publishing a statistic can reveal facts about the people behind it: a mean computed before and after one person joins a data set tells you that person's value. **Differential privacy** (Dwork, McSherry, Nissim and Smith, 2006) turns this into a precise requirement on the **algorithm** that releases the output: its answer should be almost equally likely whether or not any one person's record is in the data.",
        "The standard way to achieve it is to add random noise **calibrated to how much one person can change the answer** (the **sensitivity**). Because the guarantee is a property of the randomized algorithm, it holds whatever the attacker already knows, and it degrades in a controlled way as more queries are answered: each answer spends part of a **privacy budget** $\\varepsilon$.",
        "For statisticians the central question is the **tradeoff**: how much accuracy must be given up for a given level of privacy. The answer depends on the sample size: noise that protects one person matters less when $n$ is large.",
      ],
      key: [
        "**$\\varepsilon$-differential privacy:** a randomized algorithm $M$ is $\\varepsilon$-DP if for all **neighboring** data sets $D,D'$ (differing in one person's record) and all output sets $S$, $P(M(D)\\in S)\\leq e^{\\varepsilon}P(M(D')\\in S)$. **$(\\varepsilon,\\delta)$-DP** adds a small slack $\\delta$ on the right side.",
        "**Sensitivity:** $\\Delta_f=\\max_{D\\sim D'}|f(D)-f(D')|$. A count has $\\Delta=1$; a mean of $n$ values in $[0,1]$ has $\\Delta=\\frac1n$.",
        "**Laplace mechanism:** releasing $f(D)+\\text{Lap}(\\Delta_f/\\varepsilon)$ is $\\varepsilon$-DP. The noise has standard deviation $\\sqrt2\\Delta_f/\\varepsilon$ and $P(|\\text{noise}|>t)=e^{-t\\varepsilon/\\Delta_f}$.",
        "**Randomized response:** each person reports the truth with probability $p=\\frac{e^\\varepsilon}{1+e^\\varepsilon}$ and the opposite otherwise; this is $\\varepsilon$-DP with $\\varepsilon=\\ln\\frac{p}{1-p}$. If a fraction $q$ report 'yes', then $\\hat\\pi=\\frac{q-(1-p)}{2p-1}$ estimates the true proportion.",
        "**Post-processing and composition:** any function of a DP output is still DP with the same $\\varepsilon$. Running mechanisms with $\\varepsilon_1,\\dots,\\varepsilon_k$ on the same data costs $\\sum\\varepsilon_i$ (**sequential**); on disjoint parts of the data it costs $\\max\\varepsilon_i$ (**parallel**).",
        "**Gaussian mechanism:** adding $N(0,\\sigma^2)$ with $\\sigma\\geq\\frac{\\Delta_2\\sqrt{2\\ln(1.25/\\delta)}}{\\varepsilon}$ is $(\\varepsilon,\\delta)$-DP for $\\varepsilon<1$, where $\\Delta_2$ is the $L_2$ sensitivity.",
      ],
      theory: [
        "**What the guarantee means.** The bound holds for **every** adversary, with any side information, because it compares the algorithm's behavior on two data sets. Equivalently, any test trying to decide whether a particular person's record was used has power at most $e^{\\varepsilon}$ times its false-positive rate. Small $\\varepsilon$ (about $1$ or less) is a strong guarantee; values like $10$ allow large changes in probability and give little protection in practice. DP limits what the **participation** of one person can reveal; it does not hide facts that follow from population-level statistics.",
        "**Central and local models.** In the **central** model a trusted curator holds the raw data and adds noise once, so a count has error of order $\\frac1\\varepsilon$. In the **local** model each person randomizes their own answer before sending it (randomized response), so no one needs to be trusted, but the errors add up: a count has error of order $\\frac{\\sqrt n}{\\varepsilon}$. Local privacy is much more costly in accuracy.",
        "**Budgeting.** Every released statistic spends privacy. Basic composition adds the $\\varepsilon$'s, and **advanced composition** shows that $k$ mechanisms that are each $\\varepsilon$-DP together satisfy $(\\varepsilon',\\delta')$-DP with $\\varepsilon'\\approx\\varepsilon\\sqrt{2k\\ln(1/\\delta')}+k\\varepsilon(e^\\varepsilon-1)$, which grows like $\\sqrt k$ instead of $k$. Sharper accounting uses Rényi or concentrated DP.",
        "**Privacy and statistical accuracy.** Private estimation needs **bounded data** (so sensitivity is finite): values are clipped to a range, which adds bias. For a mean of $n$ values in a range of width $B$, the mean squared error is of order $\\frac{\\sigma^2}{n}+\\frac{B^2}{n^2\\varepsilon^2}$: the privacy cost shrinks faster in $n$ than the sampling error. The **exponential mechanism** handles non-numeric choices (for instance selecting the best model) by sampling with probability proportional to $e^{\\varepsilon u/(2\\Delta_u)}$ for a score $u$.",
      ],
      proofs: [
        "**The Laplace mechanism is $\\varepsilon$-DP.** The density of the output $y$ is $\\frac{\\varepsilon}{2\\Delta}\\exp\\left(-\\frac{\\varepsilon|y-f(D)|}{\\Delta}\\right)$. For neighbors $D,D'$ the ratio of densities is $\\exp\\left(\\frac{\\varepsilon(|y-f(D')|-|y-f(D)|)}{\\Delta}\\right)\\leq\\exp\\left(\\frac{\\varepsilon|f(D)-f(D')|}{\\Delta}\\right)\\leq e^{\\varepsilon}$ by the triangle inequality and the definition of $\\Delta$. Integrating the density bound over any set $S$ gives the definition.",
        "**Post-processing.** Let $g$ be any (possibly randomized) function and $S$ a set of outputs of $g\\circ M$. With $T=\\{y:g(y)\\in S\\}$, $P(g(M(D))\\in S)=P(M(D)\\in T)\\leq e^{\\varepsilon}P(M(D')\\in T)=e^\\varepsilon P(g(M(D'))\\in S)$. (For a randomized $g$, average over its randomness.) So an analyst cannot weaken the guarantee by further computing on the output, for example by rounding negative counts to $0$.",
        "**Sequential composition.** Let $M_1$ be $\\varepsilon_1$-DP and, for each fixed output $y_1$, $M_2(\\cdot,y_1)$ be $\\varepsilon_2$-DP. For the pair of outputs, $P((M_1(D),M_2(D))=(y_1,y_2))=P(M_1(D)=y_1)P(M_2(D,y_1)=y_2)\\leq e^{\\varepsilon_1}P(M_1(D')=y_1)\\cdot e^{\\varepsilon_2}P(M_2(D',y_1)=y_2)$, so the pair is $(\\varepsilon_1+\\varepsilon_2)$-DP (shown for discrete outputs; sets follow by summing).",
        "**Group privacy.** If $D$ and $D''$ differ in $k$ records, there is a chain $D=D_0,D_1,\\dots,D_k=D''$ of neighbors. Applying the definition $k$ times, $P(M(D)\\in S)\\leq e^{\\varepsilon}P(M(D_1)\\in S)\\leq\\dots\\leq e^{k\\varepsilon}P(M(D'')\\in S)$. So a guarantee for one person degrades linearly for a group of $k$ (for example a family).",
        "**Randomized response.** A person with true answer $1$ outputs $1$ with probability $p$ and $0$ with probability $1-p$; with true answer $0$ the reverse. The ratio of output probabilities for the two true answers is at most $\\frac{p}{1-p}=e^{\\varepsilon}$, so the mechanism is $\\varepsilon$-DP with $\\varepsilon=\\ln\\frac{p}{1-p}$. If the true proportion is $\\pi$, the reported fraction has mean $q=\\pi p+(1-\\pi)(1-p)=(1-p)+\\pi(2p-1)$, so $\\hat\\pi=\\frac{q-(1-p)}{2p-1}$ is **unbiased** with variance $\\frac{q(1-q)}{n(2p-1)^2}$: noise is inflated by the factor $\\frac{1}{2p-1}$.",
        "**Hypothesis-testing view.** Suppose an attacker decides whether the data were $D$ or $D'$ by rejecting for outputs in a set $S$. The false-positive rate is $\\alpha=P(M(D')\\in S)$ and the power is $P(M(D)\\in S)\\leq e^{\\varepsilon}\\alpha$ by the definition. For $\\varepsilon=1$ and $\\alpha=.05$ the power is at most $.136$; no test can do better, however clever.",
      ],
      example: [
        "**A private count.** Counting patients with a condition ($\\Delta=1$) with $\\varepsilon=.5$ gives noise $\\text{Lap}(2)$ with standard deviation $2.83$ and $P(|\\text{noise}|>t)=e^{-t/2}$. For $95\\%$ of releases to be within $t$ of the truth, $e^{-t/2}=.05$ gives $t=2\\ln20=5.99$: the released count is within about $\\pm6$ of the true one. For a count in the thousands this is negligible; for a count of $12$ it is not.",
        "**Randomized response.** With $\\varepsilon=\\ln3$, $p=\\frac{3}{1+3}=.75$. If $n=1000$ people respond and $55\\%$ say 'yes', $\\hat\\pi=\\frac{.55-.25}{.5}=.60$. Its standard error is $\\sqrt{\\frac{.55\\cdot.45}{1000\\cdot.25}}=.031$, about twice the $.0155$ of a non-private survey with the same $\\pi$ and $n$.",
        "**A private mean.** For $n=1000$ values in $[0,1]$ and $\\varepsilon=1$, $\\Delta=\\frac{1}{1000}$ and the Laplace noise has standard deviation $\\sqrt2/1000=.0014$. The sampling standard deviation is at most $\\frac{.5}{\\sqrt{1000}}=.016$, more than ten times larger, so privacy costs almost nothing here.",
        "**Budget.** Four queries on the same data with $\\varepsilon=.25$ each cost $\\varepsilon=1$. For $k=100$ queries with $\\varepsilon=.1$ each, basic composition gives $10$, while advanced composition with $\\delta'=10^{-5}$ gives $.1\\sqrt{2\\cdot100\\cdot\\ln10^5}+100(.1)(e^{.1}-1)=4.80+1.05=5.85$ (at the price of a small $\\delta'$).",
        "**Gaussian mechanism and selection.** With $\\Delta_2=1$, $\\varepsilon=.5$, $\\delta=10^{-5}$: $\\sigma=\\frac{\\sqrt{2\\ln125000}}{.5}=9.69$. The exponential mechanism with scores $10,8,5$ (sensitivity $1$) and $\\varepsilon=1$ selects each option with probability proportional to $e^{u/2}$: $.690,\\ .254,\\ .057$.",
      ],
      mistakes: [
        "Thinking that **removing names** (anonymization) gives the same protection; linking data to other sources can re-identify people, while DP is a property of the release mechanism.",
        "**Ignoring the budget**: answering many queries on the same data and reporting only the $\\varepsilon$ of one.",
        "Using **unbounded data** without clipping, so the sensitivity is infinite and no finite noise suffices.",
        "Calling a large $\\varepsilon$ (for example $10$ or more) 'private' without saying what it allows.",
        "Believing DP prevents **any** inference about a person: facts that follow from the population (smokers are at risk of cancer) are not hidden, only the effect of that person's own participation.",
        "Choosing the **sensitivity** for one definition of 'neighbor' (add or remove a record) and then claiming a guarantee for another (replace a record).",
      ],
      formulas: [
        "$P(M(D)\\in S)\\leq e^{\\varepsilon}P(M(D')\\in S)+\\delta$",
        "Laplace: $f(D)+\\text{Lap}(\\Delta_f/\\varepsilon)$; standard deviation $\\sqrt2\\Delta_f/\\varepsilon$",
        "randomized response: $p=\\frac{e^\\varepsilon}{1+e^\\varepsilon}$, $\\hat\\pi=\\frac{q-(1-p)}{2p-1}$",
        "composition: $\\sum\\varepsilon_i$ (sequential), $\\max\\varepsilon_i$ (disjoint data); group of $k$: $k\\varepsilon$",
        "Gaussian: $\\sigma\\geq\\Delta_2\\sqrt{2\\ln(1.25/\\delta)}/\\varepsilon$",
      ],
      deep: {
        intro: [
          "**Better accounting.** Rényi DP and **zero-concentrated DP** track the whole privacy-loss distribution. For the Gaussian mechanism with $L_2$ sensitivity $\\Delta$ and noise $\\sigma$, the cost is $\\rho=\\frac{\\Delta^2}{2\\sigma^2}$, costs **add** under composition, and $\\rho$-zCDP implies $(\\rho+2\\sqrt{\\rho\\ln(1/\\delta)},\\delta)$-DP. This is how large private machine-learning systems keep a running budget.",
          "**Private learning.** **DP-SGD** clips each example's gradient to norm $C$, sums, adds Gaussian noise of standard deviation $\\sigma C$, and averages; the accountant converts the number of steps and the sampling rate into an overall $(\\varepsilon,\\delta)$. Privacy then trades against accuracy through $C$, $\\sigma$, batch size and number of steps.",
          "**Local and shuffle models.** Local DP needs no trusted curator but costs a factor of order $\\sqrt n$ in accuracy for counts. The **shuffle model** adds a trusted shuffler that anonymizes the randomized reports, and recovers much of the central accuracy. Minimax theory shows that the private rate for a mean on a range $B$ is of order $\\frac{\\sigma^2}{n}+\\frac{B^2}{n^2\\varepsilon^2}$ (central) and $\\frac{B^2}{n\\varepsilon^2}$ (local).",
        ],
        key: [
          "**zCDP:** $\\rho=\\frac{\\Delta^2}{2\\sigma^2}$, costs add, converts to $(\\varepsilon,\\delta)$.",
          "**DP-SGD:** clip, add Gaussian noise, account.",
          "**Local versus central:** local error is larger by about $\\sqrt n$.",
        ],
        example: [
          "**zCDP budget.** $k=100$ Gaussian releases with $\\Delta=1$ and $\\sigma=10$: $\\rho=\\frac{100}{2\\cdot100}=.5$ and $\\varepsilon=.5+2\\sqrt{.5\\ln10^5}=5.30$ at $\\delta=10^{-5}$, so a hundred releases each protecting one person at $\\sigma=10$ cost a total $\\varepsilon$ of about $5.3$.",
          "**DP-SGD noise.** With clipping norm $C=1$, noise multiplier $\\sigma=1.1$ and batch size $256$, the noise added to the averaged gradient has standard deviation $\\frac{1.1\\cdot1}{256}=.0043$ per coordinate.",
          "**Local versus central.** For a count over $n=1000$ people at $\\varepsilon=\\ln3$, central Laplace noise has standard deviation $\\sqrt2/\\ln3=1.29$, while the count estimated from randomized responses has standard deviation $1000\\cdot.0315=31.5$ (from the example above), about $24$ times larger.",
        ],
        mistakes: [
          "Reporting the per-step $\\varepsilon$ of DP-SGD as the total.",
          "Comparing $\\varepsilon$ values from different neighbor definitions or accounting methods as if they were the same.",
          "Using floating-point Laplace or Gaussian sampling carelessly, which can leak through rounding patterns.",
        ],
        formulas: [
          "Gaussian zCDP: $\\rho=\\Delta^2/(2\\sigma^2)$; $\\varepsilon=\\rho+2\\sqrt{\\rho\\ln(1/\\delta)}$",
          "central mean error $\\asymp\\sigma^2/n+B^2/(n\\varepsilon)^2$; local $\\asymp B^2/(n\\varepsilon^2)$",
          "DP-SGD noise on the average: $\\sigma C/\\text{batch size}$",
        ],
      },
      quiz: [
        mc("Basics", "Differential privacy requires that the output of an algorithm", "has nearly the same distribution whether or not one person's record is included", ["is always exactly the same", "contains no numbers", "is encrypted"], "It is a property of the randomized algorithm."),
        mc("Basics", "The Laplace mechanism adds noise whose scale depends on", "the sensitivity divided by $\\varepsilon$", ["the sample mean", "the number of variables only", "nothing"], "$\\text{Lap}(\\Delta/\\varepsilon)$."),
        mc("Key ideas", "A count query has sensitivity", "$1$", ["$n$", "$0$", "$\\varepsilon$"], "One person changes a count by at most one."),
        mc("Key ideas", "Post-processing a differentially private output", "keeps the same $\\varepsilon$", ["doubles $\\varepsilon$", "makes it exact", "removes the guarantee"], "A function of the output reveals nothing more."),
        mc("Worked examples", "A count released with $\\varepsilon=.5$ has noise with standard deviation about", "$2.83$", ["$.5$", "$1$", "$.7$"], "$\\sqrt2\\cdot\\frac{1}{.5}$."),
        mc("Worked examples", "In randomized response with $\\varepsilon=\\ln3$ the probability of telling the truth is", ".75", [".5", ".9", ".33"], "$\\frac{3}{1+3}$."),
        mc("Worked examples", "Four queries with $\\varepsilon=.25$ each on the same data cost", "$\\varepsilon=1$ in total", ["$.25$", "$.0625$", "$4$"], "Sequential composition adds.", true),
        mc("Theory and proofs", "The Laplace mechanism is $\\varepsilon$-DP because", "the density ratio is at most $e^{\\varepsilon|f(D)-f(D')|/\\Delta}\\leq e^\\varepsilon$", ["the noise has mean zero", "the data are bounded below", "the mean is unbiased"], "Triangle inequality."),
        mc("Theory and proofs", "For $k$ records changed, the privacy guarantee becomes", "$k\\varepsilon$", ["$\\varepsilon/k$", "$\\varepsilon$", "$\\varepsilon^k$"], "Group privacy, by chaining neighbors."),
        mc("Theory and proofs", "An attacker's test against an $\\varepsilon$-DP mechanism with false-positive rate $\\alpha$ has power at most", "$e^{\\varepsilon}\\alpha$", ["$\\alpha/\\varepsilon$", "$1$ always", "$\\varepsilon\\alpha$"], "From the definition.", true),
        mc("Common mistakes", "Removing names from a data set", "is not differential privacy", ["is differential privacy", "gives $\\varepsilon=0$", "is the Laplace mechanism"], "Linkage can still re-identify people."),
        mc("Common mistakes", "Releasing a mean without bounding the data", "gives infinite sensitivity", ["is always safe", "has sensitivity $1$", "needs no noise"], "One extreme value can change it arbitrarily."),
        mc("Common mistakes", "A privacy guarantee with $\\varepsilon=20$", "is very weak", ["is very strong", "is exactly zero risk", "is the same as $\\varepsilon=.1$"], "Probabilities may change by a factor $e^{20}$.", true),
        mc("Quick reference", "Parallel composition on disjoint subsets of the data costs", "the maximum of the $\\varepsilon_i$", ["the sum", "the product", "zero"], "Each person is in only one subset."),
        mc("Quick reference", "Compared with the central model, local privacy gives counts with", "much larger error, of order $\\sqrt n/\\varepsilon$", ["smaller error", "no error", "the same error"], "Every person adds noise separately."),
      ],
    },
    {
      id: "robust-statistics-breakdown-point-influence-function-m-estimators",
      subject: "Statistics",
      stage: "Research",
      title: "Robust Statistics: Breakdown Point, Influence Function and M-Estimators",
      review: RESEARCH_NOTE,
      keywords: ["robust statistics resistant to outliers", "breakdown point of an estimator", "influence function of a statistic", "huber m estimator and psi function", "median absolute deviation as robust scale", "gross error sensitivity and bounded influence", "contamination model of data with outliers", "efficiency of the median versus the mean", "tukey biweight redescending estimator", "trimmed mean and winsorized mean"],
      intro: [
        "Classical statistics assumes the data follow a model exactly, such as a normal distribution. Real data usually follow it **approximately**: most observations are fine, a few are mistakes, a different population, or the product of heavy tails. **Robust statistics** asks for procedures that work well under the model and degrade gracefully when the model is slightly wrong.",
        "The central tool is a **contamination model**: the data come from $F_\\varepsilon=(1-\\varepsilon)F+\\varepsilon H$, where $F$ is the model, $H$ is arbitrary, and $\\varepsilon$ is the fraction of bad data. Robustness is then measured in two ways: the **breakdown point** (how much contamination an estimator can survive) and the **influence function** (how much a single extra point can move it).",
        "The sample mean is efficient for normal data but has no protection: one bad value can move it anywhere. The median is protected but wastes information when the data really are normal. **M-estimators** such as Huber's interpolate between them.",
      ],
      key: [
        "**Breakdown point:** the smallest fraction of arbitrary values that can make the estimator unbounded. Mean: $\\frac1n\\to0$. Median: about $\\frac12$. $\\alpha$-trimmed mean: $\\alpha$. Standard deviation: $0$. MAD: about $\\frac12$.",
        "**Influence function:** $\\text{IF}(x;T,F)=\\lim_{t\\to0}\\frac{T((1-t)F+t\\delta_x)-T(F)}{t}$, the effect of adding a small mass at $x$. Mean: $x-\\mu$ (unbounded). Median: $\\frac{\\text{sign}(x-m)}{2f(m)}$ (bounded).",
        "**M-estimator** of location: the solution of $\\sum_i\\psi(x_i-\\theta)=0$. Its influence function is $\\frac{\\psi(x-\\theta)}{E[\\psi'(X-\\theta)]}$ and its asymptotic variance is $\\frac{E[\\psi^2]}{(E[\\psi'])^2}$.",
        "**Huber's $\\psi_k(u)=\\max(-k,\\min(k,u))$:** like the mean for small residuals, like the median for large ones. $k=1.345$ keeps $95\\%$ efficiency at the normal model.",
        "**MAD:** $\\text{MAD}=\\text{median}|x_i-\\text{median}(x)|$. The normalized value $1.4826\\cdot\\text{MAD}$ estimates $\\sigma$ for normal data.",
        "**Efficiency at the normal model:** mean $1$, Huber ($k=1.345$) $.95$, median $\\frac2\\pi=.637$.",
      ],
      theory: [
        "**Why not just delete outliers?** Rules based on the mean and standard deviation (flag points more than three standard deviations away) suffer from **masking**: the outliers inflate both and hide themselves. A robust procedure estimates the location and scale in a way that the outliers cannot control, so they stand out in the residuals; it also does not require a yes-or-no decision for each point.",
        "**The efficiency price.** For exactly normal data the sample mean is best, and any robust method pays a premium: the median needs $\\frac{\\pi}{2}=1.57$ times as many observations. Huber's choice of $k$ sets the price: a larger $k$ is closer to the mean (more efficient, less robust), a smaller $k$ closer to the median. $k=1.345$ pays $5\\%$ for a bounded influence.",
        "**Scale and redescending estimators.** The Huber estimator above is solved with a robust scale ($1.4826\\cdot\\text{MAD}$) so that the threshold $k$ is measured in standard deviations. **Redescending** estimators such as **Tukey's biweight** have $\\psi\\to0$ for large residuals, rejecting gross outliers completely, but their objective is not convex, so they need a good starting value (the median) and can have several roots.",
        "**Regression, covariance and high dimensions.** In regression, an outlier in $y$ is handled by M-estimation, but an outlier in the **predictors** (a leverage point) can still break it. High-breakdown regression (LTS, S-, MM-estimators) and robust covariance estimation (the minimum covariance determinant) reach breakdown points near $\\frac12$. In high dimension, naive coordinatewise robust estimates lose accuracy as dimension grows, and recent work gives efficient algorithms with error nearly independent of dimension.",
      ],
      proofs: [
        "**The mean has breakdown point $0$.** Replace one observation $x_n$ by $M$. The mean becomes $\\frac{1}{n}\\left(\\sum_{i<n}x_i+M\\right)\\to\\infty$ as $M\\to\\infty$. One bad value out of $n$ suffices, so the breakdown point is $\\frac1n\\to0$. The same argument applies to the variance.",
        "**The median has breakdown point about $\\frac12$.** The median lies between the order statistics of the original sample as long as fewer than half the points are replaced: if $m<\\frac n2$ values are made arbitrary, at least $n-m>\\frac n2$ original values remain on the correct side, so the median stays within the range of the original data. To push it to infinity the adversary must control at least $\\lceil\\frac n2\\rceil$ points.",
        "**Influence function of the mean.** For $F_t=(1-t)F+t\\delta_x$, $T(F_t)=(1-t)\\mu+tx$, so $\\frac{T(F_t)-\\mu}{t}=x-\\mu$. It is **unbounded** in $x$.",
        "**Influence function of an M-estimator.** The functional $T(F)$ solves $\\int\\psi(y-T(F))dF(y)=0$. For $F_t$, write $T_t=T(F_t)$: $(1-t)\\int\\psi(y-T_t)dF(y)+t\\psi(x-T_t)=0$. Differentiate at $t=0$ (where $T_0=\\theta$ and $\\int\\psi(y-\\theta)dF=0$): $-E[\\psi']T'+\\psi(x-\\theta)=0$, so $T'=\\text{IF}=\\frac{\\psi(x-\\theta)}{E[\\psi'(X-\\theta)]}$. For Huber's $\\psi$ it is bounded by $\\frac{k}{E\\psi'}$.",
        "**The median and its efficiency.** The median is the M-estimator with $\\psi=\\text{sign}$. The denominator is the derivative of $E[\\text{sign}(X-\\theta)]=1-2F(\\theta)$ with respect to $-\\theta$, which is $2f(m)$. So $\\text{IF}=\\frac{\\text{sign}(x-m)}{2f(m)}$ and the asymptotic variance is $E[\\text{IF}^2]=\\frac{1}{4f(m)^2}$. For $N(0,1)$, $f(0)=\\frac{1}{\\sqrt{2\\pi}}$ so the variance is $\\frac{\\pi}{2}$ and the efficiency (compared with the mean's $1$) is $\\frac2\\pi=.637$.",
        "**Huber's asymptotic variance.** For $X\\sim N(0,1)$ and $\\psi_k$, $E[\\psi']=P(|X|<k)=2\\Phi(k)-1$ and $E[\\psi^2]=(2\\Phi(k)-1)-2k\\phi(k)+2k^2(1-\\Phi(k))$ (split the integral at $\\pm k$). At $k=1.345$ these are $.8214$ and $.7102$, so the variance is $\\frac{.7102}{.8214^2}=1.0526$ and the efficiency is $.95$. As $k\\to\\infty$ the variance tends to $1$ (the mean), and as $k\\to0$ to $\\frac\\pi2$ (the median).",
        "**The MAD constant.** For $X\\sim N(\\mu,\\sigma^2)$, $|X-\\mu|$ has median $\\sigma\\Phi^{-1}(.75)=.6745\\sigma$. So $\\text{MAD}\\to.6745\\sigma$ and $\\frac{\\text{MAD}}{.6745}=1.4826\\,\\text{MAD}$ is consistent for $\\sigma$.",
      ],
      example: [
        "**Five values, one wild.** For $1,2,3,5,100$: mean $22.2$, median $3$, $20\\%$ trimmed mean $\\frac{2+3+5}{3}=3.33$, and the Huber estimate (scale $1.4826\\cdot2=2.97$) is $3.75$. The standard deviation is $43.5$ but $1.4826\\,\\text{MAD}=2.97$.",
        "**Contamination.** Let $F=N(0,1)$ with $\\varepsilon=.05$ of the data at $+10$. The mean is biased by $.05\\cdot10=.5$; the median solves $.95\\Phi(m)+.05\\Phi(m-10)=.5$, so $m=\\Phi^{-1}(.5263)=.066$. Move the bad values to $+1000$: the mean's bias is $50$, the median's still $.066$.",
        "**Breakdown in practice.** In a sample of $n=20$, one bad value moves the mean without limit ($\\frac1{20}=5\\%$), but the adversary needs $10$ to move the median.",
        "**Efficiency and sensitivity.** At the normal model the median has efficiency $.637$ and **gross-error sensitivity** $\\sup|\\text{IF}|=\\frac{1}{2f(0)}=1.25$; Huber with $k=1.345$ has efficiency $.95$ and $\\frac{k}{E\\psi'}=\\frac{1.345}{.8214}=1.64$; the mean has efficiency $1$ and infinite sensitivity.",
        "**Masking.** Eight readings $9.8,10.1,10.0,9.9,10.2,10.0,9.7,14.5$ have mean $10.53$ and standard deviation $1.61$, so $14.5$ is only $2.46$ standard deviations out and is **not** flagged by a three-sigma rule. With the median ($10.0$) and $1.4826\\,\\text{MAD}=.222$, its robust score is $\\frac{14.5-10}{.222}=20.2$, an obvious outlier.",
      ],
      mistakes: [
        "Using a rule based on the **mean and standard deviation** to find outliers (masking).",
        "Concluding that robust methods are always better: for clean normal data the median wastes about $36\\%$ of the information.",
        "Running a Huber estimator with a **non-robust scale** (the standard deviation), which outliers inflate so that they are no longer downweighted.",
        "Quoting the raw **MAD** as if it were a standard deviation (it needs the factor $1.4826$).",
        "Using the median as an estimate of the **mean** for skewed data: they estimate different quantities.",
        "Assuming that a robust regression is safe against **leverage points** (outliers in the predictors).",
      ],
      formulas: [
        "$F_\\varepsilon=(1-\\varepsilon)F+\\varepsilon H$",
        "$\\text{IF}_{\\text{mean}}=x-\\mu$; $\\text{IF}_{\\text{median}}=\\frac{\\text{sign}(x-m)}{2f(m)}$; M-estimator $\\frac{\\psi(x-\\theta)}{E\\psi'}$",
        "asymptotic variance $=\\frac{E[\\psi^2]}{(E\\psi')^2}$; median at normal $\\frac\\pi2$",
        "Huber: $\\psi_k(u)=\\max(-k,\\min(k,u))$, $k=1.345$ gives $.95$ efficiency",
        "robust scale: $1.4826\\cdot\\text{MAD}$",
      ],
      deep: {
        intro: [
          "**Hampel's approach.** Beyond efficiency, an estimator is judged by its **gross-error sensitivity** $\\sup|\\text{IF}|$ and its **change-of-variance** function. The **Tukey biweight** $\\psi(u)=u\\left(1-(u/c)^2\\right)^2$ for $|u|\\leq c$ (and $0$ beyond) with $c=4.685$ has $95\\%$ efficiency and rejects gross outliers entirely.",
          "**High-breakdown regression.** Least trimmed squares minimizes the sum of the smallest $h$ squared residuals and can reach breakdown near $\\frac12$; **MM-estimators** combine a high-breakdown initial fit with an efficient M-step, giving breakdown near $\\frac12$ and $95\\%$ efficiency together. For multivariate data the **minimum covariance determinant** gives robust Mahalanobis distances.",
          "**Heavy tails and high dimensions.** With only a finite variance, the **median of means** (split into blocks, average each, take the median) has sub-Gaussian error, unlike the plain mean. For an $\\varepsilon$-contaminated Gaussian in $d$ dimensions the coordinatewise median has error of order $\\varepsilon\\sqrt d$, while filtering algorithms achieve error of order $\\varepsilon\\sqrt{\\ln(1/\\varepsilon)}$, nearly independent of $d$ (constants omitted).",
        ],
        key: [
          "**Biweight:** redescending, $c=4.685$ for $95\\%$ efficiency.",
          "**MM-estimator:** breakdown near $\\frac12$ with high efficiency.",
          "**Median of means:** sub-Gaussian under a finite variance.",
        ],
        example: [
          "**Biweight $\\psi$.** With $c=4.685$: $\\psi(1)=.91$, $\\psi(2)=1.34$, $\\psi(10)=0$; a residual $10$ standard deviations out is ignored.",
          "**Dimension.** With $\\varepsilon=.1$ and $d=100$, the coordinatewise median can be off by about $.1\\sqrt{100}=1.0$, while filtering gets about $.1\\sqrt{\\ln10}=.15$ (constants omitted).",
          "**Median of means.** For $n=1000$ split into $k=10$ blocks of $100$, compute the mean of each block and report the median of the ten block means; a few extreme values spoil at most a few blocks.",
        ],
        mistakes: [
          "Starting a redescending M-estimator from the mean, which may be in the wrong place, instead of from the median.",
          "Assuming a method robust to $\\varepsilon=.1$ contamination in $1$ dimension is robust in $100$ dimensions.",
          "Treating robust standard errors (sandwich) as the same thing as robust estimation.",
        ],
        formulas: [
          "Tukey biweight: $\\psi(u)=u(1-(u/c)^2)^2$, $|u|\\leq c$, $c=4.685$",
          "median of means: split into $k$ blocks, take the median of block means",
          "$\\varepsilon$-contaminated Gaussian, filtering error $\\asymp\\varepsilon\\sqrt{\\ln(1/\\varepsilon)}$",
        ],
      },
      quiz: [
        mc("Basics", "A robust estimator is one that", "is not much affected by a small fraction of bad observations", ["always equals the mean", "ignores all the data", "needs normal data"], "Robustness means graceful degradation."),
        mc("Basics", "The breakdown point of the sample mean is", "$\\frac1n$, effectively $0$", ["$\\frac12$", "$\\frac14$", "$1$"], "One bad value moves it anywhere."),
        mc("Key ideas", "The influence function of the mean is", "$x-\\mu$ (unbounded)", ["$\\text{sign}(x-\\mu)$", "$0$", "$1$"], "Far points have large influence."),
        mc("Key ideas", "Huber's $\\psi$ function", "behaves like the mean near $0$ and like the median far away", ["is the identity", "equals zero everywhere", "is unbounded"], "It clips at $\\pm k$."),
        mc("Worked examples", "For $1,2,3,5,100$ the median is", "$3$", ["$22.2$", "$5$", "$100$"], "The middle of the ordered values."),
        mc("Worked examples", "With $5\\%$ of the data at $+10$, the mean of $N(0,1)$ data is biased by about", "$.5$", ["$.066$", "$10$", "$0$"], "$.05\\cdot10$."),
        mc("Worked examples", "The reading $14.5$ among values near $10$ is not flagged by a three-sigma rule because", "the outlier inflates the mean and standard deviation (masking)", ["it is too small", "the data are normal", "the median is zero"], "$z=2.46$ only.", true),
        mc("Theory and proofs", "The median has breakdown point about", "$\\frac12$", ["$0$", "$\\frac1n$", "$1$"], "Half the sample must be corrupted."),
        mc("Theory and proofs", "The asymptotic variance of the median for $N(0,1)$ data is", "$\\frac\\pi2$", ["$1$", "$\\frac2\\pi$", "$2$"], "$\\frac{1}{4f(0)^2}$."),
        mc("Theory and proofs", "The influence function of an M-estimator is proportional to", "$\\psi(x-\\theta)$", ["$x-\\theta$", "$\\psi'(x)$", "$\\theta$"], "It has the shape of $\\psi$.", true),
        mc("Common mistakes", "To compare the MAD with a standard deviation one should multiply it by", "$1.4826$", ["$.6745$", "$2$", "$\\pi$"], "$1/\\Phi^{-1}(.75)$."),
        mc("Common mistakes", "A robust estimator on clean normal data", "loses some efficiency", ["is always more efficient", "has infinite variance", "is biased"], "For example the median has $.637$."),
        mc("Common mistakes", "Using the standard deviation as the Huber scale", "lets outliers inflate the scale and escape downweighting", ["is required", "is robust", "makes $k$ unnecessary"], "Use the normalized MAD.", true),
        mc("Quick reference", "Huber's $k=1.345$ gives about", "$95\\%$ efficiency at the normal model", ["$64\\%$ efficiency", "breakdown $0$", "no influence"], "$1/1.0526$."),
        mc("Quick reference", "A redescending estimator such as the biweight", "gives zero weight to very large residuals", ["is convex", "has breakdown $0$", "is the mean"], "$\\psi\\to0$ beyond $c$."),
      ],
    },
    {
      id: "distribution-shift-covariate-shift-importance-weighting",
      subject: "Statistics",
      stage: "Research",
      title: "Distribution Shift: Covariate Shift, Label Shift and Importance Weighting",
      review: RESEARCH_NOTE,
      keywords: ["distribution shift between training and test data", "covariate shift importance weights density ratio", "label shift black box shift estimation", "effective sample size of importance weights", "concept shift conditional distribution changes", "domain adaptation target risk bound", "prior probability shift posterior adjustment", "classifier based density ratio estimation", "support overlap and heavy tailed weights", "distributionally robust optimization over test distributions"],
      intro: [
        "Most of statistics and machine learning assumes the data used to **train** a model and the data it will be **applied** to come from the same distribution. In practice they often do not: a model is built on one hospital's patients and used in another, trained on last year's customers and used on this year's, or fit to survey respondents who differ from the population. This mismatch is **distribution shift**.",
        "Write $P$ for the training distribution and $Q$ for the test distribution of $(X,Y)$. What is allowed to change defines the main types. In **covariate shift** the inputs change ($p(x)\\neq q(x)$) but the relationship does not ($p(y|x)=q(y|x)$). In **label shift** (prior shift) the class frequencies change but $p(x|y)=q(x|y)$. In **concept shift** the relationship $p(y|x)$ itself changes, and nothing can be learned about it from unlabeled test data.",
        "Under covariate shift we can still estimate the test performance, using only unlabeled test inputs, by **reweighting** the training data with the density ratio. The price is **variance**, which grows with the size of the shift.",
      ],
      key: [
        "**Covariate shift:** $p(y|x)=q(y|x)$, $p(x)\\neq q(x)$. **Label shift:** $p(x|y)=q(x|y)$, $p(y)\\neq q(y)$. **Concept shift:** $p(y|x)\\neq q(y|x)$.",
        "**Importance weighting:** $E_Q[g(X)]=E_P[w(X)g(X)]$ with $w(x)=\\frac{q(x)}{p(x)}$, valid when $q(x)=0$ wherever $p(x)=0$. Always $E_P[w]=1$.",
        "**Effective sample size:** for weights $w_i$, $n_{\\text{eff}}=\\frac{(\\sum w_i)^2}{\\sum w_i^2}\\approx\\frac{n}{E_P[w^2]}$.",
        "**Gaussian mean shift** $N(0,1)\\to N(\\mu,1)$: $w(x)=e^{\\mu x-\\mu^2/2}$, $E_P[w^2]=e^{\\mu^2}$, so $n_{\\text{eff}}\\approx ne^{-\\mu^2}$.",
        "**Label shift:** $q(y|x)\\propto p(y|x)\\frac{q(y)}{p(y)}$. With a classifier of confusion matrix $C_{ij}=P(\\hat y=i|y=j)$, the test label distribution solves $C\\,q_y=r$, where $r$ is the distribution of the classifier's predictions on test data.",
        "**Classifier trick:** train a classifier to tell training inputs from test inputs; then $w(x)=\\frac{n_P}{n_Q}\\cdot\\frac{P(\\text{test}|x)}{P(\\text{train}|x)}$.",
      ],
      theory: [
        "**When weighting matters.** If the model is **correctly specified** (the true $E[Y|x]$ is in the model class), ordinary fitting on $P$ already converges to the right answer under covariate shift, and weighting only adds variance. If the model is **misspecified**, the best fit depends on where the data are, so the fit that is best for $P$ is not best for $Q$, and weighting is needed to target $Q$.",
        "**Overlap and variance.** Weighting requires that every region where $Q$ has mass also has training data. Even with overlap, if $Q$ puts mass where $P$ is thin, a few huge weights dominate and $n_{\\text{eff}}$ is much smaller than $n$. Practical remedies **clip** or smooth the weights, trading a little bias for a lot of variance. When $Q$ has heavier tails than $P$ the weights can have infinite variance.",
        "**What cannot be checked.** The assumption that $p(y|x)=q(y|x)$, or $p(x|y)=q(x|y)$, concerns the relationship between labels and inputs in $Q$, which unlabeled test data cannot reveal. Detecting that $p(x)$ has changed is easy (a two-sample test or classifier test); knowing that the shift is harmless, or of the covariate kind, requires domain knowledge, a small labeled sample from $Q$, or structural assumptions.",
        "**Beyond reweighting.** Domain-adaptation bounds (Ben-David et al.) say the target error is at most the source error plus a term measuring how well a classifier from the model class can tell $P$ from $Q$, plus the error of the best joint hypothesis, which motivates learning **domain-invariant representations**. **Distributionally robust optimization** instead minimizes the worst-case risk over a set of plausible $Q$. Predictors built on **causal** features can be stable across environments, and monitoring is needed because shifts keep happening.",
      ],
      proofs: [
        "**The importance-weighting identity.** For a density $q$ that vanishes wherever $p$ does, $E_Q[g(X)]=\\int g(x)q(x)dx=\\int g(x)\\frac{q(x)}{p(x)}p(x)dx=E_P[w(X)g(X)]$. Taking $g=1$ gives $E_P[w]=1$. If $q>0$ on a set where $p=0$, no reweighting of $P$-data can recover that part of $E_Q[g]$.",
        "**Gaussian shift and effective sample size.** For $p=N(0,1)$ and $q=N(\\mu,1)$, $w(x)=\\frac{e^{-(x-\\mu)^2/2}}{e^{-x^2/2}}=e^{\\mu x-\\mu^2/2}$. Then $E_P[w^2]=e^{-\\mu^2}E_P[e^{2\\mu X}]=e^{-\\mu^2}e^{2\\mu^2}=e^{\\mu^2}$, using the normal moment generating function. By the law of large numbers $\\frac{(\\sum w_i)^2}{\\sum w_i^2}\\approx\\frac{n(E w)^2}{E w^2}=ne^{-\\mu^2}$: the usable sample shrinks exponentially in the squared shift.",
        "**Heavier tails give infinite variance.** Let $p=N(0,1)$ and $q=N(0,\\sigma^2)$. Then $E_P[w^2]=\\int\\frac{q^2}{p}=\\frac{1}{\\sigma^2\\sqrt{2\\pi}}\\int e^{-x^2\\left(\\frac{1}{\\sigma^2}-\\frac12\\right)}dx$, which is finite exactly when $\\frac1{\\sigma^2}>\\frac12$, that is $\\sigma^2<2$, and then equals $\\frac{1}{\\sigma\\sqrt{2-\\sigma^2}}$. For $\\sigma^2\\geq2$ the weights have infinite variance, so the weighted estimates have no usable error bound.",
        "**Posterior adjustment under label shift.** If $q(x|y)=p(x|y)$, Bayes' rule gives $q(y|x)=\\frac{p(x|y)q(y)}{q(x)}\\propto p(x|y)q(y)\\propto p(y|x)\\frac{q(y)}{p(y)}$ (the factor $p(x)$ is constant in $y$). So the training posterior only needs to be multiplied by the ratio of priors and renormalized; for two classes the **posterior odds** are multiplied by $\\frac{q(1)/p(1)}{q(0)/p(0)}$.",
        "**Black-box shift estimation.** The classifier's prediction depends on $x$ only, so under label shift $Q(\\hat y=i|y=j)=P(\\hat y=i|y=j)=C_{ij}$. Then $Q(\\hat y=i)=\\sum_jC_{ij}q(y=j)$, i.e. $r=Cq_y$. If $C$ is invertible, $q_y=C^{-1}r$ is estimated from the confusion matrix on **training** (or validation) data and the predictions on **unlabeled test** data, with no access to $x$ beyond the predictions.",
        "**The classifier trick.** Pool training inputs (label $0$) and test inputs (label $1$) with sizes $n_P,n_Q$. Bayes' rule gives $\\frac{P(1|x)}{P(0|x)}=\\frac{q(x)n_Q}{p(x)n_P}$, so $w(x)=\\frac{q(x)}{p(x)}=\\frac{n_P}{n_Q}\\cdot\\frac{P(1|x)}{P(0|x)}$. Any well-calibrated probabilistic classifier turns into a density-ratio estimator, which avoids estimating the two densities in high dimension.",
        "**Misspecification makes weighting necessary.** Fit the best line to $y=x^2$. If $X\\sim U(-1,2)$ (training), $E[X]=.5$, $\\text{Var}(X)=.75$, $\\text{Cov}(X,X^2)=1.25-.5=.75$, so the best line is $y=x+.5$. If $X\\sim U(0,2)$ (test), $\\text{Var}(X)=\\frac13$, $\\text{Cov}(X,X^2)=2-\\frac43=\\frac23$, so the best line is $y=2x-\\frac23$. These differ, and a line fit to the training data is the wrong one for the test region. Weighting the training points by $w=\\frac{1/2}{1/3}=1.5$ on $[0,2]$ and $0$ on $[-1,0)$ turns the training distribution into the test distribution and recovers the second line.",
      ],
      example: [
        "**Gaussian shift weights.** For $N(0,1)\\to N(1.5,1)$, $w(x)=e^{1.5x-1.125}$: $w(0)=.32$ and $w(2)=6.52$. $E_P[w^2]=e^{2.25}=9.49$, so with $n=2000$ training points $n_{\\text{eff}}\\approx\\frac{2000}{9.49}=211$. A shift of just one and a half standard deviations discards about $90\\%$ of the data.",
        "**The line fit.** For the example above, the training-best line $y=x+.5$ has test mean squared error $.45$ on $U(0,2)$, while the test-best line $y=2x-\\frac23$ has $\\frac4{45}=.089$ (five times smaller). At $x=2$ the truth is $4$; the lines predict $2.5$ and $3.33$.",
        "**Label shift.** A classifier has sensitivity $.9$ and specificity $.8$ (so $C=\\begin{pmatrix}.8&.1\\\\.2&.9\\end{pmatrix}$ ordering negative, positive) and is trained with a balanced $50\\%$ positive prior. On test data it predicts positive for $50\\%$ of cases. Then $.9\\pi+.2(1-\\pi)=.5$ gives $\\pi=\\frac{.3}{.7}=.43$, not $.5$.",
        "**Prior correction.** The same classifier outputs $P(y=1|x)=.8$ under the balanced training prior. If the test prevalence is $10\\%$, the odds $\\frac{.8}{.2}=4$ become $4\\cdot\\frac{.1/.9}{.5/.5}=.444$, a posterior of $.31$ rather than $.8$.",
        "**Weights from a classifier.** With equal training and test sizes, a domain classifier that outputs $P(\\text{test}|x)=.75$ at an input gives $w=\\frac{.75}{.25}=3$ there.",
      ],
      mistakes: [
        "Reporting performance on a random split of the **source** data and assuming it holds on the target.",
        "Applying a covariate-shift correction when the **relationship** $p(y|x)$ has changed (concept shift), which makes the problem worse.",
        "Using importance weights with **poor overlap**, so that a few points dominate; always check the effective sample size.",
        "Using an **overconfident** domain classifier, which produces extreme weights.",
        "Reweighting a **well-specified** model, which cannot reduce bias but adds variance.",
        "Assuming that **no detected shift** in $X$ means no shift in $P(Y|X)$.",
      ],
      formulas: [
        "$E_Q[g]=E_P[wg]$, $w=q/p$; $E_P[w]=1$",
        "$n_{\\text{eff}}=(\\sum w_i)^2/\\sum w_i^2$",
        "Gaussian shift: $w=e^{\\mu x-\\mu^2/2}$, $n_{\\text{eff}}\\approx ne^{-\\mu^2}$",
        "label shift: $q(y|x)\\propto p(y|x)q(y)/p(y)$; $q_y=C^{-1}r$",
        "classifier trick: $w(x)=\\frac{n_P}{n_Q}\\frac{P(\\text{test}|x)}{P(\\text{train}|x)}$",
      ],
      deep: {
        intro: [
          "**Distributionally robust optimization.** Instead of estimating $Q$, minimize the worst-case risk over a set of distributions near $P$: $\\min_h\\sup_{Q:D(Q\\|P)\\leq\\rho}E_Q[\\ell(h)]$. For a KL ball the inner problem has the dual form $\\inf_{\\lambda>0}\\lambda\\rho+\\lambda\\ln E_P\\left[e^{\\ell/\\lambda}\\right]$, which reweights hard examples more heavily.",
          "**Invariance and causality.** If the target $Y$ is generated from its causal parents by a mechanism that does not change across environments, a predictor using only those features is stable even when other parts of the system shift. **Invariant risk minimization** and related methods search for predictors that are simultaneously optimal across several training environments.",
          "**Conformal prediction under shift.** The coverage guarantee of conformal prediction needs exchangeability. Under covariate shift, **weighted conformal prediction** restores coverage by giving each calibration score a weight proportional to $w(x_i)$ when computing the quantile, at the cost of an effective sample size smaller than $n$. **Detection** of drift uses two-sample tests or sequential tests such as CUSUM.",
        ],
        key: [
          "**DRO:** minimize the worst case over a ball around $P$.",
          "**Invariance:** use features whose relation to $Y$ is stable across environments.",
          "**Weighted conformal:** weights restore coverage under covariate shift.",
        ],
        example: [
          "**KL ball.** For a loss $\\ell=Z\\sim N(0,1)$ under $P$, the worst case over $\\text{KL}(Q\\|P)\\leq\\rho$ shifts the mean to $\\sqrt{2\\rho}$: with $\\rho=.5$ the worst-case expected loss is $1$ (the shifted distribution $N(1,1)$ has $\\text{KL}=\\frac{1^2}{2}=.5$).",
          "**Detecting drift.** With $500$ training and $500$ test observations, a mean shift of $.3$ standard deviations gives a two-sample $z$-statistic of $\\frac{.3}{\\sqrt{1/500+1/500}}=4.7$, easily detected; a shift of $.05$ gives $.79$ and is not.",
          "**Cost of weights.** In the Gaussian shift example with $\\mu=1.5$, a weighted conformal quantile based on $2000$ calibration scores behaves like one based on about $211$.",
        ],
        mistakes: [
          "Choosing the size $\\rho$ of a robustness ball without relating it to a plausible real shift.",
          "Expecting invariant-feature methods to help when there is no variation across training environments to learn from.",
          "Applying weighted conformal prediction with estimated weights and no check of their effective sample size.",
        ],
        formulas: [
          "DRO (KL): $\\sup E_Q\\ell=\\inf_{\\lambda>0}\\lambda\\rho+\\lambda\\ln E_P e^{\\ell/\\lambda}$",
          "worst-case mean shift for a standard normal loss: $\\sqrt{2\\rho}$",
          "two-sample $z=\\Delta/\\sqrt{1/n_1+1/n_2}$ for standardized shift $\\Delta$",
        ],
      },
      quiz: [
        mc("Basics", "Distribution shift means that", "the test data come from a different distribution than the training data", ["the model is overfit", "the data are missing", "labels are always wrong"], "$P\\neq Q$."),
        mc("Basics", "In covariate shift", "$p(x)$ changes but $p(y|x)$ stays the same", ["only $p(y)$ changes", "$p(y|x)$ changes", "nothing changes"], "Inputs change, the relationship does not."),
        mc("Key ideas", "The importance weight is", "$w(x)=\\frac{q(x)}{p(x)}$", ["$p(x)q(x)$", "$\\frac{p(x)}{q(x)}$", "$q(x)-p(x)$"], "Test density over training density."),
        mc("Key ideas", "The effective sample size of weights $w_i$ is", "$(\\sum w_i)^2/\\sum w_i^2$", ["$\\sum w_i$", "$n$", "$\\max w_i$"], "It falls when a few weights dominate."),
        mc("Worked examples", "For $N(0,1)\\to N(1.5,1)$ the value of $E_P[w^2]$ is", "$e^{2.25}\\approx9.49$", ["$1.5$", "$2.25$", "$e^{1.5}$"], "$e^{\\mu^2}$."),
        mc("Worked examples", "In the label-shift example the estimated test prevalence is", "$.43$", ["$.5$", "$.9$", ".2"], "$.3/.7$."),
        mc("Worked examples", "Posterior odds of $4$ with test prevalence $10\\%$ (training $50\\%$) become", "$.444$", ["$4$", "$.1$", "$40$"], "$4\\cdot\\frac{.1/.9}{1}$.", true),
        mc("Theory and proofs", "The importance-weighting identity requires", "$q(x)=0$ wherever $p(x)=0$", ["$p=q$", "$w=0$", "a linear model"], "Test regions must have training data."),
        mc("Theory and proofs", "For $p=N(0,1)$ and $q=N(0,\\sigma^2)$ the weights have infinite variance when", "$\\sigma^2\\geq2$", ["$\\sigma^2<1$", "$\\sigma^2=1$", "never"], "Heavier tails in $Q$."),
        mc("Theory and proofs", "Black-box shift estimation solves", "$C\\,q_y=r$ for the test label distribution", ["$C=r$", "$q_y=0$", "$q_y=p_y$"], "Predictions mix the true classes through the confusion matrix.", true),
        mc("Common mistakes", "A correct fit to a well-specified model under covariate shift", "does not need weighting", ["always fails", "needs infinite weights", "is impossible"], "It converges to the truth anyway."),
        mc("Common mistakes", "Unlabeled test data can tell us about", "a change in $p(x)$ but not a change in $p(y|x)$", ["a change in $p(y|x)$", "nothing at all", "only the labels"], "No labels in $Q$, no conditional."),
        mc("Common mistakes", "Weights that are very uneven make the estimate", "noisy, with a small effective sample size", ["exact", "unbiased with no variance", "independent of $Q$"], "A few points dominate.", true),
        mc("Quick reference", "The classifier trick estimates the weight from", "the odds of an input being from the test set", ["the labels", "the variance", "the sample mean"], "$w=\\frac{n_P}{n_Q}\\frac{P(\\text{test}|x)}{P(\\text{train}|x)}$."),
        mc("Quick reference", "Distributionally robust optimization minimizes", "the worst-case risk over nearby distributions", ["the average training loss", "the number of weights", "the bias only"], "It hedges against unknown $Q$."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  const laplaceDensities = (() => {
    const c = chart({ x: [-4, 5], y: [0, 0.6], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const f = (m) => (x) => 0.5 * Math.exp(-Math.abs(x - m));
    return c.wrap(c.axes({ xlabel: "released value (true count minus 100)", ylabel: "probability density", origin: false, xticks: [[-4], [-2], [0], [1], [2], [4]], yticks: [[0.25], [0.5]] }) +
      c.curve(f(0), "fg-a", { from: -4, to: 5 }) + c.curve(f(1), "fg-b", { from: -4, to: 5 }) +
      c.line(0, 0, 0, 0.5, "fg-grid", true) + c.line(1, 0, 1, 0.5, "fg-grid", true) +
      c.text(-0.2, 0.55, "true count 100", label("fg-ta", "end", 11)) + c.text(1.2, 0.55, "true count 101", label("fg-tb", "start", 11)) +
      c.text(4.9, 0.3, "ratio of the two densities", label("fg-tm", "end", 10)) + c.text(4.9, 0.26, "is never more than e = 2.72", label("fg-tm", "end", 10)),
      "Two Laplace density curves with scale one, one centered at a true count of 100 and the other at 101, almost overlapping, so that the ratio of the densities at any output never exceeds e to the power epsilon equal to one");
  })();
  const privacyAccuracy = (() => {
    const c = chart({ x: [0, 3], y: [0, 15], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const sd = (e) => Math.sqrt(2) / e;
    return c.wrap(c.axes({ xlabel: "privacy budget ε (larger = weaker privacy)", ylabel: "standard deviation of a private count", origin: false, xticks: [[0], [1], [2], [3]], yticks: [[5], [10], [15]] }) +
      c.curve(sd, "fg-a", { from: 0.1, to: 3 }) +
      c.point(0.1, sd(0.1), "fg-dot", 5) + c.point(0.5, sd(0.5), "fg-dot", 5) + c.point(1, sd(1), "fg-dot", 5) +
      c.text(0.2, 14.2, "ε = 0.1: 14.1", label("fg-t", "start", 11)) + c.text(0.6, 3.6, "ε = 0.5: 2.83", label("fg-t", "start", 11)) + c.text(1.1, 2.2, "ε = 1: 1.41", label("fg-t", "start", 11)) +
      c.text(2.95, 9, "noise = √2 / ε", label("fg-tm", "end", 11)),
      "The standard deviation of a Laplace noised count equal to the square root of two divided by epsilon, falling from about fourteen at epsilon point one to two point eight at epsilon point five and one point four at epsilon one");
  })();
  FIGURES["differential-privacy-laplace-mechanism-composition"] = [
    { section: "Key ideas", caption: "Adding Laplace noise makes the outputs for neighboring data sets nearly indistinguishable.", svg: laplaceDensities },
    { section: "Worked examples", caption: "Stronger privacy (smaller ε) means more noise: the cost is steep below ε = 1.", svg: privacyAccuracy },
  ];

  const influenceFunctions = (() => {
    const c = chart({ x: [-6, 6], y: [-6, 6], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const k = 1.345, eHuber = 0.8213747654;
    const huber = (x) => Math.max(-k, Math.min(k, x)) / eHuber;
    const m = 1 / (2 * 0.3989422804);
    return c.wrap(c.axes({ xlabel: "position x of the added point", ylabel: "influence on the estimate", origin: false, xticks: [[-6], [-3], [0], [3], [6]], yticks: [[-4], [0], [4]] }) +
      c.curve((x) => x, "fg-b", { from: -6, to: 6 }) +
      c.curve(() => -m, "fg-a", { from: -6, to: 0 }) + c.curve(() => m, "fg-a", { from: 0, to: 6 }) + c.line(0, -m, 0, m, "fg-a", true) +
      c.curve(huber, "fg-c", { from: -6, to: 6 }) +
      c.text(-5.9, 4.6, "mean: the diagonal line, unbounded", label("fg-tb", "start", 11)) + c.text(5.9, 2.35, "Huber: 1.64", label("fg-tc", "end", 11)) + c.text(5.9, 0.55, "median: 1.25", label("fg-ta", "end", 11)),
      "Influence functions at the normal model: the mean is a straight line growing without bound, the median is a step at plus and minus one point two five, and the Huber estimator is a line that is clipped at plus and minus one point six four");
  })();
  const contaminationPath = (() => {
    const base = [1, 2, 3, 5];
    const c = chart({ x: [3, 30], y: [2, 9], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "value of the fifth observation", ylabel: "estimate of the center", origin: false, xticks: [[3], [10], [20], [30]], yticks: [[3], [5], [7], [9]] }) +
      c.curve((x) => (11 + x) / 5, "fg-b", { from: 3, to: 30 }) +
      c.curve(() => 3, "fg-a", { from: 3, to: 30 }) +
      c.curve((x) => huberLocation([...base, x]), "fg-c", { from: 3, to: 30 }) +
      c.text(29.5, 8.7, "mean", label("fg-tb", "end", 11)) + c.text(29.5, 2.45, "median (stays at 3)", label("fg-ta", "end", 11)) + c.text(29.5, 4.35, "Huber (levels off at 3.75)", label("fg-tc", "end", 11)) +
      c.text(3.4, 8.5, "data 1, 2, 3, 5 and one more value", label("fg-tm", "start", 10)),
      "Estimates of the center of the data 1, 2, 3, 5 and a fifth value that grows from 3 to 30: the mean rises steadily, the median stays at 3, and the Huber estimate rises a little and then levels off at about 3.75");
  })();
  FIGURES["robust-statistics-breakdown-point-influence-function-m-estimators"] = [
    { section: "Key ideas", caption: "One extra point moves the mean without limit, the median and Huber estimators by a bounded amount.", svg: influenceFunctions },
    { section: "Worked examples", caption: "As one observation grows, the mean follows it; the median ignores it; Huber follows it only until it is clipped.", svg: contaminationPath },
  ];

  const shiftDensities = (() => {
    const c = chart({ x: [-4, 5], y: [0, 0.5], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const g = (m) => (x) => Math.exp(-((x - m) ** 2) / 2) / Math.sqrt(2 * Math.PI);
    return c.wrap(c.axes({ xlabel: "input x", ylabel: "density", origin: false, xticks: [[-4], [-2], [0], [1], [2], [4]], yticks: [[0.2], [0.4]] }) +
      c.curve(g(0), "fg-a", { from: -4, to: 5 }) + c.curve(g(1), "fg-b", { from: -4, to: 5 }) +
      c.text(-0.3, 0.43, "training p(x)", label("fg-ta", "end", 11)) + c.text(1.3, 0.43, "test q(x)", label("fg-tb", "start", 11)) +
      c.text(-3.9, 0.33, "weight w = q / p", label("fg-tm", "start", 11)) + c.text(-3.9, 0.3, "= e^(x − 1/2)", label("fg-tm", "start", 10)),
      "Two normal density curves, the training distribution centered at zero and the test distribution centered at one, with a note that the importance weight is the ratio of the two densities and grows to the right");
  })();
  const lineFit = (() => {
    const c = chart({ x: [-1, 2], y: [-1, 4.4], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "input x", ylabel: "y", origin: false, xticks: [[-1], [0], [1], [2]], yticks: [[0], [2], [4]] }) +
      c.line(0, -1, 0, 4.4, "fg-b", true) +
      c.curve((x) => x * x, "fg-ink", { from: -1, to: 2 }) +
      c.curve((x) => x + 0.5, "fg-a", { from: -1, to: 2 }) +
      c.curve((x) => 2 * x - 2 / 3, "fg-b", { from: 0, to: 2 }) +
      c.text(-0.9, 3.9, "truth y = x²", label("fg-t", "start", 11)) + c.text(-0.9, 3.4, "best line for training data x ∈ [−1, 2]", label("fg-ta", "start", 10)) + c.text(-0.9, 2.9, "best line for the test region x ∈ [0, 2]", label("fg-tb", "start", 10)) + c.text(0.1, -0.7, "test region: right of the dashed line", label("fg-tm", "start", 10)),
      "The curve y equals x squared with two straight line fits: the best line for training inputs spread over minus one to two, and a steeper best line for the test region from zero to two, showing that the best fit depends on where the data are");
  })();
  FIGURES["distribution-shift-covariate-shift-importance-weighting"] = [
    { section: "Key ideas", caption: "Under covariate shift the test inputs sit where training inputs are rarer; importance weights are the density ratio.", svg: shiftDensities },
    { section: "Worked examples", caption: "A misspecified model fits differently where the data are: the best line changes with the input distribution.", svg: lineFit },
  ];
})();
