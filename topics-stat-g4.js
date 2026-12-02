// Built-in topics (Statistics, graduate, batch 4: models and multivariate methods, part 1): generalized
// linear models, principal component analysis, factor analysis.
(() => {
  const { chart, text, arrow, rect, circle, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";
  const polyPath = (c, pts) => pts.map(([x, y], i) => (i ? "L" : "M") + FG.n(c.X(x)) + " " + FG.n(c.Y(y))).join(" ");

  TOPICS.push(
    {
      id: "generalized-linear-models-link-functions-deviance",
      subject: "Statistics",
      stage: "Graduate",
      title: "Generalized Linear Models: Link Functions, IRLS and Deviance",
      review: GRAD_NOTE,
      keywords: ["generalized linear model with a link function", "exponential dispersion family mean and variance function", "iteratively reweighted least squares fitting", "canonical link score equations", "deviance as a goodness of fit measure", "poisson regression rate ratio", "overdispersion and quasi likelihood", "fisher scoring for glm coefficients", "linear predictor and mean function", "likelihood ratio test from nested deviances"],
      intro: [
        "Linear regression assumes a normal response with a mean that is linear in the predictors. Counts, proportions and positive skewed quantities break both assumptions. A **generalized linear model** (GLM) keeps the linear structure but changes what it is linear **for**.",
        "A GLM has three parts: a **response distribution** from an exponential dispersion family (normal, binomial, Poisson, gamma, ...), a **linear predictor** $\\eta=x^\\top\\beta$, and a **link function** $g$ connecting them through $g(\\mu)=\\eta$, where $\\mu=E[Y]$.",
        "Coefficients are found by **maximum likelihood**, computed by **iteratively reweighted least squares** (IRLS), and models are compared with the **deviance**, the GLM analogue of the residual sum of squares.",
      ],
      key: [
        "**Family:** $f(y;\\theta,\\phi)=\\exp\\left\\{\\frac{y\\theta-b(\\theta)}{\\phi}+c(y,\\phi)\\right\\}$, with $E[Y]=\\mu=b'(\\theta)$ and $\\text{Var}(Y)=\\phi\\,V(\\mu)$, where $V(\\mu)=b''(\\theta)$ is the **variance function**.",
        "**Link:** $g(\\mu)=\\eta=x^\\top\\beta$. Logit for binomial, log for Poisson, identity for normal. The **canonical link** is the one with $\\theta=\\eta$.",
        "**Score equations** (canonical link): $X^\\top(y-\\mu)=0$.",
        "**IRLS:** repeat $\\beta\\leftarrow(X^\\top WX)^{-1}X^\\top Wz$ with working response $z=\\eta+(y-\\mu)g'(\\mu)$ and weights $W=\\frac{1}{V(\\mu)g'(\\mu)^2}$.",
        "**Deviance:** $D=2\\phi\\,[\\ell_{\\text{saturated}}-\\ell_{\\text{model}}]$; the difference of deviances of nested models is approximately $\\chi^2$.",
      ],
      theory: [
        "**Why a link.** The mean of a Poisson response must be positive and the mean of a binary response must lie in $(0,1)$. A linear predictor can be any real number, so the link maps the restricted mean scale onto the whole line. Modeling $\\ln\\mu$ also makes effects **multiplicative**: a one-unit change in $x$ multiplies the mean by $e^\\beta$.",
        "**The variance function does the real work.** In a GLM the variance is tied to the mean: $V(\\mu)=\\mu$ for Poisson, $\\mu(1-\\mu)$ for binomial, $\\mu^2$ for gamma. This is what weights observations in the fit. Data that are more variable than $V(\\mu)$ allows are **overdispersed**.",
        "**Concave likelihood.** The log partition function $b$ is convex, so with the canonical link the log likelihood is concave in $\\beta$: IRLS converges to the unique maximum (when it exists; perfect separation in logistic regression is the standard failure).",
        "**Inference.** Estimates are asymptotically normal with covariance $\\phi(X^\\top WX)^{-1}$. Use Wald tests for single coefficients and likelihood ratio (deviance difference) tests for groups of coefficients; the latter are usually more reliable.",
      ],
      proofs: [
        "**Mean and variance from the family.** Since $\\int f\\,dy=1$, differentiate in $\\theta$: $0=\\int\\frac{y-b'(\\theta)}{\\phi}f\\,dy$, so $E[Y]=b'(\\theta)$. Differentiating again, $0=\\int\\left[-\\frac{b''}{\\phi}+\\left(\\frac{y-b'}{\\phi}\\right)^2\\right]f\\,dy=-\\frac{b''}{\\phi}+\\frac{\\text{Var}(Y)}{\\phi^2}$, so $\\text{Var}(Y)=\\phi\\,b''(\\theta)$.",
        "**Score equations with the canonical link.** With $\\theta_i=x_i^\\top\\beta$, $\\ell=\\sum_i\\frac{y_i\\theta_i-b(\\theta_i)}{\\phi}+\\text{const}$, so $\\frac{\\partial\\ell}{\\partial\\beta_j}=\\sum_i\\frac{y_i-b'(\\theta_i)}{\\phi}x_{ij}=\\frac1\\phi\\sum_i(y_i-\\mu_i)x_{ij}$. Setting this to $0$ gives $X^\\top(y-\\mu)=0$: the residuals are orthogonal to every column of $X$. With an intercept, $\\sum\\hat\\mu_i=\\sum y_i$.",
        "**Score for a general link.** The chain rule gives $\\frac{\\partial\\ell}{\\partial\\beta_j}=\\sum_i\\frac{\\partial\\ell_i}{\\partial\\theta_i}\\frac{d\\theta_i}{d\\mu_i}\\frac{d\\mu_i}{d\\eta_i}x_{ij}=\\sum_i\\frac{y_i-\\mu_i}{\\phi}\\cdot\\frac{1}{V(\\mu_i)}\\cdot\\frac{d\\mu_i}{d\\eta_i}x_{ij}$, using $\\frac{d\\mu}{d\\theta}=b''=V$. For the canonical link $\\frac{d\\mu}{d\\eta}=V$, and this reduces to the previous formula.",
        "**Information matrix.** The score contributions are independent with $\\text{Var}(y_i)=\\phi V(\\mu_i)$, so $\\text{Var}(U_j,U_k)=\\sum_i\\frac{\\phi V(\\mu_i)}{\\phi^2V(\\mu_i)^2}\\left(\\frac{d\\mu_i}{d\\eta_i}\\right)^2x_{ij}x_{ik}=\\frac1\\phi\\sum_iW_ix_{ij}x_{ik}$ with $W_i=\\frac{(d\\mu_i/d\\eta_i)^2}{V(\\mu_i)}=\\frac{1}{V(\\mu_i)g'(\\mu_i)^2}$. So $I(\\beta)=\\frac1\\phi X^\\top WX$.",
        "**IRLS is Fisher scoring.** Define $z_i=\\eta_i+(y_i-\\mu_i)g'(\\mu_i)$. Then $W_i(z_i-\\eta_i)=\\frac{(d\\mu/d\\eta)^2}{V}(y_i-\\mu_i)\\frac{d\\eta}{d\\mu}=\\frac{(y_i-\\mu_i)}{V}\\frac{d\\mu_i}{d\\eta_i}$, which is exactly the score summand (times $\\phi$). So $U=\\frac1\\phi X^\\top W(z-X\\beta)$ and the scoring step is $\\beta+(X^\\top WX)^{-1}X^\\top W(z-X\\beta)=(X^\\top WX)^{-1}X^\\top Wz$: a **weighted least squares** fit to $z$.",
        "**The Poisson deviance.** The saturated model fits $\\hat\\mu_i=y_i$, so $D=2\\sum_i\\left[y_i\\ln\\frac{y_i}{\\hat\\mu_i}-(y_i-\\hat\\mu_i)\\right]$ (take $y\\ln y=0$ when $y=0$). With a log link and an intercept, $\\sum(y_i-\\hat\\mu_i)=0$, leaving $D=2\\sum y_i\\ln\\frac{y_i}{\\hat\\mu_i}$. For nested models the difference $D_0-D_1$ is the likelihood ratio statistic $-2\\ln\\Lambda$, approximately $\\chi^2_q$ for $q$ extra parameters.",
      ],
      example: [
        "**Poisson regression with two groups.** Counts of events in group $0$: $2,4,3,3$ (mean $3$); in group $1$: $6,9,8,9$ (mean $8$). With a log link and indicator $x\\in\\{0,1\\}$, the score equations force the fitted means to equal the group means: $e^{\\hat\\beta_0}=3$, so $\\hat\\beta_0=\\ln3=1.099$, and $\\hat\\beta_1=\\ln\\frac83=.981$.",
        "**Interpretation.** $e^{\\hat\\beta_1}=2.67$: group $1$ has an estimated **rate ratio** of $2.67$ relative to group $0$.",
        "**Confidence interval.** $\\text{SE}(\\hat\\beta_1)=\\sqrt{\\frac1{12}+\\frac1{32}}=.339$ (the reciprocals of the group count totals). The $95\\%$ interval is $.981\\pm1.96(.339)=(.317,1.644)$, so the rate ratio lies in $(e^{.317},e^{1.644})=(1.37,5.18)$.",
        "**Deviance.** The residual deviance is $D=1.47$ on $8-2=6$ degrees of freedom, and the Pearson statistic is $1.42$, so $\\hat\\phi=1.42/6=.24$: no sign of overdispersion. The null (intercept-only) deviance is $10.90$ on $7$ degrees of freedom, so the likelihood ratio statistic for the group effect is $10.90-1.47=9.43$ on $1$ degree of freedom, $p\\approx.002$. The Wald statistic is $(.981/.339)^2=8.40$, $p\\approx.004$.",
        "**IRLS by hand.** An intercept-only logistic model for $3$ successes in $10$ trials has MLE $\\hat\\beta=\\ln\\frac{.3}{.7}=-.847$. Start at $\\beta=0$: $\\mu=.5$, $W=.25$, $z=2$ for a success and $-2$ for a failure, so the update is the average of $z$: $\\frac{3(2)+7(-2)}{10}=-.8$. Next: $\\mu=.310$, $W=.214$, $z=2.426$ or $-2.249$, giving $-.8469$. Next: $-.8473$. Three steps and it has converged.",
      ],
      mistakes: [
        "Modeling a **count or proportion with ordinary least squares** and getting negative or impossible fitted values.",
        "Forgetting that the coefficients are on the **link scale**: a logistic coefficient is a log odds ratio, a Poisson coefficient is a log rate ratio.",
        "Ignoring **overdispersion**: if the residual deviance is far larger than its degrees of freedom, standard errors are too small.",
        "Comparing deviances of models fit to **different data** (different rows dropped for missing values).",
        "Using the deviance as an exact $\\chi^2$ goodness-of-fit test for **sparse binary data**, where the approximation fails.",
      ],
      formulas: [
        "$f(y)=\\exp\\left\\{\\frac{y\\theta-b(\\theta)}{\\phi}+c\\right\\}$; $\\mu=b'(\\theta)$; $\\text{Var}=\\phi\\,b''(\\theta)=\\phi V(\\mu)$",
        "$g(\\mu)=x^\\top\\beta$; canonical: $\\theta=\\eta$; score $X^\\top(y-\\mu)=0$",
        "IRLS: $\\beta\\leftarrow(X^\\top WX)^{-1}X^\\top Wz$, $z=\\eta+(y-\\mu)g'(\\mu)$, $W=\\frac1{V(\\mu)g'(\\mu)^2}$",
        "Poisson deviance: $2\\sum\\left[y\\ln\\frac y{\\hat\\mu}-(y-\\hat\\mu)\\right]$; $\\hat\\phi=\\frac{X^2}{n-p}$",
      ],
      deep: {
        intro: [
          "**Overdispersion.** Real count data often vary more than a Poisson allows. Two fixes: **quasi-likelihood** (keep the mean and variance functions but estimate $\\phi$, inflating standard errors by $\\sqrt{\\hat\\phi}$), or a model with extra variance such as the **negative binomial**, with $V(\\mu)=\\mu+\\mu^2/k$.",
          "**Offsets and exposure.** If counts come from different exposures $t_i$ (person-years, area), model rates: $\\ln\\mu_i=\\ln t_i+x_i^\\top\\beta$, where $\\ln t_i$ is an **offset** with coefficient fixed at $1$.",
          "**Quasi-likelihood and sandwich errors.** The estimating equations $X^\\top(y-\\mu)=0$ stay valid when only the **mean model** is correct; robust ('sandwich') standard errors then remain consistent even if the variance function is wrong.",
        ],
        key: [
          "**Overdispersion:** $\\text{Var}>\\phi V$ with $\\phi=1$ assumed; use quasi or negative binomial models.",
          "**Offset:** $\\ln t_i$ with coefficient $1$ turns counts into rates.",
          "**Sandwich variance:** $(X^\\top WX)^{-1}(\\ldots)(X^\\top WX)^{-1}$, robust to variance misspecification.",
        ],
        example: [
          "**Quasi-Poisson.** If $\\hat\\phi=2.5$, every standard error is multiplied by $\\sqrt{2.5}=1.58$ while the coefficients do not change.",
          "**Rates.** A hospital with $12$ events in $400$ patient-years has estimated rate $.03$ per patient-year; the offset $\\ln400$ enters its linear predictor.",
          "**Separation.** In a logistic fit where $x>5$ always gives $y=1$, the MLE does not exist: $|\\hat\\beta|\\to\\infty$ as IRLS iterates.",
        ],
        mistakes: [
          "Treating a quasi-Poisson dispersion estimate as part of a true likelihood (no AIC from it).",
          "Putting an exposure variable in as an ordinary predictor instead of an offset.",
          "Reporting enormous logistic coefficients with huge standard errors without noticing separation.",
        ],
        formulas: [
          "quasi: $\\widehat{\\text{SE}}=\\sqrt{\\hat\\phi}\\,\\text{SE}_{\\text{Poisson}}$",
          "offset: $\\ln\\mu_i=\\ln t_i+x_i^\\top\\beta$",
          "negative binomial: $V(\\mu)=\\mu+\\mu^2/k$",
        ],
      },
      quiz: [
        mc("Basics", "A GLM's link function connects", "the mean of the response to the linear predictor", ["the response to its variance", "two predictors", "the sample size to the standard error"], "$g(\\mu)=x^\\top\\beta$."),
        mc("Basics", "The usual canonical link for a Poisson response is", "the log", ["the logit", "the identity", "the reciprocal"], "$\\theta=\\ln\\mu$."),
        mc("Key ideas", "In a Poisson GLM the variance function is", "$V(\\mu)=\\mu$", ["$\\mu^2$", "$1$", "$\\mu(1-\\mu)$"], "Variance equals the mean."),
        mc("Key ideas", "IRLS at each step solves", "a weighted least squares problem", ["an unweighted median problem", "a linear program", "a rank test"], "Fit the working response $z$ with weights $W$."),
        mc("Worked examples", "In the two-group Poisson example, the rate ratio is", "$8/3\\approx2.67$", ["$5$", "$.98$", "$3$"], "$e^{\\hat\\beta_1}$ with $\\hat\\beta_1=\\ln(8/3)$."),
        mc("Worked examples", "The standard error of $\\hat\\beta_1$ there is", "$\\sqrt{1/12+1/32}\\approx.339$", ["$\\sqrt{11}$", "$.5$", "$1/\\sqrt{8}$"], "Reciprocals of the count totals $12$ and $32$."),
        mc("Worked examples", "The first IRLS step from $\\beta=0$ for $3$ successes in $10$ gives", "$-.8$", ["$-.847$", "$0$", "$.3$"], "Mean of $z$: $(3\\cdot2-7\\cdot2)/10$.", true),
        mc("Theory and proofs", "The mean of the exponential dispersion family equals", "$b'(\\theta)$", ["$b(\\theta)$", "$\\phi b''(\\theta)$", "$c(y,\\phi)$"], "Differentiate $\\int f=1$ once."),
        mc("Theory and proofs", "With the canonical link the score equations are", "$X^\\top(y-\\mu)=0$", ["$X^\\top y=0$", "$X^\\top\\mu=1$", "$y=\\mu$ exactly"], "Residuals are orthogonal to the columns of $X$."),
        mc("Theory and proofs", "The information matrix is", "$\\frac1\\phi X^\\top WX$", ["$X^\\top X$", "$\\phi X^\\top X$", "$X^\\top y$"], "With $W_i=1/(V(\\mu_i)g'(\\mu_i)^2)$.", true),
        mc("Common mistakes", "A coefficient in a logistic GLM is a", "log odds ratio per unit of $x$", ["change in probability per unit of $x$", "standard deviation", "$p$-value"], "It lives on the link scale."),
        mc("Common mistakes", "A residual deviance much larger than its degrees of freedom suggests", "overdispersion or a poor model", ["a perfect fit", "negative variances", "too few parameters in the null"], "Standard errors may be too small."),
        mc("Common mistakes", "Fitting least squares to counts can give", "negative fitted counts and wrong variances", ["Poisson standard errors", "the canonical link", "a deviance"], "It ignores the mean-variance relation.", true),
        mc("Quick reference", "The difference of deviances of nested models is approximately", "chi-square", ["normal with variance $1$", "uniform", "exponential"], "A likelihood ratio statistic."),
        mc("Quick reference", "An offset $\\ln t_i$ has coefficient", "fixed at $1$", ["estimated freely", "$0$", "equal to $\\phi$"], "It turns counts into rates."),
      ],
    },
    {
      id: "principal-component-analysis-eigendecomposition",
      subject: "Statistics",
      stage: "Graduate",
      title: "Principal Component Analysis: Eigenvectors, Variance and Dimension Reduction",
      review: GRAD_NOTE,
      keywords: ["principal components from the covariance matrix", "eigenvalues as variance along principal axes", "scree plot and proportion of variance explained", "singular value decomposition of centered data", "best low rank approximation of a data matrix", "loadings and scores in pca", "correlation matrix versus covariance matrix pca", "first principal component maximizes variance", "dimension reduction by orthogonal projection", "reconstruction error equals discarded eigenvalues"],
      intro: [
        "When a data set has many correlated variables, much of the variation lies along a few directions. **Principal component analysis** (PCA) finds them: the first **principal component** is the direction of greatest variance, the second is the direction of greatest remaining variance perpendicular to the first, and so on.",
        "Algebraically, the principal directions are the **eigenvectors** of the covariance matrix and the variances along them are its **eigenvalues**. Keeping only the first few components gives a low-dimensional summary that loses as little variance as possible.",
        "PCA is descriptive: it needs no probability model. It is used for visualization, noise reduction, and as a first step before regression or clustering.",
      ],
      key: [
        "**Decomposition:** $\\Sigma=V\\Lambda V^\\top$ with $\\lambda_1\\geq\\cdots\\geq\\lambda_p\\geq0$ and orthonormal columns $v_j$ of $V$.",
        "**Components:** $z_j=v_j^\\top(x-\\mu)$ with $\\text{Var}(z_j)=\\lambda_j$ and $\\text{Cov}(z_i,z_j)=0$. The $v_j$ are the **loadings**, the $z_j$ the **scores**.",
        "**Variance explained:** $\\frac{\\lambda_j}{\\sum_i\\lambda_i}$, where $\\sum_i\\lambda_i=\\text{tr}\\,\\Sigma$ is the total variance.",
        "**Best rank-$k$ summary:** keeping $k$ components leaves an expected squared reconstruction error of $\\sum_{j>k}\\lambda_j$.",
        "**Computation:** if $\\tilde X$ is the centered data matrix with SVD $\\tilde X=UDV^\\top$, the loadings are the columns of $V$ and $\\lambda_j=\\frac{d_j^2}{n-1}$.",
      ],
      theory: [
        "**Why variance.** Directions with large variance are where the data differ most, so projecting onto them preserves the most information about how observations differ from each other. This is a modeling choice: a direction of small variance can still matter for a particular outcome.",
        "**Scale matters.** PCA of the covariance matrix is dominated by the variables with the largest variances, which may only reflect their units. When variables are on different scales, use the **correlation matrix** (standardize first), so each variable has variance $1$.",
        "**Choosing how many.** Look for an **elbow** in the scree plot, keep enough components to reach a target share of variance ($80$ to $90\\%$ is common), or keep eigenvalues above the average (above $1$ for a correlation matrix, the Kaiser rule). None is a theorem; cross-validation of the downstream task is better.",
        "**Sample versus population.** The sample eigenvalues are biased: the largest is too large and the smallest too small, increasingly so when $p$ is not small relative to $n$.",
      ],
      proofs: [
        "**The first component.** Maximize $w^\\top\\Sigma w$ subject to $w^\\top w=1$. The Lagrangian $w^\\top\\Sigma w-\\lambda(w^\\top w-1)$ has gradient $2\\Sigma w-2\\lambda w=0$, so $\\Sigma w=\\lambda w$: $w$ is an eigenvector, and the objective equals $w^\\top\\Sigma w=\\lambda$. The maximum is therefore the largest eigenvalue $\\lambda_1$, attained at its eigenvector.",
        "**Components are uncorrelated.** $\\text{Cov}(z_i,z_j)=v_i^\\top\\Sigma v_j=\\lambda_jv_i^\\top v_j=0$ for $i\\neq j$ by orthogonality of eigenvectors, and $\\text{Var}(z_j)=v_j^\\top\\Sigma v_j=\\lambda_j$.",
        "**Variance is conserved.** $\\text{tr}\\,\\Sigma=\\text{tr}(V\\Lambda V^\\top)=\\text{tr}(\\Lambda V^\\top V)=\\sum_j\\lambda_j$. The components redistribute the total variance but do not change it.",
        "**Reconstruction error.** Write $x-\\mu=\\sum_{j=1}^pz_jv_j$ and let $\\hat x=\\mu+\\sum_{j\\leq k}z_jv_j$. Then $E\\|x-\\hat x\\|^2=E\\left\\|\\sum_{j>k}z_jv_j\\right\\|^2=\\sum_{j>k}E[z_j^2]=\\sum_{j>k}\\lambda_j$ by orthonormality. The Eckart-Young theorem says no other rank-$k$ projection does better.",
        "**SVD connection.** For centered data, $\\frac{1}{n-1}\\tilde X^\\top\\tilde X=\\frac{1}{n-1}VD^2V^\\top$, which is the sample covariance matrix, so the right singular vectors are its eigenvectors and its eigenvalues are $\\frac{d_j^2}{n-1}$. The scores are the columns of $UD=\\tilde XV$. Using the SVD avoids forming $\\tilde X^\\top\\tilde X$, which squares the condition number.",
        "**Two variables with correlation $\\rho$.** For $\\Sigma=\\begin{pmatrix}1&\\rho\\\\\\rho&1\\end{pmatrix}$, $\\det(\\Sigma-\\lambda I)=(1-\\lambda)^2-\\rho^2=0$ gives $\\lambda=1\\pm\\rho$, with eigenvectors $\\frac{1}{\\sqrt2}(1,1)$ and $\\frac1{\\sqrt2}(1,-1)$. The first component, the average of the two variables, explains $\\frac{1+\\rho}{2}$ of the variance.",
      ],
      example: [
        "**Two-variable PCA.** Let $\\Sigma=\\begin{pmatrix}4&2\\\\2&3\\end{pmatrix}$. The trace is $7$ and the determinant is $8$, so $\\lambda=\\frac{7\\pm\\sqrt{49-32}}{2}=5.56$ and $1.44$.",
        "**Variance explained.** The first component explains $\\frac{5.56}{7}=79.4\\%$ of the total variance, the second $20.6\\%$.",
        "**First loading vector.** Solving $(4-5.56)v_1+2v_2=0$ gives $v_2=.781v_1$, and normalizing gives $v_1=(.788,.615)$, pointing at an angle of $38.0^\\circ$ above the horizontal axis.",
        "**A score.** For an observation $2$ units above the mean in $x_1$ and $1$ unit above in $x_2$, the first score is $.788(2)+.615(1)=2.19$.",
        "**Correlation versus covariance.** If the covariance matrix is $\\begin{pmatrix}100&5\\\\5&1\\end{pmatrix}$, the first component is almost entirely the first variable (it has all the variance), though the correlation is only $\\frac{5}{\\sqrt{100\\cdot1}}=.5$. Using the correlation matrix instead gives eigenvalues $1.5$ and $.5$ and a first component $\\frac{1}{\\sqrt2}(1,1)$ that weighs both variables equally.",
        "**Scree table.** For a correlation matrix with eigenvalues $2.4,1.0,.4,.2$ (summing to $p=4$), the shares are $60\\%,25\\%,10\\%,5\\%$; two components give $85\\%$ cumulatively.",
      ],
      mistakes: [
        "Running PCA on **unstandardized variables** with different units and then interpreting the first component.",
        "Reading a component as a **cause** or a real latent variable (that is factor analysis, with different assumptions).",
        "Assuming the components with large variance are **most relevant to an outcome**.",
        "Forgetting to **center** the data before the SVD.",
        "Interpreting the **sign** of a loading vector as meaningful: $v_j$ and $-v_j$ are equally valid.",
      ],
      formulas: [
        "$\\Sigma=V\\Lambda V^\\top$; $z_j=v_j^\\top(x-\\mu)$; $\\text{Var}(z_j)=\\lambda_j$",
        "share explained $=\\frac{\\lambda_j}{\\sum\\lambda_i}$; $\\sum\\lambda_i=\\text{tr}\\,\\Sigma$",
        "error of rank-$k$ approximation: $\\sum_{j>k}\\lambda_j$",
        "$\\tilde X=UDV^\\top$; $\\lambda_j=\\frac{d_j^2}{n-1}$; scores $=UD$",
      ],
      deep: {
        intro: [
          "**Probabilistic PCA.** Assuming $x=\\mu+Wz+\\varepsilon$ with $z\\sim N(0,I)$ and $\\varepsilon\\sim N(0,\\sigma^2I)$, the maximum likelihood estimate of $W$ spans the principal subspace, and $\\hat\\sigma^2$ is the average of the discarded eigenvalues. This links PCA to factor analysis with equal uniquenesses.",
          "**Kernel PCA and sparse PCA.** Kernel PCA does PCA after a nonlinear feature map (using only inner products); sparse PCA adds a penalty so that loadings involve few variables, which helps interpretation when $p$ is large.",
          "**High dimensions.** When $p$ is comparable to $n$, sample eigenvalues spread out even if the truth is $\\Sigma=I$ (the Marchenko-Pastur law), so a large leading eigenvalue is not by itself evidence of structure.",
        ],
        key: [
          "**Probabilistic PCA:** a Gaussian latent variable model whose MLE is PCA.",
          "**Kernel/sparse PCA:** nonlinear and interpretable variants.",
          "**Marchenko-Pastur:** sample eigenvalue spread when $p/n$ is not small.",
        ],
        example: [
          "**Probabilistic PCA.** If the discarded eigenvalues are $.3,.2,.1$, then $\\hat\\sigma^2=\\frac{.3+.2+.1}{3}=.2$.",
          "**Spread of eigenvalues.** With $\\Sigma=I$, $p=100$ and $n=200$, sample eigenvalues range roughly over $(1-\\sqrt{.5})^2=.09$ to $(1+\\sqrt{.5})^2=2.91$.",
          "**Sparse loading.** A sparse first component of $5$ genes out of $20{,}000$ is easier to interpret than a dense one.",
        ],
        mistakes: [
          "Treating the largest sample eigenvalue as significant without comparing to what pure noise gives.",
          "Using ordinary PCA on categorical data coded as numbers.",
          "Choosing the number of components by the share of variance alone when the data are very noisy.",
        ],
        formulas: [
          "PPCA: $\\hat\\sigma^2=\\frac{1}{p-k}\\sum_{j>k}\\lambda_j$",
          "Marchenko-Pastur edges: $(1\\pm\\sqrt{p/n})^2$ for $\\Sigma=I$",
          "kernel PCA: eigenvectors of the centered Gram matrix",
        ],
      },
      quiz: [
        mc("Basics", "The first principal component is the direction of", "greatest variance", ["smallest variance", "greatest mean", "greatest skewness"], "Subject to unit length."),
        mc("Basics", "The variances of the principal components are the", "eigenvalues of the covariance matrix", ["diagonal entries of the covariance matrix", "means", "correlations"], "$\\text{Var}(z_j)=\\lambda_j$."),
        mc("Key ideas", "The total variance equals", "the sum of the eigenvalues", ["the largest eigenvalue", "the determinant", "$1$"], "$\\text{tr}\\,\\Sigma=\\sum\\lambda_j$."),
        mc("Key ideas", "For variables in different units you should usually use", "the correlation matrix", ["the raw covariance matrix", "only the first variable", "no centering"], "Otherwise large-unit variables dominate."),
        mc("Worked examples", "For $\\Sigma=\\begin{pmatrix}4&2\\\\2&3\\end{pmatrix}$ the larger eigenvalue is", "$\\frac{7+\\sqrt{17}}{2}\\approx5.56$", ["$4$", "$7$", "$3.5$"], "Trace $7$, determinant $8$."),
        mc("Worked examples", "The first component there explains about", "$79\\%$ of the variance", ["$50\\%$", "$95\\%$", "$60\\%$"], "$5.56/7$."),
        mc("Worked examples", "With a correlation matrix of two variables with $r=.5$, the eigenvalues are", "$1.5$ and $.5$", ["$1$ and $1$", "$2$ and $0$", "$.5$ and $.5$"], "$1\\pm\\rho$.", true),
        mc("Theory and proofs", "The first principal direction solves", "$\\Sigma w=\\lambda w$ with the largest $\\lambda$", ["$w=\\mu$", "$\\Sigma w=0$", "$w^\\top w=0$"], "From the Lagrangian."),
        mc("Theory and proofs", "The expected squared error of the rank-$k$ approximation is", "$\\sum_{j>k}\\lambda_j$", ["$\\sum_{j\\leq k}\\lambda_j$", "$\\lambda_k$", "$0$"], "Variance in the discarded components."),
        mc("Theory and proofs", "The sample eigenvalues from an SVD of centered $\\tilde X$ are", "$d_j^2/(n-1)$", ["$d_j$", "$d_j/n$", "$d_j^3$"], "Since $\\tilde X^\\top\\tilde X=VD^2V^\\top$.", true),
        mc("Common mistakes", "The sign of a loading vector", "is arbitrary", ["is meaningful", "is always positive", "determines the variance"], "$v$ and $-v$ give the same axis."),
        mc("Common mistakes", "A component with large variance", "is not necessarily the best predictor of an outcome", ["always predicts best", "is always noise", "has $\\lambda=0$"], "Variance is not relevance."),
        mc("Common mistakes", "Forgetting to center the data before the SVD gives", "a first direction that points at the mean", ["exact PCA", "smaller eigenvalues", "uncorrelated variables"], "The mean dominates the uncentered second moment.", true),
        mc("Quick reference", "A scree plot is used to", "choose the number of components", ["test normality", "estimate the mean", "rotate loadings"], "Look for the elbow."),
        mc("Quick reference", "The Kaiser rule for a correlation matrix keeps components with eigenvalue", "above $1$", ["below $1$", "equal to $0$", "above $p$"], "Above the average variance of one standardized variable."),
      ],
    },
    {
      id: "factor-analysis-common-factors-rotation",
      subject: "Statistics",
      stage: "Graduate",
      title: "Factor Analysis: Common Factors, Uniqueness and Rotation",
      review: GRAD_NOTE,
      keywords: ["common factor model with uniquenesses", "communality and uniqueness of observed variables", "rotation indeterminacy of factor loadings", "varimax rotation simple structure", "degrees of freedom of the factor model", "latent variables explain correlations among observed variables", "heywood case negative unique variance", "factor scores by regression", "principal factor versus maximum likelihood factor analysis", "one factor model with three indicators"],
      intro: [
        "Suppose scores on several tests are all correlated. **Factor analysis** proposes a reason: each test measures a few unobserved **common factors** (say verbal and mathematical ability) plus something **unique** to that test. The correlations among the tests are then explained by the factors.",
        "Formally, $x=\\mu+\\Lambda f+\\varepsilon$, where $f$ is a vector of $m<p$ latent factors, $\\Lambda$ is the $p\\times m$ matrix of **loadings**, and $\\varepsilon$ is a vector of unique errors that are uncorrelated with each other. This is a **model** for the covariance matrix, unlike PCA, which is only a rotation of the data.",
        "A fitted factor model gives loadings, communalities and uniquenesses. Because loadings are determined only up to rotation, interpretation relies on choosing a rotation that makes them easy to read.",
      ],
      key: [
        "**Model:** $x=\\mu+\\Lambda f+\\varepsilon$ with $f\\sim(0,I_m)$, $\\varepsilon\\sim(0,\\Psi)$, $\\Psi=\\text{diag}(\\psi_1,\\dots,\\psi_p)$, and $f$ independent of $\\varepsilon$.",
        "**Covariance structure:** $\\Sigma=\\Lambda\\Lambda^\\top+\\Psi$.",
        "**Communality** $h_i^2=\\sum_j\\lambda_{ij}^2$ (the part of $\\text{Var}(x_i)$ due to the common factors) and **uniqueness** $\\psi_i$, with $\\sigma_{ii}=h_i^2+\\psi_i$.",
        "**Rotation:** $\\Lambda$ and $\\Lambda Q$ ($Q$ orthogonal) give the same $\\Sigma$; **varimax** picks the rotation that makes each variable load highly on few factors.",
        "**Factor scores:** $\\hat f=\\Lambda^\\top\\Sigma^{-1}(x-\\mu)$ (regression method).",
      ],
      theory: [
        "**Common versus total variance.** PCA explains total variance, including each variable's unique noise. Factor analysis explains only the **shared** variance: the off-diagonal entries of $\\Sigma$ are fit by $\\Lambda\\Lambda^\\top$, and the diagonal is split into communality and uniqueness.",
        "**Identifiability.** Only $\\Lambda\\Lambda^\\top$ is determined by $\\Sigma$, not $\\Lambda$ itself, so any orthogonal rotation of the loadings fits equally well. Choosing a rotation is a matter of interpretability, not of statistics. **Oblique** rotations also allow correlated factors.",
        "**How many factors.** The number of free parameters must not exceed the number of covariances. Beyond that, choose $m$ by likelihood ratio tests, information criteria, parallel analysis or interpretability. Too many factors can give a **Heywood case**: an estimated uniqueness of zero or below.",
        "**Estimation.** The common methods are principal factor (iterate PCA on the correlation matrix with communalities on the diagonal) and maximum likelihood (assuming normality, with a likelihood ratio test of fit).",
      ],
      proofs: [
        "**Covariance structure.** Since $f$ and $\\varepsilon$ are uncorrelated, $\\text{Cov}(x)=\\Lambda\\text{Cov}(f)\\Lambda^\\top+\\text{Cov}(\\varepsilon)=\\Lambda\\Lambda^\\top+\\Psi$. The diagonal says $\\sigma_{ii}=\\sum_j\\lambda_{ij}^2+\\psi_i=h_i^2+\\psi_i$.",
        "**Rotation invariance.** If $Q$ is orthogonal ($QQ^\\top=I$) then $(\\Lambda Q)(\\Lambda Q)^\\top=\\Lambda QQ^\\top\\Lambda^\\top=\\Lambda\\Lambda^\\top$, so $\\Lambda Q$ with factors $Q^\\top f$ (still uncorrelated, unit variance) gives the same $\\Sigma$ and the same communalities: $h_i^2$ is the squared length of row $i$ of $\\Lambda$.",
        "**One factor, three variables.** With $m=1$, $r_{ij}=\\lambda_i\\lambda_j$. Hence $\\frac{r_{12}r_{13}}{r_{23}}=\\frac{\\lambda_1\\lambda_2\\lambda_1\\lambda_3}{\\lambda_2\\lambda_3}=\\lambda_1^2$, so the loadings are identified (up to a common sign) from the three correlations.",
        "**Parameter count.** $\\Sigma$ has $\\frac{p(p+1)}2$ distinct entries. The model has $pm+p$ parameters, less $\\frac{m(m-1)}{2}$ restrictions needed to fix the rotation. The degrees of freedom are $\\frac{p(p+1)}{2}-pm-p+\\frac{m(m-1)}2=\\frac12\\left[(p-m)^2-(p+m)\\right]$. For $p=3,m=1$ this is $0$ (just identified); for $p=6,m=2$ it is $4$.",
        "**Regression factor scores.** $(x,f)$ is jointly normal with $\\text{Cov}(x,f)=\\Lambda$ (since $\\text{Cov}(\\Lambda f+\\varepsilon,f)=\\Lambda$). The conditional mean formula gives $E[f\\mid x]=\\Lambda^\\top\\Sigma^{-1}(x-\\mu)$ and $\\text{Var}(f\\mid x)=I-\\Lambda^\\top\\Sigma^{-1}\\Lambda$. An equivalent form is $\\text{Var}(f\\mid x)=(I+\\Lambda^\\top\\Psi^{-1}\\Lambda)^{-1}$.",
        "**Bounds on loadings.** Each communality satisfies $h_i^2\\leq\\sigma_{ii}$ because $\\psi_i\\geq0$; for standardized variables $|\\lambda_{ij}|\\leq1$. An estimate that violates this ($\\hat\\psi_i\\leq0$) is a Heywood case, a sign of too many factors, too little data or a misspecified model.",
      ],
      example: [
        "**A one-factor model.** For three tests with loadings $\\lambda=(.9,.8,.6)$ on standardized variables, the implied correlations are $r_{12}=.72$, $r_{13}=.54$, $r_{23}=.48$.",
        "**Recovering the loadings.** From the correlations alone, $\\lambda_1^2=\\frac{.72\\times.54}{.48}=.81$, so $\\lambda_1=.9$; then $\\lambda_2=\\frac{.72}{.9}=.8$ and $\\lambda_3=\\frac{.54}{.9}=.6$.",
        "**Communalities and uniquenesses.** $h^2=(.81,.64,.36)$ and $\\psi=1-h^2=(.19,.36,.64)$. The first test is mostly factor, the third mostly unique.",
        "**Factor scores.** The posterior variance of the factor is $\\left(1+\\sum\\frac{\\lambda_i^2}{\\psi_i}\\right)^{-1}=\\frac1{1+4.26+1.78+.56}=\\frac{1}{7.60}=.132$, so the three tests together predict the factor with $R^2=.87$.",
        "**A rotation.** A variable with loadings $(.70,.50)$ on two factors has communality $.49+.25=.74$. After an orthogonal rotation by $30^\\circ$ its loadings become $(.70\\cos30^\\circ+.50\\sin30^\\circ,\\ -.70\\sin30^\\circ+.50\\cos30^\\circ)=(.856,.083)$: communality $.733+.007=.74$ is unchanged, but now it is clearly a variable of the first factor.",
        "**Degrees of freedom.** With $p=6$ tests and $m=2$ factors, $\\frac12[(6-2)^2-(6+2)]=4$, so the model can be tested; with $p=3$ and $m=2$, it is $\\frac12[1-5]<0$: too many parameters.",
      ],
      mistakes: [
        "Treating factors as **observed**: they are latent, and loadings are not unique until a rotation is fixed.",
        "Comparing loadings from **different rotations** and calling them different findings.",
        "Using PCA output as if it were a **factor model** (PCA components include unique variance).",
        "Extracting **too many factors** and getting Heywood cases or uninterpretable loadings.",
        "Interpreting a factor as a **cause** with a name just because several loadings are large.",
      ],
      formulas: [
        "$x=\\mu+\\Lambda f+\\varepsilon$; $\\Sigma=\\Lambda\\Lambda^\\top+\\Psi$; $h_i^2+\\psi_i=\\sigma_{ii}$",
        "$\\Lambda\\to\\Lambda Q$, $QQ^\\top=I$ leaves $\\Sigma$ unchanged",
        "$\\text{df}=\\frac12\\left[(p-m)^2-(p+m)\\right]$",
        "$\\hat f=\\Lambda^\\top\\Sigma^{-1}(x-\\mu)$; $\\text{Var}(f\\mid x)=(I+\\Lambda^\\top\\Psi^{-1}\\Lambda)^{-1}$",
      ],
      deep: {
        intro: [
          "**Confirmatory factor analysis.** Instead of rotating freely, specify in advance which variables load on which factors (set other loadings to zero) and test the fit. This is the measurement part of structural equation models.",
          "**Oblique rotation.** Allowing correlated factors ($\\text{Cov}(f)=\\Phi$) changes the model to $\\Sigma=\\Lambda\\Phi\\Lambda^\\top+\\Psi$, and the pattern and structure matrices differ.",
          "**Model fit.** Fit statistics include the likelihood ratio $\\chi^2$, RMSEA and CFI. Large samples reject nearly every simple model, so judge fit by several measures and by substance.",
        ],
        key: [
          "**CFA:** loadings fixed to zero by theory; test the pattern.",
          "**Oblique:** $\\Sigma=\\Lambda\\Phi\\Lambda^\\top+\\Psi$ with correlated factors.",
          "**Fit indices:** $\\chi^2$, RMSEA, CFI.",
        ],
        example: [
          "**CFA.** Six items are specified so items $1$ to $3$ load only on verbal and items $4$ to $6$ only on math; the correlation of the two factors is estimated.",
          "**Oblique.** Verbal and math ability correlated at $.5$ give implied item correlations across the factors of $\\lambda_i\\lambda_j(.5)$.",
          "**Large $n$.** With $n=5000$, a nearly perfect factor model can still give a significant $\\chi^2$.",
        ],
        mistakes: [
          "Using orthogonal rotation when the factors are plausibly correlated.",
          "Treating a significant $\\chi^2$ in a huge sample as proof of a bad model.",
          "Letting the software add cross-loadings until the fit is good (overfitting).",
        ],
        formulas: [
          "oblique: $\\Sigma=\\Lambda\\Phi\\Lambda^\\top+\\Psi$",
          "implied correlation across factors: $\\lambda_{i1}\\phi_{12}\\lambda_{j2}$",
          "RMSEA $=\\sqrt{\\max\\left(\\frac{\\chi^2-\\text{df}}{\\text{df}(n-1)},0\\right)}$",
        ],
      },
      quiz: [
        mc("Basics", "Factor analysis models the observed variables as", "loadings times latent factors plus unique errors", ["a sum of eigenvectors", "a regression on time", "a mixture of two normals"], "$x=\\mu+\\Lambda f+\\varepsilon$."),
        mc("Basics", "A variable's communality is", "the part of its variance due to the common factors", ["its mean", "its total variance", "its unique variance"], "$h_i^2=\\sum_j\\lambda_{ij}^2$."),
        mc("Key ideas", "The implied covariance matrix is", "$\\Lambda\\Lambda^\\top+\\Psi$", ["$\\Lambda+\\Psi$", "$\\Lambda^\\top\\Psi$", "$\\Psi^{-1}$"], "Uncorrelated factors and errors."),
        mc("Key ideas", "Rotating the loadings by an orthogonal matrix", "leaves the fit and communalities unchanged", ["changes the covariance model", "changes the data", "removes a factor"], "$\\Lambda QQ^\\top\\Lambda^\\top=\\Lambda\\Lambda^\\top$."),
        mc("Worked examples", "For loadings $(.9,.8,.6)$ the correlation $r_{23}$ is", "$.48$", ["$.72$", "$.54$", "$1.4$"], "$.8\\times.6$."),
        mc("Worked examples", "The uniqueness of the first test is", "$.19$", ["$.81$", "$.9$", "$.1$"], "$1-.9^2$."),
        mc("Worked examples", "The degrees of freedom for $p=6$, $m=2$ are", "$4$", ["$0$", "$8$", "$16$"], "$\\frac12[(4)^2-8]$.", true),
        mc("Theory and proofs", "In the one-factor model $\\frac{r_{12}r_{13}}{r_{23}}$ equals", "$\\lambda_1^2$", ["$\\lambda_1$", "$\\psi_1$", "$1$"], "The loadings cancel except $\\lambda_1^2$."),
        mc("Theory and proofs", "The regression factor score is", "$\\Lambda^\\top\\Sigma^{-1}(x-\\mu)$", ["$\\Lambda x$", "$\\Psi(x-\\mu)$", "$x^\\top x$"], "The conditional mean $E[f\\mid x]$."),
        mc("Theory and proofs", "A Heywood case is", "an estimated uniqueness of zero or below", ["a perfect rotation", "a singular $\\Lambda$", "a correlation above $1$ in the data"], "A symptom of too many factors or poor fit.", true),
        mc("Common mistakes", "Factor analysis versus PCA: only factor analysis", "separates common from unique variance", ["uses eigenvalues", "uses the correlation matrix", "has loadings"], "PCA keeps unique variance in its components."),
        mc("Common mistakes", "Two different rotations of the same fit give", "equivalent models, not different findings", ["contradictory results", "different communalities", "different fits"], "They differ only in interpretability."),
        mc("Common mistakes", "A large loading on a factor proves", "only that the variable is related to the factor, not that it is the cause", ["causation", "independence", "normality"], "Names are interpretations.", true),
        mc("Quick reference", "Varimax rotation aims for", "simple structure: few large loadings per variable", ["equal loadings", "zero uniquenesses", "correlated factors"], "Each variable loads highly on few factors."),
        mc("Quick reference", "The number of factors is limited because", "the model's parameters cannot exceed the covariance entries", ["factors must be orthogonal", "$\\Psi$ must be identity", "data must be binary"], "Degrees of freedom must be nonnegative."),
      ],
    },
  );

  // ----- Figures -----

  const logisticLink = (() => {
    const c = chart({ x: [-6, 6], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const expit = (e) => 1 / (1 + Math.exp(-e));
    return c.wrap(c.axes({ xlabel: "linear predictor η = xᵀβ (any real number)", ylabel: "mean μ", origin: false, xticks: [[-4], [-2], [0], [2], [4]], yticks: [[0.5], [1]] }) +
      c.curve(expit, "fg-a", { from: -6, to: 6 }) + c.line(-6, 0.5, 6, 0.5, "fg-grid", true) + c.point(0, 0.5, "fg-dot", 5) +
      c.text(0.4, 0.44, "η = 0: μ = 0.5", label("fg-t", "start", 11)) + c.text(-5.8, 0.86, "logit link: η = ln(μ/(1−μ))", label("fg-tb", "start", 11)) + c.text(-5.8, 0.77, "μ always stays in (0, 1)", label("fg-tb", "start", 11)),
      "The logistic mean function: the mean mu rises in an S shape from near zero to near one as the linear predictor eta goes from minus six to six, passing through one half at eta equal to zero");
  })();
  const irlsSteps = (() => {
    const c = chart({ x: [-0.3, 3.5], y: [-1.05, 0.15], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const pts = [[0, 0], [1, -0.8], [2, -0.8469], [3, -0.8473]];
    let inner = c.axes({ xlabel: "IRLS iteration", ylabel: "estimate of β", origin: false, xticks: [[0], [1], [2], [3]], yticks: [[0], [-0.5], [-1]] }) +
      c.line(-0.3, -0.8473, 3.5, -0.8473, "fg-b", true);
    for (let i = 0; i < pts.length - 1; i++) inner += c.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], "fg-a");
    pts.forEach(([x, y]) => { inner += c.point(x, y, "fg-dot", 5); });
    inner += c.text(0.1, 0.07, "start: β = 0", label("fg-t", "start", 11)) + c.text(1.1, -0.72, "−0.8000", label("fg-t", "start", 11)) + c.text(3.4, -0.95, "converged: −0.8473 = ln(.3/.7)", label("fg-tb", "end", 11));
    return c.wrap(inner, "The IRLS estimate for an intercept only logistic model with three successes in ten trials: zero at the start, minus point eight after one step, minus point eight four six nine after two and minus point eight four seven three after three, which equals the maximum likelihood estimate");
  })();
  FIGURES["generalized-linear-models-link-functions-deviance"] = [
    { section: "Key ideas", caption: "A link function maps the restricted mean (here between 0 and 1) to a linear predictor that can be any number.", svg: logisticLink },
    { section: "Worked examples", caption: "IRLS reaches the maximum likelihood estimate in three steps.", svg: irlsSteps },
  ];

  const pcaEllipse = (() => {
    const c = chart({ x: [-5.5, 5.5], y: [-4.2, 4.2], pad: { l: 40, r: 16, t: 28, b: 36 } });
    const s1 = Math.sqrt(5.5616), s2 = Math.sqrt(1.4384), v1 = [0.7882, 0.6154], v2 = [-0.6154, 0.7882];
    const pts = [];
    for (let k = 0; k <= 72; k++) {
      const t = (k / 72) * 2 * Math.PI;
      pts.push([2 * (s1 * Math.cos(t) * v1[0] + s2 * Math.sin(t) * v2[0]), 2 * (s1 * Math.cos(t) * v1[1] + s2 * Math.sin(t) * v2[1])]);
    }
    return c.wrap(c.axes({ xlabel: "x₁", ylabel: "x₂", xticks: [[-4], [4]], yticks: [[-3], [3]] }) +
      path(polyPath(c, pts), "fg-grid") + c.line(-5.2 * v1[0], -5.2 * v1[1], 5.2 * v1[0], 5.2 * v1[1], "fg-a") + c.line(-3.3 * v2[0], -3.3 * v2[1], 3.3 * v2[0], 3.3 * v2[1], "fg-b", true) +
      c.text(5.3, 3.3, "PC1: variance 5.56 (79%)", label("fg-ta", "end", 11)) + c.text(-5.2, 3.0, "PC2: variance 1.44", label("fg-tb", "start", 11)) + c.text(5.2, -3.55, "ellipse: 2 standard deviations", label("fg-tm", "end", 10)),
      "An elongated ellipse tilted about thirty eight degrees above the horizontal, the two standard deviation contour of a bivariate distribution with covariance four, two, two, three, with the first principal axis along its long direction and the second, perpendicular axis dashed");
  })();
  const scree = (() => {
    const c = chart({ x: [0.3, 4.9], y: [0, 3], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const vals = [2.4, 1.0, 0.4, 0.2], shares = ["60%", "25%", "10%", "5%"], cum = ["60%", "85%", "95%", "100%"];
    let inner = c.axes({ xlabel: "principal component", ylabel: "eigenvalue", origin: false, xticks: [[1], [2], [3], [4]], yticks: [[1], [2], [3]] }) + c.line(0.3, 1, 4.9, 1, "fg-b", true);
    vals.forEach((v, i) => { inner += c.rect(i + 1 - 0.28, 0, i + 1 + 0.28, v, "fg-fill-a") + c.text(i + 1, v + 0.2, shares[i] + " (cum. " + cum[i] + ")", label("fg-t", "middle", 10)); });
    inner += c.text(4.85, 1.12, "eigenvalue = 1 (Kaiser)", label("fg-tb", "end", 10));
    return c.wrap(inner, "A scree plot of four eigenvalues, 2.4, 1.0, 0.4 and 0.2, explaining 60, 25, 10 and 5 percent of the variance, with a dashed horizontal line at eigenvalue one");
  })();
  FIGURES["principal-component-analysis-eigendecomposition"] = [
    { section: "Key ideas", caption: "The principal axes are the eigenvectors; the spread along each is its eigenvalue.", svg: pcaEllipse },
    { section: "Worked examples", caption: "A scree plot: two components keep 85% of the variance.", svg: scree },
  ];

  const factorPath = (() => {
    let inner = text(300, 18, "One common factor and three tests (standardized)", label("fg-ta", "middle", 13)) + circle(90, 120, 32, "fg-box") + text(90, 125, "factor", label("fg-t", "middle", 13));
    [[48, ".9", "Test 1", ".19"], [120, ".8", "Test 2", ".36"], [192, ".6", "Test 3", ".64"]].forEach(([y, lam, name, psi]) => {
      const y0 = 120 + (y - 120) * 0.35, yMid = y0 + (y - y0) * 0.72;
      inner += arrow(122, y0, 300, y, "fg-a") + rect(305, y - 16, 80, 32, "fg-box", 4) + text(345, y + 5, name, label("fg-t", "middle", 12)) +
        text(250, yMid - 7, "loading " + lam, label("fg-ta", "middle", 11)) +
        arrow(480, y, 388, y, "fg-b") + text(490, y + 4, "unique " + psi, label("fg-tb", "start", 11));
    });
    return FG.svg(inner, "A path diagram: one common factor sends arrows with loadings point nine, point eight and point six to three tests, and each test also receives its own unique error with variances point one nine, point three six and point six four", { w: 600, h: 230 });
  })();
  const rotation = (() => {
    const c = chart({ w: 330, h: 324, x: [-0.4, 1.1], y: [-0.4, 1.1], pad: { l: 36, r: 16, t: 16, b: 30 } });
    const cs = Math.cos(Math.PI / 6), sn = Math.sin(Math.PI / 6);
    return c.wrap(c.axes({ xlabel: "loading on factor 1", ylabel: "loading on factor 2", xticks: [[0.5], [1]], yticks: [[0.5], [1]] }) +
      c.line(-0.3 * cs, -0.3 * sn, 1.05 * cs, 1.05 * sn, "fg-b", true) + c.line(0.3 * sn, -0.3 * cs, -0.5 * sn, 0.5 * cs, "fg-b", true) +
      c.line(0, 0, 0.7, 0.5, "fg-a") + c.point(0.7, 0.5, "fg-dot", 5) +
      c.text(0.66, 0.58, "(.70, .50)", label("fg-t", "end", 11)) + c.text(1.0, 0.7, "rotated", label("fg-tb", "end", 11)) + c.text(1.0, 0.62, "factor 1′", label("fg-tb", "end", 11)) +
      c.text(1.08, -0.16, "rotated axes: (.86, .08)", label("fg-tm", "end", 10)),
      "A point with loadings point seven and point five on two original axes, with a second pair of dashed axes rotated by thirty degrees, along which the same point has coordinates point eight six and point zero eight");
  })();
  FIGURES["factor-analysis-common-factors-rotation"] = [
    { section: "Key ideas", caption: "Each test is a loading times the common factor plus a unique part.", svg: factorPath },
    { section: "Worked examples", caption: "Rotating the axes by 30° changes the loadings but not the fit (the communality is the squared length, 0.74).", svg: rotation },
  ];
})();
