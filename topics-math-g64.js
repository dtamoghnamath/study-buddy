// Built-in topics (Mathematics, graduate, Partial differential equations, part 5): calculus of variations.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "calculus-of-variations-euler-lagrange-equations-direct-method-noether-theorem-second-variation-and-minimal-surfaces",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Calculus of Variations: Euler-Lagrange Equations, the Direct Method, Noether's Theorem, Second Variation and Minimal Surfaces",
      keywords: ["calculus of variations and the euler lagrange equation", "brachistochrone and the cycloid", "noether theorem", "direct method for existence of minimizers of integral functionals", "noether theorem and conservation laws", "second variation and the jacobi condition", "isoperimetric problem and constrained variations", "minimal surfaces and the catenoid", "legendre transform and hamiltonian formulation", "weierstrass example of a functional without a minimizer", "geodesics as minimizers of arc length", "hamilton principle of least action", "lower semicontinuity and convexity of the integrand", "beltrami identity for autonomous lagrangians", "dirichlet energy and harmonic maps"],
      intro: [
        "The **calculus of variations** finds functions that minimize (or make stationary) an integral functional $J[u]=\\int_a^bL(x,u,u')\\,dx$ over a class of admissible functions with fixed endpoints. Shortest paths, least-time paths, soap films, the shape of a hanging chain and the motion of mechanical systems (Hamilton's principle of least action) are all variational problems. The **Euler-Lagrange equation** $\\frac d{dx}L_{u'}=L_u$ is the first-order necessary condition, the analogue of $f'(x)=0$; it turns the variational problem into an ODE or PDE.",
        "Two questions follow: does a minimizer exist, and is a solution of Euler-Lagrange actually a minimizer? Existence is the subject of the **direct method**: take a minimizing sequence, extract a weakly convergent subsequence by compactness (Sobolev spaces and reflexivity), and show the functional is **weakly lower semicontinuous**, which for integral functionals holds essentially when the integrand is convex in $u'$. Minimality is decided by the **second variation** (Legendre and Jacobi conditions). Symmetries of $L$ give conservation laws by **Noether's theorem**.",
        "This guide derives Euler-Lagrange, solves the brachistochrone and the soap film (catenoid) with numbers, proves the direct method in the model case, shows a functional with no minimizer (Weierstrass), derives Noether's theorem and states the second variation and Legendre-Hamilton duality.",
      ],
      key: [
        "**Euler-Lagrange.** If $u$ minimizes $J[u]=\\int_a^bL(x,u,u')dx$ among $C^1$ functions with $u(a)=A$, $u(b)=B$, then $\\frac d{dx}\\frac{\\partial L}{\\partial u'}-\\frac{\\partial L}{\\partial u}=0$. For $L=\\frac12u'^2-f(x)u$ this is $-u''=f$ (the weak form of Poisson's equation); for arc length $L=\\sqrt{1+u'^2}$ it gives $u''=0$, a straight line.",
        "**Beltrami identity.** If $L$ does not depend on $x$ explicitly, then $L-u'L_{u'}=\\text{const}$ along minimizers. This reduces the brachistochrone and the catenary to quadratures.",
        "**Brachistochrone.** The curve of fastest descent under gravity from the origin to a point is a **cycloid** $x=r(\\theta-\\sin\\theta)$, $y=r(1-\\cos\\theta)$ ($y$ measured downward). Reaching $(\\pi r,2r)=(\\pi,2)$ m ($r=1$, $\\theta=\\pi$) takes $T=\\theta\\sqrt{r/g}=\\pi/\\sqrt{9.81}=1.003$ s, against $1.189$ s for the straight ramp and a still longer time for a circular arc of the same ends.",
        "**Minimal surfaces of revolution.** Minimizing $\\int2\\pi y\\sqrt{1+y'^2}dx$ gives the catenary $y=a\\cosh\\frac{x}{a}$ (the soap film between two rings is a catenoid). Two rings of radius $1$ at distance $d$ are joined by a catenoid only if $d\\le1.3255$ (maximum of $\\frac{2t}{\\cosh t}$ is $1.3255$ at $t=1.1997$); beyond this the film breaks into two discs: the minimizer is a different (non-smooth) competitor.",
        "**Isoperimetric problem.** Maximize area for a given perimeter: the circle. For perimeter $L=1$ the circle has area $\\frac1{4\\pi}=0.0796$, the square $\\frac1{16}=0.0625$. Constrained problems use **Lagrange multipliers**: stationary points of $J-\\lambda G$ where $G$ is the constraint functional.",
        "**Direct method.** Let $J[u]=\\int_\\Omega F(x,u,\\nabla u)dx$ on $W^{1,p}_0$ with $F$ convex in $\\nabla u$ and the coercivity $F\\ge c|\\nabla u|^p-C$. Then a minimizer exists: a minimizing sequence is bounded in $W^{1,p}$, has a weakly convergent subsequence (reflexivity), and weak lower semicontinuity (convexity) gives $J[u]\\le\\liminf J[u_k]$. Example: the Dirichlet energy $\\frac12\\int|\\nabla u|^2-\\int fu$ on $H_0^1$ is coercive by Poincare and convex, so Lax-Milgram's minimizer exists.",
        "**Failure of existence.** $J[u]=\\int_{-1}^1x^2u'^2dx$ with $u(-1)=-1$, $u(1)=1$ has infimum $0$ but no minimizer: $u_\\varepsilon=\\frac{\\arctan(x/\\varepsilon)}{\\arctan(1/\\varepsilon)}$ has $J[u_\\varepsilon]=0.0634$ for $\\varepsilon=0.1$ and $0.00637$ for $\\varepsilon=0.01$ (decaying like $\\frac{\\pi\\varepsilon}{2\\arctan^2(1/\\varepsilon)}$), yet the limit would have to be a jump, which is not admissible. The integrand degenerates at $x=0$ so coercivity fails.",
        "**Noether's theorem.** If $J$ is invariant under a one-parameter family of transformations then there is a conserved quantity: time-translation invariance gives conservation of energy $E=u'L_{u'}-L$; space translation gives momentum $p=L_{u'}$; rotation invariance gives angular momentum. For $L=\\frac12m\\dot q^2-V(q)$: $E=\\frac12m\\dot q^2+V(q)$ is constant.",
        "**Second variation.** For a stationary $u$ and variation $u+\\varepsilon\\eta$ with $\\eta(a)=\\eta(b)=0$: $\\delta^2J=\\int(P\\eta'^2+Q\\eta^2)dx$ with $P=L_{u'u'}$, $Q=L_{uu}-\\frac d{dx}L_{uu'}$. A minimizer needs the **Legendre condition** $P\\ge0$ and the **Jacobi condition**: no conjugate point in $(a,b)$ (a nontrivial solution $\\eta$ of the Jacobi equation $-(P\\eta')'+Q\\eta=0$ vanishing at two points). On a sphere, geodesic arcs longer than $\\pi$ (half a great circle) have conjugate points and stop being minimizing.",
        "**Legendre transform and Hamilton.** With $p=L_{u'}$ and the Hamiltonian $H(x,u,p)=pu'-L$ the Euler-Lagrange equation becomes the first-order system $u'=H_p$, $p'=-H_u$. For $L=\\frac12m\\dot q^2-V$: $H=\\frac{p^2}{2m}+V$. The value function $S(x,u)=\\min J$ solves the Hamilton-Jacobi equation $S_x+H(x,u,S_u)=0$ (dynamic programming), linking variational problems to control theory.",
      ],
      theory: [
        "**Derivation of Euler-Lagrange.** For admissible $u$ and a test function $\\eta\\in C_c^1(a,b)$, $\\phi(\\varepsilon)=J[u+\\varepsilon\\eta]$ has a minimum at $\\varepsilon=0$, so $0=\\phi'(0)=\\int(L_u\\eta+L_{u'}\\eta')dx=\\int(L_u-\\frac d{dx}L_{u'})\\eta\\,dx$ after integrating by parts (boundary terms vanish). The fundamental lemma of the calculus of variations ($\\int g\\eta=0$ for all $\\eta$ implies $g=0$) gives the equation. For several variables the same argument yields $-\\operatorname{div}L_{\\nabla u}+L_u=0$, a PDE.",
        "**Beltrami identity.** Along a solution, $\\frac d{dx}(L-u'L_{u'})=L_x+L_uu'+L_{u'}u''-u''L_{u'}-u'\\frac d{dx}L_{u'}=L_x+u'\\big(L_u-\\frac d{dx}L_{u'}\\big)=L_x$. So if $L_x=0$ the quantity $L-u'L_{u'}$ is constant; this is Noether's theorem for translations in $x$",
        "**Weak lower semicontinuity.** If $u_k\\rightharpoonup u$ weakly in $W^{1,p}$ and $F(x,u,\\cdot)$ is convex then $\\int F(x,u,\\nabla u)\\le\\liminf\\int F(x,u_k,\\nabla u_k)$: by convexity $F(\\nabla u_k)\\ge F(\\nabla u)+F_p(\\nabla u)(\\nabla u_k-\\nabla u)$ and the last term integrates to zero in the limit by weak convergence. For vector-valued $u$ the correct condition is **quasiconvexity** (Morrey), implied by convexity and implying rank-one convexity; polyconvexity (Ball) is what elasticity uses.",
        "**Regularity of minimizers.** Minimizers are only $W^{1,p}$ a priori. If $F$ is smooth and uniformly convex in $\\nabla u$ the Euler-Lagrange equation is an elliptic PDE and elliptic regularity (De Giorgi-Nash-Moser for the difference quotients) makes minimizers smooth (Hilbert's 19th problem). For vector valued problems partial regularity (smooth outside a closed set of small dimension) is the best general result (Evans, Giusti-Miranda); De Giorgi's counterexample shows singular minimizers can exist for systems.",
        "**Proof of Noether's theorem (one parameter).** Let $u_s(x)=\\Phi_s(x,u(x))$ be a family of variations for which $J$ is invariant: $\\frac d{ds}J[u_s]=0$ for every $u$ (not only extremals). Computing $\\frac{d}{ds}$ using integration by parts: $0=\\int(L_u-\\frac d{dx}L_{u'})\\xi\\,dx+[L_{u'}\\xi+(L-u'L_{u'})\\tau]_a^b$ where $\\xi,\\tau$ are the generators of the variation in $u$ and $x$. On extremals the integral vanishes, so $L_{u'}\\xi+(L-u'L_{u'})\\tau$ is constant. With $\\tau=1,\\xi=0$ (time translation) this is energy conservation; with $\\xi=1,\\tau=0$ it is momentum.",
        "**Jacobi's theory and geodesics.** The second variation is positive definite exactly when the Jacobi equation has no conjugate points. For the arc length functional on a surface the Jacobi equation is $\\eta''+K\\eta=0$ with $K$ the Gauss curvature. On the unit sphere $K=1$ and $\\eta=\\sin s$ vanishes at $s=0$ and $s=\\pi$, so antipodal points are conjugate: a great-circle arc longer than $\\pi$ is a saddle, not a minimizer. On a flat plane $K=0$ and there are no conjugate points",
      ],
      proofs: [
        "**Brachistochrone computation.** The travel time is $T=\\int\\frac{\\sqrt{1+y'^2}}{\\sqrt{2gy}}dx$; $L$ has no explicit $x$, so Beltrami gives $\\frac1{\\sqrt{2gy(1+y'^2)}}=\\text{const}$, i.e. $y(1+y'^2)=2r$. The parametrization $x=r(\\theta-\\sin\\theta)$, $y=r(1-\\cos\\theta)$ satisfies this ($y'=\\frac{\\sin\\theta}{1-\\cos\\theta}$, $1+y'^2=\\frac{2}{1-\\cos\\theta}$, $y(1+y'^2)=2r$ ✓). The time along the cycloid is $\\int\\sqrt{\\frac{ds^2}{2gy}}=\\theta\\sqrt{r/g}$; for $r=1$, $\\theta=\\pi$: $T=\\frac{\\pi}{\\sqrt{9.81}}=1.0030$ s ✓. Straight ramp to $(\\pi,2)$: length $\\sqrt{\\pi^2+4}=3.724$, acceleration $g\\sin\\phi=9.81\\cdot0.537=5.27$, $T=\\sqrt{\\frac{2\\cdot3.724}{5.27}}=1.189$ s ✓: the cycloid is $16\\%$ faster (it ends at its lowest point $y=2r$ and never dips below the end point).",
        "**The catenoid condition.** For the catenary $y=a\\cosh\\frac xa$ through rings at $x=\\pm h$ of radius $R$: $R=a\\cosh\\frac ha$, so $\\frac hR=\\frac{t}{\\cosh t}$ with $t=\\frac ha$. The function $\\frac t{\\cosh t}$ has maximum at $t\\tanh t=1$, $t=1.1997$, value $0.6627$. So $\\frac hR\\le0.6627$ and the ring separation $d=2h\\le1.3255R$ ✓. For $R=1$, $d=1.0$ ($\\frac hR=0.5$) there are two solutions (two values of $t$: $0.5=\\frac t{\\cosh t}$ at $t\\approx0.59$ and $t\\approx2.13$); the one with larger $a$ (smaller $t$) is the stable minimizer and the other is unstable (Jacobi conjugate point).",
        "**Isoperimetric by Lagrange multipliers.** Maximize $A=\\frac12\\oint(xdy-ydx)$ subject to length $L=\\oint\\sqrt{x'^2+y'^2}$: Euler-Lagrange for $A-\\lambda L$ gives curvature $\\kappa=\\frac1\\lambda$ constant: a circle. For $L=1$: $r=\\frac1{2\\pi}$ and $A=\\pi r^2=\\frac1{4\\pi}=0.0796$ ✓ versus $0.0625$ for the square and $0.0722$ for the regular hexagon ($\\frac{L^2}{24\\tan(30^\\circ)}$: $\\frac{1}{24\\cdot0.5774}=0.0722$ ✓). The more sides, the closer to the circle.",
        "**Weierstrass's example.** $J[u]=\\int_{-1}^1x^2u'^2dx$ over $u(-1)=-1$, $u(1)=1$. Euler-Lagrange $(x^2u')'=0$ gives $u=c_1+\\frac{c_2}x$, which cannot satisfy both boundary values with a finite energy ($u=\\frac{1}{x}$ would be singular at $0$; $u=\\operatorname{sign}x$ has $u'=0$ away from $0$ and a jump). Using $u_\\varepsilon=\\frac{\\arctan(x/\\varepsilon)}{\\arctan(1/\\varepsilon)}$: $u'=\\frac{\\varepsilon}{\\varepsilon^2+x^2}\\frac1{\\arctan(1/\\varepsilon)}$ and $J=\\frac1{\\arctan^2(1/\\varepsilon)}\\int_{-1}^1\\frac{x^2\\varepsilon^2}{(\\varepsilon^2+x^2)^2}dx\\approx\\frac{\\pi\\varepsilon/2}{\\arctan^2(1/\\varepsilon)}$: $0.0634$ at $\\varepsilon=0.1$, $0.00637$ at $\\varepsilon=0.01$ ✓ $\\to0$. So $\\inf J=0$ but $J>0$ for every admissible $u$: no minimizer.",
        "**Noether for the pendulum and for the Kepler problem.** For the pendulum $L=\\frac12\\dot\\theta^2+\\cos\\theta$ (unit mass, length and $g$), $E=\\frac12\\dot\\theta^2-\\cos\\theta$ is constant. A release from $\\theta_0=\\frac\\pi3$ at rest ($E=-0.5$) has speed at the bottom $\\dot\\theta=\\sqrt{2(1-0.5)}=1.0$ ✓ since $\\frac12\\dot\\theta^2-1=-0.5$. For the planar Kepler problem rotational invariance gives angular momentum $\\ell=r^2\\dot\\phi$ constant, which is Kepler's second law (equal areas, $\\dot A=\\frac\\ell2$).",
        "**Second variation example.** For $L=\\frac12u'^2-\\frac12\\lambda u^2$ on $(0,b)$ with $u(0)=u(b)=0$: $\\delta^2J=\\int(\\eta'^2-\\lambda\\eta^2)dx$, which is nonnegative for all $\\eta\\in H_0^1(0,b)$ iff $\\lambda\\le\\frac{\\pi^2}{b^2}$ (Poincare inequality). The Jacobi equation $\\eta''+\\lambda\\eta=0$ has the solution $\\sin(\\sqrt\\lambda x)$ vanishing again at $x=\\frac\\pi{\\sqrt\\lambda}$ (the conjugate point); it enters $(0,b)$ exactly when $\\lambda>\\frac{\\pi^2}{b^2}$ ✓. For $b=1$, $\\lambda=10>\\pi^2=9.87$: the stationary point $u=0$ is not a minimizer (take $\\eta=\\sin\\pi x$: $\\delta^2J=\\frac{\\pi^2-10}2=-0.065<0$).",
      ],
      example: [
        "**Physics and engineering.** Lagrangian and Hamiltonian mechanics (least action), optics (Fermat's principle of least time gives Snell's law: $\\frac{\\sin\\theta_1}{\\sin\\theta_2}=\\frac{n_2}{n_1}$), general relativity (geodesics and the Einstein-Hilbert action), elasticity (minimizing stored energy, buckling as loss of second-variation positivity) and optimal control (Pontryagin) are all variational.",
        "**Geometry.** Geodesics minimize arc length, minimal surfaces (soap films, Plateau's problem solved by Douglas and Rado) minimize area, harmonic maps minimize Dirichlet energy, and the Yamabe problem minimizes a scalar curvature functional; the isoperimetric inequality is a variational statement with equality for balls.",
        "**Data science and imaging.** Total variation denoising (Rudin-Osher-Fatemi) minimizes $\\int|\\nabla u|+\\frac\\lambda2\\int(u-f)^2$; Mumford-Shah segmentation is a free-discontinuity variational problem; machine learning loss minimization and the Schrodinger equation as a variational eigenproblem (Rayleigh quotient) are infinite- and finite-dimensional versions of the same idea.",
      ],
      mistakes: [
        "Assuming a solution of the Euler-Lagrange equation is a minimizer: it is only stationary; it may be a saddle or maximum (second variation, conjugate points) and a minimizer may not exist (Weierstrass).",
        "Applying Euler-Lagrange when the minimizer is not smooth enough: the derivation needs $L_{u'}$ differentiable; corners (Weierstrass-Erdmann conditions) are allowed for non-convex $L$, and direct-method minimizers are only $W^{1,p}$.",
        "Using convexity in $u$ instead of in $u'$ for lower semicontinuity: the relevant property is convexity of $F$ in the gradient variable (quasiconvexity for systems), not in $u$.",
        "Forgetting the constraint multiplier: for isoperimetric problems one extremizes $J-\\lambda G$ and also determines $\\lambda$ from the constraint, giving the circle with curvature $\\frac1\\lambda$.",
        "Believing a fixed-endpoint minimizer must exist for every endpoint pair: two rings too far apart (beyond $1.3255$ times the radius) have no catenoid, and the film is two discs.",
      ],
      formulas: [
        "$J=\\int L(x,u,u')dx$: $\\frac d{dx}L_{u'}=L_u$; Beltrami (autonomous): $L-u'L_{u'}=c$; multiplier problems: extremize $J-\\lambda G$",
        "brachistochrone: cycloid $x=r(\\theta-\\sin\\theta)$, $y=r(1-\\cos\\theta)$, $T=\\theta\\sqrt{r/g}$; catenary $y=a\\cosh\\frac xa$, rings: $\\frac hR=\\frac t{\\cosh t}\\le0.6627$",
        "Noether: invariance $\\Rightarrow$ $L_{u'}\\xi+(L-u'L_{u'})\\tau=c$; $H=pu'-L$, $u'=H_p$, $p'=-H_u$; Hamilton-Jacobi $S_x+H(x,u,S_u)=0$",
        "second variation $\\int(P\\eta'^2+Q\\eta^2)$, Legendre $P\\ge0$, Jacobi: no conjugate point; geodesics: $\\eta''+K\\eta=0$",
      ],
      deep: {
        intro: [
          "**Quasiconvexity, relaxation and Young measures.** For vector-valued $u:\\Omega\\to\\mathbb R^m$ the functional $\\int F(\\nabla u)$ is weakly lower semicontinuous iff $F$ is quasiconvex: ${-\\!\\!\\!\\!\\int}_{(0,1)^n}F(A+\\nabla\\varphi)\\ge F(A)$ for all $\\varphi\\in C_c^\\infty$. When $F$ is not quasiconvex, minimizing sequences oscillate and the limit behaviour is described by the **relaxed functional** (the quasiconvex envelope $QF$) and by **Young measures**, which record the microstructure; this is the mathematics of phase transitions in crystals and of shape-memory alloys (Ball-James).",
          "**Gamma-convergence, minimal surfaces and geometric measure theory.** Gamma-convergence (De Giorgi) is the right notion of convergence of functionals ensuring convergence of minimizers; it explains the passage from the Allen-Cahn energy $\\int\\varepsilon|\\nabla u|^2+\\frac{W(u)}\\varepsilon$ to the area of a minimal interface (Modica-Mortola). Plateau's problem in higher dimensions is solved by currents and varifolds (Federer-Fleming, Almgren), and regularity theory shows area-minimizing hypersurfaces are smooth away from a singular set of dimension $\\le n-7$ (Simons cone in $\\mathbb R^8$), with De Giorgi's regularity theorem for the reduced boundary.",
        ],
        key: [
          "**Quasiconvexity.** ${-\\!\\!\\!\\!\\int} F(A+\\nabla\\varphi)\\ge F(A)$ characterizes weak lower semicontinuity for systems.",
          "**Gamma-convergence.** Modica-Mortola: Allen-Cahn energies converge to the perimeter.",
          "**Simons cone.** The cone $\\{x_1^2+x_2^2+x_3^2+x_4^2=x_5^2+\\dots\\}$ in $\\mathbb R^8$ is a singular area-minimizer.",
        ],
        example: [
          "**Double-well relaxation.** For $F(p)=(p^2-1)^2$ in 1D (two wells at $p=\\pm1$) the convex envelope is $F^{\\ast\\ast}(p)=(p^2-1)^2$ for $|p|\\ge1$ and $0$ for $|p|\\le1$: the minimizing sequences of $\\int F(u')$ with $u(0)=0$, $u(1)=\\frac12$ oscillate with slopes $\\pm1$ (sawtooth) and the infimum is $0$ but is not attained.",
          "**Modica-Mortola.** With $W(u)=\\frac14(1-u^2)^2$ the optimal transition profile is $u=\\tanh\\frac x{\\sqrt2\\varepsilon}$ and the interface energy per unit area is $\\sigma=\\int_{-1}^1\\sqrt{2W}\\,du=\\frac{2\\sqrt2}3=0.943$.",
          "**Plateau.** The cone over the Clifford torus is not area-minimizing in $\\mathbb R^4$, while Simons' cone in $\\mathbb R^8$ is: area-minimizing hypersurfaces are smooth in $n\\le7$ and can be singular from $n=8$.",
        ],
        mistakes: [
          "Treating relaxation as approximation by smooth functions: the relaxed functional includes oscillations that are limits of weakly convergent but not strongly convergent sequences.",
          "Assuming Gamma-convergence implies pointwise convergence of the functionals: it is a variational (liminf and recovery sequence) notion.",
          "Expecting minimal surfaces to be smooth in every dimension: singular minimizers exist from dimension $8$.",
        ],
        formulas: [
          "quasiconvex: $F(A)\\le{-\\!\\!\\!\\!\\int} F(A+\\nabla\\varphi)$; relaxed functional $\\int QF(\\nabla u)$; Modica-Mortola: $\\Gamma$-limit $\\sigma\\operatorname{Per}$, $\\sigma=\\int\\sqrt{2W}$",
          "double well: $F^{\\ast\\ast}=0$ on $[-1,1]$; $\\tanh$ profile $\\frac x{\\sqrt2\\varepsilon}$; singular set dimension $\\le n-7$",
          "Hamilton-Jacobi viscosity solution = value function",
        ],
      },
      quiz: [
        mc("Basics", "The Euler-Lagrange equation for $\\int L(x,u,u')dx$ is", "$\\frac d{dx}L_{u'}=L_u$", ["$L=0$", "$L_u=0$ only", "$u'=0$"], "First-order necessary condition."),
        mc("Basics", "Minimizing arc length $\\int\\sqrt{1+u'^2}$ gives", "a straight line", ["a parabola", "a cycloid", "a circle"], "$u''=0$."),
        mc("Key ideas", "The brachistochrone is a", "cycloid", ["straight line", "parabola", "catenary"], "Fastest descent."),
        mc("Key ideas", "Two rings of radius $1$ are joined by a catenoid only if their distance is at most about", "$1.3255$", ["$2$", "$0.5$", "$\\pi$"], "Maximum of $2t/\\cosh t$."),
        mc("Worked examples", "The cycloid descent from the origin to $(\\pi,2)$ m takes about", "$1.003$ s (the straight ramp takes $1.189$ s)", ["$0.5$ s", "$2$ s", "$1.189$ s"], "$\\pi/\\sqrt g$."),
        mc("Worked examples", "For perimeter $1$ the circle encloses area", "$\\frac1{4\\pi}\\approx0.0796$", ["$0.0625$", "$\\frac1\\pi$", "$0.5$"], "Square gives $\\frac1{16}$."),
        mc("Worked examples", "For $J=\\int_{-1}^1x^2u'^2$ with $u(\\pm1)=\\pm1$ the infimum is", "$0$ but not attained", ["$1$", "attained by a line", "$2$"], "Weierstrass example."),
        mc("Theory and proofs", "The direct method needs the integrand to be", "convex in $u'$ and coercive", ["convex in $u$", "analytic", "bounded"], "Weak lower semicontinuity and compactness."),
        mc("Theory and proofs", "Noether's theorem associates a conserved quantity with", "a continuous symmetry of the functional", ["a boundary condition", "convexity", "uniqueness"], "Time translation gives energy."),
        mc("Theory and proofs", "The Jacobi condition for a minimizer says there is no", "conjugate point in the interval", ["critical point", "singularity of $L$", "constraint"], "Second variation positivity."),
        mc("Common mistakes", "Solutions of Euler-Lagrange are", "only stationary, not necessarily minimizers", ["always minimizers", "always maximizers", "never smooth"], "Check second variation or convexity."),
        mc("Common mistakes", "Lower semicontinuity of $\\int F(\\nabla u)$ for vector-valued $u$ is equivalent to", "quasiconvexity of $F$", ["convexity in $u$", "continuity of $F$", "boundedness"], "Morrey.", true),
        mc("Common mistakes", "On the unit sphere a geodesic arc longer than $\\pi$ is", "not length minimizing (conjugate point at the antipode)", ["always minimizing", "undefined", "a straight line"], "$\\eta''+\\eta=0$."),
        mc("Quick reference", "The Hamiltonian of $L=\\frac12m\\dot q^2-V$ is", "$\\frac{p^2}{2m}+V$", ["$\\frac12m\\dot q^2-V$", "$p-L$ only", "$mV$"], "Legendre transform."),
        mc("Quick reference", "The Beltrami identity states that for autonomous $L$", "$L-u'L_{u'}$ is constant", ["$L_u=0$", "$u'=0$", "$L$ is constant"], "$L_x=0$."),
      ],
    },
  );

  // ---- Figures: brachistochrone versus straight ramp; the catenoid existence curve t / cosh t. ----
  const brach = (() => {
    let inner = text(240, 14, "Brachistochrone: cycloid beats the straight ramp (1.003 s vs 1.189 s)", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 36; const s = 72;
    inner += circle(ox, oy, 3, "fg-fill-c") + circle(ox + Math.PI * s, oy + 2 * s * 0.8, 3, "fg-fill-c");
    inner += line(ox, oy, ox + Math.PI * s, oy + 2 * s * 0.8, "fg-b");
    let d = ""; for (let k = 0; k <= 40; k += 1) { const th = (Math.PI * k) / 40; d += `${k === 0 ? "M" : "L"}${FG.n(ox + (th - Math.sin(th)) * s)},${FG.n(oy + (1 - Math.cos(th)) * s * 0.8)} `; }
    inner += path(d, "fg-a");
    inner += text(ox + Math.PI * s + 8, oy + 2 * s * 0.8 + 4, "end (pi, 2) m", label("fg-tc", "start", 10));
    inner += text(300, 56, "blue: cycloid, 1.003 s", label("fg-ta", "start", 10)) + text(300, 72, "orange: straight ramp, 1.189 s", label("fg-tb", "start", 10)) + text(300, 88, "steeper start gains speed", label("fg-tm", "start", 10));
    return FG.svg(inner, "A cycloid curve and a straight line both joining the same two points, the cycloid dipping steeply at the start and arriving sooner, with travel times of one point zero zero three seconds and one point one eight nine seconds", { w: 480, h: 176 });
  })();
  const catenoid = (() => {
    let inner = text(240, 14, "Catenoid between rings: h/R = t / cosh t has a maximum 0.6627", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 140; const sx = 60; const sy = 140;
    inner += line(ox, oy, ox + 6 * sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    let d = ""; for (let k = 0; k <= 60; k += 1) { const t = (6 * k) / 60; d += `${k === 0 ? "M" : "L"}${FG.n(ox + t * sx)},${FG.n(oy - (t / Math.cosh(t)) * sy)} `; }
    inner += path(d, "fg-a") + circle(ox + 1.1997 * sx, oy - 0.6627 * sy, 4, "fg-fill-c") + line(ox, oy - 0.5 * sy, ox + 6 * sx, oy - 0.5 * sy, "fg-b");
    inner += text(ox + 1.1997 * sx + 8, oy - 0.6627 * sy - 4, "max 0.6627 at t = 1.2", label("fg-tc", "start", 10)) + text(ox + 3.3 * sx, oy - 0.5 * sy - 5, "h/R = 0.5: t = 0.59 or 2.13", label("fg-tb", "start", 10));
    inner += text(ox + 6 * sx, oy + 14, "t = h / a", label("fg-tm", "end", 10)) + text(ox + 3.6 * sx, 100, "above 0.6627: no catenoid;", label("fg-t", "start", 10)) + text(ox + 3.6 * sx, 114, "rings > 1.3255 R: two discs", label("fg-t", "start", 10));
    return FG.svg(inner, "The curve t over cosh t rising to a maximum of zero point six six two seven at t equal one point two and then decaying, with a horizontal line at one half crossing it twice, showing two catenoid solutions and no solution above the maximum", { w: 480, h: 176 });
  })();
  FIGURES["calculus-of-variations-euler-lagrange-equations-direct-method-noether-theorem-second-variation-and-minimal-surfaces"] = [
    { section: "Key ideas", caption: "The cycloid is the fastest descent between two points.", svg: brach },
    { section: "Worked examples", caption: "A soap film between two rings exists only when the rings are close enough.", svg: catenoid },
  ];
})();
