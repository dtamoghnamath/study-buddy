// Free-response questions for guides added after the first library (batch 38: statistics, graduate, models and multivariate methods, part 2).

Object.assign(FREE_RESPONSE, {
  "discriminant-analysis-lda-qda-fisher": [
    fr(
      "Two normal populations have means $\\mu_0=(0,0)$ and $\\mu_1=(3,3)$ and a common covariance matrix $\\Sigma=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$. (a) Find the LDA direction, the boundary for equal priors, the Mahalanobis distance and the error rate. (b) Classify $x=(2.5,1)$ with equal priors and with priors $\\pi_1=.3$, and give the posterior probability of class $1$ in the second case.",
      "**(a) Direction.** $\\Sigma^{-1}=\\frac13\\begin{pmatrix}2&-1\\\\-1&2\\end{pmatrix}$, so $w=\\Sigma^{-1}(3,3)^\\top=\\frac13(3,3)=(1,1)$. The midpoint is $m=(1.5,1.5)$, so the boundary is $w^\\top(x-m)=0$, that is $x_1+x_2=3$.",
      "**Distance and error.** $\\Delta^2=(\\mu_1-\\mu_0)^\\top\\Sigma^{-1}(\\mu_1-\\mu_0)=w^\\top(3,3)=6$, so $\\Delta=2.449$ and the error rate (equal priors) is $\\Phi(-\\Delta/2)=\\Phi(-1.225)=.110$ for each class.",
      "**(b) Equal priors.** For $x=(2.5,1)$ the score is $w^\\top(x-m)=(2.5-1.5)+(1-1.5)=.5>0$, so $x$ is assigned to class $1$.",
      "**Priors $\\pi_1=.3$.** Add $\\ln\\frac{\\pi_1}{\\pi_0}=\\ln\\frac{.3}{.7}=-.847$ to the score: $.5-.847=-.347<0$, so $x$ is now assigned to class $0$. The log posterior odds of class $1$ are $-.347$, so $P(1\\mid x)=\\frac{1}{1+e^{.347}}=.414$: the rarer class is a little less likely than not. Priors change the intercept (the boundary shifts to $x_1+x_2=3+.847=3.85$), not the direction.",
    ),
    fr(
      "Two populations are centered at the same point: class $0$ is $N(0,1)$ and class $1$ is $N(0,4)$, with equal priors. Explain why LDA fails, derive the QDA rule, and compute its error rate for each class.",
      "**Why LDA fails.** LDA's direction is $\\Sigma^{-1}(\\mu_1-\\mu_0)=0$ when the means are equal (and it assumes a common variance, which is false here), so it has no information to separate the groups. The classes differ in **spread**, not location.",
      "**QDA rule.** Assign to class $1$ when $f_1(x)>f_0(x)$: $\\frac{1}{2}e^{-x^2/8}>e^{-x^2/2}\\cdot1$ (with the densities $\\frac1{\\sqrt{2\\pi}}e^{-x^2/2}$ and $\\frac{1}{2\\sqrt{2\\pi}}e^{-x^2/8}$). Taking logs, $-\\ln2-\\frac{x^2}8>-\\frac{x^2}2$, so $\\frac{3x^2}{8}>\\ln2$ and $x^2>\\frac{8\\ln2}3=1.848$. The rule is: class $1$ when $|x|>1.36$, class $0$ otherwise: a **quadratic** boundary with two points.",
      "**Error rates.** Class $0$ is misclassified when $|x|>1.36$: $P(|Z|>1.36)=2(1-\\Phi(1.36))=.174$. Class $1$ (standard deviation $2$) is misclassified when $|x|<1.36$: $P(|Z|<.68)=2\\Phi(.68)-1=.503$. The average error is $\\frac{.174+.503}{2}=.339$.",
      "**Interpretation.** The error is high because the distributions overlap heavily: the narrow class sits inside the wide one. The quadratic term is what lets QDA use the difference in variances, and it is only available when the covariance matrices are allowed to differ.",
    ),
  ],
  "time-series-stationarity-arma-spectral-density": [
    fr(
      "Consider $X_t=.6X_{t-1}-.08X_{t-2}+Z_t$ with $Z_t$ white noise of variance $\\sigma^2=1$. Show that the process is causal, find $\\rho_1$, $\\rho_2$ and $\\rho_3$ by the Yule-Walker equations, and find the variance $\\gamma(0)$. Say how the partial autocorrelation behaves.",
      "**Causality.** The conditions $\\phi_1+\\phi_2=.52<1$, $\\phi_2-\\phi_1=-.68<1$ and $|\\phi_2|=.08<1$ hold. (Equivalently, $1-.6z+.08z^2=(1-.4z)(1-.2z)$ has roots $2.5$ and $5$, both outside the unit circle.) So the process is causal and stationary.",
      "**Autocorrelations.** From $\\rho_1=\\frac{\\phi_1}{1-\\phi_2}=\\frac{.6}{1.08}=.556$, then $\\rho_2=\\phi_1\\rho_1+\\phi_2\\rho_0=.6(.556)-.08=.253$ and $\\rho_3=\\phi_1\\rho_2+\\phi_2\\rho_1=.6(.253)-.08(.556)=.108$. They decay geometrically (like $.4^h$ and $.2^h$ combined).",
      "**Variance.** From the $h=0$ equation, $\\gamma(0)=\\frac{\\sigma^2}{1-\\phi_1\\rho_1-\\phi_2\\rho_2}=\\frac{1}{1-.333+.0203}=1.456$.",
      "**Partial autocorrelation.** For an AR$(2)$ process the partial autocorrelation at lag $2$ equals $\\phi_2=-.08$ and it is exactly $0$ for all lags above $2$: the PACF **cuts off** after lag $p=2$, while the ACF tails off. This pair of patterns is how the order of an AR model is read from the sample plots.",
    ),
    fr(
      "An MA(1) process $X_t=Z_t+2Z_{t-1}$ has $\\sigma^2=1$. Find its autocorrelation and find the invertible MA(1) with the same second-order structure. Then find the spectral density of the invertible form for $\\theta=.5$, $\\sigma^2=1$ at frequencies $0$ and $\\pi$, and explain what the ratio means.",
      "**Autocorrelation.** $\\gamma(0)=\\sigma^2(1+\\theta^2)=5$, $\\gamma(1)=\\sigma^2\\theta=2$ and $\\gamma(h)=0$ for $h\\geq2$, so $\\rho(1)=\\frac25=.4$ and $\\rho(h)=0$ for $h\\geq2$. This model is **not invertible** ($|\\theta|=2>1$).",
      "**The invertible twin.** Replace $\\theta$ by $\\frac1\\theta=.5$ and adjust the noise variance so that $\\gamma(0)$ is unchanged: $\\sigma'^2(1+.25)=5$, so $\\sigma'^2=4$. Then $\\gamma(1)=\\sigma'^2(.5)=2$ and $\\rho(1)=\\frac{.5}{1.25}=.4$ again. The two models have the same autocovariances (so the same distribution if Gaussian), and we report the invertible one, which can be written $Z_t=\\sum_j(-.5)^jX_{t-j}$ and so lets us recover the noise from past data.",
      "**Spectral density.** For an MA(1), $f(\\omega)=\\frac{\\sigma^2}{2\\pi}|1+\\theta e^{-i\\omega}|^2=\\frac{\\sigma^2}{2\\pi}(1+2\\theta\\cos\\omega+\\theta^2)$. With $\\theta=.5$ and $\\sigma^2=1$: $f(0)=\\frac{2.25}{2\\pi}=.358$ and $f(\\pi)=\\frac{.25}{2\\pi}=.0398$.",
      "**Interpretation.** The ratio is $\\frac{2.25}{.25}=9=\\left(\\frac{1+\\theta}{1-\\theta}\\right)^2$. A positive $\\theta$ gives positive lag-1 correlation, so the series moves slowly and its variance is concentrated at low frequencies; a negative $\\theta$ would reverse the picture. The area under $f$ over $(-\\pi,\\pi)$ equals $\\gamma(0)=1.25$.",
    ),
  ],
});
