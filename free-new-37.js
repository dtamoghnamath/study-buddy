// Free-response questions for guides added after the first library (batch 37: statistics, graduate, models and multivariate methods, part 1).

Object.assign(FREE_RESPONSE, {
  "generalized-linear-models-link-functions-deviance": [
    fr(
      "A study counts events in two groups of four units each. Group $0$ has counts $2,4,3,3$ and group $1$ has counts $6,9,8,9$. Fit a Poisson regression with a log link and a group indicator. Give the coefficients, the rate ratio with a $95\\%$ confidence interval, the residual deviance and Pearson statistic, and a likelihood ratio test of the group effect.",
      "**Fit.** With the canonical log link the score equations are $X^\\top(y-\\mu)=0$. For an intercept and a $0/1$ indicator, these say that each group's fitted total equals its observed total, so $\\hat\\mu_0=\\bar y_0=3$ and $\\hat\\mu_1=\\bar y_1=8$. Hence $\\hat\\beta_0=\\ln3=1.099$ and $\\hat\\beta_1=\\ln\\frac83=.981$.",
      "**Rate ratio and interval.** $e^{\\hat\\beta_1}=2.67$. The information for the two group means gives $\\text{SE}(\\hat\\beta_1)=\\sqrt{\\frac1{12}+\\frac1{32}}=.339$, so the $95\\%$ interval for $\\beta_1$ is $.981\\pm1.96(.339)=(.317,1.644)$ and for the rate ratio is $(1.37,5.18)$. It excludes $1$.",
      "**Deviance and Pearson.** Using $D=2\\sum[y\\ln(y/\\hat\\mu)-(y-\\hat\\mu)]$ over the eight observations gives $D=1.47$ on $8-2=6$ degrees of freedom; the Pearson statistic $\\sum\\frac{(y-\\hat\\mu)^2}{\\hat\\mu}=1.42$, so $\\hat\\phi=\\frac{1.42}{6}=.24$. There is no overdispersion (the data are, if anything, slightly under-dispersed).",
      "**Likelihood ratio test.** The null model has the single mean $\\bar y=5.5$ and deviance $10.90$ on $7$ degrees of freedom. The statistic is $10.90-1.47=9.43$ on $1$ degree of freedom, so $p\\approx.002$ (the Wald test, $z=\\frac{.981}{.339}=2.90$, gives $p\\approx.004$). Group $1$ has a significantly higher event rate.",
    ),
    fr(
      "Show that for Poisson regression with the log link the IRLS weights and working response are $W=\\mu$ and $z=\\eta+\\frac{y-\\mu}{\\mu}$. Then run IRLS for an intercept-only model on the data $y=(1,3,5)$, starting from $\\beta=0$, for three iterations, and compare with the exact answer. Explain why the sequence overshoots.",
      "**Weights and working response.** For the Poisson family $V(\\mu)=\\mu$, and for the log link $g(\\mu)=\\ln\\mu$ has $g'(\\mu)=\\frac1\\mu$. So $W=\\frac{1}{V(\\mu)g'(\\mu)^2}=\\frac{1}{\\mu\\cdot\\mu^{-2}}=\\mu$ and $z=\\eta+(y-\\mu)g'(\\mu)=\\eta+\\frac{y-\\mu}{\\mu}$.",
      "**Exact answer.** The score equation is $\\sum(y_i-\\mu)=0$ with $\\mu=e^\\beta$, so $\\mu=\\bar y=3$ and $\\hat\\beta=\\ln3=1.0986$.",
      "**Iteration 1** (from $\\beta=0$, $\\mu=1$, $W=1$): $z_i=0+(y_i-1)=(0,2,4)$, and the weighted average is $\\frac{0+2+4}{3}=2$. **Iteration 2** ($\\mu=e^2=7.389$): $z_i=2+\\frac{y_i-7.389}{7.389}=(1.135,1.406,1.677)$, average $1.406$. **Iteration 3** ($\\mu=e^{1.406}=4.080$): $z_i=(.651,1.141,1.632)$, average $1.141$. The next iterates are $1.0995$ and $1.0986$, converging to $\\ln3$.",
      "**Why it overshoots.** The first step linearizes $\\ln\\mu$ at $\\mu=1$, where the log curve is steep relative to the data and the working responses are widely spread, so the step to $2$ goes far past $1.0986$. IRLS is Newton's (Fisher scoring) method, which is exact for a quadratic but can overshoot for a curved log likelihood from a poor starting point. Starting from $\\beta=\\ln\\bar y$ would converge in one step. Because the log likelihood here is concave, the iterations do converge.",
    ),
  ],
  "principal-component-analysis-eigendecomposition": [
    fr(
      "A bivariate population has mean $(2,2)$ and covariance matrix $\\Sigma=\\begin{pmatrix}3&1\\\\1&3\\end{pmatrix}$. Find the principal components, the share of variance explained by each, the scores of the observation $x=(6,4)$, and the reconstruction of $x$ from the first component alone. How does the squared reconstruction error relate to the eigenvalues?",
      "**Eigen-decomposition.** $\\det(\\Sigma-\\lambda I)=(3-\\lambda)^2-1=0$ gives $\\lambda_1=4$ and $\\lambda_2=2$. The eigenvectors are $v_1=\\frac1{\\sqrt2}(1,1)$ and $v_2=\\frac1{\\sqrt2}(1,-1)$.",
      "**Variance explained.** The total variance is $\\text{tr}\\,\\Sigma=6=4+2$. The first component explains $\\frac46=66.7\\%$ and the second $33.3\\%$.",
      "**Scores.** The centered observation is $x-\\mu=(4,2)$. So $z_1=\\frac{4+2}{\\sqrt2}=4.243$ and $z_2=\\frac{4-2}{\\sqrt2}=1.414$.",
      "**Reconstruction from one component.** $\\hat x=\\mu+z_1v_1=(2,2)+4.243\\cdot(.7071,.7071)=(5,5)$. The error is $(6,4)-(5,5)=(1,-1)$, with squared length $2$, which equals $z_2^2=1.414^2=2$.",
      "**Relation to eigenvalues.** For this observation the squared error is $z_2^2$. Averaged over the population, $E[z_2^2]=\\lambda_2=2$, so the expected squared reconstruction error of the one-component summary is exactly the discarded eigenvalue.",
    ),
    fr(
      "Four centered observations of two variables are $(3,1),(-1,1),(-1,-1),(-1,-1)$. (a) Find the sample covariance matrix and its principal components. (b) Repeat PCA on the correlation matrix. Explain why the answers differ and which you would use if the two variables were measured in different units.",
      "**(a) Covariance.** $\\sum x_1^2=12$, $\\sum x_2^2=4$, $\\sum x_1x_2=3-1+1+1=4$, and dividing by $n-1=3$ gives $S=\\begin{pmatrix}4&\\frac43\\\\\\frac43&\\frac43\\end{pmatrix}$. The trace is $\\frac{16}{3}$ and the determinant is $\\frac{16}3-\\frac{16}9=\\frac{32}{9}$, so $\\lambda=\\frac{16/3\\pm\\sqrt{(16/3)^2-4(32/9)}}{2}=4.552$ and $.781$. The first component explains $\\frac{4.552}{5.333}=85.4\\%$ and its loading vector is $(.924,.383)$, at $22.5^\\circ$ to the first axis: dominated by $x_1$, the variable with larger variance.",
      "**(b) Correlation.** $r=\\frac{4/3}{\\sqrt{4\\cdot4/3}}=.577$. The correlation matrix has eigenvalues $1\\pm r=1.577$ and $.423$, and equal-weight loading vectors $\\frac1{\\sqrt2}(1,1)$ and $\\frac1{\\sqrt2}(1,-1)$. The first component now explains $\\frac{1.577}{2}=78.9\\%$.",
      "**Why they differ.** PCA maximizes variance, and variance depends on units. In (a) $x_1$ has three times the variance of $x_2$ and so pulls the first axis toward itself. Standardizing gives each variable variance $1$, so only the correlation structure remains.",
      "**Which to use.** If the variables are in different units (say dollars and kilometers), covariance-based PCA depends on arbitrary choices of unit (changing dollars to cents would change the answer), so use the correlation matrix. Covariance-based PCA is appropriate when all variables share a unit and their relative variances are meaningful.",
    ),
  ],
  "factor-analysis-common-factors-rotation": [
    fr(
      "Three tests have correlations $r_{12}=.60$, $r_{13}=.48$, $r_{23}=.40$. Fit a one-factor model with standardized variables: find the loadings, communalities and uniquenesses, and verify the fit. Then compute the posterior variance of the factor given all three tests and say what it means.",
      "**Loadings.** With one factor $r_{ij}=\\lambda_i\\lambda_j$, so $\\lambda_1^2=\\frac{r_{12}r_{13}}{r_{23}}=\\frac{.60\\times.48}{.40}=.72$ and $\\lambda_1=.849$. Then $\\lambda_2=\\frac{r_{12}}{\\lambda_1}=.707$ and $\\lambda_3=\\frac{r_{13}}{\\lambda_1}=.566$.",
      "**Check.** $\\lambda_2\\lambda_3=.707\\times.566=.400=r_{23}$. With three variables and one factor the model is just identified (degrees of freedom $\\frac12[(3-1)^2-(3+1)]=0$), so it always fits; this check is automatic, not evidence for the model.",
      "**Communalities and uniquenesses.** $h^2=(.72,.50,.32)$, so $\\psi=1-h^2=(.28,.50,.68)$. The first test is mostly common factor; the third mostly something unique to it.",
      "**Posterior variance of the factor.** $\\text{Var}(f\\mid x)=\\left(1+\\sum\\frac{\\lambda_i^2}{\\psi_i}\\right)^{-1}$ with $\\frac{.72}{.28}+\\frac{.50}{.50}+\\frac{.32}{.68}=2.571+1+.471=4.042$. So the variance is $\\frac{1}{5.042}=.198$, and the three tests together recover the factor with $R^2=1-.198=.80$. A single test alone would give less: test $1$ alone gives $\\frac{1}{1+2.571}=.28$ posterior variance.",
    ),
    fr(
      "(a) For a variable with loadings $(.80,.40)$ on two factors, rotate the loadings by $45^\\circ$ and show that the communality is unchanged. (b) A one-factor analysis of three tests has $r_{12}=.90$, $r_{13}=.80$, $r_{23}=.50$; find the loading of test $1$ and say what is wrong. (c) How many factors can be fit to $p=4$ and to $p=5$ tests?",
      "**(a) Rotation.** The communality is $.80^2+.40^2=.80$. After rotating by $45^\\circ$ ($\\cos=\\sin=.7071$) the loadings are $(.80c+.40s,\\ -.80s+.40c)=(.849,-.283)$, with squared length $.72+.08=.80$. Rotation changes how the common variance is split among factors, not its total, and the implied covariance $\\Lambda\\Lambda^\\top+\\Psi$ is identical.",
      "**(b) A Heywood case.** $\\lambda_1^2=\\frac{.90\\times.80}{.50}=1.44$, so $\\lambda_1=1.2$ and the uniqueness is $\\psi_1=1-1.44=-.44<0$: a negative variance, which is impossible. The three correlations are not consistent with a one-factor model of standardized variables (the correlations of test $1$ are too high relative to $r_{23}$). Remedies: a different number of factors, collecting more data, or constraining $\\psi_1\\geq0$ and treating the fit with caution.",
      "**(c) Degrees of freedom.** For $p=4$ tests, one factor gives $\\frac12[(3)^2-5]=2$ and two factors give $\\frac12[(2)^2-6]=-1<0$, so only one factor can be tested. For $p=5$, one factor gives $\\frac12[16-6]=5$ and two factors give $\\frac12[9-7]=1$, so two factors can just be tested, with one degree of freedom for the fit.",
    ),
  ],
});
