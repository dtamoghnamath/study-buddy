// Built-in topics (Statistics, undergraduate, batch 3: regression): multiple regression and diagnostics,
// logistic regression, model selection.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "multiple-regression-and-diagnostics",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Multiple Regression and Diagnostics: Matrices, Leverage and Collinearity",
      keywords: ["multiple linear regression with several predictors", "ordinary least squares in matrix form", "normal equations x transpose x", "hat matrix and leverage", "variance inflation factor and collinearity", "adjusted r squared for several predictors", "omitted variable bias formula", "residual plots and model assumptions", "interpreting a partial regression coefficient", "t test for one coefficient and f test for the whole model", "influential observations and cooks distance"],
      intro: [
        "**Multiple regression** models a response $y$ using several predictors at once: $y=\\beta_0+\\beta_1x_1+\\dots+\\beta_kx_k+\\varepsilon$. In matrix form, $\\mathbf y=X\\boldsymbol\\beta+\\boldsymbol\\varepsilon$, where $X$ has a column of ones and one column per predictor.",
        "Each coefficient $\\beta_j$ is a **partial** effect: the expected change in $y$ for a one-unit increase in $x_j$ **holding the other predictors fixed**. This is why a coefficient can change, even change sign, when another predictor is added.",
        "A fitted model is only trustworthy if its assumptions roughly hold: a linear form, independent errors with constant variance, and (for small samples) roughly normal errors. **Diagnostics** (residual plots, leverage, collinearity checks) look for violations.",
      ],
      key: [
        "**Least squares:** $\\hat{\\boldsymbol\\beta}=(X^TX)^{-1}X^T\\mathbf y$, which solves the normal equations $X^TX\\hat{\\boldsymbol\\beta}=X^T\\mathbf y$.",
        "**Sampling variability:** $\\text{Var}(\\hat{\\boldsymbol\\beta})=\\sigma^2(X^TX)^{-1}$, estimated with $s^2=\\frac{\\text{SSE}}{n-p}$ where $p=k+1$ is the number of coefficients.",
        "**Fit:** $R^2=1-\\frac{\\text{SSE}}{\\text{SST}}$ never decreases when predictors are added; **adjusted** $R^2=1-\\frac{\\text{SSE}/(n-p)}{\\text{SST}/(n-1)}$ penalizes extra predictors.",
        "**Leverage:** $h_{ii}$, the diagonal of the hat matrix $H=X(X^TX)^{-1}X^T$, measures how far point $i$ is from the center of the predictors. $\\sum h_{ii}=p$.",
        "**Collinearity:** if a predictor is nearly a combination of the others, $\\text{VIF}_j=\\frac{1}{1-R_j^2}$ is large and its coefficient is poorly determined.",
      ],
      theory: [
        "**Why matrices.** With many predictors the normal equations are a linear system, and $(X^TX)^{-1}X^T\\mathbf y$ solves them in one formula. It requires $X^TX$ to be invertible, which fails if one column is an exact combination of the others.",
        "**Reading a coefficient.** In $\\hat y=4.6+1.4x_1+0.43x_2$, the $1.4$ is the change in predicted $y$ per unit of $x_1$ with $x_2$ held constant. If $x_1$ and $x_2$ are correlated, this can differ greatly from the slope of a regression on $x_1$ alone.",
        "**Two kinds of tests.** A $t$ test, $t=\\frac{\\hat\\beta_j}{\\text{SE}(\\hat\\beta_j)}$ with $n-p$ degrees of freedom, tests one coefficient given the others. The $F$ test tests whether **all** slopes are zero: $F=\\frac{\\text{SSR}/k}{\\text{SSE}/(n-p)}$.",
        "**Diagnostics.** Plot residuals against fitted values: a curved pattern means a missing nonlinear term, a funnel means non-constant variance. High-leverage points can pull the fit toward themselves, and a point that is both high leverage and has a large residual is **influential** (measured by Cook's distance).",
      ],
      proofs: [
        "**The normal equations.** Minimize $\\text{SSE}(\\boldsymbol\\beta)=(\\mathbf y-X\\boldsymbol\\beta)^T(\\mathbf y-X\\boldsymbol\\beta)$. Setting the gradient $-2X^T(\\mathbf y-X\\boldsymbol\\beta)$ to zero gives $X^TX\\boldsymbol\\beta=X^T\\mathbf y$, so $\\hat{\\boldsymbol\\beta}=(X^TX)^{-1}X^T\\mathbf y$. The second derivative $2X^TX$ is positive definite when $X$ has full column rank, so this is a minimum.",
        "**Unbiasedness and variance.** Since $\\mathbf y=X\\boldsymbol\\beta+\\boldsymbol\\varepsilon$ with $E(\\boldsymbol\\varepsilon)=0$, $\\hat{\\boldsymbol\\beta}=\\boldsymbol\\beta+(X^TX)^{-1}X^T\\boldsymbol\\varepsilon$, so $E(\\hat{\\boldsymbol\\beta})=\\boldsymbol\\beta$. With $\\text{Var}(\\boldsymbol\\varepsilon)=\\sigma^2I$, $\\text{Var}(\\hat{\\boldsymbol\\beta})=(X^TX)^{-1}X^T(\\sigma^2I)X(X^TX)^{-1}=\\sigma^2(X^TX)^{-1}$.",
        "**The hat matrix.** $\\hat{\\mathbf y}=X\\hat{\\boldsymbol\\beta}=H\\mathbf y$ with $H=X(X^TX)^{-1}X^T$. Then $H^2=X(X^TX)^{-1}X^TX(X^TX)^{-1}X^T=H$ and $H^T=H$, so $H$ is a projection. Its trace is $\\text{tr}(H)=\\text{tr}\\left[(X^TX)^{-1}X^TX\\right]=\\text{tr}(I_p)=p$, so $\\sum h_{ii}=p$. Also $h_{ii}=\\sum_jH_{ij}^2\\geq h_{ii}^2$, hence $0\\leq h_{ii}\\leq1$.",
        "**$R^2$ never decreases.** Adding a predictor enlarges the set of fitted functions, and least squares picks the best in the set (set the new coefficient to $0$ to recover the old fit). So $\\text{SSE}$ cannot increase and $R^2$ cannot decrease, even if the new predictor is pure noise. Adjusted $R^2$ can decrease because it divides by $n-p$.",
        "**Variance inflation.** For predictor $j$, $\\text{Var}(\\hat\\beta_j)=\\frac{\\sigma^2}{(1-R_j^2)\\sum(x_{ij}-\\bar x_j)^2}$, where $R_j^2$ is from regressing $x_j$ on the other predictors. The factor $\\frac1{1-R_j^2}$ is the VIF. With two predictors correlated at $r=.9$, $\\text{VIF}=\\frac{1}{1-.81}=5.26$, so standard errors are $\\sqrt{5.26}\\approx2.3$ times larger than with uncorrelated predictors.",
        "**Omitted variable bias.** Suppose the truth is $y=\\beta_1x_1+\\beta_2x_2+\\varepsilon$ but we regress $y$ on $x_1$ alone. Write $x_2=\\delta x_1+u$ (the regression of $x_2$ on $x_1$). Then $y=(\\beta_1+\\beta_2\\delta)x_1+\\beta_2u+\\varepsilon$, so the slope estimates $\\beta_1+\\beta_2\\delta$, not $\\beta_1$. The bias $\\beta_2\\delta$ vanishes only if $x_2$ has no effect or is unrelated to $x_1$.",
      ],
      example: [
        "Five points with predictors $x_1=-2,-1,0,1,2$ and $x_2=2,-1,-2,-1,2$ (both centered and uncorrelated with each other) and responses $y=3,2,4,6,8$. Because the predictors are orthogonal, each slope is a simple ratio: $\\hat\\beta_1=\\frac{\\sum x_1y}{\\sum x_1^2}=\\frac{14}{10}=1.4$ and $\\hat\\beta_2=\\frac{\\sum x_2y}{\\sum x_2^2}=\\frac{6}{14}=0.429$, with intercept $\\bar y=4.6$.",
        "The residuals are $0.34,-0.77,0.26,0.43,-0.26$ (summing to $0$), so $\\text{SSE}\\approx1.03$. With $\\text{SST}=23.2$, $R^2=1-\\frac{1.03}{23.2}\\approx.956$. There are $n-p=5-3=2$ degrees of freedom, so $s^2\\approx.514$ and $s\\approx.717$.",
        "Standard errors: $\\text{SE}(\\hat\\beta_1)=\\frac{s}{\\sqrt{10}}\\approx.227$, so $t\\approx6.2$; $\\text{SE}(\\hat\\beta_2)=\\frac{s}{\\sqrt{14}}\\approx.192$, so $t\\approx2.2$. Adjusted $R^2=1-(1-.956)\\cdot\\frac42\\approx.911$.",
        "Leverages $h_{ii}=\\frac15+\\frac{x_1^2}{10}+\\frac{x_2^2}{14}$ are $.886,.371,.486,.371,.886$, which sum to $3=p$. The ends of the data have the highest leverage.",
      ],
      mistakes: [
        "Reading a coefficient as the effect of $x_j$ **without** remembering that the others are held fixed.",
        "Judging a model by $R^2$ alone: it rises with every added predictor.",
        "Dropping a predictor because its $t$ test is not significant when it is **collinear** with another: both may matter, and neither shows significance.",
        "Treating a significant coefficient as proof of **causation**.",
        "Ignoring residual plots and **extrapolating** outside the range of the data.",
      ],
      formulas: [
        "$\\hat{\\boldsymbol\\beta}=(X^TX)^{-1}X^T\\mathbf y$; $\\text{Var}(\\hat{\\boldsymbol\\beta})=\\sigma^2(X^TX)^{-1}$; $s^2=\\frac{\\text{SSE}}{n-p}$",
        "$H=X(X^TX)^{-1}X^T$; $\\sum h_{ii}=p$; $0\\leq h_{ii}\\leq1$",
        "$R^2_{\\text{adj}}=1-\\frac{\\text{SSE}/(n-p)}{\\text{SST}/(n-1)}$; $F=\\frac{\\text{SSR}/k}{\\text{SSE}/(n-p)}$",
        "$\\text{VIF}_j=\\frac1{1-R_j^2}$; omitted variable: slope estimates $\\beta_1+\\beta_2\\delta$",
      ],
      deep: {
        intro: [
          "**Gauss-Markov.** Among all linear unbiased estimators of $\\boldsymbol\\beta$, least squares has the smallest variance, assuming uncorrelated errors with equal variance. It needs no normality.",
          "**Residual types.** Raw residuals have unequal variances, $\\text{Var}(e_i)=\\sigma^2(1-h_{ii})$. **Studentized** residuals divide by $s\\sqrt{1-h_{ii}}$ so they can be compared.",
          "**Cook's distance.** $D_i=\\frac{e_i^2}{ps^2}\\cdot\\frac{h_{ii}}{(1-h_{ii})^2}$ combines the size of the residual and the leverage, measuring how much the fit changes if point $i$ is removed.",
        ],
        key: [
          "**Gauss-Markov:** least squares is the best linear unbiased estimator.",
          "**Studentized residual:** $\\frac{e_i}{s\\sqrt{1-h_{ii}}}$.",
          "**Cook's distance:** influence = residual size times leverage.",
        ],
        example: [
          "**Residual variance.** A point with $h_{ii}=.886$ has residual variance only $.114\\sigma^2$: the fit is pulled close to it, hiding its error.",
          "**Studentized.** For the first point, $e_1=.34$, so $\\frac{.34}{.717\\sqrt{1-.886}}=\\frac{.34}{.242}\\approx1.4$.",
          "**Cook.** A point with a moderate residual but extreme leverage can have a larger $D_i$ than a point with a big residual in the middle.",
        ],
        mistakes: [
          "Using raw residuals to spot outliers without accounting for leverage.",
          "Deleting influential points without investigating why they are unusual.",
          "Assuming Gauss-Markov requires normal errors.",
        ],
        formulas: [
          "$\\text{Var}(e_i)=\\sigma^2(1-h_{ii})$",
          "$r_i=\\frac{e_i}{s\\sqrt{1-h_{ii}}}$",
          "$D_i=\\frac{e_i^2}{ps^2}\\frac{h_{ii}}{(1-h_{ii})^2}$",
        ],
      },
      quiz: [
        mc("Basics", "In multiple regression, a coefficient $\\beta_j$ is the expected change in $y$ for a one-unit increase in $x_j$", "holding the other predictors fixed", ["ignoring the other predictors", "for all values of $y$", "only when $R^2=1$"], "A partial effect."),
        mc("Basics", "The least squares estimate in matrix form is", "$(X^TX)^{-1}X^T\\mathbf y$", ["$X^T\\mathbf y$", "$(XX^T)\\mathbf y$", "$X^{-1}\\mathbf y$"], "The solution of the normal equations."),
        mc("Key ideas", "The residual degrees of freedom in a model with $p$ coefficients are", "$n-p$", ["$n$", "$p$", "$n+p$"], "Used in $s^2=\\frac{\\text{SSE}}{n-p}$."),
        mc("Key ideas", "A large VIF for a predictor means it is", "nearly a combination of the other predictors", ["unrelated to $y$", "an outlier", "always significant"], "Its coefficient is poorly determined."),
        mc("Worked examples", "For the five-point example, $\\hat\\beta_1=$", "$1.4$", ["$0.43$", "$14$", "$4.6$"], "$\\frac{14}{10}$."),
        mc("Worked examples", "There $R^2\\approx$", "$.956$", ["$.5$", "$1.03$", "$.044$"], "$1-\\frac{1.03}{23.2}$."),
        mc("Worked examples", "The leverages of the five points add to", "$3$", ["$1$", "$5$", "$.6$"], "$\\sum h_{ii}=p=3$.", true),
        mc("Theory and proofs", "The normal equations come from", "setting the gradient of the sum of squared errors to zero", ["maximizing $R^2$ by trial", "assuming normal errors", "dividing by $n$"], "$X^TX\\boldsymbol\\beta=X^T\\mathbf y$."),
        mc("Theory and proofs", "$\\text{Var}(\\hat{\\boldsymbol\\beta})=$", "$\\sigma^2(X^TX)^{-1}$", ["$\\sigma^2X^TX$", "$\\sigma^2/n$", "$(X^TX)\\sigma$"], "Under uncorrelated, equal-variance errors."),
        mc("Theory and proofs", "Why does $R^2$ never decrease when a predictor is added?", "setting its coefficient to $0$ reproduces the old fit, so least squares can only do as well or better", ["because $n$ grows", "because predictors are always useful", "because SST shrinks"], "Even for noise predictors.", true),
        mc("Common mistakes", "A good way to compare models with different numbers of predictors is", "adjusted $R^2$ or another penalized criterion, not $R^2$ alone", ["raw $R^2$", "the largest coefficient", "the number of predictors"], "$R^2$ always rises."),
        mc("Common mistakes", "Two highly collinear predictors can both have non-significant $t$ tests even though", "together they strongly predict $y$", ["neither affects $y$", "the data are invalid", "$F$ must be small"], "Their effects cannot be separated."),
        mc("Common mistakes", "A significant coefficient shows", "association given the other predictors, not causation", ["causation", "a large effect", "the model is correct"], "Confounders may be missing.", true),
        mc("Quick reference", "The leverage $h_{ii}$ always lies between", "$0$ and $1$", ["$-1$ and $1$", "$0$ and $p$", "$1$ and $n$"], "The hat matrix is a projection."),
        mc("Quick reference", "A curved pattern in a residual plot suggests", "a missing nonlinear term", ["constant variance", "perfect fit", "normal errors"], "The model form is wrong."),
      ],
    },
    {
      id: "logistic-regression-odds-and-likelihood",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Logistic Regression: Modeling a Yes/No Outcome with Odds",
      keywords: ["logistic regression for a binary outcome", "log odds and the logit link", "odds ratio from a logistic coefficient", "maximum likelihood fitting of logistic regression", "sigmoid function derivative", "score equations for logistic regression", "classification threshold sensitivity and specificity", "wald test and interval for an odds ratio", "log loss and cross entropy", "why linear regression fails for probabilities", "binary predictor logistic coefficient equals log odds ratio"],
      intro: [
        "**Logistic regression** models a **binary** outcome $Y\\in\\{0,1\\}$ (pass or fail, sick or healthy). Instead of predicting $Y$ directly, it models the **probability** $p=P(Y=1\\mid x)$.",
        "The model says that the **log-odds** are linear in the predictors: $\\ln\\frac{p}{1-p}=\\beta_0+\\beta_1x$. Solving for $p$ gives the S-shaped **logistic function** $p=\\frac{1}{1+e^{-(\\beta_0+\\beta_1x)}}$, which always lies between $0$ and $1$.",
        "Each coefficient has a clear meaning: increasing $x$ by one unit multiplies the **odds** of $Y=1$ by $e^{\\beta_1}$, the **odds ratio**. The coefficients are found by **maximum likelihood**, not least squares.",
      ],
      key: [
        "**Odds:** $\\frac{p}{1-p}$. **Log-odds (logit):** $\\ln\\frac{p}{1-p}=\\beta_0+\\beta_1x_1+\\dots$.",
        "**Probability:** $p=\\sigma(z)=\\frac{1}{1+e^{-z}}$ with $z=\\beta_0+\\beta_1x$; $\\sigma(0)=.5$ and $\\sigma'(z)=\\sigma(z)(1-\\sigma(z))$.",
        "**Odds ratio:** $e^{\\beta_1}$ is the factor by which the odds change per unit of $x$. $\\beta_1>0$ means the probability rises with $x$.",
        "**Fitting:** maximize the log-likelihood $\\sum[y_i\\ln p_i+(1-y_i)\\ln(1-p_i)]$; the score equations are $\\sum(y_i-p_i)x_{ij}=0$.",
        "**Classifying:** predict $Y=1$ when $p>c$ for a threshold $c$ (often $.5$, which is where $z=0$). Changing $c$ trades **sensitivity** against **specificity**.",
      ],
      theory: [
        "**Why not linear regression.** A straight line for $P(Y=1)$ eventually leaves $[0,1]$, and the errors cannot have constant variance because $\\text{Var}(Y)=p(1-p)$ changes with $p$. The logistic function keeps $p$ inside $(0,1)$ and its S-shape flattens at both ends.",
        "**The effect depends on where you are.** The log-odds change by a constant $\\beta_1$ per unit of $x$ and the odds by a constant **factor**, but the change in probability is largest near $p=.5$ (the slope of the curve is $\\beta_1p(1-p)$) and tiny near $0$ or $1$.",
        "**Inference.** For large samples $\\hat\\beta_j$ is approximately normal, so $z=\\frac{\\hat\\beta_j}{\\text{SE}}$ gives a Wald test, and $\\hat\\beta_j\\pm1.96\\,\\text{SE}$ exponentiated gives a confidence interval for the odds ratio.",
        "**Evaluating a classifier.** **Sensitivity** is the fraction of true $1$s caught and **specificity** the fraction of true $0$s correctly rejected. Accuracy alone is misleading when one class is rare: predicting $0$ for everyone is $99\\%$ accurate if only $1\\%$ are $1$s.",
      ],
      proofs: [
        "**Linear log-odds gives the logistic function.** If $\\ln\\frac{p}{1-p}=z$ then $\\frac{p}{1-p}=e^z$, so $p=e^z(1-p)$, $p(1+e^z)=e^z$ and $p=\\frac{e^z}{1+e^z}=\\frac{1}{1+e^{-z}}$.",
        "**Derivative of the logistic function.** With $\\sigma(z)=(1+e^{-z})^{-1}$, $\\sigma'(z)=\\frac{e^{-z}}{(1+e^{-z})^2}=\\frac{1}{1+e^{-z}}\\cdot\\frac{e^{-z}}{1+e^{-z}}=\\sigma(z)(1-\\sigma(z))$. Also $\\sigma(-z)=1-\\sigma(z)$, so the curve is symmetric about $(0,\\frac12)$.",
        "**The odds ratio.** The odds at $x+1$ are $e^{\\beta_0+\\beta_1(x+1)}=e^{\\beta_1}\\cdot e^{\\beta_0+\\beta_1x}$, so increasing $x$ by one unit multiplies the odds by $e^{\\beta_1}$, whatever the value of $x$.",
        "**The score equations.** The log-likelihood is $\\ell=\\sum[y_i\\ln p_i+(1-y_i)\\ln(1-p_i)]$ with $p_i=\\sigma(z_i)$. Since $\\frac{d\\ell_i}{dz_i}=\\left(\\frac{y_i}{p_i}-\\frac{1-y_i}{1-p_i}\\right)p_i(1-p_i)=y_i-p_i$, the chain rule gives $\\frac{\\partial\\ell}{\\partial\\beta_j}=\\sum(y_i-p_i)x_{ij}$. Setting these to zero, the fitted probabilities reproduce the data in the sense $\\sum y_i=\\sum\\hat p_i$ (using the intercept column).",
        "**The log-likelihood is concave.** The Hessian is $-\\sum p_i(1-p_i)\\mathbf x_i\\mathbf x_i^T$, which is negative semidefinite since $p_i(1-p_i)>0$. So any solution of the score equations is a global maximum, and Newton's method finds it. (If a predictor perfectly separates the classes, no finite maximum exists.)",
        "**A binary predictor gives the log odds ratio.** If $x\\in\\{0,1\\}$, the score equations force $\\hat p$ to equal the observed proportion in each group, so $e^{\\hat\\beta_1}=\\frac{\\hat p_1/(1-\\hat p_1)}{\\hat p_0/(1-\\hat p_0)}$, the sample odds ratio. Hence $\\hat\\beta_1=\\ln(\\text{OR})$.",
      ],
      example: [
        "**Study hours.** Suppose $\\hat\\beta_0=-4$ and $\\hat\\beta_1=0.8$ per hour. At $5$ hours, $z=-4+4=0$ so $p=.5$. At $3$ hours, $z=-1.6$ and $p=\\frac{1}{1+e^{1.6}}=\\frac1{5.95}=.168$. At $7$ hours, $z=1.6$ and $p=.832$.",
        "The odds ratio per hour is $e^{0.8}=2.23$: each extra hour more than doubles the odds of passing. Over two hours the odds multiply by $e^{1.6}=4.95$. The probability rises by $.332$ from $3$ to $5$ hours and by the same $.332$ from $5$ to $7$ (because the curve is symmetric about $5$ hours), yet a single extra hour changes it by about $.2$ near $5$ hours and by much less near $1$ or $9$.",
        "**Inference.** If $\\text{SE}(\\hat\\beta_1)=.25$, $z=\\frac{.8}{.25}=3.2$ (significant). A $95\\%$ interval for $\\beta_1$ is $.8\\pm.49=(.31,1.29)$, so the odds ratio lies in $(e^{.31},e^{1.29})=(1.36,3.63)$.",
        "**A binary predictor.** Of $100$ exposed people, $30$ have the outcome; of $100$ unexposed, $10$. The odds are $\\frac{30}{70}=.429$ and $\\frac{10}{90}=.111$, so $\\text{OR}=3.86$ and $\\hat\\beta_1=\\ln3.86=1.35$.",
      ],
      mistakes: [
        "Reading $e^{\\beta}$ as a change in **probability** rather than in **odds**.",
        "Saying the probability rises by a **constant amount** per unit of $x$.",
        "Judging a classifier by **accuracy** when the classes are very unbalanced.",
        "Using a **threshold of .5** automatically when the costs of the two errors differ.",
        "Ignoring **perfect separation**, where estimates blow up.",
      ],
      formulas: [
        "$\\ln\\frac{p}{1-p}=\\beta_0+\\beta_1x$; $p=\\frac{1}{1+e^{-(\\beta_0+\\beta_1x)}}$; $\\sigma'=\\sigma(1-\\sigma)$",
        "odds ratio per unit $=e^{\\beta_1}$; interval $e^{\\hat\\beta\\pm1.96\\,\\text{SE}}$",
        "$\\ell=\\sum[y_i\\ln p_i+(1-y_i)\\ln(1-p_i)]$; $\\frac{\\partial\\ell}{\\partial\\beta_j}=\\sum(y_i-p_i)x_{ij}$",
        "sensitivity $=\\frac{TP}{TP+FN}$; specificity $=\\frac{TN}{TN+FP}$",
      ],
      deep: {
        intro: [
          "**Generalized linear models.** Logistic regression is one example: a response distribution (Bernoulli) and a **link** function (the logit) connect the mean to a linear predictor. Poisson regression for counts uses a log link.",
          "**Log loss.** Minimizing the negative log-likelihood is the same as minimizing the **log loss** (cross-entropy) $-\\frac1n\\sum[y_i\\ln p_i+(1-y_i)\\ln(1-p_i)]$, which punishes confident wrong predictions heavily.",
          "**The ROC curve.** Plotting sensitivity against $1-$specificity as the threshold varies gives the ROC curve. The area under it, the **AUC**, is the probability that a random positive gets a higher score than a random negative.",
        ],
        key: [
          "**Link function:** connects the mean to the linear predictor.",
          "**Log loss:** the negative log-likelihood per observation.",
          "**AUC:** probability that a random positive is ranked above a random negative.",
        ],
        example: [
          "**Poisson.** Counts of accidents modeled with $\\ln\\mu=\\beta_0+\\beta_1x$.",
          "**Log loss.** If $y=1$ and the model said $p=.8$, the loss is $-\\ln.8=.223$; if it said $p=.1$, the loss is $-\\ln.1=2.30$.",
          "**AUC.** An AUC of $.5$ is no better than guessing and $1$ is perfect ranking.",
        ],
        mistakes: [
          "Treating AUC as accuracy at a threshold.",
          "Using a Poisson model for binary data.",
          "Comparing log loss across data sets with different class balance.",
        ],
        formulas: [
          "log loss $=-\\frac1n\\sum[y_i\\ln p_i+(1-y_i)\\ln(1-p_i)]$",
          "Poisson regression: $\\ln\\mu=\\mathbf x^T\\boldsymbol\\beta$",
          "ROC: sensitivity against $1-$specificity",
        ],
      },
      quiz: [
        mc("Basics", "Logistic regression models", "the probability of a binary outcome", ["a continuous response directly", "the mean of counts", "the variance"], "$P(Y=1\\mid x)$."),
        mc("Basics", "The log-odds in logistic regression are", "a linear function of the predictors", ["a probability", "constant", "always positive"], "$\\ln\\frac p{1-p}=\\beta_0+\\beta_1x$."),
        mc("Key ideas", "When $z=\\beta_0+\\beta_1x=0$, the probability is", "$.5$", ["$0$", "$1$", "$e$"], "$\\sigma(0)=\\frac12$."),
        mc("Key ideas", "A coefficient $\\beta_1=0.8$ means each unit of $x$ multiplies the odds by", "$e^{0.8}\\approx2.23$", ["$0.8$", "$1.8$", "$0.8^2$"], "The odds ratio."),
        mc("Worked examples", "With $\\beta_0=-4$, $\\beta_1=.8$, the probability at $x=5$ is", "$.5$", ["$.8$", "$.168$", "$.832$"], "$z=0$."),
        mc("Worked examples", "A group with outcome rates $30\\%$ and $10\\%$ has odds ratio about", "$3.86$", ["$3$", "$.33$", "$20$"], "$\\frac{.429}{.111}$."),
        mc("Worked examples", "A $95\\%$ interval for $\\beta_1$ of $(.31,1.29)$ corresponds to an odds ratio interval of about", "$(1.36,3.63)$", ["$(.31,1.29)$", "$(0,1)$", "$(2,4)$"], "Exponentiate the endpoints.", true),
        mc("Theory and proofs", "$\\sigma'(z)=$", "$\\sigma(z)(1-\\sigma(z))$", ["$\\sigma(z)^2$", "$1-\\sigma(z)$", "$e^{-z}$"], "Largest at $z=0$."),
        mc("Theory and proofs", "The score equations are", "$\\sum(y_i-p_i)x_{ij}=0$", ["$\\sum(y_i-\\bar y)=0$ only", "$\\sum p_i=n$", "$\\sum x_{ij}=0$"], "Residuals are orthogonal to the predictors."),
        mc("Theory and proofs", "The log-likelihood is concave, so", "a solution of the score equations is a global maximum", ["there are many maxima", "no maximum exists", "least squares is better"], "The Hessian is negative semidefinite.", true),
        mc("Common mistakes", "A logistic coefficient $\\beta$ should not be read as", "a constant change in probability per unit", ["a change in log-odds", "$\\ln(\\text{odds ratio})$", "a property of the odds"], "The probability change depends on $p$."),
        mc("Common mistakes", "For a rare outcome (1% positive), predicting everyone negative has accuracy", "$99\\%$, which is why accuracy misleads", ["$1\\%$", "$50\\%$", "$0\\%$"], "Use sensitivity and specificity."),
        mc("Common mistakes", "If a predictor perfectly separates the classes, the maximum likelihood estimate", "does not exist (coefficients diverge)", ["is zero", "is exactly $1$", "is unaffected"], "Likelihood keeps increasing.", true),
        mc("Quick reference", "Sensitivity is", "$\\frac{TP}{TP+FN}$", ["$\\frac{TN}{TN+FP}$", "$\\frac{TP}{TP+FP}$", "$\\frac{TP+TN}{n}$"], "The fraction of real positives found."),
        mc("Quick reference", "Raising the threshold $c$ for predicting $Y=1$ generally", "lowers sensitivity and raises specificity", ["raises both", "lowers both", "changes nothing"], "Fewer positive predictions."),
      ],
    },
    {
      id: "model-selection-aic-bic-cross-validation",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Model Selection: Overfitting, AIC and BIC, and Cross-Validation",
      keywords: ["model selection criteria aic and bic", "overfitting and training error versus test error", "k fold cross validation for choosing a model", "akaike information criterion penalty", "bayesian information criterion penalty ln n", "expected optimism of training error 2p sigma squared", "bias variance decomposition of mean squared error", "mallows cp", "stepwise selection problems", "polynomial degree interpolation overfit", "akaike weights relative likelihood"],
      intro: [
        "Given many possible models, which should we use? A model that fits the **training data** best is not necessarily best at predicting **new data**. Adding terms always reduces the training error, but eventually the model starts fitting noise: this is **overfitting**.",
        "**Model selection** methods estimate how well each model would do on new data. Some add a **penalty** for complexity (adjusted $R^2$, **AIC**, **BIC**). Others measure prediction directly by holding out data (**cross-validation**).",
        "Underlying all of them is the **bias-variance tradeoff**: simple models have high bias (they miss real structure) and low variance; complex models have low bias but high variance (they chase noise).",
      ],
      key: [
        "**Training error falls** as complexity grows; **test error** is U-shaped, falling and then rising once the model overfits.",
        "**AIC:** $\\text{AIC}=2k-2\\ln\\hat L$. **BIC:** $\\text{BIC}=k\\ln n-2\\ln\\hat L$. Lower is better. For a normal linear model, $-2\\ln\\hat L=n\\ln\\frac{\\text{SSE}}{n}+\\text{constant}$.",
        "**BIC penalizes more** than AIC once $n\\geq8$ (since $\\ln n>2$), so it tends to choose simpler models.",
        "**$K$-fold cross-validation:** split the data into $K$ parts, fit on $K-1$ parts, test on the remaining one, and average the errors.",
        "**Mean squared error:** $\\text{MSE}=\\text{bias}^2+\\text{variance}$ for an estimator.",
      ],
      theory: [
        "**Why training error is too optimistic.** The model was chosen to fit exactly these data, so it fits them better than it will fit fresh data. With $p$ parameters, the expected gap between test and training error is about $\\frac{2p\\sigma^2}{n}$ for linear regression, which grows with complexity.",
        "**Penalties.** AIC and BIC correct for this: they add a cost for each parameter. AIC aims at the best **predictions**; BIC aims to find the **true** model if it is among the candidates, and so penalizes more heavily.",
        "**Cross-validation** needs no formula or distributional assumptions: it just checks predictions on data the model has not seen. The cost is computation, and estimates are noisy for small samples.",
        "**Pitfalls.** Selecting a model with the same data used to test it (or choosing among many models by stepwise search) inflates apparent performance, and the final model's $p$-values and intervals are too optimistic. Hold out data or use cross-validation for the **whole** selection procedure.",
      ],
      proofs: [
        "**Training error cannot beat a larger model.** If model $A$ is nested in model $B$, then $\\text{SSE}_B\\leq\\text{SSE}_A$, because $B$ can reproduce $A$ by setting the extra coefficients to zero. So training error alone always favors the biggest model.",
        "**Perfect fit by overfitting.** Through any $n$ points with distinct $x$ values there passes a polynomial of degree $n-1$ (Lagrange interpolation), with $\\text{SSE}=0$. It will typically oscillate wildly between the points, and predicts poorly.",
        "**Expected optimism is $2p\\sigma^2$.** For a linear model, $E[\\text{SSE}]=(n-p)\\sigma^2$. For new responses $\\mathbf y^*$ at the same $x$ values, $E\\|\\mathbf y^*-\\hat{\\mathbf y}\\|^2=n\\sigma^2+E\\|\\hat{\\mathbf y}-X\\boldsymbol\\beta\\|^2=n\\sigma^2+p\\sigma^2$. The difference is $(n+p)\\sigma^2-(n-p)\\sigma^2=2p\\sigma^2$. This leads to **Mallows' $C_p=\\frac{\\text{SSE}}{\\hat\\sigma^2}-n+2p$**.",
        "**Bias-variance decomposition.** For an estimator $\\hat\\theta$ of $\\theta$, $E(\\hat\\theta-\\theta)^2=E[(\\hat\\theta-E\\hat\\theta)+(E\\hat\\theta-\\theta)]^2=\\text{Var}(\\hat\\theta)+(E\\hat\\theta-\\theta)^2$, because the cross term $2(E\\hat\\theta-\\theta)E(\\hat\\theta-E\\hat\\theta)$ is $0$. So $\\text{MSE}=\\text{variance}+\\text{bias}^2$.",
        "**When BIC penalizes more than AIC.** The penalty per parameter is $2$ for AIC and $\\ln n$ for BIC. $\\ln n>2$ exactly when $n>e^2\\approx7.39$, so for $n\\geq8$ BIC chooses simpler models.",
        "**Akaike weights.** If model $i$ has $\\text{AIC}_i$ and the best has $\\text{AIC}_{\\min}$, let $\\Delta_i=\\text{AIC}_i-\\text{AIC}_{\\min}$. The relative likelihood of model $i$ is $e^{-\\Delta_i/2}$. A difference of $\\Delta=2$ gives relative likelihood $e^{-1}=.37$, and $\\Delta=10$ gives $e^{-5}=.007$.",
      ],
      example: [
        "$n=50$ observations with $\\text{SST}=300$. Three models with $p=2,3,4$ parameters have $\\text{SSE}=120,80,76$. The ordinary $R^2$ values are $.600,.733,.747$, rising each time.",
        "Gaussian AIC $=n\\ln\\frac{\\text{SSE}}{n}+2p$: $50\\ln2.4+4=47.8$; $50\\ln1.6+6=29.5$; $50\\ln1.52+8=28.9$. AIC picks $p=4$, but only by $0.6$ over $p=3$, a relative likelihood of $e^{-.28}\\approx.76$ (not a clear win).",
        "BIC $=n\\ln\\frac{\\text{SSE}}{n}+p\\ln n$ with $\\ln50=3.91$: $51.6$; $35.2$; $36.6$. BIC picks $p=3$. Adjusted $R^2=.592,.722,.730$ picks $p=4$.",
        "The extra predictor in model $p=4$ reduces SSE only from $80$ to $76$: a small gain that the stricter BIC penalty does not accept.",
      ],
      mistakes: [
        "Choosing the model with the lowest **training error** or the highest $R^2$.",
        "Treating a **small AIC difference** as decisive.",
        "Comparing AIC or BIC values from models fitted to **different data** or responses.",
        "Using **stepwise selection** and then reporting ordinary $p$-values as if the model had been chosen in advance.",
        "Testing on data that was used to **tune** the model.",
      ],
      formulas: [
        "$\\text{AIC}=2k-2\\ln\\hat L$; $\\text{BIC}=k\\ln n-2\\ln\\hat L$; Gaussian: $n\\ln\\frac{\\text{SSE}}n+2p$",
        "$C_p=\\frac{\\text{SSE}}{\\hat\\sigma^2}-n+2p$; optimism $=2p\\sigma^2$",
        "$\\text{MSE}=\\text{bias}^2+\\text{variance}$",
        "relative likelihood $=e^{-\\Delta/2}$; $K$-fold CV error $=\\frac1K\\sum_k\\text{err}_k$",
      ],
      deep: {
        intro: [
          "**Regularization.** Instead of choosing which variables to include, **ridge** regression shrinks all coefficients by adding $\\lambda\\sum\\beta_j^2$ to the least squares objective, and the **lasso** uses $\\lambda\\sum|\\beta_j|$, which can set some coefficients exactly to zero.",
          "**Leave-one-out shortcut.** For linear regression, the leave-one-out prediction error for point $i$ is $\\frac{e_i}{1-h_{ii}}$, so cross-validation needs no refitting.",
          "**Choosing $K$.** $K=5$ or $10$ usually balances bias and variance of the error estimate; $K=n$ (leave-one-out) is nearly unbiased but can be highly variable.",
        ],
        key: [
          "**Ridge:** shrinks coefficients; **lasso:** shrinks and selects.",
          "**LOOCV shortcut:** $\\frac{e_i}{1-h_{ii}}$.",
          "**$K=5$ or $10$:** the usual compromise.",
        ],
        example: [
          "**Shrinkage.** With $\\lambda$ large, ridge coefficients approach zero, trading bias for lower variance.",
          "**Shortcut.** A point with $e_i=.34$ and $h_{ii}=.886$ has a leave-one-out error of $\\frac{.34}{.114}=3.0$, much larger than its ordinary residual, since it is far from the others.",
          "**Choosing $\\lambda$.** Use cross-validation to pick the $\\lambda$ with the smallest estimated error.",
        ],
        mistakes: [
          "Standardizing predictors after, not before, applying a penalty.",
          "Reporting the cross-validation error used to choose $\\lambda$ as the final performance.",
          "Assuming the lasso picks the true variables when predictors are highly correlated.",
        ],
        formulas: [
          "ridge: $\\min\\text{SSE}+\\lambda\\sum\\beta_j^2$; lasso: $\\min\\text{SSE}+\\lambda\\sum|\\beta_j|$",
          "leave-one-out error $=\\frac{e_i}{1-h_{ii}}$",
          "$K$-fold: fit on $\\frac{K-1}{K}$ of the data each time",
        ],
      },
      quiz: [
        mc("Basics", "Overfitting means a model", "fits noise in the training data and predicts new data poorly", ["is too simple", "has too few parameters", "always has high bias"], "Low training error, high test error."),
        mc("Basics", "Adding predictors to a model always", "lowers (or keeps) the training error", ["raises the test error", "raises SSE", "improves predictions"], "Larger models fit the training data at least as well."),
        mc("Key ideas", "Lower values of AIC and BIC indicate", "a better trade-off of fit and complexity", ["a worse fit", "more parameters", "a larger $R^2$"], "Smaller is better."),
        mc("Key ideas", "For $n\\geq8$, BIC penalizes each parameter", "more than AIC", ["less than AIC", "equally", "not at all"], "$\\ln n>2$."),
        mc("Worked examples", "In the three-model example, AIC chooses", "the model with $p=4$", ["$p=2$", "$p=3$", "none"], "$28.9$ is the lowest."),
        mc("Worked examples", "There, BIC chooses", "the model with $p=3$", ["$p=2$", "$p=4$", "none"], "$35.2$ is the lowest."),
        mc("Worked examples", "An AIC difference of $0.6$ between two models means the worse one has relative likelihood about", "$.74$ (not a clear win)", ["$.01$", "$0$", "$6$"], "$e^{-.3}$.", true),
        mc("Theory and proofs", "The expected optimism (test minus training squared error) in linear regression is", "$2p\\sigma^2$", ["$p\\sigma^2/n$", "$\\sigma^2$", "$0$"], "It grows with the number of parameters."),
        mc("Theory and proofs", "$\\text{MSE}$ of an estimator equals", "variance plus bias squared", ["variance minus bias", "bias only", "variance only"], "The cross term vanishes."),
        mc("Theory and proofs", "A polynomial of degree $n-1$ through $n$ points has training error", "exactly $0$", ["the largest possible", "$\\sigma^2$", "undefined"], "Lagrange interpolation.", true),
        mc("Common mistakes", "Choosing the model with the highest $R^2$ tends to select", "the most complex model", ["the simplest model", "the true model", "a random model"], "$R^2$ never falls."),
        mc("Common mistakes", "After stepwise selection, ordinary $p$-values are", "too optimistic", ["exactly correct", "too pessimistic", "undefined"], "The model was chosen using the data."),
        mc("Common mistakes", "Tuning a model on the test set and then reporting test error", "gives an inflated estimate of performance", ["is best practice", "is required", "removes bias"], "The test set must stay untouched.", true),
        mc("Quick reference", "In $K$-fold cross-validation, each observation is used for testing", "exactly once", ["never", "$K$ times", "twice"], "Each fold serves as the test set once."),
        mc("Quick reference", "The lasso differs from ridge because it can", "set some coefficients exactly to zero", ["only increase coefficients", "ignore the data", "avoid penalties"], "The $|\\beta|$ penalty."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const residualPattern = (() => {
    const c = chart({ x: [0, 10], y: [-3, 3.6], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const pts = [[1, 1.9], [2, 0.8], [3, -0.3], [4, -1.1], [5, -1.6], [6, -1.4], [7, -0.6], [8, 0.4], [9, 1.6]];
    return c.wrap(c.axes({ xlabel: "fitted value", ylabel: "residual", origin: false, xticks: [[2], [4], [6], [8]], yticks: [[-2], [0], [2]] }) + c.line(0, 0, 10, 0, "fg-grid", true) +
      pts.map(([x, y]) => c.point(x, y)).join("") + c.text(5, 3.0, "U-shaped pattern: the model is missing a curved term", label("fg-tb", "middle", 11)) + c.text(9.8, -2.5, "a good model shows random scatter around 0", label("fg-tm", "end", 10)),
      "A residual plot against fitted values with points that fall, then rise in a U shape, showing the model misses a curved term, while a good model would show random scatter around zero");
  })();
  const leverage = (() => {
    const c = chart({ x: [0, 6], y: [0, 1.05], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const h = [0.886, 0.371, 0.486, 0.371, 0.886];
    return c.wrap(c.axes({ xlabel: "observation (x1 = -2, -1, 0, 1, 2)", ylabel: "leverage h", origin: false, xticks: [], yticks: [[0.5], [1]] }) + c.line(0, 0.6, 6, 0.6, "fg-b", true) +
      h.map((v, i) => c.rect(i + 0.6, 0, i + 1.4, v, i === 0 || i === 4 ? "fg-fill-b" : "fg-fill-a") + c.text(i + 1, v + 0.04, v.toFixed(2), label("fg-t", "middle", 11)) + c.text(i + 1, -0.07, String(i + 1), label("fg-tm", "middle", 11))).join("") +
      c.text(3, 0.66, "average leverage p/n = 0.6", label("fg-tb", "middle", 10)),
      "A bar chart of the leverages of five observations: 0.89, 0.37, 0.49, 0.37 and 0.89, with a dashed line at the average leverage 0.6; the two end points have the highest leverage");
  })();
  FIGURES["multiple-regression-and-diagnostics"] = [
    { section: "Key ideas", caption: "A curved residual pattern signals that the model is missing a nonlinear term.", svg: residualPattern },
    { section: "Worked examples", caption: "Leverages sum to p = 3; the points at the ends of the x range pull hardest on the fit.", svg: leverage },
  ];

  const sigmoid = (() => {
    const c = chart({ x: [0, 10], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const f = (x) => 1 / (1 + Math.exp(-(-4 + 0.8 * x)));
    return c.wrap(c.axes({ xlabel: "hours studied", ylabel: "probability of passing", origin: false, xticks: [[2], [4], [6], [8]], yticks: [[0.5], [1]] }) + c.line(0, 0.5, 5, 0.5, "fg-grid", true) + c.line(5, 0, 5, 0.5, "fg-grid", true) +
      c.curve(f, "fg-a", { from: 0, to: 10 }) + c.point(3, f(3), "fg-dot", 5) + c.point(5, 0.5, "fg-dot", 5) + c.point(7, f(7), "fg-dot", 5) +
      c.text(3.2, 0.1, "3 h: 0.17", label("fg-t", "start", 10)) + c.text(5.2, 0.43, "5 h: 0.50", label("fg-t", "start", 10)) + c.text(6.8, 0.93, "7 h: 0.83", label("fg-t", "end", 10)),
      "An S shaped logistic curve of the probability of passing against hours studied, with marked points of 0.17 at three hours, 0.50 at five hours and 0.83 at seven hours");
  })();
  const logloss = (() => {
    const c = chart({ x: [0, 1], y: [0, 3.2], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "predicted probability p", ylabel: "loss", origin: false, xticks: [[0.25], [0.5], [0.75], [1]], yticks: [[1], [2], [3]] }) +
      c.curve((p) => -Math.log(p), "fg-a", { from: 0.045, to: 1 }) + c.curve((p) => -Math.log(1 - p), "fg-b", { from: 0, to: 0.955 }) +
      c.text(0.3, 2.6, "blue: true y = 1, loss = -ln p", label("fg-ta", "start", 11)) + c.text(0.3, 2.2, "orange: true y = 0, loss = -ln(1-p)", label("fg-tb", "start", 11)) + c.text(0.3, 3.05, "confident wrong answers cost the most", label("fg-t", "start", 11)),
      "Two log loss curves against the predicted probability: for a true outcome of one the loss is minus the log of p, falling from high at p near zero to zero at p one, and for a true outcome of zero the loss is the mirror image");
  })();
  FIGURES["logistic-regression-odds-and-likelihood"] = [
    { section: "Key ideas", caption: "The logistic curve: probability rises in an S shape as hours increase.", svg: sigmoid },
    { section: "Worked examples", caption: "Log loss punishes confident wrong predictions heavily.", svg: logloss },
  ];

  const ushape = (() => {
    const c = chart({ x: [0, 10], y: [0, 11.5], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "model complexity (number of parameters)", ylabel: "error", origin: false, xticks: [], yticks: [] }) +
      c.curve((x) => 8.5 * Math.exp(-0.35 * x) + 0.4, "fg-a", { from: 0, to: 10 }) + c.curve((x) => 8.5 * Math.exp(-0.35 * x) + 0.7 + 0.05 * x * x, "fg-b", { from: 0, to: 10 }) +
      c.line(5, 0, 5, 3.7, "fg-grid", true) + c.text(5.1, 0.6, "best complexity", label("fg-t", "start", 11)) + c.text(9.8, 1.8, "training error", label("fg-ta", "end", 11)) + c.text(9.8, 6.9, "test error", label("fg-tb", "end", 11)) + c.text(1.2, 10.4, "underfit: high bias", label("fg-tm", "start", 10)) + c.text(9.8, 10.4, "overfit: high variance", label("fg-tm", "end", 10)),
      "Training error falls steadily with model complexity while test error is U shaped, with a minimum at moderate complexity; the left side underfits with high bias and the right side overfits with high variance");
  })();
  const crit = (() => {
    const models = ["p = 2", "p = 3", "p = 4"], aic = [47.8, 29.5, 28.9], bic = [51.6, 35.2, 36.6];
    const c = chart({ x: [0, 9], y: [0, 58], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "criterion (lower is better)", origin: false, xticks: [], yticks: [[20], [40]] }) +
      models.map((m, i) => c.rect(0.5 + i * 3, 0, 1.5 + i * 3, aic[i], "fg-fill-a") + c.rect(1.6 + i * 3, 0, 2.6 + i * 3, bic[i], "fg-fill-b") + c.text(1 + i * 3, aic[i] + 2, aic[i].toFixed(1), label("fg-t", "middle", 10)) + c.text(2.1 + i * 3, bic[i] + 2, bic[i].toFixed(1), label("fg-t", "middle", 10)) + c.text(1.55 + i * 3, -4.5, m, label("fg-tm", "middle", 11))).join("") +
      c.text(8.9, 54, "blue: AIC (picks p = 4)", label("fg-ta", "end", 11)) + c.text(8.9, 49.5, "orange: BIC (picks p = 3)", label("fg-tb", "end", 11)),
      "Grouped bars of AIC and BIC for models with two, three and four parameters: AIC values 47.8, 29.5 and 28.9 pick four parameters, while BIC values 51.6, 35.2 and 36.6 pick three");
  })();
  FIGURES["model-selection-aic-bic-cross-validation"] = [
    { section: "Key ideas", caption: "Training error keeps falling; test error is U-shaped.", svg: ushape },
    { section: "Worked examples", caption: "AIC and BIC can disagree: BIC's stronger penalty prefers the simpler model.", svg: crit },
  ];
})();
