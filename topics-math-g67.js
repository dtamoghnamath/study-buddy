// Built-in topics (Mathematics, graduate, Dynamical systems and ergodic theory, part 2): hyperbolic systems.
(() => {
  const { text, line, arrow, circle, rect, path, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "hyperbolic-dynamical-systems-hartman-grobman-stable-manifolds-anosov-maps-smale-horseshoe-and-shadowing",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Hyperbolic Dynamical Systems: Hartman-Grobman, Stable Manifolds, Anosov Maps, the Smale Horseshoe and Shadowing",
      keywords: ["hyperbolic dynamical systems", "hartman grobman theorem", "stable and unstable manifold theorem", "anosov diffeomorphism and arnold cat map", "smale horseshoe and symbolic dynamics", "shadowing lemma and pseudo orbits", "structural stability and axiom a", "homoclinic tangle and transverse homoclinic point", "hyperbolic toral automorphism and periodic points count", "anosov closing lemma", "spectral decomposition of axiom a systems", "henon map saddle fixed points", "anosov flow and geodesic flow", "partially hyperbolic systems and dominated splitting"],
      intro: [
        "A fixed point $p$ of a smooth map $f$ is **hyperbolic** if the derivative $Df(p)$ has no eigenvalue of modulus $1$: directions split into a **stable** subspace $E^s$ (contracted) and an **unstable** subspace $E^u$ (expanded). A whole invariant set $\\Lambda$ is hyperbolic if the tangent bundle splits $T_\\Lambda M=E^s\\oplus E^u$ invariantly with uniform contraction on $E^s$ and uniform expansion on $E^u$. Hyperbolicity is the mechanism behind chaos: expansion gives sensitive dependence, contraction keeps the system bounded, and the interplay produces stretching and folding.",
        "The theory has a clean local part and a global part. **Hartman-Grobman**: near a hyperbolic fixed point $f$ is topologically conjugate to its linearization, and the **stable manifold theorem** gives smooth curved invariant manifolds $W^s(p)$ and $W^u(p)$ tangent to $E^s,E^u$. Globally the main examples are **Anosov diffeomorphisms** (hyperbolic on the whole manifold, such as Arnold's cat map on the torus) and **Smale's horseshoe** (a hyperbolic Cantor set conjugate to the full shift), and the main theorems are **structural stability** (small perturbations are conjugate) and the **shadowing lemma** (approximate orbits follow true orbits).",
        "This guide works through each of these with concrete maps: the saddle $(x,y)\\mapsto(x/2,2y+x^2)$ with stable manifold $y=-\\frac47x^2$, the Henon saddles, the cat map with eigenvalues $2.618$ and $0.382$ and $L_{2n}-2$ periodic points, the horseshoe with $2^n$ periodic points and dimension $1.262$, and proofs of the shadowing estimate.",
      ],
      key: [
        "**Hyperbolic fixed point.** $f(p)=p$ with $\\operatorname{spec}Df(p)\\cap\\{|z|=1\\}=\\emptyset$. Example: $f(x,y)=(\\frac x2,\\,2y+x^2)$ has $Df(0)=\\operatorname{diag}(\\frac12,2)$, a **saddle**. The Henon map $(x,y)\\mapsto(1-1.4x^2+y,\\,0.3x)$ has two fixed points $(0.6314,0.1894)$ with eigenvalues $0.156,-1.924$ and $(-1.1314,-0.3394)$ with eigenvalues $3.260,-0.092$: both saddles (determinant $-0.3$ in each case, the area contraction factor $0.3$).",
        "**Hartman-Grobman.** If $p$ is a hyperbolic fixed point of a $C^1$ diffeomorphism, there is a homeomorphism $h$ from a neighborhood of $p$ to a neighborhood of $0$ with $h\\circ f=Df(p)\\circ h$. The conjugacy is generally only Holder, not smooth. One-dimensional example: $f(x)=2x+x^2$ is conjugated to $u\\mapsto2u$ by $h(x)=\\ln(1+x)$ since $1+f(x)=(1+x)^2$.",
        "**Stable manifold theorem.** The sets $W^s(p)=\\{x:f^n(x)\\to p\\}$ and $W^u(p)$ are injectively immersed $C^k$ manifolds tangent to $E^s$ and $E^u$ at $p$. For $f(x,y)=(\\frac x2,2y+x^2)$: $W^u$ is the $y$-axis and $W^s$ is the parabola $y=-\\frac47x^2$ (check: points $(x,-\\frac47x^2)$ go to $(\\frac x2,-\\frac87x^2+x^2)=(\\frac x2,-\\frac17x^2)=(\\frac x2,-\\frac47(\\frac x2)^2)$ ✓).",
        "**Arnold's cat map.** $A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$ acting on the torus $\\mathbb T^2=\\mathbb R^2/\\mathbb Z^2$ has $\\det A=1$ and eigenvalues $\\lambda=\\frac{3+\\sqrt5}2=2.618$ and $\\lambda^{-1}=0.382$ with eigenlines of slopes $\\frac{\\sqrt5-1}2=0.618$ (unstable) and $-\\frac{1+\\sqrt5}2=-1.618$ (stable). It is an **Anosov diffeomorphism**: hyperbolic everywhere, area preserving, with Lyapunov exponents $\\pm\\ln\\lambda=\\pm0.9624$.",
        "**Periodic points of the cat map.** The number of fixed points of $A^n$ on the torus is $|\\det(A^n-I)|=|\\operatorname{tr}A^n-2|=L_{2n}-2$ where $L_k$ are the Lucas numbers: $1,5,16,45,121,320,841$ for $n=1,\\dots,7$. Rational points $(\\frac pq,\\frac rq)$ are periodic, so periodic points are dense; on the $N\\times N$ grid the period is $3,10,30,150,25$ for $N=2,5,10,50,101$ (the pixel-image recurrence in Arnold's picture of a cat).",
        "**Smale horseshoe.** Stretch a square vertically by a factor $\\mu>2$, squeeze horizontally by $\\nu<\\frac12$ and bend into a horseshoe so that it crosses the square twice. The set $\\Lambda=\\bigcap_{n\\in\\mathbb Z}f^n(S)$ is a Cantor set, hyperbolic, and $f|_\\Lambda$ is conjugate to the **full shift on two symbols**: $f^n$ has exactly $2^n$ fixed points in $\\Lambda$, periodic orbits are dense, and the topological entropy is $\\ln2$. With contraction $\\frac13$ and expansion $3$ the Hausdorff dimension is $2\\cdot\\frac{\\ln2}{\\ln3}=1.262$.",
        "**Homoclinic points and the horseshoe.** If $W^u(p)$ and $W^s(p)$ of a saddle intersect **transversally** at a point $q\\ne p$, then near $q$ some iterate of $f$ contains a horseshoe (Smale-Birkhoff homoclinic theorem): a transverse homoclinic point forces chaos, infinitely many periodic orbits, and positive entropy. This is the mechanism behind Poincare's homoclinic tangle in the three-body problem.",
        "**Shadowing.** A sequence $(x_n)$ is a **$\\delta$-pseudo-orbit** if $d(f(x_n),x_{n+1})<\\delta$. On a hyperbolic set there are $\\varepsilon=C\\delta$ and a true orbit within $\\varepsilon$ of the pseudo-orbit at every step. For a linear hyperbolic map with expansion $\\lambda=2.618$ and contraction $\\lambda^{-1}=0.382$, a $\\delta$-pseudo-orbit is shadowed to within $\\frac\\delta{1-\\lambda^{-1}}=1.618\\delta$ in the stable coordinate and $\\frac\\delta{\\lambda-1}=0.618\\delta$ in the unstable one. Computer orbits are pseudo-orbits, so shadowing makes numerical simulation meaningful.",
        "**Structural stability and Axiom A.** A system is structurally stable if every $C^1$-small perturbation is topologically conjugate to it. **Anosov**: Anosov diffeomorphisms are structurally stable. **Smale's Axiom A**: the nonwandering set is hyperbolic with dense periodic points; the nonwandering set then splits into finitely many basic sets (spectral decomposition), and Axiom A plus strong transversality is equivalent to structural stability (Robbin, Robinson, Mane).",
      ],
      theory: [
        "**Hartman-Grobman by contraction mapping.** Write $f=L+g$ near $0$ with $L=Df(0)$ hyperbolic and $g$ small with small Lipschitz constant (after a cutoff). Seek $h=\\mathrm{id}+\\eta$ with $h\\circ f=L\\circ h$, i.e. $\\eta\\circ f-L\\eta=-g$. Splitting $\\eta=(\\eta^s,\\eta^u)$ along $E^s\\oplus E^u$, the stable component solves $\\eta^s=(L_s\\eta^s-g^s)\\circ f^{-1}$ (a contraction because $\\lVert L_s\\rVert<1$) and the unstable component solves $\\eta^u=L_u^{-1}(\\eta^u\\circ f+g^u)$ (a contraction because $\\lVert L_u^{-1}\\rVert<1$), both on the space of bounded continuous functions. The solution exists and is a homeomorphism. $h$ is not differentiable in general: its regularity is limited by non-resonance conditions (Sternberg).",
        "**Stable manifold theorem by graph transform.** Represent a candidate unstable manifold as a graph $y=\\phi(x)$ over $E^u$ with small Lipschitz constant. Applying $f$ to the graph and re-expressing it as a graph defines the **graph transform**, which is a contraction in the Lipschitz-graph metric because expansion in $E^u$ dominates. Its fixed point is the local unstable manifold; applying the same argument to $f^{-1}$ gives the stable manifold. Smoothness follows by a fiber contraction argument. For the example above the relation $g(x/2)=2g(x)+x^2$ yields $g(x)=-\\frac47x^2$ directly.",
        "**Hyperbolic toral automorphisms.** A matrix $A\\in GL(n,\\mathbb Z)$ induces a map of $\\mathbb T^n$, and it is Anosov iff $A$ has no eigenvalue on the unit circle. Its periodic points are exactly the rational points, $\\#\\mathrm{Fix}(A^k)=|\\det(A^k-I)|=\\prod_i|\\lambda_i^k-1|$, so $\\frac1k\\ln\\#\\mathrm{Fix}(A^k)\\to\\sum_{|\\lambda_i|>1}\\ln|\\lambda_i|$ which is the topological entropy and the Lyapunov-exponent sum. For the cat map this is $\\ln\\frac{3+\\sqrt5}2=2\\ln\\frac{1+\\sqrt5}2$. Every Anosov diffeomorphism of a torus is conjugate to a hyperbolic toral automorphism (Franks, Manning).",
        "**Symbolic dynamics of the horseshoe.** Label the two vertical strips $V_0,V_1$ where $f$ maps the horizontal strips $H_0,H_1$. A point of $\\Lambda$ has an itinerary $\\dots s_{-1}s_0s_1\\dots$ with $f^n(x)\\in H_{s_n}$. Hyperbolicity makes the itinerary map a homeomorphism $\\Lambda\\to\\{0,1\\}^{\\mathbb Z}$ intertwining $f$ with the shift: the $n$-cylinder sets are rectangles of width $\\nu^n$ and height $\\mu^{-n}$, shrinking to points. Any property of the shift (periodic points, transitivity, entropy) transfers.",
        "**The shadowing lemma.** Let $\\Lambda$ be a hyperbolic set. For every $\\varepsilon>0$ there is $\\delta>0$ such that each $\\delta$-pseudo-orbit in a neighborhood of $\\Lambda$ is $\\varepsilon$-shadowed by an orbit. For $\\Lambda$ with a local product structure the shadowing orbit is unique (expansivity). The proof solves $x_{n+1}=f(x_n)$ with $x_n=\\exp_{y_n}(v_n)$ as a fixed point equation for the sequence of corrections $(v_n)$ in $\\ell^\\infty$, using the invertibility of the operator $v_n\\mapsto v_{n+1}-Df\\,v_n$ guaranteed by hyperbolicity.",
        "**Structural stability of Anosov maps.** Let $f$ be Anosov and $g$ $C^1$-close. Look for $h=\\mathrm{id}+u$ with $h\\circ f=g\\circ h$, a fixed point problem $u=\\ldots$ solved in the space of continuous vector fields by splitting $u$ into stable and unstable parts (the same operator as in Hartman-Grobman, now with uniform hyperbolicity). The solution $h$ is unique near the identity and is a homeomorphism (using expansiveness). Hence $f,g$ have the same number of periodic points of each period and the same entropy.",
      ],
      proofs: [
        "**Stable manifold of the example saddle.** $f(x,y)=(\\frac x2,2y+x^2)$. The $y$-axis $\\{x=0\\}$ is invariant with $y\\mapsto2y$ (unstable). For the stable curve $y=g(x)$ invariance requires $g(\\frac x2)=2g(x)+x^2$. Trying $g=cx^2$: $\\frac c4x^2=2cx^2+x^2$, so $c(\\frac14-2)=1$ and $c=-\\frac47$ ✓. Points on it converge to $0$ ($x\\to\\frac x2$) while all points off the parabola with $x\\ne0$ eventually escape in $y$. The tangent at $0$ is the $x$-axis, the stable direction of $Df(0)$ ✓.",
        "**Hartman-Grobman in one dimension.** $f(x)=2x+x^2$ has $f(0)=0$, $f'(0)=2$. Set $h(x)=\\ln(1+x)$, a homeomorphism from $(-1,\\infty)$ to $\\mathbb R$. Then $h(f(x))=\\ln(1+2x+x^2)=2\\ln(1+x)=2h(x)$ ✓, so $f$ is conjugate to the linear map $u\\mapsto2u$ globally on this interval. In general $h$ is built as $h=\\lim L^{-n}\\circ f^n$ near an expanding fixed point (the Koenigs linearization): the limit exists because $L^{-n}f^n(x)-L^{-n-1}f^{n+1}(x)=O(|f^n(x)|^2/2^n)$ is summable.",
        "**Fixed points of the cat map.** A point $x\\in\\mathbb T^2$ is fixed by $A^n$ iff $(A^n-I)x\\in\\mathbb Z^2$, so the fixed points form the group $(A^n-I)^{-1}\\mathbb Z^2/\\mathbb Z^2$ of order $|\\det(A^n-I)|$. With $\\det A^n=1$: $\\det(A^n-I)=\\operatorname{tr}(A^n)-2$ up to sign, and $\\operatorname{tr}A^n=\\lambda^n+\\lambda^{-n}=\\varphi^{2n}+\\varphi^{-2n}=L_{2n}$. Values: $L_2=3$, $L_4=7$, $L_6=18$, $L_8=47$, so $1,5,16,45$ ✓ (direct matrix powers give traces $3,7,18,47$). Growth: $\\frac1{10}\\ln(L_{20}-2)=\\frac1{10}\\ln15125=0.9624=\\ln\\lambda$ ✓.",
        "**Horseshoe: $2^n$ fixed points.** The itinerary conjugacy sends $\\Lambda\\to\\{0,1\\}^{\\mathbb Z}$ and $f^n(x)=x$ iff the itinerary is $n$-periodic, and there are $2^n$ such sequences (choose $s_0,\\dots,s_{n-1}$ freely). For $n=1$ the two points are one in each strip, $n=2$: $4$ points (the 2 fixed points and one 2-cycle), $n=3$: $8=2+6$ (two fixed points and two 3-cycles). Dimension: $\\Lambda=C\\times C$ with $C$ the Cantor set of the construction with ratio $\\frac13$ and $2$ pieces, $\\dim_HC=\\frac{\\ln2}{\\ln3}=0.6309$, so $\\dim\\Lambda=1.2619$. Entropy $=\\lim\\frac1n\\ln2^n=\\ln2$.",
        "**Linear shadowing estimate.** Let $A$ be hyperbolic, $x_{n+1}=Ax_n+\\xi_n$, $|\\xi_n|<\\delta$ (in an adapted norm on each eigendirection). Look for a true orbit $y_n=x_n+v_n$: $y_{n+1}=Ay_n$ means $v_{n+1}=Av_n-\\xi_n$, solved per component. Stable component: $v^s_{n+1}=\\mu v^s_n-\\xi^s_n$ with $\\mu=\\lambda^{-1}<1$ has the bounded solution $v^s_n=-\\sum_{k\\ge0}\\mu^{k}\\xi^s_{n-1-k}$ with $|v^s|\\le\\frac\\delta{1-\\mu}$. Unstable component, solved backward from $v^u_n=\\lambda^{-1}(v^u_{n+1}+\\xi^u_n)$: $v^u_n=\\sum_{k\\ge0}\\lambda^{-k-1}\\xi^u_{n+k}$ with $|v^u|\\le\\frac{\\delta}{\\lambda-1}$. Numbers for the cat map: $\\frac1{1-0.382}=1.618$ and $\\frac1{2.618-1}=0.618$ ✓. The shadowing orbit is unique among bounded corrections because the homogeneous equation has no bounded solution other than $0$ (no eigenvalue of modulus $1$).",
        "**Transverse homoclinic points give horseshoes (idea).** Let $q\\in W^s(p)\\pitchfork W^u(p)$. A small rectangle $R$ around $p$ is stretched along $W^u$ by $f^N$ until it passes through a neighborhood of $q$ and then, by the lambda lemma (inclination lemma), $f^{N+M}(R)$ is a thin strip along $W^u$ that crosses $R$ again along the stable direction. The map $f^{N+M}$ then has two strips mapped across $R$ with the horseshoe geometry, giving a hyperbolic invariant Cantor set conjugate to the shift on two symbols: infinitely many periodic points and entropy $\\ge\\frac{\\ln2}{N+M}>0$ ✓.",
      ],
      example: [
        "**Computer simulation of chaotic systems.** A numerical orbit of the Henon map or of the Lorenz equations is a pseudo-orbit (each step has rounding error $\\approx10^{-16}$). Shadowing says that for a hyperbolic system the computed trajectory stays within about $C\\cdot10^{-16}$ of a true trajectory (with a slightly different initial condition), which is why statistics of computed orbits are trustworthy even though individual orbits are not; for nonhyperbolic systems this guarantee is lost.",
        "**Image scrambling and the cat map.** Applying $A$ to the pixel grid of an $N\\times N$ image scrambles it into noise and, since the map is a bijection of the grid, restores it after exactly $\\Pi(N)$ steps ($\\Pi(101)=25$, $\\Pi(50)=150$, $\\Pi(2)=3$): a visible demonstration of mixing, periodic points and the cat map's structure. Cat-map-like permutations have been used in lightweight image watermarking.",
        "**Celestial mechanics and molecular dynamics.** Poincare discovered transverse homoclinic points in the restricted three-body problem; the horseshoe explains why orbits near separatrices are unpredictable, and in chemistry the same structure governs chaotic scattering (a particle bounced between hills has an infinite set of trapped orbits indexed by symbolic sequences).",
      ],
      mistakes: [
        "Using Hartman-Grobman for a non-hyperbolic point (eigenvalue of modulus $1$): the linearization then does not determine the dynamics (e.g. $\\dot x=x^3$ versus $\\dot x=-x^3$ share the linearization $0$).",
        "Expecting the Hartman-Grobman conjugacy to preserve smooth geometry (angles, rates): it is only a homeomorphism; eigenvalues are preserved by smooth conjugacy but not by topological conjugacy.",
        "Drawing $W^s$ and $W^u$ as straight lines: they are curved and tangent to the eigendirections only at the fixed point; globally they can wind densely (e.g. for the cat map they are dense lines of irrational slope).",
        "Equating \"chaotic\" with \"hyperbolic\": the Lorenz and Henon attractors are chaotic but not uniformly hyperbolic; hyperbolicity is a strong, structurally stable special case.",
        "Counting periodic orbits and periodic points as the same thing: $2^n$ is the number of points with $f^n(x)=x$, including lower-period points; the number of distinct orbits of exact period $n$ is smaller by a factor of about $n$.",
      ],
      formulas: [
        "hyperbolic: $\\operatorname{spec}Df(p)\\cap\\{|z|=1\\}=\\emptyset$; Hartman-Grobman $h\\circ f=Df(p)\\circ h$; $f(x)=2x+x^2$ conjugated by $h=\\ln(1+x)$",
        "cat map $A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$: $\\lambda=\\frac{3+\\sqrt5}2$; $\\#\\mathrm{Fix}(A^n)=|\\operatorname{tr}A^n-2|=L_{2n}-2$; entropy $\\ln\\lambda=0.9624$",
        "saddle $(x,y)\\mapsto(\\frac x2,2y+x^2)$: $W^s:\\ y=-\\frac47x^2$, $W^u:\\ x=0$; Henon fixed points $(0.6314,0.1894)$, $(-1.1314,-0.3394)$",
        "horseshoe: $\\#\\mathrm{Fix}(f^n|_\\Lambda)=2^n$, $h_{top}=\\ln2$, $\\dim\\Lambda=2\\frac{\\ln2}{\\ln3}$ for ratio $\\frac13$; shadowing constants $\\frac1{1-\\lambda^{-1}}$ and $\\frac1{\\lambda-1}$",
      ],
      deep: {
        intro: [
          "**SRB measures, Pesin theory and non-uniform hyperbolicity.** Uniform hyperbolicity is too rigid for most chaotic systems. **Pesin theory** works with **non-uniformly hyperbolic** systems: by Oseledets' theorem almost every point has Lyapunov exponents and a splitting, and Pesin proved stable and unstable manifolds exist for almost every point with nonzero exponents, with the entropy formula $h_\\mu(f)=\\int\\sum_{\\lambda_i>0}\\lambda_i\\,d\\mu$ for measures absolutely continuous along unstable manifolds (Pesin, Ledrappier-Young). Sinai, Ruelle and Bowen constructed **SRB measures** for Axiom A attractors: invariant measures with conditionals on unstable manifolds absolutely continuous, which describe the statistics of Lebesgue-almost every initial condition even though the attractor has measure zero.",
          "**Beyond uniform hyperbolicity.** Henon-like maps are nonuniformly hyperbolic: Benedicks and Carleson proved that for a positive-measure set of parameters near $a=2$, $b\\to0$ the Henon map has a strange attractor with an SRB measure; Tucker (2002) proved by interval arithmetic that the Lorenz attractor is a robust, singular-hyperbolic attractor. **Partially hyperbolic** systems (center direction with intermediate growth, e.g. the time-one map of an Anosov flow, or the product of the cat map with a rotation) satisfy stable ergodicity results (Pugh-Shub); the question of which manifolds support Anosov diffeomorphisms (known examples all conjugate to infranil automorphisms) is a central open problem.",
        ],
        key: [
          "**SRB measure.** Describes Lebesgue-typical statistics on a hyperbolic or non-uniformly hyperbolic attractor.",
          "**Pesin entropy formula.** $h_\\mu=\\int\\sum\\lambda_i^+d\\mu$ for measures smooth along unstable manifolds.",
          "**Lorenz and Henon.** Chaotic attractors that are not uniformly hyperbolic (Tucker; Benedicks-Carleson).",
        ],
        example: [
          "**Cat map exponents.** The Lyapunov exponents of the cat map are $\\pm\\ln2.618=\\pm0.9624$ for every point, so Pesin's formula gives $h_{Leb}=0.9624$, equal to $\\ln\\lambda$ (and the topological entropy), and Lebesgue measure is the unique SRB (and maximal-entropy) measure.",
          "**Geodesic flow of a hyperbolic surface.** On a compact surface of constant curvature $-1$ the geodesic flow on the unit tangent bundle is an Anosov flow with expansion rate $e^{t}$; Hopf's argument gives ergodicity of Liouville measure (Anosov generalized to variable negative curvature), and the number of closed geodesics of length $\\le L$ is $\\sim\\frac{e^L}L$ (Margulis, Huber), the dynamical prime number theorem.",
          "**Lorenz system.** For $\\sigma=10$, $\\rho=28$, $\\beta=\\frac83$ the largest Lyapunov exponent is about $0.906$ (error doubling every $0.77$ time units) and the attractor has dimension $\\approx2.06$; the origin loses stability at $\\rho=1$ and the symmetric fixed points at the Hopf value $\\rho=\\frac{\\sigma(\\sigma+\\beta+3)}{\\sigma-\\beta-1}=24.74$.",
        ],
        mistakes: [
          "Assuming SRB measures are absolutely continuous on the attractor: they are smooth only along unstable directions (the attractor has Lebesgue measure zero).",
          "Believing numerics prove the existence of a hyperbolic attractor: shadowing needs uniform hyperbolicity, which the Lorenz and Henon attractors lack; rigorous results need computer-assisted proofs.",
          "Thinking Anosov maps exist on every manifold: they are known only on infranilmanifolds (tori, nilmanifolds and quotients), and it is conjectured that these are the only ones.",
        ],
        formulas: [
          "Pesin: $h_\\mu(f)=\\int\\sum_{\\lambda_i>0}\\lambda_i\\,d\\mu$ (SRB measures); Oseledets splitting $T_xM=\\oplus E_i(x)$",
          "Lorenz: $\\lambda_1\\approx0.906$, $\\dim\\approx2.06$, Hopf value $\\rho_H=\\frac{\\sigma(\\sigma+\\beta+3)}{\\sigma-\\beta-1}\\approx24.74$",
          "closed geodesics: $\\#\\{\\ell\\le L\\}\\sim\\frac{e^L}L$ on a hyperbolic surface",
        ],
      },
      quiz: [
        mc("Basics", "A fixed point is hyperbolic if $Df(p)$ has", "no eigenvalue of modulus $1$", ["determinant $1$", "all eigenvalues real", "an eigenvalue $0$"], "Stable and unstable splitting."),
        mc("Basics", "The stable manifold of $p$ consists of points whose orbits", "converge to $p$", ["leave a neighborhood of $p$", "are periodic", "are dense"], "$W^s(p)=\\{x:f^n(x)\\to p\\}$."),
        mc("Key ideas", "Hartman-Grobman says near a hyperbolic fixed point $f$ is", "topologically conjugate to its linearization", ["smoothly conjugate", "equal to its linearization", "a contraction"], "The conjugacy is only a homeomorphism."),
        mc("Key ideas", "The cat map's eigenvalues are", "$\\frac{3\\pm\\sqrt5}2$", ["$\\pm1$", "$2$ and $1$", "$e^{\\pm i}$"], "Trace $3$, determinant $1$."),
        mc("Worked examples", "The number of fixed points of $A^2$ for the cat map is", "$5$", ["$2$", "$4$", "$9$"], "$\\operatorname{tr}A^2-2=7-2$."),
        mc("Worked examples", "$f(x)=2x+x^2$ is conjugated to $u\\mapsto2u$ by", "$h(x)=\\ln(1+x)$", ["$h(x)=x^2$", "$h(x)=e^x$", "$h(x)=\\sin x$"], "$1+f(x)=(1+x)^2$."),
        mc("Worked examples", "The Smale horseshoe has this many fixed points of $f^n$ on $\\Lambda$", "$2^n$", ["$n$", "$2n$", "$n^2$"], "Full shift on two symbols."),
        mc("Theory and proofs", "A $\\delta$-pseudo-orbit is", "a sequence with $d(f(x_n),x_{n+1})<\\delta$", ["a true orbit", "a periodic orbit", "a random orbit"], "Rounding errors make one."),
        mc("Theory and proofs", "The shadowing lemma holds on", "hyperbolic sets", ["every compact set", "only on tori", "only for linear maps"], "Uses the splitting."),
        mc("Theory and proofs", "A transverse homoclinic point of a saddle implies", "a horseshoe, hence chaos and positive entropy", ["the saddle is stable", "no periodic points", "an invariant torus"], "Smale-Birkhoff theorem."),
        mc("Common mistakes", "Hartman-Grobman applies to a fixed point with an eigenvalue of modulus $1$", "false: the point must be hyperbolic", ["true", "true in dimension one", "true if the eigenvalue is real"], "The linearization $0$ is the same for $\\pm x^3$.", true),
        mc("Common mistakes", "Every chaotic attractor is uniformly hyperbolic", "false: Lorenz and Henon attractors are not", ["true", "true in the plane", "true for flows"], "Hyperbolic is a special case."),
        mc("Common mistakes", "$W^s$ of a saddle is always a straight line", "false: it is a curved manifold tangent to $E^s$", ["true", "true for linear maps only", "true if area preserving"], "E.g. $y=-\\frac47x^2$."),
        mc("Quick reference", "The topological entropy of the cat map is", "$\\ln\\frac{3+\\sqrt5}2\\approx0.962$", ["$\\ln2$", "$0$", "$\\ln3$"], "Log of the expanding eigenvalue."),
        mc("Quick reference", "Hausdorff dimension of a horseshoe with ratio $\\frac13$ is about", "$1.262$", ["$0.631$", "$2$", "$1.5$"], "$2\\frac{\\ln2}{\\ln3}$."),
      ],
    },
  );

  // ---- Figures: stable and unstable manifolds of a saddle; the cat map stretching the unit square along its eigendirections. ----
  const saddle = (() => {
    const ox = 150; const oy = 98; const sx = 66; const sy = 48;
    let inner = text(240, 14, "Saddle (x,y) -> (x/2, 2y + x^2): W^s is the parabola y = -4x^2/7, W^u is the y-axis", label("fg-ta", "middle", 11));
    inner += line(ox - 125, oy, ox + 125, oy, "fg-axis") + line(ox, oy + 72, ox, oy - 72, "fg-axis");
    let d = "";
    for (let k = -15; k <= 15; k += 1) { const x = k * 0.1; const y = -4 / 7 * x * x; d += (k === -15 ? "M" : "L") + (ox + x * sx).toFixed(1) + " " + (oy - y * sy).toFixed(1) + " "; }
    inner += path(d, "fg-a");
    inner += line(ox, oy + 68, ox, oy - 68, "fg-b");
    inner += arrow(ox - 92, oy + 54, ox - 52, oy + 18, "fg-a") + arrow(ox + 92, oy + 54, ox + 52, oy + 18, "fg-a");
    inner += arrow(ox + 14, oy - 22, ox + 14, oy - 52, "fg-b") + arrow(ox + 14, oy + 22, ox + 14, oy + 52, "fg-b");
    inner += circle(ox, oy, 4, "fg-fill-c");
    inner += text(ox + 112, oy + 20, "W^s", label("fg-ta", "start", 11)) + text(ox + 20, oy - 56, "W^u", label("fg-tb", "start", 11));
    inner += text(330, 60, "origin: 1/2 and 2", label("fg-tc", "start", 11));
    inner += text(330, 82, "W^s contracts, W^u expands", label("fg-tm", "start", 10));
    inner += text(330, 102, "curved, not straight", label("fg-tm", "start", 10));
    inner += text(330, 130, "Henon saddles: 0.156/-1.924,", label("fg-tm", "start", 10)) + text(330, 144, "3.260/-0.092", label("fg-tm", "start", 10));
    return FG.svg(inner, "A saddle point at the origin with a blue curved parabola opening downward as the stable manifold with arrows pointing toward the origin and an orange vertical line as the unstable manifold with arrows pointing away", { w: 480, h: 176 });
  })();
  const cat = (() => {
    const ox = 90; const oy = 146; const s = 38;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "Cat map A = [[2,1],[1,1]]: the unit square is stretched into a parallelogram", label("fg-ta", "middle", 11));
    inner += line(ox - 10, oy, ox + 3.2 * s, oy, "fg-axis") + line(ox, oy + 6, ox, oy - 3.4 * s, "fg-axis");
    inner += poly([P(0, 0), P(2, 1), P(3, 2), P(1, 1)], "fg-fill-b") + poly([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], "fg-fill-a");
    inner += arrow(...P(0, 0), ...P(3.2, 1.98), "fg-b") + arrow(...P(0, 0), ...P(-0.62, 1), "fg-c");
    inner += text(P(3.15, 2.1)[0] - 6, P(3.15, 2.1)[1] - 4, "unstable", label("fg-tb", "end", 10)) + text(P(-0.62, 1)[0] - 4, P(-0.62, 1)[1] - 2, "stable", label("fg-tc", "end", 10));
    inner += text(P(0.5, 0.5)[0], P(0.5, 0.5)[1] + 4, "square", label("fg-tm", "middle", 10));
    inner += text(300, 50, "eigenvalues 2.618, 0.382", label("fg-tm", "start", 10)) + text(300, 64, "area preserved (det = 1)", label("fg-tm", "start", 10));
    inner += text(300, 88, "fixed points of A^n:", label("fg-tm", "start", 11));
    inner += text(300, 104, "1, 5, 16, 45, 121", label("fg-ta", "start", 11));
    inner += text(300, 126, "entropy ln 2.618 = 0.962", label("fg-tb", "start", 11));
    inner += text(300, 146, "(n = 1..5, on the torus)", label("fg-tm", "start", 10));
    return FG.svg(inner, "The unit square in blue and its image under the cat map as a larger orange parallelogram with vertices at zero zero, two one, three two and one one, with an orange arrow along the stretching direction and a green arrow along the contracting direction", { w: 480, h: 176 });
  })();
  FIGURES["hyperbolic-dynamical-systems-hartman-grobman-stable-manifolds-anosov-maps-smale-horseshoe-and-shadowing"] = [
    { section: "Key ideas", caption: "A saddle: the stable manifold is curved and tangent to the contracting eigendirection.", svg: saddle },
    { section: "Worked examples", caption: "The cat map stretches the unit square along the unstable direction and keeps its area.", svg: cat },
  ];
})();
