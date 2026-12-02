// Free-response questions for guides added after the first library (batch 112: mathematics, graduate, dynamical systems and ergodic theory).

(() => {
  Object.assign(FREE_RESPONSE, {
    "discrete-dynamics-and-chaos-logistic-map-period-doubling-sharkovskii-theorem-lyapunov-exponents-and-symbolic-dynamics": [
      fr(
        "(a) Find the fixed points of $f_r(x)=rx(1-x)$ and their stability. (b) Compute the 2-cycle and its multiplier at $r=3.2$. (c) Where does the 2-cycle itself lose stability?",
        "**(a)** The fixed points are $0$ and $p=1-\\frac1r$; $f_r'(0)=r$ and $f_r'(p)=2-r$, so $0$ attracts for $r<1$ and $p$ attracts for $1<r<3$.",
        "**(b)** The points are $\\frac{r+1\\pm\\sqrt{(r+1)(r-3)}}{2r}=0.5130,0.7995$; the multiplier is $-r^2+2r+4=0.16$, so the cycle attracts.",
        "**(c)** Setting $-r^2+2r+4=-1$ gives $r=1+\\sqrt6=3.4495$, where the 2-cycle doubles into a 4-cycle.",
      ),
      fr(
        "(a) State Sharkovskii's order. (b) Explain why a period-3 point forces a fixed point and periodic points of every period. (c) Compute the Lyapunov exponent of $f_4$ and the time for an error of $10^{-10}$ to reach $0.1$.",
        "**(a)** $3\\triangleright5\\triangleright7\\triangleright\\dots\\triangleright2\\cdot3\\triangleright2\\cdot5\\triangleright\\dots\\triangleright8\\triangleright4\\triangleright2\\triangleright1$: a period $m$ point forces every period after $m$ in the order.",
        "**(b)** With $a<b<c$ and $f(a)=b$, $f(b)=c$, $f(c)=a$ we get $f([a,b])\\supset[b,c]$ and $f([b,c])\\supset[a,c]$; an interval covering itself contains a fixed point, and loops $B\\to B\\to\\dots\\to A\\to B$ of each length give points of each period.",
        "**(c)** $\\lambda=\\ln2=0.693$ via the tent map conjugacy, so the error grows like $10^{-10}2^n$ and reaches $0.1$ after about $\\log_2 10^9\\approx30$ steps.",
      ),
    ],
    "hyperbolic-dynamical-systems-hartman-grobman-stable-manifolds-anosov-maps-smale-horseshoe-and-shadowing": [
      fr(
        "(a) Find the stable manifold of the saddle $f(x,y)=(\\frac x2,2y+x^2)$. (b) Show $h(x)=\\ln(1+x)$ conjugates $f(x)=2x+x^2$ to $u\\mapsto2u$. (c) Why does Hartman-Grobman require hyperbolicity?",
        "**(a)** Requiring invariance of $y=g(x)$ gives $g(\\frac x2)=2g(x)+x^2$; with $g=cx^2$, $c=-\\frac47$, so $W^s$ is the parabola $y=-\\frac47x^2$ and $W^u$ is the $y$-axis.",
        "**(b)** $h(f(x))=\\ln(1+2x+x^2)=\\ln(1+x)^2=2h(x)$.",
        "**(c)** With an eigenvalue of modulus $1$ the linearization does not determine the dynamics: $\\dot x=x^3$ and $\\dot x=-x^3$ have the same linearization but opposite stability.",
      ),
      fr(
        "(a) Show the cat map $A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$ is hyperbolic and find its entropy. (b) Count the fixed points of $A^3$ on the torus. (c) For a horseshoe with contraction $\\frac13$ and expansion $3$, find the number of points of period dividing $4$ and the dimension.",
        "**(a)** Trace $3$, determinant $1$ give eigenvalues $\\frac{3\\pm\\sqrt5}2=2.618,0.382$, none of modulus $1$; entropy $\\ln2.618=0.9624$.",
        "**(b)** $|\\operatorname{tr}A^3-2|=|18-2|=16$.",
        "**(c)** The horseshoe is conjugate to the full 2-shift, so $f^4$ has $2^4=16$ fixed points on $\\Lambda$, and $\\dim\\Lambda=2\\frac{\\ln2}{\\ln3}=1.262$.",
      ),
    ],
    "ergodic-theory-invariant-measures-birkhoff-and-von-neumann-ergodic-theorems-mixing-and-recurrence": [
      fr(
        "(a) Prove that $x\\mapsto x+\\alpha$ is ergodic for irrational $\\alpha$. (b) What does Birkhoff give for $f=\\mathbf 1_{[0,0.3)}$? (c) Why does the rational rotation by $\\frac14$ fail?",
        "**(a)** If $A$ is invariant, $\\mathbf 1_A=\\sum c_ke^{2\\pi ikx}$ and invariance gives $c_k(e^{2\\pi ik\\alpha}-1)=0$; for irrational $\\alpha$ all $c_k$ with $k\\ne0$ vanish, so $\\mathbf 1_A$ is constant.",
        "**(b)** The fraction of times $\\{x+n\\alpha\\}$ lies in $[0,0.3)$ tends to $0.3$ (for every $x$, by unique ergodicity).",
        "**(c)** The orbit of $0$ has average $0.5$ and the orbit of $0.1$ has average $0.25$: the averages depend on the orbit, because $e^{8\\pi ix}$ is a nonconstant invariant function.",
      ),
      fr(
        "(a) State Kac's lemma and check it for the rotation by $\\sqrt2-1$ and $A=[0,0.1)$. (b) Find the frequency of the continued fraction digit $1$. (c) Give an ergodic system that is not mixing.",
        "**(a)** For ergodic $T$ the mean return time to $A$ is $\\frac1{\\mu(A)}$; here it is $10$, and the return times take only the values $5,12,17$.",
        "**(b)** The Gauss measure $\\frac{dx}{\\ln2(1+x)}$ of $(\\frac12,1]$ is $\\log_2\\frac43=0.415$.",
        "**(c)** An irrational rotation: it is ergodic, but $\\mu(A\\cap R^{-n}A)$ keeps oscillating instead of converging to $\\mu(A)^2$.",
      ),
    ],
    "entropy-of-dynamical-systems-kolmogorov-sinai-and-topological-entropy-variational-principle-and-the-ornstein-isomorphism-theorem": [
      fr(
        "(a) Find the entropy in bits of the Bernoulli shift $(\\frac14,\\frac14,\\frac12)$. (b) Find the entropy of the Markov chain with $P=\\begin{pmatrix}\\frac12&\\frac12\\\\\\frac14&\\frac34\\end{pmatrix}$. (c) Why is it not the entropy of the stationary distribution?",
        "**(a)** $\\frac12\\log_24+\\frac12\\log_22=1.5$ bits.",
        "**(b)** The stationary vector is $(\\frac13,\\frac23)$ and the row entropies are $0.693$ and $0.562$ nats, so $h=\\frac13(0.693)+\\frac23(0.562)=0.606$ nats $=0.874$ bits.",
        "**(c)** The entropy rate averages the conditional entropies of the next symbol given the present one; $H(\\pi)=0.6365$ nats ignores the dependence and is larger.",
      ),
      fr(
        "(a) Count the words of the golden mean shift and compute its entropy. (b) Find the Parry transition probabilities. (c) Are the Bernoulli shifts $(\\frac14,\\frac14,\\frac14,\\frac14)$ and $(\\frac12,\\frac18,\\frac18,\\frac18,\\frac18)$ isomorphic?",
        "**(a)** Words of length $n$ with no two consecutive $1$s number $F_{n+2}=2,3,5,8,\\dots$, so $h_{top}=\\ln\\frac{1+\\sqrt5}2=0.4812$.",
        "**(b)** $P(0\\to0)=\\frac1\\varphi=0.618$, $P(0\\to1)=\\frac1{\\varphi^2}=0.382$, $P(1\\to0)=1$; this chain has entropy exactly $\\ln\\varphi$.",
        "**(c)** Yes: both have entropy $2$ bits, and by Ornstein's theorem Bernoulli shifts with equal entropy are isomorphic.",
      ),
    ],
    "bifurcation-theory-saddle-node-pitchfork-and-hopf-bifurcations-normal-forms-center-manifolds-and-global-bifurcations": [
      fr(
        "(a) Find and classify the equilibria of $\\dot x=\\mu x-x^3$ for $\\mu=0.25$. (b) Describe how $\\dot x=\\mu x+x^3-x^5$ differs and find the hysteresis width. (c) How long does $\\dot x=\\mu+x^2$ take to pass through when $\\mu=0.01$?",
        "**(a)** The equilibria are $0$ (unstable, $f'=0.25$) and $\\pm0.5$ (stable, $f'=\\mu-3x^2=-0.5$).",
        "**(b)** The pitchfork is subcritical: nonzero equilibria satisfy $x^2=\\frac{1\\pm\\sqrt{1+4\\mu}}2$ and exist for $\\mu>-\\frac14$, so the state jumps to $\\pm1$ at $\\mu=0$ and returns at $\\mu=-0.25$: width $0.25$.",
        "**(c)** $T=\\int\\frac{dx}{\\mu+x^2}=\\frac\\pi{\\sqrt\\mu}=31.4$.",
      ),
      fr(
        "(a) Locate the Hopf bifurcation of the Brusselator with $a=1$. (b) How does the cycle amplitude grow? (c) Find the center manifold of $\\dot x=xy$, $\\dot y=-y+x^2$ and decide stability.",
        "**(a)** The Jacobian at $(1,b)$ has trace $b-2$ and determinant $1$, so a Hopf bifurcation occurs at $b=2$ with $\\omega=1$.",
        "**(b)** Like $\\sqrt{b-2}$: simulated amplitudes are $0.264$ at $b=2.05$ and $0.382$ at $b=2.1$, a ratio near $\\sqrt2$.",
        "**(c)** Substituting $y=h(x)$ into $h'(x)\\,xh=-h+x^2$ gives $h=x^2-2x^4$; the reduced equation $\\dot x=x^3-2x^5$ shows the origin is unstable.",
      ),
    ],
  });
})();
