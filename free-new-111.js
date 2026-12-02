// Free-response questions for guides added after the first library (batch 111: mathematics, graduate, partial differential equations).

(() => {
  Object.assign(FREE_RESPONSE, {
    "classification-of-pdes-characteristics-elliptic-parabolic-hyperbolic-types-well-posedness-and-cauchy-kovalevskaya": [
      fr(
        "(a) Classify $u_{xx}+2u_{xy}-3u_{yy}=0$ and find its general solution. (b) Classify Laplace, heat and wave equations. (c) State what Cauchy-Kovalevskaya guarantees.",
        "**(a)** $B^2-4AC=4+12=16>0$: hyperbolic; characteristic slopes $\\frac{2\\pm4}2=3,-1$, so $u=F(y-3x)+G(y+x)$.",
        "**(b)** Laplace is elliptic, heat parabolic, wave hyperbolic (discriminants $<0$, $=0$, $>0$).",
        "**(c)** For analytic equation and analytic data on a non-characteristic surface there is a unique local analytic solution (no global existence or stability).",
      ),
      fr(
        "(a) Define Hadamard well-posedness. (b) Show the Cauchy problem for Laplace's equation is ill-posed with $u_n=\\frac{\\sin nx\\sinh ny}{n^2}$. (c) Why is the backward heat equation ill-posed?",
        "**(a)** Existence, uniqueness and continuous dependence of the solution on the data in suitable norms.",
        "**(b)** $u_n$ is harmonic with $u_n(x,0)=0$, $u_{n,y}(x,0)=\\frac{\\sin nx}n\\to0$ uniformly, but $\\sup u_n(x,1)=\\frac{\\sinh n}{n^2}\\to\\infty$ ($110$ at $n=10$).",
        "**(c)** Mode $n$ is multiplied by $e^{+n^2t}$ backward in time, so arbitrarily small high-frequency errors are amplified without bound.",
      ),
    ],
    "sobolev-spaces-for-pde-embedding-theorems-poincare-and-hardy-inequalities-rellich-compactness-and-traces": [
      fr(
        "(a) State the Gagliardo-Nirenberg-Sobolev inequality and the Sobolev conjugate. (b) Show by scaling why the exponent is forced. (c) Give an unbounded $H^1$ function in the plane.",
        "**(a)** For $1\\le p<n$: $\\lVert u\\rVert_{p^*}\\le C\\lVert\\nabla u\\rVert_p$, $p^*=\\frac{np}{n-p}$.",
        "**(b)** $u_\\lambda(x)=u(\\lambda x)$ has $\\lVert u_\\lambda\\rVert_q=\\lambda^{-n/q}\\lVert u\\rVert_q$ and $\\lVert\\nabla u_\\lambda\\rVert_p=\\lambda^{1-n/p}\\lVert\\nabla u\\rVert_p$; the powers match only if $\\frac1q=\\frac1p-\\frac1n$.",
        "**(c)** $u=\\ln\\ln\\frac1{|x|}$ near $0$: $\\int|\\nabla u|^2=\\frac{2\\pi}{\\ln2}<\\infty$ but $u(0)=\\infty$.",
      ),
      fr(
        "(a) Prove the Poincare inequality on $H_0^1(0,1)$ with the sharp constant. (b) State Rellich's theorem and use it to prove Poincare in general. (c) State the trace theorem.",
        "**(a)** Expanding $u=\\sum b_k\\sqrt2\\sin k\\pi x$: $\\lVert u'\\rVert^2=\\sum k^2\\pi^2b_k^2\\ge\\pi^2\\lVert u\\rVert^2$, equality for $\\sin\\pi x$.",
        "**(b)** $H^1(\\Omega)\\subset\\subset L^2(\\Omega)$; if the inequality failed there would be $u_k$ with $\\lVert u_k\\rVert_2=1$, $\\nabla u_k\\to0$, converging in $L^2$ to a constant-zero $u\\in H_0^1$ with norm $1$, contradiction.",
        "**(c)** On a Lipschitz domain the restriction map extends to a bounded operator $H^1(\\Omega)\\to H^{1/2}(\\partial\\Omega)$ with kernel $H_0^1$.",
      ),
    ],
    "weak-solutions-lax-milgram-galerkin-methods-maximum-principles-and-elliptic-regularity-theory": [
      fr(
        "(a) State and prove the Lax-Milgram theorem. (b) Apply it to $-\\Delta u=f$ on $H_0^1$. (c) State Cea's lemma.",
        "**(a)** A bounded coercive bilinear form $a$ on a Hilbert space gives a unique $u$ with $a(u,v)=\\ell(v)$, $\\lVert u\\rVert\\le\\frac{\\lVert\\ell\\rVert}\\alpha$. Proof: Riesz representation gives $Au=F$; coercivity makes $A$ injective with closed range and trivial orthogonal complement, so invertible.",
        "**(b)** $a(u,v)=\\int\\nabla u\\cdot\\nabla v$ is bounded and coercive by Poincare, so a unique weak solution exists for every $f\\in H^{-1}$.",
        "**(c)** $\\lVert u-u_h\\rVert\\le\\frac M\\alpha\\inf_{v_h\\in V_h}\\lVert u-v_h\\rVert$ (Galerkin orthogonality).",
      ),
      fr(
        "(a) Compute the one-mode Galerkin approximation of $-u''=1$ on $(0,1)$ at $x=\\frac12$. (b) Explain the corner singularity on an L-shaped domain. (c) State De Giorgi-Nash-Moser.",
        "**(a)** $u_h=c\\sin\\pi x$ with $c\\frac{\\pi^2}2=\\frac2\\pi$, so $c=\\frac4{\\pi^3}$ and $u_h(\\frac12)=0.1290$ versus the exact $0.125$.",
        "**(b)** The harmonic function $r^{2/3}\\sin\\frac{2\\theta}3$ vanishes on both edges, has $|\\nabla u|\\sim r^{-1/3}\\in L^2$ but $|D^2u|\\sim r^{-4/3}\\notin L^2$, so $u\\in H^1$ but not $H^2$.",
        "**(c)** Weak solutions of $\\operatorname{div}(A\\nabla u)=0$ with merely measurable uniformly elliptic $A$ are Holder continuous and satisfy the Harnack inequality.",
      ),
    ],
    "heat-and-wave-equations-fundamental-solutions-duhamel-energy-methods-finite-speed-and-huygens-principle": [
      fr(
        "(a) Derive the heat kernel. (b) Solve $u_t=u_{xx}$ with $u_0=e^{-x^2}$. (c) State the maximum principle and one consequence.",
        "**(a)** $\\hat u=e^{-|\\xi|^2t}\\hat g$; the inverse transform of $e^{-|\\xi|^2t}$ is $(4\\pi t)^{-n/2}e^{-|x|^2/4t}$, and $u=\\Phi*g$.",
        "**(b)** $u=\\frac1{\\sqrt{1+4t}}e^{-x^2/(1+4t)}$ (peak $0.707$ at $t=\\frac14$).",
        "**(c)** The maximum is attained on the parabolic boundary; hence uniqueness and comparison for the initial-boundary value problem.",
      ),
      fr(
        "(a) State d'Alembert's formula and the domain of dependence. (b) Show wave energy is conserved and compute it for $u=\\sin\\pi x\\cos\\pi t$. (c) Compare Huygens' principle in 2D and 3D.",
        "**(a)** $u=\\frac12[g(x+ct)+g(x-ct)]+\\frac1{2c}\\int_{x-ct}^{x+ct}h$; $u(x,t)$ depends only on data in $[x-ct,x+ct]$.",
        "**(b)** $E'=\\int u_t(u_{tt}-c^2\\Delta u)=0$; $E=\\frac12\\int(u_t^2+u_x^2)=\\frac{\\pi^2}4$.",
        "**(c)** In 3D the solution depends only on the data on the sphere $|y-x|=ct$ (sharp signals); in 2D on the whole disc, so signals leave a tail.",
      ),
    ],
    "calculus-of-variations-euler-lagrange-equations-direct-method-noether-theorem-second-variation-and-minimal-surfaces": [
      fr(
        "(a) Derive the Euler-Lagrange equation. (b) Use the Beltrami identity to show the brachistochrone is a cycloid and compute the descent time to $(\\pi,2)$ m. (c) Compare with the straight ramp.",
        "**(a)** For $\\phi(\\varepsilon)=J[u+\\varepsilon\\eta]$ stationary at $0$: $\\int(L_u\\eta+L_{u'}\\eta')=\\int(L_u-\\frac d{dx}L_{u'})\\eta=0$ for all $\\eta$, so $\\frac d{dx}L_{u'}=L_u$.",
        "**(b)** $y(1+y'^2)=2r$ gives $x=r(\\theta-\\sin\\theta)$, $y=r(1-\\cos\\theta)$ and $T=\\theta\\sqrt{r/g}=\\frac\\pi{\\sqrt{9.81}}=1.003$ s.",
        "**(c)** The straight ramp takes $1.189$ s, about $16\\%$ longer.",
      ),
      fr(
        "(a) Explain the direct method and the role of convexity. (b) Show $\\int_{-1}^1x^2u'^2$ with $u(\\pm1)=\\pm1$ has no minimizer. (c) State Noether's theorem and its consequence for $L=\\frac12m\\dot q^2-V$.",
        "**(a)** Take a minimizing sequence, bounded by coercivity; extract a weakly convergent subsequence; convexity in $u'$ gives weak lower semicontinuity so the limit is a minimizer.",
        "**(b)** $u_\\varepsilon=\\frac{\\arctan(x/\\varepsilon)}{\\arctan(1/\\varepsilon)}$ has $J\\approx\\frac{\\pi\\varepsilon/2}{\\arctan^2(1/\\varepsilon)}\\to0$ ($0.00637$ at $\\varepsilon=0.01$) but $J>0$ for every admissible $u$.",
        "**(c)** Each continuous symmetry of $J$ gives a conserved quantity; time translation gives energy $\\frac12m\\dot q^2+V$.",
      ),
    ],
    "nonlinear-conservation-laws-burgers-equation-characteristics-shocks-rankine-hugoniot-entropy-and-the-riemann-problem": [
      fr(
        "(a) Solve Burgers' equation by characteristics and find the breaking time for $u_0=e^{-x^2}$. (b) Derive the Rankine-Hugoniot condition. (c) Find the shock speed for $u_l=1$, $u_r=0$.",
        "**(a)** $u=u_0(x-ut)$; characteristics cross when $1+tu_0'=0$, i.e. $t^*=-\\frac1{\\min u_0'}=\\frac1{\\sqrt2e^{-1/2}}=1.166$.",
        "**(b)** Apply the integral law to a box around the jump: $s(u_l-u_r)=f(u_l)-f(u_r)$, so $s=\\frac{[f]}{[u]}$.",
        "**(c)** $s=\\frac{u_l+u_r}2=\\frac12$.",
      ),
      fr(
        "(a) State the Lax entropy condition and apply it to $u_l=0$, $u_r=1$. (b) Compute the shock speed in the traffic model for $\\rho_l=0.2$, $\\rho_r=0.8$. (c) Describe the viscous shock profile of Burgers' equation.",
        "**(a)** $f'(u_l)>s>f'(u_r)$; for $u_l=0<u_r=1$ it fails for the jump, so the entropy solution is the rarefaction $u=\\frac xt$ on $0<x<t$.",
        "**(b)** $s=\\frac{f(0.8)-f(0.2)}{0.6}=0$ ($=1-\\rho_l-\\rho_r$): the back of the queue is stationary.",
        "**(c)** $u=\\frac{u_l+u_r}2-\\frac{u_l-u_r}2\\tanh\\frac{(u_l-u_r)(x-st)}{4\\nu}$ with $s=\\frac{u_l+u_r}2$, of width $\\frac{4\\nu}{u_l-u_r}$; it exists only for $u_l>u_r$.",
      ),
    ],
  });
})();
