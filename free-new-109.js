// Free-response questions for guides added after the first library (batch 109: mathematics, graduate, mathematical statistics, unbiased estimation and high dimensions).

(() => {
  Object.assign(FREE_RESPONSE, {
    "unbiased-estimation-umvue-constructions-lehmann-scheffe-uniqueness-basu-theorem-ancillarity-and-u-statistics": [
      fr(
        "(a) State and prove the Rao-Blackwell theorem. (b) State the Lehmann-Scheffe theorem and explain why completeness gives uniqueness. (c) Find the UMVUE of $e^{-\\lambda}$ from Poisson data.",
        "**(a)** If $T$ is sufficient and $\\delta$ unbiased for $\\tau$, then $\\delta^*=E[\\delta\\mid T]$ is a statistic, unbiased, and by the law of total variance $\\operatorname{Var}\\delta=\\operatorname{Var}\\delta^*+E\\operatorname{Var}(\\delta\\mid T)\\ge\\operatorname{Var}\\delta^*$.",
        "**(b)** If $T$ is complete and sufficient, any unbiased function of $T$ is the unique UMVUE: two unbiased functions $g_1(T),g_2(T)$ satisfy $E_\\theta(g_1-g_2)=0$ for all $\\theta$, so $g_1=g_2$ a.s.; any unbiased $\\delta$ conditions to that function with no larger variance.",
        "**(c)** Condition $\\mathbf 1\\{X_1=0\\}$ on $T=\\sum X_i$: $P(X_1=0\\mid T)=(\\frac{n-1}n)^T$; for $n=5$, $T=7$ this is $0.8^7=0.210$.",
      ),
      fr(
        "(a) State and prove Basu's theorem. (b) Use it to show $\\bar X\\perp S^2$ for normal data. (c) Give an unbiased estimator that is absurd and a biased estimator with smaller MSE than the UMVUE.",
        "**(a)** If $T$ is complete sufficient and $A$ is ancillary then $T\\perp A$. Proof: $P(A\\in B)$ is constant in $\\theta$; $P(A\\in B\\mid T)$ does not depend on $\\theta$ by sufficiency; their difference has expectation $0$ for all $\\theta$, so by completeness it is $0$ a.s.",
        "**(b)** For $N(\\mu,1)$, $\\bar X$ is complete sufficient and $S^2$ has the same law for every $\\mu$ (ancillary), hence they are independent.",
        "**(c)** For Poisson $X$, $(-1)^X$ is the unique unbiased estimator of $e^{-2\\lambda}$ but equals $-1$ half of the time. For normal $\\sigma^2$, the MLE $\\frac1n\\sum(X_i-\\bar X)^2$ has MSE $\\frac{(2n-1)\\sigma^4}{n^2}$, below the UMVUE's $\\frac{2\\sigma^4}{n-1}$ (for $n=10$: $0.190$ versus $0.222$).",
      ),
    ],
    "high-dimensional-inference-gaussian-sequence-model-thresholding-lasso-selection-debiasing-and-covariance-estimation": [
      fr(
        "(a) Explain why the universal threshold is $\\sigma\\sqrt{2\\ln p}$ and compute it for $p=1000$. (b) Show that soft thresholding is the lasso for an orthogonal design. (c) What is the minimax rate for $s$-sparse vectors?",
        "**(a)** $P(|Z|>t)\\le2e^{-t^2/2}$ and with $t=\\sqrt{2\\ln p}$ the expected number of noise coordinates exceeding $t$ is $\\le\\frac1{\\sqrt{\\pi\\ln p}}\\to0$; for $p=1000$, $t=3.72\\sigma$.",
        "**(b)** For $X^\\top X=nI$ the objective separates into $\\frac12(\\beta_j-\\hat\\beta_j)^2+\\lambda|\\beta_j|$, minimized by $\\operatorname{sign}(\\hat\\beta_j)(|\\hat\\beta_j|-\\lambda)_+$.",
        "**(c)** $\\asymp2\\sigma^2s\\ln(p/s)$ (versus $p\\sigma^2$ for the raw data).",
      ),
      fr(
        "(a) State the irrepresentable condition and check it for the three-variable example with correlation $\\rho$. (b) Explain how the debiased lasso gives confidence intervals. (c) Why is the sample covariance inconsistent when $p/n=\\gamma>0$?",
        "**(a)** $\\lVert\\Sigma_{S^cS}\\Sigma_{SS}^{-1}\\operatorname{sign}(\\beta_S)\\rVert_\\infty<1$; with $\\Sigma_{SS}=I_2$ and $\\Sigma_{3S}=(\\rho,\\rho)$ it equals $2\\rho$, so selection works iff $\\rho<\\frac12$.",
        "**(b)** $\\hat\\beta^d=\\hat\\beta+\\frac1n\\hat\\Theta X^\\top(y-X\\hat\\beta)$ removes the shrinkage bias: $\\hat\\beta^d-\\beta=\\hat\\Theta\\frac1nX^\\top\\varepsilon-(\\hat\\Theta\\hat\\Sigma-I)(\\hat\\beta-\\beta)$, whose first term is Gaussian and second is negligible when $s\\ll\\sqrt n/\\ln p$.",
        "**(c)** Its eigenvalues converge to the Marchenko-Pastur law on $[(1-\\sqrt\\gamma)^2,(1+\\sqrt\\gamma)^2]$ even for $\\Sigma=I$; for $\\gamma=\\frac12$ this is $[0.086,2.914]$.",
      ),
    ],
  });
})();
