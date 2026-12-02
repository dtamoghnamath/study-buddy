// Built-in topics (Statistics, graduate, batch 6: causal inference and learning): potential outcomes,
// regularization, cross-validation and the bootstrap.
(() => {
  const { chart, text, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";

  TOPICS.push(
    {
      id: "potential-outcomes-causal-inference-randomization",
      subject: "Statistics",
      stage: "Graduate",
      title: "Potential Outcomes and Causal Inference: Randomization, Confounding and Propensity Scores",
      review: GRAD_NOTE,
      keywords: ["potential outcomes framework for causal effects", "fundamental problem of causal inference", "average treatment effect and selection bias", "unconfoundedness and overlap assumptions", "propensity score and inverse probability weighting", "randomized experiment identifies the causal effect", "neyman variance for the difference in means", "stable unit treatment value assumption", "confounding versus causation in observational data", "instrumental variables and difference in differences"],
      intro: [
        "**Association is not causation**, but statistics can say exactly what extra assumptions turn one into the other. The **potential outcomes** framework (Neyman and Rubin) gives every unit $i$ two imagined responses: $Y_i(1)$ if treated and $Y_i(0)$ if not. The **causal effect** for unit $i$ is $\\tau_i=Y_i(1)-Y_i(0)$.",
        "The **fundamental problem of causal inference** is that we only ever see one of the two for each unit: $Y_i=W_iY_i(1)+(1-W_i)Y_i(0)$, where $W_i\\in\\{0,1\\}$ is the treatment actually received. The other is a **counterfactual**. Causal inference is the study of when, and how, data on observed outcomes can stand in for the missing ones.",
        "**Randomization** makes the treated and untreated groups comparable by design. Without it, we must assume that we have measured the covariates that drive both treatment and outcome (**unconfoundedness**) and then adjust, for example by **stratification** or **propensity score weighting**.",
      ],
      key: [
        "**Estimand:** the average treatment effect $\\text{ATE}=E[Y(1)-Y(0)]$.",
        "**Naive comparison:** $E[Y\\mid W=1]-E[Y\\mid W=0]=\\text{ATT}+\\text{selection bias}$.",
        "**Randomization:** $W\\perp(Y(0),Y(1))$, so the difference in means is unbiased for the ATE.",
        "**Unconfoundedness and overlap:** $(Y(0),Y(1))\\perp W\\mid X$ and $0<e(X)<1$, where $e(x)=P(W=1\\mid X=x)$ is the **propensity score**.",
        "**Estimators:** standardization $\\sum_xP(x)\\left[E[Y\\mid W=1,x]-E[Y\\mid W=0,x]\\right]$, or inverse probability weighting $E\\left[\\frac{WY}{e(X)}-\\frac{(1-W)Y}{1-e(X)}\\right]$.",
      ],
      theory: [
        "**SUTVA.** The framework assumes no interference (one unit's treatment does not change another's outcome) and a single version of the treatment. Vaccines, advertising to networks and classroom interventions all violate the first assumption, and need richer models.",
        "**Why randomization works.** It does not make the groups identical; it makes the assignment independent of the potential outcomes, so any difference between groups is due to chance and the treatment. This is why a randomized experiment is the gold standard even without any covariates.",
        "**Observational studies.** Unconfoundedness is untestable from the data: it says that, after conditioning on $X$, treatment is as good as random. Its credibility comes from subject-matter knowledge. **Overlap** is checkable: if some covariate values never receive treatment, the data cannot say what treatment would have done there.",
        "**When unconfoundedness fails.** Other designs exploit structure: **instrumental variables** (a source of random variation in treatment), **difference-in-differences** (changes over time compared across groups) and **regression discontinuity** (a sharp cutoff for treatment).",
      ],
      proofs: [
        "**Association equals effect plus bias.** $E[Y\\mid W=1]-E[Y\\mid W=0]=E[Y(1)\\mid W=1]-E[Y(0)\\mid W=0]$. Add and subtract $E[Y(0)\\mid W=1]$: $=\\underbrace{E[Y(1)-Y(0)\\mid W=1]}_{\\text{ATT}}+\\underbrace{E[Y(0)\\mid W=1]-E[Y(0)\\mid W=0]}_{\\text{selection bias}}$. The bias is the difference in no-treatment outcomes between those who chose treatment and those who did not.",
        "**Randomization removes the bias.** If $W\\perp(Y(0),Y(1))$ then $E[Y(1)\\mid W=1]=E[Y(1)]$ and $E[Y(0)\\mid W=0]=E[Y(0)]$, so the difference in means has expectation $E[Y(1)]-E[Y(0)]=\\text{ATE}$.",
        "**Standardization.** Under unconfoundedness, $E[Y(w)\\mid X]=E[Y(w)\\mid W=w,X]=E[Y\\mid W=w,X]$. Averaging over the distribution of $X$ gives $\\text{ATE}=E_X\\left[E[Y\\mid W=1,X]-E[Y\\mid W=0,X]\\right]$. Note that the average is over the **whole** population's $X$, not over each group's.",
        "**Inverse probability weighting is unbiased.** $E\\left[\\frac{WY}{e(X)}\\right]=E\\left[\\frac{WY(1)}{e(X)}\\right]=E\\left[\\frac{E[W\\mid X]\\,E[Y(1)\\mid X]}{e(X)}\\right]=E[E[Y(1)\\mid X]]=E[Y(1)]$, using unconfoundedness to factor the conditional expectation and $E[W\\mid X]=e(X)$. The same argument gives $E\\left[\\frac{(1-W)Y}{1-e(X)}\\right]=E[Y(0)]$.",
        "**The propensity score is a balancing score** (Rosenbaum and Rubin). Given unconfoundedness on $X$, $P(W=1\\mid Y(0),Y(1),e(X))=E\\left[E[W\\mid Y(0),Y(1),X]\\mid Y(0),Y(1),e(X)\\right]=E[e(X)\\mid Y(0),Y(1),e(X)]=e(X)$. So unconfoundedness also holds conditional on the single number $e(X)$, however many covariates there are.",
        "**Neyman variance.** In a completely randomized experiment with $n_1$ treated and $n_0$ controls, the difference in means has variance $\\frac{S_1^2}{n_1}+\\frac{S_0^2}{n_0}-\\frac{S_\\tau^2}{n}$, where $S_1^2,S_0^2,S_\\tau^2$ are the finite-population variances of $Y(1)$, $Y(0)$ and $\\tau$. The last term cannot be estimated (we never see both outcomes), so we use the **conservative** estimator $\\frac{s_1^2}{n_1}+\\frac{s_0^2}{n_0}$, which is correct if the effect is constant.",
      ],
      example: [
        "**Four units, all outcomes known.** Suppose $Y(0)=(2,4,6,8)$ and $Y(1)=(5,6,6,12)$ for units $A,B,C,D$. The unit effects are $(3,2,0,4)$ and the true ATE is $2.25$. In practice we see only one outcome per unit.",
        "**Randomization.** Assign $2$ of $4$ units to treatment at random: $6$ equally likely assignments. The difference in means takes the values $-1.5,-.5,3.5,1,5,6$. Their average is exactly $2.25$: the estimator is **unbiased**, even though any single experiment can miss badly (here, from $-1.5$ to $6$) because $n$ is tiny.",
        "**Confounding.** A hospital treats $100$ mild and $100$ severe patients. Severe patients are far more likely to be treated ($80$ of $100$ versus $20$ of $100$). Recovery rates: mild, treated $.95$ and untreated $.90$; severe, treated $.50$ and untreated $.40$. Overall, treated patients recover at $\\frac{19+40}{100}=.59$ and untreated at $\\frac{72+8}{100}=.80$: the naive difference is $-.21$, making the treatment look harmful.",
        "**Adjustment.** Within each stratum the treatment helps: $+.05$ for mild and $+.10$ for severe. Standardizing over the whole population gives $\\frac{100(.05)+100(.10)}{200}=+.075$. Inverse probability weighting with $e(\\text{mild})=.2$ and $e(\\text{severe})=.8$ gives the same: treated mean $\\frac{95+50}{200}=.725$, untreated $\\frac{90+40}{200}=.65$, difference $.075$.",
        "**A randomized trial.** Treated: $n_1=50$, mean $12$, standard deviation $4$. Control: $n_0=50$, mean $10$, standard deviation $5$. The estimate is $2$ with conservative standard error $\\sqrt{\\frac{16}{50}+\\frac{25}{50}}=.906$, so the $95\\%$ interval is $(.23,3.77)$ and $z=2.21$.",
      ],
      mistakes: [
        "Reading an **observed difference** between treated and untreated groups as the causal effect.",
        "**Adjusting for everything** available: conditioning on a consequence of the treatment (a mediator or collider) can create bias.",
        "Assuming unconfoundedness because the data set has **many covariates**; what matters is whether the important confounders are among them.",
        "Using **extreme propensity weights** without checking overlap (a few units can dominate the estimate).",
        "Treating a **significant $p$-value** as evidence that confounding is absent.",
      ],
      formulas: [
        "$\\tau_i=Y_i(1)-Y_i(0)$; $Y=WY(1)+(1-W)Y(0)$; $\\text{ATE}=E[\\tau]$",
        "$E[Y\\mid W=1]-E[Y\\mid W=0]=\\text{ATT}+\\left(E[Y(0)\\mid W=1]-E[Y(0)\\mid W=0]\\right)$",
        "IPW: $\\hat\\tau=\\frac1n\\sum\\left[\\frac{W_iY_i}{e(X_i)}-\\frac{(1-W_i)Y_i}{1-e(X_i)}\\right]$",
        "$\\widehat{\\text{Var}}=\\frac{s_1^2}{n_1}+\\frac{s_0^2}{n_0}$",
      ],
      deep: {
        intro: [
          "**Instrumental variables.** If an instrument $Z$ affects the outcome only through the treatment $D$, and is as good as randomly assigned, then the Wald ratio $\\frac{E[Y\\mid Z=1]-E[Y\\mid Z=0]}{E[D\\mid Z=1]-E[D\\mid Z=0]}$ identifies the effect for **compliers** (the local average treatment effect).",
          "**Difference-in-differences.** Compare the change in outcomes for a treated group with the change in a comparison group. The key assumption is **parallel trends**: without treatment both would have changed by the same amount.",
          "**Directed graphs.** A causal diagram encodes which variables cause which. The **backdoor criterion** says to adjust for a set of variables that blocks every non-causal path from treatment to outcome, and not to adjust for colliders or mediators.",
        ],
        key: [
          "**IV (Wald):** effect on outcome divided by effect on treatment.",
          "**DiD:** $(\\bar Y_{T,\\text{after}}-\\bar Y_{T,\\text{before}})-(\\bar Y_{C,\\text{after}}-\\bar Y_{C,\\text{before}})$.",
          "**Backdoor:** adjust for a set that blocks all backdoor paths.",
        ],
        example: [
          "**IV.** If a draft lottery changes military service by $.5$ and changes later earnings by $.1$, the effect of service on compliers is $\\frac{.1}{.5}=.2$.",
          "**DiD.** A treated state's unemployment falls from $8\\%$ to $6\\%$ while a comparison state's falls from $8\\%$ to $7\\%$: estimated effect $-2-(-1)=-1$ point.",
          "**Collider.** If talent and looks both cause being cast, restricting to the cast creates a spurious negative association between talent and looks.",
        ],
        mistakes: [
          "Using a **weak instrument** (a tiny denominator makes the estimate wildly unstable).",
          "Applying difference-in-differences when the groups were **already on different trends**.",
          "Adjusting for a **collider** or a **mediator** because it is correlated with both variables.",
        ],
        formulas: [
          "Wald: $\\frac{\\text{Cov}(Y,Z)}{\\text{Cov}(D,Z)}$",
          "DiD $=(\\bar Y_{T,1}-\\bar Y_{T,0})-(\\bar Y_{C,1}-\\bar Y_{C,0})$",
          "backdoor adjustment: $P(y\\mid do(t))=\\sum_xP(y\\mid t,x)P(x)$",
        ],
      },
      quiz: [
        mc("Basics", "The fundamental problem of causal inference is that", "only one potential outcome is observed for each unit", ["the sample is too small", "treatments are never randomized", "outcomes are not numbers"], "The other is a counterfactual."),
        mc("Basics", "The average treatment effect is", "$E[Y(1)-Y(0)]$", ["$E[Y\\mid W=1]$", "$P(W=1)$", "$\\text{Var}(Y)$"], "The mean of the unit-level effects."),
        mc("Key ideas", "Randomization makes the treatment assignment", "independent of the potential outcomes", ["equal to the outcome", "dependent on covariates", "unobservable"], "So the groups are comparable on average."),
        mc("Key ideas", "The propensity score is", "$P(W=1\\mid X)$", ["$P(Y=1\\mid X)$", "$E[Y(1)]$", "the $p$-value"], "The probability of treatment given covariates."),
        mc("Worked examples", "In the four-unit example the true ATE is", "$2.25$", ["$2$", "$3$", "$0$"], "$(3+2+0+4)/4$."),
        mc("Worked examples", "In the hospital example the naive difference is", "$-.21$", ["$+.075$", "$+.21$", "$0$"], "$.59-.80$: treatment looks harmful."),
        mc("Worked examples", "The adjusted (standardized) effect there is", "$+.075$", ["$-.21$", "$+.05$", "$+.5$"], "Average of $+.05$ and $+.10$ over equal strata.", true),
        mc("Theory and proofs", "The naive difference in means equals", "the ATT plus selection bias", ["the ATE exactly", "the variance", "zero"], "Add and subtract $E[Y(0)\\mid W=1]$."),
        mc("Theory and proofs", "Inverse probability weighting works because", "$E[WY/e(X)]=E[Y(1)]$ under unconfoundedness", ["$e(X)=0$", "$Y$ is binary", "$W$ is continuous"], "$E[W\\mid X]=e(X)$ cancels the weight."),
        mc("Theory and proofs", "The Neyman variance estimator $s_1^2/n_1+s_0^2/n_0$ is", "conservative (too large unless the effect is constant)", ["exact", "always too small", "unbiased for $S_\\tau^2$"], "The term $S_\\tau^2/n$ cannot be estimated.", true),
        mc("Common mistakes", "Treated patients doing worse than untreated ones in observational data", "may reflect that sicker patients were treated", ["proves the treatment is harmful", "proves randomization", "is impossible"], "Confounding by indication."),
        mc("Common mistakes", "Adjusting for a collider can", "introduce bias", ["remove all bias", "improve overlap", "estimate the ATE exactly"], "It opens a non-causal path."),
        mc("Common mistakes", "Unconfoundedness can be", "justified by subject-matter knowledge but not tested from the data alone", ["proved by a $t$ test", "checked by the $R^2$", "assumed for free"], "It concerns unobserved variables.", true),
        mc("Quick reference", "The Wald instrumental variable estimate is", "effect on outcome divided by effect on treatment", ["their sum", "their product", "the outcome mean"], "$\\text{Cov}(Y,Z)/\\text{Cov}(D,Z)$."),
        mc("Quick reference", "Difference-in-differences relies on", "parallel trends", ["randomization", "normality", "equal sample sizes"], "Both groups would have changed equally without treatment."),
      ],
    },
    {
      id: "regularization-ridge-lasso-bias-variance",
      subject: "Statistics",
      stage: "Graduate",
      title: "Regularization: Ridge, Lasso and the Bias-Variance Trade-off",
      review: GRAD_NOTE,
      keywords: ["ridge regression shrinks coefficients toward zero", "lasso soft thresholding sets coefficients to zero", "penalized least squares with a tuning parameter", "regularization trades bias for variance", "effective degrees of freedom of ridge regression", "map estimate with gaussian or laplace prior", "elastic net combining l1 and l2 penalties", "sparsity and variable selection by l1 penalty", "ridge solution exists when predictors are collinear", "shrinkage factor d squared over d squared plus lambda"],
      intro: [
        "Least squares can fail when predictors are nearly collinear or there are more of them than observations: the estimates become wildly variable, or are not even unique. **Regularization** adds a **penalty** on the size of the coefficients to the loss, accepting a little bias in return for a large drop in variance.",
        "**Ridge regression** penalizes the sum of squared coefficients and shrinks all of them smoothly toward zero. The **lasso** penalizes the sum of absolute values and shrinks some of them **exactly** to zero, so it also performs variable selection.",
        "The **tuning parameter** $\\lambda$ sets the strength of the penalty and is usually chosen by cross-validation.",
      ],
      key: [
        "**Ridge:** $\\hat\\beta=\\arg\\min\\|y-X\\beta\\|^2+\\lambda\\|\\beta\\|_2^2=(X^\\top X+\\lambda I)^{-1}X^\\top y$.",
        "**Lasso:** $\\hat\\beta=\\arg\\min\\frac12\\|y-X\\beta\\|^2+\\lambda\\|\\beta\\|_1$ (no closed form, but exact thresholding for an orthonormal $X$).",
        "**Orthonormal design:** with OLS estimate $b$, ridge gives $\\frac{b}{1+\\lambda}$ and the lasso gives the **soft threshold** $\\text{sign}(b)(|b|-\\lambda)_+$.",
        "**Bayesian view:** ridge is the posterior mode under a Gaussian prior, the lasso under a Laplace prior.",
        "**Effective degrees of freedom of ridge:** $\\sum_j\\frac{d_j^2}{d_j^2+\\lambda}$, where $d_j$ are the singular values of $X$.",
      ],
      theory: [
        "**Bias and variance.** The expected prediction error splits into $\\text{bias}^2+\\text{variance}+\\text{noise}$. Penalizing shrinks the estimates, which adds bias but reduces variance; the best $\\lambda$ balances the two. A surprising fact: some ridge penalty always beats least squares in mean squared error for the coefficients.",
        "**Standardize first.** The penalty treats all coefficients alike, so predictors should be on the same scale (the intercept is not penalized). Otherwise the penalty depends on units.",
        "**Ridge versus lasso.** Ridge keeps all variables and handles groups of correlated predictors by sharing weight among them. The lasso gives a sparse, interpretable model but tends to pick one of a correlated group arbitrarily. The **elastic net** combines the two penalties.",
        "**What the penalty buys.** For $\\lambda>0$ the ridge solution exists and is unique even if $X^\\top X$ is singular or $p>n$; the lasso solution can have at most $n$ nonzero coefficients.",
      ],
      proofs: [
        "**The ridge solution.** The objective $\\|y-X\\beta\\|^2+\\lambda\\|\\beta\\|^2$ has gradient $-2X^\\top(y-X\\beta)+2\\lambda\\beta$. Setting it to $0$ gives $(X^\\top X+\\lambda I)\\beta=X^\\top y$.",
        "**It always exists.** For $\\lambda>0$ and any $v\\neq0$, $v^\\top(X^\\top X+\\lambda I)v=\\|Xv\\|^2+\\lambda\\|v\\|^2>0$, so the matrix is positive definite, hence invertible, even if $X^\\top X$ is singular.",
        "**Ridge in the SVD basis.** With $X=UDV^\\top$, $X\\hat\\beta_{\\text{ridge}}=\\sum_ju_j\\frac{d_j^2}{d_j^2+\\lambda}u_j^\\top y$. Directions with small $d_j$ (where least squares is least stable) are shrunk the most. The trace of the smoother matrix is the effective degrees of freedom $\\sum_j\\frac{d_j^2}{d_j^2+\\lambda}$, which is $p$ at $\\lambda=0$ and decreases to $0$.",
        "**Soft thresholding.** For an orthonormal design the lasso decouples into scalar problems $\\min_\\beta\\frac12(b-\\beta)^2+\\lambda|\\beta|$. If $\\beta>0$ the derivative is $\\beta-b+\\lambda=0$, so $\\beta=b-\\lambda$, valid when $b>\\lambda$; symmetrically for $b<-\\lambda$; and when $|b|\\leq\\lambda$ the subgradient condition $0\\in\\beta-b+\\lambda\\,\\partial|\\beta|$ holds at $\\beta=0$. So $\\hat\\beta=\\text{sign}(b)(|b|-\\lambda)_+$.",
        "**Ridge beats least squares for one coefficient.** Orthonormal design, $b\\sim N(\\beta,\\sigma^2)$ and $\\hat\\beta=\\frac{b}{1+\\lambda}$. Then bias $=-\\frac{\\lambda\\beta}{1+\\lambda}$ and variance $=\\frac{\\sigma^2}{(1+\\lambda)^2}$, so $\\text{MSE}(\\lambda)=\\frac{\\lambda^2\\beta^2+\\sigma^2}{(1+\\lambda)^2}$. Setting the derivative to zero gives $\\lambda^*=\\frac{\\sigma^2}{\\beta^2}$ and $\\text{MSE}(\\lambda^*)=\\frac{\\sigma^2\\beta^2}{\\sigma^2+\\beta^2}<\\sigma^2$, the MSE of least squares. (The best $\\lambda$ depends on the unknown $\\beta$, which is why we tune it from data.)",
        "**The Bayesian reading.** With $y\\mid\\beta\\sim N(X\\beta,\\sigma^2I)$ and prior $\\beta\\sim N(0,\\tau^2I)$, the posterior mode minimizes $\\frac{\\|y-X\\beta\\|^2}{2\\sigma^2}+\\frac{\\|\\beta\\|^2}{2\\tau^2}$, which is ridge with $\\lambda=\\frac{\\sigma^2}{\\tau^2}$: a tight prior means heavy shrinkage. A Laplace prior $\\propto e^{-|\\beta|/b}$ gives the $\\ell_1$ penalty.",
      ],
      example: [
        "**Orthonormal design.** OLS coefficients $b=(3,\\,1,\\,.4,\\,-2)$ with $\\lambda=1$. Ridge gives $\\frac{b}{2}=(1.5,\\,.5,\\,.2,\\,-1)$: everything is halved. The lasso gives soft thresholds $(2,\\,0,\\,0,\\,-1)$: the two smallest coefficients are removed entirely and the others reduced by $1$.",
        "**Ridge degrees of freedom.** Singular values $d=(10,3,.5)$ and $\\lambda=1$: shrinkage factors $\\frac{100}{101}=.990$, $\\frac{9}{10}=.9$ and $\\frac{.25}{1.25}=.2$. The effective degrees of freedom are $2.09$ rather than $3$: the weakest direction is nearly removed.",
        "**One coefficient.** With $\\sigma^2=1$ and true $\\beta=1$, least squares has $\\text{MSE}=1$. Ridge with the best $\\lambda=\\frac{1}{1}=1$ gives $\\hat\\beta=\\frac b2$ with bias $-.5$, variance $.25$ and $\\text{MSE}=.25+.25=.5$: half the error, despite being biased.",
        "**Collinearity.** If $x_1=x_2$ exactly, least squares cannot separate $\\beta_1$ and $\\beta_2$, only their sum $s$. Ridge, for any $\\lambda>0$, splits it equally, $\\hat\\beta_1=\\hat\\beta_2=\\frac s2$ (the minimum of $\\beta_1^2+\\beta_2^2$ for a given sum). The lasso is indifferent between splits and can pick any of them.",
        "**Prior and penalty.** With noise variance $\\sigma^2=4$ and prior standard deviation $\\tau=2$, the penalty is $\\lambda=\\frac{4}{4}=1$. Halving $\\tau$ to $1$ quadruples the penalty to $\\lambda=4$.",
      ],
      mistakes: [
        "Fitting a penalized model on **unstandardized predictors**, so the penalty depends on units.",
        "Penalizing the **intercept**.",
        "Choosing $\\lambda$ on the **training error** (it always prefers $\\lambda=0$); use cross-validation.",
        "Treating the **lasso's selected variables as the true causes**: with correlated predictors the selection is unstable.",
        "Reporting ordinary **standard errors** and $p$-values after selecting variables with the lasso.",
      ],
      formulas: [
        "ridge: $(X^\\top X+\\lambda I)^{-1}X^\\top y$; lasso: $\\min\\frac12\\|y-X\\beta\\|^2+\\lambda\\|\\beta\\|_1$",
        "orthonormal: ridge $\\frac{b}{1+\\lambda}$; lasso $\\text{sign}(b)(|b|-\\lambda)_+$",
        "$\\text{df}(\\lambda)=\\sum_j\\frac{d_j^2}{d_j^2+\\lambda}$; $\\lambda=\\frac{\\sigma^2}{\\tau^2}$",
        "scalar MSE: $\\frac{\\lambda^2\\beta^2+\\sigma^2}{(1+\\lambda)^2}$, minimized at $\\lambda=\\frac{\\sigma^2}{\\beta^2}$",
      ],
      deep: {
        intro: [
          "**Why the lasso gives zeros.** The constraint region $\\|\\beta\\|_1\\leq t$ has corners on the coordinate axes; the elliptical contours of the loss are likely to touch it at a corner, where some coefficients are exactly zero. The ridge region is round and has no corners.",
          "**Oracle properties and bias.** The lasso shrinks the large coefficients too, which biases them. Adaptive lasso, SCAD and MCP use weaker penalties on large coefficients, and relaxed lasso refits the selected variables without a penalty.",
          "**Selection consistency.** The lasso recovers the true set of nonzero coefficients under conditions such as the **irrepresentable condition**, which limits the correlation between relevant and irrelevant predictors, and a minimum signal size, with $\\lambda\\asymp\\sigma\\sqrt{\\frac{\\log p}{n}}$.",
        ],
        key: [
          "**Geometry:** $\\ell_1$ ball has corners, giving sparsity.",
          "**Bias fixes:** adaptive lasso, SCAD, relaxed lasso.",
          "**Rates:** $\\lambda\\asymp\\sigma\\sqrt{\\log p/n}$.",
        ],
        example: [
          "**Corners.** In two dimensions, the diamond $|\\beta_1|+|\\beta_2|\\leq t$ has vertices on the axes, so the contact point often has one coordinate equal to $0$.",
          "**Relaxed lasso.** If the lasso selects $5$ variables, refit ordinary least squares on those $5$ to remove the shrinkage bias.",
          "**Rate.** With $p=10{,}000$ and $n=100$, $\\sqrt{\\log p/n}=\\sqrt{9.21/100}=.30$ times $\\sigma$.",
        ],
        mistakes: [
          "Assuming the lasso selects the right variables when predictors are highly correlated.",
          "Forgetting that penalized estimates are biased toward zero.",
          "Using the same data to choose variables and then to test them.",
        ],
        formulas: [
          "elastic net: $\\lambda[\\alpha\\|\\beta\\|_1+(1-\\alpha)\\|\\beta\\|_2^2]$",
          "irrepresentable condition: $\\|\\Sigma_{S^cS}\\Sigma_{SS}^{-1}\\text{sign}(\\beta_S)\\|_\\infty<1$",
          "$\\lambda\\asymp\\sigma\\sqrt{\\frac{\\log p}{n}}$",
        ],
      },
      quiz: [
        mc("Basics", "Regularization adds to the loss", "a penalty on the size of the coefficients", ["more predictors", "a random error", "an intercept"], "It shrinks the estimates."),
        mc("Basics", "Which method can set coefficients exactly to zero?", "the lasso", ["ridge", "ordinary least squares", "none of them"], "The $\\ell_1$ penalty."),
        mc("Key ideas", "For an orthonormal design, ridge gives", "$b/(1+\\lambda)$", ["$b-\\lambda$", "$b+\\lambda$", "$\\lambda b$"], "Every coefficient is shrunk by the same factor."),
        mc("Key ideas", "Soft thresholding gives", "$\\text{sign}(b)(|b|-\\lambda)_+$", ["$b/(1+\\lambda)$", "$b^2$", "$\\lambda b$"], "Subtract $\\lambda$ from the magnitude, floor at $0$."),
        mc("Worked examples", "With $b=(3,1,.4,-2)$ and $\\lambda=1$ the lasso gives", "$(2,0,0,-1)$", ["$(1.5,.5,.2,-1)$", "$(3,1,.4,-2)$", "$(2,0,.4,-1)$"], "$|1|-1=0$ and $.4<1$."),
        mc("Worked examples", "The ridge effective degrees of freedom for $d=(10,3,.5)$, $\\lambda=1$ are about", "$2.09$", ["$3$", "$1$", "$.9$"], "$.990+.9+.2$."),
        mc("Worked examples", "In the one-coefficient example ridge has MSE", "$.5$, versus $1$ for least squares", ["$1$", "$2$", "$0$"], "Bias$^2$ $.25$ plus variance $.25$.", true),
        mc("Theory and proofs", "The matrix $X^\\top X+\\lambda I$ is invertible for $\\lambda>0$ because", "it is positive definite", ["$X$ is square", "$\\lambda=1$", "it is diagonal"], "$v^\\top(\\cdot)v=\\|Xv\\|^2+\\lambda\\|v\\|^2>0$."),
        mc("Theory and proofs", "Ridge corresponds to the posterior mode under a", "Gaussian prior", ["uniform prior", "Laplace prior", "point mass"], "With $\\lambda=\\sigma^2/\\tau^2$."),
        mc("Theory and proofs", "In the scalar problem the best ridge penalty is", "$\\lambda=\\sigma^2/\\beta^2$", ["$\\beta^2$", "$0$", "$\\sigma\\beta$"], "Set the MSE derivative to zero.", true),
        mc("Common mistakes", "The tuning parameter should be chosen by", "cross-validation", ["training error", "the largest value", "the smallest coefficient"], "Training error always prefers no penalty."),
        mc("Common mistakes", "Penalizing unstandardized predictors", "makes the penalty depend on units", ["is required", "removes the intercept", "is exact"], "Standardize first."),
        mc("Common mistakes", "Ordinary standard errors after lasso selection are", "invalid, because selection used the data", ["exact", "always conservative", "too large"], "Needs selective inference.", true),
        mc("Quick reference", "As $\\lambda\\to\\infty$ ridge estimates", "go to zero", ["go to the OLS estimates", "explode", "become equal"], "Maximum shrinkage."),
        mc("Quick reference", "The elastic net combines", "the $\\ell_1$ and $\\ell_2$ penalties", ["two intercepts", "ridge and OLS", "two lassos"], "It keeps sparsity and groups correlated variables."),
      ],
    },
    {
      id: "cross-validation-and-bootstrap-resampling",
      subject: "Statistics",
      stage: "Graduate",
      title: "Cross-Validation and the Bootstrap: Estimating Error by Resampling",
      review: GRAD_NOTE,
      keywords: ["k fold cross validation estimate of prediction error", "leave one out shortcut with the hat matrix", "optimism of the training error", "bootstrap confidence intervals percentile and basic", "out of bag bootstrap and the point 632 rule", "nested cross validation for tuning", "bootstrap fails for the sample maximum", "data leakage in cross validation", "plug in principle and the empirical distribution function", "bias of cross validation versus number of folds"],
      intro: [
        "A model fit to data always looks better on that data than on new data: the **training error** is optimistic. To judge predictive performance honestly we need data the model has not seen. When we have none to spare, we **resample**: **cross-validation** repeatedly holds out part of the data to test on, and the **bootstrap** repeatedly draws new data sets from the observed one.",
        "Both methods replace unavailable theory with computation. Cross-validation estimates **prediction error** and is used to choose tuning parameters. The bootstrap estimates the **sampling distribution** of a statistic, giving standard errors, bias estimates and confidence intervals.",
        "The skill is knowing what each estimates, how it can be biased, and the mistakes (such as **data leakage**) that make results look better than they are.",
      ],
      key: [
        "**$K$-fold CV:** split into $K$ folds; for each fold, fit on the other $K-1$ and measure error on it; average: $\\text{CV}_K=\\frac1n\\sum_i L(y_i,\\hat f^{-\\kappa(i)}(x_i))$.",
        "**Leave-one-out for linear fits:** the LOO residual is $\\frac{e_i}{1-h_{ii}}$, no refitting needed.",
        "**Optimism:** $E[\\text{Err}_{\\text{in}}]-E[\\text{err}_{\\text{train}}]=\\frac2n\\sum_i\\text{Cov}(\\hat y_i,y_i)$, equal to $\\frac{2p\\sigma^2}{n}$ for least squares.",
        "**Bootstrap:** draw $n$ values with replacement from the data, recompute the statistic, repeat $B$ times, and use the spread of the results.",
        "**Intervals:** percentile $(\\hat\\theta^*_{\\alpha/2},\\hat\\theta^*_{1-\\alpha/2})$, or basic $(2\\hat\\theta-\\hat\\theta^*_{1-\\alpha/2},\\ 2\\hat\\theta-\\hat\\theta^*_{\\alpha/2})$.",
      ],
      theory: [
        "**The choice of $K$.** With $K$ folds each model is trained on $\\frac{K-1}{K}n$ points, which is less than $n$, so CV is slightly **pessimistic** (biased upward in error), most for small $K$. Leave-one-out has little bias but its estimates are highly correlated, so the variance can be large; $K=5$ or $10$ is a good compromise.",
        "**Everything in the pipeline goes inside the loop.** Any step that uses the outcome, such as choosing variables, scaling with the full data or tuning $\\lambda$, must be repeated within each training fold. Doing it once on all the data **leaks** information from the test folds and can make a useless model look excellent. To both tune and assess, use **nested** cross-validation.",
        "**The plug-in principle.** The bootstrap replaces the unknown distribution $F$ by the empirical distribution $\\hat F_n$ (mass $\\frac1n$ on each observation) and simulates from it. It works when the statistic is a smooth function of the data, and fails for statistics that depend on the extremes.",
        "**Choosing an interval.** The percentile interval is simple but can be biased when the statistic is; the **basic** interval corrects for that by reflecting; **BCa** adjusts for bias and skewness and is a good default; the **bootstrap-$t$** is best for the mean-like statistics.",
      ],
      proofs: [
        "**The leave-one-out shortcut.** For least squares let $e_i=y_i-x_i^\\top\\hat\\beta$ and $h_{ii}=x_i^\\top(X^\\top X)^{-1}x_i$. Deleting observation $i$ changes the fit by $\\hat\\beta_{(i)}=\\hat\\beta-(X^\\top X)^{-1}x_i\\frac{e_i}{1-h_{ii}}$ (Sherman-Morrison). Then the held-out residual is $y_i-x_i^\\top\\hat\\beta_{(i)}=e_i+\\frac{h_{ii}e_i}{1-h_{ii}}=\\frac{e_i}{1-h_{ii}}$, so $\\text{PRESS}=\\sum\\left(\\frac{e_i}{1-h_{ii}}\\right)^2$ needs one fit.",
        "**Optimism of the training error.** For fixed design points and new responses $y_i^*$ at the same $x_i$, $E[(y_i^*-\\hat y_i)^2]-E[(y_i-\\hat y_i)^2]=2\\,\\text{Cov}(\\hat y_i,y_i)$, because $y_i^*$ is independent of $\\hat y_i$ and has the same mean and variance as $y_i$. For least squares $\\hat y=Hy$, so $\\sum\\text{Cov}(\\hat y_i,y_i)=\\sigma^2\\text{tr}(H)=p\\sigma^2$, giving optimism $\\frac{2p\\sigma^2}{n}$ (the basis of Mallows' $C_p$).",
        "**The bootstrap variance of the mean.** The mean of a sample drawn from $\\hat F_n$ has variance $\\frac{\\hat\\sigma^2}{n}$ where $\\hat\\sigma^2=\\frac1n\\sum(x_i-\\bar x)^2$ is the variance of $\\hat F_n$. So the ideal bootstrap standard error is $\\frac{\\hat\\sigma}{\\sqrt n}$: the usual formula, apart from the factor $\\sqrt{\\frac{n-1}{n}}$. Simulation with $B$ draws approximates it up to Monte Carlo error that shrinks as $B$ grows.",
        "**How much of the data is in a bootstrap sample.** Each draw misses a given observation with probability $1-\\frac1n$, so all $n$ draws miss it with probability $\\left(1-\\frac1n\\right)^n\\to e^{-1}=.368$. A bootstrap sample contains about $63.2\\%$ of the distinct observations, and the rest are **out-of-bag**. This gives the $.632$ estimator $\\widehat{\\text{Err}}=.368\\,\\text{err}_{\\text{train}}+.632\\,\\text{err}_{\\text{oob}}$.",
        "**The bootstrap fails for the maximum.** Let $X_i\\sim U(0,\\theta)$ and $\\hat\\theta=\\max X_i$. The true distribution of $n(\\theta-\\hat\\theta)/\\theta$ tends to Exponential$(1)$, which has no atom. But in a bootstrap sample $\\hat\\theta^*=\\hat\\theta$ whenever the sample maximum is drawn at least once, which has probability $1-\\left(1-\\frac1n\\right)^n\\to.632$. The bootstrap distribution has a point mass of $.632$, so it cannot approximate the truth.",
        "**Leakage can fabricate performance.** With $n=50$ samples and $5000$ pure-noise predictors, selecting the $10$ predictors most correlated with the label on all the data and then cross-validating a classifier on those $10$ gives a cross-validated error near $0$, since the selection already used each test fold's labels. Repeating the selection inside each training fold gives about $50\\%$, the truth.",
      ],
      example: [
        "**Five-fold CV.** Fold errors (mean squared error) are $4.1,\\ 3.8,\\ 4.6,\\ 4.0,\\ 4.5$, so $\\text{CV}_5=4.2$. Their standard deviation is $.34$, so the standard error of the CV estimate is about $\\frac{.34}{\\sqrt5}=.15$: models whose CV errors differ by less than that are not clearly distinguishable.",
        "**Leave-one-out without refitting.** If an observation has least squares residual $e_i=.8$ and leverage $h_{ii}=.2$, its leave-one-out residual is $\\frac{.8}{1-.2}=1.0$; a high-leverage point with $h_{ii}=.9$ and the same residual would have $\\frac{.8}{.1}=8$.",
        "**Optimism.** For $n=50$, $p=5$ predictors and $\\sigma^2=2$, the expected gap between new-data error and training error is $\\frac{2(5)(2)}{50}=.4$. A training error of $1.6$ corresponds to an expected prediction error near $2.0$.",
        "**Bootstrap intervals.** For a sample median of $4.4$ with $B=1000$ resamples whose $2.5$th and $97.5$th percentiles are $3.1$ and $5.9$: the percentile interval is $(3.1,5.9)$ and the basic interval is $(2(4.4)-5.9,\\ 2(4.4)-3.1)=(2.9,5.7)$.",
        "**The $.632$ estimator.** With training error $.10$ and out-of-bag error $.30$, the estimate is $.368(.10)+.632(.30)=.226$, between the optimistic training error and the pessimistic out-of-bag error.",
        "**In a sample of $n$.** The chance a given observation appears in a bootstrap sample is $1-(1-1/n)^n$: $.75$ for $n=2$, $.651$ for $n=10$, and $.632$ in the limit.",
      ],
      mistakes: [
        "**Selecting features or tuning on all the data** before cross-validating (leakage).",
        "Using the **CV error of the best of many models** as an unbiased estimate of that model's performance; use nested CV or a final held-out set.",
        "Using **random folds for dependent data** (time series, clusters, repeated measures): use blocks.",
        "Bootstrapping **extreme-value statistics** (the maximum, the minimum) or with very small $n$.",
        "Resampling **rows** when the observations are not exchangeable (for example, repeated measurements on the same person).",
      ],
      formulas: [
        "$\\text{CV}_K=\\frac1n\\sum_iL(y_i,\\hat f^{-\\kappa(i)}(x_i))$; LOO residual $\\frac{e_i}{1-h_{ii}}$",
        "optimism $=\\frac2n\\sum\\text{Cov}(\\hat y_i,y_i)=\\frac{2p\\sigma^2}{n}$",
        "$P(\\text{in sample})=1-(1-\\tfrac1n)^n\\to.632$; $\\widehat{\\text{Err}}_{.632}=.368\\,\\text{err}+.632\\,\\text{err}_{\\text{oob}}$",
        "percentile: $(\\hat\\theta^*_{\\alpha/2},\\hat\\theta^*_{1-\\alpha/2})$; basic: $(2\\hat\\theta-\\hat\\theta^*_{1-\\alpha/2},\\ 2\\hat\\theta-\\hat\\theta^*_{\\alpha/2})$",
      ],
      deep: {
        intro: [
          "**Smoothed and parametric bootstrap.** The parametric bootstrap simulates from the fitted model $F_{\\hat\\theta}$ instead of $\\hat F_n$, which is more accurate if the model is right; the smoothed bootstrap adds a little noise to each resampled point.",
          "**Dependent data.** For time series use the **block bootstrap**, resampling blocks of consecutive observations of length $\\ell$ (with $\\ell\\to\\infty$ slowly) so that short-range dependence is preserved. For regression one can resample residuals rather than cases.",
          "**Higher-order accuracy.** Percentile intervals have coverage error of order $\\frac{1}{\\sqrt n}$, while the bootstrap-$t$ and BCa intervals have error of order $\\frac1n$, because they studentize or correct for bias and skewness (Edgeworth expansions).",
        ],
        key: [
          "**Parametric bootstrap:** simulate from the fitted model.",
          "**Block bootstrap:** resample blocks to keep dependence.",
          "**BCa and bootstrap-$t$:** second-order accurate intervals.",
        ],
        example: [
          "**Parametric.** Fit an exponential with rate $\\hat\\lambda$, then simulate new samples from Exp$(\\hat\\lambda)$ to get the standard error of $\\hat\\lambda$.",
          "**Block.** For $n=200$ weekly observations, resample blocks of length $10$ to build new series of length $200$.",
          "**Coverage.** A nominal $95\\%$ percentile interval for a skewed statistic may cover only $92\\%$ at $n=30$; BCa is typically closer to $95\\%$.",
        ],
        mistakes: [
          "Using a block length of $1$ for strongly autocorrelated data (this ignores the dependence).",
          "Trusting the percentile interval for a heavily biased or skewed statistic.",
          "Using too few bootstrap replicates for tail percentiles ($B=200$ is too few for a $95\\%$ interval).",
        ],
        formulas: [
          "bootstrap-$t$: use $\\frac{\\hat\\theta^*-\\hat\\theta}{\\widehat{\\text{se}}^*}$ to form the interval",
          "coverage error: percentile $O(n^{-1/2})$; BCa, bootstrap-$t$ $O(n^{-1})$",
          "block bootstrap: resample blocks of length $\\ell$",
        ],
      },
      quiz: [
        mc("Basics", "The training error of a fitted model is usually", "optimistic compared with error on new data", ["pessimistic", "exact", "negative"], "The model was fit to those data."),
        mc("Basics", "A bootstrap sample is drawn", "with replacement from the observed data", ["without replacement", "from a normal distribution always", "from new data"], "It has the same size $n$."),
        mc("Key ideas", "In $K$-fold cross-validation each fold is used", "once for validation and $K-1$ times for training", ["only for training", "twice for validation", "never"], "Then errors are averaged."),
        mc("Key ideas", "The leave-one-out residual for least squares is", "$e_i/(1-h_{ii})$", ["$e_i(1-h_{ii})$", "$e_i^2$", "$h_{ii}$"], "No refit is needed."),
        mc("Worked examples", "The five fold errors $4.1,3.8,4.6,4.0,4.5$ have mean", "$4.2$", ["$4.0$", "$4.6$", "$.34$"], "Their average is $\\text{CV}_5$."),
        mc("Worked examples", "With $e_i=.8$ and $h_{ii}=.2$ the LOO residual is", "$1.0$", ["$.64$", "$.8$", "$4$"], "$.8/(1-.2)$."),
        mc("Worked examples", "The basic interval for median $4.4$ and percentiles $(3.1,5.9)$ is", "$(2.9,5.7)$", ["$(3.1,5.9)$", "$(2.5,6.3)$", "$(4.4,5.9)$"], "$(2\\cdot4.4-5.9,\\ 2\\cdot4.4-3.1)$.", true),
        mc("Theory and proofs", "The optimism of the training error for least squares is", "$2p\\sigma^2/n$", ["$p\\sigma^2$", "$\\sigma^2/n$", "$0$"], "$\\sum\\text{Cov}(\\hat y_i,y_i)=p\\sigma^2$."),
        mc("Theory and proofs", "The probability a given point is in a bootstrap sample tends to", "$1-e^{-1}\\approx.632$", ["$.5$", "$1$", "$.368$"], "$1-(1-1/n)^n$."),
        mc("Theory and proofs", "The bootstrap fails for the sample maximum because", "the bootstrap distribution has a point mass at the observed maximum", ["the maximum is normal", "$n$ is small", "the variance is infinite"], "Probability about $.632$.", true),
        mc("Common mistakes", "Selecting features on all the data before cross-validating", "leaks information and gives a falsely low error", ["is the correct procedure", "raises the error", "has no effect"], "Repeat the selection inside each fold."),
        mc("Common mistakes", "For time series data cross-validation should use", "blocks that respect time order", ["random folds", "single points", "no validation"], "Random folds leak the future into training."),
        mc("Common mistakes", "The CV error of the best of many models is", "optimistically biased", ["unbiased", "pessimistic", "undefined"], "Use nested CV or a final held-out set.", true),
        mc("Quick reference", "A good default number of folds is", "$5$ or $10$", ["$2$", "$n/2$", "$1$"], "A compromise between bias and variance."),
        mc("Quick reference", "BCa intervals correct the percentile interval for", "bias and skewness", ["sample size", "outliers only", "ties"], "They are second-order accurate."),
      ],
    },
  );

  // ----- Figures -----

  const missingOutcomes = (() => {
    const rows = [["A", 2, 5, 1], ["B", 4, 6, 1], ["C", 6, 6, 0], ["D", 8, 12, 0]];
    let inner = text(300, 18, "Every unit has two potential outcomes; we see only one", label("fg-ta", "middle", 13));
    inner += text(80, 44, "unit", label("fg-tm", "middle", 11)) + text(160, 44, "treated?", label("fg-tm", "middle", 11)) + text(260, 44, "Y(0)", label("fg-tm", "middle", 11)) + text(360, 44, "Y(1)", label("fg-tm", "middle", 11)) + text(470, 44, "effect", label("fg-tm", "middle", 11));
    rows.forEach(([u, y0, y1, w], i) => {
      const y = 62 + i * 36;
      inner += rect(40, y - 16, 480, 30, "fg-box", 4) + text(80, y + 4, u, label("fg-t", "middle", 13)) + text(160, y + 4, w ? "yes" : "no", label("fg-t", "middle", 13));
      inner += w ? rect(232, y - 12, 56, 22, "fg-fill-b", 3) + text(260, y + 4, "?", label("fg-tb", "middle", 13)) + text(360, y + 4, String(y1), label("fg-ta", "middle", 13)) : text(260, y + 4, String(y0), label("fg-ta", "middle", 13)) + rect(332, y - 12, 56, 22, "fg-fill-b", 3) + text(360, y + 4, "?", label("fg-tb", "middle", 13));
      inner += text(470, y + 4, "?", label("fg-tb", "middle", 13));
    });
    inner += text(300, 218, "orange boxes: counterfactual outcomes that are never observed", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A table of four units A to D with columns for treated or not, the outcome without treatment Y of zero and the outcome with treatment Y of one; for each unit one of the two outcomes is shown and the other is a question mark, and so is the individual effect", { w: 560, h: 232 });
  })();
  const naiveVsAdjusted = (() => {
    const c = chart({ x: [0, 4], y: [-0.3, 0.15], pad: { l: 56, r: 16, t: 28, b: 44 } });
    let inner = c.axes({ xlabel: "", ylabel: "estimated effect on recovery rate", origin: true, xticks: [], yticks: [[-0.2], [-0.1], [0.1]] });
    inner += c.rect(0.6, -0.21, 1.4, 0, "fg-fill-b") + c.rect(2.4, 0, 3.2, 0.075, "fg-fill-a");
    inner += c.text(1, -0.24, "naive: −0.21", label("fg-tb", "middle", 12)) + c.text(2.8, 0.1, "adjusted: +0.075", label("fg-ta", "middle", 12));
    inner += c.text(1, 0.03, "compares unlike", label("fg-tm", "middle", 10)) + c.text(1, 0.012, "patients", label("fg-tm", "middle", 10)) + c.text(2.8, -0.055, "compares like", label("fg-tm", "middle", 10)) + c.text(2.8, -0.075, "with like", label("fg-tm", "middle", 10));
    return c.wrap(inner, "Two bars: the naive comparison of treated and untreated patients gives an apparent effect of minus point two one, while the adjusted effect after standardizing by severity is plus point zero seven five");
  })();
  FIGURES["potential-outcomes-causal-inference-randomization"] = [
    { section: "Key ideas", caption: "The fundamental problem: for each unit one potential outcome is missing.", svg: missingOutcomes },
    { section: "Worked examples", caption: "Confounding by severity reverses the sign: adjusting gives +0.075, not −0.21.", svg: naiveVsAdjusted },
  ];

  const shrinkRules = (() => {
    const c = chart({ x: [-4, 4], y: [-4, 4], pad: { l: 40, r: 16, t: 28, b: 36 } });
    const soft = (b) => Math.sign(b) * Math.max(Math.abs(b) - 1, 0);
    return c.wrap(c.axes({ xlabel: "least squares estimate b", ylabel: "penalized estimate", xticks: [[-2], [2]], yticks: [[-2], [2]] }) +
      c.line(-4, -4, 4, 4, "fg-grid", true) + c.curve((b) => b / 2, "fg-a", { from: -4, to: 4 }) + c.curve(soft, "fg-b", { from: -4, to: 4 }) +
      c.text(3.9, -2.2, "dashed: no penalty", label("fg-tm", "end", 10)) + c.text(3.9, -2.8, "ridge (λ = 1): b/2", label("fg-ta", "end", 11)) + c.text(3.9, -3.4, "lasso (λ = 1): soft threshold", label("fg-tb", "end", 11)) +
      c.text(0.2, -0.45, "zero for |b| ≤ 1", label("fg-tb", "start", 10)),
      "Penalized estimates plotted against the least squares estimate b: the dashed identity line, the ridge line with slope one half, and the lasso soft threshold function which is exactly zero for b between minus one and one and then parallel to the identity line");
  })();
  const biasVariance = (() => {
    const c = chart({ x: [0, 4], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "penalty λ (σ² = 1, true β = 1)", ylabel: "squared error", origin: false, xticks: [[0], [1], [2], [3], [4]], yticks: [[0.5], [1]] }) +
      c.curve((l) => 1 / ((1 + l) ** 2), "fg-b", { from: 0, to: 4 }) + c.curve((l) => (l * l) / ((1 + l) ** 2), "fg-c", { from: 0, to: 4 }) + c.curve((l) => (l * l + 1) / ((1 + l) ** 2), "fg-a", { from: 0, to: 4 }) +
      c.line(0, 1, 4, 1, "fg-grid", true) + c.point(1, 0.5, "fg-dot", 5) +
      c.text(1.1, 0.68, "best λ = 1: MSE = 0.5", label("fg-ta", "start", 11)) + c.text(3.95, 1.04, "least squares: MSE = 1", label("fg-tm", "end", 10)) + c.text(3.95, 0.78, "bias² rises", label("fg-tc", "end", 11)) + c.text(1.2, 0.2, "variance falls", label("fg-tb", "start", 11)),
      "Curves against the penalty lambda: variance falls from one, squared bias rises from zero toward one, and their sum the mean squared error dips to point five at lambda equal to one, below the least squares value of one shown as a dashed line");
  })();
  FIGURES["regularization-ridge-lasso-bias-variance"] = [
    { section: "Key ideas", caption: "Ridge shrinks every estimate; the lasso sets small ones to exactly zero.", svg: shrinkRules },
    { section: "Worked examples", caption: "A little bias buys a large drop in variance: the best penalty halves the error.", svg: biasVariance },
  ];

  const kFold = (() => {
    let inner = text(300, 18, "5-fold cross-validation: each fold is the test set once", label("fg-ta", "middle", 13));
    for (let r = 0; r < 5; r++) {
      const y = 36 + r * 30;
      inner += text(52, y + 17, "split " + (r + 1), label("fg-tm", "end", 11));
      for (let k = 0; k < 5; k++) inner += rect(62 + k * 90, y, 86, 24, k === r ? "fg-fill-b" : "fg-fill-a", 3) + text(62 + k * 90 + 43, y + 16, k === r ? "validate" : "train", label(k === r ? "fg-tb" : "fg-ta", "middle", 11));
    }
    inner += text(300, 206, "CV estimate = average of the five validation errors", label("fg-t", "middle", 12));
    return FG.svg(inner, "Five rows of five blocks: in each row a different block is marked validate and the other four are marked train, illustrating five fold cross validation", { w: 560, h: 220 });
  })();
  const inSample = (() => {
    const c = chart({ x: [1, 20], y: [0.5, 1.05], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "sample size n", ylabel: "P(observation is in a bootstrap sample)", origin: false, xticks: [[1], [5], [10], [15], [20]], yticks: [[0.632, "0.632"], [0.75], [1]] }) +
      c.curve((n) => 1 - Math.pow(1 - 1 / n, n), "fg-a", { from: 1, to: 20 }) + c.line(1, 1 - Math.exp(-1), 20, 1 - Math.exp(-1), "fg-b", true) +
      c.text(19.8, 0.7, "limit 1 − e⁻¹ = 0.632", label("fg-tb", "end", 11)) + c.text(2.4, 0.78, "n = 2: 0.75", label("fg-t", "start", 11)) + c.text(10.5, 0.92, "n = 10: 0.651", label("fg-t", "start", 11)),
      "The probability that a given observation appears in a bootstrap sample as a function of sample size n: it falls from one at n equal to one, through point seven five at n equal to two and point six five one at n equal to ten, toward the limit point six three two");
  })();
  FIGURES["cross-validation-and-bootstrap-resampling"] = [
    { section: "Key ideas", caption: "Every observation is used for validation exactly once.", svg: kFold },
    { section: "Worked examples", caption: "About 63.2% of the distinct observations appear in each bootstrap sample.", svg: inSample },
  ];
})();
