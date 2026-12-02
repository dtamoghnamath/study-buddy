// Free-response questions for guides added after the first library (batch 86: mathematics, undergraduate, Introductory real analysis).

(() => {
  Object.assign(FREE_RESPONSE, {
    "sequences-limits-epsilon-n-proofs-monotone-subsequences-bolzano-cauchy": [
      fr(
        "(a) State the epsilon-$N$ definition of $a_n\\to L$. (b) Prove $\\frac{3n+1}{n+2}\\to3$ and find $N$ for $\\varepsilon=0.01$. (c) Prove that $(-1)^n$ diverges.",
        "**(a)** For every $\\varepsilon>0$ there is $N$ such that $|a_n-L|<\\varepsilon$ for all $n>N$.",
        "**(b)** $\\left|\\frac{3n+1}{n+2}-3\\right|=\\frac5{n+2}<\\varepsilon$ when $n>\\frac5\\varepsilon-2$. For $\\varepsilon=0.01$, $N=498$ works (e.g. $a_{499}=2.99002$).",
        "**(c)** If $(-1)^n\\to L$, then with $\\varepsilon=1$ all terms beyond some $N$ lie within $1$ of $L$. Two consecutive terms are $1$ and $-1$, so $2\\le|1-L|+|L+1|<2$, a contradiction.",
      ),
      fr(
        "(a) State the monotone convergence theorem and use it to find the limit of $x_1=\\sqrt2$, $x_{n+1}=\\sqrt{2+x_n}$. (b) What does Bolzano-Weierstrass say and why does $(-1)^n$ illustrate it? (c) Why is $1,1.4,1.41,\\ldots$ Cauchy in $\\mathbb Q$ but not convergent there?",
        "**(a)** A bounded monotone sequence converges. Here $x_n<2$ by induction and $x_{n+1}^2-x_n^2=(2-x_n)(1+x_n)>0$, so $x_n$ increases and is bounded; its limit solves $L^2=2+L$, so $L=2$.",
        "**(b)** Every bounded real sequence has a convergent subsequence. $(-1)^n$ is bounded and has subsequences converging to $1$ (even terms) and $-1$ (odd terms).",
        "**(c)** The truncations $a_m,a_n$ differ by less than $10^{-N}$ for $m,n>N$, so they are Cauchy. Their limit in $\\mathbb R$ is $\\sqrt2$, which is irrational, so $\\mathbb Q$ is not complete.",
      ),
    ],
    "continuity-epsilon-delta-proofs-uniform-continuity-ivt-evt-compactness": [
      fr(
        "(a) Prove $f(x)=3x+1$ is continuous using epsilon-delta. (b) Find a $\\delta$ for $f(x)=x^2$ at $a=1$ with $\\varepsilon=0.5$. (c) Show $x^3+x-1$ has a root in $(0,1)$.",
        "**(a)** Given $\\varepsilon$ take $\\delta=\\frac\\varepsilon3$: $|x-a|<\\delta\\Rightarrow|f(x)-f(a)|=3|x-a|<\\varepsilon$.",
        "**(b)** If $|x-1|<\\frac16$ then $|x+1|<3$ and $|x^2-1|<3\\cdot\\frac16=0.5$, so $\\delta=\\frac16$ works.",
        "**(c)** $f(0)=-1<0<1=f(1)$ and $f$ is continuous, so by the intermediate value theorem there is a root in $(0,1)$ (about $0.68233$).",
      ),
      fr(
        "(a) Define uniform continuity. (b) Show $x^2$ is not uniformly continuous on $\\mathbb R$ but is on $[0,5]$. (c) State the extreme value theorem and a counterexample when the interval is not closed.",
        "**(a)** For every $\\varepsilon$ there is a single $\\delta$ such that $|x-y|<\\delta$ implies $|f(x)-f(y)|<\\varepsilon$ for all $x,y$ in the domain.",
        "**(b)** With $x_n=n$, $y_n=n+\\frac1n$: $|x_n-y_n|\\to0$ but $|f(x_n)-f(y_n)|=2+\\frac1{n^2}>2$. On $[0,5]$, $|x^2-y^2|=|x+y||x-y|\\le10|x-y|$, so $\\delta=\\frac\\varepsilon{10}$ works.",
        "**(c)** A continuous function on $[a,b]$ attains a maximum and a minimum. It fails on $(0,1)$ for $f(x)=x$, which has no maximum.",
      ),
    ],
    "riemann-integral-darboux-sums-integrability-criterion-fundamental-theorem": [
      fr(
        "(a) Define the upper and lower Darboux sums and state the integrability criterion. (b) Compute them for $f(x)=x$ on $[0,1]$ with $n$ pieces and find the integral. (c) Show the Dirichlet function is not integrable.",
        "**(a)** $L(f,P)=\\sum m_i\\Delta x_i$ and $U(f,P)=\\sum M_i\\Delta x_i$ with $m_i=\\inf f$, $M_i=\\sup f$ on each piece. $f$ is integrable iff for every $\\varepsilon$ some partition has $U-L<\\varepsilon$.",
        "**(b)** $L_n=\\frac{n-1}{2n}$ and $U_n=\\frac{n+1}{2n}$, with $U_n-L_n=\\frac1n\\to0$, so $\\int_0^1x\\,dx=\\frac12$.",
        "**(c)** Every interval contains rationals and irrationals, so $m_i=0$ and $M_i=1$: $L=0$ and $U=1$ for every partition, so the lower and upper integrals differ.",
      ),
      fr(
        "(a) Compute $\\int_0^1x^2\\,dx$ from Darboux sums. (b) State both parts of the fundamental theorem of calculus. (c) Why is every continuous function on $[a,b]$ integrable?",
        "**(a)** $U_n=\\frac{(n+1)(2n+1)}{6n^2}$ and $L_n=\\frac{(n-1)(2n-1)}{6n^2}$ both tend to $\\frac13$.",
        "**(b)** (I) $F(x)=\\int_a^xf$ is continuous and $F'(x)=f(x)$ wherever $f$ is continuous. (II) If $F'=f$ with $f$ integrable then $\\int_a^bf=F(b)-F(a)$.",
        "**(c)** A continuous $f$ is uniformly continuous on $[a,b]$, so on a fine partition $M_i-m_i<\\frac\\varepsilon{b-a}$ and $U-L<\\varepsilon$.",
      ),
    ],
    "pointwise-versus-uniform-convergence-weierstrass-m-test-interchange-of-limits": [
      fr(
        "(a) Define pointwise and uniform convergence. (b) Show $x^n$ converges pointwise but not uniformly on $[0,1]$. (c) Why can a uniform limit of continuous functions not have a jump?",
        "**(a)** Pointwise: $f_n(x)\\to f(x)$ for each $x$. Uniform: $\\sup_x|f_n(x)-f(x)|\\to0$.",
        "**(b)** The limit is $0$ on $[0,1)$ and $1$ at $x=1$, but $\\sup_{[0,1)}x^n=1$ for every $n$, so the sup distance does not tend to $0$.",
        "**(c)** Uniform limits of continuous functions are continuous (the $\\frac\\varepsilon3$ argument), and the limit here has a jump, so the convergence cannot be uniform.",
      ),
      fr(
        "(a) State the Weierstrass M-test and use it for $\\sum\\frac{\\sin nx}{n^2}$. (b) Show $f_n(x)=nx(1-x^2)^n$ converges pointwise to $0$ on $[0,1]$ but $\\int f_n\\not\\to0$. (c) Why can't we differentiate $\\frac{\\sin nx}n$ termwise in the limit?",
        "**(a)** If $|f_n|\\le M_n$ and $\\sum M_n<\\infty$, then $\\sum f_n$ converges uniformly. Here $M_n=\\frac1{n^2}$, and $\\sum\\frac1{n^2}=\\frac{\\pi^2}6$, so the sum is a continuous function on $\\mathbb R$.",
        "**(b)** For $0<x<1$, $(1-x^2)^n\\to0$ geometrically, so $f_n(x)\\to0$. But $\\int_0^1f_n=\\frac n{2(n+1)}\\to\\frac12$.",
        "**(c)** $\\frac{\\sin nx}n\\to0$ uniformly but its derivatives $\\cos nx$ do not converge; differentiation needs uniform convergence of the derivatives.",
      ),
    ],
    "metric-spaces-open-closed-sets-completeness-compactness-contraction-mapping": [
      fr(
        "(a) State the axioms of a metric. (b) Compute the Euclidean, taxicab and max distances between $(0,0)$ and $(3,4)$. (c) Compute $d(x,x^2)$ in the sup metric on $C[0,1]$.",
        "**(a)** $d(x,y)\\ge0$ with equality iff $x=y$; $d(x,y)=d(y,x)$; $d(x,z)\\le d(x,y)+d(y,z)$.",
        "**(b)** $5$, $7$ and $4$.",
        "**(c)** $\\max_{[0,1]}(x-x^2)=\\frac14$ at $x=\\frac12$.",
      ),
      fr(
        "(a) Prove $\\mathbb Q$ is not complete. (b) State the Banach fixed point theorem and use it to show $x=\\cos x$ has a unique solution in $[0,1]$. (c) Characterize compact subsets of $\\mathbb R^n$ and give a closed non-compact set.",
        "**(a)** The decimal truncations of $\\sqrt2$ are Cauchy in $\\mathbb Q$ but converge to the irrational $\\sqrt2$, so they have no limit in $\\mathbb Q$.",
        "**(b)** A contraction on a complete metric space has a unique fixed point. $\\cos$ maps $[0,1]$ into itself with $|\\cos x-\\cos y|\\le\\sin1\\,|x-y|$, $\\sin1\\approx0.84<1$, so there is a unique fixed point, $0.739085$.",
        "**(c)** Compact iff closed and bounded (Heine-Borel). $[0,\\infty)$ is closed but unbounded, so not compact.",
      ),
    ],
  });
})();
