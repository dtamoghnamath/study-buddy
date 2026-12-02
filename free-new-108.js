// Free-response questions for guides added after the first library (batch 108: mathematics, graduate, mathematical statistics).

(() => {
  Object.assign(FREE_RESPONSE, {
    "statistical-decision-theory-loss-bayes-rules-randomization-minimax-theorem-complete-classes-and-sequential-tests": [
      fr(
        "(a) Define risk and Bayes risk. (b) Show that a Bayes rule minimizes the posterior expected loss and identify the Bayes rule for squared and absolute error. (c) Why does a constant-risk Bayes rule have to be minimax?",
        "**(a)** $R(\\theta,\\delta)=E_\\theta L(\\theta,\\delta(X))$; $r(\\pi,\\delta)=\\int R(\\theta,\\delta)\\,d\\pi(\\theta)$.",
        "**(b)** $r(\\pi,\\delta)=\\int[\\int L(\\theta,\\delta(x))\\pi(d\\theta\\mid x)]m(dx)$, so minimize the bracket pointwise in $x$. Squared error: posterior mean (variance plus squared bias decomposition); absolute error: posterior median.",
        "**(c)** For any $\\delta'$: $\\sup_\\theta R(\\theta,\\delta')\\ge\\int R(\\theta,\\delta')d\\pi\\ge r(\\pi,\\delta_\\pi)=r=\\sup_\\theta R(\\theta,\\delta_\\pi)$.",
      ),
      fr(
        "(a) Show the Bayes test is a likelihood ratio test and find the cutoff for $N(0,1)$ versus $N(2,1)$ with prior $(0.7,0.3)$. (b) Solve the randomized game with risk vectors $(1,5)$ and $(4,2)$. (c) Why is the sample mean inadmissible in $\\mathbb R^{10}$?",
        "**(a)** Reject iff $\\pi_1f_1>\\pi_0f_0$, i.e. $e^{2x-2}>\\frac73$, so $x>1+\\frac12\\ln\\frac73=1.424$; Bayes risk $0.139$.",
        "**(b)** Mixing with weight $p$ on the first rule gives $(4-3p,2+3p)$, equal at $p=\\frac13$ with minimax risk $3$ (pure rules give $4$); the least favorable prior is $(\\frac12,\\frac12)$.",
        "**(c)** The James-Stein estimator $(1-\\frac{d-2}{\\lVert X\\rVert^2})X$ has risk below $d=10$ for every $\\theta$ (risk $2$ at $\\theta=0$).",
      ),
    ],
    "empirical-process-theory-glivenko-cantelli-donsker-theorem-dkw-inequality-covering-numbers-and-chaining": [
      fr(
        "(a) State the Glivenko-Cantelli theorem and prove it for a continuous $F$. (b) State the DKW inequality and build a $95\\%$ band for $n=100$. (c) What is the KS statistic for the points $0.1,0.3,0.5,0.7,0.9$?",
        "**(a)** $\\sup_t|F_n-F|\\to0$ a.s. Proof: choose $t_j$ with $F(t_j)-F(t_{j-1})\\le\\varepsilon$ ($\\frac1\\varepsilon$ points); the strong law gives $F_n(t_j)\\to F(t_j)$ at each; monotonicity bounds $|F_n(t)-F(t)|\\le\\max_j|F_n(t_j)-F(t_j)|+\\varepsilon$; let $\\varepsilon\\to0$.",
        "**(b)** $P(\\sup|F_n-F|>\\varepsilon)\\le2e^{-2n\\varepsilon^2}$; $\\varepsilon=\\sqrt{\\ln40/200}=0.136$.",
        "**(c)** $D_5=0.1$ (the midpoints of the intervals $[\\frac{i-1}5,\\frac i5]$ minimize $D_n$).",
      ),
      fr(
        "(a) State Donsker's theorem and the covariance of the limit. (b) Prove the maximal inequality for a finite class. (c) Explain symmetrization and what chaining adds.",
        "**(a)** $\\sqrt n(F_n-F)\\Rightarrow\\mathbb B\\circ F$ with $\\operatorname{Cov}(\\mathbb B(u),\\mathbb B(v))=\\min(u,v)-uv$.",
        "**(b)** Each $P_nf_j-Pf_j$ is sub-Gaussian with proxy $\\frac1n$; bound $Ee^{\\lambda\\max|Z_j|}$ by the sum over $2N$ terms, take logs, and optimize $\\lambda$ to get $\\sqrt{\\frac{2\\ln2N}n}$.",
        "**(c)** Symmetrization: $E\\lVert P_n-P\\rVert\\le2E\\sup|\\frac1n\\sum\\sigma_if(X_i)|$ using a ghost sample and Jensen. Chaining replaces one union bound at the finest scale by a sum over scales, giving Dudley's integral $\\int\\sqrt{\\ln N(\\varepsilon)}d\\varepsilon$ for infinite classes.",
      ),
    ],
  });
})();
