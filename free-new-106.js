// Free-response questions for guides added after the first library (batch 106: mathematics, graduate, measure-theoretic probability).

(() => {
  Object.assign(FREE_RESPONSE, {
    "probability-spaces-sigma-algebras-pi-lambda-theorem-borel-cantelli-kolmogorov-zero-one-law-and-modes-of-convergence": [
      fr(
        "(a) State both Borel-Cantelli lemmas and prove the first. (b) Apply them to events with $P(A_n)=1/n^2$ and independent events with $P(A_n)=1/n$. (c) Why does Borel-Cantelli (II) need independence?",
        "**(a)** (I) $\\sum P(A_n)<\\infty\\Rightarrow P(A_n\\text{ i.o.})=0$; (II) independent with $\\sum P(A_n)=\\infty\\Rightarrow P(\\text{i.o.})=1$. Proof of (I): $P(\\limsup A_n)\\le\\sum_{n\\ge N}P(A_n)\\to0$.",
        "**(b)** $\\sum1/n^2=\\frac{\\pi^2}6<\\infty$: finitely many occur a.s.; with independence and $\\sum1/n=\\infty$: infinitely many occur a.s. (e.g. records of an i.i.d. continuous sequence).",
        "**(c)** If $A_n=A$ for all $n$ then $\\sum P(A_n)=\\infty$ but $P(\\text{i.o.})=P(A)$, which can be less than $1$.",
      ),
      fr(
        "(a) State the $\\pi$-$\\lambda$ theorem and one consequence. (b) Rank the modes of convergence and give two counterexamples. (c) State Kolmogorov's zero-one law.",
        "**(a)** If a $\\lambda$-system contains a $\\pi$-system $\\mathcal P$ it contains $\\sigma(\\mathcal P)$; hence two probability measures agreeing on a $\\pi$-system agree on the generated $\\sigma$-algebra (CDFs determine laws).",
        "**(b)** a.s. $\\Rightarrow$ in probability $\\Rightarrow$ in distribution, $L^p\\Rightarrow$ in probability. $n\\mathbf 1_{(0,1/n)}\\to0$ a.s. but $E=1$ (no $L^1$); the typewriter sequence converges in $L^1$ and in probability but not a.s.",
        "**(c)** Every tail event of independent random variables has probability $0$ or $1$.",
      ),
    ],
    "conditional-expectation-given-a-sigma-algebra-tower-property-l2-projection-jensen-and-conditional-distributions": [
      fr(
        "(a) Define $E[X\\mid\\mathcal G]$. (b) For a fair die and $\\mathcal G=\\sigma(\\text{parity})$ compute $E[X\\mid\\mathcal G]$ and verify the law of total variance. (c) State the tower property.",
        "**(a)** The a.s. unique $\\mathcal G$-measurable $Y$ with $E[Y\\mathbf 1_A]=E[X\\mathbf 1_A]$ for all $A\\in\\mathcal G$.",
        "**(b)** $4$ on $\\{2,4,6\\}$ and $3$ on $\\{1,3,5\\}$; $E[\\operatorname{Var}(X\\mid\\mathcal G)]=\\frac83$, $\\operatorname{Var}(E[X\\mid\\mathcal G])=\\frac14$, sum $\\frac{35}{12}=\\operatorname{Var}X$.",
        "**(c)** For $\\mathcal H\\subseteq\\mathcal G$: $E[E[X\\mid\\mathcal G]\\mid\\mathcal H]=E[X\\mid\\mathcal H]$.",
      ),
      fr(
        "(a) For $(X,Y)$ uniform on $\\{0<y<x<1\\}$ find $E[Y\\mid X]$ and $E[X\\mid Y]$. (b) Find $E[X\\mid Y]$ for a bivariate normal. (c) Why is $E[X_1\\mid S_n]=S_n/n$?",
        "**(a)** Given $X=x$, $Y$ is uniform on $(0,x)$: $E[Y\\mid X]=\\frac X2$; given $Y=y$, $X$ is uniform on $(y,1)$: $E[X\\mid Y]=\\frac{1+Y}2$.",
        "**(b)** $\\mu_X+\\rho\\frac{\\sigma_X}{\\sigma_Y}(Y-\\mu_Y)$, with conditional variance $\\sigma_X^2(1-\\rho^2)$.",
        "**(c)** Exchangeability makes $E[X_i\\mid S_n]$ equal for all $i$, and they sum to $S_n$.",
      ),
    ],
    "martingales-filtrations-optional-stopping-doob-inequalities-convergence-theorems-and-azuma-hoeffding": [
      fr(
        "(a) Use optional stopping to solve the fair gambler's ruin from $i$ with barriers $0,N$ for both the winning probability and $E[T]$. (b) Evaluate for $i=3$, $N=10$. (c) Why does optional stopping fail for the first hitting time of $1$?",
        "**(a)** $S_{n\\wedge T}$ is bounded so $i=E[S_T]=NP(\\text{win})$, $P=\\frac iN$; $S_n^2-n$ gives $i^2=N^2\\frac iN-E[T]$, so $E[T]=i(N-i)$.",
        "**(b)** $P=0.3$, $E[T]=21$.",
        "**(c)** $T<\\infty$ a.s. but $E[T]=\\infty$ and the stopped walk is not uniformly integrable: $E[S_T]=1\\ne0$.",
      ),
      fr(
        "(a) Compute $E[T_{HHH}]$ and $E[T_{HTH}]$ for fair tosses. (b) State the martingale convergence theorem and give a martingale converging a.s. but not in $L^1$. (c) State Azuma-Hoeffding.",
        "**(a)** Sum $2^k$ over self-overlap lengths $k$: $HHH$: $8+4+2=14$; $HTH$: $8+2=10$.",
        "**(b)** If $\\sup E[M_n^+]<\\infty$ then $M_n\\to M_\\infty$ a.s. Example: $X_n=\\prod\\xi_i$ with $\\xi_i\\in\\{0,2\\}$ equally likely: $X_n\\to0$ a.s. but $EX_n=1$.",
        "**(c)** If $|M_k-M_{k-1}|\\le c_k$ then $P(|M_n-M_0|\\ge t)\\le2\\exp(-t^2/(2\\sum c_k^2))$.",
      ),
    ],
  });
})();
