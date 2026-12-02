// Free-response questions for guides added after the first library (batch 31: statistics, undergraduate, regression).

Object.assign(FREE_RESPONSE, {
  "multiple-regression-and-diagnostics": [
    fr(
      "In a simple regression with $x=1,2,3,4,10$, compute the leverage $h_{ii}=\\frac1n+\\frac{(x_i-\\bar x)^2}{\\sum(x_j-\\bar x)^2}$ of each point, check that the leverages sum to $p=2$, and explain which point matters most and why leverage alone does not make a point influential.",
      "Here $\\bar x=4$, the deviations are $-3,-2,-1,0,6$, and $\\sum(x_j-\\bar x)^2=9+4+1+0+36=50$. So $h_{11}=.2+\\frac9{50}=.38$, $h_{22}=.2+.08=.28$, $h_{33}=.2+.02=.22$, $h_{44}=.20$ and $h_{55}=.2+\\frac{36}{50}=.92$. The sum is $.38+.28+.22+.20+.92=2.00=p$, as it must be for a projection matrix with trace $p$.",
      "The point $x=10$ has leverage $.92$, close to the maximum of $1$: it is far from the other $x$ values, so the fitted line is pulled almost through it. Its residual variance is only $\\sigma^2(1-.92)=.08\\sigma^2$, so the residual is small even if the point is unusual, which is why residual plots can hide such a point.",
      "High leverage means the point **could** change the fit a lot, not that it does. If the point lies close to the line that the other four define, removing it barely changes the slope, so it is not influential. A point is influential when it has high leverage **and** a response that is out of line with the rest, which Cook's distance, $D_i=\\frac{e_i^2}{ps^2}\\frac{h_{ii}}{(1-h_{ii})^2}$, combines into a single number.",
    ),
    fr(
      "The true model is $y=2x_1+3x_2+\\varepsilon$, but $x_2=0.5x_1+u$ where $u$ is unrelated to $x_1$. (a) What slope does a regression of $y$ on $x_1$ alone estimate? (b) If $x_1$ and $x_2$ have correlation $.8$, find the VIF and explain what it does to the standard error of the coefficient of $x_1$ in the full model.",
      "**(a)** Substituting, $y=2x_1+3(0.5x_1+u)+\\varepsilon=3.5x_1+3u+\\varepsilon$. Since $u$ is unrelated to $x_1$ it behaves like extra noise, so the regression on $x_1$ alone estimates the slope $\\beta_1+\\beta_2\\delta=2+3(0.5)=3.5$. This is the **omitted variable bias** of $\\beta_2\\delta=1.5$: the simple slope also picks up the effect of $x_2$, which moves with $x_1$.",
      "In the **full** model, the coefficient of $x_1$ is $2$, the effect of $x_1$ with $x_2$ held fixed. Both numbers are correct answers to different questions, which is why a coefficient depends on which other predictors are in the model.",
      "**(b)** $\\text{VIF}=\\frac1{1-r^2}=\\frac1{1-.64}=2.78$. The variance of $\\hat\\beta_1$ is $2.78$ times what it would be if the predictors were uncorrelated, so the standard error is $\\sqrt{2.78}\\approx1.67$ times larger. The estimates are still unbiased, but they are less precise because the data contain few cases where $x_1$ changes while $x_2$ stays fixed, so confidence intervals are wider and $t$ tests lose power.",
    ),
  ],
  "logistic-regression-odds-and-likelihood": [
    fr(
      "A fitted model for passing is $\\ln\\frac{p}{1-p}=-2+0.5x$, where $x$ is hours of preparation. Find the probability of passing at $x=0,4,8$, the odds ratio per hour and per $4$ hours, and the number of hours at which the probability is $.9$. Explain why the probability gains are not equal for equal increases in hours.",
      "At $x=0$, $z=-2$ and $p=\\frac1{1+e^{2}}=.119$. At $x=4$, $z=0$ and $p=.5$. At $x=8$, $z=2$ and $p=\\frac1{1+e^{-2}}=.881$. The odds ratio per hour is $e^{0.5}=1.65$, and per $4$ hours is $e^{2}=7.39$.",
      "For $p=.9$ the odds are $9$, so $z=\\ln9=2.197$ and $-2+0.5x=2.197$, giving $x=\\frac{4.197}{0.5}=8.39$ hours.",
      "The probability rises from $.119$ to $.5$ ($+.381$) over the first $4$ hours and from $.5$ to $.881$ ($+.381$) over the next $4$ by symmetry, but a single hour changes the probability by $\\beta_1p(1-p)=.5\\cdot.25=.125$ near $p=.5$ and only $.5(.119)(.881)=.052$ near $p=.119$. The **odds** multiply by the same factor $1.65$ each hour, but a constant factor on the odds is a small change in probability when $p$ is near $0$ or $1$ and a large one near $.5$.",
    ),
    fr(
      "In a trial, $40$ of $100$ treated patients and $20$ of $100$ controls recover. Fit a logistic model with a treatment indicator by finding $\\hat\\beta_0$ and $\\hat\\beta_1$ from the score equations' consequence, then give the odds ratio with an approximate $95\\%$ interval using $\\text{SE}=\\sqrt{\\frac1a+\\frac1b+\\frac1c+\\frac1d}$, and interpret it.",
      "For a binary predictor the score equations force the fitted probabilities to equal the observed proportions in each group, so $\\hat\\beta_0=\\ln\\text{odds}_{\\text{control}}=\\ln\\frac{20}{80}=\\ln.25=-1.386$ and $\\hat\\beta_0+\\hat\\beta_1=\\ln\\frac{40}{60}=-0.405$, giving $\\hat\\beta_1=-0.405+1.386=0.981$.",
      "The odds ratio is $e^{0.981}=2.67=\\frac{40/60}{20/80}$. With the table $a=40,b=60,c=20,d=80$, $\\text{SE}=\\sqrt{\\frac1{40}+\\frac1{60}+\\frac1{20}+\\frac1{80}}=\\sqrt{.1042}=.323$, so $z=\\frac{.981}{.323}=3.04$. The interval for $\\beta_1$ is $.981\\pm1.96(.323)=(.349,1.614)$, so the odds ratio lies in $(e^{.349},e^{1.614})=(1.42,5.02)$.",
      "Interpretation: the odds of recovery are about $2.7$ times as high with treatment as without, and the data are consistent with an increase in the odds from about $1.4$ to $5$ times. This is **not** a $2.7$-fold increase in the probability (it rose from $.20$ to $.40$, a doubling), and the interval is wide, so the size of the benefit is uncertain even though the $p$-value is small.",
    ),
  ],
  "model-selection-aic-bic-cross-validation": [
    fr(
      "With $n=100$ observations, models with $p=2,3,5$ parameters have $\\text{SSE}=400,360,350$. Compute the Gaussian AIC $=n\\ln\\frac{\\text{SSE}}n+2p$ and BIC $=n\\ln\\frac{\\text{SSE}}n+p\\ln n$ for each, say which each criterion picks, and give the relative likelihood of the runner-up under AIC.",
      "AIC: $p=2$: $100\\ln4+4=138.63+4=142.63$. $p=3$: $100\\ln3.6+6=128.09+6=134.09$. $p=5$: $100\\ln3.5+10=125.28+10=135.28$. AIC picks $p=3$.",
      "BIC with $\\ln100=4.605$: $p=2$: $138.63+9.21=147.84$. $p=3$: $128.09+13.82=141.91$. $p=5$: $125.28+23.03=148.31$. BIC also picks $p=3$.",
      "The runner-up under AIC is $p=5$ with $\\Delta=135.28-134.09=1.19$, so its relative likelihood is $e^{-1.19/2}=e^{-.595}=.55$: not strongly disfavored. The extra two parameters reduce SSE only from $360$ to $350$, which is too little to justify the penalty (BIC makes this clearer, since its penalty of $4.6$ per parameter is larger than $2$).",
    ),
    fr(
      "(a) Show that $\\text{MSE}=\\text{variance}+\\text{bias}^2$. (b) Estimating a mean $\\mu$ with $n=25$ and $\\sigma=5$, compare $\\bar x$ with the shrunk estimator $0.9\\bar x$ when $\\mu=2$ and when $\\mu=10$, and explain how this illustrates the bias-variance tradeoff.",
      "**(a)** Write $\\hat\\theta-\\theta=(\\hat\\theta-E\\hat\\theta)+(E\\hat\\theta-\\theta)$. Squaring and taking expectations, the cross term is $2(E\\hat\\theta-\\theta)\\,E(\\hat\\theta-E\\hat\\theta)=0$, because the second factor is zero. So $E(\\hat\\theta-\\theta)^2=\\text{Var}(\\hat\\theta)+(\\text{bias})^2$.",
      "**(b)** For $\\bar x$, $\\text{Var}=\\frac{25}{25}=1$ and bias $0$, so $\\text{MSE}=1$ for every $\\mu$. For $0.9\\bar x$, $\\text{Var}=.81$ and bias $=-0.1\\mu$. When $\\mu=2$: bias$^2=.04$, so $\\text{MSE}=.85<1$, and the shrunk estimator wins. When $\\mu=10$: bias$^2=1$, so $\\text{MSE}=1.81>1$, and it loses.",
      "Shrinking accepts some bias in return for lower variance, which pays off when the true effect is small (the shrunk estimate is already near the truth) and costs when it is large. This is the idea behind ridge regression and the lasso, and the reason a simpler, slightly biased model can predict new data better than a complex unbiased one. The best amount of shrinkage is not known in advance, so it is chosen by cross-validation.",
    ),
  ],
});
