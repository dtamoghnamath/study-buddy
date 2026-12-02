// Free-response questions for guides added after the first library (batch 93: mathematics, graduate, Real analysis and measure theory).

(() => {
  Object.assign(FREE_RESPONSE, {
    "lebesgue-integration-simple-functions-layer-cake-integrable-functions-comparison-with-riemann-and-improper-integrals": [
      fr(
        "(a) Compute $\\int\\mathbf 1_{\\mathbb Q\\cap[0,1]}\\,d\\lambda$ and explain why the Riemann integral does not exist. (b) Use the layer-cake formula for $f(x)=x^2$ on $[0,1]$. (c) Is $\\int_0^1x^{-1/2}dx$ finite?",
        "**(a)** The set $\\mathbb Q\\cap[0,1]$ is countable, so it has measure $0$ and the Lebesgue integral is $0$. Every Riemann upper sum is $1$ and every lower sum is $0$ (each subinterval contains rationals and irrationals), so the Riemann integral does not exist.",
        "**(b)** $\\lambda(\\{x^2>t\\})=1-\\sqrt t$ for $0\\le t<1$, so $\\int_0^1(1-\\sqrt t)dt=1-\\frac23=\\frac13$, matching $\\int_0^1x^2dx$.",
        "**(c)** Yes: $\\int_0^1x^{-1/2}dx=2$. The function is unbounded but integrable (layer cake: $\\lambda(\\{f>t\\})=\\min(1,t^{-2})$, integral $1+1=2$).",
      ),
      fr(
        "(a) Why is $\\frac{\\sin x}x$ improperly Riemann integrable on $(0,\\infty)$ but not Lebesgue integrable? (b) State Markov's inequality and prove it. (c) What does $\\int f=0$ imply for $f\\ge0$?",
        "**(a)** The improper integral $\\lim_{R\\to\\infty}\\int_0^R\\frac{\\sin x}xdx=\\frac\\pi2$ exists because positive and negative lobes cancel. Lebesgue integrability needs $\\int|f|<\\infty$, but $\\int_{k\\pi}^{(k+1)\\pi}\\frac{|\\sin x|}x\\,dx\\ge\\frac2{(k+1)\\pi}$ and the harmonic series diverges.",
        "**(b)** For $f\\ge0$, $a>0$: $\\mu(\\{f\\ge a\\})\\le\\frac1a\\int f\\,d\\mu$. Proof: $a\\mathbf 1_{\\{f\\ge a\\}}\\le f$; integrate both sides.",
        "**(c)** $f=0$ almost everywhere: otherwise $\\mu(\\{f>\\frac1n\\})>0$ for some $n$, and then $\\int f\\ge\\frac1n\\mu(\\{f>\\frac1n\\})>0$.",
      ),
    ],
    "convergence-theorems-monotone-fatou-dominated-modes-of-convergence-egorov-and-convergence-in-measure": [
      fr(
        "(a) For $f_n=n\\mathbf 1_{(0,1/n)}$ on $[0,1]$ compute $\\int\\liminf f_n$ and $\\liminf\\int f_n$. (b) What does this show about Fatou and dominated convergence? (c) Evaluate $\\lim_n\\int_0^n(1-\\frac xn)^ne^{x/2}dx$.",
        "**(a)** $f_n\\to0$ pointwise, so $\\int\\liminf f_n=0$, while $\\int f_n=1$ for all $n$, so $\\liminf\\int f_n=1$.",
        "**(b)** Fatou's inequality $0\\le1$ can be strict: mass can concentrate and vanish. No integrable dominating function exists (the best bound is about $\\frac1x$), so dominated convergence cannot be applied and its conclusion fails.",
        "**(c)** $(1-\\frac xn)^n\\le e^{-x}$ and $e^{-x}e^{x/2}=e^{-x/2}$ is integrable, so by dominated convergence the limit is $\\int_0^\\infty e^{-x}e^{x/2}dx=2$.",
      ),
      fr(
        "(a) Evaluate $\\int_0^1\\frac{-\\ln x}{1-x}dx$ with the monotone convergence theorem. (b) Describe the typewriter sequence and what it shows about modes of convergence. (c) State Egorov's theorem.",
        "**(a)** Expand $\\frac1{1-x}=\\sum x^n$ (nonnegative terms) and use $\\int_0^1x^n(-\\ln x)dx=\\frac1{(n+1)^2}$: the integral is $\\sum_{n\\ge0}\\frac1{(n+1)^2}=\\frac{\\pi^2}6$.",
        "**(b)** Indicators of intervals of lengths $1,\\frac12,\\frac12,\\frac13,\\frac13,\\frac13,\\dots$ sweeping across $[0,1]$. Their $L^1$ norms (the lengths) go to $0$, so $f_n\\to0$ in $L^1$ and in measure, but every point is covered once in each row, so $f_n(x)=1$ infinitely often and the sequence converges at no point. Only a subsequence converges a.e.",
        "**(c)** On a finite measure space, if $f_n\\to f$ a.e., then for every $\\varepsilon>0$ there is a set $E$ with $\\mu(E)<\\varepsilon$ such that $f_n\\to f$ uniformly on $E^c$.",
      ),
    ],
    "lp-spaces-holder-minkowski-completeness-inclusions-duality-and-density": [
      fr(
        "(a) State Hölder's inequality and check it for $f=x$, $g=1$ on $[0,1]$ with $p=q=2$. (b) Check Minkowski for $f=x$, $g=x^2$, $p=2$. (c) Why does Minkowski fail for $p=\\frac12$?",
        "**(a)** $\\int|fg|\\le\\|f\\|_p\\|g\\|_q$ for $\\frac1p+\\frac1q=1$. Here $\\int_0^1x\\,dx=0.5\\le\\|x\\|_2\\|1\\|_2=\\frac1{\\sqrt3}=0.577$.",
        "**(b)** $\\|x+x^2\\|_2=\\sqrt{\\frac13+\\frac12+\\frac15}=\\sqrt{\\frac{31}{30}}=1.0165\\le\\|x\\|_2+\\|x^2\\|_2=0.5774+0.4472=1.0246$.",
        "**(c)** For $f=\\mathbf 1_{[0,\\frac12]}$ and $g=\\mathbf 1_{[\\frac12,1]}$, $\\|f\\|_{1/2}=\\|g\\|_{1/2}=\\frac14$ but $\\|f+g\\|_{1/2}=1>\\frac12$. For $p<1$ the function $\\|\\cdot\\|_p$ is not a norm.",
      ),
      fr(
        "(a) For which $p$ is $x^{-1/2}$ in $L^p(0,1)$? (b) Show that on $\\mathbb R$ neither $L^1\\subset L^2$ nor $L^2\\subset L^1$. (c) Outline why $L^p$ is complete.",
        "**(a)** $\\int_0^1x^{-p/2}dx<\\infty$ iff $\\frac p2<1$, i.e. $p<2$.",
        "**(b)** $x^{-1/2}\\mathbf 1_{(0,1)}\\in L^1\\setminus L^2$ (local singularity), while $x^{-1}\\mathbf 1_{[1,\\infty)}\\in L^2\\setminus L^1$ (slow decay).",
        "**(c)** Take a Cauchy sequence and pass to a subsequence with $\\|f_{n_{k+1}}-f_{n_k}\\|_p<2^{-k}$. Then $\\sum|f_{n_{k+1}}-f_{n_k}|\\in L^p$ (Minkowski and monotone convergence), so the subsequence converges a.e. to some $f$; Fatou gives $f_{n_k}\\to f$ in $L^p$, and Cauchy implies the whole sequence converges.",
      ),
    ],
    "product-measures-tonelli-and-fubini-theorems-cavalieri-counterexamples-and-convolution": [
      fr(
        "(a) Compute $\\int_{-\\infty}^\\infty e^{-x^2}dx$ using Tonelli. (b) Use Cavalieri to get the volume of the unit ball in $\\mathbb R^3$. (c) Evaluate $\\sum_{j\\ge2}\\sum_{k\\ge2}j^{-k}$.",
        "**(a)** $I^2=\\iint e^{-(x^2+y^2)}=\\int_0^{2\\pi}\\int_0^\\infty e^{-r^2}r\\,dr\\,d\\theta=2\\pi\\cdot\\frac12=\\pi$, so $I=\\sqrt\\pi$.",
        "**(b)** The slice at height $z$ is a disc of radius $\\sqrt{1-z^2}$, with area $\\pi(1-z^2)$; $\\int_{-1}^1\\pi(1-z^2)dz=\\frac{4\\pi}3$.",
        "**(c)** All terms are nonnegative so the order does not matter. $\\sum_{k\\ge2}j^{-k}=\\frac1{j(j-1)}$ and $\\sum_{j\\ge2}\\frac1{j(j-1)}=1$.",
      ),
      fr(
        "(a) Why do the iterated integrals of $\\frac{x^2-y^2}{(x^2+y^2)^2}$ on $(0,1)^2$ disagree? (b) Give a counterexample to Tonelli without $\\sigma$-finiteness. (c) Show $\\|f*g\\|_1\\le\\|f\\|_1\\|g\\|_1$.",
        "**(a)** The inner integral in $x$ is $-\\frac1{1+y^2}$, giving $-\\frac\\pi4$; by antisymmetry the other order gives $+\\frac\\pi4$. They differ because $\\iint|f|=\\infty$ (near the origin $|f|\\sim r^{-2}$), so Fubini does not apply.",
        "**(b)** $\\mu=$ Lebesgue, $\\nu=$ counting measure on $[0,1]$, $f=\\mathbf 1_{\\{x=y\\}}$: integrating $d\\nu$ first gives $1$ for every $x$ and then $\\int1\\,dx=1$; integrating $d\\mu$ first gives $0$ for every $y$ and the sum is $0$.",
        "**(c)** $\\int|f*g|\\,dx\\le\\iint|f(x-y)||g(y)|\\,dy\\,dx=\\int|g(y)|\\left(\\int|f(x-y)|dx\\right)dy=\\|f\\|_1\\|g\\|_1$, swapping the order by Tonelli and using translation invariance.",
      ),
    ],
    "radon-nikodym-theorem-signed-measures-hahn-jordan-decompositions-lebesgue-decomposition-singular-measures-and-densities": [
      fr(
        "(a) State the Radon-Nikodym theorem. (b) Find the density of $\\nu(A)=\\int_A2x\\,dx$ on $[0,1]$ and compute $\\nu([\\frac12,1])$. (c) What is the density of a Poisson($2$) distribution with respect to counting measure, at $k=3$?",
        "**(a)** If $\\mu,\\nu$ are $\\sigma$-finite and $\\nu\\ll\\mu$ then there is a measurable $f\\ge0$, unique $\\mu$-a.e., with $\\nu(A)=\\int_Af\\,d\\mu$ for all $A$.",
        "**(b)** The density is $2x$ and $\\nu([\\frac12,1])=1-\\frac14=\\frac34$ (versus Lebesgue measure $\\frac12$).",
        "**(c)** $e^{-2}\\frac{2^3}{3!}=0.1804$.",
      ),
      fr(
        "(a) Give the Jordan decomposition of $d\\nu=x\\,dx$ on $[-1,1]$. (b) Give the Lebesgue decomposition of $\\lambda|_{[0,1]}+3\\delta_{1/2}$. (c) Why is the Cantor function's measure singular?",
        "**(a)** $\\nu^+=x\\,dx$ on $[0,1]$ and $\\nu^-=(-x)\\,dx$ on $[-1,0)$ (each of mass $\\frac12$); $|\\nu|=|x|\\,dx$ has mass $1$ although $\\nu([-1,1])=0$.",
        "**(b)** $\\nu_{ac}=\\lambda|_{[0,1]}$ (density $1$) and $\\nu_s=3\\delta_{1/2}$, which lives on the null set $\\{\\frac12\\}$.",
        "**(c)** The Cantor function is constant on the removed middle thirds, whose total length is $1$, so its derivative is $0$ almost everywhere, yet it rises from $0$ to $1$. All its mass sits on the Cantor set, which has Lebesgue measure $0$, so the measure is singular and has no density.",
      ),
    ],
  });
})();
