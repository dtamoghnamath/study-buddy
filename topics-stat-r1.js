// Built-in topics (Statistics, research level, batch 1: modern theory): high-dimensional statistics,
// statistical learning theory, selective inference, conformal prediction.
(() => {
  const { chart, text, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const RESEARCH_NOTE = "Research-level guide. It covers the standard definitions and the best-known results only, and the field is much larger than one guide. Check anything you rely on against a textbook or survey.";
  const erf = (x) => {
    const t = 1 / (1 + 0.3275911 * Math.abs(x));
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return x >= 0 ? y : -y;
  };
  const normalCdf = (z) => 0.5 * (1 + erf(z / Math.SQRT2));

  TOPICS.push(
    {
      id: "high-dimensional-statistics-sparsity-concentration",
      subject: "Statistics",
      stage: "Research",
      title: "High-Dimensional Statistics: Sparsity, Concentration and the Lasso",
      review: RESEARCH_NOTE,
      keywords: ["high dimensional statistics with more variables than observations", "sub gaussian concentration and the maximum of many variables", "lasso prediction error bound under sparsity", "restricted eigenvalue condition", "curse of dimensionality in volume and distance", "spurious correlation among many noise predictors", "sparse regression rate s log p over n", "least squares interpolates when p exceeds n", "marchenko pastur law for sample covariance eigenvalues", "oracle inequality for penalized regression"],
      intro: [
        "Classical statistics assumes a fixed number of parameters $p$ and a growing sample size $n$. In **high-dimensional** problems (genomics, text, imaging) $p$ is comparable to or much larger than $n$. Then many classical methods fail: least squares is not unique, sample covariance matrices are badly distorted, and among thousands of noise predictors some will look important by chance.",
        "The theory replaces fixed-$p$ asymptotics with **non-asymptotic** bounds that hold for given $(n,p)$, and relies on two ideas: **sparsity** (few of the $p$ parameters are really nonzero) and **concentration of measure** (averages of many independent terms are tightly clustered, so the maximum of many such terms can still be controlled by a union bound).",
        "The key lesson is that sparse signals can be found even when $p\\gg n$, at the price of a **logarithmic factor in $p$**: the error scales like $\\frac{s\\log p}{n}$, where $s$ is the number of nonzero coefficients.",
      ],
      key: [
        "**Setting:** $y=X\\beta^*+\\varepsilon$, $X\\in\\mathbb R^{n\\times p}$, $p\\gg n$, with $\\beta^*$ **$s$-sparse** ($s$ nonzero entries).",
        "**Maximum of Gaussians:** if $X_1,\\dots,X_p$ are $\\sigma$-sub-Gaussian then $E\\max_jX_j\\leq\\sigma\\sqrt{2\\ln p}$.",
        "**Lasso rate:** with $\\lambda=4\\sigma\\sqrt{\\frac{\\ln p}{n}}$, with high probability $\\frac1n\\|X(\\hat\\beta-\\beta^*)\\|^2\\leq\\frac{9\\lambda^2s}{\\kappa^2}=\\frac{144\\sigma^2s\\ln p}{\\kappa^2n}$, where $\\kappa$ is a **restricted eigenvalue** constant.",
        "**Why it fails without sparsity:** when $p>n$, $X^\\top X$ has rank at most $n$, and least squares can interpolate any $y$.",
        "**The price of not knowing the support:** the factor $\\ln p$ (more precisely $\\ln(p/s)$) compared with the oracle rate $\\frac{\\sigma^2s}{n}$.",
      ],
      theory: [
        "**Concentration.** A $\\sigma$-sub-Gaussian variable has tails no heavier than $N(0,\\sigma^2)$: $P(|X|>t)\\leq2e^{-t^2/(2\\sigma^2)}$. A union bound over $p$ variables costs a factor of $p$ in the probability, which is $\\ln p$ in the threshold. That is why all of high-dimensional statistics has $\\sqrt{\\log p}$ in it.",
        "**Restricted eigenvalue conditions.** If $p>n$ then $\\frac{X^\\top X}{n}$ is singular, so the full matrix cannot be well conditioned. But the lasso error vector lies in a **cone** (its mass is concentrated on the true support), so it is enough that $\\frac1n\\|X\\Delta\\|^2\\geq\\kappa^2\\|\\Delta_S\\|^2$ for vectors in that cone. Random designs with independent rows satisfy such conditions with high probability when $n\\gtrsim s\\log p$.",
        "**Sample covariance matrices.** If $x_i\\sim N(0,I_p)$ and $\\frac pn\\to\\gamma>0$, the eigenvalues of the sample covariance do not converge to $1$; they spread over the interval $[(1-\\sqrt\\gamma)^2,(1+\\sqrt\\gamma)^2]$ (the Marchenko-Pastur law). So the sample eigenvalues are a poor estimate of the population ones, which is why PCA and covariance estimation need regularization or structure assumptions.",
        "**Optimality.** Up to constants, the rate $\\frac{\\sigma^2s\\ln(p/s)}{n}$ cannot be improved by any estimator over $s$-sparse vectors (a minimax lower bound), so the lasso is rate-optimal. For correct **support recovery** one needs stronger conditions (an irrepresentable condition and a minimum signal size).",
      ],
      proofs: [
        "**Maximum of sub-Gaussians.** For $\\lambda>0$, Jensen's inequality gives $e^{\\lambda E\\max X_j}\\leq E e^{\\lambda\\max X_j}\\leq\\sum_jE e^{\\lambda X_j}\\leq pe^{\\lambda^2\\sigma^2/2}$. Taking logs, $E\\max X_j\\leq\\frac{\\ln p}{\\lambda}+\\frac{\\lambda\\sigma^2}{2}$. Choosing $\\lambda=\\frac{\\sqrt{2\\ln p}}{\\sigma}$ gives $E\\max_jX_j\\leq\\sigma\\sqrt{2\\ln p}$.",
        "**Noise level.** Suppose the columns are scaled so that $\\|X_j\\|^2=n$. Then $W_j=\\frac1nX_j^\\top\\varepsilon\\sim N\\left(0,\\frac{\\sigma^2}{n}\\right)$, and by a union bound $P\\left(\\max_j|W_j|>t\\right)\\leq2p\\,e^{-nt^2/(2\\sigma^2)}$. At $t=2\\sigma\\sqrt{\\frac{\\ln p}{n}}$ the exponent is $-2\\ln p$, so the probability is at most $\\frac2p$. Hence with probability at least $1-\\frac2p$, $\\|W\\|_\\infty\\leq2\\sigma\\sqrt{\\frac{\\ln p}{n}}$, and the choice $\\lambda=4\\sigma\\sqrt{\\frac{\\ln p}{n}}$ satisfies $\\lambda\\geq2\\|W\\|_\\infty$. (Constants differ between authors; the order $\\sigma\\sqrt{\\ln p/n}$ is what matters.)",
        "**The cone condition.** The lasso minimizer satisfies $\\frac1{2n}\\|y-X\\hat\\beta\\|^2+\\lambda\\|\\hat\\beta\\|_1\\leq\\frac1{2n}\\|y-X\\beta^*\\|^2+\\lambda\\|\\beta^*\\|_1$. Writing $\\Delta=\\hat\\beta-\\beta^*$ and expanding, $\\frac{1}{2n}\\|X\\Delta\\|^2\\leq W^\\top\\Delta+\\lambda(\\|\\beta^*\\|_1-\\|\\hat\\beta\\|_1)$. If $\\lambda\\geq2\\|W\\|_\\infty$, then $W^\\top\\Delta\\leq\\frac\\lambda2\\|\\Delta\\|_1$, and $\\|\\beta^*\\|_1-\\|\\hat\\beta\\|_1\\leq\\|\\Delta_S\\|_1-\\|\\Delta_{S^c}\\|_1$. Hence $0\\leq\\frac1{2n}\\|X\\Delta\\|^2\\leq\\frac{3\\lambda}{2}\\|\\Delta_S\\|_1-\\frac\\lambda2\\|\\Delta_{S^c}\\|_1$, so $\\|\\Delta_{S^c}\\|_1\\leq3\\|\\Delta_S\\|_1$: the error lies in the cone.",
        "**The prediction bound.** From the previous line, $\\frac1{2n}\\|X\\Delta\\|^2\\leq\\frac{3\\lambda}2\\|\\Delta_S\\|_1\\leq\\frac{3\\lambda}2\\sqrt s\\|\\Delta_S\\|_2$. The restricted eigenvalue condition says $\\|\\Delta_S\\|_2\\leq\\frac{\\|X\\Delta\\|}{\\kappa\\sqrt n}$, so $\\frac{1}{2n}\\|X\\Delta\\|^2\\leq\\frac{3\\lambda\\sqrt s}{2\\kappa}\\frac{\\|X\\Delta\\|}{\\sqrt n}$, giving $\\frac{\\|X\\Delta\\|}{\\sqrt n}\\leq\\frac{3\\lambda\\sqrt s}{\\kappa}$ and $\\frac1n\\|X\\Delta\\|^2\\leq\\frac{9\\lambda^2s}{\\kappa^2}$. With $\\lambda\\asymp\\sigma\\sqrt{\\frac{\\ln p}{n}}$ this is of order $\\frac{\\sigma^2s\\ln p}{n}$.",
        "**Interpolation when $p>n$.** If $\\text{rank}(X)=n<p$, then for any $y$ the equation $X\\beta=y$ is solvable (the columns span $\\mathbb R^n$), in fact with infinitely many solutions. So least squares reaches zero training error whatever $y$ is, even pure noise, and says nothing about the signal.",
        "**The curse of dimensionality.** For data uniform in the unit cube $[0,1]^p$, a sub-cube capturing a fraction $r$ of the data has edge $r^{1/p}$. For $r=.01$ this edge is $.1$ when $p=2$, $.63$ when $p=10$ and $.955$ when $p=100$: a 'local' neighborhood containing $1\\%$ of the points covers nearly the whole range of every coordinate.",
      ],
      example: [
        "**Spurious predictors.** Suppose $n=50$ and $p=1000$ predictors that are all pure noise. Each sample correlation has standard deviation about $\\frac1{\\sqrt n}=.14$, and the largest absolute value among $1000$ of them is typically about $3.4$ standard deviations, that is $.49$ (never much above the bound $\\sqrt{\\frac{2\\ln p}{n}}=.53$): a correlation that would be 'highly significant' for one pre-specified predictor appears by chance when you search over $1000$.",
        "**Maximum of Gaussians.** The expected maximum of $p$ independent $N(0,1)$ variables is $1.54,\\ 2.51,\\ 3.24,\\ 3.85,\\ 4.86$ for $p=10,100,10^3,10^4,10^6$, against the bound $\\sqrt{2\\ln p}=2.15,\\ 3.03,\\ 3.72,\\ 4.29,\\ 5.26$. It grows like $\\sqrt{\\ln p}$, very slowly.",
        "**The lasso rate.** With $n=100$, $p=1000$, $s=5$ and $\\sigma=1$: $\\lambda=4\\sqrt{\\frac{\\ln1000}{100}}=1.05$. The bound is $\\frac{144\\cdot5\\cdot6.91}{\\kappa^2\\cdot100}=\\frac{49.7}{\\kappa^2}$, loose, but its **shape** matters: an oracle who knew the support would have error of order $\\frac{\\sigma^2s}{n}=.05$, so the price of not knowing it is a factor of about $\\ln\\frac ps=5.3$ in rate.",
        "**Noise explained.** Regressing pure noise on $p=50$ unrelated predictors with $n=101$ gives an expected $R^2$ of $\\frac{p}{n-1}=.50$ (under the null, $R^2\\sim\\text{Beta}\\left(\\frac p2,\\frac{n-p-1}{2}\\right)$), although nothing is there.",
        "**Neighborhoods.** In $p=10$ dimensions a sub-cube holding $1\\%$ of uniform data has edge $.01^{1/10}=.63$; in $p=100$ it has edge $.955$.",
      ],
      mistakes: [
        "Reporting **in-sample $R^2$ and $p$-values** from a model chosen from thousands of predictors.",
        "Assuming the data **'tell you' which variables matter** when predictors are strongly correlated (the lasso support is unstable).",
        "Using **classical asymptotics** (fixed $p$) for a data set with $p$ comparable to $n$.",
        "Ignoring the **$\\log p$ factor**: searching over more candidate variables always costs something.",
        "Treating **nearest-neighbor and kernel methods** as local in high dimensions, where all points are far apart.",
      ],
      formulas: [
        "$E\\max_{j\\leq p}X_j\\leq\\sigma\\sqrt{2\\ln p}$ for $\\sigma$-sub-Gaussian $X_j$",
        "lasso: $\\frac1n\\|X(\\hat\\beta-\\beta^*)\\|^2\\leq\\frac{9\\lambda^2s}{\\kappa^2}$ for $\\lambda\\geq2\\|X^\\top\\varepsilon/n\\|_\\infty$; $\\lambda\\asymp\\sigma\\sqrt{\\frac{\\ln p}{n}}$",
        "minimax rate over $s$-sparse vectors: $\\frac{\\sigma^2s\\ln(p/s)}{n}$",
        "Marchenko-Pastur support: $[(1-\\sqrt\\gamma)^2,(1+\\sqrt\\gamma)^2]$, $\\gamma=\\frac pn$",
      ],
      deep: {
        intro: [
          "**Compressed sensing.** A sparse vector can be recovered from far fewer linear measurements than its dimension: about $s\\ln(p/s)$ random measurements suffice, by the restricted isometry property of random matrices, using $\\ell_1$ minimization.",
          "**Inference in high dimensions.** Lasso estimates are biased, so ordinary confidence intervals fail. The **debiased (desparsified) lasso** corrects the bias using an approximate inverse of the sample covariance and gives asymptotically normal estimates of individual coefficients.",
          "**Double descent.** When models with more parameters than observations interpolate the data, test error can fall again after the interpolation threshold $p=n$ (for example for the minimum-norm least squares solution). This challenges the classical bias-variance picture.",
        ],
        key: [
          "**Compressed sensing:** $n\\gtrsim s\\ln(p/s)$ measurements suffice.",
          "**Debiased lasso:** removes shrinkage bias to allow inference.",
          "**Double descent:** test error can decrease again beyond $p=n$.",
        ],
        example: [
          "**Measurements.** To recover an $s=10$ sparse signal of dimension $p=10{,}000$ one needs on the order of $10\\ln1000\\approx69$ measurements (times a constant), not $10{,}000$.",
          "**Debiasing.** A lasso coefficient shrunk from $2$ to $1.5$ is corrected by adding back a term from the residuals times the approximate inverse covariance.",
          "**Interpolation.** The minimum-norm interpolating solution of $X\\beta=y$ is $X^\\top(XX^\\top)^{-1}y$.",
        ],
        mistakes: [
          "Using ordinary standard errors on lasso coefficients.",
          "Assuming more parameters than data points always means overfitting disaster (interpolation can be benign in special settings).",
          "Applying compressed sensing guarantees when the design is not random or incoherent.",
        ],
        formulas: [
          "measurements: $n\\gtrsim s\\ln(p/s)$",
          "minimum-norm interpolator: $\\hat\\beta=X^\\top(XX^\\top)^{-1}y$",
          "debiased lasso: $\\hat\\beta+\\frac1n\\hat\\Theta X^\\top(y-X\\hat\\beta)$",
        ],
      },
      quiz: [
        mc("Basics", "In a high-dimensional problem", "the number of variables is comparable to or larger than the sample size", ["the sample size is infinite", "there is only one variable", "the errors are zero"], "$p\\gtrsim n$."),
        mc("Basics", "A sparse coefficient vector has", "few nonzero entries", ["all entries equal", "no entries", "only negative entries"], "$s\\ll p$."),
        mc("Key ideas", "The expected maximum of $p$ standard normals grows like", "$\\sqrt{2\\ln p}$", ["$p$", "$\\ln p$", "$p^2$"], "Very slowly."),
        mc("Key ideas", "The lasso prediction error under sparsity is of order", "$\\frac{\\sigma^2s\\ln p}{n}$", ["$\\frac{\\sigma^2p}{n}$", "$\\sigma^2$", "$\\frac{1}{n^2}$"], "The $\\ln p$ is the price of not knowing the support."),
        mc("Worked examples", "With $n=50$ and $p=1000$ noise predictors the largest sample correlation is typically about", "$.5$", ["$0$", "$.05$", "$.99$"], "About $3.4/\\sqrt{50}=.49$; the bound is $\\sqrt{2\\ln p/n}=.53$."),
        mc("Worked examples", "A sub-cube with $1\\%$ of uniform data in $p=100$ has edge about", "$.955$", ["$.01$", "$.5$", "$.1$"], "$.01^{1/100}$."),
        mc("Worked examples", "Regressing noise on $50$ predictors with $n=101$ gives expected $R^2$", "$.50$", ["$0$", "$.01$", "$1$"], "$p/(n-1)$.", true),
        mc("Theory and proofs", "The bound $E\\max X_j\\leq\\sigma\\sqrt{2\\ln p}$ is proved by", "an exponential moment (Chernoff) argument and a union over $p$ terms", ["the central limit theorem", "Bayes' theorem", "least squares"], "Bound $Ee^{\\lambda\\max}$ by the sum."),
        mc("Theory and proofs", "The lasso error vector lies in a cone because", "$\\lambda\\geq2\\|X^\\top\\varepsilon/n\\|_\\infty$ and the $\\ell_1$ penalty favors the true support", ["$X$ is orthogonal", "$p<n$", "$\\varepsilon=0$"], "Gives $\\|\\Delta_{S^c}\\|_1\\leq3\\|\\Delta_S\\|_1$."),
        mc("Theory and proofs", "When $p>n$, ordinary least squares", "can interpolate any response, including pure noise", ["is uniquely defined", "has zero variance", "equals the lasso"], "$\\text{rank}(X)\\leq n<p$.", true),
        mc("Common mistakes", "A $p$-value for the best of $1000$ predictors", "is invalid without accounting for the search", ["is exact", "is too large", "is always $.05$"], "Selection inflates significance."),
        mc("Common mistakes", "Classical fixed-$p$ asymptotics when $p\\approx n$", "can be badly wrong", ["are always correct", "are conservative", "are exact"], "Use non-asymptotic or high-dimensional theory."),
        mc("Common mistakes", "In high dimensions nearest neighbors are", "far away, so 'local' methods are not local", ["always very close", "identical", "irrelevant to distance"], "Distances concentrate.", true),
        mc("Quick reference", "The Marchenko-Pastur law describes", "the spread of sample covariance eigenvalues when $p/n$ is not small", ["the distribution of $t$ statistics", "the lasso path", "the maximum of normals"], "Support $[(1-\\sqrt\\gamma)^2,(1+\\sqrt\\gamma)^2]$."),
        mc("Quick reference", "Compressed sensing needs about this many measurements:", "$s\\ln(p/s)$", ["$p$", "$p^2$", "$1$"], "For $s$-sparse signals."),
      ],
    },
    {
      id: "statistical-learning-theory-vc-dimension-rademacher",
      subject: "Statistics",
      stage: "Research",
      title: "Statistical Learning Theory: Generalization, VC Dimension and Rademacher Complexity",
      review: RESEARCH_NOTE,
      keywords: ["generalization bound for empirical risk minimization", "vc dimension and shattering", "rademacher complexity of a function class", "uniform convergence over a hypothesis class", "sauer shelah growth function lemma", "finite hypothesis class bound with hoeffding and union", "margin bound for norm bounded linear classifiers", "symmetrization with a ghost sample", "excess risk of empirical risk minimizer", "structural risk minimization and capacity control"],
      intro: [
        "**Statistical learning theory** asks: when does a rule learned from a finite sample perform well on new data? Given a class $\\mathcal H$ of candidate predictors and a loss, the **true risk** is $R(h)=E[\\ell(h(X),Y)]$ and the **empirical risk** is $\\hat R_n(h)=\\frac1n\\sum_i\\ell(h(X_i),Y_i)$. **Empirical risk minimization** (ERM) picks the $h$ with the smallest $\\hat R_n$.",
        "ERM can fail by **overfitting**: the empirical risk of a rich enough class is zero while the true risk is large. The theory gives conditions on the **capacity** (complexity) of $\\mathcal H$ under which $\\hat R_n(h)$ is uniformly close to $R(h)$ for all $h\\in\\mathcal H$ simultaneously (**uniform convergence**), so ERM generalizes.",
        "Capacity is measured by the **VC dimension** (a combinatorial measure for classification) or by the **Rademacher complexity** (a measure of how well the class can fit random noise). Bounds depend on the capacity relative to the sample size, not on the number of parameters directly.",
      ],
      key: [
        "**Generalization gap:** $R(h)-\\hat R_n(h)$; uniform convergence bounds $\\sup_{h\\in\\mathcal H}|R(h)-\\hat R_n(h)|$.",
        "**Finite class:** with probability $\\geq1-\\delta$, $\\sup_h|R(h)-\\hat R_n(h)|\\leq\\sqrt{\\frac{\\ln|\\mathcal H|+\\ln(2/\\delta)}{2n}}$.",
        "**ERM excess risk:** $R(\\hat h)-R(h^*)\\leq2\\sup_h|R(h)-\\hat R_n(h)|$.",
        "**Rademacher complexity:** $\\mathfrak R_n(\\mathcal H)=E\\sup_h\\frac1n\\sum_i\\sigma_i\\ell(h(x_i),y_i)$ with random signs $\\sigma_i$; $R(h)\\leq\\hat R_n(h)+2\\mathfrak R_n+\\sqrt{\\frac{\\ln(1/\\delta)}{2n}}$ for losses in $[0,1]$.",
        "**VC dimension:** the largest $d$ such that some $d$ points can be **shattered** (labeled in all $2^d$ ways); the number of labelings of $n$ points is at most $(en/d)^d$ (Sauer-Shelah).",
      ],
      theory: [
        "**Why capacity matters.** With a finite class, the chance that some bad hypothesis looks good grows with $|\\mathcal H|$; the union bound costs $\\ln|\\mathcal H|$. For infinite classes, the effective number of distinct behaviors on $n$ points (the growth function) replaces $|\\mathcal H|$, and the VC dimension controls its growth.",
        "**Data-dependent complexity.** Rademacher complexity can be computed from the sample, can account for norm constraints (a margin), and gives tighter bounds than VC for many practical classes such as support vector machines and neural networks with weight norm constraints.",
        "**Bias-complexity trade-off.** A richer $\\mathcal H$ lowers the best achievable risk $\\min_{h\\in\\mathcal H}R(h)$ (approximation error) but raises the generalization gap (estimation error). **Structural risk minimization** chooses the class size, by penalizing complexity, to balance them.",
        "**Limits.** Worst-case (distribution-free) bounds are often loose for modern overparametrized models, which interpolate the training data yet generalize. Explaining this needs distribution- or algorithm-dependent analysis (stability, implicit regularization, PAC-Bayes).",
      ],
      proofs: [
        "**The finite-class bound.** For fixed $h$, $\\ell\\in[0,1]$ and Hoeffding's inequality give $P(|R(h)-\\hat R_n(h)|>t)\\leq2e^{-2nt^2}$. A union bound over $\\mathcal H$ gives $P(\\sup_h|\\cdot|>t)\\leq2|\\mathcal H|e^{-2nt^2}$. Setting this equal to $\\delta$ and solving, $t=\\sqrt{\\frac{\\ln|\\mathcal H|+\\ln(2/\\delta)}{2n}}$.",
        "**Excess risk of ERM.** Let $h^*$ minimize $R$ over $\\mathcal H$ and $\\hat h$ minimize $\\hat R_n$. Then $R(\\hat h)-R(h^*)=[R(\\hat h)-\\hat R_n(\\hat h)]+[\\hat R_n(\\hat h)-\\hat R_n(h^*)]+[\\hat R_n(h^*)-R(h^*)]$. The middle term is $\\leq0$ by definition of $\\hat h$, and each outer term is at most $\\sup_h|R-\\hat R_n|$. So the excess risk is at most $2\\sup_h|R(h)-\\hat R_n(h)|$.",
        "**Massart's finite-class lemma.** Let $A\\subset\\mathbb R^n$ be finite with $\\|a\\|_2\\leq r$ for all $a\\in A$, and $\\sigma_i$ be independent random signs. For $\\lambda>0$, $e^{\\lambda E\\max_{a}\\sum\\sigma_ia_i}\\leq\\sum_{a}\\prod_iE e^{\\lambda\\sigma_ia_i}=\\sum_a\\prod_i\\cosh(\\lambda a_i)\\leq|A|e^{\\lambda^2r^2/2}$. Hence $E\\max\\sum\\sigma_ia_i\\leq\\frac{\\ln|A|}{\\lambda}+\\frac{\\lambda r^2}{2}$, and $\\lambda=\\frac{\\sqrt{2\\ln|A|}}{r}$ gives $r\\sqrt{2\\ln|A|}$. For $0$-$1$ vectors $r\\leq\\sqrt n$, so $\\mathfrak R_n\\leq\\sqrt{\\frac{2\\ln|A|}{n}}$.",
        "**Symmetrization.** Let $S'$ be an independent ghost sample, so $R(h)=E'[\\hat R_{S'}(h)]$. Then $E\\sup_h(R(h)-\\hat R_S(h))\\leq E\\sup_h(\\hat R_{S'}(h)-\\hat R_S(h))=E\\sup_h\\frac1n\\sum_i(\\ell_i'-\\ell_i)$. Since $\\ell_i'-\\ell_i$ is symmetric about $0$, inserting random signs $\\sigma_i$ changes nothing, and splitting the sum, this is at most $2\\mathfrak R_n(\\mathcal H)$. Concentration (McDiarmid's bounded-differences inequality) then converts the expectation into a high-probability statement, giving the $\\sqrt{\\frac{\\ln(1/\\delta)}{2n}}$ term.",
        "**VC dimension of intervals.** Intervals $[a,b]$ on the line can shatter $2$ points (the four labelings $++,+-,-+,--$ are achievable) but not $3$: for points $x_1<x_2<x_3$ the labeling $(+,-,+)$ would need an interval containing $x_1$ and $x_3$ but not $x_2$, which lies between them. So $\\text{VC}=2$. By contrast, half-planes in $\\mathbb R^2$ have VC dimension $3$, since no $4$ points can be shattered (the XOR labeling fails for the points in convex position, and for a point inside the triangle).",
        "**Margin bound for linear classes.** For $\\mathcal F=\\{x\\mapsto\\langle w,x\\rangle:\\|w\\|_2\\leq B\\}$ and $\\|x_i\\|\\leq R$: $\\mathfrak R_n(\\mathcal F)=\\frac1nE\\sup_{\\|w\\|\\leq B}\\left\\langle w,\\sum\\sigma_ix_i\\right\\rangle=\\frac Bn E\\left\\|\\sum\\sigma_ix_i\\right\\|\\leq\\frac Bn\\sqrt{E\\left\\|\\sum\\sigma_ix_i\\right\\|^2}=\\frac Bn\\sqrt{\\sum\\|x_i\\|^2}\\leq\\frac{BR}{\\sqrt n}$ by Cauchy-Schwarz, Jensen and independence of the signs. The bound does not depend on the dimension $p$ at all.",
      ],
      example: [
        "**Finite class.** A class of $|\\mathcal H|=10^6$ hypotheses, $n=1000$ and $\\delta=.05$: the uniform deviation is at most $\\sqrt{\\frac{\\ln10^6+\\ln40}{2000}}=\\sqrt{.00875}=.094$. With $n=10{,}000$ it is $.030$. To bring it down to $.05$ you need $n=\\frac{\\ln10^6+\\ln40}{2(.05)^2}=3501$ examples.",
        "**Growth function.** Half-planes in $\\mathbb R^2$ have $\\text{VC}=3$. On $n=100$ points they can produce at most $\\left(\\frac{100e}{3}\\right)^3\\approx7.4\\times10^5$ labelings, tiny compared with the $2^{100}\\approx1.3\\times10^{30}$ possible, which is why learning is possible.",
        "**Dimension-free margin bound.** With $\\|w\\|\\leq B=1$, inputs with $\\|x\\|\\leq R=1$ and $n=10{,}000$: $\\mathfrak R_n\\leq\\frac{1}{\\sqrt{10{,}000}}=.01$. A margin-type bound then gives $R(h)\\leq\\hat R_n(h)+2(.01)+\\sqrt{\\frac{\\ln20}{20{,}000}}=\\hat R_n(h)+.032$, however many features there are.",
        "**Failure of ERM.** If $\\mathcal H$ contains a hypothesis that memorizes every training label (for example a lookup table), then $\\hat R_n=0$ for ERM whatever the data are. The class has infinite VC dimension, so uniform convergence fails.",
        "**Shattering.** Three points in general position in $\\mathbb R^2$ can be shattered by half-planes (all $8$ labelings); four points in a square cannot ($(+,-,+,-)$ on the corners is not linearly separable).",
      ],
      mistakes: [
        "Reading a **VC bound as a prediction** of the actual test error: worst-case bounds are usually far from the truth.",
        "Counting **parameters** instead of capacity: a one-parameter family such as $\\text{sign}(\\sin(\\omega x))$ has infinite VC dimension.",
        "Applying a bound to a **hypothesis chosen using the test data** (the bound needs the sample to be independent of the class).",
        "Forgetting the **confidence term**: a bound holds with probability at least $1-\\delta$, not always.",
        "Assuming **small training error** implies small test error without checking capacity.",
      ],
      formulas: [
        "finite class: $\\sup_h|R-\\hat R_n|\\leq\\sqrt{\\frac{\\ln|\\mathcal H|+\\ln(2/\\delta)}{2n}}$",
        "$R(\\hat h)-R(h^*)\\leq2\\sup_h|R-\\hat R_n|$; $R(h)\\leq\\hat R_n(h)+2\\mathfrak R_n+\\sqrt{\\frac{\\ln(1/\\delta)}{2n}}$",
        "Massart: $\\mathfrak R_n\\leq\\sqrt{\\frac{2\\ln|A|}{n}}$; Sauer-Shelah: $\\Pi_{\\mathcal H}(n)\\leq\\left(\\frac{en}{d}\\right)^d$",
        "linear class with $\\|w\\|\\leq B$, $\\|x\\|\\leq R$: $\\mathfrak R_n\\leq\\frac{BR}{\\sqrt n}$",
      ],
      deep: {
        intro: [
          "**PAC-Bayes bounds.** For a distribution $Q$ over hypotheses and a prior $P$ fixed before seeing the data, with high probability $E_{h\\sim Q}R(h)\\leq E_{h\\sim Q}\\hat R_n(h)+\\sqrt{\\frac{\\text{KL}(Q\\|P)+\\ln(2\\sqrt n/\\delta)}{2n}}$. The complexity is the divergence of the learned distribution from the prior, which can be small for flat solutions.",
          "**Stability.** An algorithm is **uniformly stable** if changing one training example changes its loss on any point by at most $\\beta_n$; then the expected generalization gap is at most $\\beta_n$. Regularized ERM with strongly convex loss is stable with $\\beta_n\\propto\\frac{1}{\\lambda n}$.",
          "**No free lunch.** Without restricting the class, no learner can succeed on all distributions: for any algorithm and any $n$ there is a distribution on which it fails. Learning always rests on an inductive bias.",
        ],
        key: [
          "**PAC-Bayes:** complexity is $\\text{KL}(Q\\|P)$.",
          "**Stability:** small sensitivity to one example implies generalization.",
          "**No free lunch:** some assumption on the class is necessary.",
        ],
        example: [
          "**PAC-Bayes.** With $\\text{KL}=10$, $n=10{,}000$ and $\\delta=.05$ the slack is $\\sqrt{\\frac{10+\\ln(2\\cdot100/.05)}{20{,}000}}=\\sqrt{\\frac{18.3}{20{,}000}}=.030$.",
          "**Stability.** A ridge penalty $\\lambda=.1$ with $n=1000$ gives stability of order $\\frac{1}{.1\\cdot1000}=.01$ (times a constant).",
          "**No free lunch.** On $2n$ equally likely points with random labels, any learner that sees $n$ of them is wrong half the time on the rest.",
        ],
        mistakes: [
          "Choosing the PAC-Bayes prior after looking at the training data.",
          "Taking stability bounds literally for algorithms that are not stable (unregularized interpolation).",
          "Reading no-free-lunch as 'learning is impossible' rather than 'assumptions are necessary'.",
        ],
        formulas: [
          "PAC-Bayes: $\\text{KL}(Q\\|P)$ plus $\\ln\\frac{2\\sqrt n}{\\delta}$ over $2n$, all under a square root",
          "uniform stability $\\beta_n$ implies $E[R-\\hat R_n]\\leq\\beta_n$",
          "ridge stability: $\\beta_n\\propto\\frac{1}{\\lambda n}$",
        ],
      },
      quiz: [
        mc("Basics", "Empirical risk minimization chooses the hypothesis with the smallest", "average loss on the training sample", ["true risk", "parameter count", "prior"], "$\\hat R_n$."),
        mc("Basics", "Uniform convergence means that", "$\\hat R_n(h)\\approx R(h)$ for all $h\\in\\mathcal H$ simultaneously", ["$h$ is unique", "$n=\\infty$", "the loss is zero"], "So ERM generalizes."),
        mc("Key ideas", "For a finite class the deviation grows with $|\\mathcal H|$ like", "$\\sqrt{\\ln|\\mathcal H|/n}$", ["$|\\mathcal H|$", "$|\\mathcal H|^2$", "$1/n$ only"], "Union bound."),
        mc("Key ideas", "The VC dimension of a class is the largest number of points it can", "shatter", ["classify correctly", "memorize in order", "average"], "Realize all $2^d$ labelings."),
        mc("Worked examples", "For $|\\mathcal H|=10^6$, $n=1000$, $\\delta=.05$ the deviation is about", "$.094$", ["$.5$", "$.001$", "$.3$"], "$\\sqrt{(13.8+3.7)/2000}$."),
        mc("Worked examples", "Half-planes in $\\mathbb R^2$ have VC dimension", "$3$", ["$2$", "$4$", "infinite"], "Four points in convex position cannot be shattered."),
        mc("Worked examples", "A norm-bounded linear class has Rademacher complexity at most", "$BR/\\sqrt n$", ["$BRp$", "$\\ln n$", "$p/n$"], "Independent of the dimension $p$.", true),
        mc("Theory and proofs", "The excess risk of ERM is at most", "twice the uniform deviation", ["the uniform deviation divided by $2$", "$|\\mathcal H|$", "$0$"], "Three-term decomposition; the middle term is $\\leq0$."),
        mc("Theory and proofs", "Symmetrization introduces", "a ghost sample and random signs", ["a prior", "a penalty", "a margin"], "To bound the sup by $2\\mathfrak R_n$."),
        mc("Theory and proofs", "Intervals on the line can shatter at most this many points:", "$2$", ["$1$", "$3$", "infinitely many"], "The labeling $(+,-,+)$ is impossible for $3$.", true),
        mc("Common mistakes", "The number of parameters", "is not the same as capacity", ["is always the VC dimension", "is irrelevant to all classes", "equals the margin"], "$\\text{sign}(\\sin\\omega x)$ has one parameter and infinite VC."),
        mc("Common mistakes", "A generalization bound that holds 'with probability $1-\\delta$'", "can fail on a fraction $\\delta$ of samples", ["never fails", "is exact", "applies to the test set only"], "It is a probabilistic statement.", true),
        mc("Common mistakes", "Worst-case VC bounds for modern large models are often", "very loose", ["tight", "exact", "negative"], "They ignore the algorithm and the data distribution."),
        mc("Quick reference", "The Sauer-Shelah lemma bounds", "the number of labelings of $n$ points by $(en/d)^d$", ["the margin", "the prior", "the risk of ERM"], "For VC dimension $d$."),
        mc("Quick reference", "Structural risk minimization", "penalizes complexity to balance approximation and estimation error", ["maximizes the training error", "ignores capacity", "uses no data"], "Choose the class size from the data."),
      ],
    },
    {
      id: "selective-inference-post-selection-winners-curse",
      subject: "Statistics",
      stage: "Research",
      title: "Selective Inference: Valid Statistics After Choosing What to Test",
      review: RESEARCH_NOTE,
      keywords: ["selective inference after data driven selection", "winner's curse bias of selected estimates", "conditional inference on the selection event truncated normal", "data splitting for valid post selection inference", "false coverage rate for selected parameters", "naive confidence interval after selection fails", "selective p value uniform given selection", "valid inference after model selection", "simultaneous inference over all possible submodels", "inference for the largest of many estimates"],
      intro: [
        "Classical inference assumes the question is chosen **before** looking at the data. In practice analysts look first: they test the predictor with the largest effect, report the model that fit best, or the genes that came out significant. A confidence interval or $p$-value computed as if the selection had not happened is **wrong**, because the selected results are exactly those that were unusually extreme.",
        "**Selective inference** (or post-selection inference) is the theory of making valid statements after data-driven selection. The main strategies are to **split** the data (select on one part, infer on another), to **condition** on the selection event, or to **adjust** to be valid over everything that could have been selected.",
        "The same phenomenon appears as the **winner's curse** (the best-performing option in a set of noisy estimates is biased upward) and as the **multiplicity** problem, but selective inference makes the guarantee precise and often allows correct inference with much less loss of power than a blanket correction.",
      ],
      key: [
        "**The problem:** if $\\hat\\theta_i$ is selected because it is large, $E[\\hat\\theta_i\\mid\\text{selected}]>\\theta_i$, and a nominal $95\\%$ interval covers less than $95\\%$ of the time.",
        "**Data splitting:** select on a first part and compute estimates and intervals on an independent second part; valid, but uses only part of the data for inference.",
        "**Conditional (selective) inference:** report $p$-values and intervals computed from the distribution of the statistic **given** that it was selected, such as a truncated normal; these are uniform given selection.",
        "**False coverage rate (FCR):** if $R$ of $m$ parameters are selected, intervals at level $1-\\frac{qR}{m}$ keep the expected fraction of non-covering selected intervals at most $q$ (Benjamini and Yekutieli).",
        "**Simultaneous inference:** intervals valid for every parameter one might have selected (for example all submodels), at the cost of wider intervals.",
      ],
      theory: [
        "**Why selection biases.** The selected estimate is the maximum of noisy values; noise that pushed it up helps it get selected. The selected set is therefore enriched for positive noise, and this does not vanish as the number of candidates grows.",
        "**Conditioning.** Inference is valid if we compute the probability of an event under the distribution of the data **conditional on the selection event**. If the selection event is a set of linear inequalities (as for the lasso with a fixed $\\lambda$ or forward stepwise selection), the conditional distribution of a linear contrast is a **truncated normal**, giving exact $p$-values and intervals.",
        "**Cost of the options.** Splitting is simple and assumption-free, but a random split loses efficiency and changes the selected model from run to run. Conditioning uses all the data but depends on the exact selection procedure being known. Simultaneous methods (such as PoSI) are valid for any selection but conservative when selection is limited.",
        "**Related ideas.** Controlling the false discovery rate addresses which hypotheses to reject, not the validity of estimates for the ones you chose. Knockoff filters control the FDR for variable selection without $p$-values, and replication on new data is the simplest remedy of all.",
      ],
      proofs: [
        "**Selection makes false positives likely.** If $m$ independent null statistics are each tested at level $.05$, the chance that **at least one** is significant is $1-(.95)^m$. For $m=20$ this is $.64$; for $m=100$ it is $.994$. Reporting only the significant one hides the $m-1$ others.",
        "**The naive interval fails for the winner.** Let $Y_i\\sim N(0,1)$ independently for $i=1,\\dots,100$, all with true mean $\\theta_i=0$, and report the naive interval $Y_{i^*}\\pm1.96$ for the index $i^*$ with the largest $|Y_i|$. It covers the truth $0$ only if $|Y_{i^*}|<1.96$, that is only if **all** $|Y_i|<1.96$, which has probability $(.95)^{100}=.006$. The actual coverage is $0.6\\%$, not $95\\%$.",
        "**Conditioning gives uniform $p$-values.** Suppose $Y\\sim N(0,1)$ under the null and we test only when $Y>c$. Let $S(y)=1-\\Phi(y)$. Given $Y>c$, $P(Y>y\\mid Y>c)=\\frac{S(y)}{S(c)}$ for $y\\geq c$, so the **selective $p$-value** is $p=\\frac{S(Y)}{S(c)}$. This is the survival function of the conditional distribution evaluated at $Y$, so by the probability integral transform it is uniform on $(0,1)$ **given selection**: $P(p\\leq\\alpha\\mid Y>c)=\\alpha$.",
        "**Data splitting is valid.** If selection uses only $D_1$ and the inference uses an independent $D_2$, then conditional on $D_1$ (and hence on the selected model $\\hat M$), $D_2$ is still a fresh sample and the classical interval for the parameters of $\\hat M$ has exact coverage. Since this holds for each possible $\\hat M$, it holds unconditionally.",
        "**Bayesian shrinkage view.** If $\\theta\\sim N(0,\\tau^2)$ and $Y\\mid\\theta\\sim N(\\theta,\\sigma^2)$ then $E[\\theta\\mid Y]=\\frac{\\tau^2}{\\tau^2+\\sigma^2}Y$. So the best estimate for an extreme observed $Y$ is **less** extreme than $Y$; for $\\tau=\\sigma=1$, $Y=3$ gives $E[\\theta\\mid Y]=1.5$. The winner's curse is the gap between $Y$ and this shrunken value.",
        "**Simultaneous coverage by Bonferroni.** If the selected model $\\hat M$ is one of $K$ possible models, and for each model an interval for each of its parameters is built at level $1-\\frac{\\alpha}{K\\,d}$ (with $d$ parameters per model), then the probability that **any** interval for **any** model fails to cover is at most $\\alpha$ by the union bound. Intervals are then valid for whichever model is selected, at the cost of a larger critical value.",
      ],
      example: [
        "**Many tests.** Testing $20$ true-null hypotheses at $.05$, the chance of at least one 'discovery' is $1-.95^{20}=.64$.",
        "**The winner.** Among $100$ true-null estimates, the naive $95\\%$ interval for the largest has coverage of only $(.95)^{100}=.6\\%$.",
        "**Selective $p$-value.** An estimate $Y=2.5$ is reported only because it exceeded $c=1.96$. The naive one-sided $p$-value is $1-\\Phi(2.5)=.0062$. The selective $p$-value is $\\frac{1-\\Phi(2.5)}{1-\\Phi(1.96)}=\\frac{.0062}{.0250}=.25$: not significant at all.",
        "**FCR.** If $10$ of $m=100$ parameters are selected and we want $q=.05$, use intervals at level $1-\\frac{.05(10)}{100}=.995$, with critical value $z=2.81$ instead of $1.96$.",
        "**Shrinkage.** With a standard normal prior on effects and noise standard deviation $1$, an observed $Y=3$ is shrunk to $E[\\theta\\mid Y]=1.5$: half of the apparent effect is selection and noise.",
      ],
      mistakes: [
        "Using **ordinary $p$-values and intervals** for variables chosen by stepwise or lasso procedures.",
        "Reporting only the **'best' result** from many analyses without saying how many were tried (the garden of forking paths).",
        "Treating a **replicated** effect from the same data as independent confirmation.",
        "Choosing the **model after seeing the test set** and then calling the test error unbiased.",
        "Correcting for **multiplicity** but still reporting a biased point estimate for the winners.",
      ],
      formulas: [
        "at least one false positive: $1-(1-\\alpha)^m$",
        "selective $p$-value: $\\frac{S(Y)}{S(c)}$ with $S(y)=1-\\Phi(y)$",
        "FCR: level $1-\\frac{qR}{m}$ for $R$ selected of $m$",
        "shrinkage: $E[\\theta\\mid Y]=\\frac{\\tau^2}{\\tau^2+\\sigma^2}Y$",
      ],
      deep: {
        intro: [
          "**Polyhedral lemma.** If the selection event is $\\{Ay\\leq b\\}$ and the target is the linear contrast $\\eta^\\top y$, then conditional on the part of $y$ orthogonal to $\\eta$, the contrast follows a normal truncated to an interval $[\\mathcal V^-,\\mathcal V^+]$ that can be computed. This gives exact selective tests for the lasso, forward stepwise and least angle regression.",
          "**Data carving and randomization.** Split the information rather than the sample: add noise to the selection step, so that the selection uses a randomized version of the data, and use the rest of the information for inference. This interpolates between full conditioning and data splitting and keeps power.",
          "**Online and adaptive testing.** In streams of experiments, false discovery rate can be controlled online (alpha-investing and similar methods) by spending a budget of error probability as hypotheses arrive.",
        ],
        key: [
          "**Polyhedral lemma:** truncated normal given linear selection events.",
          "**Randomization:** a middle path between splitting and conditioning.",
          "**Online FDR:** control error over a stream of tests.",
        ],
        example: [
          "**Truncated normal.** If $Y\\sim N(\\theta,1)$ is reported when $Y>1.96$ and $Y=2.5$, the conditional interval for $\\theta$ is much wider than $2.5\\pm1.96$ and extends far below $0.5$.",
          "**Randomization.** Adding $N(0,\\omega^2)$ noise before the selection gives a selection that depends on the data only through a noisy version; the rest of the information is used for inference.",
          "**Alpha-investing.** Start with a wealth of $.05$; each rejection earns wealth and each test spends some.",
        ],
        mistakes: [
          "Applying the polyhedral formulas when the selection procedure used a data-dependent tuning parameter (such as cross-validation) that is not in the conditioning.",
          "Assuming conditional intervals are always short (they can be extremely wide when the selected statistic is just over the threshold).",
          "Ignoring that online methods need the order of tests to be fixed in advance.",
        ],
        formulas: [
          "polyhedral: $\\eta^\\top Y\\mid\\{AY\\leq b\\}\\sim\\text{truncated }N$ on $[\\mathcal V^-,\\mathcal V^+]$",
          "randomized selection: $Y+\\omega$ with $\\omega\\sim N(0,\\Omega)$",
          "alpha-investing: wealth updates after each test",
        ],
      },
      quiz: [
        mc("Basics", "The winner's curse refers to", "the upward bias of the best-looking estimate among many noisy ones", ["a mistake in arithmetic", "a large sample", "a rare disease"], "Selection favors positive noise."),
        mc("Basics", "Selective inference gives valid statements", "after data-driven selection", ["only before looking at data", "only for randomized trials", "only for $n>1000$"], "It accounts for the choice made."),
        mc("Key ideas", "Data splitting is valid because the inference sample is", "independent of the selection", ["larger", "smaller", "the same"], "The selection used $D_1$ only."),
        mc("Key ideas", "A selective $p$-value is computed from the distribution of the statistic", "given the selection event", ["ignoring the selection", "under the alternative", "from the prior"], "A truncated distribution."),
        mc("Worked examples", "The chance that at least one of $20$ true nulls is significant at $.05$ is", "$.64$", ["$.05$", "$1$", "$.95$"], "$1-.95^{20}$."),
        mc("Worked examples", "The naive interval for the winner of $100$ null estimates covers the truth with probability about", "$.6\\%$", ["$95\\%$", "$50\\%$", "$99\\%$"], "$(.95)^{100}$."),
        mc("Worked examples", "For $Y=2.5$ selected at threshold $1.96$ the selective $p$-value is about", "$.25$", ["$.006$", "$.05$", "$.5$"], "$.0062/.0250$.", true),
        mc("Theory and proofs", "Given selection, the selective $p$-value is uniform because of", "the probability integral transform", ["the central limit theorem", "Bayes' theorem", "least squares"], "Survival function of the conditional law."),
        mc("Theory and proofs", "The Bayes estimate for an extreme observed value is", "shrunk toward the prior mean", ["larger than the observation", "equal to it", "zero always"], "$E[\\theta\\mid Y]=\\frac{\\tau^2}{\\tau^2+\\sigma^2}Y$."),
        mc("Theory and proofs", "Simultaneous Bonferroni intervals are wider because", "they must cover every parameter that could have been selected", ["$n$ is smaller", "the variance is larger", "they use a prior"], "Union bound over all possibilities.", true),
        mc("Common mistakes", "Ordinary $p$-values for variables chosen by the lasso are", "invalid", ["exact", "always conservative", "too large"], "They ignore the selection."),
        mc("Common mistakes", "Reporting only the best of many analyses", "hides the multiplicity", ["is good practice", "is required", "gives unbiased estimates"], "State how many were tried."),
        mc("Common mistakes", "Correcting for multiplicity does not remove", "the upward bias of the selected point estimates", ["all errors", "the sample size", "the variance"], "Shrinkage or conditioning is needed.", true),
        mc("Quick reference", "FCR control for $R$ selected of $m$ uses level", "$1-qR/m$", ["$1-q$", "$1-q/R$", "$q$"], "Benjamini and Yekutieli."),
        mc("Quick reference", "The polyhedral lemma gives", "a truncated normal for a contrast given linear selection events", ["a $t$ distribution", "a uniform prior", "the lasso path"], "Used for lasso and stepwise selection."),
      ],
    },
    {
      id: "conformal-prediction-distribution-free-intervals",
      subject: "Statistics",
      stage: "Research",
      title: "Conformal Prediction: Distribution-Free Prediction Intervals",
      review: RESEARCH_NOTE,
      keywords: ["conformal prediction with finite sample coverage guarantee", "split conformal calibration scores quantile", "exchangeability gives marginal coverage", "distribution free prediction intervals for any model", "rank of the test score among calibration scores", "marginal versus conditional coverage", "conformalized quantile regression", "coverage varies as a beta distribution", "nonconformity score and prediction set", "full conformal and jackknife plus"],
      intro: [
        "Most machine-learning models give a **point prediction** with no honest statement of uncertainty. **Conformal prediction** wraps any predictor and returns a **prediction set** that contains the true label with probability at least $1-\\alpha$ (for example $90\\%$), **in finite samples**, with no assumption on the data distribution or on the model, other than that the data are **exchangeable**.",
        "The simplest version, **split conformal prediction**, holds out a **calibration** set. It computes a **nonconformity score** for each calibration example (for regression, the absolute residual $|y_i-\\hat f(x_i)|$), takes a suitable high quantile $\\hat q$ of those scores, and for a new input reports $\\hat f(x)\\pm\\hat q$.",
        "The guarantee is **marginal**: averaged over the calibration data and the new point. It does not say that coverage holds for every subgroup of inputs. This is the key limitation to keep in mind.",
      ],
      key: [
        "**Scores:** $s_i=|y_i-\\hat f(x_i)|$ on calibration data $i=1,\\dots,n$ ($\\hat f$ trained on separate data).",
        "**Threshold:** $\\hat q$ is the $k$-th smallest score, $k=\\lceil(n+1)(1-\\alpha)\\rceil$ (if $k>n$ the interval is infinite).",
        "**Prediction set:** $C(x)=[\\hat f(x)-\\hat q,\\ \\hat f(x)+\\hat q]$.",
        "**Guarantee:** under exchangeability, $1-\\alpha\\leq P(Y_{n+1}\\in C(X_{n+1}))\\leq1-\\alpha+\\frac{1}{n+1}$.",
        "**Coverage given the calibration set** is random: $\\text{Beta}(k,\\,n+1-k)$.",
      ],
      theory: [
        "**Where the guarantee comes from.** If the calibration scores and the test score are exchangeable (as they are when all data points are iid and $\\hat f$ is fixed), then the test score is equally likely to be any rank among the $n+1$ scores. A threshold at the right rank therefore covers it with exactly the target probability. No model assumption is needed because the argument uses only ranks.",
        "**Quality versus validity.** The coverage is guaranteed even for a terrible model, but a poor model gives wide, useless intervals. Conformal prediction separates **validity** (guaranteed by the calibration) from **efficiency** (interval length, determined by the model and the score).",
        "**Adaptivity.** Absolute residuals give intervals of **constant width**, which over-cover in easy regions and under-cover in hard ones. **Conformalized quantile regression** and scores normalized by an estimate of the local spread produce intervals that adapt to the input while keeping the marginal guarantee.",
        "**Beyond splitting.** **Full conformal** prediction refits the model for each candidate label, using all the data (more efficient, but costly). The **jackknife+** and cross-conformal methods use cross-validation residuals. Under **distribution shift** or time dependence exchangeability fails, and weighted or adaptive versions are needed.",
      ],
      proofs: [
        "**The rank lemma.** Let $S_1,\\dots,S_n,S_{n+1}$ be exchangeable with no ties. Then the rank of $S_{n+1}$ among all $n+1$ values is uniform on $\\{1,\\dots,n+1\\}$, because by symmetry each of the $n+1$ values is equally likely to be the one with a given rank. In particular, with $S_{(k)}$ the $k$-th smallest of the first $n$ scores, $S_{n+1}\\leq S_{(k)}$ exactly when the rank of $S_{n+1}$ is at most $k$, which has probability $\\frac{k}{n+1}$.",
        "**The coverage guarantee.** Take $k=\\lceil(n+1)(1-\\alpha)\\rceil$ and $\\hat q=S_{(k)}$. The new label is covered when $S_{n+1}\\leq\\hat q$, which has probability $\\frac{k}{n+1}\\geq\\frac{(n+1)(1-\\alpha)}{n+1}=1-\\alpha$.",
        "**The upper bound.** Since $k<(n+1)(1-\\alpha)+1$, $\\frac{k}{n+1}<1-\\alpha+\\frac1{n+1}$. So the intervals are not too conservative: with $n=100$ calibration points and $\\alpha=.1$, the coverage is between $.90$ and $.91$ (exactly $\\frac{91}{101}=.901$). (If scores can tie, the upper bound need not hold, but the lower bound still does.)",
        "**Why splitting makes scores exchangeable.** If the model $\\hat f$ is trained on an independent training split, then conditional on the training data the calibration scores $s_i=|y_i-\\hat f(x_i)|$ and the test score are iid, hence exchangeable. The guarantee then holds conditional on the training set, and so unconditionally.",
        "**When a finite interval exists.** The index $k=\\lceil(n+1)(1-\\alpha)\\rceil$ is at most $n$ exactly when $(n+1)(1-\\alpha)\\leq n$, that is $\\alpha(n+1)\\geq1$ or $n\\geq\\frac1\\alpha-1$. So a $95\\%$ interval needs at least $n=19$ calibration points, and a $99\\%$ interval at least $99$. With fewer, the only valid set is the whole line.",
        "**Coverage is marginal, not conditional.** Suppose $X\\in\\{1,10\\}$ with probability $\\frac12$ each, and $Y=X\\varepsilon$ with $\\varepsilon\\sim N(0,1)$, predicted by $\\hat f=0$. The scores $|Y|$ come from a mixture of $|N(0,1)|$ and $|N(0,100)|$, and the $90\\%$ quantile $q$ solves $\\frac12(2\\Phi(q)-1)+\\frac12(2\\Phi(q/10)-1)=.9$, giving $q=12.8$. Coverage at $X=1$ is $2\\Phi(12.8)-1\\approx100\\%$ but at $X=10$ it is only $2\\Phi(1.28)-1=80\\%$. The average is $90\\%$, as promised, but not each group's.",
      ],
      example: [
        "**By hand.** Nine calibration scores are $.3,.1,.8,.5,.2,.9,.4,.6,.7$ and we want $\\alpha=.2$. Sorted: $.1,.2,\\dots,.9$. Then $k=\\lceil10(.8)\\rceil=8$ and $\\hat q=.8$. If $\\hat f(x)=5$, the prediction interval is $[4.2,5.8]$, with coverage exactly $\\frac{8}{10}=.8$.",
        "**Minimum sample size.** For $\\alpha=.1$, a finite interval needs $n\\geq9$: with $n=9$, $k=\\lceil10(.9)\\rceil=9$, the largest score. For $\\alpha=.05$, $n\\geq19$.",
        "**Variability of coverage.** With $n=100$ and $\\alpha=.1$: $k=\\lceil101(.9)\\rceil=91$. For one fixed calibration set the realized coverage is $\\text{Beta}(91,10)$, with mean $\\frac{91}{101}=.901$ and standard deviation $.030$: a single calibration set can give coverage between about $.84$ and $.96$ (two standard deviations).",
        "**Heteroscedastic example.** With noise $1$ for $X=1$ and $10$ for $X=10$, the split conformal half-width is $12.8$. That interval is far too wide for the quiet group ($100\\%$ coverage) and too narrow for the noisy group ($80\\%$).",
        "**Larger calibration sets.** Raising $n$ from $100$ to $1000$ reduces the standard deviation of realized coverage from $.030$ to about $.0095$.",
      ],
      mistakes: [
        "Reading **marginal $90\\%$ coverage** as '$90\\%$ for every kind of input'.",
        "Using the **training residuals** as scores (they are too small, since the model fit them), instead of an independent calibration set.",
        "Applying conformal prediction to **time series or shifted data** without checking exchangeability.",
        "Taking the **$\\lceil n(1-\\alpha)\\rceil$-th** score instead of the $\\lceil(n+1)(1-\\alpha)\\rceil$-th, which slightly under-covers.",
        "Expecting conformal prediction to make a **bad model** useful: it stays valid but the intervals become wide.",
      ],
      formulas: [
        "$k=\\lceil(n+1)(1-\\alpha)\\rceil$; $\\hat q=S_{(k)}$; $C(x)=[\\hat f(x)-\\hat q,\\hat f(x)+\\hat q]$",
        "$1-\\alpha\\leq P(Y\\in C(X))\\leq1-\\alpha+\\frac1{n+1}$",
        "coverage given calibration set $\\sim\\text{Beta}(k,n+1-k)$",
        "finite interval requires $n\\geq\\frac1\\alpha-1$",
      ],
      deep: {
        intro: [
          "**Conformalized quantile regression (CQR).** Fit lower and upper quantile estimates $\\hat q_{\\alpha/2}(x)$ and $\\hat q_{1-\\alpha/2}(x)$, then compute scores $\\max(\\hat q_{\\alpha/2}(x_i)-y_i,\\ y_i-\\hat q_{1-\\alpha/2}(x_i))$ and expand (or shrink) the band by their calibrated quantile. The band keeps the marginal guarantee and adapts its width to $x$.",
          "**Conditional coverage is impossible in general.** For continuous $X$, any procedure with distribution-free finite-sample **conditional** coverage must give intervals of infinite expected length (a result of Vovk, Lei and Wasserman, and Barber and coauthors). So practical methods target approximate conditional coverage, or coverage within groups.",
          "**Shift and dependence.** Under **covariate shift** the calibration scores can be reweighted by the likelihood ratio of the test and training input distributions; for time series, adaptive methods update the threshold online. The guarantees become approximate and depend on how far the data are from exchangeable.",
        ],
        key: [
          "**CQR:** quantile band expanded by a calibrated margin.",
          "**Conditional coverage:** cannot be guaranteed distribution-free.",
          "**Weighted conformal:** reweight for covariate shift.",
        ],
        example: [
          "**CQR.** If the quantile band misses $y$ by $.3$ for a calibration point, its score is $+.3$; if $y$ lies $.2$ inside the band, the score is $-.2$.",
          "**Groups.** Computing the threshold separately within each group (Mondrian conformal) gives coverage in each group, at the price of a smaller calibration set per group.",
          "**Shift.** If test inputs from a region are twice as likely as in training, calibration points from that region get double weight.",
        ],
        mistakes: [
          "Claiming conditional coverage from a marginal guarantee.",
          "Using too few points per group in Mondrian conformal.",
          "Applying the unweighted method after a known covariate shift.",
        ],
        formulas: [
          "CQR score: $\\max(\\hat q_{\\alpha/2}(x)-y,\\ y-\\hat q_{1-\\alpha/2}(x))$",
          "Mondrian: separate $\\hat q$ per group",
          "weights $w(x)=\\frac{dP_{\\text{test}}}{dP_{\\text{train}}}(x)$",
        ],
      },
      quiz: [
        mc("Basics", "Conformal prediction returns", "a prediction set with guaranteed coverage", ["a point estimate only", "a $p$-value", "a posterior"], "At least $1-\\alpha$."),
        mc("Basics", "The key assumption is", "exchangeability of the data", ["normality of errors", "a linear model", "large $n$ only"], "No assumption on the distribution or model."),
        mc("Key ideas", "Split conformal scores are computed on", "an independent calibration set", ["the training set", "the test set", "no data"], "Otherwise the residuals are too small."),
        mc("Key ideas", "The threshold is the", "$\\lceil(n+1)(1-\\alpha)\\rceil$-th smallest score", ["median score", "largest score always", "mean score"], "The $+1$ accounts for the test point."),
        mc("Worked examples", "With scores $.1,\\dots,.9$ and $\\alpha=.2$ the threshold is", "$.8$", ["$.9$", "$.6$", "$.5$"], "$k=\\lceil10(.8)\\rceil=8$."),
        mc("Worked examples", "For $n=100$, $\\alpha=.1$ the index $k$ is", "$91$", ["$90$", "$100$", "$10$"], "$\\lceil101\\times.9\\rceil=\\lceil90.9\\rceil$."),
        mc("Worked examples", "In the heteroscedastic example the coverage for $X=10$ is about", "$80\\%$", ["$100\\%$", "$90\\%$", "$50\\%$"], "The constant width is too narrow for the noisy group.", true),
        mc("Theory and proofs", "The rank of the test score among all $n+1$ scores is", "uniform on $\\{1,\\dots,n+1\\}$", ["always $n+1$", "normal", "the smallest"], "By exchangeability."),
        mc("Theory and proofs", "Coverage is at most", "$1-\\alpha+\\frac1{n+1}$ (without ties)", ["$1$ always", "$\\alpha$", "$1-2\\alpha$"], "Since $k<(n+1)(1-\\alpha)+1$."),
        mc("Theory and proofs", "A finite interval at level $1-\\alpha$ requires", "$n\\geq\\frac1\\alpha-1$", ["$n\\geq\\alpha$", "$n\\geq100$ always", "$n=1$"], "So that $k\\leq n$.", true),
        mc("Common mistakes", "Marginal coverage of $90\\%$ does not imply", "$90\\%$ coverage for every subgroup", ["any coverage at all", "valid intervals", "exchangeability"], "It averages over inputs."),
        mc("Common mistakes", "Using training residuals as scores gives intervals that are", "too narrow", ["too wide", "exact", "infinite"], "The model fit those points."),
        mc("Common mistakes", "Conformal prediction applied after a distribution shift", "may lose its guarantee", ["always keeps it", "gets tighter", "becomes exact"], "Exchangeability fails.", true),
        mc("Quick reference", "Realized coverage for one calibration set follows a", "Beta distribution", ["normal distribution with variance $1$", "uniform on $\\{0,1\\}$", "Poisson distribution"], "$\\text{Beta}(k,n+1-k)$."),
        mc("Quick reference", "CQR stands for", "conformalized quantile regression", ["conditional quantile ranking", "calibrated quadratic risk", "central quantile rule"], "It adapts the interval width to $x$."),
      ],
    },
  );

  // ----- Figures -----

  const maxNormals = (() => {
    const c = chart({ x: [0, 6], y: [0, 5.8], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const pts = [[1, 1.539], [2, 2.508], [3, 3.241], [4, 3.852], [6, 4.863]];
    return c.wrap(c.axes({ xlabel: "log₁₀ of the number of variables p", ylabel: "largest of p standard normals", origin: false, xticks: [[0], [1], [2], [3], [4], [5], [6]], yticks: [[1], [2], [3], [4], [5]] }) +
      c.curve((x) => Math.sqrt(2 * Math.LN10 * x), "fg-a", { from: 0.05, to: 6 }) + pts.map(([x, y]) => c.point(x, y, "fg-dot", 5)).join("") +
      c.text(2.1, 4.9, "bound √(2 ln p)", label("fg-ta", "start", 11)) + c.text(2.9, 2.5, "expected maximum (dots)", label("fg-tb", "start", 11)) + c.text(5.9, 4.2, "p = 10⁶: 4.86", label("fg-t", "end", 10)),
      "The expected largest of p independent standard normal variables, plotted against the logarithm of p: about 1.5 for ten, 2.5 for one hundred, 3.2 for one thousand and 4.9 for a million, always below the bound square root of two natural log p, which grows very slowly");
  })();
  const cubeEdge = (() => {
    const c = chart({ x: [0, 100], y: [0, 1.05], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "dimension p", ylabel: "edge of a sub-cube holding 1% of the data", origin: false, xticks: [[0], [20], [40], [60], [80], [100]], yticks: [[0.5], [1]] }) +
      c.curve((p) => Math.pow(0.01, 1 / Math.max(p, 1)), "fg-a", { from: 1, to: 100 }) +
      c.point(10, 0.631, "fg-dot", 5) + c.point(100, 0.955, "fg-dot", 5) +
      c.text(12, 0.55, "p = 10: edge 0.63", label("fg-t", "start", 11)) + c.text(97, 0.88, "p = 100: edge 0.955", label("fg-t", "end", 11)) + c.text(40, 0.2, "a 'local' neighborhood spans almost the whole range", label("fg-tm", "start", 10)),
      "The edge length of a sub-cube that contains one percent of uniformly distributed data rises with the dimension p: 0.1 for p equal to 2, 0.63 for p equal to 10 and 0.955 for p equal to 100, so neighborhoods stop being local");
  })();
  FIGURES["high-dimensional-statistics-sparsity-concentration"] = [
    { section: "Key ideas", caption: "The largest of p noise variables grows only like √(2 ln p): slowly, but it is why searching costs something.", svg: maxNormals },
    { section: "Worked examples", caption: "In high dimensions a neighborhood with 1% of the data covers nearly the whole range of every coordinate.", svg: cubeEdge },
  ];

  const biasComplexity = (() => {
    const c = chart({ x: [0, 10], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "capacity of the hypothesis class (schematic)", ylabel: "risk", origin: false, xticks: [], yticks: [] }) +
      c.curve((x) => 0.85 * Math.exp(-0.45 * x) + 0.05, "fg-b", { from: 0, to: 10 }) + c.curve((x) => 0.85 * Math.exp(-0.45 * x) + 0.05 + 0.008 * x * x, "fg-a", { from: 0, to: 10 }) +
      c.line(4.2, 0, 4.2, 1.0, "fg-ink", true) +
      c.text(9.8, 0.1, "training risk", label("fg-tb", "end", 11)) + c.text(9.8, 1.0, "true risk", label("fg-ta", "end", 11)) + c.text(4.35, 1.02, "best capacity", label("fg-t", "start", 11)) + c.text(9.8, 0.5, "gap grows with capacity", label("fg-tm", "end", 10)),
      "A schematic of risk against the capacity of a hypothesis class: the training risk keeps falling while the true risk first falls then rises, with a dashed line marking the best capacity and the gap between the curves growing as capacity increases");
  })();
  const finiteBound = (() => {
    const c = chart({ x: [500, 10000], y: [0, 0.14], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const t = (n) => Math.sqrt((Math.log(1e6) + Math.log(40)) / (2 * n));
    return c.wrap(c.axes({ xlabel: "sample size n (|H| = 10⁶, δ = 0.05)", ylabel: "uniform deviation bound", origin: false, xticks: [[1000], [3501, "3501"], [5000], [10000]], yticks: [[0.05], [0.1]] }) +
      c.curve(t, "fg-a", { from: 500, to: 10000 }) + c.point(1000, t(1000), "fg-dot", 5) + c.point(3501, 0.05, "fg-dot", 5) + c.point(10000, t(10000), "fg-dot", 5) +
      c.text(1100, 0.1, "n = 1000: 0.094", label("fg-t", "start", 11)) + c.text(3700, 0.062, "n = 3501: 0.05", label("fg-t", "start", 11)) + c.text(9800, 0.045, "n = 10,000: 0.030", label("fg-t", "end", 11)),
      "The finite class uniform deviation bound against the sample size for one million hypotheses: 0.094 at n equal to 1000, 0.05 at n equal to 3501 and 0.030 at n equal to 10000, decreasing like one over the square root of n");
  })();
  FIGURES["statistical-learning-theory-vc-dimension-rademacher"] = [
    { section: "Key ideas", caption: "Richer classes fit the training data better but generalize less well beyond the best capacity.", svg: biasComplexity },
    { section: "Worked examples", caption: "The uniform deviation shrinks like 1/√n.", svg: finiteBound },
  ];

  const forkingPaths = (() => {
    const c = chart({ x: [0, 100], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "number of true-null hypotheses tested, m", ylabel: "P(at least one false positive)", origin: false, xticks: [[0], [20], [40], [60], [80], [100]], yticks: [[0.5], [1]] }) +
      c.curve((m) => 1 - Math.pow(0.95, m), "fg-a", { from: 0, to: 100 }) + c.point(20, 1 - Math.pow(0.95, 20), "fg-dot", 5) +
      c.text(22, 0.6, "m = 20: 0.64", label("fg-t", "start", 11)) + c.text(99, 0.93, "m = 100: 0.994", label("fg-t", "end", 11)) + c.text(99, 0.1, "each test at level 0.05", label("fg-tm", "end", 10)),
      "The probability of at least one false positive rises with the number of true null hypotheses tested at level 0.05: 0.64 for 20 tests and 0.994 for 100 tests");
  })();
  const selectiveP = (() => {
    const c = chart({ x: [1.9, 4], y: [0, 1.05], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const S = (y) => 1 - normalCdf(y);
    return c.wrap(c.axes({ xlabel: "observed value y (reported only if y > 1.96)", ylabel: "p-value", origin: false, xticks: [[2], [2.5], [3], [3.5], [4]], yticks: [[0.05], [0.25], [0.5], [1]] }) +
      c.curve((y) => S(y) / S(1.96), "fg-b", { from: 1.96, to: 4 }) + c.curve((y) => S(y), "fg-a", { from: 1.9, to: 4 }) +
      c.point(2.5, S(2.5) / S(1.96), "fg-dot", 5) + c.point(2.5, S(2.5), "fg-dot", 5) +
      c.text(2.6, 0.31, "selective: 0.25", label("fg-tb", "start", 11)) + c.text(2.6, 0.08, "naive: 0.006", label("fg-ta", "start", 11)) + c.text(3.95, 0.7, "after selection a value of 2.5", label("fg-tm", "end", 10)) + c.text(3.95, 0.63, "is not unusual", label("fg-tm", "end", 10)),
      "P-values as a function of the observed value y when only values above 1.96 are reported: the naive p-value at y equal to 2.5 is 0.006, while the selective p-value that accounts for the selection is 0.25");
  })();
  FIGURES["selective-inference-post-selection-winners-curse"] = [
    { section: "Key ideas", caption: "Searching through many tests makes a false discovery nearly certain.", svg: forkingPaths },
    { section: "Worked examples", caption: "After selection at 1.96, a value of 2.5 has a selective p-value of 0.25, not 0.006.", svg: selectiveP },
  ];

  const calibrationScores = (() => {
    const scores = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
    const c = chart({ x: [0, 10], y: [0, 1.05], pad: { l: 52, r: 16, t: 28, b: 44 } });
    let inner = c.axes({ xlabel: "calibration scores, sorted (n = 9)", ylabel: "score |y − ŷ|", origin: false, xticks: [], yticks: [[0.5], [1]] });
    scores.forEach((s, i) => { inner += c.rect(i + 0.7, 0, i + 1.3, s, i === 7 ? "fg-fill-b" : "fg-fill-a"); });
    inner += c.line(0.3, 0.8, 9.7, 0.8, "fg-b", true) + c.text(0.4, 0.86, "threshold q̂ = 0.8 (8th of 9; α = 0.2)", label("fg-tb", "start", 11)) + c.text(5.5, 0.32, "interval: ŷ ± 0.8", label("fg-t", "middle", 12));
    return c.wrap(inner, "Nine sorted calibration scores from point one to point nine drawn as bars; the eighth, at point eight, is highlighted as the threshold for alpha equal to point two, so the prediction interval is the fitted value plus or minus point eight");
  })();
  const coverageBeta = (() => {
    const c = chart({ x: [0.78, 1.0], y: [0, 18], pad: { l: 52, r: 16, t: 28, b: 44 } });
    let lc = 0; for (let i = 91; i <= 100; i++) lc += Math.log(i); for (let i = 2; i <= 9; i++) lc -= Math.log(i);
    const pdf = (x) => (x <= 0 || x >= 1 ? 0 : Math.exp(lc + 90 * Math.log(x) + 9 * Math.log(1 - x)));
    return c.wrap(c.axes({ xlabel: "realized coverage for one calibration set", ylabel: "density", origin: false, xticks: [[0.8], [0.85], [0.9], [0.95], [1.0, "1"]], yticks: [] }) +
      c.curve(pdf, "fg-a", { from: 0.78, to: 0.999 }) + c.line(0.9, 0, 0.9, 17, "fg-b", true) +
      c.text(0.903, 17.2, "target 0.90", label("fg-tb", "start", 11)) + c.text(0.998, 15.6, "n = 100, α = 0.1: Beta(91, 10)", label("fg-ta", "end", 11)) + c.text(0.998, 12.6, "sd ≈ 0.03", label("fg-t", "end", 11)),
      "The density of the realized coverage of split conformal prediction for n equal to 100 and alpha equal to 0.1, a Beta distribution with parameters 91 and 10, centered near 0.90 with a standard deviation of about 0.03");
  })();
  FIGURES["conformal-prediction-distribution-free-intervals"] = [
    { section: "Key ideas", caption: "The threshold is a high order statistic of the calibration scores.", svg: calibrationScores },
    { section: "Worked examples", caption: "Coverage is guaranteed on average, but one calibration set can land a few points above or below.", svg: coverageBeta },
  ];
})();
