// Built-in topics (Statistics, graduate, batch 5: models and multivariate methods, part 2): discriminant
// analysis, time series and stochastic processes.
(() => {
  const { chart } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";
  const normalPdf = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));

  TOPICS.push(
    {
      id: "discriminant-analysis-lda-qda-fisher",
      subject: "Statistics",
      stage: "Graduate",
      title: "Discriminant Analysis: LDA, QDA and Fisher's Discriminant",
      review: GRAD_NOTE,
      keywords: ["linear discriminant analysis with a common covariance", "quadratic discriminant analysis with unequal covariances", "fisher linear discriminant direction", "bayes classifier minimizes misclassification probability", "mahalanobis distance between class means", "discriminant function and decision boundary", "misclassification rate phi of minus delta over two", "pooled covariance matrix for classification", "prior probabilities shift the decision boundary", "classification into two normal populations"],
      intro: [
        "**Discriminant analysis** classifies an observation $x$ into one of $K$ groups using the distribution of $x$ within each group. If group $k$ has density $f_k$ and prior probability $\\pi_k$, Bayes' theorem gives $P(k\\mid x)\\propto\\pi_kf_k(x)$, and the best classification rule picks the group with the largest value.",
        "Assuming each $f_k$ is **multivariate normal** with its own mean $\\mu_k$ gives **quadratic discriminant analysis** (QDA). Assuming in addition that all groups **share one covariance matrix** $\\Sigma$ gives **linear discriminant analysis** (LDA), whose decision boundaries are hyperplanes.",
        "R. A. Fisher reached the same linear rule without any normality assumption, by looking for the direction along which the groups are best separated: the one that maximizes between-group spread relative to within-group spread.",
      ],
      key: [
        "**Bayes rule:** assign $x$ to $\\arg\\max_k\\pi_kf_k(x)$. It minimizes the probability of misclassification.",
        "**LDA score:** $\\delta_k(x)=x^\\top\\Sigma^{-1}\\mu_k-\\frac12\\mu_k^\\top\\Sigma^{-1}\\mu_k+\\ln\\pi_k$; assign to the largest $\\delta_k$.",
        "**Two classes:** $\\delta_1-\\delta_0=w^\\top\\left(x-\\frac{\\mu_0+\\mu_1}{2}\\right)+\\ln\\frac{\\pi_1}{\\pi_0}$, with direction $w=\\Sigma^{-1}(\\mu_1-\\mu_0)$.",
        "**Mahalanobis distance:** $\\Delta^2=(\\mu_1-\\mu_0)^\\top\\Sigma^{-1}(\\mu_1-\\mu_0)$; with equal priors the error rate is $\\Phi\\left(-\\frac\\Delta2\\right)$.",
        "**QDA** allows a covariance matrix $\\Sigma_k$ for each group; its boundaries are quadratic curves.",
      ],
      theory: [
        "**Why LDA is linear.** The quadratic term $-\\frac12x^\\top\\Sigma^{-1}x$ is the same for every class when the covariance is shared, so it cancels from comparisons, leaving a function linear in $x$. With different covariances it does not cancel, and the boundary is a quadratic curve.",
        "**Direction versus distance.** The vector $w=\\Sigma^{-1}(\\mu_1-\\mu_0)$ is not the line between the means: it is **tilted** to avoid directions with high within-group variance and to use correlations among the variables. A variable can get zero weight even though its means differ.",
        "**Priors move the boundary, not the direction.** Unequal priors add $\\ln\\frac{\\pi_1}{\\pi_0}$ to the score, shifting the hyperplane toward the rarer class, so fewer observations are assigned to it.",
        "**Bias versus variance.** LDA estimates fewer parameters than QDA and is more stable for small samples; QDA is more flexible but needs more data. With $p$ close to $n$ the sample covariance is unreliable and regularized variants (shrinking $\\Sigma$ toward a diagonal matrix) are used.",
      ],
      proofs: [
        "**Bayes classification minimizes error.** Assigning $x$ to class $k$ errs with probability $1-P(k\\mid x)$. This is smallest for the $k$ with the largest posterior probability, for every $x$, so the rule that picks it also minimizes the overall error $E[1-\\max_kP(k\\mid x)]$.",
        "**The LDA discriminant.** With a shared covariance, $\\ln\\pi_kf_k(x)=\\ln\\pi_k-\\frac12\\ln|\\Sigma|-\\frac p2\\ln2\\pi-\\frac12(x-\\mu_k)^\\top\\Sigma^{-1}(x-\\mu_k)$. Expanding the quadratic and discarding terms common to all classes ($\\ln|\\Sigma|$, the constant and $x^\\top\\Sigma^{-1}x$) leaves $\\delta_k(x)=x^\\top\\Sigma^{-1}\\mu_k-\\frac12\\mu_k^\\top\\Sigma^{-1}\\mu_k+\\ln\\pi_k$.",
        "**Two-class boundary.** Since $\\mu_1^\\top\\Sigma^{-1}\\mu_1-\\mu_0^\\top\\Sigma^{-1}\\mu_0=(\\mu_1+\\mu_0)^\\top\\Sigma^{-1}(\\mu_1-\\mu_0)$, we get $\\delta_1-\\delta_0=w^\\top x-\\frac12(\\mu_1+\\mu_0)^\\top w+\\ln\\frac{\\pi_1}{\\pi_0}=w^\\top\\left(x-\\frac{\\mu_0+\\mu_1}{2}\\right)+\\ln\\frac{\\pi_1}{\\pi_0}$ with $w=\\Sigma^{-1}(\\mu_1-\\mu_0)$. This is the log posterior odds; the boundary is where it is $0$.",
        "**Fisher's criterion.** Maximize $J(w)=\\frac{(w^\\top a)^2}{w^\\top\\Sigma w}$ with $a=\\mu_1-\\mu_0$. By Cauchy-Schwarz, $(w^\\top a)^2=\\left((\\Sigma^{1/2}w)^\\top(\\Sigma^{-1/2}a)\\right)^2\\leq(w^\\top\\Sigma w)(a^\\top\\Sigma^{-1}a)$, with equality when $\\Sigma^{1/2}w\\propto\\Sigma^{-1/2}a$, that is $w\\propto\\Sigma^{-1}a$. The maximum value is $a^\\top\\Sigma^{-1}a=\\Delta^2$: the same direction as LDA.",
        "**Error rate.** Under class $k$, $w^\\top x\\sim N(w^\\top\\mu_k,\\,w^\\top\\Sigma w)$ with $w^\\top\\Sigma w=\\Delta^2$, and the two means of $w^\\top x$ differ by $w^\\top a=\\Delta^2$. With equal priors the threshold is the midpoint, a distance $\\frac{\\Delta^2}{2}$ from each mean, which is $\\frac{\\Delta^2/2}{\\Delta}=\\frac\\Delta2$ standard deviations. Each class is misclassified with probability $\\Phi(-\\Delta/2)$.",
        "**QDA and the parameter count.** With $\\Sigma_k$ different, $\\ln\\frac{f_1}{f_0}$ contains $-\\frac12x^\\top(\\Sigma_1^{-1}-\\Sigma_0^{-1})x$ and $-\\frac12\\ln\\frac{|\\Sigma_1|}{|\\Sigma_0|}$, so the boundary is quadratic. For $p=10$ variables and $K=3$ classes, LDA estimates $30$ means, one covariance matrix ($55$ parameters) and $2$ priors, $87$ in all; QDA estimates $3$ covariance matrices, $30+165+2=197$.",
      ],
      example: [
        "**One variable.** Group $0$ is $N(0,4)$ and group $1$ is $N(3,4)$ ($\\sigma=2$), equal priors. The boundary is the midpoint $1.5$ and $\\Delta=\\frac{3}{2}=1.5$, so each group is misclassified with probability $\\Phi(-.75)=.227$.",
        "**Unequal priors.** If $\\pi_1=.2$ and $\\pi_0=.8$, the boundary moves to $\\frac{3}{2}+\\frac{\\sigma^2\\ln(\\pi_0/\\pi_1)}{\\mu_1-\\mu_0}=1.5+\\frac{4\\ln4}{3}=3.35$. The overall error becomes $.8\\left(1-\\Phi\\left(\\frac{3.35}{2}\\right)\\right)+.2\\,\\Phi\\left(\\frac{3.35-3}{2}\\right)=.152$, compared with $.227$ for the midpoint rule.",
        "**Two variables.** Take $\\mu_0=(0,0)$, $\\mu_1=(2,1)$ and $\\Sigma=\\begin{pmatrix}1&.5\\\\.5&1\\end{pmatrix}$. Then $\\Sigma^{-1}=\\frac{1}{.75}\\begin{pmatrix}1&-.5\\\\-.5&1\\end{pmatrix}$ and $w=\\Sigma^{-1}(2,1)^\\top=\\frac{1}{.75}(1.5,0)=(2,0)$.",
        "**Reading the direction.** The second variable gets **zero weight**: it differs between the groups, but it is correlated with the first variable, and once $x_1$ is known it adds no discrimination. The boundary is $x_1=1$ (with equal priors). The Mahalanobis distance is $\\Delta^2=w^\\top(\\mu_1-\\mu_0)=4$, so $\\Delta=2$ and the error is $\\Phi(-1)=.159$, even though the Euclidean distance between the means is $\\sqrt5=2.24$.",
        "**A classification.** The point $x=(1.5,2)$ has $w^\\top\\left(x-\\frac{\\mu_0+\\mu_1}2\\right)=2(1.5-1)=1>0$, so with equal priors it is assigned to group $1$.",
      ],
      mistakes: [
        "Assuming the discriminant direction is the **line between the group means**.",
        "Using LDA when the groups have **clearly different covariance matrices**, or QDA with a **small sample**.",
        "Evaluating accuracy on the **training data**, which is optimistic; use cross-validation or a test set.",
        "Ignoring **priors**: if one group is rare, the Bayes rule rarely assigns to it (use costs or thresholds if misses are expensive).",
        "Reading $\\Phi(-\\Delta/2)$ as the error for **unequal priors or non-normal groups**.",
      ],
      formulas: [
        "$\\delta_k(x)=x^\\top\\Sigma^{-1}\\mu_k-\\frac12\\mu_k^\\top\\Sigma^{-1}\\mu_k+\\ln\\pi_k$",
        "$w=\\Sigma^{-1}(\\mu_1-\\mu_0)$; $\\Delta^2=(\\mu_1-\\mu_0)^\\top\\Sigma^{-1}(\\mu_1-\\mu_0)$",
        "equal priors: error $=\\Phi(-\\Delta/2)$; pooled $S=\\frac{\\sum(n_k-1)S_k}{n-K}$",
        "1-D boundary: $\\frac{\\mu_0+\\mu_1}2+\\frac{\\sigma^2\\ln(\\pi_0/\\pi_1)}{\\mu_1-\\mu_0}$",
      ],
      deep: {
        intro: [
          "**Regularized discriminant analysis.** Shrink each $\\Sigma_k$ toward the pooled matrix, and the pooled matrix toward a multiple of the identity: $\\Sigma_k(\\alpha,\\gamma)$. This interpolates between QDA, LDA and a nearest-mean rule, and fixes singular covariance estimates when $p>n$.",
          "**Reduced rank LDA.** With $K$ classes, the class means span at most $K-1$ dimensions, so LDA projects onto at most $K-1$ **canonical variates**, giving a low-dimensional view of the classes.",
          "**Logistic regression versus LDA.** Both give linear log odds. LDA models the full joint distribution of $x$ and is more efficient if the normal model is right; logistic regression models only $P(y\\mid x)$ and is more robust when it is not.",
        ],
        key: [
          "**RDA:** shrinkage of covariances for stability.",
          "**Canonical variates:** at most $K-1$ useful discriminant directions.",
          "**LDA vs logistic:** efficiency versus robustness.",
        ],
        example: [
          "**Dimension.** For $K=3$ species measured with $p=50$ variables, the plot of the first two canonical variates shows everything LDA uses.",
          "**RDA.** For $p=100$ and $n=60$ the sample covariance is singular, but $\\hat\\Sigma+\\lambda I$ is invertible for any $\\lambda>0$.",
          "**Robustness.** With a binary predictor in $x$, the normal model is wrong, and logistic regression typically does better.",
        ],
        mistakes: [
          "Using LDA with predictors that are clearly categorical or heavily skewed without checking.",
          "Inverting a nearly singular sample covariance matrix without regularization.",
          "Plotting more than $K-1$ canonical variates and expecting separation in them.",
        ],
        formulas: [
          "RDA: $\\Sigma_k(\\alpha,\\gamma)=\\alpha\\hat\\Sigma_k+(1-\\alpha)[\\gamma\\hat\\Sigma+(1-\\gamma)\\bar\\sigma^2I]$",
          "canonical variates: at most $\\min(K-1,p)$",
          "LDA log odds: linear in $x$; logistic: linear in $x$ by assumption",
        ],
      },
      quiz: [
        mc("Basics", "The Bayes classifier assigns $x$ to the class with the", "largest posterior probability", ["smallest prior", "smallest variance", "nearest origin"], "$\\propto\\pi_kf_k(x)$."),
        mc("Basics", "LDA assumes the classes have", "normal distributions with a common covariance matrix", ["identical means", "different covariance matrices", "uniform distributions"], "QDA drops the common covariance."),
        mc("Key ideas", "In LDA the decision boundary is", "a hyperplane", ["a circle", "a parabola always", "a single point in every dimension"], "The quadratic term cancels."),
        mc("Key ideas", "The two-class discriminant direction is", "$\\Sigma^{-1}(\\mu_1-\\mu_0)$", ["$\\mu_1-\\mu_0$", "$\\Sigma(\\mu_1-\\mu_0)$", "$\\mu_1+\\mu_0$"], "Tilted by the within-class covariance."),
        mc("Worked examples", "In the 1-D example the equal-prior error rate is", "$\\Phi(-.75)\\approx.227$", ["$.5$", "$\\Phi(-3)$", "$.05$"], "$\\Delta=\\frac32$, error $\\Phi(-\\Delta/2)$."),
        mc("Worked examples", "With priors $(.8,.2)$ the boundary moves", "toward the rarer class's mean (to $3.35$)", ["to $0$", "to the left of $1.5$", "does not move"], "Add $\\sigma^2\\ln(\\pi_0/\\pi_1)/(\\mu_1-\\mu_0)$."),
        mc("Worked examples", "In the 2-variable example the weight on $x_2$ is", "$0$", ["$1$", "$.5$", "$-1$"], "$w=(2,0)$.", true),
        mc("Theory and proofs", "The Bayes rule minimizes", "the probability of misclassification", ["the variance", "the sample size", "the number of classes"], "It picks the largest posterior at every $x$."),
        mc("Theory and proofs", "Fisher's criterion maximizes", "between-class separation relative to within-class variance", ["the total variance", "the number of classes", "the prior"], "$J(w)=(w^\\top a)^2/(w^\\top\\Sigma w)$."),
        mc("Theory and proofs", "The maximum of Fisher's ratio equals", "$\\Delta^2$, the squared Mahalanobis distance", ["$1$", "$\\Delta$", "$\\ln\\Delta$"], "By Cauchy-Schwarz.", true),
        mc("Common mistakes", "Accuracy measured on the training data is", "optimistic", ["pessimistic", "exact", "always $50\\%$"], "Use cross-validation or held-out data."),
        mc("Common mistakes", "QDA with a small sample can", "overfit, because it estimates many covariance parameters", ["underfit always", "ignore the means", "give negative errors"], "$K$ covariance matrices."),
        mc("Common mistakes", "The discriminant direction is generally not", "the line joining the class means", ["a vector", "linear in $x$", "related to $\\Sigma$"], "It is tilted by $\\Sigma^{-1}$.", true),
        mc("Quick reference", "With equal priors the two-class error is", "$\\Phi(-\\Delta/2)$", ["$\\Phi(\\Delta)$", "$1-\\Delta$", "$\\Delta^2/2$"], "Under normality with common $\\Sigma$."),
        mc("Quick reference", "For $K$ classes, LDA provides at most this many discriminant directions:", "$K-1$", ["$K$", "$p^2$", "$2K$"], "The class means span at most $K-1$ dimensions."),
      ],
    },
    {
      id: "time-series-stationarity-arma-spectral-density",
      subject: "Statistics",
      stage: "Graduate",
      title: "Time Series and Stochastic Processes: Stationarity, ARMA and Spectral Density",
      review: GRAD_NOTE,
      keywords: ["weakly stationary process autocovariance function", "arma model causality and invertibility", "yule walker equations for autoregressive models", "spectral density of a stationary process", "partial autocorrelation cuts off for ar models", "wold decomposition of a stationary series", "random walk unit root and differencing", "poisson process and brownian motion as stochastic processes", "moving average model autocorrelation cuts off", "forecasting an ar process mean squared error"],
      intro: [
        "A **stochastic process** is a collection of random variables $\\{X_t\\}$ indexed by time. A **time series** is one observed realization of it. Because there is only one realization, inference needs an assumption that makes the past informative about the future: **stationarity**.",
        "A process is **weakly stationary** if its mean is constant and its covariance between $X_t$ and $X_{t+h}$ depends only on the lag $h$. The standard family of stationary models is **ARMA** (autoregressive moving average), which writes the series as a filtered white noise.",
        "A stationary series can be described in two equivalent ways: in the **time domain** by its autocovariances $\\gamma(h)$, and in the **frequency domain** by its **spectral density**, which says how much of the variance comes from each frequency.",
      ],
      key: [
        "**Weak stationarity:** $E[X_t]=\\mu$ and $\\text{Cov}(X_t,X_{t+h})=\\gamma(h)$ for all $t$; the autocorrelation is $\\rho(h)=\\frac{\\gamma(h)}{\\gamma(0)}$.",
        "**ARMA$(p,q)$:** $X_t-\\phi_1X_{t-1}-\\cdots-\\phi_pX_{t-p}=Z_t+\\theta_1Z_{t-1}+\\cdots+\\theta_qZ_{t-q}$, with $Z_t$ white noise of variance $\\sigma^2$.",
        "**Causal** if the roots of $\\phi(z)=1-\\phi_1z-\\cdots-\\phi_pz^p$ lie outside the unit circle; **invertible** if the roots of $\\theta(z)$ do.",
        "**Signatures:** for an AR$(p)$ the autocorrelation tails off and the partial autocorrelation cuts off after lag $p$; for an MA$(q)$ the autocorrelation cuts off after lag $q$.",
        "**Spectral density:** $f(\\omega)=\\frac1{2\\pi}\\sum_h\\gamma(h)e^{-i\\omega h}$, with $\\gamma(0)=\\int_{-\\pi}^\\pi f(\\omega)\\,d\\omega$.",
      ],
      theory: [
        "**Why stationarity.** Without it, a single series gives no way to estimate covariances: each pair $(X_t,X_{t+h})$ would be one observation of a different joint distribution. Stationarity lets the averages over $t$ estimate $\\gamma(h)$.",
        "**Wold decomposition.** Every weakly stationary process that is not deterministic is a (possibly infinite) moving average of white noise, $X_t=\\mu+\\sum_{j\\geq0}\\psi_jZ_{t-j}$ with $\\sum\\psi_j^2<\\infty$. ARMA models are parsimonious rational approximations to such an infinite moving average.",
        "**Non-stationary series.** A trend or a unit root (as in a random walk) breaks stationarity. Differencing, $\\nabla X_t=X_t-X_{t-1}$, often restores it; ARMA applied to differenced data is **ARIMA**.",
        "**Frequency view.** Filtering a series multiplies its spectrum by the squared gain of the filter. A white noise has a flat spectrum; a series with positive autocorrelation has most of its variance at low frequencies, and one with negative autocorrelation at high frequencies.",
      ],
      proofs: [
        "**AR(1) autocovariance.** For $|\\phi|<1$, $X_t=\\phi X_{t-1}+Z_t$ has the causal solution $X_t=\\sum_{j\\geq0}\\phi^jZ_{t-j}$ (the series converges in mean square). Then $\\gamma(h)=\\sigma^2\\sum_{j\\geq0}\\phi^j\\phi^{j+h}=\\frac{\\sigma^2\\phi^{h}}{1-\\phi^2}$ and $\\rho(h)=\\phi^h$.",
        "**MA(1) autocorrelation.** For $X_t=Z_t+\\theta Z_{t-1}$: $\\gamma(0)=\\sigma^2(1+\\theta^2)$, $\\gamma(1)=\\sigma^2\\theta$, and $\\gamma(h)=0$ for $h\\geq2$. So $\\rho(1)=\\frac{\\theta}{1+\\theta^2}\\leq\\frac12$, since $1+\\theta^2\\geq2|\\theta|$. Replacing $\\theta$ by $\\frac1\\theta$ gives the same $\\rho(1)$, so we choose the **invertible** version $|\\theta|<1$ to identify the model.",
        "**Causality region for AR(2).** The roots of $\\zeta^2-\\phi_1\\zeta-\\phi_2$ must lie inside the unit circle. Evaluating at $\\zeta=\\pm1$ gives $1-\\phi_1-\\phi_2>0$ and $1+\\phi_1-\\phi_2>0$, and the product of the roots, $-\\phi_2$, must satisfy $|\\phi_2|<1$ (for complex roots $|\\zeta|^2=-\\phi_2$). Together: $\\phi_1+\\phi_2<1$, $\\phi_2-\\phi_1<1$, $|\\phi_2|<1$, a triangle.",
        "**Yule-Walker equations.** Multiply $X_t=\\phi_1X_{t-1}+\\phi_2X_{t-2}+Z_t$ by $X_{t-h}$ for $h\\geq1$ and take expectations: $\\gamma(h)=\\phi_1\\gamma(h-1)+\\phi_2\\gamma(h-2)$ (since $Z_t$ is uncorrelated with the past). Dividing by $\\gamma(0)$: $\\rho_1=\\phi_1+\\phi_2\\rho_1$, so $\\rho_1=\\frac{\\phi_1}{1-\\phi_2}$, and $\\rho_2=\\phi_1\\rho_1+\\phi_2$. For $h=0$, $\\gamma(0)=\\phi_1\\gamma(1)+\\phi_2\\gamma(2)+\\sigma^2$, so $\\gamma(0)=\\frac{\\sigma^2}{1-\\phi_1\\rho_1-\\phi_2\\rho_2}$.",
        "**Spectral density of an AR(1).** Since $X=\\frac{1}{1-\\phi B}Z$, the spectrum of $X$ is that of the noise, $\\frac{\\sigma^2}{2\\pi}$, multiplied by $\\frac{1}{|1-\\phi e^{-i\\omega}|^2}=\\frac{1}{1-2\\phi\\cos\\omega+\\phi^2}$. So $f(\\omega)=\\frac{\\sigma^2}{2\\pi(1-2\\phi\\cos\\omega+\\phi^2)}$. At $\\omega=0$ it is $\\frac{\\sigma^2}{2\\pi(1-\\phi)^2}$ and at $\\omega=\\pi$ it is $\\frac{\\sigma^2}{2\\pi(1+\\phi)^2}$: the ratio is $\\left(\\frac{1+\\phi}{1-\\phi}\\right)^2$.",
        "**The random walk is not stationary.** If $S_t=\\sum_{j\\leq t}Z_j$ (starting at time $1$), $\\text{Var}(S_t)=t\\sigma^2$ grows with $t$, so $\\gamma$ is not a function of the lag alone. But the difference $S_t-S_{t-1}=Z_t$ is white noise: differencing removes the unit root.",
        "**Forecasting an AR(1).** From $X_{n+h}=\\phi^hX_n+\\sum_{j=0}^{h-1}\\phi^jZ_{n+h-j}$, the best predictor is $\\hat X_{n+h}=\\phi^hX_n$ and the mean squared error is $\\sigma^2\\sum_{j=0}^{h-1}\\phi^{2j}=\\sigma^2\\frac{1-\\phi^{2h}}{1-\\phi^2}$, which rises from $\\sigma^2$ toward $\\gamma(0)$: far ahead, the forecast is no better than the mean.",
      ],
      example: [
        "**An AR(2).** $X_t=.5X_{t-1}+.3X_{t-2}+Z_t$ is causal: $\\phi_1+\\phi_2=.8<1$, $\\phi_2-\\phi_1=-.2<1$ and $|\\phi_2|=.3<1$. By Yule-Walker, $\\rho_1=\\frac{.5}{.7}=.714$, $\\rho_2=.5(.714)+.3=.657$, $\\rho_3=.5(.657)+.3(.714)=.543$, and $\\gamma(0)=\\frac{\\sigma^2}{1-.357-.197}=2.24\\,\\sigma^2$.",
        "**MA(1) and invertibility.** $\\theta=.5$ and $\\theta=2$ both give $\\rho(1)=\\frac{.5}{1.25}=\\frac{2}{5}=.4$. The model with $\\theta=.5$ is the invertible one. The largest possible $\\rho(1)$ for any MA(1) is $.5$.",
        "**An ARMA(1,1).** With $\\phi=.5$ and $\\theta=.4$: $\\rho_1=\\frac{(1+\\phi\\theta)(\\phi+\\theta)}{1+2\\phi\\theta+\\theta^2}=\\frac{1.2\\times.9}{1.56}=.692$, and thereafter $\\rho_h=\\phi\\rho_{h-1}$, so $\\rho_2=.346$.",
        "**Spectrum.** For an AR(1) with $\\phi=.8$ the ratio of the spectrum at frequency $0$ to that at $\\pi$ is $\\left(\\frac{1.8}{.2}\\right)^2=81$: the variance is concentrated at slow movements. With $\\phi=-.8$ the picture is mirrored, concentrated at the fastest oscillation.",
        "**Forecasts.** For $\\phi=.8$, $\\sigma^2=1$ and last observation $X_n=5$: the forecasts are $4,\\ 3.2,\\ \\ldots,\\ 5(.8)^5=1.64$ at $h=1,2,5$, with mean squared errors $1,\\ 1.64,\\ 2.48$, approaching $\\gamma(0)=\\frac{1}{1-.64}=2.78$.",
        "**A random walk.** With $\\sigma^2=1$, $\\text{Var}(S_{100})=100$, so the standard deviation is $10$ and keeps growing like $\\sqrt t$. A Poisson process with rate $3$ per hour has $P(N(2)=4)=\\frac{e^{-6}6^4}{4!}=.134$.",
      ],
      mistakes: [
        "Fitting an ARMA model to a series with an **obvious trend or seasonality** without removing it.",
        "Reading the sample autocorrelation of a **non-stationary** series as a property of the process.",
        "Choosing a **non-invertible** MA parameter, or not noticing that $\\theta$ and $1/\\theta$ are indistinguishable from the autocorrelation.",
        "**Regressing one trending series on another** and treating the result as meaningful (spurious regression).",
        "Trusting **long-horizon forecasts** from a stationary model beyond the point where they equal the mean.",
      ],
      formulas: [
        "AR(1): $\\rho(h)=\\phi^h$; $\\gamma(0)=\\frac{\\sigma^2}{1-\\phi^2}$; MA(1): $\\rho(1)=\\frac{\\theta}{1+\\theta^2}$",
        "AR(2): $\\rho_1=\\frac{\\phi_1}{1-\\phi_2}$, $\\rho_2=\\phi_1\\rho_1+\\phi_2$; causal triangle",
        "$f(\\omega)=\\frac{1}{2\\pi}\\sum_h\\gamma(h)e^{-i\\omega h}$; AR(1): $\\frac{\\sigma^2}{2\\pi(1-2\\phi\\cos\\omega+\\phi^2)}$",
        "AR(1) forecast: $\\phi^hX_n$, MSE $\\sigma^2\\frac{1-\\phi^{2h}}{1-\\phi^2}$",
      ],
      deep: {
        intro: [
          "**Poisson process.** Events occur at rate $\\lambda$ with independent increments: the count in an interval of length $t$ is Poisson$(\\lambda t)$ and the waiting times between events are independent exponentials with mean $\\frac1\\lambda$. It is the basic model for arrivals.",
          "**Brownian motion.** $B_t$ has independent normal increments, $B_t-B_s\\sim N(0,t-s)$, and continuous paths. It is the continuous-time limit of a random walk and the building block of diffusion models. It is not stationary, but its increments are.",
          "**Markov processes and estimation.** A Markov process depends on the past only through the present. For time series, parameters are estimated by Yule-Walker, conditional least squares or Gaussian maximum likelihood; model orders are chosen by AIC or BIC, and residuals should look like white noise.",
        ],
        key: [
          "**Poisson process:** $N(t)\\sim\\text{Poisson}(\\lambda t)$; interarrivals Exp$(\\lambda)$.",
          "**Brownian motion:** independent increments $N(0,t-s)$; $\\text{Var}(B_t)=t$.",
          "**Diagnostics:** residuals of a good ARMA fit are white noise.",
        ],
        example: [
          "**Waiting.** At rate $\\lambda=3$ per hour, the mean wait for the next event is $20$ minutes, and $P(\\text{no event in }30\\text{ min})=e^{-1.5}=.223$.",
          "**Brownian.** $B_4$ has standard deviation $2$, and $\\text{Cov}(B_s,B_t)=\\min(s,t)$, so $\\text{Corr}(B_1,B_4)=\\frac{1}{\\sqrt{1\\cdot4}}=.5$.",
          "**Model checking.** If the Ljung-Box test on residuals gives $p=.001$, the model has missed structure, and the order should be raised or the form changed.",
        ],
        mistakes: [
          "Treating Brownian motion as stationary because its increments are.",
          "Assuming events in a real process are Poisson when they arrive in bursts (overdispersion).",
          "Picking the ARMA order by the smallest residual variance, which always favors more parameters.",
        ],
        formulas: [
          "Poisson: $P(N(t)=k)=\\frac{e^{-\\lambda t}(\\lambda t)^k}{k!}$",
          "Brownian: $\\text{Cov}(B_s,B_t)=\\min(s,t)$",
          "$\\text{AIC}=-2\\ln L+2k$",
        ],
      },
      quiz: [
        mc("Basics", "A weakly stationary series has a covariance between $X_t$ and $X_{t+h}$ that depends only on", "the lag $h$", ["the time $t$", "the sample size", "the mean"], "Together with a constant mean."),
        mc("Basics", "An MA(1) process has autocorrelation that is", "zero beyond lag $1$", ["geometric forever", "always $1$", "negative"], "$\\gamma(h)=0$ for $h\\geq2$."),
        mc("Key ideas", "An AR process is causal when the roots of $\\phi(z)$ lie", "outside the unit circle", ["inside the unit circle", "at zero", "on the real line"], "Equivalent to $|\\phi|<1$ for AR(1)."),
        mc("Key ideas", "The partial autocorrelation of an AR($p$) process", "cuts off after lag $p$", ["tails off", "is constant", "is $1$"], "While the autocorrelation tails off."),
        mc("Worked examples", "The AR(2) with $\\phi_1=.5$, $\\phi_2=.3$ has $\\rho_1=$", "$.714$", ["$.5$", "$.3$", "$.8$"], "$\\frac{\\phi_1}{1-\\phi_2}=\\frac{.5}{.7}$."),
        mc("Worked examples", "The largest possible lag-1 autocorrelation of an MA(1) is", "$.5$", ["$1$", "$.25$", "$2$"], "$\\frac{\\theta}{1+\\theta^2}\\leq\\frac12$."),
        mc("Worked examples", "For an AR(1) with $\\phi=.8$ and $X_n=5$ the two-step forecast is", "$3.2$", ["$4$", "$5$", "$2.5$"], "$\\phi^2X_n=.64\\times5$.", true),
        mc("Theory and proofs", "The AR(1) autocovariance is", "$\\frac{\\sigma^2\\phi^h}{1-\\phi^2}$", ["$\\sigma^2\\phi^h$", "$\\frac{\\sigma^2}{1-\\phi}$", "$\\phi^{2h}$"], "From $X_t=\\sum\\phi^jZ_{t-j}$."),
        mc("Theory and proofs", "The Yule-Walker equation for $h\\geq1$ in an AR(2) is", "$\\gamma(h)=\\phi_1\\gamma(h-1)+\\phi_2\\gamma(h-2)$", ["$\\gamma(h)=0$", "$\\gamma(h)=\\sigma^2$", "$\\gamma(h)=\\phi_1+\\phi_2$"], "The noise is uncorrelated with the past."),
        mc("Theory and proofs", "A random walk has variance at time $t$ equal to", "$t\\sigma^2$", ["$\\sigma^2$", "$\\sigma^2/t$", "$0$"], "So it is not stationary.", true),
        mc("Common mistakes", "Regressing one trending series on another often gives", "a spurious relationship", ["a causal estimate", "a stationary fit", "zero residuals"], "Common trends create correlation."),
        mc("Common mistakes", "MA models with $\\theta$ and $1/\\theta$ have", "identical autocorrelations", ["opposite signs", "different variances only", "no autocorrelation"], "Choose the invertible one."),
        mc("Common mistakes", "A long-horizon forecast from a stationary model", "converges to the mean", ["grows without bound", "equals the last value", "has zero error"], "$\\phi^hX_n\\to0$ for a mean of $0$.", true),
        mc("Quick reference", "The spectral density integrates over $(-\\pi,\\pi)$ to", "$\\gamma(0)$, the variance", ["$1$", "$0$", "$\\gamma(1)$"], "It splits the variance by frequency."),
        mc("Quick reference", "Differencing a random walk gives", "white noise", ["another random walk", "a trend", "a constant"], "$S_t-S_{t-1}=Z_t$."),
      ],
    },
  );

  // ----- Figures -----

  const densitiesEqual = (() => {
    const c = chart({ x: [-6, 9], y: [0, 0.22], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "x", ylabel: "density", origin: false, xticks: [[0], [3], [6]], yticks: [[0.1], [0.2]] }) +
      c.curve((v) => normalPdf(v, 0, 2), "fg-a", { from: -6, to: 9 }) + c.curve((v) => normalPdf(v, 3, 2), "fg-b", { from: -6, to: 9 }) +
      c.line(1.5, 0, 1.5, 0.21, "fg-ink", true) +
      c.text(-0.2, 0.208, "class 0: N(0, 4)", label("fg-ta", "end", 11)) + c.text(3.2, 0.208, "class 1: N(3, 4)", label("fg-tb", "start", 11)) +
      c.text(1.7, 0.02, "boundary x = 1.5", label("fg-t", "start", 11)) + c.text(8.8, 0.15, "error for each class:", label("fg-tm", "end", 10)) + c.text(8.8, 0.135, "Φ(−0.75) = .227", label("fg-tm", "end", 10)),
      "Two normal density curves with standard deviation two, one centered at zero and one at three, with a dashed vertical decision boundary at one and a half where they cross");
  })();
  const densitiesWeighted = (() => {
    const c = chart({ x: [-6, 9], y: [0, 0.2], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const xb = 1.5 + (4 * Math.log(4)) / 3;
    return c.wrap(c.axes({ xlabel: "x", ylabel: "prior × density", origin: false, xticks: [[0], [3], [6]], yticks: [[0.1], [0.2]] }) +
      c.curve((v) => 0.8 * normalPdf(v, 0, 2), "fg-a", { from: -6, to: 9 }) + c.curve((v) => 0.2 * normalPdf(v, 3, 2), "fg-b", { from: -6, to: 9 }) +
      c.line(1.5, 0, 1.5, 0.19, "fg-grid", true) + c.line(xb, 0, xb, 0.19, "fg-ink", true) +
      c.text(-0.2, 0.17, "0.8 × class 0", label("fg-ta", "end", 11)) + c.text(5.6, 0.07, "0.2 × class 1", label("fg-tb", "start", 11)) +
      c.text(xb + 0.2, 0.185, "boundary 3.35", label("fg-t", "start", 11)) + c.text(1.3, 0.185, "equal priors: 1.5", label("fg-tm", "end", 10)),
      "The two class densities scaled by their prior probabilities point eight and point two: the curves now cross at about three point three five, to the right of the equal prior boundary at one and a half");
  })();
  FIGURES["discriminant-analysis-lda-qda-fisher"] = [
    { section: "Key ideas", caption: "With a common variance and equal priors, the boundary is the midpoint between the class means.", svg: densitiesEqual },
    { section: "Worked examples", caption: "A rarer class (prior 0.2) is assigned only to the right of 3.35.", svg: densitiesWeighted },
  ];

  const acfStems = (() => {
    const c = chart({ x: [0, 9], y: [0, 1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    let inner = c.axes({ xlabel: "lag h", ylabel: "autocorrelation ρ(h)", origin: false, xticks: [[1], [2], [3], [4], [5], [6], [7], [8]], yticks: [[0.5], [1]] });
    for (let h = 1; h <= 8; h++) {
      const ar = 0.8 ** h, ma = h === 1 ? 0.4 : 0;
      inner += c.line(h - 0.15, 0, h - 0.15, ar, "fg-a") + c.point(h - 0.15, ar, "fg-dot", 4);
      inner += c.line(h + 0.15, 0, h + 0.15, ma, "fg-b") + (ma ? c.point(h + 0.15, ma, "fg-dot", 4) : "");
    }
    inner += c.text(8.8, 0.95, "blue: AR(1), φ = 0.8, ρ(h) = 0.8ʰ tails off", label("fg-ta", "end", 11)) + c.text(8.8, 0.85, "orange: MA(1), θ = 0.5, ρ(1) = 0.4, then 0", label("fg-tb", "end", 11));
    return c.wrap(inner, "Stem plots of autocorrelations by lag: for an AR(1) with phi point eight the stems decay geometrically from point eight, while for an MA(1) with theta point five there is a single stem of height point four at lag one and zero afterwards");
  })();
  const spectra = (() => {
    const c = chart({ x: [0, Math.PI], y: [0, 4.4], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const f = (phi) => (w) => 1 / (2 * Math.PI * (1 - 2 * phi * Math.cos(w) + phi * phi));
    return c.wrap(c.axes({ xlabel: "frequency ω", ylabel: "spectral density f(ω), σ² = 1", origin: false, xticks: [[0, "0"], [Math.PI / 2, "π/2"], [Math.PI, "π"]], yticks: [[1], [2], [3], [4]] }) +
      c.curve(f(0.8), "fg-a", { from: 0, to: Math.PI }) + c.curve(f(-0.8), "fg-b", { from: 0, to: Math.PI }) +
      c.text(0.5, 3.6, "φ = 0.8: slow movements dominate", label("fg-ta", "start", 11)) + c.text(Math.PI - 0.45, 3.0, "φ = −0.8: rapid", label("fg-tb", "end", 11)) + c.text(Math.PI - 0.45, 2.6, "oscillation dominates", label("fg-tb", "end", 11)) +
      c.text(1.55, 1.15, "ratio f(0)/f(π) = 81", label("fg-tm", "start", 10)),
      "Spectral densities of two AR(1) processes on frequencies from zero to pi: for phi point eight the density is about four at frequency zero and falls to nearly zero at pi, while for phi minus point eight it is the mirror image");
  })();
  FIGURES["time-series-stationarity-arma-spectral-density"] = [
    { section: "Key ideas", caption: "An AR model's autocorrelation tails off; an MA model's cuts off.", svg: acfStems },
    { section: "Worked examples", caption: "Positive autocorrelation puts the variance at low frequencies; negative autocorrelation at high ones.", svg: spectra },
  ];
})();
