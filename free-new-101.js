// Free-response questions for guides added after the first library (batch 101: mathematics, graduate, Complex analysis).

(() => {
  Object.assign(FREE_RESPONSE, {
    "riemann-mapping-theorem-schwarz-lemma-disc-automorphisms-normal-families-and-the-koebe-quarter-theorem": [
      fr(
        "(a) State the Schwarz lemma and the Riemann mapping theorem. (b) Verify that $w=\\frac{z-i}{z+i}$ maps the upper half-plane onto the disc. (c) Why is $\\mathbb C$ not equivalent to the disc?",
        "**(a)** If $f:\\mathbb D\\to\\mathbb D$ is holomorphic with $f(0)=0$ then $|f(z)|\\le|z|$ and $|f'(0)|\\le1$. Every simply connected proper subdomain of $\\mathbb C$ is conformally equivalent to $\\mathbb D$, uniquely once $f(z_0)=0$, $f'(z_0)>0$.",
        "**(b)** For real $z$, $|z-i|=|z+i|$ so $|w|=1$; for $\\operatorname{Im}z>0$, $|z-i|<|z+i|$ so $|w|<1$; $w(i)=0$, $w(0)=-1$, $w(1)=-i$.",
        "**(c)** A conformal map $\\mathbb C\\to\\mathbb D$ would be a bounded nonconstant entire function, impossible by Liouville.",
      ),
      fr(
        "(a) Describe the automorphisms of the disc. (b) Explain why annuli of different radii are not conformally equivalent. (c) State the Koebe $\\frac14$ theorem and show it is sharp.",
        "**(a)** $e^{i\\alpha}\\frac{z-a}{1-\\bar az}$ with $|a|<1$; if $f(a)=0$ then $f\\circ\\varphi_a^{-1}$ fixes $0$, and Schwarz applied to it and its inverse forces a rotation.",
        "**(b)** The modulus $\\frac1{2\\pi}\\log\\frac1r$ is a conformal invariant: a conformal map of annuli extends by reflection to $z\\mapsto cz^{\\pm1}$, forcing equal radii ratios. Multiply connected domains have moduli.",
        "**(c)** A normalized univalent $f=z+a_2z^2+\\cdots$ has image containing $|w|<\\frac14$. The Koebe function $\\frac z{(1-z)^2}$ omits $(-\\infty,-\\frac14]$, since $k(-1)=-\\frac14$.",
      ),
    ],
    "harmonic-functions-mean-value-property-poisson-kernel-dirichlet-problem-harnack-inequality-and-perron-method": [
      fr(
        "(a) State the mean value property and deduce the maximum principle. (b) Solve the Dirichlet problem on the disc with data $\\cos2\\theta$. (c) State Harnack's inequality and use it for Liouville.",
        "**(a)** $u(z_0)$ equals the average of $u$ on every circle around $z_0$; an interior maximum would force $u$ constant on small circles, hence constant by connectedness.",
        "**(b)** $u=r^2\\cos2\\theta=x^2-y^2$ (each Fourier mode is multiplied by $r^{|n|}$); at $r=\\frac12$, $\\theta=0$ the value is $\\frac14$.",
        "**(c)** For $u\\ge0$ on $D(0,R)$: $\\frac{R-r}{R+r}u(0)\\le u(z)\\le\\frac{R+r}{R-r}u(0)$. Letting $R\\to\\infty$ shows a nonnegative (hence any bounded) harmonic function on $\\mathbb R^2$ is constant.",
      ),
      fr(
        "(a) Write the Poisson kernel and show it is an approximate identity. (b) Show $\\log|z|$ is harmonic on an annulus but has no single-valued conjugate. (c) Outline Perron's method.",
        "**(a)** $P_r(\\theta)=\\frac{1-r^2}{1-2r\\cos\\theta+r^2}=\\sum r^{|n|}e^{in\\theta}$: positive, mean $1$, and $\\sup_{|\\theta|\\ge\\delta}P_r\\to0$ as $r\\to1$.",
        "**(b)** $\\log|z|=\\operatorname{Re}\\log z$ is harmonic; a single-valued conjugate would give a single-valued $\\log z$, contradicting $\\oint\\frac{dz}z=2\\pi i$.",
        "**(c)** Take $u=\\sup\\{v\\text{ subharmonic}:\\limsup v\\le f\\text{ at the boundary}\\}$; Poisson modification on discs shows $u$ is harmonic, and boundary values are attained at points with a barrier (regular points).",
      ),
    ],
    "entire-and-meromorphic-functions-weierstrass-factorization-order-of-growth-picard-theorems-and-mittag-leffler": [
      fr(
        "(a) State the Weierstrass factorization theorem. (b) Write the product for $\\sin\\pi z$ and deduce $\\sum\\frac1{n^2}=\\frac{\\pi^2}6$. (c) What is the order of $e^{z^2}$ and of $e^{e^z}$?",
        "**(a)** An entire $f$ with zeros $a_n$ (and a zero of order $m$ at $0$) is $z^me^{g(z)}\\prod E_{p_n}(z/a_n)$ with $E_p(z)=(1-z)e^{z+\\cdots+z^p/p}$ and $g$ entire.",
        "**(b)** $\\sin\\pi z=\\pi z\\prod(1-\\frac{z^2}{n^2})$. Comparing the $z^3$ coefficients with $\\pi z-\\frac{\\pi^3z^3}6$ gives $\\sum\\frac1{n^2}=\\frac{\\pi^2}6$.",
        "**(c)** $\\rho=\\limsup\\frac{\\log\\log M(r)}{\\log r}$: $2$ for $e^{z^2}$ and infinite for $e^{e^z}$.",
      ),
      fr(
        "(a) State Picard's little theorem. (b) Write $\\pi\\cot\\pi z$ as a sum of principal parts and check $z=\\frac14$. (c) How does a meromorphic function on $\\mathbb C$ factor?",
        "**(a)** A nonconstant entire function omits at most one complex value ($e^z$ omits $0$).",
        "**(b)** $\\pi\\cot\\pi z=\\frac1z+\\sum_{n\\ge1}\\frac{2z}{z^2-n^2}$; at $z=\\frac14$ both sides equal $\\pi\\cot\\frac\\pi4=\\pi\\approx3.14159$.",
        "**(c)** As a quotient $g/h$ of entire functions with no common zeros ($h$ a Weierstrass product over the poles); on $\\hat{\\mathbb C}$ meromorphic functions are rational.",
      ),
    ],
    "riemann-surfaces-branched-covers-riemann-hurwitz-genus-algebraic-curves-and-the-uniformization-theorem": [
      fr(
        "(a) State Riemann-Hurwitz. (b) Find the genus of $y^2=x^3-x$ and $y^2=x^5-x$. (c) Find the genus of a smooth plane quartic.",
        "**(a)** For a degree-$d$ map of compact Riemann surfaces: $2g_X-2=d(2g_Y-2)+\\sum(e_p-1)$.",
        "**(b)** $y^2=x^3-x$ has $4$ branch points ($0,\\pm1,\\infty$): $2g-2=2(-2)+4=0$, $g=1$. $y^2=x^5-x$ has $6$ ($0,\\pm1,\\pm i,\\infty$): $2g-2=2$, $g=2$.",
        "**(c)** $\\frac{(d-1)(d-2)}2=3$ for $d=4$ (projection gives $d(d-1)=12$ simple ramification points: $2g-2=-8+12$).",
      ),
      fr(
        "(a) State the uniformization theorem. (b) Why do surfaces of genus $\\ge2$ have hyperbolic metrics? (c) Check the Hurwitz bound for the Klein quartic.",
        "**(a)** Every simply connected Riemann surface is $\\hat{\\mathbb C}$, $\\mathbb C$ or $\\mathbb D$; hence every Riemann surface is a quotient of one of these.",
        "**(b)** Gauss-Bonnet: $K\\cdot\\text{Area}=2\\pi(2-2g)<0$, so the universal cover is the hyperbolic plane and $X=\\mathbb D/\\Gamma$, with area $4\\pi(g-1)$.",
        "**(c)** $|\\operatorname{Aut}|\\le84(g-1)=168$ for $g=3$, attained: the quotient by $\\operatorname{Aut}$ has ramification indices $2,3,7$ and Riemann-Hurwitz gives $168\\left(-2+\\frac12+\\frac23+\\frac67\\right)=168\\cdot\\frac1{42}=4=2g-2$.",
      ),
    ],
    "several-complex-variables-hartogs-extension-domains-of-holomorphy-pseudoconvexity-and-ball-versus-polydisc": [
      fr(
        "(a) State the Hartogs extension theorem. (b) Prove the Hartogs figure extends. (c) Why are zeros of holomorphic functions in $\\mathbb C^2$ never isolated?",
        "**(a)** If $n\\ge2$, $K\\subset\\Omega$ compact and $\\Omega\\setminus K$ connected, every holomorphic function on $\\Omega\\setminus K$ extends to $\\Omega$.",
        "**(b)** For $\\frac12<r<1$ set $F(z_1,z_2)=\\frac1{2\\pi i}\\int_{|\\zeta|=r}\\frac{f(z_1,\\zeta)}{\\zeta-z_2}d\\zeta$; it is holomorphic for $|z_1|<1,|z_2|<r$ and agrees with $f$ where $|z_1|<\\frac12$, hence everywhere by the identity theorem.",
        "**(c)** The zero set is an analytic hypersurface of complex dimension $n-1=1$ (e.g. $z_1z_2=0$ is two complex lines).",
      ),
      fr(
        "(a) Compare the automorphism groups of $B^2$ and $\\Delta^2$ and conclude. (b) What is pseudoconvexity and what does Oka's theorem say? (c) State the polydisc Cauchy formula.",
        "**(a)** $\\dim_{\\mathbb R}\\operatorname{Aut}(B^2)=8$ ($PU(2,1)$) versus $6$ for $\\Delta^2$; the isotropy groups $U(2)$ and $T^2\\rtimes\\mathbb Z/2$ also differ, so the domains are not biholomorphic (Poincare).",
        "**(b)** A domain is pseudoconvex if it has a plurisubharmonic exhaustion (Levi form $\\ge0$ on smooth boundaries); Cartan-Thullen/Oka: domain of holomorphy $\\iff$ pseudoconvex.",
        "**(c)** $f(z)=\\frac1{(2\\pi i)^n}\\oint_T\\frac{f(\\zeta)\\,d\\zeta_1\\cdots d\\zeta_n}{\\prod(\\zeta_j-z_j)}$ over the distinguished boundary torus $T$.",
      ),
    ],
  });
})();
