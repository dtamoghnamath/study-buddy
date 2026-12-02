// Built-in topics (Mathematics, graduate, Mathematical statistics, part 2): empirical process theory.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "empirical-process-theory-glivenko-cantelli-donsker-theorem-dkw-inequality-covering-numbers-and-chaining",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Empirical Process Theory: Glivenko-Cantelli, Donsker's Theorem, the DKW Inequality, Covering Numbers and Chaining",
      keywords: ["empirical process theory", "glivenko cantelli theorem and uniform law of large numbers", "empirical distribution function and kolmogorov smirnov statistic", "dvoretzky kiefer wolfowitz inequality", "donsker theorem and brownian bridge limit", "covering numbers and bracketing entropy", "dudley chaining and entropy integral", "symmetrization and rademacher process", "uniform central limit theorem for function classes", "kolmogorov smirnov test and confidence band for a distribution function", "maximal inequality for a finite class of functions", "empirical process indexed by a vc class"],
      intro: [
        "The law of large numbers says that for each fixed function $f$, $P_nf=\\frac1n\\sum f(X_i)\\to Pf$. **Empirical process theory** studies this convergence **uniformly** over a class $\\mathcal F$ of functions, and the fluctuations $\\mathbb G_n=\\sqrt n(P_n-P)$ regarded as a random element of $\\ell^\\infty(\\mathcal F)$. The classical case $\\mathcal F=\\{\\mathbf 1_{(-\\infty,t]}\\}$ is the **empirical distribution function** $F_n$, with the Glivenko-Cantelli theorem, the Kolmogorov-Smirnov test and **Donsker's theorem**: $\\sqrt n(F_n-F)$ converges to a Brownian bridge.",
        "Uniform results require the class to be small, measured by **covering numbers** $N(\\varepsilon,\\mathcal F,d)$ or **bracketing numbers**. Symmetrization replaces $P_n-P$ by a Rademacher process, a maximal inequality controls the finite case ($E\\max\\le\\sigma\\sqrt{2\\ln N}$) and **chaining** (Dudley's entropy integral) extends it to infinite classes. These tools yield the consistency and asymptotic normality of M-estimators, the bootstrap, and generalization bounds in learning theory.",
        "This guide proves the Glivenko-Cantelli theorem and the DKW inequality in the CDF setting, computes the Kolmogorov-Smirnov statistic and its confidence band, explains Donsker's theorem and the Brownian bridge covariance, and states the covering number, symmetrization and chaining results with VC classes.",
      ],
      key: [
        "**Empirical CDF.** $F_n(t)=\\frac1n\\sum\\mathbf 1\\{X_i\\le t\\}$ is unbiased with $\\operatorname{Var}F_n(t)=\\frac{F(t)(1-F(t))}n$. **Glivenko-Cantelli:** $\\sup_t|F_n(t)-F(t)|\\to0$ a.s. for every distribution $F$ (the fundamental theorem of statistics): the empirical CDF converges uniformly.",
        "**Kolmogorov-Smirnov statistic.** $D_n=\\sup_t|F_n(t)-F(t)|=\\max_i\\max\\{\\frac in-U_{(i)},U_{(i)}-\\frac{i-1}n\\}$ with $U_{(i)}=F(X_{(i)})$. Under continuous $F$ it is **distribution-free**. Example: the five points $0.1,0.3,0.5,0.7,0.9$ give $D_5=0.1$ (a very uniform sample), far below the $5\\%$ critical value $\\approx0.56$.",
        "**DKW inequality.** For all $n$, $\\varepsilon>0$: $P(\\sup_t|F_n(t)-F(t)|>\\varepsilon)\\le2e^{-2n\\varepsilon^2}$ (Massart's constant is sharp). A $95\\%$ confidence band is $F_n\\pm\\varepsilon_n$ with $\\varepsilon_n=\\sqrt{\\frac{\\ln(2/0.05)}{2n}}=\\frac{1.358}{\\sqrt n}$; for $n=100$: $\\pm0.136$.",
        "**Donsker's theorem.** $\\sqrt n(F_n-F)\\Rightarrow\\mathbb B\\circ F$ in $\\ell^\\infty(\\mathbb R)$, where $\\mathbb B$ is a **Brownian bridge** with $\\operatorname{Cov}(\\mathbb B(u),\\mathbb B(v))=\\min(u,v)-uv$. At the median $\\operatorname{Var}=\\frac14$, standard deviation $0.5$. Consequence: $\\sqrt nD_n\\Rightarrow\\sup|\\mathbb B|$ (Kolmogorov distribution, $95\\%$ quantile $1.358$).",
        "**Function classes.** For a class $\\mathcal F$, $\\lVert P_n-P\\rVert_{\\mathcal F}=\\sup_f|P_nf-Pf|$. **Glivenko-Cantelli class:** this tends to $0$ a.s.; **Donsker class:** $\\mathbb G_n\\Rightarrow\\mathbb G_P$, a Gaussian process with covariance $P(fg)-Pf\\,Pg$. A sufficient condition is a finite **bracketing entropy integral** $\\int_0^1\\sqrt{\\ln N_{[\\,]}(\\varepsilon,\\mathcal F,L_2(P))}\\,d\\varepsilon<\\infty$.",
        "**Maximal inequality (finite class).** If $f_1,\\dots,f_N$ take values in $[-1,1]$: $E\\max_j|P_nf_j-Pf_j|\\le\\sqrt{\\frac{2\\ln(2N)}n}$. The $\\ln N$ cost of a union bound over $N$ functions is the root of everything: e.g. for $N=1000$, $n=10^4$: $\\sqrt{2\\ln2000/10^4}=0.039$.",
        "**Symmetrization.** $E\\lVert P_n-P\\rVert_{\\mathcal F}\\le2E\\sup_f\\big|\\frac1n\\sum\\sigma_if(X_i)\\big|=2\\mathfrak R_n(\\mathcal F)$ with i.i.d. random signs $\\sigma_i$ (Rademacher complexity). Replacing the unknown $P$ by a ghost sample and exchanging $X_i\\leftrightarrow X_i'$ reduces the problem to the sign-randomized sample.",
        "**VC classes.** If $\\mathcal F=\\{\\mathbf 1_C:C\\in\\mathcal C\\}$ has VC dimension $d$ then the covering numbers satisfy $N(\\varepsilon,\\mathcal F,L_2(Q))\\le C\\,d\\,(16e)^d\\varepsilon^{-2d}$ uniformly over probability measures $Q$, so VC classes are universally Glivenko-Cantelli and Donsker. Half-lines $(-\\infty,t]$ have $d=1$; intervals $d=2$; half-spaces in $\\mathbb R^k$ have $d=k+1$.",
        "**Chaining (Dudley).** For a sub-Gaussian process $X_t$ with metric $d$: $E\\sup_tX_t\\le C\\int_0^{\\operatorname{diam}}\\sqrt{\\ln N(\\varepsilon,T,d)}\\,d\\varepsilon$. The sup is controlled by covering at all scales $2^{-k}$ and summing the increments along the chain of nets, rather than a single union bound at the finest scale.",
      ],
      theory: [
        "**Proof idea of Glivenko-Cantelli.** Fix $\\varepsilon$ and choose points $-\\infty=t_0<t_1<\\dots<t_m=\\infty$ with $F(t_j^-)-F(t_{j-1})\\le\\varepsilon$ ($m\\le\\frac1\\varepsilon+1$). By the strong law, $F_n(t_j)\\to F(t_j)$ and $F_n(t_j^-)\\to F(t_j^-)$ at the finitely many $t_j$. By monotonicity, for $t\\in[t_{j-1},t_j)$: $F_n(t)-F(t)\\le F_n(t_j^-)-F(t_{j-1})\\le F_n(t_j^-)-F(t_j^-)+\\varepsilon$ and similarly from below, so $\\limsup\\sup_t|F_n-F|\\le\\varepsilon$ a.s. for every $\\varepsilon$.",
        "**DKW via symmetrization.** Reduce to uniform $[0,1]$ data (a transformation $F(X)$). A symmetrization argument bounds $P(\\sup|F_n-F|>\\varepsilon)$ by $2P(\\sup|F_n-F_n'|>\\varepsilon/2)$ for an independent copy; counting that there are at most $2n+1$ distinct configurations and applying Hoeffding to each gives a bound of the form $Ce^{-c n\\varepsilon^2}$. Massart (1990) proved the sharp constant $2e^{-2n\\varepsilon^2}$ using the reflection principle for the Brownian bridge.",
        "**Donsker via the quantile transform.** With $U_i=F(X_i)$ uniform, the uniform empirical process $\\alpha_n(u)=\\sqrt n(G_n(u)-u)$ has finite-dimensional distributions converging by the multivariate CLT to a Gaussian vector with covariance $\\min(u,v)-uv$; tightness follows from a modulus of continuity estimate. Alternatively, the **Skorokhod embedding / KMT coupling** constructs the Brownian bridge on the same space with $\\sup|\\alpha_n-\\mathbb B_n|=O(\\frac{\\log n}{\\sqrt n})$.",
        "**Covering and bracketing numbers.** The covering number $N(\\varepsilon,\\mathcal F,d)$ is the least number of $d$-balls of radius $\\varepsilon$ covering $\\mathcal F$; the bracketing number $N_{[\\,]}(\\varepsilon)$ is the least number of brackets $[l,u]$ with $\\lVert u-l\\rVert\\le\\varepsilon$ covering the class. For the class of distribution functions on $[0,1]$ the bracketing number is $\\approx\\frac1\\varepsilon$ (finite entropy, Donsker); for Lipschitz functions on $[0,1]$ it is $e^{c/\\varepsilon}$, with entropy integral convergent; for classes of smoothness $s$ in dimension $k$, $\\ln N\\approx\\varepsilon^{-k/s}$ and Donsker holds iff $s>\\frac k2$.",
        "**Chaining proof.** Let $T_k$ be a $2^{-k}$-net of $T$. Write $X_t=X_{\\pi_0(t)}+\\sum_{k\\ge1}(X_{\\pi_k(t)}-X_{\\pi_{k-1}(t)})$ with $\\pi_k(t)$ the nearest point of $T_k$. Each increment is sub-Gaussian with scale $\\approx2^{-k}$ and there are at most $|T_k||T_{k-1}|$ distinct increments at level $k$, so $E\\max\\lesssim\\sum_k2^{-k}\\sqrt{\\ln|T_k|}\\approx\\int\\sqrt{\\ln N(\\varepsilon)}d\\varepsilon$.",
        "**Functional delta method and M-estimators.** If $\\phi$ is Hadamard differentiable and $\\sqrt n(\\hat\\theta_n-\\theta)\\Rightarrow\\mathbb G$ in a normed space then $\\sqrt n(\\phi(\\hat\\theta_n)-\\phi(\\theta))\\Rightarrow\\phi'_\\theta(\\mathbb G)$; with $\\hat\\theta_n=F_n$ this gives the asymptotic normality of quantiles, trimmed means and the Wilcoxon and Cramer-von Mises statistics. For M-estimators $\\hat\\theta=\\arg\\max P_nm_\\theta$, uniform convergence over the class $\\{m_\\theta\\}$ gives consistency and the empirical process CLT gives asymptotic normality.",
      ],
      proofs: [
        "**Kolmogorov-Smirnov statistic for five points.** For $U_{(1..5)}=0.1,0.3,0.5,0.7,0.9$ we compute $\\max\\{\\frac in-U_{(i)},U_{(i)}-\\frac{i-1}n\\}$ for each $i$: $i=1$: $\\max(0.2-0.1,0.1-0)=0.1$; $i=2$: $\\max(0.4-0.3,0.3-0.2)=0.1$; every term is $0.1$, so $D_5=0.1$ ✓ (the smallest possible value is $\\frac1{2n}=0.1$, attained exactly by the midpoints $\\frac{2i-1}{2n}$). The $5\\%$ critical value for $n=5$ is about $0.56$, so no evidence against uniformity (of course the test may also be too lenient: the sample is suspiciously regular).",
        "**DKW band for $n=100$.** Setting $2e^{-2n\\varepsilon^2}=0.05$ gives $\\varepsilon=\\sqrt{\\frac{\\ln40}{2n}}=\\sqrt{\\frac{3.689}{200}}=0.1358$ ✓. This matches the asymptotic Kolmogorov quantile $\\frac{1.3581}{\\sqrt{100}}$: the DKW inequality is asymptotically exact in the exponent and constant at this level, so the band $F_n\\pm0.136$ is simultaneously valid for all $t$ and every $n$ (finite-sample, distribution-free).",
        "**Variance and covariance of the empirical CDF.** $\\mathbf 1\\{X\\le s\\}$ and $\\mathbf 1\\{X\\le t\\}$ with $s\\le t$ have covariance $F(s)-F(s)F(t)$. Hence $\\operatorname{Cov}(\\sqrt nF_n(s),\\sqrt nF_n(t))=F(s)(1-F(t))$, which for uniform data is $\\min(u,v)-uv$ ✓. At $u=v=\\frac12$: $\\frac12-\\frac14=\\frac14$, so $\\operatorname{sd}=0.5$; at $u=\\frac14,v=\\frac12$: $\\frac14-\\frac18=\\frac18$ with correlation $\\frac{1/8}{\\sqrt{3/16\\cdot1/4}}=\\frac{1/8}{0.2165}=0.577$.",
        "**Maximal inequality for a finite class.** With bounded functions $|f_j|\\le1$, $P_nf_j-Pf_j$ is sub-Gaussian with variance proxy $\\frac1n$; for $\\lambda>0$: $E\\max|Z_j|\\le\\frac1\\lambda\\ln(2N)+\\frac\\lambda{2n}$ (via $E e^{\\lambda\\max|Z_j|}\\le\\sum Ee^{\\lambda Z_j}+Ee^{-\\lambda Z_j}$); optimizing $\\lambda=\\sqrt{2n\\ln(2N)}$ gives $\\sqrt{\\frac{2\\ln(2N)}n}$ ✓. For $N=1000$ and $n=10^4$: $\\sqrt{\\frac{2\\cdot7.6}{10^4}}=0.039$. The error grows only like $\\sqrt{\\ln N}$, the reason one can search over huge model classes with modest data.",
        "**Symmetrization.** Let $X'$ be an independent copy. $E\\sup|P_nf-Pf|=E\\sup|E'[P_nf-P_n'f]|\\le E\\sup|P_nf-P_n'f|$ by Jensen. Since $f(X_i)-f(X_i')$ is symmetric, it has the same law as $\\sigma_i(f(X_i)-f(X_i'))$, so the quantity equals $E\\sup|\\frac1n\\sum\\sigma_i(f(X_i)-f(X_i'))|\\le2E\\sup|\\frac1n\\sum\\sigma_if(X_i)|=2\\mathfrak R_n$ ✓. For half-lines, with $n$ points the Rademacher sup runs over only $n+1$ distinct indicator patterns, so $\\mathfrak R_n\\le\\sqrt{\\frac{2\\ln(2(n+1))}n}$, a log-factor version of the $n^{-1/2}$ rate.",
        "**Asymptotic variance of the sample median.** $\\hat m=F_n^{-1}(\\frac12)$ and Hadamard differentiability of the quantile map give $\\sqrt n(\\hat m-m)\\Rightarrow N\\big(0,\\frac{\\frac12\\cdot\\frac12}{f(m)^2}\\big)$. For $N(0,1)$, $f(0)=\\frac1{\\sqrt{2\\pi}}$, so the asymptotic variance is $\\frac{1/4}{1/(2\\pi)}=\\frac\\pi2=1.571$ ✓ and for $n=100$ the standard deviation of the median is $\\sqrt{1.571/100}=0.125$ (versus $0.1$ for the mean): the median is $\\frac2\\pi=64\\%$ as efficient under normality.",
      ],
      example: [
        "**Goodness-of-fit and testing.** The Kolmogorov-Smirnov and Cramer-von Mises tests compare $F_n$ with a hypothesized $F$; the two-sample version compares $F_n$ and $G_m$ (permutation-free and distribution-free); confidence bands for the CDF come from DKW and are used for survival analysis (Kaplan-Meier bands) and for checking simulations.",
        "**Learning theory and machine learning.** Uniform laws over VC classes and Rademacher complexity bound the generalization error of empirical risk minimization (the learning-theory guide develops this); chaining gives the sharpest bounds for neural networks and kernel methods; conformal prediction relies on exchangeability and the empirical CDF of scores.",
        "**Semiparametric and bootstrap theory.** The bootstrap is valid for Donsker classes because the bootstrap empirical process has the same Gaussian limit; Z-estimators (Cox regression, quantile regression) and the Kaplan-Meier estimator have asymptotic normality proofs via Donsker classes and Hadamard differentiability.",
      ],
      mistakes: [
        "Using the KS test with parameters estimated from the same data (e.g. testing normality with the sample mean and variance plugged in): the null distribution is no longer the Kolmogorov distribution and the test is too conservative (use Lilliefors' correction).",
        "Believing the KS statistic is distribution-free for discrete or multivariate data: it is distribution-free only for continuous univariate $F$ (the probability integral transform needs continuity).",
        "Confusing pointwise and uniform bands: the pointwise standard error $\\sqrt{F(1-F)/n}\\le\\frac1{2\\sqrt n}=0.05$ for $n=100$ is much narrower than the simultaneous DKW band $0.136$.",
        "Applying uniform convergence to classes that are too rich: all measurable sets (or all functions with unbounded VC dimension) are not Glivenko-Cantelli; e.g. $\\sup_A|P_n(A)-P(A)|=1$ for $P$ continuous and $A$ the sample itself.",
        "Using the union bound over an infinite class: the $\\ln N$ rate needs a finite cover; for infinite classes one needs a covering number or VC argument, and the entropy integral must converge for chaining.",
      ],
      formulas: [
        "$F_n(t)=\\frac1n\\sum\\mathbf 1\\{X_i\\le t\\}$; GC: $\\sup|F_n-F|\\to0$ a.s.; DKW: $P(\\sup|F_n-F|>\\varepsilon)\\le2e^{-2n\\varepsilon^2}$; band $\\pm\\frac{1.358}{\\sqrt n}$ at $95\\%$",
        "Donsker: $\\sqrt n(F_n-F)\\Rightarrow\\mathbb B\\circ F$; $\\operatorname{Cov}=\\min(u,v)-uv$; $\\sqrt nD_n\\Rightarrow\\sup|\\mathbb B|$",
        "$E\\max_{j\\le N}|P_nf_j-Pf_j|\\le\\sqrt{\\frac{2\\ln2N}n}$; symmetrization $E\\lVert P_n-P\\rVert\\le2\\mathfrak R_n$; Dudley $E\\sup X_t\\lesssim\\int\\sqrt{\\ln N(\\varepsilon)}\\,d\\varepsilon$",
        "median: $\\sqrt n(\\hat m-m)\\Rightarrow N(0,\\frac1{4f(m)^2})$; VC class: $N(\\varepsilon)\\le C d(16e)^d\\varepsilon^{-2d}$",
      ],
      deep: {
        intro: [
          "**Talagrand's inequality, generic chaining and concentration.** The supremum $Z=\\lVert P_n-P\\rVert_{\\mathcal F}$ concentrates around its mean at the Gaussian scale: Talagrand's inequality (the sharp form of Bousquet) gives $P(Z\\ge EZ+t)\\le\\exp\\!\\big(-\\frac{nt^2}{2(\\sigma^2+2EZ)+\\frac{2t}3}\\big)$ for $|f|\\le1$ with variance $\\sigma^2$. Talagrand's **generic chaining** replaces Dudley's entropy integral by $\\gamma_2(T,d)$, which is sharp for Gaussian processes (majorizing measure theorem: $E\\sup X_t\\asymp\\gamma_2(T,d)$).",
          "**Local empirical processes, rates of convergence and the bootstrap.** For M-estimators the rate of convergence is determined by the modulus of continuity of the empirical process over shrinking neighbourhoods $\\{\\theta:d(\\theta,\\theta_0)<\\delta\\}$ (van der Vaart-Wellner rate theorem), giving cube-root rates for the shorth (the shortest interval containing half the data) and Chernoff's distribution for isotonic estimators; the weighted and multiplier bootstrap and the empirical process over changing classes justify inference in high-dimensional and nonparametric settings.",
        ],
        key: [
          "**Talagrand.** $Z=\\lVert P_n-P\\rVert_{\\mathcal F}$ concentrates around $EZ$ at the Gaussian scale.",
          "**Majorizing measure theorem.** $E\\sup X_t\\asymp\\gamma_2(T,d)$ for Gaussian processes.",
          "**Rate theorem.** Convergence rate $r_n$ solves $\\phi_n(\\delta)\\le\\sqrt n\\delta^2$ for the local modulus $\\phi_n$.",
        ],
        example: [
          "**Isotonic regression.** For a monotone regression function the least squares estimator converges at the $n^{-1/3}$ rate with the non-Gaussian Chernoff limit: the local modulus is $\\phi_n(\\delta)\\approx\\sqrt\\delta$, giving $\\delta^{1/2}\\approx\\sqrt n\\delta^2$, $\\delta=n^{-1/3}$.",
          "**Chaining on the unit ball.** For the Gaussian process $X_t=\\langle g,t\\rangle$ on the Euclidean ball in $\\mathbb R^k$, $N(\\varepsilon)\\le(3/\\varepsilon)^k$, so Dudley gives $E\\sup\\le C\\sqrt k$ (true value $\\approx\\sqrt k$).",
          "**Talagrand scale.** With $n=1000$, $\\sigma^2=\\frac14$, $EZ=0.03$ and $t=0.05$: the exponent is $\\frac{1000\\cdot0.0025}{2(0.25+0.06)+0.033}=3.8$, so the probability that $Z$ exceeds $0.08$ is at most $e^{-3.8}\\approx0.02$.",
        ],
        mistakes: [
          "Treating rates as universal $n^{-1/2}$: for non-smooth problems (isotonic, mode estimation) the rate is slower and the limit is not Gaussian.",
          "Forgetting measurability conditions: sup over uncountable classes needs pointwise separability or outer expectations (Hoffmann-Jorgensen).",
          "Applying Dudley with a metric that is not the canonical sub-Gaussian one for the process.",
        ],
        formulas: [
          "Talagrand/Bousquet: $P(Z\\ge EZ+t)\\le\\exp\\!\\big(-\\frac{nt^2}{2(\\sigma^2+2EZ)+2t/3}\\big)$; $E\\sup X_t\\asymp\\gamma_2(T,d)$",
          "rate: $\\phi_n(\\delta)\\lesssim\\sqrt n\\,\\delta^2\\Rightarrow$ rate $\\delta_n$; isotonic: $n^{-1/3}$",
          "Euclidean ball in $\\mathbb R^k$: $N(\\varepsilon)\\le(3/\\varepsilon)^k$, $E\\sup\\langle g,t\\rangle\\approx\\sqrt k$",
        ],
      },
      quiz: [
        mc("Basics", "The Glivenko-Cantelli theorem states that $\\sup_t|F_n(t)-F(t)|$", "tends to $0$ almost surely", ["tends to $1$", "equals $\\frac1n$", "is unbounded"], "Uniform convergence of the empirical CDF."),
        mc("Basics", "The empirical CDF at a point has variance", "$\\frac{F(t)(1-F(t))}n$", ["$F(t)$", "$\\frac1n$", "$F(t)^2$"], "Binomial proportion."),
        mc("Key ideas", "The DKW $95\\%$ band for $n=100$ has half-width about", "$0.136$", ["$0.05$", "$0.5$", "$0.01$"], "$\\sqrt{\\ln40/200}$."),
        mc("Key ideas", "The covariance of the Brownian bridge is", "$\\min(u,v)-uv$", ["$\\min(u,v)$", "$uv$", "$|u-v|$"], "Limit of $\\sqrt n(F_n-F)$."),
        mc("Worked examples", "The KS statistic for the points $0.1,0.3,0.5,0.7,0.9$ against uniform is", "$0.1$", ["$0.5$", "$0.9$", "$0.56$"], "Midpoint sample."),
        mc("Worked examples", "The sample median under normality has asymptotic variance", "$\\frac\\pi2\\approx1.571$ (relative to $1$ for the mean)", ["$1$", "$\\frac12$", "$\\pi$"], "$\\frac{1/4}{f(0)^2}$."),
        mc("Worked examples", "A finite class of $N$ bounded functions has uniform error of order", "$\\sqrt{\\frac{2\\ln2N}n}$", ["$\\frac Nn$", "$\\frac1{\\sqrt N}$", "$\\ln n$"], "Union bound."),
        mc("Theory and proofs", "Symmetrization bounds $E\\lVert P_n-P\\rVert$ by", "twice the Rademacher complexity", ["half the variance", "the VC dimension", "zero"], "Ghost sample and random signs."),
        mc("Theory and proofs", "Dudley's entropy integral controls the supremum of a sub-Gaussian process using", "covering numbers at all scales (chaining)", ["a single union bound", "the mean only", "independence"], "$\\int\\sqrt{\\ln N(\\varepsilon)}\\,d\\varepsilon$."),
        mc("Theory and proofs", "VC classes are Glivenko-Cantelli and Donsker because", "their covering numbers are polynomial in $1/\\varepsilon$", ["they are finite", "they are convex", "they are bounded in $L^1$"], "$\\varepsilon^{-2d}$."),
        mc("Common mistakes", "The KS test with parameters estimated from the data", "is no longer distribution-free and is too conservative (use Lilliefors)", ["is exact", "has more power", "needs no correction"], "Plug-in distorts the null."),
        mc("Common mistakes", "The simultaneous DKW band is", "much wider than the pointwise standard error", ["narrower", "equal", "undefined"], "$0.136$ versus at most $0.05$."),
        mc("Common mistakes", "The class of all measurable sets is", "not a Glivenko-Cantelli class (infinite VC dimension)", ["a Donsker class", "finite", "countable"], "The sample itself is a set with $P_n=1$, $P=0$.", true),
        mc("Quick reference", "Donsker's theorem says $\\sqrt n(F_n-F)$ converges to", "a Brownian bridge composed with $F$", ["a normal variable", "a Poisson process", "zero"], "In $\\ell^\\infty$."),
        mc("Quick reference", "The VC dimension of half-lines $(-\\infty,t]$ in $\\mathbb R$ is", "$1$", ["$2$", "$0$", "$\\infty$"], "Intervals have $2$."),
      ],
    },
  );

  // ---- Figures: empirical CDF with a DKW band; Brownian bridge limit of the scaled error. ----
  const band = (() => {
    let inner = text(240, 14, "Empirical CDF F_n with the 95% DKW band F_n +/- 1.358/sqrt(n)", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 148; const sx = 360; const sy = 110;
    inner += line(ox, oy, ox + sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    const pts = [0.08, 0.17, 0.26, 0.33, 0.47, 0.52, 0.66, 0.74, 0.85, 0.93];
    const n = pts.length; const eps = 0.43;
    let d = `M${ox},${oy} `; let dU = `M${ox},${FG.n(oy - Math.min(1, eps) * sy)} `; let dL = `M${ox},${oy} `;
    pts.forEach((x, i) => {
      const X = ox + x * sx; const lo = i / n; const hi = (i + 1) / n;
      d += `L${FG.n(X)},${FG.n(oy - lo * sy)} L${FG.n(X)},${FG.n(oy - hi * sy)} `;
      dU += `L${FG.n(X)},${FG.n(oy - Math.min(1, lo + eps) * sy)} L${FG.n(X)},${FG.n(oy - Math.min(1, hi + eps) * sy)} `;
      dL += `L${FG.n(X)},${FG.n(oy - Math.max(0, lo - eps) * sy)} L${FG.n(X)},${FG.n(oy - Math.max(0, hi - eps) * sy)} `;
    });
    d += `L${ox + sx},${oy - sy}`; dU += `L${ox + sx},${oy - sy}`; dL += `L${ox + sx},${FG.n(oy - (1 - eps) * sy)}`;
    inner += path(dU, "fg-b") + path(dL, "fg-b") + path(d, "fg-a") + line(ox, oy, ox + sx, oy - sy, "fg-c");
    inner += text(ox + 12, 46, "blue: F_n (n = 10 points)", label("fg-ta", "start", 10)) + text(ox + 12, 60, "orange: band, green: true F (uniform)", label("fg-tb", "start", 10));
    inner += text(ox + sx, oy + 14, "t", label("fg-tm", "end", 10)) + text(ox - 6, oy - sy + 4, "1", label("fg-tm", "end", 10));
    inner += text(ox + sx - 4, 173, "n = 100: half-width 0.136 for every t at once", label("fg-tc", "end", 10));
    return FG.svg(inner, "A step function empirical distribution function of ten points drawn between two parallel orange bands above and below it and a straight green line for the true uniform distribution function lying inside the band, with a note that for a hundred points the half width is point one three six", { w: 480, h: 176 });
  })();
  const bridge = (() => {
    let inner = text(240, 14, "Brownian bridge: variance u(1 - u) at u, zero at both ends", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 140; const sx = 360; const sy = 160;
    inner += line(ox, oy, ox + sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    let d = "";
    for (let k = 0; k <= 40; k += 1) { const u = k / 40; d += `${k === 0 ? "M" : "L"}${FG.n(ox + u * sx)},${FG.n(oy - Math.sqrt(u * (1 - u)) * sy * 0.75)} `; }
    inner += path(d, "fg-a");
    inner += circle(ox + 0.5 * sx, oy - 0.5 * sy * 0.75, 4, "fg-fill-c");
    inner += text(ox + 0.5 * sx + 8, oy - 0.5 * sy * 0.75 - 10, "u = 1/2: sd 0.5, variance 1/4", label("fg-tc", "start", 10));
    inner += text(ox, oy + 14, "0", label("fg-tm", "middle", 10)) + text(ox + sx, oy + 14, "1", label("fg-tm", "middle", 10)) + text(ox + 0.25 * sx, oy + 14, "1/4", label("fg-tm", "middle", 10));
    inner += text(ox + 20, 48, "standard deviation of sqrt(n)(F_n(u) - u)", label("fg-ta", "start", 10)) + text(ox + 20, 62, "Cov(B(u), B(v)) = min(u, v) - u v", label("fg-tb", "start", 10));
    inner += text(ox + sx, 170, "KS: sqrt(n) D_n -> sup |B|, 95% quantile 1.358", label("fg-tm", "end", 10));
    return FG.svg(inner, "The standard deviation curve of the Brownian bridge, an arch that is zero at both ends of the unit interval and has height one half in the middle, with the covariance formula min of u and v minus u times v", { w: 480, h: 176 });
  })();
  FIGURES["empirical-process-theory-glivenko-cantelli-donsker-theorem-dkw-inequality-covering-numbers-and-chaining"] = [
    { section: "Key ideas", caption: "The DKW band contains the true distribution function at every point simultaneously.", svg: band },
    { section: "Worked examples", caption: "The scaled error of the empirical CDF has the Brownian bridge variance u(1 - u).", svg: bridge },
  ];
})();
