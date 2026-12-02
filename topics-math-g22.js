// Built-in topics (Mathematics, graduate, Complex analysis (graduate), part 2): Riemann surfaces;
// several complex variables.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "riemann-surfaces-branched-covers-riemann-hurwitz-genus-algebraic-curves-and-the-uniformization-theorem",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Riemann Surfaces: Branched Covers, Riemann-Hurwitz, Genus, Algebraic Curves and the Uniformization Theorem",
      keywords: ["riemann surface as a one dimensional complex manifold", "square root and logarithm as multivalued functions and their riemann surfaces", "riemann hurwitz formula for a branched covering", "genus of a hyperelliptic curve y squared equals a polynomial", "uniformization theorem sphere plane and disc", "complex torus c mod lattice and elliptic curves", "genus of a smooth plane curve d minus 1 times d minus 2 over 2", "holomorphic maps between compact riemann surfaces have a degree", "hurwitz bound on automorphisms of a curve", "riemann roch theorem and meromorphic functions on a surface", "branch points ramification index and local normal form", "klein quartic with 168 automorphisms"],
      intro: [
        "A **Riemann surface** is a connected one-dimensional complex manifold: a surface covered by charts to open subsets of $\\mathbb C$ whose transition maps are holomorphic. It is the natural domain of a multivalued analytic function: $\\sqrt z$ and $\\log z$ become single-valued on suitable covering surfaces, and an algebraic equation $P(x,y)=0$ defines a Riemann surface on which $x$ and $y$ are holomorphic or meromorphic. Riemann surfaces unify complex analysis, algebraic geometry (algebraic curves), topology (surfaces) and number theory (modular curves).",
        "Compact Riemann surfaces are classified topologically by their **genus** $g$ (number of handles), and complex-analytically by moduli: genus $0$ has a single structure (the Riemann sphere), genus $1$ a $1$-parameter family (**tori** $\\mathbb C/\\Lambda$, elliptic curves) and genus $g\\ge2$ a $(3g-3)$-dimensional family. The **Riemann-Hurwitz formula** computes the genus of a branched cover, and the **uniformization theorem** says every Riemann surface is a quotient of the sphere, the plane or the disc: the three geometries (spherical, flat, hyperbolic) correspond to $\\chi>0$, $=0$, $<0$.",
        "This guide defines Riemann surfaces and constructs examples (the sphere, tori, multivalued functions), explains holomorphic maps, ramification and Riemann-Hurwitz, computes genera of hyperelliptic and plane curves, and states the uniformization theorem and its consequences.",
      ],
      key: [
        "**Definition.** A Riemann surface $X$ is a connected Hausdorff space with an atlas of charts $\\varphi_i:U_i\\to\\mathbb C$ with holomorphic transitions. Examples: any domain in $\\mathbb C$; the **Riemann sphere** $\\hat{\\mathbb C}=\\mathbb C\\cup\\{\\infty\\}$ (charts $z$ and $1/z$); a **complex torus** $\\mathbb C/\\Lambda$ with $\\Lambda=\\mathbb Z+\\tau\\mathbb Z$ ($\\operatorname{Im}\\tau>0$); a smooth algebraic curve $\\{P(x,y)=0\\}$ (with its points at infinity). Compact Riemann surfaces are orientable surfaces of genus $g$.",
        "**Multivalued functions.** $w=\\sqrt z$ is the double cover $w\\mapsto w^2=z$ of the $z$-sphere, branched at $0$ and $\\infty$: a point circling $0$ once switches sheets. The surface of $w^2=z$ is a sphere. $w=\\log z$ lives on an infinite-sheeted cover of $\\mathbb C^*$ (the universal cover, $\\mathbb C$ with $z=e^w$). Algebraic functions are defined on branched covers of the sphere.",
        "**Holomorphic maps and local normal form.** A nonconstant holomorphic $f:X\\to Y$ between Riemann surfaces is **open**, and near each point $p$ looks like $z\\mapsto z^{e}$ in suitable coordinates for an integer $e=e_p\\ge1$ (the **ramification index**). Points with $e_p>1$ are **ramification points** and their images **branch points**. For compact $X,Y$ the map has a well-defined **degree** $d=\\sum_{p\\in f^{-1}(q)}e_p$ for every $q$.",
        "**Riemann-Hurwitz.** For a degree-$d$ holomorphic map $f:X\\to Y$ of compact Riemann surfaces of genera $g_X,g_Y$: $2g_X-2=d(2g_Y-2)+\\sum_{p\\in X}(e_p-1)$. It follows from $\\chi(X)=d\\chi(Y)-\\sum(e_p-1)$ (triangulate $Y$ so branch points are vertices and lift).",
        "**Hyperelliptic curves.** $y^2=f(x)$ with $f$ a squarefree polynomial of degree $2g+1$ or $2g+2$: projection to $x$ is a $2:1$ cover of the sphere branched at the roots of $f$ (and at $\\infty$ if the degree is odd), i.e. at $2g+2$ points, each with $e=2$. Riemann-Hurwitz with $g_Y=0$, $d=2$: $2g_X-2=-4+(2g+2)$, so $g_X=g$. Examples: $y^2=x^3-x$ (roots $0,\\pm1$ and $\\infty$: $4$ branch points) has genus $1$ (an elliptic curve); $y^2=$ quintic has $6$ branch points and genus $2$.",
        "**Plane curves and the genus formula.** A smooth plane curve of degree $d$ has genus $\\dfrac{(d-1)(d-2)}2$: lines $0$, conics $0$, cubics $1$ (elliptic curves), quartics $3$, quintics $6$, sextics $10$. The Fermat quartic $x^4+y^4=1$ has genus $3$ and the Klein quartic $x^3y+y^3z+z^3x=0$ has genus $3$ with $168$ automorphisms.",
        "**Compact Riemann surfaces of genus $g$.** Topologically a sphere with $g$ handles, $\\chi=2-2g$, $H_1=\\mathbb Z^{2g}$. Complex structures: genus $0$ unique ($\\hat{\\mathbb C}$); genus $1$: $\\mathbb C/\\Lambda$, isomorphic iff lattices are homothetic, parametrized by $\\tau\\in\\mathbb H/SL_2(\\mathbb Z)$ (the $j$-invariant); genus $g\\ge2$: the moduli space $\\mathcal M_g$ has complex dimension $3g-3$ (e.g. $3$ for $g=2$). **Hurwitz bound:** $|\\operatorname{Aut}X|\\le84(g-1)$ for $g\\ge2$, attained by the Klein quartic ($168=84\\cdot2$).",
        "**Uniformization theorem.** Every simply connected Riemann surface is conformally one of $\\hat{\\mathbb C}$, $\\mathbb C$ or $\\mathbb D$. Hence every Riemann surface is $\\tilde X/\\Gamma$ with $\\Gamma$ a discrete group of deck transformations acting freely: spherical ($g=0$, $\\hat{\\mathbb C}$ only), flat ($g=1$, $\\mathbb C/\\Lambda$; also $\\mathbb C$, $\\mathbb C^*$) and hyperbolic ($g\\ge2$, $\\mathbb D/\\Gamma$ with $\\Gamma\\subset PSL_2(\\mathbb R)$ a Fuchsian group), carrying metrics of curvature $+1,0,-1$.",
        "**Meromorphic functions and Riemann-Roch.** A compact Riemann surface carries many meromorphic functions: for a divisor $D$ ($\\sum n_pp$) the space $L(D)$ of meromorphic functions with poles bounded by $D$ has $\\dim L(D)\\ge\\deg D-g+1$ (Riemann), with equality $\\dim L(D)-\\dim L(K-D)=\\deg D-g+1$ (Riemann-Roch, $K$ the canonical divisor of degree $2g-2$). For $g=0$, $\\deg D=1$: $\\dim L(D)=2$ (the coordinate $z$ exists); for $g\\ge1$ no single-pole function exists (the pole order must be $\\ge2$, gonality).",
        "**The complex torus and elliptic functions.** $\\mathbb C/\\Lambda$ with $\\Lambda=\\mathbb Z+\\tau\\mathbb Z$ has genus $1$, trivial canonical bundle (the form $dz$) and the Weierstrass function $\\wp$ satisfying $\\wp'^2=4\\wp^3-g_2\\wp-g_3$, which embeds the torus as a smooth plane cubic: every genus-$1$ Riemann surface is an elliptic curve.",
      ],
      theory: [
        "**Local normal form.** If $f(p)=q$ and $w$ is a coordinate at $q$ centered with $w(q)=0$, $z$ a coordinate at $p$, then $w\\circ f=z^e\\cdot h(z)$ with $h(0)\\ne0$; taking an $e$-th root of $h$ (possible near $0$) and absorbing it into a new coordinate $\\tilde z=z\\,h^{1/e}$ gives $w\\circ f=\\tilde z^{\\,e}$. This is the Riemann surface analogue of the local form of a holomorphic map and underlies branched coverings.",
        "**Degree is constant.** The function $q\\mapsto\\sum_{p\\in f^{-1}(q)}e_p$ is locally constant on $Y$ (by the local normal form and properness of $f$) and $Y$ is connected, so it is a constant $d$. Consequently a nonconstant meromorphic function $f:X\\to\\hat{\\mathbb C}$ on a compact surface takes every value $d$ times, and the number of zeros equals the number of poles.",
        "**Proof of Riemann-Hurwitz.** Triangulate $Y$ so that all branch points are vertices; lift to a triangulation of $X$: each face lifts to $d$ faces, each edge to $d$ edges, and each vertex $q$ to $\\#f^{-1}(q)=d-\\sum_{p\\mapsto q}(e_p-1)$ vertices. So $\\chi(X)=dF-dE+(dV-\\sum_p(e_p-1))=d\\chi(Y)-\\sum_p(e_p-1)$; with $\\chi=2-2g$ this is the formula.",
        "**Genus from the branch locus.** For $y^2=f(x)$, a point over a root $a$ of $f$ (or over $\\infty$ when $\\deg f$ is odd) has a single preimage with $e=2$; over any other $x$ there are two points with $e=1$. So $\\sum(e_p-1)=$ number of branch points $=2g+2$, and $2g_X-2=2(-2)+(2g+2)=2g-2$ ✓. The count of branch points is forced to be even by the parity of $\\deg f$ with $\\infty$.",
        "**Uniformization (outline).** Existence of a conformal metric of constant curvature by solving $\\Delta u=Ke^{2u}-K_0$ (via Perron's method for the disc, Riemann mapping for simply connected pieces, or Ricci flow); then the universal cover with the lifted metric is the round sphere, the plane or the hyperbolic plane, whose automorphisms are the Moebius groups acting by isometries. Alternatively, for a simply connected non-compact surface, solve the Dirichlet problem for Green's functions to build a map to $\\mathbb C$ or $\\mathbb D$.",
        "**Why genus $\\ge2$ surfaces are hyperbolic.** The Gauss-Bonnet theorem for a metric of constant curvature $K$ gives $K\\cdot\\operatorname{Area}=2\\pi\\chi=2\\pi(2-2g)$, so $K<0$ for $g\\ge2$: the universal cover has hyperbolic geometry, it is $\\mathbb D$, and $X=\\mathbb D/\\Gamma$ with $\\Gamma\\cong\\pi_1(X)$ a surface group of $2g$ generators and one relation $\\prod[a_i,b_i]=1$. The hyperbolic area is $4\\pi(g-1)$.",
      ],
      proofs: [
        "**$\\sqrt z$ is a sphere.** The surface $X=\\{(z,w):w^2=z\\}\\cong\\mathbb C$ via $w$ (a global coordinate; $z=w^2$). Adding the point at infinity ($w=\\infty$) gives $\\hat{\\mathbb C}$; the map $w\\mapsto z=w^2$ is $2:1$, with ramification index $2$ at $w=0$ and $w=\\infty$. Riemann-Hurwitz: $2g_X-2=2(-2)+(2-1)+(2-1)=-2$, so $g_X=0$ ✓.",
        "**$y^2=x^3-x$ has genus $1$.** The roots are $x=0,1,-1$ and $\\infty$ (odd degree $3$): $4$ branch points with $e=2$. $2g-2=2(-2)+4=0$, so $g=1$: an elliptic curve (smooth plane cubic). For $y^2=x^5-x$: roots $0,\\pm1,\\pm i$ and $\\infty$: $6$ branch points, $2g-2=-4+6=2$, $g=2$.",
        "**Genus formula for plane curves.** A smooth plane curve of degree $d$ projected from a point not on it is a degree-$d$ map to $\\mathbb P^1$ with $d(d-1)$ simple ramification points (the polar curve meets the curve in $d(d-1)$ points). Riemann-Hurwitz: $2g-2=d(-2)+d(d-1)=d^2-3d$, so $g=\\frac{d^2-3d+2}2=\\frac{(d-1)(d-2)}2$; for $d=4$: $3$; $d=5$: $6$; $d=3$: $1$ ✓.",
        "**Euler characteristic bookkeeping.** For the torus $\\mathbb C/\\Lambda\\to\\hat{\\mathbb C}$ given by $\\wp$ (degree $2$, $4$ branch points at the half-periods and $\\infty$-type: ramified at the four $2$-torsion points $0,\\frac{\\omega_1}2,\\frac{\\omega_2}2,\\frac{\\omega_1+\\omega_2}2$): $2g-2=2(-2)+4=0$ so $g=1$ ✓.",
        "**Hurwitz bound example.** The Klein quartic ($g=3$) has the maximal automorphism group $PSL_2(\\mathbb F_7)$ of order $168=84(3-1)$. The quotient $X\\to X/\\operatorname{Aut}X\\cong\\hat{\\mathbb C}$ is branched over $3$ points with ramification indices $2,3,7$, so $\\sum(1-\\frac1{e_i})=\\frac12+\\frac23+\\frac67=\\frac{85}{42}$ and Riemann-Hurwitz gives $2g-2=168\\left(-2+\\frac{85}{42}\\right)=168\\cdot\\frac1{42}=4$, i.e. $g=3$ ✓.",
        "**Gauss-Bonnet for hyperbolic surfaces.** For $g=2$ the hyperbolic area is $4\\pi(g-1)=4\\pi$; a regular $8$-gon with angles $\\frac\\pi4$ has area $(8-2)\\pi-8\\cdot\\frac\\pi4=4\\pi$ ✓, and gluing its opposite sides gives the genus-$2$ surface with all vertices identified (sum of angles $8\\cdot\\frac\\pi4=2\\pi$).",
      ],
      example: [
        "**Algebraic geometry and number theory.** Smooth projective curves over $\\mathbb C$ are the same as compact Riemann surfaces; elliptic curves ($g=1$) and modular curves $\\mathbb H/\\Gamma$ carry the arithmetic of modular forms, Fermat's Last Theorem (via the modularity of elliptic curves) and the Birch and Swinnerton-Dyer conjecture; the genus controls the number of points over finite fields via the Weil conjectures ($|N-q-1|\\le2g\\sqrt q$).",
        "**Physics.** String worldsheets are Riemann surfaces: the genus is the loop order of the string perturbation series, and the moduli space $\\mathcal M_g$ is integrated over; conformal field theory on a surface depends on its complex structure; integrable systems (KdV solutions, theta functions) come from Jacobians of Riemann surfaces.",
        "**Dynamics and geometry.** Teichmuller theory and hyperbolic geometry classify surfaces; the mapping class group acts on Teichmuller space $\\mathcal T_g\\cong\\mathbb R^{6g-6}$; Julia sets and Fatou components of rational maps are studied through uniformization of the complement.",
      ],
      mistakes: [
        "Confusing the Riemann surface of a multivalued function with its domain in $\\mathbb C$: $\\sqrt z$ is single-valued only on the double cover branched at $0,\\infty$.",
        "Forgetting the branch point at $\\infty$ when the degree of $f$ in $y^2=f(x)$ is odd: it contributes the $2g+2$ count.",
        "Applying Riemann-Hurwitz with the wrong sign: it is $2g_X-2=d(2g_Y-2)+\\sum(e_p-1)$, ramification increases the genus of the cover.",
        "Assuming every genus-$g$ surface has the same complex structure. Only genus $0$ is rigid; genus $1$ has a $1$-parameter family and genus $g\\ge2$ has a $(3g-3)$-parameter family.",
        "Using the plane-curve genus formula for singular curves: nodes and cusps lower the genus (each node subtracts $1$).",
      ],
      formulas: [
        "$2g_X-2=d(2g_Y-2)+\\sum_{p}(e_p-1)$ (Riemann-Hurwitz); degree $d=\\sum_{p\\mapsto q}e_p$",
        "$y^2=f(x)$, $\\deg f=2g+1$ or $2g+2$: genus $g$, $2g+2$ branch points",
        "smooth plane curve of degree $d$: $g=\\frac{(d-1)(d-2)}2$",
        "$\\chi=2-2g$; hyperbolic area $4\\pi(g-1)$; $|\\operatorname{Aut}X|\\le84(g-1)$; $\\dim\\mathcal M_g=3g-3$",
        "Riemann-Roch: $\\dim L(D)-\\dim L(K-D)=\\deg D-g+1$, $\\deg K=2g-2$",
      ],
      deep: {
        intro: [
          "**Jacobians and the Abel-Jacobi map.** The Jacobian $\\operatorname{Jac}(X)=H^0(X,\\Omega)^*/H_1(X,\\mathbb Z)$ is a complex torus of dimension $g$ (a principally polarized abelian variety); the Abel-Jacobi map $X\\to\\operatorname{Jac}(X)$, $p\\mapsto\\int_{p_0}^p\\omega$, embeds the curve, and Torelli's theorem says $X$ is determined by $\\operatorname{Jac}(X)$ with its polarization. Theta functions on the Jacobian solve the Jacobi inversion problem.",
          "**Teichmuller theory and moduli spaces.** The Teichmuller space $\\mathcal T_g$ of marked hyperbolic structures is a cell of real dimension $6g-6$ with the mapping class group acting properly discontinuously, and $\\mathcal M_g=\\mathcal T_g/\\operatorname{Mod}_g$ is a quasi-projective variety (Deligne-Mumford compactification adds nodal curves). Quadratic differentials give the cotangent space, and the Weil-Petersson metric is Kahler.",
          "**Hodge theory and Dolbeault cohomology.** For a compact Riemann surface $H^1(X,\\mathbb C)=H^{1,0}\\oplus H^{0,1}$ with $\\dim H^{1,0}=g$ (holomorphic $1$-forms), and Serre duality $H^1(X,\\mathcal O)\\cong H^0(X,K)^*$ gives $\\dim H^1(X,\\mathcal O)=g$: Riemann-Roch is the Euler characteristic $\\chi(\\mathcal L)=\\deg\\mathcal L+1-g$ of a line bundle.",
        ],
        key: [
          "**Jacobian and Torelli:** $X\\hookrightarrow\\operatorname{Jac}X$; the curve is determined by its Jacobian.",
          "**Teichmuller and moduli:** $\\dim_{\\mathbb R}\\mathcal T_g=6g-6$, $\\mathcal M_g=\\mathcal T_g/\\operatorname{Mod}_g$.",
          "**Hodge theory:** $H^1=H^{1,0}\\oplus H^{0,1}$; Riemann-Roch as an Euler characteristic.",
        ],
        example: [
          "**Genus $2$.** $\\operatorname{Jac}(X)$ is a $2$-dimensional abelian surface; $X$ embeds as a theta divisor.",
          "**Moduli.** $\\mathcal M_1$ (via $j$) is the affine line; $\\dim\\mathcal M_2=3$ ($6$ branch points modulo $PSL_2$).",
          "**Serre duality.** For $g=2$, $K$ has degree $2$ and $\\dim H^0(K)=2$: the canonical map is the hyperelliptic $2:1$ projection.",
        ],
        mistakes: [
          "Treating $\\operatorname{Jac}(X)$ as the surface itself (it is a $g$-dimensional torus).",
          "Counting moduli of genus $g$ as $g$ instead of $3g-3$.",
          "Forgetting that $\\mathcal M_g$ is only compact after adding nodal curves.",
        ],
        formulas: [
          "$\\operatorname{Jac}(X)=H^0(\\Omega)^*/H_1(X,\\mathbb Z)$; $\\dim\\mathcal M_g=3g-3$",
          "$\\chi(\\mathcal L)=\\deg\\mathcal L+1-g$",
          "$H^1(X,\\mathbb C)=H^{1,0}\\oplus H^{0,1}$, $\\dim H^{1,0}=g$",
        ],
      },
      quiz: [
        mc("Basics", "A Riemann surface is", "a connected one-dimensional complex manifold", ["a real surface only", "a domain in $\\mathbb C$ only", "an algebraic variety of dimension $2$"], "Charts with holomorphic transitions."),
        mc("Basics", "The Riemann surface of $\\sqrt z$ is", "a double cover of the sphere branched at $0$ and $\\infty$ (itself a sphere)", ["a torus", "the plane with a slit", "an infinite spiral"], "$w^2=z$."),
        mc("Key ideas", "The Riemann-Hurwitz formula is", "$2g_X-2=d(2g_Y-2)+\\sum(e_p-1)$", ["$g_X=dg_Y$", "$2g_X-2=d(2g_Y-2)-\\sum(e_p-1)$", "$g_X=g_Y+d$"], "Ramification raises the genus."),
        mc("Key ideas", "The genus of $y^2=f(x)$ with $\\deg f=2g+1$ or $2g+2$ is", "$g$", ["$g+1$", "$2g$", "$g-1$"], "$2g+2$ branch points."),
        mc("Worked examples", "The curve $y^2=x^3-x$ has genus", "$1$", ["$0$", "$2$", "$3$"], "Four branch points: $0,\\pm1,\\infty$."),
        mc("Worked examples", "A smooth plane quartic has genus", "$3$", ["$1$", "$2$", "$6$"], "$\\frac{(d-1)(d-2)}2$ with $d=4$."),
        mc("Worked examples", "The maximum number of automorphisms of a genus-$3$ curve is", "$168$ (the Klein quartic)", ["$84$", "$24$", "$336$"], "Hurwitz bound $84(g-1)$."),
        mc("Theory and proofs", "Riemann-Hurwitz is proved by", "lifting a triangulation of the base and counting vertices, edges and faces", ["Rouche's theorem", "the Schwarz lemma", "integrating over cycles"], "$\\chi(X)=d\\chi(Y)-\\sum(e_p-1)$."),
        mc("Theory and proofs", "A nonconstant meromorphic function on a compact Riemann surface has", "equal numbers of zeros and poles (its degree)", ["more poles than zeros", "no zeros", "infinitely many zeros"], "Degree is constant over the target."),
        mc("Theory and proofs", "The uniformization theorem says every simply connected Riemann surface is", "$\\hat{\\mathbb C}$, $\\mathbb C$ or $\\mathbb D$", ["a torus", "a disc only", "compact"], "Spherical, flat, hyperbolic."),
        mc("Common mistakes", "Surfaces of genus $g\\ge2$ have", "a $(3g-3)$-dimensional family of complex structures", ["a unique structure", "$g$ parameters", "no complex structure"], "Only genus $0$ is rigid."),
        mc("Common mistakes", "A genus-$g$ surface with $g\\ge2$ is hyperbolic because", "Gauss-Bonnet forces curvature $K<0$", ["it is compact", "it is a covering of the torus", "it has no automorphisms"], "$K\\cdot\\mathrm{Area}=2\\pi(2-2g)$.", true),
        mc("Common mistakes", "Nodes on a plane curve", "lower the genus below $\\frac{(d-1)(d-2)}2$", ["raise the genus", "do not matter", "make the curve smooth"], "Each node subtracts $1$.", true),
        mc("Quick reference", "A complex torus $\\mathbb C/\\Lambda$ has genus", "$1$", ["$0$", "$2$", "$\\infty$"], "Elliptic curve with the form $dz$."),
        mc("Quick reference", "The hyperbolic area of a genus-$g$ surface is", "$4\\pi(g-1)$", ["$2\\pi(g-1)$", "$4\\pi g$", "$\\pi(g-1)$"], "From $K=-1$ and $\\chi=2-2g$."),
      ],
    },
    {
      id: "several-complex-variables-hartogs-extension-domains-of-holomorphy-pseudoconvexity-and-ball-versus-polydisc",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Several Complex Variables: Hartogs Extension, Domains of Holomorphy, Pseudoconvexity and the Ball versus the Polydisc",
      keywords: ["hartogs theorem", "hartogs extension theorem", "holomorphic function of several variables holomorphic in each variable", "hartogs extension theorem holomorphic functions extend across compact holes", "domain of holomorphy and pseudoconvexity", "ball and polydisc are not biholomorphic", "cauchy integral formula on a polydisc", "zeros of a holomorphic function of two variables are not isolated", "levi problem solved by oka", "dolbeault operator and the d bar equation", "weierstrass preparation theorem", "automorphism groups of the ball and polydisc", "hartogs figure and the polydisc", "stein manifolds and cartan theorems"],
      intro: [
        "A function $f(z_1,\\dots,z_n)$ on a domain in $\\mathbb C^n$ is **holomorphic** if it is holomorphic in each variable separately (Hartogs showed this implies joint continuity and analyticity). Locally it is a convergent power series $\\sum c_\\alpha(z-a)^\\alpha$ and satisfies Cauchy's integral formula on **polydiscs** $\\Delta=D_1\\times\\cdots\\times D_n$. All the basic tools of one-variable theory carry over: maximum principle, identity theorem, Liouville, Cauchy estimates.",
        "Yet the subject is genuinely different from $n=1$. In one variable every domain is the natural domain of some holomorphic function, zeros are isolated, and the Riemann mapping theorem makes all simply connected domains look alike. In several variables, the **Hartogs phenomenon** shows that holomorphic functions extend automatically across compact holes, so most domains are **not** domains of holomorphy; the correct domains are the **pseudoconvex** ones (the **Levi problem**, solved by Oka); zero sets are never isolated; and even the ball and the polydisc, both simply connected and convex, are **not biholomorphic** (Poincare, 1907): there is no Riemann mapping theorem.",
        "This guide defines holomorphy in several variables and the polydisc Cauchy formula, states and proves the Hartogs extension theorem, explains domains of holomorphy and pseudoconvexity, and compares the ball and polydisc through their automorphism groups.",
      ],
      key: [
        "**Definition.** $f:\\Omega\\subseteq\\mathbb C^n\\to\\mathbb C$ is holomorphic if it is continuous and holomorphic in each variable separately; equivalently $\\partial f/\\partial\\bar z_j=0$ for all $j$ (the $n$ Cauchy-Riemann equations). Examples: polynomials, $e^{z_1+z_2}$, $z_1z_2$; non-example: $\\bar z_1$, $|z_1|^2+|z_2|^2$.",
        "**Cauchy's formula on a polydisc.** For $f$ holomorphic near $\\overline\\Delta$, $\\Delta=D(a_1,r_1)\\times\\cdots\\times D(a_n,r_n)$: $f(z)=\\frac1{(2\\pi i)^n}\\int_{|\\zeta_1-a_1|=r_1}\\cdots\\int_{|\\zeta_n-a_n|=r_n}\\frac{f(\\zeta)\\,d\\zeta_1\\cdots d\\zeta_n}{(\\zeta_1-z_1)\\cdots(\\zeta_n-z_n)}$, an integral over the **distinguished boundary** $T=\\prod\\{|\\zeta_j-a_j|=r_j\\}$ (a torus of real dimension $n$, not the full boundary of dimension $2n-1$). Consequences: power series expansions, Cauchy estimates, identity theorem, maximum principle (attained on $T$).",
        "**Zeros are not isolated.** For $n\\ge2$ the zero set $\\{f=0\\}$ of a nonconstant holomorphic $f$ is an **analytic hypersurface** of complex dimension $n-1$ (e.g. $z_1z_2=0$ is two complex lines), never a discrete set. Consequently there are no one-variable-style zeros, and the zeros of $f$ move continuously with parameters. Weierstrass preparation: near a zero, $f=u\\cdot(z_n^k+a_{k-1}(z')z_n^{k-1}+\\cdots+a_0(z'))$ with $u$ a unit and $a_j(0)=0$, a polynomial in one variable with holomorphic coefficients.",
        "**Hartogs extension theorem.** Let $\\Omega\\subseteq\\mathbb C^n$ ($n\\ge2$) be a domain and $K\\subset\\Omega$ compact with $\\Omega\\setminus K$ connected. Then every holomorphic function on $\\Omega\\setminus K$ extends holomorphically to all of $\\Omega$. In particular a holomorphic function on $\\{r<|z|<R\\}\\subset\\mathbb C^2$ extends to the full ball $\\{|z|<R\\}$: there are **no isolated singularities** and no compact singular sets, while in one variable $1/z$ is holomorphic on the punctured disc and does not extend.",
        "**The Hartogs figure.** In $\\mathbb C^2$ let $H=\\{|z_1|<1,\\ \\tfrac12<|z_2|<1\\}\\cup\\{|z_1|<\\tfrac12,\\ |z_2|<1\\}$. Every holomorphic function on $H$ extends to the bidisc $\\Delta^2=\\{|z_1|<1,|z_2|<1\\}$: for fixed $z_1$ with $|z_1|<\\frac12$ the function is holomorphic in all $|z_2|<1$; for $\\frac12\\le|z_1|<1$ define it by the Cauchy integral over $|z_2|=r$, $r\\in(\\frac12,1)$: $f(z_1,z_2)=\\frac1{2\\pi i}\\int_{|\\zeta|=r}\\frac{f(z_1,\\zeta)}{\\zeta-z_2}d\\zeta$, holomorphic in $z_1$ and in $z_2$ for $|z_2|<r$.",
        "**Domains of holomorphy and pseudoconvexity.** A domain $\\Omega$ is a **domain of holomorphy** if there is $f$ holomorphic on $\\Omega$ that does not extend across any boundary point. Hartogs shows that $\\{r<|z|<R\\}$ is not; the unit ball, polydisc and every convex domain are. **Cartan-Thullen/Oka:** $\\Omega$ is a domain of holomorphy iff it is **pseudoconvex** (iff it has a plurisubharmonic exhaustion function iff $-\\log\\operatorname{dist}(z,\\partial\\Omega)$ is plurisubharmonic); for smooth boundary $\\{\\rho<0\\}$, iff the **Levi form** $\\sum\\rho_{j\\bar k}w_j\\bar w_k\\ge0$ on the complex tangent space.",
        "**Ball versus polydisc (Poincare).** The unit ball $B^2=\\{|z_1|^2+|z_2|^2<1\\}$ and the bidisc $\\Delta^2$ are both bounded, simply connected, convex domains of holomorphy, but **no biholomorphism** exists between them. Reason: their automorphism groups differ. $\\operatorname{Aut}(B^n)=PU(n,1)$ acts transitively with real dimension $n^2+2n$ ($8$ for $n=2$); $\\operatorname{Aut}(\\Delta^n)=(\\operatorname{Aut}\\mathbb D)^n\\rtimes S_n$ has real dimension $3n$ ($6$ for $n=2$). A biholomorphism would conjugate the groups. The isotropy group of the origin also differs: $U(n)$ for the ball versus the torus $T^n\\rtimes S_n$ for the polydisc.",
        "**Strongly pseudoconvex boundaries.** The boundary $S^3=\\partial B^2$ has Levi form positive definite (strongly pseudoconvex), while $\\partial\\Delta^2$ is only weakly pseudoconvex along its flat pieces; the boundary geometry (the CR structure, Fefferman's expansion, Chern-Moser invariants) is an invariant of the domain, so strongly pseudoconvex domains are never biholomorphic to polydiscs. **Fefferman's theorem:** biholomorphisms between smoothly bounded strongly pseudoconvex domains extend smoothly to the boundary.",
        "**The $\\bar\\partial$-equation and Dolbeault cohomology.** To solve $\\bar\\partial u=g$ for a $\\bar\\partial$-closed $(0,1)$-form $g$ on a pseudoconvex domain: Hormander's $L^2$ method gives a solution with estimates. $H^{0,q}_{\\bar\\partial}(\\Omega)=0$ for $q\\ge1$ iff $\\Omega$ is a domain of holomorphy in $\\mathbb C^n$ (Stein condition). Cousin problems (prescribed poles or zeros) are solvable on such domains, extending Mittag-Leffler and Weierstrass to several variables.",
      ],
      theory: [
        "**Proof of the polydisc Cauchy formula.** Apply the one-variable Cauchy formula in $z_1$ (fixing the other variables), then in $z_2$ to the resulting function, and so on, using Fubini and holomorphy in each variable separately: $f(z_1,\\dots,z_n)=\\frac1{2\\pi i}\\oint\\frac{f(\\zeta_1,z_2,\\dots)}{\\zeta_1-z_1}d\\zeta_1$, then iterate. Expanding $\\frac1{\\zeta_j-z_j}=\\sum\\frac{(z_j-a_j)^k}{(\\zeta_j-a_j)^{k+1}}$ gives the power series with coefficients $c_\\alpha=\\frac1{(2\\pi i)^n}\\oint\\frac{f(\\zeta)}{(\\zeta-a)^{\\alpha+1}}d\\zeta$ and the estimate $|c_\\alpha|\\le\\frac{M}{r^\\alpha}$.",
        "**Why the maximum is on the distinguished boundary.** For fixed $z_2,\\dots,z_n$ the function of $z_1$ is holomorphic, so by the one-variable maximum principle $|f|$ is largest at $|z_1-a_1|=r_1$; repeating in each variable puts the maximum on the torus $T$. So the Shilov boundary of the polydisc is the $n$-torus, a much smaller set than the topological boundary, which matters for uniqueness arguments (a function vanishing on $T$ vanishes).",
        "**Proof of the Hartogs figure extension.** Define $F(z_1,z_2)=\\frac1{2\\pi i}\\int_{|\\zeta|=r}\\frac{f(z_1,\\zeta)}{\\zeta-z_2}d\\zeta$ for $|z_1|<1$ and $|z_2|<r$; the integrand is defined since $(z_1,\\zeta)\\in H$ for $|\\zeta|=r\\in(\\frac12,1)$ and any $|z_1|<1$. $F$ is holomorphic in both variables on $\\{|z_1|<1,|z_2|<r\\}$ and agrees with $f$ where $|z_1|<\\frac12$ (Cauchy in $z_2$), hence on $|z_1|<1$ by the identity theorem; varying $r$ gives the extension to $\\Delta^2$.",
        "**Hartogs theorem via the $\\bar\\partial$-equation (Ehrenpreis).** Let $f$ be holomorphic on $\\Omega\\setminus K$ and $\\chi$ a smooth cutoff equal to $1$ near $K$. Then $g=(1-\\chi)f$ is smooth on $\\Omega$ and $\\bar\\partial g=-f\\bar\\partial\\chi$ is a compactly supported $\\bar\\partial$-closed $(0,1)$-form. For $n\\ge2$ there is a compactly supported $u$ with $\\bar\\partial u=-f\\bar\\partial\\chi$ ($H^{0,1}_c(\\mathbb C^n)=0$). Then $F=g-u$ is holomorphic on $\\Omega$ and equals $f$ outside $\\operatorname{supp}\\chi\\cup\\operatorname{supp}u$, the desired extension.",
        "**Why ball and polydisc differ.** Both are homogeneous domains: $\\operatorname{Aut}(B^2)$ and $\\operatorname{Aut}(\\Delta^2)=\\operatorname{Aut}(\\mathbb D)^2\\rtimes\\mathbb Z/2$ act transitively. Poincare compared isotropy groups at the origin: for $B^2$ it is the full unitary group $U(2)$ (real dimension $4$, nonabelian, acting irreducibly on the tangent space $\\mathbb C^2$), for $\\Delta^2$ it is $T^2\\rtimes\\mathbb Z/2$ (dimension $2$, preserving the two coordinate axes). Isotropy groups at corresponding points of biholomorphic homogeneous domains are conjugate, a contradiction.",
      ],
      proofs: [
        "**Dimension count of automorphism groups.** $\\operatorname{Aut}(B^2)=PU(2,1)$: $\\dim_{\\mathbb R}U(2,1)=9$, minus $1$ for the scalar center gives $8=2^2+2\\cdot2$. $\\operatorname{Aut}(\\Delta^2)\\supset PSL_2(\\mathbb R)\\times PSL_2(\\mathbb R)$ of dimension $3+3=6$, with the swap $(z_1,z_2)\\mapsto(z_2,z_1)$ adding a component but no dimension. Since $8\\ne6$ no biholomorphism $B^2\\to\\Delta^2$ can conjugate the automorphism groups.",
        "**Zeros of $z_1z_2$.** $\\{z_1z_2=0\\}=\\{z_1=0\\}\\cup\\{z_2=0\\}$, a union of two complex lines (complex dimension $1=n-1$), not a discrete set. For $f=z_1^2+z_2^2-1$ the zero set is a smooth complex curve (a conic) in $\\mathbb C^2$ of real dimension $2$; its intersection with $\\mathbb R^2$ is the circle.",
        "**A shell in $\\mathbb C^2$ is not a domain of holomorphy.** Let $\\Omega=\\{1<|z|<2\\}$ with $|z|^2=|z_1|^2+|z_2|^2$. By Hartogs every holomorphic function on $\\Omega$ extends to the ball $\\{|z|<2\\}$, so no function on the shell can blow up as $|z|\\to1$. In one variable the annulus $\\{1<|z|<2\\}$ is a domain of holomorphy: $\\frac1z$ is holomorphic there and does not extend to $0$.",
        "**What Hartogs asserts.** The function $f=\\frac1{z_1-3/2}$ is holomorphic on the bidisc and trivially extends. The content of the theorem is that **every** $f$ holomorphic on the L-shaped region $H$, however wild near $\\partial H$, has a holomorphic extension to the missing corner $\\{|z_1|\\ge\\frac12,\\ |z_2|\\le\\frac12\\}$; a singularity there would have to belong to an analytic hypersurface reaching the boundary of the bidisc.",
        "**Levi form of the ball and bidisc.** For the ball $\\rho=|z_1|^2+|z_2|^2-1$ and $\\rho_{j\\bar k}=\\delta_{jk}$, positive definite on the complex tangent space, so $\\partial B^2=S^3$ is strongly pseudoconvex. For the bidisc take the smooth boundary piece $\\{|z_1|=1,\\ |z_2|<1\\}$ with $\\rho=|z_1|^2-1$: the complex tangent space is spanned by $\\partial/\\partial z_2$, on which the Levi form $\\sum\\rho_{j\\bar k}w_j\\bar w_k$ vanishes, so the boundary is only weakly pseudoconvex (it contains the complex discs $\\{z_1=e^{i\\theta}\\}\\times\\mathbb D$).",
        "**Zero set via preparation.** $f(z_1,z_2)=z_2^2-z_1^3$ near $0$ is already a Weierstrass polynomial of degree $2$ in $z_2$ with $a_0=-z_1^3$; its zero set $\\{z_2=\\pm z_1^{3/2}\\}$ is the cuspidal cubic curve, a one-dimensional analytic set with a singular point at the origin, parametrized by $t\\mapsto(t^2,t^3)$.",
      ],
      example: [
        "**Mathematical physics and geometry.** Complex manifolds (Calabi-Yau manifolds in string theory), twistor spaces and moduli of vector bundles are several-variable objects; holomorphic functions of several variables model analytic continuation of correlation functions (Wightman functions and the tube theorem in quantum field theory use Hartogs-type results).",
        "**Algebraic geometry.** The local theory of a variety at a point is the theory of the ring of germs of holomorphic functions $\\mathcal O_{n}$ (a regular local ring of dimension $n$, Noetherian by Weierstrass preparation); analytic sets, singularities and resolution rely on preparation and division theorems; Stein manifolds are the complex analogues of affine varieties.",
        "**Control, signal processing and PDE.** Multi-dimensional systems theory studies rational functions of several complex variables; the $\\bar\\partial$-problem and Hormander's estimates are tools for PDE (Carleman estimates, unique continuation) and for constructing holomorphic functions with growth conditions (Paley-Wiener-Schwartz in $\\mathbb C^n$).",
      ],
      mistakes: [
        "Assuming every domain is a domain of holomorphy. In $\\mathbb C^n$, $n\\ge2$, shells and domains with compact holes are not (Hartogs).",
        "Believing zeros of holomorphic functions of two variables are isolated points. They form complex curves (hypersurfaces).",
        "Applying the one-variable Riemann mapping theorem: the ball and the polydisc are not biholomorphic though both are simply connected.",
        "Confusing the distinguished boundary (the $n$-torus) with the topological boundary $\\partial\\Delta$ in the Cauchy formula and maximum principle.",
        "Calling convexity and pseudoconvexity the same: convex $\\Rightarrow$ pseudoconvex, but pseudoconvex domains need not be convex (and need not be simply connected).",
      ],
      formulas: [
        "$\\partial f/\\partial\\bar z_j=0$; $f=\\sum c_\\alpha(z-a)^\\alpha$; $c_\\alpha=\\frac1{(2\\pi i)^n}\\oint\\frac{f(\\zeta)d\\zeta}{(\\zeta-a)^{\\alpha+1}}$",
        "Cauchy: $f(z)=\\frac1{(2\\pi i)^n}\\oint_T\\frac{f(\\zeta)d\\zeta_1\\cdots d\\zeta_n}{\\prod(\\zeta_j-z_j)}$ (distinguished boundary $T$)",
        "Hartogs: $n\\ge2$, $\\Omega\\setminus K$ connected $\\Rightarrow$ holomorphic on $\\Omega\\setminus K$ extends to $\\Omega$",
        "pseudoconvex $\\iff$ domain of holomorphy $\\iff$ Levi form $\\ge0$ (smooth boundary)",
        "$\\dim_{\\mathbb R}\\operatorname{Aut}(B^n)=n^2+2n$; $\\dim_{\\mathbb R}\\operatorname{Aut}(\\Delta^n)=3n$",
      ],
      deep: {
        intro: [
          "**Stein manifolds and Cartan's theorems.** A Stein manifold is a complex manifold that is holomorphically convex and separates points (the complex analogue of an affine variety); on it coherent analytic sheaves have vanishing higher cohomology (Cartan's Theorem B), global holomorphic functions give local generators (Theorem A), and domains of holomorphy are the Stein domains in $\\mathbb C^n$. Closed submanifolds of $\\mathbb C^N$ are Stein.",
          "**Kobayashi and Caratheodory metrics.** Holomorphic maps decrease the Kobayashi metric, the largest metric with this property; hyperbolic manifolds (Kobayashi hyperbolic) have no nonconstant entire curves (Brody); the ball and polydisc have different Kobayashi metrics and automorphism groups. The Kobayashi-Royden metric gives an invariant of domains and shows holomorphic maps $\\mathbb C\\to\\mathbb C^n\\setminus$ hypersurfaces are controlled (Green, Bloch).",
          "**CR geometry and boundary values.** The boundary of a domain in $\\mathbb C^n$ carries the tangential Cauchy-Riemann structure; holomorphic functions extend from CR functions on a hypersurface (Bochner, Hartogs-Bochner extension) when the Levi form is nondegenerate; Fefferman's asymptotic expansion of the Bergman kernel and the Cheng-Yau Kahler-Einstein metric relate invariants of strongly pseudoconvex domains to the geometry of their boundary.",
        ],
        key: [
          "**Stein manifolds:** Cartan A and B; closed submanifolds of $\\mathbb C^N$.",
          "**Kobayashi metric:** hyperbolic manifolds; invariants distinguishing ball from polydisc.",
          "**CR geometry:** Hartogs-Bochner extension, Bergman kernel and Kahler-Einstein metrics.",
        ],
        example: [
          "**Bergman kernel.** For the ball $B^n$: $K(z,w)=\\frac{n!}{\\pi^n}\\frac1{(1-\\langle z,w\\rangle)^{n+1}}$; for the bidisc $K=\\frac1{\\pi^2(1-z_1\\bar w_1)^2(1-z_2\\bar w_2)^2}$.",
          "**Brody.** A compact complex manifold is Kobayashi hyperbolic iff it has no nonconstant entire curves.",
          "**Bochner.** CR functions on $S^3$ extend holomorphically into the ball.",
        ],
        mistakes: [
          "Applying Cartan's Theorem B to non-Stein domains.",
          "Treating the Kobayashi metric as a Riemannian metric (it is only a Finsler pseudometric).",
          "Assuming boundary holomorphic extension holds for weakly pseudoconvex hypersurfaces with Levi-flat pieces.",
        ],
        formulas: [
          "$K_{B^n}(z,w)=\\frac{n!}{\\pi^n}(1-\\langle z,w\\rangle)^{-(n+1)}$",
          "Cartan B: $H^q(X,\\mathcal F)=0$ for coherent $\\mathcal F$ on Stein $X$, $q\\ge1$",
          "Brody: compact $X$ hyperbolic $\\iff$ no nonconstant holomorphic $\\mathbb C\\to X$",
        ],
      },
      quiz: [
        mc("Basics", "A function of several complex variables is holomorphic if", "it is continuous and holomorphic in each variable separately", ["it is real analytic", "it is bounded", "it has isolated zeros"], "Equivalently $\\partial f/\\partial\\bar z_j=0$."),
        mc("Basics", "The Cauchy integral formula on a polydisc integrates over", "the distinguished boundary, an $n$-dimensional torus", ["the full boundary sphere", "the interior", "a single circle"], "$|\\zeta_j-a_j|=r_j$ for all $j$."),
        mc("Key ideas", "For $n\\ge2$ the zero set of a nonconstant holomorphic function is", "an analytic hypersurface (complex dimension $n-1$)", ["a discrete set", "empty", "a point"], "E.g. $z_1z_2=0$ is two lines."),
        mc("Key ideas", "The Hartogs extension theorem says holomorphic functions on $\\Omega\\setminus K$ ($K$ compact, complement connected, $n\\ge2$)", "extend holomorphically to $\\Omega$", ["have isolated singularities", "are constant", "need not extend"], "No compact singular sets in $\\mathbb C^n$, $n\\ge2$."),
        mc("Worked examples", "The shell $\\{1<|z|<2\\}\\subset\\mathbb C^2$ is", "not a domain of holomorphy", ["a domain of holomorphy", "compact", "pseudoconvex"], "Functions extend to the ball."),
        mc("Worked examples", "The real dimension of $\\operatorname{Aut}(B^2)$ is", "$8$", ["$6$", "$3$", "$4$"], "$PU(2,1)$."),
        mc("Worked examples", "The real dimension of $\\operatorname{Aut}(\\Delta^2)$ is", "$6$", ["$8$", "$3$", "$4$"], "$(PSL_2\\mathbb R)^2$."),
        mc("Theory and proofs", "The Hartogs figure extension is proved by", "a Cauchy integral over an auxiliary circle $|z_2|=r$", ["Liouville's theorem", "Rouche's theorem", "the Riemann mapping theorem"], "Then identity theorem."),
        mc("Theory and proofs", "A domain is a domain of holomorphy iff it is", "pseudoconvex (Cartan-Thullen, Oka)", ["convex", "simply connected", "bounded"], "Levi form $\\ge0$ on smooth boundaries."),
        mc("Theory and proofs", "The ball and polydisc are not biholomorphic because", "their automorphism groups (and isotropy groups) differ", ["one is not simply connected", "one is not bounded", "one is compact"], "Poincare 1907."),
        mc("Common mistakes", "In several variables, every domain is a domain of holomorphy", "is false", ["is true", "holds only for balls", "holds only for polydiscs"], "Hartogs: shells fail."),
        mc("Common mistakes", "The Riemann mapping theorem in $\\mathbb C^n$, $n\\ge2$,", "fails: simply connected domains are not all equivalent", ["holds as in $\\mathbb C$", "holds for convex domains", "holds for balls only"], "Ball versus polydisc."),
        mc("Common mistakes", "Pseudoconvex domains", "need not be convex", ["are always convex", "are always bounded", "are always simply connected"], "Convex implies pseudoconvex only.", true),
        mc("Quick reference", "The $\\bar\\partial$-equation is solvable with estimates on", "pseudoconvex domains (Hormander)", ["any domain", "annuli only", "the sphere"], "Stein domains."),
        mc("Quick reference", "Weierstrass preparation writes $f$ near a zero as a unit times", "a polynomial in one variable with holomorphic coefficients", ["a power series without constant term", "an exponential", "a rational function"], "$z_n^k+a_{k-1}(z')z_n^{k-1}+\\cdots$."),
      ],
    },
  );

  // ---- Riemann surfaces: the double cover of the sphere branched at four points; Riemann-Hurwitz table. ----
  const doubleCover = (() => {
    let inner = text(240, 14, "y^2 = x^3 - x: a double cover of the sphere branched at 4 points = torus", label("fg-ta", "middle", 11));
    inner += `<ellipse cx="130" cy="64" rx="76" ry="28" class="fg-fill-a"/>` + `<ellipse cx="130" cy="64" rx="76" ry="28" class="fg-a" fill="none" stroke-width="1"/>` + `<ellipse cx="130" cy="64" rx="34" ry="11" class="fg-b" fill="none" stroke-width="1.5"/>` + `<circle cx="130" cy="52" r="6" class="fg-fill-b"/>`;
    inner += text(130, 118, "torus: genus 1", label("fg-tb", "middle", 10));
    inner += arrow(130, 126, 130, 146, "fg-a") + text(142, 140, "2 : 1", label("fg-ta", "start", 10));
    inner += `<ellipse cx="130" cy="156" rx="86" ry="12" class="fg-fill-b"/>`;
    [[0, 0], [-40, 0], [40, 0], [80, 0]].forEach(([dx], k) => { inner += circle(90 + k * 26 + 0, 156, 4, "fg-fill-c"); });
    inner += text(300, 54, "branch points: x = 0, 1, -1, infinity", label("fg-tc", "middle", 10)) + text(300, 74, "4 points, each with e = 2", label("fg-t", "middle", 10)) + text(300, 100, "2g - 2 = 2(-2) + 4 = 0", label("fg-ta", "middle", 11)) + text(300, 118, "so g = 1", label("fg-tc", "middle", 12)) + text(300, 148, "y^2 = quintic: 6 branch points,", label("fg-t", "middle", 9)) + text(300, 160, "2g - 2 = 2 so g = 2", label("fg-t", "middle", 9));
    return FG.svg(inner, "A torus drawn above a sphere with a two-to-one arrow between them, the sphere marked with four branch points, representing the Riemann surface of y squared equals x cubed minus x as a double cover of the sphere branched at x equal 0, 1, minus 1 and infinity; the Riemann-Hurwitz formula gives 2g minus 2 equals 2 times minus 2 plus 4 equals 0, so the genus is 1", { w: 480, h: 176 });
  })();
  const genusTable = (() => {
    const rows = [["y^2 = cubic or quartic", "4", "1"], ["y^2 = quintic or sextic", "6", "2"], ["y^2 = degree 7 or 8", "8", "3"], ["smooth plane quartic", "-", "3"], ["smooth plane quintic", "-", "6"], ["smooth plane sextic", "-", "10"]];
    let inner = text(240, 14, "genus from Riemann-Hurwitz and the plane-curve formula", label("fg-ta", "middle", 12));
    ["curve", "branch points", "genus"].forEach((h, i) => { inner += text([130, 290, 400][i], 36, h, label("fg-tm", "middle", 11)); });
    inner += line(20, 44, 460, 44, "fg-axis");
    rows.forEach((r, j) => r.forEach((v, i) => { inner += text([130, 290, 400][i], 60 + j * 17, v, label(i === 2 ? "fg-tc" : "fg-t", "middle", 11)); }));
    inner += text(240, 172, "genus = (d-1)(d-2)/2 for smooth plane curves of degree d; hyperbolic area 4 pi (g - 1) for g >= 2", label("fg-tm", "middle", 9));
    return FG.svg(inner, "A table of curves and genus: hyperelliptic curves y squared equals a polynomial of degree 3 or 4 have 4 branch points and genus 1, degree 5 or 6 have 6 branch points and genus 2, degree 7 or 8 have 8 branch points and genus 3; smooth plane curves of degrees 4, 5 and 6 have genus 3, 6 and 10 by the formula d minus 1 times d minus 2 over 2", { w: 480, h: 176 });
  })();
  FIGURES["riemann-surfaces-branched-covers-riemann-hurwitz-genus-algebraic-curves-and-the-uniformization-theorem"] = [
    { section: "Key ideas", caption: "A double cover of the sphere branched at four points is a torus.", svg: doubleCover },
    { section: "Worked examples", caption: "The branch points force the genus through Riemann-Hurwitz.", svg: genusTable },
  ];

  // ---- Several complex variables: the Hartogs figure; ball versus polydisc. ----
  const hartogsFigure = (() => {
    const ox = 110; const oy = 142; const w = 120;
    let inner = text(240, 14, "Hartogs figure: functions on H extend to the whole bidisc", label("fg-ta", "middle", 12));
    inner += rect(ox, oy - w, w, w, "fg-fill-d", 0);
    inner += rect(ox, oy - w, w, w * 0.5, "fg-fill-a", 0) + rect(ox, oy - w, w * 0.5, w, "fg-fill-a", 0);
    inner += line(ox, oy, ox + w + 10, oy, "fg-axis") + line(ox, oy, ox, oy - w - 10, "fg-axis") + text(ox + w + 14, oy + 4, "|z1|", label("fg-tm", "start", 10)) + text(ox - 6, oy - w / 2, "|z2|", label("fg-tm", "end", 10));
    inner += text(ox + w * 0.25, oy - w * 0.25, "|z1| < 1/2", label("fg-t", "middle", 8)) + text(ox + w * 0.75, oy - w * 0.75, "1/2 < |z2|", label("fg-t", "middle", 8)) + text(ox + w * 0.75, oy - w * 0.25, "hole: extends", label("fg-tc", "middle", 9));
    inner += text(330, 54, "blue: where f is given", label("fg-ta", "middle", 10)) + text(330, 72, "(an L-shaped region H)", label("fg-ta", "middle", 10)) + text(330, 98, "Cauchy integral in z2", label("fg-t", "middle", 10)) + text(330, 112, "over |z2| = r, 1/2 < r < 1", label("fg-t", "middle", 10)) + text(330, 138, "fills the hole: no", label("fg-tc", "middle", 10)) + text(330, 152, "isolated singularities", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The square representing the absolute values of the two coordinates of the bidisc, with an L-shaped region shaded where a holomorphic function is given, along the left strip where the first coordinate is below one half and the top strip where the second is above one half, and the remaining corner labelled hole: extends; by Hartogs every function holomorphic on the L-shaped region extends to the whole bidisc", { w: 480, h: 176 });
  })();
  const ballPolydisc = (() => {
    const rows = [["real dim of Aut", "8  (PU(2,1))", "6  (PSL2R x PSL2R)"], ["isotropy at 0", "U(2), dim 4, nonabelian", "T^2 x swap, dim 2"], ["boundary", "S^3: strongly pseudoconvex", "flat pieces: weakly pseudoconvex"], ["Levi form", "positive definite", "degenerate"]];
    let inner = text(240, 14, "ball B^2 versus bidisc: simply connected, convex, NOT biholomorphic", label("fg-ta", "middle", 11));
    ["", "ball", "bidisc"].forEach((h, i) => { inner += text([70, 220, 380][i], 36, h, label(i ? "fg-tb" : "fg-tm", "middle", 12)); });
    inner += line(20, 44, 460, 44, "fg-axis");
    rows.forEach((r, j) => r.forEach((v, i) => { inner += text([70, 220, 380][i], 66 + j * 26, v, label(i === 0 ? "fg-tm" : "fg-t", "middle", 10)); }));
    inner += text(240, 172, "Poincare 1907: no Riemann mapping theorem in C^n, n >= 2", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A comparison table of the unit ball in complex 2-space and the bidisc: the automorphism group of the ball has real dimension 8 and of the bidisc 6; the isotropy group at the origin is the unitary group U(2) of dimension 4 for the ball and a 2-torus with a swap for the bidisc; the boundary of the ball is the strongly pseudoconvex 3-sphere while the bidisc boundary has flat weakly pseudoconvex pieces; so the two domains are not biholomorphic", { w: 480, h: 176 });
  })();
  FIGURES["several-complex-variables-hartogs-extension-domains-of-holomorphy-pseudoconvexity-and-ball-versus-polydisc"] = [
    { section: "Key ideas", caption: "A function given on an L-shaped region automatically extends into the missing corner.", svg: hartogsFigure },
    { section: "Worked examples", caption: "The automorphism groups show that the ball and polydisc are different complex domains.", svg: ballPolydisc },
  ];
})();
