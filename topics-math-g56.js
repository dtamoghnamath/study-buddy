// Built-in topics (Mathematics, graduate, Mathematical statistics, part 4): high-dimensional inference.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "high-dimensional-inference-gaussian-sequence-model-thresholding-lasso-selection-debiasing-and-covariance-estimation",
      subject: "Mathematics",
      stage: "Graduate",
      title: "High-Dimensional Inference: The Gaussian Sequence Model, Thresholding, Lasso Selection, Debiasing and Covariance Estimation",
      keywords: ["high dimensional inference", "gaussian sequence model and sparse estimation", "hard and soft thresholding at the universal threshold", "minimax rate for sparse vectors s log p over s", "lasso variable selection consistency", "irrepresentable condition for sign consistency", "compressed sensing and restricted isometry", "debiased lasso and confidence intervals in high dimensions", "high dimensional covariance matrix estimation and thresholding", "operator norm error of the sample covariance when p over n is not small", "false discovery and screening with many noise variables", "stein unbiased risk estimate and sure thresholding", "sparse principal component analysis and spiked covariance"],
      intro: [
        "When the number of parameters $p$ is comparable to or larger than the sample size $n$, classical asymptotics ($p$ fixed, $n\\to\\infty$) breaks down: the sample covariance is not consistent, least squares is not identifiable, and many noise variables look significant. The key structural assumption is **sparsity**: only $s\\ll p$ coordinates matter. The cleanest laboratory is the **Gaussian sequence model** $y_i=\\theta_i+\\sigma z_i$, $i=1,\\dots,p$, where thresholding rules achieve the minimax rate $2\\sigma^2s\\ln(p/s)$.",
        "This guide builds on the lasso rate ($s\\ln p/n$) with the questions classical theory cannot answer: how do we **select** the true variables (sign consistency and the irrepresentable condition)? How many measurements does exact recovery need (compressed sensing)? How do we put **valid confidence intervals** on a coefficient after shrinkage (the debiased lasso)? How do we estimate a large **covariance matrix** (the eigenvalue spread of the sample covariance, thresholding)?",
        "We derive the universal threshold, check the lasso selection condition on a three-variable example, compute the Marchenko-Pastur edges for the sample covariance, and state the debiased lasso and covariance thresholding theorems.",
      ],
      key: [
        "**Gaussian sequence model.** $y=\\theta+\\sigma z$, $z\\sim N(0,I_p)$, with $\\theta$ having at most $s$ nonzero entries. The minimax risk over $s$-sparse vectors is $\\asymp2\\sigma^2s\\ln(p/s)$, versus $p\\sigma^2$ for $y$ itself: an enormous saving. For $p=1000$, $s=10$: $2\\cdot10\\cdot\\ln100=92\\sigma^2$ against $1000\\sigma^2$.",
        "**Thresholding.** Hard threshold: $\\hat\\theta_i=y_i\\mathbf 1\\{|y_i|>\\lambda\\}$; soft threshold: $\\hat\\theta_i=\\operatorname{sign}(y_i)(|y_i|-\\lambda)_+$ (this is the lasso solution for an orthogonal design). The **universal threshold** $\\lambda=\\sigma\\sqrt{2\\ln p}$ kills all pure noise with high probability: for $p=1000$, $\\lambda=3.72\\sigma$ and the expected number of false positives is $1000\\cdot2(1-\\Phi(3.72))=0.2$.",
        "**Maximum of noise.** The maximum of $p$ independent $N(0,1)$ variables is about $\\sqrt{2\\ln p}$ (more precisely $E\\max\\approx\\sqrt{2\\ln p}-\\frac{\\ln\\ln p+\\ln4\\pi}{2\\sqrt{2\\ln p}}$): for $p=1000$ the mean is $3.25$, below the threshold $3.72$. Signals weaker than about $\\sigma\\sqrt{2\\ln p}$ cannot be told apart from the largest noise values.",
        "**Compressed sensing.** To recover an $s$-sparse $\\theta\\in\\mathbb R^p$ from $m$ random linear measurements one needs $m\\gtrsim s\\ln(p/s)$; basis pursuit ($\\ell_1$ minimization) recovers exactly if the matrix satisfies the **restricted isometry property** (RIP). For $s=10$, $p=1000$: about $2s\\ln(p/s)\\approx92$ measurements suffice in practice, instead of $1000$.",
        "**Lasso selection consistency.** The lasso selects exactly the true support $S$ with the right signs (with high probability) if the **irrepresentable condition** holds: $\\lVert\\Sigma_{S^cS}\\Sigma_{SS}^{-1}\\operatorname{sign}(\\beta_S)\\rVert_\\infty<1$, the minimal signal exceeds $\\approx\\lambda\\sqrt s$ and $\\lambda\\asymp\\sigma\\sqrt{\\frac{\\ln p}n}$. Example: true support $\\{1,2\\}$ uncorrelated, a third variable with correlation $\\rho$ to each: the quantity is $2\\rho$, so the condition holds iff $\\rho<\\frac12$.",
        "**Debiased lasso.** The lasso is biased by shrinkage, so its coordinates do not have normal limits. The debiased estimator $\\hat\\beta^d=\\hat\\beta+\\frac1n\\hat\\Theta X^\\top(y-X\\hat\\beta)$ (with $\\hat\\Theta$ an approximate inverse of the sample covariance) satisfies $\\sqrt n(\\hat\\beta^d_j-\\beta_j)\\approx N(0,\\sigma^2(\\hat\\Theta\\hat\\Sigma\\hat\\Theta^\\top)_{jj})$ when $s=o(\\frac{\\sqrt n}{\\ln p})$, giving confidence intervals and $p$-values for single coefficients.",
        "**Sample covariance when $p/n=\\gamma$ is not small.** For $\\Sigma=I$ the eigenvalues of $\\hat\\Sigma$ spread over $[(1-\\sqrt\\gamma)^2,(1+\\sqrt\\gamma)^2]$ (Marchenko-Pastur): for $\\gamma=\\frac12$ the range is $[0.086,2.914]$ although every true eigenvalue is $1$. So $\\hat\\Sigma$ is not consistent in operator norm: $\\lVert\\hat\\Sigma-\\Sigma\\rVert\\to(2\\sqrt\\gamma+\\gamma)$.",
        "**Covariance thresholding.** If $\\Sigma$ is row-sparse (at most $s_0$ nonzero off-diagonal entries per row) then $\\hat\\Sigma_\\tau=(\\hat\\sigma_{ij}\\mathbf 1\\{|\\hat\\sigma_{ij}|>\\tau\\})$ with $\\tau\\asymp\\sqrt{\\frac{\\ln p}n}$ satisfies $\\lVert\\hat\\Sigma_\\tau-\\Sigma\\rVert\\lesssim s_0\\sqrt{\\frac{\\ln p}n}$ (Bickel-Levina). Banding and tapering do the same for covariances with a natural order (time series).",
        "**SURE and spiked models.** Stein's unbiased risk estimate $\\mathrm{SURE}(\\lambda)=p\\sigma^2+\\sum\\min(y_i^2,\\lambda^2)-2\\sigma^2\\#\\{i:|y_i|\\le\\lambda\\}$ selects the threshold from data. In the **spiked covariance** model $\\Sigma=I+(\\ell-1)vv^\\top$ (top eigenvalue $\\ell$) the leading sample eigenvector is consistent only if $\\ell>1+\\sqrt\\gamma$ (the BBP phase transition); sparse PCA restores consistency when $v$ is sparse.",
      ],
      theory: [
        "**Why the threshold is $\\sqrt{2\\ln p}$.** For $Z\\sim N(0,1)$, $P(|Z|>t)\\le2e^{-t^2/2}$. With $t=\\sqrt{2\\ln p}$ the Mills ratio gives $p\\cdot P(|Z|>t)\\le\\frac1{\\sqrt{\\pi\\ln p}}\\to0$ (about $0.21$ at $p=1000$), so no pure noise coordinate survives with high probability. The price is a bias on true signals of size $\\lambda$, giving the oracle-like risk $\\approx\\sum\\min(\\theta_i^2,\\lambda^2)\\cdot$ constant plus a $\\ln p$ factor (the cost of not knowing the support).",
        "**Minimax lower bound.** Fano's method on a packing of the set of $s$-sparse vectors (a Varshamov-Gilbert construction with $\\binom ps$ hypercube vertices of mutual distance $\\gtrsim\\sigma\\sqrt{\\ln(p/s)}$ per coordinate) gives risk $\\gtrsim\\sigma^2s\\ln\\frac ps$, matching the thresholding upper bound up to constants. So $s\\ln(p/s)$, not $s\\ln p$, is the exact rate (the two differ when $s$ is polynomial in $p$).",
        "**KKT conditions and the primal-dual witness.** The lasso solution satisfies $\\frac1nX^\\top(y-X\\hat\\beta)=\\lambda\\hat z$ with $\\hat z_j=\\operatorname{sign}(\\hat\\beta_j)$ on the support and $|\\hat z_j|\\le1$ off it. Constructing a solution supported on $S$ (solving the restricted problem) and checking that the off-support dual variables satisfy $|\\hat z_j|<1$ proves selection consistency; the dual check is exactly the irrepresentable condition plus a noise term $\\lesssim\\sigma\\sqrt{\\frac{\\ln p}n}/\\lambda$.",
        "**Restricted isometry and basis pursuit.** If $A$ satisfies RIP of order $2s$ with constant $\\delta_{2s}<\\sqrt2-1$, then the solution of $\\min\\lVert\\theta\\rVert_1$ subject to $A\\theta=A\\theta^*$ equals $\\theta^*$ for every $s$-sparse $\\theta^*$ (Candes). Random Gaussian or Rademacher matrices with $m\\gtrsim s\\ln(p/s)$ rows satisfy RIP with high probability by concentration of the singular values on all $s$-column submatrices and a union bound over $\\binom ps$ supports.",
        "**Debiasing.** Substituting $y=X\\beta+\\varepsilon$ gives $\\hat\\beta^d-\\beta=\\hat\\Theta\\frac1nX^\\top\\varepsilon-(\\hat\\Theta\\hat\\Sigma-I)(\\hat\\beta-\\beta)$: the first term is exactly Gaussian with the claimed variance, the second is bounded by $\\lVert\\hat\\Theta\\hat\\Sigma-I\\rVert_\\infty\\lVert\\hat\\beta-\\beta\\rVert_1\\lesssim\\sqrt{\\frac{\\ln p}n}\\cdot s\\sqrt{\\frac{\\ln p}n}=s\\frac{\\ln p}n$, negligible against $n^{-1/2}$ iff $s\\ll\\frac{\\sqrt n}{\\ln p}$. The $\\hat\\Theta$ is built by nodewise lasso regression of each column on the others.",
        "**Random matrix limits.** For $\\hat\\Sigma=\\frac1nX^\\top X$ with $\\Sigma=I$ and $\\frac pn\\to\\gamma$, the empirical eigenvalue distribution converges to the Marchenko-Pastur law with density $\\frac{\\sqrt{(b-x)(x-a)}}{2\\pi\\gamma x}$ on $[a,b]=[(1-\\sqrt\\gamma)^2,(1+\\sqrt\\gamma)^2]$ and the extreme eigenvalues converge to the edges (Bai-Yin). In spiked models a sample eigenvalue separates from the bulk iff the population spike exceeds $1+\\sqrt\\gamma$, at the value $\\ell(1+\\frac\\gamma{\\ell-1})$ for spike $\\ell$.",
      ],
      proofs: [
        "**The universal threshold and false positives.** For $p=1000$: $\\lambda=\\sigma\\sqrt{2\\ln1000}=\\sigma\\sqrt{13.8155}=3.717\\sigma$ ✓. The two-sided tail $P(|Z|>3.717)=2(1-\\Phi(3.717))=2.0\\times10^{-4}$, so the expected number of noise coordinates above the threshold among $1000$ is $0.20$ ✓ (a Monte Carlo estimate of $E\\max|Z_i|$ over $1000$ draws is about $3.25$ for the one-sided maximum, below $3.72$). A true coordinate $\\theta_i=5\\sigma$ is detected with probability $P(|5+Z|>3.717)\\approx\\Phi(1.283)=0.90$, but $\\theta_i=3\\sigma$ only with probability $1-\\Phi(0.717)=0.24$: weak signals are lost.",
        "**Irrepresentable condition example.** Let $\\Sigma$ have $\\Sigma_{11}=\\Sigma_{22}=\\Sigma_{33}=1$, $\\Sigma_{12}=0$ and $\\Sigma_{13}=\\Sigma_{23}=\\rho$, with $\\beta^*=(1,1,0)$, support $S=\\{1,2\\}$. Then $\\Sigma_{SS}=I_2$, $\\Sigma_{3S}=(\\rho,\\rho)$, so $\\Sigma_{3S}\\Sigma_{SS}^{-1}\\operatorname{sign}(\\beta_S)=\\rho+\\rho=2\\rho$. For $\\rho=0.4$: $0.8<1$, the lasso can select $\\{1,2\\}$ exactly; for $\\rho=0.6$: $1.2>1$, the third (null) variable is chosen with probability bounded away from $0$ at any $\\lambda$ (it is strongly correlated with the sum of the two true predictors). Also $\\Sigma$ must be positive definite: $1-2\\rho^2>0$ requires $\\rho<0.707$ ✓.",
        "**Soft thresholding is the lasso for an orthogonal design.** For $X^\\top X=nI$, minimize $\\frac1{2n}\\lVert y-X\\beta\\rVert^2+\\lambda\\lVert\\beta\\rVert_1=\\text{const}+\\sum_j(\\frac12(\\beta_j-\\hat\\beta^{OLS}_j)^2+\\lambda|\\beta_j|)$, separable: each coordinate has solution $\\operatorname{sign}(\\hat\\beta_j)(|\\hat\\beta_j|-\\lambda)_+$ ✓. With $\\hat\\beta_j=2.5$, $\\lambda=1$: $1.5$; with $\\hat\\beta_j=0.8$: $0$. Hard thresholding keeps $2.5$ unshrunk, trading bias for variance differently.",
        "**Marchenko-Pastur edges.** Take $\\Sigma=I_p$, $n=2p$ so $\\gamma=\\frac pn=\\frac12$, $\\sqrt\\gamma=0.7071$. Edges $(1\\mp0.7071)^2=(0.2929)^2=0.0858$ and $(1.7071)^2=2.914$ ✓. Hence $\\lVert\\hat\\Sigma-I\\rVert\\to2.914-1=1.914=2\\sqrt\\gamma+\\gamma=1.414+0.5$ ✓: even with $n=2p$, the sample covariance overstates the top eigenvalue by almost a factor $3$ and understates the smallest by a factor $12$. The BBP threshold: a population eigenvalue must exceed $1+\\sqrt\\gamma=1.71$ to be detectable at all.",
        "**Sparse recovery count.** For $s=10$, $p=1000$: $s\\ln(p/s)=10\\cdot4.605=46$; with a constant of $2$, $m\\approx92$ Gaussian measurements suffice, i.e. about $9\\%$ of $p$. Information-theoretic check: the support has $\\binom{1000}{10}\\approx2.6\\times10^{23}$ possibilities, i.e. $\\log_2\\approx78$ bits, and each noiseless real measurement carries many bits, so $m\\ge s$ is necessary (at least $10$); noise makes each measurement worth only about $\\frac12\\log_2(1+\\mathrm{SNR})$ bits, which explains the $\\ln(p/s)$ factor.",
        "**Lasso prediction rate numbers.** With $\\sigma=1$, $s=10$, $p=1000$, $n=200$ the bound $\\frac{\\sigma^2s\\ln p}n=0.345$ (up to the compatibility constant) compared with the oracle rate $\\frac{\\sigma^2s}n=0.05$: the price of not knowing the support is a factor of $\\ln p=6.9$. With $n=1000$ the rate is $0.069$. For $p=n=200$ and no sparsity, OLS has prediction error $\\sigma^2\\frac pn=1$, far worse than $0.345$.",
      ],
      example: [
        "**Genomics and imaging.** Genome-wide association studies test $10^6$ variants with a few hundred thousand subjects; the lasso and its debiased version select and test variants, and the multiple-testing threshold $\\sqrt{2\\ln p}\\approx5.3$ (for $p=10^6$) is why genome-wide significance is $p<5\\times10^{-8}$; compressed sensing accelerates MRI by sampling about $s\\ln(p/s)$ Fourier coefficients.",
        "**Finance and text.** Large portfolio covariance matrices ($p=500$ stocks, $n=250$ days) must be regularized (shrinkage, thresholding, factor models) because $\\hat\\Sigma$ is singular when $p>n$; sparse regression with thousands of word features selects the few predictive terms.",
        "**Signal processing and machine learning.** Wavelet thresholding denoises signals by treating coefficients as a sparse Gaussian sequence; sparse PCA and graphical lasso (precision matrix estimation) find structure in high-dimensional data; the debiased lasso supports inference on single treatment effects with many controls.",
      ],
      mistakes: [
        "Using classical confidence intervals after lasso selection: the post-selection estimates are biased and the intervals undercover; use the debiased lasso, sample splitting or selective-inference corrections.",
        "Assuming the lasso selects the true variables whenever it predicts well: prediction needs only a compatibility (restricted eigenvalue) condition, but selection needs the stronger irrepresentable condition (violated at correlation $\\rho>\\frac12$ in the example).",
        "Estimating a covariance matrix by the sample covariance when $p$ is a sizeable fraction of $n$: its eigenvalues spread over $[(1-\\sqrt\\gamma)^2,(1+\\sqrt\\gamma)^2]$ and its inverse is unstable or nonexistent.",
        "Ignoring the $\\ln p$ factor in the sample size: sparsity does not make $p$ irrelevant; $n\\gtrsim s\\ln p$ is needed, and signals below $\\sigma\\sqrt{2\\ln p}$ cannot be separated from the maximum of the noise.",
        "Choosing the threshold or penalty by minimizing the same data's training error: use cross-validation, SURE or a theory-driven $\\lambda\\asymp\\sigma\\sqrt{\\frac{\\ln p}n}$.",
      ],
      formulas: [
        "minimax sparse risk $\\asymp2\\sigma^2s\\ln\\frac ps$; universal threshold $\\lambda=\\sigma\\sqrt{2\\ln p}$; soft threshold $\\operatorname{sign}(y)(|y|-\\lambda)_+$",
        "irrepresentable: $\\lVert\\Sigma_{S^cS}\\Sigma_{SS}^{-1}\\operatorname{sign}(\\beta_S)\\rVert_\\infty<1$; compressed sensing: $m\\gtrsim s\\ln(p/s)$ with RIP $\\delta_{2s}<\\sqrt2-1$",
        "debiased lasso: $\\hat\\beta^d=\\hat\\beta+\\frac1n\\hat\\Theta X^\\top(y-X\\hat\\beta)$, $\\sqrt n(\\hat\\beta^d_j-\\beta_j)\\to N(0,\\sigma^2(\\Theta\\Sigma\\Theta^\\top)_{jj})$",
        "Marchenko-Pastur: eigenvalues in $[(1-\\sqrt\\gamma)^2,(1+\\sqrt\\gamma)^2]$, $\\gamma=\\frac pn$; covariance thresholding error $\\lesssim s_0\\sqrt{\\frac{\\ln p}n}$; BBP: spike detectable iff $\\ell>1+\\sqrt\\gamma$",
      ],
      deep: {
        intro: [
          "**Phase transitions, approximate message passing and statistical-computational gaps.** Sparse recovery exhibits sharp phase transitions: the Donoho-Tanner curve gives the exact sparsity-to-measurement ratio $\\frac sm$ as a function of $\\frac mp$ at which $\\ell_1$ recovery succeeds. Approximate message passing (AMP) iterates a thresholding denoiser with an Onsager correction and has a scalar state evolution that tracks the error exactly; for many problems (sparse PCA, planted clique) the information-theoretic threshold is lower than what polynomial-time algorithms achieve, a **statistical-computational gap**.",
          "**Inference after selection, knockoffs and high-dimensional bootstrap.** The knockoff filter constructs synthetic null copies of the features to control the false discovery rate for variable selection under arbitrary correlations; the Gaussian approximation of maxima (Chernozhukov-Chetverikov-Kato) justifies bootstrap tests for the maximum of $p\\gg n$ statistics when $\\ln p=o(n^{1/5})$; selective inference conditions on the selection event to give exact post-selection intervals.",
        ],
        key: [
          "**Donoho-Tanner.** A sharp curve separates success and failure of $\\ell_1$ recovery in the $(\\frac mp,\\frac sm)$ plane.",
          "**Knockoffs.** Controls FDR in variable selection with arbitrary covariate dependence.",
          "**Gaussian approximation.** Bootstrap for maxima valid when $\\ln p=o(n^{1/5})$.",
        ],
        example: [
          "**BBP transition.** For $\\gamma=\\frac12$ and spike $\\ell=2$: the sample top eigenvalue is $\\ell(1+\\frac\\gamma{\\ell-1})=2(1+0.5)=3.0$, above the bulk edge $2.914$, so the spike is detectable (but biased upward from $2$); for spike $\\ell=1.5$, below $1+\\sqrt\\gamma=1.707$: the top eigenvalue sticks to the edge $2.914$ and the eigenvector is uninformative.",
          "**Knockoff selection.** With $p=200$ features and target FDR $q=0.2$, the knockoff threshold selects features whose statistic $W_j$ exceeds $T=\\min\\{t:\\frac{1+\\#\\{W_j\\le-t\\}}{\\#\\{W_j\\ge t\\}}\\le0.2\\}$; if $30$ features have $W_j\\ge t$ and $5$ have $W_j\\le-t$, the ratio is $\\frac6{30}=0.2$ and $t$ is accepted.",
          "**Maximum of correlated statistics.** For $p=10^4$ test statistics the bootstrap critical value of $\\max_j|T_j|$ is about $\\sqrt{2\\ln p}=4.29$ minus a correction; a Bonferroni threshold at $5\\%$ is $\\Phi^{-1}(1-\\frac{0.05}{2p})=4.56$.",
        ],
        mistakes: [
          "Claiming a polynomial-time method attains the information-theoretic threshold: conjectured computational barriers (planted clique) make some regimes statistically possible but algorithmically hard.",
          "Using knockoffs with a poorly constructed knockoff distribution: FDR control needs exact (or approximate) exchangeability with the features.",
          "Applying the Gaussian approximation for maxima when $\\ln p$ is comparable to a power of $n$ larger than the condition allows.",
        ],
        formulas: [
          "BBP: top eigenvalue $\\to\\ell\\big(1+\\frac\\gamma{\\ell-1}\\big)$ if $\\ell>1+\\sqrt\\gamma$, else $(1+\\sqrt\\gamma)^2$",
          "knockoff+ threshold: $T=\\min\\{t:\\frac{1+\\#\\{W_j\\le-t\\}}{\\#\\{W_j\\ge t\\}}\\le q\\}$; Bonferroni: $\\Phi^{-1}(1-\\frac\\alpha{2p})$",
          "Gaussian approximation of maxima valid when $\\ln p=o(n^{1/5})$",
        ],
      },
      quiz: [
        mc("Basics", "In the Gaussian sequence model the observation is", "$y_i=\\theta_i+\\sigma z_i$ with $z_i$ standard normal", ["$y_i=\\theta_iz_i$", "$y_i=\\sigma$", "$y_i=\\theta_i^2$"], "Noise added to each coordinate."),
        mc("Basics", "Sparsity means that", "only $s\\ll p$ coordinates of $\\theta$ are nonzero", ["all coordinates are equal", "$p<n$", "the data are normal"], "Structural assumption."),
        mc("Key ideas", "The universal threshold for $p$ coordinates is", "$\\sigma\\sqrt{2\\ln p}$", ["$\\sigma p$", "$\\sigma\\ln p$", "$\\sigma/p$"], "Kills pure noise whp."),
        mc("Key ideas", "The minimax risk for $s$-sparse vectors scales as", "$2\\sigma^2s\\ln(p/s)$", ["$p\\sigma^2$", "$\\sigma^2/s$", "$\\sigma^2\\ln p$"], "Versus $p\\sigma^2$ for $y$."),
        mc("Worked examples", "For $p=1000$ the universal threshold is about", "$3.72\\sigma$", ["$2\\sigma$", "$10\\sigma$", "$1\\sigma$"], "$\\sqrt{2\\ln1000}$."),
        mc("Worked examples", "In the three-variable example the irrepresentable quantity is", "$2\\rho$ (selection works iff $\\rho<\\frac12$)", ["$\\rho^2$", "$\\rho/2$", "$1-\\rho$"], "$\\Sigma_{3S}\\Sigma_{SS}^{-1}\\operatorname{sign}$."),
        mc("Worked examples", "For $p/n=\\frac12$ and $\\Sigma=I$ the sample eigenvalues range roughly over", "$[0.086,2.914]$", ["$[1,1]$", "$[0.5,1.5]$", "$[0,1]$"], "Marchenko-Pastur."),
        mc("Theory and proofs", "Soft thresholding is the lasso solution when the design is", "orthogonal", ["singular", "random", "constant"], "The problem separates."),
        mc("Theory and proofs", "Selection consistency of the lasso is proved by", "the primal-dual witness (KKT) construction", ["Fatou's lemma", "Bayes' rule", "the CLT"], "Checks the off-support dual variables."),
        mc("Theory and proofs", "The debiased lasso corrects", "the shrinkage bias so single coordinates are asymptotically normal", ["the variance", "the design", "the sparsity"], "Uses an approximate inverse $\\hat\\Theta$."),
        mc("Common mistakes", "Confidence intervals computed after lasso selection with classical formulas", "undercover (selection bias)", ["are exact", "are too wide", "need no correction"], "Use debiasing or selective inference."),
        mc("Common mistakes", "Good lasso prediction implies correct selection", "not necessarily; selection needs the irrepresentable condition", ["always", "never", "only for $p<n$"], "Stronger assumption."),
        mc("Common mistakes", "When $p/n$ is not small the sample covariance", "is inconsistent in operator norm and has spread eigenvalues", ["is consistent", "equals $I$", "is always singular for $p<n$"], "Spread by $(1\\pm\\sqrt\\gamma)^2$.", true),
        mc("Quick reference", "Compressed sensing needs about how many measurements?", "$s\\ln(p/s)$ (with RIP)", ["$p$", "$s^2$", "$\\ln p$"], "Far fewer than $p$."),
        mc("Quick reference", "A spiked covariance with top eigenvalue $\\ell$ is detectable iff", "$\\ell>1+\\sqrt\\gamma$ (BBP phase transition)", ["$\\ell<1$", "$\\ell=0$", "$\\gamma=0$"], "Phase transition."),
      ],
    },
  );

  // ---- Figures: soft versus hard thresholding with the universal threshold; Marchenko-Pastur density at gamma = 1/2. ----
  const thresh = (() => {
    let inner = text(240, 14, "Thresholding rules, p = 1000: universal threshold 3.72 sigma", label("fg-ta", "middle", 11));
    const ox = 60; const oy = 90; const sx = 20; const sy = 18;
    inner += line(ox - 10, oy, ox + 18 * sx, oy, "fg-axis") + line(ox, oy + 70, ox, 30, "fg-axis");
    const lam = 3.72; const X = (v) => ox + v * sx; const Y = (v) => oy - v * 6.3;
    inner += line(X(0), Y(0), X(lam), Y(0), "fg-b") + line(X(lam), Y(lam - lam), X(8), Y(8 - lam), "fg-b");
    inner += line(X(0), Y(0), X(lam), Y(0), "fg-c") + line(X(lam), Y(lam), X(8), Y(8), "fg-c") + line(X(lam), Y(0), X(lam), Y(lam), "fg-axis");
    inner += line(X(0), Y(0), X(8.5), Y(8.5), "fg-axis");
    inner += line(X(lam), oy, X(lam), oy + 10, "fg-axis") + text(X(lam), oy + 24, "3.72", label("fg-tm", "middle", 10));
    inner += text(300, 50, "green: hard threshold (keeps y)", label("fg-tc", "start", 10)) + text(300, 66, "orange: soft threshold (y - 3.72)", label("fg-tb", "start", 10)) + text(300, 82, "grey: y itself", label("fg-tm", "start", 10));
    inner += text(300, 104, "false positives expected: 0.2", label("fg-ta", "start", 10)) + text(300, 120, "E max z over 1000 draws = 3.25", label("fg-ta", "start", 10));
    inner += text(ox, 170, "input y / sigma ->", label("fg-tm", "start", 10));
    return FG.svg(inner, "Input output curves for hard and soft thresholding at 3.72 sigma, hard thresholding keeping the input above the threshold and soft thresholding subtracting the threshold, both flat at zero below it, with the identity line for comparison", { w: 480, h: 176 });
  })();
  const mp = (() => {
    let inner = text(240, 14, "Marchenko-Pastur: sample covariance eigenvalues, gamma = p/n = 1/2", label("fg-ta", "middle", 11));
    const ox = 40; const oy = 140; const sx = 125; const g = 0.5;
    const a = (1 - Math.sqrt(g)) ** 2; const b = (1 + Math.sqrt(g)) ** 2;
    inner += line(ox, oy, ox + 3.2 * sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    let d = ""; let first = true;
    for (let k = 0; k <= 80; k += 1) { const x = a + ((b - a) * k) / 80; const dens = Math.sqrt(Math.max(0, (b - x) * (x - a))) / (2 * Math.PI * g * x); d += `${first ? "M" : "L"}${FG.n(ox + x * sx)},${FG.n(oy - dens * 105)} `; first = false; }
    inner += path(d, "fg-a");
    inner += line(ox + 1 * sx, oy, ox + 1 * sx, oy - 14, "fg-c") + text(ox + sx, oy + 14, "1", label("fg-tc", "middle", 10)) + text(ox + a * sx, oy + 14, "0.086", label("fg-tm", "middle", 10)) + text(ox + b * sx, oy + 14, "2.914", label("fg-tm", "middle", 10));
    inner += text(300, 56, "every population eigenvalue is 1,", label("fg-t", "start", 10)) + text(300, 70, "yet sample eigenvalues spread over", label("fg-t", "start", 10)) + text(300, 84, "[(1 - sqrt g)^2, (1 + sqrt g)^2]", label("fg-ta", "start", 10)) + text(300, 104, "operator norm error 1.914", label("fg-tc", "start", 10));
    return FG.svg(inner, "The Marchenko Pastur density for the eigenvalues of a sample covariance matrix with the ratio of dimension to sample size equal to one half, supported between zero point zero eight six and two point nine one four, with a marker at the true eigenvalue one", { w: 480, h: 176 });
  })();
  FIGURES["high-dimensional-inference-gaussian-sequence-model-thresholding-lasso-selection-debiasing-and-covariance-estimation"] = [
    { section: "Key ideas", caption: "Thresholding at sqrt(2 ln p) removes pure noise at the cost of shrinking true signals.", svg: thresh },
    { section: "Worked examples", caption: "With p/n = 1/2 the sample eigenvalues spread even though every true eigenvalue equals 1.", svg: mp },
  ];
})();
